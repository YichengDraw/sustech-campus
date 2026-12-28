// The two views use one pinhole lens. Correct heading on the survey camera,
// leaving each panorama's own levelling transform intact.
import {createPanorama} from '../tour/panorama.js'
import {lookup,mod,sourceUrl} from '../tour/catalog.js'
import views from './paired.json'
import {rad,clamp,signal as U} from './base.js'

function nearest(location){
 let i=0,d=Infinity
 for(let j=0;j<views.length;j++){
  const s=views[j],r=Math.hypot(s.x-location.x,s.z-location.z)
  if(r<d){i=j;d=r}
 }
 return i
}
function construct(){
 const root=document.createElement('section')
 root.id='surveyPair';root.role='dialog';root.tabIndex=-1
 root.setAttribute('aria-label','实景与校园重建对照')
 root.innerHTML=`<canvas class="pairedHistory" aria-hidden="true"></canvas>
 <div class="surveyTouch"></div>
 <button class="surveyWipe" role="slider" aria-label="拖动分隔线" aria-valuemin="0" aria-valuemax="100"><i>
 <svg width="25" height="16" viewBox="0 0 25 16"><path d="M8 3 3 8l5 5m9-10 5 5-5 5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg></i></button>
 <div class="surveyHeader">
  <button class="surveyBack" title="返回原位　Esc">‹　返回</button>
  <div class="surveyBrowse"><button data-n="-1" aria-label="上一处">‹</button>
    <select id="pairedViews" aria-label="选择对照地点"></select><button data-n="1" aria-label="下一处">›</button></div>
  <button class="surveyEnter" title="到镜头所在位置继续漫游">到这里 ↗</button>
 </div>
 <div class="surveyReal"><a target="_blank" rel="noreferrer noopener"></a></div>
 <div class="surveyVirtual">校园重建</div>
 <div class="surveyNote" role="status"></div>
 <div class="surveyFoot">
  <div class="surveyRow">
   <button class="surveyPhoto">实拍</button><button class="surveyBoth">对照</button><button class="surveyDigital">重建</button>
   <b></b><button class="surveyReset">回正</button>
   <button class="surveyClock">傍晚</button><button class="surveyHelp" aria-label="对照说明">?</button>
  </div>
  <div class="surveyTip">拖动环视　·　滑动分隔线　·　滚轮缩放</div>
 </div>
 <div class="surveyInfo" hidden>
  <button class="surveyDismiss" aria-label="关闭说明">×</button>
  <strong>在同一个机位看校园</strong>
  <p>左边是南科手册提供的历史街景，点击日期可访问原站。右边是按公开资料重建的三维校园。两个镜头一起转，拖动中间的圆钮改变分界。</p>
  <p>根据照片中的墙角、柱距和地面估算拍摄位置。影像拼接、镜头高度和建筑尺寸都会带来偏差。建筑、树木和商铺也会随年份变化。</p>
  <p>按左右方向键环视，上下键抬头或低头。按 [ 或 ] 换地点，空格在实拍和重建之间切换，Esc 返回。触屏可用双指缩放。</p>
  <small></small>
 </div>`
 return root
}
export function alignment(api,onClose){
 const {D,camera:c,player:p,climate:sky}=api
 const root=construct(),get=s=>root.querySelector(s),select=get('select'),wipe=get('.surveyWipe'),touch=get('.surveyTouch')
 const source=get('.surveyReal a'),info=get('.surveyInfo'),note=get('.surveyNote')
 const buttons=['.surveyPhoto','.surveyBoth','.surveyDigital'].map(get)
 for(let v of views)select.add(new Option(v.name,v.key))
 let pano,active=false,ix=0,a=0,e=0,z=60,frac=.5,saved,air,clock=0,hand,previous,priorTripod,baseEV,mixer,view,photo,serial=0,frame,armed,flow
 let online=false,timer
 const fingers=new Map()
 function status(msg,ms=2200){
  clearTimeout(timer);note.textContent=msg;note.hidden=!msg
  if(ms&&msg)timer=setTimeout(()=>note.hidden=true,ms)
 }
 function fraction(v){
  frac=clamp(v,0,1)
  root.style.setProperty('--fraction',(frac*100)+'%')
  wipe.setAttribute('aria-valuenow',Math.round(frac*100))
  wipe.hidden=!online||!frac||frac===1
  const i=frac===1?0:!frac?2:1
  for(let j=0;j<3;j++)buttons[j].setAttribute('aria-pressed',j===i)
  get('.surveyReal').hidden=online&&frac<.18
  get('.surveyVirtual').hidden=frac>.83
 }
 function draw(){
  frame=0;if(!active)return
  c.position.set(view.x,view.y,view.z);c.fov=z;c.aspect=innerWidth/innerHeight
  c.rotation.set(e*rad,-a*rad,(view.roll||0)*rad,'YXZ')
  c.updateProjectionMatrix();c.updateMatrixWorld(true)
  const actual=mod(a-view.headingDelta)
  if(pano)pano.view(actual,e-(view.pitchDelta||0),z)
  source.href=sourceUrl(photo,actual,e-(view.pitchDelta||0))
  api.draw(0,true)
 }
 function ask(){if(!frame&&active)frame=requestAnimationFrame(draw)}
 function airSettings(v){
  sky.auto=false;sky.setDay(v.day);sky.setWeather(v.weather)
  if(v.rate!=null)sky.setRate(v.rate)
  sky.wet=v.wet||0;sky.setWind(v.wind,v.bearing,v.manual??true);sky.setTime(v.hour);sky.cueWind(clock)
  D.hydro?.photoWave(clock,v.mixing??0);D.meter.reset()
 }
 function light(id){
  mixer=id
  if(baseEV!=null)api.post.settings.exposureV.value=baseEV*Math.pow(2,id===0?(view.exposure??0):0)
  const hour=[view.hour||11.38,17.73,19.42][mixer]
  airSettings({day:view.day??(photo.key<0?163:112),hour,weather:mixer?0:(view.weather??0),wind:2,bearing:236})
  get('.surveyVirtual').textContent='重建　'+String(Math.floor(hour)).padStart(2,'0')+':'+String(Math.round(hour%1*60)).padStart(2,'0')
  get('.surveyClock').textContent=['傍晚','夜景','白天'][id]
  ask()
 }
 function reset(){
  a=view.bearing;e=view.pitch;z=clamp(view.fov+(innerHeight>innerWidth?10:0),29,88)
  ask()
 }
 async function show(j){
  ix=(j+views.length)%views.length;view=views[ix];select.selectedIndex=ix
  const v=lookup(view.key),epoch=++serial
  photo={...v,levelPitch:view.levelPitch??v.levelPitch,levelRoll:view.levelRoll??v.levelRoll}
  root.dataset.key=view.key;source.textContent='实拍　'+photo.stamp+' ↗'
  get('.surveyInfo small').textContent='南科手册　/　'+photo.stamp+'　·　'+photo.name+'　#'+Math.abs(view.key)
  online=false;root.dataset.mode='loading';info.hidden=true;buttons[0].disabled=false;buttons[1].disabled=false
  fraction(0);status('正在载入'+photo.stamp+'的街景',0)
  reset();light(mixer||0)
  try{
   if(!pano)pano=createPanorama(get('canvas'),{onRender:()=>{},onStatus:s=>{
    if(s==='partial'&&active)status('部分高清图块暂时无法读取，保留原站预览')
   }})
   pano.resize();pano.view(mod(a-view.headingDelta),e-(view.pitchDelta||0),z)
   const ok=await pano.open(photo)
   if(!active||epoch!==serial)return
   if(!ok)throw Error('photo')
   online=true;root.dataset.mode='ready';fraction(.5);status('')
   ask()
  }catch(err){
   if(!active||epoch!==serial)return
   root.dataset.mode='offline';fraction(0)
   buttons[0].disabled=true;buttons[1].textContent='重试'
   status('街景暂时无法连接，正在显示三维场景',4300)
  }
  buttons[1].textContent=online?'对照':'重试'
 }
 function close(visit=false){
  if(!active)return
  active=false;serial++;cancelAnimationFrame(frame);frame=0;clearTimeout(timer)
  fingers.clear();armed=null
  pano?.clear();root.remove();p.clear()
  airSettings(air);sky.auto=air.auto;U.windFlow.value.copy(flow)
  if(D.handView)D.handView.enabled=hand
  if(baseEV!=null)api.post.settings.exposureV.value=baseEV
  D.filmTake=previous;D.photoTripod=priorTripod
  c.copy(saved);api.frameSize()
  onClose()
  if(visit){
   api.jump({name:view.name,pos:[view.x,view.y,view.z],target:[view.x+Math.sin(a*rad),view.y+Math.tan(e*rad),view.z-Math.cos(a*rad)],fly:true})
   api.ui.tell('已到'+view.name+' · 按 F 落地步行')
  }
  api.draw(0,true);api.redraw();D.sound?.pause(document.hidden)
  api.r.domElement.focus({preventScroll:true})
 }
 function open(key,anchor){
  const i=views.findIndex(v=>v.key===Number(key))
  if(active){show(i>=0?i:nearest(anchor||c.position));return}
  active=true;clock=U.time.value;flow=U.windFlow.value.clone()
  saved=c.clone();air={day:sky.day,hour:sky.hour,weather:sky.skyID,wind:sky.windLevel,bearing:sky.bearing,manual:sky.windManual,wet:sky.wet,rate:sky.rate,auto:sky.auto,mixing:D.hydro?.turbidity}
  baseEV=api.post?.settings?.exposureV?.value
  priorTripod=D.photoTripod;previous=D.filmTake;hand=D.handView?.enabled
  if(D.handView)D.handView.enabled=false
  mixer=0;D.filmTake=true;D.photoTripod=true;D.sound?.pause(true);p.clear()
  document.body.append(root);root.focus({preventScroll:true})
  show(i>=0?i:nearest(anchor||c.position))
 }
 function turn(dx,dy){
  const scale=2*Math.tan(z*rad*.5)/Math.max(1,innerHeight)
  a=mod(a-Math.atan(dx*scale)/rad);e=clamp(e+Math.atan(dy*scale)/rad,-82,82);ask()
 }
 function zoom(by){z=clamp(z*by,22,94);ask()}
 for(let b of root.querySelectorAll('[data-n]'))b.onclick=()=>show(ix+Number(b.dataset.n))
 select.onchange=()=>show(select.selectedIndex)
 get('.surveyBack').onclick=()=>close()
 get('.surveyEnter').onclick=()=>close(true)
 get('.surveyDismiss').onclick=()=>{info.hidden=true}
 get('.surveyHelp').onclick=()=>{info.hidden=!info.hidden}
 get('.surveyReset').onclick=reset
 get('.surveyClock').onclick=()=>light((mixer+1)%3)
 buttons.forEach((b,i)=>b.onclick=()=>{if(!online){if(i===1)show(ix);return}fraction([1,.5,0][i])})
 wipe.onpointerdown=e=>{armed=e.pointerId;wipe.setPointerCapture(armed);e.preventDefault()}
 wipe.onpointermove=e=>{if(e.pointerId===armed)fraction(clamp(e.clientX/innerWidth,.048,.952))}
 wipe.onpointerup=wipe.onpointercancel=wipe.onlostpointercapture=()=>armed=null
 wipe.ondblclick=()=>fraction(.5)
 touch.onpointerdown=e=>{
  if(e.button||fingers.size>1)return
  touch.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY])
  info.hidden=true;e.preventDefault()
 }
 touch.onpointermove=event=>{
  const pt=fingers.get(event.pointerId)
  if(!pt)return
  const x=event.clientX,y=event.clientY
  if(fingers.size===2){
   const q=Array.from(fingers.values()).find(v=>v!==pt)
   const d=Math.hypot(q[0]-x,q[1]-y)
   if(d>4)zoom(Math.hypot(q[0]-pt[0],q[1]-pt[1])/d)
  }else turn(x-pt[0],y-pt[1])
  pt[0]=x;pt[1]=y
 }
 touch.onpointerup=touch.onpointercancel=touch.onlostpointercapture=e=>fingers.delete(e.pointerId)
 root.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1),-180,180)*.0015))},{passive:false})
 root.addEventListener('pointerdown',e=>e.stopPropagation())
 root.addEventListener('click',e=>e.stopPropagation())
 window.addEventListener('resize',()=>{if(active){pano?.resize();ask()}})
 window.addEventListener('keydown',ev=>{
  if(!active||ev.ctrlKey||ev.metaKey||ev.altKey)return
  const k=ev.code
  if(ev.target===select&&k!=='Escape'||k==='Tab')return
  if(k==='Escape'&&!info.hidden)info.hidden=true
  else if(k==='Escape'||k==='KeyV')close()
  else if(ev.target===wipe&&k.startsWith('Arrow'))fraction(clamp(frac+(k==='ArrowLeft'||k==='ArrowDown'?-.025:.025),.04,.96))
  else if(k==='BracketLeft'||k==='BracketRight')show(ix+(k==='BracketLeft'?-1:1))
  else if(k==='Space'&&online)fraction(frac>.5?0:1)
  else if(k==='ArrowLeft'||k==='ArrowRight')turn(k==='ArrowLeft'?42:-42,0)
  else if(k==='ArrowDown'||k==='ArrowUp')turn(0,k==='ArrowUp'?32:-32)
  else if(k==='Equal'||k==='Minus')zoom(k==='Equal'?.87:1.14)
  else if(k==='KeyR')reset()
  else return
  ev.preventDefault();ev.stopImmediatePropagation()
 },true)
 return {open,close,get active(){return active}}
}

