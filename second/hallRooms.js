import {P,deck as d,upper as u,mezz as m,top as h,hallEast as E,linen,ledge,straw,ink,slate,al} from './frame.js';
import {stations,glazing,workshopBench,workshopChair} from './craft.js';
import {workshopDetail} from './workshopDetail.js';
import {printer} from './printshop.js';
import {turn,chair,desk,notes,projector,board,shelving,spots} from './common.js';
import {seatAtTalk} from './seminar.js';
import {slides} from './display.js';
const half=P/2,oak=0xc7a77e;
export function hallRooms(k){
 const {box,shape,wall,rect,block,shadow,beam,zone2,axis,spawn,seat,collision,face,floor,partition,print,plant,toy}=k;
 const U=u-.28,H=h-.26;
 // Stage, acoustic treatment and 14 rows x 11 seats read from the 2017 floor drawing.
 zone2('二教 · 多功能厅',23.023,7.428,35,()=>{
  const span=6.197,z0=7.322;
  rect('honey',10.581,4.915,15.308,11.811,d+.287,oak,true,.282);
  k.flight(14.746,4.174,14.746,4.915,1.055,d,d+.287,2,{base:d});
  k.flight(16.06,9.366,15.308,9.366,1.314,d,d+.287,2,{base:d});
  const stage=turn(k,10.677,z0,half);
  for(let i=0;i<34;i++)stage.box('honey',-4.297+i*.192,d+2.038,0,.174,3.956,.069,i%5===0?0x947456:0x95704e);
  board(k,10.803,z0,d+2.018,half,5.462,2.1);
  slides(k,'hallScreen','多功能厅投影','南方科技大学     /     校园空间',[10.926,d+2.179,z0],half,4.786,[14.354,d+1.398,5.882]);
  k.hallControl=k.out.interact[k.out.interact.length-1];
  projector(k,19.796,z0,d+3.363,.606,-half);
  const lect=turn(k,14.364,5.885,half);
  lect.box('honey',0,d+.816,0,.854,1.056,.583,0x9b6648,true);
  lect.box('edge',0,d+1.371,0,.947,.052,.654,slate);
  // Short control shelf off the back of the desk, under the lecturer's right hand.
  lect.box('edge',-.237,d+1.342,-.377,.229,.029,.17,slate);
  lect.box('dark',-.255,d+1.363,-.406,.148,.015,.083,ink);
  lect.box('edge',-.255,d+1.373,-.4,.042,.009,.033,0xc7ccc9);
  lect.box('edge',0,d+.824,.299,.736,.429,.033,0x164c47);
  print(lect,0,d+.817,.319,.686,.321,'南方科技大学','SUSTech','name');
  beam('dark',lect.at(-.283,d+1.384),lect.at(-.204,d+1.676,-.131),.013,ink);
  shape('dark','cushion',lect.at(-.204,d+1.677,-.141),[.049,.047,.121],0x28292b,half);
  for(let z of [4.43,10.214]){
   box('dark',10.951,d+3.28,z,.323,.686,.386,0x292f2f);
   for(let j of [3.154,3.429])beam('edge',[11.093,d+j,z],[11.13,d+j,z],.122,0x121f24,1,12)
  }
  for(let i=0;i<14;i++){
   const x=18.154+i*.977;
   // Continuous leg and back proxies keep free aisles at both sides.
   collision(x+.084,d+.324,z0,.478,.618,span+.144);
   shadow(x+.053,z0,d,1.948,span*1.387);
   box('edge',x+.113,d+.083,z0,.13,.108,span+.064,slate);
   for(let j=0;j<11;j++){
    let z=z0+(j-5)*.571,co=(i+j)%4?0x864838:0x8c503d;
    shape('fabric','cushion',[x,d+.423,z],[.473,.126,.494],co);
    shape('fabric','cushion',[x+.238,d+.721,z],[.115,.647,.487],co,0,0,-.117);
    box('edge',x+.092,d+.252,z,.107,.367,.092,0x384348);
    box('honey',x+.319,d+.664,z,.033,.374,.421,0xa67e59);
    if(j===0)box('honey',x+.015,d+.659,z-.279,.474,.047,.055,0x8a5d40);
    box('edge',x+.097,d+.417,z+.275,.352,.416,.046,0x2b3437);
    box('honey',x+.011,d+.649,z+.278,.491,.055,.058,0x946842);
    seat(x-.012,d+.467,z,-half,'入座 · 第 '+(i+1)+' 排 '+(j+1)+' 座');seatAtTalk(k,false,i+1,j+1)
   }
  }
  for(let i=0;i<9;i++)box('edge',11.968+i*2.795,d+3.859,7.377,.108,.255,8.774,0xd8d3c6);
  rect('panel',10.681,3.124,35.833,11.799,d+4.027,0xeee8de,false,.134);
  k.lampRows(12.021,3.883,35.468,10.78,d+3.888,8,3,.309);
  spots(k,13,4.947,13,10.036,d+3.89,6);
  for(let x of [12.35,35.038])plant(x,x===12.35?11.174:10.825,d+(x<13?.287:0),1.64);
  // Exclude openings in the south timber wainscot.
  for(let [x,X]of [[11,15.269],[17.153,31.901],[33.854,35.69]]){
   box('honey',(x+X)*.5,d+.456,11.742,X-x,.842,.11,0xb69a7c)
  }
  desk(k,12.156,10.547,d+.287,1.756,.688,half,0xac885c);
  toy(12.116,10.441,d+1.045,.224,.028,.183,0xe1d9c5,'讲义',.045,0x7a9b86)
 },d-1.1,U+.306);
 spawn('二教多功能厅',[33.695,d+1.642,10.493],[11.722,d+1.967,7.177],'沿两侧通道上讲台，切换投影，或在台下找一排座位。','教学');
 // Ordinary classrooms. Where the plan shows paired tables the joint is retained.
 function classroom(x,z,X,Z,y,dir,rows,count,label){
  let A=dir>0?half:-half;
  let cx=(x+X)*.5,cz=(z+Z)*.5,L=X-x,D=Z-z;
  const front=dir>0?x:X,off=q=>front+dir*q;
  let cap=y===d?U:y+3.31;
  rect('panel',x+.071,z+.09,X-.076,Z-.093,cap+.046,straw,false,.119);
  k.lampRows(x+.264,z+.264,X-.225,Z-.225,cap-.084,Math.ceil(L/3.22),3,.357);
  board(k,off(.18),cz,y+1.704,A,Math.min(D-2.639,5.86),1.62);
  projector(k,off(4.951),cz,y+2.736,cap-y-2.844,-A);
  const f=turn(k,off(.254),cz,A);k.print(f,0,y+1.738,.021,2.554,.572,'南方科技大学','SUSTech','clear');
  const tb=desk(k,off(1.293),cz-1.627,y,1.627,.751,A,0xb59572,{height:.939,modesty:0x898479});
  notes(k,...tb.at(-.29,y+.962,0),A);
  for(let i=0;i<rows;i++)for(let j=0;j<count;j++){
   const xx=off(2.631+(L-3.902)*(i/Math.max(1,rows-1))),zz=cz+(j-(count-1)*.5)*(count===3?2.093:1.85);
   const style=label==='艺术';
   desk(k,xx,zz,y,1.321,.476,A,style?0xae8864:0xd3b27e,{school:true,frame:0x68737a,modesty:0xbcc1bf});
   if(k.rnd()<.208)notes(k,xx,y+.76,zz+.24,A-.042,1);
   for(let q of [-1,1])chair(k,xx+dir*.521,zz+q*.331,y,A,{simple:true,color:0x706557,frame:0x636d72,label:label+' · 入座'})
  }
 }
 zone2('二教 · 南侧研讨室',6.128,34.484,24,()=>{
  const z=34.285;
  board(k,.739,z,d+1.811,half,4.85);
  slides(k,'seminarScreen','研讨室投影','南方科技大学     /     研讨室',[.825,d+1.924,z],half,3.34,[3.867,d+.91,z]);
  desk(k,6.254,z,d,5.919,1.774,0,0xd3b992,{block:true,frame:0x787875});
  for(let i=0;i<6;i++)for(let side of [-1,1]){
   let x=3.988+i*.924;
   chair(k,x,z+1.337*side,d,side===1?0:P,{roller:true,soft:true,solid:true});
   if(k.rnd()<.485)notes(k,x,d+.756,z+side*.604)
  }
  projector(k,5.838,z,d+3.138,.834,-half);
  shelving(k,11.478,34.677,d,4.849,2.167,.462,-half);
  k.lampRows(1.354,30.434,11.191,38.491,d+3.957,4,3);
  plant(10.551,37.924,d,1.431);plant(1.195,37.572,d,1.675);
  toy(8.657,34.492,d+.76,.28,.037,.206,0xe2dbd0,'笔记本',-.036,0x407268)
 },d-.7,U+.25);
 zone2('二教 · 北排教室',22.94,7.28,38,()=>{
  classroom(2.979,2.947,11.919,11.912,u,-1,4,3,'201');
  classroom(35.933,2.938,E(11.93)-.186,11.912,u,1,5,3,'203');
  // Studio / learning commons with a stair at the south face.
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
   let x=15.829+3.215*i+j*6.77;
   if(j===2&&i===1)x=32.494;
   desk(k,x,6.214,u,2.145,1.123,0,0xd2b58a,{frame:0xabab9d});
   for(let r of [-1,1])for(let s of [-1,1])chair(k,x+s*.499,6.216+r*.913,u,r===1?0:P,{simple:true,color:0x446461,solid:true});
   if(i)notes(k,x+.21,u+.76,6.45,.044)
  }
  board(k,12.104,6.682,u+1.691,half,5.362,1.531,0xd2d9d3);
  k.lampRows(12.853,3.497,35.168,11.136,m-.203,8,3);
  plant(34.681,3.788,u,1.984);
  shelving(k,35.459,7.746,u,5.742,2.165,.468,-half);
  toy(19.626,6.574,u+.76,.164,.033,.239,0xe9dfcf,'手册',.086,0xba6243)
 },u-.62,m+.054);
 zone2('二教 · 艺术中心',17.841,34.043,34,()=>{
  classroom(.577,30.007,11.886,38.879,u,1,6,3,'204');
  // Rolling easels all face the model platform.
  const cx=22.763,cz=35.963;
  beam('honey',[cx,u,cz],[cx,u+.266,cz],1.065,0xb79977,1,32);
  box('edge',cx,u+.617,cz,.516,.73,.531,straw,0,true);
  shape('paint','sphere',[cx+.073,u+1.191,cz],[.477,.487,.48],0xd9d1bf);
  beam('paint',[cx-.766,u+.278,cz+.128],[cx-.766,u+.734,cz+.128],.148,0xb16649,.61,15);
  for(let j=0;j<9;j++){
   let a=-1.478+j*.355,x=cx+6.24*Math.sin(a),z=cz-2.904*Math.cos(a),f=turn(k,x,z,-a+P);
   for(let s of [-1,1])beam('honey',f.at(s*.345,u,.159),f.at(s*.019,u+1.927,-.023),.029,0xa9784b,1,6);
   beam('honey',f.at(0,u,-.527),f.at(0,u+1.636,0),.029,0x946845,1,6);
   f.box('honey',0,u+.766,.137,.773,.064,.165,0xb7874b);
   f.box('paint',0,u+1.16,.114,.58,.739,.024,0xf4ecd4);
   f.solid(0,u+.775,0,.645,1.55,.373);
   let p=f.at(0,u,.751);
   chair(k,p[0],p[2],u,f.a,{color:0xad987b,simple:true,label:'坐下写生'})
  }
  k.lampRows(12.678,30.857,35.448,38.194,m-.197,7,3);
  shelving(k,12.314,34.974,u,5.356,2.032,.475,half,{boxes:true});
  desk(k,32.364,35.916,u,2.184,.823,0,0xb59571,{block:true});
  for(let i=0;i<5;i++)beam('paint',[31.847+i*.256,u+.761,35.724],[31.847+i*.256,u+.92,35.724],.047,k.pick([0xd09763,0xa75436,0x61827c,0x996140]));
  toy(32.429,36.001,u+.759,.314,.031,.248,0xeee2d4,'写生本',.07,0xc68a4f)
 },u-.42,m+.071);
 workshop(k);
 zone2('二教 · 夹层',24,21,31,()=>{
  for(let z of [6.282,35.732]){
   for(let i=0;i<5;i++){
    let x=15.726+i*4.267;
    desk(k,x,z,m,2.334,1.227,0,0xc8ab7d,{frame:slate});
    for(let side of [-1,1])for(let j of [-1,1])chair(k,x+j*.555,z+side*1.014,m,side===1?0:P,{simple:true,color:0x747777,solid:true});
    if(i%2)notes(k,x+.492,m+.761,z-.283,-.151)
   }
   board(k,12.244,z,m+1.691,half,4.936);
   shelving(k,35.514,z,m,4.937,2.111,.492,-half,{boxes:true});
   k.lampRows(12.548,z-3.265,35.34,z+3.138,H-.031,7,2);
   plant(13.521,z+2.387,m,1.522)
  }
 },m-1.491,H+.297)
}
function workshop(k){
 const {box,rect,axis,lamp,shadow,wall,beam,zone2,sill,spawn,plant,print,interact,shape,toy,partition}=k;
 const half=P/2,blue=0x65799a;
 const fx=E(38.887),W=fx-35.948;
 zone2('二教 · 设计工坊',39.765,34.157,27,()=>{
  k.poly('panel',[[36.048,30.078],[E(30.078)-.285,30.078],[E(38.835)-.285,38.835],[36.048,38.835]],u+3.528,u+3.714,0xedece6,false);
  box('paint',36.12,u+1.783,31.224,.115,3.544,2.242,blue);
  box('paint',E(34.461)-.328,u+1.758,34.461,.181,3.517,8.715,0x8695ac,-.169);
  // Glazing, protective bracing and blinds visible behind the worktables.
  const g=axis(36.087,38.696,fx-.146,38.696);
  g.box('edge',.236,u+1.736,.11,.513,3.489,.317,blue);
  g.box('edge',g.L-.216,u+1.736,.11,.43,3.489,.317,blue);
  shape('paint','beam',[39.167,u+1.717,38.663],[5.60,.633,.318],blue,0,0,.697);
  glazing(k);
  for(let z of [31.018,36.918]){
   for(let x of [37.707,40.917])lamp(x,z,u+3.506,1.681,.213)
  }
  k.halo(39.173,33.887,u+3.509,1.466);
  const tables=stations;
  for(let [j,[x,z,w]]of tables.entries()){
   workshopBench(k,x,z,w);
   for(let s of [-1,1])for(let q of [-1,1]){
     const yaw=j===1&&q===1&&s<0?P:(s>0?-.037:P+.062)+.083*Math.sin(j+s*2+q*7);
     workshopChair(k,x+q*.46,z+s*.879,yaw,0x282928);
   }
   const tx=x-.14,tz=z-.112;
   beam('inside',[tx,u+.750,tz],[tx,u+.906,tz],.061,0x546f73,1.083,12);
   for(let l=0;l<6;l++)beam('edge',[tx+.014,u+.83,tz],[tx+.04*Math.sin(l*1.77),u+.98+k.rnd()*.1,tz+.052*Math.cos(l*1.85)],.007,k.pick([0xe0b455,0xcd7764,0x3c4346,0xcedbd3]),1,5);
   if(j===2)toy(x-.211,z+.346,u+.756,.227,.02,.267,0xceaa79,'模型底板',-.222)
  }
  workshopDetail(k,tables,u);
  printer(k);
 },u-.061,u+4.56);
 spawn('二教设计工坊',[41.19,u+1.618,31.15],[38.414,u+1.072,36.888],'工作台上有纸样和模型，窗边能看到斜撑与百叶。','教学')
}

