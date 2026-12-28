import {closestRoad} from './streets.js';
import {T,D,V,H,PI,TAU,rad,lerp,clamp,dst,inside,wrap,ground,relative,$} from './base.js';
import {directory,pathfinder} from './route.js';
const font='system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif';
const fmt=d=>d>1000?(d/1000).toFixed(1)+' km':Math.max(0,Math.round(d))+' m';
const accent='#ddff87';
function path(g,arr,close=false){
 g.beginPath();for(let p of arr)g.lineTo(p[0],p[1]);if(close)g.closePath()
}
function rings(g,arr,color){
 g.beginPath();for(let r of arr){g.moveTo(...r[0]);for(let p of r)g.lineTo(...p);g.closePath()}
 g.fillStyle=color;g.fill('evenodd')
}
function circle(g,x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function terrain(){
 let c=document.createElement('canvas'),g=c.getContext('2d',{alpha:false}),x0=-1108,z0=-1748,W=2696,H=2808;
 let k=1.42;c.width=W*k;c.height=H*k;
 g.setTransform(k,0,0,k,-x0*k,-z0*k);
 g.fillStyle='#173431';g.fillRect(x0,z0,W,H);
 g.fillStyle='#234740';path(g,D.g.bounds,true);g.fill();
 let dem=document.createElement('canvas');dem.width=674;dem.height=702;let t=dem.getContext('2d'),im=t.createImageData(674,702);
 for(let j=0,a=0;j<702;j++)for(let i=0;i<674;i++,a+=4){
  let u=i+675*j,m=D.height,d=((m[u+1]-m[u])*.86+(m[u+675]-m[u])*.65)/400;
  let shade=clamp(126+d*192,19,230);
  im.data[a]=shade*.66;im.data[a+1]=shade*.92;im.data[a+2]=shade*.72;im.data[a+3]=225
 }
 t.putImageData(im,0,0);g.globalAlpha=.78;g.globalCompositeOperation='soft-light';g.drawImage(dem,x0,z0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 for(let a of D.g.green)rings(g,[a.ring],'#365745');
 for(let [x,z,kind,h] of D.g.trees)circle(g,x,z,h*.48,'#78ae6c21');
 for(let o of D.g.water)rings(g,o.rings,'#427d86');
 for(let a of D.g.parking)rings(g,[a],'#49625b');
 for(let a of D.g.pitches)rings(g,[a.ring,...a.holes],a.s==='soccer'?'#597f5a':a.s==='athletics'?'#936c4a':'#59786a');
 g.lineCap='round';g.lineJoin='round';
 for(let pass of [0,1])for(let r of D.g.roads){
  path(g,r.pts);
  g.lineWidth=r.w+(pass?.2:2.23);g.strokeStyle=pass?(r.mode==='drive'?(r.campus?'#92a898':'#69867c'):'#769685'):'#1a312f6b';g.stroke()
 }
 for(let d of D.g.buildings){
  let loc=d.zone==='campus';
  g.save();g.translate(1.9,2.4);rings(g,d.rings,'#071b1a85');g.restore();
  rings(g,d.rings,!loc?'#4e6763':d.n>=10?'#c6bda7':D.landmarkIDs.has(d.k)?'#ebdcc3':'#bbcac0');
  g.lineWidth=.88;g.strokeStyle='#2b4b47';g.stroke()
 }
 path(g,D.g.bounds,true);g.lineWidth=1.48;g.setLineDash([5,4]);g.strokeStyle='#c8eba28a';g.stroke();g.setLineDash([]);
 return {c,x0,z0,W,H}
}
function scaleCanvas(c){
 let n=clamp(devicePixelRatio,1,2),w=c.clientWidth,h=c.clientHeight;
 if(!w||!h)return null;
 let mw=Math.round(w*n),mh=Math.round(h*n);
 if(c.width!==mw||c.height!==mh){c.width=mw;c.height=mh}
 let g=c.getContext('2d');g.setTransform(n,0,0,n,0,0);
 return {g,w,h}
}
function label(g,x,y,text,color,size,weight=550){
 g.textAlign='center';g.textBaseline='middle';g.font=weight+' '+size+'px '+font;g.lineJoin='round';g.lineWidth=3.7;g.strokeStyle='rgba(11,34,32,.93)';g.strokeText(text,x,y);g.fillStyle=color;g.fillText(text,x,y)
}
function marker(g,x,y,a,mini){
 g.save();g.translate(x,y);g.rotate(a);
 let cone=g.createRadialGradient(0,0,1,0,0,mini?52:65);cone.addColorStop(0,'#ddff8790');cone.addColorStop(1,'#ddff8700');
 g.beginPath();g.moveTo(0,0);g.arc(0,0,mini?54:67,-PI*.72,-PI*.28);g.closePath();g.fillStyle=cone;g.fill();
 g.fillStyle=accent;g.strokeStyle='#13362f';g.lineWidth=2.6;
 g.beginPath();g.moveTo(0,-11);g.lineTo(-7.3,7.9);g.lineTo(0,4.6);g.lineTo(7.3,7.9);g.closePath();g.stroke();g.fill();g.restore()
}
const firstNames=['校名石','大榕树','一号门','行政楼','琳恩图书馆','南科大中心','理学院','智华教学楼','工学院大楼南座','人文学院','润杨体育馆','涵泳图书馆','松禾体育场看台','南科大会堂','阅湖','医学院教学实验楼','荔园2栋','湖畔宿舍1栋','慧园2栋','创园2栋','欣园食堂','南科大附属医院西区主楼'];
const alias={'南科大附属医院西区主楼':'附属医院','医学院教学实验楼':'医学院','松禾体育场看台':'松禾体育场','工学院大楼南座':'工学院','荔园2栋':'荔园','湖畔宿舍1栋':'湖畔宿舍','慧园2栋':'慧园','创园2栋':'创园'};
export function campusMap(api,ui){
 let {player:p}=api;
 const spots=directory(),routes=pathfinder(p,ui.tell),base=terrain(),map=$('campMap'),mini=$('mini'),frame=$('atlas'),pane=$('mapPane');
 let visible=false,x=160,z=-350,zoom=1,category='精选',sel=null,first=true,pointers=new Map(),drag=null,entryMap=new Map(),hover=null,currentEntries=[],lastpaint=-1,lastHUD=-2,loc='',miniLast='',motion=null,distPinch=0;
 let labels=[],routeUI=$('routeUI');
 const cats=['精选','室内','教室','建筑','生活','运动','风景','校巴','校门','全部'];
 function calcZoom(){return Math.min((map.clientWidth-40)/1680,(map.clientHeight-40)/1960)}
 function recenter(){x=217;z=-360;zoom=calcZoom();redraw()}
 function atPlayer(){x=api.camera.position.x;z=api.camera.position.z;zoom=Math.max(.98,zoom);redraw()}
 function paint(canvas,miniature,falseUpdate=false){
  let layout=scaleCanvas(canvas);if(!layout)return;
  let {g,w,h}=layout,cam=api.camera.position;
  let u=miniature?cam.x:x,v=miniature?cam.z:z,span=miniature?(p.fly?clamp((cam.y-18)*2.7,234,1690):p.bus?482:p.bike?319:246):w/zoom,k=w/span;
  let project=(x,z)=>[(x-u)*k+w/2,(z-v)*k+h/2];
  g.fillStyle='#122b29';g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(k,k);g.translate(-u,-v);
  g.drawImage(base.c,base.x0,base.z0,base.W,base.H);
  let showBus=miniature?!!p.bus:category==='校巴'||sel?.type==='校巴'||!!p.bus;
  if(showBus){
   let active=sel?.spot?.busLine||(p.bus?.line??0);
   g.lineJoin='round';g.lineCap='round';
   for(let c of D.shuttle.paths){
    let on=!active||active===c.line;
    g.globalAlpha=on?.955:.283;
    path(g,c.route,true);g.lineWidth=(miniature?2.47:3.59)/k;g.strokeStyle=c.line===1?'#58e5b2':'#fc98b1';
    if(!active&&c.line===2)g.setLineDash([8/k,8/k]);g.stroke();g.setLineDash([]);
    for(let st of c.stops){circle(g,st.x,st.z,(on?3.72:2.4)/k,'#143331');circle(g,st.x,st.z,(on?2.36:1.36)/k,'#f8fce9')}
   }
   g.globalAlpha=1;
   for(let b of D.shuttle.fleet){
     if(b===p.bus||active&&b.line!==active)continue;
     g.save();g.translate(b.x,b.z);g.rotate(b.yaw);g.scale(1/k,1/k);
     g.fillStyle=b.line===1?'#47e2a1':'#ff7ca7';g.strokeStyle='#133c3f';g.lineWidth=1.26;
     g.beginPath();g.moveTo(0,-7);g.lineTo(4,-3);g.lineTo(4,5);g.lineTo(-4,5);g.lineTo(-4,-3);g.closePath();g.fill();g.stroke();g.restore()
   }
  }
  if(routes.route){
   let {points}=routes.route,a=routes.closest;
   g.lineJoin='round';g.lineCap='round';path(g,a?[[cam.x,cam.z],[a.x,a.z],...points.slice(a.i)]:points);
   g.strokeStyle='#204239';g.lineWidth=(miniature?5.5:7)/k;g.stroke();
   g.strokeStyle=accent;g.lineWidth=(miniature?3:4)/k;g.stroke();
   for(let {i,from,to} of routes.route.links){
    if(a&&a.i>i)continue;
    let [x,z]=points[i-1];
    g.save();g.translate(x,z);g.scale(1/k,1/k);
    circle(g,0,0,8,'#112d2b');circle(g,0,0,6.8,'#ffe9ab');
    if(miniature)g.rotate(p.yaw);
    g.fillStyle='#173431';g.font='bold 11px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillText(to>from?'↑':'↓',0,-.1);
    g.restore()
   }
   circle(g,...points.at(-1),6/k,accent);circle(g,...points.at(-1),2.8/k,'#244139')
  }
  g.restore();
  let used=[],pins=[];
  if(!miniature){
   labels=[];
   if(sel){let [x,z]=project(sel.x,sel.z);circle(g,x,z,13,'#d4ff7f46');circle(g,x,z,6,accent);circle(g,x,z,3,'#14322c')}
   let sorted=[...spots].sort((a,b)=>Number(sel===b)-Number(sel===a)+(firstNames.includes(b.key)?1:0)-(firstNames.includes(a.key)?1:0));
   for(let o of sorted){
    let transit=o.type==='校巴';if(!transit&&category==='校巴'&&o!==sel||transit&&!showBus&&o!==sel)continue;
    let anchor=o.center||[o.x,o.z],k0=o.building&&k<1.62?o.building.name.replace('南方科技大学',''):o.key,[X,Y]=project(...anchor);
    if(X<4||X>w-4||Y<8||Y>h-4||o.spot?.fly&&k0!=='阅湖')continue;
    if(transit)k0=o.spot.stationName;
    let major=firstNames.includes(k0)||transit,main=sel===o||hover===o;
    let n=(k<.66&&alias[k0]&&!main?alias[k0]:k0),size=main?14:major?12.3:11.5,w0=n.length*size*.5+7;
    if(!main&&k<.63&&!major)continue;
    if(!main&&k<1.39&&o.spot?.district&&!o.building&& !major)continue;
    let tagy=Y-13;
    if(!main&&used.some(([X2,Y2,off])=>Math.abs(X-X2)<off+w0&&Math.abs(tagy-Y2)<24)){
     if(k>.7)circle(g,X,Y,2.34,o.spot?'#e3fd9b':'#52766b');continue
    }
    let bg=main?accent:major?'#fbfcf4':o.spot?'#f6ffce':'#dcece7';
    circle(g,X,Y,main?7:major?4.4:3.1,'#153a36');circle(g,X,Y,main?4.9:major?3.2:2.24,o.spot?accent:'#f7ecd1');
    label(g,X,tagy,n,bg,size,main?660:540);
    used.push([X,tagy,w0]);labels.push({o,X,Y,w0})
   }
   let scale=[1,2,5,10,20,50,100,200,500,1000].filter(x=>x*k<104).at(-1)||10;
   $('scaleLine').style.width=scale*k+'px';$('mapScale').textContent=fmt(scale)
  }else{
   let name='';
   for(let o of spots){
    if(o.spot?.fly||o.kind==='室内'||o.type==='校巴'&&!p.bus)continue;
    let [X,Y]=project(o.x,o.z);
    if(X<8||X>w-8||Y<9||Y>h-9||Math.hypot(X-w*.5,Y-h*.5)<12)continue;
    if(!o.spot&&k<.55)continue;
    circle(g,X,Y,3,'#193330');circle(g,X,Y,1.97,o.spot?accent:'#faead4');
    if(name||!firstNames.includes(o.key)||Y<18||Y>h-10||X<32||X>w-30||Math.abs(X-w*.5)<34&&Math.abs(Y-h*.5-9)<19)continue;
    name=o.key;label(g,X,Y-10,alias[o.key]||o.key,'#fffce9',10,540)
   }
   g.fillStyle='rgba(3,24,23,.52)';g.fillRect(w-24,6,16,17);label(g,w-16,15,'N','#fbffeb',9,610)
  }
  marker(g,...project(cam.x,cam.z),p.yaw,miniature)
 }
 function redraw(){if(visible)paint(map,false)}
 function list(){
  let q=$('search').value.trim().toLowerCase(),box=$('places');box.replaceChildren();let i=0;entryMap.clear();currentEntries=[];
  let rank=o=>o.key.toLowerCase()===q?0:o.key.toLowerCase().startsWith(q)?1:o.key.toLowerCase().includes(q)?2:3;
  for(let o of (q?[...spots].sort((a,b)=>rank(a)-rank(b)):spots)){
   let ok=q?o.search.includes(q)||o.key.includes(q):(category==='全部'||category==='教室'&&o.spot?.classId||category==='精选'&&o.type!=='校巴'&&(o.spot&&!o.spot.district||o.rank<40&&(!o.spot?.district||o.building))&&i<34||category==='室内'&&o.spot?.district&&!o.spot.fly||category===o.type);
   if(!ok)continue;
   i++;let b=document.createElement('button');b.type='button';b.className=o.spot?'row step':'row';b.classList.toggle('active',o===sel);b.dataset.name=o.name;
   b.innerHTML='<span class="spotdot"></span><span class="rowName"></span><span class="dist"></span>';
   b.children[1].textContent=o.name;b.children[2].textContent=o.spot?.fly?'空中':fmt(Math.hypot(p.feet.x-o.x,p.feet.z-o.z));
   b.onclick=()=>choose(o,true);
   b.ondblclick=()=>visit(o);
   box.append(b);entryMap.set(o,b);currentEntries.push(o)
  }
  if(!i){let n=document.createElement('p');n.className='empty';n.textContent='换个地名试试';box.append(n)}
  box.scrollTop=0;
  for(let a of $('types').children)a.classList.toggle('active',a.textContent===category&&!q)
 }
 function choose(o,center=false){
  entryMap.get(sel)?.classList.remove('active');sel=o;entryMap.get(o)?.classList.add('active');
  if(center){x=o.x;z=o.z;zoom=Math.max(zoom,1.06)}
  $('placeTitle').textContent=o.name;
  $('placeBy').textContent=[o.spot?.fly?'空中视角':o.spot?.district?'建筑漫游':o.kind||'选点',fmt(Math.hypot(p.feet.x-o.x,p.feet.z-o.z))].join('   ·   ');
  if(o.type==='校巴')$('placeBy').textContent=(o.spot.busLine?o.spot.busLine+' 路 · 下一站 '+o.spot.next:'1 / 2 路共站 · 按 G 换线')+'　·　'+fmt(Math.hypot(p.feet.x-o.x,p.feet.z-o.z));
  $('visitHere').textContent=o.type==='校巴'?'去候车':o.spot?.fly?'从空中看':'直接到达';
  $('routeHere').hidden=!!o.spot?.fly;$('choice').hidden=false;
  if(matchMedia('(max-width: 720px)').matches)frame.classList.add('folded');
  redraw()
 }
 function visit(o=sel){
  if(!o)return;
  routes.cancel();close();
  if(o.spot)api.jump(o.spot);
  else p.walkTo(o.x,o.z,o.bearing??p.yaw,o.name);
  ui.tell(o.name);ui.repaint()
 }
 function guide(){
  if(!sel||sel.spot?.fly)return;
  if(p.fly)p.toggleFly(false);
  if(routes.to(sel)){routes.update();close();ui.repaint()}
 }
 function open(){
  p.clear();visible=true;frame.hidden=false;frame.classList.remove('folded');list();
  if(first){recenter();first=false}else redraw();
  $('openMap').setAttribute('aria-expanded','true');
  if(!matchMedia('(pointer: coarse)').matches)$('search').focus({preventScroll:true})
 }
 function close(){
  visible=false;frame.hidden=true;hover=null;drag=null;pointers.clear();
  $('openMap').setAttribute('aria-expanded','false');$('search').blur();$('view').focus({preventScroll:true});p.clear()
 }
 function adjust(f,cx=map.clientWidth/2,cy=map.clientHeight/2){
  let a=zoom;zoom=clamp(zoom*f,calcZoom()*.64,7.83);x+=(cx-map.clientWidth/2)*(1/a-1/zoom);z+=(cy-map.clientHeight/2)*(1/a-1/zoom);redraw()
 }
 function under(cx,cy){
  return labels.find(t=>Math.abs(cx-t.X)<t.w0&&cy>t.Y-23&&cy<t.Y+7)?.o
 }
 function relativeEvent(e){let b=map.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
 map.addEventListener('wheel',e=>{e.preventDefault();adjust(Math.exp(-.0016*e.deltaY),...relativeEvent(e))},{passive:false});
 map.onpointerdown=e=>{
  let [cx,cy]=relativeEvent(e);pointers.set(e.pointerId,[cx,cy]);map.setPointerCapture(e.pointerId);
  drag={cx,cy,x,z,id:e.pointerId,moved:false};
  if(pointers.size>1){distPinch=dst(...pointers.values());drag.moved=true}
 };
 map.onpointermove=e=>{
  let [cx,cy]=relativeEvent(e);
  if(!pointers.has(e.pointerId)||!drag){
   let a=under(cx,cy);if(hover!==a){hover=a;map.style.cursor=a?'pointer':'grab';redraw()}return
  }
  pointers.set(e.pointerId,[cx,cy]);
  if(pointers.size>1){
    let l=dst(...pointers.values());if(distPinch>6)adjust(l/distPinch,cx,cy);distPinch=l;return
  }
  if(e.pointerId!==drag.id)return;
  let dx=cx-drag.cx,dy=cy-drag.cy;
  if(Math.hypot(dx,dy)>5)drag.moved=true;
  if(drag.moved){x=drag.x-dx/zoom;z=drag.z-dy/zoom;redraw()}
 };
 function stop(e){
  if(!drag)return;
  let [cx,cy]=relativeEvent(e);
  if(e.type==='pointerup'&&!drag.moved&&drag.id===e.pointerId){
   let a=under(cx,cy),px=x+(cx-map.clientWidth*.5)/zoom,pz=z+(cy-map.clientHeight*.5)/zoom;
   if(!a&&px>-1080&&px<1540&&pz>-1700&&pz<1030){
    let nearest=spots.map(o=>({o,d:Math.hypot(o.x-px,o.z-pz)})).sort((a,b)=>a.d-b.d)[0];
    a=nearest.d*zoom<11?nearest.o:{name:'地图选点',kind:'自由定位',x:px,z:pz}
   }
   if(a)choose(a)
  }
  pointers.delete(e.pointerId);if(!pointers.size)drag=null
 }
 map.onpointerup=map.onpointercancel=stop;
 for(let name of cats){let b=document.createElement('button');b.textContent=name;b.onclick=()=>{category=name;$('search').value='';if(sel?.type==='校巴'||name==='校巴'){sel=null;$('choice').hidden=true}list();redraw()};$('types').append(b)}
 $('search').oninput=list;$('search').onkeydown=e=>{if(e.key==='Enter'&&currentEntries[0]){e.preventDefault();choose(currentEntries[0],true);$('search').blur()}};
 $('plus').onclick=()=>adjust(1.65);$('minus').onclick=()=>adjust(1/1.65);$('me').onclick=atPlayer;$('whole').onclick=recenter;
 $('closeMap').onclick=close;$('visitHere').onclick=()=>visit();
 $('routeHere').onclick=guide;$('hideChoice').onclick=()=>{$('choice').hidden=true;sel=null;redraw();list()};
 $('fold').onclick=()=>frame.classList.toggle('folded');
 $('cancelRoute').onclick=()=>{routes.cancel();routeUI.hidden=true};
 addEventListener('resize',()=>{redraw();paint(mini,true)});
 function current(){
  if(p.bus)return p.bus.line+' 路 · '+(p.bus.line===1?'顺时针':'逆时针')+'环线';
  let q=api.camera.position,x=q.x,z=q.z;
  let room=D.classAt?.(x,q.y,z);if(room)return room.tag;
  let fam=D.g.buildings.find(d=>d.zone==='campus'&&d.name&&Math.abs(d.c[0]-x)<192&&Math.abs(d.c[1]-z)<192&&inside(x,z,d.rings[0]));
  if(fam)return fam.name.replace(/^南方科技大学/,'');
  let label,dist=Infinity;
  for(let o of spots){
   if(o.spot?.fly&&o.key!=='阅湖'||o.spot?.district&& !o.building)continue;
   let d=Math.hypot(o.x-x,o.z-z);if(d<dist){dist=d;label=o.name}
  }
  if(dist<33)return label;
  let near=closestRoad(x,z,false,true);
  if(near?.d<20&&near.road.name)return near.road.name;
  if(dist<92)return label+'附近';
  return '南方科技大学'
 }
 function update(t,force){
  if(force||t-lastHUD>.334){
    loc=current();$('place').textContent=loc;
    routes.update();lastHUD=t;
    if(routes.route){
     routeUI.hidden=false;$('routeName').textContent=routes.route.entry.name;
     $('routeLen').textContent=[routes.instruction,fmt(routes.remaining)].filter(Boolean).join(' · ')
    }else routeUI.hidden=true;
  }
  if(routes.next){
    let a=Math.atan2(routes.next[0]-p.feet.x,p.feet.z-routes.next[1]);
    $('arrowHead').style.transform='rotate('+wrap(a-p.yaw)+'rad)'
  }
  let tile=Math.round(p.feet.x*2)+','+Math.round(p.feet.z*2)+','+Math.round(p.yaw*72)+','+(routes.route?'1':'0');
  if(force||tile!==miniLast&&t-lastpaint>.075){miniLast=tile;paint(mini,true);lastpaint=t}
 }
 return {routes,spots,visit,choose,open,close,update,recenter,atPlayer,redraw,get visible(){return visible},get location(){return loc}}
}
