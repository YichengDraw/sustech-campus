import R from '@dimforge/rapier3d-compat';
import {D,V,$,signal as U} from '../../src/base.js';
import {closestRoad} from '../../src/streets.js';
import {waterAt} from '../../src/terrain.js';
import {exposedSpeed} from '../../src/airflow.js';
import {makeChassis,HEIGHT} from './chassis.js';
import {findRoad,exitPose,allowTraffic} from './road.js';
import {motorCamera} from './camera.js';
import {vehicle} from './vehicle.js';
import {cockpit} from './dash.js';
import {carAudio} from './sound.js';

const keys={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'};
const pedal=new Set(['KeyW','KeyS','KeyA','KeyD','Space','KeyQ']);
const action=new Set(['KeyR','KeyC','KeyE','KeyG','KeyB','KeyX','Slash']);
const stopped={x:0,y:0,z:0};
let session=null;
export function leaveMotor(){
  if(session)session.discard()
}
export function parkedMotor(){return session?.nearby()}
export function driveMotor(api){
  if(session?.active())return;
  if(parkedMotor()){session.enter();return}
  leaveMotor();
  const {player:p,ui,camera}=api;
  const start=findRoad(p,p.feet.x,p.feet.z,p.yaw);
  if(!start){ui.tell('这段道路暂时有车，请稍后再试');return}
  ui.walks?.exit(true);ui.map.routes.cancel();
  if(p.game||p.bus||p.fly||p.bike||p.seat||p.guide||p.swim||p.held||p.shore||p.lift)api.jump(0);
  const materialAt=({x,y,z})=>Math.abs(D.surface(x,z)-y)<.39?D.surface(x,z,1):'asphalt';
  const sh=D.shuttle,q=makeChassis(p.world.world,start,materialAt);
  const focus=sh.focus,prev={};
  let parked=false,disposed=false,control,panel,sound,lastRoad=0,tickExit=0,splash=0;
  let stable=0,timer=0,controller;
  const pressed=new Set();
  const restoreTraffic=allowTraffic(sh,q,p,()=>parked);
  const before={fov:p.fov,zoom:p.zoom};
  const view=motorCamera(p,q,camera);
  const car=vehicle(api,q,view);
  const game={ride:true,name:'自由驾驶',label:()=>q.speed>.19?'停车下车':'下车',
    interact:requestExit,exit:(_,quiet=false)=>{if(quiet)discard();else requestExit()},
    tick,view:adjust,seat:()=>{}};
  const boarding={kind:'act',label:'回到驾驶位',o:{action:()=>{enter()}}};
  q.road=start.name;
  const user={q,car,view,game,enter,discard,nearby,reset,active:()=>p.game===game};
  session=user;
  function nearby(){
    return parked&&!disposed&&!p.fly&&!p.bus&&!p.game&&!p.bike&&!p.held&&!p.seat&&!p.lift&&!p.guide&&!p.shore&&!p.swim&&p.feet.distanceToSquared(q.pos)<=3.41**2
  }
  function topic(person){
    if(person===p&&nearby()){
      const fwd=p.lookDirection(),v=prev.direction??=V();
      v.copy(q.pos).sub(p.feet);v.y+=.652-p.eye;
      if(v.normalize().dot(fwd)>.14)return boarding
    }
    return focus(person)
  }
  function position(){
    p.feet.copy(q.pos);p.feet.y-=HEIGHT-.074;
    p.speed=q.speed;p.moving=q.speed>.052;p.grounded=false;
  }
  function enter(){
    if(disposed||p.game)return;
    parked=false;tickExit=splash=stable=0;
    if(sh.focus===topic)sh.focus=focus;
    q.body.setBodyType(R.RigidBodyType.Dynamic,true);q.body.wakeUp();
    q.read();q.pendingExit=false;
    p.clear();
    // A disabled KCC can remain in a stale broad-phase pair at its last
    // location. Suppress physical contacts as well, only while seated.
    prev.groups=p.world.capsule.collisionGroups();
    p.world.capsule.setCollisionGroups(0);
    p.world.player.setEnabled(false);p.game=game;
    p.vel.setScalar(0);p.swim=false;p.focus=null;
    Object.assign(prev,{clear:p.clear,fov:before.fov,zoom:before.zoom});
    controller=new AbortController();
    const listen={capture:true,signal:controller.signal};
    panel=cockpit(q,view,act,hold,controller.signal);
    sound=carAudio(q,view);p.clear=()=>{prev.clear();release()};
    for(const type of ['keyup','keydown'])window.addEventListener(type,key,listen);
    window.addEventListener('blur',release,listen);
    document.addEventListener('visibilitychange',release,listen);
    $('notice').hidden=true;
    position();view.set(false);p.view(0);panel.show();p.activity?.()
  }
  function release(){
    pressed.clear();q.brakeOnly();view.behind(false);panel?.clear()
  }
  function restore(){
    if(p.game!==game)return;
    controller.abort();p.clear=prev.clear;p.clear();
    panel.dispose();sound.dispose();panel=sound=null;
    p.game=null;p.speed=0;p.moving=false;p.roll=0;
    p.fov=prev.fov;p.zoom=prev.zoom;
    p.world.capsule.setCollisionGroups(prev.groups);
    p.world.player.setEnabled(true);
    camera.fov=p.fov;camera.updateProjectionMatrix();
  }
  function discard(){
    if(disposed)return;
    disposed=true;restore();
    if(sh.focus===topic)sh.focus=focus;
    restoreTraffic();
    const i=D.updates.indexOf(visual);if(i>=0)D.updates.splice(i,1);
    car.dispose();q.release();
    session=null;
    if(__DEV__)delete api.motor
  }
  function requestExit(){
    if(disposed||parked)return;
    panel.help(false);q.read();
    if(q.speed>.21||Math.abs(q.vel.y)>.36){
      release();q.pendingExit=true;stable=0;tickExit=0;return
    }
    if(q.tilt<.649||q.contacts<2){hint('先按 R 复位',2.36);return}
    const ground=exitPose(p,q);
    if(!ground){hint('车门旁没有空位',2.71);return}
    release();restore();parked=true;q.pendingExit=false;
    q.body.setLinvel(stopped,true);q.body.setAngvel(stopped,true);
    q.body.resetForces(false);q.body.resetTorques(false);
    q.body.setBodyType(R.RigidBodyType.Fixed,true);q.read();
    sh.focus=topic;
    p.warp(ground);p.focus=p.chooseFocus();p.view(0);
    ui.immersive(false);ui.repaint();
    ui.tell('已停车，靠近车门按 E 回到驾驶位')
  }
  function hint(msg,time=1.85){q.tip=msg;timer=time}
  function reset(){
    q.read();
    const loc=findRoad(p,q.pos.x,q.pos.z,q.heading,q.body,false);
    if(!loc){hint('附近暂时没有空位');return}
    release();q.pendingExit=false;stable=tickExit=splash=0;
    q.reset(loc);
    q.road=loc.name;q.tip=null;lastRoad=0;
    position();view.set(view.inside());p.view(0);car.pose();
    ui.tell('已回到'+loc.name)
  }
  function act(code){
    if(ui.paused||disposed||parked)return;
    p.activity?.();
    if(code==='Slash'){release();panel.help();return}
    if(code==='KeyG'||code==='KeyE'){requestExit();return}
    if(code==='KeyB'){hint('下车后可以骑车');return}
    panel.help(false);
    if(code==='KeyR')reset();
    if(code==='KeyC'){view.flip();p.view(0)}
    if(code==='KeyX')q.cycleWiper();
    panel.show()
  }
  function hold(code,down){
    if(parked||disposed)return;
    if(down){
      if(panel.open)panel.help(false);
      if(code==='KeyW'||code==='KeyS')q.pendingExit=false;
      pressed.add(code)
    }else pressed.delete(code);
    const minus=k=>Number(pressed.has(k)||pressed.has(Object.keys(keys).find(t=>keys[t]===k)));
    q.input.turn=minus('KeyD')-minus('KeyA');
    q.input.throttle=minus('KeyW');q.input.brake=minus('KeyS');
    q.input.hold=pressed.has('Space');
    view.behind(pressed.has('KeyQ'));
    const k=keys[code]||code;
    panel.mark(k,!!minus(k));
    p.activity?.()
  }
  function key(e){
    if(disposed||parked)return;
    if(e.code==='Escape'&&panel.open&&!ui.paused&&!ui.panel){e.stopImmediatePropagation();panel.help(false);return}
    const down=e.type==='keydown',code=keys[e.code]||e.code;
    if(!down&&pressed.has(e.code))hold(e.code,false);
    if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||ui.paused||e.target?.tagName==='INPUT')return;
    if(!pedal.has(code)&&!action.has(code))return;
    if(code==='Space'&&e.target?.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!down||e.repeat)return;
    if(action.has(code))act(code);else hold(e.code,true)
  }
  function tick(_,dt){
    const wind=U.windDir.value;
    q.wind.set(wind.x,0,wind.y).multiplyScalar(exposedSpeed(q,q.pos.x,q.pos.y+.57,q.pos.z));
    q.step(dt,U.wet.value);position();
    if(timer>0&&(timer-=dt)<=0)q.tip=null;
    const water=waterAt(q.pos.x,q.pos.z);
    if(water&&q.pos.y<water.y+.161)splash+=dt;
    else splash=0;
    if(splash>.42||q.pos.y< -9||q.pos.x< -1060||q.pos.x>1530||q.pos.z< -1650||q.pos.z>1003){
      reset();return
    }
    if(q.pendingExit){
      stable=q.speed<.149&&Math.abs(q.vel.y)<.23?stable+dt:0;
      tickExit+=dt;
      if(stable>.16){q.pendingExit=false;requestExit()}
      else if(tickExit>7){q.pendingExit=false;hint('先按 R 复位')}
    }
  }
  function adjust(cam,dt){
    view.adjust(cam,dt);position();car.pose()
  }
  function visual(dt,t,cam,night){
    if(parked){
      if(p.bus||p.fly||p.game||p.feet.distanceToSquared(q.pos)>26**2){discard();return}
    }else if(t>lastRoad+.32){
      const target=closestRoad(q.pos.x,q.pos.z);
      q.road=target?.d<14&&target?.road?.name||'校园道路';
      lastRoad=t
    }
    car.update(t,night,cam,parked);
    if(!parked){sound.update(t);panel.show()}
  }
  D.updates.push(visual);if(__DEV__)api.motor=user;
  enter()
}

