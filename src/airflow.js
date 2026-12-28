import {V,T,D,signal as U,clamp,smooth,ground} from './base.js';
import {exposedHull} from '../hydro/littoral/windage.js';
const up=V(0,1,0),dir=V(),eye=V(),imp=V(),pos=V(),q=new T.Quaternion();
const cache=new WeakMap();
const lengths=[1.5,3,6,11,17,24,32,41,52];
// Terrain and structures upwind determine the exposure at each active body.
// Three short local queries distinguish a roof, an open arcade and a room.
export function exposedSpeed(owner,x,y,z){
 const sp=U.wind10.value,w=U.windDir.value;
 if(sp<.015)return 0;
 let saved=cache.get(owner);
 if(!saved||Math.abs(saved.x-x)+Math.abs(saved.z-z)>.916||Math.abs(saved.y-y)>.47||saved.dx*w.x+saved.dz*w.y<.988){
  const [x0,z0,n,m,h]=D.g.grid,ny=(m-1)*h,nx=(n-1)*h,sky=D.tex.skyCover.image.data;
  let open=1;
  for(let d of lengths){
   const a=Math.floor(x-w.x*d-x0),b=Math.floor(z-w.y*d-z0);
   if(a<0||a>=nx||b<0||b>=ny)continue;
   let high=sky[(a+b*nx)*2+1]*.64516-y;
   let shelter=smooth(-.2,.96,high/(d+.8))*.66*clamp(1-d/85,.43,1);
   open=Math.min(open,1-shelter)
  }
  const test=D.player?.world?.ray;
  if(test){
   eye.set(x,y,z);
   const roof=test(eye,up,28,owner.col);
   const facing=test(eye,dir.set(-w.x,.11,-w.y).normalize(),13,owner.col);
   if(facing)open*=.175+.825*smooth(.21,13,facing.t);
   if(roof){
    const back=test(eye,dir.set(w.x,.045,w.y).normalize(),17,owner.col);
    open*=back&&facing?.034:.711
   }
  }
  const hAir=clamp(y-ground(x,z),.1,27);
  open*=Math.log1p(hAir/.035)/Math.log1p(10/.035);
  saved={x,y,z,dx:w.x,dz:w.y,open};cache.set(owner,saved)
 }
 return saved.open*sp*(U.gust?.value??1)
}
// Keep the calibrated no-wind flight and integrate the difference in
// quadratic air loading from the relative velocity in the moving air.
export function windFlight(o,p,v,dt){
 if(!o.shot||U.wind10.value<.035)return;
 const w=U.windDir.value,speed=exposedSpeed(o,p.x,p.y,p.z);
 if(speed<.037)return;
 const dx=w.x*speed-v.x,dz=w.y*speed-v.z;
 const a=Math.hypot(dx,-v.y,dz),b=Math.hypot(v.x,v.y,v.z),mass=o.body.mass();
 let shape=null;
 if(!o.radius){
  q.copy(o.body.rotation());
  shape=exposedHull(o,up,-1,q,w.x,w.y)
 }
 const area=shape?.area??Math.PI*o.radius**2,cd=o.airCd??(o.cylinder?.9:o.size?1.04:.47);
 const k=.5*1.19*cd*area*dt;
 const f=k/(1+k*a/mass);
 imp.set(a*dx+b*v.x,(b-a)*v.y,a*dz+b*v.z).multiplyScalar(f);
 if(shape){
  pos.set(p.x+shape.x,p.y+shape.y,p.z+shape.z);
  o.body.applyImpulseAtPoint(imp,pos,true)
 }else o.body.applyImpulse(imp,true)
}


// Estimate the launch correction at release. Once released the ball has the
// same free trajectory, wind and contacts as a manually aimed shot.
export function accountForWind(o,origin,initial,target,n,dt,decay,steps){
 if(U.wind10.value<.035)return;
 const c=.5*1.19*.47*Math.PI*o.radius**2*dt/o.body.mass(),w=U.windDir.value;
 const travel=dt*(1-decay**n)/(1-decay);
 const base=initial.clone();
 for(let solve=0;solve<3;solve++){
  let x=origin.x,y=origin.y,z=origin.z,dx=initial.x,dy=initial.y,dz=initial.z;
  for(let i=0;i<n;i++){
   x+=dx*dt;y+=dy*dt-9.81*dt*dt*(steps+1)/(2*steps);z+=dz*dt;
   dx*=decay;dy=(dy-9.81*dt)*decay;dz*=decay;
   const sp=exposedSpeed(o,x,y,z);
   if(sp<.037)continue;
   const u=w.x*sp-dx,v=w.y*sp-dz;
   const a=Math.hypot(u,-dy,v),b=Math.hypot(dx,dy,dz),k=c/(1+c*a);
   dx+=k*(a*u+b*dx);dy+=k*(b-a)*dy;dz+=k*(a*v+b*dz)
  }
  initial.x+=clamp((target.x-x)/travel,-1.5,1.5);
  initial.y+=clamp((target.y-y)/travel,-1.5,1.5);
  initial.z+=clamp((target.z-z)/travel,-1.5,1.5);
  if(initial.distanceToSquared(base)>7.29){initial.sub(base).setLength(2.7).add(base);break}
  if(Math.hypot(target.x-x,target.y-y,target.z-z)<.009)break
 }
}
