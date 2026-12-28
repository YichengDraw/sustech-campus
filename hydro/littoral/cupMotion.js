import {landing} from './cupLanding.js';
// Dominant lateral mode of a circular tank, NASA 19690005221, eq. (1).
// Approximate the tapered cup at its instantaneous undisturbed radius.
// x,z are world slopes of the surface normal, dx,dz their rates of change.
const g=9.81,base=.04,rim=.055,height=.107;
export function rock(state,p,dt){
 let s=state.slosh;
 if(!s||Math.hypot(p.x-s.px,p.z-s.pz)>.19+dt*6){
  s=state.slosh={px:p.x,pz:p.z,same:0,lastX:0,lastZ:0,x:0,z:0,dx:0,dz:0,vx:0,vz:0,ux:0,uz:0,tiltX:0,tiltZ:0,spill:0};
  return s
 }
 if(dt<=0)return s;
 // A 30 Hz display repeats each hand pose for two physics steps. Use the
 // last observed velocity through the engine's six-step catch-up window.
 let x=0,z=0;
 if(p.x===s.px&&p.z===s.pz){
  if(++s.same<6){x=s.lastX;z=s.lastZ}
 }else{
  const elapsed=s.same<6?(s.same+1)*dt:dt;
  s.same=0;
  x=s.lastX=(p.x-s.px)/elapsed;z=s.lastZ=(p.z-s.pz)/elapsed;
  s.px=p.x;s.pz=p.z
 }
 const a=1-Math.exp(-dt/.048),b=1-Math.exp(-dt/.086);
 s.vx+=a*(x-s.vx);s.vz+=a*(z-s.vz);
 const ax=b*(s.vx-s.ux),az=b*(s.vz-s.uz);
 s.ux+=ax;s.uz+=az;
 if(Math.abs(ax)+Math.abs(az)+Math.abs(s.x)+Math.abs(s.z)+Math.abs(s.dx)+Math.abs(s.dz)<.00001){
  s.x=s.z=s.dx=s.dz=s.tiltX=s.tiltZ=0;return s
 }
 const r=Math.cbrt(base**3+state.fill*(rim**3-base**3)),h=(r-base)*height/(rim-base);
 const k=1.841/r,omega2=g*k*Math.tanh(k*h),decay=.217*Math.sqrt(omega2);
 const omega=Math.sqrt(omega2-decay*decay),e=Math.exp(-decay*dt);
 const cos=e*Math.cos(omega*dt),sin=e*Math.sin(omega*dt)/omega;
 // Exact damped oscillator for constant acceleration over this step.
 // The water rises opposite to acceleration. Hard turns break the wave
 // instead of letting the linear solution turn the surface upside down.
 const tx=ax/(dt*g),tz=az/(dt*g),j=cos+decay*sin,l=cos-decay*sin;
 const rx=s.x-tx,rz=s.z-tz;
 s.x=tx+j*rx+sin*s.dx;s.z=tz+j*rz+sin*s.dz;
 s.dx=l*s.dx-sin*omega2*rx;s.dz=l*s.dz-sin*omega2*rz;
 const scale=1/Math.sqrt(1+(s.x*s.x+s.z*s.z)/.37**2);
 s.tiltX=s.x*scale;s.tiltZ=s.z*scale;
 return s
}

// Extra outflow from the crest crossing the rim. The static tilt and lake
// exchange are handled in drinking.js. Approximate the head over the wet arc
// by a parabola. Integrating h^(3/2) replaces the peak by 3pi/16 of it.
export function overflow(state,q,dt,section,capacity,inside){
 const s=state.slosh,tx=s.tiltX,tz=s.tiltZ;
 if(tx*tx+tz*tz<1e-7||state.fill<.18)return;
 const ax=2*(q.x*q.y-q.z*q.w),ay=1-2*(q.x*q.x+q.z*q.z),az=2*(q.y*q.z+q.x*q.w);
 const f=1/Math.sqrt(1+tx*tx+tz*tz),v=(ax*tx+ay+az*tz)*f;
 if(v>=ay||v<.45)return;
 const u=Math.sqrt(1-v*v);
 const lip=section(inside,.059*v-rim*u,u,v);
 const excess=state.fill*capacity-lip.volume;
 if(excess<=0)return;
 const head=Math.min(excess/Math.max(.0035,lip.plane),2*rim*u);
 const arc=2*rim*Math.acos(Math.max(-1,1-head/(rim*u)));
 const volume=Math.min(excess,.61*Math.PI/8*arc*head*Math.sqrt(2*g*head)*dt);
 state.fill-=volume/capacity;
 // World position and velocity of the wet side of the rolled lip.
 const x=(ax*v-tx*f)/u,y=(ay*v-f)/u,z=(az*v-tz*f)/u;
 s.spill+=volume;
 s.ox=.059*ax+.062*x;s.oy=.059*ay+.062*y;s.oz=.059*az+.062*z;
 const speed=.58*Math.sqrt(2*g*head);
 s.wx=s.vx+speed*x;s.wy=speed*y;s.wz=s.vz+speed*z
}

// One instanced draw, allocated only after the first visible overflow.
// Adjacent samples form the thin sheet rolling over the lip. A stretched
// thread breaks into smaller drops as the samples separate in free fall.
export function beads(T,cup,mat){
 const count=48,mesh=new T.InstancedMesh(new T.SphereGeometry(1,7,5),mat,count+1);
 mesh.name='杯沿溢水';mesh.frustumCulled=false;mesh.visible=false;cup.add(mesh);
 const pool=Array.from({length:count},()=>({age:1}));
 const tmp=new T.Object3D(),axis=new T.Vector3(0,1,0),pos=new T.Vector3(),along=new T.Vector3(),prev=new T.Vector3();
 let tail=0,size=0,trail,alive=false;
 function drop(r,length){
  tmp.quaternion.setFromUnitVectors(axis,along.normalize());
  tmp.scale.set(r,length,.82*r);tmp.updateMatrix();
  mesh.setMatrixAt(size++,tmp.matrix)
 }
 function strand(a,b,r){
  along.subVectors(a,b);
  const d=along.length();
  if(d<.0001||d>.049)return false;
  tmp.position.lerpVectors(a,b,.5);drop(r,d*.69+.25*r);return true
 }
 return (dt,s,inverse,camera)=>{
  if(alive)alive=trail.tick(dt,camera);
  if(!s){if(mesh.visible)for(const a of pool)a.age=1;mesh.visible=false;return}
  if(dt<=0||!mesh.visible&&s.spill<=6e-8)return;
  const c=cup.position;
  mesh.quaternion.copy(inverse);size=0;
  for(const a of pool)a.age+=dt;
  if(s.spill>6e-8){
   const a=pool[tail++%count],j=.53*Math.sin(tail*.93);
   a.age=0;
   a.x=c.x+s.ox;a.y=c.y+s.oy;a.z=c.z+s.oz;
   a.vx=s.wx-s.oz*j;a.vz=s.wz+s.ox*j;a.vy=s.wy+.043*j;
   a.r=Math.min(.0041,.46*Math.cbrt(s.spill*.2387324));
   trail??=landing(T);
   a.end=trail?.send(a,s.spill,dt)??.215;alive=!!trail
   s.spill=0;
   prev.set(s.ox,s.oy,s.oz);
   pos.copy(prev).multiplyScalar(.90);pos.y=s.oy+.0014;
   strand(pos,prev,a.r)
  }
  let last=1;
  for(let i=0;i<count;i++){
   const a=pool[(tail+count-1-i)%count],t=a.age;
   if(t>.82)break;
   if(t>=a.end)continue;
   pos.set(a.x+t*a.vx-c.x,a.y+t*(a.vy-.5*g*t)-c.y,a.z+t*a.vz-c.z);
   if(t>.215||pos.lengthSq()>.143){
    // Keep fine detached drops on the same parabola through impact.
    if((tail-i)%3===0){
     along.set(a.vx-s.vx,a.vy-g*t,a.vz-s.vz);
     tmp.position.copy(pos);drop(.51*a.r,a.r+.0013*along.length())
    }
    continue
   }
   const r=a.r*(1-2.4*t);
   const joined=t<.112&&t-last<.04&&last<t&&strand(pos,prev,r);
   if(!joined&&t>0&&((tail-i)%2||t<.085)){
    along.set(a.vx-s.vx,a.vy-g*t-.08,a.vz-s.vz);
    tmp.position.copy(pos);drop(.77*r,r*(1.37+along.length()*.41))
   }
   prev.copy(pos);last=t
  }
  mesh.count=size;mesh.visible=size>0;
  if(size)mesh.instanceMatrix.needsUpdate=true
 }
}
