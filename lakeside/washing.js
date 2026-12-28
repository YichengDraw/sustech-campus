import * as T from 'three';
import {PI,TAU} from '../center/kit.js';
import {frame,texture} from '../gym/frame.js';
import {screen,white,iron,ivory} from './finishes.js';
import {leaflets} from './halls.js';
import {base} from './plans.js';
const dark=0x252c2f,chrome=0xa3aba9,ice=0xd6dfdb;
// Inside the glass the laundry moves in a thin drum. Integrate in the
// stationary frame. Tangential friction entrains the cloth during a spin,
// while gravity lets separate pieces roll and fall during wash and reversal.
function laundryMotion(q,u,b,v){
 const {k}=q,balls=[];
 const rgb=[0xede4ce,0x8ca4b8,0x939e7b,0xb2a388,0xdae5eb,0x627196,0xe0cbb8,0xc0cad4];
 for(let i=0;i<8;i++){
  const x=(i%4-1.5)*.078,y=-.058-(i>>2)*.069,r=.044+(i%3)*.005;
  const pivot=new T.Group();
  pivot.position.fromArray(q.pt(u+x,b+.454+y,v+.449));pivot.rotation.y=q.a;pivot.rotation.order='YXZ';k.getZone().add(pivot);
  const binding=k.bind(pivot,()=>{
   k.primitive('smooth',q.p(u+x,v+.449),b+.454+y,2.12*r,1.76*r,.041,rgb[i],'cloth',q.a);
   k.primitive('smooth',q.p(u+x+.014,v+.465),b+.464+y,1.624*r,.811*r,.016,rgb[i],'cloth',q.a);
  });
  balls.push({pivot,binding,x,y,r,vx:0,vy:0});
 }
 let state=0,omega=0,time=0,remaining=.88;
 function advance(h){
  for(const a of balls){
   a.vy-=9.81*h;
   a.x+=a.vx*h;a.y+=a.vy*h;
   a.vx*=.995;a.vy*=.995;
  }
  for(let rep=0;rep<3;rep++)for(let i=0;i<balls.length;i++){
   const a=balls[i];
   for(let j=0;j<i;j++){
    const z=balls[j],dx=z.x-a.x,dy=z.y-a.y,edge=(a.r+z.r)*.914;
    if(dx*dx+dy*dy>=edge*edge)continue;
    const d=Math.hypot(dx,dy)||1,nx=dx/d,ny=dy/d;
    const push=(edge-d)*.469;
    a.x-=nx*push;z.x+=nx*push;a.y-=ny*push;z.y+=ny*push;
    const normal=(z.vx-a.vx)*nx+(z.vy-a.vy)*ny;
    const impulse=Math.max(0,-normal*.546);
    const slip=((z.vx-a.vx)*ny-(z.vy-a.vy)*nx)*.131;
    const px=impulse*nx-slip*ny,py=impulse*ny+slip*nx;
    a.vx-=px;a.vy-=py;z.vx+=px;z.vy+=py;
   }
   const r=.207-a.r;
   if(a.x*a.x+a.y*a.y<r*r)continue;
   const d=Math.hypot(a.x,a.y),nx=a.x/d,ny=a.y/d;
   a.x=nx*r;a.y=ny*r;
   const impact=Math.max(0,a.vx*nx+a.vy*ny);
   const wall=omega*r-(-a.vx*ny+a.vy*nx);
   const friction=Math.min(1.683*impact,Math.max(-1.683*impact,wall));
   a.vx-=impact*nx*1.105+ny*friction;
   a.vy-=impact*ny*1.105-nx*friction;
  }
 }
 k.action(q.p(u,v+.483),b+.663,()=>state?'停止滚筒':'启动洗衣机',()=>{
  state=1-state;time=0;
  return state?'滚筒开始转动 · 演示 16 秒':'滚筒正在停转';
 },1.94);
 k.updaters.push(dt=>{
  if(!state&&remaining<=0||!dt)return;
  if(state){time+=dt;remaining=2.574;if(time>16)state=0;}else remaining-=dt;
  const goal=state===0?0:time<4?3.104:time<8?-4.652:time<9?0:12.377;
  omega+=(goal-omega)*(1-Math.exp(-dt*2.377));
  const steps=Math.max(1,Math.ceil(dt*140)),h=dt/steps;
  for(let j=0;j<steps;j++)advance(h);
  for(const a of balls){
   a.pivot.position.fromArray(q.pt(u+a.x,b+.454+a.y,v+.449));
   a.pivot.rotation.z+=dt*(a.x*a.vy-a.y*a.vx)/.029;
   a.binding.dirty=true;
  }
 });
}
function washer(q,u,b,v,col,interactive=false,hinged=false){
 const {k}=q;
 q.ctr(u,b+.461,v,.723,.914,.751,col,'alum',0,false,true);
 q.ctr(u,b+.858,v+.384,.673,.103,.031,0xebece9,'alum');
 q.ctr(u+.098,b+.858,v+.404,.233,.082,.018,dark,'read');
 q.ctr(u+.117,b+.86,v+.416,.136,.037,.006,0x7dbfca,'line');
 q.ctr(u-.176,b+.859,v+.403,.218,.066,.018,0xc6c5bb,'alum');
 q.ctr(u-.176,b+.861,v+.414,.147,.013,.01,0x696e69,'solid');
 q.beam(u+.264,b+.861,v+.37,u+.264,b+.861,v+.427,.044,chrome,'steel','round');
 q.ctr(u-.011,b+.077,v+.37,.663,.096,.039,col,'alum');
 q.beam(u,b+.449,v+.375,u,b+.449,v+.423,.233,0x20272a,'alum','disc');
 const leaf=()=>{
 k.primitive('washer',q.p(u,v+.431),b+.452,.541,.541,.516,0x384141,'rubber',q.a);
 k.primitive('washer',q.p(u,v+.439),b+.451,.478,.478,.47,chrome,'steel',q.a);
 q.ctr(u+.246,b+.451,v+.458,.061,.181,.047,chrome,'alum');
 q.beam(u,b+.451,v+.474,u,b+.451,v+.487,.207,0x759099,'glaze','disc');
 };
 if(hinged){
  const axis=new T.Group();
  axis.position.fromArray(q.pt(u-.256,b+.454,v+.447));axis.rotation.y=q.a;k.getZone().add(axis);
  const bound=k.bind(axis,leaf);
  let last=q.a;
  k.updaters.push(()=>{if(axis.rotation.y!==last){last=axis.rotation.y;bound.dirty=true;}});
  k.doors.push({pivot:axis,label:'烘干机观察窗',angle:-1.74,size:[.517,.517,.061],offset:[.256,.001,.012]});
  for(let j=0;j<14;j++){
   const t=j*TAU/14;
   q.beam(u+.144*Math.sin(t),b+.453+.144*Math.cos(t),v+.424,u+.144*Math.sin(t),b+.453+.144*Math.cos(t),v+.429,.007,0x78878a,'steel','tube');
  }
 }else leaf();
 q.sign(u-.286,v+.408,u-.059,v+.408,b+.869,.026,hinged?'烘干专用':'滚筒洗衣','#243a40');
 q.sign(u+.054,v+.421,u+.168,v+.421,b+.861,.033,'0:30','#314442');
 if(interactive)laundryMotion(q,u,b,v);
}
export function washing(q,featured=false){
 const {k,w,d,b}=q;
 k.zone='laundry';
 // Stack two pairs at the left, then the hinged-top units and two
 // grey front-load machines, following the published laundry photograph.
 const v=-d+.614;
 q.ctr(w/2,b+.863,-d+.157,w-.214,1.716,.136,0xdbd3be,'read');
 for(let i=0;i<6;i++){
  const u=.834+i*.857;
  k.shadow(q.p(u,v),b,1.316,1.264,q.a);
  if(i===2||i===3){
   q.ctr(u,b+.521,v,.701,1.042,.748,0xe5e6e1,'alum',0,false,true);
   q.ctr(u,b+1.05,v-.289,.65,.094,.167,0xf0f2ed,'alum');
   q.ctr(u,b+1.103,v-.289,.481,.032,.083,0x4b524f,'read');
   q.ctr(u,b+1.047,v+.059,.538,.021,.39,0x5b7379,'glaze');
   q.ctr(u,b+1.073,v+.213,.308,.036,.042,chrome,'alum');
   continue;
  }
  washer(q,u,b+.008,v,i>3?chrome:ice,i===0);
  if(i<2)washer(q,u,b+.931,v,0xeeeae1,false,featured&&i===0);
 }
 for(const i of [0,1]){
  const x=1.205+3.376*i;
  k.primitive('bucket',q.p(x,v+1.181-i*.16),b+.018,.383,.349,.383,i?0x9dc765:0x4e77b1,'read',q.a);
  q.beam(x-.183,b+.34,v+1.168-i*.16,x-.183,b+.409,v+1.043-i*.16,.008,chrome);
  k.shadow(q.p(x,v+1.181-i*.16),b,.884,.906);
 }
 for(const y of [1.464,1.581])q.ctr(3.643,y,-d+.317,3.974,.043,.093,0xe4e1d3,'alum');
 q.ctr(1.859,3.667,-d+.452,3.281,.144,.146,0xcfcfbb,'solid');
 q.ctr(3.526,3.582,-d+.331,.058,.751,.092,chrome,'alum');
 q.ctr(3.104,3.947,v+1.173,1.244,.125,.953,0xb5b5ae,'alum');
 for(let j=0;j<6;j++)q.ctr(3.084,3.874,v+.888+.111*j,.981,.044,.03,0x595b5a,'alum');
 if(featured){
  for(const x of [2.423,3.283,4.138,4.995]){
   q.ctr(x,b+1.547,-d+.31,.182,.169,.066,0xe4e4dd,'read');
   q.ctr(x,b+1.576,-d+.348,.041,.029,.014,0x73837e,'read');
   q.beam(x,b+1.562,-d+.355,x+.071,b+.881,-d+.354,.016,0x53605c,'rubber');
  }
  for(const y of [.643,1.186,1.724])q.ctr(3.493,b+y,-d+.229,4.514,.009,.006,0x8b8b80,'solid');
  q.ctr(w-.118,1.994,-4.748,.026,2.242,2.009,0xacafa9,'solid');
  for(let j=0;j<3;j++){
   q.ctr(w-.14,1.989,-5.363+j*.617,.021,2.096,.563,0x8eb5c3,'glaze');
   q.ctr(w-.158,1.99,-5.672+j*.617,.074,2.211,.047,0x253038,'alum');
  }
  for(const y of [.942,2.158,3.074])q.ctr(w-.166,y,-4.748,.082,.063,2.103,0x28373d,'alum');
  q.ctr(w-.18,.886,-4.748,.207,.089,2.091,0xc5bba8,'solid');
 }
 const s=frame(k,q.p(.164,-d*.436),q.a+PI/2);
 s.ctr(0,1.627,0,2.581,1.336,.063,0xadbea5,'solid');
 leaflets(s,0,.039,1.608,4,1,.896,1);
 q.ctr(1.676,b+.807,-1.476,2.691,.064,.782,0xccc5b1,'desk',0,false,true);
 for(const x of [.475,2.924])for(const z of [-1.78,-1.178])q.ctr(x,b+.387,z,.044,.769,.044,0x535c56,'alum');
 q.ctr(1.734,b+.947,-1.462,.992,.162,.467,0xd3e3e1,'cloth');
 q.ctr(1.707,b+1.131,-1.462,.969,.199,.489,0x9c9f88,'cloth');
 if(featured)q.spawn('湖畔 · 自助洗衣房',3.821,-2.068,b,2.109,-5.386,1.136);
}
export function payPoint(q,x,z){
 const {k}=q;k.zone='amenity';
 q.ctr(x,base+1.013,z,1.113,2.026,.852,0xeee7dc,'alum',0,true,true);
 q.ctr(x+.118,1.359,z+.435,.746,1.249,.053,0x2b4444,'alum');
 q.ctr(x-.389,1.311,z+.449,.24,.606,.081,0x384046,'read');
 q.ctr(x-.39,1.484,z+.501,.188,.173,.052,0x73989c,'line');
 q.ctr(x,.498,z+.451,.836,.266,.047,0x2a353d,'rubber');
 for(let i=0;i<8;i++)for(let j=0;j<4;j++){
  const u=x+.118+(i-3.5)*.084,y=.939+j*.288;
  q.posts(u,z+.481,y-.109,y+.088,.034,[0x598595,0xd09e54,0x568378,0xb45746,0xb4cccc][(i+j)%5],false);
  q.posts(u,z+.481,y+.085,y+.119,.014,0xf5eee4,false);
  q.posts(u,z+.481,y-.034,y+.02,.036,0xddddce,false);
 }
 q.ctr(x+.121,1.399,z+.533,.766,1.186,.023,0xb5c8c8,'glass');
}
