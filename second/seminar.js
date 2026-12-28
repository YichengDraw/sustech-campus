// The two venues share the campus timetable, seat occupancy, body rig and
// proximity collisions. This is a repeatable simulated day. Nobody is a portrait.
import {D,PI,V,rng,wrap,clamp,lerp,smooth} from '../src/base.js';
import {base,deck} from './frame.js';
const auditorium='second-lecture',meeting='second-m101';
const fashion=[0,1,2,3,4,5,6,7,9];

function audience(place){
 const {x,y,z,a,row,seat,theatre}=place,lab=theatre===meeting;
 const key=68000+(lab?400:0)+row*16+seat;
 const rand=rng(key*17321+1001);
 if(lab){
   // Leave the end seat at the laptop and space beside the aisle free.
   if(row===1&&seat===2||row===7&&seat===2||rand()>(seat<=2?.79:.18))return false
 }else{
   // Several pairs sit together. Leave the aisle ends and the first row accessible.
   const centre=1-Math.abs(row-6)/10,side=1-Math.abs(seat-6)/7;
   const pair=rng(71113*row+9173*Math.floor((seat+(row&1))*.5))();
   const base=(.157+.21*centre+.132*side)*(pair<.43?.38:1.21);
   if(row===1&&seat===11||rand()>base*(row===1||row>12?.48:1))return false
 }
 const yaw=PI-a,dx=place.focus[0]-x,dz=place.focus[2]-z;
 const angle=wrap(Math.atan2(dx,dz)-yaw);
 const aim=Math.atan2(y+.735-place.focus[1],Math.hypot(dx,dz));
 return {x,y,z,yaw,place,type:fashion[Math.floor(rand()*fashion.length)],audience:theatre,
  activity:'sit',neutralYaw:clamp(angle,-.87,.87)+rand()*.11-.055,
  neutralPitch:aim*.81,scale:.865+.093*rand(),width:.955+.05*rand(),
  reading:false,standing:false,key,id:-1,seed:rand(),active:rand()}
}

function hands(){
 return [0,1].map(()=>({p:V(),dir:V(),amount:1,roll:0,grip:.11}))
}
function talk(a,t){
 const l=a.hands[0],r=a.hands[1],lab=a.room===meeting;
 const beat=t*.741+(lab?2.871:.04);
 const lift=a.gesture,point=lab?smooth(.05,.94,Math.sin(.934*beat)):a.press;
 a.posture=(lab?.011:.027)+.008*Math.cos(.62*beat)+(lab?0:.089*point);
 const hold=1/a.scale,side=hold/a.width;
 const sweep=Math.sin(.66*beat),breath=Math.cos(beat*2.21);
 const look=.29*Math.sin(.93*beat)+.08*breath;
 a.head=lerp(lab?-.052+look:-.162+look,lab?.43:-.515,point);
 a.nod=lerp(.044+.028*breath,lab?-.03:.512,point);
 if(lab){
   // The speaker opens one palm towards the image while the other
   // forearm makes a shorter movement near the waist.
   l.p.set(.244+.195*point,.859+.462*point,.057+.191*point);
   l.dir.set(.089+.586*point,-.927+1.413*point,.311+.222*point).normalize();
   l.roll=.246+.56*point;l.grip=.131;
   r.p.set(-.188-.129*lift+.029*sweep,1.104+.264*lift+.009*breath,.368+.084*lift);
   r.dir.set(.496-.72*lift,.034+.477*lift,.801).normalize();
   r.roll=-.341;r.grip=.305-.178*lift;
 }else{
   l.p.set(.215+.075*lift+.045*sweep,1.119+.231*lift+.014*breath,.383+.092*lift);
   l.dir.set(-.261-.34*lift,-.384+.916*lift,.864).normalize();
   l.roll=.275+lift*.531;l.grip=.26-.157*lift;
   // The centre of the palm stops behind the little button, with the
   // fingertips at (13.964, deck + 1.373, 6.14) in the local hall frame.
   const ease=point*(1.-point);
   r.dir.set(lerp(.182,-.077,point),lerp(-.175,-.634,point),.795).normalize();
   r.p.set(lerp(-.183,-.329,point),lerp(1.155+.013*breath,1.136,point)+.204*ease,lerp(.356,.521,point));
   r.p.addScaledVector(r.dir,-.075*point);r.roll=-.327+.288*point;r.grip=.29-.245*point
 }
 for(const h of a.hands){h.p.x*=side;h.p.y*=hold;h.p.z*=hold}
}

function setRoom(k,room,hours,focus,person,control){
 (D.programmes??={})[room]=hours;
 const scope=k.group;
 const target=k.world(...focus);
 for(const seat of k.out.seating)if(seat.theatre===room){
   seat.hallCrowd=audience;seat.focus=target;seat.scope=scope
 }
 const [x,y,z]=k.world(...person.at),yaw=k.worldYaw(person.angle);
 (D.lectureStages??=[]).push(({add,actors,talks})=>{
   const a=add(actors,{role:'lecturer',activity:'serve',type:person.type,scale:person.scale,
    desk:1.051,x,y,z,yaw,width:.994,head:0,nod:0,serve:.54,room,key:person.key,
    top:person.coat,pants:0x313437});
   Object.assign(a,{scope,live:false,next:0,manualUntil:-50,present:talk,hands:hands()});
   // Only the teaching hall has a podium control within arm's reach.
   if(control){
     const page=control.action;
     a.page=()=>page.call(control);
     control.action=function(...args){
       a.manualUntil=(a.time??0)+90;
       a.next=a.manualUntil;a.pressed=false;
       return page.apply(this,args)
     }
   }
   talks.set(room,a)
 })
}
export function seatAtTalk(k,lab,row,seat){
 const place=k.out.seating[k.out.seating.length-1];
 Object.assign(place,{row,seat,theatre:lab?meeting:auditorium})
}
export function teachingDay(k){
 setRoom(k,auditorium,[[10.25,11.75],[14,15.5]],[11.581,deck+1.958,7.044],
  {at:[13.5,deck+.287,5.855],angle:PI*.5,type:2,scale:1.004,key:68000,coat:0x8eadae},
  k.hallControl);
 setRoom(k,meeting,[[16.25,17.25]],[11.142,base+1.526,-48.531],
  {at:[9.366,base+.011,-48.13],angle:PI-.254,type:5,scale:.972,key:68400,coat:0x334e66})
}
