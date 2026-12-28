import {fluidHall} from './lecture412.js';
import {seminar619} from './seminar619.js';
import {beam} from './projection.js';
import {switchboard} from './lighting.js';
import * as T from 'three';
import {frame,surface} from '../gym/frame.js';
import {PI,TAU,seedRand,clamp} from '../center/kit.js';
import {table,chair,lounge,plant,coffee,monitor,shelf} from '../center/furniture.js';
import {cup,book,waterBottle,printer} from '../lakeside/appliances.js';
import {sheet} from './finishes.js';
import {axis,route} from './body.js';
import {mountain} from './alps.js';
import {demo} from './screen.js';
import {lecturerSeat,highSeat,whiteboard,lectern,wallClock,paper,dispenser,acTower} from './furnishings.js';
const paperwhite=0xf1eee7,grey=0xa1a6a3,indigo=0x3d5864,ash=0xd7b27b,black=0x272c2b;
function place(f,r){
 const {k,h,d}=f,{l,len,base:y,label,type}=r;
 const u=axis+.173,v=d-.279,w=(v-u)/2,L=r.r-l;
 const q=frame(k,f.p(l,(u+v)/2),f.a+PI/2),B=y+.027,Y=y+h-.441;
 const banner=f.name+' · '+label;
 Object.assign(q,{r,w,L,label,type,B,Y,banner,f});
 k.publicUnits.push(q);
 return q;
}
function wallLining(q){
 const {k,B:b,Y,w,L,type}=q;
 const art=type==='design',robot=type==='robot',stat=type==='stat',mee=type==='mee',wood=art||mee||type==='multipurpose',print=type==='print';
 q.ctr(0,(Y+b)/2,.113,2*w,Y-b,.072,paperwhite,'lining');
 q.ctr(0,(Y+b)/2,L-.113,2*w,Y-b,.072,paperwhite,'lining');
 const floor=stat?'fibre':wood?'veneer':'cleanTile',color=stat?0x7285a0:wood?0xb99272:0xe5e5dd;
 surface(q,-w,.131,w,L-.136,b,color,floor,wood?.493:stat?.279:.331);
 if(wood){
  for(let i=0;i<L/.273-1;i++)q.ctr(0,b+.0015,.143+i*.273,w*2,.0025,.006,0x936c4d,'read');
 }
 const top=art?'solid':mee?'rib':'ceiling';
 q.k.face([q.pt(-w,Y,.14),q.pt(w,Y,.14),q.pt(w,Y,L-.14),q.pt(-w,Y,L-.14)],art?0x262929:0xf9fbfc,top,[[0,0],[2*w/3.6,0],[2*w/3.6,L/3.6],[0,L/3.6]]);
 for(let t of [-1,1]){
  q.ctr(0,b+.058,t>0?.149:L-.144,2*w,.118,.038,0x766f61,'trim');
  if(art){
   q.ctr(w*t,Y-.093,L*.5,.862,.249,L-.29,0xe4e2d7,'render');
   q.ctr(0,Y-.096,L*.5+t*(L/2-.452),w*2,.254,.654,0xe4e2d8,'render');
  }
 }
 const n=Math.max(2,Math.floor((L-.141)/2.708)),pitch=(L-.273)/n;
 for(let j=0;j<n;j++){
  const z=.128+(j+.5)*pitch;
  for(let i of [-1,0,1]){
   const x=i*w*.593;
   if(art){
    if(i===0)continue;
    const C=frame(k,q.p(i*w*.418,z),q.a);
    C.ctr(0,Y-.221,0,w*.739,.093,.097,0xa0a29b,'trim');
    C.ctr(0,Y-.279,0,w*.721,.029,.072,0xf9f1da,'lamp');
    for(let r of [-1,1])C.ctr(r*w*.272,Y-.106,0,.015,.185,.012,0x4a4c4b,'trim');
   }else{
    const sw=mee?.318:.577,sd=mee?1.218:.577;
    q.ctr(x,Y-.026,z,sw+.049,.062,sd+.049,0xbec0bb,'trim');
    q.ctr(x,Y-.059,z,sw,.027,sd,0xf5f3e6,'lamp');
    if(i!==0&&j%2===0){
     const ax=x*.81,az=z+.756;
     q.k.cyl(q.p(ax,az),Y-.022,.039,.057,0xd5cec2,'alum');
     q.k.cyl(q.p(ax,az),Y-.074,.011,.058,0x8e8887,'alum');
     q.k.cyl(q.p(ax,az),Y-.104,.029,.007,0xaa9d83,'alum');
    }
    if(i===0&&j%2===1){
     q.k.cyl(q.p(-1.114,z+.391),Y-.023,.087,.058,0xfcfaf5,'read');
     q.k.cyl(q.p(-1.114,z+.391),Y-.055,.071,.013,0x898d8b,'trim');
     q.k.cyl(q.p(-1.114,z+.391),Y-.069,.065,.019,0xe9eeeb,'read');
    }
   }
   k.light(q.p(x,z),Y-.384,art?22.43:16.7,8.82,art?0xffe2bc:0xfff1d7);
  }
 }
 for(let z=2.997;z<L-1.6;z+=5.423){
  const x=1.419;
  q.ctr(x,Y-.062,z,1.012,.125,.988,0xcacbc4,'trim');
  for(let t of [-1,1]){
   q.ctr(x+t*.383,Y-.136,z,.097,.024,.711,0x535957,'trim');
   q.ctr(x,Y-.134,z+t*.389,.693,.022,.099,0x575e59,'trim');
  }
  q.ctr(x,Y-.139,z,.571,.021,.578,0xe3e0dc,'trim');
 }
 const cur=frame(k,q.p(-w+.129,.153),q.a+PI/2);
 const segments=Math.max(2,Math.round((L-.366)/3.472)),W=(L-.366)/segments;
 // This wall faces the real windows. The opaque shares are the actual
 // curtains and roller blinds in the photographs, with daylight gaps.
 for(let i=0;i<segments;i++){
  const x=-(i+.5)*W;
  cur.ctr(x,Y-.277,.0,W-.063,.081,.095,0xb6b8b3,'trim');
  if(art||print||type==='forum'){
   const ht=Y-b-(i%3===1?.994:1.244);
   sheet(cur,x,Y-.307-ht/2,.052,W-.139,ht,'percale',0xd4d4d1);
   cur.ctr(x,Y-.317-ht,.066,W-.092,.064,.053,0xc4c2ba,'trim');
   cur.ctr(x+.442*W,Y-.799,.117,.017,1.018,.021,0x797972,'trim');
  }else if(stat||type==='tree'){
   const height=Y-b-.069;
   cur.ctr(x,b+height/2,.009,W-.001,height,.065,0xe5e5df,'lining');
   if(stat&&i%2===0)cur.ctr(x,Y-.549,.051,.936,.489,.042,0x536968,'pane');
  }else{
   for(let t of [-1,1]){
    const u=robot?.498:mee?.343:.293;
    k.primitive('drapery',cur.p(x+W*t*(.5-u/2-.01),.051),.5*(Y+b)-.132,W*u,Y-b-.424,1,robot?0xa09287:type==='multipurpose'?0xa89780:0x9fa2a3,'blinds',cur.a);
   }
  }
 }
 if(!robot&&!print&&type!=='tree')plant(k,q.p(-w+.84,1.097),b,1.726,0x55924f);
 return q;
}
function projector(q,x,z,big=false,second=false){
 const {k,Y}=q;
 const y=Y-.356;
 if(!second)beam(q,x+.08,y-.041,z-.215);
 q.ctr(x,Y-.154,z,.052,.341,.053,0x807e79,'alum');
 q.ctr(x,Y-.311,z,.267,.068,.272,0xb9bdb8,'trim');
 q.ctr(x,y-.047,z,big?.621:.391,big?.193:.139,.356,big?0x3f494b:0xd0cdc3,'trim');
 q.beam(x+.08,y-.041,z-.149,x+.08,y-.041,z-.207,.058,0x242e2b,'rubber','disc');
 q.beam(x+.08,y-.041,z-.212,x+.08,y-.041,z-.207,.041,0xa6e7f0,'lamp','disc');
 for(let i=0;i<7;i++)q.ctr(x-.128+.011*i,y-.039,z-.182,.006,.034,.011,0x6a726e,'trim');
}
function control(q,x,z,screen){
 const {k,B:b}=q;
 q.ctr(x,b+1.119,z,.282,.339,.062,0x616f6e,'trim');
 q.ctr(x,b+1.157,z+.046,.236,.141,.028,0x336156,'line');
 for(let j=-1;j<=1;j++)q.ctr(x+.073*j,b+1.042,z+.055,.048,.043,.031,0xcdcdc5,'trim');
 k.action(q.p(x,z+.159),b+1.17,screen.command,screen.next,2.73);
}
function lecture(q){
 const {k,Y,B:b,w,L}=q;
 for(let j of [0,1])for(let t of [-1,1]){
  const x=t*1.731,y=b+1.065+j*1.221;
  q.ctr(x,y,.218,3.403,1.187,.117,0x96a1a2,'trim');
  q.ctr(x,y,.287,3.313,1.083,.046,k.blend(0x184a3e,.179),'render');
  for(let a of [-1,1])q.ctr(x,y+.562*a,.307,3.403,.029,.021,0xd1d4cc,'trim');
 }
 q.ctr(0,b+.451,.303,6.98,.069,.163,0xa5b2af,'alum');
 const screen=demo(q,'stat',.47,Y-.196,3.96,2.224);
 control(q,-3.737,.247,screen);
 const side=frame(k,q.p(w-.051,L*.47),q.a-PI/2);
 for(let i of [-1,1])whiteboard(side,1.595*i,0,b+1.496,3.172,1.27);
 for(let i of [-1,1])side.ctr(i*4.052,b+2.534,.004,1.191,.637,.071,0x526665,'pane');
 side.ctr(4.76,b+1.607,.123,.296,3.209,.304,0xf0efea,'render',0,false,true);
 side.posts(4.364,.287,b,Y,.077,0xa93c29,true);
 for(let j of [.818,1.704,2.73])side.posts(4.364,.287,b+j,b+j+.045,.096,0xc2a799,false);
 for(let z of [3.334,L-1.014])plant(k,q.p(w-.678,z),b,1.533);
 q.ctr(0,b+1.182,L-.194,2.136,2.364,.084,0xbeb8a8,'trim');
 for(let t of [-1,1])q.ctr(t*.488,b+1.149,L-.253,.969,2.292,.053,0xd9c8af,'wood');
 for(let t of [-1,1])q.ctr(t*.174,b+1.043,L-.311,.069,.188,.058,0x404d4d,'trim');
 projector(q,-.316,6.951,true);projector(q,.314,6.931);
 let num=0;
 for(let j=0;j<10;j++){
  const v=3.464+1.156*j;
  for(let s of [-1,1])for(let i=0;i<4;i++){
   const u=s*(.993+i*.847);
   lecturerSeat(q,u,v,b,j===0&&i<2);
   if(num===0||num===9||num===41){
    q.ctr(u+.056,b+.772,v-.273,.216,.022,.164,0xe9e3d5,'desk');
   }
   num++;
  }
 }
 q.spawn(q.banner+' · 听众席',0,8.686,b,0,.342,b+1.604);
 q.spawn(q.banner+' · 讲台',-1.86,1.912,b,.299,8.731,b+1.301);
 route(q,q.banner+' · 中间过道',[0,L-2.164,b],[[0,2.021],[-3.11,1.758]],b);
}
function classroom(q){
 const {k,B:b,Y,w,L,type}=q;
 const isLab=type==='life',mee=type==='mee',multi=type==='multipurpose';
 const screen=demo(q,type,.329,Y-.187,3.875,2.181);
 control(q,3.141,.231,screen);
 const right=frame(k,q.p(w-.044,L*.298),q.a-PI/2);
 whiteboard(right,0,0,b+1.655,3.154,1.211);
 if(!mee)lectern(q,2.671,1.081,b,isLab?0x61412f:0x80553d);
 const rear=frame(k,q.p(0,L-.243),q.a+PI);
 wallClock(rear,.0,.003,b+2.42);
 projector(q,0,4.839);
 if(mee){
  acTower(q,-w+1.763,.542,b);acTower(rear,w-1.312,.37,b);
  plant(k,q.p(+w-.817,1.052),b,1.44);
  table(k,q.p(.16,1.323),b,q.a,2,{width:2.78,depth:.656,lamps:false,seats:false,color:0xe6cda1,props:0});
  q.ctr(.478,b+.819,1.275,.381,.117,.316,0x242727,'trim');
 }
 const n=multi?8:6,span=(L-5.928)/(n-1),orientation=type==='air';
 for(let j=0;j<n;j++){
  const z=2.821+span*j;
  if(isLab&&j%2===0){
   for(let t of [-1,1])table(k,q.p(t*w*.418,z+.462),b,q.a,3,{width:2.896,depth:1.041,lamps:false,sides:[-1,1],chairColor:[0x629977,0xd3dbce],frame:0x757f78,label:'生命科学讨论席',props:.131});
  }else if(!isLab){
   for(let t of [-1,1]){
    const width=Math.min(3.46,w-1.449);
    table(k,q.p(t*(width/2+.561),z),b,q.a,4,{width,depth:mee?.594:.621,lamps:false,sides:[1],chairColor:mee?0x2e302f:orientation?0x4b6e7b:0x464c4a,frame:mee?0x30332f:0x798489,
     color:mee?0xebcb91:0xd7cfbd,seatSize:.968,label:q.label+' · 听讲',props:.194});
   }
  }
 }
 if(multi){
  const p=frame(k,q.p(w-.151,L*.499),q.a-PI/2);
  p.ctr(0,b+1.67,.037,3.562,1.995,.104,black,'trim');
  sheet(p,0,b+1.67,.096,3.431,1.91,screen.id);
 }
 if(isLab)q.spawn(q.banner,.036,L-1.641,b,-.531,.721,b+1.344);
 else q.spawn(q.banner,0,L*.741,b,-.383,.711,b+1.507);
 route(q,q.banner+' · 中轴到前排',[0,L-1.74,b],[[0,2.151]],b);
}
function boardTable(q,x,z,len,w,n,style){
 const {k,B:b,L,label}=q,front=style==='design',robot=style==='robot',rnd=seedRand(281);
 const top=b+.765;
 q.ctr(x,top-.046,z,w,.092,len,front?0xe4dfd0:robot?0x735a47:0x46302a,front?'desk':'wood',0,true);
 k.solidBox(q.p(x,z),b+.383,w,.766,len,q.a);
 k.shadow(q.p(x,z),b,w+1.926,len+1.238,q.a);
 q.ctr(x,top+.006,z,w*.213,.019,len-.113,front?0xd0ccc0:0x4e4942,'trim');
 for(let j=0;j<4;j++){
  const v=(j+.493)*len/4+z-len*.5;
  q.ctr(x,b+.352,v,w*.78,.688,.144,front?0x737970:0x443c38,'wood');
  q.ctr(x,top+.018,v,.239,.016,.163,0xb5b4af,'alum');
  q.ctr(x,top+.028,v,.178,.012,.029,0x363636,'trim');
 }
 const step=len/n;
 for(let j=0;j<n;j++)for(let s of [-1,1]){
  const v=z+(j+.5-n*.5)*step,u=x+s*(w*.5+.364);
  highSeat(q,u,v,b,s*PI/2,label+' · 就座');
  if((j%3!==0||s===1)&&rnd()>.226){
   const P=frame(k,q.p(x+s*(w*.5-.26),v),q.a+s*PI/2);paper(P,0,0,top+.002,rnd);
  }
  const zz=v+step*.297;
  if(robot||front||j%2){
   const ax=x+s*(w*.5-.489);
   q.posts(ax,zz,top+.001,top+.193,.036,0x829a9e,false);
   q.posts(ax,zz,top+.038,top+.114,.038,robot?0xbb4134:0x7781a1,false);
   q.posts(ax,zz,top+.193,top+.223,.016,robot?0xb13426:0x516a9f,false);
  }
 }
}
function boardroom(q){
 const {k,w,L,B:b,Y,type}=q,robot=type==='robot',center=robot?-1.49:.01;
 const r=frame(k,q.p(center,0),q.a);
 if(robot){
  const edge=1.442;
  q.gate(edge,.231,edge,L-2.549,b,Y-b-.008,{framing:0x445150,pitch:1.128,glaze:'glaze',sill:.081});
  const wall=frame(k,q.p(edge-.064,.216),q.a-PI/2);
  for(let j=0;j<5;j++)sheet(wall,.712+j*1.428,b+1.353,0,1.407,2.639,'baffle',0xb4bbb9);
  q.ctr(center,b+1.97,.183,3.591,2.305,.104,0x222929,'trim');
  q.ctr(center,b+1.97,.241,3.483,2.195,.042,0xf3f1ea,'desk');
  const screen=demo(r,type,.885,b+2.294,2.121,1.216,{fixed:true});
  for(let s of [-1,1])r.ctr(s*.558,b+.58,.873,.029,1.161,.139,0x272f2c,'trim');
  r.ctr(0,b+.091,.871,1.457,.162,.539,0x242929,'trim',0,false,true);
  r.ctr(0,b+2.461,.873,.228,.137,.116,0x2c3131,'trim');
  r.beam(0,b+2.462,.913,0,b+2.462,.997,.049,0x1d2323,'rubber');
  r.ctr(0,b+2.454,.995,.033,.033,.02,0x4a6567,'line');
  boardTable(q,center,L*.52,5.234,1.972,5,type);
  for(let j=0;j<5;j++)chair(k,q.p(3.762,1.761+j*1.017),b,q.a+PI/2,{col:0x3e4340,label:'会议旁听'});
  plant(k,q.p(3.056,.831),b,1.507);
  q.spawn(q.banner,center,L-.997,b,center,.844,b+1.252);
  route(q,'创园7栋 · 会议室入席',[w-.84,L-1.731,b],[[.853,L-1.487],[.613,1.608],[center,1.506]],b);
 }else{
  const screen=demo(q,type,.312,Y-.199,3.68,2.07);
  control(q,-3.41,.262,screen);projector(q,.0,4.249);
  wallClock(q,2.513,.201,b+2.543);
  boardTable(q,.033,L*.537,6.793,2.654,6,type);
  for(let t of [-1,1])highSeat(q,t*.578,L*.537+3.771,b,0,'海洋系会议席');
  const side=frame(k,q.p(w-.109,L*.464),q.a-PI/2);
  side.ctr(0,b+1.824,0,4.341,2.204,.068,0xcbcec7,'trim');
  sheet(side,0,b+1.821,.041,4.24,2.12,'atlas');
  side.sign(-1.618,.081,1.618,.081,b+3.042,.191,'世  界  海  岸  线','#4a6059');
  lectern(q,3.124,1.249,b,0x795043);
  dispenser(q,-w+1.338,.562,b);
  q.spawn(q.banner,-2.49,L-1.227,b,.529,1.116,b+1.262);
  route(q,'创园9栋 · 会议室入席',[w-.822,L-1.791,b],[[2.742,L-1.672],[2.742,1.961],[.383,1.581]],b);
 }
}
function spaceScience(q){
 const {k,w,L,B:b,Y,type}=q;
 mountain(k);
 const screen=demo(q,type,.319,Y-.199,3.894,2.191);
 control(q,-2.538,.219,screen);projector(q,.042,4.385);
 const wall=frame(k,q.p(-w+.247,3.342),q.a+PI/2);
 wall.ctr(0,b+1.383,0,6.329,2.768,.08,0xc2d3d0,'trim');
 sheet(wall,0,b+1.401,.042,6.247,2.734,'alpine');
 for(let j of [-1,1]){
  const x=-3.48+j*.641;
  q.ctr(x,b+2.324,.209,1.285,.961,.067,0xb2916d,'wood');
  sheet(q,x,b+2.324,.251,1.216,.883,'atlas');
 }
 q.ctr(-3.656,b+.415,.517,1.668,.829,.667,0xd3c8a7,'wood',0,false,true);
 for(let t of [-1,1]){
  q.ctr(-3.657+t*.396,b+.452,.853,.774,.688,.039,0xe0d6b9,'desk');
  q.ctr(-3.657+t*.074,b+.487,.886,.029,.14,.036,0x9a9b99,'steel');
 }
 lectern(q,-3.097,1.79,b,0x793726);
 plant(k,q.p(-w+.487,.92),b,2.047);plant(k,q.p(w-.687,.814),b,1.721);
 boardTable(q,.041,L*.519,9.312,3.078,9,type);
 for(let i=0;i<9;i++)chair(k,q.p(w-.457,2.152+i*1.043),b,q.a+PI/2,{col:0x3b4647,label:'401 旁听席'});
 q.spawn(q.banner,2.932,L-2.483,b,-.784,1.497,b+1.441);
 route(q,'创园9栋 · 401 到讲台',[w-.82,L-1.772,b],[[3.224,L-1.794],[3.224,1.933],[-2.213,1.941]],b);
}
function design(q){
 const {k,B:b,L,w,Y}=q;
 const seed=seedRand(742),height=Y-b-.258;
 q.ctr(0,b+height/2,.214,2*w-.116,height,.049,0x242323,'render');
 for(let j=0;j<22;j++){
  const ww=height/22;
  for(let s of [-1,1]){
   const d=1.436+Math.cos(.63*j+s*1.24)*.263+Math.floor(seed()*4)*.167;
   const l=w-.217-d;
   q.ctr(s*(d+.498*l),b+ww*(j+.5),.263,l,ww-.004,.071,0x9b4831,'render');
   const count=Math.floor(l/.343);
   for(let t=0;t<count;t++){
    const x=s*(d+l*(t+.5)/count);
    q.ctr(x,b+ww*(j+.5),.31,l/count-.012,ww-.013,.032,k.blend(0xa14c32,.396),'render');
   }
  }
 }
 q.sign(-1.894,.366,1.894,.366,b+.486,.468,'SUSTech   DESIGN','#e36637');
 const screen=demo(q,'design',.433,Y-.331,3.895,2.187);
 control(q,2.236,.398,screen);
 const right=frame(k,q.p(3.453,1.093),q.a-.133);
 right.ctr(0,b+1.791,0,2.266,1.367,.137,0x202524,'trim',0,false,true);
 sheet(right,0,b+1.819,.083,2.211,1.248,screen.id);
 for(let s of [-1,1]){
  right.ctr(s*.683,b+.61,0,.066,1.19,.064,0x4c5350,'trim');
  right.ctr(s*.683,b+.087,0,.11,.081,.713,0x44504a,'trim');
 }
 whiteboard(q,-3.243,1.117,b+1.556,2.169,1.383,true);
 lectern(q,2.717,1.971,b,0x403635);
 projector(q,0,5.252);
 boardTable(q,0,7.254,8.342,2.878,9,'design');
 book(q,.689,5.172,b+.774,0x9f4a38);
 cup(q,-.713,7.246,b+.765);
 const mid=L-5.851;
 q.gate(-w+.067,mid,w-2.218,mid,b,Y-b-.133,{pitch:1.165,framing:0x393d3b,glaze:'glass',doors:{fixed:true,width:1.967,doorH:2.37,t:.49}});
 for(let s of [-1,1])table(k,q.p(s*1.806,L-3.111),b,q.a,3,{width:2.751,depth:1.216,lamps:false,sides:[-1,1],color:0xe5e4dd,chairColor:0x303537,frame:0x747e79,props:.281});
 const bench=frame(k,q.p(-2.413,L-.681),q.a+PI);
 bench.ctr(0,b+.454,0,4.22,.908,.791,0xbd986d,'wood',0,true,true);
 bench.ctr(0,b+.923,0,4.347,.056,.864,0xdec196,'wood');
 printer(bench,.481,0,b+.951,true);
 q.spawn(q.banner,-2.881,10.647,b,0,.454,b+1.351);
 q.spawn('创园 1 栋 · 设计工作区',.046,L-2.436,b,.188,L-6.217,b+.998);
 route(q,'创园1栋 · 会议室穿行',[w-1.507,L-1.735,b],[[w-1.432,11.972],[3.742,4.134],[1.265,2.003]],b);
}
function printService(q){
 const {k,B:b,w,L}=q;
 for(let t of [-1,1]){
  const x=1.214*t;
  q.ctr(x,b+.596,.766,.799,1.188,.72,0xd9d8d4,'render',0,true,true);
  q.ctr(x,b+.921,.914,.751,.286,.574,0x444b49,'trim');
  q.ctr(x,b+1.144,.839,.76,.142,.731,0xe7e2d8,'render');
  q.ctr(x,b+1.328,.787,.651,.254,.503,0x3c4642,'trim');
  q.ctr(x,b+1.185,1.269,.253,.162,.112,0x444945,'trim');
  q.ctr(x,b+1.2,1.333,.214,.114,.025,0x6aafbc,'line');
  for(let j=0;j<3;j++){
   q.ctr(x,b+.177+j*.21,1.144,.737,.185,.036,0xd5d2cc,'trim');
   q.ctr(x,b+.221+j*.21,1.173,.418,.039,.029,0x888978,'trim');
  }
 }
 q.sign(-2.182,.173,2.182,.173,b+2.149,.389,'自助打印  ·  PRINT','#315545');
 for(const dir of [-1,1]){
  const x=1.214*dir,p=new T.Group();
  p.position.fromArray(q.pt(x,b+.833,1.026));k.getZone().add(p);
  const tray=k.bind(p,()=>{
   q.ctr(x,b+.828,1.031,.411,.038,.386,0x2e3334,'trim');
   q.ctr(x,b+.849,1.031,.215,.006,.295,0xfcfbf4,'desk');
   for(let j=0;j<8;j++)q.ctr(x-.011,b+.854,.958+j*.021,.141+.021*(j%2),.002,.004,0x596969,'trim');
  });
  let a=0,moving=0;
  k.action(q.p(x,1.373),b+1.21,'打印测试页',()=>{
   moving=1-moving;return moving?'打印测试页，托盘正在伸出':'托盘正在收回';
  },1.86);
  k.updaters.push(dt=>{
   if(a===moving)return;
   a+=Math.sign(moving-a)*Math.min(dt*.921,Math.abs(a-moving));
   p.position.fromArray(q.pt(x,b+.833,1.026+.341*a*a*(3-2*a)));tray.dirty=true;
  });
 }
 table(k,q.p(-2.639,3.752),b,q.a-PI/2,2,{depth:.786,width:2.675,lamps:false,screen:true,sides:[1],chairColor:0x49585c,props:.04,label:'自助服务台'});
 plant(k,q.p(3.447,.937),b,1.66);dispenser(q,-3.294,.918,b);
 q.spawn(q.banner,1.357,L-1.384,b,-.342,.187,b+1.292);
}
function laptop(q,x,z,b,a,id,open=true){
 const {k}=q;
 const p=frame(k,q.p(x,z),q.a+a);
 const c=0x424b4d;
 p.ctr(0,b+.011,0,.372,.022,.246,c,'trim');
 p.ctr(0,b+.024,.069,.126,.004,.077,0x718287,'trim');
 for(let i=0;i<5;i++)p.ctr(0,b+.027,.011-.023*i,.326,.007,.019,0x232c2d,'trim');
 p.ctr(0,b+.123,-.108,.378,.228,.012,0x202525,'trim');
 sheet(p,0,b+.124,-.101,.35,.196,id);
 p.ctr(.239,b+.022,.051,.054,.043,.092,0x444947,'trim');
}
function miniSplit(q,x,z,y){
 q.ctr(x,y,z+.107,1.116,.346,.213,0xe1e5dc,'desk');
 q.ctr(x,y-.124,z+.217,.927,.052,.019,0x353d3c,'trim');
 for(const a of [-1,1])q.ctr(x,y-.102+a*.02,z+.23,.932,.013,.052,0xc0c3c0,'trim');
 q.ctr(x+.397,y+.017,z+.216,.084,.014,.01,0x578675,'trim');
 q.beam(x-.59,y+.031,z+.046,x-.941,y+.031,z+.046,.032,0xe9e6df);
 q.beam(x-.941,y+.031,z+.046,x-.941,y+.317,z+.046,.032,0xe9e6df);
}
function conference(q) {
 const {k,Y,B:b,w,L,type,label}=q;
 const long=type==='tree',seminar=type==='forum';
 const screen=demo(q,type,.341,Y-.201,long?3.541:3.442,long?1.993:1.937);
 const c=0xe0c08f,m=long?3.221:2.316,l=long?12.841:seminar?5.473:6.713,z=L*.512,n=long?14:seminar?5:7;
 const top=b+.765;
 k.solidBox(q.p(0,z),b+.383,m,.766,l,q.a);
 k.shadow(q.p(0,z),b,m+2.12,l+1.178,q.a);
 const leaf=long?7:3;
 for(let i=0;i<leaf;i++){
  const v=z+(i+.5-leaf*.5)*l/leaf;
  q.ctr(0,top-.034,v,m,.068,l/leaf-.002,k.blend(c,.044),'wood',0,true);
  q.ctr(0,b+.362,v,.663,.719,l/leaf*.981,0xc79b63,'wood');
  for(let s of [-1,1])q.ctr(s*(m*.5-.187),b+.354,v,.06,.711,.062,0x8b9091,'alum');
  q.ctr(0,top+.003,v,.432,.009,l/leaf-.009,0xe3dfd8,'desk');
  q.ctr(0,top+.009,v-.384,.293,.009,.123,0x646b69,'trim');
  q.ctr(0,top+.015,v-.361,.257,.011,.028,0x272927,'trim');
 }
 const rng=seedRand(731),step=l/n;
 for(let j=0;j<n;j++)for(let s of [-1,1]){
  const v=z+(j+.5-n*.5)*step,r=m*.5+.364;
  highSeat(q,s*r,v,b,s*PI*.5,label+' · 长桌');
  const p=frame(k,q.p(s*(m*.5-.225),v),q.a+s*PI/2);
  if(seminar&&((s<0&&j===2)||(s>0&&j===3)||s===1&&j===1))laptop(p,0,0,top+.002,.043,screen.id);
  else if(rng()>.202)paper(p,0,0,top+.002,rng);
  if(long||j%2){
   const x=step*.369;
   p.posts(x,-.073,top+.001,top+.148,.038,0xa7c5d3,false);
   p.posts(x,-.073,top+.039,top+.099,.039,0x7497c5,false);
   p.posts(x,-.073,top+.148,top+.182,.022,0x537893,false);
   if(j%3===0)book(p,-x+.07,-.21,top+.003,j%2?0x7f2c2b:0x6d8179);
  }
 }
 const ends=long?4:2;
 for(let i=0;i<ends;i++)highSeat(q,(i+.5-ends*.5)*.709,z+l*.5+.39,b,0,label+' · 长桌');
 const right=frame(k,q.p(w-.104,0),q.a-PI/2);
 const left=frame(k,q.p(-w+.174,0),q.a+PI/2);
 const back=frame(k,q.p(0,L-.207),q.a+PI);
 wallClock(back,.605,.073,b+2.659);
 control(q,2.665,.27,screen);
 if(long){
  for(let s of [-1,1]){
   for(let i=0;i<14;i++)highSeat(q,(w-.714)*s,3.04+i*.992,b,s*PI*.5,label+' · 旁听');
   for(let j=0;j<2;j++)q.ctr(s*(w-.094),b+2.712,4.823+j*7.437,.039,.052,7.411,0x454b48,'pole');
  }
  miniSplit(right,4.717,.057,Y-.41);miniSplit(right,12.799,.057,Y-.41);
  for(let i=0;i<5;i++)left.ctr(-2.681-i*3.49,b+1.372,.038,.081,2.741,.057,0x494746,'trim');
  for(let s of [-1,1]){
   q.ctr(-2.92+s*.462,b+1.134,.171,.906,2.267,.049,0xcaa364,'wood');
   q.ctr(-2.92+s*.462,b+1.587,.216,.353,.747,.041,0x65747b,'pane');
   q.ctr(-2.92+s*.173,b+1.03,.229,.03,.237,.036,0xb1b5b6,'alum');
  }
  q.ctr(-2.92,b+2.296,.232,1.977,.067,.091,0x976d4e,'wood');
  for(let i=0;i<4;i++){
   const x=.113*Math.sin(i*1.943),v=z+.352*i-.481;
   k.primitive('urn',q.p(x,v),top+.121,.199,.211,.205,0x73907e,'trim');
   k.primitive('smooth',q.p(x,v),top+.249,.362,.232,.383,0x587933,'leaf');
  }
  projector(q,.017,5.323);
  q.spawn(q.banner+' · 会议席',.031,L-1.522,b,-.114,1.477,b+1.406);
 }else if(seminar){
  const panel=frame(k,q.p(w-.141,4.034),q.a-PI/2);
  panel.ctr(0,b+1.918,0,3.827,1.746,.084,0xbb2c24,'trim');
  panel.ctr(0,b+1.912,.043,3.724,1.673,.023,0xeee8db,'desk');
  panel.sign(-1.737,.063,-.424,.063,b+2.541,.164,'校  园  讲  座','#a1221e');
  panel.sign(.328,.063,1.661,.063,b+2.539,.159,'教  学  研  讨','#9d241f');
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
   const x=(i-2)*.71,y=b+2.279-j*.398;
   panel.ctr(x,y,.067,.587,.305,.019,0xe8e7dc,'desk');
   panel.ctr(x,y-.136,.081,.586,.041,.014,0xb13126,'trim');
   if(i<3)sheet(panel,x,y+.026,.08,.522,.238,screen.id);
   else for(let h=0;h<6;h++)panel.ctr(x,y+.103-h*.039,.081,.481-(h%2)*.094,.011,.012,0x626261,'trim');
  }
  q.ctr(.019,top+.094,z-1.071,.364,.159,.309,0xe1dfd8,'trim');
  q.beam(.087,top+.098,z-1.249,.087,top+.098,z-1.292,.041,0x485b6a,'trim','disc');
  q.beam(.087,top+.098,z-1.292,.087,top+.098,z-1.294,.032,0xf1fae8,'lamp','disc');
  for(let i=0;i<9;i++)q.ctr(-.133+i*.014,top+.089,z-1.229,.007,.056,.012,0x6d7776,'trim');
  q.posts(.614,z-.177,top+.021,top+.169,.047,0xb16d22,false);
  q.posts(.614,z-.177,top,top+.218,.052,0xe4e5d4,false);
  for(let t of [-1,1])q.posts(.614,z-.177,top+.111+t*.093,top+.121+t*.093,.055,0xc4b172,false);
  cup(q,.441,z+1.031,top+.003);
  plant(k,q.p(-w+.618,L-.834),b,1.847);
  miniSplit(right,7.571,.059,Y-.407);
  q.spawn(q.banner,-2.21,L-1.293,b,.181,2.131,b+1.313);
 }else{
  projector(q,0,4.23);
  whiteboard(right,4.72,0,b+1.465,3.509,1.282);
  for(let i=0;i<7;i++)highSeat(q,-w+.676,2.842+1.215*i,b,-PI*.5,label+' · 旁听');
  dispenser(q,w-.913,.649,b);
  q.spawn(q.banner,2.52,L-2.081,b,-.574,1.421,b+1.269);
 }
 const aisle=long?3.24:2.447;
 route(q,q.banner+' · 会议室过道',[w-.947,L-1.763,b],[[aisle,L-1.874],[aisle,1.583],[.611,1.481]],b);
}
export function rooms(f){
 for(let r of f.rooms){
  const q=place(f,r),{k,w,L,type,B:b}=q;
  k.zone='space'+type;
  if(type!=='flow')wallLining(q);switchboard(q);
  if(type==='flow')fluidHall(q,projector);
  else if(type==='multipurpose')seminar619(q,{projector,control,laptop});
  else if(type==='stat')lecture(q);
  else if(type==='print')printService(q);
  else if(type==='marine'||type==='robot')boardroom(q);
  else if(type==='orbit')spaceScience(q);
  else if(['prism','forum','tree'].includes(type))conference(q);
  else if(type==='design')design(q);
  else classroom(q);
  route(q,f.name+' · 走廊进'+r.label,[w+1.39,L-1.78,b-.027],[[w-.217,L-1.78],[w-1.123,L-1.78]],b);
 }
}
