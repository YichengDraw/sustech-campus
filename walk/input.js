import {$,clamp} from './shared.js'

export function controls({button,wake,paused,look,zoom}){
  const keys=new Set(),pad=$('joystick'),world=$('world')
  let steer=null,rotate=null,rx=0,ry=0,x=0,z=0,runSwitch=false
  const k=s=>Number(keys.has(s))
  const moves=new Set(['KeyW','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])
  const actions={KeyV:'view',KeyB:'ride',KeyM:'map',KeyH:'help',KeyR:'sprint',KeyE:'follow',
    KeyF:'full',KeyN:'sound',Escape:'escape',Space:'follow'}
  function reset(){
    x=z=0;steer=null
    pad.style.setProperty('--x','0px');pad.style.setProperty('--z','0px')
    pad.classList.remove('moving')
  }
  function clear(){keys.clear();rotate=null;reset();document.body.classList.remove('drag')}
  function idle(){clear();if(document.pointerLockElement)document.exitPointerLock()}
  function any(){return keys.size||rotate!==null||steer!==null}
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
    if(e.code==='Escape'){button('escape');return}
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
    if(paused()&&e.code!=='KeyM'&&e.code!=='KeyH')return
    if(moves.has(e.code)){
      keys.add(e.code)
      e.preventDefault();wake(true);return
    }
    if(e.code==='Space'&&e.target.closest('button,a')&&e.target.matches(':focus-visible'))return
    if(actions[e.code]&&!e.repeat){
      e.preventDefault()
      button(actions[e.code]);wake(true)
    }
  })
  window.addEventListener('keyup',e=>{keys.delete(e.code)})
  document.addEventListener('visibilitychange',idle)
  window.addEventListener('blur',idle)
  document.addEventListener('pointerdown',()=>wake(true),{passive:true})
  const steerAt=e=>{
    const r=pad.getBoundingClientRect(),u=e.clientX-r.left-r.width/2,v=e.clientY-r.top-r.height/2
    const m=Math.max(.29*r.width,Math.hypot(u,v))
    x=u/m;z=v/m
    if(x*x+z*z<.005)x=z=0
    pad.style.setProperty('--x',(x*.29*r.width).toFixed(2)+'px')
    pad.style.setProperty('--z',(z*.29*r.width).toFixed(2)+'px')
  }
  pad.addEventListener('pointerdown',e=>{
    if(steer!==null||paused())return
    pad.setPointerCapture(e.pointerId)
    steer=e.pointerId;pad.classList.add('moving');steerAt(e);e.preventDefault()
  })
  pad.addEventListener('pointermove',e=>{if(steer===e.pointerId){steerAt(e);wake(true)}})
  for(const name of ['lostpointercapture','pointercancel','pointerup'])
    pad.addEventListener(name,e=>{if(steer===e.pointerId)reset()})
  world.addEventListener('pointerdown',e=>{
    if(rotate!==null||paused()||document.pointerLockElement)return
    rotate=e.pointerId;rx=e.clientX;ry=e.clientY
    world.setPointerCapture(e.pointerId);world.focus({preventScroll:true})
    document.body.classList.add('drag')
    e.preventDefault()
  })
  world.addEventListener('contextmenu',e=>e.preventDefault())
  document.addEventListener('pointermove',e=>{
    if(paused())return
    if(document.pointerLockElement===world){
      look(e.movementX*.0023,e.movementY*.0021);wake(true)
    }else if(rotate===e.pointerId){
      const touch=e.pointerType==='touch'
      const f=touch?3.1/clamp(innerWidth,525,1040):.0041
      look((e.clientX-rx)*f,(e.clientY-ry)*f*.84)
      rx=e.clientX;ry=e.clientY;wake(true)
    }
  })
  for(const name of ['lostpointercapture','pointercancel','pointerup'])
    world.addEventListener(name,e=>{if(e.pointerId===rotate){rotate=null;document.body.classList.remove('drag')}})
  world.addEventListener('wheel',e=>{
    if(paused()||e.ctrlKey)return
    e.preventDefault()
    zoom(clamp(e.deltaY*(e.deltaMode?.06:.004),-.61,.61));wake(true)
  },{passive:false})
  world.addEventListener('dblclick',e=>{
    if(!paused()&&e.pointerType!=='touch'&&matchMedia('(pointer:fine)').matches&&world.requestPointerLock){
      const r=world.requestPointerLock()
      if(r?.catch)r.catch(()=>{})
    }
  })
  document.addEventListener('pointerlockchange',()=>{
    document.body.classList.toggle('locked',document.pointerLockElement===world)
    clear()
  })
  const axes={
    reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,
    get forward(){return clamp(k('KeyW')-k('KeyS')-z,-1,1)},
    get right(){return clamp(k('KeyD')-k('KeyA')+x,-1,1)},
    get power(){return Math.min(1,Math.hypot(this.forward,this.right))},
    get horizontal(){return k('ArrowRight')-k('ArrowLeft')},
    get vertical(){return k('ArrowDown')-k('ArrowUp')},
    get run(){return runSwitch||!!k('ShiftLeft')||!!k('ShiftRight')},
    get latch(){return runSwitch},
    sprint(){runSwitch=!runSwitch},
    any,clear,idle
  }
  return axes
}
