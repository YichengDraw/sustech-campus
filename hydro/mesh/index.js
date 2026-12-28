import {inflateSync} from 'fflate';
import shore,{labels} from './shore.js';

// The packed mesh contains 2D coast-constrained triangles in waterMats order.
// Each common shoreline has matching edge endpoints, including the river joins.
function bases(){
 const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(shore):Uint8Array.from(atob(shore),v=>v.charCodeAt(0));
 const b=inflateSync(bytes).buffer,out=[];
 for(let j=0;j<b.byteLength;){
   const [n,m]=new Uint32Array(b,j,2);j+=8;
   const points=new Float32Array(b,j,2*n);j+=8*n;
   const index=new Uint16Array(b,j,m*3);j=(j+6*m+3)&~3;
   out.push({points,index})
 }
 return out
}

// All arithmetic in this function is independent of WebGL. It also runs in
// a local, offline worker so walking never waits for triangle subdivision.
function compiler(){
 // Reuse one workspace. Cached edge midpoints are local to the current water body.
 const mask=(1<<18)-1,ids=new Uint32Array(mask+1),stamps=new Uint32Array(mask+1),keys=new Float64Array(mask+1);
 let p=new Float32Array(3*131072),f=new Uint32Array(6*131072);
 let n,m,cx,cz,y,alt,scale,version=0;
 function mid(a,b){
   if(a>b){const s=b;b=a;a=s}
   const key=a*1048576+b;
   let h=(Math.imul(a,73856093)^Math.imul(b,19349663))&mask;
   // A collision only duplicates a midpoint, with identical float coordinates.
   if(stamps[h]===version&&keys[h]===key)return ids[h];
   const k=n++;
   if(k*3>=p.length){const t=new Float32Array(p.length*2);t.set(p);p=t}
   p[k*3]=(p[a*3]+p[b*3])*.5;p[k*3+1]=y;p[k*3+2]=(p[a*3+2]+p[b*3+2])*.5;
   stamps[h]=version;keys[h]=key;ids[h]=k;return k
 }
 // Only the edge endpoints, water level and common camera anchor determine
 // the split. Triangles on opposite sides of any edge choose the same points.
 function split(a,b){
   const x=p[a*3],z=p[a*3+2],dx=p[b*3]-x,dz=p[b*3+2]-z;
   const len=(dx*dx+dz*dz)*scale;
   if(len<=.015625)return 0;
   const u=x+.5*dx-cx,w=z+.5*dz-cz,r=u*u+w*w+alt;
   const far=Math.max(0,r-269);
   return len>Math.min(.0369,Math.max(.015625,r*.00022))+far*far*.00000155?len:0
 }
 function tri(a,b,c){
   const ab=split(a,b),bc=split(b,c),ca=split(c,a);
   if(!(ab||bc||ca)){
     if(m>=f.length){const t=new Uint32Array(f.length*2);t.set(f);f=t}
     f[m++]=a;f[m++]=b;f[m++]=c;return
   }
   if(ab&&bc&&ca){
     const x=mid(a,b),z=mid(b,c),q=mid(c,a);
     tri(a,x,q);tri(x,b,z);tri(q,z,c);tri(x,z,q)
   }else if(ab>=bc&&ab>=ca){
     const x=mid(a,b);tri(a,x,c);tri(x,b,c)
   }else if(bc>=ca){
     const x=mid(b,c);tri(b,x,a);tri(x,c,a)
   }else{
     const x=mid(c,a);tri(c,x,b);tri(x,a,b)
   }
 }

 return function refine(input,pose,recycle=[]){
   cx=pose.x;cz=pose.z;scale=pose.q===0?.35:pose.q===1?.96:1;
   const output=[];
   for(const id of pose.ids){
     const src=input[id],v=src.v,index=src.index;
     y=src.y;alt=(pose.y-y)**2;version++;p.set(v);n=v.length/3;m=0;
     for(let i=0;i<index.length;i+=3)tri(index[i],index[i+1],index[i+2]);
     let prev=recycle[id],a=prev?.a,b=prev?.b;
     if(!a||a.length<n*3)a=new Float32Array(Math.ceil(n*3*1.3));
     if(!b||b.length<m)b=new Uint32Array(Math.ceil(m*1.3));
     a.set(p.subarray(0,3*n));b.set(f.subarray(0,m));
     output[id]={a,b,n,m}
   }
   return output
 }
}

function transfer(rows){
 const buffers=[];
 for(const row of rows)if(row)buffers.push(row.a.buffer,row.b.buffer);
 return buffers
}

function background(){
 try{
   const code='const run=('+compiler.toString()+')(), buffers='+transfer.toString()+
     ';let base;onmessage=({data})=>{if(data.base){base=data.base;return}'+
     'const result=run(base,data.pose,data.recycle);postMessage({result,serial:data.serial},buffers(result))}';
   const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
   const thread=new Worker(url);URL.revokeObjectURL(url);return thread
 }catch{return null}
}

export function makeMesh({THREE:T,D,camera,climate}){
 const base=bases();
 const entries=D.waterMats.map(({k,surface})=>{
   // Use the live coast if a development snapshot changed its rim, even
   // when two touches of the same river branch share the same OSM id.
   const r=k.rings[0],area=k.rings.reduce((sum,ring,i)=>{
    let a=0;for(let j=0,n=ring.length;j<n;j++){
      const [x,z]=ring[j],[u,v]=ring[(j+1)%n];a+=x*v-z*u
    }
    return sum+(i?-1:1)*Math.abs(a)*.5
   },0);
   const i=labels.findIndex(([id,x,z,n,a])=>id===k.k&&r.length===n&&x===r[0][0]&&z===r[0][1]&&Math.abs(area-a)<.008);
   if(i===-1){
    const flat=surface.geometry,v=flat.attributes.position.array,index=flat.index.array;
    flat.computeBoundingBox();flat.boundingBox.expandByScalar(.55);
    flat.boundingSphere=flat.boundingBox.getBoundingSphere(new T.Sphere());
    return {surface,flat,v,index,y:k.y}
   }
   const {points,index}=base[i],v=new Float32Array(points.length/2*3);
   for(let j=0,r=0;j<points.length;){
     v[r++]=points[j++];v[r++]=k.y;v[r++]=points[j++]
   }
   const flat=new T.BufferGeometry();
   flat.setAttribute('position',new T.BufferAttribute(v,3));flat.setIndex(new T.BufferAttribute(index,1));
   flat.computeBoundingBox();flat.boundingBox.expandByScalar(.55);
   flat.boundingSphere=flat.boundingBox.getBoundingSphere(new T.Sphere());
   surface.geometry.dispose();surface.geometry=flat;
   return {surface,flat,v,index,y:k.y}
 });
 const inputs=entries.map(({y,v,index})=>({y,v,index}));
 let worker=background(),serial=0,busy=false,reply=null,recycle=[],sync=null,spare=[];
 let last=null,step=1;
 if(worker){
   worker.onmessage=({data})=>{reply=data;busy=false};
   worker.onerror=e=>{e.preventDefault();worker.terminate();worker=null;busy=false;last=null};
   worker.postMessage({base:inputs})
 }
 function upload(entry,row){
   const {surface,flat}=entry;
   let mesh=surface.geometry;
   if(!row){
     if(mesh!==flat){mesh.dispose();surface.geometry=flat}
     return
   }
   const {a:p,b:f,n,m}=row;
   if(mesh===flat||mesh.attributes.position.count<n||mesh.index.count<m){
     if(mesh!==flat)mesh.dispose();
     mesh=new T.BufferGeometry();
     mesh.setAttribute('position',new T.BufferAttribute(new Float32Array(3*Math.ceil(n*1.32)),3).setUsage(T.DynamicDrawUsage));
     mesh.setIndex(new T.BufferAttribute(new Uint32Array(Math.ceil(m*1.32)),1).setUsage(T.DynamicDrawUsage));
     mesh.boundingBox=flat.boundingBox;mesh.boundingSphere=flat.boundingSphere;surface.geometry=mesh
   }
   const pos=mesh.attributes.position,idx=mesh.index;
   pos.array.set(p.subarray(0,n*3));idx.array.set(f.subarray(0,m));
   pos.clearUpdateRanges();pos.addUpdateRange(0,3*n);pos.needsUpdate=true;
   idx.clearUpdateRanges();idx.addUpdateRange(0,m);idx.needsUpdate=true;
   mesh.setDrawRange(0,m)
 }
 function apply(rows){
   for(let i=0;i<entries.length;i++)upload(entries[i],rows[i])
 }
 function update(){
   const {x,y,z}=camera.position,q=climate.quality;
   const d=last?(last.x-x)**2+(last.y-y)**2+(last.z-z)**2:Infinity;
   const instant=d>8**2||last?.q!==q;
   if(reply){
     // A teleporter may already have replaced the whole water mesh.
     if(reply.serial===serial&&!instant)apply(reply.result);
     recycle=reply.result;reply=null
   }
   if(!instant&&(busy||d<step*step))return;
   let near=1e8;const ids=[];
   for(let i=0;i<entries.length;i++){
     const dist=entries[i].flat.boundingBox.distanceToPoint(camera.position);
     near=Math.min(near,dist);
     if(dist<144)ids.push(i)
   }
   const pose={x,y,z,q,ids};
   last=pose;step=Math.max(1.12,Math.min(12,near*.123));serial++;
   if(!ids.length){apply([]);return}
   if(!worker||instant){
     sync??=compiler();spare=sync(inputs,pose,spare);apply(spare);
   }else{
     busy=true;worker.postMessage({pose,serial,recycle},transfer(recycle));recycle=[]
   }
 }
 update();
 return {update,get pending(){return busy||!!reply},get threaded(){return !!worker}}
}
