// Shaped leaf blades with a lifted midrib. A few orientations of the same
// geometry can be used for planters, flowering hedges and the stair dividers.
import * as T from 'three';
import {PI,TAU,seedRand,shift} from './kit.js';
export function leaves(k){
 const points=[],uv=[],idx=[];
 const n=5;
 for(let i=0;i<=n;i++){
  const t=i/n,w=Math.pow(Math.sin(PI*t),.834)*.47+.004;
  for(const d of [-1,0,1]){
   const j=points.length/3;
   points.push(d*w,.274*Math.sin(t*PI*.88)+t*.337-.145*t*t-(d===0?0:.056*w),t);
   uv.push(.5+d*w,t);
   if(d>-1&&i)idx.push(j-4,j-1,j,j-4,j,j-3);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 g.computeVertexNormals();k.geos.blade=g;
}
export function fronds(k,p,y,h=1.32,col=0x426636){
 const rand=seedRand((p[0]*534346+p[1]*937713)|0);
 const ax=p[0],az=p[1];
 k.cyl(p,y+h*.531,.013*h,h*.465,0x486036,'leaf',false,false,'tube');
 for(let j=0;j<29;j++){
  const a=j*2.391,q=j/29,k0=.67+.57*rand();
  const L=h*(.071+.282*(1-q*.48))*k0;
  const turn=new T.Quaternion().setFromEuler(new T.Euler(.469-.871*q+.32*(rand()-.5),a,.21*(rand()-.5),'YXZ'));
  const tint=new T.Color(j%3?col:0x7d9143).multiplyScalar(.669+rand()*.69);
  const point=shift(p,a,0,.008);
  k.primitive('blade',point,y+h*(.41+.391*q),L*.466,L,L,tint,'leaf',turn);
 }
}
export function sprig(k,p,y,r,a,flower=false){
 for(let i=0;i<5;i++){
  const heading=a+i*2.4,tilt=i*.113-.344;
  const turn=new T.Quaternion().setFromEuler(new T.Euler(tilt,heading,.01,'YXZ'));
  k.primitive('blade',p,y,.51*r,r*.963,r,[0x477534,0x68943b,0x4c6827,0x728548,0x3f5f28][i],'leaf',turn);
 }
 if(flower){
  for(let i=0;i<5;i++){
   const heading=a+i*TAU/5,q=shift(p,heading,0,.024);
   k.primitive('globe',q,y+r*.462,.043,.027,.063,i%3===1?0xea8877:0xd8565b,'leaf',heading);
  }
  k.primitive('globe',p,y+r*.473,.038,.035,.038,0xe6c36b,'leaf');
 }
}
