import {V,TAU,clamp,lerp,D} from './base.js';
// Both palms and their local wakes share one cycle, stepped with the player.
// Coordinates are in the swimmer's horizontal frame. The head turn while
// looking down does not lift either hand out of the water.
export function breaststroke(){
 const arm={phase:0,width:.106,drop:.24,reach:.37,draw:0,bob:0,contacts:0};
 function reset(){arm.phase=0;arm.contacts=0;arm.bob=0}
 function step(dt,x,z,depth,velocity,water,yaw,dive,moving,loaded){
  const vx=velocity.x-(water.vx||0),vz=velocity.z-(water.vz||0);
  const speed=clamp(Math.hypot(vx,vz)/1.59,0,1.36),old=arm.phase;
  const rate=.372+speed*.484;
  arm.phase=(old+dt*rate)%1;
  const theta=arm.phase*TAU,reach=.5+.5*Math.cos(theta),draw=arm.draw=Math.max(0,Math.sin(theta));
  arm.bob=.022*Math.cos(theta-.81)+.006*Math.sin(theta*2);
  arm.width=.102+(.254+.061*speed)*draw;
  arm.drop=.243+.12*draw-.023*Math.sin(theta*2);
  arm.reach=.077+reach*(.205+.178*speed);
  if(!moving||dive>.19||depth<1.22||depth>1.58||speed<.08)return;
  if(loaded){
   if(old<.26&&arm.phase>=.26||old<.76&&arm.phase>=.76){
    D.splash(x,z,.46,{kind:'swim',k:water.k});D.sound?.splash(.138)
   }
   return
  }
  // The extended hands catch the surface and sweep outwards and down.
  // Flyback is submerged. Only the kick leaves a weaker wake aft.
  if(old<.087&&arm.phase>=.087){
   let sn=Math.sin(yaw),cs=Math.cos(yaw);
   for(let s of [-1,1]){
    const du=s*(arm.width+.015),v=arm.reach+.092;
    const lateral=s*(.254+.061*speed)*Math.cos(theta)*rate*TAU;
    const retract=-(.205+.178*speed)*.5*Math.sin(theta)*rate*TAU;
    const down=(.12*Math.cos(theta)-.046*Math.cos(theta*2))*rate*TAU;
    D.splash(x+cs*du+sn*v,z+sn*du-cs*v,clamp(.36*speed,.088,.55),
     {kind:'stroke',contact:true,k:water.k,radius:.086,mass:1.56,
      vx:vx+cs*lateral+sn*retract,vy:-down,vz:vz+sn*lateral-cs*retract});
    arm.contacts++
   }
   D.sound?.splash(.115+.107*speed)
  }else if(old<.54&&arm.phase>=.54){
   D.splash(x-.245*Math.sin(yaw),z+.245*Math.cos(yaw),.302*speed,
    {kind:'swim',contact:true,k:water.k,radius:.116,vx,vy:-.325,vz})
  }
 }
 return Object.assign(arm,{step,reset})
}
