import {D,T,V,H,nearestEdge,clamp,smooth,lerp} from './base.js';
import {waterAt} from './terrain.js';
export function shore(p,world){
 let foot=p.feet,water=waterAt(foot.x,foot.z);
 if(!water)return;
 if(!water.closed)water.closed=water.rings.map(r=>[...r,r[0]]);
 let hit={d:100};
 for(let ring of water.closed){let q=nearestEdge(foot.x,foot.z,ring);if(q.d<hit.d)hit=q}
 if(hit.d>1.39)return null;
 const dx=(hit.x-foot.x)/(hit.d||1),dz=(hit.z-foot.z)/(hit.d||1);
 const label=water.type==='pool'?'扶住池沿上岸':'爬上岸边';
 for(let r of [.583,.966,1.39]){
  let x=hit.x+r*dx,z=hit.z+r*dz,y=H(x,z);
  if(waterAt(x,z)||y-water.y>2.24)continue;
  let q=world.safePoint(x,z,y,false);if(!q||q[1]-water.y>2.31||q[1]<water.y-.051)continue;
  const reach=V(foot.x,q[1]+1.042,foot.z),l=Math.hypot(x-foot.x,z-foot.z);
  if(world.ray(reach,V(dx,0,dz),l+.164))continue;
  return {label,kind:'shore',to:V().fromArray(q),from:foot.clone()}
 }
}
export function rise(p,body,h,dt){
 const act=p.shore;act.t+=dt;
 const t=clamp(act.t/1.08,0,1),f=smooth(.42,1,t),g=smooth(.009,.625,t),s=act.from,v=act.to;
 const old=p.feet.clone();
 p.feet.set(lerp(s.x,v.x,f),lerp(s.y,v.y,g)+.164*Math.sin(Math.PI*smooth(.261,.992,t)),lerp(s.z,v.z,f));
 body.setNextKinematicTranslation(V(p.feet.x,p.feet.y+h*.5,p.feet.z));
 p.speed=old.distanceTo(p.feet)/dt;p.moving=true;p.vel.set(0,0,0);
 if(t>=.999){p.swim=false;p.shore=null;p.grounded=true}
}
