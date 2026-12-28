import {palm} from './palm.js';
// E3147. Art41 and art45 show a mobile display, maple modular tables, black
// mesh chairs, a fixed cabinet and glazing with horizontal blinds. The apparatus
// and its lesson illustrate the neighbouring public earth-science exhibits.
import {small,Y,grey,metal,ink} from './frame.js';
import {PI,TAU} from '../kit.js';
import {swivel,loose,notebook,lead,paper,triCard} from './desks.js';
const steel=0x777471,white=0xffffff;
const screenParts=[
   [[2.062,1.226,.091],[0,1.511,.003]],[[1.314,.041,.212],[0,.774,-.083]],
   ...[-1,1].flatMap(s=>[[[.066,.919,.344],[s*.583,.505,.003]],[[.076,.079,.746],[s*.583,.059,0]]])
];
import {mobilePose as pose} from './gestures.js';
export {pose};
function mobileScreen(k,group,actions,ctrl){
 const K=k.root,T=K.T,pivot=new T.Group(),here=new T.Vector3();
 group.add(pivot);pivot.name='E3147 · 移动式教学屏';
 const parts=screenParts.map(([size,offset])=>({pivot,size,offset,active:false,parkWhenClosed:true}));
 (k.out.kinematics??=[]).push(...parts);
 const m={phase:0,end:0,held:false};
 ctrl.e.cart=m;
 let operator;
 function room(q){
   if(!operator?.feet)return true;
   K.group.worldToLocal(here.copy(operator.feet));
   let [x,z]=small.q(here.x,here.z);
   if(here.y<Y-1.81||here.y>Y+2.161)return true;
   x-=q[0];z-=q[1];
   const c=Math.cos(q[2]),s=Math.sin(q[2]),u=x*c-z*s,v=x*s+z*c;
   return !screenParts.some(([[w,,d],[a,,b]])=>Math.hypot(Math.max(0,Math.abs(u-a)-w/2),Math.max(0,Math.abs(v-b)-d/2))<.281)
 }
 K.under(pivot,()=>{
   const {box,beam}=K;
   for(let s of [-1,1]){
      const z=-.346*s;
      for(let t of [-1,1]){
         const x=.583*t;
         beam('trim',[x-.021,.044,z],[x+.021,.044,z],.043,0x39383a,1,10);
         beam('essChrome',[x,.042,z],[x,.094,z],.017,metal,1,9)
      }
      const x=s*.583;
      beam('trim',[x,.093,-.351],[x,.093,.351],.027,steel,1,10);
      beam('trim',[x,.109,-.309],[x,1.229,.122],.026,steel,1,12);
      beam('seatBase',[x,.109,.306],[x,.891,.015],.026,0x393b3b,1,12);
      box('steel',x,1.397,.081,.051,.95,.034,0x24262a)
   }
   box('trim',0,.775,-.081,1.319,.024,.217,steel);
   box('seatBase',0,.796,-.188,1.322,.033,.016,0x282627);
   box('seatBase',0,1.511,0,2.062,1.226,.078,0x414344);
   box('trim',0,1.516,-.038,2.047,1.207,.016,0x4d5151);
   box('seatBase',0,1.521,-.049,2.01,1.167,.008,0x171a1d);
   const front=K.axis(1.03,0,-1.03,0);
   front.side(ctrl.key,.046,2.015,.969,2.077,.055,white);
   beam('seatBase',[0,2.094,-.047],[0,2.094,-.051],.011,0x121617,1,9);
   box('beacon',.802,.927,-.048,.024,.004,.004,0x6bafb8);
   box('seatBase',0,.917,-.044,.168,.009,.011,0x2d3738);
   box('inside',0,.789,-.104,.115,.006,.062,0xd0ccbf);
   lead(K,t=>[.582+.154*Math.sin(1.108*PI*t),.342+.997*t,.198+.081*Math.cos(6*t)],.0051,ink,24);
   lead(K,t=>[-.582-.089*Math.sin(.994*PI*t),.145+.884*t,.208+.11*Math.cos(4*t)],.0063,ink,22)
 });
 k.interact([.311,Y+1.54,11.31],'切换 E3147 讲义',ctrl.next,2.231);
 const next=k.out.interact.at(-1);
 k.interact([.52,Y+.795,11.17],()=>m.end?'把教学屏推回原位':'转动移动教学屏',p=>{
     operator=p;
     const end=1-m.end;
     for(let i=1;i<=12;i++)if(!room(pose(m.phase+(end-m.phase)*i/12)))return '请先让开教学屏的移动范围';
     m.end=end;
     return end?'移动教学屏转向侧排':'教学屏归位'
 },2.219);
 const handle=k.out.interact.at(-1);
 handle.mobile=next.mobile=true;
 function put(q,run=false){
   const [x,z,a]=q,c=Math.cos(a),s=Math.sin(a);
   pivot.position.fromArray(small.v(x,Y+.007,z));pivot.rotation.y=small.a+a;
   for(let [item,u,h,v] of [[handle,.208,.814,-.192],[next,0,1.543,-.063]]){
      const arr=k.world(x+c*u+s*v,Y+h,z-s*u+c*v);
      for(let j=0;j<3;j++)item.pos[j]=arr[j]
   }
   if(run)for(let b of parts)b.active=true
 }
 put(pose(0));
 actions.push(dt=>{
    if(m.phase===m.end){operator=null;return}
    const phase=m.phase+Math.sign(m.end-m.phase)*Math.min(Math.abs(m.end-m.phase),Math.min(dt,.055)/1.197);
    const q=pose(phase);m.held=!room(q);
    if(!m.held){m.phase=phase;put(q,true)}
 })
}
function swings(k,group,atlas,print,ctrl,actions){
 const K=k.root,T=K.T,x0=2.197,z=11.773,T0=Y+.903,cap=T0+.813;
 const {box,beam}=k;
 box('essLaminate',x0,Y+.449,z,1.47,.885,.698,0xe7bd84,0,true);
 box('essLaminate',x0,T0-.021,z,1.504,.042,.725,0xf2d199,0,true);
 for(let j of [-1,0,1]){
    const x=x0+j*.486;
    box('essLaminate',x,Y+.472,z-.357,.481,.803,.023,0xe7c18c);
    beam('essChrome',[x+.114,Y+.721,z-.398],[x+.114,Y+.862,z-.398],.008,metal);
    for(let h of [.728,.855])beam('essChrome',[x+.114,Y+h,z-.357],[x+.114,Y+h,z-.398],.007,metal)
 }
 const f=k.axis(x0+.76,z,x0-.76,z);
 f.box('seatBase',.76,cap-.312,-.173,1.251,.751,.018,0x193847);
 f.side('essPrint',.319,1.201,cap-.383,cap-.217,-.162,white,print.eq);
 box('essChrome',x0,T0+.026,z,1.231,.047,.342,0x626d6f);
 for(let s of [-1,1])beam('essChrome',[x0+s*.58,T0+.044,z],[x0+s*.58,cap,z],.012,metal,1,12);
 beam('essChrome',[x0-.582,cap,z],[x0+.582,cap,z],.017,0xcac9c9,1,12);
 const shells=[];
 for(let index of [0,1]){
    const x=x0+(index===0?.368:-.368),g=new T.Group(),rod=new T.Group(),orb=new T.Group();
    g.name=index===0?'地球重力演示':'月球重力演示';
    g.position.fromArray(small.v(x,cap,z));g.rotation.y=small.a;group.add(g);
    const swing=new T.Group();g.add(swing);swing.add(rod,orb);
    K.under(rod,()=>K.beam('essChrome',[0,0,0],[0,-1,0],.0046,0xe6e5df,1,9));
    K.under(orb,()=>{
       K.shape('essChrome','sphere',[0,0,0],[.084,.084,.084],index===0?0x459ab7:0xc68546);
       K.shape('trim','ring',[0,0,0],[.083,.083,.083],metal,0,PI*.5)
    });
    beam('essChrome',[x,cap,z-.028],[x,cap,z+.028],.026,0x8f8f91,1,10);
    shells.push({swing,rod,orb});
    const u=.76+x0-x;
    f.box('trim',u,T0+.093,.2,.276,.076,.019,0x5f6b6c);
    f.side('essBadge',u-.131,u+.131,T0+.061,T0+.126,.212,white,atlas.tag(index?'月球  1.62':'地球  9.81'))
 }
 function advance(){
    const e=ctrl.e;
    shells.forEach(({swing,rod,orb},i)=>{
       swing.rotation.z=-.152*Math.cos(TAU*e.clock/e.periods[i]);
       rod.scale.y=e.length;orb.position.y=-e.length
    })
 }
 advance();actions.push(()=>{if(group.visible)advance()});
 // Transparent front and two narrow end plates match the fixed guard.
 f.box('window',.76,cap-.362,.232,1.263,.819,.012,0xb5c7d2);
 for(let s of [-1,1])box('window',x0+s*.632,cap-.362,z,.012,.819,.458,0xc1d3de);
 k.collision(x0,T0+.433,z,1.27,.811,.469);
 // The three keys are keyed to the same physical length and clock as the display.
 for(let [i,key,text]of [[0,'length','切换摆长'],[1,'play','暂停继续'],[2,'restart','重新起摆']]){
    const x=.76+(i-1)*.397;
    f.box('seatBase',x,T0-.137,.382,.389,.163,.028,0x254650);
    f.side('essBadge',x-.179,x+.179,T0-.196,T0-.078,.398,white,atlas.tag(text));
    K.interact(f.at(x,T0-.129,.408),text,()=>ctrl.press(key),2.234)
 }
 atlas.sign(f,.76,cap+.191,-.427,1.151,'同长单摆','EARTH    /    MOON')
}
export function demonstration(k,group,tools,atlas,print,ctrl,actions){
 const {box,beam}=k,w=small.w*.5;
 const front=2.587,end=8.347,h=Y+.742;
 for(let j=0;j<4;j++)for(let s of [-1,1]){
    let z=front+(j+.5)*1.44,x=s*.396;
    box('essLaminate',x,h-.021,z,.785,.042,1.433,0xe8c592,0,true);
    box('trim',x,h-.036,z,.789,.011,1.435,0x9d865e);
    box('inside',s*.055,h-.183,z,.049,.291,1.386,0xe3e1d2,0,true);
    for(let q of [-1,1]){
      const v=z+q*.585;
      for(let i of [-1,1])beam('trim',[x+i*.301,Y+.021,v],[x+i*.301,h-.021,v],.022,0xd9dcd9,1,10);
      box('steel',x,Y+.023,v,.695,.038,.053,0xbabebc);
      box('seatBase',x,h-.061,v,.625,.052,.045,0x374045)
    }
    box('trim',s*.412,h-.067,z,.034,.049,1.332,0xb9bcb6)
 }
 for(let s of [-1,1]){
    const bank={id:'E3147',depth:.501},sideBank={id:'E3147 旁听席'};
    for(let j=0;j<8;j++){
       const x=1.135*s,z=front+.36+j*.72,a=PI/2*s;
       swivel(k,print,x,z,-a,true,j,bank,true,s===1&&j>5?0:2);
       k.out.seating.at(-1).essStationery=(j+s)%3===1||j===2||j===5||j===7;
       if(s<0)swivel(k,print,s*(w-.398),z,-a,true,j,sideBank,false,j===7||j===0?0:1.1);
       if((j+s)%3===1)paper(k,s*.584,h+.001,z+.065,a+.081,print.sheets[1]);
       if((j+1)%2===0)triCard(k,s*.191,h,z+.128,a,print.cards[(j-1)%6]);
       if(j===2||j===5)loose(k,print,s*.661,h,z-.105,a)
    }
 }
 notebook(k,print,.493,h+.001,7.993,1.499,ctrl);
 loose(k,print,-.549,h,8.051,-1.453,true);
 for(let [x,z,h]of [[2.631,7.957,1.732],[-2.472,1.064,1.475]]){
    palm(k,x,z,h,x<0?17:21,.983)
 }
 const f=k.axis(w,0,w,small.d);
 f.box('inside',10.82,Y+1.971,.031,.332,.507,.058,0xf0eddb);
 for(let i of [-1,1])f.box('seatBase',10.82,Y+1.963+i*.115,.066,.267,.126,.013,0x454648);
 mobileScreen(k,group,actions,ctrl);swings(k,group,atlas,print,ctrl,actions)
}
