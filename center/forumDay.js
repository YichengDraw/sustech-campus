// The room is documented. Speaker, time slots and the illustrated talk
// are original simulations, independent of the nearby reading rooms.
import {rng,V,clamp,D,wrap,PI,lerp} from '../src/base.js';
import {contains,shift,at} from './kit.js';
import {lower,datum} from './plan.js';
const room='center-201';
const hours=[[9.55,11.27],[14.15,15.58],[18.93,20.29]];
function advanceTickets(k,seats){
 // Preserve the identities allocated to the other rooms before 201 moved
 // upstairs. Only sampling coordinates are retained, never scene objects.
 const a=[-237.811,-42.736],b=[-222.093,-71.577];
 const q=at(a,b,.414),t=Math.atan2(a[0]-b[0],a[1]-b[1]);
 let n=0;
 for(let i=0;i<9;i++)for(let j=0;j<14;j++){
  const p=shift(q,t,(j-6.5)*.766+(j<7?-.529:.529),-4.926+i*1.206);
  if(!contains(lower.north,p))continue;
  seats[n++].lottery={x:p[0],y:k.ground+datum+.456,z:p[1],a:-t,label:'在多功能厅就座',retired:true};
 }
}
function guest(place){
 if(!place.attending)return false;
 const {x,y,z,a,row,serial,focus}=place,R=rng(324489+serial*157791);
 const yaw=PI-a,dx=focus[0]-x,dz=focus[2]-z;
 const eye=wrap(Math.atan2(dx,dz)-yaw);
 const tilt=Math.atan2(y+.748-focus[1],Math.hypot(dx,dz));
 return {x,y,z,yaw,place,key:97300+serial,seed:R(),active:R(),id:-1,
   type:[0,1,2,3,4,5,6,7,9][Math.floor(R()*9)],audience:room,
   neutralYaw:clamp(eye,-.768,.768)*.837+.117*R()-.054,
   neutralPitch:tilt*.86+.049*R()-.018,
   scale:.872+.085*R(),width:.915+.091*R(),activity:'sit',
   standing:false,reading:false};
}
function speech(a,t){
 const [l,r]=a.hands,b=.707*t,up=a.gesture,turn=a.press;
 // The right index finger lands on the ochre key (+1.154 above the dais).
 const shift=.366*Math.sin(.864*b)+.078*Math.sin(1.944*b);
 a.head=lerp(.227+shift,-.253,turn);
 a.nod=lerp(-.051+.045*Math.cos(2.219*b),.547,turn);
 a.posture=.029+.013*Math.sin(b)+.042*turn;
 const tx=1/(a.width*a.scale),ty=1/a.scale;
 l.p.set(.232+.147*up+.029*Math.sin(b*2.034),1.228+.22*up+.02*Math.cos(2.104*b),.224+.128*up);
 l.dir.set(-.046-.31*up,.187+.387*up,.92).normalize();l.roll=.182+.647*up;l.grip=.249-.107*up;
 r.p.set(lerp(-.186-.126*up,-.197*tx,turn),lerp(1.267+.073*Math.sin(1.071*b),1.232*ty,turn)+.064*turn*(1-turn),lerp(.311,.423*tx,turn));
 r.dir.set(.174*(1-turn),-.199-.311*turn,.84).normalize();r.roll=lerp(.085,-.127,turn);r.grip=.296-.224*turn;
}
export function forumDay(k,f,beginning){
 const all=k.seating.splice(beginning);
 const hall=all.filter(seat=>seat.label==='在 201 多功能厅就座');
 const scope=k.zones.forum,spots=[],shuffle=rng(10079);
 for(const seat of all)seat.separateAudience=true;
 for(const [i,p]of hall.entries()){
  const row=Math.floor(i/20),seat=i%10,u=i%20;
  const R=rng((shuffle()*0x7fffffff)|0),pair=rng(157933*Math.floor((i+(row&1))*.5)+56611*row)();
  const score=R()*(.537+.569*pair+.337*(seat/9)**2+.512*((row-6)/11)**2);
  const screen=R()>.441;
  const focus=f.pt(screen?10.549:7.11,k.ground+(screen?7.422:7.052),screen?17.741:18.29);
  Object.assign(p,{serial:i,row,seat:u,theatre:room,focus,scope,hallCrowd:guest});
  if(seat===9||row===17||row<3&&seat===0||row===0&&seat%3)continue;
  spots.push({p,score:row===0&&(u===3||u===14||u===16)?.003:score*(row===0?1.02:row>13?1.57:1)});
 }
 for(const {p}of spots.sort((a,b)=>a.score-b.score).slice(0,54))p.attending=true;
 advanceTickets(k,hall);k.seating.splice(k.oldForum,0,...all);
 if(k.rawBake)return;
 const state=k.north.program;
 (D.programmes??={})[room]=hours;
 (D.lectureStages??=[]).push(({actors,add,climate,talks})=>{
  const [x,y,z]=f.pt(7.11,k.ground+5.412,18.279);
  const a=add(actors,{x,y,z,role:'lecturer',room,key:97212,activity:'serve',type:6,
   desk:1.129,scale:.992,width:.961,yaw:f.a,head:0,nod:0,serve:.54,top:0x535363,pants:0x222a38});
  const hands=[0,1].map(()=>({p:V(),dir:V(),roll:0,grip:.12,amount:1}));
  Object.assign(a,{scope,hands,present:speech,live:false,next:0,manualUntil:-50,
   page(){if(!state.manualUntil||a.time>=state.manualUntil)state.next();}});
  talks.set(room,a);
  let auto=false;
  D.updates.push(()=>{
   const live=hours.some(([s,e])=>climate.hour>=s&&climate.hour<e);
   const manual=(state.clock||0)<(state.manualUntil||-1);
   state.staff=live;a.manualUntil=state.manualUntil||-50;
   if(manual){auto=false;return;}
   if(live&&!auto){
    if(!state.run)state.change();
    auto=true;
   }
   if(!live&&auto){
    if(state.run)state.change();
    auto=false;
   }
  });
 });
}
