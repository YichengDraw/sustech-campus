// District datum of +30 m. Local building axes are rotated around each
// OSM minimum rectangle centre. Front edge labels are in the order of the
// 2020 construction diagram, registered with the published marketing plan.
import * as T from 'three';
import {at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,contains,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame,expand} from '../tanglang/highrise.js';
import {shade,Panels,finish} from '../tanglang/mesh.js';
import plots from './sites.json';
export {T,at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,contains,seedRand,frame,faceFrame,expand,shade,Panels,finish,plots};
export const datum=30, A=10.86, B=8.62;
export const ink=0x242b32, shadow=0x30383e, steel=0x656972,metal=0x8b969f,silver=0xb6bec3,
 bronze=0xa88665,honey=0xbc9269,gold=0xcea375,glass=0x455964,ash=0x606266,beige=0xccc4b6,stone=0xbeb7a7;
export const id=n=>'10893459'+n;
export const cw=a=>positive(a)?a.slice().reverse():a;
export const mid=(a,b,d=0)=>at(a,b,.5,d);
export const loop=(ring,i)=>[ring[i],ring[(i+1)%ring.length]];
export const section=(a,b,left,right,offset=0)=>[at(a,b,left,offset),at(a,b,right,offset)];
// Crown orientation, gallery edge and family of the individual block. The
// three matching bays follow the Liuxian Avenue tangent at about 38 degrees.
export const blocks=[
 [31,1,1121.75,-45.31,-21.72,46,[[11.66,18.3],[11.66,-18.28],[-11.67,-18.28],[-11.67,-.43],[-2.03,-.43],[-2.03,18.3]],[1,2,5],[-2,-4]],
 [32,2,1081.25,-39.21,-37.95,45,[[19.48,-2.7],[5.63,-2.7],[5.63,-15.37],[-4,-15.37],[-4,-8.13],[-9.17,-8.13],[-9.17,-11.28],[-19.44,-11.28],[-19.44,11.25],[-9.04,11.25],[-9.04,8.69],[-5.67,8.69],[-5.67,15.38],[6.63,15.38],[6.63,5.66],[19.48,5.66]],[7,2,12,15],[-1.5,.8]],
 [33,3,1047.67,-1.74,-37.95,45,[[17.64,-4.7],[4.72,-4.7],[4.72,-17.86],[-6.6,-17.86],[-6.6,-10.73],[-17.61,-10.73],[-17.61,8.91],[-7.39,8.91],[-7.39,5.36],[-3.31,5.36],[-3.31,17.85],[6.63,17.85],[6.63,5.74],[17.64,5.74]],[5,2,10,13],[-.9,0]],
 [36,4,1012.85,23.81,-38.29,45,[[13.08,-16.39],[1.19,-16.39],[1.19,-4.68],[-3.56,-4.68],[-3.56,-8.01],[-13.09,-8.01],[-13.09,10.86],[-3.89,10.86],[-3.89,4.73],[1.94,4.73],[1.94,16.42],[13.08,16.42]],[5,0,10],[-1.8,1.1]],
 [37,5,1087.52,41.3,-2.46,46,[[15.6,8.6],[16.3,-4.4],[2.5,-5.2],[-3.7,-18.4],[-16.3,-12.5],[-10.5,0],[-16.3,11.2],[-2.4,18.4],[3.1,7.9]],[0,3,6],[-4,.9]],
 [40,1,1118.83,148.25,27.28,45,[[9,21.26],[9,8.1],[15.7,8.1],[15.7,-6.23],[4.84,-6.23],[4.84,-21.25],[-7.59,-21.25],[-7.59,-9.37],[-15.73,-9.37],[-15.73,21.26]],[5,2,8,9],[-.7,0]],
 [41,2,1106.87,217.39,-6.79,45,[[-6,16.5],[19.6,16.5],[19.7,6.4],[9.7,6.4],[6.9,4],[18.4,-8.8],[9.7,-16.5],[-.4,-5.3],[-19.6,-5.3],[-19.7,8.1],[-6,8.1]],[0,5,8],[1,2]],
 [39,3,1178.78,182.09,11.03,39,[[.5,9.9],[2.4,8.9],[17.5,10.7],[18.8,.2],[3.9,-1.6],[-.6,-5],[-6.5,-19],[-18.8,-13.9],[-13.4,-1.1],[-18.8,13],[-2.9,19]],[2,6,9],[-6.31,.6]]
];
export function resolve(city,r){
 const [n,unit,x,z,az,storeys,plan,leaf,hub]=r;
 const d=city.map.get(id(n)),origin=[x,z],f=frame(city.k,origin,az*rad);
 const ring=f.q(plan),south=n>38,deck=south?B:A;
 const start=south?11.88:14.46,step=n===39?3.6:3,count=storeys-(south?3:4);
 const height=start+step*count;
 return {city,k:city.k,n,unit,f,ring,leaf,hub,origin,storeys,deck,south,start,step,count,height,top:height+4.66,d,plan};
}
export function lineFace(k,a,b,y0,y1,c,m='solid',cast=false){
 k.face([p3(a,y0),p3(b,y0),p3(b,y1),p3(a,y1)],c,m,[[0,0],[distance(a,b)*.36,0],[distance(a,b)*.36,(y1-y0)*.36],[0,(y1-y0)*.36]],cast);
}
export function roundRect(x,z,width,depth,r,count=4){
 let p=[];
 for(let q=0;q<4;q++){
  const cx=x+((q===0||q===3)?1:-1)*(width*.5-r),cz=z+(q<2?1:-1)*(depth*.5-r);
  for(let i=0;i<=count;i++){
   const a=Math.PI*.5*(q+i/count);p.push([cx+r*Math.cos(a),cz+r*Math.sin(a)]);
  }
 }
 return p;
}
// A swept flat bar, including both faces and both rounded edges. Local z
// is normal to the facade. Used for the bronze wraps framing a row of flats.
export function fillet(g,f,x,y,z,w,h,r,t,d,c,lit=0){
 const o=roundRect(x,y,w,h,r,5),a=roundRect(x,y,w-t*2,h-t*2,Math.max(.008,r-t),5);
 const pt=(q,l)=>f.pt(q[0],q[1],l);
 const side=shade(c,.61),under=shade(c,.47);
 edgeLoop(o,(u,v,i)=>{
   let j=(i+1)%o.length,q=a[i],s=a[j];
   g.face([pt(u,z),pt(v,z),pt(s,z),pt(q,z)],c,lit);
   g.face([pt(u,z-d),pt(v,z-d),pt(v,z),pt(u,z)],q[1]<y?under:side);
   g.face([pt(q,z),pt(s,z),pt(s,z-d),pt(q,z-d)],q[1]>y?under:side);
 });
}
