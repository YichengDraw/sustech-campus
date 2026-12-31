import * as T from 'three'
import {tagged} from './version.mjs'
import {createDoors} from './doors/index.js'
import {createGreen} from './green/index.js'
import {createWalker} from './avatar/index.js'
import {groundContact} from './paths/contact.js'
import {createPaths} from './paths/index.js'
import {lighting,loadRelief,sun} from './daylight.js'
import {createStream} from './stream.js'
import {player} from './player.js'
import {foley} from './sound.js'
import {controls} from './input.js'
import {guide} from './guidance.js'
import {campusMap} from './map.js'
import {$,path,prime,getPlan} from './shared.js'

const args=new URLSearchParams(location.search)
const stage=(label,f)=>{$('stage').textContent=label;$('bar').style.transform='scaleX('+f+')'}
let failed=false
function failure(error){
  failed=true
  const message=typeof error==='string'?error:'这里的画面没有载入，请刷新后重试。'
  $('veil').hidden=false
  $('veil').classList.remove('out')
  $('recovery').hidden=false
  stage(message,1)
  console.error(error)
}
function paths(worker,part='core'){
  return new Promise((resolve,reject)=>{
    function response({data}){
      if(data.part!==part)return
      worker.removeEventListener('message',response)
      worker.removeEventListener('error',failure)
      if(data.pathError)reject(new Error(data.pathError))
      else resolve(part==='core'?createPaths({data:data.navigation}):data.navigation)
    }
    const failure=e=>reject(new Error(e.message))
    worker.addEventListener('message',response)
    worker.addEventListener('error',failure,{once:true})
    const post=seed=>worker.postMessage({navigation:path('paths/'),part,seed},seed?[seed]:[])
    if(part==='core')prime('paths/surface.bin').then(post)
    else post()
  })
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const touch=matchMedia('(pointer: coarse)').matches
const readMode=()=>{try{return localStorage.getItem('sustech.graphics')||'a'}catch{return 'a'}}
function preset(){
  return document.documentElement.dataset.preset==='1'?1:0
}
async function enter(){
  const canvas=$('world')
  let mode=readMode()
  if(!['a','0','1','2'].includes(mode))mode='a'
  let quality=mode==='a'?preset():+mode
  const worker=new Worker(path(tagged('decoder.js')),{name:'校园地块与步道'})
  const pathsReady=paths(worker)
  const planReady=getPlan().catch(()=>null)
  stage('正在铺设校园步道',.18)
  const smoothEdges=quality!==0||innerWidth*innerHeight<560000
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:smoothEdges,stencil:false,powerPreference:quality===2?'high-performance':'default'})
  if(!gl)throw '当前浏览器无法显示 WebGL 2，可先打开校园导览。'
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:smoothEdges})
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(innerWidth<innerHeight?74:62,innerWidth/innerHeight,.046,633)
  let scale=1,dirty=true,alive=true,ready=false,inDialog=false,displayed=false,elapsed=0
  let count=0,af=0,timer=0,last=0,sinceInput=0,sinceActivity=0,sinceResize=0,lag=0,smooth=0
  let fps=60,windows=0,timeWindow=0,frames=0,hasRun=false,noticeTimer
  const nudge=()=>{
    dirty=true;scale=1
    measure()
  }
  function measure(){
    const w=innerWidth,h=innerHeight||1
    const base=Math.min(devicePixelRatio,[1.32,1.47,1.8][quality],Math.sqrt([850000,1680000,3650000][quality]/(w*h)))
    renderer.setPixelRatio(Math.max(.36,base*scale))
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
    sinceResize=elapsed
    dirty=false
  }
  function notify(text){
    $('toast').textContent=text
    $('toast').hidden=false
    clearTimeout(noticeTimer)
    noticeTimer=setTimeout(()=>$('toast').hidden=true,2070)
  }
  function wake(input=false){
    if(input){if(sinceActivity>.35)last=0;sinceInput=0}
    if(document.hidden||inDialog||!alive||failed||!ready)return
    if(timer){clearTimeout(timer);timer=0}
    if(!af)af=requestAnimationFrame(tick)
  }
  function sleep(){
    cancelAnimationFrame(af);af=0;clearTimeout(timer);timer=0
    last=0
  }
  function setQuality(choice){
    mode=choice;quality=choice==='a'?preset():+choice
    try{localStorage.setItem('sustech.graphics',mode)}catch{}
    nudge()
    displayChoice()
  }
  function displayChoice(){
    for(const el of document.querySelectorAll('[data-mode]'))el.setAttribute('aria-pressed',String(el.dataset.mode===mode))
    $('explain').textContent=mode==='a'?'根据帧率调整分辨率和远景。当前为'+['轻量','标准','精细'][quality]+'画质。':
      ['缩短远景，减少下载和耗电。','平衡远景细节与流畅度。','保留更远的窗格、树冠与铺面细节。'][quality]
  }
  const light=lighting(scene,renderer,quality)
  const relief=loadRelief(scene)
  const origin={x:-187.14,y:23.4,z:83.52,yaw:-1.313}
  const world=createStream({scene,renderer,light,quality,origin,onError:failure,worker})
  const body=createWalker({THREE:T,root:scene,url:path('avatar/'),quality,groundAt:(x,z)=>groundContact(region.scenePages,x,nav.height(x,z),z)})
  const leaves=Promise.all([relief,world]).then(([height,r])=>createGreen({
    THREE:T,root:scene,url:path('green/'),renderer,quality,height,sun,canopy:light.weather.banyan,bakedRoot:true,ground:r.ground,shade:r.shade
  }))
  measure()
  // Issue the largest shader while the avatar and canopy are in flight.
  const primer=new T.Mesh(new T.BufferGeometry(),light.material())
  scene.add(primer)
  const primed=gl.getExtension('KHR_parallel_shader_compile')?renderer.compileAsync(scene,camera):Promise.resolve(renderer.compile(scene,camera))
  primer.removeFromParent()
  let progressRaf=0,bootStart=performance.now()
  const region=await world
  function upload(now){
    if(failed)return
    region.update(origin,(now-bootStart)/1000,quality,true)
    if(!region.ready())progressRaf=requestAnimationFrame(upload)
  }
  upload(performance.now())
  const nav=await pathsReady
  let loadingPaths=null,retryAt=0
  function completePaths(){
    if(nav.full)return Promise.resolve(true)
    return loadingPaths??=paths(worker,'rest').then(rest=>{
      nav.expand(rest)
      loadingPaths=null
      return true
    }).catch(()=>{
      retryAt=elapsed+8
      loadingPaths=null
      notify('远处的步道暂时没加载成功，请稍后重试')
      return false
    })
  }
  let halls=null,retryInside=0,upgraded=false
  function loadHalls(){
    if(upgraded)return Promise.resolve(true)
    return halls??=paths(worker,'halls').then(room=>{
      nav.attachHalls(room)
      upgraded=true
      if(displayed)hud.markers(elapsed,true)
      return true
    }).catch(e=>{
      halls=null;retryInside=elapsed+6
      if(__WALK_DEV__)console.warn(e)
      return false
    })
  }
  const doors=createDoors({THREE:T,root:scene,nav,renderer,light})
  stage('正在走进大榕树的树荫',.53)
  const [actor,green,height]=await Promise.all([body,leaves,relief,light.ready])
  stage('正在确认附近的地标',.8)
  cancelAnimationFrame(progressRaf)
  const initial={start:performance.now(),core:region.stats()}
  const sound=foley(region,notify,$('sound'))
  const inputs=controls({button,wake,paused:()=>!displayed||inDialog,
    look:(x,y)=>walker.orient(x,y),zoom:step=>walker.zoom(step)})
  const walker=player(nav,region,camera,actor,inputs,notify),p=walker.p
  const hud=guide({scene,nav,walker,camera,
    heightAt:(x,z)=>nav.inside(x,z)?nav.height(x,z):groundContact(region.scenePages,x,nav.height(x,z),z),
    onSelect:id=>{
    if(p.destination?.id===id)walker.resume()
    else walker.setGoal(id)
    react()
  }})
  const plan=await planReady
  const map=plan?campusMap(plan,nav,p,hud,(destination,automated)=>{
    walker.setGoal(destination,automated)
    dismiss()
    react()
  },completePaths,loadHalls):null
  const shortcuts=[...document.querySelectorAll('[data-act]')]
  for(const el of shortcuts)el.addEventListener('click',()=>{button(el.dataset.act);el.blur()})
  for(const option of document.querySelectorAll('[data-mode]'))option.onclick=()=>setQuality(option.dataset.mode)
  function react(){
    const update=(name,active,label,symbol)=>{
      const b=document.querySelector('.tools [data-act='+name+']')
      b.setAttribute('aria-pressed',String(active))
      b.setAttribute('aria-label',label)
      b.querySelector('span').textContent=label
      b.querySelector('use').setAttribute('href','#'+symbol)
    }
    update('view',p.first,p.first?'第三人称':'第一人称',p.first?'person':'eye')
    update('ride',p.bike,p.bike?'下车':'骑车',p.bike?'person':'bike')
    update('sprint',inputs.latch,p.bike?'加速':inputs.latch?'慢走':'跑步','run')
    hud.markers(elapsed,true)
    map?.miniMap(elapsed,true)
    wake(true)
  }
  function dismiss(){
    const dialog=document.querySelector('dialog[open]')
    if(dialog)dialog.close()
    inDialog=false
    last=0
    if(displayed)canvas.focus({preventScroll:true})
    wake(true)
  }
  function modal(which){
    if(inDialog){dismiss();return}
    inputs.idle()
    sleep()
    inDialog=true
    const panel=$(which)
    if(touch&&which==='mapPanel')$('atlas').autofocus=true
    panel.showModal()
    if(which==='mapPanel'){
      map.open()
      if(touch)$('atlas').focus({preventScroll:true})
    }else{
      $('detail').href=hud.entrance
      displayChoice()
    }
  }
  for(const dialog of [$('mapPanel'),$('info')]){
    dialog.oncancel=e=>{e.preventDefault();dismiss()}
    dialog.onclick=e=>{
      if(e.target===dialog){
        const r=dialog.getBoundingClientRect()
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
      }
    }
  }
  function button(action){
    if(!displayed)return
    switch(action){
      case 'escape':
        if(inDialog)dismiss()
        else if(p.destination)walker.cancel()
        else return
        break
      case 'sound':sound.toggle();return
      case 'view':walker.toggleCamera();break
      case 'ride':walker.cycle();break
      case 'sprint':inputs.sprint();break
      case 'map':
        if(!map){notify('校园地图未能加载，请刷新后重试');return}
        modal('mapPanel');return
      case 'help':modal('info');return
      case 'dismiss':dismiss();return
      case 'home':walker.home();dismiss();break
      case 'cancel':walker.cancel();break
      case 'enter':
      case 'follow':
        if(p.arrived&&hud.indoorGoal)walker.setGoal(hud.indoorGoal,true)
        else if(p.arrived)walker.cancel()
        else if(p.destination)walker.resume()
        else walker.setGoal(hud.near[0],true)
        break
      case 'full':
        if(document.fullscreenElement)document.exitFullscreen()
        else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify('请使用浏览器的全屏功能'))
        else notify('当前浏览器使用系统全屏')
        if(inDialog)dismiss()
        break
      default:return
    }
    react()
  }
  function visible(){
    sound.pause(document.hidden)
    if(document.hidden){inputs.clear();sleep()}
    else{last=0;wake(true)}
  }
  window.addEventListener('resize',()=>{dirty=true;map?.layout();map?.miniMap(elapsed,true);wake(true)})
  document.addEventListener('visibilitychange',visible)
  window.addEventListener('pagehide',()=>{sleep();sound.pause(true)})
  window.addEventListener('pageshow',visible)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();alive=false;sleep();notify('显卡正在重新连接…')})
  canvas.addEventListener('webglcontextrestored',()=>{alive=true;dirty=true;wake(true)})
  function adapt(delta){
    timeWindow+=delta;frames++
    if(timeWindow<1.2)return
    fps=Math.round(frames/timeWindow)
    windows++;timeWindow=0;frames=0
    if(mode!=='a'||elapsed-sinceResize<1.7||windows<2)return
    lag=fps<(quality===0?27:36)?lag+1:0
    smooth=fps>=53?smooth+1:0
    if(lag>=2){
      lag=smooth=0
      if(scale>.73){scale-=.125;dirty=true}
      else if(quality>0){quality--;scale=.94;dirty=true}
    }else if(scale<.998&&smooth>5){scale=Math.min(1,scale+.055);smooth=0;dirty=true}
  }
  function render(dt,now){
    if(dirty)measure()
    const riding=p.bike
    walker.update(dt,elapsed)
    if(riding!==p.bike)react()
    sound.walk(p,elapsed)
    const ok=region.update(p,elapsed,quality,!displayed)
    const {x,y,z,yaw}=p
    if(!nav.full&&!loadingPaths&&elapsed>retryAt&&!nav.covers(x,z,72))completePaths()
    if(!upgraded&&elapsed>retryInside&&
        (Math.hypot(x+198,z+13)<58||Math.hypot(x+175,z-231)<58))loadHalls()
    doors.update(dt,{x,y,z,time:elapsed,camera})
    height.follow(x,z)
    green.update(dt,{x,y,z,yaw,time:elapsed,quality,camera})
    if(!ok)return
    region.relight(p,camera,elapsed)
    if(!displayed){
      $('hud').hidden=false
      stage('大榕树',1)
      const dest=[...nav.poi,...nav.indoor].find(a=>a.id===args.get('goal'))
      if(dest){
        if(!dest.library&&nav.covers(dest.x,dest.z))walker.setGoal(dest)
        else Promise.all([nav.covers(dest.x,dest.z)||completePaths(),!dest.library||loadHalls()])
          .then(ok=>{if(ok.every(Boolean)&&p.distance<.3&&!p.destination){walker.setGoal(dest);react()}})
      }
      react()
    }
    hud.markers(elapsed);map?.miniMap(elapsed)
    green.crop(camera)
    region.draw(camera)
    green.restore()
    count++
    if(!displayed){
      primed.then(()=>{primer.geometry.dispose();primer.material.dispose()})
      displayed=true
      initial.frame=performance.now()
      initial.stream=region.stats()
      performance.mark('banyan-ready')
      document.body.dataset.ready='1'
      $('veil').classList.add('out')
      setTimeout(()=>{if(!failed)$('veil').hidden=true},465)
      if(args.get('panel')==='map'&&map)button('map')
    }
    if(!hasRun&&(p.distance>4||elapsed>12)){
      hasRun=true;$('tip').classList.add('hide')
    }
  }
  function tick(now){
    af=0
    if(inDialog||!alive||document.hidden||failed)return
    if(last&&now-last<14.8){af=requestAnimationFrame(tick);return}
    const delta=last?Math.max(0,(now-last)/1000):.016
    last=now
    const active=p.automatic||p.moving||inputs.any()||sinceInput<1.7
    sinceInput+=delta
    sinceActivity=active?0:sinceActivity+delta
    const dt=Math.min(delta,.105)
    elapsed+=delta
    if(active&&displayed&&delta<.35)adapt(delta)
    try{render(dt,now)}catch(e){failure(e);return}
    if(inDialog)return
    if(active||!displayed||dirty||sinceActivity<.34)af=requestAnimationFrame(tick)
    else{
      const period=reduced?550:sinceActivity<8?66:sinceActivity<40?137:320
      timer=setTimeout(()=>{timer=0;wake(false)},Math.max(1,period-8))
    }
  }
  if(__WALK_DEV__){
    window.ctx={T,renderer,scene,camera,inputs,walker,p,region,nav,green,l:light,hud,button,map,initial,render,
      advance:(dt=1/30)=>{elapsed+=dt;render(dt,performance.now())},
      loadHalls,completePaths,doors,sound,stats:()=>({frame:count,fps,elapsed,quality,scale,pixelRatio:renderer.getPixelRatio(),stream:region.stats(),mem:renderer.info.memory}),
      pause(){sleep();inDialog=true},resume(){inDialog=false;wake(true)}}
  }
  ready=true
  wake(true)
}
if(location.hash==='#paths')location.replace('guide.html#paths')
else enter().catch(failure)
