import {T,V,D,PI,clamp,smooth,signal as U} from './base.js';
import {sphereCap,boxCut,cylinderCut} from './immersion.js';
import {drainVessel,vesselCut} from '../hydro/littoral/drinking.js';
import {wetSection} from '../hydro/littoral/weight.js';
import {applyWindage} from '../hydro/littoral/windage.js';
import {trackWetGear} from './wetGear.js';
import {waterAt} from './terrain.js';
const rho=997.8,g=9.81;
const n=V(),v=V(),d=V(),a=V(),rel=V(),local=V(),arm=V(),torque=V(),omega=V(),rotation=new T.Quaternion();
// Localized impact waves are shorter than the wind waves. Use the footprint
// of the source as the decay scale for the surface-only impulse field.
const subImpact=(v,h,r)=>v?v*Math.exp(-h/Math.max(r,.04)):0;
export function waterMotion(k,x,z){
 const f=D.hydro?.sample?.(x,z,k,U.time.value);
 return f&&Number.isFinite(f.y)?f:k
}
export function surfaceAt(x,y,z,limit=1){
 const k=waterAt(x,z,false);
 if(!k||y>k.y+limit||y<k.y-k.depth-.22)return null;
 return waterMotion(k,x,z)
}
// Integrate drag using the closed form for quadratic deceleration on one
// velocity interval. The added inertia is separate from the weight of the
// displaced water. The flight model is untouched away from the surface.
export function floatBody(o,p,speed,dt,camera){
 let k=waterAt(p.x,p.z,false);
 if(!k||p.y>k.y+1.14||p.y<k.y-k.depth-.4){
  if(o.vessel)drainVessel(o,dt);
  o.immersed=0;o.wakeNext=0;return false
 }
 const water=waterMotion(k,p.x,p.z);
 n.set(water.nx||0,water.ny??1,water.nz||0).normalize();
 const zeta=(water.y-p.y)*n.y,b=o.body;
 rotation.copy(b.rotation());
 local.copy(n).applyQuaternion(rotation.invert());
 rotation.invert();
 const cut=o.vessel?vesselCut(o,zeta,local.toArray(),dt):
           o.displacer?wetSection(o.displacer,zeta,local.toArray()):
           o.cylinder?cylinderCut(...o.cylinder,zeta,local.toArray()):
           o.size?boxCut(o.size,zeta,local.toArray()):sphereCap(o.radius,zeta,local.toArray());
 const amount=cut.volume/cut.full,ratio=clamp(amount,0,1);
 if((o.immersed??0)<=.003&&ratio>.003&&(Math.abs(speed.y)>.072||Math.hypot(speed.x,speed.z)>.16)){
  const impulse=Math.abs(speed.y)*Math.sqrt(b.mass());
  D.splash?.(p.x,p.z,clamp(impulse*.281,.12,2.7),{kind:'object',k:k.k,mass:b.mass(),radius:o.radius||Math.cbrt(.2387324146*cut.full),vx:speed.x,vy:speed.y,vz:speed.z});
  if(camera.position.distanceToSquared(p)<280)D.sound?.splash(clamp(impulse*.119,.052,1.0));
  o.wakeNext=.18
 }
 o.immersed=ratio;
 if(ratio<=0)return false;
 if(o.wetGear||camera.position.distanceToSquared(p)<196)trackWetGear(o,local,zeta);
 let mass=b.mass(),displaced=rho*cut.volume;
 const added=.5*displaced,effective=mass+added,gravityStep=g*dt;
 let radius=o.radius||Math.cbrt(.2387324146*cut.full);
 const shift=gravityStep*.5*(1-1/(o.substeps||4));
 v.copy(speed);v.y+=shift;
 // Follow a material particle at the centroid of the displaced volume. The
 // equivalent disk averages the incoming wave over the wet part of the body.
 arm.fromArray(cut.center).applyQuaternion(rotation);
 const immersion=Math.max(0,(zeta-arm.dot(n))*n.y);
 const footprint=ratio<.5?Math.min(radius,Math.sqrt(Math.max(0,cut.plane)/PI)):radius;
 const orb=D.hydro?.orbit?.(p.x+arm.x,p.z+arm.z,k,immersion,footprint);
 const u=(water.vx||0)+(orb?.vx||0),w=(water.vz||0)+(orb?.vz||0);
 const y=orb?orb.vy+subImpact(water.contactVy,immersion,radius):water.vy||0;
 rel.set(v.x-u,v.y-y,v.z-w);
 let submerged=smooth(0,.86,Math.min(1,.5+.5*zeta/cut.extent));
 let cd=o.size?.992:o.cylinder?.791:.473;
 let size=PI*radius*radius;
 const area=size*(.12+.88*submerged)*Math.min(1,ratio*31);
 const drag=.5*cd*rho*area;
 const decrease=1/(1+dt*(drag*rel.length()/effective+.93*ratio));
 d.copy(rel).multiplyScalar(decrease-1);
 // Linearise buoyancy around the instantaneous waterplane. Small heave
 // oscillations radiate surface waves even when quadratic drag is tiny.
 if(cut.plane>0){
  const omega0=Math.sqrt(g*rho*cut.plane/effective);
  const heave=rel.dot(n),loss=(o.size?.236:.164)*omega0/(1+Math.abs(heave)*.31);
  d.addScaledVector(n,heave*decrease*Math.expm1(-dt*Math.min(29,loss)))
 }
 a.set(n.x*.244,1.,n.z*.244).multiplyScalar(displaced*g*dt/effective);
 a.y-=mass*g*dt/effective;
 v.add(a).add(d);
 // Waterline restoring torque and submerged rotational drag.
 if(o.size||o.cylinder){
  let impulse=a.clone().add(d).multiplyScalar(mass);impulse.y+=mass*mass*g*dt/effective;
  torque.crossVectors(arm,impulse);
  b.applyTorqueImpulse(torque,true)
 }
 applyWindage(o,p,k,v,n,zeta,rotation,effective,dt,U,D.hydro);
 omega.copy(b.angvel()).multiplyScalar(Math.exp(-dt*clamp((displaced/mass)*4.3,0,54)));
 b.setAngvel(omega,true);
 v.y+=gravityStep-shift;
 b.setLinvel(v,true);
 if(k.type==='pool')D.pool.contact?.(o,b,p,v,dt);
 o.wakeNext=(o.wakeNext||0)-dt;
 let lateral=Math.hypot(rel.x,rel.z);
 if(ratio<.96&&o.wakeNext<0&&lateral>.24){
  o.wakeNext=clamp(.142/lateral,.077,.33);
  D.splash?.(p.x,p.z,clamp(lateral*radius*.88,.052,.644),{kind:'wake',k:k.k,mass,radius,vx:speed.x,vy:speed.y,vz:speed.z})
 }
 return true
}

