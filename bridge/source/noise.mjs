// Vehicle foley only. The pressure pulses and road noise are generated in
// Web Audio after the listener enables sound, with no network or audio files.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export class Motor {
  constructor(){
    this.enabled=false;
    this.ctx=null;
  }
  make(){
    const Context=window.AudioContext||window.webkitAudioContext;
    const ctx=this.ctx=new Context({latencyHint:'interactive'});
    const node=(k,params,to)=>{
      const n=ctx[k]();
      for(const field in params){
        if(n[field] instanceof AudioParam)n[field].value=params[field];else n[field]=params[field];
      }
      if(to)n.connect(to);
      return n;
    };
    const compressor=node('createDynamicsCompressor',{threshold:-13,knee:13,ratio:4,attack:.008,release:.174},ctx.destination);
    const tap=this.tap=node('createAnalyser',{fftSize:1024},compressor);
    const master=this.master=node('createGain',{gain:0},tap);
    const sum=this.damping=node('createBiquadFilter',{type:'lowpass',frequency:5530,Q:.16},master);
    const condition=node('createBiquadFilter',{type:'highpass',frequency:32,Q:.31},sum);
    const rate=ctx.sampleRate;
    let seed=13534;
    const noise=()=>{
      seed=Math.imul(seed,214013)+2531011|0;
      return seed/2147483648;
    };
    // Two crank revolutions give four non-identical exhaust pulses. Each
    // pressure envelope begins at zero and dies away before the next pulse.
    const samples=1024,cycles=32;
    const motor=ctx.createBuffer(1,samples*4*cycles,rate);
    this.referenceRPM=rate*30/samples;
    const wave=motor.getChannelData(0);
    for(let pulse=0;pulse<cycles*4;pulse++){
      const a=[.923,.661,.793,.696][pulse%4]+noise()*.074;
      const harmonic=6.6+noise()*.217;
      const timing=.027+.02*noise();
      let air=0;
      for(let i=0;i<samples;i++){
        const t=Math.max(0,i/samples-timing);
        air=air*.807+noise()*.193;
        const compression=Math.exp(-17.9*t)*(1-Math.exp(-117*t));
        const pressure=.382*Math.exp(-8.33*t)*Math.sin(6.283*t*harmonic);
        const idle=.095*Math.sin(6.283*t)+.041*Math.sin(12.566*t);
        wave[pulse*samples+i]=a*(1.256*compression+pressure+idle+compression*(noise()*.169+air*.314));
      }
    }
    const texture=ctx.createBuffer(1,Math.floor(rate*3.037),rate);
    const h=texture.getChannelData(0);
    for(let i=0;i<h.length;i++)h[i]=noise();
    this.noise=texture;
    const channel=(source,kind,freq,q,speed)=>{
      const gain=node('createGain',{gain:0},condition);
      const shape=node('createBiquadFilter',{type:kind,frequency:freq,Q:q},gain);
      const tone=node('createBufferSource',{buffer:source,loop:true,playbackRate:speed},shape);
      tone.start(0,.03*Math.abs(noise()));
      return {gain:gain.gain,pitch:tone.playbackRate,freq:shape.frequency};
    };
    this.engine=channel(motor,'lowpass',840,.614,1);
    this.intake=channel(motor,'bandpass',620,.795,1.001);
    this.friction=channel(texture,'bandpass',1423,.88,1.719);
    this.rolling=channel(texture,'bandpass',469,.771,.722);
    this.wind=channel(texture,'lowpass',840,.608,.691);
    this.scrub=channel(texture,'bandpass',1211,1.432,1.18);
    this.bump=node('createBiquadFilter',{type:'lowpass',frequency:227,Q:1.497},condition);
    this.rpm=942;
    this.gear=1;
    this.touch=-1;
    this.previous=null;
    this.nextTime=0;
  }
  async toggle(){
    if(!this.ctx)this.make();
    this.enabled=!this.enabled;
    await this.pause(false);
    return this.enabled;
  }
  async pause(paused){
    if(!this.ctx)return;
    const ctx=this.ctx,play=this.enabled&&!paused;
    if(play){
      this.nextTime=0;
      this.previous=null;
      await ctx.resume();
      this.master.gain.setTargetAtTime(.392,ctx.currentTime,.064);
    }else{
      this.master.gain.setTargetAtTime(0,ctx.currentTime,.021);
      clearTimeout(this.wait);
      this.wait=setTimeout(()=>{
        if(!this.enabled||document.hidden||this.paused)ctx.suspend();
      },184);
    }
    this.paused=paused;
  }
  impulse(amplitude,duration){
    const c=this.ctx;
    const burst=c.createBufferSource();
    burst.buffer=this.noise;
    const env=c.createGain(),t=c.currentTime;
    env.gain.setValueAtTime(.0001,t);
    env.gain.exponentialRampToValueAtTime(amplitude,t+.004);
    env.gain.exponentialRampToValueAtTime(.0001,t+duration);
    burst.connect(env).connect(this.bump);
    burst.start(t,.921);
    burst.stop(t+duration+.006);
  }
  update(s,cockpit,distance){
    if(!this.enabled||this.paused)return;
    const ctx=this.ctx,t=ctx.currentTime;
    const speed=Math.abs(s.speed);
    if(this.touch!==s.impacts){
      this.touch=s.impacts;
      if(s.hit>0)this.impulse(clamp(Math.abs(s.impactSpeed)*.134,.292,1.796),.237);
    }
    // Short clicks at the two real deck joints. Front and rear axle contacts
    // have different times, and their spacing changes when the car turns.
    const now=[s.ry,s.ry+Math.cos(s.a)*2.74];
    if(this.previous&&speed>.59){
      for(let i=0;i<2;i++){
        const prev=this.previous[i];
        if(Math.abs(now[i]-prev)>3.)continue;
        for(const j of [-32.016,32.016]){
          if((prev-j)*(now[i]-j)<0)this.impulse(.083+.031*speed,.103);
        }
      }
    }
    this.previous=now;
    if(t<this.nextTime)return;
    this.nextTime=t+.024;
    const update=(param,value,ramp=.067)=>param.setTargetAtTime(value,t,ramp);
    const previousGear=this.gear;
    if(speed<6.21||s.dir<0)this.gear=1;
    else if(speed>8.24)this.gear=2;
    if(this.gear!==previousGear){
      this.impulse(.211,.068);
      this.shift=t;
    }
    const load=clamp(Math.sign(s.speed)*s.accel/4.68,0,1);
    const dip=1-clamp((.148-(t-(this.shift??-1)))/.148,0,1)*.618;
    const target=911+speed*(this.gear===1?442:296)+139*load+noiseIdle(t);
    const rpm=target/this.referenceRPM;
    const atten=clamp(8/(distance+1),.051,1);
    update(this.damping.frequency,cockpit?1420:4720+speed*36);
    update(this.master.gain,(cockpit?.307:.402)*atten,.109);
    update(this.engine.pitch,rpm,.079);
    update(this.intake.pitch,rpm*1.0011,.081);
    update(this.engine.gain,(.381+load*.271+speed*.0061)*dip);
    update(this.engine.freq,376+load*271+speed*51);
    update(this.intake.gain,.078+(.282*load+speed*.006)*dip);
    update(this.intake.freq,398+speed*23);
    update(this.friction.gain,.006+.013*load+.029*Math.pow(speed/16.7,1.247));
    update(this.friction.freq,1447+speed*78);
    update(this.rolling.gain,Math.pow(speed/16.7,.92)*.529);
    update(this.rolling.freq,361+speed*18);
    update(this.rolling.pitch,.631+speed*.041);
    update(this.wind.gain,.005+.189*Math.pow(speed/16.7,1.794));
    update(this.wind.freq,426+speed*42);
    update(this.scrub.gain,clamp((Math.abs(s.lateral)-4.16)*.027+(s.braking?.008*speed:0),0,.127));
    update(this.scrub.freq,1032+speed*36);
  }
  level(){
    if(!this.ctx)return {state:'off',enabled:false};
    const a=new Float32Array(this.tap.fftSize);
    this.tap.getFloatTimeDomainData(a);
    let peak=0,sum=0;
    for(const sample of a){peak=Math.max(peak,Math.abs(sample));sum+=sample*sample}
    return {state:this.ctx.state,enabled:this.enabled,rms:Math.sqrt(sum/a.length),peak};
  }
}
function noiseIdle(t){return 11*Math.sin(4.17*t)+8.77*Math.sin(7.1*t)+3*Math.sin(12.21*t)}
