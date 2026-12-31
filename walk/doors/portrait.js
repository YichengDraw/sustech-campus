
// Film the live avatar alone into a transparent, off-axis portrait of the door.
// One pass covers both leaves while closed. In motion each visible pane gets
// its own half. This target stays local to a nearby visitor on standard detail.
export function lookingGlass(T,root,renderer) {
  const eye=new T.PerspectiveCamera()
  eye.userData.walkReflection=true
  const prevColor=new T.Color()
  const centre=new T.Vector3(),view=new T.Vector3()
  let actor,target,clear,prev,auto
  const size=320
  function start(){
    target??=new T.WebGLRenderTarget(size,size,{stencilBuffer:false})
    prev=renderer.getRenderTarget()
    renderer.getClearColor(prevColor)
    clear=renderer.getClearAlpha()
    auto=renderer.autoClear
    renderer.autoClear=false
    renderer.setClearColor(0,0)
    renderer.setRenderTarget(target)
    renderer.clear()
  }
  function restore(){
    renderer.setRenderTarget(prev)
    renderer.setClearColor(prevColor,clear)
    renderer.autoClear=auto
  }
  function update(spec,gate,uniforms,camera){
    const gains=uniforms.portraitGain.value
    gains.set(0,0)
    if(!camera || gate.distance>49 || !renderer)return
    actor??=root.getObjectByName('校园漫步')
    if(!actor?.visible || !actor.userData.walkerQuality)return
    const at=camera.position
    centre.set(spec.x,spec.y+1.28,spec.z).sub(at)
    const len=centre.length()
    camera.getWorldDirection(view)
    if(centre.dot(view)<-1.6 || len>11.6)return
    const spread=Math.sin(Math.atan(Math.tan(camera.fov*Math.PI/360)*Math.hypot(1,camera.aspect)))
    if(view.cross(centre).length()>len*spread+2.1)return
    const swing=gate.angle
    const flat=Math.abs(swing)<.0001
    const threshold=2.65
    let opened=false
    try{
      for(let hand=flat?0:-1;hand<=1;hand+=2){
        const yaw=spec.yaw+hand*swing
        const x=Math.cos(yaw),z=-Math.sin(yaw)
        const px=spec.x+hand*spec.half*Math.cos(spec.yaw)
        const pz=spec.z-hand*spec.half*Math.sin(spec.yaw)
        const distance=x*(at.z-pz)-z*(at.x-px)
        const face=Math.sign(distance)
        const near=Math.abs(distance)
        const a=actor.position
        const body=face*(x*(a.z-pz)-z*(a.x-px))
        if(near<.09 || body<.08)continue
        // Intersection of the eye-to-virtual-torso ray with this leaf.
        const observer=x*(at.x-px)+z*(at.z-pz)
        const avatar=x*(a.x-px)+z*(a.z-pz)
        const hit=(observer*body+avatar*near)/(body+near)
        const mid=-hand*spec.half*.5
        const radius=flat?spec.half:spec.half*.5
        if(Math.abs(hit-mid)>radius+.62)continue
        const offset=face*(observer-mid)
        eye.position.set(at.x+2*z*distance,at.y,at.z-2*x*distance)
        eye.rotation.set(0,yaw+(face>0?Math.PI:0),0)
        eye.near=near
        eye.far=near+11
        eye.projectionMatrix.makePerspective(offset-radius,offset+radius,
          spec.y+threshold-at.y,spec.y-at.y,near,eye.far)
        eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
        eye.updateMatrixWorld()
        if(!opened){start();opened=true}
        target.viewport.set(hand===1?size/2:0,0,flat?size:size/2,size)
        renderer.setRenderTarget(target)
        renderer.render(actor,eye)
        const f=face*Math.min(1,(body-.08)*6,(near-.09)*6,(49-gate.distance)/19)
        if(hand<=0)gains.x=f
        if(hand>=0)gains.y=f
        uniforms.portrait.value=target.texture
      }
    }finally{
      if(opened)restore()
    }
  }
  return {update,dispose(){target?.dispose()}}
}
