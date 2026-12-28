import {planting,garden,vines,island} from './planting.js';
import * as T from 'three';
import {frame,surface,texture} from '../gym/frame.js';
import {PI,TAU,at,shift,distance,yaw,p3,seedRand,edgeLoop} from '../center/kit.js';
import {table,plant} from '../center/furniture.js';
import {column,steps,rail} from '../center/parts.js';
import {base,deck,level} from './plans.js';
import {balustrade,ivory,render,iron,white,clay} from './finishes.js';
// West (street) and east (water) edges. Four pavilions are joined
// by open loggias on the ground floor. Above them is one planted walk.
export const edgeW=[
 [-108.855,-213.227],[-109.975,-249.797],[-109.677,-262.621],[-109.636,-291.627],
 [-116.555,-305.504],[-120.235,-313.489],[-113.728,-344.432],[-124.55,-357.41],
 [-109.996,-366.893],[-76.165,-381.988]
];
export const edgeE=[
 [-100.179,-213.604],[-96.961,-249.797],[-97.156,-262.61],[-97.115,-291.616],
 [-104.301,-305.615],[-106.686,-311.551],[-101.052,-342.494],[-110.17,-353.37],
 [-105.226,-356.98],[-71.076,-372.508]
];
export const shore=edgeW.concat([...edgeE].reverse());
export const bridges=[
 {id:1,origin:[57.8,10.35],turn:0,width:3.92,edge:0},
 {id:2,origin:[38.88,8.18],turn:0,width:3.251,edge:2},
 {id:3,origin:[78.8,18.65],turn:0,width:3.88,edge:5},
 {id:4,origin:[46.78,15.55],turn:-PI/2+.14312,width:2.61,edge:8}
];
export function span(b,p){
 const c=p.origin,rot=p.angle;
 const a=shift(c,rot,...b.origin),angle=rot+b.turn;
 const start=edgeW[b.edge],end=edgeW[b.edge+1],r=yaw(start,end);
 const local=shift([0,0],-r,a[0]-start[0],a[1]-start[1]);
 const len=-local[1]/Math.sin(r-angle);
 const target=shift(a,angle,len,0),u=distance(start,target);
 const slope=-Math.cos(r-angle)/Math.sin(r-angle);
 return {a,angle,target,len,u,slope};
}
function decking(c,w,h){
 const r=seedRand(1737);
 c.fillStyle='#994d44';c.fillRect(0,0,w,h);
 for(let i=0;i<29;i++){
  const a=h*i/29,b=h*(i+1)/29;
  const v=(r()-.45)*27;
  c.fillStyle='rgb('+(165+v)+','+(87+v*.94)+','+(72+v*.88)+')';c.fillRect(0,a,w,b-a);
  c.fillStyle='rgba(81,36,28,.74)';c.fillRect(0,a,w,1.8);
  c.fillStyle='rgba(255,174,126,.64)';c.fillRect(0,a+2,w,1.2);
  for(let j=0;j<33;j++){
   c.fillStyle='rgba(73,35,23,'+r()*.111+')';c.fillRect(r()*w,a+(b-a)*r(),69+r()*342,.86);
  }
  for(let j=0;j<4;j++){
   const p=18+j*w*.25;
   c.beginPath();c.arc(p,a+8,2.42,0,TAU);c.fillStyle='#623e31';c.fill();
  }
  c.fillStyle='rgba(90,45,42,.63)';c.fillRect(22+w*.25*Math.floor(r()*4),a,1.73,b-a);
 }
}
function bridge(k,data,p){
 const S=span(data,p),{a,angle,target,len,slope}=S;
 const q=frame(k,a,angle),w=data.width/2;const start=-.024;
 const end=v=>len+slope*v+.064;
 const A=q.p(start,-w),B=q.p(end(-w),-w),C=q.p(end(w),w),D=q.p(start,w);
 k.zone='deck';
 k.slab([A,B,C,D],deck,.37,0xf6e9cd,'decking',[],{edge:ivory,under:white,uv:.243});
 const middle=(len+start)/2;
 for(const side of [-1,1]){
  const v=(w-.099)*side;
  const E=end(v),L=E-start;
  for(let i=0;i<3;i++)q.ctr((E+start)/2,deck-.474-i*.126,v-side*i*.11,L,.168,.315-i*.043,ivory,'solid',0,true);
  for(const t of [.82,Math.max(2.04,E-.717)])column(k,q.p(t,v),base,deck-.378,.193);
  if(data.id===1){
   // The first pergola has a continuous pale fascia and suspended
   // rectangular shades. These are reflectors only. Use the two
   // original fixtures below and the single existing walkway emitter.
   q.ctr(E/2,deck-.153,v+side*.179,E-.043,.721,.162,0xe7e4da,'stucco',0,true);
   q.ctr(E/2,deck-.523,v+side*.187,E-.021,.027,.124,0x838580,'alum');
   q.ctr(E/2,deck+.215,v+side*.178,E-.03,.032,.237,0xedeae1,'solid');
   for(const t of [.82,Math.max(2.04,E-.717)]){
    for(let n=0;n<3;n++)q.ctr(t,deck-.638-n*.154,v,.847-.156*n,.166,.75-n*.13,0xdfdfd4,'stucco',0,true);
   }
   const b=v-side*.139;
   for(let j=0;j<8;j++){
    const x=(j+.643)*E/8.28,y=deck+1.802+.12*Math.cos(j*2.36),h=.48+j%3*.093;
    q.ctr(x,(deck+2.829+y+h/2)/2,b,.013,deck+2.829-y-h/2,.013,0x312d28,'alum');
    q.ctr(x,y,b,.176,h,.157,0xf5efdc,'solid',0,true);
    for(let s of [-1,1])q.ctr(x,y+h*.5*s,b,.19,.026,.171,0x433422,'alum');
    for(let s of [-1,1])q.ctr(x+.08*s,y,b+side*.078,.012,h,.014,0x746245,'brushed');
   }
  }
  const first=1.02;
  balustrade(k,q.p(start,v),q.p(E,v),deck,1.174,{color:0x59392a});
  const n=Math.max(3,Math.ceil(L/2.184));
  for(let j=0;j<=n;j++)q.ctr(start+L*j/n,deck+1.434,v,.108,2.866,.127,0x78513a,'wood');
  q.ctr((E+start)/2,deck+2.754,v,L,.211,.143,0x674335,'wood');
  if(w>1.5)garden(k,q.p(.262,v),q.p(E-.221,v),deck,-side*.204,{width:.365,height:.207,railHere:false,shade:0x406b2c,bloom:false});
 }
 for(let u=.23;u<len-.21;u+=.526){
  q.ctr(u,deck+2.888,0,.086,.165,2*w+.512,0x674531,'wood',0,true);
 }
 for(const t of [.27,.73])q.posts(t*len,0,deck-.464,deck-.369,.113,0xfbfbef,false);
 k.light(q.p(middle,0),deck-.605,9.36,7.49);
 vines(q,.428,len-.161,w-.125);
 if(data.id===1)drapes(q,end(w),w);
 return S;
}
// Keep the original planting beds. On the first bridge only, the April
// panorama shows vines spilling over the south edge and the eastern post.
// Folded leaves along stems give a silhouette in backlight from the lake.
function drapes(q,length,w){
 const {k}=q;
 const rnd=seedRand(204568),root=deck+2.904;
 const bud=(x,y,z,turn,size,slope,exposure)=>{
  const tx=Math.cos(turn),tz=Math.sin(turn);
  const reach=Math.sqrt(1.-slope*slope);
  const base=q.pt(x,y,z);
  const spot=(p,n,h)=>q.pt(x+size*(tx*reach*p-tz*n),y+size*(slope*p+h),z+size*(tz*reach*p+tx*n));
  const tip=spot(1,0,-.104);
  const tone=new T.Color(rnd()>.81?0x6a813b:rnd()>.54?0x4d722d:0x405f2a).multiplyScalar((.59+rnd()*.55)*exposure);
  for(let s of [-1,1]){
   const a=spot(.241,.331*s,.067),b=spot(.603,.292*s,.078);
   k.face(s>0?[base,a,b,tip]:[base,tip,b,a],tone,'leaf');
   tone.multiplyScalar(1.157);
  }
 };
 function vine(x,y,z,drift,drop,out,m,kind){
  const len=Math.hypot(drift,drop,out);
  const n=Math.max(4,Math.ceil(len/.108));
  let prev;
  const phase=rnd()*6.28;
  for(let i=0;i<=n;i++){
   const u=i/n,ph=u*6.65+phase;
   const X=x+drift*u+.063*u*Math.cos(ph);
   const Y=y-drop*u+.12*Math.sin(u*3.14)*Math.cos(ph*.5);
   const Z=z+out*u+.046*u*Math.sin(ph);
   const radius=.013-.008*u;
   const a=q.pt(X-radius,Y,Z),b=q.pt(X+radius,Y,Z);
   if(prev)k.face([prev[0],a,b,prev[1]],0x554523,'leaf');
   prev=[a,b];
   for(let j=0;j<m;j++){
    const theta=2.398*i+j*2.575+phase;
    const slope=-.67+rnd()*.966;
    bud(X,Y,Z,theta,(.087+.128*rnd())*(1.-.32*u),slope,kind*(.95+.127*Math.cos(ph)));
   }
  }
 }
 // A shallower border avoids dropping foliage into the clear walkway.
 for(let j=0;j<28;j++){
  const u=(j+.45)/28;
  const x=.045+u*(length-.209);
  const shell=.835+Math.sin(7.27*u)*.218;
  vine(x,root,w-.059,(rnd()-.43)*.307,.259+rnd()*.56,.19+rnd()*.172,3,shell);
  vine(x,deck+.427,w-.011,(rnd()-.41)*.311,.109+rnd()*.213,.173+rnd()*.190,3,.544);
  if(j%4===1)vine(x,deck+.436,w-.025,(rnd()-.5)*.277,-.394-rnd()*.416,.143,3,.636);
 }
 for(let i=0;i<8;i++){
  const u=i/7,r=(u-.5)*.411;
  const x=length-.851+.355*u;
  vine(x,root,w-.095,.517+.6*u,1.982+rnd()*.883,.246+.585*u,2,.817);
  vine(x+.377,deck+.653,w-.24,.369+u*.486,.868+u*.757,.724+r,3,.799);
  vine(.163+r,root,w-.026,.137+r*.8,1.371+1.198*rnd(),.258+u*.089,2,.532);
 }
 for(let i=0;i<12;i++){
  const u=i/12;
  vine(length-.426+u*.715,root+.088,w-.132,.152+.432*u,.311-rnd()*.573,.287+rnd()*.339,3,1.016);
 }
}
function slatted(k,a,b,depth){
 const L=distance(a,b),q=frame(k,a,yaw(a,b)),y=deck;
 k.zone='deck';
 for(let i=0;i<8;i++)q.ctr(L/2,y-.468-i*.059,.086,L-.142,.036,.13,0x777871,'alum');
 const cols=Math.max(3,Math.round(L/3.688));
 for(let j=0;j<=cols;j++){
  const x=.227+(L-.454)*j/cols;q.posts(x,.19,base,y-.411,.189,white);
  q.ctr(x,y-.659,.09,.075,.656,.129,ivory,'solid');
 }
 for(let u=.22;u<L-.09;u+=.259)if(a!==edgeW[1]||u>4.33){
  const run=Math.min(depth*.86,a===edgeW[6]?7.867:a===edgeW[7]?8.736:depth*.82);
  q.ctr(u,y-.531,.177+run*.5,.056,.304,run,0x96978d,'alum');
 }
}
export function exteriorStairs(k){
 k.zone='deck';
 const [a,b]=[edgeW[9],edgeE[9]],q=frame(k,a,yaw(a,b));
 const start=-6.128,end=2.225,z=-1.19,w=2.17;
 q.stairs(start,z,end,z,w,.049,deck,{count:28,stone:0xa8a9a3,glass:true,depth:.268});
 q.deck(end,-2.306,end+2.425,.073,deck,ivory,'decking',.29);
 for(const p of [[end,-2.24,end+2.415,-2.24],[end+2.414,-2.24,end+2.414,.021]]){
  q.rail(...p,deck,1.134,{color:0x484b48,glass:true});
 }
 q.posts(end+2.078,-2.002,base,deck-.251,.136,0x373c3c);
 q.posts(end+.38,-2.002,base,deck-.251,.136,0x373c3c);
 q.ctr(end+1.214,deck-.342,-2.133,2.426,.282,.166,0x424744,'steel');
 balustrade(k,a,q.p(end,0),deck);
 balustrade(k,q.p(end+2.426,0),b,deck);
 q.spawn('湖畔 · 花园入口',start-1.71,z,.04,end,z,deck+.13);
}
const stairX=-105.94,turnX=-101.784,landX=-100.312,stairZ=-250.073;
export function stairsHole(){const x=stairX,a=stairZ,b=stairZ-3.611;
 return [[x,a],[x,b],[landX,b],[landX,a]];
}
function southStair(k){
 const f=frame(k,[stairX,stairZ],0),b=.054,h=(b+deck)/2,L=turnX-stairX;
 const w=1.689;
 const one=-.941,two=-2.653;
 f.stairs(0,one,L,one,w,b,h,{count:14,stone:0xeceae0,glass:true,depth:.249});
 f.deck(L,-3.595,landX-stairX,-.029,h,0xe7e7dc,'tile',.224,[],{cast:false});
 f.stairs(L,two,0,two,w,h,deck,{count:14,stone:0xeceae0,glass:true,depth:.249});
 const h1=landX-stairX;
 for(const p of [[0,0,h1,0],[h1,0,h1,-3.611],[h1,-3.611,0,-3.611],[0,0,0,-1.801]])f.rail(...p,deck,1.096,{glass:true,color:0x8d9596});
 f.rail(h1,-3.57,h1,-.06,h,1.068,{glass:true,color:0x8e9796});
 f.rail(L,-3.558,h1,-3.558,h,1.062,{glass:true,color:0x8e9796});
 f.spawn('湖畔 · 临水走廊',-1.653,-5.641,b,6.92,-6.63,1.42);
}
function terraceFurniture(k){
 k.zone='lounge';
 const items=[[-108.31,-305.077,1.812],[-109.739,-310.121,1.708],[-103.6,-218.14,.167],[-102.4,-238.42,.17],[-103.1,-243.36,.047],[-103.26,-270.13,.311],[-104.21,-284.96,-.264],[-110.14,-319.74,-.2],[-108.23,-327.55,-.249],[-108.49,-338.85,-.243],[-102.13,-363.738,.44],[-87.17,-372.56,.42]];
 for(const [x,z,a]of items)table(k,[x,z],deck,a,2,{width:1.642,depth:.913,props:.142,lamps:false,color:0xb46e49,material:'wood',frame:0x3f403c,chairColor:0x554a41,label:'在花园看湖'});
 for(const [i,a,b]of [[1,.11,.681],[3,.142,.758],[4,.16,.865],[6,.083,.91]]){
  for(const t of [a,b]){
   const p=at(edgeE[i],edgeE[i+1],t,-1.332);
   k.cyl(p,deck+1.343,.048,2.687,0x494641,'alum',false,true);
   k.cyl(p,deck+2.742,.152,.232,0xfff2cc,'lamp');k.cyl(p,deck+2.884,.237,.074,0x474742,'alum');
   k.light(p,deck+2.668,10.57,7.01,0xffce9e);
  }
 }
 k.spawn('湖畔 · 空中花园',[-114.284,-307.875],deck,[-84.18,-318.229],3.68);
 k.spawn('湖畔 · 阅湖长廊',[-104.558,-231.62],deck,[-105.41,-266.338],deck+1.428);
}
export function promenade(k){
 k.mm.decking=new T.MeshStandardMaterial({roughness:.691,metalness:.018,map:texture(1024,1024,decking),side:T.DoubleSide});
 planting(k);
 k.zone='deck';
 k.slab(shore,deck,.392,0xe9d3b7,'decking',[stairsHole()],{edge:0xeee7d8,under:0xe6dfd2,uv:.243});
 k.slab(shore,.054,.207,0xf6e2cc,'decking',[],{edge:0x82807a,cast:false,uv:.233});
 for(let i=0;i<edgeW.length-1;i++){
  const a=edgeW[i],b=edgeW[i+1],A=edgeE[i],B=edgeE[i+1],L=distance(a,b);
  garden(k,B,A,deck,.364,{bloom:i%2===0});
  const link=bridges.find(q=>q.edge===i);
  if(!link){
   garden(k,a,b,deck,.35,{bloom:false});
   if(i!==4)slatted(k,a,b,distance(a,A));
   if(i===4)slatted(k,a,b,10.65);
   continue;
  }
  const S=bridge(k,link,plansRef[link.id-1]);
  const half=link.width*Math.sqrt(1+S.slope*S.slope)/2;
  if(S.u>half+.1)garden(k,a,at(a,b,(S.u-half)/L),deck,.345,{bloom:false});
  if(S.u+half<L-.1)garden(k,at(a,b,(S.u+half)/L),b,deck,.345,{bloom:false});
 }
 garden(k,edgeE[0],edgeW[0],deck,.333);
 for(const [path,i,lo,hi,d] of [[edgeE,6,.132,.811,-1],[edgeW,7,.144,.486,1],[edgeE,3,.115,.459,-1],[edgeE,3,.631,.949,-1],[edgeE,5,.029,.197,-1]]){
  const atEdge=(t,depth)=>at(path[i],path[i+1],t,d*depth);
  island(k,[atEdge(lo,.729),atEdge((lo+hi)*.5,i===3&&lo>.6?2.51:3.061),atEdge(hi,.693),atEdge((lo+hi)*.5,1.104)]);
 }
 southStair(k);exteriorStairs(k);terraceFurniture(k);k.zone='struct';
}
import {plans as plansRef} from './plans.js';
