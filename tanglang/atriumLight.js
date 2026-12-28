// Approximate the upper aperture of each of the three trapezoidal atria.
// The light wells reverse taper across floors. Hollow parts have already
// been included in the volume bake, so this is the weather-dependent term.
import * as T from 'three';
import {signal} from '../src/base.js';
const lamps=[
 [1,.746,.475],[1,.718,.409],[.882,.947,1.],[.893,1.,.674],
 [1.,.713,.558],[1.,.65,.358],[1.,.863,.617],[1.,.89,.786],
 [.838,1.,.894],[.789,.865,1.],[.814,.929,1.],[.738,.856,1.],
 [1.,.551,.237],[1.,.692,.412],[1.,.813,.715],[1.,.624,.427]
];
function shopTable(k){
 const n=512,rows=8,data=new Uint8Array(n*rows*4);
 for(let shop of k.galleryLamps??[]){
  const {x,X,j,z,first,n:count}=shop;
  const row=j*2+(z<20?0:1);
  const a=Math.abs(X-x);
  for(let i=0;i<n;i++){
   const u=(i+.5)/n*224-152;
   const t=(u-x)/(X-x);
   if(t<0||t>=1)continue;
   const cell=t*count,b=Math.floor(cell),id=(first+7*b)%16;
   const d=Math.abs(cell-b-.5)*a/count;
   const color=lamps[id],q=4*(row*n+i);
   const lamp=.74+.181*Math.cos((d-1.7)*1.637)+.076*Math.sin(11*id);
   for(let a=0;a<3;a++)data[q+a]=Math.round(color[a]*255);
   data[q+3]=Math.round(255*lamp);
  }
 }
 const tex=new T.DataTexture(data,n,rows,T.RGBAFormat,T.UnsignedByteType);
 tex.minFilter=tex.magFilter=T.LinearFilter;
 tex.generateMipmaps=false;tex.needsUpdate=true;
 k.bakedTextures.push(tex);
 return tex;
}
export function installAtrium(k,space){
 return {retailSpace:{value:space},retailSun:signal.sun,retailCloud:signal.cloud,retailEvening:signal.sky,retailShop:{value:shopTable(k)}};
}
export const courtHeader=`
 uniform mat4 retailSpace;
 uniform vec3 retailSun;
 uniform float retailCloud,retailEvening;
 uniform highp sampler2D retailShop;
 float atriumSlot(vec2 q,float flap,float inset){
  bool A=q.x<-78.03,B=q.x<14.86;
  vec2 span=A?vec2(-145.179,-96.54):B?vec2(-62.669,-6.26):vec2(29.81,61.019);
  vec2 radii=A?vec2(4.212,6.297):B?vec2(6.369,3.595):vec2(4.106,6.423);
  float tilt=(A?.996:B?1.251:-.815)*flap;
  float u=clamp((q.x-span.x)/(span.y-span.x),0.,1.);
  float depth=mix(radii.x,radii.y,u)-inset;
  vec2 d=vec2(max(span.x-q.x,q.x-span.y)+inset,abs(q.y-22.81-mix(tilt,-tilt,u))-depth);
  float r=max(.2,3.27-.677*inset);
  vec2 w=d+r;
  return r-length(max(w,0.))-min(max(w.x,w.y),0.);
 }
 float wellLight(vec3 p,vec3 dir){
  if(p.y>29.94||dir.y<.065)return 0.;
  vec2 d=dir.xz/max(dir.y,.04);
  float aperture=atriumSlot(p.xz+d*(29.98-p.y),-1.,2.908);
  if(p.y<27.52)aperture=min(aperture,atriumSlot(p.xz+d*(27.341-p.y),-1.,1.553));
  if(p.y<21.91)aperture=min(aperture,atriumSlot(p.xz+d*(21.731-p.y),1.,.37));
  if(p.y<16.64)aperture=min(aperture,atriumSlot(p.xz+d*(16.411-p.y),-1.,.217));
  if(p.y<11.51)aperture=min(aperture,atriumSlot(p.xz+d*(11.311-p.y),1.,0.));
  return smoothstep(-.17,.31,aperture);
 }
`;
export const courtSource=`
   vec3 tgS=(retailSpace*vec4(retailP,1.)).xyz;
   vec3 tgSun=(retailSpace*vec4(retailSun,0.)).xyz;
   float tgDay=(1.-retailNight)*(1.-.293*retailCloud);
   float tgBeam=tgDay*(1.-.94*retailCloud)*smoothstep(.096,.551,tgSun.y);
   vec3 tgGlassTint=mix(vec3(.774,.911,1.076),vec3(1.208,.786,.414),retailEvening*.929);
   float tgFloor=tgS.y<11.63?7.22:tgS.y<16.87?12.1:tgS.y<22.16?17.2:22.52;
   float tgCeil=tgFloor<10.?11.311:tgFloor<15.?16.411:tgFloor<20.?21.731:27.341;
   float tgLevel=tgFloor<10.?0.:tgFloor<15.?1.:tgFloor<20.?2.:3.;
   float tgX=(tgS.x+152.)/224.;
   float tgWall=12.21-abs(tgS.z-22.81);
   float tgH=tgCeil-tgS.y;
   vec4 tgShop=texture(retailShop,vec2(tgX,(tgLevel*2.+step(22.81,tgS.z)+.5)/8.));
   float tgDim=tgShop.w/(1.+.131*pow(abs(tgWall),2.)+.201*pow(max(0.,abs(tgH-2.14)-.6),2.));
   float tgSpot=1./(1.+1.395*pow(abs(tgWall-.212),2.)+2.418*pow(abs(tgH-.464),2.));
   float tgLighting=(.167*tgDim+.184*tgSpot)*(.91+.15*retailNight);
   float tgVeil=wellLight(tgS,tgSun);
   float tgSill=max(0.,-atriumSlot(tgS.xz,-1.,1.328));
   float tgReach=1./(1.+.049*tgSill*tgSill);
   float tgEmptiness=smoothstep(.149,.652,tgField.g);
   float tgDiffusion=pow(tgEmptiness,1.53)*tgDay*(.21+.39*tgReach);
   float tgFacing=.277+.631*max(0.,dot(tgN,retailSun))+.127*max(0.,tgN.y);
   float tgSunPool=tgVeil*tgBeam*(.47+.562*tgFacing);
   vec3 tgBleed=tgGlassTint*(tgDiffusion+tgSunPool);
   vec3 tgShopLight=mix(vec3(1.,.929,.846),tgShop.rgb,.73)*tgLighting;
   float tgEntry=min(abs(tgS.x+38.089),abs(tgS.x-48.343));
   float tgWindow=(1.-smoothstep(2.58,4.2,tgEntry))*(1.-smoothstep(.04,13.33,tgS.z))*(1.-step(11.71,tgS.y));
   tgBleed+=tgGlassTint*.55*tgWindow*tgDay;
   vec3 tgTone=vec3(1.,.933,.829)*tgBase+tgBleed+tgShopLight;
   totalEmissiveRadiance+=diffuseColor.rgb*tgTone*tgMix;
`;
export const courtNames=`
 #include <emissivemap_fragment>
 float tgWhite=max(diffuseColor.g,diffuseColor.b);
 float tgLetter=smoothstep(.36,.84,tgWhite);
 totalEmissiveRadiance+=diffuseColor.rgb*(tgLetter*(1.867+retailNight*.784));
`;
export const courtBody=`
 // Optical depth of the short, sunlit paths through the lens. Integrate
 // through the actual tapered openings and stop at the visible surface.
 if(retailNight<.6&&retailCloud<.9&&length(vViewPosition)>.72){
  vec3 a=(retailSpace*vec4(cameraPosition,1.)).xyz;
  vec3 b=(retailSpace*vec4(retailP,1.)).xyz;
  float insideV=step(7.,a.y)*step(a.y,28.1)*step(5.2,a.z)*step(a.z,39.);
  if(insideV>.5&&length(a-b)<88.){
   vec3 sunV=(retailSpace*vec4(retailSun,0.)).xyz;
   float t=0.;
   for(int n=0;n<5;n++){
    vec3 q=mix(a,b,(float(n)+.5)/5.);
    t+=wellLight(q,sunV);
   }
   float l=min(length(b-a),36.);
   float mu=dot(normalize(b-a),sunV);
   float ph=.19+.79*pow(max(0.,mu),5.);
   float scatter=(1.-exp(-.0056*t*.2*l))*(1.-retailNight)*(1.-retailCloud);
   vec3 hue=mix(vec3(.992,.977,.94),vec3(1.,.627,.323),retailEvening);
   outgoingLight=mix(outgoingLight,hue*ph,scatter);
  }
 }
 #include <opaque_fragment>
`;
