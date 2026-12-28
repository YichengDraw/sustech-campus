import {pathHints} from './paths.js';
import {fieldProps} from './props.js';
import {kit} from '../science/kit.js';
import {groveMaterials} from './materials.js';
import {platforms} from './platforms.js';
import {trails} from './trails.js';
import {forestFloor} from './roots.js';
import {orchard} from './orchard.js';

export function buildGrove(args){
 const k=kit({...args,ground:0,frame:{x:0,z:0,a:0,name:'步道公园'}},groveMaterials(args));
 k.H=args.H;k.out.extraTrees=[];k.out.lights=[];k.out.parkActions=[];
 const bins=new Map(),regions=[];
 // Spatial cells share their geometry by material and can be culled independently.
 k.nearby=(x,z,fn,layer=0)=>{
   let e=layer===0?76:49,ix=Math.floor(x/e),iz=Math.floor(z/e),id=layer+'/'+ix+'/'+iz,bin=bins.get(id);
   if(!bin){
     bin=new k.T.Group();bin.name=['山径与平台','林下近景','低枝、花草与铺地'][layer]+' '+ix+' '+iz;
     bins.set(id,bin);k.group.add(bin);
     regions.push([bin,ix*e,iz*e,e,[137,79,35][layer]]);
   }
   k.under(bin,fn)
 };
 k.out.tick=(_dt,_t,x,y,z)=>{
   for(const [g,x0,z0,d,range] of regions)
     g.visible=Math.max(x0-x,x-x0-d,0)**2+Math.max(z0-z,z-z0-d,0)**2+Math.max(y-58,0)**2<range**2
 };
 fieldProps(k);pathHints(k);platforms(k);trails(k);orchard(k);forestFloor(k);
 return k.finish()
}
