// A film gate over the live scene. Aperture samples reuse the director's
// HDR compositor, with the simulation clock held at the moment of entry.
import {T,V,D,$,rad,clamp,signal as U} from './base.js'
import {windName,skies,monthDay} from './weather.js'
import {pose} from '../film/camera.js'
import {plates,expose} from '../film/lens.js'
import {chapters,shots} from '../film/cues.js'
import tours from './gallery.json'
import registered from './tripod.json'
const gallery=[...tours,...registered]

const wait=()=>new Promise(ok=>requestAnimationFrame(ok))
const pad=n=>String(n).padStart(2,'0')
const times=h=>{let m=Math.round(h*60)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)}
const formatFocus=q=>q>=960?'∞':(q>=99?q.toFixed(0):q.toFixed(2))+' m'
const stops=[1.2,1.4,1.8,2,2.4,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22]
const nearest=(a,z)=>a.reduce((k,x,i)=>Math.abs(x-z)<Math.abs(a[k]-z)?i:k,0)
const logFocus=q=>Math.log(Math.max(.08,q)/.08)/Math.log(12500)*1000
const fromFocus=x=>.08*Math.pow(12500,x/1000)
const captures=shots.filter(s=>!['nib','coffee','ball','canteen','pages','threshold','cradle','cockpit'].includes(s.id))
const safeName=name=>name.replace(/[\\/\\?:*"<>|]/g,'').slice(0,40)
const dataLabel=({i,name})=>pad(i+1)+'　'+name
function frameMarkup(icon){
 let choices='<option value="">当前视角</option>'
 for(const [i,[beat,label]] of chapters.entries()){
  const line=captures.filter(c=>c.beat>=beat&&c.beat<(chapters[i+1]?.[0]??1e3))
  if(line.length)choices+='<optgroup label="'+label+'">'+line.map(v=>'<option value="'+v.id+'">'+dataLabel(v)+'</option>').join('')+'</optgroup>'
 }
 const makeList=list=>list.map((q,i)=>'<option value="'+q.id+'">'+pad(i+1)+'　'+q.name+'</option>').join('')
 const rooms='<optgroup label="全景取景点">'+makeList(tours)+'</optgroup><optgroup label="实拍对照机位">'+makeList(registered)+'</optgroup>'
 const range=(key,label,start,end,step=1)=>'<label class="field">'+(label?'<span>'+label+'</span>':'')+'<input aria-label="'+(label||'运镜')+'" type="range" id="vf'+key+'" min="'+start+'" max="'+end+'" step="'+step+'"><output id="read'+key+'"></output></label>'
 return `<section class="deck"><header><button id="vfExit" title="退出相机  Esc">`+icon('close')+` 返回</button>
 <span class="tag"><em id="vfGate">36 × 20.25</em> SUSTECH</span>
 <div class="ftop"><button id="vfThird" title="三分线" aria-label="三分线"><svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M7.5 2v20M16.5 2v20M2 7.5h20M2 16.5h20"/></svg></button>
 <button id="vfDropIn" hidden>`+icon('fly')+` 在这里漫游</button></div></header>
 <div id="vfSpace"><div id="finderBox"><div id="vfFocus"><b></b></div></div></div>
 <footer><span id="cameraInfo">拖动转向 · 点画面对焦 · 滚轮变焦</span><span class="ftrim" id="vfRead"></span></footer>
 <span id="cameraNote" role="status" hidden></span></section>
 <aside class="controls"><div class="strip">
 <section class="fgroup"><h3><span id="vfKind"><button id="vfCues" aria-pressed="true">电影</button><button id="vfPositions" aria-pressed="false">实拍与全景</button></span><button id="vfHome" class="link">回原位</button></h3><select id="camScene" aria-label="电影机位">`+choices+`</select>
 <select id="vfRooms" hidden aria-label="实拍与全景机位">`+rooms+`</select>
 <div id="vfNextView" hidden><button id="vfBefore" title="前一处" aria-label="前一处">‹</button><button id="vfTwilight">看傍晚</button><button id="vfAfter" title="后一处" aria-label="后一处">›</button></div>
 <div id="vfRail" hidden><button id="vfTrack" title="预演运镜" aria-label="预演运镜">▶</button>`+range('Pos','',0,1000)+`</div></section>
 <section class="fgroup"><h3>镜头<button id="vfReset" class="link">重置</button></h3>`+
 range('Mm','焦距',8,200,.25)+range('F','光圈',0,stops.length-1)+range('Dist','对焦',0,1000,.1)+range('Ev','补偿',-3,3,.1)+range('Wb','冷暖',-1,1,.01)+range('Tilt','横滚',-12,12,.1)+`</section>
 <section class="fgroup"><h3>光线与天气<button id="vfMoment" class="link">恢复</button></h3><div id="vfSkies">`+skies.map((s,i)=>'<button data-sky="'+i+'">'+s.name+'</button>').join('')+`</div>`+range('Hour','时间',0,1439)+range('Day','日期',1,365)+range('Wind','风力',0,12)+range('Bearing','来向',0,359)+`</section>
 </div><section class="release"><div class="frow"><span>输出尺寸</span><select aria-label="输出尺寸" id="vfPixels"><option value="3840">4K　3840 × 2160</option><option value="2560">2560 × 1440</option><option value="1920">1920 × 1080</option></select></div>
 <button id="vfShoot">`+icon('cam')+` 拍摄照片</button></section></aside>
 <div id="vfCurtain" hidden><img id="vfStill" alt=""><div class="developing"><span id="vfCount" aria-live="polite"></span><div id="vfGauge"><i></i></div><button id="vfAbort">取消</button></div></div>`
}
function moveOf(c){
 const a=c.position.clone(),b=c.getWorldDirection(V()).multiplyScalar(14).add(a)
 return {eye:a.toArray(),at:b.toArray(),fov:c.fov,stop:5.6,exposure:0,focus:14,white:[1,1,1],roll:0}
}
const shellFor=key=>({valley:'2936795',campus:'2936795',terrace:'2936795',dorm:'7659064',lake:'7659064',pool:'533170987'})[key]
// The reference and film cameras use a vertical field of
// view. Transfer the optical centre and the central ray. The extra width
// on a wide film back is intentional; the physical walk starts at its door.
function fromSphere(raw){
 if(!raw)return null
 const a=raw.split(',')
 if(a.length!==6||a.some(v=>!v.trim()||!Number.isFinite(+v)))return null
 const [x,y,z,az,el,angle]=a.map(Number)
 if(Math.max(Math.abs(x),Math.abs(z))>3200||y<0||y>1650||Math.abs(el)>90||az<0||az>360||angle<5||angle>115)return null
 const u=az*rad,v=clamp(el,-89.999999,89.999999)*rad,k=14*Math.cos(v)
 return {eye:[x,y,z],at:[x+k*Math.sin(u),y+14*Math.sin(v),z-k*Math.cos(u)],fov:angle,stop:8,focus:14,white:[1,1,1],exposure:0,roll:0}
}
export function openCamera(S,icon,done,arg='',rackAt=.5,plate=null){
 const {camera:c,climate:sky,r,post,player:p}=S,cv=r.domElement,gl=r.getContext()
 if(!post.enabled||!gl.getExtension('EXT_color_buffer_float')){done();S.ui.photo();return}
 if($('finder'))return
 const sphere=fromSphere(plate),saved=c.clone(),savedEye=sphere||moveOf(c),name=S.ui.map.location||'校园',home={hour:sky.hour,day:sky.day,wind:sky.windLevel,bearing:sky.bearing,weather:sky.skyID,manual:sky.windManual,wet:sky.wet,rate:sky.rate,mixing:D.hydro?.turbidity}
 const clock=U.time.value,flow=U.windFlow.value.clone(),auto=sky.auto,oldHand=D.handView?.enabled,prior=sky.quality,oldFilm=D.filmTake,oldTripod=D.photoTripod,oldWater=D.filmReflect
 const oldStyle=cv.getAttribute('style'),piece=document.createElement('section')
 const photog={r,THREE:T,post,camera:c,climate:sky}
 piece.id='finder';piece.role='dialog';piece.setAttribute('aria-label','取景相机');piece.innerHTML=frameMarkup(icon)
 document.body.appendChild(piece);document.body.classList.add('inFinder')
 if(sphere){
  $('camScene').options[0].textContent='全景机位'
  $('vfHome').textContent='回全景角度'
  $('vfMm').min='6'
 }
 const box=$('finderBox'),space=$('vfSpace'),signal=new AbortController(),handling=signal.signal
 let ratio=16/9,room=null,evening=false,priorClip='',priorRoom='',priorRack=.5
 let key='',shot,move=Object.assign({},savedEye),balance=0,scale=1,currentWidth=0,alive=true,busy=false,abort=false,drag=null
 let lens,again=0,gen=0,focusTime=0,noticeTimer=0,rotate=0,task=0,rack=0,zero=0,dragMotion=0,die=false,pendingFocus,rolling=false
 let manualLens=false,plain='点画面对焦 · 拖动转向 · 滚轮变焦',waveEdit=false,first=true
 const lengthFor=angle=>(18/ratio)/Math.tan(angle*rad/2)
 const angleFor=f=>2*Math.atan(18/(ratio*f))/rad
 const high=w=>2*Math.max(1,Math.round(w/(2*ratio)))
 // Store both the screen position and projector switch for the walk back.
 const lecture=D.classes?.find(v=>v.code==='106'&&v.school==='sj'),screen=lecture?.panel
 const prevPanel=screen&&[lecture.on,lecture.openAmount,screen.position.y,screen.scale.y,screen.visible]
 function projector(present){
   if(!screen)return
   const a=present?[true,1,lecture.y+lecture.drop,lecture.panelHeight,true]:prevPanel
   ;[lecture.on,lecture.openAmount,screen.position.y,screen.scale.y,screen.visible]=a
 }
 function fixed(){
  return {...fromSphere(room.plate),axis:room.axis,roll:room.roll||0,exposure:room.exposure||0,wet:room.wet??0,rate:room.rate,mixing:room.mixing,hour:evening?(room.late??18.61):room.hour,day:room.day,wind:room.wind,bearing:room.bearing??236,weather:room.weather||0}
 }
 function mark(key,rack){
  if(room)return fixed()
  let next=cue(pose(key,rack))
  if(key==='gate'){
   // The free camera holds the fleet still. Leave clearance if a
   // bus has paused below the flight path.
   for(const b of D.shuttle.fleet){
    const d=Math.hypot(next.eye[0]-b.x,next.eye[2]-b.z)
    if(d<15){
     const t=clamp((15-d)/9,0,1)
     next.eye[1]=Math.max(next.eye[1],b.y+2+4.5*t*t*(3-2*t))
    }
   }
  }
  return next
 }
 const capsule={close,choose,shoot}
 sky.auto=false;D.filmTake=true;D.sound?.pause(true)
 if(prior<1)sky.setQuality(1)
 const status=(text)=>{const n=$('cameraNote');n.hidden=false;n.textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,3900)}
 function set(k,x,txt){
   let q=$('vf'+k);q.value=x
   q.style.setProperty('--p',((+q.value-q.min)/(q.max-q.min)*100)+'%')
   $('read'+k).textContent=txt
 }
 const stop=()=>{rolling=false;$('vfTrack').textContent='▶';cancelAnimationFrame(rotate);rotate=0}
 function refresh(){
  const mm=lengthFor(move.fov),focus=formatFocus(move.focus),s=move.stop.toFixed(1).replace(/\.0$/,'')
  set('Pos',rack*1000,((shot?.N||0)*rack/24).toFixed(2)+'s')
  set('Mm',mm,mm.toFixed(1)+' mm');set('F',nearest(stops,move.stop),'ƒ/'+s)
  set('Dist',logFocus(move.focus),focus);set('Tilt',move.roll,(+move.roll).toFixed(1)+'°')
  set('Ev',move.exposure,(move.exposure>0?'+':'')+move.exposure.toFixed(1)+' EV')
  set('Wb',balance,Math.abs(balance)<.005?'原色':(balance<0?'冷 ':'暖 ')+Math.round(100*Math.abs(balance)))
  set('Day',sky.day,monthDay(sky.day).replace(/ /g,''));set('Hour',Math.round(sky.hour*60),times(sky.hour));set('Wind',sky.windLevel,sky.windLevel+' 级')
  set('Bearing',sky.bearing,Math.round(sky.bearing)+'°')
  $('vfBearing').title=windName(sky.bearing)
  for(let b of $('vfSkies').children){let on=sky.skyID===+b.dataset.sky;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
  $('vfDropIn').hidden=!key&&!sphere;$('vfRail').hidden=!shot
  $('vfRooms').hidden=$('vfNextView').hidden=!room
  $('camScene').hidden=!!room
  $('vfCues').setAttribute('aria-pressed',String(!room));$('vfPositions').setAttribute('aria-pressed',String(!!room))
  if(room){
    const late=room.late??18.61
    $('vfTwilight').textContent=((evening?room.hour:late)<17.7?'看日间　':'看傍晚　')+times(evening?room.hour:late)
  }
  $('vfRead').textContent=mm.toFixed(0)+' mm　ƒ/'+s+'　'+focus
 }
 function setSize(w){
   if(w===currentWidth&&lens)return
   currentWidth=w;lens?.dispose();S.frameSize(w,high(w));lens=plates(photog)
 }
 function layout(){
  if(!alive)return
  if(busy)return
  let rect=space.getBoundingClientRect(),w=2*Math.max(1,Math.floor(Math.min(rect.width-12,(rect.height-10)*ratio)/2)),h=high(w)
  const loc=box.style;loc.width=w+'px';loc.height=h+'px';loc.inset='0';loc.margin='auto'
  let t=box.getBoundingClientRect()
  Object.assign(cv.style,{width:w+'px',height:h+'px',margin:'0'})
  cv.style.setProperty('left',t.left+'px','important');cv.style.setProperty('top',t.top+'px','important')
  scale=Math.min(2048,Math.max(604,Math.round(w*Math.min(devicePixelRatio,1.6)/2)*2))
  setSize(scale);ask()
 }
 function skyset(q){
  sky.setDay(q.day);sky.wet=0;sky.setWeather(q.weather)
  if(q.wet!=null)sky.wet=q.wet
  if(q.rate!=null)sky.setRate(q.rate)
  sky.setWind(q.wind,q.bearing,q.manual??true);sky.setTime(q.hour)
  sky.cueWind(clock);D.hydro?.photoWave(clock,q.mixing??Math.min(.8,sky.rate/74))
  waveEdit=true
 }
 function cue(q){
  return {...q,focus:q.focus||Math.hypot(...q.eye.map((v,j)=>v-q.at[j])),roll:q.roll??0,exposure:q.exposure??0,white:q.white||[1,1,1]}
 }
 function advance(f,reset=false){
  rack=clamp(f,0,1);let next=key?mark(key,rack):{...savedEye}
  if(reset||!manualLens)move=next
  else move={...move,eye:next.eye,at:next.at}
  pendingFocus=null;D.meter.reset();refresh();ask()
 }
 function choose(id,t=.5){
  stop()
  if(room)priorRoom=key
  else{priorClip=key;priorRack=rack}
  room=gallery.find(q=>q.id===id)
  D.photoTripod=!!room||!!sphere
  const newRatio=room?.ratio??(room||(!id&&sphere)?2:16/9),resizeGate=ratio!==newRatio
  ratio=newRatio
  $('vfGate').textContent='36 × '+(+(36/ratio).toFixed(2))
  for(const o of $('vfPixels').options)o.textContent=(+o.value===3840?'4K　':'')+o.value+' × '+high(+o.value)
  shot=captures.find(q=>q.id===id)
  key=room?.id||shot?.id||''
  if(room)$('vfRooms').value=key
  else $('camScene').value=key
  evening=false;balance=0
  projector(key==='lecture');if(D.handView)D.handView.enabled=key||sphere?false:oldHand
  D.filmReflect=shellFor(({'@airCampus':'campus','@airTerrace':'terrace','@airNorth':'lake','@vistaWater':'lake','@vistaPool':'pool'})[key]||key);manualLens=false;advance(t,true)
  if(key)skyset(first&&new URLSearchParams(location.search).has('sunroom')?{...move,...home}:move)
  else if(!first)skyset(home)
  if(!key||room)pendingFocus={x:.5,y:.5,quiet:true}
  const later=!first;first=false;refresh();if(resizeGate&&later){currentWidth=0;layout()}else ask()
 }
 function color(){
  let w=move.white
  return [w[0]*Math.pow(2,balance*.322),w[1],w[2]*Math.pow(2,-balance*.426)]
 }
 function draw(j,n,show=true,force=false){
  if(gl.isContextLost())throw Error('显存中断，请重新打开漫游')
  expose(photog,move,j,n,0)
  lens.sample({j,n,white:color(),exposure:move.exposure,grit:.0052,proof:show})
  S.draw(0,force);lens.stop()
 }
 function focusOn(x,y,quiet){
  let f=post.depthAt(x,1-y)
  if(!Number.isFinite(f)||f<=0)f=12
  move.focus=clamp(f,.08,1000)
  if(!key&&quiet)savedEye.focus=move.focus
  if(!quiet){
   manualLens=true;let el=$('vfFocus')
   el.style.left=x*100+'%';el.style.top=y*100+'%';el.style.opacity='1';el.firstChild.textContent=formatFocus(move.focus)
   clearTimeout(focusTime);focusTime=setTimeout(()=>el.style.opacity='0',1480)
  }
  refresh()
 }
 function abortSample(){gen++;cancelAnimationFrame(again);clearTimeout(task);again=0}
 function ask(){
  if(!alive||busy)return
  abortSample()
  const id=gen
  again=requestAnimationFrame(()=>{
   if(id!==gen||!alive)return
   again=0
   try{
    draw(0,1,true,true)
    if(pendingFocus){let f=pendingFocus;pendingFocus=null;focusOn(f.x,f.y,f.quiet)}
    if(rolling||drag)return
    let j=0
    function refine(){
     if(gen!==id||!alive||busy)return
     draw(j++,12,true)
     if(j<12)again=requestAnimationFrame(refine)
     else{again=0;piece.dataset.preview='ready'}
    }
    piece.dataset.preview='active'
    task=setTimeout(refine,184)
   }catch(e){noticeError(e)}
  })
 }
 function noticeError(e){console.error(e);if(alive)status('取景中断，'+e.message)}


 async function shoot(){
  if(busy||!alive)return
  abortSample();stop()
  let w=+$('vfPixels').value,n=w>=3800?64:w>=2400?40:24
  let cover=$('vfCurtain'),bar=$('vfGauge').firstChild
  try{
   draw(0,1,true,true)
   $('vfStill').src=cv.toDataURL('image/jpeg',.82)
   busy=true;abort=false;piece.dataset.capture='running';cover.hidden=false;bar.style.width='0'
   $('vfCount').textContent='准备镜头　'+w+' × '+high(w)
   await wait()
   sky.setQuality(w>=3800?3:2);setSize(w);D.meter.reset()
   for(let j=0;j<n;j++){
    if(abort)return
    draw(j,n,false,j===0)
    if((j+1)%2===0||j===0){
     $('vfCount').textContent='合成照片　'+(j+1)+' / '+n
     bar.style.width=(j+1)/n*100+'%'
     if(j<n-1)await wait()
    }
   }
   if(gl.isContextLost())throw Error('显存不足，请选择较小的尺寸')
   const file=await new Promise(resolve=>cv.toBlob(resolve,'image/png'))
   if(abort)return
   if(!file)throw Error('无法保存，请选择较小的尺寸')
   const a=document.createElement('a')
   a.href=URL.createObjectURL(file);a.download='南方科技大学 · '+safeName(room?.name||shot?.name||name)+' · '+times(sky.hour).replace(':','')+'.png'
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),65000)
   piece.dataset.capture='saved';status('照片已保存　'+w+' × '+high(w))
  }catch(e){piece.dataset.capture='failed';noticeError(e)}
  finally{
   if(abort)piece.dataset.capture='cancelled'
   busy=false;cover.hidden=true;$('vfStill').removeAttribute('src');sky.setQuality(Math.max(1,prior))
   if(!die)layout();else close()
  }
 }
 function close(visit=false){
  if(!alive)return
  if(busy){abort=die=true;return}
  alive=false;signal.abort();stop();abortSample();clearTimeout(focusTime);clearTimeout(noticeTimer)
  lens?.dispose()
  if(!visit&&waveEdit){skyset(home);U.windFlow.value.copy(flow)}
  sky.auto=auto;D.filmTake=oldFilm;D.photoTripod=oldTripod;D.filmReflect=oldWater
  projector(visit&&key==='lecture');if(D.handView)D.handView.enabled=oldHand
  c.copy(saved);c.updateMatrixWorld(true)
  sky.setQuality(prior);D.meter.reset()
  piece.remove();document.body.classList.remove('inFinder')
  if(oldStyle!=null)cv.setAttribute('style',oldStyle);else cv.removeAttribute('style')
  S.frameSize();p.clear();done();D.sound?.pause(document.hidden)
  if(visit&&(room||shot||sphere)){
   const spot=room?.name||shot?.name||'全景'
   S.jump({name:spot,pos:move.eye.slice(),target:move.at.slice(),fly:true})
   S.ui.tell('已到'+spot+'机位 · 按 F 切换步行')
  }
  S.draw(0,true);S.redraw();cv.focus({preventScroll:true})
 }
 function play(){
  if(rolling){stop();ask();return}
  if(!shot)return
  if(rack>=.999)rack=0
  rolling=true;$('vfTrack').textContent='Ⅱ';zero=0
  const frame=now=>{
   if(!rolling||!alive)return
   if(!zero)zero=now
   rack=Math.min(1,rack+Math.min(.075,(now-zero)/1000)/(shot.N/24));zero=now;advance(rack)
   if(rack<1)rotate=requestAnimationFrame(frame);else{stop();ask()}
  }
  rotate=requestAnimationFrame(frame)
 }
 function change(k,x){
  if(!alive||busy)return
  stop()
  if(k==='Pos'){advance(x/1000);return}
  if(['Hour','Day','Wind','Bearing','Sky'].includes(k)){
   if(k==='Day')sky.setDay(x)
   if(k==='Hour')sky.setTime(x/60)
   if(k==='Wind'||k==='Bearing')sky.setWind(k==='Wind'?x:sky.windLevel,k==='Bearing'?x:sky.bearing)
   if(k==='Sky'){sky.wet=0;sky.setWeather(x);sky.resetWind()}
   sky.cueWind(clock);if(k!=='Hour'&&k!=='Day')D.hydro?.photoWave(clock,Math.min(.84,sky.rate/74))
   D.meter.reset();waveEdit=true
  }else{
   manualLens=true
   if(k==='Mm')move.fov=angleFor(clamp(x,sphere?6:8,200))
   if(k==='F')move.stop=stops[x]
   if(k==='Dist')move.focus=fromFocus(x)
   if(k==='Ev')move.exposure=x
   if(k==='Tilt')move.roll=x
   if(k==='Wb')balance=x
  }
  refresh();ask()
 }
 piece.querySelectorAll('input').forEach(q=>q.oninput=()=>change(q.id.slice(2),+q.value))
 for(let q of $('vfSkies').children)q.onclick=()=>change('Sky',+q.dataset.sky)
 $('vfExit').onclick=()=>close()
 $('vfDropIn').onclick=()=>close(true)
 $('vfHome').onclick=()=>choose('')
 $('vfReset').onclick=()=>{stop();balance=0;manualLens=false;advance(rack,true)}
 $('vfMoment').onclick=()=>{skyset(room?fixed():key?pose(key,rack):home);D.meter.reset();refresh();ask()}
 $('vfTrack').onclick=play
 $('camScene').onchange=$('vfRooms').onchange=e=>choose(e.target.value)
 $('vfCues').onclick=()=>{if(room)choose(priorClip,priorRack)}
 $('vfPositions').onclick=()=>{
   if(room)return
   const dist=q=>V(...fromSphere(q.plate).eye).distanceToSquared(V(...move.eye))
   const nearest=gallery.reduce((a,b)=>dist(a)<dist(b)?a:b)
   choose(priorRoom||nearest.id)
 }
 const roomBy=d=>{if(room)choose(gallery[(gallery.indexOf(room)+d+gallery.length)%gallery.length].id)}
 $('vfBefore').onclick=()=>roomBy(-1);$('vfAfter').onclick=()=>roomBy(1)
 $('vfTwilight').onclick=()=>{
   if(!room||busy)return
   evening=!evening
   change('Hour',Math.round(60*(evening?(room.late??18.61):room.hour)))
 }
 $('vfThird').onclick=e=>e.currentTarget.classList.toggle('on',box.classList.toggle('gridOn'))
 $('vfShoot').onclick=shoot
 $('vfAbort').onclick=()=>abort=true
 if(innerWidth<800)$('vfPixels').value='1920'
 box.onpointerdown=e=>{
  if(e.button!==0||busy||drag)return
  box.setPointerCapture(e.pointerId);stop()
  const t=V(...move.at).sub(V(...move.eye))
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,d:t.length(),yaw:Math.atan2(t.x,-t.z),pitch:Math.asin(t.y/t.length())}
  dragMotion=0
 }
 box.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y
  dragMotion=Math.max(dragMotion,Math.hypot(dx,dy));if(dragMotion<3)return
  const k=move.fov*rad/box.clientHeight,a=drag.yaw-dx*k,b=clamp(drag.pitch+dy*k,-1.56,1.56),d=drag.d
  move.at=V(d*Math.sin(a)*Math.cos(b),d*Math.sin(b),-d*Math.cos(a)*Math.cos(b)).add(V(...move.eye)).toArray()
  D.meter.reset();ask()
 }
 box.onpointerup=box.onpointercancel=e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(dragMotion<3&&e.type==='pointerup'){
   let rect=box.getBoundingClientRect()
   pendingFocus={x:clamp((e.clientX-rect.left)/rect.width,0,1),y:clamp((e.clientY-rect.top)/rect.height,0,1)}
  }
  drag=null;ask()
 }
 box.addEventListener('wheel',e=>{e.preventDefault();change('Mm',lengthFor(move.fov)*Math.exp(-.00185*e.deltaY))},{passive:false})
 addEventListener('resize',layout,{signal:handling})
 addEventListener('keydown',e=>{
  e.stopImmediatePropagation()
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.code==='Escape'){e.preventDefault();if(busy)abort=true;else close();return}
  if(!e.repeat&&!busy&&(e.code==='KeyP'||(e.code==='Space'&&!e.target.matches('button,input,select')))){
   e.preventDefault();shoot()
  }
 },{capture:true,signal:handling})
 $('vfExit').focus({preventScroll:true})
 choose(arg,Number.isFinite(rackAt)?rackAt:.5);layout()
 return capsule
}
