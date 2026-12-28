// West wing, vertical circulation. The two adjacent lift boxes are dimensioned
// 2200 x 2200, 200 apart, in the public 4F plan from SUSTech-2021-013.
// Measured plan-to-site registration uses the bend in the two long facades.
// This gives one local orthogonal frame for both the lift lobby and the stair.
import {frame} from '../gym/frame.js';
import {PI,at,p3,shift,contains} from './kit.js';
import {rail,steps,recLight} from './parts.js';
import {datum} from './plan.js';
import {notice,overhead} from './furniture.js';
const axis=-Math.atan2(1.3185,2.7162);
const O=[-270.9777,-1.101];
export const core=k=>frame(k,O,axis);
export const C=(x,z)=>shift(O,axis,x,z);
export const westLevels=[datum,5,10,14.5];
export const westShafts=[-.23,2.17].map((x,i)=>({
 x:C(x,-6)[0],z:C(x,-6)[1],width:2.2,depth:2.2,yaw:axis,
 label:'南科大中心 · 西座'+(i?'乙':'甲')+'梯'
}));
const frame0=core(null),x0=-1.747,x1=1.999,clear=1.527,well=-3.276;
export const cutsW=[
 ...[-.23,2.17].map(x=>frame0.rect(x-1.1,-7.1,x+1.1,-4.9)),
 frame0.rect(well,-clear,x1,clear)
];
export function cutThrough(outer,holes){
 return contains(outer,O)?[...holes,...cutsW]:holes;
}
const stone=0xdddbcf,white=0xe6e4dd,accent=0x234657;
function halfFlight(k,f,h,H,side){
 const v=side*.786,a=side>0?x1:x0,b=side>0?x0:x1;
 const rise=H-h;
 steps(k,f.p(a,v),f.p(b,v),1.466,h,rise,{count:14,depth:.174,edge:false,stone:0xd6d5cb,stairsMat:'granite'});
 for(const s of [-1,1]){
  const d=v+s*.674,p=f.p(a,d),q=f.p(b,d);
  rail(k,p,q,h+.104,{height:.957,dy:rise,glass:false,color:0x63676a,dense:false});
  f.beam(a,h+1.044,d,b,H+1.044,d,.036,0x8d5738,'wood','round');
  for(let i=0;i<14;i++){
   const t=(i+.64)/14,y=h+rise*(i+1)/14;
   f.ctr(a+t*(b-a),y+.457,d,.018,.932,.019,0x888b8c,'alum');
  }
 }
}
function returnStep(k,f,b,B){
 const mid=(b+B)*.5;
 f.deck(well-.026,-clear,x0+.005,clear,mid,0xdbd8cc,'granite',.179);
 halfFlight(k,f,b,mid,1);halfFlight(k,f,mid,B,-1);
 for(const s of [-1,1]){
  const z=s*1.462;
  f.beam(well+.129,mid+1.061,z,x0,mid+1.063,z,.036,0x8d5738,'wood','round');
  f.beam(well+.129,mid+.293,z,well+.129,mid+1.043,z,.029,0x777b80,'alum');
  f.ctr(well+.082,mid+.68,z*.827,.044,.167,.131,0xceeff7,'lamp');
 }
 f.beam(well+.129,mid+1.064,-1.463,well+.129,mid+1.064,1.463,.036,0x8d5738,'wood','round');
 k.light(f.p(well+.492,mid>9?.458:-.415),mid+1.869,6.01,4.567,0xffebc8);
}
const board=[
 ['文博中心 101','中心广场'],
 ['文博中心 212','学生服务'],
 ['302 会议室','教学工作部'],
 ['研究生院','招生咨询']
];
function liftBank(k,f,b,i){
 const {p,ctr}=f,H=b+(i===3?3.312:i===2?3.592:i===1?4.223:4.331);
 f.wall(-1.511,-7.191,3.474,-7.191,b,H,.173,white,'solid',false);
 for(const u of [-1.42,.97,3.363]){
  ctr(u,(b+H)/2,-6.033,.166,H-b,2.277,stone,'read',0,false,true);
  ctr(u,(b+H)/2,-4.878,.178,H-b,.141,0xb4a68f,'alum');
 }
 f.ctr(.98,H-.192,-5.969,4.97,.364,2.372,white,'solid');
 f.ctr(.977,H-.389,-4.796,4.817,.052,.129,0xffdfae,'lamp');
 for(const x of [-.23,2.17])k.shadow(p(x,-4.795),b+.004,2.443,.417,f.a);
 for(let x of [-.23,2.17]){recLight(k,p(x,-3.272),H-.031,1.416,.298,f.a);k.light(p(x,-3.676),H-.229,9.538,5.716,0xfff4e3);}
 k.light(p(.943,-3.42),H-.204,12,5.62);
 const a=-1.543;
 notice(k,p(a,-6.967),p(a,-5.203),b+1.817,(i+1)+'F  '+board[i][1],{h:.283,c:accent,bg:'#173f53',txt:'#fff7df'});
 overhead(k,p(3.814,-2.186),b+3.056,f.a-PI/2,(i+1)+'F   '+board[i][0]+'     ↑',2.845,.344,Math.max(.21,H-b-3.16));
 f.ctr(1.752,b+.006,-2.395,.667,.009,.042,0xa79e90,'read',-.388);
 f.ctr(1.751,b+.006,-2.139,.667,.009,.042,0xa79e90,'read',.388);
}
export function westCore(k){
 const old=k.zone,f=core(k),{wall,p,ctr}=f;
 k.zone='westShaft';
 wall(well-.064,-clear,well-.064,clear,datum,18.013,.137,white,'solid',false,true);
 for(const s of [-1,1]){
  wall(well-.064,s*(clear+.065),x1+.067,s*(clear+.065),datum,18.013,.134,white,'solid',false,true);
  wall(well-.116,s*(clear+.212),x1+.127,s*(clear+.212),datum,18.01,.152,stone,'read',false);
 }
 for(let i=0;i<4;i++){
  const b=westLevels[i];
  if(i<3)returnStep(k,f,b,westLevels[i+1]);
  const h=i===3?3.314:i===2?3.538:i===1?4.178:4.287;
  if(i===0)f.wall(x1+.016,-1.512,x1+.016,-.079,b,b+2.029,.125,white,'solid',false);
  if(i===3)rail(k,p(x1+.011,.031),p(x1+.011,1.536),b,{height:1.14,color:accent});
  const a=x1+.074;
  const F=(i+1)+' F';
  ctr(a,b+2.751,0,.056,.437,.958,accent,'read');
  for(const s of [-1,1]){
   f.sign(a+s*.034,s*.167,a+s*.034,-s*.167,b+2.747,.281,F,'#fbf1e3');
   const len=h-2.935;
   ctr(a,b+h-len*.5,.322*s,.012,len+.186,.014,0x74797b,'alum');
  }
  if(i===3)recLight(k,p(-1.855,.047),b+h-.079,.384,1.265,f.a);
  recLight(k,p(3.191,.014),b+h-.051,.296,.977,f.a);
  k.light(p(3.193,-.251),b+h-.162,8.66,5.743);
  liftBank(k,f,b,i);
 }
 k.zone=old;
}
