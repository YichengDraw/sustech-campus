// Rounds a counterclockwise plan in X,Z. The straight edges keep their original
// curvilinear distance, so a window jamb can be shared by every offset eave.
import {PI,TAU} from '../science/kit.js';
export const middle=(a,b)=>(a+b)*.5;
export const rect=(x,z,u,v)=>[[x,z],[u,z],[u,v],[x,v]];
export function circ(r,n=80,x=0,z=0){
 return Array.from({length:n},(_,i)=>[x+r*Math.cos(i*TAU/n),z+r*Math.sin(i*TAU/n)])
}
export const length=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
export function edge(p,q){
 const L=length(p,q),c=(q[0]-p[0])/L,s=(q[1]-p[1])/L;
 const at=(u,o=0)=>[p[0]+c*u+s*o,p[1]+s*u-c*o];
 const xyz=(u,y,o=0)=>[p[0]+c*u+s*o,y,p[1]+s*u-c*o];
 const along=(x,z)=>(x-p[0])*c+(z-p[1])*s;
 const across=(x,z)=>(x-p[0])*s-(z-p[1])*c;
 const byX=x=>(x-p[0])/c,byZ=z=>(z-p[1])/s;
 return {p,q,L,c,s,at,xyz,along,across,byX,byZ}
}
export function path(v,r=2.55,steps=14){
 const n=v.length,lines=v.map((p,j)=>edge(p,v[(j+1)%n]));
 const rounds=lines.map((f,i)=>{
  const g=lines[(i+n-1)%n],p=v[i],o=Math.atan2(f.s,f.c),a=Math.atan2(g.s,g.c);
  let w=o-a;
  if(w>PI)w-=TAU;
  if(w<-PI)w+=TAU;
  const dir=Math.sign(w)||1,t=Math.abs(Math.tan(w/2)),rr=Array.isArray(r)?r[i]:r;
  const ext=Math.min(rr*t,.478*Math.min(g.L,f.L)),R=t>1e-6?ext/t:0;
  const [x,z]=f.at(ext,-dir*R);
  const slices=Math.max(1,Math.round(steps*Math.abs(w)/PI*2));
  const arc=[];
  for(let j=0;j<=slices;j++){
    let angle=a+w*j/slices;
    const fx=Math.sin(angle),fz=-Math.cos(angle);
    arc.push({x:x+fx*dir*R,z:z+fz*dir*R,fx,fz})
  }
  return {x,z,ext,R,dir,w,slices,arc}
 });
 const perimeter=[];
 const edges=lines.map((f,i)=>{
  const start=rounds[i].ext,end=f.L-rounds[(i+1)%n].ext;
  rounds[i].arc.at(-1).straight={i,start,end};
  perimeter.push(...rounds[i].arc);
  return {...f,start,end,i}
 });
 const at=o=>perimeter.map(q=>[q.x+o*q.fx,q.z+o*q.fz]);
 return {v,r,edges,rounds,perimeter,at}
}
export function surface(k,id,p,y,color,holes=[],{size=3.6,solid=false,up=true,name='楼板',vAxis=false}={}){
 const sets=[p,...holes],vs=sets.flat();
 const pts=sets.map(v=>v.map(([x,z])=>new k.T.Vector2(x,z)));
 const m=k.T.ShapeUtils.triangulateShape(pts[0],pts.slice(1));
 const verts=vs.map(([x,z])=>[x,typeof y==='function'?y(x,z):y,z]);
 const tri=[];
 for(let [a,b,c] of m){
  const u=vs[a],v=vs[b],w=vs[c];
  if(((v[0]-u[0])*(w[1]-u[1])>(v[1]-u[1])*(w[0]-u[0]))===up)[b,c]=[c,b];
  const d=[verts[a],verts[b],verts[c],verts[c]];
  if(id)k.face(id,...d,color,d.flatMap(p=>[p[0]/size,(vAxis?p[1]:-p[2])/size]));
  if(solid)tri.push(a,b,c)
 }
 if(!solid||!tri.length)return;
 const arr=k.t?verts.flatMap(p=>k.t.v(...p)):verts.flat();
 const g=new k.T.BufferGeometry();
 g.setAttribute('position',new k.T.Float32BufferAttribute(arr,3));g.setIndex(tri);
 const mesh=new k.T.Mesh(g);mesh.name=name;mesh.visible=false;k.group.add(mesh);k.out.colliders.push({mesh});
}
export function side(k,id,p,y,h,tint,back=false,scale=1,solid=false){
 let t=0;
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],f=back?k.axis(...a,...b):k.axis(...b,...a);
  if(f.L<.0001)continue;
  const s=typeof y==='function'?y(...a):y,u=typeof h==='function'?h(...a):h;
  const l=typeof y==='function'?y(...b):y,r=typeof h==='function'?h(...b):h;
  const p1=[a[0],s,a[1]],p2=[a[0],u,a[1]],q1=[b[0],l,b[1]],q2=[b[0],r,b[1]];
  k.face(id,...(back?[p1,q1,q2,p2]:[q1,p1,p2,q2]),tint,k.uv(f.L/scale,(u-s)/scale,t/scale,s/scale));
  if(solid)f.solid(f.L*.5,(s+l+u+r)*.25,0,f.L+.002,(u+r-s-l)*.5,.08);
  t+=f.L
 }
}
export function slab(k,p,y,holes=[],{
 h=.262,id='marble',tint=0xf1efe7,wall='plaster',wallTint=0xe0e0db,ceiling='plaster',ceilTint=0xe7e8e5,
 solid=true,size=3.6,edges=true,cover=true
}={}){
 surface(k,id,p,y,tint,holes,{size,solid});
 if(!h)return;
 if(cover)surface(k,ceiling,p,y-h,ceilTint,holes,{size,up:false});
 if(edges){
  side(k,wall,p,y-h,y,wallTint);
  for(let ring of holes)side(k,wall,ring,y-h,y,wallTint,true)
 }
}
export function fillet(k,f,profile,id='shell',back=false,slots=null){
 // Consecutive entries are [outset,elevation,colour]. Profile moves from bottom to top.
 const a=f.perimeter,n=a.length;
 for(let j=1;j<profile.length;j++){
  const [o,y,t=0xffffff]=profile[j-1],[u,h,t1=t]=profile[j];
  const dist=Math.hypot(h-y,u-o);if(dist<1e-5)continue;
  let len=0;
  for(let i=0;i<n;i++){
   const main=a[i],last=a[(i+1)%n],es=main.straight;
   const sections=slots&&es&&slots[es.i]?.length?cut(slots[es.i],es.start,es.end).map(([u,v])=>[u,v].map(t=>{
     const q=(t-es.start)/(es.end-es.start);
     return {...main,x:main.x+q*(last.x-main.x),z:main.z+q*(last.z-main.z)}
   })):[[main,last]];
   for(let [b,c]of sections){
   const A=[b.x+o*b.fx,y,b.z+o*b.fz],B=[c.x+o*c.fx,y,c.z+o*c.fz];
   const D=[b.x+u*b.fx,h,b.z+u*b.fz],E=[c.x+u*c.fx,h,c.z+u*c.fz];
   const L=Math.hypot(A[0]-B[0],A[2]-B[2]);if(L<.0001)continue;
   const polygon=back?[A,B,E,D]:[B,A,D,E];
   const uv=[len/1.47,0,(len+L)/1.47,0,(len+L)/1.47,dist,len/1.47,dist];
   const attr=back?[-b.fx,-b.fz,-c.fx,-c.fz]:[c.fx,c.fz,b.fx,b.fz];
   k.face(id,...polygon,t===t1?t:[t,t,t1,t1],uv,id==='shell'||id==='ribbedWing'?attr:null);
   len+=L
   }
  }
 }
}
export function smooth(k){
 for(let group of [k.group,k.far])group.traverse(m=>{
  if(m.material!==k.mat.shell&&m.material!==k.mat.ribbedWing||!m.geometry?.attributes?.panel)return;
  const {normal,panel}=m.geometry.attributes;
  for(let i=0;i<normal.count;i+=4){
   const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i),r=Math.hypot(nx,nz);
   if(r<.0001)continue;
   const xx=panel.getX(i)+panel.getZ(i),zz=panel.getY(i)+panel.getW(i);
   const L=r*Math.hypot(xx,zz);if(L<.00001)continue;
   const c=(nx*xx+nz*zz)/L,s=(nz*xx-nx*zz)/L;
   for(let q=0;q<4;q++){
    let first=q===0||q===3;
    let x=first?panel.getX(i):panel.getZ(i),z=first?panel.getY(i):panel.getW(i);
    normal.setXYZ(i+q,r*(x*c-z*s),ny,r*(x*s+z*c))
   }
  }
  m.geometry.deleteAttribute('panel')
 })
}
export function cut(ranges,start,end){
 let l=start,spans=[];
 for(let [x,y]of ranges.slice().sort((a,b)=>a[0]-b[0])){
  if(y<l||x>end)continue;
  if(x-l>.02)spans.push([l,Math.min(x,end)]);
  l=Math.max(l,y);
  if(l>=end)break
 }
 if(end-l>.02)spans.push([l,end]);
 return spans
}
export function around(k,p,y,h,tint,id='steel',width=.042,solid=false){
 const n=p.length;
 for(let j=0;j<n;j++){
  const f=k.axis(...p[j],...p[(j+1)%n]);
  f.box(id,f.L*.5,y,0,f.L+.012,h,width,tint,solid)
 }
}
// Split a path around the occupied footprints before placing a railing or an
// exterior wall. A floor can overlap the structural slab; its edge never needs
// to traverse an adjacent stairwell.
export function inside(p,ring){
 const [x,z]=p;
 let hit=false;
 for(let j=0,i=ring.length-1;j<ring.length;i=j++){
  const [x0,z0]=ring[i],[x1,z1]=ring[j];
  if((z>z0)!==(z>z1)&&x<(x1-x0)*(z-z0)/(z1-z0)+x0)hit=!hit
 }
 return hit
}
export function subdivide(a,b,exclusions=[]){
 const f=edge(a,b),ts=[0,f.L];
 for(let p of exclusions){
  for(let i=0;i<p.length;i++){
    const u=p[i],v=p[(i+1)%p.length],l=f.across(...u),r=f.across(...v);
    if(l*r>1e-7||Math.abs(r-l)<1e-8)continue;
    const t=f.along(...u)+(f.along(...v)-f.along(...u))*l/(l-r);
    if(t>.001&&t<f.L-.001)ts.push(t)
  }
 }
 ts.sort((u,v)=>u-v);
 const segments=[];
 for(let i=1;i<ts.length;i++){
   const u=ts[i-1],v=ts[i],mid=f.at((u+v)*.5);
   if(v-u<.031||exclusions.some(p=>inside(mid,p)))continue;
   segments.push([f.at(u),f.at(v)])
 }
 return segments
}
