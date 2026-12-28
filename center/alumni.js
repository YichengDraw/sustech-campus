// The western glass bay carries the Alumni Association lettering in node69.
// The lit display below that sign is the historical 2021 season marker.
// The public lounge inside is reconstructed, not a survey of the offices.
import * as T from 'three';
import {frame} from '../gym/frame.js';
import {PI,at,seedRand,p3,shift} from './kit.js';
import {doorPair,rail,partition,recLight,curtain} from './parts.js';
import {notice,monitor,plant,lounge,table,coffee,chair,volume} from './furniture.js';
const white=0xe8e6dc,clay=0xac4a32,brown=0x835138;
function alumniYear(k,f){
 const {p,ctr,pt,sign}=f;
 const v=14.489,x=-.483;
 // The lower profile is a pair of overlapping coloured wave crests.
 for(let i=0;i<32;i++){
  const t=(i+.5)/32,y=.137+Math.pow(Math.sin(t*PI),.643)*.437;
  const z=v+5.366*(t-.5),h=.062+.427*(.54+.46*Math.cos(11*t));
  ctr(x,5+.5*y,z,.37,y,.171,0x198d9a,'read');
  ctr(x-.189,5+.5*h,z,.033,h,.169,0xd69520,'read');
 }
 ctr(x,5.951,v,.112,.397,3.253,clay,'clay');
 sign(x-.085,v-1.155,x-.085,v+1.155,6.011,.947,'2021','#ffbb38');
 sign(x-.194,v-.74,x-.194,v+.74,5.471,.147,'SUSTech  校友季','#f3ebe3');
 const colors=[0x208e8a,0xd8785a,0x99749d,0xa2a63d,0x5c938e];
 for(const s of [-1,1]){
  for(let i=0;i<6;i++){
   const U=j=>pt(x-.035,5.404+.119*j+.041*i,v+s*(1.252+i*.249+.245*Math.sin(j*.321)));
   for(let j=1;j<=8;j++)k.rod(U(j-1),U(j),.014,0xebbc64,'steel');
   if(i===0||i===4)continue;
   const u=U([3,4,7,2,6,5][i]);
   k.primitive('face',[u[0],u[2]],u[1],.356,.356,.044,colors[(i+(s+1))%5],'alum',f.a-PI/2);
  }
  for(let j=0;j<3;j++)ctr(x,5.933+j*.178,v+s*1.912,.026,.029,1.593,0xdca83f,'alum');
 }
 k.solidBox(p(x,v),5.673,.462,1.324,5.406,f.a);
 k.shadow(p(x,v),5,.921,5.737,f.a);
}
function gardenChair(k,f,u,v,r,c){
 const p=f.p(u,v),angle=f.a+r;
 const V=(x,y,z)=>p3(shift(p,angle,x,z),5+y);
 k.primitive('disc',p,5.448,.426,.051,.414,c,'read');
 for(const x of [-1,1])for(const z of [-1,1])k.rod(V(.189*x,.017,.212*z),V(.128*x,.454,.128*z),.016,c,'steel');
 // Narrow steel loops connect the seat pan to the oval rolled lip.
 const B=(i,l=1)=>{
  const t=(i/10-.5)*2.995;
  const w=.187+.106*l,d=.21+.088*l;
  return V(w*Math.sin(t),.456+l*(.162+.181*Math.cos(t)),d*Math.cos(t)-.015);
 };
 for(let i=0;i<=10;i++){
  const a=B(i),b=B(i,0);
  if(i>0)k.rod(a,B(i-1),.016,c,'steel');
  k.rod(b,a,.012,c,'steel');
  if(i<10)k.rod(b,B(i+1),.011,c,'steel');
 }
 k.shadow(p,5,.788,.832,angle);
 k.solidBox(p,5.309,.471,.602,.403,angle);k.seat(p,5,-angle,'在白色廊柱旁休息',.473);
}
function veranda(k,f){
 for(let [i,z]of [26.448,30.263,34.018,37.745,42.998].entries()){
  const c=i===4?0xd7ac35:0xe6e8e2,x=-1.024,p=f.p(x,z);
  k.cyl(p,5.762,.352,.043,0xe4e2d9,'desk',false,false,'disc');
  k.cyl(p,5.385,.034,.739,c,'alum');
  for(let r of [0,PI/2])k.box(p,5.037,.614,.056,.056,c,'alum',f.a+r);
  k.shadow(p,5,1.042,1.039);
  k.solidBox(p,5.391,.522,.778,.552,f.a);
  for(let s of [-1,1])gardenChair(k,f,x+.022*s,z+s*.673,.12*s+(s===1?0:PI),c);
 }
 // A thin lintel above this bay sits flush with the door frame.
 const {p,ctr,sign}=f;
 const v=22.632;
 ctr(-.117,7.311,v,.067,4.451,2.103,clay,'clay',0,true);
 for(let j=0;j<6;j++)ctr(-.151,5.529+j*.643,v,.012,.014,2.083,0x82412b,'clay');
 sign(-.161,v-.777,-.161,v+.777,7.289,.202,'南方科技大学校友会','#f7f1dc');
 sign(-.161,v-.776,-.161,v+.776,7.098,.107,'SUSTech Alumni Association','#f7f1dc');
 alumniYear(k,f);
}
export function alumni(k,f){
 const {p,ctr,sign}=f;
 veranda(k,f);
 const z=11.583;
 const [u1,u2]=[.623,2.442];
 partition(k,p(.062,z),p(u1,z),5,4.609,0xdfdbcd);
 partition(k,p(u2,z),p(3.125,z),5,4.609,0xdfdbcd);
 k.wall(p(u1,z),p(u2,z),7.517,2.092,.154,0xe7e1d8,'read',false,true);
 doorPair(k,p(u1,z),p(u2,z),5,'205 校友会接待室门',2.511,-1.532);
 notice(k,p(.28,z+.082),p(2.747,z+.082),7.844,'205   校友会',{h:.322,bg:'#486252',txt:'#f6eeda'});
 // A public visitor room, separated from office interiors.
 curtain(k,p(3.075,3.961),p(3.075,11.548),5,4.31,{pitch:1.515,glaze:'studyGlass',doors:{t:.692,width:1.834,fixed:true}});
 partition(k,p(.063,3.931),p(14.061,3.931),5,4.61,0xd7cbbb);
 partition(k,p(3.072,11.582),p(13.919,11.582),5,4.612,0xe3d3b7);
 partition(k,p(12.671,3.931),p(12.671,11.582),5,4.611,0xdbccb8);
 for(let j=0;j<9;j++)for(let i=0;i<5;i++){
  const x=3.646+j*1.062,v=4.756+i*1.51;
  ctr(x,9.249,v,1.046,.079,1.493,0xeae8df,'solid');
  if(j%2===1&&i%2===0){recLight(k,p(x,v),9.198,.121,1.139,f.a);k.light(p(x,v),9.097,9.31,5.976);}
 }
 for(let j=0;j<34;j++){
  const x=4.191+j*.237;
  ctr(x,7.108,4.087,.222,4.19,.061,j%3===0?0x956549:0xa87553,'wood');
 }
 sign(5.172,4.13,9.798,4.13,7.472,.547,'南方科技大学校友会','#fff1dc');
 sign(5.172,4.13,9.798,4.13,6.966,.264,'SUSTech Alumni Association','#f9e9d6');
 ctr(7.066,5.487,5.854,4.08,.947,.824,0x9d6d4c,'wood',0,false,true);
 ctr(7.066,6.001,5.894,4.156,.081,.936,0xe3dfd0,'desk');
 k.shadow(p(7.066,5.854),5.003,4.517,1.583,f.a);
 monitor(k,p(6.031,5.868),6.047,f.a+PI,true);
 for(let j=0;j<3;j++)volume(k,p(8.586,5.954),6.045+j*.034,f.a+.047*j,[0x636963,0x987443,0x28584d][j],.23,.304,.033);
 sign(7.187,6.286,8.974,6.286,5.601,.193,'校友服务','#f4e4c9');
 for(let j=0;j<3;j++)lounge(k,p(11.665,6.924+j*1.276),5,f.a+PI/2,0x6d827d,'在校友会接待区休息');
 coffee(k,p(10.144,8.254),5,f.a,.536,0xbc8f68);
 for(const [x,v]of [[4.012,4.734],[11.554,4.925],[11.628,10.583],[4.231,10.638]])plant(k,p(x,v),5,1.491);
 for(let i=0;i<5;i++){
  const x=5.231+i*1.109,v=11.354;
  ctr(x,6.362,v,1.089,2.729,.257,0x946549,'wood',0,false,true);
  for(let m=0;m<4;m++){
   ctr(x,5.504+m*.562,v-.078,1.066,.038,.264,0xe8ceac,'desk');
   for(let j=0;j<3;j++){
    const z=v-.139,t=x+(j-1)*.303;
    ctr(t,5.684+m*.562,z,.248,.307,.055,[0x1d5764,0xe8dfd1,0xd08a46,0x839591][(m+j+i)%4],'textile');
    ctr(t,5.764+m*.562,z-.031,.184,.058,.004,0xdab183,'alum');
   }
  }
 }
 k.action(p(7.49,10.984),6.53,'查看《南科人》陈列',()=> '《南科人》是南方科技大学校友会的刊物。展架旁可以坐下来休息。',1.659);
 f.spawn('南科大中心 · 205 校友会',4.662,8.944,5,7.042,5.074,6.842);
}
