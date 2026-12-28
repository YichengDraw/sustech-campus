// Station 210. Between the first bridge and the bend just below the old
// library the north-bank foliage conceals much of the opposite slope. Anchor
// roots on the bank mesh, not the square grid beneath the bridges.
import {D,rng} from './base.js';
const saplings=[
 [-82.711,465.49,13,7.114,1.179],
 [-87.528,469.48,1,7.594,1.177],
 [-91.623,469.63,13,6.577,1.338],
 [-95.932,472.488,1,6.411,1.287],
 [-100.833,473.232,0,7.073,1.296],
 [-107.308,472.706,13,7.33,1.272],
 [-113.126,475.318,1,6.527,1.246],
 [-119.881,476.372,0,7.315,1.136],
 [-125.338,475.328,13,6.418,1.197],
 [-133.453,477.177,1,5.463,1.24]
];
function footing(river){
 const mesh=river.colliders.find(t=>t.group==='shoreGrass')?.mesh;
 if(!mesh)return (x,z)=>river.profile(x,z).y;
 const p=mesh.geometry.attributes.position.array,f=mesh.geometry.index.array,tri=[];
 for(let i=0;i<f.length;i+=3){
   const a=3*f[i],b=3*f[i+1],c=3*f[i+2],x=p[a],z=p[a+2];
   if(x< -146||x> -76||z<449||z>488)continue;
   const u=p[b]-x,v=p[b+2]-z,s=p[c]-x,t=p[c+2]-z,k=u*t-s*v;
   if(Math.abs(k)<1.e-8)continue;
   tri.push([x,z,u,v,s,t,k,p[a+1],p[b+1]-p[a+1],p[c+1]-p[a+1]])
 }
 return (px,pz)=>{
   for(let [x,z,u,v,s,t,k,y,hy,dy] of tri){
     const U=((px-x)*t-(pz-z)*s)/k;
     if(U< -.0001||U>1.0001)continue;
     const V=(u*(pz-z)-v*(px-x))/k;
     if(V>=-.0001&&U+V<=1.0001)return y+U*hy+V*dy
   }
   return undefined
 }
}
export function southBend(push,record){
 const river=D.landmarks?.find(m=>m.result?.parts?.river)?.result.parts.river;
 if(!river)return;
 const yAt=footing(river);
 for(const [x,z,t,h,w] of saplings){
   const y=yAt(x,z);
   if(!Number.isFinite(y)||y<river.level+.573)continue;
   push(x,z,t,h,w,y-.068,true);
   record.push({key:210,x,z,from:null,to:t,size:h,spread:w,river:y})
 }
 const r=rng(7210210);
 for(let j=0;j<60;j++){
   const x=-83.331-j*.781+r()*.283,dx=-x-94.453;
   const shore=468.063+Math.min(dx*.488124,dx*.15216);
   const z=shore+3.3+2.45*r(),y=yAt(x,z);
   if(!Number.isFinite(y)||y<river.level+.321)continue;
   if(Math.sin(x*.664)+.471*r()<-.37)continue;
   push(x,z,5,.649+.74*r(),1.271+.418*r(),y-.068,false)
 }
}
