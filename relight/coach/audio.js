import {D,clamp,signal as U,rng} from '../../src/base.js';

// All sound follows the campus mixer's enable, mute and suspend controls.
// The road and motor are generated continuously, with no extra media files.
export function driveline(q){
  let bus=q.bus,ctx,master,bearings,drive,fan,rubber,spray,inverter,air,body,wiper,last=-1;
  let pressure=false,relay=false,noise;
  const live=[];
  function connect(c,out){
    ctx=c;
    master=ctx.createGain();master.gain.value=.71;master.connect(out);
    let buffer=noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate);
    let random=rng(112),x=buffer.getChannelData(0);
    for(let i=0;i<x.length;i++)x[i]=random()*2-1;
    function texture(kind,hz,q){
      const m=c.createGain(),src=c.createBufferSource(),f=c.createBiquadFilter();
      src.buffer=buffer;src.loop=true;f.type=kind;f.frequency.value=hz;f.Q.value=q;m.gain.value=0;
      src.connect(f);f.connect(m);m.connect(master);src.start(0,random()*1.6);
      live.push(src);return {src,f,m}
    }
    function tone(kind,hz){
      const m=c.createGain(),src=c.createOscillator();
      src.type=kind;src.frequency.value=hz;m.gain.value=0;
      src.connect(m);m.connect(master);src.start();live.push(src);
      return {src,m}
    }
    bearings=texture('lowpass',280,.7);
    rubber=texture('bandpass',450,.9);
    spray=texture('bandpass',3800,.71);
    air=texture('bandpass',1460,.72);
    fan=texture('lowpass',630,1.3);
    wiper=texture('bandpass',1230,.81);
    drive=tone('sine',70);inverter=tone('sine',218);body=tone('sine',44);
  }
  const adjust=(p,v,dt=.087)=>p.setTargetAtTime(v,ctx.currentTime,dt);
  function burst(hz,gain,decay){
    const src=ctx.createBufferSource(),v=ctx.createGain(),f=ctx.createBiquadFilter();
    const now=ctx.currentTime;
    f.type='bandpass';f.Q.value=decay<.05?3.5:.71;f.frequency.value=hz;
    v.gain.setValueAtTime(.00001,now);v.gain.linearRampToValueAtTime(gain,now+.0038);
    v.gain.exponentialRampToValueAtTime(.00001,now+decay);
    src.buffer=noise;src.connect(f);f.connect(v);v.connect(master);
    src.start(now,1.72,decay+.006)
  }
  function update(t){
    if(!D.sound?.enabled||D.sound.context?.state!=='running')return;
    if(!ctx)connect(D.sound.context,D.sound.tap);
    if(t-last>=0&&t-last<.038)return;
    const dt=t-last;last=t;
    const v=clamp(bus.speed/7.13,0,1),wet=U.wet.value;
    const a=clamp(bus.accel,-3,1.6),load=clamp(Math.abs(a)*.58,0,1);
    const running=clamp(v*9,0,1);
    adjust(fan.m.gain,.017+.006*running);
    adjust(rubber.m.gain,(.004+.072*v)*running);
    adjust(rubber.f.frequency,375+480*v);
    adjust(rubber.src.playbackRate,.41+1.2*v);
    adjust(bearings.m.gain,.20*running*(.28+.72*v));
    adjust(bearings.f.frequency,111+139*v);
    adjust(spray.m.gain,wet*.054*v);
    adjust(air.m.gain,.014*running*Math.max(0,-a-.67));
    const blade=bus.model.wipers.drive;
    const sweep=clamp(Math.abs(blade.theta-blade.last)/Math.max(.004,dt)*.28,0,1);
    adjust(wiper.m.gain,.022*sweep,.054);
    adjust(wiper.f.frequency,930+535*blade.theta);
    const next=!!q.signal&&q.elapsed%.8<.425;
    if(next!==relay)burst(next?1296:877,.061,.044);
    relay=next;
    if((q.slow||q.hard)&&bus.speed>1)pressure=true;
    if(pressure&&bus.speed<.04){burst(3310,.072,.48);pressure=false}
    if(bus.speed>1&&!q.slow&&!q.hard)pressure=false;
    adjust(body.src.frequency,38+18*v);
    adjust(body.m.gain,.013*running);
    adjust(drive.src.frequency,78+298*v,.048);
    adjust(drive.m.gain,(.0023+.014*load)*running);
    adjust(inverter.src.frequency,365+742*v,.048);
    adjust(inverter.m.gain,(.0006+.0028*load)*running);
  }
  function dispose(){
    if(!ctx)return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0,ctx.currentTime,.035);
    for(let node of live)node.stop(ctx.currentTime+.22);
    setTimeout(()=>master.disconnect(),250)
  }
  return {update,dispose}
}
