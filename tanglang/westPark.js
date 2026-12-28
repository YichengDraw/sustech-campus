import {frame} from '../gym/frame.js';
import {seedRand,mix} from '../center/kit.js';
import {parkStone} from './nameStone.js';
import {shade} from './mesh.js';
import site from './cuiSite.json';
export function westPark(city,{border,simpleLamp,tree}){
 const {k}=city,[x,z,a,H]=site.gate,f=frame(k,[x,z],a);
 const g=city.near('智园翠谷 · 入口双梯',f.origin,154);
 city.zone('智园翠谷 · 园名石',f.origin,175);
 const base=H-k.ground+.076,top=base+1.523;
 const W=3.518,m=1.339,w=W-m,L=3.301,C=(W+m)*.5;
 // Landing, continuous walkable proxy and thin stone nosing of ten steps.
 f.deck(-W,-8.127,W,-L+.009,top,0xc0bdb4,'slabs',1.552,[],{cast:false,uv:.318});
 f.deck(-9.312,0,9.344,3.012,base,0xbeb9ae,'slabs',.277,[],{cast:false,uv:.318});
 
 for(const s of [-1,1]){
  f.stairs(C*s,.018,C*s,-L,w,base,top,{count:10,edge:false,depth:.372,stone:0xa5a39e,stairsMat:'stone'});
  for(let j=0;j<10;j++){
   const t=(j+1)/10,y=base+(top-base)*t,v=mix(.018,-L,j/10);
   city.box(f,C*s,y-.014,v-.076,w-.016,.023,.02,0x575d5e,0,g);
   city.box(f,C*s,y-.013,v-.12,w-.016,.023,.018,0x596360,0,g);
   city.box(f,C*s+s*.107,y+.002,v-.172,.011,.005,.317,0x6f726f,0,g);
  }
 }
 function slope(u,v){return base+Math.min(Math.max(0,-v/L),1)*1.523;}
 const grade=(x,z)=>slope(...f.uv([x,z]));
 f.deck(-m,-L,m,.013,(x,z)=>grade(x,z)+.359,0x8c9185,'stone',.59,[],{cast:true});
 for(const s of [-1,1]){
  const U=s*(m-.135);
  f.deck(U-.131,-L,U+.131,0,(x,z)=>grade(x,z)+.452,0xe1e1d8,'slabs',.517,[],{cast:true});
  f.deck(s<0?-W-.241:W,-L,s<0?-W:W+.241,.02,(x,z)=>grade(x,z)+.274,0xc3bfae,'stone',.352,[],{cast:true});
 }
 f.ctr(0,base+.289,-.051,2*m+.022,.603,.113,0x969a92,'stone',0,true,true);
 f.ctr(0,base+.062,-.112,2*m+.116,.101,.491,0x686f6b,'stone');
 border(city,f,-.042,-.21,-.042,-L+.17,(u,v)=>slope(u,v)+.29,2,1.881,.483,550);
 border(city,f,-.036,-.239,-.036,-L+.151,(u,v)=>slope(u,v)+.244,0,1.923,.347,888);
 // Inscribed stone and a return bed so the upper path can pass along its
 // back. This aligns the existing transverse footpath at both corners.
 f.ctr(0,top+.141,-6.71,4.118,.285,1.917,0x818781,'stone',0,true,true);
 f.ctr(0,top+.264,-6.711,4.166,.087,1.994,0xb4b2a3,'stone');
 parkStone(f,.008,top+.235,-6.731);
 for(const side of [-1,1]){
  f.ctr(side*1.354,top+.648,-6.842,1.318,.811,1.248,0x37572f,'leaf');
  const path=(u,v)=>k.H(...f.p(u,v))-k.ground;
  border(city,f,2.099*side,-11.834,9.143*side,-10.912,path,3,1.64,2.049,297+side);
  border(city,f,2.451*side,-13.157,9.123*side,-12.99,path,2,1.946,3.42,336+side);
 }
 for(const s of [-1,1]){
  border(city,f,s*.884,-6.884,s*2.098,-6.923,top+.193,3,1.661,1.823,s+171);
  border(city,f,s*.881,-5.948,s*2.003,-5.946,top+.142,2,.523,.548,139);
 }
 border(city,f,-1.868,-7.285,1.94,-7.299,top+.328,3,.723,2.54,1847);
 border(city,f,-1.092,-7.617,1.38,-7.626,top+.398,2,.456,3.286,623);
 // Public-pavement seam drops gradually to the original road level.
 const finish=(u,v)=>{
  const y=k.H(...f.p(u,v))-k.ground+.039;
  return mix(base,y,Math.min(1,Math.max(0,(v-3.)/4.081)));
 };
 for(let i=0;i<12;i++){
  const a=-9.303+i*1.536;
  f.deck(a,2.976,a+1.536,7.066,(x,z)=>finish(...f.uv([x,z])),i>7?0x997562:0xc5bbb0,'slabs',.247,[],{cast:false,uv:.318});
 }
 // Tapered walls and a brick dado to the sides of the entrance.
 const random=seedRand(5381);
 for(const s of [-1,1]){
  const u=s*(W+3.44);
  f.deck(u-3.236,-7.373,u+3.236,-.014,(x,z)=>grade(x,z)+.539,0x6a7b50,'lawn',1.381,[],{edge:0xb2a089,side:'stone'});
  f.ctr(u,base+.235,-.054,6.769,.63,.333,0x746c5f,'stone');
  for(let i=0;i<14;i++)for(let j=0;j<4;j++){
   const x=u+(i-6.531+.412*(j%2))*.487;
   city.box(f,x,base+.076+j*.142,.116,.482,.134,.087,shade(0xb19d86,.773+.346*random()),0,g);
  }
  const X=s*5.49;
  f.block(X-1.787,.016,X+1.787,1.721,base,base+.336,0x9d9d92,'stone',true,true);
  f.ctr(X,base+.333,.881,3.637,.089,1.724,0xc2bfb2,'stone');
  const p=f.p(X,.867);k.extraTrees.push([...p,s<0?0:1,10.08+s*.187,1.33,H+.318,true]);
  border(city,f,X-1.41,.89,X+1.514,.89,base+.331,s===1?1:0,1.414,s===1?.982:.559,273);
  for(let i=0;i<3;i++){
   const x=s*(4.234+i*1.821);
   border(city,f,x,-.493,x,-7.11,(u,v)=>slope(u,v)+.411,3,1.827,1.478+random()*.474,i+893);
  }
  border(city,f,s*4.162,-.389,s*9.181,-.321,base+.392,2,.664,1.558,s+1951);
  f.deck(u-3.178,-5.81,u+3.169,-.323,(x,z)=>grade(x,z)+.946,0x3b532f,'leaf',.787,[],{edge:0x274122,side:'leaf',cast:false,collision:false});
  simpleLamp(city,g,f,s*5.111,1.939,base,3.429);
  simpleLamp(city,g,f,s*7.792,.384,base,3.341);
  tree(f,s*3.243,-8.619,s<0?0:1,9.317,1.118);
  tree(f,s*7.839,-4.413,0,8.374,.973);
  tree(f,s*10.913,-1.588,1,7.893,1.181);
 }
 k.light(f.p(.011,-5.967),top+.414,2.599,3.424,0xffdeb6);
 for(const s of [-1,1]){
  const name='智园翠谷 · 入口'+(s<0?'北梯':'南梯');
  const p=f.p(s*C,2.611),q=f.p(s*C,-4.268);
  k.visits.push([name+'上',[...p,base],[q],top]);
  k.visits.push([name+'下',[...q,top],[p],base]);
 }
 f.spawn('智园翠谷 · 园名石',-2.273,-4.469,top,.011,-6.349,top+1.157);
}
