// Rapier broad-phase proxy for fixed scenery. Each face stays at its world-space
// position. Keep original descriptions for pedestrian routing and placement.
import {T,D} from './base.js';
const face=[0,2,1,0,3,2,4,5,6,4,6,7,0,4,7,0,7,3,1,2,6,1,6,5,0,1,5,0,5,4,3,7,6,3,6,2];
const sx=[-1,1,1,-1,-1,1,1,-1],sy=[-1,-1,1,1,-1,-1,1,1],sz=[-1,-1,-1,-1,1,1,1,1];
function box(geo,o){
 let [x,y,z]=o.center,[w,h,d]=o.size,c=Math.cos(o.yaw||0),s=Math.sin(o.yaw||0);
 let {v,i}=geo,m=v.length/3;w*=.5;d*=.5;h*=.5;
 for(let j=0;j<8;j++){
   let u=w*sx[j],a=d*sz[j];
   v.push(x+c*u+s*a,y+sy[j]*h,z-s*u+c*a)
 }
 for(let j=0;j<36;j++)i.push(m+face[j])
}
function cylinder(geo,o){
 let [x,y,z]=o.center,[h,a]=o.cylinder;
 let N=a<.13?8:a<.25?12:16,{v,i}=geo,m=v.length/3;
 let R=a*(1+.51*(1-Math.cos(Math.PI/N)));
 for(let j=0;j<N;j++){
  let u=R*Math.cos(j*Math.PI*2/N),w=R*Math.sin(j*Math.PI*2/N);
  v.push(x+u,y-h*.5,z+w,x+u,y+h*.5,z+w);
  let L=m+2*j,U=m+2*((j+1)%N);
  i.push(L,L+1,U,U,L+1,U+1);
  if(j&&j<N-1)i.push(m,L,U,m+1,U+1,L+1)
 }
}
export function fixedCells(R,world,single){
 let meshes=new Map(),small=0,direct=0;
 for(let o of D.colliders){
   // Door hinges, lift thresholds, rim supports and movable fittings keep
   // independent bodies. Preserve the interior of thick arch piers as well.
   if(o.mesh||o.quaternion||o.track||o.cylinder?.[1]>.73||o.size&&Math.min(...o.size)>.91||(!o.size&&!o.cylinder)){
    single(world,o);direct++;continue
   }
   let [x,y,z]=o.center,fr=o.friction??.74,bo=o.restitution??.09;
   let key=Math.floor(x/76)+'/'+Math.floor(z/76)+'/'+Math.floor(y/16)+'/'+fr+'/'+bo;
   let geo=meshes.get(key);
   if(!geo)meshes.set(key,geo={v:[],i:[],fr,bo});
   if(o.cylinder)cylinder(geo,o);
   else if(o.size.every(v=>v>0))box(geo,o);
   small++
 }
 let tris=0;
 for(let [key,{v,i,fr,bo}] of meshes){
   meshes.delete(key);if(!i.length)continue;
   let d=R.ColliderDesc.trimesh(new Float32Array(v),new Uint32Array(i));
   world.createCollider(d.setFriction(fr).setRestitution(bo));tris+=i.length/3
 }
 if(__DEV__)console.log('fixed.cells',small,direct,tris,world.colliders.len())
}
