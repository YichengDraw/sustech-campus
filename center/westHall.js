import {westMeeting} from './westMeeting.js';
// Public rooms in the western administration wing. Level 4 follows the
// orientation, lift room, southern bend and curved corridor of the university
// renovation drawings. The allocation on lower floors is reconstructed.
import * as T from 'three';
import {core,C,cutsW,westLevels} from './westCore.js';
import {at,distance,yaw,shift,contains,PI,seedRand,p3} from './kit.js';
import {upper,lower,datum} from './plan.js';
import {doorPair,partition,curtain,recLight,rail} from './parts.js';
import {notice,overhead,chair,lounge,coffee,plant,table,monitor} from './furniture.js';
import {walnutDoor} from './visitors.js';
import {frame} from '../gym/frame.js';
const warm=0xe2ded6,metal=0x636869,W=0xeeefe8,white=0xecebe6,brass=0xb0976b,ash=0x919899;
const rich=0x864733;
const height=b=>b===14.5?3.393:b===10?3.674:4.316;
function datumAt(b){return b+.011;}
function lightStrip(k,a,b,h,w=.135){
 const d=distance(a,b),rot=yaw(a,b);
 const center=at(a,b,.5);
 k.box(center,h,d,.076,w+.044,metal,'alum',rot);
 k.box(center,h-.048,d-.046,.032,w,0xfff9e7,'lamp',rot);
}
function landing(k,f,b){
 const {p,ctr}=f,h=height(b),top=b+h;
 const u=6.356;
 for(let i=0;i<5;i++){
  const z=-.282-3.412*i;
  ctr(u,z<-11?top-.099:top-.091,z,.946,.043,.274,0xb2b8b6,'alum');
  ctr(u,top-.126,z,.901,.024,.228,0xfcf6e0,'lamp');
  k.light(p(u,z),top-.187,9.426,6.751);
 }
 for(let i=0;i<6;i++){
  const z=2.112+3.626*i;
  recLight(k,[-269.705,z],top-.126,.41,1.397,0);
  k.light([-269.669,z],top-.22,9.961,5.629,0xfff6e6);
 }
 // A thin metal reveal along the walking edge and a short stripe on the soffit.
 for(let x of [-270.421,-268.893]){
  k.box([x,b===5?12.709:15.494],b+.012,.053,.005,b===5?13.44:19.01,brass,'alum');
 }
 lightStrip(k,p(4.596,-7.447),p(4.668,1.408),top-.141,.071);
}
function lining(k,shape,b){
 const top=b+height(b);
 // Below the fourth floor the canopy and the slab are the contact surfaces.
 // This thin finish only supplies the grout, color, and sound cues.
 const left=shape[0],cap=b===5?shape:upper.west;
 k.slab(cap,datumAt(b),0,b===5?0xbac0c0:0xc4c1b7,'tile',cutsW,{collision:false,cast:false,uv:.393});
 const soffit=b===14.5?[...upper.west.slice(0,5),[-277.675,29.161],[-263.013,29.161],...upper.west.slice(7)]:cap;
 k.slab(soffit,top,.072,white,'solid',b===14.5?[]:cutsW,{under:b===14.5?0x838789:white,cast:false,collision:false});
 if(b===14.5){
  const within=p=>contains(soffit,p)&&!cutsW.some(g=>contains(g,p));
  for(let z=-22;z<29;z+=.314){
   // Suspended aluminum fins above the corridor, as in the works schedule.
   for(let x=-275.89;x<-263.89;x+=3.211){
    const x1=x-1.597,x2=x+1.597;
    if(within([x1,z])&&within([x2,z])&&within([x,z])&&z>2.666)k.box([x,z],top-.114,3.207,.071,.038,0xc6ced0,'alum');
   }
  }
 }
}
function wall(k,a,b,floor,thick=.121,color=W){
 const H=height(floor),b0=datumAt(floor),L=distance(a,b);
 if(L<.001)return;
 k.wall(a,b,b0,H,thick,color,'solid',false,true);
 k.wall(a,b,b0+.005,.089,thick+.012,0x707574,'alum');
 k.wall(a,b,b0+H-.201,.016,thick+.012,0xd3d4d2,'alum');
}
function plaque(k,a,b,y,caption,face=1){
 const A=at(a,b,.024,.093*face),B=at(a,b,.976,.093*face);
 const p=face>0?A:B,q=face>0?B:A;
 notice(k,p,q,y+1.52,caption,{c:0xf0eee7,bg:'#ecebe6',txt:'#1f4546',h:.206,d:.033});
 k.wall(p,q,y+1.39,.041,.05,0x158676,'alum');
}
function partitionBay(k,a,b,y,title,side=1,open=false,t=.47,w=1.103,color=0xd2aa75){
 const d=distance(a,b),h=2.464,s=at(a,b,t-w*.5/d),v=at(a,b,t+w*.5/d);
 wall(k,a,s,y);wall(k,v,b,y);
 k.wall(s,v,y+h,height(y)-h,.122,white,'solid',false,true);
 if(open)walnutDoor(k,s,v,y+.016,title,side,h,color);
 else{
  k.wall(s,v,y,.025,.141,0x8c8879,'alum');
  k.wall(s,v,y+.025,h-.025,.117,color,'wood',false,true);
  k.wall(s,v,y+h-.066,.067,.149,0x636867,'alum');
  for(const p of [s,v])k.box(p,y+h/2,.048,h,.152,metal,'alum',yaw(s,v));
  const x=at(s,v,.887,.095*side),u=at(s,v,.736,.127*side);
  k.box(x,y+1.041,.051,.309,.042,0x323c3d,'read',yaw(s,v));
  k.rod(p3(x,y+1.056),p3(u,y+1.056),.016,0x505e60,'alum');
  k.wall(s,v,y+1.984,.355,.123,0xaebebe,'studyGlass',false,false,side*.007);
 }
 const short=Math.min(.92,d*.292);
 if(distance(s,a)>short+.17)plaque(k,at(s,a,(short+.149)/distance(s,a)),at(s,a,.149/distance(s,a)),y,title,side);
 else plaque(k,at(v,b,.132/distance(v,b)),at(v,b,(short+.136)/distance(v,b)),y,title,side);
 return [s,v];
}
function counter(k,f,b,u,v,w,name,col=0xb68153){
 const {p,ctr,sign}=f;
 ctr(u,b+.494,v,w,.971,.814,col,'veneer',0,false,true);
 ctr(u,b+.985,v,w+.055,.062,.926,0xe5e6db,'desk');
 ctr(u,b+.225,v+.415,w*.918,.029,.029,0xf7e2a4,'lamp');
 ctr(u,b+.081,v+.391,w*.995,.123,.093,0x626362,'alum');
 for(let j=0;j<Math.floor(w/.319);j++)ctr(u-w*.5+.126+j*.319,b+.51,v+.412,.01,.816,.013,0x674b36,'wood');
 monitor(k,p(u+.194,v-.019),b+1.016,f.a+PI);
 for(let j=0;j<3;j++)ctr(u-.644,b+1.023+j*.013,v+.094-j*.011,.274,.012,.182,[0xe8e5da,0x437f8c,0xded6bf][j],'read',j*.017);
 const hs=.089*name.length;sign(u-hs,v+.43,u+hs,v+.43,b+.581,.243,name,'#f6eedc');
 k.shadow(p(u,v),b+.014,w+.747,1.221,f.a);
}
function welcome(k,f,b){
 const {p,ctr,wall:wallAt}=f,H=height(b),z=b===5?-18.139:-17.26;
 const t=b===5?'209   就业创业中心':'301   学生工作部';
 // Public reception desk in front of a closed office. The visitor can
 // walk to the counter, around the seating and back to the lift landing.
 const u=b===5?7.77:10.57;
 const x=b===5?1.07:8.11,X=b===5?16.934:15.279;
 if(b===5){
  wall(k,p(x,z),p(x,-25.857),b);
  wallAt(x,z,X,z,b,b+H,.146,warm,'solid',false,true);
  for(let j=0;j<38;j++)ctr(7.781+(j-18.5)*.163,b+1.728,z+.093,.055,3.348,.077,0xb5825d,'wood');
 }else{
  wall(k,p(x,z),p(X,z),b);
  wall(k,p(x,z),p(x,-19.578),b);
 }
 const Y=b+2.337;
 f.sign(u-1.891,z+.179,u+1.891,z+.179,Y,.462,t,b===5?'#fffdf8':'#226765');
 counter(k,f,b,u,z+1.893,4.015,b===5?'就业指导':'来访接待');
 for(let s of [-1,1]){
  if(b!==5&&s<0)continue;
  plant(k,p(u+3.174*s,z+1.686),b,1.981);
 }
 for(let i=0;i<4;i++){
  const x=(b===5?2.251:9.532)+i*.881;
  chair(k,p(x,-10.911),b,f.a,{col:i%2?0x85765b:0x557778,label:'在办事区等候'});
 }
 recLight(k,p(u,z+1.64),b+H-.186,2.493,.147,f.a);k.light(p(u,z+1.938),b+H-.263,14.7,6.891);
 if(b===5){
  for(let i=0;i<5;i++)lounge(k,p(14.917,-10.282+.98*i),b,f.a+PI/2,i%2?0xbc7856:0x987961,'在接待厅休息');
  for(let i=0;i<2;i++)coffee(k,p(13.675,-9.817+2.475*i),b,.536,.591);
  for(let z0 of [-12.19,-9.496,-6.375]){
   recLight(k,p(13.61,z0),b+H-.13,2.137,.31,f.a);k.light(p(13.47,z0),b+H-.186,12.32,5.572);
  }
 }
}
function guidance(k,f,b){
 const {p,ctr,spawn}=f;
 const h=height(b);
 const sign=b===5?'211   学生资助中心':'304   教学工作部';
 const x=b===5?9.309:7.956,v=-7.154,V=1.728;
 // Frosted clerestory and inward opening double leaf aimed at the short hall.
 const a=p(x,v),d=p(x,V),door0=p(x,-4.496),door1=p(x,-2.606);
 wall(k,a,door0,b);wall(k,door1,d,b);
 k.wall(door0,door1,b+2.552,h-2.552,.144,white,'solid',false,true);
 doorPair(k,door0,door1,b,sign,2.556,-.508*PI);
 const side=b===5?17.379:12.633;
 wall(k,p(x,v),p(side+(b===5?0:.237),v),b);
 wall(k,p(x,V),p(side-(b===5?0:1.047),V),b);
 plaque(k,p(x,-5.922),p(x,-4.839),b,sign,1);
 const front=frame(k,p(side-.692,-2.85),f.a-PI/2);
 const single=b!==5;
 if(single){
  const q=frame(k,p(10.069,v+.252),f.a);
  counter(k,q,b,0,1.258,2.699,'综合事务');
  q.sign(-1.453,.097,1.453,.097,b+2.26,.349,sign,'#2c5553');
  for(let i=0;i<3;i++)chair(k,p(10.942,-2.507+.821*i),b,f.a+PI/2,{col:0x77928f,label:'等候咨询'});
 }else{
  counter(k,front,b,0,1.853,4.151,'学生资助');
  for(let i=0;i<2;i++){
   for(let j=0;j<2;j++)lounge(k,p(11.883+j*1.082,-.015+i*.997),b,f.a,0x4f7f83,'在资助中心等候');
  }
  plant(k,p(15.776,.694),b,1.733);
  front.ctr(0,b+2.507,.204,4.585,.863,.136,0x365354,'solid');
  front.sign(-1.81,.278,1.81,.278,b+2.54,.423,sign,'#ecf1e9');
  for(let s of [-1,1])front.ctr(1.863*s,b+3.569,.19,.021,1.512,.021,metal,'alum');
 }
 for(let z of [-5.852,-2.787,.15])for(let u=x+1.151;u<side-.244;u+=2.323){
  recLight(k,p(u,z),b+h-.172,1.283,.209,f.a);k.light(p(u,z),b+h-.246,9.117,5.186);
 }
 spawn(b===5?'南科大中心 · 211 学生资助中心':'南科大中心 · 304 教学工作部',x-1.25,-3.581,b,x+.703,-3.592,b+1.632);
}
function southOffices(k,b){
 const east=[C(5.29,1.608),C(5.091,4.081),[-268.548,7.944],[-268.548,13.276],[-268.548,18.728],[-268.548,23.932]];
 const west=[C(3.264,1.603),C(3.024,3.94),[-270.641,7.867],[-270.666,12.798],[-270.666,17.092],[-270.666,23.912]];
 const names=b===10?['教学工作部','306   教学工作部','教师发展中心','教育培训中心']:['办公室','研究生院','招生办公室','办公区'];
 for(let i=0;i<5;i++){
  const a=west[i],c=west[i+1],e=east[i],g=east[i+1];
  if(i===0){wall(k,e,g,b);wall(k,a,c,b);continue}
  partitionBay(k,a,c,b,i===1?'综合办公室':i===2?'公共服务':i===3?'茶水间':'办公区',-1,false,.491);
  const publicWindow=i===3&&b>14;
  if(publicWindow){
   const d=distance(e,g);
   curtain(k,e,g,b,height(b),{pitch:1.164,split:2.479,ratio:.121,glaze:'studyGlass',solid:true,doors:{t:.305,width:1.484,label:'研究生院 · 招生咨询',reverse:true}});
  }else partitionBay(k,e,g,b,names[i-1],1,false,i%2?.187:.603);
  wall(k,e,[-263.219,e[1]],b);
  const h=b+height(b);
  if(b===10&&i===2)overhead(k,at(a,e,.5),h-.732,0,'306   教学工作部  →',1.714,.255,.601);
 }
 wall(k,west[5],east[5],b);
 for(let a of [west,east])wall(k,a[5],[a===west?-277.51:-263.454,23.912],b);
 if(b>14){
  const f0=frame(k,[-263.614,15.906],-PI/2);
  counter(k,f0,b,0,1.56,3.319,'研究生招生');
  for(let i=0;i<2;i++)chair(k,[-267.077+i*.867,17.963],b,0,{col:0x687c7d,label:'在咨询区等候'});
  recLight(k,[-266.941,15.957],b+3.147,1.566,.36,PI/2);
  k.light([-266.746,15.773],b+3.024,9.911,4.616);
  notice(k,[-268.657,16.086],[-268.657,17.478],b+1.538,'招生咨询',{h:.287,c:0x235651,bg:'#225650',txt:'#f1f1ee'});
 }
}
function upperAdministration(k,f){
 const {p,ctr}=f,b=14.5;
 k.zone='westOffice4';
 lining(k,upper.west,b);landing(k,f,b);
 // Registration points come from the public 4F wall and door plan.
 wall(k,p(-1.68,-8.49),p(4.852,-8.49),b);
 wall(k,p(7.289,-8.49),p(14.138,-8.49),b);
 wall(k,p(4.852,-8.49),p(3.392,-7.121),b);
 wall(k,p(5.706,-10.538),p(1.211,-10.538),b);
 wall(k,p(6.938,-10.538),p(14.477,-10.538),b);
 partitionBay(k,p(5.706,-10.538),p(6.938,-10.538),b,'研究生院',1,false,.5,1.087);
 f.sign(5.128,-10.451,7.574,-10.451,b+2.817,.367,'研究生院','#326462');
 lightStrip(k,p(1.574,-9.666),p(13.446,-9.666),b+3.27);
 for(let u of [3.617,7.627,11.227])k.light(p(u,-9.662),b+3.153,8.228,5.176);
 // Conference room on the east side. Two access doors match the
 // courtyard-side positions visible on the 2021 renovation plan.
 const a=p(7.308,-7.623),d=p(5.243,1.695),r=p(12.116,1.695);
 curtain(k,a,d,b,3.229,{ratio:.15,split:2.611,pitch:1.189,glaze:'studyGlass',
  doors:{width:1.363,t:.797,label:'研究生院 · 会议室',reverse:true}});
 wall(k,d,r,b);wall(k,p(7.297,-8.512),a,b);
 plaque(k,at(a,d,.512),at(a,d,.671),b,'会议室');
 const small=frame(k,p(8.994,-3.152),f.a-.116);
 table(k,small.p(0,.073),b,small.a+PI/2,4,{width:4.55,depth:1.368,props:.396,chairColor:[0x684f47,0x344a54,0x484947],label:'在研究生院会议室就座'});
 for(const [x,z]of [[8.632,-1.174],[9.703,-4.912]]){
  recLight(k,p(x,z),b+3.22,1.228,.384,f.a);k.light(p(x,z),b+3.139,13.9,6.311);
 }
 plant(k,p(11.118,-6.526),b,1.672);
 ctr(10.201,b+1.644,-8.382,2.528,1.254,.121,0x262b33,'desk');
 f.sign(8.988,-8.315,11.419,-8.315,b+1.671,.506,'研究生院','#dbf2e7','#284d56');
 southOffices(k,b);
 f.spawn('南科大中心 · 研究生院',5.937,-3.635,b,6.149,-9.14,b+1.674);
 k.spawn('研究生院 · 招生咨询',[-269.452,15.19],b,[-265.827,15.461],b+1.163);
}
export function westHall(k){
 const old=k.zone,f=core(k),beginning=k.seating.length;
 k.west={};
 k.zone='westOffice2';
 const wing=[[-277.639,18.718],...lower.west.slice(1,7),[-261.79,20.902],[-274.698,20.902],[-274.698,18.718]];
 lining(k,wing,5);landing(k,f,5);welcome(k,f,5);guidance(k,f,5);
 f.spawn('南科大中心 · 209 就业创业中心',7.522,-12.557,5,7.672,-17.938,6.513);
 k.zone='westOffice3';
 lining(k,upper.west,10);landing(k,f,10);
 welcome(k,f,10);guidance(k,f,10);southOffices(k,10);
 f.spawn('南科大中心 · 301 学生工作部',8.668,-12.321,10,10.574,-16.938,11.61);
 westMeeting(k);
 upperAdministration(k,f);
 for(const seat of k.seating.slice(beginning))seat.separateAudience=true;
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const {x,y,z}=camera.position,dy=y-k.ground,d=Math.hypot(x+268,z+2);
  for(let i=2;i<=4;i++){
   const group=k.zones['westOffice'+i];
   group.visible=d<59&&Math.abs(westLevels[i-1]+1.831-dy)<7.731;
  }
  k.zones.westShaft.visible=d<56;
  k.zones.westMeeting.visible=d<54&&Math.abs(dy-11.61)<6.678;
 });
 k.zone=old;
}
