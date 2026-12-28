import {D,H,T,V,clamp,lerp,dst} from './base.js';

// Interior search is three-dimensional. Each column may hold several
// usable levels. Build just the columns touched by the current A* search.
const step=.32, radius=.308, overhead=1.766, stride=16384;
const dx=[1,0,-1,0,1,-1,-1,1],dz=[0,1,0,-1,1,1,-1,-1];
const bin=(i,j)=>i+j*stride;
export const dist3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const p3=a=>[a[0],a[2],a[1]];

function segment(x,z,a,b,c,d){
 const u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1);
 const i=x-a-u*t,j=z-b-v*t;
 return i*i+j*j
}
function spatialIndex(){
 const tiles=new Map(),sz=4;
 // All geometry here comes from the same world-space shapes used by Rapier.
 // Layouts, ramps and landing elevations can change without exporting a mesh.
 function add(b,x0,z0,x1,z1){
  b.x0=x0-.58;b.z0=z0-.58;b.x1=x1+.58;b.z1=z1+.58;
  for(let i=Math.floor(b.x0/sz);i<=b.x1/sz;i++)for(let j=Math.floor(b.z0/sz);j<=b.z1/sz;j++){
   const k=bin(i,j);let t=tiles.get(k);
   if(!t){t=[];tiles.set(k,t)}
   t.push(b)
  }
 }
 function mesh(g,mat){
  const p=g.attributes.position.clone().applyMatrix4(mat),ix=g.index?.array;
  let t=ix?.length||p.count;
  for(let n=0;n<t;n+=3){
   const a=ix?ix[n]:n,b=ix?ix[n+1]:n+1,c=ix?ix[n+2]:n+2;
   const X=p.getX(a),Z=p.getZ(a),Y=p.getY(a),B=p.getX(b),E=p.getZ(b),V=p.getY(b),C=p.getX(c),F=p.getZ(c),W=p.getY(c);
   const x0=Math.min(X,B,C),x1=Math.max(X,B,C),z0=Math.min(Z,E,F),z1=Math.max(Z,E,F);
   const y0=Math.min(Y,V,W),y1=Math.max(Y,V,W);
   if(y1<10||x1< -606||z1< -1390||x0>1290||z0>1138)continue;
   const det=(B-X)*(F-Z)-(C-X)*(E-Z);
   const u=((V-Y)*(F-Z)-(W-Y)*(E-Z))/det,v=((B-X)*(W-Y)-(C-X)*(V-Y))/det;
   const flat=Math.abs(det)>1e-7&&u*u+v*v<1.21;
   const r=flat?1/det:0;
   add({X,Z,Y,B,E,C,F,y0,y1,u,v,r,kind:2},x0,z0,x1,z1)
  }
 }
 for(let o of D.colliders){
  if(o.ignoreRoute)continue;
  if(o.mesh){
   o.mesh.updateWorldMatrix(true,false);
   if(o.mesh.geometry?.attributes?.position)mesh(o.mesh.geometry,o.mesh.matrixWorld);
   continue
  }
  if(!o.center)continue;
  const [x,y,z]=o.center;
  if(o.cylinder){
   const [h,r]=o.cylinder;
   add({kind:1,x,z,r,y0:y-h*.5,y1:y+h*.5},x-r,z-r,x+r,z+r)
  }else if(o.size){
   if(o.quaternion){
    const g=new T.BoxGeometry(...o.size);
    const q=o.quaternion;
    let rot=Array.isArray(q)?new T.Quaternion(...q):q;
    mesh(g,new T.Matrix4().compose(V(x,y,z),rot,V(1,1,1)));g.dispose();continue
   }
   const [w,h,d]=o.size,a=o.yaw||0,c=Math.cos(a),s=Math.sin(a);
   const u=(Math.abs(c)*w+Math.abs(s)*d)/2,v=(Math.abs(s)*w+Math.abs(c)*d)/2;
   add({kind:0,x,z,w:w*.5,d:d*.5,c,s,y0:y-h*.5,y1:y+h*.5},x-u,z-v,x+u,z+v)
  }
 }
 // Use the swept-open leaf to keep the approach clear of the hinge.
 // A cost, rather than a wall, preserves doors wider than the capsule but
 // too narrow to guarantee a node exactly at the centre of the opening.
 openLeaves(add);
 return (x,z)=>tiles.get(bin(Math.floor(x/sz),Math.floor(z/sz)))||[]
}
function stairFaces(x,z,q){
 const {X,Z,B,E,C,F}=q;
 if(q.r){
  let k=((x-X)*(F-Z)-(z-Z)*(C-X))*q.r,l=((z-Z)*(B-X)-(x-X)*(E-Z))*q.r;
  if(k>=-1e-6&&l>=-1e-6&&k+l<=1.000001)return -1
 }
 return Math.min(segment(x,z,X,Z,B,E),segment(x,z,B,E,C,F),segment(x,z,C,F,X,Z))
}
function distance2(x,z,q){
 if(q.kind===2)return stairFaces(x,z,q);
 const u=x-q.x,v=z-q.z;
 if(q.kind===1){let d=Math.sqrt(u*u+v*v)-q.r;return d<=0?-1:d*d}
 const a=Math.max(0,Math.abs(q.c*u-q.s*v)-q.w),b=Math.max(0,Math.abs(q.s*u+q.c*v)-q.d);
 return a+b===0?-1:a*a+b*b
}
export function interiors(g){
 let nearby=null,main=null;
 const stations=[],takeoffs=new Map(),bank=new Map(),stats={requests:0,expanded:0,levels:0,ms:0};
 const tileX=x=>Math.round((x-g.x0)/step),tileZ=z=>Math.round((z-g.z0)/step);
 const fieldKey=(x,z)=>Math.round((x-g.x0)/g.step)+Math.round((z-g.z0)/g.step)*g.nx;
 for(let lift of D.lifts){
  if(!lift.exit)continue;
  let nodes=lift.levels.map((_,i)=>p3(lift.exit(i)));
  const station={lift,nodes};
  stations.push(station);
  for(let f=0;f<nodes.length;f++){
   const [x,z]=nodes[f];
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    const k=bin(tileX(x)+a,tileZ(z)+b);
    if(!bank.has(k))bank.set(k,[]);
    bank.get(k).push({station,f})
   }
  }
 }
 // A starting block is higher than a normal walking step. Mark the
 // individual landing and takeoff pairs so a route can include a short hop.
 for(const pair of D.jumpLinks||[]){
  for(let i=0;i<2;i++){
   const p=p3(pair[i]),q=p3(pair[1-i]);
   for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
    let k=bin(tileX(p[0])+x,tileZ(p[1])+z);
    if(!takeoffs.has(k))takeoffs.set(k,[]);takeoffs.get(k).push({p,q})
   }
  }
 }
 // Conservative clearance at body height. The feet can climb the same
 // 30 cm ledge and 46 degree slopes as the character controller.
 function levels(x,z,i,j){
  let y=H(x,z);
  const floors=[y],block=[],leaves=[];
  for(let q of nearby(x,z)){
   if(x<q.x0||x>q.x1||z<q.z0||z>q.z1)continue;
   const a=distance2(x,z,q);
   if(a>.33)continue;
   if(q.leaf){leaves.push([q,a]);continue}
   let base=q.y0,top=q.y1,grade=0;
   if(q.kind===2&&q.r){
    top=clamp(q.Y+q.u*(x-q.X)+q.v*(z-q.Z),base,top);base=top;
    grade=Math.sqrt(q.u*q.u+q.v*q.v)
   }
   if(a<0&&(!q.kind||q.r))floors.push(top);
   block.push(base,top,a,grade);
  }
  const slices=[];
  outer:for(let h of floors){
   let gap=.33;
   for(let k=0;k<block.length;k+=4){
    const b=block[k],t=block[k+1],d=block[k+2],slope=block[k+3];
    if(b>h+overhead||t<h+.284||slope&&t<h+.284+slope*radius)continue;
    if(d<radius*radius)continue outer;
    gap=Math.min(gap,d)
   }
   for(let k of slices)if(Math.abs(k.h-h)<.055)continue outer;
   let leaf=0;
   for(const [q,a] of leaves)if(q.y1>h+.21&&q.y0<h+overhead)leaf=Math.max(leaf,a<.113?8:a<.149?1.2:0);
   const p=[x,z,h],key=bin(i,j);
   slices.push({i,j,x,z,h,p,key,leaf,weight:1+leaf+Math.max(0,.48-Math.sqrt(gap))*3,open:bank.get(key),cost:Infinity,prev:null,via:null,closed:false})
  }
  return slices
 }
 function prepare(){
  if(!main){
   const a=g.find([-60,472]);
   if(a>=0)main=g.connected(a)
  }
 }
 function exterior(p,bias=.34){
  const k=fieldKey(...p);
  return !!main?.[k]&&Math.abs(g.heights[k]*.01-p[2])<bias
 }
 function survey(start,goal,limit=72000){
  let cache=new Map();
  const col=(i,j)=>{
   let k=bin(i,j),a=cache.get(k);
   if(!a){
    a=levels(g.x0+i*step,g.z0+j*step,i,j);
    cache.set(k,a)
   }
   return a
  };
  const closest=(p,r=5)=>{
   let u=tileX(p[0]),v=tileZ(p[1]),best=null,cost=Infinity;
   for(let a=0;a<=r&&a*step<cost+.49;a++){
    for(let j=-a;j<=a;j++)for(let i=-a;i<=a;i+=Math.abs(j)===a?1:a*2){
     let q=col(u+i,v+j);
     for(let k of q){
      let dy=Math.abs(k.h-p[2]);
      if(dy>.665)continue;
      const d=dist3(p,k.p)+dy*1.46+.026*k.weight;
      if(d<cost){best=k;cost=d}
     }
    }
   }
   return best
  };
  const A=closest(start),B=goal?closest(goal):null;
  if(!A||goal&&!B)return null;
  const plan=!goal,targetH=goal?goal[2]:H(start[0],start[1]);
  const stairs=stations.filter(s=>Math.abs(s.lift.x-start[0])<101&&Math.abs(s.lift.z-start[1])<101)
   .flatMap(s=>s.nodes.filter(p=>Math.abs(p[2]-start[2])<.88&&Math.abs(targetH-p[2])>1.4).map(p=>({p,align:goal?dst(goal,p)*.15:0})));
  function heuristic(k){
   const h=Math.abs(k.h-targetH);
   if(!plan&&h<1.19)return dst(k.p,goal)*1.12;
   if(h<1.19)return 0;
   let lobby=1e6;
   for(let o of stairs)lobby=Math.min(lobby,dst(k.p,o.p)+o.align);
   return Math.min(lobby*1.24+h*.27,h*3.7+(plan?11:dst(k.p,goal)*.93))
  }
  const heap=[null];
  function push(node,cost,prev,via=null){
   if(cost>=node.cost||node.closed)return;
   node.cost=cost;node.prev=prev;node.via=via;
   const item={node,priority:cost+heuristic(node)};
   let i=heap.length;
   while(i>1&&heap[i>>1].priority>item.priority){heap[i]=heap[i>>1];i>>=1}
   heap[i]=item;
  }
  function pop(){
   let root=heap[1],a=heap.pop(),i=1;
   if(heap.length>1){
    while(i*2<heap.length){
     let j=i*2;
     if(j+1<heap.length&&heap[j+1].priority<heap[j].priority)j++;
     if(heap[j].priority>=a.priority)break;
     heap[i]=heap[j];i=j
    }
    heap[i]=a
   }
   return root.node
  }
  const adj=(list,h,dy)=>{let best=null;for(let a of list){let d=Math.abs(h-a.h);if(d<=dy){best=a;dy=d}}return best};
  const rides=new Set(),reach=(a,b,d)=>adj(col(a.i+dx[d],a.j+dz[d]),b,d>3?.429:.325);
  push(A,0,null);
  let end=null,visited=0;
  while(heap.length>1&&visited<limit){
   const u=pop();if(u.closed)continue;
   u.closed=true;visited++;
   if(u===B||plan&&exterior(u.p,.225)){end=u;break}
   for(let dir=0;dir<8;dir++){
    let n=reach(u,u.h,dir);
    if(!n||n.closed)continue;
    if(dir>3&&(!reach(u,u.h,dir-4)||!reach(u,u.h,(dir-3)%4)))continue;
    const vertical=Math.abs(n.h-u.h);
    push(n,u.cost+step*n.weight*(dir>3?Math.SQRT2:1)+vertical*.584,u)
   }
   if(takeoffs.has(u.key))for(let {p,q} of takeoffs.get(u.key)){
    if(Math.abs(u.h-p[2])>.18)continue;
    const n=closest(q,2);
    if(n&&Math.abs(n.h-q[2])<.18&&!n.closed)push(n,u.cost+3.6,u)
   }
   if(u.open)for(let {station:s,f} of u.open){
    if(Math.abs(s.nodes[f][2]-u.h)>.275||rides.has(s))continue;
    rides.add(s);
    for(let a=0;a<s.nodes.length;a++){
     if(a===f||Math.abs(s.nodes[a][2]-targetH)>Math.max(6.2,Math.abs(targetH-u.h)-1.1))continue;
     const n=closest(s.nodes[a],3);
     if(n)push(n,u.cost+4.4+Math.abs(n.h-u.h)*.34,u,{lift:s.lift,from:f,to:a})
    }
   }
  }
  stats.expanded+=visited;stats.levels+=cache.size;
  if(!end)return null;
  let nodes=[];for(let a=end;a;a=a.prev)nodes.push(a);
  nodes.reverse();
  function line(a,b){
   const n=Math.ceil(dst(a.p,b.p)/(.44*step));
   let old=a;
   for(let k=1;k<=n;k++){
    const t=k/n,x=Math.round(lerp(a.i,b.i,t)),z=Math.round(lerp(a.j,b.j,t));
    const q=adj(col(x,z),lerp(a.h,b.h,t),.185);
    if(!q||Math.abs(q.h-old.h)>.356||q.leaf>3&&b.leaf<3)return false;
    old=q
   }
   return true
  }
  let compact=[];
  for(let i=0;i<nodes.length;){
   compact.push(nodes[i]);
   if(i===nodes.length-1)break;
   if(nodes[i+1].via){i++;continue}
   let j=i+1;
   while(j<nodes.length-1&&j<i+25&&!nodes[j+1].via)j++;
   while(j>i+1&&!line(nodes[i],nodes[j]))j--;
   i=j
  }
  return compact.map(a=>({p:a.p,via:a.via}))
 }
 function path(a,b,limit){
  prepare();nearby??=spatialIndex();
  const now=performance.now(),res=survey(a,b,limit);
  stats.requests++;stats.ms+=performance.now()-now;
  return res
 }
 return {prepare,path,exterior,stats,stations,...(__DEV__?{
   sample(x,z,h){nearby??=spatialIndex();const all=levels(x,z,tileX(x),tileZ(z));
    return all.filter(v=>Math.abs(v.h-h)<.42).map(v=>v.p)},
   grid(){return g}
 }:null)}
}


export function openLeaves(add){
 for(let o of D.doors){
  if(!o.pivot||!o.offset||!o.size||!Number.isFinite(o.angle))continue;
  const m=o.pivot,r=m.rotation.clone();r.y=o.rest+o.angle;
  m.parent?.updateWorldMatrix(true,false);
  const M=new T.Matrix4().compose(m.position,new T.Quaternion().setFromEuler(r),m.scale);
  if(m.parent)M.premultiply(m.parent.matrixWorld);
  const [x,y,z]=V(...o.offset).applyMatrix4(M).toArray(),e=M.elements;
  const [w,h,d]=o.size,c=e[0],s=-e[2],u=(Math.abs(c)*w+Math.abs(s)*d)/2,v=(Math.abs(s)*w+Math.abs(c)*d)/2;
  add({kind:0,x,z,w:w*.5,d:d*.5,c,s,y0:y-h*.5,y1:y+h*.5,leaf:true},x-u,z-v,x+u,z+v)
 }
}
