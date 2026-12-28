// Surveyed overhead right-of-way. s is metres increasing from west to east,
// with s=0 at the platform centre in Tanglang. Coordinates at the top of rail.
import * as T from 'three';
import {clamp,mix,PI} from '../center/kit.js';
import curves from './tracks.json';
export const baseY=22.2;
export const stations=curves.stations.map(({origin,angle,ground,hall,platform},i)=>({
 i,origin,angle,base:ground-baseY,hall:hall-baseY,platform:platform-baseY,
 name:i?'长岭陂':'塘朗',en:i?'Changlingpi':'Tanglang',
 cx:i?[-5.82,5.82]:[0],w:i?16.7:10.21,rail:i?11.64:5.95,
 // Four-coupled cars and two driving trailers fit on the 140 m clear length.
 platformHalf: i?4.22:4.35,
 next:i?['深圳北站','塘朗']:['长岭陂','大学城']
}));
export const centres=[-57.8,-34.2,-11.4,11.4,34.2,57.8];
export const doors=Array.from({length:30},(_,i)=>(i-14.5)*4.56);
export function carDoors(i){return doors.slice(5*i,5*i+5).map(u=>u-centres[i]);}
export const directions=['大剧院','赤湾'];
export const lines=curves.lines.map((data,i)=>{
 const src=data.points,n=src.length/3;
 const a=new Float64Array(3*n);for(let j=0;j<3*n;j++)a[j]=src[j]*.001+(j<3?0:a[j-3]);
 const len=data.end-data.start;
 const k=(n-1)/len;
 function at(s){
  const t=(s-data.start)*k,idx=clamp(Math.floor(t),0,n-2),v=t-idx,i=3*idx;
  const x=mix(a[i],a[i+3],v),y=mix(a[i+1],a[i+4],v)-baseY,z=mix(a[i+2],a[i+5],v);
  const l=Math.max(0,i-3),r=Math.min(i+6,n*3-3);
  const u=clamp(v,0,1);
  const dx=mix(a[i+3]-a[l],a[r]-a[i],u),dz=mix(a[i+5]-a[l+2],a[r+2]-a[i+2],u);
  const dy=mix(a[i+4]-a[l+1],a[r+1]-a[i+1],u);
  const range=1/Math.hypot(dx,dz),sin=-dz*range,cos=dx*range;
  return {x,y,z,s,cos,sin,angle:Math.atan2(-dz,dx),grade:dy*range};
 }
 return {at,i,n,k,start:data.start,end:data.end,stops:data.stops,piers:data.piers};
});
export function onTrack(t,u,h,v){return [t.x+u*t.cos+v*t.sin,t.y+h+u*t.grade,t.z-u*t.sin+v*t.cos];}
export function fixed(k,t,label,last=1e4){
 const g=new T.Group();g.name=label;k.group.add(g);
 if(last<1e4)k.updaters.push((dt,elapsed,cam)=>{const eye=cam.position;g.visible=(eye.x-t[0])**2+(eye.z-t[1])**2<last*last;});
 return g;
}
export function guide(k,f,name,points){
 const [x,z,y]=points[0],dest=points.slice(1);
 k.visits.push([name,[...f.p(x,z),y],dest.map(([u,v])=>f.p(u,v)),dest[dest.length-1][2]]);
}
