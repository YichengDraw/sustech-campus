// Local coordinates are metres. +X points towards the launcher, +Y is up,
// +Z is to the right of a player facing the net. p is the centre of mass.
// The skirt points along n, from the cork towards the feather tips.
import {Vector3,Quaternion} from 'three';
export const V=(x,y,z)=>new Vector3(x,y,z);
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const g=9.81,airLength=4.60,mass=.005,ballR=.013,corkArm=.017;
export const skirtR=.030,tail=.061,postZ=3.093,postR=.0247;
export const netTop=z=>1.524+.026*Math.min(1,(z/3.05)**2);
const UP=V(0,1,0);
const inertia=.029**2; // transverse moment divided by mass
const rotLeverage=.020/inertia;
const v0=V(),v1=V(),v2=V(),v3=V(),v4=V(),spin=V(),force=V(),turn=new Quaternion();

// Midpoint update for gravity and aerodynamic drag. At rest the acceleration
// stays finite, and the terminal fall speed is sqrt(g L), about 6.72 m/s.
export function airStep(p,v,dt,factor=1){
 const h=.5*dt,rate=v.length()*factor/airLength;
 v0.copy(v).multiplyScalar(1-rate*h);v0.y-=g*h;
 p.addScaledVector(v0,dt);
 v.addScaledVector(v0,-dt*v0.length()*factor/airLength);v.y-=dt*g;
}
export function shotAt(x0,y0,z0,x1,y1,z1,speed,angle){
 const dx=x1-x0,dz=z1-z0,len=Math.hypot(dx,dz),flat=speed*Math.cos(angle);
 const a=V(),b=V(flat,speed*Math.sin(angle),0);
 const dt=1/300;
 let last=0,high=y0,time=0,net=0;
 while(a.x<len&&time<3&&a.y>-y0-1){
  last=a.x;airStep(a,b,dt);time+=dt;
  if(high<y0+a.y)high=y0+a.y;
  if(last<=-x0*len/dx&&a.x>=-x0*len/dx)net=a.y+y0;
 }
 if(a.x<len)return {err:-100,time};
 const d=(a.x-len)/b.x;
 return {err:y0+a.y-d*b.y-y1,high,net,angle,time:time-d,velocity:V(flat*dx/len,speed*Math.sin(angle),flat*dz/len)};
}
// Only the launcher controls the initial speed and elevation. Once free,
// the shuttle is never interpolated to a target or redirected in mid-air.
export function feed(p,target,speed=33.42){
 let a=.025,b=.776,s;
 for(let i=0;i<19;i++){
  s=shotAt(p.x,p.y,p.z,target.x,target.y,target.z,speed,(a+b)*.5);
  if(s.err<0)a=(a+b)*.5;else b=(a+b)*.5;
 }
 return s;
}
export class Shuttle {
 constructor(){
  this.p=V();this.v=V();this.n=V();this.q=new Quaternion();this.w=V();
  this.previous=V();this.oldAxis=V();this.startCork=V();this.oldV=V();
  this.netLoad={z:0,y:0,time:8,weight:0};
  this.reset(V(),V(1,0,0));
 }
 reset(p,v){
  this.p.copy(p);this.v.copy(v);this.n.copy(v).normalize().negate();
  this.q.setFromUnitVectors(UP,this.n);this.w.setScalar(0);this.roll=0;this.t=0;
  this.net=false;this.passed=false;this.netSplice=false;this.bounced=false;
  this.floorTime=-1;this.drop=null;this.strike=null;this.rest=false;
  this.netLoad.time=8;this.netLoad.weight=0;this.side=p.x>=0?1:-1;
  return this;
 }
 cork(out){return out.copy(this.p).addScaledVector(this.n,-corkArm);}
 integrate(dt,contact=true){
  this.netLoad.time+=dt;
  if(this.rest)return;
  const {p,v,n,q,w}=this;
  this.t+=dt;this.previous.copy(p);this.oldAxis.copy(n);this.oldV.copy(v);
  this.cork(this.startCork);
  const speed=v.length(),axis=v1.copy(v).normalize().negate();
  const c=clamp(axis.dot(n),-1,1);
  const alignment=1+.164*(1-c*c);
  // The drag centre lies aft of the centre of mass. The pressure torque
  // and damping vanish with speed. The shaft is free to overshoot.
  const accel=alignment*speed*speed/airLength;
  force.crossVectors(n,axis).multiplyScalar(rotLeverage*accel);
  w.addScaledVector(force,dt).multiplyScalar(Math.exp(-(speed*1.91+.143)*dt));
  w.addScaledVector(n,-w.dot(n));
  this.roll+=(-speed*2.81*this.n.dot(axis)-this.roll)*(1-Math.exp(-dt*(speed*1.77+1.35)));
  spin.copy(w).addScaledVector(n,this.roll);
  const rate=spin.length();
  if(rate>.00001){
   turn.setFromAxisAngle(spin.multiplyScalar(1/rate),rate*dt);
   q.premultiply(turn).normalize();
   n.copy(UP).applyQuaternion(q);
  }
  airStep(p,v,dt,alignment);
  if(contact){this.board();this.ground(dt);}
 }
 // Signed support distance along the outward normal of a contact plane.
 // The forward support is either on the rounded cork or on the skirt rim.
 support(axis,arm){
  const c=axis.dot(this.n),r=Math.sqrt(Math.max(0,1-c*c)),b=-corkArm*c-ballR,a=tail*c-skirtR*r;
  if(b<=a){arm.copy(this.n).multiplyScalar(-corkArm).addScaledVector(axis,-ballR);return true;}
  arm.copy(this.n).multiplyScalar(tail);
  if(r>.0001)arm.addScaledVector(v4.copy(axis).addScaledVector(this.n,-c),-skirtR/r);
  return false;
 }
 bounce(axis,arm,e,mu){
  // The normal impulse uses the effective mass at the actual contact
  // point. Tangential impulse is capped by a Coulomb friction cone.
  const c=v1.crossVectors(this.w,arm).add(this.v);
  const speed=c.dot(axis);
  if(speed>=0)return 0;
  const lever=v2.crossVectors(arm,axis);
  const j=-(1+e)*speed/(1+lever.lengthSq()/inertia);
  this.v.addScaledVector(axis,j);this.w.addScaledVector(lever,j/inertia);
  const tangent=c.addScaledVector(axis,-speed);
  const t=tangent.length();
  if(t>.0001){
   tangent.multiplyScalar(1/t);
   const l=lever.crossVectors(arm,tangent);
   const f=-Math.min(mu*j,t/(1+l.lengthSq()/inertia));
   this.v.addScaledVector(tangent,f);this.w.addScaledVector(l,f/inertia);
  }
  return j;
 }
 ground(dt){
  const arm=v3;
  const nose=this.support(UP,arm),penetration=this.p.y+arm.y;
  if(penetration>.0001)return;
  if(this.floorTime<0){
   this.floorTime=this.t;this.bounced=true;
   this.drop={x:this.p.x+arm.x,z:this.p.z+arm.z,vy:this.v.y,time:this.t,nose};
  }
  this.p.y-=penetration;
  const j=this.bounce(UP,arm,nose?.318:.116,nose?.41:.58);
  this.w.multiplyScalar(Math.exp(-7.33*dt-.067*j));
  this.roll*=Math.exp(-14.1*dt);
  if(this.t-this.floorTime>.34&&this.v.length()<.18&&this.w.length()<6){
   this.v.setScalar(0);this.w.setScalar(0);this.roll=0;this.rest=true;
  }
 }
 board(){
  const {p,v}=this;
  if(this.bounced||Math.abs(p.x)>.193)return;
  // Posts use their cylindrical profile instead of the plane of the net.
  const zsign=Math.sign(p.z);
  if(Math.abs(Math.abs(p.z)-postZ)<.091&&p.y<1.581){
   const normal=spin.set(p.x,0,p.z-zsign*postZ),d=normal.length();
   if(d>.00001){
    normal.multiplyScalar(1/d);
    this.support(normal,v3);const h=d+v3.dot(normal)-postR;
    if(h<0){p.addScaledVector(normal,-h);this.bounce(normal,v3,.264,.238);this.net=true;return;}
   }
  }
  if(Math.abs(p.z)>3.093)return;
  const top=netTop(p.z);
  if(p.y>top+.094||p.y<top-.837){
   if(this.side*p.x<-.079){if(this.strike&&p.x>0&&p.y>top)this.passed=true;this.side=-this.side;}
   return;
  }
  const s=this.side,normal=spin.set(s,0,0),nose=this.support(normal,v3);
  const d=(p.x+v3.x)*s;
  if(d>0)return;
  const yd=p.y+v3.y;
  if(yd>top&&p.y>top){
    // A skimming shuttle can clip the top tape and continue over it.
    const before=this.previous;
    const w0=clamp((before.x+s*.0001)/(before.x-p.x||.00001),0,1);
    const y=before.y+(p.y-before.y)*w0;
    const h=Math.min(y,p.y);
    const touch=Math.min(h-top-corkArm*this.n.y-ballR,h-top+tail*this.n.y-skirtR*Math.sqrt(Math.max(0,1-this.n.y*this.n.y)));
    if(touch<0&&!this.netSplice){
     this.netSplice=true;
     normal.set(.61*s,1,0).normalize();
     this.support(normal,v3);
     this.bounce(normal,v3,.312,.217);this.flex(v.x>0?1:-1,top);
    }
    if(p.x*s<-.076){if(this.strike&&p.x>0)this.passed=true;this.side=-this.side;}
    return;
  }
  if(yd<top-.769&&p.y<top-.763)return;
  const load=Math.abs(v.x);
  p.x-=d*s;
  normal.set(s,0,0);
  this.bounce(normal,v3,nose?.116:.062,.42);
  v.x=s*Math.abs(v.x)*.34;v.y*=.39;v.z*=.514;
  this.w.multiplyScalar(.41);
  if(!this.net)this.flex(-s,yd,load);
  this.net=true;
 }
 flex(s,y,load=Math.abs(this.v.x)){
  Object.assign(this.netLoad,{time:0,z:this.p.z,y,weight:s*clamp(load*.015,.026,.196)});
 }
}

