import {buildSwans} from './swans/index.js';
import {buildFlora} from './flora/index.js';
import {buildFish} from './fish.js';
import {buildRiver} from './banks.js';
import {buildEgrets} from './egret.js';
import {buildGrove} from './lights/index.js';
import {buildCats} from './cats/index.js';
import {attachRipples} from './ripples.js';

// Single entry point for the offline campus. Components keep their own range
// culling. Only nearby waves and one close school of fish shade the water.
export function buildEcology(args){
 const root=new args.THREE.Group();
 root.name='南科大 · 水岸与校园动物';
 const parts={
    river:buildRiver(args),
    cats:buildCats(args),
    flora:buildFlora(args),
    grove:buildGrove(args),
    birds:buildSwans(args),
    fish:buildFish(args)
 };
 parts.egrets=buildEgrets(args,parts.birds.materials);
 const items=Object.values(parts);
 const all=k=>items.flatMap(o=>o[k]||[]);
 for(let x of items)root.add(x.group);
 const water=attachRipples({wakes:all('wakes'),schools:all('schools'),events:all('events')});
 const res={group:root,parts,water,pathHints:parts.flora.pathHints};
 for(const k of ['colliders','doors','spawns','kinematics','seating','interact','lights','toys','extraTrees'])
   res[k]=all(k);
 res.update=(dt,t,camera,night)=>{
   for(let o of items)o.update?.(dt,t,camera,night);
   water.update(dt,t,camera,night)
 };
 res.dispose=()=>{for(let o of items)o.dispose?.()};
 return res;
}

