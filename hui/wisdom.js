import * as T from 'three';
import {PI,TAU,at,p3,distance,yaw} from '../center/kit.js';
import {frame} from '../gym/frame.js';

import {parking} from '../lakeside/parking.js';
import {sheet} from './finishes.js';
import {route} from './body.js';
import {windowBay} from './exterior.js';
import {clippedRow} from '../src/pruned.js';
import {car} from './fleet.js';
import {pave,blendPaving,stripe,arrow,drain,stalls,bed,lamp,tree,ballplant,topiary,vending,mark,yellow,road,paving,edge} from './street.js';
const render=0xe5e6e3,asphalt=0x7a8185;
function signs(q,x,z,b,kind=0,r=0){
 const {k}=q,f=frame(k,q.p(x,z),q.a+r);
 k.zone='lanterns';
 k.cyl(f.p(0,0),b+1.19,.031,2.38,0xa7afa9,'trim',false,true);
 f.ctr(0,b+2.083,.051,.57,.767,.043,kind?0x285778:0xe9eae1,'trim');
 if(kind){
  f.sign(-.229,.078,.229,.078,b+2.202,.152,'出口 →');
  f.sign(-.191,.078,.191,.078,b+2.048,.081,'EXIT');
  f.sign(-.249,.078,.249,.078,b+1.889,.073,'单向通行');
 }else{
  f.sign(-.237,.078,.237,.078,b+2.246,.254,'⑮','#ab3629');
  f.sign(-.215,.078,.215,.078,b+2.032,.103,'多路口','#1e292c');
  f.sign(-.224,.078,.224,.078,b+1.916,.103,'减速慢行','#1e292c');
 }
}
function fence(f){
 const {k,w,d,street:b}=f,r=f.key==='H1',z=-d-(r?1.531:2.624);
 const pad=b+.018;
 const t=r?2.22:.592;
 k.zone='aprons';
 pave(f,-w-.19,z,w+.929,-d+.092,pad,'slabs',0xb3b9b8,{u:.323,t,hit:true});
 f.ctr(.318,pad-.047,z,2*w+1.19,.242,.264,0x9ca299,'render');
 k.zone='pickets';
 for(let y of [.158,.681])f.ctr(.314,pad+y,z+.086,2*w+.98,.061,.046,render,'trim');
 const count=Math.round((2*w+1)/.152);
 for(let i=0;i<count;i++){
  let x=-w-.146+i*(2*w+.955)/count;
  f.ctr(x,pad+.477,z+.094,.044,.844,.032,render,'trim');
 }
 for(let j=0;j<=24;j++)f.ctr(-w-.189+j*(2*w+.941)/24,pad+.462,z+.117,.077,.924,.076,render,'trim');
 k.barrier(f.p(-w-.12,z+.071),f.p(w+.812,z+.071),pad,.897,.172);
 const n=Math.round((2*w-.57)/1.183);
 for(let j=0;j<n;j++){
  const x=(j+.482)*(2*w-.57)/n-w+.137;
  f.ctr(x,pad+.696,z-.111,.949,.277,.296,0x953e37,'render');
  f.ctr(x,pad+.819,z-.118,.981,.061,.318,0xa04a32,'render');
  f.ctr(x,pad+.849,z-.121,.889,.007,.239,0x6c5947,'render');
  for(let v of [-1,1]){
   const p=f.p(x+v*.189,z-.131);
   const h=.36+.351*k.rand();
   // Loose tips along the planter rather than a pair of columnar shrubs.
   const phi=(j+1)*183.493+v*29.17;
   for(let b=0;b<7;b++){
     const a=phi+b*2.39996,r=.073+.153*(1+Math.cos(41.53*b+phi))*.5;
     let X=x+v*.186+r*Math.cos(a),Z=z-.114+.64*r*Math.sin(a),g=h*(.64+.33*Math.cos(phi+b*7.37));
     const tip=pad+.867+g;
     f.beam(x+v*.192,pad+.854,z-.12,X,tip,Z,.0041,0x6a6741,'leaf');
     for(let i=1;i<=6;i++){
       const w=i*.145+.078,u=X+(1-w)*(x+v*.192-X),d=Z+(1-w)*(z-.12-Z);
       const y=tip-g*(1-w),eta=phi+b+i*2.399,cos=Math.cos(eta),sin=Math.sin(eta),l=.098+.031*Math.sin(i*2.29+a);
       const e=.342*l;
       k.face([f.pt(u,y,d),f.pt(u+cos*l*.52+sin*e,y+e,d+sin*l*.52-cos*e),
         f.pt(u+cos*l,y+.022+.029*Math.sin(i+a),d+sin*l),f.pt(u+cos*l*.51-sin*e,y+e*.6,d+sin*l*.51+cos*e)],
         Math.cos(eta*23)>.12?0x61793b:Math.sin(eta)>.435?0x799248:0x405d29,'leaf')
     }
   }
   const vivid=0xf5a3a5;
   for(let j=0;j<3;j++){
    const dx=x+v*.167+.093*Math.sin(j*1.29+x),z0=z-.122+.058*Math.sin(1.215*j);
    const y=pad+.886+h*(.641+.308*Math.cos(j+x-v));
    f.beam(x+v*.139,pad+.852,z-.14,dx,y,z0,.0051,0x526438,'leaf');
    if(Math.sin(24.22*x-j)+v*.21<.135)k.primitive('globe',f.p(dx,z0),y,.046,.039,.041,j===2?vivid:0xc2495d,'leaf',f.a);
   }
   if(k.rand()<.526)for(let j=0;j<3;j++)k.primitive('globe',f.p(x+v*.212+.116*Math.cos(j*2),z-.15-.092*Math.sin(j*2)),pad+.877+.671*h,.032,.046,.033,0xd34149,'leaf',f.a);
  }
 }
 // The drainage kerb stays below the fence, along the lower road.
 if(r){
  k.zone='aprons';
  for(let j=0;j<27;j++){
   const x=(j+.5)*(2*w+.82)/27-w-.12;
   const p=f.p(x,z-.151),g=k.H?k.H(...p)-k.ground:b-.942;
   const y=Math.min(pad-.11,g+.077);
   f.ctr(x,(pad+y)/2,z-.162,(2*w+.82)/27-.014,pad-y,.096,k.blend(0x8d8a7d,.221),'render');
   for(let t=0;t<3;t++)f.ctr(x,y+(t+.64)*(pad-y)/3,z-.217,(2*w+.82)/27-.018,.016,.012,0x6e7166,'render');
  }
 }
}
function lane(f,other){
 const {k,w,d,number,key,street}=f,s=number<3?1:-1;
 const b=street-.004+.00032*number;
 const [r0,bc]=f.uv(other.origin),limit=bc-s*other.d;
 const left=s*d;
 const x0=-w-3.027,x1=w+3.502;
 const e=limit-s*1.152;
 const striped=s*(d+.281),dp=striped+s*4.697;
 pave(f,x0,left,x1,limit,b,'tar',asphalt);
 const w0=number===2?17:18;
 const unit=number===2?2.536:2.524;
 if(key==='H5'){
  pave(f,17.355,left-.758,26.622,left,b+.037,'slabs',0xcdcfcd,{u:.496,t:.075});
  stripe(f,17.401,left-.918,26.671,left-.918,b,.093,yellow);
  // On this side of the alley the vehicles back out towards the south.
  const shades=[0x596571,0x192332,0x5b4d48,0xe2e4e5,0x30424d,0x4f4f51,0x434748,0xcbd4d4,0x243139,0xd8dada,0xc1c5c9];
  for(let i=0;i<=11;i++){
   const x=i*3.997-24.4,shift=3.454;
   stripe(f,x,striped,x+shift,dp,b,.091,mark)
   stripe(f,x+shift-(i?.442:.024),dp,x+shift+(i<11?.45:.033),dp,b,.095,mark)
   if(i===11||i===2||i===6)continue
   car(f,x+shift*.5+1.96,(striped+dp)*.5-.082*Math.cos(i),PI-.867+.063*Math.sin(i*1.67),b,693+i,{finish:shades[i],body:[0,3,8,9].includes(i)?'suv':'sedan'})
  }
 }else stalls(f,-unit*w0/2,striped,dp,w0,unit,b,number*1017,{skip:[number===6?4:1,7,number===1?12:10,16]});
 const red=dp+s*.682,g=e-s*.177;
 stripe(f,-w+.926,g,w-.43,g,b,.111,yellow);
 stripe(f,-w+2.3,red,w-2.3,red,b,.111,yellow,3.898);
 const axis=(g+red)/2;
 for(let x of [-w+3.326,.186,w-(key==='H5'?6.87:3.207)])arrow(f,x,axis,b,s,.894);
 for(let x of [-11.947,17.79])drain(f,x,axis+s*.725,b);
 const z0=limit-s*.517;
 const stop=key==='H2'?-4.769:-24.434;
 const head=Math.max(stop,r0-other.w+4.67);
 const walks=key==='H1'?[r0-4.5*(other.w-3.508)/7,r0+5.5*(other.w-3.508)/7]:[];
 let start=head;
 for(const u of walks){
  bed(f,start,u-1.02,z0,b,.978,{h:.431});start=u+1.021;
  pave(f,u-1.032,limit,u+1.032,e,b+.011,'slabs',0xc3c7c1);
 }
 if(key==='H5'){
  bed(f,start,25.291,z0,b,.978,{h:0});
  clippedRow(k,(u,v,h)=>f.pt(start+u,b+.101+h,z0+v),25.274-start,.988,(u,v)=>.292+.018*Math.sin(u*1.46),3172,0x97ac5a);
  k.solidBox(f.p((start+25.29)/2,z0),b+.177,25.29-start,.324,.777,f.a);
  for(let x=head+2.298,i=0;x<24.8;x+=3.551,i++)if(Math.abs(x-20.04)>1.32)
   topiary(f,x,z0,b+.284,.456+.049*(i%2),519+i,0x6c3643);
  pave(f,19.182,z0+.593,21.964,z0+1.251,b+.003,'tar',0x666b71);
  drain(f,20.328,z0+.915,b+.005,.249);
 }else{
  bed(f,start,23.723,z0,b,.978,{h:.431});
  for(let x=head+2.4,i=0;x<22.9;x+=3.284,i++)if(i%3!==1&&!walks.some(u=>Math.abs(u-x)<1.6))ballplant(f,x,z0,b,.461+(i%2)*.073,s>0?0x477633:0x6c3845);
 }
 for(let x=head+1.26;x<23.14;x+=18.1)if(!walks.some(u=>Math.abs(u-x)<1.1))lamp(f,x,z0+s*.171,b);
 for(let x of [-w+2,w-2])pave(f,x-1.433,s*(d-.047),x+1.433,s*(d+2.49),b+.012,'slabs',0xc3c6c2,{u:.48});
 if(number<3||number>4)vending(f,-w+5.12,s*(d+.496),b,s<0?PI:0);
 const u=s>0?w-3.12:-w+3.12,v=s>0?-w+2.91:w-2.91;
 route(f,f.name+' · 停车巷',[u,axis,b],[[v,axis]],b);
 if(key==='H1')f.spawn('慧园 · 材料系西巷',-21.78,axis,b,17,axis+.34,b+6.661);
 if(key==='H6')f.spawn('慧园 · 西区单行道',19.521,axis,b,-14.5,axis,b+5.791);
}
function crossing(a,c,e){
 const {k,street:y,w}=a;
 const b=y+.006;
 // Wide passage between blocks 1 and 2. The northern row is set back
 // farther than numbers 3–6, leaving a small lay-by next to the junction.
 pave(a,-66.67,-10.91,-w+.04,21.27,b,'tar',asphalt,{t:.256,hit:true});
 stripe(a,-65.398,19.819,-33.364,19.819,b,.11,yellow);
 stripe(a,-63.222,15.721,-38.012,15.721,b,.115,yellow,4.06);
 arrow(a,-47.743,17.819,b,1);
 let q=frame(k,a.p(-29.88,.438),a.a+PI*.5);
 stalls(q,2.46,-.299,-5.196,3,2.428,b,274,{skip:[1]});
 stalls(q,-9.447,-.273,-5.185,3,2.464,b,344);
 q=frame(k,a.p(-66.56,.278),a.a+PI*.5);
 stalls(q,-11.622,.2,5.193,4,2.494,b,322,{skip:[3]});
 stalls(q,2.188,.183,5.237,3,2.526,b,188);
 for(let z of [-8.031,1.66,10.815])tree(a,-47.238,z,b,5.593+z*.038,z>0?2:0,.828);
 bed(a,-51.904,-43.041,10.914,b,3.661,{h:.372});
 bed(a,-51.941,-43.018,-7.983,b,3.623,{h:.345});
 bed(a,-51.212,-43.614,1.636,b,3.547,{h:.406});
 for(let z of [-8,10.96])lamp(a,-51.019,z,b);
 stripe(a,-66.48,-10.525,-29.631,-10.525,b,.12,yellow);
 a.wall(-66.64,-10.829,-29.581,-10.829,b-.087,b+.174,.186,0x90928b,'render',false,true);
 for(let x of [-65.708,-56.3,-46.91,-37.435,-30.406])tree(a,x,-10.151,b+.081,7.59,2,.87);
 route(a,'慧园 · 1 栋到 2 栋',[-28.366,0,a.b],[[-35.34,.026],[-38,4.49],[-57.831,4.47],[-58,0],[-67.913,0]],a.b);
 route(a,'慧园 · 1 栋西巷到 2 栋',[-27.16,18.412,b],[[-37.432,17.516],[-63.04,17.396],[-75.823,18.693]],y);
 signs(a,-56.793,20.129,b,0,-PI/2);
 signs(a,-51.186,20.165,b,1,PI/2);
 a.spawn('慧园 · 内院交叉口',-61.8,17.942,b,-26.331,17.648,b+5.61);
 // The transverse lane serves all six gable entries.
 for(let f of [c,e]){
  let n=f.key==='H3',start=n?-41.04:-38.332;
  const v=n?19.951:12.992,k=f.k;
  pave(f,start,-19.6,-f.w+.216,v,b+.004,'tar',asphalt);
  const side=n?4.396:3.123;
  stripe(f,-f.w-side,-v+.388,-f.w-side,v-.414,b+.004,.093,yellow,3.933);
  for(let x of [start+.011,-f.w-.012]){
   const t=x>-34?-1:1;
   for(let z of [-7.163,7.21]){
    const r=frame(k,f.p(x,z),f.a+PI*.5);
    bed(r,-3.61,3.714,t*.674,b+.004,1.212,{h:.43});
    if(n||x>-34.0)tree(r,.5,t*.674,b+.103,5.183,1,.89);
   }
  }
  route(f,f.name+' · 横巷',[-f.w-side,-15.356,b], [[-f.w-side,v-2.46]],b);
 }
 parking(c,-39.768,6.996,PI*.5,73,5,b+.014);
 parking(e,-30.684,6.232,-PI*.5,74,5,b+.014);
}
function north(f){
 const {k,street:b,w,d}=f;
 k.zone='aprons';
 const r=frame(k,f.p(-w-.007,0),f.a-PI*.5),y=b+.051;
 pave(r,-16.2,-.019,17.9,10.159,y,'tar',asphalt,{t:.142,hit:true});
 const a=5.818,W=27.6;
 r.block(-14.217,a,13.17,10.164,y-.154,y+3.646,0xe9eae6,'render',true,true);
 for(let x of [-7.82,4.752,10.47])windowBay(r,x,10.309,y+1.946,1.563,1.414,2);
 const front=frame(k,r.p(0,a),r.a+PI);
 windowBay(front,-3.5,.166,y+1.943,1.182,1.454,2);
 sheet(front,6.78,y+1.366,.018,3.226,2.729,'baffle',0x99a29b);
 stripe(r,-13.474,.397,12.416,.397,y,.117,yellow);
 stripe(r,-14.215,a-.231,12.525,a-.231,y,.115,yellow);
 arrow(r,-7.2,2.767,y,1);
 parking(r,5.49,4.701,PI,75,8,y);
 signs(r,-9.551,.413,y,1,PI/2);
}
function west(f){
 const {k,street:b,w,d}=f;
 const y=b+.021;
 pave(f,-w+.247,d-.041,w+.324,d+5.954,y,'pavers',0xcfc5ba);
 for(let i=0;i<3;i++){
  const x=-w+5.133+i*16.547;
  bed(f,x,x+13.761,d+3.665,y,2.386,{h:.669,buds:true});
  for(let x1 of [x+2.651,x+8.986])tree(f,x1,d+3.638,y+.097,6.3+k.rand()*2.13,i%3,.947);
  lamp(f,x+11.26,d+2.841,y);
 }
}
export function wisdom(k,By){
 const {H1:a,H2:b,H3:c,H4:d,H5:e,H6:f}=By;
 for(let q of [a,b])fence(q);
 lane(a,c);lane(b,d);lane(e,c);lane(f,d);
 crossing(a,c,e);
 north(d);west(e);west(f);
 vending(c,c.w+.548,5.639,c.street+.016,PI/2);
}
