// Distances, heights and seeds live in campus X/Z metres. Geometry used by
// Rapier is built from terrain.js and the river and lake slope meshes.
export const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x));
export const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export function random(x,z,s){
 let v=Math.imul(x,0x7feb352d)^Math.imul(z,0x3b9aca07)^Math.imul(s,0x6c8e9cf5);
 v=Math.imul(v^(v>>>16),0x45d9f3b);v=Math.imul(v^(v>>>16),0x45d9f3b);
 return ((v^(v>>>16))>>>0)/4294967296
}
const key=(x,z)=>x+z*32768;
const sq=x=>x*x;

// The existing river berm includes a submerged toe and an island. Index the
// actual triangles once, so both pebble and plant placement respect these.
function bankMask(D,category){
 const slope=D.colliders.find(c=>c.group===category)?.mesh;
 if(!slope)return ()=>false;
 const geo=slope.geometry,p=geo.attributes.position.array,ix=geo.index.array,cells=new Map();
 for(let j=0;j<ix.length;j+=3){
  const a=ix[j]*3,b=ix[j+1]*3,c=ix[j+2]*3;
  const x=p[a],z=p[a+2],u=p[b]-x,v=p[b+2]-z,w=p[c]-x,t=p[c+2]-z,det=u*t-v*w;
  if(Math.abs(det)<1e-9)continue;
  const X=Math.floor(Math.max(x,p[b],p[c])*.25),Z=Math.floor(Math.max(z,p[b+2],p[c+2])*.25);
  const low=Math.floor(Math.min(x,p[b],p[c])*.25),top=Math.floor(Math.min(z,p[b+2],p[c+2])*.25);
  const tri={x,z,u:t/det,v:-w/det,w:-v/det,t:u/det,y:p[a+1],dy:p[b+1]-p[a+1],dz:p[c+1]-p[a+1]};
  for(let i=low;i<=X;i++)for(let k=top;k<=Z;k++){
   const id=key(i,k);
   let list=cells.get(id);if(!list)cells.set(id,list=[]);
   list.push(tri);
  }
 }
 return (x,z,bottom)=>{
  const list=cells.get(key(Math.floor(x*.25),Math.floor(z*.25)));if(!list)return false;
  for(const q of list){
   const h=x-q.x,r=z-q.z,a=q.u*h+q.v*r,b=q.w*h+q.t*r;
   if(a>=-.00001&&b>=-.00001&&a+b<=1.00001&&q.y+a*q.dy+b*q.dz>=bottom-.028)return true;
  }
  return false;
 }
}

function d2(x,z,q){
 let h=x-q.x,r=z-q.z,t=clamp((h*q.dx+r*q.dz)*q.inv);
 return sq(h-t*q.dx)+sq(r-t*q.dz);
}
function inside(x,z,edges){
 let hit=false;
 for(const q of edges)if((q.z>z)!==(q.end>z)&&x<q.x+(z-q.z)*q.dx/q.dz)hit=!hit;
 return hit;
}
function extract(k){
 const edges=[];
 for(const line of k.rings)for(let i=0,j=line.length-1;i<line.length;j=i++){
  const [x,z]=line[j],dx=line[i][0]-x,dz=line[i][1]-z,n=dx*dx+dz*dz;
  if(n>1e-9)edges.push({x,z,dx,dz,inv:1/n,end:line[i][1],shared:false});
 }
 return {k,edges,cache:new Map(),base:k.y-k.depth,river:k.type==='river',step:k.k.startsWith('955206099:')};
}
function field(river,x,z,d,step){
 // A thin drape of alluvium, low at the river toe. The broad mounds and the
 // material use a common world frame so no pattern restarts at watershed joins.
 const near=1-ease(.5,5.3,d);
 const a=.56+.27*Math.sin(x*1.728+z*.681+.638*Math.sin(z*1.617))+.17*Math.cos(x*.916-z*1.834);
 const b=.5+.5*Math.cos((river?z*13.6+x*4.818:x*9.238-z*4.034)+1.88*Math.sin(x*1.235+z*.984));
 const s=(step?1.082:river?.819:1)*ease(.079,.452,d);
 return s*(.009+.014*b*(.257+.743*a)+.031*a+.054*near*a);
}
export function makeShore({D,scene,THREE:T}){
 const basins=D.waterMats.map(o=>o.k).filter(k=>k.type!=='pool');
 const records=basins.map(extract),byBasin=new Map(records.map(r=>[r.k,r]));
 const group=new T.Group();group.name='天然水体 · 水下近景';scene.add(group);
 const blocked=bankMask(D,'shoreGrass'),sloped=bankMask(D,'waterSlope');
 // An equal-height seam between polygons is not a shoreline. In particular
 // the four river pieces must behave as one continuous gravel bed.
 for(const r of records)for(const other of records){
  if(r===other||Math.abs(other.k.y-r.k.y)>.009)continue;
  const b=other.k.b;
  for(const q of r.edges){
   const x=q.x+q.dx*.5,z=q.z+q.dz*.5;
   if(x<b.minx-.012||x>b.maxx+.012||z<b.minz-.012||z>b.maxz+.012)continue;
   if(other.edges.some(e=>d2(x,z,e)<.00011)&&other.edges.some(e=>d2(q.x,q.z,e)<.00011)&&other.edges.some(e=>d2(q.x+q.dx,q.end,e)<.00011))q.shared=true;
  }
 }
 // Cache candidates by two-metre cell. By the triangle inequality a segment
 // farther than the closest one plus the diagonal cannot win in this cell.
 function distance(r,x,z){
  const i=Math.floor(x*.5),j=Math.floor(z*.5),id=key(i,j);
  let cache=r.cache.get(id);
  if(!cache){
   const u=i*2+1,v=j*2+1,ring=r.edges;
   let closest=Infinity,all=Infinity;
   for(const q of ring){const d=d2(u,v,q);if(d<all)all=d;if(!q.shared&&d<closest)closest=d}
   const limit=sq(Math.sqrt(closest)+2.829);
   cache={valid:all>2.001?inside(u,v,ring):null,
    edges:ring.filter(q=>!q.shared&&d2(u,v,q)<limit),
    crossings:all>2.001?null:ring.filter(q=>Math.max(q.z,q.end)>=v-1&&Math.min(q.z,q.end)<=v+1)};
   if(r.cache.size>4096)r.cache.clear();
   r.cache.set(id,cache);
  }
  if(cache.valid===false||(cache.valid===null&&!inside(x,z,cache.crossings)))return -1;
  let d=Infinity;
  for(const q of cache.edges)d=Math.min(d,d2(x,z,q));
  return Math.sqrt(d);
 }
 function sample(k,x,z,out){
  const r=byBasin.get(k);if(!r)return null;
  const b=k.b;if(x<b.minx||x>b.maxx||z<b.minz||z>b.maxz)return null;
  const d=distance(r,x,z);
  if(d<0||(r.river?blocked(x,z,r.base):sloped(x,z,r.base)))return null;
  const y=r.base+field(r.river,x,z,d,r.step);
  out??={};out.distance=d;out.y=y;out.depth=k.y-y;return out;
 }
 // Return the actual shore point for a clump of existing emergent plants.
 // No terrain or plant transforms are changed by this query.
 function nearest(k,x,z){
  const p=sample(k,x,z);if(!p)return null;
  const r=byBasin.get(k),id=key(Math.floor(x*.5),Math.floor(z*.5));
  let best=Infinity,a,b;
  for(const q of r.cache.get(id).edges){
   const t=clamp(((x-q.x)*q.dx+(z-q.z)*q.dz)*q.inv);
   const u=q.x+t*q.dx,v=q.z+t*q.dz,d=sq(x-u)+sq(z-v);
   if(d<best){a=u;b=v;best=d}
  }
  return best<Infinity?{x:a,z:b,distance:Math.sqrt(best)}:null;
 }
 const unmasked=(k,x,z,radius)=>{
  const r=byBasin.get(k),p=sample(k,x,z);
  if(!p||p.distance<radius+.115)return false;
  return !r.river||!(blocked(x-radius,z,r.base)||blocked(x+radius,z,r.base)||blocked(x,z-radius,r.base)||blocked(x,z+radius,r.base));
 };
 // Large cobbles are generated lazily, using precisely the same draw in
 // the vegetation exclusion mask and in the physical-scale rock instances.
 function rock(k,i,j){
  const a=random(i,j,214);if(a>.253)return null;
  const x=i+.233+.534*random(i,j,96),z=j+.211+.579*random(i,j,97);
  const p=sample(k,x,z);
  if(!p||p.distance<.32||a>.101+.152*(1-ease(.5,3.56,p.distance)))return null;
  const r=.069+.131*random(i,j,61)**1.91;
  return unmasked(k,x,z,r)?{x,z,y:p.y,r}:null;
 }
 function clear(k,x,z,radius=.2){
  if(!unmasked(k,x,z,radius))return false;
  const n=radius+.249;
  for(let i=Math.floor(x-n);i<=Math.floor(x+n);i++)for(let j=Math.floor(z-n);j<=Math.floor(z+n);j++){
   const l=rock(k,i,j);
   if(l&&sq(x-l.x)+sq(z-l.z)<sq(l.r+radius+.036))return false;
  }
  return true;
 }
 return {basins,group,sample,nearest,clear,rock,unmasked};
}
