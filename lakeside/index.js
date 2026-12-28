import {exteriorPanes,zhirenLight} from './zhirenGlass.js';
import {lakeLight} from './lighting.js';
import {illuminate} from './illumination.js';
import {visibility} from './visibility.js';
import {campus} from './campus.js';
import {paving} from './paving.js';
import {decor} from './inside.js';
import {halls} from './halls.js';
import {promenade} from './promenade.js';
import {Kit} from '../center/kit.js';
import {leaves} from '../center/foliage.js';
import {furnish} from '../center/furniture.js';
import {plans,base,deck,level} from './plans.js';
import {place,frameStructure} from './core.js';
import {finishes} from './finishes.js';
import {dormFloors} from './dwellings.js';
import {studies} from './study.js';
import {entrance} from './ground.js';
export function buildLakeside(args){
 const k=new Kit(args);k.group.name='湖畔一期与阅湖西岸';k.lifts=[];
 k.climate=args.climate;k.H=args.H;
 leaves(k);furnish(k);finishes(k);exteriorPanes(k);decor(k);k.bikeBays=[];k.visits=[];k.pods=[];
 const buildings=plans.map(p=>place(k,p));
 for(const f of buildings){frameStructure(f);dormFloors(f);studies(f);}
 paving(k);promenade(k);halls(k);
 for(const f of buildings)entrance(f);
 campus(k);
 k.spawn('湖畔宿舍 · 迎新桥',[-107.70,-196.93],.024,[-127.23,-218.72],5.1);
 k.spawn('湖畔宿舍 · 立心路',[-75.23,-394.52],.025,[-72.02,-410.82],6.51);
 visibility(k,buildings);illuminate(k,args.data);
 // The entire U-shaped lakeside complex changes LOD as one object. Keep
 // the roofs, screens and enclosing walls of its farthest wing present
 // while the near wing is active. Local furniture can still drop away.
 const scope={outline:1350,club:486,deck:486,garden:78,struct:486,bayGlass:341,balconies:34,sunScreen:486,transit:42,atrium:31,reading:18,solar:486,amenity:21,laundry:18,mart:27,services:16,cycles:25,suiteFit:18,clubFit:22,walk:51,grove:56,lounge:44,fitness:19,makers:20};
 for(const b of k.batches.values()){
  b.scope=scope[b.zone];
  if(!b.scope||!b.cast)continue;
  if(['services','amenity','mart','suiteFit'].includes(b.zone)&&b.mat==='alum'&&(b.type==='tube'||b.type==='round'))b.cast=false;
  else b.localShadows=true;
 }
 const install=lakeLight(k),face=zhirenLight(k),result=install(k.finish());result.facadeStats=face;result.windowRain=k.windowRain;result.lifts=k.lifts;result.bikeBays=k.bikeBays;result.visits=k.visits;return result;
}
