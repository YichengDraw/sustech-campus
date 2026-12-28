import {T,signal as U} from './base.js'
// Keep a short history of actual water planes in object coordinates. A
// rotating ball carries the water film with it. A dry patch stays dry.
const K=10
export function coat(mesh){
 const base=mesh.material,mat=base.clone()
 mesh.material=mat
 const last=Array.from({length:K},()=>new T.Vector4(0,0,0,-2))
 const times=new Float32Array(K).fill(-1000)
 mat.customProgramCacheKey=()=>base.customProgramCacheKey()+'|surface-water-2'
 mat.onBeforeCompile=function(s,r){
  base.onBeforeCompile.call(this,s,r)
  Object.assign(s.uniforms,{coverPlanes:{value:last},coverTime:{value:times},dropTime:U.time})
  s.vertexShader='varying vec3 dropXYZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n dropXYZ=position;')
  s.fragmentShader=glsl+s.fragmentShader
    .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
     vec3 skinWater=waterFilm();
     diffuseColor.rgb*=1.-.239*skinWater.x;
     roughnessFactor=mix(roughnessFactor,.193,.672*skinWater.x);
     roughnessFactor=mix(roughnessFactor,.078,skinWater.y);`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     // Convert drop-height derivatives (metres) into a surface gradient.
     vec3 coatDx=-dFdx(vViewPosition),coatDy=-dFdy(vViewPosition);
     vec3 coatU=cross(coatDy,normal),coatV=cross(normal,coatDx);
     float areaW=dot(coatDx,coatU);
     vec3 slopeW=(coatU*dFdx(skinWater.z)+coatV*dFdy(skinWater.z))*sign(areaW)/max(1.e-10,abs(areaW));
     normal=normalize(normal-slopeW*min(1.,1.02/max(1.e-6,length(slopeW))));`)
 }
 let at=0
 function feed(axis,d){
  const time=U.time.value
  const p=last[at],cos=p.x*axis.x+p.y*axis.y+p.z*axis.z
  // Preserve the deepest contact of each short interval when emerging.
  if(cos>.992&&d<p.w-.0015&&time-times[at]<.09)return
  if((cos<.975||d<p.w-.0009||Math.abs(d-p.w)>.014)&&time-times[at]>.038)at=(at+1)%K
  last[at].set(axis.x,axis.y,axis.z,d);times[at]=time
 }
 return {base,feed,dry(){times.fill(-1000)},dispose(){mesh.material=base;mat.dispose()}}
}
const glsl=`
varying vec3 dropXYZ;
uniform vec4 coverPlanes[${K}];
uniform float coverTime[${K}],dropTime;
vec3 beadHash(vec3 x){
 x=fract(x*vec3(.1031,.103,.0973));
 x+=dot(x,x.yxz+33.33);
 return fract((x.xxy+x.yxx)*x.zyx);
}
vec2 lensDrop(vec3 p,float wet,float density){
 vec3 id=floor(p),r=beadHash(id),v=fract(p)-.5-(r-.5)*.25;
 float a=.085+.251*r.y*r.y,b=dot(v,v)/(a*a);
 float f=max(1.-b,0.)*smoothstep(.012,.19,wet)*smoothstep(.32,.69,r.x);
 float occ=smoothstep(0.,.32,f);
 return vec2(occ,a*density*f);
}
vec3 waterFilm(){
 float film=0.,sub=0.;
 for(int i=0;i<${K};++i){
  float time=dropTime-coverTime[i];
  float local=coverPlanes[i].w-dot(dropXYZ,coverPlanes[i].xyz);
  float w=smoothstep(-.0018,.0024,local);
  film=max(film,w*max(0.,1.-time/14.));
  if(time<.079)sub=max(sub,w*smoothstep(.0,.009,local));
 }
 float mask=film*(1.-sub);
 vec2 drops=lensDrop(dropXYZ*156.4,mask,.0033)+lensDrop(dropXYZ*305.86,mask,.00146);
 float mm=1000.*max(length(dFdx(dropXYZ)),length(dFdy(dropXYZ)));
 drops*=1.-smoothstep(.48,2.14,mm);
 return vec3(mask,min(1.,drops.x),drops.y);
}
`
export function trackWetGear(o,axis,d){
 if(!o.wetGear){
  if(!o.mesh?.isMesh||!o.mesh.material?.isMeshStandardMaterial||!(o.displacer||o.radius&&!o.size))return
  o.wetGear=coat(o.mesh)
 }
 o.wetGear.feed(axis,d)
}
