import {T,D,signal as U,standard,col,V} from './base.js';
import {pattern,knit} from './weave.js';
const {rest,anchors,tips,physical}=pattern;
const sides=6;
function build(x,mesh){
 let g=mesh??new T.BufferGeometry(),p=g.attributes.position?.array??new Float32Array(physical*sides*6);
 let normal=g.attributes.normal?.array??new Float32Array(p.length),rgb=mesh?null:new Float32Array(p.length);
 let indices=mesh?null:new Uint16Array(physical*sides*6);
 const orange=col(0xd4492e),ivory=col(0xf6f1e6);
 let d=0;
 for(let j=0;j<physical;j++){
  const a=anchors[j],b=tips[j],idx=j*sides*2;
  const dx=x[b]-x[a],dy=x[b+1]-x[a+1],dz=x[b+2]-x[a+2],q=Math.sqrt(dx*dx+dz*dz)||1;
  const ax=-dz/q,az=dx/q,h=1/Math.sqrt(dx*dx+dy*dy+dz*dz),bx=az*dy*h,by=-q*h,bz=-ax*dy*h;
  let c=j<48?orange:ivory;
  for(let i=0;i<sides;i++){
   const an=i*Math.PI*2/sides,u=Math.cos(an),v=Math.sin(an);
   const X=ax*u+bx*v,Y=by*v,Z=az*u+bz*v;
   for(let f=0;f<2;f++){
    let start=f?b:a;
    p[d]=x[start]+X*.00243;p[d+1]=x[start+1]+Y*.00243;p[d+2]=x[start+2]+Z*.00243;
    normal[d]=X;normal[d+1]=Y;normal[d+2]=Z;
    if(rgb)c.toArray(rgb,d);
    d+=3
   }
   if(indices){
    const l=idx+i*2,r=idx+(i+1)%sides*2;
    indices.set([l,r,l+1,l+1,r,r+1],6*(j*sides+i))
   }
  }
 }
 if(!mesh){
  g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('normal',new T.BufferAttribute(normal,3).setUsage(T.DynamicDrawUsage));
  g.setAttribute('color',new T.BufferAttribute(rgb,3));
  g.setIndex(new T.BufferAttribute(indices,1));g.boundingSphere=new T.Sphere(V(0,-.166,0),.734)
 }else g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;
 return g
}
let shared,mat;
export function stringNet(group,h,inside){
 shared??=build(rest);
 mat??=standard('cotton',0xffffff,.946,.01,{side:T.DoubleSide,vertexColors:true});
 let net=new T.Mesh(shared,mat),state,changed=false,cloth=null;
 net.name='十二环编织篮网';group.add(net);
 net.position.set(h.x,h.y-.013,h.z);net.castShadow=net.receiveShadow=true;
 const r=net.position;
 const q={tx:0,ty:0,tz:0,wx:0,wy:0,wz:0},P=V(),W=V();
 h.fabric={hits:0,impulse:0,bottom:.429,elastic:0};
 h.cloth=(dt,ball,wind)=>{
  if(!state&&!wind&&!ball)return;
  if(!state){state=knit();h.fabric.positions=state.x}
  const gust=inside?0:wind*Math.min(11,U.wind10.value)*.55;
  if(ball){
   const b=ball.body,m=b.translation(),v=b.linvel(),a=b.angvel();
   q.x=m.x-r.x;q.y=m.y-r.y;q.z=m.z-r.z;
   q.tx=v.x;q.ty=v.y;q.tz=v.z;q.wx=a.x;q.wy=a.y;q.wz=a.z;
   q.radius=ball.radius;q.mass=b.mass();
  }
  const a=state.tick(dt,ball?q:null,gust*U.windDir.value.x,gust*U.windDir.value.y);
  if(ball&&a[6]){
   const b=ball.body;
   // The rim and backboard are already rigid colliders in Rapier. Only
   // apply net work below their envelope, and never feed a frame twice.
   let u=Math.max(0,Math.min(1,(.061-q.y)/.092));
   if(u){
    let pos=b.translation();
    b.setTranslation(P.set(pos.x+u*a[7],pos.y+u*a[8],pos.z+u*a[9]),true);
    b.applyImpulse(P.set(u*a[0],u*a[1],u*a[2]),true);
    b.applyTorqueImpulse(W.set(u*a[3],u*a[4],u*a[5]),true);
    h.fabric.hits++;h.fabric.impulse+=P.length()
   }
  }
  let low=0,el=0;
  for(let i=36;i<state.x.length;i+=3){
   low=Math.min(low,state.x[i+1]);
   el=Math.max(el,Math.abs(rest[i]-state.x[i]),Math.abs(rest[i+2]-state.x[i+2]))
  }
  h.fabric.elastic=el;h.fabric.bottom=-low;changed=true;
  if(!ball&&!wind&&state.idle){state=null;h.fabric.positions=null}
 };
 D.updates.push(()=>{
   if(!changed)return;
   if(state){cloth=build(state.x,cloth);net.geometry=cloth}
   else net.geometry=shared;
   changed=false
 })
}
export function nets(dt,held,eye){
 for(let h of D.hoops){
  if(!h.enabled||!h.cloth)continue;
  let close=Math.abs(eye.x-h.x)<27&&Math.abs(eye.z-h.z)<27&&Math.abs(eye.y-h.y)<22;
  if(!close&&!h.fabric.positions&&Math.hypot(eye.x-h.x,eye.z-h.z)>128)continue;
  let ball=null;
  for(let t of D.toys){
   if(t.game!=='basket'||t.enabled===false||t===held||t.body.isSleeping())continue;
   let p=t.last;
   if(Math.abs(p.x-h.x)<.573&&Math.abs(p.z-h.z)<.573&&p.y>h.y-.83&&p.y<h.y+.285){ball=t;break}
  }
  h.cloth(dt,ball,close&&h.outdoor?Math.min(.957,U.wind10.value*.024)*(.92+.22*Math.sin(U.time.value*3.79)):0)
 }
}
