// Closed offices behind the outer facade only. The doors, atrium and meeting
// rooms reached by a visitor use real furnishings and transparent windows.
import {closedRooms} from '../science/rooms.js';
import {glassBay as bay} from '../academic/fabric.js';

export function offices(K){
 closedRooms(K,{tint:[.709,.916,1.057],sky:1.172,transmission:.947,metalness:.243,roughness:.125,occupied:.467});
}
export function glassBay(J,f,l,r,y,h,options={}){
 if(options.glazing!=='glass')return bay(J,f,l,r,y,h,options);
 const n=Math.max(1,Math.round((r-l)/(options.pitch??1.42))),part=(r-l)/n;
 const split=h>5.75?Math.max(2,Math.round(h/4.47)):1;
 const fold=part<1.735&&n>1?2:1;
 let index=0,seed=0;
 function side(key,a,b,bot,top,off,color,uv,spec){
   const j=index++%fold,count=Math.min(n-index+j+1,fold);
   if(options.seminar)return f.side('window',a,b,bot,top,off,color,uv);
   if(!j)seed=spec[2];
   // Share a single room and light source across both halves of a paired
   // window. Aperture size in kit.js is divided by the UV interval.
   const coord=count>1?[j/count,0,(j+1)/count,0,(j+1)/count,1,j/count,1]:uv;
   for(let floor=0;floor<split;floor++){
     const edge=i=>split===2&&i===1?bot+(options.transom??(top-bot)*.5):bot+(top-bot)*i/split;
     const id=(seed+.381966*floor)%1;
     f.side(key,a,b,edge(floor),edge(floor+1),off,color,coord,[f.c,f.s,id,1])
   }
 }
 return bay(J,{...f,side},l,r,y,h,options)
}
