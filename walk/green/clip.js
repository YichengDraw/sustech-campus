// The tree worker already has every vertex in memory. Include a few floats
// per run of adjacent triangles, with no extra request or copy on startup.
export function measure({meshes,buffers}){
 for(let m=0;m<meshes.length;m++){
  const mesh=meshes[m],p=mesh[0],idx=mesh[2]
  if(m<2){
   const step=m===0?168:144
   const data=new Float32Array(1+Math.ceil(idx.length/step)*5)
   data[0]=step
   for(let j=0,i=1;j<idx.length;j+=step){
    let x=1e6,y=1e6,z=1e6,X=-1e6,Y=-1e6,Z=-1e6
    const end=Math.min(idx.length,j+step)
    for(let k=j;k<end;k++){
     const q=idx[k]*3,a=p[q],b=p[q+1],c=p[q+2]
     x=Math.min(x,a);y=Math.min(y,b);z=Math.min(z,c)
     X=Math.max(X,a);Y=Math.max(Y,b);Z=Math.max(Z,c)
    }
    // The trunk is fitted to the terrain after the transfer.
    const foot=m===0&&y<1.4 ? .59 : 0
    data[i++]=(x+X)*.5;data[i++]=(y+Y)*.5;data[i++]=(z+Z)*.5
    data[i++]=.5*Math.sqrt((X-x)*(X-x)+(Z-z)*(Z-z))
    data[i++]=.5*(Y-y)+foot
   }
   mesh[3]=data
   buffers.push(data.buffer)
  }else{
   let R=0,lo=1e6,hi=-1e6
   for(let j=0;j<p.length;j+=3){
    const r=Math.sqrt(p[j]*p[j]+p[j+2]*p[j+2]),y=p[j+1]
    // Upper bounds on stretch, lean and twist in form() in placements.js.
    R=Math.max(R,r*1.426+Math.abs(y)*.156)
    lo=Math.min(lo,y-r*.330)
    hi=Math.max(hi,y+r*.330)
   }
   mesh[3]=[R,(hi-lo)*.5,(hi+lo)*.5]
  }
 }
}

// The sun, water and navigation always use the full plant batches. Swap
// geometry only for the main view and return the unmodified arrays afterwards.
export function plantView(T,group){
 const views=new WeakMap(),changed=[],originals=[]
 const lens=new T.Matrix4(),rot=new T.Quaternion(),eye=new T.Vector3()
 const vp=new T.Matrix4(),frustum=new T.Frustum()
 const planes=new Float64Array(36)
 let stamp=0
 function aim(c){
  if(stamp&&eye.distanceToSquared(c.position)<.0625&&
      Math.abs(rot.dot(c.quaternion))>.999967&&lens.equals(c.projectionMatrix))return
  stamp++;eye.copy(c.position);rot.copy(c.quaternion);lens.copy(c.projectionMatrix)
  c.updateMatrixWorld()
  vp.multiplyMatrices(lens,c.matrixWorldInverse)
  frustum.setFromProjectionMatrix(vp)
  let j=0
  for(const {normal:p,constant:d} of frustum.planes){
   planes[j++]=p.x;planes[j++]=p.y;planes[j++]=p.z;planes[j++]=d+.31
   planes[j++]=Math.hypot(p.x,p.z);planes[j++]=Math.abs(p.y)
  }
 }
 function seen(x,y,z,r,h){
  // A centred cylinder, generously expanded for camera motion and sway.
  const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z
  const pad=.0165*(Math.sqrt(dx*dx+dy*dy+dz*dz)+r+h)
  for(let j=0;j<36;j+=6){
   if(x*planes[j]+y*planes[j+1]+z*planes[j+2]+planes[j+3]+r*planes[j+4]+h*planes[j+5]+pad<0)return false
  }
  return true
 }
 function insert(g,base){
  const slot={g,rev:-1,stamp:0,visible:false}
  views.set(base,slot)
  function release(){
   base.removeEventListener('dispose',release)
   views.delete(base)
   g.dispose()
  }
  base.addEventListener('dispose',release)
  return slot
 }
 function build(base){
  const g=new T.InstancedBufferGeometry()
  g.attributes={...base.attributes}
  const anchor=base.attributes.offsetScale,grass=base.attributes.origin
  const source=anchor||grass
  const slot=insert(g,base)
  if(anchor&&anchor.data.count===1){
   // Preserve vertex order and indexing. Each run contains one limb or
   // a handful of folded sprigs sharing the same sockets.
   const index=base.index.array,tile=base.userData.plant,step=tile[0]
   const x=anchor.getX(0),y=anchor.getY(0),z=anchor.getZ(0)
   g.setIndex(new T.BufferAttribute(new index.constructor(index.length),1).setUsage(T.DynamicDrawUsage))
   const copy=g.index.array
   g.instanceCount=1
   slot.refresh=()=>{
    let start=-1,n=0,i=0
    for(let j=1;j<tile.length;j+=5,i+=step){
     if(seen(x+tile[j],y+tile[j+1],z+tile[j+2],tile[j+3],tile[j+4])){
      if(start<0)start=i
     }else if(start>=0){
      copy.set(index.subarray(start,i),n)
      n+=i-start;start=-1
     }
    }
    if(start>=0){copy.set(index.subarray(start),n);n+=index.length-start}
    slot.visible=n>0
    if(n){
     g.setDrawRange(0,n)
     g.index.clearUpdateRanges()
     g.index.addUpdateRange(0,n)
     g.index.needsUpdate=true
    }
   }
   return slot
  }
  g.index=base.index
  const [R,H,Y]=base.userData.plant||[0,0,0]
  const from=source.data,step=from.stride,a=from.array
  const to=new T.InstancedInterleavedBuffer(new Float32Array(a.length),step)
  to.setUsage(T.DynamicDrawUsage)
  const b=to.array
  for(const [key,attr] of Object.entries(g.attributes)){
   if(attr.data===from)g.setAttribute(key,new T.InterleavedBufferAttribute(to,attr.itemSize,attr.offset,attr.normalized))
  }
  slot.buffer=from
  slot.refresh=()=>{
   let n=0
   const N=base.instanceCount*step
   for(let j=0;j<N;j+=step){
    const h=a[j+3]
    if(anchor){
     const sx=a[j+4],sz=a[j+5]
     if(!seen(a[j],a[j+1]+Y*h,a[j+2],R*Math.sqrt(sx*sx+sz*sz),H*h))continue
    }else if(!seen(a[j],a[j+1]+.058*h,a[j+2],.358*h,.092*h))continue
    for(let i=0;i<step;i++)b[n++]=a[j+i]
   }
   slot.visible=n>0
   if(n){
    g.instanceCount=n/step
    to.clearUpdateRanges()
    to.addUpdateRange(0,n)
    to.needsUpdate=true
   }
  }
  return slot
 }
 function crop(camera){
  if(!camera.isPerspectiveCamera||camera.userData.walkReflection)return
  aim(camera)
  for(const obj of group.children){
   if(!obj.visible||!obj.geometry)continue
   const base=obj.geometry,a=base.attributes
   if(!a.origin&&!(a.offsetScale&&!obj.material.defines.GROVE))continue
   const slot=views.get(base)||build(base)
   const rev=slot.buffer?.version||0
   if(slot.stamp!==stamp||slot.rev!==rev){
    slot.stamp=stamp;slot.rev=rev;slot.refresh()
   }
   changed.push(obj);originals.push(base)
   if(slot.visible)obj.geometry=slot.g
   else obj.visible=false
  }
 }
 function restore(){
  for(let i=0;i<changed.length;i++){
   const obj=changed[i]
   obj.visible=true
   obj.geometry=originals[i]
  }
  changed.length=originals.length=0
 }
 return {crop,restore}
}
