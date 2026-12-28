import {T,V} from './base.js'
// Finite angular light source. At an obstruction distance d the penumbra
// radius on a plane normal to the sun is d tan(angular radius).
// PCSS: R. Fernando, developer.download.nvidia.com/SDK/9.5/Samples/MEDIA/docPix/docs/PCSS.pdf
// Instead of a second depth texture we estimate the integral of blocker
// survival with five hardware comparison rays, in the solar camera's metres.
const source=T.ShaderChunk.shadowmap_pars_fragment
function inject(){
 // Preserve the hardware kernel and its per-pixel rotation. A negative
 // radius passes tan(apparent radius) divided by texel width in metres.
 const marker='vec2 radius = shadowRadius * texelSize;'
 if(!source.includes(marker))return false
 T.ShaderChunk.shadowmap_pars_fragment=source.replace(marker,`
  float physicalWidth=shadowRadius;
  if(shadowRadius<0.){
   float freq=-shadowRadius;
   // A light-facing depth field, stratified along 38 m of the cone.
   // At each depth the hardware comparison simultaneously tests the
   // four neighbouring samples. Positive bias is toward the light.
   vec3 q=shadowCoord.xyz;
   vec2 d=texelSize*freq;
   float meanDepth=38.
     -2.1 *texture(shadowMap,q+vec3( d.x*.6,  d.y*.2, -1.05/669.))
     -4.3 *texture(shadowMap,q+vec3(-d.x*1.1, d.y*1.6,-4.25/669.))
     -6.8 *texture(shadowMap,q+vec3(-d.x*2.4,-d.y*2.7,-9.80/669.))
     -10.4*texture(shadowMap,q+vec3( d.x*2.9,-d.y*6.3,-18.4/669.))
     -14.4*texture(shadowMap,q+vec3( d.x*5.2, d.y*8.3,-30.8/669.));
   physicalWidth=clamp(meanDepth*freq,.84,9.6);
  }
  vec2 radius=physicalWidth*texelSize;
 `)
 return true
}
const installed=inject(),point=V()
const primes=[11,13,17,19,23,29,31,37]
const frac=v=>v-Math.floor(v)
export function sourcePoint(weather,aim,look,r,u,footprint){
 const k=weather.disc,photo=k&&k.n>1&&weather.quality>0,shadow=weather.shadow
 if(!installed||weather.pinholeSun||(!photo&&weather.quality<2)){
  shadow.radius=2;return aim
 }
 const app=.00465
 if(photo){
   // Different permutations for shutter time, lens pupil, solar disk,
   // and texel phase. Reusing a direction for every frame avoids flicker.
   const j=k.j,n=k.n
   let s=((j*primes.find(x=>n%x)+.5)%n)/n
   // Approximate limb darkening from centre to edge, inverse radial CDF.
   let rr=s
   for(let a=0;a<3;a++){
    const mu=Math.sqrt(1-rr)
    rr=Math.min(1,Math.max(0,rr-(rr+1-mu*mu*mu-2*s)/(1+1.5*mu)))
   }
   const phi=6.28318530718*frac((j+.5)*.61803398875)
   let radius=app*Math.sqrt(rr)
   point.copy(aim).addScaledVector(r,Math.cos(phi)*radius).addScaledVector(u,Math.sin(phi)*radius).normalize()
   look.addScaledVector(r,(frac(.5+j*.754877666247)-.5)*footprint)
   look.addScaledVector(u,(frac(.5+j*.569840290998)-.5)*footprint)
   shadow.normalBias=.00093+.545*footprint;shadow.bias=-(.00074+.242*footprint)/669
   shadow.radius=0
   return point
 }
 shadow.normalBias=.00092+.878*footprint
 shadow.bias=-(.00084+.394*footprint)/669
 shadow.radius=-app/footprint
 return aim
}

