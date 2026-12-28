import {D,T,V,clamp,signal as U} from './base.js';
// Scene-referred, centre-weighted camera metering. A 64 × 40 lattice is
// reduced in two passes in linear HDR. The second stage holds exposure in
// stops so a turn towards a window and a walk into shade settle differently.
const measure=`
uniform sampler2D negative;
void main(){
 vec4 s=vec4(0.);
 for(int j=0;j<4;j++)for(int i=0;i<4;i++){
  vec2 t=(floor(gl_FragCoord.xy)*4.+vec2(float(i),float(j))+.5)/vec2(64.,40.);
  vec2 d=t*2.-1.;
  vec3 rgb=texture2D(negative,t).rgb;
  float y=clamp(luma(rgb),.002,9.);
  float range=viewDepth(t);
  float ground=1.-smoothstep(65.,154.,range);
  float wt=(.225+exp(-1.426*dot(d,d)))*mix(.082,1.,ground);
  wt*=1.-.75*smoothstep(2.,7.,y);
  s+=vec4(wt*log2(y),wt,wt*(1.-smoothstep(9.,29.,range)),wt*smoothstep(.62,1.94,y));
 }
 gl_FragColor=s*(1./16.);
}
`;
const adapt=`
uniform sampler2D lattice,previous;
uniform float darkness,enclosure,panelCloud,lightningV,frameDt,resetEye,evComp;
void main(){
 vec4 s=vec4(0.);
 for(int j=0;j<10;j++)for(int i=0;i<16;i++){
  s+=texture2D(lattice,(vec2(float(i),float(j))+.5)/vec2(16.,10.));
 }
 s/=max(.001,s.y);
 float localSpace=enclosure*smoothstep(.22,.84,s.z);
 float y=s.x,bright=s.w;
 // Protect highlights without forcing dark wood, blackboards or night skies
 // to middle grey. Small lamps are allowed to clip as in a practical camera.
 float key=mix(mix(-2.46,-5.10,darkness),mix(-2.517,-2.82,darkness),localSpace);
 float contrast=mix(.278,.404,localSpace);
 float ev=clamp((key-y)*contrast-.136*smoothstep(.116,.51,bright),-.421-.389*darkness,.418-.013*darkness+.199*localSpace);
 // The shadowed part of the scene should stay dark under a canopy.
 // The iris retains more of the exposure difference between sky and room.
 float overcast=smoothstep(.14,.9,panelCloud);
 // Open up when metering sun-shaded masonry. Preserve the toe under a
 // roof and the dark exterior at night.
 float iris=(1.-darkness)*mix(.112+.131*overcast,.166+.122*overcast,localSpace);
 iris-=(1.-darkness)*(1.-localSpace)*.136*smoothstep(-2.1,-.49,-y-4.8);
 float aim=ev+mix(.002,.114,localSpace)+darkness*mix(.402,-.166,localSpace)+evComp-iris;
 float old=texture2D(previous,vec2(.5)).r;
 float k=1.-exp(-frameDt*(aim<old?3.36:1.84));
 float exposure=mix(old,aim,resetEye>.5?1.:k*(1.-.9*lightningV));
 gl_FragColor=vec4(exposure,y,localSpace,aim);
}
`;
export function exposure({r,pass,screen,reconstruct,u,camera}){
 const texture=(w,h)=>new T.WebGLRenderTarget(w,h,{type:__DEV__&&w===1?T.FloatType:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const lattice=texture(16,10),sides=[texture(1,1),texture(1,1)],loc=V(1e6,1e6,1e6),last=V(1e6,1e6,1e6);
 const m=pass(reconstruct+measure,{...u,negative:{value:null}});
 const k={lattice:{value:lattice.texture},previous:{value:null},enclosure:{value:0},darkness:U.night,frameDt:{value:0},resetEye:{value:1},panelCloud:U.cloud,lightningV:U.lightning,evComp:{value:0}};
 const next=pass(adapt,k);
 const lens={value:sides[0].texture};
 let front=1,night=0,checked=-100;
 function step(raw,dt){
  const p=camera.position;
  let cut=last.distanceToSquared(p)>144||Math.abs(U.night.value-night)>.62;
  night=U.night.value;last.copy(p);
  if(cut||loc.distanceToSquared(p)>.36||checked+.83<U.time.value){
   checked=U.time.value;loc.copy(p);
   let world=D.player?.world;
   // Sample overhead cover within a cone. Trees and narrow bridges shade the
   // lens less than the ceiling of a room.
   let count=0;
   if(world){
    let c=0;
    for(let [x,z] of [[0,0],[-.59,0],[.59,0],[0,-.59],[0,.59]]){
     const ray=world.ray(p,V(x,1,z).normalize(),15);
     if(ray)count+=ray.t<8?1:.72;c++
    }
    count/=c
   }
   k.enclosure.value=clamp(count,0,1);
  }
  m.uniforms.negative.value=raw.texture;
  screen(m,lattice);
  k.previous.value=sides[front].texture;
  k.frameDt.value=Math.min(.26,dt);
  k.resetEye.value=+cut;
  front=1-front;
  screen(next,sides[front]);
  lens.value=sides[front].texture
 }
 const controller=D.meter={step,lens,comp:k.evComp,cover:k.enclosure};
 controller.reset=()=>{last.setScalar(1e6);checked=-100};
 if(__DEV__)controller.inspect=()=>{
  const data=new Float32Array(4);
  r.readRenderTargetPixels(sides[front],0,0,1,1,data);
  return [...data].map(n=>+n.toFixed(3))
 };
 return controller
}

