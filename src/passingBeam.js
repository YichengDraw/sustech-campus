import {D,T,V,smooth,signal as U} from './base.js';

// The optical axes follow the sprung body, including changes in pitch under
// braking. Axial samples form a shallow occluder map between lamp and road.
// One coordinate frame per coach and 32 angular depth samples per reflector.
const MAX=3, COUNT=32,SPAN=.682;
const positions=new Float32Array(MAX*4),sailed=new Float32Array(MAX*4),rise=new Float32Array(MAX*4);
const depth=new Float32Array(MAX*COUNT*2);
const pass={value:0};
export const lamps={dipSize:pass,dipOrigin:{value:positions},dipRight:{value:sailed},dipNormal:{value:rise},dipTrace:{value:depth}};
const x=V(),y=V(),z=V(),c=V(),ray=V(),p=V(),Q=new T.Quaternion(),recent=new WeakMap(),queue=[];
function cast(b,map){
 const world=D.player?.world;
 let at=0;
 for(let side of [-1,1]){
  p.copy(c).addScaledVector(x,side*.777);
  for(let i=0;i<COUNT;i++){
   const tan=(i/(COUNT-1)*2-1)*SPAN;
   ray.copy(z).addScaledVector(x,tan).addScaledVector(y,-.014).normalize();
   const h=world?.ray(p,ray,31,b.proxy.col);
   map[at++]=h&&h.t>.026&&h.normal.y<.699?h.t:38
  }
 }
}
export function refreshBeams(vehicles,camera,dt){
 const night=smooth(.052,.193,U.night.value),rain=smooth(.24,.54,U.wet.value);
 pass.value=0;
 let flux=Math.max(night,rain*.76);
 if(flux<.0005)return;
 queue.length=0;
 for(let b of vehicles){
  const r=b.model.root;
  const d=r.position.distanceTo(camera.position);
  if(d>155||!r.visible)continue;
  b.proximity=d;queue.push(b)
 }
 queue.sort((a,b)=>a.proximity-b.proximity);
 for(let h=0;h<Math.min(queue.length,MAX);h++){
  const b=queue[h],r=b.model.root,car=b.model.car;
  Q.copy(r.quaternion).multiply(car.quaternion);
  c.set(0,.666,-4.43).applyQuaternion(Q).add(r.position).addScaledVector(y.set(0,1,0).applyQuaternion(r.quaternion),car.position.y);
  x.set(1,0,0).applyQuaternion(Q);y.set(0,1,0).applyQuaternion(Q);z.crossVectors(y,x);
  let m=recent.get(b);
  if(!m){m={trace:new Float32Array(COUNT*2),time:1e5,center:V(),q:new T.Quaternion()};recent.set(b,m)}
  m.time+=dt;
  if(m.time>.065+b.proximity*.0008||c.distanceToSquared(m.center)>.039||Math.abs(m.q.dot(Q))<.99997){
    cast(b,m.trace);m.time=0;m.center.copy(c);m.q.copy(Q)
  }
  let k=4*h;
  c.toArray(positions,k);positions[k+3]=flux*(1-smooth(97,155,b.proximity));
  y.toArray(rise,k);x.toArray(sailed,k);depth.set(m.trace,h*COUNT*2);
  pass.value++;
 }
}

export const dippedGLSL=`
uniform int dipSize;
uniform vec4 dipOrigin[3],dipRight[3],dipNormal[3],dipTrace[48];
float dipDepth(int base,int j){return dipTrace[base+(j>>2)][j&3];}
float dipPower(float d,float side,float slope){
 // Optical screen coordinates. The dipped pattern has a broad low fan,
 // two bright lobes, and a rising cut-off on the kerb side of the lane.
 float x=side/d;
 float dx=x-.044;
 float upper=smoothstep(-.011,.156,x)*.036-.019;
 float tail=1.-smoothstep(upper-.015,upper+.008,slope);
 float mainLobe=exp2(-dx*dx*20.5-181.*(slope+.068)*(slope+.068));
 float wash=exp2(-8.9*x*x-24.*(slope+.152)*(slope+.152));
 return (mainLobe*178.+wash*29.7)*tail*(1.-smoothstep(.331,.668,abs(x)));
}
`;
export const lightRoad=`
 for(int dip=0;dip<dipSize;dip++){
  vec3 delta=w-dipOrigin[dip].xyz;
  if(dot(delta,delta)>945.)continue;
  vec3 right=dipRight[dip].xyz,up=dipNormal[dip].xyz;
  float fwd=dot(delta,cross(up,right));
  if(fwd<.212||fwd>30.)continue;
  float slope=dot(delta,up)/fwd;
  if(slope<-.683||slope>.031)continue;
  float side=dot(delta,right);
  if(abs(side)>.675*fwd+.81)continue;
  for(int head=0;head<2;head++){
   float offset=head==0?-.777:.777;
   float x=side-offset;
   float candela=dipPower(fwd,x,slope);
   if(candela<.004)continue;
   vec3 toLight=right*offset-delta;
   float dd=dot(toLight,toLight);
   vec3 d=mat3(viewMatrix)*toLight*inversesqrt(dd);
   if(dot(d,geometryNormal)<.00015)continue;
   float pixel=clamp((.5+x/(1.364*fwd))*31.,0.,30.999);
   int k=int(pixel),base=(dip*2+head)*8;
   vec2 clip=vec2(dipDepth(base,k),dipDepth(base,k+1));
   vec2 vis=smoothstep(vec2(-.41),vec2(.24),clip-vec2(sqrt(dd)-.14));
   float weight=mix(vis.x,vis.y,fract(pixel))*(1.-smoothstep(18.,30.,fwd));
   IncidentLight headlight;
   headlight.visible=true;headlight.direction=d;
   headlight.color=vec3(1.,.887,.673)*(dipOrigin[dip].w*weight*candela/(dd+.112));
   RE_Direct(headlight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
 }
`;

