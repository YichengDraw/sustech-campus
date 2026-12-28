// Sunlight along a view ray. Coordinates and path lengths are in metres.
// Query the live directional shadow near the observer, the foliage/building
// atlas beyond it, then the terrain atlas for ridgelines. A second integral
// follows the more concentrated aerosol in the bottom 150 m of the valley.
import {D,T,signal as U} from './base.js';
import {beam} from './daylight.js';
import {province} from './valley.js';
const v=value=>({value});
const integrate=`
 uniform highp sampler2DShadow shaftDepth,campusDepth,regionalDepth;
 uniform mat4 shaftLight,campusSun,mountainLight;
 uniform vec4 cascade;
 uniform vec3 regionalBias,airEye;
 uniform mat3 airBasis;
 uniform float metVis,sectorSeed;
 // Cross-fading two independent shadow maps prevents a camera-relative
 // cutoff on the ground floor and at an open window.
 float solarTransmission(vec3 local,vec3 whole,vec3 valley){
  vec2 skirt=min(local.xy,1.-local.xy);
  float near=smoothstep(.006,.099,min(skirt.x,skirt.y));
  if(local.z<0.||local.z>1.)near=0.;
  float t=1.;
  if(near<.9999){
   vec2 edge=min(whole.xy,1.-whole.xy);
   float f=smoothstep(.008,.033,min(edge.x,edge.y));
   if(f<.9999&&regionalBias.z>.001){
    vec2 gap=min(valley.xy,1.-valley.xy);
    float u=smoothstep(.006,.076,min(gap.x,gap.y));
    t=mix(t,texture(regionalDepth,valley-vec3(0.,0.,.000008)),u*regionalBias.z);
   }
   if(f>.0001)t=mix(t,texture(campusDepth,whole-vec3(0.,0.,.0000035)),f);
  }
  if(near>.0001)t=mix(t,texture(shaftDepth,local-vec3(0.,0.,.000014)),near);
  return t;
 }
 void main(){
  vec2 st=(floor(vUv/px)+.5)*px;
  float z=viewDepth(st);
  vec3 delta=airBasis*at(st,z);
  float radius=length(delta);
  vec3 d=delta/radius;
  float reach=min(radius,4400.);
  vec3 v0=(shaftLight*vec4(airEye,1.)).xyz;
  vec3 v1=mat3(shaftLight)*d;
  vec3 e0=(campusSun*vec4(airEye,1.)).xyz;
  vec3 e1=mat3(campusSun)*d;
  vec3 w0=(mountainLight*vec4(airEye,1.)).xyz;
  vec3 w1=mat3(mountainLight)*d;
  // Stratified samples on an adjustable quadratic coordinate. Midpoints
  // preserve the expected length; jitter decorrelates parallel surfaces.
  float u=noise(gl_FragCoord.xy+sectorSeed);
  int n=quality>2.5?48:quality>1.5?28:14;
  if(reach<36.)n=int(float(n)*.68);
  float stepL=1./float(n),curve=.18+.78*smoothstep(42.,615.,reach);
  float b=2.996/max(metVis,75.);
  vec4 k=vec4(0.);
  for(int i=0;i<48;i++){
   if(i>=n)break;
   float h=(float(i)+u)*stepL;
   float t=reach*h*mix(1.,h,curve);
   float ds=mix(1.,(2.*float(i)+1.)*stepL,curve);
   float transmit=solarTransmission(v0+v1*t,e0+e1*t,w0+w1*t);
   float y=max(0.,airEye.y+d.y*t-28.);
   float sky=ds*exp2(-1.4427*(b*t+y*.00091));
   float wet=sky*exp2(-.0084*y);
   k+=vec4(sky,wet,sky*transmit,wet*transmit);
  }
  vec2 unblocked=k.zw/max(vec2(.0001),k.xy);
  gl_FragColor=vec4(unblocked,k.y*stepL,log2(1.+z));
 }`;

export const resolveShafts=`
 uniform highp sampler2D unoccludedSun;
 uniform float sunPathStrength;
 uniform vec3 sunRadiance;
 uniform vec2 shaftPx;
 vec3 transmissionAt(vec2 st,float z){
   if(sunPathStrength<.001)return vec3(1.,1.,0.);
   vec2 center=st/shaftPx-.5,u=floor(center);
   vec2 f=center-u;
   float h=log2(1.+z);
   vec4 moment=vec4(0.);
   // A depth-weighted reconstruction never blurs the far sky onto a book,
   // a lamp shade or the silhouette of an overhanging eave.
   for(int y=0;y<=1;y++)for(int x=0;x<=1;x++){
    vec2 q=vec2(float(x),float(y));
    vec4 k=texture2D(unoccludedSun,(u+q+.5)*shaftPx);
    vec2 s=1.-abs(q-f);
    float w=s.x*s.y/(.0001+pow(abs(h-k.w),2.));
    moment+=vec4(k.xyz,1.)*w;
   }
   return mix(vec3(1.,1.,0.),moment.xyz/max(.000001,moment.w),sunPathStrength*smoothstep(.002,.16,moment.w));
 }
 float dropPhase(float mu){
  const float g=.694;
  float q=1.+g*g-2.*g*clamp(mu,-1.,1.);
  return (1.-g*g)*.07957747*inversesqrt(q*q*q);
 }
`;
export function shafts({r,camera,climate,screen,u,reconstruct,pass,air}){
 let light=null;
 const shaftPx=v(new T.Vector2()),sunPathStrength=v(0),unoccludedSun=v(null);
 const controls={unoccludedSun,sunPathStrength,shaftPx,sunRadiance:beam};
 const strength=v(1),sectorSeed=v(0),shaftDepth=v(null);
 const q=D.sunCoverage;
 if(!q)return {controls,setup(){},render(){}};
 const shadow=climate.sun.shadow;
 const sector=pass(reconstruct+integrate,{...u,...air,...q.uniforms,...province,
  shaftLight:v(shadow.matrix),shaftDepth,sectorSeed});
 const state=D.airShadow={strength,sectorSeed};
 function setup(w,h,q){
  light?.dispose();
  const s=q>2?.5:q>1?.395:.286;
  let width=Math.floor(w*s),height=Math.floor(h*s);
  shaftPx.value.set(1/width,1/height);
  light=new T.WebGLRenderTarget(width,height,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  unoccludedSun.value=light.texture
 }
 function render(){
  let active=q.uniforms.cascade.value.z*strength.value;
  const near=shadow.map?.depthTexture;
  if(active<.0001||!near?.compareFunction||!province.regionalDepth.value||!q.uniforms.campusDepth.value)active=0;
  sunPathStrength.value=active;
  if(active>0){shaftDepth.value=near;screen(sector,light)}
 }
 return {controls,setup,render}
}

