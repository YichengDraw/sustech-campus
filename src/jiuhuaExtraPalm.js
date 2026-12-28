import {T,H,D,PI,TAU,rng} from './base.js';
import {Soup} from './geom.js';
import {treeMaterial} from './floraWind.js';

// Left of the bridge, the old photograph shows a broad date palm between
// the two pre-existing courtyard trees. Its base is on the raised grass.
export function datePalm({b}){
 const x=-4.33,z=-354.85,y=H(x,z)-.083,r=rng(362009),bark=new Soup(),frond=new Soup();
 const axis=h=>[.027*h-.0066*h*h,h,.016*h];
 const radius=h=>.318+.087*Math.exp(-h*2.04)+.196*Math.exp(-Math.pow((h-5.46)/.685,2));
 const polar=(h,th,e=0)=>{
  const [x,,z]=axis(h),a=radius(h)+e;
  return [x+Math.cos(th)*a,h,z+Math.sin(th)*a]
 };
 // Crossed bases of earlier fronds leave diamond-shaped marks.
 for(let i=0;i<55;i++){
  let t=i*.105;
  for(let j=0;j<13;j++){
   const a=(j+.5*(i%2))*TAU/13;
   const A=polar(t,a),B=polar(t+.105,a+PI/13),C=polar(t+.21,a),E=polar(t+.105,a-PI/13);
   const M=polar(t+.12,a,(.019+r()*.036)*(t>4.7?2.9:1));
   const q=new T.Color(0xc0a58a).multiplyScalar(.753+r()*.319);
   for(let [m,n,g]of [[A,B,.86],[B,C,1.12],[C,E,1.177],[E,A,.887]]){
    bark.tri(m,n,M,q.clone().multiplyScalar(g),[j/3,t*.6,j/3+.16,(t+.117)*.6,j/3+.086,(t+.089)*.6])
   }
  }
 }
 const N=49;
 for(let k=0;k<N;k++){
  const u=(k+.16)/N,phi=2.39996*k+r()*.214,dx=Math.cos(phi),dz=Math.sin(phi);
  const root=5.17+u*.641,len=(3.36+.672*r())*(1-.88*u**4),vz=-2.12+5.24*u+1.296*(r()-.5);
  const lift=.694+r()*.419+.729*Math.sin(u*PI),swing=(r()-.5)*.519;
  const branch=(t,d=0,p=0,w=0)=>{
   const R=axis(root),span=len*(1.23*t-.23*t*t)+p,off=swing*t*t+d;
   return [R[0]+dx*span-dz*off,root+vz*t+Math.sin(PI*t*.933)*lift+w,R[2]+dz*span+dx*off]
  };
  const dry=k<4;
  const color=new T.Color(dry?0x7c6e43:k<11?0x3f5028:k%2?0x415e32:0x435b28).multiplyScalar(.76+.297*r()+.176*u);
  for(let j=0;j<15;j++){
   let t=j/15,T0=(j+1)/15,w=.009+.078*(1-t)**2;
   const c=dry?0x67573f:0x72754e;
   frond.quad(branch(t,-w),branch(t,w),branch(T0,w*.93),branch(T0,-w*.93),c);
   frond.quad(branch(t,0,0,-w),branch(t,0,0,w*.2),branch(T0,0,0,.15*w),branch(T0,0,0,-w*.89),c)
  }
  for(let n=0;n<49;n++)for(const side of [-1,1]){
   const t=.108+.872*(n+r()*.52)/49,l=Math.sin(PI*t),w=(.023+r()*.009)*(1-.27*u);
   const d=(.124+l*.508)*(.84+r()*.28)*side;
   const e=(.064+.109*l+r()*.064)*t;
   const bend=(.126+.244*l+r()*.14)*(1.19-u*.49);
   let A=branch(t-w*.41),B=branch(t+w*.37),E=branch(t-w*.24,d*.57,e*.49,-bend*.229),F=branch(t+w*.34,d*.57,e*.52,-bend*.163);
   const c=color.clone().multiplyScalar(.76+r()*.54+.115*t);
   frond.quad(A,B,F,E,c);
   frond.tri(E,F,branch(t,d,e,-bend),c.multiplyScalar(.989))
  }
 }
 for(const [sp,leaf] of [[bark,false],[frond,true]]){
  const arg={royal:!leaf,frond:leaf,landmark:true};
  const obj=new T.InstancedMesh(sp.toGeo(),treeMaterial(arg),1);
  obj.customDepthMaterial=treeMaterial({...arg,depth:true});
  obj.setMatrixAt(0,new T.Matrix4().makeTranslation(x,y,z));obj.castShadow=obj.receiveShadow=true;
  obj.name='九华苑 · 桥边海枣';b.group.add(obj)
 }
 D.colliders.push({center:[x,y+2.77,z],cylinder:[5.54,.357],group:'tree'})
}
