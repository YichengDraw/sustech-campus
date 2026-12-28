import {meetingRooms} from "./oRooms.js";
import {spine} from './oSpine.js';
import {arrival,plaza,pools} from './oCourt.js';
import {admin,oriented} from './frame.js';
import {officeRoofs} from './oRoof.js';
import {officeFacade} from './oFacade.js';
export function office(K,art,doors,controls,items){
 const k=oriented(K,admin);
 const shell=()=>{
   officeRoofs(K);officeFacade(K,art);spine(k,art,doors);arrival(k,art);pools(k);plaza(k,art)
 };
 const body=k.zone('办公楼 · 四座屋顶',35,23,824,shell);
 meetingRooms(K,art,controls,items);
 const reduced=new K.T.Group();reduced.name='办公楼 · 远景';
 K.far.add(reduced);
 k.under(reduced,()=>{officeRoofs(K,true);officeFacade(K,art,true)});
 const [x,z]=admin.p(35,23);
 return {body,reduced,x,z}
}
