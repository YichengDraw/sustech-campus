// Use the player's own field-of-view control. Moving away, warping, or changing
// zoom by hand releases the lens. It never takes over movement or pointer input.
import {wrap,smooth} from '../src/base.js';

export function observation({name,pos,point,zoom=2.58,hint,range=3.1,onUse}){
 let held=null;
 const at=()=>typeof point==='function'?point():point;
 function reset(){
   if(!held)return;
   if(Math.abs(held.p.zoom-held.zoom)<.002&&held.p.here===held.here)
     held.p.zoom=held.old;
   held=null;
 }
 const sensor={
   pos,reach:range,label:()=>held?'收起望远镜':'用望远镜看'+name,
   when:p=>{
     if(held&&p===held.p)return true;
     const d=p.lookDirection(),q=at();
     const dx=q[0]-p.feet.x,dy=q[1]-p.feet.y-p.eye,dz=q[2]-p.feet.z;
     return !p.fly&&!p.swim&&!p.seat&&!p.bike&&!p.bus&&!p.boat&&d.x*dx+d.y*dy+d.z*dz>.72*Math.hypot(dx,dy,dz);
   },
   action(p){
     if(held){reset();return '已收起望远镜'}
     let aim=at(),dx=aim[0]-p.feet.x,dz=aim[2]-p.feet.z;
     let yaw=wrap(Math.atan2(dx,-dz)-p.yaw),pitch=Math.atan2(aim[1]-p.feet.y-p.eye,Math.hypot(dx,dz))-p.pitch;
     held={p,here:p.here,old:p.zoom,zoom,x:p.feet.x,z:p.feet.z,frac:0,age:0,yaw,pitch};
     p.zoom=zoom;p.activity?.();onUse?.(p);
     return hint||'移动视线观察，按 E 收起望远镜'
   }
 };
 function update(dt){
   if(!held)return;
   const h=held,p=h.p;
   if(p.fly||p.swim||p.seat||p.bike||p.bus||p.boat||p.here!==h.here||Math.abs(p.zoom-h.zoom)>.002||
      Math.hypot(p.feet.x-h.x,p.feet.z-h.z)>.92){reset();return}
   if(h.frac<1){
     h.age+=Math.max(0,dt);
     const f=smooth(0,.33,h.age),a=(f-h.frac)*h.zoom;
     p.rotate(h.yaw*a,h.pitch*a);h.frac=f
   }
 }
 return {sensor,update,reset,get active(){return !!held}}
}

