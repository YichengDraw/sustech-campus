import {forumDay} from './forumDay.js';
import {alumni} from './alumni.js';
// The hall number comes from the official event listings. Its measured visual
// anchors are the two side exits, blue dais, full-height windows, black open
// cell ceiling and three presentation surfaces visible in the 2020 report.
import * as T from 'three';
import {northAngle,northFrame,N} from './northPorch.js';
import {PI,distance,at,seedRand,shift,yaw,p3} from './kit.js';
import {lower,datum as B} from './plan.js';
import {curtain,partition,doorPair,recLight,rail} from './parts.js';
import {plant,notice,overhead,ceiling,chair,coffee,lounge,table,monitor} from './furniture.js';
import {conference} from './conference.js';
import {tabletop} from './maquette.js';
import {campusLecture} from './conferenceScreen.js';
import {storeFront,storeInterior} from './northStore.js';
const A=0x393d43,W=0xe6e5da,WALL=0xe6e7df,WOOD=0xcda06c,BLUE=0x1b3e87;
const atV=v=>v<=35.976?11.766+(v+3.523)*(23.032-11.766)/(35.976+3.523):23.032+(v-35.976)*(24.138-23.032)/(53.84-35.976);
const lip=3.075,front=17.118,rear=44.413;
export function northFront(k,a,b,i){
 const f=northFrame(k);
 if(i===0){
  storeFront(k,f);
  const apr={height:4.66,glaze:'glaze',split:2.726,pitch:1.694,ratio:.275,vertical:true,face:-1};
  for(const [v,z,door]of [[44.562,28.483,40.473],[28.483,9.61,20.254],[9.61,0,0]]){
   curtain(k,f.p(0,v),f.p(0,z),5,4.68,{...apr,doors:door?{t:(v-door)/(v-z),width:2.258,label:door<30?'校友会接待入口':'北座多功能厅西门'}:null});
  }
 }else if(i===2||i===3){
  curtain(k,a,b,5,4.684,{pitch:1.452,glaze:'studyGlass',split:2.964,face:-1,ratio:0,sill:.116,framing:0x59666c});
 }else if(i===4){
  const d=distance(a,b);
  curtain(k,a,b,5,4.683,{pitch:1.491,glaze:'glaze',split:2.774,ratio:.148,vertical:true,face:-1,doors:{t:1-11.554/d,width:2.354,label:'201 多功能厅南门',sign:'201   多功能厅'}});
 }else return false;
 k.wall(a,b,4.79,.238,.236,0xd8d7ce,'alum',true);
 return true;
}
function wallPort(k,f,u,z,x,v,b,height,label,w=1.647,rot=1){
 const d=Math.hypot(u-x,v-z),p=f.p(u,z),q=f.p(x,v),a=at(p,q,.5-w/(2*d)),c=at(p,q,.5+w/(2*d));
 for(const [l,r]of [[p,a],[c,q]]){
  partition(k,l,r,b,height,WALL,.155);k.wall(l,r,b+height-.11,.116,.184,0xc4c0b6,'read');
 }
 k.wall(a,c,b+2.584,height-2.584,.159,WALL,'read',false,true);
 for(const [l,r]of [[a,c],[c,a]])k.wall(l,at(l,r,.067/w),b,2.619,.186,0x916944,'wood',false,true);
 k.wall(a,c,b+2.528,.078,.186,0x916944,'wood');
 doorPair(k,a,c,b,label,2.521,rot*PI*.512);
 const l=at(a,c,.384,.108),r=at(a,c,.616,.108);
 notice(k,l,r,b+2.911,'安全出口',{h:.172,d:.041,c:0x0e5132,bg:'#0b5835',txt:'#e2ffea',light:true});
}
function envelope(k,f){
 const {p,ctr,wall,sign}=f;
 const r=atV(front);
 wallPort(k,f,lip,front,5.252,front,5,4.629,'多功能厅左侧门',1.309);
 wallPort(k,f,15.824,front,r,front,5,4.625,'多功能厅右侧门',1.305);
 wall(5.252,front,15.824,front,5,9.616,.179,0xcfcfc5,'read',false,true);
 wallPort(k,f,lip,23.62,lip,front,5,4.617,'多功能厅西前门',1.803,1);
 wallPort(k,f,lip,28.821,lip,23.62,5,4.617,'多功能厅西侧门',1.609,1);
 wall(lip,28.821,lip,37.081,5,9.621,.148,WALL,'read',false,true);
 wallPort(k,f,lip,43.865,lip,37.081,5,4.617,'多功能厅西后门',1.873,1);
 wall(lip,43.865,lip,rear,5,9.621,.148,WALL,'read',false,true);
 const xR=atV(rear);
 wall(lip,rear,7.501,rear,5,9.623,.174,WALL,'read',false,true);
 wallPort(k,f,7.501,rear,13.633,rear,5,4.615,'201 多功能厅主门',2.084,-1);
 wallPort(k,f,13.633,rear,xR,rear,5,4.615,'201 多功能厅东门',1.857,-1);
 notice(k,p(8.626,rear+.106),p(12.501,rear+.106),7.969,'201   多功能厅   /   HALL',{h:.434,bg:'#584d43',c:0x5d5343});
 // Narrow opaque fluting and fabric backing. Carve the door reveals first.
 for(let i=0;i<276;i++){
  const z=front+.094+i*.0984;
  const door=Math.abs(z-20.369)<.928||Math.abs(z-26.221)<.855||Math.abs(z-40.473)<.981;
  const h=door?1.608:4.131;
  ctr(lip+.086,9.222-h*.5,z,.016,h,.012,i%4===1?0xc3c5bd:0xd0d0c8,'solid');
 }
 for(const y of [5.067,8.934]){
  ctr(8.668,y,front+.118,6.583,.118,.087,0x878581,'alum');
  ctr(21.019,y,rear-.112,4.473,.121,.064,0xbcb9ae,'alum');
 }
 const pts=[p(lip,front),p(atV(front)-.087,front),p(22.931,35.976),p(xR-.101,rear),p(lip,rear)];
 k.slab(pts,5.009,0,0xc2af94,'veneer',[],{cast:false,collision:false,uv:.241});
 // Break up the floor into thin oak boards with staggered end joints.
 const rand=seedRand(6175);
 for(let i=0;i<100;i++){
  const z=front+.19+i*.271,x=atV(z)-.172;
  ctr((x+lip)/2,5.0094,z,x-lip,.0016,.006,0x9b826a,'wood');
  for(let u=4.297+rand()*4.073;u<x-.106;u+=4.419)ctr(u,5.0095,z-.133,.005,.0019,.266,0x9b826a,'wood');
 }
 // Side glazing, a dark pelmet and velvet curtains stacked into shallow pleats.
 for(let h of [5.081,8.367,8.751]){
  for(let [z,v]of [[front,35.976],[35.976,rear]]){
   k.wall(p(atV(z)-.219,z),p(atV(v)-.219,v),h,h===5.081?.062:.427,.294,h===5.081?0x686968:0xe1e0d8,'read');
  }
 }
 for(let [i,base]of [17.73,22.211,27.691,33.429,38.902,43.749].entries()){
  let n=i===0||i===5?16:10;
  for(let j=0;j<n;j++){
   const z=base+(j-.5*n)*.063,x=atV(z)-.256+.046*Math.sin(j*2.745);
   ctr(x,6.735,z,.092,3.289,.114,j%3?0x776e69:0x938881,'textile',Math.cos(j*3.14)*.396);
  }
 }
 for(let z of [21.287,28.931,36.516,43.19]){
  let x=atV(z)-.533;
  ctr(x,7.279,z,.421,4.478,.401,0xe2e1db,'solid',.122,false,true);
  k.shadow(p(x,z),5.009,.813,.806);
 }
 for(let j=0;j<9;j++){
  const x=4.426+2.14*j;
  if(Math.abs(x-10.567)>1.131&&Math.abs(x-18.49)>1.196)ctr(x,7.348,rear-.117,.012,3.977,.012,0xb0ad9d,'alum');
 }
}
function ceilingGrid(k,f){
 const {p,ctr}=f;
 const u0=3.154,x1=17.61,z0=17.187,z1=44.331;
 const nx=7,nz=13,dx=(x1-u0)/nx,dz=(z1-z0)/nz;
 const bed=0x26292e;
 ctr((u0+x1)/2,9.451,(z0+z1)/2,x1-u0,.128,z1-z0,0x262b34,'desk');
 for(let j=0;j<=nx;j++){
  const x=u0+j*dx;
  ctr(x,9.207,(z0+z1)*.5,.054,.094,z1-z0,bed,'alum');
  for(let i=1;i<12&&j<nx;i++){
   const u=x+dx*i/12;
   ctr(u,9.249,(z0+z1)/2,.016,.094,z1-z0,0x20242a,'alum');
  }
 }
 for(let j=0;j<=nz;j++){
  const z=z0+j*dz,mid=(x1+u0)/2;
  ctr(mid,9.219,z,x1-u0,.088,.063,0x1d2126,'alum');
  for(let i=1;i<12&&j<nz;i++){
   const v=z+dz*i/12;
   ctr(mid,9.253,v,x1-u0,.091,.014,0x30333b,'alum');
  }
  if(j===nz)continue;
  for(let i=0;i<nx;i++){
   const u=u0+dx*(i+.5),v=z+dz*.5;
   ctr(u,9.166,v,1.086,.068,1.094,0x55575b,'alum');
   ctr(u,9.121,v,1.029,.036,1.037,0xe0eef9,'lamp');
   if((i+j)%2===0)k.light(p(u,v),9.034,12.73,7.957,0xf5fcff);
  }
 }
 const east=[p(17.606,17.678),p(22.914,35.976),p(23.424,44.323),p(17.606,44.323)];
 k.slab(east,9.349,.094,0xc9c8c1,'solid',[],{under:0x494e53,cast:false,collision:false});
 for(let z=20.418;z<44.205;z+=.305){
  const x=atV(z)-.142;if(x<=17.67)continue;
  ctr((17.617+x)/2,9.201,z,x-17.617,.069,.022,0x34363d,'alum');
 }
 for(let z of [26.291,30.718,34.733,39.161]){
  const x=(17.638+atV(z))*.5;
  recLight(k,p(x,z),9.121,.881,.914,northAngle);
  k.light(p(x,z),9.019,15.8,6.266);
 }
}
function dais(k,f){
 const {p,pt,ctr,sign,beam}=f,mid=10.548;
 ctr(mid,5.211,18.813,10.536,.403,3.03,BLUE,'textile',0,false,true);
 for(let i=0;i<2;i++){
  const z=20.892-i*.374;
  ctr(mid,5.076+.064*i,z,8.717,.134*(i+1),.391,BLUE,'textile',0,false,true);
  ctr(mid,5.139+.134*i,z+.176,8.713,.008,.03,0x294991,'textile');
 }
 ctr(mid,7.231,17.513,10.477,3.312,.331,0x172c42,'alum');
 ctr(mid,5.444,17.464,10.517,.065,.762,0x252f47,'textile');
 for(const [x,z,side,high]of [[4.214,17.496,0,8.357],[16.541,17.508,0,8.357],[3.454,25.543,1,8.931],[3.454,36.658,1,8.927]]){
  const q=f.a+side*PI*.5,Q=(u,v)=>shift(p(x,z),q,u,v);
  k.box(Q(0,0),high,.327,.477,.311,0x1d2023,'desk',q);
  k.box(Q(0,.162),high,.286,.432,.019,0x162227,'textile',q);
  for(let y of [-.071,.113])k.primitive('face',Q(0,.176),high+y,.228,.188,.015,0x191a1e,'read',q);
  k.box(Q(0,-.184),high+.056,.11,.047,.272,0x24262a,'alum',q);
 }
 for(const x of [4.951,16.049]){
  for(let j=0;j<3;j++){
   ctr(x,5.329+.653*j,18.287,.497,.641,.613,0x191d25,'read',0,false,true);
   ctr(x,5.329+.653*j,18.606,.431,.589,.024,0x23272a,'textile');
   k.primitive('face',p(x,18.628),5.329+.653*j,.385,.38,.01,0x16171d,'read',f.a);
  }
 }
 const u=7.11,v=18.869;
 ctr(u,5.894,v,.626,.967,.451,0x59352a,'wood',0,false,true);
 ctr(u,5.459,v,.728,.093,.541,0x4e3228,'wood');
 ctr(u,6.393,v,.826,.268,.536,0x643d33,'wood');
 ctr(u,6.535,v,.832,.021,.552,0x573c2e,'veneer');
 ctr(u,6.548,v-.083,.524,.011,.179,0x252f36,'read');
 for(let s of [-1,1]){
  beam(u+.31*s,6.549,v+.124,u+.304*s,6.832,v+.014,.009,0x282d32);
  beam(u+.304*s,6.832,v+.014,u+.176*s,6.976,v-.153,.011,0x2a2b2d);
  k.primitive('smooth',p(u+.176*s,v-.153),6.976,.041,.043,.081,0x181a1b,'textile',f.a);
  ctr(u+s*.182,6.558,v-.109,.081,.013,.044,s===1?0x147ca9:0xd88848,'line');
 }
 sign(u-.353,v+.271,u+.353,v+.271,6.413,.128,'南方科技大学','#f3eddd');
 for(const x of [7.278,10.584,13.795])k.light(p(x,18.712),8.728,15,5.782,0xbeebff);
}

function foyer(k,f){
 const {p,ctr,sign,block}=f;
 const z=44.544,v=53.812;
 for(let j=0;j<5;j++){
  for(let u of [8.917,12.325,15.733,19.141,22.577]){
   const w=45.707+j*1.755;
   if(u>16.815&&u<19.741&&w>48.243&&w<51.394)continue;
   ctr(u,9.435,w,3.346,.194,1.735,0xdcd8cf,'solid');
   if(j%2===0){
    recLight(k,p(u,w),9.32,.632,.113,f.a);
    k.light(p(u,w),9.249,6.821,5.11);
   }
  }
 }
 for(const x of [12.696,15.711,21.518]){
  const a=p(x,z+.132),b=p(x+1.614,z+.132);
  const u=x+.807;
  if(x<15){
   notice(k,a,b,6.71,'屋檐下的校园',{h:.319,d:.043,bg:'#225870',txt:'#eef2ee'});
   ctr(u,6.391,z+.151,1.538,.188,.051,0xe7d5a5,'read');
  }
 }
 const u=9.227;
 ctr(u,5.481,45.47,1.637,.943,.599,0xac8361,'wood',0,false,true);
 ctr(u,5.981,45.47,1.707,.057,.679,0xece7d9,'desk');
 ctr(u+.127,6.045,45.623,.608,.112,.233,0x242f36,'desk');
 for(let s of [-1,1])ctr(u+.127+s*.164,6.111,45.644,.106,.022,.076,s===1?0x38799e:0xdd9c67,'line');
 sign(u-.526,45.774,u+.527,45.774,5.619,.163,'会务台','#eee2c8');
 k.shadow(p(u,45.47),5,2.017,1.267,f.a);
 for(const u of [13.299,14.526,15.76])lounge(k,p(u,51.87),5,f.a,0x916551,'在会场外休息');
 for(const [x,z]of [[8.12,51.918],[22.384,47.443],[12.36,51.679],[16.756,51.772]])plant(k,p(x,z),5,1.631);
 overhead(k,p(15.369,48.189),7.663,f.a,'201   多功能厅   ↑',2.379,.339,1.596);
 for(let j=0;j<16;j++){
  const z=1.544+2.66*j;
  ctr(1.504,9.261,z,2.915,.152,2.629,0xd6d3c8,'solid');
  if(j%2===1){
   recLight(k,p(1.485,z),9.166,1.317,.098,northAngle+PI*.5);
   k.light(p(1.512,z),9.017,11.68,6.773);
  }
 }
 alumni(k,f);
 partition(k,p(lip,14.917),p(16.833,14.917),5,4.615,0xdbdbce);
 partition(k,p(.086,44.483),p(lip,44.483),5,4.61,0xf1efea);
 partition(k,p(lip,11.522),p(lip,14.911),5,4.615,0xd4d4c7);
 for(const z of [21.876,37.391])notice(k,p(2.98,z-.632),p(2.98,z+.636),6.747,'201  多功能厅',{d:.04,h:.264,c:0x464b48,bg:'#384c51',txt:'#fff4da'});
 for(const z of [14.177,28.186,36.296,43.608])plant(k,p(2.64,z),5,1.37);
 for(let i=0;i<2;i++){
  const u=1.496,z=30.157+3.818*i;
  for(let t=0;t<2;t++)chair(k,p(u+1.026,z+t*.719),5,f.a+PI/2,{col:0x966b4b,label:'在侧廊等候'});
 }
}
function lowerReception(k,f){
 // The public plan contains two doors facing the courtyard. Furnish their
 // shared vestibule, leaving the back-of-house area behind a solid return.
 const {p,ctr,sign}=f;
 const rear=29.084;
 partition(k,p(.1,rear),p(atV(rear)-.103,rear),B,4.617,0xe2dbce);
 const floor=[p(.171,53.785),p(.171,rear+.083),p(atV(rear)-.223,rear+.082),p(22.873,35.984),p(23.953,53.664)];
 ceiling(k,floor,[],4.682,{pitch:2.361,drop:.167,base:0xdad6ca});
 for(let z of [33.74,41.152,48.731]){
  for(let x of [4.136,14.236]){
   const pt=p(x,z);
   k.cyl(pt,2.28,.302,4.465,0xe6e6df,'read',false,true);
   k.cyl(pt,.138,.329,.174,0x8d8d87,'alum');
   k.shadow(pt,B,2.019,2.011);
  }
 }
 for(let j=0;j<4;j++){
  const u=6.537+j*.986;
  ctr(u,.534,49.959,.976,.949,.863,0xaa7953,'wood',0,false,true);
  ctr(u,1.04,49.98,1.009,.082,.971,0xece5d8,'desk');
  for(let l=0;l<9;l++)ctr(u+(l-4)*.095,.527,50.398,.051,.869,.027,0x975c3a,'wood');
 }
 for(const u of [6.613,9.327])monitor(k,p(u,49.853),1.075,f.a+PI,true);
 sign(7.038,50.429,9.281,50.429,.826,.258,'多功能厅   /   2F','#fff4da');
 overhead(k,p(14.247,46.719),3.147,f.a,'多功能厅  201    ↑   北座客梯   →',3.571,.398,1.275);
 for(let i=0;i<4;i++){
  const v=38.591+i*3.326;
  for(let j=0;j<2;j++)lounge(k,p(1.236+j*1.197,v),B,f.a+(i%2?0:PI),i%2?0x9c7b69:0x6f968c,'在北座门厅休息');
  if(i%2)coffee(k,p(1.755,v-1.581),B,f.a,.559,0xcab293);
 }
 for(const [x,z]of [[4.201,47.436],[17.482,52.368],[10.167,50.028],[20.041,40.038],[1.331,35.841],[3.481,39.005]])plant(k,p(x,z),B,1.644);
 for(let x of [6.558,18.176]){
  for(let i=0;i<2;i++){
   const z=31.427+i*4.153;
   table(k,p(x,z),B,f.a,3,{width:2.862,depth:.973,color:0xd9c2a0,lamps:false,props:.038,chairColor:[0x936047,0xbb9b78,0x82928b],label:'在门厅长桌旁坐下'});
  }
 }
 notice(k,p(8.52,29.226),p(15.631,29.226),2.71,'南科大中心    SUSTech Center',{h:.779,c:0x755740,bg:'#765544',txt:'#feefd5'});
 for(const [x,z]of [[9.61,32.451],[10.508,39.512],[17.565,46.481],[7.858,48.362],[2.935,42.037],[19.617,34.807]])k.light(p(x,z),4.273,17,8.16);
 for(let i=0;i<4;i++)chair(k,p(8.91+i*.803,46.562),B,f.a,{col:0x8b9785,label:'在门厅等候'});
 // A recessed linear light washes the wall of the lower reception area.
 ctr(11.832,4.276,29.57,10.115,.041,.19,0xffdfa7,'lamp');
 for(let i=0;i<18;i++){
  const x=1.144+i*1.086;
  ctr(x,2.136,29.17,.046,4.136,.073,0xa47c54,'wood');
 }
 k.spawn('中心北座 · 一层门厅',p(11.782,51.43),B,p(10.949,42.209),1.678);
}
export function northHall(k){
 const old=k.zone,f=northFrame(k);
 const beginning=k.seating.length;
 const n=k.north={models:[],atlas:()=>k.atlas.rows.reduce((a,x)=>a+x,0)};k.zone='foyer';
 lowerReception(k,f);tabletop(k,f,11.31,38.881,B,42,'中心剖面模型');foyer(k,f);
 k.zone='forum';
 envelope(k,f);ceilingGrid(k,f);dais(k,f);conference(k,f);
 campusLecture(k,f,n);
 storeInterior(k,f,n);
 forumDay(k,f,beginning);
 f.spawn('中心北侧多功能厅 · 201',10.532,41.166,5,10.535,17.697,7.317);
 f.spawn('南科大中心 · 201 讲台',10.513,18.869,5.411,10.543,30.297,6.331);
 f.spawn('201 多功能厅 · 会务台',11.417,47.272,5,9.161,45.532,6.385);
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const [u,v]=f.uv([camera.position.x,camera.position.z]),y=camera.position.y-k.ground;
  k.zones.forum.visible=y<21&&Math.hypot(u-10,v-31)<69&&!(y<4.658&&u>0&&u<20&&v>12&&v<53);
  k.zones.foyer.visible=y<23&&Math.hypot(u-11,v-35)<81;
 });
 k.zone=old;
}
