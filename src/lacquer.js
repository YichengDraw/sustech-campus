import {D,T,V,clamp} from './base.js';

// One obliquely clipped camera, shared by worktops, floors and wall mirrors.
// A visible upright mirror takes priority over the much fainter floor return.
const plane={value:-9999},view={value:new T.Matrix4()},tex={value:null},diam={value:1};
const wall={value:new T.Vector4(0,0,0,-9999)};
export const planar={plane,view,tex,diam,wall};
// Looking from the front, register the left and right edges in world X/Z.
// Adjacent silvered panes can share a single plane irrespective of mullions.
export function polishedWall(a,b,y0,y1,reach=16){
 const u=b[0]-a[0],v=b[1]-a[1],len=Math.hypot(u,v);
 const side=V(u/len,0,v/len),normal=V(-side.z,0,side.x);
 const centre=V((a[0]+b[0])*.5,(y0+y1)*.5,(a[1]+b[1])*.5);
 const entry={p:centre,side,normal,reach,rx:len*.5,ry:(y1-y0)*.5};
 const walls=D.reflectorWalls??=new Set();
 walls.add(entry);return ()=>walls.delete(entry);
}
function selectWall(camera,frustum,projection){
 const p=camera.position;
 let best,score=-Infinity,started=false;
 for(const a of D.reflectorWalls){
  const dx=p.x-a.p.x,dz=p.z-a.p.z;
  if(Math.abs(p.y-a.p.y)>a.ry+.538)continue;
  const height=dx*a.normal.x+dz*a.normal.z;
  if(height<=.077||height>a.reach)continue;
  const side=Math.abs(dx*a.side.x+dz*a.side.z);
  if(side>a.rx+2.32+Math.min(10.,height*.32))continue;
  if(!started){
   frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   started=true;
  }
  let inside=true;
  for(const clip of frustum.planes){
   const range=Math.abs(clip.normal.dot(a.side))*a.rx+Math.abs(clip.normal.y)*a.ry;
   if(clip.distanceToPoint(a.p)<-range){inside=false;break}
  }
  if(!inside)continue;
  const size=Math.atan2(a.rx+side,height)+Math.atan2(a.rx-side,height);
  // Project the nearest point on the surface along the eye ray. A vast
  // shopfront at the very edge should not steal the entrance reflection.
  const me=camera.matrixWorld.elements, facing=me[8]*a.normal.x+me[10]*a.normal.z;
  const along=(dx*a.side.x+dz*a.side.z)-(me[8]*a.side.x+me[10]*a.side.z)*height/Math.max(.14,facing);
  const outside=Math.max(0,Math.abs(along)-a.rx);
  const weight=size*Math.atan2(a.ry,height)*(.092+.908/(1.+12.*outside*outside/(height*height)));
  if(weight>score){best=a;score=weight}
 }
 return best;
}
export function polishedTable(x,y,z,r){
 (D.tablePlanes??=[]).push({p:V(x,y,z),r})
}
export function polish(m){
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'-varnish3';
 m.onBeforeCompile=function(s,r){
  old.call(m,s,r);
  Object.assign(s.uniforms,{varnishPlane:plane,varnishView:view,varnishMap:tex,varnishSpan:diam});
  s.fragmentShader=`
uniform float varnishPlane,varnishSpan;
uniform mat4 varnishView;
uniform sampler2D varnishMap;
`+s.fragmentShader.replace('vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;',`
vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
if(abs(zmEye.y-varnishPlane)<.039&&zmN.y>.96){
 vec4 ref=varnishView*vec4(zmEye,1.);
 vec2 texPt=ref.xy/max(.0001,ref.w)*.5+.5;
 vec2 blend=smoothstep(vec2(.0),vec2(.061),min(texPt,1.-texPt));
 float facing=clamp(abs(dot(zmN,normalize(cameraPosition-zmEye))),.0,1.);
 float mip=clamp(log2(varnishSpan*(.00115+.0031*facing)),.19,3.3);
 vec3 highlight=textureLod(varnishMap,clamp(texPt,.001,.999),mip).rgb;
 float f=.042+.94*pow(1.-facing,5.);
 vec3 polished=(totalDiffuse+reflectedLight.directSpecular)*(1.-f)+highlight*f;
 outgoingLight=mix(outgoingLight,polished,.88*blend.x*blend.y*step(.0,ref.w));
}
`);
 }
}
export function deskMirror(renderer,scene,camera,climate){
 let target,q0=-1;
 const mc=new T.PerspectiveCamera(),up=V(),dir=V(),floor=new T.Plane(),near=new T.Vector4(),corner=new T.Vector4();
 const frustum=new T.Frustum(),projection=new T.Matrix4(),sphere=new T.Sphere();
 const stat=D.tableMirror={frames:0,active:false,height:0};
 return ()=>{
  stat.active=stat.wall=false;plane.value=-9999;tex.value=null;
  wall.value.set(0,0,0,-9999);
  const p=camera.position,q=climate.quality;
  if(!q)return;
  let current=(q>=2&&D.reflectorWalls?.size&&selectWall(camera,frustum,projection))||D.polishedFloor?.(p,q);
  if(!current&&D.tablePlanes&&D.baked?.has('administration'))for(let a of D.tablePlanes){
   if(p.y<=a.p.y+.035||p.y>a.p.y+3.28||a.p.distanceToSquared(p)>(a.r+2.75)**2)continue;
   frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   if(!frustum.intersectsSphere(sphere.set(a.p,a.r)))continue;
   current=a;break
  }
  if(!current)return;
  const y=current.p.y;
  if(current.normal)floor.setFromNormalAndCoplanarPoint(current.normal,current.p);
  else{floor.normal.set(0,1,0);floor.constant=-y}
  mc.copy(camera,false);mc.position.addScaledVector(floor.normal,-2*floor.distanceToPoint(p));
  camera.getWorldDirection(dir);dir.reflect(floor.normal);
  up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(floor.normal);
  mc.up.copy(up);mc.lookAt(dir.add(mc.position));
  // Outdoor low iron glass reflects the opposite wing and the treetops.
  const exterior=!!current.normal && current.reach>=25;
  mc.near=.038;mc.far=exterior?342:65;mc.updateMatrixWorld();mc.updateProjectionMatrix();
  const e=mc.projectionMatrix.elements;
  e[0]*=.937;e[5]*=.937;
  // Put the near plane in front of the curved curtain wall. This discards
  // mullions that would otherwise draw a second time on their own glazing.
  floor.constant-=exterior?Math.min(.715,.0031*Math.pow(current.rx,2)):.0021;floor.applyMatrix4(mc.matrixWorldInverse);
  near.set(floor.normal.x,floor.normal.y,floor.normal.z,floor.constant);
  corner.set((Math.sign(near.x)+e[8])/e[0],(Math.sign(near.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  const s=near.dot(corner);if(s<=.0001)return;
  near.multiplyScalar(2/s);
  e[2]=near.x;e[6]=near.y;e[10]=near.z+1-.000007;e[14]=near.w;
  mc.projectionMatrixInverse.copy(mc.projectionMatrix).invert();
  view.value.multiplyMatrices(mc.projectionMatrix,mc.matrixWorldInverse);
  if(!target||q!==q0){
   target?.dispose();q0=q;
   diam.value=q===3?1856:q>1?1280:768;
   target=new T.WebGLRenderTarget(diam.value,Math.round(diam.value*.661),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
   target.texture.name='会议桌 · 清漆反射';
  }
  const rt=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate;
  renderer.shadowMap.autoUpdate=false;
  const water=D.waterGroup,show=water?.visible;if(water)water.visible=false;
  renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,mc);renderer.setRenderTarget(rt);
  renderer.shadowMap.autoUpdate=shadow;if(water)water.visible=show;
  if(current.normal){
   const n=current.normal;
   wall.value.set(n.x,n.y,n.z,-n.dot(current.p));stat.wall=true;
   if(__DEV__)stat.wallAxis=[n.x,n.z,current.p.x,current.p.z]
  }else plane.value=y;
  tex.value=target.texture;
  stat.active=true;stat.frames++;stat.height=y
 }
}

