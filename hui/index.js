import {serveTables} from '../center/foodService.js';
import {earthHall} from './earthHall.js';
import {exhibitionLighting} from './projectionLighting.js';
import {lightRooms} from './lighting.js';
import {districtVisibility} from './visibility.js';
import {innovation} from "./innovation.js";
import {illuminate} from './illumination.js';
import {Kit} from '../center/kit.js';
import {glazing} from '../src/glazing.js';
import {furnish} from '../center/furniture.js';
import {leaves} from '../center/foliage.js';
import {planting} from '../lakeside/planting.js';
import {decor} from '../lakeside/inside.js';
import {blocks,core} from './body.js';
import {finishes} from './finishes.js';
import {envelope} from './exterior.js';
import {mailCourt} from './mail.js';
import {canteen} from './dining.js';
import {roomMaterials} from './furnishings.js';
import {rooms} from './rooms.js';
import {streetMat} from './street.js';
import {service} from './service.js';
import {courtyard} from './court.js';
import {wisdom} from './wisdom.js';
import {addFleet} from './fleet.js';
export function buildHui(args){
 const k=new Kit({ground:45,...args});k.group.name='慧园与创园';
 k.visits=[];k.lifts=[];k.bikeBays=[];k.H=args.H;k.climate=args.climate;
 leaves(k);furnish(k);decor(k);planting(k);finishes(k);roomMaterials(k);k.publicUnits=[];
 const site=blocks(k,args.features);
 for(let f of site){
  if(f.key==='H7'){mailCourt(f);continue;}
  core(f);envelope(f);
  if(f.key==='C2')canteen(f);
  rooms(f);
  if(f.key==='C9')earthHall(f);
  f.spawn(f.name+' · 门厅',f.entry,f.d-.94,f.b,f.entry,-1.7,f.b+1.29);
 }
 const By=Object.fromEntries(site.map(q=>[q.key,q]));
 streetMat(k);wisdom(k,By);courtyard(k,By);service(k,By);innovation(k,By);addFleet(k);
 illuminate(k,args.data);districtVisibility(k,site,By);
 const scope={gallery304:39,longview:1721,parking:58,vines:162,charging:42,pickets:73,grove:66,aprons:238,lanterns:77,cycles:33,kiosk:23,canteen:26,main:525,fenestra:514,sashes:56,equipment:58,port:109,lobby:26,clinic:18,hall:22,stairs:26,plantroom:127,hoses:38,gallery:116,mail:19,ribbon:299,garden:61,fins:180};
 for(const b of k.batches.values()){
  b.scope=b.zone.startsWith('space')?27:scope[b.zone];
  if(b.cast)b.localShadows=true;
 }
 const install=lightRooms(k);exhibitionLighting(k);serveTables(k,true);
 // Finish clones the shape materials for fixed sidelights. Install the same
 // coating on them and the swinging panes before those copies are made.
 let off;
 if(k.silvered?.length&&args.climate){
   off=glazing([k.mm.glass,k.mm.glaze,k.mm.outsideLeaf,...(k.silverDoors??[])],k.silvered);
 }
 const result=install(k.finish());
 if(off){
   const close=result.dispose;result.dispose=()=>{off();close()}
 }
 return {...result,staff:k.foodStaff,restaurant:k.restaurant,lifts:k.lifts,bikeBays:k.bikeBays,visits:k.visits,gallery304:k.gallery304,lecture412:k.lecture412};
}
