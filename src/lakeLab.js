import {clamp,V,signal as U} from './base.js'
// Use the same fixed-step solver, wind field and impact waves as a hand throw.
// The duplicate has its own Rapier body but shares the existing geometry.
export function lakeLab(api){
 const {D,ui,player:p,camera:c,climate:sky,scene}=api
 const panel=document.createElement('section')
 panel.hidden=true;panel.id='lakeLab';panel.setAttribute('aria-label','阅湖浮力实验')
 panel.innerHTML=`<header><div><b>阅湖</b><span>浮力实验</span></div>
 <div class="llViews"><button>跟随</button><button>贴水</button><button>水下</button><button>俯视</button></div>
 <button class="llBack" title="按 Esc 回到出发地">返回</button></header>
 <div class="llMeasure">
 <div class="llLegend"><span>中心高度</span><b>0.65 m</b></div>
 <svg width="190" height="76" viewBox="0 0 190 76" role="img" aria-label="物体中心与水面的高差，虚线为水面"><path d="M0 25H190" stroke="currentColor" stroke-dasharray="3 4" opacity=".53"/><path class="llTrace" fill="none" stroke="#ddff9f" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"/></svg>
 <dl><div><dt>入水体积</dt><dd></dd></div><div><dt>排水质量</dt><dd></dd></div><div><dt>水平位移</dt><dd></dd></div></dl>
 </div>
 <div class="llBottom"><div class="llHint">拖动环视 · 滚轮推近</div>
 <div class="llRail">
 <div class="llSample"><button>篮球 <small>0.616 kg</small></button><button>哑铃 <small>7.50 kg</small></button></div>
 <div class="llWind"><label for="llGale">风力 <output></output></label><input id="llGale" type="range" min="0" max="12" step="1"></div>
 <button class="llFlip" title="改变来风方向"></button>
 <div class="llMove"><button class="llSlow" aria-label="切换四分之一速度" title="慢放四倍 · 按 S 切换">1×</button><button class="llHold" title="空格暂停或继续"></button><button class="llDrop" title="按 R 重新投放"></button></div>
 </div></div>`
 document.body.append(panel)
 const get=s=>panel.querySelector(s),all=s=>Array.from(panel.querySelectorAll(s))
 const buttons=all('.llSample button'),views=all('.llViews button'),metrics=all('dd')
 const timeCode=get('.llDrop'),pause=get('.llHold'),trace=get('.llTrace'),rise=get('.llLegend b')
 const gauge=get('input'),number=get('output'),flip=get('.llFlip'),hint=get('.llHint')
 const focus=V(),cam=V(),dir=V()
 let slow=false,ended=false,active=false,still=true,fresh=true,home,o,lake,templates,mode=0,view=0,zoom=1,angle=-.79,tilt=0,t=0,frame=-1,history=[],drag
 const x=-79.71,z=-275.577,dist=(a,b)=>Math.hypot(a-x,b-z)
 function start(){
  if(active)return
  lake=D.waterMats?.find(m=>m.k.k==='7659064')?.k
  templates=[D.toys.find(b=>b.game==='basket'&&b.enabled!==false),D.toys.find(b=>b.label==='拿起哑铃'&&b.enabled!==false)]
  if(!lake||!D.hydro||templates.some(t=>!t?.mesh)){ui.tell('请先加载完整水面和运动器材');return}
  if(ui.walks.active)ui.walks.exit(true)
  if(document.pointerLockElement)document.exitPointerLock?.()
  ui.map.routes.cancel();ui.immersive(true,false)
  const origin=p.bus||p.game||p.lift?p.here:{name:p.here?.name||'出发地',pos:[p.feet.x,p.feet.y+p.eye,p.feet.z],target:c.position.clone().add(p.lookDirection()).toArray(),fly:p.fly}
  home={origin,auto:sky.auto,wind:sky.windLevel,manual:sky.windManual,bearing:sky.bearing,film:D.filmTake,zoom:p.zoom,fov:p.fov}
  sky.auto=false;active=true;panel.hidden=false;D.filmTake=true
  p.clear();api.jump({name:'阅湖 · 浮力实验',pos:[x-1.2,lake.y+1.1,z+1.2],target:[x,lake.y,z],fly:true})
  for(let [i,el]of buttons.entries())el.querySelector('small').textContent=templates[i].body.mass().toFixed(i?2:3)+' kg'
  angle=-.79;zoom=1;slow=false;changeView(0);setWind(sky.windLevel);prepare(0)
 }
 function release(){
  if(!active)return
  panel.hidden=true;active=false;drag=null;o.remove();o=null
  sky.auto=home.auto;sky.setWind(home.wind,home.bearing,home.manual)
  D.filmTake=home.film;p.clear();p.fov=home.fov
  api.jump(home.origin||0);p.zoom=home.zoom;D.meter.reset();p.view(0)
  ui.immersive(false);api.redraw();ui.tell('已回到出发地')
 }
 function select(items,i){items.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))}
 function changeView(i){view=i;tilt=0;zoom=1;select(views,i);fresh=true;D.meter.reset()}
 function prepare(i){
  o?.remove();mode=i;select(buttons,i)
  o=p.world.specimen(templates[i],[x,lake.y+.651,z],scene)
  o.bulk=o.displacer?.full??(4*Math.PI*o.radius**3/3)
  ended=false;t=0;frame=-1;history.length=0;still=true;fresh=true
  focus.set(x,lake.y+.651,z);read();captions()
 }
 function toss(){
  o.reset();o.shot=true;o.dropOrigin=[x,z];o.velY=0
  ended=false;t=0;frame=-1;history.length=0;still=false;fresh=true
  focus.set(x,lake.y+.651,z);captions()
 }
 function toggle(){if(still&&(t===0||ended))return toss();still=!still;captions()}
 function captions(){
  timeCode.textContent=t===0&&still?'投放':'重新投放'
  get('.llSlow').textContent=slow?'¼×':'1×'
  get('.llSlow').setAttribute('aria-pressed',String(slow))
  pause.textContent=ended?'重播':still?'继续':'暂停';pause.disabled=t===0&&still
 }
 function setWind(level,az=sky.bearing){
  sky.setWind(level,az)
  gauge.value=sky.windLevel;number.textContent=sky.windLevel+' 级 · '+sky.airSpeed.toFixed(1)+' m/s'
  flip.textContent=['北','东北','东','东南','南','西南','西','西北'][Math.round(sky.bearing/45)%8]+'风 ⇄'
  flip.title='来风 '+Math.round(sky.bearing)+'° · 点击反向'
  if(t===0){sky.cueWind(U.time.value);D.hydro.waves?.cue(U.time.value);D.hydro.update(0,U.time.value)}
  fresh=true
 }
 function read(){
  const point=o.body.translation(),s=D.hydro.sample(point.x,point.z,lake)
  const h=point.y-s.y,ratio=o.immersed||0,m=ratio*o.bulk*997.8
  rise.textContent=(h>=.0005?'+':'')+h.toFixed(3)+' m'
  metrics[0].textContent=(ratio*100).toFixed(2)+'%'
  metrics[1].textContent=m.toFixed(3)+' kg'
  metrics[2].textContent=dist(point.x,point.z).toFixed(2)+' m'
  const k=Math.floor(t*30)
  if(k>frame){
   history.push([t,h]);frame=k
   while(history.length&&history[0][0]<t-6)history.shift()
   const base=Math.max(0,t-6)
   trace.setAttribute('d',history.map(([tt,v],i)=>(i?'L':'M')+((tt-base)*31.6).toFixed(1)+' '+clamp(25-v*31,1,75).toFixed(1)).join(''))
  }
  if(t>0)hint.textContent=t.toFixed(2)+' s　·　'+(still?'已暂停':mode?'哑铃':'篮球')+'　·　'+(slow?'四倍慢放':'0.65 m 投放')
  else hint.textContent='距水面 0.65 m 释放　·　拖动环视'
 }
 function position(dt){
  const pt=o.body.translation(),y=lake.y
  focus.lerp(pt,1-Math.exp(-dt*13.2))
  const u=focus.x,w=focus.z,dy=focus.y-y
  const wide=c.aspect<.92,more=wide?1.33:1
  let range=(view===3?2.66:view===1?1.22:view===2?1.1:1.64)*more*zoom
  let a=[.36,.016,-.29,1.514][view]+tilt
  let eye=y+dy+range*Math.sin(a),look=y+dy
  if(view===0){
   const u=clamp((-dy-.16)/.84,0,1),surface=y+.22+dy*.77+range*Math.sin(a)
   look=y+dy*(dy>0?.46:.94)
   eye=(1-u)*Math.max(y+.16,surface)+u*(y+clamp(dy+.4+tilt*.42,-1.03,-.26))
   range*=1-.32*u
  }
  if(view===1){eye=y+.11+tilt*.23;look=y+clamp(dy,-.44,.47)}
  if(view===2){
   const u=clamp((-dy+.12)/.85,0,1)
   eye=y+clamp(-.815-.3*u+tilt*.42,-Math.min(1.15,lake.depth-.25),-.31)
   look=y+clamp(dy,-1.42,.32)
   range*=.456+.49*u
  }
  range*=Math.cos(a)
  cam.set(u+range*Math.sin(angle),eye,w+range*Math.cos(angle))
  dir.set(u,look,w)
  const fov=wide?64:view===3?42:48
  c.position.copy(cam);c.lookAt(dir);c.fov=fov
  // Keep room at the bottom of a portrait phone for the two rows of controls.
  c.updateProjectionMatrix()
  if(wide){c.projectionMatrix.elements[9]-=.116;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}
  c.updateMatrixWorld();p.feet.copy(cam);p.feet.y-=p.eye
 }
 function advance(dt){
  if(still&&!fresh)return false
  if(still)dt=0;else if(slow)dt*=.25
  fresh=false;t+=dt
  p.tick(dt);position(dt);read()
  if(t>0&&pause.disabled)captions()
  if(t>=35||dist(focus.x,focus.z)>7){still=true;ended=true;captions();hint.textContent='本次记录结束　·　可换风力再次投放'}
  return dt
 }
 buttons.forEach((b,i)=>b.onclick=()=>prepare(i));views.forEach((b,i)=>b.onclick=()=>changeView(i))
 get('.llBack').onclick=release;gauge.oninput=()=>setWind(+gauge.value)
 flip.onclick=()=>setWind(sky.windLevel,sky.bearing+180)
 timeCode.onclick=toss;pause.onclick=toggle
 get('.llSlow').onclick=()=>{slow=!slow;captions();fresh=true}
 panel.onpointerdown=e=>{
  if(e.target.closest('button,input,.llRail'))return
  drag=[e.clientX,e.clientY,angle,tilt];panel.setPointerCapture(e.pointerId)
 }
 panel.onpointerup=panel.onpointercancel=()=>drag=null
 panel.onpointermove=e=>{
  if(!drag)return
  angle=drag[2]-(e.clientX-drag[0])*.008;tilt=clamp(drag[3]+(e.clientY-drag[1])*.004,view===3?-.72:-.35,view===3?.042:.6);fresh=true
 }
 panel.onwheel=e=>{zoom=clamp(zoom*Math.exp(clamp(e.deltaY,-160,160)*.00145),.5,1.75);fresh=true;e.preventDefault()}
 window.addEventListener('resize',()=>{fresh=true})
 window.addEventListener('keydown',e=>{
  if(!active||e.metaKey||e.ctrlKey||e.altKey||e.code==='Tab')return
  e.stopImmediatePropagation()
  if(e.code==='Enter'&&e.target.tagName==='BUTTON'||e.target===gauge&&e.code.startsWith('Arrow'))return
  e.preventDefault()
  if(e.repeat)return
  if(e.code==='Escape')release()
  else if(e.code==='Space')toggle()
  else if(e.code==='KeyR')toss()
  else if(e.code==='KeyS')get('.llSlow').click()
  else if(/^Digit[1-4]$/.test(e.code))changeView(+e.code.slice(-1)-1)
 },true)
 return {start,advance,release,get active(){return active},get time(){return t},get paused(){return still},get toy(){return o}}
}
