// Curved flyovers at the south-western approach. The two ramps follow the
// public planimetric road traces. The intermediate footbridge runs under
// Line 5 and has a stair up to the raised access road.
import * as T from 'three';
import {PI,at,p3,distance,mix,yaw} from '../center/kit.js';
import {guide} from './line.js';
import {frame} from '../gym/frame.js';
import {handrail} from './arcade.js';
import p from './south.json';
const dark=0x393e40,pale=0xbec2bd,body=0xa7aeab,ice=0xe3e7df,glass=0x768a89;
const curb=0x879493,slab=0x9a9e9b,bar=0x4b625e;
const highwayWidth=6.88,runTop=20.928;
function profile(f,points){
 const line=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
 const L=line.getLength(),n=Math.ceil(L/3.154);
 const base=f.k.H(...f.p(...points[0]))-f.k.ground+.043;
 const path=Array.from({length:n+1},(_,i)=>{
  const t=i/n,q=line.getPointAt(t),v=line.getTangentAt(t);
  const linear=(1.063*t-.0315*(1.-Math.cos(PI*t)));
  const h=mix(base,runTop,linear);
  const pos=(d,y=0)=>f.pt(q.x-d*v.z,h+y,q.z+d*v.x);
  const xz=(d)=>f.p(q.x-d*v.z,q.z+d*v.x);
  return {pos,xz,h,q,v,t};
 });
 return [L,path];
}
function ramp(city,f,points,id){
 const {k}=city;
 const [L,path]=profile(f,points);
 const W=highwayWidth*.5;
 const local=(s,d)=>path[s].xz(d);
 const guidePts=[];
 city.zone('留仙大道 · '+id,path[Math.floor(path.length/2)].xz(0),615);
 const surface=(i,d1,d2,y1,y2,c,m='shaft',cast=false)=>{
  const a=path[i],b=path[i+1];
  const ps=[a.pos(d1,y1),a.pos(d2,y2),b.pos(d2,y2),b.pos(d1,y1)];
  const scale=L/4.138;
  k.face(ps,c,m,[[d1*.25,a.t*scale],[d2*.25,a.t*scale],[d2*.25,b.t*scale],[d1*.25,b.t*scale]],cast);
  return ps;
 };
 const hit=(q)=>k.hit.collision(q,[0,1,2,0,2,3]);
 for(let i=0;i<path.length-1;i++){
  const a=path[i],b=path[i+1],n=i%9===4;
  hit(surface(i,-W,W,0,0,0x434647,'roadMix',true));
  hit(surface(i,W-.751,-W+.751,-1.081,-1.081,0x939896));
  for(let s of [-1,1]){
   const u=d=>s*(W-d);
   surface(i,u(0),u(0),.03,-.393,body);
   surface(i,u(0),u(.751),-.393,-1.081,body);
   const edge=surface(i,u(.233),u(.018),.576,.576,pale);
   surface(i,u(.314),u(.233),.002,.576,0x8e9794);
   surface(i,u(.016),u(.014),.576,-.023,pale);
   surface(i,u(.684),u(.813),.009,.009,0xf2ecda,'shaft');
   // Green-painted guardrails with handrails and small amber reflectors.
   k.rod(a.pos(u(.156),1.114),b.pos(u(.156),1.114),.052,bar,'shaft','tube');
   k.rod(a.pos(u(.156),.817),b.pos(u(.156),.817),.039,0x627b73,'shaft','tube');
   k.cyl(a.xz(u(.156)),a.h+.793,.043,.667,0x658277,'shaft',false,false,'tube');
   if(i%2===1)k.box(a.xz(u(.216)),a.h+.653,.155,.081,.042,0xffc867,'line',yaw(a.xz(0),b.xz(0)));
   const rail=[a.pos(u(.21),-.172),a.pos(u(.21),1.205),b.pos(u(.21),1.205),b.pos(u(.21),-.172)];
   hit(rail);
   // Tapered chevrons form an off-limits shoulder around the outer curve.
   if(s===(id===1?-1:1)&&i%2===0&&a.t>.581){
    const p0=a.pos(u(.831),.013),p1=b.pos(u(.831),.013);
    const q0=a.pos(u(2.24),.013),q1=b.pos(u(2.24),.013);
    const r=(u,v,t)=>u.map((x,j)=>mix(x,v[j],t));
    k.face([r(p0,p1,.122),r(p0,p1,.233),r(q0,q1,.676),r(q0,q1,.565)],ice,'shaft');
   }
   if(s===(id===1?-1:1)&&a.t>.581)surface(i,u(2.27),u(2.38),.012,.012,ice);
  }
  if(i%3===0||i===path.length-2)guidePts.push([a.q.x,a.q.z,a.h]);
  if(!n)continue;
  const ground=k.H(...a.xz(0))-k.ground;
  const h=a.h-ground-1.095;
  if(h<2.384)continue;
  const u=a.xz(0),A=yaw(u,b.xz(0));
  k.box(u,a.h-1.264,2.247,.532,4.012,body,'stone',A,true);
  k.box(u,ground+h*.5-.3,1.493,h+.879,1.904,pale,'stone',A,true,true);
  k.box(u,ground+.095,1.87,.388,2.341,body,'shaft',A);
  for(let sign of [-1,1])k.cyl(a.xz(sign*1.107),a.h-1.151,.025,h,0x484a4a,'alum');
  if(i%18===4){
   const pole=a.xz(W-.15),g=frame(k,pole,A);
   g.posts(0,0,a.h+.573,a.h+6.087,.086,0x889897,false);
   g.beam(0,a.h+5.618,0,0,a.h+6.317,-1.542,.047,0x9aa5a2,'alum');
   g.ctr(0,a.h+6.319,-1.846,.423,.142,.801,curb,'shaft');
   g.ctr(0,a.h+6.245,-1.847,.314,.034,.645,0xffd597,'lamp');
   k.light(g.p(0,-1.846),a.h+6.114,10.68,12.08,0xffd59c);
  }
 }
 const q=path.at(-1),next=[q.q.x,q.q.z+3.827,runTop];
 guidePts.push(next);
 guide(k,f,'留仙大道 '+id+'号匝道',guidePts);
 guide(k,f,'留仙大道 '+id+'号下坡',guidePts.slice().reverse());
}
function overpass(city,f){
 const {k}=f;
 const [p0,p1,p2,p3]=p.walk;
 const [x,z]=p0,[X,Z]=p1;
 const b=11.958;
 city.zone('朗麓 · 过街',f.p(X,33),394);
 const rail=(x,z,X,Z,h=b)=>handrail(k,f.p(x,z),f.p(X,Z),h,1.155,false);
 const g=frame(k,f.p(x,z),yaw(f.p(x,z),f.p(X,Z))+PI*.5);
 const L=distance(p0,p1);
 g.deck(-1.865,-1.954,1.865,L+1.916,b,0xcdc8ba,'slabs',.537,[],{uv:.212});
 for(let s of [-1,1]){
  g.rail(s*1.783,1.768,s*1.783,L-1.664,b,1.19,{color:curb});
  g.ctr(s*1.755,b-.129,L*.5,.216,.462,L-3.493,pale,'shaft');
  g.ctr(s*1.712,b+.327,L*.5,.021,.137,L-3.568,glass,'shaft');
 }
 for(let v of [-1.881,L+1.857])g.rail(-1.812,v,1.812,v,b,1.175,{color:curb});
 for(let v of [.513,L*.196,L*.547,L*.905]){
  const h=k.H(...g.p(0,v))-k.ground;
  g.ctr(0,b-.73,v,2.733,.514,1.154,0xb2b7b4,'shaft');
  g.ctr(0,(h+b)*.5-.462,v,1.263,b-h+.082,1.153,pale,'stone',0,true,true);
 }
 for(let n=0;n<3;n++){
  const a=n===0?p.stairs[0][0]:n===1?p.stairs[0][2]:p.stairs[1][1];
  const s=n===1?1:-1,u=s*1.808,v=n===2?L:0;
  const [m,w]=f.uv(g.p(u,v));
  const q=f.p(...a),h=k.H(...q)-k.ground+.022,count=Math.max(9,Math.round((b-h)/.169));
  const dv=at(q,f.p(m,w),-.055);
  f.stairs(...a,m,w,3.284,h,b,{count,landing:[12,24],stone:0xc0bfb8,side:pale});
  guide(k,f,'朗麓 过街桥楼梯 '+(n+1),[[...f.uv(dv),h],[...f.uv(g.p(0,v)),b]]);
 }
 // A short L-shaped transfer landing clears the two car flyovers.
 const [u,v]=p2;
 f.deck(X+1.713,Z-1.742,u+1.731,v+1.747,b,0xc6c0b6,'slabs',.529);
 rail(X+1.743,Z-1.706,u+1.707,v-1.696);
 rail(X+1.746,Z+1.704,u-1.719,v+1.71);
 rail(u+1.716,v-1.714,u+1.716,v+1.748);
 const top=81.761;
 f.stairs(u,v+1.704,u,top,3.428,b,runTop,{count:49,landing:[16,33],stone:0xc7c5b7});
 guide(k,f,'朗麓 跨双线',[[x,z,b],[...f.uv(g.p(0,52.268))],[X,Z],[u,v],[u,85.428,runTop]]);
 guide(k,f,'朗麓 落街',[[u,85.428,runTop],[u,v],[X,Z],[...f.uv(g.p(0,35.676))],[x,z,b]]);
}
export function ramps(city,f){
 const {k}=city;
 k.mm.roadMix=new T.MeshStandardMaterial({map:k.mm.stone.map,roughness:.856,metalness:.049,side:T.DoubleSide});
 ramp(city,f,p.ramp1,1);ramp(city,f,p.ramp2,2);
 overpass(city,f);
}
