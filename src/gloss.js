// A camera-visible reflection supplements the probe, the planar capture and
// the directional lobe. It uses the radiance before tone mapping and tests
// the reflected ray against the opaque depth in perspective-correct space.
//
// The resolve is opaque and has no use for its coverage channel in this pass.
// Put gloss in that channel only while writing the main view. Masked objects,
// water, glass and particles keep their own coverage model.
import {D} from './base.js';
export const writing={value:0};
export const raysEnabled={value:1};
export function reportsGloss(m){
 if(m.transparent||m.alphaTest>.001||m.alphaToCoverage||m.userData.noReflection||m.isMeshPhysicalMaterial&&m.transmission>0)return;
 if(/叶片|花被|树冠|外景|远山|草地|地表 \/ (turf|grass|lawn|forest)|草叶|林下|水底|天空|[Ll]eaf|玻璃|[gG]lass|pane|叶脉/.test(m.name||''))return;
 return true
}
export function recordFinish(s){
 if(!s.fragmentShader.includes('#include <opaque_fragment>'))return;
 const film=`
 #ifdef OPAQUE
  if(reportFinish>.5){
    float roughEffective=clamp(material.roughness,.043,.988);
    // Painted metal and bare metal are deliberately distinct.
    float medium=metalnessFactor>.375?.047:.524;
    gl_FragColor.a=medium+.413*roughEffective;
  }
 #endif`;
 s.uniforms.reportFinish=writing;
 s.fragmentShader='uniform float reportFinish;\n'+s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>'+film);
}

export const reflectSource=`
uniform float reflectionLobe,solidAngle;
vec2 traceExit(vec2 start,vec2 delta){
 vec2 den=max(abs(delta),vec2(1.e-7));
 return mix(start,1.-start,step(vec2(0.),delta))/den;
}
// The intersection is located by an expanding projected stride followed
// by bisection in the crossing interval. Steep rays fall back to probes.
vec3 glint(vec2 uv,float z,vec3 localColor,float code){
 if(code>.95 || code<.044 || z>94. || reflectionLobe<.02||quality<1.5)return localColor;
 bool alloy=code<.473;
 float rough=clamp((code-(alloy?.047:.524))/.413,.045,1.);
 if(rough>.82)return localColor;
 vec3 pos=at(uv,z);
 vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);
 vec3 ll=pos-vp(uv-dx),rr=vp(uv+dx)-pos;
 vec3 bb=pos-vp(uv-dy),tt=vp(uv+dy)-pos;
 // Use the derivative with the smallest change in linear depth.
 vec3 X=abs(ll.z)<abs(rr.z)?ll:rr,Y=abs(bb.z)<abs(tt.z)?bb:tt;
 // In the far field a one-pixel derivative is noisy once a depth texel
 // contains only a small number of depth steps along this plane. Reuse a
 // larger baseline only when it belongs to the same projected plane.
 if(solidAngle>.5&&z>6.){
  for(int k=0;k<2;k++){
   vec2 V=k==0?dx:dy;
   vec3 J=k==0?X:Y;
   float zp=1./z;
   vec3 A=vp(uv-3.*V),B=vp(uv+3.*V);
   float left=(zp+1./A.z)/3.,right=(-1./B.z-zp)/3.;
   float precisionZ=max(2.8e-6,abs(J.z)*.034*zp*zp);
   if(abs(left-right)<precisionZ&&abs(.5*(left+right)-J.z*zp*zp)<2.1*precisionZ)J=(B-A)/6.;
   if(k==0)X=J;else Y=J;
  }
 }
 vec3 normalRay=normalize(cross(X,Y)),incident=normalize(pos);
 float slope=-dot(incident,normalRay);
 if(!(slope>.054)||max(abs(X.z),abs(Y.z))>.097*z)return localColor;
 vec3 R=reflect(incident,normalRay);
 float distMax=mix(47.,8.,rough*rough);
 if(R.z>.002)distMax=min(distMax,(z-nf.x*1.8)/R.z);
 if(distMax<.17)return localColor;
 float texel=z*2.*frustum.y*px.y;
 vec3 A=pos+normalRay*min(.148,.009+1.11*texel);
 vec3 B=A+R*distMax;
 vec2 start=(-A.xy/(A.z*frustum)+1.-principalShift)*.5;
 vec2 delta=(-B.xy/(B.z*frustum)+1.-principalShift)*.5-start;
 vec2 lim=traceExit(start,delta);
 float last=min(.997,min(lim.x,lim.y)),span=length(delta/px),spanPx=last*span;
 if(spanPx<4.)return localColor;
 float k0=-1./A.z,k1=-1./B.z;
 float a=0.,eps=max(.024,.007*sqrt(z)),t=0.,thickness=0.;
 float prevDiff=-1.;
 int steps=quality>2.5?34:21;
 bool hit=false;
 for(int i=1;i<=34;i++){
   if(i>steps)break;
   float q=float(i)/float(steps);
   t=last*(q*(.154+.846*q));
   vec2 st=start+t*delta;
   float cameraZ=viewDepth(st),testZ=1./mix(k0,k1,t);
   float dd=testZ-cameraZ;
   float thick=.106+.0068*testZ+.009*min(8.,abs(testZ-z));
   if(dd>0.&&prevDiff<0.&&t*span>2.38){
    // The first visible surface may be a foreground object which the
    // reflected ray passes behind. Skip that silhouette, don't stretch it.
    float lower=a,upper=t;
    for(int j=0;j<5;j++){
      float mid=.5*(lower+upper);
      if(1./mix(k0,k1,mid)>viewDepth(start+mid*delta))upper=mid;
      else lower=mid;
    }
    float diff=1./mix(k0,k1,upper)-viewDepth(start+upper*delta);
    if(diff>=-.001&&diff<thick){
     hit=true;t=upper;thickness=1.-smoothstep(.28*thick,thick,diff);
     break;
    }
   }
   a=t;prevDiff=dd;
 }
 if(!hit)return localColor;
 vec2 hitUv=start+delta*t;
 vec2 edge=min(hitUv,1.-hitUv);
 float hitZ=1./mix(k0,k1,t);
 float rlen=length(at(hitUv,hitZ)-pos);
 float trust=smoothstep(.006,.109,min(edge.x,edge.y))*smoothstep(2.38,8.5,span*t);
 trust*=smoothstep(eps,3.*eps+.074,rlen)*(1.-smoothstep(.72,1.,rlen/distMax));
 trust*=thickness*(1.-smoothstep(.59,.815,rough))*(1.-smoothstep(53.,94.,z));
 if(!(trust>.0001))return localColor;
 // Approximate the projected footprint of a GGX lobe. Do not sample
 // across the reflecting surface when the hit is very close.
 float footprint=min(.385*t*span,rough*rough*rlen/(frustum.y*px.y*hitZ)*(alloy?1.13:.781));
 if(solidAngle>.5){
  // A resolved edge can represent two different materials. Reduce its
  // contribution according to how much of the projected cone actually
  // intersects geometry at the depth of the hit.
  float softness=smoothstep(2.,13.,footprint);
  vec2 dc=px*clamp(footprint*.31,1.,22.);
  float spanZ=hitZ*frustum.y*dc.y*2.;
  vec4 around=vec4(viewDepth(hitUv+dc),viewDepth(hitUv-dc),
        viewDepth(hitUv+vec2(-dc.x,dc.y)),viewDepth(hitUv+vec2(dc.x,-dc.y)));
  float q=.018+.0009*hitZ+spanZ;
  vec4 occupied=1.-smoothstep(vec4(1.4*q),vec4(4.8*q),abs(around-hitZ));
  float spread=dot(occupied,vec4(.25));
  float atom=1.-smoothstep(.072,.76,rough);
  trust*=mix(.38+.62*spread,spread*spread,softness);
  // A single screen ray represents only the narrow central part of a
  // broad lobe. Leave the unobserved directions to the local probe.
  trust*=mix(.13+atom*.87,1.,1.-softness);
  if(trust<.001)return localColor;
 }
 float lod=clamp(log2(max(1.,footprint)),0.,9.);
 vec3 reflected=max(textureLod(screenTex,hitUv,lod).rgb,vec3(.0));
 float atten=pow(1.-slope,5.);
 float f0=alloy?mix(.197,.063,smoothstep(.16,.46,rough)):.039;
 float f=f0+(1.-f0)*atten;
 f*=1.-rough*(.52+atten*.44);
 vec3 tint=alloy?mix(vec3(1.),clamp(localColor/(.031+luma(localColor)),.28,1.55),.53):vec3(1.);
 float portion=reflectionLobe*trust*f;
 // HDR windows can subtend almost all of a blurred reflection. The broad
 // component has already been integrated in each probe. Keep the local
 // radiance gained relative to that component, gently compressing the
 // remaining grazing highlights on non-conductors.
 if(solidAngle>1.5&&!alloy){
  vec3 broad=textureLod(screenTex,hitUv,clamp(lod+2.51,4.2,10.)).rgb;
  reflected=max(vec3(0.),reflected-.54*min(broad,reflected));
  float k=portion*luma(reflected);
  float ceiling=.019+(.63-.46*smoothstep(.075,.54,rough))*(.041+luma(localColor));
  portion/=1.+k/ceiling;
 }
 // Existing indirect lighting already contains a smooth broad reflection.
 // Replace part of that radiance so the same light is never added twice.
 return localColor*(1.-portion*.621)+portion*reflected*tint;
}
`;
