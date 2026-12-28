import R from '@dimforge/rapier3d-compat';
import {D,T,H,V,clamp,wrap} from '../../src/base.js';
import {waterAt} from '../../src/terrain.js';
import {HEIGHT,FRONT,REAR,TRACK} from './chassis.js';

const vertical={x:0,y:-1,z:0},checkShape=new R.Cuboid(1.062,.823,2.46);
const baseWheels=[[1,FRONT],[-1,FRONT],[1,REAR],[-1,REAR]];
const launchOffsets=[0,6,-6,12,-12,18,-18,26];
const ray=new R.Ray(V(),vertical);

// Derive pitch and camber from the actual four tyre positions. H is used
// only as an initial estimate for the downward queries.
export function parkingPose(p,x,z,yaw,y=H(x,z),exclude=null){
  const {world,capsule}=p.world;
  const c=Math.cos(yaw),s=Math.sin(yaw),paving=[];
  let low=1e4,high=-1e4;
  for(const [d,b] of baseWheels){
    const a=d*TRACK/2;
    ray.origin.set(x+c*a-s*b,y+1.03,z+s*a+c*b);
    const t=world.castRayAndGetNormal(ray,2.265,true,R.QueryFilterFlags.ONLY_FIXED|R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,capsule,exclude);
    if(!t||t.normal.y<.869||t.timeOfImpact<.014)return;
    const h=ray.origin.y-t.timeOfImpact;
    paving.push(h);low=Math.min(low,h);high=Math.max(high,h)
  }
  const [a,b,d,e]=paving;
  if(high-low>1.005||Math.abs((a-b)-(d-e))>.191)return;
  const surface=(a+b+d+e)/4;
  if(surface<(waterAt(x,z)?.y??-1e4)-.082)return;
  const right=V(c,(a-b+d-e)/(2*TRACK),s).normalize();
  const forward=V(s,(a+b-d-e)/(2*(REAR-FRONT)),-c).normalize();
  const up=V().crossVectors(right,forward).normalize();
  if(up.y<.96)return;
  const back=V().crossVectors(right,up);
  const rot=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right,up,back));
  const center=V(x,surface+HEIGHT,z).addScaledVector(up,.505);
  if(world.intersectionWithShape(center,rot,checkShape,R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,capsule,exclude))return;
  for(const bus of D.shuttle.fleet){
    if(Math.abs(surface-bus.y)>3)continue;
    const dx=bus.x-x,dz=bus.z-z;
    if(Math.hypot(dx,dz)<8.66)return
  }
  return {x,z,yaw,rot,y:surface+.022}
}
function laneByGate(p,exclude){
  const path=D.shuttle.paths.find(q=>q.line===1);
  const origin=path.stops.find(s=>s.name==='一号门');
  for(let ds of launchOffsets){
    const {x,z,yaw,y}=path.sample(origin.s+71+ds);
    const pose=parkingPose(p,x,z,yaw,y,exclude);
    if(pose)return {...pose,name:'一号门 · 创新路'}
  }
}
function nearestRoads(x,z,yaw,outer=false){
  const roads=[];
  for(const r of D.g.roads){
    if(r.mode!=='drive'||!r.campus||r.w<3.42)continue;
    for(let i=1;i<r.pts.length;i++){
      const [u,v]=r.pts[i-1],[xx,zz]=r.pts[i],dx=xx-u,dz=zz-v;
      const length=Math.hypot(dx,dz);
      if(length<.27)continue;
      const t=clamp(((x-u)*dx+(z-v)*dz)/(length*length),0,1);
      const cx=u+t*dx,cz=v+t*dz,d=Math.hypot(cx-x,cz-z);
      if((d>228)!==outer)continue;
      const angle=Math.atan2(dx,-dz),compass=wrap(yaw-angle);
      const order=d+Math.min(Math.abs(compass),Math.PI-Math.abs(compass))*3.61+
        Math.max(0,6.5-r.w)*1.19+Math.max(0,8-length)*.37+(r.name?0:1.49);
      roads.push({x:cx,z:cz,yaw:Math.cos(compass)<0?wrap(angle+Math.PI):angle,
        offset:r.w<5.1?0:Math.min(2.778,r.w*.233),name:r.name||'校园道路',order})
    }
  }
  return roads.sort((a,b)=>a.order-b.order)
}
export function findRoad(p,x,z,yaw,exclude=null,gate=true){
  if(gate&&Math.hypot(x+60,z-472)<58){
    const approved=laneByGate(p,exclude);
    if(approved)return approved
  }
  let best=null,score=Infinity;
  // Beyond the picnic slopes or a metro platform, check the nearest
  // campus entrance before falling back to the southern sample drive.
  for(const outer of [false,true]){
    const roads=nearestRoads(x,z,yaw,outer);
    for(const road of roads){
      if(road.order>=score)break;
      for(const ds of launchOffsets){
        for(const reverse of [false,true]){
          const cost=road.order+Math.abs(ds)+(reverse?4.75:0);
          if(cost>=score)continue;
          const a=reverse?wrap(road.yaw+Math.PI):road.yaw;
          const u=road.x+Math.sin(a)*ds+Math.cos(a)*road.offset;
          const v=road.z-Math.cos(a)*ds+Math.sin(a)*road.offset;
          const pose=parkingPose(p,u,v,a,H(u,v),exclude);
          if(pose){score=cost;best={...pose,name:road.name}}
        }
      }
    }
    if(best)return best
  }
  return laneByGate(p,exclude)
}

// Exit near the driver's door, trying the other side and the boot only
// when a wall, kerb, rail, water or moving traffic makes that side unsafe.
export function exitPose(p,q){
  const {pos,right,front,heading}=q;
  const attempts=[[-2.21,.47],[-1.58,.27],[2.21,.47],[1.58,.27],[-1.65,-.84],[1.65,-.84],
    [-1.77,1.56],[1.77,1.56],[0,-3.15],[-2.51,.27],[2.51,.27],[0,3.23]];
  const a=V();
  for(const [x,u] of attempts){
    a.copy(pos).addScaledVector(right,x).addScaledVector(front,u);
    const point=p.world.safePoint(a.x,a.z,a.y-HEIGHT,false);
    if(!point||Math.abs(point[1]-(a.y-HEIGHT))>.58)continue;
    if(point[1]<(waterAt(point[0],point[2])?.y??-1e4)-.035)continue;
    if(D.shuttle.fleet.some(b=>{
      if(Math.abs(b.y-a.y)>3)return false;
      const dx=a.x-b.x,dz=a.z-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);
      const u=dx*s-dz*c;
      return Math.abs(dx*c+dz*s)<1.722&&u>-5.09&&u<5.02+b.speed
    }))continue;
    const eye=point[1]+p.eye;
    return {name:'停车下车',pos:[point[0],eye,point[2]],target:[pos.x,pos.y+.42,pos.z],allowRaw:true,heading}
  }
}

// Feed each scheduled bus a silhouette projected onto its own lane. This
// preserves the original stops, junction priorities and pairwise yielding.
// When parked, the nearer hazard can be either car or pedestrian.
export function allowTraffic(sh,q,player,parked){
  const old=sh.step,proxy={feet:V(),bike:true,fly:false,bus:null};
  function step(dt,p){
    if(p!==player||p.bus)return old(dt,p);
    const {pos,front}=q;
    for(const b of sh.fleet){
      const x=pos.x-b.x,z=pos.z-b.z;
      if(Math.abs(pos.y-b.y)>3.15||Math.max(Math.abs(x),Math.abs(z))>44){
        sh.travel(b,dt,p,sh.fleet);continue
      }
      const c=Math.cos(b.yaw),s=Math.sin(b.yaw);
      const ux=front.x*s-front.z*c,vx=front.x*c+front.z*s;
      const u=x*s-z*c,v=x*c+z*s;
      let ahead=1e4;
      for(let f=-1.45;f<1.46;f+=.725){
        const l=u+f*ux;
        if(l<.12)continue;
        const edge=v+f*vx-clamp(.5*b.curve*l*l,-3.82,3.82);
        if(Math.abs(edge)<2.246)ahead=Math.min(ahead,l)
      }
      if(ahead<1e3&&parked()){
        const dx=p.feet.x-b.x,dz=p.feet.z-b.z;
        const l=dx*s-dz*c;
        if(l>.12&&l<ahead&&Math.abs(dx*c+dz*s-clamp(.5*b.curve*l*l,-3.82,3.82))<1.858)ahead=l
      }
      let target=p;
      if(ahead<1e3){
        const curve=clamp(.5*b.curve*ahead*ahead,-3.82,3.82);
        proxy.feet.set(b.x+s*ahead+c*curve,b.y,b.z-c*ahead+s*curve);
        target=proxy
      }
      sh.travel(b,dt,target,sh.fleet)
    }
  }
  sh.step=step;
  return ()=>{if(sh.step===step)sh.step=old}
}

