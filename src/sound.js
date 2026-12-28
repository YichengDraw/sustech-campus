import {D,H,V,signal as U,clamp,smooth,nearestEdge,inside,bounds,rng} from './base.js';
import {closestRoad} from './streets.js';
import cues from './cues.json';
const beds=['grove','traffic','night','shower','hallway','lake'];
const up={x:0,y:1,z:0};
const compass=Array.from({length:8},(_,i)=>V(Math.sin(Math.PI*i/4),.0965,Math.cos(Math.PI*i/4)).normalize());
// Ambiences are independent, locally decoded stereo loops. Triggered sounds use one mono sprite.
export function createSound(p,climate,camera){
 let enabled=!!(window.AudioContext||window.webkitAudioContext),paused=false,ctx,master,output,send,ready,fx,muffle,inWater=false;
 let loops={},played=0,lastCheck=-1,one=0,speed=0,enclosure=0,roof=0,glass=0,door=0,river=0;
 let here=V(1e5,0,1e5),ear=camera.position,dx=V(),right=V(),knobs={},variants={},random=rng(1017);
 let lastCadence=0,roll=false;
 const probe=()=> {
  const {x,y,z}=ear;
  let r=p.world.ray(ear,up,88),walls=0,dist=0;
  for(let v of compass){let b=p.world.ray(ear,v,22);if(!b)continue;walls++;dist+=b.t}
  let covered=!!r,close=walls/8;
  roof=r?.t||0;
  enclosure=clamp(covered?.38+.63*close:close*.091,0,1);
  if(p.bus)enclosure=.765;
  // Open porticoes let substantially more outdoor sound in than closed rooms.
  let length=dist/Math.max(1,walls);
  glass=(covered?.46+.54*close:.06*close);
  door=covered?clamp(length*.023+.24,.24,.72):.045+close*.092;
  if(p.bus)glass=.66;
  let g=H(x,z),alt=Math.max(0,y-g-3.4),rd=closestRoad(x,z,true,true);
  let distRd=(rd?.d??200)-.31*(rd?.road.w||5);
  let wtr={d:1000};
  for(let k of D.g.water){
   let b=k.b||(k.b=bounds(k.rings[0]));if(x<b.minx-39||z<b.minz-39||x>b.maxx+39||z>b.maxz+39)continue;
   let d=inside(x,z,k.rings[0])&&!k.rings.slice(1).some(r=>inside(x,z,r))?{d:0,x,z}:nearestEdge(x,z,k.rings[0]);
   d.d=Math.hypot(d.d,y-k.y-1.6);if(d.d<wtr.d)wtr=d
  }
  river=wtr.d;
  let n=U.night.value,fog=climate.rain,away=1-smooth(4,79,alt)*.963,sky=(1-.819*glass)*away;
  let ramp=(k,level,hz,pan=0,rate=1)=>{
    let a=loops[k];if(!a)return;
    knobs[k]=Math.round(level*1000)/1000;
    let at=ctx.currentTime;
    a.mix.gain.setTargetAtTime(level,at,.29);
    a.tone.frequency.setTargetAtTime(hz,at,.225);
    a.pan?.pan.setTargetAtTime(pan,at,.164);
    a.src.playbackRate.setTargetAtTime(rate,at,.71);
  };
  let season=Math.sin(.048*ctx.currentTime),nearRoad=1-smooth(0,60,distRd),birds=sky*(1-.91*fog);
  ramp('grove',.225*birds*(1-.917*n)*(1+season*.074),15400-13100*glass,0,1+.018*season);
  ramp('night',.11*birds*n,15240-11760*glass,.085,.994-.05*season);
  ramp('traffic',(.035+.143*nearRoad)*(1-.56*n)*(1-.674*glass)*(.92+.08*away),4180-2990*glass,rd?panAt(rd.x,rd.z)*.325:0,.98-.024*season);
  let shore=(1-smooth(.14,24,wtr.d))*(1-.48*smooth(1,8,wtr.d));
  ramp('lake',.167*shore*sky*(1-.45*fog)*(p.swim?1.389:1),12900-7800*glass,shore?panAt(wtr.x,wtr.z)*.72:0,.946+.071*season);
  ramp('shower',(.226+.12*fog)*fog*(1-.624*glass),16700-15180*glass,0,.936+fog*.063);
  ramp('hallway',.147*enclosure,12200,0,.977+.026*season);
  if(send)send.gain.setTargetAtTime(door,ctx.currentTime,.177);
  return {roof,enclosure,river,road:distRd}
 };
 function panAt(x,z){
  let dx=x-ear.x,dz=z-ear.z;
  right.setFromMatrixColumn(camera.matrixWorld,0);
  return clamp((right.x*dx+right.z*dz)/Math.max(1.07,Math.hypot(dx,dz)),-1,1)
 }
 function loop(k,buff,region){
  let src=ctx.createBufferSource(),mix=ctx.createGain(),tone=ctx.createBiquadFilter(),pan=ctx.createStereoPanner?.();
  src.buffer=buff;src.loop=true;
  if(region){src.loopStart=region[0];src.loopEnd=region[0]+region[1]}
  tone.type='lowpass';tone.frequency.value=14650;tone.Q.value=-.67;mix.gain.value=0;
  src.connect(tone);tone.connect(mix);if(pan){mix.connect(pan);pan.connect(master)}else mix.connect(master);
  src.start(0,region?region[0]:random()*buff.duration);loops[k]={src,mix,tone,pan}
 }
 function ir(){
  // Short early wall reflections and a diffuse, decorrelated tail. Direct voice stays dry outside.
  let sr=ctx.sampleRate,b=ctx.createBuffer(2,Math.floor(sr*1.11),sr);
  for(let i=0;i<2;i++){
   let a=b.getChannelData(i),last=0;
   for(let j=Math.floor(sr*.016);j<a.length;j++){
    last=last*.608+(random()-.5)*.53;
    a[j]=.243*last*Math.exp(-j/sr*7.45)
   }
   for(let k of [.0136,.024,.041,.069,.083,.139])a[Math.floor(sr*(k+.004*random()))]=Math.exp(-k*14.87)*(random()>.5?.193:-.193)
  }
  let conv=ctx.createConvolver();conv.buffer=b;
  send=ctx.createGain();send.gain.value=0;send.connect(conv);conv.connect(master)
 }
 function resume(){
  if(!enabled||paused||document.hidden)return;
  if(ctx){if(ctx.state!=='running')ctx.resume().catch(()=>{});return}
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
   ctx.resume().catch(()=>{});
   master=ctx.createGain();master.gain.value=.89;
   output=ctx.createDynamicsCompressor();
   output.threshold.value=-13;output.knee.value=12;output.ratio.value=5.5;output.attack.value=.004;output.release.value=.127;
   master.connect(output);
   muffle=ctx.createBiquadFilter();muffle.type='lowpass';muffle.frequency.value=19800;muffle.Q.value=-1.1;
   output.connect(muffle);muffle.connect(ctx.destination);ir();
   ready=Promise.all(['fx',...beds].map(async k=>{
    let u=D.assets['sc-'+k+'.mp3'];if(!u)return;
    let buf=await ctx.decodeAudioData(await (await fetch(u)).arrayBuffer());
    if(k==='fx'){fx=buf;loop('wheel',buf,cues.wheel)}
    else loop(k,buf)
   })).then(()=>{lastCheck=-1;probe()}).catch(e=>console.warn('环境声',e.message))
  }catch(e){enabled=false;console.warn('环境声',e.message)}
 }
 const activate=()=>{if(!ctx||ctx.state!=='running')resume()};
 for(let k of ['pointerdown','keydown','touchend'])addEventListener(k,activate,{capture:true,passive:true});
 function variant(key,n,offset=0){
  let old=variants[key],idx=Math.floor(random()*n)+offset;
  if(idx===old)idx=offset+(idx+1-offset)%n;variants[key]=idx;
  return key+idx
 }
 function play(k,amp=.5,pitch=1,pos,offset=0,side=0){
  if(!fx||!enabled||paused||ctx.state!=='running'||!cues[k]||amp<=0)return;
  let [from,len]=cues[k],pan=side,dim=0;
  if(pos){
   let dist=dx.copy(pos).distanceTo(ear);
   if(dist>59)return;
   pan=panAt(pos.x,pos.z)*.852;
   amp/=Math.sqrt(1+.11*dist**2);
   if(dist>3.12){
    let hit=p.world.ray(ear,dx.subVectors(pos,ear).normalize(),dist-.65);
    if(hit){amp*=.381;dim=1}
   }
  }
  if(amp<.004)return;
  let src=ctx.createBufferSource(),gain=ctx.createGain(),stereo=ctx.createStereoPanner?.(),node=src;
  src.buffer=fx;src.playbackRate.value=pitch;
  if(dim){let lo=ctx.createBiquadFilter();lo.frequency.value=1323;node.connect(lo);node=lo}
  if(stereo){stereo.pan.value=pan;node.connect(stereo);node=stereo}
  node.connect(gain);gain.gain.value=amp;gain.connect(master);gain.connect(send);
  src.start(ctx.currentTime+offset,from,len);played++
 }
 function pause(v){
  paused=v;
  if(ctx){
   if(paused||!enabled||document.hidden)ctx.suspend().catch(()=>{});
   else resume()
  }
 }
 D.updates.push((dt,t,cam)=>{
  if(!ctx||!enabled||paused||ctx.state!=='running')return;
  if(muffle&&inWater!==!!D.submerged){
    inWater=!!D.submerged;
    muffle.frequency.setTargetAtTime(inWater?618:19800,ctx.currentTime,.032);
    master.gain.setTargetAtTime(inWater?.49:.89,ctx.currentTime,.061)
  }
  if(t<lastCheck||t-lastCheck>.213||lastCheck<0||here.distanceToSquared(ear)>3.18){
   here.copy(ear);lastCheck=t;probe()
  }
  let w=loops.wheel;
  if(w){
   let v=D.cycle?.active?D.cycle.speed:0;
   let cadence=D.cycle?.cadence||0,free=lastCadence===cadence;lastCadence=cadence;
   let level=smooth(.234,3,v)*(free?.127:.024);
   if(Math.abs(level-one)>.002||level===0&&one>0){w.mix.gain.setTargetAtTime(level,ctx.currentTime,.105);one=level}
   let rate=clamp(.15+.155*v,.287,1.62);
   if(Math.abs(speed-rate)>.024){w.src.playbackRate.setTargetAtTime(rate,ctx.currentTime,.063);speed=rate}
  }
 });
 return {
   get enabled(){return enabled},enable(v){enabled=v;if(ctx)pause(paused);else if(v)resume()},pause,
   step(surface,i,pos){
    let soft=/^(grass|lawn|forest|bank|turf|path)$/.test(surface),indoor=!pos&&enclosure>.54;
    let k=indoor?variant('wood',5):soft?variant('leaves',7):variant('stone',6);
    play(k,i*(indoor?.448:.531),.925+.094*random()+.041*i,pos,0,roll?.137:-.137);roll=!roll;
    if(U.wet.value>.6&&!indoor&&random()>.71)play('splash2',.058*i,1.62+random()*.244,pos)
   },
   bell(pos){play('bell',.363,.966+.07*random(),pos)},
   bounce(v,pos,sport){
    let gain=clamp(.062*v,.057,.70),r=.932+.12*random();
    if(sport==='bat')play('crack',gain,r,pos);
    else if(sport==='racket')play('string',.647,r,pos);
    else if(sport==='kick')play('ball0',.58,.762*r,pos);
    else if(sport==='object')play('wood1',gain*.89,r*.947,pos);
    else if(sport==='tennis'||sport==='baseball')play(variant('ball',4,5),gain*.78,r*1.41,pos);
    else play(variant('ball',5),gain,r*.832,pos)
   },
   point(){play('paddle',.126,1.26)},
   throwing(){play('swoop',.216,1.388+random()*.23)},
   splash(power=1){play(variant('splash',4),Math.sqrt(power)*.486,.823+.206*random());if(power>.6)play('splash1',.379,.751,null,.158)},
   bump(v){play('ball1',Math.min(.58,.069*v),.665);play('open',.144,.808)},
   door(open,pos){play(open?'open':'shut',.681,.94+.091*random(),pos,open?0:.353)},
   elevator(open,pos){play('air',.418,open?.863:.978,pos);if(open)play('bell',.163,.713,pos)},
   bus(open,pos){play('air',.535,open?1.092:.917,pos);play('shut',.274,.675,pos,.648)},
   projector(on){play('open',.324,on?1.295:.94)},
   get context(){return ctx},get ready(){return ready},get tap(){return output},
   stats(){return {state:ctx?.state,fx:!!fx,loops:Object.keys(loops).length,played,enclosure,roof,shore:river,wheel:one,levels:{...knobs}}}
 }
}

