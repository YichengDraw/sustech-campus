import * as T from 'three';
import {Car,stepTime} from './vehicle.mjs';
import {grainMap,coast,timeNames} from './coast.mjs';
import {structure,reflectArches} from './structure.mjs';
import {coach} from './coach.mjs';
import {Lens,rearView,wheelPaths} from './view.mjs';
import {clamp} from './parts.mjs';
import {Motor} from './noise.mjs';

const $=sel=>document.querySelector(sel), all=sel=>Array.from(document.querySelectorAll(sel));
const isQA=new URLSearchParams(location.search).has('qa');
const pressed=(node,b)=>node.setAttribute('aria-pressed',String(b));
let lastToast;
function toast(text,ms=2200){
  const node=$('#status');
  clearTimeout(lastToast);
  node.textContent=text;
  node.classList.add('show');
  lastToast=setTimeout(()=>node.classList.remove('show'),ms);
}
function error(err){
  console.error(err);
  $('#load').hidden=false;
  $('#load b').textContent='四号桥需要 WebGL 2';
  $('#load span').textContent='请用新版 Safari、Chrome、Edge 或 Firefox 打开本页，并开启硬件加速。';
}
async function start(context,signal){
  const bind=(name,handler)=>window.addEventListener(name,handler,{signal});
  const narrow=matchMedia('(pointer:coarse)').matches||innerWidth<620;
  const renderer=new T.WebGLRenderer({canvas:context.canvas,context,antialias:true,alpha:false});
  const canvas=renderer.domElement;
  $('#stage').appendChild(canvas);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  const lights=renderer.extensions.has('EXT_color_buffer_float')||
               renderer.extensions.has('EXT_color_buffer_half_float');
  const hdr=lights&&!(isQA&&location.search.includes('ldr=1'));
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.044,4100);
  const lens=new Lens(camera);
  let quality=1,resizeMirror;
  function fit(){
    camera.aspect=innerWidth/Math.max(1,innerHeight);
    camera.updateProjectionMatrix();
    const cap=Math.sqrt((narrow?1.06e6:3.41e6)/(innerWidth*innerHeight));
    const dpr=Math.min(devicePixelRatio||1,cap,narrow?1.7:2)*quality;
    renderer.setPixelRatio(dpr);
    renderer.setSize(innerWidth,innerHeight,false);
    resizeMirror?.();
  }
  fit();
  bind('resize',fit);
  const car=new Car(bridgeArrays.boxes),noise=grainMap(),motor=new Motor();
  const bay=coast(renderer,scene,noise,narrow,hdr);
  resizeMirror=()=>{
    const max=(narrow?590:918)*quality;
    const ratio=camera.aspect;
    const w=Math.round(Math.min(max,max*ratio)),h=Math.round(Math.min(max,max/ratio));
    bay.reflected.getRenderTarget().setSize(w,h);
  };
  resizeMirror();
  const road=structure(scene,bridgeArrays,noise,bay.sun.position);
  const model=coach(scene,car);
  const tintPaint=reflectArches(model.paint,.384,noise);
  const tintGlass=reflectArches(model.glass,.704,noise);
  const tracks=wheelPaths(scene);
  const mirror=rearView(renderer,scene,model.body,bay.reflected,narrow);
  const pads=all('[data-hold]'),modes=all('[data-mode]');
  const inputs={left:false,right:false,up:false,down:false,brake:false,back:false,dragging:false};
  const hud=$('.hud'),keys=$('.keys'),speed=$('.value'),gear=$('.meta b'),fill=$('#fill'),blip=$('#overview .dot');
  const help=$('#tips'),cruise=$('#cruise'),guide=$('#guide'),arrow=$('#survey span');
  const tBtn=$('#time'),hide=$('#close'),low=$('#low'),sound=$('#sound');
  const active=new Map(),fingers=new Map();
  let path=false,mood=0,skyIndex=0,silent=false,frozen=false;
  let clock=0,lag=0,previousCruise=null;
  let lastHit=0,driving=false,needDraw=true,guided=false,hintStage=0,turnStart=0;
  function weather(id){
    skyIndex=id%3;
    mood=bay.color(skyIndex,[road.bridge,model.chassis]);
    tintPaint(skyIndex);tintGlass(skyIndex);
    $('#time span').textContent=timeNames[skyIndex];
    $('#time use').setAttribute('href','#'+['day','sunset','moon'][skyIndex]);
    needDraw=true;
  }
  function mode(id){
    lens.look(id,car);
    modes.forEach((m,i)=>pressed(m,i===id));
    hud.classList.toggle('orbit',id===2);
    hud.classList.toggle('cockpit',id===1);
    arrow.textContent='绕车看';
    if(id===2&&!silent)toast('拖动绕看 · 双指或滚轮缩放');
    needDraw=true;
  }
  function focus(){
    lens.focus(car);
    arrow.textContent=lens.pivotCar?'看全桥':'绕车看';
  }
  function reset(auto=false){
    car.reset(auto);
    lastHit=hintStage=0;
    tracks.clear();
    lens.look(lens.mode,car);
    if(lens.mode===2)arrow.textContent='绕车看';
    keys.style.opacity=auto?'0':'1';
    driving=auto;
    guided=false;
    if(!silent)toast(auto?'开始往返巡航 · 转向或踩踏板可接管':'已回到南端起点');
    needDraw=true;
  }
  function toggleCruise(){
    if(car.cruise){
      car.cruise=false;
      if(!silent)toast('已切回手动驾驶');
    }else reset(true);
  }
  function lowRange(){
    car.cruise=false;
    car.slow=!car.slow;
    hintStage=0;
    if(!silent)toast(car.slow?'低速挡 · 前进限速 15 km/h':'已恢复普通挡');
  }
  async function audioSwitch(){
    try{
      const live=await motor.toggle();
      pressed(sound,live);
      $('#sound use').setAttribute('href',live?'#volume':'#mute');
      if(!silent)toast(live?'已开启车辆声音':'已静音',1250);
    }catch(e){
      toast('当前浏览器无法打开车辆声音');
      sound.disabled=true;
    }
  }
  function togglePaths(){
    path=!path;
    pressed(guide,path);
    if(!silent)toast(path?'青色是后轮轨迹，橙色是预计路线':'已隐藏轮迹');
  }
  function refresh(){
    const actions=Array.from(active.values());
    for(const a of ['left','right','up','down','brake','back']){
      inputs[a]=actions.includes(a);
    }
    pads.forEach(p=>p.classList.toggle('held',inputs[p.dataset.hold]));
    if(actions.some(a=>a!=='back')){
      if(car.cruise)car.cruise=false;
      keys.style.opacity='0';
      driving=true;
    }
  }
  function release(){
    active.clear();
    refresh();
    fingers.clear();
    inputs.dragging=false;
  }
  function dialog(show){
    help.hidden=!show;
    motor.pause(show);
    release();
    if(show)hide.focus({preventScroll:true});
    else hide.blur();
  }
  modes.forEach((b,i)=>b.onclick=()=>mode(i));
  $('#reset').onclick=()=>reset();
  $('#help').onclick=()=>dialog(true);
  $('#close').onclick=()=>dialog(false);
  help.onclick=e=>{if(e.target===help)dialog(false)};
  cruise.onclick=toggleCruise;
  guide.onclick=togglePaths;
  low.onclick=lowRange;
  sound.onclick=audioSwitch;
  tBtn.onclick=()=>weather((skyIndex+1)%3);
  $('#survey').onclick=focus;
  const map={KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',ArrowLeft:'left',ArrowRight:'right',
    ArrowUp:'up',ArrowDown:'down',Space:'brake',KeyQ:'back'};
  const actions={ShiftLeft:lowRange,ShiftRight:lowRange,KeyM:audioSwitch,KeyR:()=>reset(),KeyP:toggleCruise,KeyH:()=>hud.classList.toggle('off'),
    KeyC:()=>mode((lens.mode+1)%3),Digit1:()=>mode(0),Digit2:()=>mode(1),Digit3:()=>mode(2),
    KeyT:()=>weather((skyIndex+1)%3),KeyG:togglePaths,Slash:()=>dialog(true)};
  bind('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    if(e.code==='Escape'){
      if(!help.hidden)dialog(false);
      else hud.classList.remove('off');
      return;
    }
    if(!help.hidden){if(e.code==='Slash')dialog(false);return}
    if(map[e.code]){
      e.preventDefault();
      if(!e.repeat){active.set(e.code,map[e.code]);refresh()}
    }else if(actions[e.code]){
      e.preventDefault();
      if(!e.repeat)actions[e.code]();
    }
  });
  bind('keyup',e=>{
    if(map[e.code]){e.preventDefault();active.delete(e.code);refresh()}
  });
  bind('blur',release);
  for(const b of pads){
    b.onpointerdown=e=>{
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      active.set(e.pointerId,b.dataset.hold);
      refresh();
    };
    b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
      active.delete(e.pointerId);refresh();
    };
  }
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(e.button>0)return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    inputs.dragging=true;
  };
  canvas.onpointermove=e=>{
    const p=fingers.get(e.pointerId);
    if(!p)return;
    if(fingers.size===1){
      const scale=Math.min(innerWidth,innerHeight);
      lens.spin((e.clientX-p.x)*4.34/scale,(e.clientY-p.y)*2.562/scale);
    }else if(fingers.size===2){
      const other=Array.from(fingers.values()).find(q=>q!==p);
      const a=Math.hypot(other.x-p.x,other.y-p.y),b=Math.hypot(other.x-e.clientX,other.y-e.clientY);
      if(a>1&&b>1)lens.dolly(Math.log(a/b));
    }
    p.x=e.clientX;p.y=e.clientY;
  };
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
    fingers.delete(e.pointerId);inputs.dragging=fingers.size>0;
  };
  canvas.ondblclick=focus;
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();lens.dolly(e.deltaY*(e.deltaMode===1?.035:.00122));
  },{passive:false});
  function ui(){
    const v=Math.round(Math.abs(car.speed)*3.6);
    const text=String(v).padStart(2,'0');
    if(speed.textContent!==text)speed.textContent=text;
    const transmission=car.dir<0?'R':car.slow?'L':'D';
    if(low.getAttribute('aria-pressed')!==String(car.slow))pressed(low,car.slow);
    if(gear.textContent!==transmission)gear.textContent=transmission;
    gear.style.background=car.braking?'#ffb28d':'';
    fill.style.transform='scaleX('+clamp(v/60)+')';
    blip.setAttribute('transform','translate('+car.x+','+(-car.y)+') rotate('+(car.a*180/Math.PI)+')');
    if(car.cruise!==previousCruise){
      previousCruise=car.cruise;
      pressed(cruise,car.cruise);
      $('#cruise span').textContent=car.cruise?'接管':'巡航';
    }
    if(lastHit!==car.impacts){
      lastHit=car.impacts;
      if(!silent)toast(car.lock>0?'碰到边界 · 按住倒车键退出':'碰到边界 · 按住前进键退出');
    }
    if(!car.cruise&&!car.slow&&!guided&&driving&&car.y>15&&Math.cos(car.a)>.7&&car.speed>4){
      guided=true;
      if(!silent)toast('点「低速」，到平台中央后向左掉头',2880);
    }
  }
  function assist(){
    if(silent||!car.slow||car.cruise||car.speed<2.4||hintStage>=3)return;
    const forward=Math.sign(car.y)*Math.cos(car.a);
    const apron=Math.abs(car.y);
    if(hintStage===0&&apron>29&&forward>.93&&car.x*car.y>0){
      hintStage=1;
      turnStart=car.a;
      toast('到平台中央后，保持前进并向左打满',2510);
    }
    if(hintStage===1&&apron>=42.84&&forward>.93){
      hintStage=2;
      toast('保持前进，向左转',1600);
    }
    if(hintStage===2&&turnStart-car.a>2.806){
      hintStage=3;
      toast('松开转向，沿对侧车道直行',2210);
    }
  }
  function frame(elapsed,force=false){
    if(!help.hidden||document.hidden&&!isQA)return;
    clock+=elapsed;
    const was=car.distance,turn=car.steer;
    lag+=elapsed;
    while(lag+1e-10>=stepTime){
      car.step(inputs);
      tracks.record(car);
      lag-=stepTime;
    }
    const cockpit=lens.mode===1;
    model.update(car,cockpit,mood);
    road.update(car,mood);
    tracks.show(car,path);
    lens.update(car,elapsed,inputs);
    bay.update(clock,force||needDraw||was!==car.distance||turn!==car.steer);
    mirror(clock,car,cockpit&&!inputs.back);
    motor.update(car,cockpit,camera.position.distanceTo(model.chassis.position));
    ui();
    assist();
    renderer.render(scene,camera);
    needDraw=false;
  }
  let last=0,slow=0,rate=0,frames=0,mark=0;
  function tick(now){
    if(signal.aborted)return;
    requestAnimationFrame(tick);
    if(frozen||document.hidden||!help.hidden){last=now;return}
    if(!last)last=now-16.667;
    const delta=now-last;
    if(Math.abs(car.speed)<.02&&!car.cruise&&!active.size&&!inputs.dragging&&!needDraw&&delta<32.0)return;
    last=now;
    frame(Math.min(.1,delta/1000));
    if(!mark)mark=now;
    frames++;
    if(now-mark>=1500){
      rate=frames*1000/(now-mark);
      if(!isQA&&rate<23&&clock>2.82){
        slow++;
        if(slow>1&&quality>.674){quality*=.836;fit();slow=0}
      }else slow=0;
      frames=0;mark=now;
    }
  }
  weather(0);
  frame(0,true);
  // A newly opened browser can switch graphics devices while the first
  // shaders compile. Only commit the UI once this frame has been presented.
  await new Promise(requestAnimationFrame);
  if(signal.aborted||context.isContextLost())return;
  $('#load').hidden=true;
  document.addEventListener('visibilitychange',()=>{
    release();last=0;
    motor.pause(document.hidden||!help.hidden);
  },{signal});
  signal.addEventListener('abort',()=>{
    motor.ctx?.close();
    renderer.dispose();
  },{once:true});
  if(isQA){
    silent=true;
    const inspect=()=>({
      x:car.x,y:car.y,a:car.a,speed:car.speed,time:clock,travelled:car.distance,
      heading:lens.head,active:{...inputs},fps:rate,cruise:car.cruise,impacts:car.impacts,
      mode:lens.mode,skyIndex,path,slow:car.slow,audio:motor.level(),dpr:renderer.getPixelRatio(),
      triangles:renderer.info.render.triangles,calls:renderer.info.render.calls,
      faceCount:bridgeArrays.triangles,boxes:bridgeArrays.boxes.length,
      gfx:renderer.getContext().getParameter(renderer.getContext().RENDERER)
    });
    window.bridgeQA={
      inspect,
      freeze(yes=true){frozen=yes;last=0;return inspect()},
      shots(opts={}){
        if(opts.reset)reset(!!opts.auto);
        if(opts.pose){car.pose(...opts.pose);lens.head=car.a;tracks.clear()}
        if(opts.mode!==undefined)mode(opts.mode);
        if(opts.orbit)Object.assign(lens,opts.orbit);
        if(opts.sky!==undefined&&opts.sky!==skyIndex)weather(opts.sky);
        if(opts.paths!==undefined&&opts.paths!==path)togglePaths();
        if(opts.ui!==undefined)hud.classList.toggle('off',!opts.ui);
        if(opts.active)Object.assign(inputs,opts.active);
        frame(opts.time||0,true);
        return inspect();
      }
    };
  }
  requestAnimationFrame(tick);
}
async function open(retrying=false){
  const canvas=document.createElement('canvas');
  $('#stage').replaceChildren(canvas);
  const gl=canvas.getContext('webgl2',{alpha:false,depth:true,stencil:false,antialias:true});
  if(!gl)throw Error('WebGL 2 unavailable');
  const scope=new AbortController();
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    scope.abort();
    $('#load').hidden=false;
    if(!retrying){
      requestAnimationFrame(()=>open(true).catch(error));
    }else{
      $('#load b').textContent='正在恢复显示';
      $('#load span').textContent='如果等待后仍未恢复，请点击页面重新载入。';
      $('#load').onclick=()=>location.reload();
      canvas.addEventListener('webglcontextrestored',()=>location.reload(),{once:true});
    }
  },{once:true});
  try{await start(gl,scope.signal)}
  catch(e){if(!gl.isContextLost())throw e}
}
if(document.readyState==='complete')open().catch(error);
else window.addEventListener('load',()=>open().catch(error),{once:true});
