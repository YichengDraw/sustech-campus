import {Frustum,Matrix4,Quaternion,Vector3} from 'three'

// Use the maximum corner against each plane. Bounds are already quantized in
// 1/256 m. Pack the three corner offsets with that plane, once per view.
const vp=new Matrix4(),view=new Frustum(),planes=new Float64Array(42)
const eye=new Vector3(),rotation=new Quaternion(),lens=new Matrix4()
let pass=0
function update(camera){
  // Reuse ranges during small head motions. The displacement of a plane at
  // radius r is bounded by the translation plus r times its normal's rotation.
  if(pass&&eye.distanceToSquared(camera.position)<.0625&&
     Math.abs(rotation.dot(camera.quaternion))>.999967&&lens.equals(camera.projectionMatrix))return
  pass++
  eye.copy(camera.position)
  rotation.copy(camera.quaternion)
  lens.copy(camera.projectionMatrix)
  camera.updateMatrixWorld()
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  view.setFromProjectionMatrix(vp)
  let i=0
  for(const {normal:n,constant} of view.planes){
    planes[i++]=n.x>0?3:0
    planes[i++]=n.y>0?4:1
    planes[i++]=n.z>0?5:2
    planes[i++]=n.x
    planes[i++]=n.y
    planes[i++]=n.z
    planes[i++]=constant*256+6
  }
}
function seen(box,i,margin){
  for(let t=0;t<42;t+=7){
    if(planes[t+3]*box[i+planes[t]]+
       planes[t+4]*box[i+planes[t+1]]+
       planes[t+5]*box[i+planes[t+2]]+planes[t+6]<-margin)return false
  }
  return true
}
function groups(data,margin){
  const {span,glassStart,pool,visible}=data
  let used=0,last
  for(let i=8;i<span.length;i+=8){
    if(!seen(span,i,margin))continue
    const start=span[i+6],end=span[i+7],pass=start===glassStart?1:0
    // A short run of extra triangles is cheaper than another WebGL call.
    if(last&&pass===last.materialIndex&&start-(last.start+last.count)<3*1150){
      last.count=end-last.start
    }else{
      last=pool[used]??={}
      last.start=start;last.count=end-start;last.materialIndex=pass
      visible[used++]=last
    }
  }
  visible.length=used
  return visible
}

// Only the player view uses these ranges. Reflections, the sun and collision
// queries keep the same complete geometry, including what lies behind us.
export function visibleRanges(renderer,scene,camera,resident){
  update(camera)
  for(const {data} of resident){
    const {span,mesh}=data
    if(data.pass!==pass){
      data.pass=pass
      const r=mesh.geometry.boundingSphere
      const x=mesh.position.x-eye.x+r.center.x/256,y=mesh.position.y-eye.y+r.center.y/256,z=mesh.position.z-eye.z+r.center.z/256
      const margin=64+.0165*(256*Math.sqrt(x*x+y*y+z*z)+r.radius)
      data.drawGroups=!seen(span,0,margin)?null:span.length===16?data.all:groups(data,margin)
    }
    if(data.drawGroups?.length)mesh.geometry.groups=data.drawGroups
    else mesh.visible=false
  }
  renderer.render(scene,camera)
  for(const {data} of resident){
    data.mesh.visible=true
    data.mesh.geometry.groups=data.all
  }
}
