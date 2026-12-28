import {shadeRoad} from './river/shade.js';
// All four districts share the campus road pass and physics world.
import {east,paints as eastPaints} from './east/index.js';
import {grove,grovePaints} from './grove/index.js';
import {river,riverPaints} from './river/index.js';
import {lake,lakePaints} from './lake/index.js';
export function bridge(b,s,r){
 if(!r.campus)return false;
 if(east(b,s,r)||river(b,s,r))return true;
 if(grove(b,s,r)||lake(b,s,r)){
   shadeRoad(r);
   return true
 }
 return false
}
export function paints(r){
 return !!(eastPaints(r)||grovePaints(r)||riverPaints(r)||lakePaints(r))
}
