// Distances use exactly the circuit arc metres of the passenger buses.
// A successful stop is measured where the player actually came to rest.
import {clamp,smooth,lerp,wrap} from '../../src/base.js';

const between=(a,b,L)=>(b-a+L)%L;
export const tolerance=2.4;

function forces(v,a,g,wet,limit,throttle,brake,panic,free,dt){
  // The electric drive compensates for part of the gradient on pull-away.
  // Lifting adds regeneration. At rest the brake holds on either grade.
  let resistance=.16+.0031*v*v;
  let downhill=clamp(-9.81*Math.sin(g),-1.42,1.42);
  let force=throttle
    ? 1.58-.037*v+Math.max(0,-downhill)*.59
    : panic?-(5.24-1.03*wet):brake?-(2.17-.32*wet):-(.16+.016*v);
  let target=force-resistance+downhill*(throttle?.66:brake||panic?.45:.72);
  let safe=Math.min(limit,Math.sqrt(3.94*Math.max(0,free-.06)));
  // The same backward speed curve and moving obstacle gap as the campus fleet.
  let giving=free<29&&safe<limit-.003;
  target=Math.min(target,(safe-v)*(giving?4.1:3));
  let response=panic?17:giving&&target<0?11.76:brake?6.34:throttle?3.92:5.17;
  target=clamp(target,panic?-5.76:giving?-4.43:-3.17,1.61);
  return lerp(a,target,1-Math.exp(-dt*response))
}
export function runService(bus,at,wetness,sound,resume=false){
  const {path,stops}=bus, L=path.L;
  const next=()=>stops[bus.next];
  const state={
    bus,go:false,slow:false,hard:false,parking:true,
    wantsOpen:true,served:0,missed:0,laps:0,points:0,
    metres:0,elapsed:0,station:stops[bus.docked],offset:0,
    remaining:between(bus.s,next().s,L),leg:0,
    braking:0,limit:bus.limit,yielding:false,turn:0,
    last:null,history:[],note:'',noteFor:0,signal:0,
    steering:0,odometerStart:bus.distance,segmentEmergency:false,resume,
    step,doors,hint,clear,returnControl
  };
  const q=state;
  const previous=stops[(bus.next+stops.length-1)%stops.length];
  q.leg=between(previous.s,next().s,L);q.origin=previous.name;
  if(resume){
    q.offset=between(previous.s,bus.s,L);
    if(q.offset>L/2)q.offset-=L;
    q.station=Math.abs(q.offset)<=tolerance?previous:null;
    q.wantsOpen=bus.dwell>.938;
    q.parking=bus.speed===0;q.metres=0;
    if(!q.wantsOpen&&bus.door===0)bus.dwell=0;
    q.steering=-Math.atan(4.35*bus.curve)*12.75;
  }else{bus.door=1;bus.dwell=5}
  const probe={};
  let lastEstimate=-1,openingDelay=0;
  function hint(text,duration=2.45){q.note=text;q.noteFor=duration}
  function clear(park=false){
    q.go=q.slow=q.hard=false;
    if(park)q.parking=true;
  }
  function advance(stop,served){
    const error=-q.remaining;
    // No adjustment to the coach's position, yaw, speed or proxy.
    const precision=served?Math.max(0,Math.round(100-67*(Math.abs(error)/tolerance)**1.22-(q.segmentEmergency?8:0))):0;
    q.last={name:stop.name,index:stop.index,served,error,precision,at:q.elapsed};
    q.history.push(q.last);if(q.history.length>stops.length)q.history.shift();
    if(served){
      q.served++;q.points+=precision;
      q.station=stop;q.offset=error;bus.docked=stop.index;
    }else{
      q.missed++;hint('已驶过'+stop.name+'，继续前往下一站',4)
    }
    q.segmentEmergency=false;
    bus.next=(bus.next+1)%stops.length;
    q.leg=between(stop.s,next().s,L);q.remaining+=q.leg;
    if((q.served+q.missed)%stops.length===0){
      q.laps++;
      let n=0;for(const x of q.history)if(x.served)n++;
      hint('本圈停靠 '+n+' 站，共 '+stops.length+' 站',7);
    }
  }
  function doors(){
    const v=bus.speed;
    if(v>.0001){hint('先刹停，再开门',1.72);return false}
    if(q.wantsOpen){
      if(bus.door<.999||openingDelay>0){hint('等车门完全打开',1.1);return false}
      q.wantsOpen=false;bus.dwell=.93;
    }else{
      if(!q.station&&Math.abs(q.remaining)>tolerance){
        hint('距停车点 '+q.remaining.toFixed(q.remaining<15?1:0)+' 米，靠站后开门');
        return false
      }
      if(!q.station)advance(next(),true);
      q.wantsOpen=true;bus.dwell=5;q.parking=true;openingDelay=.14;
    }
    if(q.noteFor<6)q.noteFor=0;
    sound(q.wantsOpen);return true
  }
  function estimate(wet){
    // Forward integration of the regular service brake. Tracking the slope
    // ahead keeps the stopping guide useful even approaching the hill stops.
    let a=bus.accel,v=bus.speed,s=0,dt=1/30;
    for(let i=0;i<225&&v>.0001;i++){
      let t=path.sample(bus.s+s,probe);
      a=forces(v,a,t.grade,wet,t.limit*(1-.114*wet),false,true,false,1e5,dt);
      let w=Math.max(0,v+a*dt);
      s+=(w+v)*.5*dt;v=w
    }
    q.braking=s
  }
  function step(dt,free){
    q.elapsed+=dt;q.noteFor=Math.max(0,q.noteFor-dt);
    let wet=clamp(wetness(),0,1),v=bus.speed;
    q.limit=bus.limit*(1-.114*wet);
    q.steering=lerp(q.steering,-Math.atan(4.35*bus.curve)*12.75,1-Math.exp(-dt*8.71));
    if(q.wantsOpen||bus.door>0){
      bus.speed=bus.accel=0;
      bus.door=clamp(bus.door+(q.wantsOpen?1.58:-1.348)*dt,0,1);
      bus.dwell=q.wantsOpen?5:bus.door>0?.93:0;
      if(bus.door===1)openingDelay=Math.max(0,openingDelay-dt);
      q.yielding=false;q.parking=true;q.turn=0;q.braking=0;q.signal=0;
      return
    }
    const braking=q.slow||q.hard;
    const gas=q.go&&!braking;
    if(gas)q.parking=false;
    if(q.hard&&v>1.31)q.segmentEmergency=true;
    const brake=braking||q.parking;
    let a=forces(v,bus.accel,bus.grade,wet,q.limit,gas,brake,q.hard,free,dt);
    let w=clamp(v+a*dt,0,7.26);
    if(!gas&&(w<.025||v===0))w=0;
    const du=Math.min(free,.5*(v+w)*dt);
    if(du+.000001<.5*(v+w)*dt)w=0;
    bus.speed=w;bus.accel=w===0?0:a;bus.distance+=du;
    if(!gas&&w===0)q.parking=true;
    if(du>0){
      at(bus,bus.s+du);
      q.metres+=du;q.remaining-=du;
      if(q.station&&(q.offset+=du)>tolerance)q.station=null;
      if(q.remaining < -tolerance)advance(next(),false);
    }
    q.yielding=free<Math.max(.31,v*v/3.94+2.4)&&free<q.remaining;
    if(w===0)q.braking=0;
    if(q.elapsed-lastEstimate>=1/24||v===0&&w>0){
      estimate(wet);lastEstimate=q.elapsed;
      let ahead=path.sample(bus.s+Math.max(7,Math.min(14,w*2.2)),probe);
      q.turn=wrap(ahead.yaw-bus.yaw);
    }
    q.signal=q.station&&w>.02?-1:q.remaining<26?1:Math.abs(q.turn)>.42?Math.sign(q.turn):0;
  }
  function returnControl(){
    clear();
    if(q.station&&bus.speed===0){
      bus.dwell=bus.door>0?4.92:0;
      return
    }
    bus.dwell=bus.door=0;
    // An unserved bay just behind us must not become the next lap's target.
    if(q.remaining<0)bus.next=(bus.next+1)%stops.length;
  }
  return state
}
