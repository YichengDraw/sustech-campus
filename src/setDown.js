import {T,V,clamp,smooth} from './base.js';

// G lowers a cup or a book to a reachable supporting plane. The same key
// still releases a prop normally away from furniture. Book stacks on
// the checkout pad can also support a volume if the stack is at rest.
export function supportPose(o,p,camera,valid){
 const k=o.grasp.kind;
 if(p.swim||p.game||p.lift||p.bike||p.fly||p.charging||p.speed>.79||p.pitch>.22||p.pitch<-1.49||
   (k!=='handle'&&k!=='sheet'&&k!=='tray'))return;
 const h=(o.cylinder?.[0]||o.size[1])*.5,r=o.cylinder?.[1]||0;
 const X=r||o.size[0]*.5,Z=r||o.size[2]*.5,s=Math.sin(p.yaw),c=Math.cos(p.yaw);
 const eye=camera.position,w=p.world,hand=o.mesh.position,mesh=o.mesh;
 const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),-p.yaw+(k==='handle'?(o.name==='瓷杯'?-2.834:-.14):0));
 const down=V(0,-1,0);
 const test=(x,z)=>{
   const ray=w.ray(V(x,eye.y-.07,z),down,1.175,o.col);
   if(ray&&ray.normal.y>.996&&valid(ray.col)&&(!ray.col.parent()?.isDynamic()||(o.reading&&o.isBookSupport?.(ray.col))))return ray.p.y;
 };
 const a=hand.x-eye.x,b=hand.z-eye.z;
 const g0=clamp(a*s-b*c,.431,.59),u0=clamp(c*a+s*b,-.248,.248);
 const candidates=[[g0,u0],[.561,u0],[.674,u0],[.57,.046],[.664,.034],[.574,-.124],[.609,.249],[.723,.124],[.467,0]];
 const at=o.supportTarget?.(eye,p.lookDirection());
 if(at)candidates.unshift([(at[0]-eye.x)*s-(at[2]-eye.z)*c,(at[0]-eye.x)*c+(at[2]-eye.z)*s]);
 const radial=r>0,scale=radial?.79:.805;
 for(const [g,u] of candidates){
   const x=eye.x+g*s+u*c,z=eye.z-g*c+u*s,y=test(x,z);
   if(y===undefined||y<eye.y-1.128||y>eye.y-.225||y<hand.y-h-.796||y>hand.y+h+.095)continue;
   let ok=true;
   for(const [i,j] of radial?[[1,0],[0,1],[-1,0],[0,-1]]:[[-1,-1],[-1,1],[1,1],[1,-1]]){
     const l=test(x+(i*X*c+j*Z*s)*scale,z+(i*X*s-j*Z*c)*scale);
     if(l===undefined||Math.abs(l-y)>.008){ok=false;break}
   }
   if(!ok)continue;
   const to=V(x,y+h+.003,z);
   const delta=to.clone().sub(hand);
   // Sweep the whole cylinder/cuboid down to the surface. A tray edge
   // touching another prop invalidates that location even if the ray passes.
   const sweep=w.world.castShape(hand,q,delta,o.col.shape,.001,1,true,undefined,undefined,w.capsule,w.player,valid);
   if(sweep&&sweep.time_of_impact<.999)continue;
   if(w.world.intersectionWithShape(to,q,o.col.shape,undefined,undefined,w.capsule,w.player,valid))continue;
   return {from:hand.clone(),start:mesh.quaternion.clone(),to,q,camera:eye.clone(),angle:p.yaw,
            elapsed:0,duration:.213+delta.length()*.275}
 }
}
export function lowerProp(p,o,a,dt,camera,valid){
 if(a.camera.distanceToSquared(camera.position)>.162**2||Math.cos(p.yaw-a.angle)<.936)return -1;
 const mesh=o.mesh;
 const f=clamp((a.elapsed+=dt)/a.duration,0,1),step=f*f*f*(10-15*f+6*f*f);
 const at=a.from.clone().lerp(a.to,step);
 const q=a.start.clone().slerp(a.q,smooth(0,.649,f));
 if(p.world.world.intersectionWithShape(at,q,o.col.shape,undefined,undefined,p.world.capsule,p.world.player,valid))return -1;
 mesh.position.copy(at);mesh.quaternion.copy(q);
 return f===1?1:0
}
