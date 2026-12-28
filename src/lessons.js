import {paperSite} from './writer.js';
import {D,PI,rng,wrap,clamp,smooth} from './base.js';
// Demonstration hours only. The public directory documents the room and
// furniture, not the people or the schedule of a particular day.
const timetable={
 sj106:[[8.72,9.82],[15.12,16.08]],sj103:[[9.97,11.22],[16.55,17.46]],sj206:[[10.12,11.38],[18.92,20.18]],
 sj210:[[8.06,8.85],[13.97,15.07]],
 index107:[[8.84,10.21],[16.12,17.44]],index111:[[10.43,11.42],[14,15.37]],
 index301:[[9.33,11.05],[15.85,17.21]],index427:[[10.18,11.19],[18.96,20.37]],
 sxy101:[[8.42,9.91],[14.66,15.57]],sxy103:[[10.09,11.31],[16.03,17.45]]
};
function chooseSeat(room,i){
 let n=Math.imul(room+1,0x9e3779b1)^Math.imul(i+13,0x31a53f85)
 n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b)
 return ((n^(n>>>16))>>>0)/4294967296
}
const outfits=[0,1,2,3,4,5,6,7,9,2,4,0,3];
function listener(place){
 const {x,y,z,a,theatre,seminar,serial,target}=place;
 const gen=rng(serial*76079+9013*seminar);
 const yaw=PI-a,dx=target[0]-x,dz=target[2]-z;
 const dir=wrap(Math.atan2(dx,dz)-yaw),tilt=Math.atan2(y+.718-target[1],Math.hypot(dx,dz));
 const a0={x,y,z,yaw,place,type:outfits[Math.floor(gen()*outfits.length)],
  audience:theatre,activity:'sit',neutralYaw:clamp(dir,-.763,.763)*.796+gen()*.127-.062,
  neutralPitch:tilt*.793+.009*gen(),scale:.868+gen()*.088,width:.932+gen()*.067,
  reading:false,standing:false,key:81118+seminar*256+serial,id:-1,seed:gen(),active:gen()};
 if(D.data['scribe.bin']&&a0.seed<.782)paperSite(a0,true);
 return a0
}
function lecturer(a,t){
 const r=t*.43+a.key;
 const question=smooth(.746,.99,Math.sin(r*.72));
 a.head=.468*Math.sin(.869*r)+.096*Math.sin(2.46*r);
 a.nod=-.103+.079*Math.cos(r*2.3)+.281*question;
 a.gesture=smooth(.04,.85,Math.cos(3.32*r))*(.773-.36*question);
 a.posture=.025+.074*question
}
export function tutorial(q,start){
 const key=q.school+q.code,hours=timetable[key];if(!hours)return;
 (D.programmes??={})[key]=hours;
 const num=Object.keys(timetable).indexOf(key),center=q.l(0,.422,q.board.y);
 const {u,v}=q.lectern,here=q.l(u,v-.522,.013);
 const audience=D.seats.slice(start),quota=Math.min(47,Math.floor(.367*audience.length));
 let choices=[];
 for(const [i,p] of audience.entries()){
  const dx=p.x-q.x,dz=p.z-q.z;
  const x=dx*Math.cos(q.a)-dz*Math.sin(q.a),z=dx*Math.sin(q.a)+dz*Math.cos(q.a)+q.d/2;
  const row=Math.floor(1.061*z);
  const d=Math.abs(x)/q.half,score=key==='sj106'?.365*rng(100068+i*2731)()+.635*chooseSeat(num,i):chooseSeat(num,i);
  const friend=rng(21759+num*311+row*82973+Math.floor(i/2)*71403)();
  let chance=score*(.67+.424*friend+.45*d*d);
  if(z<3.4||z>q.d-1.022)chance*=1.72;
  if(d>.914||Math.hypot(z-1.64,x-q.enter*.81)<1.67)continue;
  if(key==='sj106'&&Math.hypot(p.x+22.66436,p.z-107.11230)<.05)chance=0;
  choices.push({p,i,chance})
 }
 for(const {p,i} of choices.sort((a,b)=>a.chance-b.chance).slice(0,quota))Object.assign(p,{target:center,serial:i,theatre:key,seminar:num,scope:q.furnishing,hallCrowd:listener});
 const lecture=q.tutorial={key,hours,registered:quota,project:num%2===0,presenter:here};
 (D.lectureStages??=[]).push(({add,actors,talks,climate})=>{
  let [x,y,z]=here;
  const a=add(actors,{role:'lecturer',activity:'serve',type:[2,6,4,5,9,0,8,1,3,4][num],scale:.969,
   desk:1.063,x,y,z,yaw:q.a,width:.992,head:0,nod:0,serve:.54,room:key,key:79068+num,
   top:[0xc9ddeb,0x3b4e54,0xd0c4b6,0x54617b,0xefeadb][num%5],pants:0x2a333b});
  Object.assign(a,{scope:q.furnishing,live:false,next:0,manualUntil:-50,present:lecturer});
  talks.set(key,a);
  let now=null;
  D.updates.push(()=>{
   const active=hours.some(([a,b])=>a<=climate.hour&&climate.hour<b);
   if(now===active)return;
   if(lecture.project){
    if(active&&!q.on){q.on=true;lecture.auto=true}
    if(!active&&lecture.auto){q.on=false;lecture.auto=false}
   }
   now=active;lecture.open=active;
  })
 })
}
