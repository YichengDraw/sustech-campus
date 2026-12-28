import {railAudio} from './sound.js';
// Two stopping services. The displayed wait times are simulation times.
// A continuous jerk ramp avoids an impulse at the start or end of a run.
import * as T from 'three';
import {D} from '../src/base.js';
import {PI,clamp,mix} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {directions,lines,stations,centres,doors,baseY} from './line.js';
import {makeFleet,pose} from './vehicle.js';
const speed=21.86,accelTime=26.4,jerkTime=2.29,acceleration=speed/(accelTime-jerkTime),ramp=.5*speed*accelTime;
const dwell=23.5,closeAt=dwell-3.65;
function accel(t){
 if(t<=0)return [0,0,0];
 if(t>=accelTime)return [ramp+speed*(t-accelTime),speed,0];
 if(t<jerkTime)return [acceleration*t*t*t/(6*jerkTime),acceleration*t*t/(2*jerkTime),acceleration*t/jerkTime];
 if(t<=accelTime-jerkTime){
  const u=t-.5*jerkTime;
  return [acceleration*(.5*u*u+jerkTime*jerkTime/24),acceleration*u,acceleration];
 }
 const u=accelTime-t,[x,v,a]=accel(u);return [ramp-speed*u+x,speed-v,a];
}
const lerpDoor=t=>(t=clamp(t,0,1),t*t*(3-2*t));
function service(li){
 const a=li.i,sign=a?-1:1,B=li.stops[1],transit=B/speed+accelTime,second=dwell+transit;
 const headway=second+dwell+speed**-1*(1324+614)+accelTime+13.5;
 const arrival=[a?second:0,a?0:second];
 const self={sign,line:li,headway,arrival,offset:a?83.78:-6.96,now:0,stop:-1,visible:true};
 function time(t){
  self.now=t;
  const u=((t+self.offset+49.5)%headway+headway)%headway-49.5,b=u-second;
  let x,v=0,A=0,o=0,stop=-1,phase=-1;
  if(u<0){[x,v,A]=accel(-u);x=-x;A*=-1;}
  else if(u<dwell){x=0;stop=a;phase=u;}
  else if(b<0){
   const q=u-dwell;
   if(q<transit/2)[x,v,A]=accel(q);
   else{[x,v,A]=accel(-b);x=B-x;A*=-1;}
  }else if(b<dwell){x=B;stop=1-a;phase=b;}
  else{[x,v,A]=accel(b-dwell);x+=B;}
  if(stop>=0)o=lerpDoor((phase-.52)/1.446)*(1-lerpDoor((phase-closeAt)/1.879));
  const pos=a?B-x:x;
  // The far western end is beyond the southern edge of the terrain mesh.
  const visible=pos>li.start-70&&pos<li.end+89;
  const edge=sign===1?pos>li.end+27:pos< -673;
  Object.assign(self,{pos,visible,speed:v,acc:A,stop,phase,open:o,clock:u,edge});
  return self;
 }
 self.sample=time;
 self.wait=i=>self.stop===i&&self.phase<closeAt?0:((arrival[i]-self.clock+headway)%headway);
 self.arrive=(i,before=5.66)=>{self.offset=arrival[i]-self.now-before;return time(self.now);};
 return time(0);
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const nearest=(arr,x)=>arr.reduce((a,v)=>Math.abs(v-x)<Math.abs(a-x)?v:a,arr[0]);
export function transit(k){
 const rails=lines.slice(0,2).map(service),fleet=makeFleet(k),frames=stations.map(s=>frame(k,s.origin,s.angle));
 let ride=null,lock=-1;
 const tmp=new T.Vector3(),cm=new T.Matrix4();
 function ready(line,i){return line.stop===i&&line.open>.897&&line.phase<closeAt-.24;}
 function loc(line,i,x){
  const f=frames[i],t=stations[i],c=nearest(doors,clamp(x,-65,65));
  const z=line.sign*(t.rail-2.46);
  // Keep each exit on the platform, between the screen doors and tactile strip.
  return {name:t.name+'站 · 5 号线',pos:f.pt(c,baseY+t.platform+1.65,z),target:f.pt(c+7*line.sign,baseY+t.platform+1.45,z-line.sign*.34)};
 }
 function leave(p,quiet=false){
  if(!ride||p.game!==game)return;
  const {line,x,home}=ride;
  const station=line.stop>=0?line.stop:home;
  const place=loc(line,station,x);
  ride=null;lock=line.now+1.13;p.game=null;p.roll=0;p.vel.setScalar(0);
  p.world.player.setEnabled(true);
  if(quiet){p.world.place([place.pos[0],place.pos[1]-p.eye,place.pos[2]]);return;}
  p.warp(place);
 }
 function board(p,line,i,x){
  if(!p||p.fly||p.bike||p.held||p.game||p.seat||p.lift||p.bus||p.guide)return;
  if(!ready(line,i)){
   if(line.stop===i&&line.phase<2.2)return '车门正在开启';
   if(line.wait(i)>6.4)line.arrive(i);
   return '快进至列车进站，车门打开后按 E 上车';
  }
  const s=stations[i];
  p.game=game;
  ride={p,line,x,z:-line.sign*.399,home:i,seat:false,a:s.angle,u:0,w:0,bob:0,height:1.65,wait:.52};
  p.clear();p.world.player.setEnabled(false);p.swim=false;p.guide=null;p.speed=0;p.vel.setScalar(0);
  p.yaw=(line.sign>0?PI/2:-PI/2)-s.angle;p.pitch=-.033;
  position();
  return (i===line.line.i?'下一站 '+s.next[line.line.i]:'行至模型边界后将回到本站')+'　空格落座　G 返回站台';
 }
 function position(){
  const q=ride;if(!q)return;
  const {line,p}=q;
  // Use the car pose rather than the centreline underneath one foot, so the
  // player and the carriage share the same overhang on each bend.
  const current=nearest(centres,q.x);
  pose(line.line,line.pos+current,cm);
  const angle=Math.atan2(-cm.elements[2],cm.elements[0]);
  p.yaw=wrap(p.yaw+q.a-angle);q.a=angle;
  tmp.set(q.x-current,1.12,q.z).applyMatrix4(cm);
  p.feet.set(tmp.x,tmp.y+baseY,tmp.z);
 }
 const game={
  name:'地铁 5 号线',ride:true,
  label(){
   if(!ride)return '乘车';
   let {line}=ride;
   if(line.stop>=0&&line.phase<.68)return stations[line.stop].name+'站 · 正在开门';
   if(line.stop>=0&&ready(line,line.stop))return '在'+stations[line.stop].name+'站下车';
   if(line.stop>=0&&line.phase>=closeAt-.24)return '车门关闭 · 请站稳';
   const next=line.clock<line.arrival[1-line.line.i]?1-line.line.i:null;
   if(next!==null)return '快进至'+stations[next].name+'站　'+Math.ceil(line.wait(next))+' 秒';
   return '返回'+stations[ride.home].name+'站';
  },
  enter:board,exit:leave,
  interact(p,tell){
   if(!ride)return;
   const {line}=ride;
   if(line.stop>=0){
    if(ready(line,line.stop)){leave(p);return;}
    tell?.('请等车门开启');return;
   }
   const next=1-line.line.i;
   if(line.clock<line.arrival[next]){
    if(line.wait(next)>7.5){line.arrive(next,7.43);tell?.('即将到达'+stations[next].name+'站');}
   }else leave(p);
  },
  seat(p){
   if(!ride||ride.p!==p)return;
   if(ride.seat){
    ride.seat=false;ride.z=Math.sign(ride.z)*.465;ride.wait=.27;return;
   }
   const j=centres.indexOf(nearest(centres,ride.x));
   const row=nearest(Array.from({length:4},(_,n)=>doors[j*5+n]+2.28),ride.x);
   const face=ride.z<0?-1:1;
   const seat=nearest([-1.18,-.711,-.237,.237,.711,1.18],ride.x-row);
   ride.seat=true;ride.x=row+seat;ride.z=face*1.207;ride.u=ride.w=0;
   p.yaw=wrap((face>0?0:PI)-ride.a);p.pitch=-.086;
  },
  tick(p,dt,tell){
   if(!ride||p!==ride.p)return;
   const q=ride,L=q.line;
   if(p.fly||p.game!==game){leave(p,true);return;}
   if(L.stop>=0)q.home=L.stop;
   if(L.edge||!L.visible){
    const last=stations[q.home].name;leave(p);tell?.('已到校园模型边界，回到'+last+'站');return;
   }
   const input=p.input,pressed=code=>Number(input.down.has(code));
   let go=pressed('KeyW')-pressed('KeyS')+input.mz,side=pressed('KeyD')-pressed('KeyA')+input.mx;
   const norm=Math.max(1,Math.hypot(go,side)),angle=p.yaw+q.a;
   const pace=pressed('ShiftLeft')||pressed('ShiftRight')||input.run?3.35:1.926;
   const u=(go*Math.sin(angle)+side*Math.cos(angle))*pace/norm;
   const w=(-go*Math.cos(angle)+side*Math.sin(angle))*pace/norm;
   q.wait=Math.max(0,q.wait-dt);
   if(q.seat&&(Math.abs(go)+Math.abs(side)>.21))game.seat(p);
   if(!q.seat){
    q.u=mix(q.u,u,1-Math.exp(-15*dt));q.w=mix(q.w,w,1-Math.exp(-15*dt));
    const xx=clamp(q.x+q.u*dt,-66.8,66.8),z=q.z+q.w*dt;
    const j=centres.indexOf(nearest(centres,xx)),door=nearest(doors,xx);
    const halfWidth=Math.abs(xx-(j-2.5)*22.8)>10.435?.47:Math.abs(door-xx)<.664?1.206:.644;
    // Keep boots clear of seat cushions and bellows between cars.
    if(Math.abs(q.z)<=halfWidth+.024||Math.abs(z)<Math.abs(q.z))q.x=xx;
    q.z=clamp(z,-halfWidth,halfWidth);
    if(Math.abs(q.x-door)<.61&&-q.z*L.sign>1.065&&ready(L,L.stop)&&L.stop>=0&&q.wait<=0){leave(p);return;}
   }
   q.height=mix(q.height,q.seat?1.218:1.65,1-Math.exp(-9.41*dt));
   q.bob+=Math.hypot(q.u,q.w)*dt*3.711;
   p.roll=.00163*Math.sin(L.pos*.181)*clamp(L.speed/9,0,1);
   position();
  },
  view(camera,dt){
   if(!ride)return;
   const q=ride,L=q.line;
   const sway=clamp(L.speed/11,0,1)*.008;
   camera.position.copy(q.p.feet);camera.position.y+=q.height+.019*Math.sin(q.bob)*Math.min(1,Math.hypot(q.u,q.w))+.431*sway*Math.cos(L.pos*.451);
   camera.position.x+=sway*Math.sin(L.pos*.295);
   camera.rotation.set(q.p.pitch,-q.p.yaw,q.p.roll,'YXZ');camera.updateMatrixWorld();
  }
 };
 const updates=[];
 const sceneAudio=railAudio(()=>D.sound,rails,i=>ride?.line===rails[i]);
 for(const [i,t] of stations.entries())for(const line of rails){
  const f=frames[i],dir=line.line.i;
  for(let j=0;j<doors.length;j++){
   const x=doors[j],z=line.sign*(t.rail-1.886);
   const when=p=>!p.fly&&!p.seat&&!p.game&&!p.guide&&!p.lift&&!p.bike&&!p.bus&&!p.held;
   k.interact.push({pos:f.pt(x,t.platform+baseY+1.36,z),reach:2.761,when,
    label:()=>ready(line,i)?'上车 · 往'+directions[dir]:line.stop===i?'请稍候 · 往'+directions[dir]:'等候下一班 · 往'+directions[dir]+'　'+Math.ceil(line.wait(i))+' 秒',
    action:p=>board(p,line,i,x)});
  }
 }
 k.updaters.push((dt,elapsed,camera)=>{
  for(let i=0;i<2;i++){
   rails[i].sample(elapsed);
  }
  if(ride){
   if(ride.p.game!==game)ride=null;
   else{position();game.view(camera,dt);}
  }
  if(!ride&&elapsed>lock&&D.player){
   const p=D.player;
   if(!p.fly&&!p.game&&!p.bike&&!p.seat&&!p.guide&&!p.shore&&!p.held&&!p.swim&&!p.lift&&!p.bus){
    for(let line of rails){
     const i=line.stop;
     if(i<0||!ready(line,i))continue;
     const f=frames[i],s=stations[i];
     if(Math.abs(p.feet.y-s.platform-baseY)>.178)continue;
     const [x,z]=f.uv([p.feet.x,p.feet.z]),d=s.rail-1.757-line.sign*z;
     if(d>.509||d<-.03||Math.abs(x)>67.1)continue;
     const u=nearest(doors,x),input=p.input;
     const forward=Number(input.down.has('KeyW'))-Number(input.down.has('KeyS'))+input.mz;
     const right=Number(input.down.has('KeyD'))-Number(input.down.has('KeyA'))+input.mx;
     const facing=p.yaw+f.a;
     if(Math.abs(x-u)<.61&&line.sign*(Math.sin(facing)*right-Math.cos(facing)*forward)>.39){
      const msg=board(p,line,i,u);if(msg)D.ui?.tell?.(msg);break;
     }
    }
   }
  }
  sceneAudio.step(dt,elapsed,camera);
  fleet.update(rails,camera.position);
  for(const cb of updates)cb(rails,elapsed,camera);
 });
 return {rails,updates,game,sceneAudio,get rider(){return ride;},fleet};
}
