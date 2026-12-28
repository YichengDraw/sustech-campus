// The indoor lobby, exterior arcades, benches and the two open flower walks
// all use the same granite texture. Only the outdoor finishes receive rain.
import {rainFinish} from '../second/rainskin.js';
import {rects} from '../engineering/common.js';
import {B} from './frame.js';

export function groundFinishes(K){
 const m=K.mat;
 const surfaces=[
   ['lane',null,null,'brick',0],
   ['laneCover','lane','过街廊下 · 烧结砖','brick',1],
   ['openStone','pave','二层花廊及采光凹口 · 花岗岩','granite',0],
   ['porchStone','pave','架空层与廊下 · 花岗岩','granite',1],
   ['groundLine','matt','西区路缘与地面标线','slab',0],
   ['underLine','matt','过街廊下 · 导向带','slab',1]
 ];
 for(const [key,base,name] of surfaces){
   if(!base)continue;
   const src=m[base],dst=m[key]=src.clone();
   dst.name=name;
   dst.onBeforeCompile=src.onBeforeCompile;
   dst.customProgramCacheKey=src.customProgramCacheKey
 }
 return ()=>{
   for(const [key,,,kind,shelter] of surfaces)rainFinish(m[key],{kind,shelter})
 }
}

// Match the ground-floor glazing. The entrance doors and the floor finish
// share this line, so changing one cannot put wet paving inside the other.
export function lobbyBounds(t){
 const twin=t!==B;
 return [1.177,twin?4.518:2.549,twin?70.311:77.935,t.d-(twin?4.46:2.77)]
}
function overlap([x,z,u,v],[a,b,c,d]){
 return [Math.max(x,a),Math.max(z,b),Math.min(u,c),Math.min(v,d)]
}
export function arcadeFloor(J){
 const inner=lobbyBounds(J.t),d=J.t.d;
 // The glass links joining the two wings leave the ground open at both ends.
 const gaps=J.t===B?[]:[[44.85,0,57.84,4.169],[44.85,d-5.26,57.84,d]];
 // Split the visible top only. Keep the physical slab and its collider intact.
 return {...J,floor:(id,x,z,u,v,...args)=>{
   const area=[x,z,u,v];
   const part=(key,[l,a,r,b])=>{if(r>l&&b>a)J.floor(key,l,a,r,b,...args)};
   part(id,overlap(area,inner));
   for(const strip of rects(area,[inner])){
     for(const gap of gaps)part('openStone',overlap(strip,gap));
     for(const covered of rects(strip,gaps))part('porchStone',covered)
   }
 }}
}

// In the near field the live shelter map determines the actual wet edge.
// Use the same canopy axes to keep distant paving under the white links dry.
export function underCanopy(K,x,z){
 for(const t of K.westCanopies){
   const dx=x-t.x,dz=z-t.z,u=dx*t.c+dz*t.s;
   if(u>=0&&u<=t.length&&Math.abs(dz*t.c-dx*t.s)<=t.half)return true
 }
 return false
}
