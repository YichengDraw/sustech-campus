import {northernLawn} from '../verges.js';
import {D,PI,addBox,standard,lightDot} from '../../src/base.js';
import {sign,paintTexture,CN} from '../../src/geom.js';
import {local} from '../../src/streets.js';
import {traffic} from '../west/edges.js';
import {shadow} from '../west/detail.js';

const cream=0xedece2,coal=0x30312d,orange=0xedb332;
function print(k,w,h,draw,alpha=false){
 const key='五号门 · '+k,map=paintTexture(key,w,h,draw);
 return standard(key,0xffffff,.623,.115,{map,alphaTest:alpha?.273:0})
}
function heightDisc(){
 return print('限高',256,256,(g,w,h)=>{
  g.translate(128,128);
  for(let [r,c] of [[126,'#f8f8f3'],[121,'#b1211f'],[99,'#f7f6ef']]){
   g.beginPath();g.arc(0,0,r,0,PI*2);g.fillStyle=c;g.fill()
  }
  g.fillStyle='#202529';g.font='bold 71px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('4.0',-19,4);
  g.font='bold 39px Arial';g.fillText('m',53,14);
  for(let t of [-1,1]){g.beginPath();g.moveTo(-21,t*101);g.lineTo(21,t*101);g.lineTo(0,t*64);g.fill()}
 },true)
}
function emblem(){
 return print('柱脚',144,216,(g,w,h)=>{
  g.fillStyle='#f5eee3';g.textAlign='center';
  g.font='bold 34px Arial';g.fillText('SUSTech',72,111,133);
  g.font='500 19px '+CN;g.fillText('南方科技大学',72,142,128);
 },true)
}
function guide(){
 return print('工学院与五号门',768,302,(g,w,h)=>{
  g.fillStyle='#124448';g.fillRect(0,0,w,h);
  for(let s of [-1,1]){
   let x=s<0?57:w-57;
   g.beginPath();g.arc(x,58,32,0,PI*2);g.fillStyle='#eaf0ec';g.fill();
   g.save();g.translate(x,58);g.rotate(s<0?-PI*.5:0);g.lineWidth=6;g.lineJoin='round';g.lineCap='round';
   g.strokeStyle='#174749';g.beginPath();g.moveTo(0,18);g.lineTo(0,-18);g.lineTo(-15,-2);g.moveTo(0,-18);g.lineTo(15,-2);g.stroke();g.restore();
   g.textAlign=s<0?'left':'right';g.fillStyle='#f3f3e9';
   g.font='500 63px '+CN;g.fillText(s<0?'工学院':'5号门',s<0?26:w-26,166);
   g.font='400 24px Arial';g.fillText(s<0?'College of Engineering':'Gate 5',s<0?28:w-28,212,302)
  }
 })
}
function dauxue(){
 return print('大学路',544,160,(g,w,h)=>{
  g.fillStyle='#e8e8dc';g.fillRect(0,0,w,h);g.fillStyle='#222826';g.textAlign='center';g.font='600 61px '+CN;
  g.fillText('大 学 路',272,83);g.font='bold 29px Arial';g.fillText('Daxue Road',272,131);
  g.font='bold 31px Arial';g.fillText('S',69,65);g.fillText('N',475,65);
  g.font='500 22px '+CN;g.fillText('◀  南',58,104);g.fillText('北  ▶',489,104)
 })
}
export function gantry(c){
 const {G,b,a}=c,v=-11.82,span=8.099,above=4.072;
 const [X,Y,Z]=G(.082,v,0),L=local(a,X,Z,Y);
 for(let side of [-1,1]){
  let u=side*span/2;
  const [x,y,z]=G(.082+u,v),dY=Y-y;
  b.box('white',x,y+.072,z,.4,.166,.4,a,0xb7b2a5);
  b.disk('tint',x,y+(above+dY)*.5,z,.074,above+dY+.1,0,coal,12);
  for(let j=0;j<5;j++)b.disk('tint',...L(u,0,.412+.817*j),.076,.413,0,orange,12,false);
  b.box('tint',...L(u,0,above+.246),.095,.454,.084,a,coal);
  b.beam('tint',L(u,0,above-.682),L(side*(span*.5-.65),0,above),.036,.069,coal);
  addBox(x,Y+1.951,z,.159,4.19,.159,a);
  for(let i of [-1,1])for(let k of [-1,1])b.disk('steel',...L(u+.136*i,.136*k,.165-dY),.013,.029,0,0xffffff,6,false);
  b.contact(x,y,z,.975,.965,a);
 }
 for(let h of [above+.061,above+.465]){
  b.box('tint',...L(0,0,h),span+.164,.103,.122,a,coal);
  if(h<above+.08)for(let j=0;j<13;j++)b.box('tint',...L(-3.81+j*.633,0,h),.314,.107,.126,a,orange,false,false)
 }
 for(let i=-5;i<=5;i++){
  b.box('tint',...L(i*.683,0,above+.262),.04,.358,.045,a,coal);
  if(i!==5)b.beam('tint',L(i*.683,0,above+.432),L(i*.683+.681,0,above+.091),.023,.028,coal,false)
 }
 addBox(...L(0,0,above+.247),span,.504,.107,a);
 b.rod('aluminium',L(0,-.11,above+.43),L(0,.11,above+.43),.394,0x92948e,28,1,false);
 for(let q of [-1,1])b.label(heightDisc(),...L(0,.116*q,above+.43),.808,.808,a+(q<0?PI:0));
 for(let u of [-2.72,2.72]){
  b.box('steel',...L(u,0,above+.019),.396,.104,.224,a);
  b.box('lamp',...L(u,0,above-.034),.337,.018,.188,a);
  lightDot(...L(u,-.09,above-.166),6.27,6.66,0xffe4bf)
 }
}
export function signs(c){
 const {b,G,a}=c;
 northernLawn(c);
 const [x,y,z]=G(5.281,-33.83),L=local(a,x,z,y),B=a+.318,Q=local(B,x,z,y);
 b.box('darkMetal',...L(0,0,1.862),.155,3.834,.101,a,0xffffff,true);
 b.box('white',...L(0,0,.612),.351,1.238,.288,a,0xcf5027);
 b.box('tint',...L(0,-.057,2.619),.063,2.312,.02,a,0xd9dfd6,false,false);
 b.label(emblem(),...L(0,-.146,.927),.333,.462,a+PI);
 for(let i of [3.073,3.571])b.box('steel',...Q(-.179,0,i),.367,.046,.056,B);
 b.box('darkMetal',...Q(-1.144,0,3.38),1.814,.872,.077,B);
 b.label(guide(),...Q(-1.144,-.040,3.38),1.795,.853,B+PI);
 shadow(c,5.281,-33.83,.684,.549);
 D.sensors.push({pos:L(0,-.139,1.448),label:'查看指路牌',action:()=> '向西到五号门，左转沿大学路到工学院。'});
 const site=G(14.588,-29.811),A=a-PI*.5,M=local(A,site[0],site[2],site[1]);
 for(let s of [-1,1]){
  b.box('aluminium',...M(.611*s,0,.805),.053,1.618,.071,A,0xffffff,true);
  b.box('steel',...M(.611*s,0,.044),.14,.088,.187,A)
 }
 b.box('aluminium',...M(0,0,1.649),1.713,.54,.118,A);
 for(let s of [-1,1])b.label(dauxue(),...M(0,s*.064,1.648),1.662,.492,A+(s===1?0:PI));
 traffic(c,'cross',-4.408,-38.616,PI);
 // Paired diamond reflectors beside the aperture aligned with the Fifth Gate.
 for(let op of [1,-1]){
  let u=op===1?4.778:-4.181,v=op===1?-30.861:-18.22;
  b.disk('aluminium',...G(u,v,1.083),.034,2.258,0,0xd2d1c8,8);
  b.box('white',...G(u,v,1.106),.17,1.071,.04,a,cream);
  for(let i=0;i<4;i++)b.box('tint',...G(u,v-.029,.724+i*.248),.113,.113,.014,[0,a,PI*.25],0xa52a24,false,false);
  addBox(...G(u,v,1.078),.096,2.189,.097,a)
 }
 const vis=sign('5 号门','GATE  5',{color:'#f5f8ec',bg:'#195857',ratio:2.5,pixels:384});
 b.box('steel',...G(-7.469,-1.283,.986),.083,2,.083,a,0xffffff,true);
 b.box('aluminium',...G(-7.469,-1.283,2.174),1.029,.433,.063,a);
 for(let op of [1,-1])b.label(vis,...G(-7.469,-1.283+op*.036,2.174),1,.405,a+(op===1?0:PI))
}
export function lighting(c){
 const {G,b,a}=c;
 for(let [u,v]of [[-6.209,-25.396],[-6.686,-7.82],[5.817,-13.81]]){
  const [X,Y,Z]=G(u,v),L=local(a,X,Z,Y),s=-Math.sign(u);
  b.disk('white',...L(0,0,2.81),.069,5.67,a,0xe7e8e0,9,true,.564);
  b.disk('white',...L(0,0,5.796),.037,.6,a,0xe9eae5,9,true,.788);
  b.disk('tint',...L(0,0,.55),.096,1.147,a,0x39678a,9,true,.74);
  for(let h of [1.123,.145])b.disk('aluminium',...L(0,0,h),.107,.05,a,0xb2b9bd,9);
  b.rod('white',L(0,0,4.988),L(s*.977,0,5.387),.041,0xe4e4e7,7,.812);
  b.rod('white',L(s*.977,0,5.387),L(s*1.66,0,5.437),.041,0xe5e4e8,7,.744);
  b.oval('tint',...L(s*1.636,0,5.448),.391,.064,.111,[0,a,s*.083],0xd8dad3,9);
  b.oval('lamp',...L(s*1.637,0,5.406),.294,.057,.094,[0,a,s*.083],0xf3ece1,9,false);
  b.rod('white',L(0,0,4.033),L(-s*.306,0,4.47),.027,0xd7d6d4,6);
  b.rod('white',L(-s*.306,0,4.47),L(-s*.818,0,4.627),.027,0xd7d6d4,6);
  b.oval('lamp',...L(-s*.763,0,4.621),.265,.044,.071,[0,a,-s*.107],0xd7dedd,8,false);
  b.contact(...L(0,0,.02),1.009,1.019,a);
  addBox(...L(0,0,2.557),.167,5.129,.167,a);
  lightDot(...L(s*1.59,0,5.354),46.315,12.16,0xffedca)
 }
}
