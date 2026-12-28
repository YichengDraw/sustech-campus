import notices from '../guide/licenses.txt'
import {alignment} from './alignment.js';
import {trails} from './trails.js';
import {openCamera} from './photograph.js';
import {windName,skies,monthDay} from './weather.js';
import {D,T,PI,$,H,rad,clamp,signal as U,wrap} from './base.js';
import {classControls} from './roomUI.js';
import {campusMap} from './map.js';
const icons={
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z M9 3v15m6-12v15"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
 view:'<path d="M3 6q9 4 18 0v12q-9-4-18 0Z M3 13l5-4 4 4 3-2 6 4"/>',
 cam:'<path d="M3 7h4l2-3h6l2 3h4v12H3Z"/><circle cx="12" cy="12.5" r="4"/>',
 more:'<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 1 1 4.1 2.3c-1 .7-1.5 1.2-1.5 2.7m0 2.8v.2"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 time:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 moon:'<path d="M20 14A8.8 8.8 0 1 1 10 3a7.8 7.8 0 0 0 10 11Z"/>',
 cloud:'<path d="M17 18H6a4.2 4.2 0 0 1-.3-8.39 6.5 6.5 0 0 1 12.5 1A3.8 3.8 0 0 1 17 18Z"/>',
 rain:'<path d="M3 14a4 4 0 0 1 2-7 6.3 6.3 0 0 1 12 1 4 4 0 0 1 4 6M8 14l-2 4m7-3-3 6m8-7-2 4"/>',
 plane:'<path d="m3 11 18-8-8 18-2-8Z"/>',
 walk:'<circle cx="14" cy="4" r="1.5"/><path d="m6 13 1-4 5-2 3 4 4 1M12 7l-2 7 4 2 1 5M10 14l-2 4-4 2"/>',
 bike:'<circle cx="5" cy="16" r="3.6"/><circle cx="19" cy="16" r="3.6"/><path d="m5 16 4-7 4 7H5m8 0 3-7H9M7 6h3m9 10L15 5h-2"/>',
 fly:'<path d="M3 18q8-1 9-10m9 10q-8-1-9-10M8 12l4-9 4 9"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3Z M15 9a5 5 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3Z M16 10l5 5m-5 0 5-5"/>',
 full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
 here:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 list:'<path d="M5 6h14M5 12h14M5 18h14"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
 maximize:'<path d="M4 14v6h6m-6 0 7-7m9-3V4h-6m6 0-7 7"/>',
 hide:'<path d="M2 12Q12-1 22 12 12 25 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 lock:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6m0 8v6M2 12h6m8 0h6"/>'
};
export const icon=(name,w=19)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const button=(id,ic,title,text='',cls='iconBtn')=>'<button id="'+id+'" class="'+cls+'" type="button" title="'+title+'" aria-label="'+title+'">'+(ic?icon(ic):'')+text+'</button>';
const keys=[
 ['W A S D','前后左右移动'],['拖动 / 方向键','环视四周'],['Shift / X','加速或慢行'],['空格','跳跃，骑行时刹车'],['E','开门、落座、取球或投篮'],['B','骑车或下车，骑行时 E 响铃'],['F','飞行或落地'],['空格 / C','飞行时上升或下降'],['V','附近的校园实景'],['Shift + V','实拍与重建同机位对照'],['M','打开或收起地图'],['J','校园导览　[ ] 换站'],['滚轮','调整镜头远近'],['双击画面','锁定鼠标，Esc 释放'],['H','隐藏或显示界面'],['P','快速保存画面'],['Shift + P','打开相机和电影机位'],['1 – 4','清晨、午后、黄昏、夜晚'],['?','查看操作说明']
];
const row=(k,v)=>'<div class="keyrow"><span>'+v+'</span><kbd>'+k+'</kbd></div>';
function render(){
 const mark=document.querySelector('.mark').innerHTML;
 return '<div id="topBar" class="chrome"><div class="identity panel"><div class="microMark">'+mark+'</div><div><small>九 山 一 水 &nbsp; · &nbsp; 南 方 科 技 大 学</small><div id="place">一号桥</div></div></div>'+
 '<div id="tools" class="panel"><button id="weather" title="时间和天气 T"><span id="skyIcon">'+icon('sun')+'</span><span id="hour">15:24</span></button><i></i>'+
 button('pano','view','查看附近实景 V','<span>实景</span>','wordBtn')+button('camera','cam','相机 · 电影机位与 4K 拍摄（Shift + P）')+button('help','help','操作说明 ?')+button('options','more','设置和全屏')+'</div></div>'+
 '<div class="chrome" id="bottomLeft"><button id="openMap" title="打开校园地图 M" aria-expanded="false" aria-label="打开校园地图"><canvas id="mini"></canvas><span class="mapLabel">'+icon('map',14)+' 地图 <kbd>M</kbd></span><span class="expand">'+icon('maximize',14)+'</span></button>'+
 '<a id="osm" target="_blank" rel="noreferrer" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></div>'+
 '<div class="chrome panel" id="routeUI" hidden><div id="arrowHead">'+icon('up',23)+'</div><div><div id="routeName"></div><span id="routeLen"></span></div>'+button('cancelRoute','close','结束导航')+'</div>'+
 '<div class="chrome" id="motion"><button class="panel" id="rideMeter" hidden title="响铃 E"><b id="kmh">0.0</b><small>km/h</small><i></i><span id="ridden">0 m</span><i></i><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path class="ring" d="M3 17h18l-2-3V9a7 7 0 1 0-14 0v5Zm7 3q2 4 4 0M2 4l2-2m16 0 2 2"/><path class="next" d="M4 4l8 8-8 8M12 4l8 8-8 8"/></svg></button><div id="hint"><kbd>W A S D</kbd> 移动　 <span class="hand">拖动</span> 环视　 <kbd>E</kbd> 互动</div><div class="modes panel">'+button('walking','walk','步行','<span>步行</span>','wordBtn')+button('cycling','bike','骑行 B','<span>骑行</span>','wordBtn')+button('flying','plane','飞行 F','<span>飞行</span>','wordBtn')+'</div></div>'+
 '<div id="joy" class="chrome touch"><b></b></div><div id="touchBtns" class="chrome touch">'+button('touchDown','down','下降')+button('touchUp','up','跳跃或上升')+'</div>'+
 '<div id="reticle"></div><div class="chrome" id="prompt"><button id="switchLine" hidden title="换乘另一条线路"><kbd>G</kbd> 换线</button><button id="interact" hidden><kbd>E</kbd><span id="action"></span></button><div id="power" hidden><b></b></div></div>'+
 '<div id="notice" role="status" hidden></div><div id="smalls" hidden></div>'+
 '<div id="atlas" hidden><div class="mapCanvas"><canvas id="campMap"></canvas>'+
 '<div class="scale panel"><span id="mapScale"></span><span id="scaleLine"></span></div><div id="mapNav" class="panel">'+button('whole','full','全校范围')+button('me','here','定位到我')+button('plus','plus','放大')+button('minus','minus','缩小')+'</div>'+
 '<div id="choice" class="panel" hidden><div class="placeInfo"><b id="placeTitle"></b><small id="placeBy"></small></div><div class="goButtons"><button id="routeHere">步行导航</button><button id="visitHere" class="primary">直接到达</button></div>'+button('hideChoice','close','取消选择')+'</div>'+
 '<a class="mapCredit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a></div>'+
 '<aside id="mapPane"><header><div class="microMark">'+mark+'</div><h2>校园地图</h2></header>'+
 '<label class="field">'+icon('search',18)+'<input id="search" autocomplete="off" placeholder="搜索楼名、校门、室内空间" type="search"></label>'+
 '<div id="types"></div><div id="places"></div><div class="mapNote"><span></span> 可直接进入的视点　<i></i> 楼外定位</div></aside>'+
 button('fold','list','地点列表','','iconBtn panel')+button('closeMap','close','关闭地图 Esc','','iconBtn panel')+'</div>'
}
const popHead=t=>'<header><h2>'+t+'</h2>'+button('closePop','close','关闭')+'</header>';
const buttonSwitch=(id,title)=>'<label class="toggle"><span>'+title+'</span><input id="'+id+'" type="checkbox"><b></b></label>';
function setting(){
 return popHead('漫游设置')+'<div class="stack"><div class="groupTitle">画面质量</div><div id="quals" class="segments"><button>节能</button><button>均衡</button><button>高</button><button>极高</button></div>'+
 '<label class="rangeTitle">视野 <b id="fovHint"></b></label><input class="range" type="range" min="40" max="95" id="fov" step="1">'+
 buttonSwitch('soundOn','校园环境声')+buttonSwitch('keepGuide','显示按键提示')+buttonSwitch('framerate','显示运行帧率')+
 '<div class="barButtons">'+button('fullScreen','full','全屏','全屏','wordBtn')+button('cleanView','hide','隐藏界面 H','隐藏界面','wordBtn')+'</div>'+
 '<button id="openWalks">校园导览　<kbd>J</kbd></button><button id="openPair">实拍对照　<kbd>Shift + V</kbd></button><button id="about">模型范围和资料来源</button></div>'
}
function climateOptions(){
 const strip=(id,label,max,unit='',min=0,step=1)=>'<label class="rangeTitle" for="'+id+'"><span>'+label+'</span><output id="'+id+'Value"></output></label><input class="range" aria-label="'+label+'" type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'">';
 return popHead('时间和天气')+'<div class="stack">'+
 '<div class="clockRow"><output class="hourFace" id="clockValue"></output>'+buttonSwitch('isAuto','自动昼夜')+'</div><input aria-label="当地时间" id="hourRange" class="range sunRange" type="range" min="0" max="1439" step="1">'+
 '<div class="segments" id="periods"><button>清晨</button><button>午后</button><button>黄昏</button><button>夜晚</button></div>'+
 '<div class="segments weatherSet" id="seasons">'+skies.map((v,i)=>'<button>'+([0,1,2,3].includes(i)?icon(['sun','cloud','rain','cloud'][i],16):i===4?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 6h17M5 12h17M2 18h15"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 2 4 14h7l-1 8 10-13h-8Z"/></svg>')+v.name+'</button>').join('')+'</div>'+
 '<div class="weatherRead">'+strip('windLevel','风力',12)+strip('windBearing','来风方向',359)+strip('rainRate','降雨量',100)+
 '<div class="rangeTitle"><button id="windMode"></button><button id="skyDetails" aria-expanded="false">日期与能见度 ▾</button></div>'+
 '<button type="button" id="lakeTest"><span>阅湖浮力实验</span><span>投放篮球与哑铃　↗</span></button>'+
 '<div id="skyMore" hidden>'+strip('calendarDay','2026 年',365,'',1)+strip('airSight','水平能见度',30,'',.2,.1)+'<div class="rangeTitle" id="moonPosition"></div></div></div></div>'
}
function controls(){
 return popHead('漫游操作')+'<div class="keys">'+keys.map(a=>row(...a)).join('')+'</div>'+
 '<p class="fine">地图里选「校巴」可以去站台。按 E 乘车或下车，空格换座，G 直达下一站。<br>在球场靠近篮球按 E 拿球。对准篮筐按 E 定点投篮，或按住鼠标左键蓄力，松开自由投掷。用 G 放下。<br>触屏用左下摇杆移动，在右侧滑动环视，靠近可操作物体会出现按钮。</p>'
}
function about(){
 return popHead('九山一水')+'<div class="aboutText"><p>深圳 · 南方科技大学</p><p>根据公开地理数据、校园实景、建筑图纸和校方照片制作的独立漫游作品。重点建筑的公共空间可以走入。受资料覆盖限制，部分楼体、内部陈设、标高和植被为估建。步行路线仅用于场景内探索。</p>'+
 '<p>三维校园可离线使用。打开「实景」会连接校园镜像站和图书馆等影像来源，浏览 2021 及 2022 年拍摄的历史照片。</p>'+
 '<p>地图数据 © <a href="https://www.openstreetmap.org/copyright" rel="noreferrer" target="_blank">OpenStreetMap contributors</a>，依 ODbL 许可使用。地形参考 Copernicus DEM GLO-30。天空及部分材质来自 <a href="https://polyhaven.com/" rel="noreferrer" target="_blank">Poly Haven</a>，CC0。校名与标识仅用于场地复原。</p><p>Three.js · Rapier · WebGL 2</p><details class="sources"><summary>数据来源与第三方许可</summary><pre>'+notices.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</pre></details></div>'
}


const hh=h=>String(Math.floor(h)%24).padStart(2,'0')+':'+String(Math.floor((h*60+.001)%60)).padStart(2,'0');
const hours=[7.28,14.1,17.88,20.45];
export function createInterface(api){
 const {D,player:p,r,camera,climate}=api,hud=$('hud'),canvas=$('view'),popup=()=> $('smalls');
 hud.innerHTML=render();
 let panel='',immersive=false,lastText='',toast=0,mode='',skyKey='',pan=null,inTour=false,inShot=false,hideHint=false,helperTimer=0,showFps=false,frameStart=0,frameCount=0,moveTime=0;
 let finder=null,compass=null;
 const ui={takePhoto,tell,elevator,repaint,show,update,climateMenu,setWeather,setHour,photo,enterPano,compare,immersive:clean,
   get touring(){return inTour},get paused(){return !!finder||inTour||map.visible||['boardWrite','classMenu','roomGuide','trails'].includes(panel)||panel==='lift'||panel==='help'||panel==='about'},get locked(){return document.pointerLockElement===canvas},
   get pano(){return pan},get panel(){return panel}
 };
 let map=ui.map=campusMap(api,ui);
 const walks=ui.walks=trails(api,ui,menu);
 const classes=ui.classes=classControls(api,ui,menu);ui.writeBoard=classes.writeBoard;
 const fps=document.createElement('div');fps.id='fps';fps.className='panel chrome';fps.hidden=true;hud.append(fps);
 p.onwarp=()=>{ui.update(U.time.value,true);resetHint()};
 function tell(text,ms=2630){
  if(!text)return;
  let box=$('notice');box.textContent=text;box.hidden=false;clearTimeout(toast);toast=setTimeout(()=>box.hidden=true,ms+Math.max(0,text.length-16)*83)
 }
 function unlock(){if(document.pointerLockElement)document.exitPointerLock?.()}
 function menu(name){
  p.clear();unlock();if(map.visible)map.close();
  if(panel===name)name='';
  panel=name;popup().hidden=!name;popup().className=name;
  for(let [a,k] of [['weather','time'],['help','help'],['options','options']])$(a).classList.toggle('open',k===panel);
  if(!name){popup().replaceChildren();canvas.focus({preventScroll:true});return false}
  popup().innerHTML=({options:setting,trails:()=>popHead('校园导览')+'<section id="walkList"></section>',time:climateOptions,help:controls,about:about,boardWrite:()=>popHead('板书'),classMenu:()=>popHead('课堂'),roomGuide:()=>popHead('校方实景'),lift:()=>popHead('选择楼层')})[name]();
  $('closePop').onclick=()=>menu('');return true
 }
 function elevator(lift){
   if(immersive)clean(false);
   if(!menu('lift'))return;
   let info=document.createElement('div');info.className='liftLabel';info.textContent=lift.label+'　·　当前 '+lift.levelsDesc[lift.at];popup().append(info);
   let holder=document.createElement('div');holder.className='levels';popup().append(holder);
   lift.levelsDesc.forEach((s,i)=>{
    let b=document.createElement('button');b.textContent=s;b.title=(i+1)+' · '+s;b.className='levelBtn';b.disabled=i===lift.at;
    const leg=map.routes.elevator;
    if(leg?.lift===lift&&leg.to===i){
     b.classList.add('guided');b.title='导航目的楼层 · '+s;b.textContent='› '+s
    }
    b.onclick=()=>{menu('');tell(lift.request(i))};holder.append(b)
   })
 }
 function show(name){
  if(name==='map'){
   if(map.visible){map.close();return}
   menu('');unlock();clean(false);map.open()
  }else if(name==='options')options();
  else if(name==='time')climateMenu();
  else menu(name)
 }
 function options(){
  if(!menu('options'))return;
  $('openWalks').onclick=()=>walks.open();
  $('openPair').onclick=()=>compare();
  [...$('quals').children].forEach((el,i)=>{
   el.classList.toggle('active',api.quality===i);
   el.onclick=()=>{api.setQuality(i);for(let e of $('quals').children)e.classList.toggle('active',e===el);repaint()}
  });
  $('fov').value=p.fov;$('fovHint').textContent=p.fov+'°';$('fov').oninput=e=>{p.fov=+e.target.value;p.zoom=1;$('fovHint').textContent=p.fov+'°'};
  $('soundOn').checked=!!D.sound?.enabled;$('soundOn').onchange=e=>D.sound?.enable(e.target.checked);
  $('keepGuide').checked=!hideHint;$('keepGuide').onchange=e=>{hideHint=!e.target.checked;resetHint()};
  $('framerate').checked=showFps;$('framerate').onchange=e=>{showFps=e.target.checked;fps.hidden=!showFps;frameStart=performance.now();frameCount=0};
  $('fullScreen').onclick=async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();menu('')}
   catch{tell('可在浏览器菜单中进入全屏')}
  };
  $('cleanView').onclick=()=>clean(true,true);
  $('about').onclick=()=>menu('about')
 }
 function setHour(i){
  climate.auto=false;climate.setTime(i);updateTime();if($('isAuto'))$('isAuto').checked=false;
  repaint()
 }
 function weatherControls(){
  if(!$('seasons'))return;
  const w=climate;
  [...$('seasons').children].forEach((b,j)=>b.classList.toggle('active',w.skyID===j));
  const put=(key,n,label)=>{let slider=$(key);if(slider!==document.activeElement)slider.value=n;
   $(key+'Value').textContent=label;slider.setAttribute('aria-valuetext',label)};
  put('windLevel',w.windLevel,w.windLevel+' 级 · '+w.airSpeed.toFixed(1)+' m/s');
  put('windBearing',w.bearing,windName(w.bearing)+' · '+w.bearing+'°');
  put('rainRate',w.rate,w.rate+' mm/h');
  put('calendarDay',w.day,monthDay(w.day));
  put('airSight',w.visibility,w.visibility<1?Math.round(w.visibility*1000)+' 米':w.visibility.toFixed(1)+' 千米');
  $('windMode').textContent=w.windManual?'恢复自动风力':'风力随天气变化';
  $('windMode').disabled=!w.windManual
 }
 function setWeather(i){
  climate.setWeather(i);weatherControls();repaint()
 }
 function climateMenu(){
  if(!menu('time'))return;
  $('hourRange').oninput=e=>setHour(+e.target.value/60);
  $('isAuto').checked=climate.auto;$('isAuto').onchange=e=>climate.auto=e.target.checked;
  [...$('periods').children].forEach((el,i)=>{el.onclick=()=>setHour(hours[i])});
  [...$('seasons').children].forEach((el,i)=>el.onclick=()=>setWeather(i));
  const step=(key,fn)=>{$(key).oninput=e=>{fn(+e.target.value);weatherControls();repaint()}};
  step('windLevel',n=>climate.setWind(n));step('windBearing',n=>climate.setWind(climate.windLevel,n));
  step('rainRate',n=>{climate.setRate(n);if(n>0&&climate.skyID!==5)climate.skyID=2;else if(!n&&(climate.skyID===2||climate.skyID===5))climate.skyID=1});
  step('calendarDay',n=>climate.setDay(n));step('airSight',n=>climate.visibility=n);
  $('lakeTest').onclick=()=>ui.lake.start();
  $('windMode').onclick=()=>{climate.resetWind();weatherControls();repaint()};
  $('skyDetails').onclick=e=>{
    let q=$('skyMore');q.hidden=!q.hidden;e.currentTarget.setAttribute('aria-expanded',String(!q.hidden));e.currentTarget.textContent='日期与能见度 '+(q.hidden?'▾':'▴');
    if(!q.hidden)q.scrollIntoView({block:'nearest'})
  };
  updateTime();weatherControls()
 }
 function updateTime(){
  const h=hh(climate.hour);
  if($('hour').textContent!==h)$('hour').textContent=h;
  const ic=climate.rain>.15?'rain':climate.cloud>.42?'cloud':climate.hour>=18.5||climate.hour<6.3?'moon':'sun';
  if(ic!==skyKey){skyKey=ic;$('skyIcon').innerHTML=icon(ic)}
  if(panel==='time'){
   if(+$('calendarDay').value!==climate.day&&document.activeElement!==$('calendarDay'))weatherControls();
   const moon=D.lunar;if(moon&&$('moonPosition')&&!$('skyMore').hidden){
    const info='月面照亮 '+Math.round(moon.phase*100)+'% · '+(moon.alt<=0?'在地平线下':Math.round(moon.az)+'° 方位　仰角 '+Math.round(moon.alt)+'°');
    if($('moonPosition').textContent!==info)$('moonPosition').textContent=info
   }
   $('clockValue').textContent=h;$('hourRange').value=Math.round(climate.hour*60);
   [...$('periods').children].forEach((el,i)=>el.classList.toggle('active',Math.abs(climate.hour-hours[i])<.08))
  }
 }
 function resetHint(){
  clearTimeout(helperTimer);
  if(hideHint){$('hint').hidden=true;return}
  let node=$('hint');node.hidden=false;node.classList.remove('gone');
  node.innerHTML=p.bus?'<kbd>空格</kbd> 换座与车外视角　<kbd>G</kbd> 直达下一站　<kbd>E</kbd> 下车':p.fly?'<kbd>空格</kbd> 上升　 <kbd>C</kbd> 下降　 <kbd>Shift</kbd> 加速':p.bike?'<kbd>W</kbd> 骑行　 <kbd>A D</kbd> 转向　 <kbd>空格</kbd> 刹车　<kbd>E</kbd> 响铃':'<kbd>W A S D</kbd> 移动　拖动环视　<kbd>E</kbd> 互动';
  helperTimer=setTimeout(()=>node.classList.add('gone'),12700)
 }
 function update(t,force=false){
  if(inTour)return;
  if(immersive&&!force)return;
  map.update(t,force);updateTime();classes.update();
  let f=p.focus;
  if(lastText!==(f?.label||'')||force){lastText=f?.label||'';$('action').textContent=lastText;$('interact').hidden=!f;$('reticle').classList.toggle('live',!!f)}
  $('switchLine').hidden=!f?.shared;
  $('power').hidden=!p.charging;
  if(p.charging)$('power').firstElementChild.style.width=(p.charge*100)+'%';
  $('rideMeter').hidden=!p.bike&&!p.bus;
  if(p.bus||p.bike)$('rideMeter').title=p.bus?'直达下一站 G':'响铃 E';
  if(p.bus){$('kmh').textContent=(p.speed*3.6).toFixed(1);$('ridden').textContent=p.bus.line+' 路　› '+p.bus.stops[p.bus.next].name}
  if(p.bike){$('kmh').textContent=(p.speed*3.6).toFixed(1);let d=p.bike.meters;$('ridden').textContent=d<1000?Math.floor(d)+' m':(d/1000).toFixed(2)+' km'}
  let m=p.bus?'bus':p.fly?'flying':p.bike?'cycling':'walking';
  if(mode!==m){
   mode=m;$('rideMeter').classList.toggle('bus',!!p.bus);for(let a of ['walking','cycling','flying'])$(a).classList.toggle('active',mode===a);
   $('touchDown').hidden=!p.fly;resetHint()
  }
  if(showFps){
   let now=performance.now();frameCount++;
   if(now-frameStart>870){fps.textContent=Math.round(frameCount*1000/(now-frameStart))+' FPS   ·   '+Math.round(r.domElement.width)+' × '+r.domElement.height;frameStart=now;frameCount=0}
  }
 }
 function repaint(){update(U.time.value,true);api.redraw?.()}
 function clean(on=!immersive,inform=false){
  if(on){menu('');if(map.visible)map.close()}
  hud.classList.toggle('clean',on);immersive=on;
  if(on&&inform)tell('按 H 或点右上角恢复界面');
  if(!on)repaint()
 }
 function takePhoto(id='',rack=.5,plate=null){
  if(finder||inShot||inTour)return
  menu('');unlock();p.clear()
  finder=openCamera(api,icon,()=>{finder=null;resetHint()},id,rack,plate)
 }
 function photo(){
  if(inShot)return;inShot=true;
  api.draw(0,true);
  let w=canvas.width,h=canvas.height,frame=document.createElement('canvas');frame.width=w;frame.height=h;
  let ctx=frame.getContext('2d');ctx.drawImage(canvas,0,0);
  frame.toBlob(blob=>{
    inShot=false;if(!blob){tell('请使用系统截屏');return}
    let a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='九山一水_'+map.location+'_'+hh(climate.hour).replace(':','')+'.png';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),24000);tell('画面已保存 · '+w+' × '+h)
  },'image/png')
 }
 function compare(key,origin){
  if(compass?.active||finder||inShot||inTour)return
  if(map.visible)map.close()
  menu('');unlock();inTour=true;hud.hidden=true;p.clear()
  if(!compass)compass=alignment(api,()=>{
    inTour=false;hud.hidden=false;p.clear();resetHint();repaint()
  })
  compass.open(key,origin)
 }
 async function enterPano(){
  if(classes.near()){classes.showGuide();return}
  const tour=D.modules.tour;if(!tour)return;
  if(inTour){pan?.close();return}
  menu('');if(map.visible)map.close();unlock();p.clear();D.sound?.pause(true);
  let best=1e12,pnt,c=camera.position;
  for(let o of tour.points){
   let d=Math.hypot(o.x-c.x,o.z-c.z)+(o.id.startsWith('202106:')?8.5:0);
   if(d<best){best=d;pnt=o}
  }
  const container=$('tour');container.hidden=false;inTour=true;hud.hidden=true;
  let before={id:pnt.id,bearing:p.bearing};
  function back({point,bearing}={}){
   inTour=false;container.hidden=true;hud.hidden=false;p.clear();D.sound?.pause(false);
   if(point?.id&&point.id!==before.id){
    p.walkTo(point.x,point.z,bearing*rad,point.name||'实景位置');
   }else if(point){
    p.yaw=bearing*rad;p.view(0)
   }
   repaint();canvas.focus({preventScroll:true})
  }
  try{
   if(!pan)pan=tour.createTour({container,onExit:q=>panCallback?.(q),onPair:point=>{
    panCallback=()=>{inTour=false;container.hidden=true;hud.hidden=false}
    pan.close();compare(point.key,point)
   }});
   panCallback=back;
   await pan.open(pnt.id,p.bearing)
  }catch(e){if(__DEV__)console.error(e);pan?.close();if(inTour)back();tell('实景源未连接，可继续离线漫游')}
 }
 let panCallback=null;
 $('openMap').onclick=()=>show('map');$('pano').onclick=enterPano;
 $('help').onclick=()=>show('help');$('options').onclick=options;
 $('camera').onclick=()=>takePhoto();$('weather').onclick=climateMenu;
 function gameAction(f){return ()=>{canvas.focus({preventScroll:true});f()}}
 $('interact').onclick=gameAction(()=>p.interact());$('walking').onclick=()=>{p.toggleRide(false);if(p.seat)p.stand();p.toggleFly(false)};
 $('switchLine').onclick=gameAction(()=>D.shuttle.skip(p));
 $('rideMeter').onclick=gameAction(()=>p.bus?D.shuttle.skip(p):p.bike?.bell());$('cycling').onclick=()=>p.toggleRide();$('flying').onclick=()=>p.toggleFly();
 function hotkey(e){
  if(inTour||e.metaKey||e.ctrlKey||e.altKey)return;
  let code=e.code;
  if(code==='Escape'){
   if(e.repeat)return;
   if(map.visible){map.close();return}
   if(panel){menu('');return}
   if(immersive){clean(false);return}
   if(p.seat)p.stand();
   return
  }
  if(['boardWrite','classMenu','roomGuide'].includes(panel))return;
  if(panel==='lift'){
   if(!e.repeat&&/^(Digit|Numpad)[1-9]$/.test(code))popup().querySelectorAll('.levelBtn')[Number(code.at(-1))-1]?.click();
   return
  }
  if(e.target?.tagName==='INPUT'&&e.target.type==='search'){return}
  if(code==='KeyM'){
   e.preventDefault();if(!e.repeat)show('map');return
  }
  if(map.visible)return;
  if(code==='Slash'){
   if(!e.repeat)show('help');e.preventDefault();return
  }
  if(panel==='about'||panel==='help')return;
  if(code==='KeyJ'){e.preventDefault();if(!e.repeat)walks.open();return}
  if(panel==='trails')return;
  if(walks.active&&(code==='BracketRight'||code==='BracketLeft')){e.preventDefault();if(!e.repeat)walks.move(code==='BracketRight'?1:-1);return}
  if(e.target?.tagName==='INPUT'&&/Arrow/.test(code))return;
  if(/^(Space|Key[WASDCX]|Arrow(Up|Down|Left|Right)|Shift(Left|Right))$/.test(code)){
    if(e.target?.tagName==='BUTTON'&&code==='Space'&&e.target.matches(':focus-visible'))return;
    e.preventDefault();p.input.down.add(code);if(code==='Space'&&!e.repeat)p.tryJump();return
  }
  if(e.repeat)return;
  if(code==='KeyF')p.toggleFly();
  if(code==='KeyB')p.toggleRide();
  if(code==='KeyE')p.interact();if(code==='KeyG'){if(D.shuttle?.skip(p))return;if(p.game)p.game.exit(p);else p.drop()}
  if(code==='KeyP'&&!e.repeat){e.preventDefault();if(e.shiftKey)takePhoto();else photo()}
  if(code==='KeyV'&&!e.repeat){if(e.shiftKey)compare();else enterPano()}
  if(code==='KeyL')classes.options();
  if(code==='KeyT')climateMenu();if(code==='KeyH')clean();
  if(code==='KeyR'){
   if(p.held)p.drop(true);
   else if(p.recent?.enabled!==false&&p.recent?.reset){p.recent.reset();tell('已放回原位')}
  }
  if(code==='KeyZ')p.zoom=1;
  if(/^Digit[1-4]$/.test(code))setHour(hours[+code.at(-1)-1])
 }
 addEventListener('keydown',hotkey);
 addEventListener('keyup',e=>{p.input.down.delete(e.code)});
 addEventListener('blur',()=>p.clear());
 document.addEventListener('visibilitychange',()=>{p.clear();D.sound?.pause(document.hidden||inTour)});
 let lookId=-1,prev=null,swipe=false;
 canvas.onpointerdown=e=>{
  if(inTour||map.visible)return;
  if(immersive&&e.clientX>innerWidth-95&&e.clientY<95){clean(false);return}
  if(panel){menu('');return}
  canvas.focus({preventScroll:true});
  if(e.button===0&&p.held&&e.pointerType==='mouse'){p.startCharge();return}
  if(ui.locked)return;
  if(lookId!==-1)return;
  lookId=e.pointerId;prev=e;swipe=false;
  canvas.setPointerCapture(e.pointerId)
 };
 canvas.onpointermove=e=>{
  if(lookId!==e.pointerId||!prev||ui.locked)return;
  let dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY,k=e.pointerType==='mouse'?.00395:.0057;
  if(Math.abs(dx)+Math.abs(dy)>1)swipe=true;
  p.rotate(dx*k,-dy*k);prev=e
 };
 function endLook(e){
  if(p.charging){if(e.type!=='pointercancel')p.launch(false);return}
  if(lookId!==e.pointerId)return;
  if(!swipe&&e.pointerType!=='mouse'&&p.focus)p.interact();
  lookId=-1;prev=null
 }
 canvas.onpointerup=canvas.onpointercancel=endLook;
 canvas.ondblclick=e=>{
  if(p.held||e.pointerType==='touch'||matchMedia('(pointer:coarse)').matches)return;
  try{let promise=canvas.requestPointerLock?.();promise?.catch?.(()=>tell('可拖动画面环视'))}catch{}
 };
 canvas.oncontextmenu=e=>e.preventDefault();
 addEventListener('mousemove',e=>{if(ui.locked&&!inTour&&!map.visible)p.rotate(e.movementX*.0024,-e.movementY*.0024)});
 canvas.addEventListener('wheel',e=>{e.preventDefault();p.activity?.();p.zoomBy(e.deltaY)},{passive:false});
 let joy=$('joy'),stick=joy.firstElementChild,joyId;
 function dragJoy(e){
   if(e.pointerId!==joyId)return;
   let b=joy.getBoundingClientRect(),a=b.width*.365,u=e.clientX-b.left-b.width/2,w=e.clientY-b.top-b.height/2,d=Math.hypot(u,w),f=Math.max(d,a);
   p.input.mx=u/f;p.input.mz=-w/f;p.input.run=d>a*1.26;
   stick.style.transform='translate('+u/f*a+'px,'+w/f*a+'px)'
 }
 joy.onpointerdown=e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);dragJoy(e)};joy.onpointermove=dragJoy;
 joy.onpointerup=joy.onpointercancel=e=>{joyId=null;stick.style.transform='';p.input.mx=p.input.mz=0;p.input.run=false};
 for(let id of ['touchUp','touchDown']){
  let el=$(id),code=id==='touchUp'?'Space':'KeyC';
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);p.input.down.add(code);if(id==='touchUp')p.tryJump()};
  el.onpointerup=el.onpointercancel=()=>p.input.down.delete(code)
 }
 if(matchMedia('(pointer:coarse)').matches)hud.classList.add('touchMode');
 update(0,true);resetHint();
 return ui
}
