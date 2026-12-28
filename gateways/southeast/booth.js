import {D,PI,standard,addBox,addSeat,lightDot} from '../../src/base.js';
import {pivotDoor,sign,block} from '../../src/geom.js';
import {local} from '../../src/streets.js';

// White and dark green modular kiosk with the blue rolled edge seen in 2021.
export function booth(b,n,a,F,arms){
 const [x,y,z]=F(12.89,2.64,.129),l=local(a,x,z,y);
 const cream=0xeeede6,green=0x155652,blue=0x1c3a71;
 function box(mat,u,v,h,w,d,t,c,hit=false,cast=true){b.box(mat,...l(u,v,h),w,t,d,a,c,hit,cast)}
 box('tint',0,0,-.093,2.54,2.52,.187,0xaaa9a2,true);
 box('tint',0,0,.006,2.314,2.313,.012,0x858783);
 for(let sign of [-1,1]){
  for(let i of [-1,1])box('aluminium',i*1.117,sign*1.117,1.204,.115,.115,2.46,0xfaf9ef);
  for(let h of [.026,.94,2.24]){
   box('aluminium',sign*1.114,0,h,.103,2.18,.056,0xf8fcff);
   if(sign>0||h>1)box('aluminium',0,sign*1.114,h,2.18,.103,.056,0xf8fcff)
  }
 }
 // Window frames and alternating panes, all in one local facade system.
 for(let face of [0,-1,1,2]){
  const j=a+face*PI/2,corner=local(j,x,z,y);
  for(let panel of [-1,1]){
   let middle=panel*.54,w=1.083;
   if(face===2){middle=panel*.81;w=.526}
   b.box('tint',...corner(middle,1.111,.484),w,.937,.077,j,cream);
   b.box('tint',...corner(middle,1.111,.723),w,.38,.09,j,green);
   b.box('glass2',...corner(middle,1.104,1.588),w-.034,1.246,.021,j,0xf3faff,false,false);
   b.box('aluminium',...corner(middle,1.111,2.31),w,.108,.074,j);
   for(let s of [-1,1])b.box('aluminium',...corner(middle+s*(w*.5-.019),1.11,1.59),.034,1.288,.065,j);
   addBox(...corner(middle,1.115,1.173),w,2.37,.093,j)
  }
 }
 // Hinges mounted on the rear face. The door swings out onto the approach paving.
 pivotDoor(b.group,...l(.535,-1.117,.015),a+PI,1.07,2.167,1,'岗亭后门');
 box('aluminium',0,-1.116,2.27,1.09,.091,.166,0xffffff,true);
 for(let face of [0,-1]){
  const j=a+face*PI/2,corner=local(j,x,z,y);
  b.label(sign('SUSTech','南方科技大学',{ratio:4.3,pixels:512,weight:700}),...corner(0,1.168,.723),1.502,.35,j)
 }
 box('tint',0,0,2.408,2.635,2.633,.13,blue,true);
 box('white',0,0,2.477,2.5,2.5,.034,0xbec8cd);
 for(let i of [-1,1]){
  b.rod('tint',l(-1.3,i*1.28,2.404),l(1.3,i*1.28,2.404),.086,blue,12);
  b.rod('tint',l(i*1.28,-1.3,2.404),l(i*1.28,1.3,2.404),.086,blue,12)
 }
 // Outdoor AC unit, fin guard, coolant line and rear condensate drain.
 box('tint',.445,.235,2.787,.907,.352,.547,0xccc8bc,true);
 box('tint',.454,.42,2.784,.76,.026,.428,0x42484b);
 for(let i=0;i<12;i++)n.box('aluminium',...l(.453,.442,2.591+i*.035),.75,.012,.024,a,0xd9ddd9,false,false);
 for(let q of [.17,.74])box('steel',q,.234,2.501,.09,.478,.052,0xb3aea3);
 n.rod('white',l(.878,.221,2.614),l(1.219,.221,2.614),.022,0xdbcebc);
 n.rod('white',l(1.219,.221,2.614),l(1.219,.221,.203),.022,0xdbcebc);
 // Desk, notepad, radio and stool.
 box('timber',-.79,.058,.747,.528,1.748,.056,0xffe7bb);
 for(let v of [-.709,.822])box('white',-.796,v,.374,.463,.055,.729,0xb2bfc2);
 addBox(...l(-.79,.058,.385),.518,.77,1.725,a);
 box('darkMetal',-.873,-.418,.99,.044,.41,.241);
 box('darkMetal',-.873,-.418,.842,.036,.045,.15);
 box('darkMetal',-.873,-.418,.793,.161,.182,.026);
 n.box('glass',...l(-.846,-.418,.99),.011,.203,.374,a,0xeaf6e7);
 n.box('ink',...l(-.649,-.411,.792),.114,.032,.345,a);
 n.box('white',...l(-.731,.056,.787),.228,.018,.302,a-.21,0xe9e6d0);
 n.box('ink',...l(-.863,.568,.856),.051,.159,.084,a);
 n.rod('ink',l(-.86,.586,.912),l(-.88,.586,1.073),.008);
 b.disk('darkMetal',...l(.202,.211,.225),.036,.424,a);
 b.disk('steel',...l(.202,.211,.047),.239,.074,a);
 b.disk('tint',...l(.202,.211,.438),.229,.091,a,0x284f56,14);
 D.colliders.push({center:l(.202,.211,.24),cylinder:[.485,.219],group:'seat'});
 addSeat(...l(.202,.211,.483),-PI/2-a,'坐到岗亭桌前');
 box('lamp',0,0,2.318,.31,.89,.031,0xfbffff);
 lightDot(...l(0,0,1.967),9,4.6,0xfff3da);
 // Both switches use the same actuators and obstruction checks as the cabinets outside.
 n.box('tint',...l(-.668,.526,.817),.176,.085,.324,a,0x405159);
 const screen=sign('出校    入校','GATE 2',{bg:'#112d32',color:'#c3f1db',ratio:1.88,pixels:256,illuminated:true});
 n.label(screen,...l(-.839,-.418,.994),.351,.183,a+PI/2);
 const leds=[0x9cec95,0xffb94d,0xee523a].map(color=>standard('二号门岗亭灯 '+color,color,.36,.18,{emissive:color,emissiveIntensity:1.2}));
 for(let i=0;i<2;i++){
  const arm=arms[i],v=.451+i*.15;
  n.disk('aluminium',...l(-.646,v,.863),.047,.022,a);
  const lens=block(leds[0],...l(-.645,v,.881),.046,.017,.059,a,false);
  n.group.add(lens);
  const update=()=>{lens.material=leds[arm.moving?1:arm.open?0:2]};
  update();D.updates.push(update)
 }
 const bothOpen=()=>arms.every(arm=>arm.open);
 D.sensors.push({pos:l(-.638,.558,.916),label:()=>bothOpen()?'同时放下两侧栏杆':'同时抬起两侧栏杆',
  action:()=>{
   const target=!bothOpen();
   for(let arm of arms)if(arm.open!==target)arm.sensor.action();
   if(arms.some(q=>q.open!==target))return '请稍候，车道有人经过。';
   return target?'两侧车道正在放行':'两侧栏杆正在下降，人行道保持畅通。'
  }
 })
}
