import * as T from 'three';
import {PI,TAU,at,distance,shift,yaw,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {plant} from '../center/furniture.js';
import {pavement as b,lane} from './paving.js';
import {parking} from './parking.js';
import {screen} from './finishes.js';
import {tuft} from './planting.js';
const iron=0x384241,dark=0x263736,lime=0xdedac8,ochre=0x986348;
const gardenTone=0x688346;
function tree(k,x,z,h,type=0,wide=1,level=b){
 k.extraTrees.push([x,z,type,h,wide,k.ground+level-.04,true]);
}
function bed(k,x,z,w,d,a,style=0,y=b){
 const q=frame(k,[x,z],a);
 const grass=style===2||style===4;
 const curb=grass?.087:.235,top=y+curb;
 k.zone='grove';
 q.ctr(0,y+curb/2,0,w,curb,d,0xc6c2b2,'solid',0,false,!grass);
 q.deck(-w/2+.112,-d/2+.112,w/2-.112,d/2-.112,top+.017,grass?0x8f9f69:0x5b533d,grass?'lawn':'solid',0,[],{collision:false,cast:false});
 if(grass){
  if(style===2){
   const n=Math.max(1,Math.round(w/6.663));
   for(let i=0;i<n;i++){
    const t=(i+.5)*w/n-w/2;
    tree(k,...q.p(t,0),3.58+3.52*k.rand(),i%3,1.078,top);
    k.shadow(q.p(t,0),top+.011,2.198,d-.172,q.a);
   }
  }else{
   for(const [u,v,h]of [[-.25,-.189,7.91],[.18,-.227,6.783],[.111,.251,9.065],[-.237,.216,5.415]])tree(k,...q.p(u*w,v*d),h,4,.938,top);
  }
  return;
 }
 const n=Math.ceil(w/.742),m=Math.ceil(d/.748);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=(i+.491)*w/n-w/2,v=(j+.487)*d/m-d/2;
  const a=.21*k.rand(),height=.473+.17*k.rand();
  tuft(k,q.p(u,v),top,1.064,1.074,height,style===3?0x6e812e:gardenTone,q.a+a);
  if(style===1&&k.rand()>.491)for(let t=0;t<4;t++){
   k.primitive('smooth',q.p(u+.23*k.rand(),v+.322*k.rand()-.09),top+height*.69+.105*k.rand(),.084,.111,.098,k.rand()>.448?0xd58085:0xb7414d,'leaf',q.a);
  }
 }
 if(style===3){
  const n=Math.ceil(w/5.971);
  for(let i=0;i<n;i++)tree(k,...q.p((i+.5)*w/n-w/2,0),5.794+2.026*k.rand(),i%2?3:1,1.009,top);
 }
}
function light(k,x,z,h=3.314){
 k.zone='walk';
 const p=[x,z];k.cyl(p,b+.156,.113,.297,iron,'alum',false,true);
 k.cyl(p,b+.499*h,.044,h,iron,'alum',true);
 k.solidBox(p,b+h*.49,.118,h*.972,.124);
 k.cyl(p,b+h-.104,.09,.257,iron,'alum');
 k.primitive('lantern',p,b+h+.082,.41,.356,.41,0xf8eddb,'lamp');
 k.cyl(p,b+h+.297,.229,.058,dark,'alum');
 k.cyl(p,b+h+.351,.136,.049,dark,'alum');
 k.light(p,b+h,11.71,8.644,0xffce92);
 k.shadow(p,b,.936,.827,.678);
}
function hydrant(k,x,z,a=0){
 k.zone='walk';
 const q=frame(k,[x,z],a);
 const red=0xa62318,steel=0x965e3c;
 q.posts(0,0,b,b+.629,.103,red,true);
 for(const y of [.034,.446,.589])q.posts(0,0,b+y,b+y+.059,.132,red,false);
 k.primitive('smooth',q.p(0,0),b+.633,.259,.124,.259,red,'alum',q.a);
 q.ctr(0,b+.697,0,.056,.062,.056,steel,'steel');
 q.beam(-.182,b+.364,0,.182,b+.364,0,.056,red,'alum','round');
 for(const s of [-1,1]){
  q.beam(s*.138,b+.366,0,s*.2,b+.366,0,.084,red,'alum','round');
  q.ctr(.208*s,b+.365,0,.046,.062,.061,steel,'steel');
  q.beam(s*.171,b+.315,0,s*.144,b+.213,0,.006,0x584538);
  q.beam(s*.144,b+.213,0,s*.105,b+.296,0,.006,0x584538);
 }
 q.beam(0,b+.289,.068,0,b+.289,.178,.079,red,'alum','round');
 k.shadow([x,z],b,.816,.837);
}
function bench(k,x,z,a){
 const q=frame(k,[x,z],a);
 k.zone='walk';
 for(const u of [-.822,.822])q.ctr(u,b+.216,0,.184,.389,.439,lime,'solid');
 for(let i=0;i<6;i++)q.ctr(0,b+.426,(i-2.5)*.093,2.241,.069,.08,k.blend(ochre,.181),'wood');
 k.solidBox(q.p(0,0),b+.232,2.208,.456,.512,q.a);
 for(const t of [-.719,0,.719])k.seat(q.p(t,0),b,-a,'在湖畔长椅休息',.462);
 k.shadow(q.p(0,0),b,2.994,1.297,a);
}
function guide(k,x,z,a){
 const q=frame(k,[x,z],a);
 k.zone='walk';
 q.ctr(0,b+1.247,0,.412,2.471,.223,0x215047,'alum',0,true,true);
 q.ctr(-.157,b+1.139,.129,.061,2.278,.035,0xc79b58,'alum');
 q.ctr(.149,b+1.701,.122,.032,1.466,.022,0x588278,'alum');
 const names=['湖','畔','书','院'];
 for(let i=0;i<4;i++)q.sign(-.083,.124,.103,.124,2.057-.273*i,.216,names[i],'#f7ead0');
 for(const s of [-1,1]){
  const t=frame(k,[x,z],a+(s<0?PI:0));
  for(let j=0;j<3;j++){
   const u=.873*(j===0?1:-1),y=2.273-.224*j;
   t.ctr(u,y,0,1.327,.189,.062,0x28584e,'alum');
   t.sign(u-.598,.036,u+.596,.036,y,.136,[s>0?'阅湖步道   →':'学生宿舍   →',s>0?'←   湖畔超市':'←   学生事务中心',s>0?'←   树德书院':'←   致仁书院'][j],'#e9e7cf');
  }
 }
}
function arrows(k){
 const q=frame(k,[-120.294,-313.139],1.36);
 const pairs=[['湖畔 4、5、6 栋','湖畔 1、2 栋'],['湖畔超市','致诚书院'],['树德书院','致仁书院'],['收发室','学生事务中心']];
 k.zone='walk';
 for(let j=0;j<4;j++)for(const s of [-1,1]){
  const y=2.384-.238*j,u=.64*s;
  q.ctr(u,y,0,1.204,.167,.075,0x2c746e,'alum');
  q.sign(u+.551,.0-.045,u-.551,.0-.045,y,.117,pairs[j][s===1?0:1],'#efead9');
 }
}
function grove(k){
 const boxes=[
  [-133.266,-210.418,5.68,1.469,.084,1],
  [-151.127,-208.793,6.497,1.247,.084,3],
  [-157.434,-207.821,4.219,1.197,.084,0],
  // View 568 shows uninterrupted paving between the office and the bridge.
  null,
  [-105.746,-211.586,4.132,1.636,.084,0],
  [-118.151,-244.482,10.967,1.662,PI/2,2],
  [-152.588,-249.208,14.859,2.396,.5*PI,3],
  [-136.124,-236.115,19.756,2.919,.085,3],
  [-129.473,-264.315,10.837,2.334,-.005,0],
  [-151.312,-264.81,6.21,1.582,0,3],
  [-117.638,-260.642,8.856,1.59,PI/2,2],
  [-130.076,-295.74,17.011,3.13,.11,3],
  [-144.516,-303.203,7.942,1.833,.984,3],
  [-129.318,-319.038,5.479,2.142,-.1656,2],
  [-156.652,-324.07,11.649,2.038,-.1656,3],
  [-127.849,-344.966,6.498,2.251,-.1656,3],
  [-134.201,-357.452,8.312,2.003,-.76,2],
  [-123.036,-375.959,6.531,1.609,.142,0],
  [-132.819,-373.341,9.862,1.813,.146,3],
  [-86.947,-397.983,7.269,4.218,.441,4],
  [-70.209,-405.015,7.627,2.714,.181,2],
  [-73.417,-409.688,9.142,2.627,.125,0],
  [-65.552,-395.782,4.574,4.672,.019,4],
  [-62.662,-386.691,1.411,6.316,-.035,0],
  [-46.212,-402.971,7.691,1.518,-.014,3],
  [-36.792,-402.891,9.332,1.043,-.014,0]
 ];
 for(const a of boxes){
  if(a){bed(k,...a);continue;}
  // Preserve the surrounding tree and flower sequence of the original 7 x 2
  // shrub bed without leaving either a hidden curb or an invisible collider.
  for(let t=0;t<14;t++){
   for(let c=0;c<4;c++)k.rand();
   if(k.rand()>.491)for(let c=0;c<16;c++)k.rand();
  }
 }
 for(const [x,z,h,t=0]of [
  [-119.114,-250.528,4.471],[-103.714,-210.513,6.973,2],
  [-164.315,-236.726,7.756],[-166.718,-244.422,10.432,1],[-159.517,-252.414,7.821],
  [-159.128,-274.763,7.453,2],[-154.976,-293.168,8.486,1],[-154.766,-299.148,8.379,3],
  [-161.191,-307.268,9.569],[-158.154,-309.857,7.843,1],[-150.014,-314.364,8.948,1],
  [-162.885,-317.659,8.318,1],[-183.721,-331.743,9.094],[-160.943,-366.211,8.439,2],
  [-153.256,-355.749,8.292,2],[-151.874,-364.513,8.833],[-138.537,-360.982,8.116,1],
  [-100.591,-385.54,5.82,1],[-81.635,-400.579,6.64,4],[-74.629,-399.858,6.847,0],
  [-75.704,-405.109,5.243,1],[-62.68,-396.653,5.931,2],[-59.862,-405.819,5.078,1],
  [-56.476,-402.12,6.964,3],[-35.438,-402.85,6.882],[-65.713,-383.976,7.21,4]
 ])tree(k,x,z,h,t,1,(k.H?.(x,z)??k.ground)-k.ground);
}
export function campus(k){
 k.geos.lantern=new T.CylinderGeometry(.5,.237,1,14);
 const f=frame(k,[0,0],0);
 parking(f,-121.79,-373.765,.144,4,7,b,true);
 for(const [x,z]of [
  [-111.978,-206.583],[-148.052,-207.319],[-117.467,-238.044],[-118.094,-253.227],
  [-118.459,-265.078],[-115.429,-292.382],[-122.433,-304.466],[-128.277,-322.027],
  [-120.257,-344.902],[-132.371,-361.553],[-117.527,-371.447],[-85.553,-390.712],
  [-74.929,-392.471],[-67.192,-404.828],[-61.37,-391.869],[-50.283,-403.048]
 ])light(k,x,z);
 for(const [x,z]of [[-107.634,-211.646],[-117.863,-250.819],[-121.373,-315.664],[-90.292,-385.803],[-61.062,-387.887]])hydrant(k,x,z);
 for(const q of [[-118.816,-252.763,PI*.5],[-120.051,-243.427,PI/2],[-151.205,-249.491,-PI/2],[-149.122,-310.589,0],[-67.656,-392.944,-.146],[-71.761,-407.391,.196]])bench(k,...q);
 guide(k,-113.928,-203.76,.174);arrows(k);grove(k);
}
