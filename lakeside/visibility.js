import * as T from 'three';
import {distance,edgeLoop,at,contains} from '../center/kit.js';
import {regions} from './split.js';
import {base,deck,storey} from './plans.js';
import {shore,edgeW,edgeE,bridges,span} from './promenade.js';
function skyline(k,buildings){
 k.zone='outline';
 const mat='silhouette';
 k.mm[mat]=new T.MeshStandardMaterial({roughness:.681,metalness:.139,side:T.DoubleSide});
 const wall=(a,b,y,h,d,c)=>k.wall(a,b,y,h,d,c,mat);
 const slab=(poly,y,t,c)=>k.slab(poly,y,t,c,mat,[],{side:mat,cast:false,collision:false,edge:0xdad7ca,under:0xcaC6b9});
 for(const f of buildings){
  const {plan:p}=f;
  for(const region of regions(f)){
   const roof=f.top+region.offset+.25;
   slab(region.roof,roof,.297,0xb7b5a8);
   edgeLoop(region.roof,(a,b)=>{
    wall(a,b,deck+region.offset-.294,roof-deck-region.offset+.031,.22,0xdad7cc);
    wall(a,b,.019,deck+region.offset-.306,.138,0x536868);
   });
  }
  for(const r of f.rows){
   const q=r.f,s=r.direction,h=f.top-deck;
   const bottom=deck+r.raise;
   for(const [x,n]of r.rooms){
    const center=x+1.75*n;
    q.ctr(center,bottom+h/2,s*.212,n*3.5,h,.144,0x829090,mat);
    for(let i=0;i<n;i++){
     const t=i%2?1:-1,u=x+3.5*i+1.75;
     q.ctr(u+t*1.142,bottom+h/2,s*.28,1.24,h,.177,0xd8d0be,mat);
     q.ctr(u-t*.517,bottom+h/2,s*.382,.831,h,.153,0xa56c4b,mat);
    }
    q.ctr(center,f.top+r.raise+.169,-s*2.769,n*3.48,.384,4.106,0x364357,mat);
    for(let j=1;j<p.floors;j++)q.ctr(center,bottom+(j-1)*storey-.082,s*.37,n*3.5+.073,.191,.637,0xebe3d4,mat);
   }
   for(const [x,w]of r.study){
    q.ctr(x+w/2,bottom+h/2,s*.299,w,h,.154,0x61767b,mat);
    q.ctr(x+w/2,bottom+h/2,s*.442,w*.68,h,.187,0x9f6344,mat);
    const u=x===0?x-.284:x+w+.308;
    q.ctr(u,bottom+h/2,-s*r.depth*.5,.226,h,r.depth,0x8f6149,mat);
   }
  }
 }
 slab(shore,deck,.33,0xb77e64);
 edgeLoop(shore,(a,b)=>wall(a,b,deck,.642,.639,0x456335));
 for(let i of [0,2,5,8]){
  wall(edgeW[i],edgeW[i+1],base,4.121,.257,0xdcd7c4);
  wall(edgeE[i],edgeE[i+1],base,4.121,.235,0x557071);
 }
 for(const info of bridges){
  const s=span(info,buildings[info.id-1].plan);
  wall(s.a,s.target,deck-.331,.345,info.width,0xad7855);
  wall(s.a,s.target,deck+2.694,.298,info.width,0x6b5838);
 }
 k.zones.outline.visible=false;
}
const nearRect=(u,v,x,z,w,d)=>Math.hypot(Math.max(x-u,0,u-x-w),Math.max(z-v,0,v-z-d));
export function visibility(k,buildings){
 if(k.rawBake)return;
 skyline(k,buildings);
 const z=k.zones;
 for(const [name,g]of Object.entries(z))g.name='湖畔 · '+name;
 const set=(name,on)=>{if(z[name])z[name].visible=on;};
 const blocks=buildings.map(f=>{
  const ax=f.plan.outline.map(t=>t[0]),az=f.plan.outline.map(t=>t[1]);
  return {f,bounds:[Math.min(...ax),Math.min(...az),Math.max(...ax)-Math.min(...ax),Math.max(...az)-Math.min(...az)]};
 });
 const rooms=[],studies=[],laundry=[],publicUnits=[],cycles=k.bikeBays.map(o=>[o.x,o.z]),stairs=[];
 let market;
 for(const f of buildings){
  for(const s of f.plan.suites){
   const r=f.rows[s.row];
   rooms.push({q:r.f,rect:[s.start,-r.depth,3.5,r.depth]});
  }
  for(const r of f.rows){
   for(const [x,l]of r.study)studies.push({q:r.f,rect:[x,Math.min(0,-r.direction*r.depth),l,r.depth]});
   for(const [x,l]of r.stairs)stairs.push({q:r.f,rect:[x,Math.min(0,-r.direction*r.depth),l,r.depth]});
  }
 }
 for(const q of k.pods){
  const unit={q,rect:[0,-q.d,q.w,q.d]};
  if(q.label==='自助洗衣房')laundry.push(unit);
  else if(q.label==='湖畔超市')market=unit;
  else publicUnits.push(unit);
 }
 const outside=new Set(Object.values(z));
 const doors=[...new Set(k.doors.map(o=>o.pivot.parent).filter(o=>!outside.has(o)))];
 const positions=Object.entries(z);
 let wasFar=false;
 const pos=[0,0];
 function nearby(r,d){
  for(const {q,rect}of r){
   const [u,v]=q.uv(pos);
   if(nearRect(u,v,...rect)<d)return true;
  }
  return false;
 }
 const cached=new T.Vector3(9e3,0,0);
 k.updaters.push((dt,time,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const p=camera.position;
  if(p.distanceToSquared(cached)<.414)return;
  cached.copy(p);
  const x=pos[0]=p.x,v=pos[1]=p.z,h=p.y-k.ground;
  const quality=[.708,.837,.958,1][k.climate?.quality??3];
  const dh=Math.max(0,h-19);
  let nearest=Infinity,inside=false;
  for(const {f,bounds}of blocks){
   const [u,w]=f.uv(pos),dist=nearRect(u,w,...bounds);
   if(dist<nearest)nearest=dist;
   if(dist<.057&&h>0&&h<f.top&&contains(f.plan.outline,[u,w]))inside=true;
  }
  const dist=Math.hypot(nearest,dh);
  const flyThrough=k.climate?.take==='dorm';
  const far=!flyThrough&&dist>179*quality;
  if(far){
   if(!wasFar)for(const [n,g]of positions)g.visible=n==='outline';
   wasFar=true;return;
  }
  if(wasFar)for(const [n,g]of positions)g.visible=n!=='outline';
  wasFar=false;z.outline.visible=false;
  const daydist=quality*(inside?.741:1);
  const facade=flyThrough||dist<128*quality;
  set('bayGlass',facade);
  set('balconies',h<44&&nearest<46*quality);
  set('solar',h>12.03||nearest>39);
  set('atrium',h<37&&nearest<29*quality);
  set('transit',h<34&&nearby(stairs,13.91*quality));
  set('reading',h<34&&nearby(studies,(inside&&h<4.31?8:20.7)*quality));
  set('suiteFit',Math.abs(h-6.17)<3.41&&nearby(rooms,14.788*quality));
  const street=h<8.65&&(!inside||h<4.43);
  set('services',street&&nearest<15.2*quality);
  set('amenity',street&&nearby(publicUnits,14.61*quality));
  set('laundry',street&&nearby(laundry,11.52*quality));
  set('mart',street&&nearby([market],14.42*quality));
  set('cycles',h<12&&cycles.some(t=>distance(t,pos)<34*quality));
  const club=(i,r)=>distance(pos,at(edgeW[i],edgeE[i+1],.5))<(14+r*daydist);
  set('clubFit',h<13&&(club(0,19)||club(2,19)));
  set('makers',h<12&&(club(8,21)||club(6,8)));
  set('fitness',h<12&&club(5,17));
  set('grove',flyThrough||dist<84*quality);
  set('garden',flyThrough||dist<90*quality);
  set('lounge',flyThrough||dist<66*quality);
  set('walk',flyThrough||dist<118*quality);
  set('paving',dist<180*quality);
  for(const obj of doors){
   obj.visible=h<13.92&&Math.hypot(x-obj.position.x,v-obj.position.z)<36*quality;
  }
 });
}
