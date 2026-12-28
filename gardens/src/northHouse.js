import {vend} from './services.js';
import * as T from 'three';
import {PI,TAU} from '../../center/kit.js';
import {plant,monitor} from '../../center/furniture.js';
import {child,group,ivory,ash,steel,iron,ink,jade,pave,deck,awning,banner,fins,pane,windowWall,acUnit,tree,route,spot} from './model.js';
import {bed,hedge,bins,fireplug,bulletin,bench,laundry,ceilingGrid} from './street.js';
const B=1.283,F=B+3.613,H=3.217,roof=F+6*H;
const terracotta=0xb17159,coral=0xac6556,lime=0xb8cc7b,putty=0xe4e2dc,maroon=0xac282c;
export const rows=[
 {id:7,x:-39.507,z:-69.02,a:PI/2,lo:-26.258,hi:26.258,end:13.807,depth:12.713,rooms:11},
 {id:8,x:-15.525,z:-82.827,a:0,lo:-23.988,hi:23.988,depth:12.53,rooms:12},
 {id:9,x:8.456,z:-70.091,a:-PI/2,lo:-25.537,hi:25.537,start:-12.736,depth:13.418,rooms:11}
];
function lantern(q,u,b,v){
 const {k}=q,p=q.p(u,v);
 k.cyl(p,b+.111,.013,.287,0x484743,'alum',false,false,'tube');
 k.cyl(p,b-.062,.128,.087,0xdd9935,'alum',false,false,'tube');
 k.primitive('smooth',p,b-.234,.557,.376,.553,0xcb3021,'read');
 k.cyl(p,b-.396,.126,.061,0xf4b939,'read');
 k.cyl(p,b-.522,.046,.179,0xd58624,'read',false,false,'tube');
 for(let i=0;i<12;i++){
  const a=i*TAU/12;
  k.primitive('globe',q.p(u+.263*Math.sin(a),v+.258*Math.cos(a)),b-.244,.037,.076,.029,0xf0b640,'alum',a);
 }
}
function shell(q,r){
 const {k}=q,{id,lo,hi,depth}=r,start=r.start??lo,end=r.end??hi;
 const L=hi-lo,delta=(end-start)/r.rooms;
 group(k,'LNorth',()=>{
  q.block(lo,-depth,hi,-2.084,F-.21,roof,putty,'stucco',true);
  q.ctr((lo+hi)*.5,roof+.084,-depth*.5,L+.084,.244,depth+.088,0xc1beb8,'stone',0,true);
  q.ctr(0,roof+.328,-depth+.079,L,.643,.181,putty,'stucco');
  for(let s of [-1,1]){
   const u=s>0?hi:lo;
   q.ctr(u-s*.09,roof+.277,-depth*.5,.181,.626,depth,putty,'stucco');
   if(id===8||id===7&&s>0||id===9&&s<0)continue;
   q.ctr(u-s*.395,(F+roof)*.5+.14,-1.035,.79,roof-F+.89,2.139,putty,'stucco',0,true,true);
   const side=child(q,u,-depth*.5,s*PI/2);
   for(let j=0;j<6;j++){
    pane(side,-1.839,F+H*j+1.614,.042,1.353,1.351,{fr:steel});
    side.ctr(0,F+j*H,.021,depth,.043,.044,0xafaead,'stone');
   }
   banner(side,1.265,F+.786,.073,''+id);
   q.ctr(u-s*1.484,roof+.917,-3.134,2.715,1.532,4.166,putty,'stucco',0,true,true);
  }
  const doors=r.rooms;
  for(let j=0;j<6;j++){
   const y=F+j*H;
   q.ctr((start+end)*.5,y-.124,-.94,end-start+.069,.267,2.36,0xd8d7d2,'stucco',0,true);
   q.ctr((start+end)*.5,y+.632,.066,end-start+.063,1.397,.206,0xe6e4df,'stucco',0,true);
   q.ctr((start+end)*.5,y+1.333,.061,end-start+.089,.045,.228,0xcdccc7,'stone');
   q.ctr((start+end)*.5,y+1.728,-2.033,end-start,1.756,.129,0x4b5355,'sash');
   for(let i=0;i<=doors;i++){
    const x=start+i*delta;
    q.ctr(x,y+1.763,-1.114,.161,3.038,2.078,0xd8d5d0,'stucco',0,true);
    if(i===doors)continue;
    const u=x+delta*.5;
    q.ctr(u+.304,y+1.797,-1.958,1.219,1.608,.068,putty,'stucco');
    q.ctr(u-1.008,y+1.181,-1.95,.956,2.226,.069,k.rand()<.36?0x626860:0x53585c,k.rand()>.78?'duskSash':'sash');
    q.ctr(u+1.207,y+1.629,-1.976,.869,1.647,.164,k.rand()<.43?0x667474:0x485754,k.rand()>.69?'duskSash':'sash');
   }
   const bays=Math.floor(L/3.59);
   for(let i=0;i<bays;i++){
    const u=lo+(i+.5)*L/bays;
    q.ctr(u,y+1.706,-depth-.009,2.936,2.128,.099,k.blend(0x44525b,.463),k.rand()>.76?'duskSash':'sash');
    q.ctr(u,y+.516,-depth-.201,3.391,.663,.389,putty,'stucco',0,true);
   }
  }
  q.ctr((start+end)*.5,roof+.141,.071,end-start+.113,.752,.23,putty,'stucco');
  q.ctr(0,roof+.859,-depth*.62,4.334,1.316,3.019,putty,'stucco',0,true);
  if(id!==8)q.ctr(id===7?end-.562:start+.562,(F+roof)/2,-.862,1.114,roof-F+.012,2.047,putty,'stucco',0,true);
  if(id!==8){
   const a=id===7?end:start,b=id===7?hi:lo;
   q.block(a,-2.093,b,-.047,-.1,roof,putty,'stucco',true);
  }
 });
 group(k,'LNorthTrim',()=>{
  const bays=Math.floor(L/3.59);
  for(let j=0;j<6;j++){
   const y=F+j*H;
   for(let i=0;i<r.rooms;i++){
    const u=start+(i+.5)*delta;
    q.ctr(u-.97,y+2.333,-1.887,1.03,.077,.073,0xb1b0ab,'solid');
    q.ctr(u-.238,y+1.676,-1.871,.187,.193,.094,0xa3553f,'solid');
    q.ctr(u+.454,y+1.667,-1.909,.113,.184,.091,ivory,'solid');
    if((i+j)%4===0)acUnit(q,u+.405,y+2.389,-1.899);
    if(i%2===0)q.ctr(u,y+H-.322,-.812,1.067,.065,.133,0xf1edd7,'line');
    if(k.rand()>.621){
     const clr=[0x73838e,0x985448,0xb1c0c2,0xc9b89c,0x54726c][(i+j*2)%5];
     q.ctr(u+.152,y+1.488,-.163,.424,.501,.027,clr,'read');
     q.ctr(u+.232,y+1.439,-.151,.607,.057,.031,ivory,'read');
    }
   }
   const c=j===0||j===5?0x962a21:0x9f9990;
   q.beam(start,y+H-.414,-.291,end,y+H-.414,-.291,.057,c);
   q.beam(start,y+H-.438,-.493,end,y+H-.438,-.493,.045,c);
   for(let i=0;i<bays;i++){
    const u=lo+(i+.5)*L/bays;
    for(const s of [-1,1])q.ctr(u+.532*s,y+1.614,-depth-.094,.066,2.357,.089,0xa4a8a7,'alum');
    q.ctr(u,y+1.136,-depth-.382,3.367,.051,.08,0x697370,'alum');
    q.ctr(u,y+1.711,-depth-.38,.066,1.77,.081,0x959797,'alum');
   }
  }
 });
}
export function parcelCounter(f,B=1.283){
 const {k}=f;
 f.ctr(0,B+.507,-3.927,6.146,.981,.808,0xaa6645,'read',0,false,true);
 f.ctr(0,B+1.045,-3.927,6.254,.114,.911,ivory,'desk',0,false,true);
 f.sign(-1.489,-3.503,1.489,-3.503,B+.633,.304,'邮 件 领 取');
 monitor(k,f.p(-1.799,-4.007),B+1.101,f.a+PI);
 for(let i=0;i<4;i++){
  const x=-5.319+i*3.527;
  f.ctr(x,B+1.371,-8.312,3.444,2.748,.114,0xd2d4d2,'solid',0,false,true);
  for(let j=0;j<5;j++){
   const h=B+.151+j*.558;
   f.ctr(x,h,-7.979,3.425,.082,.709,0x646d69,'alum',0,false,true);
   for(let m=0;m<6;m++){
    const u=x+(m-2.5)*.554,H=.161+.253*k.rand(),d=.235+.422*k.rand();
    f.ctr(u,h+H*.5+.046,-7.964,.503,H,d,k.blend(0xad8153,.417),'read');
    f.ctr(u,h+H*.5+.044,-7.97+d*.5+.013,.208,H+.005,.009,0xb9986b,'read');
    f.ctr(u-.063,h+H*.5+.062,-7.97+d*.5+.024,.124,.105,.009,ivory,'read');
   }
  }
  for(let s of [-1,1])f.ctr(x+1.676*s,B+1.39,-7.679,.071,2.781,.084,steel,'alum');
 }
 // A single movable parcel uses the same rigid-body interface as meal trays.
 const parcel=new T.Mesh(new T.BoxGeometry(.39,.259,.307),new T.MeshStandardMaterial({color:0xbf925d,roughness:.849}));
 parcel.name='纸箱';parcel.castShadow=parcel.receiveShadow=true;
 parcel.position.fromArray(f.pt(.943,k.ground+B+1.236,-3.806));parcel.rotation.y=f.a;
 for(const [x,y,z,w,h,d,c]of [[0,0,0,.061,.263,.31,0xa47b4e],[-.076,.136,.044,.135,.009,.103,0xebe7dd],[.092,.022,.155,.094,.081,.006,ivory]]){
  const label=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));label.position.set(x,y,z);parcel.add(label);
 }
 const item={mesh:parcel,pos:parcel.position.toArray(),size:[.39,.259,.307],yaw:f.a,mass:.864,friction:.729,bounce:.065,name:'纸箱',label:'拿起纸箱'};
 k.toys.push(item);k.loose.add(parcel);
 k.action(f.p(1.776,-3.443),B+1.103,'放回纸箱',actor=>{
  if(actor?.held===item)return '先放下手里的纸箱';
  item.reset?.();return '纸箱已放回柜台';
 },1.594);
}
function mail(q){
 const {k}=q;
 group(k,'LArcade',()=>{
  q.block(-8.286,-9.174,8.286,-8.957,B,F,ivory,'stucco');
  for(let s of [-1,1])q.block(8.121*s,-9.164,8.317*s,-1.917,B,F,ivory,'stucco');
  deck(q,-8.292,-9.142,8.287,-1.914,B,0xe2d8c5,'interior',2.986,.139);
  for(const [a,b] of [[-8.247,-1.929],[1.929,8.247]]){
   q.ctr((a+b)/2,B+.493,-2.072,b-a,1.003,.283,terracotta,'stucco',0,true,true);
   q.gate(a,-2.054,b,-2.054,B+.925,1.418,{pitch:1.25,sill:.044,framing:steel});
  }
  windowWall(q,-1.941,1.941,-2.054,B,2.607,0,'荔园邮件收发室',2.135,0x688584,true,2.389);
  q.ctr(0,B+2.914,-2.067,16.578,1.173,.306,terracotta,'stucco',0,true,true);
  q.sign(-4.409,-1.886,4.409,-1.886,B+2.795,.446,'荔园邮件收发室','#eb6629');
  q.sign(-3.796,-1.887,3.796,-1.887,B+2.461,.159,'LYCHEE HILLS MAIL ROOM','#fc9e65');
  group(k,'LPost',()=>{
  ceilingGrid(q,-7.671,-8.507,7.669,-2.278,F-.242,5,2);
  parcelCounter(q);
  plant(k,q.p(6.72,-3.121),B,1.473);
  });
  spot(q,'荔园邮件收发室',3.923,-3.538,B,-1.78,-5.27,B+1.321,'生活');
  route(q,'平台到邮件收发室',[0,8.831,1.255],[[0,3.46],[0,-2.878],[1.258,-2.916]],B);
 });
}
export function vending(q,x,v,B=1.283,count=2){
 const {k}=q;
 for(let i=0;i<count;i++){
  const u=x+1.207*i;
  q.ctr(u,B+1.002,v,1.176,1.994,.871,ivory,'read',0,true,true);
  q.ctr(u-.142,B+1.186,v+.453,.809,1.174,.042,0x404948,'alum');
  q.ctr(u-.146,B+.386,v+.448,.748,.243,.038,0x4c524c,'read');
  q.ctr(u+.413,B+1.102,v+.451,.179,.483,.047,0x233745,'read');
  q.ctr(u+.413,B+1.208,v+.479,.141,.175,.029,0x5a9591,'read');
  q.sign(u+.343,v+.5,u+.486,v+.5,B+1.209,.043,'取饮料');
  for(let j=0;j<3;j++)q.ctr(u+.413,B+1.011-j*.052,v+.486,.106,.023,.016,0xb6c1bd,'alum');
  q.ctr(u-.15,B+1.797,v+.446,.79,.047,.115,0xfff3ce,'lamp');
  for(let col=0;col<5;col++)for(let row=0;row<4;row++){
   const x=u-.431+col*.143,h=B+.654+row*.27;
   k.cyl(q.p(x,v+.499),h+.111,.047,.204,[0xc75434,0x5587a8,0xd9b864,0x4d8f65][(col+row+i)%4],'read',false,false,'tube');
   k.cyl(q.p(x,v+.499),h+.211,.031,.037,ivory,'read',false,false,'tube');
   q.ctr(x,h,v+.502,.143,.026,.136,0xeff3f2,'read');
  }
  vend(q,u,v,B,i);
  q.ctr(u-.144,B+1.215,v+.569,.788,1.173,.018,0xa3d0d2,'glass');
 }
}
function arcade(q,r){
 const {k}=q,{id,lo,hi,depth}=r,start=r.start??lo,end=r.end??hi;
 const c=id===8?terracotta:id===7?0x8a5048:terracotta;
 group(k,'LArcade',()=>{
  if(id===8){
   q.block(lo,-depth,-8.287,-2.038,-.079,F,c,'stucco',true);
   q.block(8.287,-depth,hi,-2.038,-.079,F,c,'stucco',true);
   q.block(-8.34,-depth,8.335,-9.013,-.079,F,c,'stucco',true);
   q.ctr(0,B-.119,-.867,hi-lo,.22,2.566,0xdbcfc1,'stone',0,false,true);
   q.block(-8.297,-9.122,8.292,-2.016,-.088,B-.085,c,'stucco',true);
   mail(q);
  }else{
   q.block(lo,-depth,hi,-2.083,-.059,F,c,'stucco',true);
   q.block(start,-2.14,end,.382,-.07,B-.03,c,'stucco',true);
   pave(q,start,-2.072,end,.375,B-.018,0xe0d7c7,'apron',3.39);
   if(id===9)q.ctr(start+7.484,B+1.711,-2.054,14.905,3.483,.136,lime,'stucco',0,true,true);
   const sign=id===7?-1:1,edge=id===7?start:end;
   const t=child(q,edge,-.883,sign*PI/2);
   t.stairs(0,2.777,0,.019,2.367,.052,B,{edge:false,count:7});
   for(const s of [-1,1])t.rail(1.171*s,2.777,1.171*s,.019,.064,1.114,{dy:B-.052,dense:true});
   const x=edge-sign*5.429;
   q.stairs(x,3.14,x,.336,3.815,.053,B,{edge:false,count:7});
   for(const s of [-1,1])q.rail(x+s*1.877,3.138,x+s*1.877,.359,.053,1.071,{dy:B-.052,dense:true});
   for(const [a,b]of [[Math.min(edge,x+sign*1.906),Math.max(edge,x+sign*1.906)],[Math.min(x-sign*1.905,sign>0?4.673:-3.984),Math.max(x-sign*1.905,sign>0?4.673:-3.984)]]){
    q.rail(a,.329,b,.329,B,1.081,{color:0x5a625e,dense:true});
   }
   if(id===7){
    vending(q,6.923,-1.386,B,1);
    bed(q,-12.907,1.997,.126,7.628,2.687,{deep:.417,clr:0x507936});
    q.ctr(-13.42,B+2.357,-1.969,5.454,.718,.167,0xce6939,'solid');
    q.sign(-16.063,-1.864,-10.791,-1.864,B+2.363,.462,'志愿服务站');
    bench(q,-4.393,-1.629,B,2.369,PI,'荔园7栋 · 廊下');
    fireplug(q,-6.112,2.762,.919);
   }else{
    vending(q,-8.418,-1.386);
    bench(q,-1.82,-1.619,B,2.362,PI,'荔园9栋 · 廊下');
   }
   route(t,'荔园'+id+'栋南侧楼梯',[0,3.628,.061],[[0,1.67],[0,-1.828],[0,-6.867]],B);
   route(q,'荔园'+id+'栋庭院楼梯',[x,3.771,.075],[[x,.137],[x,-.774]],B);
  }
  const n=id===8?10:9,pitch=(end-start)/n;
  for(let i=0;i<n;i++){
   const u=start+(i+.5)*pitch;
   if(id===8&&Math.abs(u)<9.094)continue;
   const entry=id===8?i===1||i===8:i===1||i===5||i===7;
   if(entry){
    pane(q,u,B+1.212,-1.952,1.751,2.399,{fr:0xb0b7b6,frames:2,lit:false});
    q.ctr(u,B+1.014,-1.838,1.746,.069,.087,0xc4c6c0,'alum');
    q.ctr(u-1.323,B+1.385,-1.893,.504,.687,.144,0xd37d44,'read');
    q.ctr(u-1.323,B+1.386,-1.811,.407,.548,.035,0x334949,'read');
   }else{
    pane(q,u,B+1.599,-1.936,pitch-.69,1.286,{fr:0xbbbdb7,frames:4});
   }
   if(i%3===1)lantern(q,u,F-.48,-.604);
  }
  for(let i=0;i<n+1;i++){
   const u=start+i*pitch;
   q.ctr(u,F-.38,-1.131,.193,.351,2.326,putty,'stucco',0,true);
  }
  q.beam(start,F-.454,-.308,end,F-.454,-.308,.059,0x56595a);
  q.beam(start,F-.497,-.596,end,F-.497,-.596,.053,0x575d5d);
  for(let i=0;i<n;i++){
   const u=start+(i+.5)*pitch;
   awning(q,u,F+.597,.154,pitch-.783,1.119,maroon,.276);
   q.ctr(u,F-.313,-.979,1.291,.091,.162,0xf3e9cc,'lamp');
   if(i%2===1)k.light(q.p(u,-.972),F-.512,8.213,4.994);
  }
  const u=id===8?20.771:id===7?start+1.246:end-1.396;
  banner(q,u,B+1.705,-1.846,''+id);
 });
}
export function northHouses(L){
 const {k}=L;
 for(const r of rows){
  const q=child(L,r.x,r.z,r.a);
  shell(q,r);arcade(q,r);
 }
 group(k,'LNorthTrim',()=>{
  for(const x of [-54.219,24.316])for(let i=0;i<7;i++)tree(L,x,-91.885+7.03*i,.073,7.831+k.rand()*1.046,i%2,.842);
  for(let i=0;i<9;i++)tree(L,-46.344+7.019*i,-97.413,.067,7.513+k.rand()*2.91,i%2,.799);
 });
}
