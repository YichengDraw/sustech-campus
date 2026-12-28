import {PI} from '../science/kit.js';
import {level} from './frame.js';
import {ivory,steel,mid,cutwall,glazing,section,lampArray,screen,guard} from './common.js';
import {seat,bottle,dais,acoustic,pad,sound,machine} from './furnishings.js';

const Y=level(8),X=8.966;
const start=140.524,pitch=1.137,rise=.101,count=10,landing=(count-1)*rise;
const maple=0xe5b777,gold=0xc99963,metal=0xa7acac;
const stageZ=137.136,wallX=17.393,endZ=153.854,plate=[.562,137.13,17.292,153.741];
const stairY=i=>Y+rise*i+.013;
export const topY=Y+landing+.013;
function desks(k,x,z,y,n,step,dir,baseLabel){
 const f=k.axis(x-n*step/2,z,x+n*step/2,z);
 const {L:w}=f;
 const top=y+.772;
 f.box('honey',w*.5,y+.739,0,w,.056,.493,maple);
 f.box('honey',w*.5,y+.779,-.233,w,.052,.025,maple);
 f.box('auburn',w*.5,y+.358,-.216,w-.04,.712,.033,0xd5a66e);
 f.box('honey',w*.5,y+.562,-.008,w-.032,.028,.431,gold);
 f.box('trim',w*.5,y+.034,-.219,w-.046,.063,.041,0x806656);
 f.solid(w*.5,y+.399,.225,w,.786,.905);
 // Thick end cheek with crescent recess behind the shelf, extruded as short strips.
 for(let i=0;i<=n;i+=1){
   const t=i===0?.015:i===n?w-.015:i*step;
   if(i!==0&&i!==n){
     f.box('honey',t,y+.64,-.009,.018,.154,.445,maple);
     if(i%2===0)f.box('honey',t,y+.281,-.051,.031,.562,.352,maple);
     continue
   }
   const s=i===0?-1:1;
   let low=y,px=.216;
   for(let j=1;j<=16;j++){
     const dy=j*.735/16;
     const d=.218-.212*Math.sqrt(Math.max(0,1-((dy-.333)/.241)**2));
     const now=y+dy;
     for(const off of [-.016,.016]){
       const p=f.at(t+off,low,-.238),q=f.at(t+off,low,px),r=f.at(t+off,now,d),u=f.at(t+off,now,-.238);
       const uv=[0,(low-y)/.735,.456,(low-y)/.735,.238+d,dy/.735,0,dy/.735];
       if(off<0)k.face('honey',p,q,r,u,maple,uv);
       else k.face('honey',q,p,u,r,maple,uv)
     }
     k.face('honey',f.at(t-.016,low,px),f.at(t+.016,low,px),f.at(t+.016,now,d),f.at(t-.016,now,d),gold);
     low=now;px=d
   }
   f.box('honey',t,y+.36,-.232,.032,.72,.019,maple);
   k.beam('inside',f.at(t+s*.016,y+.636,-.159),f.at(t+s*.019,y+.636,-.159),.036,ivory)
 }
 const color=0x464341;
 for(let j=0;j<n;j++){
   const u=(j+.5)*step,px=x-w*.5+u;
   f.box('inside',u,top-.003,-.113,.135,.012,.088,ivory);
   f.box('inside',u,top+.004,-.127,.088,.005,.026,color);
   seat(k,px,y,z+.523+(k.rnd()-.5)*.086,dir+(k.rnd()-.5)*.181,'lecture',baseLabel);
   const rnd=k.rnd();
   if(rnd<.092)pad(k,px+.062,top,z+.041,k.pick([0x263c4c,0xb33922,0x46596b]),(k.rnd()-.5)*.21);
   if(rnd>.882)bottle(k,px-.202,top,z-.093,true);
   if(k.rnd()<.014)machine(k,px-.039,top,z+.029)
 }
}
function tiers(k){
 const {box,block,floor}=k;
 const low=140.128,p0=.684,p1=17.15;
 block('honey',.573,137.27,17.252,139.717,Y+.005,Y+.138,0xf3c184,true);
 box('trim',8.912,Y+.142,139.691,16.683,.012,.053,0xf3dfae);
 floor('carpet',.609,139.717,17.222,low,Y+.012,0xcac9c3,2.58);
 for(let i=0;i<count;i++){
   const h=stairY(i),z=low+pitch*i,z1=i+1===count?153.749:z+pitch;
   block('carpet',.585,z,17.263,z1,Y+.001,h,0xcac9c3,true);
   // Thin brushed-metal nosing identifies the height change on the two main aisles.
   if(i>0)for(let [x,w] of [[1.083,.998],[5.197,1.19],[12.729,1.16],[16.801,.921]]){
     box('trim',x,h+.001,z+.028,w,.006,.037,0xc5c4be);
     box('glow',x,h-.034,z-.004,.232,.011,.006,0xffe4bc)
   }
 }
 section(k,'813 课桌与座位',plate,Y,Y+4.2,9.41,()=>{
   for(let i=0;i<count;i++){
     const h=stairY(i),z=start+i*pitch,n=i===0||i===count-1?4:5,label='报告厅第'+(i+1)+'排座位';
     desks(k,X,z,h,10,.638,0,label);
     desks(k,X-5.964,z-.032,h,n,.624,.121,label);
     desks(k,X+5.964,z-.032,h,n,.624,-.121,label)
   }
 })
}
function ceiling(k,doors){
 const {box,block,beam,shape}=k;
 block('hall',.46,136.83,17.37,153.82,Y+3.991,Y+4.135,ivory,true);
 section(k,'813 筒灯和面光',plate,Y,Y+4.21,10.46,()=>{
   const c=0xfffaf0;
   for(let i=0;i<4;i++){
     const z0=137.19+i*4.148,z1=137.19+(i+1)*4.148,b=Y+3.754+i*.049;
     block('hall',.66,z0,17.241,z1-.087,b,b+.268,c);
     box('inside',X,b-.004,z1-.114,16.529,.008,.039,0xc5a68c);
     box('glow',X,b+.163,z1-.045,16.51,.057,.059,0xffffee);
     const xN=i===0?12:11;
     for(let j=0;j<xN;j++)for(let p=0;p<3;p++){
       const x=.878+(j+.5)*16.266/xN,z=z0+.742+p*1.251;
       beam('hall',[x,b-.009,z],[x,b+.031,z],.094,0xe1dfd4);
       beam('glow',[x,b-.012,z],[x,b-.009,z],.081,0xfff8ee)
     }
     for(let u=0;u<3;u++){
       const x=2.742+u*5.972;
       beam('inside',[x,b-.025,z0+1.422],[x,b+.011,z0+1.422],.111,0xd1ccc7);
       beam('hall',[x,b-.027,z0+1.422],[x,b-.026,z0+1.422],.099,0xe1ded6);
       for(let d of [1,-1])beam('trim',[x+d,b-.078,z0+2.778],[x+d,b,z0+2.778],.013,0x908a84)
     }
   }
   for(let side of [-1,1]){
     const x=X+side*8.111;
     box('glow',x,Y+3.698,145.407,.08,.081,16.237,0xffe3ba);
     box('hall',x+side*.105,Y+3.712,145.409,.255,.233,16.318,ivory)
   }
   box('hall',X,Y+3.714,140.579,14.03,.103,.292,0xf3eee5);
   for(let i=0;i<17;i++){
     const x=X-6.51+i*.812;
     const lamp=[x,Y+3.491,140.44],stem=[x,Y+3.702,140.586];
     beam('inside',stem,lamp,.116,0xf6f1e8,.968);
     beam('trim',lamp,[x,Y+3.479,140.432],.096,0x716455);
     beam('glow',[x,Y+3.479,140.432],[x,Y+3.474,140.427],.078,0xffeac4)
   }
   for(let i=0;i<11;i++)box('glow',X-6.29+i*1.262,Y+3.718,138.117,.551,.045,.283,0xfff6e5);
 })
}
function walls(k,art,doors){
 const {axis,block,box}=k;
 const f=axis(.564,stageZ,17.294,stageZ),s=X-.564;
 const e=axis(wallX,endZ,wallX,136.761),west=axis(.49,endZ,.49,136.894);
 const openings=[[endZ-152.682,endZ-150.608,2.714+landing],[endZ-140.104,endZ-138.07,2.714]];
 cutwall(k,e,Y,4.274,openings,0xd8c9b3,.19,'panel',false);
 for(let [a,b,t] of openings){
   const u=mid(a,b),alt=t>3?landing:0;
   doors.pair(e,u,b-a,'813 报告厅'+(alt?'后门':'前门'),false,Y+alt+.012);
   art.place(e,u,Y+alt+2.947,1.58,.382,'813  报告厅','AUDITORIUM',0);
   e.box('beacon',u,Y+alt+2.898,-.15,.377,.135,.068,0x80ea98);
   const inward=axis(wallX-.184,136.761,wallX-.184,endZ);
   inward.side('sign',inward.L-u-.201,inward.L-u+.201,Y+alt+2.841,Y+alt+2.955,.001,0xffffff,art.label('安全出口','EXIT',4));
   if(alt)e.box('carpet',u,Y+.5*landing,0,b-a,landing,.208,0xccc9c4,true)
 }
 block('plaster',.092,136.826,17.353,137.12,Y,Y+4.209,0xebe1d1,true);
 block('plaster',.391,136.803,.598,153.872,Y,Y+4.227,0xdac8ac,true);
 block('plaster',.082,153.746,17.427,153.954,Y,Y+4.227,0xd4c3a9,true);
 f.box('inside',s,Y+1.892,.018,16.617,3.745,.11,0x74c8ca,true);
 f.box('inside',s,Y+1.809,.107,12.232,3.324,.162,0x514e50);
 f.box('inside',s,Y+1.846,.21,5.082,3.229,.061,0x595455);
 screen(k,f,s,Y+1.925,4.439,2.497,.312);
 for(let d of [-1,1]){
   const t=s+d*4.405;
   f.box('inside',t,Y+1.866,.205,3.399,2.221,.037,0x5b5756);
   screen(k,f,t,Y+1.795,2.036,1.147,.248);
   for(let u of [Y+.754,Y+3.022])f.box('inside',t,u,.226,3.404,.037,.051,0x35373a);
   f.box('rail',s+d*2.596,Y+1.82,.224,.031,3.312,.054,0x36353a);
   f.box('inside',s+6.793*d,Y+1.553,.129,1.024,2.779,.183,0x6fc2ca);
   sound(k,f,s+d*7.388,Y+3.238,.29,.459,.277);
   sound(k,f,s+d*7.926,Y+3.449,.29,.571,.304)
 }
 for(let u of [1.87,4.99,8.242,11.324,14.612])f.box('inside',u,Y+.362,.226,.119,.101,.043,0xf3f0e0);
 section(k,'813 吸音墙板和讲台',plate,Y,Y+4.01,13.74,()=>{
   const eRoom=axis(17.393,136.761,17.393,endZ);
   for(const [a,b] of [[136.813,138.028],[140.142,150.57],[152.717,153.731]])
      acoustic(k,eRoom,a-136.761,b-136.761,Y+.11,3.768,.101,0xe1d9c9);
   acoustic(k,west,.13,endZ-140.178,Y+.109,3.795,.111,0xe4ded4);
   const back=axis(17.26,153.837,.591,153.837);
   acoustic(k,back,0,back.L,Y+.943,2.932,.1,0xe4d8bd);
   west.box('honey',endZ-139.04,Y+1.367,.171,2.235,2.459,.059,0xd9a568);
   west.box('inside',endZ-139.04,Y+1.388,.206,.022,2.442,.02,0x62492e);
   for(let d of [-1,1])west.box('rail',endZ-139.04+d*.125,Y+1.177,.272,.045,.354,.083,steel);
   west.box('beacon',endZ-139.04,Y+2.822,.217,.436,.152,.048,0x7ec49a);
   dais(k,X-3.877,Y+.138,138.819,art)
 });
}
function rampGallery(k){
 const {box,block,beam,face}=k;
 const x0=17.48,x1=20.054,w=x1-x0,x=mid(x0,x1);
 const z0=141.68,a=149.268,b=153.804,z1=161.36;
 const deck=Y+landing+.012;
 block('marble',x0,a,x1,b,Y+.001,deck,0xeee7dd,true);
 for(const [z,zz,h,t] of [[z0,a,Y+.013,deck],[b,z1,deck,Y+.013]]){
    k.ramp(x,z,x,zz,w,h,t);
    face('marble',[x0,t,zz],[x1,t,zz],[x1,h,z],[x0,h,z],0xf2eadd,[0,2,1,2,1,0,0,0]);
    face('plaster',[x1,Y,zz],[x1,Y,z],[x1,h,z],[x1,t,zz],ivory);
    face('plaster',[x0,Y,z],[x0,Y,zz],[x0,t,zz],[x0,h,z],ivory);
    for(const xx of [x0+.091,x1-.064]){
      beam('rail',[xx,h+.968,z],[xx,t+.968,zz],.031,steel);
      beam('rail',[xx,h+.061,z],[xx,t+.061,zz],.021,steel);
      for(let i=0;i<=6;i++)beam('rail',[xx,h+(t-h)*i/6,z+(zz-z)*i/6],[xx,h+.97+(t-h)*i/6,z+(zz-z)*i/6],.021,steel)
    }
    face('window',[x1-.064,h+.108,z],[x1-.064,t+.108,zz],[x1-.064,t+.93,zz],[x1-.064,h+.93,z],0x9db7b3);
    k.collision(x1-.064,Y+.914,mid(z,zz),.082,1.826,zz-z)
 }
 guard(k,k.axis(x1-.064,a,x1-.064,b),deck,.97,'glass');
 box('inside',x1-.024,Y+.456,mid(a,b),.043,.912,b-a,0x9c9c95)
}
export function auditorium(k,art,doors){
  walls(k,art,doors);tiers(k);ceiling(k,doors);rampGallery(k);
  k.spawn('工学院南楼 813 报告厅',[X,topY+1.65,152.812],[X,Y+1.751,137.57],
    '从后排沿台阶走到讲台，可调节演示中的荷载，观察连廊模型向下弯曲。','室内');
}
