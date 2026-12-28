import {switches} from '../science/switches.js';
import {recordCeilings,fitReflections} from '../science/specular.js';
import {floors} from './floor-reflections.js';
import {installLightMaps} from '../science/charts.js';
import {reflection} from './mirror.js';
import {grounds} from './grounds.js';
import {interiorA} from './fitout.js';
import {addDetails,furniture,looseItems} from "./details.js";
import {interiorB} from "./training.js";
import {kit} from '../science/kit.js';
import {palette} from '../science/materials.js';
import {circulation} from '../science/circulation.js';
import {lightScene} from '../science/lighting.js';
import {frame,ground,X,Z,C,S,B} from './frame.js';
import {hospital} from './hospital.js';
import {temporary} from './modules.js';
import {localLights} from './shellkit.js';
import {finishes,wayfinding} from './palette.js';

export function buildAnnex(args){
 const k=kit({...args,ground,frame},palette(args.THREE,true));
 recordCeilings(k);
 k.Y=(u,v)=>{
   const [x,,z]=k.world(u,0,v);
   return args.H?args.H(x,z)-ground:v<-3?.25:0
 };
 finishes(k,args);k.art=wayfinding(k);k.doors=circulation(k,k.art);localLights(k);
 addDetails(k);k.F=furniture(k);k.items=looseItems(k);
 hospital(k);temporary(k);interiorB(k);interiorA(k);grounds(k);
 const eastEnd={p:(u,v)=>[-v,u],a:-Math.PI/2};
 switches(k,[
   {name:'教学样板间',space:eastEnd,range:[13.847,-29.598,21.747,-11.419,B[0]-.012,B[1]-.107],
    buttons:[[14.475,B[0]+1.329,-29.556]]},
   {name:'二层讨论室',space:eastEnd,range:[72.489,-29.602,80.189,-11.461,B[1]-.014,B[2]-.117],
    buttons:[[74.122,B[1]+1.363,-29.549]]}
 ]);
 lightScene(k,args.data?.['annex-light.bin'],{origin:[X,ground,Z],c:C,s:S,key:'annexField',enclosed:['woodBoard']},reflection(k,args.data?.['annex-probes.bin']));
 fitReflections(k,floors,23.5);
 return installLightMaps(k,k.finish(),args.data?.['annex-surface.bin'])
}
