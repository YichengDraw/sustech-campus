import * as T from 'three';
import {frame,surface,texture} from '../gym/frame.js';
import {piano} from '../gym/rooms.js';
import {treadmill,bench,tower,cycle} from '../gym/exercise.js';
import {table,chair,plant,volume,coffee,lounge,shelf,monitor,smallItems} from '../center/furniture.js';
import {PI,TAU,seedRand,shift} from '../center/kit.js';
import {partition} from '../center/parts.js';
import {ivory,render,iron,white,clay,screen} from './finishes.js';
import {cup,book,espresso,podium,drone,printer} from './appliances.js';
const ash=0xd6b791,oak=0xb38360,ink=0x2f413d,chairgreen=[0x728278,0x526e61,0xc1ab87],blue=0x54707d;
export function decor(k){
 k.loose=new T.Group();k.loose.name='湖畔可拾取小物';
 k.mm.looseItem=new T.MeshStandardMaterial({vertexColors:true,roughness:.661,metalness:.064});
}
export function lowCabinet(q,x,z,b,w,h=.92,d=.527){
 const n=Math.max(1,Math.round(w/.492));
 q.ctr(x,b+h*.49,z,w,h*.965,d,0x8d654c,'wood',0,false,true);
 q.ctr(x,b+h-.032,z,w+.057,.066,d+.036,0xefdcc4,'wood');
 for(let i=0;i<n;i++){
  const t=x+(i+.5-n*.5)*w/n;
  q.ctr(t,b+h*.5,z+d*.5,w/n-.019,h-.121,.026,ash,'wood');
  q.ctr(t,b+h*.812,z+d*.5+.023,.117,.019,.026,0x756458,'alum');
 }
}
function framed(q,x,z,b,w,h,col,txt,subtitle='',dir=1){
 q.ctr(x,b,z,w+.043,h+.054,.04,0x6a5e50,'alum');
 q.ctr(x,b,z+.028*dir,w,h,.024,col,'read');
 const t=z+.044*dir;
 q.sign(x-w*.414*dir,t,x+w*.414*dir,t,b+h*.19,h*.214,txt,'#f7f0d7');
 if(subtitle)q.sign(x-w*.401*dir,t,x+w*.401*dir,t,b-.07*h,h*.091,subtitle,'#f0dfb9');
 for(let i=0;i<4;i++)q.ctr(x+w*(.325-.126*i)*dir,b-h*.288,t,w*.088,.018,.003,0xf3d3a7,'line');
}
export function salon(q,x,z,b,c=0x768675,d=2){
 const {k}=q;
 coffee(k,q.p(x,z),b,.536,.461,0xe9dabe);
 for(let j=0;j<d;j++){
  const t=j*TAU/d+.371,r=1.071;
  lounge(k,q.p(x+Math.sin(t)*r,z+Math.cos(t)*r),b,q.a+t,j%2?0xd0a776:c,'在湖边休息');
 }
}
export function cafe(q,x,z,b){
 const {k}=q;
 lowCabinet(q,x,z,b,5.469,1.026,.946);
 q.ctr(x,b+1.033,z,5.641,.069,1.074,0xe4dccc,'read',0,false,true);
 for(let i=-13;i<=13;i++)q.ctr(x+i*.193,b+.477,z+.525,.054,.883,.052,0x946443,'wood');
 espresso(q,x-.928,z,b+1.068,true);cup(q,x+.468,z+.278,b+1.068);
 q.ctr(x+.985,b+1.093,z,.354,.043,.251,0x594b40,'desk');
 q.posts(x+1.013,z,b+1.126,b+1.304,.085,0xdfd4bc,false);
 q.posts(x+1.013,z,b+1.305,b+1.396,.125,0x5d574d,false);
 q.posts(x+1.013,z,b+1.397,b+1.413,.094,0x4e3224,false);
 q.posts(x-1.789,z,b+1.092,b+1.324,.076,0xc0c6c6,false);
 q.posts(x-1.789,z,b+1.345,b+1.374,.11,0x364043,false);
 for(let i=-1;i<=1;i++){
  q.ctr(x+i*1.788,b+3.683,z,.018,.735,.019,iron,'alum');
  q.posts(x+i*1.788,z,b+3.014,b+3.307,.192,ink,false);
  q.posts(x+i*1.788,z,b+2.972,b+3.028,.162,0xecc797,false);
 }
 for(let i=-2;i<3;i++){
  const u=x+i*1.06;
  for(const s of [-1,1])q.ctr(u+s*.166,b+.359,z+1.033,.041,.719,.277,0x5a4e41,'alum');
  q.posts(u,z+1.033,b+.685,b+.766,.233,oak,false);q.ctr(u,b+.338,z+1.033,.288,.676,.238,0x615044,'wood',0,false,true);
  k.seat(q.p(u,z+1.033),b,-q.a,'在水吧休息',.766);
 }
}
function partitionRoom(q,x,z,X,Z,b){
 q.gate(x,z,X,z,b,3.196,{framing:ink,doors:{fixed:true,width:1.762,t:.48},sill:.18});
 for(const u of [x,X])q.gate(u,z,u,Z,b,3.196,{framing:ink,sill:.18});
 q.ctr((x+X)/2,b+3.21,(z+Z)/2,X-x+.118,.139,Z-z+.107,ivory,'solid');
}
function history(q,x,z,b,n,title,col){
 const w=1.161;
 for(let i=0;i<n;i++){
  const u=x+(i-.5*(n-1))*(w+.151);
  framed(q,u,z,b+1.59,w,1.708,i%2?col:ink,title,['格物致知','书院生活','校园记忆','师生共读'][i%4]);
  q.ctr(u,b+2.621,z+.124,w*.817,.039,.143,0xfff4d4,'lamp');
 }
}
export function zhiren(q){
 const {k,b,p,a}=q;
 // Six functions from the 2017 refurbishment brief. The counter is at
 // the end nearest the footbridge. Tall glazing looks onto the water.
 k.zone='clubFit';
 lowCabinet(q,4.183,.691,b,6.112);
 framed(q,4.191,.292,b+2.21,4.297,1.334,0x304138,'致仁水吧','COFFEE    ·    TEA    ·    BAKERY');
 for(let i=0;i<8;i++){
  const u=1.856+i*.657;
  q.posts(u,.771,b+.919,b+1.266,.126,i%3===0?0x676e5c:0xd7c8ac,false);
  q.posts(u,.771,b+1.252,b+1.287,.134,0x654c37,false);
 }
 cafe(q,4.117,2.558,b);
 partitionRoom(q,6.672,5.386,13.331,9.046,b);
 table(k,p(10.117,7.616),b,a,3,{width:3.457,lamps:false,props:.41,chairColor:chairgreen,material:'wood',label:'在小会议室就座'});
 history(q,8.97,.293,b,2,'致仁书院',0x995f42);
 history(q,16.452,.293,b,3,'书院文化',0xa26648);
 q.ctr(16.416,1.64,.247,4.1,2.971,.064,ivory,'solid');
 salon(q,3.062,6.263,b,0x507162,3);
 shelf(k,p(20.496,.756),b,a,3.273,{height:2.203,lit:true,bays:4});
 for(let x of [18.317,22.317]){
  for(let z of [4.19,8.32])table(k,p(x,z),b,a,3,{width:3.183,lamps:true,props:.613,material:'wood',label:'在致仁书院自习',chairColor:chairgreen});
 }
 book(q,18.306,4.43,b+.756);
 salon(q,26.77,8.71,b,0xc57b53,3);
 salon(q,26.77,4.254,b,0xa77854,3);
 plant(k,p(24.547,10.316),b,1.762);
 q.gate(29.058,.264,29.058,12.01,b,3.796,{framing:iron,doors:{fixed:true,t:.29,width:1.923}});
 q.ctr(32.59,b+1.72,.254,6.158,3.441,.196,0xc2aa8f,'wood',0,false,true);
 podium(q,32.614,.394,b+1.938,3.749,'致仁书院',true);
 for(let j=0;j<4;j++){
  const v=4.27+1.675*j;
  table(k,p(32.675,v),b,a,5,{depth:.516,width:4.769,lamps:false,offset:.381,sides:[1],frame:0x4d514a,color:0xdcd1b9,material:'desk',props:.17,label:'在会议室就座',chairColor:chairgreen});
 }
 q.spawn('致仁书院 · 水吧',6.69,4.88,b,2.179,2.338,1.419);
 q.spawn('致仁书院 · 临窗自习区',15.073,4.287,b,22.495,7.786,1.428);
}
export function zhicheng(q){
 const {k,b,p,a}=q;k.zone='clubFit';
 partitionRoom(q,.423,5.62,8.381,11.926,b);
 table(k,p(4.236,8.871),b,a,5,{lamps:false,partitioned:false,color:0xccaa86,material:'wood',chairColor:[0xa05143,0xc68660,0xc7ab7e],props:.31,label:'在讨论室就座'});
 piano(frame(k,p(1.011,.674),a+PI*.5),-2.703,0,b,true);
 history(q,4.962,.364,b,5,'致诚书院',0x923f36);
 shelf(k,p(11.386,.772),b,a,5.531,{height:2.19,lit:true});
 salon(q,4.959,3.379,b,0xaf6347,3);
 for(let i=0;i<2;i++)salon(q,11.512,4.819+i*4.267,b,0xb1644b,3);
 q.ctr(15.154,b+1.019,8.866,.284,2.038,4.963,0xb59268,'wood',0,false,true);
 shelf(k,p(14.98,8.866),b,a-PI/2,4.946,{height:1.976,frame:0xe4cda3,bays:5,lit:true});
 plant(k,p(15.809,10.84),b,1.523);
 q.wall(19.18,5.097,19.18,12.52,b,3.223,.203,ivory,'solid');
 q.ctr(24.38,1.722,.448,7.986,3.339,.28,0xd1b193,'wood',0,false,true);
 podium(q,24.53,.608,b+1.973,4.593,'致诚书院',true);
 for(let j=0;j<6;j++)for(let i=0;i<6;i++){
  const u=21.321+i*1.013+(i>2?.77:0),v=3.46+j*1.205;
  chair(k,p(u,v),b,a,{col:i%2?0x884337:0xac5843,frame:0x543e36,label:'在致诚活动室就座'});
 }
 table(k,p(17.243,8.602),b,a+PI/2,4,{chairColor:chairgreen,lamps:true,material:'desk',props:.247,label:'在湖边自习'});
 q.spawn('致诚书院 · 交流区',15.97,2.93,b,7.12,7.89,1.432);
 q.spawn('致诚书院 · 讲堂',20.44,10.779,b,24.426,.336,1.771);
}
export function recreation(q){
 const {k,b,p,a}=q;k.zone='fitness';
 const h=3.638;
 q.gate(15.698,.222,15.698,13.188,b,h,{framing:iron,doors:{width:2.185,t:.27,fixed:true}});
 q.deck(.172,.733,15.59,12.718,b+.023,0xdcb383,'veneer',.018,[],{collision:false,cast:false,uv:.326});
 q.ctr(.513,1.815,6.52,.212,3.521,11.776,0x454f52,'solid',0,false,true);
 for(let i=0;i<7;i++)q.ctr(.66,1.779,1.481+i*1.674,.086,3.18,1.653,0xbccecf,'mirror');
 for(const u of [.84,15.44]){
  q.beam(u,b+.984,1.569,u,b+.984,11.705,.037,0xb9865e,'wood','round');
  for(let i=0;i<=5;i++)q.beam(u,b,1.593+2.039*i,u,b+1.013,1.593+2.039*i,.032,iron);
 }
 for(let j=0;j<6;j++){
  q.ctr(2.33+1.946*j,b+.054,11.915,1.684,.037,.578,j%2?0xa9736c:0x77806b,'rubber');
 }
 for(let t of [1.148,12.626]){
  q.ctr(1.106,b+.489,t,.486,.981,.414,0x292b2d,'alum',0,false,true);
  q.beam(1.349,b+.407,t,1.376,b+.407,t,.188,0x383c40,'alum','disc');
 }
 q.deck(16.117,.431,31.214,12.446,b+.017,0x343c43,'floor',.012,[],{collision:false,cast:false});
 const run=frame(k,p(19.477,10.791),a-PI/2);
 for(let i=0;i<6;i++)treadmill(run,0,-i*1.724,b+.019,i===0);
 const cyc=frame(k,p(18.859,7.362),a-PI/2);
 for(let i=0;i<4;i++)cycle(cyc,0,-i*1.208,b+.019);
 tower(q,20.527,2.063,b+.021,true);
 tower(q,23.977,2.063,b+.021);
 bench(q,27.984,2.275,b+.021);
 bench(q,28.253,5.577,b+.021);
 q.ctr(25.465,1.572,.461,5.923,2.791,.111,0xa5b1b6,'mirror',0,false,true);
 q.spawn('湖畔 · 舞蹈室',14.265,8.62,b+.026,.494,4.738,1.643);
 q.spawn('湖畔 · 健身房',17.093,5.022,b+.024,25.04,10.056,1.379);
}
function displayWall(f,x,z,b,L){
 f.ctr(x,b+1.557,z,L,3.111,.217,0xeee6d7,'read',0,false,true);
 const n=5;
 for(let i=0;i<n;i++){
  const u=x+L*.186*(i-2),s=z+.128;
  const c=i%2?0x875f41:0xb78950;
  f.ctr(u,b+1.71,s,L*.175,2.021,.038,c,'wood');
  f.sign(u-.536,s+.026,u+.536,s+.026,b+2.47,.225,['创意空间','创客教育','STEAM +','协同创造','作品集'][i],'#fff6dc');
  for(let j=0;j<6;j++)f.ctr(u-.039,b+2.126-j*.089,s+.029,L*(.131-.016*(j%3)),.016,.017,0xf1d396,'line');
  for(let j=0;j<3;j++)f.ctr(u+(j-1)*.32,b+1.164,s+.044,.304,.307,.028,[0xd9aa72,0x352824,0x565e4d][(i+j)%3],'read',.12);
 }
}
export function shude(q){
 const {k,b,p,a}=q;k.zone='makers';
 q.ctr(8.278,b+1.821,.398,12.521,3.642,.255,0xe0ccad,'wood',0,false,true);
 podium(q,7.012,.571,b+2.089,4.073,'树德书院');
 table(k,p(7.733,4.418),b,a,6,{width:6.147,depth:1.502,lamps:false,props:.32,chairColor:[0x78393d,0x977653],label:'在书院研讨室就座'});
 for(let j=0;j<3;j++)salon(q,3.315+4.528*j,8.202,b,0x753842,3);
 q.gate(15.487,.368,15.487,10.831,b,3.915,{framing:iron,doors:{fixed:true,width:1.91,t:.334}});
 lowCabinet(q,18.056,5.763,b,3.86,.928);
 monitor(k,p(17.516,5.721),b+.931,a);
 plant(k,p(16.392,5.839),b+.945,.846);
 q.ctr(17.917,2.371,8.116,4.197,.131,.222,0xe1c38f,'wood');
 framed(q,18.134,8.119,b+1.837,3.819,1.972,0x66363b,'树德创意空间','MAKER    SPACE');
 displayWall(q,26.264,.462,b,8.439);
 shelf(k,p(18.287,9.899),b,a+PI,4.24,{lit:true,bays:4});
 const tableX=25.934;
 q.ctr(tableX,b+.796,3.024,4.442,.104,1.327,0xf3f3ef,'desk',0,false,true);
 for(const side of [-1,1]){
  const x=tableX+side*1.608;
  q.beam(x,b+.047,2.497,x-.41*side,b+.634,3.555,.174,0xe7e3de,'solid');
  q.beam(x,b+.047,3.555,x-.41*side,b+.634,2.497,.174,0xe7e3de,'solid');
 }
 k.solidBox(p(tableX,3.024),b+.406,4.391,.812,1.278,a);
 drone(q,24.732,3.013,b+.856);printer(q,26.098,3.024,b+.86,true);printer(q,27.459,3.026,b+.86);
 q.ctr(35.84,b+.359,6.711,.934,.719,7.054,0xc4b599,'wood',0,false,true);
 for(let j=0;j<5;j++){
  q.ctr(35.84,b+1.632,3.29+j*1.726,.056,3.237,.055,0x22292d,'alum');
 }
 for(let j=0;j<3;j++){
  q.ctr(35.84,b+.788+j*.862,6.711,.834,.053,7.09,0x313b3d,'alum');
  for(let i=0;i<4;i++)drone(q,35.84,4.119+i*1.728,b+.819+j*.862,i%2?0xd2d5d1:0x384755);
 }
 for(const x of [23.45,28.327,32.715])table(k,p(x,7.683),b,a,3,{width:3.204,props:.062,screen:x>30,material:'wood',chairColor:chairgreen,label:'在创意空间就座',lamps:x<30});
 q.spawn('树德 · 创意空间',22.213,5.491,b,27.039,3.164,1.311);
}
