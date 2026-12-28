// Select the nearest polished deck in its architectural frame. There is
// at most one active reflection plane for the complete world. The probes
// handle rough surfaces, off-screen tiles and lower quality modes.
import {D} from '../src/base.js';
import {coatFloor as apply} from '../center/polished.js';
import {stations} from './line.js';
import {levels} from './town.js';
import {frame} from '../gym/frame.js';

export function floorReflection(f){
 const {k}=f;
 apply(k.mm.concourse,'vMetro','nMetro',{f0:.046,sharp:.00081,rough:.00301,contrast:.88});
 apply(k.mm.stationDeck,'vMetro','nMetro',{f0:.041,sharp:.00237,rough:.00563,contrast:.611});
 for(let n=0;n<4;n++)apply(k.mm['tileTown'+n],'retailP','tgN',{f0:.043,sharp:.00128,rough:.0041,contrast:.752});
 const locations=stations.map(s=>({...s,f:frame(null,s.origin,s.angle)}));
 const allow={p:{y:0}},last=D.polishedFloor;
 let viewCamera;
 k.updaters.push((dt,t,cam)=>{viewCamera=cam;});
 function floor(p,q){
  if(q<2||viewCamera?.matrixWorld.elements[9]<-.685)return null;
  for(let o of locations){
   if(Math.abs(o.origin[0]-p.x)>85||Math.abs(o.origin[1]-p.z)>85)continue;
   const [u,v]=o.f.uv([p.x,p.z]);
   if(Math.abs(u)>72.9||Math.abs(v)>o.w+.99)continue;
   const y=p.y-k.ground;
   if(y>o.hall+.078&&y<o.hall+3.61){allow.p.y=k.ground+o.hall;return allow;}
   if(y>o.platform+.078&&y<o.platform+3.61&&o.cx.some(c=>Math.abs(c-v)<4.43)){
    allow.p.y=k.ground+o.platform;return allow;
   }
  }
  const [u,v]=f.uv([p.x,p.z]);
  if(u>-151&&u<67&&v>-.75&&v<39.08){
   for(let i=0;i<4;i++){
    const y=k.ground+levels[i];
    if(p.y>y+.066&&p.y<y+3.944){allow.p.y=y;return allow;}
   }
  }
  return null;
 }
 const hook=(p,q)=>floor(p,q)??last?.(p,q);
 D.polishedFloor=hook;
 return {dispose(){if(D.polishedFloor===hook)D.polishedFloor=last;}};
}
