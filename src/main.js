import {prepareEntrance} from './prewarm.js';
import {installLighting} from './illumination.js';
import {roomView} from './roomView.js';
import {visibleWorld,drawSurfaces,portableDetail,screenDetail} from './drawList.js';
import {updateShelter,coveredHeight} from './shelter.js';
import {createSound} from './sound.js';
import {roadReflections} from './roadWater.js';
import {polishedSteel} from './chrome.js';
import {deskMirror} from './lacquer.js';
import {optics} from './optic.js';
import {lakeLab} from './lakeLab.js';
import {flightTour} from './flightTour.js';
import {createInterface} from './interface.js';
import {installCoach} from '../relight/coach/index.js';
import {initPhysics} from './physics.js';
import {visitor} from './player.js';
import {T,D,H,$,V,vec,clamp,smooth,signal as U,extract,textureSet,createMaterials,updateLOD,PI} from './base.js';
import {createSky,rainField} from './atmosphere.js';
import {buildWater,buildGround} from './terrain.js';
import {buildScene} from './scene.js';
const url=new URL(location.href),arg=url.searchParams;
const sleepFrame=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
let entranceLinks;
const stage=async (v,label)=>{entranceLinks?.pulse?.(v);if(__DEV__)console.log('progress',v,performance.now().toFixed(0),label);const meter=location.protocol==='file:'?v:50+Math.floor(v/2);$('fill').style.width=meter+'%';$('stage').textContent=label;$('loaded').textContent=String(meter).padStart(2,'0')+'%';await sleepFrame()};
async function init(){
 await stage(8,'读取地形与校园建筑');
 let files=extract(),initP=initPhysics();if(files)await files;
 const canvas=$('view'),r=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:__DEV__,stencil:false,depth:true});
 r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
 r.info.autoReset=false;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,innerWidth/innerHeight,.065,8280);
 camera.rotation.order='YXZ';
 const renderRoot=new T.Group();scene.add(renderRoot);
 let scale=1,quality=Number(arg.get('q')||1);
 function resize(){
  if(D.photoSize)return;
  let ratio=Math.min(devicePixelRatio,quality<1?1:quality<2?1.4:2)*scale;
  r.setPixelRatio(ratio);r.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 }
 addEventListener('resize',resize);resize();
 await stage(14,'铺设石材、道路与草坪');await textureSet();createMaterials();
 const surface=buildGround(renderRoot);await stage(16,'还原山谷、河流和日光');
 let climate=createSky(scene,r,camera),rain=rainField(scene);
 D.schoolClock=climate;climate.setQuality(quality);
 if(arg.has('time'))climate.setTime(Number(arg.get('time')));
 if(arg.has('day'))climate.setDay(Number(arg.get('day')));
 if(arg.has('weather'))climate.setWeather(Number(arg.get('weather')));
 if(arg.has('wind'))climate.setWind(Number(arg.get('wind')),Number(arg.get('bearing')??236));
 const water=buildWater(renderRoot,scene,r,camera,climate);
 const closeWarm=entranceLinks=prepareEntrance(r,quality,arg);
 await stage(18,'走进琳恩图书馆');
 await buildScene(renderRoot,climate,r,camera,stage);
 await stage(68,'连接楼层和物理碰撞');await initP;
 installLighting(scene,r,climate);
 portableDetail();
 const refresh=visibleWorld(scene),measureRoom=roomView(r,camera,scene);
 let ui,player=visitor(camera,s=>ui?.tell(s));D.player=player;D.sound=createSound(player,climate,camera);
 
 function jump(o){
  if(typeof o==='number')o=D.spawns[o];
  if(typeof o==='string')o=D.spawns.find(s=>s.name===o)||D.spawns.find(s=>s.name.includes(o));
  if(!o)return false;
  player.warp(o);
  updateLOD(camera);return true
 }
 const steel=polishedSteel(r,scene,camera,climate),desks=deskMirror(r,scene,camera,climate),streetFilm=roadReflections(r,scene,camera,climate,rain);
 const post=optics(r,scene,camera,climate);if(arg.has("flat"))post.enabled=false;
 let t=0,frame=0,last=0,paused=false;
 function draw(dt=0,force=false,opening=false){
  t+=dt;U.time.value=t;
  // Tighten depth precision during aerial visits without cutting off nearby furniture.
  let y=camera.position.y,near=y>76?clamp((y-76)*.009+.077,.077,4.5):.077;
  if(Math.abs(camera.near-near)>.006){camera.near=near;camera.updateProjectionMatrix()}
  camera.updateMatrixWorld();
  updateLOD(camera);climate.update(dt,t,force);
  for(let a of D.updates)a(dt,t,camera,U.night.value);
  rain.visible=climate.rain>.05;updateShelter(climate,camera);
  refresh();drawSurfaces(camera);screenDetail(camera,r,quality);
  r.info.reset();
  streetFilm.mute();steel();water(t,true);desks();streetFilm.reflect(t);measureRoom();
  if(opening)return stage(90,'绘制建筑与街道').then(()=>compose(dt,force));
  compose(dt,force)
 }
 function compose(dt,force){
  post.draw(dt);frame++;ui?.update(t,force)
 }
 let api={drawSurfaces,coveredHeight,player,post,scene,r,camera,climate,D,H,U,draw,jump,pause(v=true){paused=v},stats(){return {frames:frame,draws:r.info.render.calls,tris:r.info.render.triangles,mem:r.info.memory,pos:camera.position.toArray().map(x=>+x.toFixed(2)),dir:camera.getWorldDirection(V()).toArray().map(x=>+x.toFixed(3)),spawns:D.spawns.length,geos:D.g.buildings.length,shapes:D.colliders.length,doors:D.doors.length,actors:D.people?.actors?.length||0,programs:r.info.programs.length}},view(pos,target,fov=62){camera.fov=fov;camera.updateProjectionMatrix();camera.position.fromArray(pos);camera.lookAt(...target);camera.updateMatrixWorld();draw(.02,true)}};
 api.frameSize=(w,h)=>{
  D.photoSize=w?[w,h]:null;
  if(!w){resize();return}
  r.setPixelRatio(1);r.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 };
 api.setQuality=v=>{quality=v;climate.setQuality(v);scale=v===0?.88:1;resize()};
 Object.defineProperty(api,'quality',{get(){return quality}});
 if(__DEV__){api.THREE=T;api.clock=v=>{t=v;U.time.value=t};window.site=api}
 window.chooseCampusStart?.(arg);
 jump(arg.has('at')?(isNaN(+arg.get('at'))?arg.get('at'):+arg.get('at')):0);
 await stage(77,'绘制校园地图');ui=api.ui=D.ui=createInterface(api);const cruise=ui.cruise=flightTour(api),lake=ui.lake=lakeLab(api);ui.walks.init();
 installCoach(api,arg);
 await stage(80,'计算阳光、树影和水面反射');
 await draw(.01,true,true);await stage(97,'校准镜头和曝光');draw(.03);
 closeWarm?.();entranceLinks=null;
 let loader=$('loader');$('fill').style.width='100%';$('loaded').textContent='100%';$('stage').textContent='欢迎来到南科大';loader.classList.add('fade');
 setTimeout(()=>{loader.style.display='none';window.releaseOpening?.();loader.firstElementChild.style.backgroundImage='none'},760);
 document.body.dataset.ready='1';console.log('ready',performance.now().toFixed(0),JSON.stringify(api.stats()));
 if(arg.has('waterLab'))lake.start();else if(arg.has('ride'))cruise.start(+arg.get('ride')||0,arg.has('hold'),arg.get('light'));
 else if(arg.has('compare'))ui.compare(arg.get('compare'));
 else if(arg.has('frame'))ui.takePhoto(arg.get('frame'),Number(arg.get('rack')??.5),arg.get('plate'));
 let wasStill=false,stillSince=0;
 function loop(now){requestAnimationFrame(loop);
   if(document.hidden||paused||ui.paused){last=now;return}
   const still=player.idle()&&!climate.auto&&!ui.locked&&!player.input.mx&&!player.input.mz;
   if(!still||!wasStill)stillSince=now;
   wasStill=still;
   let limit=quality===0?30:60;
   if(still&&now-stillSince>11000)limit=climate.rain||D.nearWater||U.wind10.value>5?28:15;
   if((now-last)<1000/limit-.82)return;
   let dt=clamp((now-last)*.001,0,.10);last=now;
   if(lake.active){const elapsed=lake.advance(dt);if(elapsed===false)return;draw(elapsed);return}
   if(cruise.active){if(!cruise.advance(dt))return}else player.tick(dt);draw(dt)
 }
 player.activity=api.redraw=()=>{wasStill=false};
 if(__DEV__&&arg.has('still'))paused=true;
 requestAnimationFrame(loop)
}
init().catch(e=>{window.bootError('载入中断 · '+e.message);console.error(e,e.stack)});
