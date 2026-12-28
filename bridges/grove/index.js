import {D} from '../../src/base.js';
import {axis} from './kit.js';
import {footbridge,footNames} from './footbridges.js';
import {libraryApproach,crossroads} from './streets.js';
import {northCrossing} from './canal.js';

const streets={'709898417':libraryApproach,'974593017':northCrossing,'1119771252':crossroads};

// Stop the tactile strips at the brick approaches. Keep the original width,
// colour and side for the rest of each adjoining path.
const ends={
 '533170969':['533170968',true],
 '533170964':['533170968',false],
 '918112410':['1162856338',false]
};
function guides(s,key) {
 const cfg=footNames[key];
 for(let [id,[bridge,head]] of Object.entries(ends)){
  if(bridge!==key)continue;
  const r=D.g.roads.find(o=>o.k===id);
  if(!r||r.mode!=='walk')continue;
  const {p,L}=axis(r.pts),v=-r.w*.31;
  const omit=cfg.apron[r.k==='533170964'?1:0]+.109;
  const u0=head?omit:.7,u1=L-(head?.7:omit);
  for(let u=u0;u<u1;u+=.8125){
   const t=Math.min(u+.8125,u1);
   s.quad(p(u,v-.105,.034),p(u,v+.105,.034),p(t,v+.105,.034),p(t,v-.105,.034),0xd7b466,.13,1)
  }
 }
}
export function grovePaints(r){return !!(footNames[r.k]||streets[r.k]||ends[r.k])}
export function grove(b,s,r){
 if(!r.campus)return false;
 if(streets[r.k])return streets[r.k](b,r);
 if(!footNames[r.k])return false;
 guides(s,r.k);
 return footbridge(b,r)
}
