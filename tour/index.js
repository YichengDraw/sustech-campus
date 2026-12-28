import {Vector3} from 'three';
import {createPanorama} from './panorama.js';
import {createInterface, icon} from './ui.js';
import {mapLayer} from './map.js';
import {lookup,points,galleries,highlights,aerials,sources,distance,sourceUrl,azimuth,mod,difference} from './catalog.js';
export {points,aerials,galleries,lookup};
const RAD=Math.PI/180;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const getDirection=(b,p)=>new Vector3(Math.sin(b*RAD)*Math.cos(p*RAD),Math.sin(p*RAD),-Math.cos(b*RAD)*Math.cos(p*RAD));
const el=(tag,cls='',text='')=>{
 const element=document.createElement(tag);
 if(cls)element.className=cls;
 if(text)element.textContent=text;
 return element;
};
function newButton(text,action,cls='') {
 const btn=el('button',cls,text);btn.type='button';btn.onclick=action;return btn;
}
function addEntry(parent,title,subtitle,url,action) {
 const item=url?el('a','entry'):newButton('',action,'entry');
 if(url){item.href=url;item.target='_blank';item.rel='noopener noreferrer';}
 const desc=el('div');
 desc.append(el('span','',title),el('small','',subtitle));item.append(desc);
 item.insertAdjacentHTML('beforeend',icon(url?'ext':'next'));parent.append(item);
}
function closestOtheryear(p) {
 let candidate,d=Infinity;
 for(const q of points){
  if(q.date===p.date)continue;
  const r=distance(p,q);
  if(r<d){candidate=q;d=r;}
 }
 return d<=80?{point:candidate,d:Math.max(1,Math.round(d))}:null;
}

export function createTour({container=document.body,onChange=()=>{},onExit=()=>{},onPair=null}={}) {
 const ui=createInterface(container),map=mapLayer();
 const lifetime=new AbortController(),opts={signal:lifetime.signal};
 let renderer,opened=false,disposed=false,current=null,street=null,lastStreetView=null,epoch=0,otherYear=null;
 let bearing=0,pitch=0,fov=64,markers=[],state='idle',drawer='',largeMap=null,mapDate='202204',toastTimer;
 let album=null,photoIndex=0,focusBefore=null,hidden=false,lastMap='',mapFrame=0;
 let keyFrame=0,lastFrame=0;const keys=new Set();let pointerStart=null;
 const pointers=new Map();
 const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const desktopFov=()=>ui.canvas.clientWidth<ui.canvas.clientHeight?76:61;
 const snapshot=()=>({point:street||lookup(100),bearing:current?.aerial?(lastStreetView?.bearing??street?.bearing??0):mod(bearing),pitch,fov});
 function toast(text,delay=2400){
   clearTimeout(toastTimer);ui.toast.textContent=text;ui.toast.hidden=false;
   toastTimer=setTimeout(()=>{ui.toast.hidden=true;},delay);
 }
 function immersive(on) {
   hidden=on;ui.tour.classList.toggle('immersive',on);
   ui.hide.innerHTML=icon(on?'collapse':'expand');
   ui.hide.title=on?'显示控件 (H)':'隐藏控件 (H)';
   ui.hide.setAttribute('aria-label',ui.hide.title);
   if(!on)paintMap(true);
 }
 function status(value,e) {
   if(!opened)return;
   state=value;ui.tour.dataset.state=value;
   ui.loading.hidden=value!=='loading';ui.error.hidden=value!=='error';
   ui.forward.disabled=ui.backward.disabled=value==='loading'||value==='error';
   if(value==='partial')toast('高清图块载入不全，仍可环视和切换地点。');
   if(value==='error') {
    immersive(false);
    ui.failTitle.textContent=e?.noGL?'浏览器未能启动全景渲染':'当前网络未能载入实景';
    ui.failText.textContent=e?.noGL?'可在原站浏览这个位置，或查看图书馆的实拍和楼层图。':'影像由南科手册在线提供。可重试，或在原站查看这个点位。';
    ui.retry.hidden=!!e?.noGL;
   }
 }
 function paintMap(force=false) {
   if(!street||hidden||!opened)return;
   const key=street.id+'-'+Math.round(bearing)+'-'+mapDate+'-'+drawer;
   if(lastMap===key&&!force)return;
   lastMap=key;
   if(mapFrame)cancelAnimationFrame(mapFrame);
   mapFrame=requestAnimationFrame(()=>{
    mapFrame=0;
    if(!opened)return;
    const angle=current?.aerial?(lastStreetView?.bearing||0):bearing;
    if(!ui.mini.hidden)map.paint(ui.minimap,street,angle,street.date,true);
    if(drawer==='map'&&largeMap)map.paint(largeMap,street,angle,mapDate,false);
   });
 }
 function updateUi(){
   ui.needle.style.transform='rotate('+(-bearing)+'deg)';
   ui.north.title='朝北 · 当前 '+Math.round(mod(bearing))+'°';
   const address=sourceUrl(current,bearing,pitch);
   ui.external.href=ui.source.href=address;
   paintMap();
 }
 function renderMarkers(camera,w,h) {
   if(!opened)return;
   const used=[];
   for(const marker of markers){
    const {btn,dir,q}=marker;
    const ndc=dir.clone().project(camera);
    const x=(ndc.x*.5+.5)*w,y=(.5-ndc.y*.5)*h;
    const visible=ndc.z>0&&ndc.z<1&&x>27&&x<w-27&&y>65&&y<h+12;
    btn.hidden=!visible;
    if(!visible)continue;
    let py=Math.min(y,h-(h<490?90:w<640?170:85));
    for(const [ax,ay] of used)if(Math.abs(ax-x)<65&&Math.abs(ay-py)<40)py+=37;
    if(py>h-65){btn.hidden=true;continue;}
    used.push([x,py]);
    btn.style.transform='translate3d('+Math.round(x-34)+'px,'+Math.round(py-27)+'px,0)';
    btn.firstChild.firstChild.style.transform='rotate('+clamp(difference(marker.angle,bearing),-65,65)+'deg)';
   }
 }
 function actions(p) {
   ui.nav.replaceChildren();markers=[];
   ui.kind.textContent=p.aerial?'校园航拍':'校园街景';ui.date.textContent=p.stamp;
   ui.name.textContent=p.name;
   ui.byline.textContent=p.aerial?'Sparktour · 航拍原站':'南科手册 · 街景原站';
   for(const button of [ui.forward,ui.backward,ui.moveRule,ui.north])button.hidden=!!p.aerial;
   ui.mini.hidden=!!p.aerial;
   if(p.aerial) {
    ui.year.hidden=false;ui.other.textContent='返回街景';ui.year.title='返回先前的街景点位';
   } else {
    otherYear=closestOtheryear(p);
    ui.year.hidden=!otherYear;
    if(otherYear){
     ui.other.textContent=otherYear.point.stamp+' · 约 '+otherYear.d+' m';
     ui.year.title='切换到另一年附近的拍摄点';
    }
    p.neighbors.map(lookup).filter(Boolean).sort((a,b)=>distance(p,a)-distance(p,b)).forEach(q=>{
     const d=distance(p,q),angle=azimuth(p,q);
     const marker=newButton('',()=>moveTo(q),'direction');
     const caption=q.name+' · '+Math.max(1,Math.round(d))+' m';
     marker.setAttribute('aria-label','前往'+caption);
     const glyph=el('i');glyph.innerHTML=icon('arrow');marker.append(glyph,el('span','',caption));
     marker.hidden=true;ui.nav.append(marker);
     markers.push({btn:marker,dir:getDirection(angle,-clamp(Math.atan2(2.65,Math.max(d,1))/RAD,6.8,26)),q,angle});
    });
   }
   updateUi();
 }
 function setView(b,p,z,report=false) {
   if(!opened)return;
   bearing=mod(b);pitch=clamp(p,-85,85);fov=clamp(z,24,97);
   renderer?.view(bearing,pitch,fov);updateUi();
   if(report&&!current.aerial)onChange(snapshot());
 }
 function zoom(factor){setView(bearing,pitch,fov*factor);}
 async function go(point,b,p,z){
   if(!point||!opened)return false;
   const token=++epoch;
   stopMovement();closeDrawer();closeGallery(false);
   ui.toast.hidden=true;
   if(point.aerial){
    if(!current?.aerial&&street)lastStreetView={bearing,pitch,fov};
   } else street=point;
   current=point;
   bearing=mod(Number.isFinite(b)?b:point.bearing);
   pitch=Number.isFinite(p)?p:point.pitch;
   fov=Number.isFinite(z)?z:desktopFov();
   actions(point);
   if(!renderer) {
    try{renderer=createPanorama(ui.canvas,{onRender:renderMarkers,onStatus:status});renderer.resize();}
    catch{status('error',{noGL:true});return false;}
   }
   setView(bearing,pitch,fov);
   const ok=await renderer.open(point);
   if(!opened||epoch!==token)return false;
   if(ok&&!point.aerial)onChange(snapshot());
   return ok;
 }
 function moveTo(q) {
   if(!q||state==='loading')return;
   go(q,bearing,pitch,fov);
 }
 function step(sign) {
   if(current?.aerial||state==='loading'||state==='error'||!markers.length)return;
   const t=mod(bearing+(sign<0?180:0));
   const choice=markers.reduce((a,b)=>Math.abs(difference(a.angle,t))<=Math.abs(difference(b.angle,t))?a:b);
   if(Math.abs(difference(choice.angle,t))>115) {
     toast('这个方向没有相连街景。转身或选择路标。');return;
   }
   moveTo(choice.q);
 }
 function changeDate(){
   if(current.aerial) {
    go(street||lookup(100),lastStreetView?.bearing,lastStreetView?.pitch,lastStreetView?.fov);return;
   }
   if(otherYear)moveTo(otherYear.point);else toast('当前位置附近只有这一期影像。');
 }
 function closeDrawer() {
   if(!drawer)return;
   drawer='';largeMap=null;ui.shutter.hidden=ui.drawer.hidden=true;
   ui.content.replaceChildren();ui.tour.focus({preventScroll:true});
 }
 function openDrawer(mode) {
   stopMovement();immersive(false);ui.toast.hidden=true;
   const openFirst=!drawer;drawer=mode;
   ui.shutter.hidden=ui.drawer.hidden=false;
   const modes=['places','map','gallery','air','about'];
   for(const key of modes)ui[key+'Tab'].setAttribute('aria-pressed',String(mode===key));
   const body=ui.content;body.replaceChildren();body.scrollTop=0;largeMap=null;
   if(mode==='places'){
    const search=el('label','search');search.innerHTML=icon('search');
    const input=el('input');input.type='search';input.placeholder='搜索地点、道路或点位编号';input.setAttribute('aria-label',input.placeholder);
    search.append(input);const results=el('div');body.append(search,results);
    const render=()=>{
     results.replaceChildren();
     const text=input.value.trim().toLowerCase();
     const grid=(title,list)=>{
      const g=el('div','grid');results.append(el('h3','',title),g);
      for(const p of list) {
       const name=p.name+(text?' · '+p.stamp.slice(0,4):'');
       const b=newButton(name,()=>go(p),current.id===p.id?'selected':'');
       b.title=p.name+'  '+p.stamp+'  #'+Math.abs(p.key);g.append(b);
      }
     };
     if(!text){for(const [title,ids] of highlights)grid(title,ids.map(lookup));return;}
     const filtered=points.filter(p=>p.name.toLowerCase().includes(text)||(''+Math.abs(p.key))===text.replace(/^#|^node/,'')||p.id===text);
     const seen=new Set(),unique=[];
     const origin=street||lookup(100);
     filtered.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured)||distance(origin,a)-distance(origin,b));
     for(const p of filtered){
      const k=p.name+p.date;
      if(!seen.has(k)){seen.add(k);unique.push(p);}
     }
     if(!unique.length)results.append(el('p','','没有匹配地点。可在地图中点选街景。'));else grid('搜索结果',unique);
    };
    input.oninput=render;
    input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)results.querySelector('button')?.click();};render();
   } else if(mode==='map'){
    mapDate=street?.date||'202204';
    const wrap=el('div','map'),head=el('div','pair');
    const toggles=[];
    for(const [date,label] of [['202204','2022.04'],['202106','2021.06']]){
     const bt=newButton(label,()=>{mapDate=date;toggles.forEach(([d,t])=>t.classList.toggle('selected',d===mapDate));paintMap(true);},'pad quiet'+(mapDate===date?' selected':''));
     toggles.push([date,bt]);head.append(bt);
    }
    const cv=el('canvas');largeMap=cv;
    cv.setAttribute('aria-label','校园街景点位，点击圆点进入');
    cv.onclick=e=>{const p=map.nearest(e,cv);if(p)go(p);};
    const credit=el('div','row');credit.append(el('span','','点选附近圆点进入街景'));
    const osm=el('a','','© OpenStreetMap');osm.href='https://www.openstreetmap.org/copyright';osm.target='_blank';osm.rel='noopener noreferrer';credit.append(osm);
    wrap.append(head,cv,credit);body.append(wrap);paintMap(true);
   } else if(mode==='gallery') {
    body.append(el('h3','','图书馆实拍与楼层图'));
    for(const g of galleries){
     const photos=g.images.filter(i=>i[1]&&i[2].includes('/'+g.id+'/')).length;
     addEntry(body,g.name,photos+' 张实拍 · '+(g.images.length-photos)+' 层布局',null,()=>openGallery(g));
    }
    body.append(el('h3','','更多室内实景'));
    addEntry(body,...sources[0]);addEntry(body,...sources[3]);
    body.append(el('h3','','航拍全景'));
    addEntry(body,'从空中看校园','六组 2019 年的校园航拍，含夜景。',null,()=>openDrawer('air'));
   } else if(mode==='air'){
    body.append(el('h3','','2019 年 7 月'),el('p','','由 Sparktour 拍摄。部分建筑当时仍在施工。每个航拍点约 5 MB。'));
    for(const a of aerials)addEntry(body,a.name,'360° 航拍',null,()=>go(a));
   } else {
    body.append(el('h3','','环视与移动'),
      el('p','','拖动画面环视，滚轮或双指缩放。点击路标前进，方向键 ↑ ↓ 前后移动，← → 转向。按 H 隐藏控件，M 查看地图，Esc 返回。'),
      el('h3','','拍摄时间'),
      el('p','','可切换 2021 年 6 月与 2022 年 4 月的街景。日期旁的距离表示两个拍摄点的间距。街景来自移动相机，位置和朝向存在误差。'),
      el('h3','','影像与地图'),
      el('p','','公开影像由原站联网提供。街景与航拍来自南科手册及 Sparktour，楼层图与实拍来自南方科技大学图书馆。道路与地点参考 OpenStreetMap 贡献者数据。'));
    for(const item of sources)addEntry(body,...item);
    addEntry(body,'OpenStreetMap','© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright');
   }
   if(openFirst)ui.dismiss.focus({preventScroll:true});
 }
 function openGallery(g){
   album=g;ui.gallery.hidden=false;ui.drawer.hidden=true;
   ui.galleryTitle.textContent=g.name;ui.captions.replaceChildren();
   g.images.forEach(([title],i)=>ui.captions.append(newButton(title,()=>showPhoto(i))));
   showPhoto(0);ui.endGallery.focus({preventScroll:true});
 }
 function showPhoto(index) {
   if(!album)return;
   const list=album.images;photoIndex=(index+list.length)%list.length;
   const [title,url,link]=list[photoIndex];ui.photoSource.href=link;
   ui.imageName.textContent=title;ui.count.textContent=(photoIndex+1)+' / '+list.length;
   ui.photo.hidden=true;ui.imageState.hidden=false;ui.imageState.textContent='正在读取馆方原图';
   ui.photo.alt=album.name+' · '+title;
   ui.photo.onload=()=>{if(!album)return;ui.photo.hidden=false;ui.imageState.hidden=true;};
   ui.photo.onerror=()=>{if(!album)return;ui.imageState.textContent='当前网络未能载入原图，可通过下方链接查看馆方原站。';};
   ui.photo.src=url;
   Array.from(ui.captions.children).forEach((bt,i)=>{
    bt.classList.toggle('selected',i===photoIndex);
    if(i===photoIndex)bt.scrollIntoView({block:'nearest',inline:'center',behavior:reducedMotion?'instant':'smooth'});
   });
 }
 function closeGallery(restore=true){
   if(!album)return;
   album=null;ui.photo.onload=ui.photo.onerror=null;ui.photo.removeAttribute('src');ui.gallery.hidden=true;
   if(restore&&drawer){ui.drawer.hidden=false;ui.dismiss.focus({preventScroll:true});}
 }
 function open(id=100,newBearing) {
   if(disposed)throw Error('Tour has already been disposed');
   const point=lookup(id)||lookup(100);
   if(!opened) {
    opened=true;focusBefore=document.activeElement;
    if(document.pointerLockElement)document.exitPointerLock?.();
    ui.host.hidden=false;ui.host.style.display='block';
    ui.tour.focus({preventScroll:true});
    window.addEventListener('keydown',onKey,true);window.addEventListener('keyup',onKeyUp,true);
    if(!street)street=point.aerial?lookup(100):point;
    immersive(false);renderer?.resize();
   }
   return go(point,newBearing);
 }
 function close(){
   if(!opened)return;
   const final=snapshot();
   opened=false;epoch++;stopMovement();closeGallery(false);closeDrawer();
   window.removeEventListener('keydown',onKey,true);window.removeEventListener('keyup',onKeyUp,true);
   clearTimeout(toastTimer);cancelAnimationFrame(mapFrame);mapFrame=0;
   ui.host.hidden=true;ui.host.style.display='none';
   renderer?.clear();ui.nav.replaceChildren();markers=[];lastMap='';lastStreetView=null;
   current=street=null;
   focusBefore?.focus?.({preventScroll:true});focusBefore=null;
   onExit(final);
 }
 function dispose(){
   if(disposed)return;
   close();disposed=true;lifetime.abort();observer.disconnect();renderer?.dispose();renderer=null;ui.host.remove();
 }
 function stopMovement(){
   pointers.clear();keys.clear();cancelAnimationFrame(keyFrame);keyFrame=0;lastFrame=0;
 }
 function keyTick(now) {
   keyFrame=0;
   if(!opened||drawer||!keys.size)return;
   const dt=lastFrame?Math.min(.05,(now-lastFrame)/1000):1/60;lastFrame=now;
   const sign=Number(keys.has('arrowright')||keys.has('d'))-Number(keys.has('arrowleft')||keys.has('a'));
   setView(bearing+sign*dt*72,pitch,fov);
   keyFrame=requestAnimationFrame(keyTick);
 }
 function onKey(e) {
   if(!opened)return;
   e.stopPropagation();
   const key=e.key.toLowerCase();
   if(key==='escape'){
    e.preventDefault();if(e.repeat)return;
    if(album)closeGallery();else if(drawer)closeDrawer();else if(hidden)immersive(false);else close();return;
   }
   if(key==='tab'){
    const owner=album?ui.gallery:drawer?ui.drawer:ui.tour;
    const tabs=Array.from(owner.querySelectorAll('button:not(:disabled),a[href],input')).filter(b=>b.getClientRects().length);
    if(tabs.length){
      const i=tabs.indexOf(ui.root.activeElement);
      e.preventDefault();tabs[(i+(e.shiftKey?-1:1)+tabs.length)%tabs.length].focus();
    }return;
   }
   if(album){if(key==='arrowleft'||key==='arrowright'){e.preventDefault();showPhoto(photoIndex+(key==='arrowleft'?-1:1));}return;}
   if(drawer||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
   if(['a','d','arrowleft','arrowright'].includes(key)){
    e.preventDefault();keys.add(key);if(!keyFrame)keyFrame=requestAnimationFrame(keyTick);return;
   }
   if(e.repeat)return;
   const act=({arrowup:()=>step(1),w:()=>step(1),arrowdown:()=>step(-1),s:()=>step(-1),
    h:()=>immersive(!hidden),m:()=>openDrawer('map'),'=':()=>zoom(.85),'+':()=>zoom(.85),'-':()=>zoom(1.18),
    home:()=>setView(current.bearing,current.pitch,desktopFov(),true)})[key];
   if(act){e.preventDefault();act();}
 }
 function onKeyUp(e){
   e.stopPropagation();keys.delete(e.key.toLowerCase());if(!keys.size){lastFrame=0;if(current&&!current.aerial)onChange(snapshot());}
 }
 const resize=()=>{
  if(!opened)return;
  renderer?.resize();paintMap(true);
 };
 ui.canvas.addEventListener('webglcontextrestored',()=>paintMap(true),opts);
 ui.minimap.addEventListener('contextrestored',()=>paintMap(true),opts);
 const observer=new ResizeObserver(resize);observer.observe(ui.tour);
 window.addEventListener('blur',stopMovement,opts);
 ui.canvas.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2)return;
  e.preventDefault();ui.canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
 };
 ui.canvas.onpointermove=e=>{
  const p=pointers.get(e.pointerId);if(!p||!opened)return;
  const x=e.clientX,y=e.clientY;
  if(pointers.size===2){
   const q=Array.from(pointers.values()).find(z=>z!==p);
   const d0=Math.hypot(p[0]-q[0],p[1]-q[1]),d1=Math.hypot(x-q[0],y-q[1]);
   if(d0>5&&d1>5)zoom(d0/d1);
  } else {
   const scale=2*Math.tan(fov*RAD/2)/Math.max(1,ui.canvas.clientHeight);
   setView(bearing-Math.atan((x-p[0])*scale)/RAD,pitch+Math.atan((y-p[1])*scale)/RAD,fov);
  }
  pointers.set(e.pointerId,[x,y]);
 };
 ui.canvas.onpointerup=ui.canvas.onpointercancel=ui.canvas.onlostpointercapture=e=>{
  if(!pointers.delete(e.pointerId))return;
  if(!pointers.size&&!current.aerial)onChange(snapshot());
 };
 ui.canvas.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?16:1),-200,200)*.0014));},{passive:false});
 ui.still.onpointerdown=e=>{pointerStart=[e.clientX,e.clientY];};
 ui.still.onpointerup=e=>{
  if(!pointerStart)return;
  const dx=e.clientX-pointerStart[0],dy=e.clientY-pointerStart[1];pointerStart=null;
  if(Math.abs(dx)>45&&Math.abs(dy)<Math.abs(dx)/2)showPhoto(photoIndex+(dx<0?1:-1));
 };
 ui.host.addEventListener('pointerdown',e=>e.stopPropagation());
 ui.host.addEventListener('click',e=>e.stopPropagation());
 ui.host.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
 ui.pair.hidden=!onPair;
 ui.pair.onclick=()=>{if(onPair&&street)onPair(street)};
 ui.exit.onclick=ui.fallback.onclick=close;
 ui.hide.onclick=()=>immersive(!hidden);ui.north.onclick=()=>setView(0,0,fov,true);
 ui.in.onclick=()=>zoom(.84);ui.out.onclick=()=>zoom(1.19);
 ui.forward.onclick=()=>step(1);ui.backward.onclick=()=>step(-1);
 ui.retry.onclick=()=>go(current,bearing,pitch,fov);ui.year.onclick=changeDate;
 ui.spots.onclick=()=>openDrawer('places');ui.mini.onclick=()=>openDrawer('map');
 ui.exhibits.onclick=()=>openDrawer('gallery');ui.help.onclick=()=>openDrawer('about');
 ui.shutter.onclick=ui.dismiss.onclick=closeDrawer;
 for(const key of ['places','map','gallery','air','about'])ui[key+'Tab'].onclick=()=>openDrawer(key);
 ui.endGallery.onclick=()=>closeGallery();ui.previous.onclick=()=>showPhoto(photoIndex-1);ui.next.onclick=()=>showPhoto(photoIndex+1);
 return {open,close,dispose};
}
