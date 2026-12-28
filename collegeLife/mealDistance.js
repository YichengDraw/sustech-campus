// Merge subpixel rice grains and glaze segments on distant occupied tables.
// Separate material, up/down-facing surfaces and individually lifted pieces.
import {T} from '../src/base.js';
export function mealDistance(src,level){
 const index=src.index.array;
 const attr=src.attributes;
 const n=attr.position.count;
 const xz=level===1?112:49,y=level===1?175:74;
 const slots=new Map(),link=new Uint16Array(n),weight=new Uint16Array(n);
 let total=0;
 const p=attr.position,c=attr.culinary;
 for(let i=0;i<n;i++){
   const plane=attr.normal.getY(i)<-.274?1:0;
   const a=Math.floor(p.getX(i)*xz+48),b=Math.floor(p.getY(i)*y+32),d=Math.floor(p.getZ(i)*xz+48);
   const id=(c.getX(i)*19-c.getW(i))*2+plane;
   const key=((id*64+b)*128+a)*128+d;
   let k=slots.get(key);
   if(k===undefined){k=total++;slots.set(key,k)}
   weight[k]++;link[i]=k;
 }
 const g=new T.BufferGeometry();
 const ix=[],emitted=new Set();
 for(let i=0;i<index.length;i+=3){
   const a=link[index[i]],b=link[index[i+1]],c=link[index[i+2]];
   if(a===b||a===c||b===c)continue;
   const lo=Math.min(a,b,c),hi=Math.max(a,b,c);
   const key=(lo*total+a+b+c-lo-hi)*total+hi;
   if(!emitted.has(key)){emitted.add(key);ix.push(a,b,c)}
 }
 g.setIndex(ix);
 for(const name of ['color','normal','position','uv','culinary']){
   const input=attr[name],size=input.itemSize,out=new Float32Array(total*size);
   for(let i=0,j=0;i<n;i++)for(let m=0;m<size;m++)out[link[i]*size+m]+=input.array[j++];
   for(let i=0;i<total;i++){
     const j=i*size;
     const scale=name==='normal'?1/Math.max(1e-6,Math.hypot(out[j],out[j+1],out[j+2])):1/weight[i];
     for(let m=0;m<size;m++)out[j+m]*=scale;
   }
   g.setAttribute(name,new T.BufferAttribute(out,size));
 }
 g.computeBoundingSphere();
 return g;
}

