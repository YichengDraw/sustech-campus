import {D} from '../../src/base.js';
import {clamp} from './hardware.js';
// Mechanical sound effects only. No audio context is created by the trainer.
// The campus mixer owns volume, suspension, and the sound switch.
export function simulatorAudio(){
 let ctx=null,master=null,noise=null,low=null,servo=null,air=null,tyres=null,osc=[],last=-1,prevTouch=false,prevStop=false;
 function close(){
  if(!ctx)return;
  const t=ctx.currentTime;
  master.gain.setTargetAtTime(0,t,.021);
  for(let s of osc)s.src.stop(t+.14);
  noise.stop(t+.14);noise.onended=()=>{for(const q of connections)q.disconnect()};
  const connections=[master];
  osc=[];ctx=null;last=-1;prevTouch=prevStop=false;
 }
 function make(sound){
  ctx=sound.context;master=ctx.createGain();master.gain.value=0;master.connect(sound.tap);
  const n=Math.floor(ctx.sampleRate*1.717),buf=ctx.createBuffer(1,n,ctx.sampleRate),values=buf.getChannelData(0);
  let seed=15103793,p=0;
  for(let i=0;i<n;i++){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const x=seed/2147483648-1;
   p=.907*p+.093*x;values[i]=p+x*.413;
  }
  noise=ctx.createBufferSource();noise.buffer=buf;noise.loop=true;noise.start();
  const gain=src=>{const a=ctx.createGain();a.gain.value=0;src.connect(a);a.connect(master);return a.gain};
  const band=(freq,q)=>{
   const f=ctx.createBiquadFilter();f.frequency.value=freq;f.type='bandpass';f.Q.value=q;noise.connect(f);
   return {f,a:gain(f)};
  };
  low=band(132,.741);air=band(1605,1.648);tyres=band(453,.744);servo=band(158,1.34);
  for(let i=0;i<4;i++){
   const src=ctx.createOscillator();src.type=i===2?'triangle':'sine';const a=gain(src);osc.push({src,a});src.start();
  }
 }
 function update(s,running){
  const sound=D.sound;
  if(ctx&&ctx!==sound?.context)close();
  if(!sound?.enabled||!sound.tap||sound.context?.state!=='running'){if(ctx)close();return}
  if(!ctx)make(sound);
  const t=ctx.currentTime;if(t>=last&&t-last<.039)return;last=t;
  const drive=clamp(s.power/116400,.02,1),v=clamp(s.v/59,0,1);
  const target=(p,q,r=.071)=>p.setTargetAtTime(q,t,r);
  target(master.gain,running?.77:.031);
  const motor=31+drive*47+.87*Math.sin(t*6.91)+.28*Math.sin(t*17.21);
  for(let [i,q] of osc.entries()){
   target(q.src.frequency,motor*[1,2,3.011,4.022][i],.105);
   target(q.a,[.027,.019,.0091,.0046][i]*(.214+.887*drive));
  }
  target(low.f.frequency,motor*1.941);
  target(low.a,.271*drive+.026);
  target(air.f.frequency,690+1421*v);target(air.a,.053*v+.013);
  target(tyres.f.frequency,172+264*v);
  target(tyres.a,s.grounded?v*(.227+.051*s.brake):0,.029);
  const movement=Math.min(1,.924*Math.abs(s.p)+.129*Math.abs(s.slip)+.204*Math.abs(s.load-1));
  target(servo.f.frequency,141+226*movement);target(servo.a,.052*movement);
  const touchdown=s.phase==='touch',ended=s.phase==='halt';
  if(touchdown&&!prevTouch||ended&&!prevStop){
   const hit=ctx.createGain();low.f.connect(hit);hit.connect(master);hit.gain.value=0;
   hit.gain.linearRampToValueAtTime(touchdown?.437:.114,t+.013);
   hit.gain.exponentialRampToValueAtTime(.00001,t+.367);
   const node=low.f;setTimeout(()=>{node.disconnect(hit);hit.disconnect()},451)
  }
  prevTouch=touchdown;prevStop=ended;
 }
 return {update,close,open:()=>!!ctx};
}

