import {flightPath,directDoors,runtime} from '../film/riverRide.js'
import {clamp,signal as U} from './base.js'

// Keep the spatial trajectory and shutter orientation identical when revisiting a shot.
const lightCues=[
 ['film','晴晨',{}],
 ['sunset','夕照',{hour:17.78,weather:0,wind:2,bearing:243,day:265}],
 ['blue','暮色',{hour:18.61,weather:0,wind:2,bearing:236,day:265}],
 ['rain','夜雨',{hour:19.35,weather:2,wind:3,bearing:107,day:214,wet:.79,rate:11.4,mixing:.16}],
 ['mist','晨雾',{hour:7.12,weather:4,wind:1,bearing:24,day:76}],
 ['shower','午雨',{hour:15.26,weather:2,wind:5,bearing:153,day:178,wet:.62,rate:24,mixing:.13}],
 ['home','自定',null]
]
const route=[[0,'山谷上空'],[15,'大沙河'],[24,'主校门'],[31,'理学院'],[42,'未来广场'],[57,'智华教学楼'],[62,'门厅'],[71,'走廊'],[83,'智华 106']]
const timecode=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')
export function flightTour(api){
 const {D,ui,player:p,camera:c,climate:sky}=api
 const panel=document.createElement('section')
 panel.hidden=true;panel.id='rideScreen';panel.setAttribute('aria-label','飞进一间教室')
 panel.innerHTML=`<div class="rDock">
 <header><strong>飞进一间教室</strong><span class="rWhere"></span><button class="rLight" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><path d="M3 17h18M6 21h12M5.8 13.8a6.3 6.3 0 1 1 12.4 0M12 2v1M4.7 5l1.1 1M18.2 6l1.1-1M3 12H1M23 12h-2"/></svg><span></span><b>›</b></button><time></time></header>
 <div class="rRow"><button type="button" class="rPlay" title="空格暂停或继续"></button>
 <input type="range" min="0" max="${runtime}" value="0" step=".01" aria-label="航线进度">
 <button type="button" class="rTake" title="回车键接管镜头"></button>
 <button type="button" class="rQuit" title="按 Esc 返回出发地">返回</button></div></div>`
 document.body.append(panel)
 const get=s=>panel.querySelector(s),play=get('.rPlay'),range=get('input'),take=get('.rTake'),quit=get('.rQuit'),where=get('.rWhere'),duration=get('time')
 let active=false,still=false,t=0,home,doors,fresh=false,drag=false,timeout,resize=false
 function wake(){
  panel.classList.remove('rAway');clearTimeout(timeout)
  if(active&&!still&&!drag)timeout=setTimeout(()=>panel.classList.add('rAway'),3650)
 }
 function controls(){
  let stage=route[0][1]
  for(const [at,name]of route)if(t>=at)stage=name
  const label=(el,s)=>{if(el.textContent!==s)el.textContent=s}
  label(where,stage);label(duration,timecode(t)+' / 01:36')
  label(play,t>=runtime?'重播':still?'继续':'暂停')
  label(take,t>=83?'走进课堂':'接管镜头')
  if(!drag)range.value=t
  range.style.setProperty('--p',100*t/runtime+'%')
 }
 function setAir(q){
  sky.auto=false;sky.setDay(q.day);sky.wet=0;sky.setWeather(q.weather)
  if(q.wet!=null)sky.wet=q.wet
  if(q.rate!=null)sky.setRate(q.rate)
  sky.setWind(q.wind,q.bearing,q.manual??true);sky.setTime(q.hour);sky.cueWind(U.time.value)
  D.hydro?.photoWave(U.time.value,q.mixing??0);D.meter.reset()
 }
 let cue=0
 const lightBtn=get('.rLight')
 function lightAt(i){
   cue=(i+lightCues.length)%lightCues.length
   const [key,name,patch]=lightCues[cue]
   const q=patch?{...flightPath(t),...patch}:home
   setAir(q)
   const stamp=timecode(Math.round(q.hour*60))
   lightBtn.querySelector('span').textContent=name+' '+stamp
   lightBtn.title='L 换光线，Shift + L 回上一种。自定沿用出发时的天气'
   lightBtn.setAttribute('aria-label',name+' '+stamp+'，切换光线和天气')
   panel.dataset.light=key
   resize=true
   wake()
 }
 lightBtn.onclick=e=>{lightBtn.blur();lightAt(cue+(e.shiftKey?-1:1))}
 const here=(q)=>({name:'自由飞行',pos:q.eye,target:q.at,fly:true})
 function start(offset=0,paused=false,look='film'){
  if(active){seek(offset);return}
  if(ui.walks.active)ui.walks.exit(true)
  if(document.pointerLockElement)document.exitPointerLock?.()
  ui.map.routes.cancel();ui.immersive(true,false)
  const origin=p.bus||p.game||p.lift?p.here:{name:p.here?.name||'出发地',pos:[p.feet.x,p.feet.y+p.eye,p.feet.z],target:c.position.clone().add(p.lookDirection()).toArray(),fly:p.fly}
  home={origin,day:sky.day,hour:sky.hour,auto:sky.auto,wind:sky.windLevel,manual:sky.windManual,bearing:sky.bearing,weather:sky.skyID,rate:sky.rate,wet:sky.wet,mixing:D.hydro?.turbidity,film:D.filmTake,comp:D.meter.comp.value,zoom:p.zoom,fov:p.fov}
  t=clamp(+offset||0,0,runtime);still=!!paused||t===runtime
  const shot=flightPath(t)
  active=true;panel.hidden=false;D.filmTake=true
  p.clear();api.jump(here(shot));lightAt(Math.max(0,lightCues.findIndex(x=>x[0]===look)))
  doors=directDoors(api);seek(t)
 }
 function seek(at){
  t=clamp(+at||0,0,runtime)
  if(t===runtime&&!drag)still=true
  fresh=true;controls();wake()
 }
 function advance(dt){
  if(still&&!fresh&&!drag&&!resize)return false
  if(drag&&!fresh&&!resize)return false
  resize=false
  if(!still&&!fresh&&!drag)t=Math.min(runtime,t+dt)
  const q=flightPath(t)
  p.feet.fromArray(q.eye);p.feet.y-=p.eye;p.yaw=q.yaw;p.pitch=q.pitch
  p.tick(dt)
  if(fresh){doors.seek(t);D.meter.reset();fresh=false}else doors.act(t,dt)
  c.position.fromArray(q.eye);c.lookAt(...q.at);c.rotateZ(q.roll*Math.PI/180)
  c.fov=q.fov;c.updateProjectionMatrix();c.updateMatrixWorld()
  D.meter.comp.value=clamp(q.exposure,-.4,.4)
  if(t>=runtime&&!drag){still=true;wake()}
  controls();return true
 }
 function release(keep=false){
  clearTimeout(timeout);panel.hidden=true;active=false;drag=false;still=false
  doors.reset();D.filmTake=home.film;D.meter.comp.value=home.comp;p.clear();p.fov=home.fov
  if(!keep){
   setAir(home);sky.auto=home.auto;api.jump(home.origin||0);p.zoom=home.zoom
  }else if(t>=83){
   if(!api.jump('智华教学楼 106'))api.jump(here(flightPath(t)))
  }else api.jump(here(flightPath(t)))
  D.meter.reset();p.view(0);ui.immersive(false);api.redraw()
  ui.tell(keep?(t>=83?'智华 106 · 靠近座位按 E 入座':'已接管镜头 · 空格上升，C 下降，F 回到地面'):'已返回出发地')
 }
 function toggle(){
  if(t>=runtime){still=false;seek(0)}else{still=!still;controls();wake()}
 }
 window.addEventListener('resize',()=>{resize=active})
 window.addEventListener('keydown',e=>{
  if(!active||e.metaKey||e.ctrlKey||e.altKey)return
  if(e.code==='Tab'){wake();return}
  e.stopImmediatePropagation()
  if(e.code==='Enter'&&e.target.tagName==='BUTTON')return
  e.preventDefault()
  if(e.code==='ArrowLeft'||e.code==='ArrowRight'){seek(t+(e.code==='ArrowRight'?1:-1)*(e.shiftKey?.2:5));return}
  if(e.repeat)return
  if(e.code==='KeyL'){lightAt(cue+(e.shiftKey?-1:1));return}
  if(e.code==='Escape')release()
  if(e.code==='Space')toggle()
  if(e.code==='Enter')release(true)
  if(e.code==='Home')seek(0)
  if(e.code==='End')seek(runtime)
 },true)
 play.onclick=()=>{play.blur();toggle()};quit.onclick=()=>release();take.onclick=()=>release(true)
 panel.onpointermove=panel.onfocusin=wake
 panel.onpointerdown=e=>{if(e.target===range)drag=true;wake()}
 window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag)
 function stopDrag(){if(!drag)return;drag=false;if(t>=runtime)still=true;controls();wake()}
 range.oninput=()=>seek(+range.value)
 return {start,seek,release,advance,get active(){return active},get time(){return t},get paused(){return still}}
}

