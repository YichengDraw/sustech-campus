import {D,T,signal as U} from './base.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout as halls} from '../mainrooms-probes.js';
import {layout as classes} from '../lectures-probes.js';
import scopes from '../light/scopes.json';
import {polish} from './lacquer.js';

const finish={
 indoorFloor:['floor',.041,.186,1.94],inStone:['floor',.039,.173,1.82],
 steel:['metal',.129,.258,2.27],alloy:['metal',.146,.275,2.12],aluminium:['metal',.198,.237,2.57],
 timber:['wood',.018,.043,2.73],warmWood:['wood',.027,.083,2.281],veneer:['wood',.024,.091,2.07],
 'board-leather':['wood',.016,.047,3.135],
 'administration-walnut':['wood',.045,.183,1.122],
 smoked:['glass',.161,.308,1.17],glass2:['glass',.174,.361,.781],tintedGlass:['glass',.232,.427,.79],
 bentGlass:['glass',.218,.364,.79],smokedTV:['glass',.055,.128,1.246],equipment:['floor',.018,.077,2.17]
};
export function initMirrors(){
 const booth=new WeakMap();
 const ambient=createRoomReflections({THREE:T,assets:D.assets,layout:halls});
 const lecture=createRoomReflections({THREE:T,assets:D.assets,layout:classes});
 const stats=D.mirrors={classCount:0,halls:halls.boxes.length,ready:null,materials:0};
 if(classes.boxes.length)for(let r of D.classes){
  let i=scopes.classes[r.tag];
  if(i===undefined||!classes.boxes[i])continue;
  const b=classes.boxes[i];
  if(Math.abs(b.center[1]-r.y-b.size[1]*.5)>.09||Math.hypot(b.center[0]-r.x,b.center[2]-r.z)>.27)continue;
  for(let group of [r.shell,r.furnishing,r.detail,r.door])group.traverse(m=>{if(m.isMesh)booth.set(m,i)});
  stats.classCount++
 }
 D.updates.push((dt,t,camera,night)=>{ambient.setNight(night);lecture.setNight(night)});
 stats.ready=Promise.all([ambient.ready,lecture.ready]);
 const empty=[];
 return {
  id(o,m){return finish[m.name]?booth.get(o)??-1:-1},
  apply(zone,id,m){
   const f=finish[m.name];if(!f)return;
   const [type,strength,grazing,blur]=f;
   const rooms=id>=0?[id]:scopes.scopes[zone]||empty;
   if(!rooms.length)return;
   const mirror=id>=0?lecture:ambient;
   mirror.apply(m,{type,strength,grazing,blur,rooms,distance:id>=0?23:47,reach:id>=0?.613:1.18});
   if(m.name==='administration-walnut')polish(m);
   stats.materials++;
  }
 }
}
