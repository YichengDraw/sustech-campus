// The seminar is an original teaching sequence. The seating and the screen
// match the photographic references; subjects and timetable are invented.
import {D,PI,V,rng,clamp,wrap,lerp} from '../src/base.js';
import {paperSite} from '../src/writer.js';
const code='west-seminar-302';
export function takingNotes(s,j){
 return (s===1&&(j===0||j===4))||(s===-1&&(j===2||j===4||j===6));
}
export function lecture302(k,r,conf,begin){
 if(k.rawBake)return;
 const scope=k.zones.westMeeting;
 const seats=k.seating.slice(begin);
 const audience=seats.filter(q=>q.margin!=null);
 const spares=seats.filter(q=>q.margin==null);
 const palette=[0x364653,0xbb7247,0x6b6f75,0xfff9ee,0xe3ceb6,0xf5eedf,0x295045,0xd8dbdc,0xd7b370,0x664335,0x8a918e,0xa17e69];
 const hours=[[9.48,10.91],[14.28,15.71]];
 (D.programmes??={})[code]=hours;
 const focus=r.pt(-3.051,k.ground+11.474,.845);
 function guest(q,n,scribe=false,screen=false){
  const {x,y,z,a}=q,rand=rng(104401+n*1781);
  const yaw=PI-a,dx=focus[0]-x,dz=focus[2]-z;
  const tilt=Math.atan2(y+.755-focus[1],Math.hypot(dx,dz));
  const turn=clamp(wrap(Math.atan2(dx,dz)-yaw),-.877,.877);
  q.theatre=code;q.scope=scope;
  q.hallCrowd=()=>{
   const actor={
    x,y,z,yaw,key:121786+n,id:-1,seed:rand(),active:rand(),activity:'sit',
    audience:code,place:q,type:[2,4,0,7,6,9,1,3,5,2,1,4][n],top:palette[n],
    scale:.896+.065*rand(),width:.958+.066*rand(),reading:false,standing:false,
    neutralYaw:(screen?.158:.928)*turn+.106*rand()-.057,
    neutralPitch:screen?.309+.068*rand():tilt*.727+.033*rand(),
    palmReach:screen?.379:.359
   };
   if(scribe&&D.data?.['scribe.bin']){
    q.desktop={top:.748-.449+.0009,reach:.524};
    paperSite(actor,true);
   }
   return actor;
  };
 }
 let n=0;
 for(const q of audience){
  const j=q.slot,s=q.margin;
  const scribe=takingNotes(s,j);
  const working=s===1&&(j===2||j===5)||s===-1&&j===1;
  if(scribe||working||s<0&&j===3)guest(q,n++,scribe,working);
 }
 for(let i of [2,13,17])guest(spares[i],n++);
 (D.lectureStages??=[]).push(({actors,add,talks})=>{
  const [x,y,z]=r.pt(-1.544,k.ground+10.022,1.041);
  const speaker=add(actors,{key:121776,x,y,z,yaw:r.a-.517,room:code,role:'lecturer',activity:'serve',
   type:7,scale:.984,width:.992,head:0,nod:0,serve:.54,desk:1.118,top:0x51707c,pants:0x32353d});
  const hands=[0,1].map(()=>({p:V(),dir:V(),roll:0,grip:.12,amount:1}));
  Object.assign(speaker,{scope,hands,live:false,next:0,manualUntil:-50,
   page(){conf.next(true);},
   present(a,t){
    const wave=t*.643,up=a.gesture,turn=a.press;
    // During the reach the lecturer turns towards the physical panel.
    // The index finger ends at the lower-right touch zone of the diagram.
    a.yaw=r.a+lerp(-.394+.183*Math.cos(wave*.576),-1.667,turn);
    a.head=lerp(-.047+.238*Math.sin(wave),-.274,turn);
    a.nod=lerp(.091+.047*Math.sin(wave*2),.427,turn);
    a.posture=.021+.073*turn;
    const left=hands[0],right=hands[1];
    left.p.set(.191+.051*Math.cos(wave*1.36),1.196+.184*up+.037*Math.sin(wave),.211+.126*up);
    left.dir.set(-.12-.214*up,.16+.384*up,.941).normalize();left.roll=.21+.387*up;left.grip=.16-.081*up;
    right.p.set(lerp(-.225-.129*up,-.171,turn),lerp(1.13+.042*Math.sin(1.431*wave),1.277,turn),lerp(.287,.465,turn));
    right.dir.set(.175*(1-turn),-.198+.175*turn,.914).normalize();
    right.roll=.12+.327*turn;right.grip=.288-.237*turn;
   }
  });
  conf.speaker=speaker;
  talks.set(code,speaker);
 });
}

