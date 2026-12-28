import {rainFinish} from '../second/rainskin.js';
import {reflection} from './mirror.js';
import {illuminate} from './irradiance.js';
import {makeCampus} from './core.js';
import {tower} from './towers.js';
import {sites,towers,q} from './frame.js';
import {garage} from './garage.js';
import {guests} from './guest.js';
import {publicRooms} from './public.js';
import {planting} from './planting.js';
import {playground} from './play.js';
import {paths} from './paths.js';
import {links} from './links.js';
import {canteen,club} from './dining.js';

export function buildFaculty(args){
 const k=makeCampus(args);
 for(let b of towers)if(!b.club)tower(k,b);
 publicRooms(k);
 guests(k);
 canteen(k);
 club(k);
 links(k);
 paths(k);
 playground(k);
 planting(k);
 garage(k);
 illuminate(k,args,reflection(k,args.data?.['faculty-probes.bin']));
 for(const [key,kind,shelter] of [
  ['roadway','asphalt',0],['ramp','asphalt',1],['brick','brick',0],
  ['mark','asphalt',0],['guide','brick',0],['rampMark','asphalt',1],
  ['entryBrick','brick',1],['deck','slab',0],['landing','granite',1]
 ])rainFinish(k.mat[key],{kind,shelter});
 const result=k.finish();
 result.signs=k.words.used();
 if(!result.far.children.length)for(let g of result.group.children)if(g.name.endsWith('中景'))result.far.add(g.clone());
 return result
}
