import {T,V,D,signal as U} from './base.js';
// A radiance probe at the stand sees the room, lights, frame and base.
// In its local coordinate system the five moving steel surfaces are solved
// explicitly, including rays which strike another ball before reaching the room.
const rays=`
uniform samplerCube hallRadiance;
uniform vec3 chromeOrigin;
uniform vec3 centres[5];
vec3 steelHit(vec3 p, vec3 n, vec3 d){
 vec3 beta=vec3(1.);
 for(int j=0;j<4;j++){
  float cs=clamp(-dot(n,d),0.,1.);
  beta*=mix(vec3(.667,.684,.702),vec3(.993),pow(1.-cs,5.));
  d=reflect(d,n);
  float t=4.;
  int id=-1;
  for(int i=0;i<5;i++){
   vec3 u=centres[i]-p;
   float along=dot(u,d),perp=dot(u,u)-along*along;
   if(perp<.0121 && along>.001){
    float f=along-sqrt(.0121-perp);
    if(f>.000035&&f<t){t=f;id=i;}
   }
  }
  if(id<0)break;
  p+=d*t;
  n=normalize(p-centres[id]);
  if(j==3)beta*=.48;
 }
 vec3 halfSpace=mix(vec3(-8.,-1.383,-8.4),vec3(10.,4.18,11.),step(vec3(0.),d));
 vec3 hit=(halfSpace-p)/(d+vec3(1e-7));
 float t=min(hit.x,min(hit.y,hit.z));
 if(d.y<-.0001){
  float plane=(-.3555-p.y)/d.y;
  vec2 loc=p.xz+d.xz*plane;
  if(abs(loc.x)<1.04&&abs(loc.y)<.4015)t=plane;
  else if(abs(loc.x)<1.405&&abs(loc.y)<.58)t=plane+.077/(-d.y);
 }
 vec3 ray=normalize(p+t*d);
 return beta*textureLod(hallRadiance,ray,1.10).rgb;
}
`;
export function polishedSteel(r,scene,camera,climate){
 if(!D.pendulum)return ()=>{};
 const {metal,balls,L}=D.pendulum;
 const origin=balls[2].pivot.position.clone();origin.y-=L;
 const centres=balls.map(b=>V());
 let probe,previous=-1000,rain=-5,day=-2,visible=false;
 const tex={value:null};
 const old=metal.onBeforeCompile,cache=metal.customProgramCacheKey();
 metal.customProgramCacheKey=()=>cache+'-chrome-array';
 metal.onBeforeCompile=function(s,r){
  old.call(this,s,r);
  Object.assign(s.uniforms,{hallRadiance:tex,chromeOrigin:{value:origin},centres:{value:centres}});
  s.fragmentShader=rays+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 dirWorld=normalize(-vViewPosition*mat3(viewMatrix));
   vec3 steelN=normalize(normal*mat3(viewMatrix));
   vec3 steelP=(cameraPosition-chromeOrigin)-vViewPosition*mat3(viewMatrix);
   vec3 polished=steelHit(steelP,steelN,dirWorld);
   outgoingLight=polished+.032*outgoingLight+reflectedLight.directSpecular*.71;
   #include <opaque_fragment>`)
 };
 return ()=>{
  if(!balls[2].pivot.visible||origin.distanceToSquared(camera.position)>196){visible=false;return}
  for(let i=0;i<5;i++){
   let b=balls[i];
   centres[i].set(0,-L,0).applyMatrix4(b.pivot.matrixWorld).sub(origin)
  }
  if(!probe){
   const rt=new T.WebGLCubeRenderTarget(384,{type:T.HalfFloatType,mipmapsAutoUpdate:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
   tex.value=rt.texture;
   probe=new T.CubeCamera(.036,112,rt);probe.position.copy(origin)
  }
  if(visible&&Math.abs(climate.hour-previous)<.19&&Math.abs(climate.rain-rain)<.17&&day===climate.day)return;
  const w=D.waterGroup,show=w?.visible,shadow=r.shadowMap.autoUpdate,
   need=r.shadowMap.needsUpdate,auto=r.autoClear;
  if(w)w.visible=false;
  const state=balls.map(b=>b.pivot.visible);
  for(let b of balls)b.pivot.visible=false;
  r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false;r.autoClear=true;
  try{
   probe.update(r,scene);
   previous=climate.hour;rain=climate.rain;day=climate.day;visible=true
  }finally{
   r.shadowMap.autoUpdate=shadow;r.shadowMap.needsUpdate=need;r.autoClear=auto;
   if(w)w.visible=show;
   balls.forEach((b,i)=>b.pivot.visible=state[i])
  }
 }
}

