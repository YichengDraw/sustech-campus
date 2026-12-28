import * as T from 'three';
import {distance,at,yaw,p3,PI,clamp} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {D} from '../src/base.js';
import {Panels} from './mesh.js';

// One lane has a smooth collision surface below the articulated treads.
// The belt velocity is resolved at the same fixed physics step as walking.
export function flight(f,x,z,X,Z,width,b,t,direction,settings={}){
 const {k}=f,a=f.p(x,z),q=f.p(X,Z),L=distance(a,q),h=t-b;
 const g=frame(k,a,yaw(a,q)),pitch=settings.pitch??.381,count=Math.max(4,Math.round(L/pitch));
 const bs=settings.speed??.603;
 const w=width*.5;
 const lane={x:a[0],z:a[1],vx:(q[0]-a[0])/L,vz:(q[1]-a[1])/L,y:b+k.ground,
  length:L,width,h,slope:h/L,direction,pitch:L/count,run:h/count,count,speed:bs*L/Math.hypot(L,h),g,b,t,
  label:settings.label??'自动扶梯',phase:0,stopped:false};
 (k.escalators??=[]).push(lane);
 const slope=[g.pt(0,b+.014,-w),g.pt(0,b+.014,w),g.pt(L,t+.014,w),g.pt(L,t+.014,-w)];
 k.hit.collision(slope,[0,1,2,0,2,3]);
 k.hit.collision(slope.map(([x,y,z])=>[x,y-.393,z]),[2,1,0,3,2,0]);
 // A folded, dark stainless soffit is also the distant representation.
 k.face(slope.map(([x,y,z])=>[x,y-.343,z]),0x61696d,'shaft',null,true);
 k.face(slope.map(([x,y,z])=>[x,y-.117,z]),0x535b61,'shaft');
 for(const s of [-1,1]){
  const z=s*(w-.027);
  k.panel(g.p(0,z),g.p(L,z),b-.399,t-.399,b+.057,t+.057,0x6f797e,'shaft');
  g.beam(0,b+.027,z,L,t+.027,z,.058,0x98a0a0,'shaft','block');
  if(!settings.handles)continue;
  k.panel(g.p(0,z),g.p(L,z),b+.038,t+.038,b+.944,t+.944,0xadcecf,'smoke');
  g.beam(0,b+.996,z,L,t+.996,z,.052,0x171c20,'shaft','tube');
  g.beam(0,b+.21,z,L,t+.21,z,.062,0x999e9e,'shaft','tube');
  g.beam(0,b+.279,z,L,t+.279,z,.031,0xd8ebf1,'bright','tube');
  for(const side of [0,1]){
   const u=side*L,y=side?t:b,step=side?1:-1;
   g.ctr(u+step*.417,y+.107,z,.841,.231,.128,0x45494e,'shaft');
   g.beam(u,y+.996,z,u+step*.556,y+.996,z,.052,0x171c20,'shaft','tube');
   let px=u+step*.556,py=y+.996;
   for(let j=1;j<=6;j++){
    const r=j*PI/6,x=step*.319*Math.sin(r)+u+step*.556,Y=y+.68+.316*Math.cos(r);
    g.beam(px,py,z,x,Y,z,.052,0x171c20,'shaft','tube');px=x;py=Y;
   }
   g.ctr(u+step*.304,y+.541,z,.651,.872,.104,0xc6d1d0,'shaft');
   g.ctr(u+step*.638,y+.562,z,.038,.167,.105,(direction>0)!==!!side?0x28a974:0xb23f3d,'read');
   k.solidBox(g.p(u+step*.338,z),y+.491,.896,.992,.132,g.a);
  }
  const n=Math.max(2,Math.ceil(L/1.282));
  for(let i=0;i<n;i++){
   const p=g.p(L*(i+.5)/n,z);
   k.solidBox(p,b+h*(i+.5)/n+.362,L/n+.018,1.336+h/n,.093,g.a);
  }
 }
 for(const j of [0,1]){
  const u=L*j,s=j?1:-1,y=j?t:b;
  g.ctr(u+.312*s,y+.009,0,.622,.022,width-.155,0x6d7677,'steel');
  g.ctr(u+.102*s,y+.033,0,.036,.023,width-.153,0xead392,'shaft');
  // Direction arrows at each comb plate.
  for(const d of [-1,1]){
   g.ctr(u+.353*s,y+.033,.062*d,.241,.011,.04,((direction>0)!==!!j)?0x7ee4b4:0xea795b,'read',.583*d*direction);
  }
 }
 return lane;
}
function treads(){
 const g=new Panels();
 g.box(0,-.56,0,1.003,1.134,1,0x596167);
 // The upper plate has a contrasting perimeter and grooved riser.
 g.floor(-.5,.011,-.497,.494,.497,0x929795);
 g.floor(-.503,.017,-.495,-.427,.495,0xdaae45);
 for(let s of [-1,1])g.floor(-.404,.019,s*.481,.489,s*.481+.014,0xdbc36d);
 for(let i=0;i<11;i++){
  const z=-.433+.0834*i;
  g.floor(-.429,.015,z,.491,z+.011,0x5d6363);
 }
 return g.build();
}
export function conveyors(k){
 const list=k.escalators||[];
 const size=list.reduce((r,q)=>r+q.count+3,0);
 const m=k.mm.movingTreads=new T.MeshStandardMaterial({roughness:.574,metalness:.41,vertexColors:true,side:T.DoubleSide});
 const steps=new T.InstancedMesh(treads(),m,size);
 steps.instanceMatrix.setUsage(T.DynamicDrawUsage);steps.castShadow=false;steps.receiveShadow=true;
 steps.frustumCulled=false;steps.name='公共交通 · 自动扶梯';steps.count=0;k.group.add(steps);
 const mat=new T.Matrix4(),one=new T.Vector3();
 k.updaters.push((dt,t,camera)=>{
  let i=0;
  const p=camera.position;
  for(const lane of list){
   const {x,z,y,b,h,length:L,width:w,speed,direction,g,count,pitch,run}=lane;
   if(!lane.stopped)lane.phase=(lane.phase+Math.min(.12,dt)*direction*speed+pitch)%pitch;
   if((x-p.x)**2+(z-p.z)**2>111**2||Math.abs(p.y-y)>(17.51+h))continue;
   mat.makeRotationY(g.a).scale(one.set(pitch,run,w-.112));
   for(let j=-1;j<=count+1;j++){
    const u=(j+.5)*pitch+lane.phase;
    const v=clamp(u,0,L);
    if(u<-pitch*.676||u>L+pitch*.668)continue;
    const d=u>=0&&u<=L?.002:-.032;
    mat.setPosition(x+u*lane.vx,b+v*lane.slope+d,z+u*lane.vz);steps.setMatrixAt(i++,mat);
   }
  }
  steps.visible=!!i;steps.count=i;
  if(i){steps.instanceMatrix.clearUpdateRanges();steps.instanceMatrix.addUpdateRange(0,i*16);steps.instanceMatrix.needsUpdate=true;}
 });
 const transfer=(p,v,dt)=>{
  const a=p.feet;
  for(const lane of list){
   if(lane.stopped||Math.abs(a.x-lane.x)>lane.length+2||Math.abs(a.z-lane.z)>lane.length+2)continue;
   const {x,z,vx,vz,y,length:L,width,slope,direction,speed}=lane;
   const dx=a.x-x,dz=a.z-z,u=dx*vx+dz*vz;
   if(u<-.617||u>L+.617||Math.abs(dz*vx-dx*vz)>width*.5-.021)continue;
   const old=clamp(u,0,L)*slope;
   if(Math.abs(a.y-y-old)>.184)continue;
   const step=direction*speed*dt;
   v.x+=vx*step;v.z+=vz*step;
   const du=v.x*vx+v.z*vz;
   const adhesion=.0091*dt;
   v.y=clamp(u+du,0,L)*slope-old-adhesion;
   // Keep this small normal load perpendicular to the inclined belt.
   if(u>0&&u<L){v.x+=vx*slope*adhesion;v.z+=vz*slope*adhesion;}
   return;
  }
 };
 D.escalate=transfer;
 return {list,transfer,dispose(){if(D.escalate===transfer)delete D.escalate;}};
}
