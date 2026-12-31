import {atlas,model} from './mesh.js'
import {pose} from './pose.js'
import {footprint} from './shadow.js'
import {bicycle} from './bicycle.js'

/** Metric player standing at (x,y,z). yaw=0 looks down -Z. */
export async function createWalker({THREE:T, root, url, quality=1, groundAt}) {
  const base=url.endsWith('/') ? url : url+'/'
  const tier=quality===0 ? '-lite' : quality>1 ? '-hd' : ''
  const [actor,texture]=await Promise.all([
    model(T,base+'walk'+tier+'.bin',null,quality>0),
    atlas(T,base+'cloth'+tier+'.webp',quality)
  ])
  actor.mesh.material.uniforms.textile.value=texture
  const stage=new T.Group()
  stage.name='校园漫步'
  stage.userData.walkerQuality=quality
  stage.add(actor.mesh)
  actor.mesh.name='学生'
  root.add(stage)
  const animate=pose(T,actor)
  const shadow=footprint(T,stage,quality)
  let frame, pending, failed=false, removed=false
  let slopeX=0,slopeZ=0,prevX=1e6,prevZ=1e6
  let gradeX=0,gradeZ=0,targetX=0,targetZ=0
  function terrain(x,z) {
    return slopeX*x+slopeZ*z
  }
  function slope(a,b) {
    const hi=a?.y??a, lo=b?.y??b
    if(!Number.isFinite(hi)||!Number.isFinite(lo)) return 0
    return Math.min(.48,Math.max(-.48,(hi-lo)/.56))
  }
  function update(dt,s) {
    const yaw=s.yaw||0
    const first=!!s.first||s.cameraDistance<.68
    if(groundAt) {
      const moved=Math.abs(s.x-prevX)+Math.abs(s.z-prevZ)
      if(moved>.108) {
        prevX=s.x
        prevZ=s.z
        targetX=slope(groundAt(s.x+.28,s.z),groundAt(s.x-.28,s.z))
        targetZ=slope(groundAt(s.x,s.z+.28),groundAt(s.x,s.z-.28))
      }
      // Filter the surface normal instead of delaying each ankle separately.
      const weight=moved>1 ? 1 : 1-Math.exp(-27*dt)
      gradeX+=(targetX-gradeX)*weight
      gradeZ+=(targetZ-gradeZ)*weight
    }
    const cos=Math.cos(yaw),sin=Math.sin(yaw)
    slopeX=groundAt ? -cos*gradeX+sin*gradeZ : 0
    slopeZ=groundAt ? -sin*gradeX-cos*gradeZ : 0
    const shift=first ? (s.bike ? .143 : .233) : 0
    stage.position.set(s.x+sin*shift,s.y-slopeZ*shift,s.z+cos*shift)
    const sunlight=1-Math.min(1,Math.max(0,s.shade||0))
    if(!s.bike && failed) { pending=undefined; failed=false }
    if(s.bike && !pending) {
      pending=bicycle(T,base,texture).then(result=>{
        if(removed) result.dispose()
        else {
          frame=result
          stage.add(result.mesh)
        }
      }).catch(error=>{
        failed=true
        console.warn('单车加载失败',error)
      })
    }
    const riding=s.bike&&frame
    if(frame) frame.mesh.visible=!!riding
    stage.rotation.set(riding?-Math.atan(slopeZ):0,yaw+Math.PI,0,'YXZ')
    const fit=first&&riding ? Math.min(1,Math.max(.63,(s.viewAspect??1)*1.51)) : 1
    const cycle=riding ? frame.update(dt,s,sunlight,fit) : null
    const body=animate(Math.max(0,Math.min(.09,dt)),s,terrain,cycle)
    actor.appearance(first,sunlight,body.grip,fit)
    shadow.update(body.points,!!riding,slopeX,riding?0:slopeZ,sunlight,s.grounded!==false,yaw)
  }
  function dispose() {
    removed=true
    frame?.dispose()
    actor.dispose()
    shadow.dispose()
    texture.dispose()
    stage.removeFromParent()
  }
  return {update,dispose}
}
