import {T,V,vec,PI,D,H,rad,clamp,smooth,lerp,wrap,signal as U,moveBearing} from './base.js';
import {rowSeat} from './rowSeat.js';
import {breaststroke} from './stroke.js';
import {supportPose,lowerProp} from './setDown.js';
import {gripFor} from './gesture.js';
import {accountForWind} from './airflow.js';
import {waterMotion} from './buoyancy.js';
import {shore,rise} from './banks.js';
import {waterAt} from './terrain.js';
import {dynamics} from './physics.js';
import {closestRoad} from './streets.js';
const eye=1.65;
const blend=(step,rate)=>1-Math.exp(-step*rate);
const range=(a,b,t)=>Math.max(a,Math.min(b,t));
export function visitor(camera,feedback=()=>{}){
 const world=dynamics(camera),{ctrl,player,capsule,height,wide}=world;
 const vel=V(),v=V(),forward=V(),right=V(),move=V(),look=V(),feet=V();
 let reading=null,placement=null,dive=0,walking=0,bob=0,clock=0,lastStep=0,lag=0,landing=0,ySmooth=0,horizon=0,takeoff=0,coyote=0,seatExit=null,chargeStart=null,held=null,taken=0;
 const spatial=new Map(),cell=5.65;
 function addPoint(o,x,z,f){
   const k=Math.floor(x/cell)+Math.floor(z/cell)*4096;
   let g=spatial.get(k);if(!g){g={door:[],seat:[],act:[]};spatial.set(k,g)}
   g[f].push(o)
 }
 let moving=[],rolling=[];
 for(let o of D.seats)if(o.mobile)rolling.push(o);else addPoint(o,o.x,o.z,'seat');
 for(let o of D.doors)addPoint(o,o.center.x,o.center.z,'door');
 for(let o of D.sensors)if(o.mobile||o.reach>cell)moving.push(o);else addPoint(o,o.pos[0],o.pos[2],'act');
 let nearby={door:[],seat:[],act:[]},lastCell=Infinity;
 function localFocus(){
   let cx=Math.floor(camera.position.x/cell),cz=Math.floor(camera.position.z/cell),key=cx+cz*4096;
   if(key===lastCell)return;
   lastCell=key;nearby.door.length=nearby.seat.length=nearby.act.length=0;
   for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){
    let group=spatial.get(key+dx+dz*4096);if(!group)continue;
    nearby.door.push(...group.door);nearby.seat.push(...group.seat);nearby.act.push(...group.act)
   }
   nearby.act.push(...moving);nearby.seat.push(...rolling)
 }
 let input={down:new Set(),mx:0,mz:0,run:false,up:0,turn:0};
 function key(code){return input.down.has(code)}
 function tell(msg){if(msg)feedback(msg)}
 const stroke=breaststroke();
 const p={world,stroke,input,feet,vel,eye,yaw:0,pitch:0,fly:false,seat:null,swim:false,grounded:false,focus:null,roll:0,speed:0,outside:false,moving:false,zoom:1,fov:62,bike:null,bus:null,boat:null,here:null,freeLook:false,
  get reading(){return reading},get placing(){return !!placement},get held(){return held},get charging(){return chargeStart!==null},get charge(){return chargeStart===null?null:clamp((clock-chargeStart)/1.09,0,1)},
  idle(){return !p.bus&&!p.moving&&!p.swim&&!p.bike&&!p.fly&&p.grounded&&!held&&Math.abs(vel.y)<.1&&input.down.size===0},
  tick,warp,walkTo,clear,toggleFly,rotate,sit,stand,interact,tryJump,drop:tryDrop,launch,startCharge:charge,pick,toggleRide,chooseFocus,lookDirection,view,zoomBy,
  get rowTravel(){return row.moving},get gait(){return walking/(2*PI)},get sway(){return bob},
  get bearing(){return ((p.yaw/rad)%360+360)%360},
  get direction(){return camera.getWorldDirection(look)},
  get mode(){return p.bus?(p.bus.line+" 路"):p.game?.name||(p.guide?'攀岩':p.lift?'电梯':p.seat?'落座':p.fly?'飞行':p.bike?'骑行':p.swim?'游泳':p.speed>3.2?'跑步':'步行')}
 };
 const row=rowSeat(p,()=>{localFocus();return nearby.seat},tell);
 function clear(){
  input.down.clear();input.mx=input.mz=input.up=input.turn=0;input.run=false;takeoff=0;chargeStart=null
 }
 function zoomBy(d){p.zoom=clamp(p.zoom*Math.exp(-d*.00145),.84,3.15)}
 function orient(a,b){p.yaw=wrap(a);p.pitch=clamp(b,-PI*.499,PI*.499)}
 function rotate(dx,dy){p.activity?.();orient(p.yaw+dx/p.zoom,p.pitch+dy/p.zoom)}
 function lookDirection(){let c=Math.cos(p.pitch);return look.set(Math.sin(p.yaw)*c,Math.sin(p.pitch),-Math.cos(p.yaw)*c)}
 function warp(o){
  if(p.bus)D.shuttle.release(p,true);
  p.releasing=null;p.shore=null;p.game?.exit(p,true);
  p.guide=null;
  if(held)drop(true);
  if(p.bike)toggleRide(false);
  p.lift=null;clear();vel.setScalar(0);p.swim=false;dive=0;p.seat=null;p.fly=!!o.fly;p.zoom=1;p.grounded=false;p.roll=0;
  feet.fromArray(o.pos);feet.y-=eye;
  orient(moveBearing(o.pos,o.target),Math.atan2(o.target[1]-o.pos[1],Math.hypot(o.target[0]-o.pos[0],o.target[2]-o.pos[2])));
  camera.position.fromArray(o.pos);horizon=camera.position.y;
  if(!p.fly){
   let safe=world.safePoint(feet.x,feet.z,feet.y,!o.allowRaw);
   if(safe&&(!o.allowRaw||Math.abs(safe[1]-feet.y)<.35))feet.fromArray(safe);
   world.place(feet.toArray());p.grounded=true
  }else player.setEnabled(false);
  p.here=o;p.speed=walking=bob=lag=landing=ySmooth=0;
  camera.rotation.set(p.pitch,-p.yaw,0,'YXZ');
  camera.updateMatrixWorld();p.focus=chooseFocus();
  if(p.onwarp)p.onwarp(o)
 }
 function walkTo(x,z,bearing=p.yaw,label='',surface=null){
  let h=surface??H(x,z),tryPos=world.safePoint(x,z,h);
  if(!tryPos){let near=closestRoad(x,z,false,true);tryPos=world.safePoint(near.x,near.z,H(near.x,near.z))}
  if(!tryPos){tell('这里没有落脚点，已保留当前视角');return false}
  let [u,y,v]=tryPos;
  warp({name:label,pos:[u,y+eye,v],target:[u+16*Math.sin(bearing),y+eye+.32,v-16*Math.cos(bearing)]});return true
 }
 function toggleFly(force){
  if(p.bus){if(force===false){D.shuttle.take(p);return}D.shuttle.release(p,true)}
  p.shore=null;
  p.guide=null;
  if((force??!p.fly)===p.fly)return;
  if(p.game?.ride)p.game.exit(p,true);
  if(p.fly){
   let hit=world.floor(feet.x,camera.position.y+.3,feet.z,1200);
   if(hit&&walkTo(feet.x,feet.z,p.yaw,'',hit.p.y)){tell('回到步行');return}
   walkTo(feet.x,feet.z);return
  }
  if(p.bike)toggleRide(false);
  if(p.seat)stand();if(held)drop();clear();vel.setScalar(0);p.roll=0;
  feet.copy(camera.position);feet.y-=eye;
  p.lift=null;p.fly=true;p.grounded=false;p.swim=false;player.setEnabled(false);tell('自由飞行 · 空格上升，C 下降')
 }
 function sit(o){
  if(!o||o.occupied||p.fly||o.when&&!o.when(p))return false;
  if(p.bike)toggleRide(false);
  const dine=!!(held?.meal&&o.dineHere);
  const table=dine?o.roomForMeal(p,o,held):null;
  if(dine&&(!table||placement)){
    tell(placement?'请先放稳餐盘':'桌上有东西，换个空位试试');return false
  }
  const read=!!(held?.reading&&o.readHere);
  if(read&&(placement||held.handGuide)){tell('请等书拿稳后再坐下');return false}
  if(held&&!read&&!dine)drop();
  seatExit=feet.clone();p.seat=o;vel.setScalar(0);p.speed=0;
  p.yaw=o.a||0;p.pitch=-.07;player.setEnabled(false);
  clear();
  if(read||dine){
    reading=dine?o.dineHere(p,held,camera,tell,table):o.readHere(p,held,camera,tell);
    p.focus=chooseFocus()
  }else p.focus={label:'起身',kind:'stand'};
  return true
 }
 function stopReading(){
   if(!reading)return;
   reading.exit();reading=null;p.pageHands=null
 }
 function stand(){
   if(!p.seat)return;
   stopReading();
   p.seat=null;feet.copy(seatExit);world.place(feet.toArray());
   horizon=feet.y+eye;vel.setScalar(0);landing=.017;bob=0;p.grounded=true;p.focus=null;
 }
 function toggleRide(force,bay){
  let on=force??!p.bike;
  if(on&&p.bike||!on&&!p.bike)return;
  if(on){
   if(p.bus||p.fly||p.swim||p.seat||p.lift||!p.grounded){tell('先在路面上站稳');return}
   let err=D.cycle.on(p,bay);
   if(err){tell(err);return}
   if(held)drop();
   p.bike=D.cycle;tell('骑行 · W 踩踏，A D 转向，S 或空格刹车，E 响铃')
  }else{p.bike.off(p);p.bike=null;p.roll=0;vel.multiplyScalar(.1);tell('已下车')}
 }
 function charge(){if(reading||(held?.reading||held?.meal)&&['seat','reshelve'].includes(chooseFocus()?.kind)){interact();return}if(held&&!placement&&chargeStart===null)chargeStart=clock}
 const isProp=o=>!!(o.size||o.cylinder||o.hull);
 function pick(o){
  if(held)return;
  p.releasing=null;o.immersed=0;taken=clock;o.mesh.visible=true;o.grasp??=gripFor(o);
  if(D.carried&&o.mesh.parent!==D.carried){
   // Props are defined in world metres. Carry them with the visitor past the
   // originating building's distance cutoff; the physics body takes over on G.
   o.homeGroup=o.mesh.parent;D.carried.add(o.mesh)
  }
  o.body.setEnabled(false);if(o.shadow)o.shadow.visible=false;
  p.recent=o;held=o;o.shot=false;chargeStart=null;tell(o.meal?'端起'+o.meal.name+' · 对准餐厅空座按 E 坐下，G 放下':o.reading?'已拿起'+o.mesh.name+' · 对准空座按 E 阅读，'+(o.reading.periodical?'R 放回架上':'G 放下'):isProp(o)?'已拿起'+(o.name||'物品')+' · G 放下，E 抛出':o.hint||'瞄准篮筐按 E 投篮，或按住鼠标蓄力自由投掷')
 }
 // Sweep the actual prop, including its corners, as the hand approaches a surface.
 const colliderEnabled=o=>o.sleepingActor!==true&&o.handle!==held?.col?.handle;
 const reach=V(),validProp=colliderEnabled;
 function gripLimit(pos,quaternion){
  reach.subVectors(pos,camera.position);
  if(reach.lengthSq()<1e-6)return 1;
  let hit=world.world.castShape(camera.position,quaternion,reach,held.col.shape,.008,1,true,undefined,undefined,world.capsule,world.player,validProp);
  return hit?clamp(hit.time_of_impact-.009,0,1):1
 }
 function tryDrop(reset=false){
  if(!held||reset)return drop(reset);
  if(reading){tell(reading.close());return true}
  if(placement)return true;
  if(!p.swim&&held.reshelve?.(p,camera.position,lookDirection(),tell))return true;
  let o=held,at=o.mesh.position;
  if(gripLimit(at,o.mesh.quaternion)<.985||at.distanceTo(camera.position)<Math.min(.488,o.grasp.position.length()*.841)){
   tell('前面空间太小，退一步再放下');chargeStart=null;return false
  }
  placement=supportPose(o,p,camera,validProp);
  if(!placement)drop();
  return true
 }
 function drop(reset=false,rest=false){
  if(!held)return;
  stopReading();
  let o=held;held=null;chargeStart=null;placement=null;
  if(reset){o.reset();return}
  p.releasing={throwing:false,two:o.grasp.two,elapsed:0,wrists:D.handView?.arms.map(a=>a.active?a.wrist?.clone():null)||[]};
  let pos=o.mesh.position.clone(),dir=lookDirection();
  if(pos.distanceToSquared(camera.position)>3)pos.copy(camera.position).addScaledVector(dir,.7);
  o.dropOrigin=[pos.x,pos.z];o.floor=H(pos.x,pos.z);
  o.body.setEnabled(true);o.body.setRotation(o.mesh.quaternion,true);o.body.setTranslation(pos,true);o.body.setLinvel(rest?V():vel,true);o.body.setAngvel(V(),true);o.last.copy(pos);o.shot=false;
  if(o.shadow)o.shadow.visible=true
 }
 function aimHoop(){
  let dir=lookDirection(),best=0,choice=null;
  for(let h of D.hoops){if(h.enabled===false)continue;
   let d=V(h.x,h.y,h.z).sub(camera.position),l=d.length();if(l>12.5||l<1)continue;
   let dot=d.normalize().dot(dir);if(dot>Math.max(.904,best)){best=dot;choice=h}
  }
  return choice
 }
 function launch(aided=false){
  if(!held||placement||reading)return;
  let o=held,dir=lookDirection().clone(),power=p.charge||0;
  let at=camera.position.clone().addScaledVector(dir,.54);at.y+=.074;
  let hit=world.ray(camera.position,dir,.7,o.col);
  if(hit&&hit.t<.56||gripLimit(at,o.mesh.quaternion)<.985){tell('离墙太近，请往后退一步');chargeStart=null;return}
  drop();p.releasing.throwing=true;o.body.setTranslation(at,true);
  let h=aided&&o.radius&&!isProp(o)&&!o.sport?aimHoop():null;
  if(h){
   let dx=h.x-at.x,dz=h.z-at.z,dy=h.y-at.y;
   let t=clamp(.818+.069*Math.hypot(dx,dz),.885,1.53),n=Math.ceil(t/world.dt);t=n*world.dt;
   let k=o.drag??.086,decay=1/(1+world.dt*k),drift=(1-Math.pow(decay,n))/(1-decay)*world.dt;
   // Each Rapier velocity solve is split into substeps. Linear damping is applied
   // after position integration. Integrate the same sequence in closed form.
   let sub=world.world.numSolverIterations;
   let gravity=9.81*world.dt*(decay*(t-drift)/(1-decay)+t*(sub+1)/(2*sub));
   v.set(dx/drift,(dy+gravity)/drift,dz/drift);
   accountForWind(o,at,v,h,n,world.dt,decay,sub)
  }else{
   let speed=isProp(o)?3.75+4.1*power:5.77+9.18*power;
   v.copy(dir).multiplyScalar(speed);v.y+=isProp(o)?.71:1.36;v.addScaledVector(vel,.87)
  }
  o.body.setLinvel(v,true);o.body.setAngvel({x:Math.cos(p.yaw)*-8.4,y:0,z:Math.sin(p.yaw)*-8.4},true);o.shot=true;
  D.sound?.throwing()
 }
 function chooseFocus(){
  let station=D.shuttle?.focus(p);if(station)return station;
  if(p.game)return {label:p.game.label(),kind:'game'};
  if(p.fly||p.shore||p.bike)return null;
  if(p.swim&&!held){
   const rim=shore(p,world),dir=lookDirection();
   let best=rim?.83:.15,item=null;
   for(let o of D.toys){
    if(!o.immersed||o.enabled===false)continue;
    const t=o.body.translation(),w=v.copy(t).sub(camera.position),r=w.length();
    if(r>1.52)continue;
    const face=w.dot(dir)/Math.max(.001,r)+.3*(.75-r);
    if(face<best)continue;
    let obstacle=world.ray(camera.position,w.normalize(),r-.04,o.col);
    if(!obstacle){best=face;item={kind:'toy',o,label:o.label||'捡回物品'}}
   }
   return item||rim
  }
  if(reading)return {label:reading.hint(),kind:'reading'};
  if(p.seat)return {label:row.hint(),kind:'stand'};

  const eye=camera.position,dir=lookDirection();let best=6,choice=null;
  function check(x,y,z,r,bias,kind,o,label){
   let dx=x-eye.x,dy=y-eye.y,dz=z-eye.z;
   if(Math.abs(dx)>r||Math.abs(dz)>r||Math.abs(dy)>r)return;
   let l=Math.sqrt(dx*dx+dy*dy+dz*dz);if(l>r)return;
   let dot=(dx*dir.x+dy*dir.y+dz*dir.z)/(l||1);
   if(o.inCar){choice={label,kind,o,x,y,z};best=-20;return}
   if(dot<-.15&&l>1.13)return;
   let focus=(kind==='toy'||kind==='act')?smooth(.9936,.99987,dot)*1.48:kind==='seat'?smooth(.97,.999,dot)*1.43:0;
   let score=l+(.94-dot)*1.44+bias-focus;
   if(score>best)return;
   if(l>.78&&kind!=='ride'){
    let h=world.ray(eye,v.set(dx,dy,dz).normalize(),l-.34);
    if(h&&h.col.handle!==o.col?.handle&&h.t<l-(kind==='seat'?.84:.54))return
   }
   choice={label,kind,o,x,y,z};best=score
  }
  if(held){
   if((held.reading||held.meal)&&!p.swim&&!placement&&chargeStart===null){
    const label=held.reshelve?.(p,eye,dir);
    if(label)return {kind:'reshelve',label};
    localFocus();
    for(const s of nearby.seat){
     if((held.meal?!s.dineHere:!s.readHere)||s.occupied||s.when&&!s.when(p))continue;
     const w=v.set(s.x,s.y+.26,s.z).sub(eye),r=w.length();
     if(r>2.33||w.dot(dir)<r*(r>1.88?.975:.921))continue;
     check(s.x,s.y+.26,s.z,2.33,.41,'seat',s,held.meal?'入座 · '+held.meal.name:'坐下阅读'+held.mesh.name)
    }
    if(choice)return choice
   }
   return {label:!isProp(held)&&!held.sport&&aimHoop()?'瞄准投篮':isProp(held)?'抛出 · G 放下':'投出',kind:'release'}
  }
  localFocus();
  for(let o of nearby.door)check(o.center.x,o.center.y,o.center.z,2.92,-.83,'door',o,(o.open?'关闭':'打开')+(o.label||'门'));
  for(let o of nearby.act)if(!o.when||o.when(p))check(...o.pos,o.reach||3.35,-.12,'act',o,typeof o.label==='function'?o.label():o.label);
  for(let t of D.toys){if(t.enabled===false)continue;let b=t.body.translation();check(b.x,b.y,b.z,3.18,-.55,'toy',t,t.label||'拿起篮球')}
  for(let a of nearby.seat)if(!a.occupied&&(!a.when||a.when(p)))check(a.x,a.y+.31,a.z,2.33,.41,'seat',a,a.label||'坐下');
  return choice
 }
 function interact(){
  if(p.bike){p.bike.bell();return}
  if(p.game){p.game.interact(p,tell);return}
  let f=chooseFocus();if(!f)return;
  if(f.kind==='reading'){tell(reading.act());p.focus=chooseFocus();return}
  if(f.kind==='reshelve'){tryDrop();p.focus=chooseFocus();return}
  if(f.kind==='stop'||f.kind==='bus'){D.shuttle.take(p,f);p.focus=chooseFocus();return}
  if(f.kind==='shore'){D.splash(feet.x,feet.z,.85);D.sound?.splash();p.shore={...f,t:0};p.focus=null;return}
  if(f.kind==='door')tell(world.toggle(f.o));
  if(f.kind==='seat')sit(f.o);if(f.kind==='stand')stand();
  if(f.kind==='toy'){if(f.o.kick)f.o.kick(p,tell);else pick(f.o)}if(f.kind==='release')launch(true);
  if(f.kind==='act')tell(f.o.action(p));
  p.focus=chooseFocus()
 }
 function tryJump(){if(p.game?.ride){p.game.seat?.(p,true);return}if(p.bus){D.shuttle.seat(p,true);return}if(p.focus?.kind==='shore'){interact();return}if(p.seat)stand();else if(!p.fly&&!p.bike)takeoff=.155}
 function flyStep(dt){
  let sp=(key('ShiftLeft')||key('ShiftRight')||input.run?78:22)*clamp(1+(camera.position.y-45)*.005,1,2.55);
  let go=Number(key('KeyW'))-Number(key('KeyS'))+input.mz,side=Number(key('KeyD'))-Number(key('KeyA'))+input.mx;
  move.copy(lookDirection()).multiplyScalar(go).addScaledVector(right,side);
  move.y+=Number(key('Space'))-Number(key('KeyC')||key('ControlLeft'))+input.up;
  if(move.lengthSq()>1)move.normalize();
  vel.lerp(move.multiplyScalar(sp),blend(dt,8.7));feet.addScaledVector(vel,dt);
  feet.x=clamp(feet.x,-1085,1555);feet.z=clamp(feet.z,-1715,1030);feet.y=clamp(feet.y,H(feet.x,feet.z)-.86,1080);
  p.speed=vel.length();p.moving=p.speed>.03;walking=bob=landing=0
 }
 function step(dt){
  let cur=player.translation(),k=waterAt(cur.x,cur.z),sole=cur.y-height*.5;
  if(!k&&sole<H(cur.x,cur.z)-1.25){
   let river=waterAt(cur.x,cur.z,false);
   if(river?.type==='river')k=river
  }
  let wave=k&&sole<k.y+.64?waterMotion(k,cur.x,cur.z):k;
  let depth=wave?wave.y-sole:-50;
  if(p.swim&&depth<.78)p.swim=false;
  if(!p.swim&&depth>1.065){
   if(p.bike)toggleRide(false);
   if(held&&!held.floatable)drop();
   p.swim=true;D.splash(cur.x,cur.z,1);D.sound?.splash();stroke.reset()
  }
  let side=Number(key('KeyD'))-Number(key('KeyA'))+input.mx,go=Number(key('KeyW'))-Number(key('KeyS'))+input.mz;
  let run=key('ShiftLeft')||key('ShiftRight')||input.run,speed=p.swim?(run?2.14:1.64):run?5.67:key('KeyX')?1.345:2.344;
  move.copy(forward).multiplyScalar(go).addScaledVector(right,side);
  if(move.lengthSq()>1)move.normalize();
  if(p.bike){
    let drive=p.bike.pedal(dt,go,side,key('Space'),run,feet,p.yaw);
    vel.x=drive.x;vel.z=drive.z;p.yaw=wrap(drive.yaw);p.roll=drive.lean;
  }else{
   let traction=p.swim?4.8:p.grounded?14.2-U.wet.value*3.8:2.038;
   let f=blend(dt,traction);
   const orbit=p.swim?D.hydro?.orbit?.(cur.x,cur.z,k,Math.max(.09,depth-.95),.239):null;
   let vx=p.swim?(wave?.vx||0)+(orbit?.vx||0):0,vz=p.swim?(wave?.vz||0)+(orbit?.vz||0):0;
   vel.x=lerp(vel.x,move.x*speed+vx,f);vel.z=lerp(vel.z,move.z*speed+vz,f)
  }
  if(p.grounded)coyote=.11;else coyote-=dt;
  if(p.swim){
   const sub=key('KeyC')||key('ControlLeft')||input.up<-.6;
   dive=lerp(dive,Number(sub),blend(dt,sub?3.7:4.96));
   let target=(held?.sport==='kickboard'?1.298:1.395)-Number(key('Space'))*.37+.48*dive;
   vel.y=clamp(vel.y*Math.exp(-dt*5)+((depth-target)*28+4.4*(wave?.vy||0))*dt,-2.18,2.55);
   if(takeoff>0&&depth<1.41){vel.y=3.54;takeoff=0}
   stroke.step(dt,cur.x,cur.z,depth,vel,wave,p.yaw,dive,move.lengthSq()>.001,!!held)
  }else if(takeoff>0&&coyote>0&&!p.bike){
   vel.y=4.31;coyote=takeoff=0;p.grounded=false;D.sound?.step(D.surface(cur.x,cur.z,1),.64)
  }else{vel.y=Math.max(-34,vel.y-9.81*dt);if(p.grounded){let planar=Math.hypot(vel.x,vel.z);vel.y=p.bike&&planar<1.1?-Math.min(1.04,.029+.84*planar):Math.min(-1.04,vel.y)}}
  if(!p.swim)dive=lerp(dive,0,blend(dt,6.1));
  takeoff=Math.max(0,takeoff-dt);
  p.guide?.(p,dt,go,side,run);
  v.copy(vel).multiplyScalar(dt);
  if(p.grounded&&!p.bike&&!p.swim&&!p.guide&&vel.y<=0)D.escalate?.(p,v,dt);
  ctrl.computeColliderMovement(capsule,v,undefined,undefined,colliderEnabled);
  let dv=ctrl.computedMovement(),grounded=ctrl.computedGrounded();
  // At the exact door threshold Rapier can exhaust its solver on repeated
  // zero-time floor/door contacts. Recompute just the departing movement.
  if(dv.x*dv.x+dv.z*dv.z<.00000004&&v.x*v.x+v.z*v.z>.000001&&ctrl.numComputedCollisions()>=20){
   let departing=new Set();
   for(let j=0;j<ctrl.numComputedCollisions();j++){
    let c=ctrl.computedCollision(j),n=c?.normal1;
    if(!c?.collider||c.toi>.00031||Math.abs(n.y)>.13)continue;
    if(n.x*v.x+n.z*v.z>.00022&&c.collider.parent()?.isKinematic())departing.add(c.collider.handle)
   }
   if(departing.size){
    ctrl.computeColliderMovement(capsule,v,undefined,undefined,o=>colliderEnabled(o)&&!departing.has(o.handle));
    dv=ctrl.computedMovement();grounded=ctrl.computedGrounded()
   }
  }
  if(grounded&&vel.y<0){
   if(!p.grounded&&vel.y<-2.5){landing=clamp(-vel.y*.016,.031,.113);D.sound?.step(D.surface(cur.x,cur.z,1),1.12)}
   vel.y=0
  }else if(vel.y>0&&dv.y<vel.y*dt*.13)vel.y=0;
  let length=Math.hypot(dv.x,dv.z);p.speed=length/dt;
  p.grounded=grounded;p.moving=length>.0007||!grounded;
  if(p.bike&&p.speed<Math.hypot(vel.x,vel.z)*.59)p.bike.halt(p.speed);
  if(grounded&&p.speed>.35&&!p.bike&&!p.swim){
   walking+=length*PI/(run?1.109:.681);
   if(walking-lastStep>PI){lastStep=walking;D.sound?.step(D.surface(cur.x,cur.z,1),run?.9:.62)}
  }
  bob=lerp(bob,grounded&&!p.bike?clamp(p.speed*.46,0,1):0,blend(dt,12));
  landing=lerp(landing,0,blend(dt,12));
  v.set(cur.x+dv.x,cur.y+dv.y,cur.z+dv.z);
  let newY=v.y-height*.5;
  if(grounded&&Math.abs(newY-feet.y)<.38)ySmooth+=clamp(feet.y-newY,-.32,.32);
  ySmooth*=Math.exp(-dt*17);
  feet.set(v.x,newY,v.z);player.setNextKinematicTranslation(v);
  if(v.y<-16||v.x< -1100||v.x>1565||v.z< -1740||v.z>1040){warp(D.spawns[0]);tell('已回到一号桥')}
 }
 function view(dt){
  // As the neck flexes, the pupils travel forward on a short arc.
  const nod=smooth(.57,1.56,-p.pitch);
  if(p.seat){
   let s=p.seat;
   v.set(s.x+.065*Math.sin(s.a)+.104*nod*Math.sin(p.yaw),s.y+.786-.074*nod,s.z-.065*Math.cos(s.a)-.104*nod*Math.cos(p.yaw));
   row.pose(v);camera.position.lerp(v,blend(dt,8.1))
  }else{
   horizon=feet.y+eye-.98*dive+(p.fly?0:p.bike?.111:ySmooth+Math.sin(walking*2)*.017*bob-landing+(p.swim?stroke.bob:0));
   camera.position.set(feet.x,horizon,feet.z).addScaledVector(right,.019*bob*Math.cos(walking));
   if(nod>0&&!p.fly&&!p.bike&&!p.swim&&!p.bus&&!p.guide&&!p.game?.ride){
    camera.position.addScaledVector(forward,.147*nod);
    camera.position.y-=.097*nod
   }
  }
  camera.rotation.set(p.pitch,-p.yaw,p.roll+.0018*bob*Math.sin(walking),'YXZ');
  if(p.seat&&reading)reading.adjustView?.(camera,v,dt);
  let f=lerp(camera.fov,(p.fov+Math.min(5.2,Math.max(0,p.speed-3)*.62))/p.zoom,blend(dt,10));
  if(Math.abs(f-camera.fov)>.001){camera.fov=f;camera.updateProjectionMatrix()}
  camera.updateMatrixWorld();if(p.bike)p.bike.view(feet,p.yaw,camera);
  if(p.bus)D.shuttle.cameraView(p,camera);
  p.game?.view(camera,dt);
  if(reading&&held){if(reading.move(dt))stand();return}
  if(placement&&held){
   let placed=lowerProp(p,held,placement,dt,camera,validProp);
   if(placed===1)drop(false,true);
   else if(placed===-1){placement=null;tell('请靠近桌面再放下')}
   if(placed!==-1)return
  }
  if(held){
   let board=p.swim&&held.sport==='kickboard';
   const pose=held.grasp,tension=p.charge||0,lift=1-smooth(.012,.246,clock-taken);
   const pos=pose.position.clone();
   pos.y-=tension*.108+lift*.135;
   if(p.swim&&pose.kind==='weight'){pos.y-=.044;pos.z-=.032}
   pos.z+=tension*.088+lift*.046;
   pos.x+=tension*(pose.two?.04:.061);
   pos.applyQuaternion(camera.quaternion).add(camera.position);
   if(board){
    pos.copy(camera.position).addScaledVector(forward,.565);
    pos.y=(waterAt(pos.x,pos.z,false)?.y??pos.y-.328)+.035
   }
   if(held.meal){
    const t=clamp(-p.pitch/.961,0,1);
    pos.copy(camera.position).addScaledVector(forward,.42-.108*t+lift*.051-tension*.093);
    pos.y-=.352+.155*t+.082*lift-.095*tension;
   }
   held.mesh.position.copy(pos);
   let grip=board?new T.Quaternion().setFromAxisAngle(V(0,1,0),-p.yaw+PI):isProp(held)?camera.quaternion.clone().multiply(pose.tilt):camera.quaternion;
   if(!board&&(pose.kind==='tray'||pose.kind==='handle')){
    const level=held.meal?clamp(p.pitch*.022,-.018,.011):clamp(p.pitch*.174,-.159,.092);
    grip.setFromEuler(new T.Euler(level,-p.yaw,0,'YXZ')).multiply(pose.tilt);
   }
   held.mesh.quaternion.slerp(grip,blend(dt,10.6));
   held.mesh.rotateZ(bob*.003*Math.sin(walking));
   let fraction=gripLimit(pos,held.mesh.quaternion);
   if(fraction<1)held.mesh.position.lerp(camera.position,1-Math.max(.38,fraction))
  }
 }
 function tick(dt){
  clock+=dt;
  if(p.releasing&&(p.releasing.elapsed+=dt)>.326)p.releasing=null;
  const sliding=reading?false:row.step(dt);
  if(key('ArrowLeft')||key('ArrowRight')||key('ArrowUp')||key('ArrowDown')||input.turn)
   rotate(((sliding?0:Number(key('ArrowRight'))-Number(key('ArrowLeft')))+input.turn)*dt*1.67,(Number(key('ArrowUp'))-Number(key('ArrowDown')))*dt*1.24);
  forward.set(Math.sin(p.yaw),0,-Math.cos(p.yaw));right.set(Math.cos(p.yaw),0,Math.sin(p.yaw));
  if(p.seat&&(p.seat.when&&!p.seat.when(p)||key('KeyW')||key('KeyS')||key('KeyA')||key('KeyD')||Math.abs(input.mx)+Math.abs(input.mz)>.21))stand();
  lag=Math.min(lag+dt,.1167);
  while(lag>=world.dt){
   for(let lift of D.lifts)lift.step(world.dt,p);
   D.shuttle?.step(world.dt,p);
   D.walkers?.step(world.dt,p);
   world.advanceDoors(world.dt);p.game?.tick(p,world.dt,tell);
   if(p.bus||p.game?.ride){vel.setScalar(0);ySmooth=bob=landing=0}
   else if(p.lift&&!p.fly){
    vel.setScalar(0);feet.y=p.lift.y+.038;p.speed=0;p.grounded=true;p.moving=false;ySmooth=bob=landing=0;
    player.setNextKinematicTranslation({x:feet.x,y:feet.y+height*.5,z:feet.z})
   }else if(p.shore)rise(p,player,height,world.dt);
   else if(p.fly)flyStep(world.dt);
   else if(!p.seat)step(world.dt);
   world.world.step();world.simulateProps(world.dt,held,tell);lag-=world.dt
  }
  world.sync(held);view(dt);p.focus=chooseFocus()
 }
 return p
}

