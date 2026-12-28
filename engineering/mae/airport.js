// Custom teaching runway, in simulation metres and seconds. Flight and
// ground phases share mass, aerodynamic forces, speed, controls and clock.
// Parameters here tune the exhibit. They are not aircraft operating data.
import {aircraft,initial} from './flightDynamics.js';
import {TAU,clamp} from '../../science/kit.js';
const eye=19.364,runEnd=716,nominal=33.736,approachRate=-.04881;
const catchUp=(a,b,D)=>a+(b-a)*(1-Math.exp(-D));
const fade=(a,b,v)=>{const u=clamp((v-a)/(b-a),0,1);return u*u*(3-2*u)};
export function runway(approach=false){
 const s=initial(false);
 return {...s,airport:true,grounded:!approach,x:0,heading:0,z:approach?1292:656,
  y:approach?eye+42.812:eye,v:approach?nominal:0,pitch:approach?.009:0,gamma:approach?approachRate:0,
  power:approach?37200:3800,throttle:approach?.291:.028,climb:approach?-1.64:0,
  phase:approach?'approach':'hold',flap:approach?20:10,selected:approach?20:10,
  alpha:approach?.083:.041,load:1,brake:0,pedal:0,gear:0,gearRate:0,sink:null,
  contact:null,run:0,prevC:false,warning:0,lastRoll:0,missed:0,flapCount:0,
  abort:'',wait:0,groundLoad:approach?0:1,overrun:false,tip:0,shake:0};
}
const name={hold:'起点',roll:'滑跑',away:'爬升',air:'巡航',approach:'进近',flare:'拉平',touch:'接地',halt:'停稳',miss:'重来'};
export function phaseName(s){return name[s.phase]||''}
export function runwayHint(s){
 const phase=s.phase;
 if(s.wait)return s.abort+'，即将回到跑道';
 if(phase==='halt')return '已停稳 · 滑行 '+Math.round(s.run)+' 米 · 空格重练 · G 离舱';
 if(phase==='touch')return '已接地 · 按住 X 刹停 · A D 修正方向 · G 离舱';
 if(phase==='approach'||phase==='flare')return '进近练习 · W S 俯仰 · Shift 复飞 · 接地按 X · G 离舱';
 if(s.grounded)return s.v>26?'滑跑 · 按 S 拉起 · X 刹车 · G 离舱':'按住 Shift 滑跑 · A D 转向 · 空格练降落 · G 离舱';
 return 'A D 转向 · W S 俯仰 · C 襟翼 · 空格练降落 · G 离舱'
}
export function runwayStep(s,dt,input){
 const {mass,wing,lift0,liftSlope,parasite,induced,g}=aircraft,W=mass*g;
 const n=Math.max(1,Math.ceil(dt*180)),h=dt/n;
 const lateral=clamp(input.roll||0,-1,1),pitch=clamp(input.pull||0,-1,1);
 const flap=!!input.flap;
 if(flap&&!s.prevC){s.selected=(s.selected+10)%40;s.flapCount++}s.prevC=flap;
 function finish(reason){
  s.abort=reason;s.phase='miss';s.wait=1.495;s.grounded=false;s.brake=0;
 }
 for(let i=0;i<n;i++){
  s.elapsed+=h;
  if(s.wait){
   s.wait=Math.max(0,s.wait-h);s.power*=Math.exp(-3*h);s.shake*=Math.exp(-6*h);
   if(s.wait<=0){
    const missed=s.missed+1;Object.assign(s,runway(false),{missed});
   }
   continue;
  }
  const boost=!!input.boost;
  const local=s.grounded,braking=input.brake?1:0,airspeed=Math.max(1,s.v);
  const approach=s.phase==='approach'||s.phase==='flare';
  const agl=Math.max(0,s.y-eye);
  if(approach&&(boost||s.phase==='flare'&&s.pull>.9&&s.climb>.1)){s.phase='away';s.selected=10}
  const onFinal=approach&&s.phase!=='away';
  if(onFinal&&agl<4.74)s.phase='flare';
  s.flap+=clamp(s.selected-s.flap,-13*h,13*h);
  const F=s.flap/30;
  s.roll=catchUp(s.roll,lateral,h*8.6);s.pull=catchUp(s.pull,pitch,h*10.1);
  s.brake=catchUp(s.brake,braking,h*8.2);
  s.pedal=catchUp(s.pedal,lateral*(local?1:.48),h*8);
  s.shake=catchUp(s.shake,0,h*5.1);s.tip=catchUp(s.tip,0,h*3.3);
  const area=.5*1.225*Math.exp(-s.y/9020)*wing*airspeed**2;
  const cl0=lift0+F*.372,stall=.218-.015*F;
  if(local){
   const rotation=.049*s.v*s.v/(28**2);
   s.pitch=catchUp(s.pitch,clamp((.102+rotation)*s.pull,-.015,.168)*fade(11,26,airspeed),h*4.14);
   s.alpha=s.pitch+.041;s.gamma=0;
   s.p=catchUp(s.p,0,h*6.2);s.bank=catchUp(s.bank,0,h*6.2);
  }else{
   const authority=clamp(airspeed/27,.5,1),limit=onFinal?.215:.614;
   const bankTarget=s.roll*limit*fade(0,8,agl);
   s.p+=h*(9.413*(bankTarget-s.bank)*authority-4.322*s.p);s.bank+=s.p*h;
   const level=W*Math.cos(s.gamma)/(area*Math.max(.55,Math.cos(s.bank)));
   const trim=(level-cl0)/liftSlope;
   let target;
   if(onFinal){
    // An assisted glide lets the player see and adjust the flare.
    const descent=approachRate*(.308+.692*fade(.19,4.742,agl));
    target=trim+.691*(descent-s.gamma)+.041*s.pull;
   }else{
    let slope=s.phase==='away'?.102:0;
    if(s.phase==='away'&&agl>(boost?145:67))s.phase='air';
    slope+=s.pull*.127;
    if(airspeed<28)slope-=.036*(28-airspeed);
    target=trim+.649*(slope-s.gamma);
   }
   s.alpha=catchUp(s.alpha,clamp(target,-.092,.275),h*6.22);
  }
  const sep=fade(stall,stall+.11,s.alpha);
  const CL=(cl0+liftSlope*s.alpha)*(1-.46*sep);
  const near=1-.379*(1-fade(.18,7,agl));
  const lift=CL*area,drag=area*(parasite+.066*F*F+near*induced*CL**2);
  const desired=onFinal?nominal-3.891*(1-fade(.25,6,agl)):42.5;
  const trimPower=(drag+mass*(g*Math.sin(s.gamma)+.326*(desired-s.v)))*airspeed;
  const targetPower=braking?3200:boost?116420:local?3600:clamp(trimPower,4200,116420);
  s.power=catchUp(s.power,targetPower,h*2.34);s.throttle=s.power/116420;
  const thrust=Math.min(3070,s.power/Math.hypot(airspeed,17.8))*(1-.774*braking);
  const normal=local?Math.max(0,W-lift):0;
  const resistance=normal*(.0224+.423*s.brake);
  const accel=(thrust-drag-resistance)/mass-g*Math.sin(s.gamma);
  const vertical=local?0:(lift*Math.cos(s.bank)/mass-g*Math.cos(s.gamma))/Math.max(16,airspeed);
  const yaw=local?Math.tan(.238*s.pedal/(1+airspeed*.088))*s.v/3.96:
    lift*Math.sin(s.bank)/(mass*Math.max(16,airspeed)*Math.cos(s.gamma));
  s.v=Math.max(0,s.v+h*accel);s.gamma=clamp(s.gamma+h*vertical,-.73,.51);
  s.heading=(s.heading+h*yaw+TAU)%TAU;
  if(!local)s.pitch=s.gamma+s.alpha-.041;
  s.climb=Math.sin(s.gamma)*s.v;
  s.x+=h*Math.sin(s.heading)*s.v*Math.cos(s.gamma);
  s.z-=h*Math.cos(s.heading)*s.v*Math.cos(s.gamma);
  s.y+=h*s.climb;
  s.rate=vertical;s.load=local?1:lift/W;
  s.groundLoad=normal/W;s.slip=s.v>0?accel:0;s.yawGain=yaw;
  s.warning=sep>.02?1:0;
  if(local){
   s.y=eye;s.gearRate+=h*(-168*s.gear-16.5*s.gearRate);
   s.gear+=h*s.gearRate;
   if(s.phase==='hold'&&s.v>.03)s.phase='roll';
   if(s.phase==='touch'){
    s.run+=h*s.v;
    if(s.v<.047){s.phase='halt';s.v=0}
   }
   if(s.phase==='roll'&&s.v<.021)s.phase='hold';
   if(s.phase==='halt'&&s.v>.07)s.phase='roll';
   if(lift>W*1.008&&s.v>23.1&&s.pitch>.045){
    s.grounded=false;s.phase='away';s.y=eye+.012;s.gamma=.012;s.climb=s.v*Math.sin(s.gamma);
    s.groundLoad=0;s.tip=.006;
   }
   if(Math.abs(s.x)>24.9||Math.abs(s.z)>runEnd)finish('超出跑道');
  }else{
   s.gear=s.gearRate=0;
   if(s.y<=eye){
    const side=Math.abs(Math.sin(s.heading)*s.v);
    if(Math.abs(s.x)>23.4||Math.abs(s.z)>runEnd||side>4.1){finish('偏离跑道');continue}
    if(s.climb< -4.5||Math.abs(s.bank)>.182){finish('着陆偏重');continue}
    s.contact=s.z;s.sink=-s.climb;s.shake=Math.min(.041,.017*s.sink);
    s.grounded=true;s.phase='touch';s.y=eye;s.gearRate=clamp(-s.climb*.017,0,.122);
    s.load=1+Math.min(1.31,s.sink*.35);s.gamma=s.climb=0;s.run=0;
   }
   if(Math.hypot(s.x,s.z)>5120)finish('本轮结束');
  }
 }
 return s;
}

