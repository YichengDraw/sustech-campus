import * as T from 'three'
import {paint,clamp,inflated} from './shared.js'
import {probeSites} from './doors/probes.js'

// Opaque windows use a prefiltered local environment. Only load a new sphere
// when the visitor actually changes neighbourhood.
function localGlass(light) {
  const u=light.weather,sites=Object.entries(probeSites)
  let active='',pending='',closest=0,next=0,gain=0,free=false
  function update(p,t){
    if(t<next||t<.25)return
    next=t+.16
    let id,d=135
    for(const [key,q] of sites){
      const a=Math.hypot(p.x-q.x,p.z-q.z)-(key===active?6:0)
      if(a<d){d=a;id=key}
    }
    closest=d
    if(id&&id!==active&&!pending){
      pending=id
      paint('doors/'+id+'.webp',true).then(map=>{
        if(free){map.dispose();return}
        map.wrapS=T.RepeatWrapping
        if(active)u.panorama.value.dispose()
        u.panorama.value=map
        active=id
        gain=0
      }).catch(()=>{next=t+10}).finally(()=>{pending=''})
    }
    if(!id&&active&&d>=130){
      const v=probeSites[active]
      if(Math.hypot(p.x-v.x,p.z-v.z)>155){
        u.panorama.value.dispose();u.panorama.value=light.black
        active=''
      }
    }
    gain=Math.min(1,gain+.31)
    u.probeMix.value=active?clamp((121-closest)*.021,0,.97)*gain:0
  }
  return {update,dispose(){free=true;if(active)u.panorama.value.dispose()}}
}

export function reflections(scene,renderer,light,resident){
  const u=light.weather,glass=localGlass(light)
  const vp=new T.Matrix4(),frustum=new T.Frustum(),last=new T.Vector3()
  const dir=new T.Vector3(),old=new T.Quaternion(),up=new T.Vector3(),origin=new T.Vector3()
  const plane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4()
  const mirror=new T.PerspectiveCamera()
  mirror.userData.walkReflection=true
  let map=null,height=-100,changed=-2,prevFov=0,lastPaint=-10,lastVisible=0
  let count=0,casts=0,sectors=null
  inflated('world/waters.bin').then(b=>{sectors=new Uint16Array(b)}).catch(()=>{sectors=false})
  function waterVisible(p,camera){
    if(sectors===false)return true
    if(!sectors)return false
    const bits=sectors[Math.floor((p.x+600)/3.2)+608*Math.floor((p.z+1416)/3.2)]
    if(!bits)return false
    const bin=Math.round(p.yaw*(8/Math.PI))&15
    const width=Math.ceil(Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect)*(8/Math.PI))+(p.pitch<-.36?2:1)
    const mask=(1<<(2*width+1))-1
    return !!((bits|(bits<<16))>>>((bin-width)&15)&mask)
  }
  function reset(){
    map?.dispose()
    map=null
    u.mirror.value=light.black
    u.mirrorHeight.value=height=-100
  }
  // Record a single reflection for the nearest visible lake or reach of river.
  // Direct one draw into a shallow target, clipping everything below the water.
  function draw(camera,h,width,aspect){
    const pos=camera.position
    if(!map||map.width!==width||map.height!==Math.round(width/aspect)){
      reset()
      map=new T.WebGLRenderTarget(width,Math.round(width/aspect),{stencilBuffer:false})
    }
    mirror.position.copy(pos)
    mirror.position.y=2*h-pos.y
    camera.getWorldDirection(dir)
    dir.y=-dir.y
    up.set(0,1,0).applyQuaternion(camera.quaternion)
    up.y=-up.y
    mirror.up.copy(up)
    mirror.lookAt(dir.add(mirror.position))
    mirror.fov=camera.fov
    mirror.aspect=camera.aspect
    mirror.near=camera.near;mirror.far=Math.min(camera.far,294)
    mirror.updateProjectionMatrix()
    mirror.updateMatrixWorld(true)
    const pr=mirror.projectionMatrix,e=pr.elements
    e[0]*=.846;e[5]*=.846
    plane.setComponents(0,1,0,-h-.014).applyMatrix4(mirror.matrixWorldInverse)
    clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
    q.set((Math.sign(clip.x)+e[8])/e[0],(Math.sign(clip.y)+e[9])/e[5],-1,(1+e[10])/e[14])
    const denom=clip.dot(q)
    if(denom<1e-4){u.mirrorHeight.value=-100;return}
    clip.multiplyScalar(2/denom)
    e[2]=clip.x;e[6]=clip.y;e[10]=clip.z+1;e[14]=clip.w
    mirror.projectionMatrixInverse.copy(pr).invert()
    const prev=renderer.getRenderTarget()
    origin.copy(u.eye.value)
    u.eye.value.copy(mirror.position)
    u.mirror.value=light.black;u.mirrorHeight.value=-1000
    renderer.setRenderTarget(map)
    renderer.render(scene,mirror)
    renderer.setRenderTarget(prev)
    u.eye.value.copy(origin)
    u.mirror.value=map.texture
    u.mirrorMatrix.value.multiplyMatrices(pr,mirror.matrixWorldInverse)
    height=u.mirrorHeight.value=h
    count++
    casts+=renderer.info.render.triangles
  }
  function update(p,camera,t,quality,rev){
    glass.update(p,t)
    let h=-100,d=[26,47,68][quality]
    const eye=camera.position
    vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(vp)
    if(!p.room&&waterVisible(p,camera))for(const page of resident){
      for(const area of page.data.water){
        if(area.h>eye.y-.245||area.h<eye.y-17)continue
        const r=area.box.distanceToPoint(eye)
        if(r<d&&frustum.intersectsBox(area.box)){
          h=area.h;d=r
        }
      }
    }
    if(h===-100){
      u.mirrorHeight.value=-100
      if(map&&t-lastVisible>4)reset()
      return
    }
    lastVisible=t
    const force=height!==h||Math.abs(camera.fov-prevFov)>2.8||changed!==rev
    const moving=last.distanceToSquared(eye)>.001||Math.abs(old.dot(camera.quaternion))<.99996
    if(!force&&!moving){u.mirrorHeight.value=h;return}
    if(map&&t-lastPaint<[.123,.074,.046][quality]&&h===height){u.mirrorHeight.value=h;return}
    const ratio=clamp(camera.aspect,.55,2.7)
    const width=Math.round([258,418,640][quality]*Math.min(1,ratio))
    draw(camera,h,width,ratio)
    prevFov=camera.fov
    last.copy(eye);old.copy(camera.quaternion)
    lastPaint=t;changed=rev
  }
  function shore(x,z){
    if(!sectors||!sectors[Math.floor((x+600)/3.2)+608*Math.floor((z+1416)/3.2)])return 0
    let d=28
    for(const page of resident)for(const water of page.data.water){
      d=Math.min(d,water.box.distanceToPoint(origin.set(x,water.h,z)))
    }
    return Math.max(0,1-d/28)
  }
  return {update,shore,stats:()=>({count,casts,height:u.mirrorHeight.value,resolution:map?.width||0}),
    dispose(){glass.dispose();reset()}}
}
