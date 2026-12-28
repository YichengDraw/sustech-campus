import {fixedCells} from './hulls.js';
import R from '@dimforge/rapier3d-compat';
import {T,V,vec,PI,D,H,clamp,smooth,lerp,signal as U,rad} from './base.js';
import {nets} from './cotton.js';
import {windFlight} from './airflow.js';
import {drainVessel} from '../hydro/littoral/drinking.js';
import {floatBody} from './buoyancy.js';
export const initPhysics=()=>R.init();
const Q=new T.Quaternion(),v=V(),zero={x:0,y:0,z:0},STEP=1/60;
const yaw=y=>({x:0,y:Math.sin(y*.5),z:0,w:Math.cos(y*.5)});
function meshShape(m){
 let g=m.geometry,p=g?.attributes.position;if(!p||p.count<3)return;
 m.updateWorldMatrix(true,false);
 let t=p.clone();t.applyMatrix4(m.matrixWorld);
 let ind=g.index?.array;
 if(!ind){
  ind=new Uint32Array(p.count);
  for(let i=0;i<p.count;i++)ind[i]=i
 }else if(ind.BYTES_PER_ELEMENT!==4)ind=new Uint32Array(ind);
 return R.ColliderDesc.trimesh(new Float32Array(t.array),ind)
}
function pose(o){
 let pivot=o.pivot;pivot.updateWorldMatrix(true,false);
 pivot.getWorldQuaternion(o.rot);
 o.center.fromArray(o.offset).applyMatrix4(pivot.matrixWorld);
}
function solid(w,o){
 let c;
 if(o.mesh)c=meshShape(o.mesh);
 else if(o.size&&o.center){
  if(!o.size.every(x=>x>0))return;
  c=R.ColliderDesc.cuboid(...o.size.map(k=>k*.5)).setTranslation(...o.center);
  if(o.yaw)c.setRotation(yaw(o.yaw));
  if(o.quaternion)c.setRotation(o.quaternion);
 }else if(o.cylinder)c=R.ColliderDesc.cylinder(o.cylinder[0]*.5,o.cylinder[1]).setTranslation(...o.center);
 if(c){
   if(o.net)c.setRestitutionCombineRule(R.CoefficientCombineRule.Multiply);
   let obj=w.createCollider(c.setFriction(o.friction??.74).setRestitution(o.restitution??.09));
   if(o.track){
    o.col=obj;
    if(o.active===false){const {x,y,z}=obj.translation();obj.setTranslation({x,y:y-218,z})}
   }
 }
}
function hinge(w,o,isDoor){
 o.rot=new T.Quaternion();o.center=V();pose(o);
 if(isDoor){o.rest=o.pivot.rotation.y;o.open=false;o.phase=0;o.speed=0}
 // An idle door stays in the broad phase as a solid. Only drive the motor
 // through Rapier while a panel actually moves, preserving its full swept pose.
 o.resting=(isDoor||o.parkWhenClosed)&&!o.deck&&!o.person&&!( __DEV__&&location.search.includes('motorAlways=1'));
 let def=o.resting?R.RigidBodyDesc.fixed():R.RigidBodyDesc.kinematicPositionBased();
 o.body=w.createRigidBody(def.setTranslation(o.center.x,o.center.y,o.center.z).setRotation(o.rot));
 if(o.deck)o.body.setBodyType(R.RigidBodyType.Fixed,true);
 o.col=w.createCollider((o.person?R.ColliderDesc.capsule(o.seated?.247:.573,o.seated?.205:.238):R.ColliderDesc.cuboid(...o.size.map(d=>Math.max(.02,d*.5)))).setFriction(.58),o.body);if(o.person)o.body.setEnabled(false);
}
function park(o){
 if(!o.driving)return;
 o.body.setBodyType(R.RigidBodyType.Fixed,true);o.driving=false
}
function obstacle(w,o){
 if(o.resting&&!o.driving){
  o.body.setBodyType(R.RigidBodyType.KinematicPositionBased,true);o.driving=true
 }
 pose(o);o.body.setNextKinematicTranslation(o.center);o.body.setNextKinematicRotation(o.rot)
}
function rigid(w,o){
 let b=o.body=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(...o.pos).setCcdEnabled(true).setCanSleep(true));
 let c=o.hull?R.ColliderDesc.convexHull(o.hull):null;
 c??=o.cylinder?R.ColliderDesc.cylinder(o.cylinder[0]*.5,o.cylinder[1]):o.size?R.ColliderDesc.cuboid(...o.size.map(x=>x*.5)):R.ColliderDesc.ball(o.radius);
 o.col=w.createCollider(c.setFriction(o.friction??.64).setMass(o.mass??.61).setRestitution(o.bounce??(o.size?.12:.78)).setRestitutionCombineRule(o.sport==='football'||o.sport==='tennis'?R.CoefficientCombineRule.Average:R.CoefficientCombineRule.Max),b);
 b.setLinearDamping(o.drag??.086);b.setAngularDamping(.46);
 o.last=vec(o.pos);o.floor=H(o.pos[0],o.pos[2]);
 o.substeps=w.numSolverIterations;
 const initial=o.quat??yaw(o.yaw||0);b.setRotation(initial,true);
 o.reset=()=>{
  o.wetGear?.dry()
  if(o.vessel)o.vessel.fill=0;
  o.dropOrigin=null;o.floor=H(o.pos[0],o.pos[2]);
  if(o.homeGroup){o.homeGroup.add(o.mesh);o.homeGroup=null}
  o.immersed=0;o.wakeNext=0;
  if(o.enabled===false){o.mesh.visible=false;b.setEnabled(false);if(o.shadow)o.shadow.visible=false;return}
  b.setEnabled(true);b.setRotation(initial,true);b.setTranslation(vec(o.pos),true);if(o.shadow)o.shadow.visible=true;b.setLinvel(zero,true);b.setAngvel(zero,true);o.last.fromArray(o.pos);o.shot=false};
 if(o.enabled===false)o.reset()
}
function fromRay(w,p,d,range,ex,other=null){
 let hit=w.castRayAndGetNormal(new R.Ray(p,d),range,true,undefined,undefined,ex,undefined,other?c=>c.handle!==other.handle:undefined);
 return hit&&{col:hit.collider,t:hit.timeOfImpact,normal:hit.normal,p:V().copy(p).addScaledVector(d,hit.timeOfImpact)}
}
const DOWN={x:0,y:-1,z:0},UP={x:0,y:1,z:0};
export function dynamics(camera){
 let world=new R.World({x:0,y:-9.81,z:0});world.timestep=STEP;
 world.integrationParameters.maxCcdSubsteps=3;
 const q=R.ColliderDesc.trimesh(D.land.verts,D.land.indices);
 world.createCollider(q.setFriction(.785).setRestitution(.03).setRestitutionCombineRule(R.CoefficientCombineRule.Max));
 if(__DEV__&&location.search.includes('loosephysics'))for(let o of D.colliders)solid(world,o);
 else fixedCells(R,world,solid);
 for(let o of D.doors)hinge(world,o,true);
 for(let o of D.kinematics)hinge(world,o,false);
 for(let o of D.toys)rigid(world,o);
 const height=1.774,wide=.282;
 let ctrl=world.createCharacterController(.012);
 ctrl.enableAutostep(.308,.143,false);ctrl.enableSnapToGround(.32);
 ctrl.setMaxSlopeClimbAngle(46.5*rad);ctrl.setMinSlopeSlideAngle(52*rad);
 ctrl.setApplyImpulsesToDynamicBodies(true);ctrl.setCharacterMass(66);
 let player=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(-60,24,472));
 let capsule=world.createCollider(R.ColliderDesc.capsule(height/2-wide,wide).setFriction(.63),player);
 world.step();
 const ray=(p,d,range=80,other)=>fromRay(world,p,d,range,capsule,other);
 const floor=(x,y,z,depth=200)=>ray({x,y,z},DOWN,depth);
 const free=(p,r=wide,h=height)=>!world.intersectionWithShape(p,Q,new R.Capsule(h*.5-r,r),undefined,undefined,capsule);
 function safePoint(x,z,y,radial=true){
   let h=Number.isFinite(y)?y:H(x,z);
   for(let j=0;j<(radial?57:1);j++){
    let a=j*2.399963,r=j===0?0:.63+Math.floor((j-1)*.125)*.807,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;
    let k=floor(px,h+.64,pz,3.7);
    if(!k||Math.abs(k.normal.y)<.6)continue;
    let pos=V(px,k.p.y+.029+height*.5,pz);
    if(free(pos,wide+.029,height-.008))return [px,k.p.y+.023,pz]
   }
   return null
 }
 function place(p){
  player.setEnabled(true);
  v.set(p[0],p[1]+height*.5+.017,p[2]);player.setTranslation(v,true);player.setNextKinematicTranslation(v)
 }
 function paired(o,k){return k===o||k===o.mate||k.pivot.parent===o.pivot.parent&&k.label===o.label&&k.center.distanceTo(o.center)<2.5}
 function advanceDoors(dt,leaf=null){
  for(let door of D.doors){
   if(leaf&&!paired(leaf,door))continue
   if(door.phase===(door.open?1:0)){if(door.driving)park(door);continue}
   let was=door.phase;
   door.phase=clamp(door.phase+(door.open?dt:-dt)/.81,0,1);
   let angle=door.rest+door.angle*smooth(0,1,door.phase);
   door.pivot.rotation.y=angle;
   pose(door);
   let p=player.translation();
   if(player.isEnabled()){
    let blocked=door.guard?door.guard(p,height,wide):false;
    if(!door.guard&&Math.abs(p.y-door.center.y)<height*.5+door.size[1]*.5&&Math.hypot(p.x-door.center.x,p.z-door.center.z)<door.size[0]+1){
    let t=V().copy(p).sub(door.center).applyQuaternion(door.rot.clone().invert());
     blocked=Math.hypot(Math.max(0,Math.abs(t.x)-door.size[0]*.5),Math.max(0,Math.abs(t.z)-door.size[2]*.5))<wide+.014
    }
    if(blocked){
     door.phase=was;door.pivot.rotation.y=door.rest+door.angle*smooth(0,1,was);
     if(!door.open)door.open=true;
    }
   }
   door.pressure?.(door.phase);
   obstacle(world,door)
  }
  if(leaf)return
  for(let o of D.kinematics)if(o.active!==false){
   if(o.deck){
    let ready=o.deck.mode!=='travel',fixed=o.body.isFixed();
    if(ready){
     if(!fixed){pose(o);o.body.setTranslation(o.center,true);o.body.setBodyType(R.RigidBodyType.Fixed,true)}
    }else{if(fixed)o.body.setBodyType(R.RigidBodyType.KinematicPositionBased,true);obstacle(world,o)}
   }else obstacle(world,o);
   if(o.active===true)o.active=false
  }else if(o.driving)park(o);
 }
 function toggle(o,silent=false){
   let target=!o.open;
   for(let k of D.doors)if(paired(o,k)){
    k.open=target
   }
   if(!silent)D.sound?.door(target,o.center);
   if(o.locker)return target?'16 号临时柜已打开':'正在关上柜门';
   return target?'门已打开':'正在关门'
 }
 function simulateProps(dt,held,feedback){
   for(let t of D.toys){
    if(t===held&&t.vessel)drainVessel(t,dt,D.hydro);
    if(t===held||t.enabled===false)continue;
    if(!t.body.isSleeping()){
     let p=t.body.translation(),a=t.body.linvel(),r=t.radius||.18,L=t.last;
     if(t.moved)t.moved(p,L,feedback);
     if(t.velY<-1.2&&a.y>0&&p.y-L.y<.16&&camera.position.distanceToSquared(L)<400)D.sound?.bounce(-t.velY,L,t.game||t.sport||t.size&&"object");
     if(t.shot&&t.game==='basket'){
      for(let h of D.hoops)if(h.enabled!==false&&L.y>=h.y&&p.y<h.y){
       let u=(L.y-h.y)/(L.y-p.y);
       if(Math.hypot(L.x+(p.x-L.x)*u-h.x,L.z+(p.z-L.z)*u-h.z)<h.radius-r*.946){
        h.scored=U.time.value;t.shot=false;feedback('进球！  '+(++D.score)+'  球');D.sound?.point();
       }
      }
     }
     let wet=floatBody(t,p,a,dt,camera);
     if(!wet&&t.shot)windFlight(t,p,a,dt);
     if(!wet&&p.y<t.floor+r+.03&&a.x*a.x+a.z*a.z<20&&t.radius&&!t.size){
      let factor=Math.exp(-dt*.58);
      // Rolling contact acts on an already moving ball. Let Rapier settle a ball at rest.
      t.body.setAngvel({x:a.z/r*factor,y:t.body.angvel().y*.986,z:-a.x/r*factor},false);
     }
     if(p.y<-12||p.x< -1107||p.x>1587||p.z< -1747||p.z>1059){t.reset();continue}
     if(wet)t.shot=false;
     t.velY=a.y;L.copy(p)
    }
   }
   nets(dt,held,camera.position)
 }
 function sync(held){
  for(let o of D.toys){
   if(o===held||o.enabled===false)continue;
   let p=o.body.translation();
   if(o.mesh){
    o.mesh.position.copy(p);o.mesh.quaternion.copy(o.body.rotation())
   }
   if(o.shadow){
    if(!o.body.isSleeping()){
     let at=ray(p,DOWN,50,o.col);
     if(at)o.floor=at.p.y
    }
    o.shadow.position.set(p.x,o.floor+.012,p.z);
    o.shadow.material.opacity=.63/(1+Math.abs(p.y-o.floor)*1.8);
    o.shadow.visible=!o.immersed&&p.y>o.floor
   }
  }
 }
 // A temporary copy can be dropped into the lake without moving a prop in use.
 function specimen(base,pos,scene){
  const {radius,size,hull,mass,displacer,drag,bounce,friction,yaw,quat,cylinder}=base
  const mesh=base.mesh.clone(true),o={radius,size,hull,mass,displacer,drag,bounce,friction,yaw,quat,cylinder,pos,mesh}
  if(base.wetGear)mesh.material=base.wetGear.base
  mesh.visible=true;mesh.position.fromArray(pos)
  rigid(world,o);mesh.quaternion.copy(o.body.rotation())
  scene.add(mesh);D.toys.push(o)
  o.remove=()=>{
   const i=D.toys.indexOf(o)
   if(i===-1)return
   D.toys.splice(i,1);o.wetGear?.dispose();mesh.removeFromParent();world.removeRigidBody(o.body)
  }
  return o
 }
 D.score=0;
 return {specimen,world,ctrl,player,capsule,height,wide,ray,free,place,toggle,floor,safePoint,advanceDoors,simulateProps,sync,dt:STEP,UP,DOWN}
}

