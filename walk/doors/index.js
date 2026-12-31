import {lookingGlass} from './portrait.js'
import {portals,sensor} from './state.js'
import {carpentry} from './frame.js'
import {finish} from './surface.js'

export function createDoors({THREE:T,root,nav,renderer,light}) {
  const group=new T.Group()
  group.name='图书馆感应门'
  root.add(group)
  const loader=new T.TextureLoader()
  const panorama=light?.weather?.panorama
  const letters={value:null},signs={value:0}
  const owned=[]
  let retired=false,request=false

  function load(name,target,ready,panorama){
    const texture=loader.load(new URL('./walk/doors/'+name+'.webp',document.baseURI).href,
      t=>{
        if(retired)return
        t.colorSpace=T.SRGBColorSpace
        t.flipY=false
        t.anisotropy=Math.min(4,renderer?.capabilities.getMaxAnisotropy()??1)
        if(panorama)t.wrapS=T.RepeatWrapping
        target.value=t
        ready.value=1
      },undefined,()=>{})
    owned.push(texture)
  }
  function assemble(spec) {
    const shell=new T.Group()
    shell.position.set(spec.x,spec.y,spec.z)
    shell.rotation.y=spec.yaw
    shell.name=spec.id==='lynn'?'琳恩图书馆正门':'一丹图书馆正门'
    group.add(shell)
    const {uniforms,materials}=finish(T,spec,letters,signs)
    const geometry=carpentry(T,spec)
    for(let i=0;i<2;i++){
      const mesh=new T.Mesh(geometry[i],materials[i])
      if(i)mesh.renderOrder=2
      mesh.name=i?'玻璃门扇':'门楣与双拉手'
      shell.add(mesh)
      owned.push(materials[i],geometry[i])
    }
    return {shell,uniforms,probed:false}
  }
  let portrait
  const items=portals.map(spec=>({spec,control:sensor(spec,nav),entry:null}))
  function update(dt,state) {
    let close=false
    for(const item of items){
      const gate=item.control.update(dt,state)
      const near=gate.distance<79*79
      if(!near){
        if(item.entry)item.entry.shell.visible=false
        continue
      }
      const {shell,uniforms}=item.entry??(item.entry=assemble(item.spec))
      shell.visible=true
      if(!request){
        request=true
        load('plates',letters,signs,false)
      }
      // Campus glass has already streamed the closest panorama. Share that
      // sRGB texture, including the daylight system's change of location.
      if(panorama){
        const local=panorama.value?.image?.src?.includes('/doors/'+item.spec.id)
        uniforms.probe.value=local?panorama.value:null
        uniforms.ready.value=local?1:0
      }else if(gate.distance<38*38 && !item.entry.probed){
        item.entry.probed=true
        load(item.spec.id,uniforms.probe,uniforms.ready,true)
      }
      uniforms.swing.value.set(item.spec.half,Math.sin(gate.angle),Math.cos(gate.angle))
      uniforms.activeDoor.value=gate.amount
      if(gate.distance<100)close=true
      if(gate.distance<49)portrait??=lookingGlass(T,root,renderer)
      portrait?.update(item.spec,gate,uniforms,state.camera)
    }
    if(portrait&&!close){
      portrait.dispose()
      portrait=null
      for(const item of items)if(item.entry)item.entry.uniforms.portrait.value=null
    }
  }
  function dispose(){
    retired=true
    portrait?.dispose()
    group.removeFromParent()
    for(const item of items)item.control.dispose()
    for(const object of owned)object.dispose()
    owned.length=0
  }
  return {update,dispose}
}
