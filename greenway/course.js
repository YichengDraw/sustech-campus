import layout from './ribbon.json';
import {clamp} from '../science/kit.js';

export const moon=1425706242,crown=1425706245;
export const halls=layout.halls;
export const timber={a:207.773,b:213.447,side:1,w:6.17,pad:0};
export const crescents=[
 {a:150.44,b:197.77,side:-1,w:2.95,pad:7.41},
 {a:232.46,b:274.22,side:1,w:2.95,pad:7.35}
];
const ease=x=>(x=clamp(x,0,1),x*x*(3-2*x));
export const widths=(region,d)=>region.w*ease(1-Math.max(0,region.a-d,d-region.b)/region.pad);
export const gap=(region,d)=>Math.max(region.a-d,d-region.b);
export const evenly=(a,b,step)=>{
  let n=Math.max(1,Math.round((b-a)/step));
  return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)
};
const f3=(a,b,t)=>a+(b-a)*t;

function course(cfg){
 const {k,length:L,width,points:p}=cfg,max=p.length-1;
 const arcs=k===moon?crescents:[];
 const bearing=(j,axis)=>{
   const a=p[Math.max(0,j-1)],b=p[Math.min(max,j+1)];
   return (b[axis]-a[axis])/(b[3]-a[3]);
 };
 let derivatives=p.map((s,j)=>[bearing(j,0),bearing(j,1)]);
 const cache=new Map();
 function basis(d){
   if(cache.has(d))return cache.get(d);
   const q=clamp(d,0,L);
   let idx=clamp(Math.floor(q/L*max),0,max-1);
   while(idx>0&&p[idx][3]>q)idx--;
   while(idx<max-1&&p[idx+1][3]<q)idx++;
   let a=p[idx],b=p[idx+1],len=b[3]-a[3],t=(q-a[3])/len,r=1-t;
   let x,z,dx,dz;
   if(cfg.bridge){
     // The real curves are smooth even where OSM nodes are far apart. The
     // public way nodes were pre-sampled every 1.31 m in tools/profile.py.
     const u=derivatives[idx],v=derivatives[idx+1];
     const h=t*t*(3-2*t),h1=r*r*t*len,h2=-t*t*r*len;
     x=f3(a[0],b[0],h)+u[0]*h1+v[0]*h2;
     z=f3(a[1],b[1],h)+u[1]*h1+v[1]*h2;
     const g=6*t*r/len,g1=r*(1-3*t),g2=t*(3*t-2);
     dx=(b[0]-a[0])*g+u[0]*g1+v[0]*g2;
     dz=(b[1]-a[1])*g+u[1]*g1+v[1]*g2;
   }else{
     dx=b[0]-a[0];dz=b[1]-a[1];x=f3(a[0],b[0],t);z=f3(a[1],b[1],t)
   }
   let m=Math.hypot(dx,dz);dx/=m;dz/=m;
   const v={x:x+dx*(d-q),z:z+dz*(d-q),y:f3(a[2],b[2],t),dx,dz,yaw:-Math.atan2(dz,dx),slope:(b[2]-a[2])/len};
   cache.set(d,v);return v
 }
 function at(d,u=0,h=0){
    const {x,z,y,dx,dz}=basis(d);
    return [x-dz*u,y+h,z+dx*u]
 }
 function edge(d,side){
    // The opposite shoulder opens out on the approach to the observation
    // room. The original centre line remains fixed along the full viaduct.
    let u=width*.5;
    if(k===crown&&side===-1&&d>200&&d<260)u+=.608*Math.exp(-.5*((d-229.8)/7.5)**2);
    for(let region of arcs)if(region.side===side)u+=widths(region,d);
    return u*side
 }
 return {...cfg,L,basis,at,arcs,edge,clear(){cache.clear()}}
}
export function courses(){return layout.routes.map(course)}

export function quadCollision(k){
 const geom=new k.T.BufferGeometry(),mesh=new k.T.Mesh(geom),xyz=[],ind=[];
 function quad(a,b,c,d){
   let i=xyz.length/3;xyz.push(...a,...b,...c,...d);ind.push(i,i+1,i+2,i,i+2,i+3)
 }
 function commit(){
    if(!ind.length)return;
    geom.setAttribute('position',new k.T.Float32BufferAttribute(xyz,3));
    geom.setIndex(ind);mesh.visible=false;mesh.name='桥面、栏杆与顶棚碰撞';
    k.group.add(mesh);k.out.colliders.push({mesh});
    xyz.length=0;ind.length=0
 }
 return {quad,commit}
}
export function girderProfile(k,M,id,a,b,u1,u2,h1,h2,t,scale=1){
 // Profile points run clockwise from outside bottom to top to inside bottom.
 const v1=typeof u1==='function'?u1(a):u1,v2=typeof u1==='function'?u1(b):u1;
 const w1=typeof u2==='function'?u2(a):u2,w2=typeof u2==='function'?u2(b):u2;
 k.face(id,M.at(a,v1,h1),M.at(b,v2,h1),M.at(b,w2,h2),M.at(a,w1,h2),
    t,k.uv((b-a)/scale,Math.hypot(v1-w1,h1-h2)/scale,a/scale))
}
export function wideBeam(k,id,a,b,w,depth,t){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);
 if(len<.0001)return;
 k.shape(id,'box',a.map((v,i)=>(v+b[i])*.5),[len,depth,w],t,-Math.atan2(dz,dx),0,Math.asin(dy/len))
}
