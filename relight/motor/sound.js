import {D,rng,clamp} from '../../src/base.js';

// An electric final drive, rolling contact, tyre spray and impacts. Every
// source goes through the existing sound switch in the campus mixer.
export function carAudio(q,view){
  let ctx,master,noise,live=[],road,wind,casing,scrub,gear,rotor,hub,wiper,last=-1,hit=0;
  let beeper,nextPulse=0,until=0;
  function gain(){
    const g=ctx.createGain();g.gain.value=0;g.connect(master);return g
  }
  function start(c){
    ctx=c;master=c.createGain();master.gain.value=.0;master.connect(D.sound.tap);
    const rand=rng(3375);
    noise=ctx.createBuffer(1,c.sampleRate*3,c.sampleRate);
    const data=noise.getChannelData(0);
    for(let n=0;n<data.length;n++)data[n]=2*rand()-1;
    function layer(type,frequency,resonance){
      const src=c.createBufferSource(),m=gain(),f=c.createBiquadFilter();
      src.buffer=noise;src.loop=true;f.type=type;f.frequency.value=frequency;f.Q.value=resonance;
      src.connect(f);f.connect(m);src.start(0,2*rand());live.push(src);
      return {src,m:m.gain,f:f.frequency}
    }
    function sine(){
      const src=c.createOscillator(),m=gain();src.type='sine';src.connect(m);src.start();
      live.push(src);return {m:m.gain,f:src.frequency}
    }
    road=layer('bandpass',385,.8);wind=layer('lowpass',780,.63);
    casing=layer('bandpass',133,.92);scrub=layer('bandpass',1543,1.9);
    hub=layer('bandpass',3700,.61);wiper=layer('bandpass',1031,.85);
    rotor=sine();gear=sine();beeper=sine();beeper.f.value=843
  }
  function strike(level){
    for(const [f,d,g] of [[132,.276,.521],[712,.11,.26],[2668,.082,.11]]){
      const src=ctx.createBufferSource(),a=gain(),filter=ctx.createBiquadFilter(),t=ctx.currentTime;
      src.buffer=noise;filter.type='bandpass';filter.frequency.value=f;filter.Q.value=.92;
      src.connect(filter);filter.connect(a);
      a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(level*g,t+.003);
      a.gain.exponentialRampToValueAtTime(.0001,t+d);
      src.start(t,.864,d+.011)
    }
  }
  const adjust=(p,v,s=.067)=>p.setTargetAtTime(v,ctx.currentTime,s);
  function update(t){
    if(!D.sound?.enabled||D.sound.context?.state!=='running'){
      if(ctx)adjust(master.gain,0,.029);
      return
    }
    if(!ctx)start(D.sound.context);
    if(t>last&&t-last<.029)return;last=t;
    const cabin=view.inside(),s=Math.min(q.speed,24),fraction=s/20,v=clamp(fraction*9,0,1),motor=Math.abs(q.torque);
    adjust(master.gain,cabin?.576:.711);
    const rough=q.rough||0;
    adjust(road.f,357+445*fraction+303*rough);adjust(road.m,v*(.013+.069*fraction+.047*rough));
    adjust(casing.f,96+113*fraction);adjust(casing.m,.128*fraction+.019*v+.012*q.jolt);
    adjust(scrub.f,836+598*fraction);adjust(scrub.m,q.skid*(.029+.072*Math.min(1,q.slip*.91)));
    adjust(hub.m,Math.sqrt(fraction)*q.wet*.086);
    adjust(wind.m,fraction*fraction*(cabin?.135:.212));adjust(wind.f,572+762*fraction);
    adjust(rotor.f,63+364*fraction,.045);adjust(rotor.m,(.0035+.021*motor+.0024*q.brake)*v);
    adjust(gear.f,181+917*fraction,.043);adjust(gear.m,(.0012+.0036*motor)*v);
    adjust(wiper.m,q.wiperSpeed*(cabin?.018:.003));
    const now=ctx.currentTime;
    if(q.gear==='R'&&q.rearRange<2.65){
      if(now>=nextPulse){nextPulse=now+.146+q.rearRange*.192;until=now+.089}
      adjust(beeper.m,now<until||q.rearRange<.236?.053:0,.008)
    }else{
      nextPulse=until=0;adjust(beeper.m,0,.012)
    }
    if(q.hit>hit+.062)strike(.29+Math.min(1,q.hit)*.71);hit=q.hit
  }
  function dispose(){
    if(!ctx)return;
    const t=ctx.currentTime;
    master.gain.cancelScheduledValues(t);adjust(master.gain,0,.032);
    for(const src of live)src.stop(t+.198);
    setTimeout(()=>master.disconnect(),220)
  }
  return {update,dispose}
}

