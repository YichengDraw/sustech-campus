import * as T from 'three';
import {PI} from '../center/kit.js';
// Formed injection moulded shells. Each row shares a low-poly geometry.
// The returned section is swept across the curved sides, then closed at
// the top and bottom to give the edge its visible thickness.
export function seats(k){
 const p=[],idx=[],uv=[];
 const profile=[[-.233,.396],[-.215,.432],[-.081,.416],[.092,.422],[.137,.489],[.155,.628],[.192,.803],[.225,.818]];
 const nx=4,nz=profile.length,n=(nx+1)*nz;
 for(let g=0;g<2;g++){
  for(let j=0;j<nz;j++){
   const [z,y]=profile[j],back=+(j>=4),width=.217-(j===0||j===nz-1?.023:0);
   for(let i=0;i<=nx;i++){
    const t=i*2/nx-1,edge=t*t;
    p.push(width*t,y+.029*edge*(1-back)-g*.027*(1-back),z-.052*edge*back+.028*g*back);uv.push(.5*(t+1),j/(nz-1));
    const b=p.length/3-1,a=b-nx-1;
    if(i&&j)if(!g)idx.push(a-1,b-1,b,a-1,b,a);else idx.push(a-1,b,b-1,a-1,a,b);
    if(!g&&i&&j===0)idx.push(b-1,b,n+b,n+b,n+b-1,b-1);
    if(!g&&i&&j===nz-1)idx.push(b,b-1,n+b-1,n+b-1,n+b,b);
    if(!g&&j&&!i)idx.push(a,a+n,b+n,b+n,b,a);
    if(!g&&j&&i===nx)idx.push(b,b+n,a+n,a+n,a,b);
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 g.computeVertexNormals();k.geos.stadium=g;
 k.mm.chair=new T.MeshStandardMaterial({color:0xffffff,roughness:.42,metalness:.08,side:T.DoubleSide});
}
// sign=+1 looks east, -1 west. Bench centre is measured from the side
// edge of the terrace. Collisions leave a walking strip at the toes.
export function row(f,x,v,V,b,sign,colors,label,spacing=.515,deck=false,omit=null){
 const {k,a}=f,span=V-v;
 if(span<.46)return;
 const n=Math.floor(span/spacing),rot=a-sign*PI/2;
 const C=i=>colors[i%colors.length];
 const post=0x424a4e;
 const physicalX=x-sign*.114;
 f.ctr(physicalX,b+.248,(v+V)/2,.202,.12,span-.12,post,'alum');
 for(let j=0;j<n;j+=4){
  const z=v+Math.min(n-.52,j+1.7)*span/n;
  f.ctr(physicalX,b+.125,z,.13,.26,.098,post,'alum');
  f.ctr(physicalX,b+.026,z,.26,.05,.18,post,'alum');
 }
 for(let j=0;j<n;j++){
  if(omit?.(v+(j+.5)*span/n))continue;
  const p=f.p(x,v+(j+.5)*span/n),tint=k.blend(C(j),.084);
  k.primitive('stadium',p,b,1,1,1,tint,'chair',rot);
  f.ctr(physicalX,b+.356,v+(j+.5)*span/n,.125,.148,.103,post,'alum');
  k.seat(p,b,-rot,label,.432);
 }
 k.batch('stadium','chair').dynamic=true;
 k.solidBox(f.p(physicalX,(v+V)/2),b+.222,.204,.444,span-.085,a);
 k.solidBox(f.p(x-sign*.175,(v+V)/2),b+.617,.108,.388,span-.12,a);
 if(deck)k.shadow(f.p(x,(v+V)/2),b,.99,span*1.65,a);
}
