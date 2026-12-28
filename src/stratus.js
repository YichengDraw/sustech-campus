import {resolveShafts} from './shafts.js';
import {skylineRay,valleyRead} from './airlight.js';
import {cloudLook,field} from './clouds.js';
import {D,T,V,signal as U} from './base.js';

export function skyField(){
 let v=D.data['clouds.bin'];
 const n=v?128:1;
 let tex=new T.Data3DTexture(v||new Uint8Array([107,127]),n,n,n);
 tex.format=T.RGFormat;tex.type=T.UnsignedByteType;tex.unpackAlignment=1;
 tex.wrapR=tex.wrapT=tex.wrapS=T.RepeatWrapping;
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 delete D.data['clouds.bin'];D.tex.vapor=tex;
 return {metCloud:{value:tex},metFlow:U.windFlow,metVis:U.airVis,metStorm:U.lightning,metRain:U.rainRate,metQ:{value:1}}
}

// Extinction and a short solar optical-depth march in the same 3-D field.
// The cloud deck descends, darkens and thickens with rain. Units are metres.
export const cloudMarch=`
uniform highp sampler3D metCloud;
uniform vec2 metFlow;
uniform float metRain,metStorm,metVis,metQ;
${cloudLook}
`;

export const lowMist=`
uniform mat3 airBasis;
uniform sampler2D airHeight;
uniform vec3 airEye,airColor,airSun;
uniform vec2 metFlow;
uniform highp sampler3D metCloud;
uniform float metRain,metStorm,metVis;
${field}
${skylineRay}
${valleyRead}
${resolveShafts}
vec3 atmospherePath(vec3 raw, vec3 offset, float z){
 float dis=length(offset);
 vec3 dir=offset/max(length(offset),.001);
 vec3 visibility=transmissionAt(vUv,z);
 float phase=dropPhase(dot(dir,airStar));
 if(z>nf.y*.997){
   float cut=(1.-smoothstep(.005,.26,dir.y))*smoothstep(.08,.97,1.-exp(-850./metVis));
   vec3 veil=mix(raw,airColor,cut*.795);
   // The sky already integrates the unobstructed line of sight.
   // Suppress only the locally occluded share of its single-scattered sun.
   float missing=(1.-visibility.y)*visibility.z;
   return veil*exp(-missing*(.057+.84*phase)*(1.-cloud));
 }
 float dim=clamp(1.-metVis/14500.,.0,1.);
 float rain=1.-exp(-metRain*.052);
 float seed=noise(gl_FragCoord.xy);
 vec3 q=airEye+offset;
 vec2 surfaceUV=(q.xz+vec2(1108.,1748.))/vec2(2696.,2808.);
 float top=texture2D(airHeight,surfaceUV).g*164.516;
 float openness=smoothstep(-12.,1.,q.y-top);
 vec3 sun=airSun;
 if(cloud>.018&&cloud<.93&&night<.9&&sun.y>.065){
   float bottom=cloudBase(cloud,rain),thick=cloudSpan(cloud,rain);
   vec3 p=q-vec3(metFlow.x*1.83,0.,metFlow.y*1.83);
   vec3 a=p+sun*max(0.,(bottom+.179*thick-p.y)/sun.y);
   vec3 b=p+sun*max(0.,(bottom+.351*thick-p.y)/sun.y);
   float base=cloudDensity(toCells(a,airSeconds),.179,cloud,rain).x;
   float topLayer=cloudDensity(toCells(b,airSeconds),.351,cloud,rain).x;
   float block=smoothstep(-.02,.168,max(base,topLayer));
   raw*=1.-block*.269*openness*(1.-night)*smoothstep(.012,.089,cloud)*(1.-smoothstep(.65,.93,cloud));
 }
 float value=.0;
 if(dis>2.){
  int k=quality>2.5?10:quality>1.5?7:4;
  vec3 origin=airEye-vec3(metFlow.x*.56,0.,metFlow.y*.56);
  for(int i=0;i<10;i++){
   if(i>=k)break;
   float h=(float(i)+.36+.25*seed)/float(k);
   vec3 p=origin+h*offset;
   float up=max(p.y-26.,0.);
   float falloff=exp2(-up*(.004+.006*dim));
   float variation=1.;
   if(dim>.37){
    vec2 moist=texture(metCloud,p*vec3(.0028,.0075,.0028)).rg;
    variation+=((moist.x-.46)*.89+(moist.y-.5)*.42)*dim;
   }
   value+=falloff*variation;
  }
  value/=float(k);
 }
 float coverage=mix(openness,1.,smoothstep(14.,55.,dis));
 vec3 horizon=horizonColour(dir,airColor,airStar,night,cloud);
 vec3 source=horizon*(1.-.184*rain)*(1.+.12*metStorm);
 raw=travelAir(raw,dir,dis,airEye,source,cloud,night,visibility.x);
 // The curved-ray table accounts for clear-air extinction. Residual droplets
 // and local humidity only contribute their excess over it.
 float flux=max(.000005,2.996/max(metVis,75.)-(.000095+.000086*cloud));
 float tau=min(9.,max(0.,value)*dis*flux*mix(.072,.98,coverage));
 float daylightPath=sunPathStrength*visibility.y;
 float lift=1.-smoothstep(450.,3970.,dis);
 vec3 forward=phase*sunRadiance*daylightPath;
 vec3 humid=source*(1.-.217*sunPathStrength*(1.-visibility.y)*lift);
 humid+=forward*(.67-.23*dim)*lift;
 vec3 ray=mix(raw,humid,1.-exp(-tau));
 float farFade=smoothstep(3350.,7750.,dis);
 return mix(ray,source,farFade);
}
`;

