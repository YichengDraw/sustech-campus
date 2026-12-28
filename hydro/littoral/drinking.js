import {rock,overflow,beads} from './cupMotion.js';
// Open porcelain mug. Local +y points out of the mouth. Dimensions are the
// turned profile of lakeside/appliances.js in metres, including its bevel.
const pi=Math.PI,rim=.055,lip=.059,base=-.048;
const outer=[[-.059,.043],[.052,.060],[.058,.061],[lip,rim]];
const inside=[[base,.040],[lip,rim]];
const factor=Math.sin(pi/14)/(pi/14); // area of the 28-sided lathe
const sat=x=>Math.max(0,Math.min(1,x));
const weights=[.1713244924,.360761573,.4679139346];
const nodes=[.9324695142,.6612093865,.2386191861];

// Project onto the plane of the cup axis and the local surface normal.
// Split where the water plane crosses the left and right silhouette. This
// keeps even the narrow waterline of an almost upright vessel continuous.
function section(profile,z,u,v){
 let volume=0,side=0,axial=0,plane=0;
 for(let i=1;i<profile.length;i++){
  const [a,r]=profile[i-1],[b,R]=profile[i],height=b-a,dr=R-r;
  const lo=Math.min(v*a-u*r,v*b-u*R),hi=Math.max(v*a+u*r,v*b+u*R);
  if(z<=lo)continue;
  if(z>=hi){
   const V=pi*height*(r*r+r*R+R*R)/3;
   volume+=V;axial+=a*V+pi*height*height*(r*r+2*r*R+3*R*R)/12;continue
  }
  const left=v*height-u*dr,right=v*height+u*dr;
  const x=left?sat((z-v*a+u*r)/left):0;
  const y=right?sat((z-v*a-u*r)/right):0;
  const stops=[0,Math.min(x,y),Math.max(x,y),1];
  for(let j=1;j<4;j++){
   const mid=(stops[j-1]+stops[j])*.5,w=(stops[j]-stops[j-1])*.5;
   if(!w)continue;
   for(let t=0;t<6;t++){
    const k=t>>1,s=mid+(t%2?1:-1)*w*nodes[k],h=a+height*s,radius=r+s*dr;
    const cut=z-v*h,d=height*w*weights[k];
    if(cut<=-u*radius)continue;
    let A=pi*radius*radius;
    if(cut<u*radius){
     const m=cut/u,len=Math.sqrt(Math.max(0,radius*radius-m*m));
     A=radius*radius*Math.acos(Math.max(-1,Math.min(1,-m/radius)))+m*len;
     side-=2*len**3*d/3;plane+=2*len*d/u;
    }
    volume+=d*A;axial+=d*A*h;
   }
  }
  if(u<1e-6)plane=pi*(r+dr*sat((z-v*a)/(v*height)))**2;
 }
 return {volume:volume*factor,side:side*factor,axial:axial*factor,plane:plane*factor}
}
const capacity=section(inside,1,0,1).volume;
const envelope=section(outer,1,0,1).volume;
const loop=[];
let handle=0;
for(let i=0;i<18;i++){
 const a=-1.81+(i+.5)*3.35/18,x=.054+.036*Math.cos(a),y=.001+.036*Math.sin(a);
 const wall=.043+(y+.059)*.017/.111;
 const size=pi*.0065**2*.036*3.35/18*sat(.5+(x-wall)/.013);
 if(size){loop.push([x,y,size]);handle+=size}
}

// A liquid level can spill only over the downhill lip. When inverted below
// water the air above the uphill lip remains trapped and compresses with depth.
function exchange(state,z,u,v,wet,dt){
 let f=sat(state.fill||0);
 const low=lip*v-rim*u,high=lip*v+rim*u,head=z-low;
 state.covered=head>.00025;
 if(head<=0&&!f)return 0;
 const available=wet/capacity;
 let next;
 if(head>0){
  next=available;
  if(v<0&&z>high&&next>f){
   const vent=section(inside,high,u,v).volume/capacity;
   const limit=1-(1-vent)/(1+(z-high)/10.35);
   next=Math.min(next,Math.max(f,limit));
  }
 }else next=Math.min(f,section(inside,low,u,v).volume/capacity);
 const gap=next-f;
 if(!gap||!dt)return f;
 // Finite flow over the lip; use only the wet part of the opening for
 // ingress, and slow exchange when water and bubbles share a submerged rim.
 const delta=gap>0?Math.max(0,head-.001):Math.abs(gap)*(lip-base);
 const aperture=gap>0?sat(delta/Math.max(.007,high-low)):1;
 const rate=(gap>0&&z>high?.26:.61)*pi*rim*rim*aperture*Math.sqrt(19.62*Math.min(delta,.107));
 const q=Math.min(Math.abs(gap),dt*rate/capacity);
 state.fill=sat(f+Math.sign(gap)*q);
 return state.fill
}
export function drainVessel(o,dt,hydro){
 const held=o.body.isEnabled?.()===false;
 if(!o.vessel)return;
 if(!held||!o.vessel.fill)o.vessel.slosh=null;
 if(!o.vessel.fill&&!(held&&hydro))return;
 const q=held?o.mesh.quaternion:o.body.rotation();
 let v=1-2*(q.x*q.x+q.z*q.z),z=-1;
 if(held&&hydro){
  // A recovered mug follows the hand, not its parked rigid body. It can
  // still take water while the diver is swimming toward the surface.
  const p=o.mesh.position,w=hydro.sample(p.x,p.z);
  if(w&&p.y<w.y+.098){
   const nx=w.nx||0,ny=w.ny??1,nz=w.nz||0,l=Math.hypot(nx,ny,nz)||1;
   z=(w.y-p.y)*ny/l;
   v=(2*(q.x*q.y-q.z*q.w)*nx+v*ny+2*(q.y*q.z+q.x*q.w)*nz)/l
  }
 }
 v=Math.max(-1,Math.min(1,v));
 const u=Math.sqrt(1-v*v);
 const f=exchange(o.vessel,z,u,v,z===-1?0:section(inside,z,u,v).volume,dt);
 // In the lake the measured wave normal always owns the waterline.
 if(held&&o.mesh.position&&f>.001&&z<lip*v-rim*u-.002&&dt>0){
  rock(o.vessel,o.mesh.position,dt);
  overflow(o.vessel,q,dt,section,capacity,inside)
 }else o.vessel.slosh=null
}
export function vesselCut(o,zeta,n,dt){
 if(o.vessel.slosh)o.vessel.slosh=null;
 const v=n[1],u=Math.hypot(n[0],n[2]),nx=u?n[0]/u:0,nz=u?n[2]/u:0;
 const shell=section(outer,zeta,u,v),wet=section(inside,zeta,u,v);
 const f=exchange(o.vessel,zeta,u,v,wet.volume,dt);
 const full=envelope+handle-capacity*f;
 // Retained water occupies the low side of the cavity even while tipping.
 let liquid=wet;
 if(f*capacity<wet.volume-1e-12){
  if(f<1e-8)liquid=null;
  else{
   let a=-.09,b=Math.min(zeta,.09);
   for(let i=0;i<10;i++){
    const h=(a+b)*.5;
    liquid=section(inside,h,u,v);
    if(liquid.volume<f*capacity)a=h;else b=h
   }
  }
 }
 const submerged=Math.min(wet.volume,f*capacity);
 const scale=liquid?.volume>0?submerged/liquid.volume:0;
 const side=shell.side-(liquid?liquid.side*scale:0);
 let volume=shell.volume-submerged,plane=shell.plane-(liquid===wet?wet.plane:0);
 let x=side*nx,y=shell.axial-(liquid?liquid.axial*scale:0);
 let extent=Math.max(.061*u+lip*Math.abs(v),Math.abs(.091*n[0])+.037*Math.abs(v));
 for(const [a,b,d] of loop){
  const h=sat(.5+(zeta-a*n[0]-b*v)/.013);
  const q=d*h*h*(3-2*h);
  volume+=q;plane+=6*d*h*(1-h)/.013;x+=a*q;y+=b*q;
 }
 volume=Math.max(0,Math.min(full,volume));
 return {full,volume,plane:Math.max(0,plane),extent,center:volume>1e-12?[x/volume,y/volume,nz*side/volume]:[0,0,0]}
}

// Water retained above the shoreline. Intersect the free surface with
// the 28 generators of the real cup, continuing over its floor at high tilt.
const ring=Array.from({length:28},(_,i)=>[Math.sin(i*pi/14),Math.cos(i*pi/14)]);
// Preserve the room lighting hook installed after the lakeside is built.
// Let the glaze show through when looking down, keeping grazing reflections
// on the meniscus. Share the existing environment instead of a refraction pass.
function finishWater(mat){
 const apply=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.onBeforeCompile=(shader,renderer)=>{
  apply.call(mat,shader,renderer);
  const varying='varying vec3 vCupLocal;\n';
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    vCupLocal=vec3(0.);
   #else
    vCupLocal=position;
   #endif
  `);
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 cupEye=normalize(vViewPosition);
   float cupAngle=clamp(1.-abs(dot(cupEye,normal)),0.,1.);
   float cupEdge=cupAngle*cupAngle;
   // Local wall radius of the turned porcelain. A narrow band just inside
   // the meniscus sees less sky, and its bent surface catches a fine glint.
   float cupR=length(vCupLocal.xz)/(.04+.140187*(.048+vCupLocal.y));
   float cupLine=smoothstep(.917,.962,cupR);
   float cupRoll=smoothstep(.956,.987,cupR);
   vec3 cupRay=inverseTransformDirection(reflect(-cupEye,normal),viewMatrix);
   float cupSky=smoothstep(.04,.48,cupRay.y);
   float cupGlint=cupRoll*(.21+.94*cupSky+.58*cupAngle);
   float cupShade=.64+.32*cupSky-.46*cupLine;
   diffuseColor.a=min(.99,diffuseColor.a+cupEdge*(.23+.36*cupEdge*cupAngle)+.34*cupLine);
   outgoingLight=(outgoingLight-totalSpecular)*cupShade+
     vec3(.88,1.,1.08)*cupGlint*totalDiffuse.g+
     totalSpecular*(1.28+.92*cupSky+.7*cupRoll)/max(.25,diffuseColor.a);
   #include <opaque_fragment>
  `)
 };
 mat.customProgramCacheKey=()=>key+'-cup-water';
 mat.userData.cupEdge=true;mat.needsUpdate=true
}

export function cupSurface(T,k,cup,state){
 const mat=k.mm.cupWater??=new T.MeshPhysicalMaterial({
  color:0x4394ab,metalness:0,ior:1.333,roughness:.039,transparent:true,
  opacity:.407,envMapIntensity:2.25,depthWrite:false
 });
 const g=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(61*3),3);
 const norm=new T.BufferAttribute(new Float32Array(61*3),3);
 pos.setUsage(T.DynamicDrawUsage);norm.setUsage(T.DynamicDrawUsage);
 g.setAttribute('position',pos);g.setAttribute('normal',norm);
 g.setIndex(new T.BufferAttribute(new Uint16Array(30*9),1));g.setDrawRange(0,0);
 g.boundingSphere=new T.Sphere(new T.Vector3(),.082);
 const surface=new T.Mesh(g,mat);surface.name='杯中水';surface.visible=false;cup.add(surface);
 const up=new T.Vector3(),prev=new T.Vector3(),center=new T.Vector3(),r=new T.Vector3(),p=new T.Vector3();
 const inverse=new T.Quaternion(),slope=new T.Vector3(),wave=new T.Vector3();
 let oldFill=0,drips;
 k.updaters.push((dt,t,camera)=>{
  surface.visible=false;
  const f=state.fill,s=state.slosh;
  if(f<.001||state.covered||!camera||camera.position.distanceToSquared(cup.position)>169){
   drips?.(dt,null,null,camera);return
  }
  if(!mat.userData.cupEdge)finishWater(mat);
  inverse.copy(cup.quaternion).conjugate();
  if(!drips&&s?.spill>6e-8)drips=beads(T,cup,mat);
  drips?.(dt,s,inverse,camera);
  slope.set(s?.tiltX||0,0,s?.tiltZ||0).applyQuaternion(inverse);
  up.set(0,1,0).applyQuaternion(inverse).add(slope).normalize();
  const v=up.y,u=Math.hypot(up.x,up.z);
  if(v<=.002)return;
  if(Math.abs(oldFill-f)<.0002&&up.distanceToSquared(prev)<1e-7){surface.visible=g.drawRange.count>0;return}
  oldFill=f;prev.copy(up);
  let a=v*base-u*.04,b=v*lip+u*rim;
  for(let i=0;i<12;i++){
   const h=(a+b)*.5;
   if(section(inside,h,u,v).volume<f*capacity)a=h;else b=h
  }
  // Clip the transient crest at the rim instead of lowering the whole plane.
  const moving=slope.lengthSq()>1e-7;
  const h=moving?(a+b)*.5:Math.min((a+b)*.5,v*lip-u*rim-.0006);
  let count=0;
  center.setScalar(0);
  function outer(x,y,z){
   pos.setXYZ(++count,x,y,z);center.x+=x;center.y+=y;center.z+=z;
  }
  for(let j=0;j<28;j++){
   const [x,z]=ring[j],[xx,zz]=ring[(j+1)%28];
   const d=x*up.x+z*up.z,c=h-v*base-.04*d,e=h-v*base-.04*(xx*up.x+zz*up.z);
   if(c>0){
    const t=Math.min(1-.00054/(lip-base),c/(v*(lip-base)+d*(rim-.04))),R=.04+t*(rim-.04);
    outer(R*x,base+t*(lip-base),R*z)
   }
   if((c>0)!==(e>0)){
    const t=c/(c-e);
    outer(.04*(x+t*(xx-x)),base,.04*(z+t*(zz-z)))
   }
  }
  if(count<3){g.setDrawRange(0,0);return}
  center.multiplyScalar(1/count);center.toArray(pos.array);
  // The first mode is steepest in the middle and flattens at the rim.
  wave.copy(up).addScaledVector(slope,.43).normalize().toArray(norm.array);
  const changed=g.drawRange.count!==count*9;
  // The raised edge and inward normals catch reflected sky along the rim.
  for(let i=1;i<=count;i++){
   const j=i%count+1,b=i+count,c=j+count;
   p.fromBufferAttribute(pos,i);r.copy(p).sub(center).normalize();
   // Lift along the lathe axis so the meniscus stays inside the wall.
   pos.setY(i,p.y+.00048);
   p.lerp(center,.039).toArray(pos.array,b*3);
   wave.copy(up).addScaledVector(r,-.71*r.dot(slope)).normalize().toArray(norm.array,b*3);
   r.multiplyScalar(-.92).add(up).normalize().toArray(norm.array,i*3);
   if(changed)g.index.array.set([0,b,c,b,i,j,b,j,c],(i-1)*9);
  }
  if(changed){g.setDrawRange(0,count*9);g.index.needsUpdate=true}
  pos.needsUpdate=norm.needsUpdate=true;
  surface.visible=true;
 })
}
