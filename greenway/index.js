import {galleryFinish} from './galleryFinish.js';
import {stationReflections} from './reflections.js';
import {stationOutlines} from './outline.js';
import {stationLight} from './indirect.js';
import {westStation} from './west.js';
import {eastWater,publicBubbler,dispenser} from './provisions.js';
import {eastStation} from './east.js';
import {pavilionMaterials} from './pavilion.js';
import {forestGardens,ridgeGarden,fieldGarden} from './landscape.js';
import {exercise} from './play.js';
import {printWorkshop} from './signs.js';
import {waymarks} from './waymarks.js';
import {trailForest} from './forest.js';
import {kit} from '../science/kit.js';
import {greenMaterials} from './materials.js';
import {courses,moon,crown} from './course.js';
import {deck,support} from './spans.js';
import {railing} from './rails.js';
import {crescentsOfMoon} from './overlooks.js';
import {timberLookout} from './lookout.js';
import {bridgeLanterns,pathHints} from './walk.js';

export function buildGreenway(args){
 const k=kit({...args,ground:0,frame:{x:0,z:0,a:0,name:'西丽湖国际科教城绿道'}},greenMaterials(args));
 k.H=args.H;
 Object.assign(k.out,{kinematics:[],extraTrees:[],lights:[],bridgePiers:[],routes:courses(),samples:{swings:[],seats:[],actions:[],items:[]}});
 k.stationBatches=new Map();
 const cells=new Map(),draw=[],length={base:122,metal:49,veil:49,fix:36,park:75,leaf:40};
 const range={base:398,metal:94,veil:698,fix:36,park:166,leaf:49};
 k.nearby=(x,z,layer,fn)=>{
   const step=length[layer],a=Math.floor(x/step),b=Math.floor(z/step),id=layer+'/'+a+'/'+b;
   let g=cells.get(id);
   if(!g){
     g=new k.T.Group();g.name='绿道 '+id;k.group.add(g);cells.set(id,g);
     draw.push([g,a*step,b*step,step,range[layer]**2,layer==='veil'])
   }
   k.under(g,fn);return g
 };
 const tick=[];
 k.animate=fn=>tick.push(fn);
 k.out.tick=(dt,t,x,y,z,night)=>{
   for(let [g,l,b,w,rr,far] of draw){
      let d=Math.max(0,l-x,x-l-w)**2+Math.max(0,b-z,z-b-w)**2+Math.max(0,y-107)**2;
      g.visible=d<rr&&(!far||d>=range.metal**2)
   }
   for(let fn of tick)fn(dt,t,x,y,z,night)
 };
 trailForest(k,args.data?.['greenway-forest.bin']);
 pathHints(k);printWorkshop(k);waymarks(k);exercise(k);forestGardens(k);pavilionMaterials(k);k.out.east=eastStation(k);
 k.out.east.zone('park',()=>eastWater(k,k.out.east));dispenser(k,k.out.east);
 k.out.fountain=publicBubbler(k);k.out.west=westStation(k);
 ridgeGarden(k,k.out.west);k.out.field=fieldGarden(k);
 for(let r of k.out.routes){
   if(!r.bridge)continue;
   deck(k,r);support(k,r);railing(k,r);bridgeLanterns(k,r);
   if(r.k===crown){
      timberLookout(k,r);
      const eye=r.at(402.5194,-.861,1.65),bearing=-20.9362*Math.PI/180;
      k.spawn('林冠桥',eye,[eye[0]+60*Math.sin(bearing),eye[1]-1.749,eye[2]-60*Math.cos(bearing)],'沿弯道往北看，月光桥从对面山腰穿出。','公园');
      k.spawn('林冠桥东端',r.at(7.134,-.213,1.65),r.at(29.484,0,1.54),'沿树冠向西北，绿道跨过两处山间车道。','公园');
      k.spawn('林冠桥观景廊',k.out.gallery.at(-1.109,.114,1.65),k.out.gallery.A(-1.093,7.941,1.493),'走进木格栅，在长凳上看山谷。','公园')
   }else{
      crescentsOfMoon(k,r);
      k.spawn('月光桥',r.at(164.06,-.614,1.65),r.at(173.41,-.373,1.538),'沿第一道弧形雨棚穿过山谷，两侧有木凳。','公园')
   }
   r.clear()
 }
 const out=stationLight(k,k.finish(),args.data?.['greenway-surface.bin']);
 stationOutlines(k);
 stationReflections(k,args.data?.['greenway-probes.bin']);
 galleryFinish(k);
 return out
}
