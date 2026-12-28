import {solid} from './solid.js';
import {water} from './fluid.js';
import {flight} from './flight.js';
import {studio,panorama,visual} from './classroom.js';
import {section} from '../common.js';
import {artwork,ground} from './hardware.js';
import {entries,rooms,name,shell} from './shell.js';

export function buildMae(k,art,doors,P,actions){
 const ink=artwork(k);
 const env={k,art,doors,P,actions,ink},items=k.out.mae={};
 shell(env);
 env.studio=studio(k,actions);items.studio=env.studio;
 for(let [id,fn]of Object.entries({visual,panorama,flight,water,solid})){
  const r=rooms[id];
  section(k,name[id]+' · 教学设备',r,0,5.81,26,g=>{
   items[id]=fn({...env,r,g,id});
  });
 }
 items.art=ink.used();
 return items;
}

