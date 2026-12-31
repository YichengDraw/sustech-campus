// Use the campus ambience and foley already distributed with the full scene.
// Consent is explicit. Until then there is no audio context, download or timer.
import cues from '../src/cues.json'
import {path,clamp} from './shared.js'

export function foley(region,notify,control){
  const Engine=window.AudioContext||window.webkitAudioContext
  let ctx,master,enabled=false,fx,foot=-1,tap=0,prevBike=false,prevRoom,look=-5
  const loops={},inflight={}
  if(!Engine)control.hidden=true
  function level(obj,value,delay=.38){
    if(!obj||Math.abs(value-obj.target)<.001)return
    obj.gain.gain.setTargetAtTime(value,ctx.currentTime,delay)
    obj.target=value
  }
  function loop(buffer,key){
    const node=ctx.createBufferSource()
    node.buffer=buffer
    node.loop=true
    const gain=ctx.createGain()
    gain.gain.value=0
    node.connect(gain).connect(master)
    if(key==='wheel'){
      const [a,d]=cues.wheel
      node.loopStart=a;node.loopEnd=a+d
      node.start(0,a)
    }else node.start(0)
    loops[key]={node,gain,target:0}
  }
  function request(key){
    if(inflight[key])return
    inflight[key]=fetch(path('sound/'+key+'.mp3'),{priority:'low'})
      .then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()})
      .then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{
        if(key==='fx'){fx=buffer;loop(buffer,'wheel')}
        else loop(buffer,key)
      }).catch(()=>{
        if(enabled&&key==='fx')notify('声音加载失败，再打开一次即可重试')
        inflight[key]=null
      })
  }
  function toggle(){
    if(!Engine)return
    enabled=!enabled
    if(enabled){
      if(!ctx){
        ctx=new Engine({latencyHint:'playback'})
        master=ctx.createGain()
        master.gain.value=.65
        master.connect(ctx.destination)
      }
      request('fx');request('grove')
      look=-5
    }
    pause(false)
    control.setAttribute('aria-pressed',String(enabled))
    control.textContent=enabled?'声音已开':'声音已关'
    if(!control.closest('dialog').open)notify(enabled?'已开启校园环境声':'已关闭声音')
  }
  function pause(hidden){
    if(!ctx)return
    if(hidden||!enabled)ctx.suspend().catch(()=>{})
    else ctx.resume().catch(()=>{})
  }
  function play(key,loud,rate=1,side=0){
    if(!enabled||!fx||ctx.state!=='running')return
    const [start,d]=cues[key]
    const node=ctx.createBufferSource(),gain=ctx.createGain()
    node.buffer=fx
    node.playbackRate.value=rate
    gain.gain.value=loud
    node.connect(gain)
    if(side&&ctx.createStereoPanner){
      const splitter=ctx.createStereoPanner()
      splitter.pan.value=side
      gain.connect(splitter).connect(master)
    }else gain.connect(master)
    node.start(0,start,d)
  }
  function walk(p,t){
    if(!enabled)return
    const indoor=!!p.room
    const step=Math.floor(p.phase/Math.PI+.125)
    if(!p.bike&&foot!==step&&foot>=0&&p.speed>.27){
      const k=region.ground(p.x,p.z)?.kind
      const soft=k===8||k===9||k===10||k===15||k===20||k===22
      const key=indoor?'wood'+tap%5:soft?'leaves'+tap%7:'stone'+tap%6
      const force=Math.min(1,p.speed*.42)
      play(key,(indoor?.215:.389)*force,.935+.053*force+.065*Math.random(),(tap&1)?.117:-.117)
      tap++
    }
    foot=step
    if(p.bike&&!prevBike)play('bell',.25)
    if(prevRoom!==undefined&&indoor!==prevRoom)play(indoor?'open':'shut',.17)
    prevRoom=indoor
    prevBike=p.bike
    if(t-look<.21)return
    look=t
    const river=region.shore(p.x,p.z)
    if(river>.28&&!inflight.lake)request('lake')
    level(loops.grove,indoor?.022:.17-river*.082)
    level(loops.lake,indoor?0:.25*river)
    level(loops.wheel,p.bike?clamp(p.speed*.02,0,.125):0,.125)
    if(p.bike&&loops.wheel)loops.wheel.node.playbackRate.setTargetAtTime(.53+.11*p.speed,ctx.currentTime,.12)
  }
  return {toggle,pause,walk,stats:()=>[ctx?.state,enabled,tap,Object.keys(loops)]}
}
