import {kernel} from './kernel.js';
import {windSpeed} from '../../src/weather.js';

const N=128,FR=85;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const fract=x=>x-Math.floor(x);
function smooth(a,b,x){const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
const id=(i,j)=>4*((i&127)+((j&127)<<7));
function bilerp(d,x,z,v,weight){
 const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j;
 const I=id(i,j),J=id(i+1,j),K=id(i,j+1),L=id(i+1,j+1);
 for(let c=0;c<4;c++)
  v[c]+=((d[I+c]*(1-a)+d[J+c]*a)*(1-b)+(d[K+c]*(1-a)+d[L+c]*a)*b)*weight
}
const shaders=`
uniform highp sampler2DArray spectra;
uniform vec3 seaLengths;
uniform vec4 windSea; // actual m/s, downwind unit vector, manual level
uniform float flatWater;
vec3 seaExposure(vec3 f,float rapid) {
 float reach=clamp((f.x+1.9)/85.,.024,2.41);
 float shelter=clamp(f.y,.08,1.);
 float near= .38+.62*smoothstep(.0,1.86,f.z);
 vec3 w=pow(vec3(reach),vec3(.58,.312,.126))*pow(vec3(shelter),vec3(.96,.81,1.09));
 w*=vec3(near,.74+.26*near,.90+.10*near);
 return w*mix(vec3(1.),vec3(.36,.72,.68),flatWater);
}
vec4 seaBand(float layer,vec2 x,vec2 v,float t,float L,float cycle,float lod) {
 vec2 uv=x/L+vec2(.00390625);
 if(dot(v,v)<.000016)return textureLod(spectra,vec3(uv,layer),lod);
 float a=fract(t/cycle)-.5,b=fract(a+1.)-.5;
 float w=abs(a)*2.; w=w*w*(3.-2.*w);
 vec4 q=textureLod(spectra,vec3(uv-a*(cycle/L)*v,layer),lod);
 vec4 r=textureLod(spectra,vec3(uv-b*(cycle/L)*v,layer),lod);
 return mix(q,r,w);
}
vec4 seaState(vec2 X,vec2 uv,float t,vec3 exposure,float footprint){
 vec3 level=max(vec3(.0),log2(max(vec3(.0001),vec3(128.*footprint)/seaLengths)));
 vec4 s=seaBand(0.,X,uv,t,seaLengths.x,3.52,level.x)*exposure.x;
 if(level.y<6.8)s+=seaBand(1.,X,uv,t,seaLengths.y,1.721,level.y)*exposure.y;
 if(level.z<5.4)s+=seaBand(2.,X,uv,t,seaLengths.z,.681,level.z)*exposure.z;
 return s;
}
`;
const periods=[3.52,1.721,.681];
export function spectrum({THREE:T,U,climate}){
 const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(kernel):Uint8Array.from(atob(kernel),c=>c.charCodeAt(0));
 const w=new WebAssembly.Instance(new WebAssembly.Module(bytes),{env:Math}).exports;
 w.init();
 // Interleaved RGBA16F with mip chains. All three layers share one sampler.
 const buffer=new Uint16Array(w.memory.buffer,w.tex(0),3*4*N*N);
 const texture=new T.DataArrayTexture(buffer,N,N,3);
 texture.type=T.HalfFloatType;texture.format=T.RGBAFormat;
 texture.wrapS=texture.wrapT=T.RepeatWrapping;
 texture.generateMipmaps=true;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;
 texture.name='水波 · 重力、短波、毛细波';texture.needsUpdate=true;
 const layers=[0,1,2].map(i=>({raw:new Float32Array(w.memory.buffer,w.raw(i),4*N*N),L:w.length(i),cycle:periods[i]}));
 const wind={level:2,speed:2.4,bearing:236,actual:2.4,ux:.82903757,uz:-.55919290};
 const uniforms={
  spectra:{value:texture},
  seaLengths:{value:new T.Vector3(...layers.map(l=>l.L))},windSea:{value:new T.Vector4()}
 };
 let started=false,now=-1,asleep=0,previewTime=NaN,previewData;
 function setWind(level,bearing=wind.bearing){
  level=clamp(Math.round(level),0,12);bearing=((bearing%360)+360)%360;
  if(started&&climate.setWind&&(level!==climate.windLevel||bearing!==climate.bearing))
    return climate.setWind(level,bearing);
  if(started&&level===wind.level&&bearing===wind.bearing)return wind.speed;
  const a=bearing*Math.PI/180;
  wind.speed=windSpeed(level);wind.level=level;wind.bearing=bearing;
  wind.ux=-Math.sin(a);wind.uz=Math.cos(a);
  w.drive(wind.speed,wind.ux,wind.uz,FR,!started?1:0);
  if(!started)wind.actual=wind.speed;
  started=true;return wind.speed
 }
 function advance(t,near=true){
  if(t===now)return;
  const dt=now<0?0:Math.max(0,t-now);
  wind.actual=U.wind10?.value??wind.speed;
  wind.ux=U.windDir?.value.x??wind.ux;wind.uz=U.windDir?.value.y??wind.uz;
  uniforms.windSea.value.set(wind.actual,wind.ux,wind.uz,wind.level);
  now=t;asleep+=dt;
  if(!near&&t>0&&asleep<.25)return;
  for(let i=0;i<3;i++)w.stepBand(i,t,asleep);
  texture.needsUpdate=true;
  asleep=0;previewTime=NaN
 }
 const q=[0,0,0,0];
 // Orbital velocities and the visible water use the very same complex modes,
 // wind shelter, advected coordinates and two overlapping phases.
 const orbital=new Float64Array(w.memory.buffer,w.orbit(0,0,0,0,0,1.45),3);
 function cell(i,d,x,z,gain,depth,radius,k){
  if(depth<0){bilerp(d,x,z,q,gain);return}
  w.orbit(i,x,z,depth,radius,k.depth||1.45);
  q[0]+=orbital[0]*gain;q[1]+=orbital[1]*gain;q[2]+=orbital[2]*gain
 }
 function sample(x,z,k,t,flow,fetch,depth=-1,radius=0){
  // A time other than the current render's samples the same waves at that
  // phase, holding the instantaneous forcing fixed. Do not mutate live textures.
  let other=Math.abs(t-now)>.000001;
  if(other&&depth<0&&previewTime!==t){
   previewData??=layers.map(a=>new Float32Array(a.raw.length));
   for(let i=0;i<3;i++){w.stepBand(i,t,0);previewData[i].set(layers[i].raw);w.stepBand(i,now,0)}
   previewTime=t
  }
  const reach=clamp((fetch.fetch+1.9)/FR,.024,2.41),s=clamp(fetch.shelter,.08,1),near=.38+.62*smooth(0,1.86,fetch.shore);
  const isolated=k.type==='pool',vx=flow.vx,vz=flow.vz;
  q.fill(0);
  for(let i=0;i<3;i++){
   let gain=i===0?reach**.58*s**.96*near:i===1?reach**.312*s**.81*(.74+.26*near):reach**.126*s**1.09*(.90+.10*near);
   if(isolated)gain*=i===0?.36:i===1?.72:.68;
   const {cycle,L,raw}=layers[i],d=other&&depth<0?previewData[i]:raw,scale=N/L;
   if(other&&depth>=0)w.stepBand(i,t,0);
   if(vx*vx+vz*vz<.000016)cell(i,d,x*scale,z*scale,gain,depth,radius,k);
   else{
    const a=fract(t/cycle)-.5,b=fract(a+1)-.5,p=Math.abs(a)*2,l=p*p*(3-2*p);
    cell(i,d,(x-a*cycle*vx)*scale,(z-a*cycle*vz)*scale,gain*(1-l),depth,radius,k);
    cell(i,d,(x-b*cycle*vx)*scale,(z-b*cycle*vz)*scale,gain*l,depth,radius,k)
   }
   if(other&&depth>=0)w.stepBand(i,now,0);
  }
  if(depth>=0)return {vx:q[0],vy:q[1],vz:q[2]};
  return {h:q[0],dx:q[1],dz:q[2],vy:q[3]-vx*q[1]-vz*q[2]}
 }
 setWind(climate.windLevel??2,climate.bearing??236);advance(U.time.value);
 const sea={wind,setWind,uniforms,glsl:shaders,sample,advance,layers};
 sea.cue=(t)=>{
  const a=wind.bearing*Math.PI/180;
  w.drive(wind.speed,-Math.sin(a),Math.cos(a),FR,1);
  now=-1;asleep=0;advance(t);
 };
 return sea
}
