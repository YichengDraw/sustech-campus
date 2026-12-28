import {outerStreet,streetKeys} from './outerStreet.js';
import {interiorQuery} from './interior.js';
import {innovationPark,innovationKeys} from './iPark.js';
import {playArch} from './promenadeShow.js';
import {autoGates} from './autogates.js';
import {railGlass} from './railGlass.js';
import {floorReflection} from './marble.js';
import {decorateStation} from './stationFittings.js';
import {galleryVisibility} from './gallery.js';
import {southern,southKeys} from './south.js';
import {addFleet} from '../hui/fleet.js';
import {townLight} from './townLight.js';
import {tanglangTown,townKeys,townFrame,levels,connections as mallLinks} from './town.js';
import {conveyors} from './escalator.js';
import {boulevard} from './gardens.js';
import {hub} from './worldhub.js';
import {bookPlan,bookBuild} from './pages.js';
import {marketMaterials} from './arcade.js';
import {Skyline} from './highrise.js';
import {changyuan,changyuanKeys} from './yujing.js';
import {towers,bnKeys,kdKeys,podiumKeys} from './avenue.js';
import {illumination} from './illumination.js';
import {connections} from './connections.js';
import * as T from 'three';
import {Kit} from '../center/kit.js';
import {baseY,stations} from './line.js';
import {viaduct} from './viaduct.js';
import {metroMaterials,platforms} from './platform.js';
import {transit} from './service.js';
import {terminals} from './station.js';
export const ids=['417249215','414564717',...kdKeys,...bnKeys,...podiumKeys,...townKeys,...southKeys,...innovationKeys,...changyuanKeys,...streetKeys];
function lod(k){
 const scopes={viaduct:1669,mast:271,rail:249,fastener:57,platformTrack:155,pier:1083,catenary:142,shell:287,skin:223,canopy:147,train:124,hall:96,street:169,bridge:198};
 for(const b of k.batches.values()){
  b.scope=scopes[b.zone.replace(/^S\d-/,'')]||104;
  if(b.cast)b.localShadows=true;
 }
 k.updaters.push((dt,t,camera)=>{
  for(let s of stations){
   const d=Math.hypot(camera.position.x-s.origin[0],camera.position.z-s.origin[1],.784*(camera.position.y-s.platform-baseY));
   for(const [key,r]of Object.entries({shell:1410,skin:344,canopy:221,train:177,hall:148,street:314,bridge:429})){
    const g=k.zones['S'+s.i+'-'+key];if(g)g.visible=d<r;
   }
  }
 });
}
export function buildTanglang(args){
 const k=new Kit({...args,ground:baseY,denseLabels:true});
 k.visits=[];k.lifts=[];k.bikeBays=[];k.H=args.H;k.cloudReflection=args.climate;k.group.name='塘朗 · 学苑大道与留仙大道';
 metroMaterials(k);viaduct(k);terminals(k);connections(k);
 const metro=transit(k);platforms(k,metro);decorateStation(k);illumination(k,args.data);
 const city=new Skyline(k,args.features);
 const folio=bookPlan(city);marketMaterials(k);towers(city);hub(city,folio);boulevard(city);tanglangTown(city);playArch(city,townFrame(k),levels[0]);const autoDoors=[...autoGates(city,townFrame(k),mallLinks,levels[0])];southern(city);const office=innovationPark(city,autoDoors,args.data);changyuan(city);outerStreet(city);const book=bookBuild(city,folio,autoDoors,args.data);addFleet(k);const mirror=townLight(townFrame(k),args.data,args.assets);const railMirror=railGlass(k,args.assets);const floor=args.data?.['tanglang-light.bin']?floorReflection(townFrame(k)):null;city.finalize();galleryVisibility(townFrame(k));const belts=conveyors(k);lod(k);
 const outside=interiorQuery(k,office);const cullInterior=(x,y,z)=>book?.locate?.(x,y,z)||outside(x,y,z);
 const atlas=k.atlas.lookup.size,stage=k.finish();
 // Keep these frames in the same order as the six irradiance volumes.
 const house=townFrame(null);
 const lights=(o,base=0)=>[o.origin[0],k.ground+base,o.origin[1],o.angle??o.a];
 const lightBases=[...stations.map(s=>lights(s,s.base)),lights(house),...office.plans.map(o=>lights(o,o.base))];
 if(book)lightBases.push(lights(book));
 return {...stage,lightBases,dispose(){floor?.dispose();book?.dispose?.();railMirror.dispose();mirror.dispose();office.dispose();belts.dispose();metro.sceneAudio.dispose();stage.dispose();},visits:k.visits,autoDoors,book,office,cullInterior,lifts:k.lifts,bikeBays:k.bikeBays,metro,atlas,stations,belts,townFrame:house,
  far:new T.Group()};
}
