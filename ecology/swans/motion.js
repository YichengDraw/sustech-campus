// Guiding curves are anchored to the mapped shoreline. Distance, heading,
// acceleration and evasive turns are integrated separately for each bird.
import * as T from 'three';
import {billWater} from './drops.js';
import {clamp,lerp,wrap,smooth,D,nearestEdge} from '../../src/base.js';
const s=Math.sin,c=Math.cos,hyp=Math.hypot;

// Unit tangent, a local normal and metres along a closed path.
function lane(points){
  const guide=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true);
  guide.arcLengthDivisions=720;
  const length=guide.getLength(),N=Math.ceil(length*8),p=guide.getSpacedPoints(N);
  return function sample(dist,offset,out){
    const n=((dist/length)%1+1)%1*N,i=n|0,t=n-i;
    let a=p[i],b=p[i+1],u=p[(i+N-1)%N],v=p[(i+2)%N];
    let dx=lerp(b.x-u.x,v.x-a.x,t),dz=lerp(b.z-u.z,v.z-a.z,t),l=hyp(dx,dz);
    dx/=l;dz/=l;
    out.x=lerp(a.x,b.x,t)+dz*offset;
    out.z=lerp(a.z,b.z,t)-dx*offset;
    out.dx=dx;out.dz=dz;
    return out
  }
}
function change(v,goal,rate,dt){return v+clamp(goal-v,-rate*dt,rate*dt)}
function avoid(a,b,l,r,force){
  if(l>=r)return;
  const k=(1-l/r)*force/Math.max(.035,l);
  a.vx+=(a.x-b.x)*k;a.vz+=(a.z-b.z)*k
}
function easing(t,start,end,width){
  return smooth(start,start+width,t)*(1-smooth(end-width,end,t))
}
function clearView(o,p){
  const dx=o.x-p.feet.x,dz=o.z-p.feet.z;
  return (hyp(dx,dz)<1||(dx*s(p.yaw)-dz*c(p.yaw))>.73*hyp(dx,dz))
}
export function flock({key,route,level,spec,kind='黑天鹅',speed=.349,area,scale=1}){
  const path=lane(route),group=new T.Group();
  const margin=.48+.77*scale;
  const shores=D.g?.water?.find(o=>o.k===key)?.rings.map(r=>[...r,r[0]])??[];
  group.name=kind+' · 水面';
  let time=0,walk=0,lastSeen=-1,visible=false;
  const birds=spec.map(({rig,scale,delay,offset,phase},i)=>{
    const bird={rig,delay,offset,phase,waterKey:key,x:0,z:0,scale,speed,dx:0,dz:0,theta:0,
      goal:{},vx:0,vz:0,turn:0,attention:0,dip:0,gaze:0,until:0,xf:0,zf:0};
    path(-delay,offset,bird);bird.theta=Math.atan2(bird.dz,bird.dx);
    group.add(rig.root);
    return bird
  });
  const water=billWater(key,level,birds.length);group.add(water.drops);
  const interact=birds.map((b,i)=>({
    label:'观察'+kind,reach:5.94,pos:[b.x,level+b.scale*.53,b.z],mobile:true,
    when:p=>group.visible&&!p.boat&&!p.seat&&!p.bus&&!p.bike&&clearView(b,p),
    action:p=>{
      b.until=time+4.1;b.xf=p.feet.x;b.zf=p.feet.z;
      return b.rig.info||'黑天鹅抬起了头。看它红喙前端的一圈白纹。'
    }
  }));
  function aim(b,p){
    const t=time+b.phase;
    const offset=b.offset+(.087*s(.37*t)+.046*c(.86*t))*scale;
    const q=path(walk-b.delay+.74*scale,offset,b.goal);
    const dx=q.x-b.x,dz=q.z-b.z;
    const f=1/Math.max(.25*scale,hyp(dx,dz));
    b.vx=dx*f;b.vz=dz*f;
    let pressure=0;
    for(let other of birds){
      if(other===b)continue;
      const d=hyp(b.x-other.x,b.z-other.z);
      avoid(b,other,d,1.34*scale,3.84);
      const look=.82;
      const future={x:other.x+(other.dx*other.speed-b.dx*b.speed)*look,z:other.z+(other.dz*other.speed-b.dz*b.speed)*look};
      avoid(b,future,hyp(b.x-future.x,b.z-future.z),1.06*scale,1.92)
    }
    for(const edge of shores){
      const bank=nearestEdge(b.x,b.z,edge);
      avoid(b,bank,bank.d,margin+.62,2.23);
    }
    const distance=hyp(b.x-p.x,b.z-p.z);
    if(p.y<level+1.75&&p.y>level-1.6){
      pressure=1-smooth(.74*scale,2.4*scale+.46,distance);
      avoid(b,p,distance,2.31*scale+.4,3.5);
      if(pressure>.05){
        // A small lateral component breaks a head-on standstill.
        const side=Math.sign(b.vx*(p.z-b.z)-b.vz*(p.x-b.x))||1;
        b.vx+=pressure*b.dz*side*.83;b.vz-=pressure*b.dx*side*.83
      }
    }
    let alert=b.until>time?1:0;
    const feed=easing((t+7.6)%17.66,11.8,15.21,1.07);
    b.targetDip=feed*(1-alert)*(1-pressure);
    b.look=Math.max(alert,pressure);
    const lead=path(walk-b.delay,offset,b.goal);
    const forward=(lead.x-b.x)*lead.dx+(lead.z-b.z)*lead.dz;
    const speed0=speed*(1+.19*c(t*.61)+.094*s(t*2.31)-.035*c(.32*t));
    b.want=clamp(speed0+forward*.51,speed*.41,speed*1.75)*(1-.67*b.targetDip)*(1-.41*alert)+.57*pressure;
    b.targetTurn=wrap(Math.atan2(b.vz,b.vx)-b.theta);
    const X=alert?b.xf:p.x,Z=alert?b.zf:p.z;
    const towards=clamp(-wrap(Math.atan2(Z-b.z,X-b.x)-b.theta),-1.13,1.13);
    b.targetGaze=lerp(.24*s(t*.97)+.095*c(.34*t)-b.turn*.39,towards,b.look);
  }
  function space(a,b,dMin,both=false){
    let dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz);
    if(d>=dMin||d<1e-6)return;
    const f=(dMin-d)*(both?.5:1)/d;
    a.x+=dx*f;a.z+=dz*f;
    if(both){b.x-=dx*f;b.z-=dz*f}
  }
  function step(dt,p){
    time+=dt;
    walk+=dt*speed*(.88+.111*c(time*.29)-.099*s(time*.73));
    for(let b of birds)aim(b,p);
    for(let b of birds){
      b.speed=change(b.speed,b.want,.48*scale,dt);
      b.turn=change(b.turn,clamp(b.targetTurn*2.71,-1.88,1.88),5.41,dt);
      b.theta=wrap(b.theta+b.turn*dt);
      b.dx=c(b.theta);b.dz=s(b.theta);
      b.x+=b.dx*b.speed*dt;b.z+=b.dz*b.speed*dt;
      b.attention=change(b.attention,b.look,1.72,dt);
      b.gaze=change(b.gaze,b.targetGaze,1.51,dt);
      b.dip=change(b.dip,b.targetDip,1.49,dt)
    }
    // Keep both keel footprints outside each other and clear of the shallow
    // planted strip even when a swimmer holds position in the lane.
    for(let i=0;i<birds.length;i++){
      const b=birds[i];
      if(p.y<level+1.75&&p.y>level-1.6)space(b,p,.33+.40*scale);
      for(let j=i+1;j<birds.length;j++)space(b,birds[j],.889*scale,true);
      for(const edge of shores)space(b,nearestEdge(b.x,b.z,edge),margin)
    }
  }
  function update(dt,t,camera,night=0){
    const p=camera.position;
    // Reset out of view, so an arrival from another district starts by the bank.
    if(!visible&&lastSeen>0&&t-lastSeen>25){
      time=0;walk=0;lastSeen=-1;
      for(let b of birds){
        path(-b.delay,b.offset,b);b.theta=Math.atan2(b.dz,b.dx);
        b.dip=b.attention=b.gaze=b.turn=b.until=b.remaining=0;b.wet=false;b.speed=speed;
        const w=b.wake;w.x=b.x;w.z=b.z;w.dx=b.dx;w.dz=b.dz;w.speed=0
      }
    }
    if(!p||hyp(p.x-area[0],p.z-area[1],p.y-level)>area[2]){
      group.visible=false;visible=false;
      return
    }
    group.visible=visible=true;lastSeen=t;
    dt=Math.min(dt,.25);
    while(dt>.00001){const h=Math.min(dt,.033334);step(h,p);dt-=h}
    for(let i=0;i<birds.length;i++){
      const b=birds[i],r=b.rig.root;
      const d=hyp(p.x-b.x,p.z-b.z,p.y-level);
      r.position.set(b.x,level,b.z);r.rotation.y=-b.theta;
      const pos=interact[i].pos;
      pos[0]=b.x;pos[2]=b.z;
      b.rig.pose(time+b.phase,d,b.dip,b.attention,b.gaze,b.speed,b.turn);
      water.contact(b,d,time,night,t)
    }
  }
  const wakes=birds.map(b=>{
    // Pass plain numeric values to the water shader without exposing the rig.
    const state={x:b.x,z:b.z,dx:b.dx,dz:b.dz,scale:b.scale,speed:0,waterKey:key};
    b.wake=state;return state
  });
  function frame(...args){
    update(...args);
    if(!group.visible)return;
    water.finish(args[1]);
    for(let b of birds){
      const w=b.wake;w.x=b.x;w.z=b.z;w.dx=b.dx;w.dz=b.dz;w.speed=b.speed
    }
  }
  return {group,wakes,events:water.events,interact,update:frame}
}
