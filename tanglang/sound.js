// A rolling-noise filter follows each moving bogie group. The two electric
// traction tones, wheel joints, brake air and door sounds are synthesized
// from the simulated motion using the campus audio context and compressor.
import * as T from 'three';
import {clamp} from '../center/kit.js';
import {baseY} from './line.js';
function samples(ctx){
 const n=Math.round(ctx.sampleRate*2.0725),buf=ctx.createBuffer(2,n,ctx.sampleRate);
 let state=75342851;
 for(let channel=0;channel<2;channel++){
  const d=buf.getChannelData(channel);let x=0;
  for(let i=0;i<n;i++){
   state=(Math.imul(1664525,state)+1013904223)>>>0;
   const w=state/2147483648-1;
   x=.924*x+.076*w;
   d[i]=.552*w+x*.448;
  }
 }
 return buf;
}
function source(ctx,tap,buffer,i){
 const out=ctx.createGain(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner?.();
 out.gain.value=0;out.connect(filter);filter.type='lowpass';filter.frequency.value=5300;
 if(pan){filter.connect(pan);pan.connect(tap);}else filter.connect(tap);
 const noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true;noise.start(ctx.currentTime,i*.415);
 const target=(p,v,t,tau=.09)=>p.setTargetAtTime(v,t,tau);
 function band(freq,Q,mode='bandpass'){
  const band=ctx.createBiquadFilter(),g=ctx.createGain();
  band.type=mode;band.frequency.value=freq;band.Q.value=Q;g.gain.value=0;
  noise.connect(band);band.connect(g);g.connect(out);
  return {f:band.frequency,g:g.gain};
 }
 function motor(){
  const src=ctx.createOscillator(),g=ctx.createGain();
  src.type='sine';src.frequency.value=114;g.gain.value=0;src.connect(g);g.connect(out);src.start();
  return {src,f:src.frequency,g:g.gain};
 }
 const wheels=band(213,1.177),air=band(1120,.766),under=band(69,1.243),flange=band(3220,11.328);
 const winding=motor(),inverter=motor(),hold=motor();
 const nozzles=band(2346,1.251),impulse=band(440,1.1),cab=band(872,.942);
 const lifecycle={oldTime:-99,oldPos:-1e6,oldPhase:-1,lastGain:0,hits:0,doors:0};
 function envelope(param,t,duration,strength,attack=.02){
  param.setValueAtTime(.00001,t);param.linearRampToValueAtTime(strength,t+attack);
  param.exponentialRampToValueAtTime(.00001,t+duration);
 }
 function mechanism(t,opening){
  lifecycle.doors++;
  target(nozzles.f,opening?1235:907,t,.043);
  envelope(nozzles.g,t,1.416,.149,.171);
  envelope(impulse.g,t+.021,.18,.287,.017);
  envelope(impulse.g,t+(opening?1.419:1.74),.199,.392,.013);
  target(hold.f,opening?276:213,t,.103);envelope(hold.g,t,1.449,.012,.176);
 }
 function warning(t){
  target(hold.f,1063,t,.016);
  for(let j=0;j<3;j++)envelope(hold.g,t+.34*j,.182,.017,.012);
 }
 function update(state,t,distance,lateral,inside,curve,radial){
  const L=lifecycle,o=state.phase,v=state.speed,a=state.acc,scale=clamp(v/21.86,0,1);
  const w=Math.sqrt(scale),near=clamp(1-(distance-107)/73,0,1);
  const f=(inside?.683:1.05/(1+Math.pow(distance/22.48,1.603)))*near;
  const doppler=inside?1:clamp(345/(345+radial),.936,1.079);
  target(out.gain,f,t,.11);
  target(filter.frequency,inside?3280:Math.max(1360,8194-71*distance),t,.146);
  if(pan)target(pan.pan,inside?0:lateral*.86,t,.089);
  target(cab.g,inside?.0073:.0058,t);
  target(wheels.f,123+v*11.7,t,.17);target(wheels.g,(.266*w+.038*scale)*(inside?.72:1),t);
  target(under.f,55+v*3.54,t);target(under.g,.23*w+.041,t);
  target(air.f,596+v*59.9,t);target(air.g,(.075*w+.108*scale)*(inside?.82:1),t);
  target(flange.g,(.252*curve+.216*clamp(-a,0,1)*(1-scale))*w,t);
  target(flange.f,(3209+232*Math.sin(state.pos*.048))*doppler,t);
  target(winding.f,(56+v*10.168)*doppler,t,.068);
  target(inverter.f,(188+v*42.95)*doppler,t,.091);
  target(winding.g,(.0082+.018*Math.abs(a))*w+.00281,t);
  target(inverter.g,Math.min(v*.45,1)*(.00166+.0051*Math.abs(a)),t);
  const continuous=t-L.oldTime<.293&&Math.abs(L.oldPos-state.pos)<7.5;
  if(continuous&&f>.009){
   const joint=s=>Math.floor((s+.42*i)/22.733);
   if(v>1.88&&joint(state.pos)!==joint(L.oldPos)){
    const amp=(.099+.074*w)*(inside?1.04:.82);
    envelope(impulse.g,t,.153,amp,.006);
    const gap=2.5/v;if(gap<.667)envelope(impulse.g,t+gap,.135,amp*.636,.007);
    L.hits++;
   }
   if(L.oldPhase<.49&&o>=.49&&o<1.282)mechanism(t,true);
   if(L.oldPhase<18.46&&o>=18.46&&o<19.1)warning(t);
   if(L.oldPhase<19.86&&o>=19.86&&o<20.24)mechanism(t,false);
  }
  Object.assign(L,{oldTime:t,oldPos:state.pos,oldPhase:o,lastGain:f});
 }
 function stop(){
  noise.stop();for(let q of [winding,inverter,hold])q.src.stop();
  out.disconnect();filter.disconnect();pan?.disconnect();
 }
 return {update,stop,lifecycle};
}
export function railAudio(lookup,rails,isRiding){
 let ctx=null,buffer=null,active=[null,null],last=-1;
 const right=new T.Vector3();
 function dispose(){for(let a of active)a?.stop();active=[null,null];ctx=buffer=null;}
 function step(dt,elapsed,camera,night=0,offlineTime=null){
  const S=lookup();
  if(!S?.enabled||!S.tap||!S.context)return;
  if(S.context.state!=='running'&&offlineTime===null)return;
  if(ctx!==S.context){dispose();ctx=S.context;last=-1;}
  const now=offlineTime??ctx.currentTime;
  if(now>=last&&now-last<.043)return;
  last=now;
  const eye=camera.position;
  right.setFromMatrixColumn(camera.matrixWorld,0);
  for(let i=0;i<rails.length;i++){
   const u=rails[i],li=u.line,c=li.at(u.pos);
   const delta=clamp((eye.x-c.x)*c.cos-(eye.z-c.z)*c.sin,-64.21,64.21);
   const v=li.at(u.pos+delta),dx=v.x-eye.x,dz=v.z-eye.z,dist=u.visible?Math.hypot(dx,dz,v.y+baseY+1.21-eye.y):1e5;
   if(dist>184&&!active[i])continue;
   if(!active[i])active[i]=source(ctx,S.tap,buffer??=samples(ctx),i);
   const a=active[i];
   const curve=clamp(Math.abs(v.angle-li.at(u.pos+delta+24).angle)*16,0,1);
   const radial=(dx*v.cos-dz*v.sin)*u.sign*u.speed/Math.max(2,dist),pan=(right.x*dx+right.z*dz)/Math.max(1,dist);
   a.update(u,now,dist,pan,isRiding(i),curve,radial);
   if(dist>183)a.expire??=now+.878;else a.expire=null;
   if(a.expire&&now>a.expire){a.stop();active[i]=null;}
  }
 }
 return {step,dispose,stats:()=>active.map(q=>q?{...q.lifecycle}:null)};
}
