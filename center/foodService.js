// Meals are ordinary campus rigid bodies. Keep the common grip, order,
// chopstick, fluid and tray-return behaviour on both sides of the lake.
import * as T from 'three';
import {visitors} from './foodDay.js';
import {lunchService} from '../collegeLife/lunch.js';
export function serveTables(k,staff=false){
 if(k.rawBake||!k.foodOrders?.length)return;
 const service=lunchService({THREE:T,toys:k.toys,loose:k.loose??=new T.Group(),material:staff?k.mm.food:k.mm.read,shadowMap:k.mm.ao.map});
 const stations=[];
 for(const order of k.foodOrders){
  const {cook,dish,yaw,base,target,label,serving,meal}=order;
  const tray=service.serve(serving,yaw,dish);
  const station=service.handoff({cook,tray,base,yaw});
  const pad={pos:target,reach:2.372,label:label+' · 取'+meal,...station};
  k.interact.push(pad);
  stations.push({...order,tray,pad});
 }
 const eligible=staff?/教工餐厅 · 用餐/:/^在(中心餐厅|西式快餐区)就座$/;
 const tables=k.seating.filter(s=>eligible.test(s.label)&&service.seat(s));
 const returns=k.foodReturns.map(([pos,yaw])=>service.collect(pos,yaw));
 visitors(k,service,tables,staff);
 k.restaurant={stations,tables,returns};
 k.updaters.push(service.update);
}
