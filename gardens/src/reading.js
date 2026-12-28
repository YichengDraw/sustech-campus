import * as T from 'three';
import {texture} from '../../gym/frame.js';
import {TAU,shift} from '../../center/kit.js';

// In the near corner of p.17, the two-piece plastic chairs sit on thin
// bent-wire runners. Instances share the same indexed, rounded profile.
function runnerGeometry(){
 const p=[],normals=[],indices=[];
 for(const side of [-1,1]){
  let start=p.length/3;
  const path=[[.144,.363,-.081],[.162,.399,-.165],[.172,.369,-.187],[.185,.031,-.196],[.185,.011,-.182],[.185,.009,.183],[.185,.036,.196],[.162,.379,.156],[.145,.424,.126],[.132,.419,.047]];
  const pts=path.map(([x,y,z])=>new T.Vector3(x*side,y,z));
  for(let i=0;i<pts.length;i++){
   const dir=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]).normalize();
   const Y=new T.Vector3().crossVectors(dir,new T.Vector3(1,0,0)).normalize();
   const X=new T.Vector3().crossVectors(Y,dir).normalize();
   for(let j=0;j<6;j++){
    const a=TAU*j/6,v=X.clone().multiplyScalar(Math.cos(a)).addScaledVector(Y,Math.sin(a));
    p.push(...pts[i].clone().addScaledVector(v,.0089).toArray());normals.push(...v.toArray());
    if(i){const A=start+6*i+j,B=start+6*i+(j+1)%6;indices.push(A-6,B-6,A,A,B-6,B);}
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));g.setIndex(indices);
 return g;
}
export function wireChair(k,p,y,rot,col,label){
 const scale=.966;
 k.geos.wireLegs??=runnerGeometry();
 k.primitive('shell',p,y,scale,scale,scale,col,'seat',rot);
 k.primitive('wireLegs',p,y,scale,scale,scale,0xe1e5e0,'alum',rot);
 k.shadow(p,y,.872,.835,rot);
 k.solidBox(shift(p,rot,0,.042),y+.321*scale,.411*scale,.642*scale,.364*scale,rot);
 k.seat(p,y,-rot,label,.456*scale);
}

// A voile roller blind hangs on the room side of the long window. Only
// the side lit by daylight is bright; at dusk it receives room light.
export function sunBlinds(f,B,edge){
 const k=f.k;
 if(k.rawBake)return;
 const map=texture(256,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#8e9598');g.addColorStop(.21,'#dce1df');
  g.addColorStop(.74,'#c3ced2');g.addColorStop(1,'#d3d9d3');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  // Slight darkening around each cord and the edges of each blind.
  const side=c.createLinearGradient(0,0,w,0);
  for(const [t,alpha] of [[0,.19],[.092,.051],[.5,0],[.91,.053],[1,.16]])
   side.addColorStop(t,'rgba(66,69,61,'+alpha+')');
  c.fillStyle=side;c.fillRect(0,0,w,h);
  for(let j=0;j<64;j++){
   c.fillStyle='#54575676';c.fillRect(0,j*8,w,1.11);
   c.fillStyle='#f1f8ffbe';c.fillRect(0,j*8+1,w,1.445);
  }
  for(const u of [.081,.09,.911,.92]){
   c.fillStyle='#7c7e7448';c.fillRect(w*u,0,1.45,h);
  }
 });
 k.mm.voile=new T.MeshBasicMaterial({map,side:T.FrontSide,transparent:true,opacity:.847,depthWrite:false});
 for(let i=0;i<edge.length-1;i++){
  if(i===1)continue;
  const a=edge[i]+.482,b=edge[i+1]-.482,x=(a+b)*.5;
  // The GAO reference shows a narrow dark toe strip and a glossy sill.
  f.ctr(x,B+.706,8.891,b-a,.064,.221,0xdad9d3,'read');
  f.ctr(x,B+.053,8.918,b-a,.106,.094,0x242827,'alum');
  const bottom=B+.75+[.39,0,.52,.427,.631,.066,.088][i],top=B+3.29;
  f.ctr(x,top+.006,8.905,b-a,.114,.112,0xf5f4ea,'alum');
  f.ctr(x,bottom,8.918,b-a,.029,.033,0xbfbeb8,'alum');
  const uv=(top-bottom)/2.473;
  k.face([f.pt(b,bottom,8.923),f.pt(a,bottom,8.923),f.pt(a,top,8.923),f.pt(b,top,8.923)],0xffffff,'voile',[[0,0],[3,0],[3,uv],[0,uv]]);
  for(let s of [-1,1]){
   f.ctr(x+s*(b-a)/6,(top+bottom)*.5,8.922,.013,top-bottom,.017,0xc8c9c2,'alum');
  }
 }
 const batch=k.batch('shape','voile',false);
 k.updaters.push((dt,t,camera,night)=>{
  if(!batch.mesh?.parent.visible)return;
  batch.mesh.material.color.setScalar(.208+1.039*(1-night));
 });
}
