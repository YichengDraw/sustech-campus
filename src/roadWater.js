import {lobbyPlane} from './promenade.js'
import {D,T,H as roadLevel,inside,bounds,V,signal as U,clamp,smooth} from './base.js';

// Finite patches of water on paving. A tangent plane follows the crossfall
// and rise in front of the eye. The reflection depth resolves small changes
// of normal and surface elevation, including individual rain impacts.
const C=()=>({value:null}),F=x=>({value:x});
export const P={terrazzo:F(0),floorY:F(-500),rwImage:C(),rwDistance:C(),rwVP:F(new T.Matrix4()),rwIVP:F(new T.Matrix4()),rwPlane:F(new T.Vector4()),rwEnable:F(0),rwSize:F(1)};
const header=`
uniform sampler2D rwImage;
uniform highp sampler2D rwDistance;
uniform mat4 rwVP,rwIVP;
uniform vec4 rwPlane;
uniform float rwEnable,rwSize;
vec3 rwProject(vec3 x){
 vec4 q=rwVP*vec4(x,1.);
 return vec3(.5+.5*q.xy/max(.01,q.w),q.w);
}
vec3 rwWorld(vec2 st,float z){
 vec4 v=rwIVP*vec4(st*2.-1.,z*2.-1.,1.);
 return v.xyz/max(.0001,v.w);
}
float rwValid(vec3 q){
 vec2 t=smoothstep(vec2(.007),vec2(.058),min(q.xy,1.-q.xy));
 return t.x*t.y*step(.1,q.z);
}
float rwFresnel(float ci){
 // Unpolarized dielectric boundary, air onto a water film at 20 C.
 float n=1.333,ct=sqrt(max(.0,1.-(1.-ci*ci)/(n*n)));
 vec2 a=vec2(ci,n*ci),b=vec2(n*ct,ct);
 vec2 refl=(a-b)/(a+b);
 return .5*dot(refl,refl);
}
`;
const surface=`
 if(wetHere>.074){
  float wetLayer=smoothstep(.126,.711,wetHere);
  float stillFilm=mix(.48*wetLayer,1.,pools);
  float specBase=1.-.726*wetLayer;
  reflectedLight.indirectSpecular*=specBase;
  if(rwEnable>.001&&distToCamera<94.){
   vec3 view=normalize(cameraPosition-worldP);
   vec3 roughNormal=inverseTransformDirection(normal,viewMatrix);
   vec3 geomNormal=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
   float slopeAgreement=smoothstep(.915,.995,dot(geomNormal,rwPlane.xyz));
   vec3 localN=normalize(mix(rwPlane.xyz,geomNormal,.73));
   vec3 smoothN=normalize(mix(localN,roughNormal,mix(.09,.52,pools)));
   float ci=clamp(dot(view,smoothN),.018,1.);
   vec3 dir=reflect(-view,smoothN);
   float dy=dot(vec4(worldP,1.),rwPlane);
   float footprint=(1.-smoothstep(.087+distToCamera*.009,.479+distToCamera*.039,abs(dy)))*
                   (1.-smoothstep(42.,94.,distToCamera))*slopeAgreement*rwEnable;
   // Oblique near clip keeps the camera below ground without seeing its underside.
   vec3 uv=rwProject(worldP+dir*7.);
   float confidence=rwValid(uv)*footprint;
   if(confidence>.002){
    float depth=texture2D(rwDistance,uv.xy).r;
    vec3 visual=rwWorld(uv.xy,depth);
    float reach=depth>.999988?84.:clamp(dot(dir,visual-worldP),.12,88.);
    vec3 hit=rwProject(worldP+dir*reach);
    confidence*=rwValid(hit);
    vec2 d=hit.xy-uv.xy;
    float z2=texture2D(rwDistance,hit.xy).r;
    vec3 surface2=rwWorld(hit.xy,z2);
    float r2=clamp(dot(dir,surface2-worldP),.09,120.);
    float disagrees=abs(reach-r2);
    float likely=1.-smoothstep(.011,.093,length(d))*smoothstep(.32,2.2,disagrees);
    float mip=clamp(log2(rwSize*mix(.0125,.0017,pools)*mix(.59,1.38,ci)),.0,4.6);
    vec2 uv2=clamp(mix(uv.xy,hit.xy,likely),vec2(.002),vec2(.998));
    vec3 reflected=textureLod(rwImage,uv2,mip).rgb;
    float f=rwFresnel(ci);
    // A steep slope drains before a level depression. Rough pavement scatters
    // the reflected lobe over a wider solid angle than open, connected water.
    float coverage=clamp((.94*stillFilm+.074*wetLayer)*confidence,0.,1.);
    float power=f*coverage;
    reflectedLight.indirectDiffuse*=1.-power;
    reflectedLight.directDiffuse*=1.-power;
    reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,reflected*f,coverage);
   }
  }
 }
`;
export function roadway(s) {
 Object.assign(s.uniforms,P);
 s.fragmentShader=header+s.fragmentShader.replace('vec3 totalDiffuse =',surface+'\nvec3 totalDiffuse =')
}

export function roadReflections(renderer,scene,camera,climate,rain){
 let rt,oldQ=-1,last=-10;
 const mc=new T.PerspectiveCamera(),direction=V(),head=V(),axis=V(),anchor=V(),clip=new T.Plane();
 const oldEye=V(1e6,1e6,1e6),oldR=new T.Quaternion(),C=new T.Vector4(),corner=new T.Vector4(),oldN=V();
 const stats=D.roadMirror={active:false,frames:0,enabled:true,skip:0};
 function mute(){P.terrazzo.value=0;P.rwEnable.value=0;P.rwDistance.value=null;P.rwImage.value=null;stats.active=false}
 function enable(active,hall){
  P.terrazzo.value=stats.indoors=hall?.strength||0;P.floorY.value=hall?.y??-500;P.rwEnable.value=hall?0:active;P.rwDistance.value=rt.depthTexture;P.rwImage.value=rt.texture;stats.active=true
 }
 function H(x,z){
  for(const group of [D.rainCuts,D.pavingHeights]){
   if(!group)continue;
   for(const area of group){
    const box=area.b||(area.b=bounds(area.ring));
    if(x<box.minx||x>box.maxx||z<box.minz||z>box.maxz||!inside(x,z,area.ring))continue;
    const y=area.height(x,z);if(Number.isFinite(y))return y
   }
  }
  return roadLevel(x,z)
 }
 function reflect(t){
  const q=climate.quality,p=camera.position;
  if(!q||!stats.enabled)return;
  const hall=lobbyPlane(p);
  if(!hall&&U.wet.value<.072)return;
  const here=p.y-(hall?.y??H(p.x,p.z));
  if(here<.153||here>28||D.player?.swim||D.player?.seat&&here>4)return;
  camera.getWorldDirection(direction);if(direction.y>.569)return;
  const h=Math.hypot(direction.x,direction.z)||1;
  const reach=clamp(here*2.67,1.24,7.6)*smooth(.04,.848,h);
  let x=p.x+direction.x*reach/h,z=p.z+direction.z*reach/h;
  let y=hall?.y??H(x,z);
  if(Math.abs(y-(p.y-here))>Math.max(.74,reach*.182)){x=p.x;z=p.z;y=H(x,z)}
  const grad=(u,v)=>{
   const a=H(x+u,z+v)-y,b=y-H(x-u,z-v);
   return Math.abs(a-b)<.136?(a+b)*.5:Math.abs(a)>Math.abs(b)?b:a
  };
  let u=hall?0:grad(1.114,0),v=hall?0:grad(0,1.114);
  axis.set(-clamp(u,-.197,.197),1.114,-clamp(v,-.197,.197)).normalize();
  anchor.set(x,y,z);
  let w=axis.dot(anchor);
  const distance=axis.dot(p)-w;
  if(distance<.147)return;
  const amount=1.-smooth(11,28,here);
  if(!(D.filmTake)&&rt&&oldQ===q&&t-last<(q>1?.034:.069)&&oldEye.distanceToSquared(p)<.025**2&&Math.abs(oldR.dot(camera.quaternion))>.999991&&axis.dot(oldN)>.99998){enable(amount,hall);stats.skip++;return}
  if(!rt||oldQ!==q){
   rt?.dispose();oldQ=q;
   const width=q===1?688:q===2?1176:1664,height=Math.ceil(width*.648);
   rt=new T.WebGLRenderTarget(width,height,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthTexture:new T.DepthTexture(width,height,T.UnsignedIntType)});
   rt.texture.name='雨水 · 路面反射';P.rwSize.value=width
  }
  mc.copy(camera,false);mc.near=.04;mc.far=1400;
  mc.position.addScaledVector(axis,-2*distance);
  direction.reflect(axis);head.set(0,1,0).applyQuaternion(camera.quaternion).reflect(axis);
  mc.up.copy(head);mc.lookAt(direction.add(mc.position));mc.updateMatrixWorld();mc.updateProjectionMatrix();
  P.rwPlane.value.set(axis.x,axis.y,axis.z,-w);
  const e=mc.projectionMatrix.elements;e[0]*=.835;e[5]*=.822;
  clip.normal.copy(axis);clip.constant=-w-.039;clip.applyMatrix4(mc.matrixWorldInverse);
  C.set(clip.normal.x,clip.normal.y,clip.normal.z,clip.constant);
  corner.set((Math.sign(C.x)+e[8])/e[0],(Math.sign(C.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  const cd=C.dot(corner);if(cd<.0001)return;
  C.multiplyScalar(2/cd);e[2]=C.x;e[6]=C.y;e[10]=C.z+1-.000001;e[14]=C.w;
  P.rwVP.value.multiplyMatrices(mc.projectionMatrix,mc.matrixWorldInverse);
  P.rwIVP.value.copy(P.rwVP.value).invert();mc.projectionMatrixInverse.copy(mc.projectionMatrix).invert();
  const saved=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,water=D.waterGroup;
  let wasWater=water?.visible,wasRain=rain.visible;
  rain.visible=false;if(water)water.visible=false;
  renderer.shadowMap.autoUpdate=false;
  renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,mc);renderer.setRenderTarget(saved);
  renderer.shadowMap.autoUpdate=shadow;if(water)water.visible=wasWater;rain.visible=wasRain;
  oldEye.copy(p);oldR.copy(camera.quaternion);oldN.copy(axis);last=t;
  stats.frames++;stats.y=y;stats.slope=[axis.x,axis.z];enable(amount,hall)
 }
 return {reflect,mute}
}

