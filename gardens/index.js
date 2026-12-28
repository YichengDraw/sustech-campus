import {gardenRain} from './src/rain.js';
import {hallDaylight} from './src/porcelain.js';
import {carryTrays} from './src/dining.js';
import {gardensFoliage} from './src/foliage.js';
import {clipDistricts} from './src/distance.js';
import {visibility} from './src/visibility.js';
import {market} from './src/market.js';import {teachingHalls} from './src/teaching.js';
import {northHouses} from './src/northHouse.js';
import {courtyard} from './src/court.js';
import {lyHall} from './src/lyHall.js';
import {joy} from './src/joy.js';
import * as T from 'three';
import {Kit} from '../center/kit.js';
import {leaves} from '../center/foliage.js';
import {furnish} from '../center/furniture.js';
import {illuminate} from '../lakeside/illumination.js';
import {G,xFrame,lFrame,makeFinishes} from './src/model.js';
import {joyHall} from './src/joyHall.js';

export function buildGardens(args){
 const k=new Kit({ground:G,rawBake:!!args.rawBake});
 k.group.name='欣园与荔园'; k.H=args.H; k.climate=args.climate;
 k.loose=new T.Group(); k.lifts=[];k.visits=[];k.bikeBays=[];
 leaves(k);furnish(k);makeFinishes(k);gardensFoliage(k);
 const X=xFrame(k),L=lFrame(k);
 const highland=joyHall(X);joy(X);
 const lychee=lyHall(L);courtyard(L);northHouses(L);market(L);teachingHalls(L);
 if(!args.rawBake)carryTrays(k);
 if(k.serviceSpawns)k.spawns.push(...k.serviceSpawns);
 visibility(k,X,L);illuminate(k,{'lakeside-light.bin':args.data?.['gardens-light.bin']});
 const result=k.finish();
 hallDaylight(k,highland,lychee);
 gardenRain(k);
 clipDistricts(k,X,L);
 if(!args.rawBake){
  const lit=new Set(),labels=new Set();
  result.group.traverse(o=>{
   if(o.name.endsWith('-duskSash-0'))lit.add(o.material);
   if(o.name.endsWith('-sign-0'))labels.add(o.material);
  });
  k.updaters.push((dt,t,cam,night)=>{
   for(const m of lit)m.emissiveIntensity=.009+.412*night;
   for(const m of labels)m.color.setScalar(1-.47*night);
  });
 }
 return Object.assign(result,{lifts:k.lifts,visits:k.visits,bikeBays:k.bikeBays});
}
