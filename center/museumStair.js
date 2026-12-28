// The small stair at the glazed tip of the museum is drawn separately from
// the open spiral in the court. The plan puts the centre at (122,1140) px
// on the architect's 960 px ground plan, with about 30 px outside diameter.
import * as T from 'three';
import {PI,TAU,at,boxRing,p3,yaw,shift} from './kit.js';
import {datum} from './plan.js';
import {rail} from './parts.js';
export const museumLift={x:-275.986,z:20.104,width:2.342,depth:2.432,label:'南科大中心 · 文博中心客梯',yaw:0};
const pivot=[-266.231,39.492],R=2.157,r=.663,R0=2.213;
const n=30,a=TAU*11/12,step=a/n,rise=(5-datum)/n;
const plan=(t,d)=>[pivot[0]-d*Math.cos(t),pivot[1]+d*Math.sin(t)];
const slab=Array.from({length:n+1},(_,i)=>plan(i*step,R0));
for(let j=1;j<3;j++)slab.push(plan(a+(TAU-a)*j/3,R0));
export const museumHoles=[slab,boxRing(museumLift.x,museumLift.z,museumLift.width,museumLift.depth)];
const paint=0xe1e0d7,metal=0x777d80,trim=0xb7bbbc,top=0xd5d5ce;
function run(k,u,v,h,H,normal=1){
 for(const d of [r+.067,R-.067]){
  const from=plan(u,d),to=plan(v,d),count=d>1?4:2;
  k.barrier(from,to,Math.min(h,H),1.152+Math.abs(H-h),.071);
  for(let j=0;j<count;j++){
   const t=u+(v-u)*j/count,y=h+(H-h)*j/count,p=plan(t,d);
   k.cyl(p,y+.586,j===0?.017:.01,j===0?1.052:.803,j===0?metal:trim,'steel',false,false,'tube');
   if(j===0)k.cyl(p,y+.169,.037,.018,metal,'alum');
  }
  k.rod(p3(from,h+1.106),p3(to,H+1.106),.033,normal===1?0xad7655:metal,normal===1?'wood':'alum','round');
  k.rod(p3(from,h+.997),p3(to,H+.997),.014,metal);
  k.rod(p3(from,h+.197),p3(to,H+.197),.018,trim);
 }
}
function guards(k){
 // The landing occupies a closed sector over the first four steps. The
 // central well, radial end and open outer arc each have continuous guards.
 const theta=4*step;
 const rim=(u,v,rho)=>rail(k,plan(u,rho),plan(v,rho),5,{height:1.11,color:metal,dense:true});
 const path=[a,a+(TAU-a)/3,a+2*(TAU-a)/3];
 for(let j=0;j<=4;j++)path.push(j*step);
 const land=path.map(t=>plan(t,r)).concat([...path].reverse().map(t=>plan(t,R0+.002)));
 k.slab(land,5,.213,top,'granite',[],{edge:trim,under:paint});
 for(let j=0;j<path.length-1;j++){
  const u=path[j],v=path[j+1];
  rim(u,v,r+.068);
  k.rod(p3(plan(u,r+.068),6.115),p3(plan(v,r+.068),6.115),.03,0xa87452,'wood');
 }
 rail(k,plan(theta,r+.068),plan(theta,R0+.045),5,{color:metal});
 for(let j=4;j<n;j++)rim(j*step,(j+1)*step,R0+.035);
}
export function museumStair(k) {
 const zone=k.zone;k.zone='museum';
 // Each of the 30 treads has a terrazzo nosing, dual non-slip inserts and
 // a welded plate. The matching walkable triangles are continuous.
 for(let i=0;i<n;i++){
  const u=i*step,v=(i+1)*step,h=datum+rise*i,H=h+rise;
  const A=plan(u,r),B=plan(u,R),C=plan(v,R),D=plan(v,r);
  const qt=[A,B,C,D],walk=qt.map((p,j)=>p3(p,(j>1?H:h)+.014));
  const tread=qt.map(p=>p3(p,H));
  k.face(tread,i%2?0xcac9c5:0xc7c7c2,'granite',qt.map(([x,z])=>[x*.406,z*.406]),true);
  k.panel(A,B,h,h,H,H,0x969793,'alum');
  for(const off of [.026,.048])k.wall(plan(u,R-.115),plan(u,r+.115),H+.0007,.0017,.008,0x454849,'rubber',false,false,off);
  for(const [s,t] of [[A,D],[C,B]]){
   const first=s===A;
   k.panel(t,s,(first?H:h)-.184,(first?h:H)-.184,H+.001,H+.001,paint,'solid',true);
   const s2=at(s,t,0,-.046),t2=at(s,t,1,-.046);
   const y=first?h:H,z=first?H:h;
   k.rod(p3(s2,y+.053),p3(t2,z+.053),.077,paint,'solid');
  }
  k.face([...walk].reverse().map(([x,y,z])=>[x,y-.199,z]),paint,'solid',null,true);
  k.hit.collision(walk,[0,1,2,0,2,3]);
  k.hit.collision(walk.map(([x,y,z])=>[x,y-.208,z]),[2,1,0,3,2,0]);
  run(k,u,v,h+.069,H+.069);
  if(i%6===2){
   const m=plan(u,R-.099);
   k.cyl(m,H+.046,.031,.016,0xffefdb,'lamp');
  }
 }
 guards(k);
 // A discreet wire pendant fills the open core, stopping above head height.
 for(const [j,d] of [[0,.284],[1,.194],[2,.34],[3,.2]]){
  const t=j*2.271+.29,p=plan(t,d),y=[2.507,3.27,4.55,6.04][j];
  k.cyl(p,(9.582+y)/2,.004,9.582-y,0x74726c,'alum',false,false,'tube');
  k.cyl(p,y+.077,.041,.102,0x986646,'steel');
  k.primitive('smooth',p,y-.034,.163,.163,.163,0xffefcf,'lamp');
 }
 k.light(pivot,4.2,8,4.8,0xffe3ca);
 k.zone=zone;
}

