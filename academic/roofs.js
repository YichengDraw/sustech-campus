import {doubleLock} from './details.js';
import {mid,white,pearl,dark,anod,concrete,cedar,clay,textureSheet} from './fabric.js';

const zinc=0x646f81,rim=0xa3a8ae;
export function roof(k,polygon,Y,opts={}){
 const {tile='zinc',color=zinc,th=.382,soffit=0x545962,edge=rim,scale=3.556,direction=0,hidden=false,lod=false,trim=[],seam=true}=opts;
 const H=(x,z)=>typeof Y==='number'?Y:Y(x,z);
 const v=(p,d=0)=>[p[0],H(...p)+d,p[1]];
 const tri=k.T.ShapeUtils.triangulateShape(polygon.map(p=>new k.T.Vector2(...p)),[]);
 for(let ids of tri){
   const [a,b,c]=ids.map(i=>polygon[i]);
   const coords=([x,z])=>direction?[z/scale,-x/scale]:[x/scale,-z/scale],u=[a,c,b,b],d=[a,b,c,c];
   k.face(tile,...u.map(p=>v(p)),color,u.flatMap(coords));
   if(lod)continue;
   k.face('eve',...d.map(p=>v(p,-th)),soffit,d.flatMap(p=>[p[0]/5.4,p[1]/5.4]))
 }
 if(tile==='zinc'&&!lod)doubleLock(k,polygon,H,direction,scale/8,color);
 for(let j=0;j<polygon.length;j++){
   if(trim.includes(j))continue;
   const a=polygon[j],b=polygon[(j+1)%polygon.length];
   const L=Math.hypot(a[0]-b[0],a[1]-b[1]);
   if(L<.04)continue;
   k.face('eve',v(a,-th),v(b,-th),v(b),v(a),edge,k.uv(L/5.4,th/5.4));
   if(lod||hidden)continue;
   for(let [depth,rad,col] of [[.011,.051,0x93969b],[-th+.053,.033,0x34383d]]){
     k.beam(tile==='zinc'?'lock':'steel',v(a,depth),v(b,depth),rad,col,1,5)
   }
   if(seam)for(let i=1,n=Math.round(L/1.34);i<n;i++){
     const p=[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n];
     k.box('seal',...v(p,-th*.5),.019,th*.953,.019,0x22262b)
   }
 }
}
export const rect=(x,z,u,v)=>[[x,z],[u,z],[u,v],[x,v]];
export function rafter(k,x,z,X,Z,H,w=.112,h=.175,c=0x77777e,id='steel'){
 const u=X-x,v=Z-z,ln=Math.hypot(u,v),r=w/(2*ln),dx=-v*r,dz=u*r;
 function point(x,z,t,s){return [x+dx*s,H(x,z)+t,z+dz*s]}
 const A=point(x,z,0,1),B=point(X,Z,0,1),C=point(X,Z,0,-1),D=point(x,z,0,-1);
 const a=point(x,z,-h,1),b=point(X,Z,-h,1),e=point(X,Z,-h,-1),d=point(x,z,-h,-1);
 k.face(id,A,B,C,D,c);k.face(id,a,d,e,b,c);
 k.face(id,a,b,B,A,c);k.face(id,e,d,D,C,c);
 k.face(id,d,a,A,D,c);k.face(id,b,e,C,B,c)
}
