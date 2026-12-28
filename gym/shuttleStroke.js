// Racket coordinates are evaluated in the same court frame as the shuttle.
// The hand follows the grip anchor. No ball target or clock forces a rebound.
import {Matrix4,Quaternion} from 'three';
import {V,clamp,airStep,mass,ballR,corkArm} from './shuttleFlight.js';
export const handle=.073,shaft=.438,halfHeight=.126,halfWidth=.095;
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
const a=V(),b=V(),c=V(),d=V(),e=V(),f=V(),m=new Matrix4(),q=new Quaternion(),qa=new Quaternion();
const smooth=(v,l,h)=>{const t=clamp((v-l)/(h-l),0,1);return t*t*(3-2*t)};
export function frame(){
 return {grip:V(),n:V(),r:V(),side:V(),center:V(),wrist:V(),shoulder:V(),orient:new Quaternion()};
}
function swingAxes(n,r,alpha,beta){
 const ca=Math.cos(alpha),sa=Math.sin(alpha),cb=Math.cos(beta),sb=Math.sin(beta);
 n.set(ca,sa,0);r.set(sa*sb,-ca*sb,cb);
}
function asRotation(n,r){
 m.makeBasis(a.crossVectors(r,n),r,n);return qa.setFromRotationMatrix(m);
}
const idleN=V(.697,-.695,.18).normalize(),idleR=V(.462,.665,.598).normalize();
idleN.addScaledVector(idleR,-idleN.dot(idleR)).normalize();
const rest=asRotation(idleN,idleR).clone();
const idleGrip=V(.457,-.056,.092);
// The existing arm mesh uses a 19 mm handle radius and a wrist 81 mm
// behind the flexion centre. The handle points along the hand's +X axis.
const palmA=.0393662*.936,palmB=.081*.936;
export const roll=.414;
const sin=Math.sin(roll),cos=Math.cos(roll),handY=-palmA*cos-palmB*sin,handZ=palmA*sin-palmB*cos;
const lean=.104;
export class Stroke {
 constructor(){
  this.intent=V(.426,.206,.065);
  this.alpha=.578;this.beta=-.98;this.peak=.152;
  this.rate=29.4;this.elapsed=1;this.active=false;this.contact=false;
  this.prev=frame();this.curr=frame();this.maxReach=0;this.swingCount=0;this.closest=12;
 }
 start(bird,body){
  if(this.active)return false;
  this.elapsed=0;this.active=true;this.contact=false;this.swingCount++;this.closest=12;
  this.aim(bird,body);this.pose(this.curr,body);
  return true;
 }
 // Estimate an intercept inside the forehand reach envelope. The player
 // still has to stand in range and swing before the bird passes the body.
 aim(bird,body){
  const {yaw,pitch,p}=body,co=Math.cos(yaw),si=Math.sin(yaw);
  const pos=bird.p.clone(),vel=bird.v.clone();
  const alpha=.564+clamp(pitch,-.67,.906)*(pitch<0?.902:.49);
  const hand=this.intent;
  const shoulder=V(.019+lean,1.466,.185-lean*.312);
  const n=V(),r=V(),handleAt=V(),anchor=V();
  let best=1e6;
  this.beta=-.98;this.peak=.154;this.alpha=alpha;
  this.rate=29.591-3.41*clamp(pitch,-.41,.64);
  hand.set(.415,-.06,.073);
  for(let j=1;j<=57;j++){
   const t=j/240;airStep(pos,vel,1/240);
   if(t<.096||t>.218||bird.bounced)continue;
   // Before impact the shuttle flies cork first.
   a.copy(pos).addScaledVector(b.copy(vel).normalize(),corkArm).sub(p);
   const x=a.x*co+a.z*si,z=-a.x*si+a.z*co;
   anchor.set(x,a.y,z).sub(shoulder);
   for(let i=0;i<10;i++){
    const beta=-1.283+i*.096;
    swingAxes(n,r,alpha,beta);
    handleAt.copy(anchor).addScaledVector(r,-shaft).addScaledVector(n,-ballR);
    const reach=handleAt.length();
    const cost=(handleAt.x-.416)**2+1.32*(handleAt.y+.06)**2+.87*(handleAt.z-.078)**2+
     2*(t-.153)**2+.007*(beta+.976)**2+5*Math.max(0,reach-.501)**2+
     5*Math.max(0,.012-handleAt.z)**2;
    if(cost<best){
     best=cost;this.beta=beta;this.peak=t;
     hand.set(clamp(handleAt.x,.291,.487),clamp(handleAt.y,-.218,.273),clamp(handleAt.z,-.025,.271));
     if(hand.length()>.502)hand.setLength(.502);
    }
   }
  }
  this.error=best;
 }
 pose(out,body){
  const {p,yaw,pitch}=body,t=this.elapsed,relative=t-this.peak;
  const progress=1.041*Math.tanh(this.rate*relative/1.041);
  const s=Math.sin(progress),co=Math.cos(progress);
  const w=this.active?smooth(t,0,Math.min(.094,.84*this.peak))*(1-smooth(relative,.111,.331)):0;
  const plan=clamp(pitch,-.566,.762);
  q.setFromAxisAngle(Y,-yaw);
  const {grip,n,r,side,center,shoulder,wrist,orient}=out;
  shoulder.set(.019+lean*w,1.466,.185-.312*lean*w).applyQuaternion(q).add(p);
  a.copy(idleGrip);a.y+=plan*.257;
  grip.copy(a);
  orient.copy(rest);
  if(w>0){
   const prep=smooth(-relative,.0001,.026);
   swingAxes(n,r,this.alpha-(this.alpha+.263)*prep,this.beta+.19*prep);
   a.copy(this.intent).addScaledVector(n,.117*s);
   a.x+=.039*prep;a.z+=.135*smooth(-relative,.006,.069);a.y+=.096*smooth(-relative,.001,.068);
   a.x-=.263*(1-co);a.z-=.099*Math.max(s,0);a.y-=.093*Math.max(s,0)**2;
   grip.lerp(a,w);
   b.copy(r).multiplyScalar(co).addScaledVector(n,s);
   n.multiplyScalar(co).addScaledVector(r,-s);r.copy(b);
   orient.slerp(asRotation(n,r),w);
  }
  orient.premultiply(q);grip.applyQuaternion(q).add(shoulder);
  n.copy(Z).applyQuaternion(orient);r.copy(Y).applyQuaternion(orient);side.copy(X).applyQuaternion(orient);
  wrist.copy(grip).addScaledVector(side,handY).addScaledVector(n,handZ);
  const length=wrist.distanceTo(shoulder);
  if(length>.534){
   b.subVectors(wrist,shoulder).multiplyScalar(.534/length-1);
   wrist.add(b);grip.add(b);
  }
  this.maxReach=Math.max(this.maxReach,wrist.distanceTo(shoulder));
  center.copy(grip).addScaledVector(r,shaft);
 }
 step(bird,body,dt){
  const swap=this.prev;this.prev=this.curr;this.curr=swap;
  this.elapsed+=dt;
  if(this.elapsed>this.peak+.333)this.active=false;
  this.pose(this.curr,body);
  if(!this.active||this.contact||bird.bounced||bird.strike||bird.t<.03||
     this.elapsed<this.peak-.072||this.elapsed>this.peak+.072)return;
  if(this.contactAt(bird,dt))this.contact=true;
 }
 contactAt(bird,dt){
  const F=this.prev,G=this.curr;
  const old=a.subVectors(bird.startCork,F.center);
  const cur=bird.cork(b).sub(G.center);
  this.closest=Math.min(this.closest,cur.length());
  const d0=old.dot(F.n)-ballR,d1=cur.dot(G.n)-ballR;
  if(d0<0||d1>=0||d0-d1<1e-6)return false;
  // Relative signed distance changes sign inside this substep. Interpolate
  // the frame and cork at that instant; test the oval, not a catch radius.
  const u=d0/(d0-d1);
  const n=c.copy(F.n).lerp(G.n,u).normalize();
  const i=d.copy(F.side).lerp(G.side,u).normalize(),j=e.crossVectors(n,i);
  const r=f.copy(old).lerp(cur,u);
  const x=r.dot(i),y=r.dot(j);
  const offset=(x/halfWidth)**2+(y/halfHeight)**2;
  if(offset>1.39)return false;
  const edge=offset>1;
  const before=a.copy(F.center).addScaledVector(F.side,x).addScaledVector(F.r,y);
  const after=b.copy(G.center).addScaledVector(G.side,x).addScaledVector(G.r,y);
  const contactVelocity=after.sub(before).multiplyScalar(1/dt);
  const incoming=bird.v.clone();
  const normalSpeed=contactVelocity.dot(n)-incoming.dot(n);
  if(normalSpeed<.41)return false;
  const restitution=edge?.297:.729-.326*offset;
  const effectiveMass=.045/(1+offset*.576);
  const dv=normalSpeed*(1+restitution)/(1+mass/effectiveMass);
  const impulse=n.clone().multiplyScalar(dv);
  const slip=contactVelocity.clone().sub(incoming).addScaledVector(n,-normalSpeed);
  impulse.addScaledVector(slip,.052);
  const point=bird.startCork.clone().lerp(bird.cork(a),u).addScaledVector(n,-ballR);
  bird.v.add(impulse);
  bird.p.addScaledVector(impulse,(1-u)*dt);
  // Impulse at the cork, in front of the centre of mass. The flexible
  // strings cap the angular kick during the contact interval.
  const arm=point.clone().sub(bird.previous.clone().lerp(bird.p,u));
  arm.addScaledVector(impulse,(1-u)*u*dt);
  const spin=arm.cross(impulse).multiplyScalar(1/.00126);
  if(spin.length()>231)spin.setLength(231);
  bird.w.add(spin);
  bird.strike={time:bird.t-(1-u)*dt,when:this.elapsed-(1-u)*dt,
   point:point.toArray(),xy:[x,y],offset:Math.sqrt(offset),edge,normal:n.toArray(),
   impulse:impulse.clone().multiplyScalar(mass).toArray(),angular:spin.length(),
   incoming:incoming.toArray(),outgoing:bird.v.toArray(),strings:contactVelocity.toArray(),
   grip:F.grip.clone().lerp(G.grip,u).toArray()};
  return true;
 }
}

