import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
// The physics engine keeps an independent world-space hinge per door leaf. Only
// its vertex range changes when it swings. Upload merged draws per building and
// material instead of redrawing every set of handles and closers separately.
export function doorBatches(k){
 const {T,group,out,fx}=k;
 const bags=new Map(),batches=[];
 for(let door of out.doors){
  let pivot=door.pivot;
  for(let mesh of pivot.children.slice()){
   if(!mesh.isMesh||mesh.isInstancedMesh)continue;
   const key=(pivot.position.z>0?'二教':'检测')+mesh.material.name;
   const arr=bags.get(key)||[];arr.push({door,pivot,mesh,source:mesh.geometry});bags.set(key,arr);
   pivot.remove(mesh)
  }
 }
 for(const [name,items]of bags){
  const source=items[0].mesh,geom=mergeGeometries(items.map(o=>o.source),false);
  let count=0;
  for(const q of items){
   q.offset=count;q.length=q.source.attributes.position.count*3;count+=q.length;
   q.src=q.source.attributes.position.array;q.norm=q.source.attributes.normal.array;
   q.source.dispose();delete q.source;delete q.mesh
  }
  const pos=geom.getAttribute('position'),nor=geom.getAttribute('normal');
  pos.setUsage(T.DynamicDrawUsage);nor.setUsage(T.DynamicDrawUsage);
  const band=new T.Mesh(geom,source.material);band.name='合并门扇 · '+name;
  band.castShadow=source.castShadow;band.receiveShadow=source.receiveShadow;
  group.add(band);
  function animate(){
   let dirty=false;
   for(let q of items){
    const obj=q.pivot,a=obj.rotation.y;
    if(a===q.last)continue;
    q.last=a;dirty=true;
    const s=Math.sin(a),c=Math.cos(a),p=obj.position;
    const v=pos.array,n=nor.array,u=q.src,m=q.norm;
    for(let j=0,i=q.offset;j<q.length;j+=3,i+=3){
     v[i]=p.x+u[j]*c+u[j+2]*s;v[i+1]=p.y+u[j+1];v[i+2]=p.z-u[j]*s+u[j+2]*c;
     n[i]=m[j]*c+m[j+2]*s;n[i+1]=m[j+1];n[i+2]=-m[j]*s+m[j+2]*c
    }
    pos.addUpdateRange(q.offset,q.length);nor.addUpdateRange(q.offset,q.length)
   }
   if(dirty){pos.needsUpdate=true;nor.needsUpdate=true}
  }
  animate();geom.computeBoundingBox();geom.boundingBox.expandByScalar(1.41);geom.computeBoundingSphere();geom.boundingSphere.radius+=1.41;
  const box=geom.boundingBox,p=new T.Vector3();
  batches.push({band,animate,p,box})
 }
 fx.push((dt,s,x,y,z)=>{
  for(let q of batches){
   q.p.set(x,y,z);q.band.visible=q.box.distanceToPoint(q.p)<92;
   if(q.band.visible)q.animate()
  }
 });
 group.updateMatrixWorld(true)
}

