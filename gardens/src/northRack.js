// Lychee 6 north wall and open racks. Panorama 783, 2022. The last bay
// uses the same slot and rideable vehicle as parking(617, 10).
import {T} from '../../src/base.js';
import {frame} from '../../gym/frame.js';
import {staticCycle} from '../../lakeside/parking.js';
import {child,group,acUnit} from './model.js';

export function rackWall(q){
 for(const [u,y] of [[4.03,1.436],[10.262,1.534],[14.783,3.67],[15.846,3.67]]){
  acUnit(q,u,y,.229);
  q.beam(u+.427,y+.081,.522,u+.57,y+.102,.308,.025,0xc4bba9);
  q.beam(u+.57,y+.102,.308,u+.57,y+.456,.264,.025,0xc4bba9);
 }
 q.beam(3.548,2.311,.238,14.814,2.311,.238,.022,0xb6b1a5);
 for(const u of [3.548,9.642,14.814])q.beam(u,2.311,.238,u,3.974,.238,.021,0xaaa99f);
}

// The shared static bicycle draws its frame and both wheels from simple
// parts. Roll those parts about the tyre contact line at construction time.
function leanBike(q,x,z,a,lean,id){
 const k=q.k,p=q.p(x,z),yaw=q.a+a,floor=.049,local=Object.create(k);
 const rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(Math.sin(yaw),0,Math.cos(yaw)),lean);
 const m=new T.Quaternion(),v=new T.Vector3(),up=new T.Vector3(0,1,0);
 local.primitive=(type,pt,y,w,h,d,c,matter,angle=0,cast=false)=>{
  if(type==='blur')return k.primitive(type,pt,y,w,h,d,c,matter,angle,cast);
  v.set(pt[0]-p[0],y-floor,pt[1]-p[1]).applyQuaternion(rot);
  if(angle?.isQuaternion)m.copy(angle);else m.setFromAxisAngle(up,angle);
  k.primitive(type,[p[0]+v.x,p[1]+v.z],v.y+floor,w,h,d,c,matter,m.premultiply(rot),cast);
 };
 const f=frame(local,p,yaw);
 staticCycle(f,floor,id);
 for(const s of [-1,1]){
  k.shadow(f.p(0,s*.506),.045,.232,.591,yaw);
  if(id%2===0){
   const step=.343;
   for(let j=0;j<5;j++){
    const t=(j-2.5)*step,u=t+step;
    f.beam(0,.376+.353*Math.cos(t),s*.506+.353*Math.sin(t),0,.376+.353*Math.cos(u),s*.506+.353*Math.sin(u),.02,0x272d2d);
   }
  }
 }
 const steel=0x363d3d;
 if(id%3===0){
  for(const s of [-1,1])f.beam(s*.065,.376,-.506,s*.151,.78,-.573,.009,steel);
  f.beam(0,.945,-.298,0,.902,-.433,.013,steel);
  f.ctr(0,.88,.387,.09,.033,.023,0xbd3429,'read');
 }else {
  for(const s of [-1,1]){
   f.beam(s*.053,.376,.506,s*.067,.73,.627,.009,steel);
   f.beam(s*.016,.731,.208,s*.067,.73,.426,.008,steel);
  }
  f.ctr(0,.734,.661,.103,.041,.025,0xa02b20,'read');
 }
 const side=-Math.sign(lean),foot=.165*side;
 f.beam(.042*side,.392,.064,foot,floor+(-.002-foot*Math.sin(lean))/Math.cos(lean),.324,.011,0x292b2a);
 k.solidBox(p,.484,.383,.869,1.631,yaw);
}

export function coveredBikes(f){
 const {k}=f,q=child(f,-9.431,-13.271,Math.PI);
 k.geos.coil??=new T.TorusGeometry(.457,.046,5,21).rotateY(Math.PI/2);
 group(k,'cycles',()=>{
  // Stagger handlebars, wire baskets, rear racks and kickstands along
  // the painted edge. The two wide gaps straddle the central steel post.
  for(const row of [
   [-3.78,-.06,.214,.089,9],[-3.098,.177,3.02,-.133,3],
   [-2.373,.063,-.197,.128,16],[-1.683,-.093,.233,.094,4],
   [-.861,.185,3.289,-.102,1],[.251,.207,.131,.062,11],
   [.913,-.062,-.174,.144,14],[1.637,.143,3.314,-.112,19],
   [2.251,.069,-.108,.088,9],[2.926,.25,.198,.089,1]
  ])leanBike(q,...row);
  for(const s of [-1,1]){
   q.ctr(0,.05,.11+s*1.159,8.558,.009,.057,0xddd5bd,'read');
   q.ctr(s*4.25,.05,.11,.055,.009,2.366,0xddd5bd,'read');
  }
  const u=-10*.353+9*.728+.94,b=.054,[x,z]=q.p(u,.32);
  k.bikeBays.push({x,z,y:k.ground+b,a:q.a+Math.PI,t:0});
  const path=v=>[...q.p(u,v),b];
  k.visits.push(['单车位 617',path(.307),[path(2.223)],b]);
 });
}
