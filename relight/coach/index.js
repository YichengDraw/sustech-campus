import {D, $, V, signal as U, smooth, wrap, lerp} from '../../src/base.js';
import {runService} from './drive.js';
import {buildCab} from './cabin.js';
import {dashboard} from './hud.js';
import {driveline} from './audio.js';
import {coachMenu} from './entry.js';
import {makeChassis} from '../motor/chassis.js';
import {parkingPose,findRoad,exitPose,allowTraffic} from '../motor/road.js';
import {driveMotor,leaveMotor,parkedMotor} from '../motor/index.js';

const modeKeys=new Set(['KeyC','KeyG','KeyR','KeyE','Slash']);
const pedalKeys=new Set(['KeyW','ArrowUp','KeyS','ArrowDown','Space','KeyA','ArrowLeft','KeyD','ArrowRight']);

export function installCoach(api,arg){
  if(!api.D.shuttle)return;
  if(__DEV__)api.motorTools={makeChassis,parkingPose,findRoad,exitPose,allowTraffic};
  coachMenu(api,(line,resume)=>line==='car'?driveMotor(api):startCoach(api,line,resume),parkedMotor);
  const driver=arg.get('driver');
  if(['waterLab','ride','compare','frame'].some(k=>arg.has(k)))return;
  if(driver==='car')driveMotor(api);
  else if(driver==='1'||driver==='2')startCoach(api,+driver)
}

export function startCoach(api,line,resume=false){
  leaveMotor();
  const {player:p,ui,camera}=api, sh=D.shuttle;
  if(p.bus?.driverStep)return;
  const path=sh.paths.find(r=>r.line===line),origin=path.stops.find(s=>s.name==='一号门');
  const dist=b=>Math.min(Math.abs(b.s-origin.s),path.L-Math.abs(b.s-origin.s));
  const bus=resume?p.bus:sh.fleet.filter(b=>b.path===path).sort((a,b)=>dist(a)-dist(b))[0];
  if(!bus||bus.line!==line)return;
  ui.walks?.exit(true);
  ui.map.routes.cancel();
  if(!resume&&(p.bus||p.fly||p.seat||p.held||p.bike||p.game||p.guide||p.shore||p.swim||p.lift))api.jump(0);
  const save={fov:p.fov,zoom:p.zoom,clear:p.clear};
  const original={cameraView:sh.cameraView,seat:sh.seat,release:sh.release,skip:sh.skip,take:sh.take,focus:sh.focus};
  const control=new AbortController(),signal=control.signal;
  const pressed=new Set();
  let glancing=false,ended=false;
  if(resume){
    p.clear();bus.seat=0;bus.leaveIn=-1;bus.request=false;
  }else sh.board(p,bus,origin);
  if(p.bus!==bus)return;
  $('notice').hidden=true;
  const q=runService(bus,sh.at,()=>U.wet.value,open=>D.sound?.bus(open,bus.model.root.position),resume);
  const sound=driveline(q),cab=buildCab(q,api);
  const panel=dashboard(q,act,hold,signal);
  const front=V();
  const interaction={kind:'bus',label:'操作车门'};
  Object.assign(sh,{
    cameraView,seat(_p,toggle){centre(toggle)},focus:()=>interaction,take:()=>act('KeyE'),
    skip(){act('KeyG');return true},
    release(person,quiet){
      const inside=bus.seat===0;
      finish();original.release(person,quiet);
      // Flight inherits the camera position. Leave the moving roof below it.
      if(inside&&quiet)camera.position.y=Math.max(camera.position.y,bus.y+4.45)
    }
  });
  p.clear=()=>{save.clear();reset()};
  function reset(){
    pressed.clear();glancing=false;q.clear(true);panel.rest()
  }
  function centre(change=false){
    if(change)bus.seat=bus.seat===4?0:4;
    glancing=false;p.zoom=1;p.roll=0;p.yaw=bus.yaw;
    p.pitch=bus.seat===4?-.153:-.174;
    p.fov=bus.seat===4?60:68;
    camera.fov=p.fov;camera.updateProjectionMatrix();p.view(0);
  }
  function act(code){
    if(ended||ui.paused)return;
    p.activity?.();
    switch(code){
      case 'KeyE':q.doors();break;
      case 'KeyG':handover();return;
      case 'KeyR':centre();break;
      case 'KeyC':centre(true);break;
      case 'Slash':panel.help();reset();break;
    }
    panel.show();
  }
  function hold(code,down){
    if(ended)return;
    if(down)pressed.add(code);else pressed.delete(code);
    q.go=pressed.has('KeyW')||pressed.has('ArrowUp')||pressed.has('go');
    q.slow=pressed.has('KeyS')||pressed.has('ArrowDown')||pressed.has('slow');
    q.hard=pressed.has('Space')||pressed.has('hard');
    if(down&&q.go&&q.wantsOpen)q.hint('请先关门',1.48);
    p.activity?.();
  }
  function key(ev){
    if(ended)return;
    if(ev.code==='Escape'&&panel.open&&!ui.paused&&!ui.panel){ev.stopImmediatePropagation();panel.help(false);return}
    const down=ev.type==='keydown';
    if(!down&&pressed.has(ev.code))hold(ev.code,false);
    if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.isComposing||ui.paused||ev.target?.tagName==='INPUT')return;
    if(!pedalKeys.has(ev.code)&&!modeKeys.has(ev.code))return;
    if(ev.code==='Space'&&!bus.speed&&ev.target?.tagName==='BUTTON'&&ev.target.matches(':focus-visible'))return;
    ev.preventDefault();ev.stopImmediatePropagation();
    if(!down||ev.repeat)return;
    if(modeKeys.has(ev.code))act(ev.code);
    else hold(ev.code,true);
  }
  function cameraView(person,cam){
    if(bus.seat===4)return original.cameraView(person,cam);
    const car=bus.model.car;
    car.updateWorldMatrix(true,false);
    const nod=smooth(.53,1.58,-person.pitch);
    const side=wrap(person.yaw-bus.yaw),reach=.078+nod*.076;
    cam.position.set(-.614+Math.sin(side)*reach,1.917-nod*.068,-3.015-Math.cos(side)*reach)
      .applyMatrix4(car.matrixWorld);
    cam.rotation.set(person.pitch+bus.grade-.00315*bus.accel,-person.yaw,
      bus.lean-.0074*bus.curve*bus.speed*bus.speed,'YXZ');
    cam.updateMatrixWorld()
  }
  function step(dt,gap){
    q.step(dt,gap);
    const a=pressed.has('KeyA')||pressed.has('ArrowLeft');
    const d=pressed.has('KeyD')||pressed.has('ArrowRight');
    if(a||d||glancing){
      const goal=a===d?0:a?-1.04:1.32;
      const yaw=wrap(p.yaw-bus.yaw);
      p.yaw=wrap(bus.yaw+lerp(yaw,goal,1-Math.exp(-dt*8.94)));
      glancing=a||d||Math.abs(yaw)>.004;
    }
  }
  function visual(dt,t,cam,night){
    // In the darker cab retain the native dipped pattern and occlusion,
    // matching our own sprung-body source even while passing another coach.
    const lamps=D.exterior?.uniforms;
    if(bus.seat===0&&night>.02&&lamps?.dipSize.value){
      const a=lamps.dipOrigin.value,{car,root}=bus.model;
      front.set(0,.666,-4.43).applyQuaternion(car.quaternion).add(car.position).applyQuaternion(root.quaternion).add(root.position);
      for(let i=0;i<lamps.dipSize.value*4;i+=4){
        const x=a[i]-front.x,z=a[i+2]-front.z;
        if(x*x+z*z<.001){a[i+3]*=1+4.67*night;break}
      }
    }
    cab.update(dt,t,cam,night);
    sound.update(t);panel.show()
  }
  function finish(){
    if(ended)return;
    ended=true;control.abort();q.returnControl();delete bus.driverStep;
    Object.assign(sh,original);
    const i=D.updates.indexOf(visual);if(i>=0)D.updates.splice(i,1);
    delete api.coach;
    sound.dispose();cab.dispose();panel.dispose();
    p.clear=save.clear;
    p.clear();p.fov=save.fov;p.zoom=save.zoom;
    camera.fov=p.fov;camera.updateProjectionMatrix();
    bus.seat=0;
    $('notice').hidden=true;
  }
  function handover(){
    finish();sh.seat(p);p.focus=sh.focus(p);p.view(0);
    ui.immersive(false);ui.repaint();
    ui.tell(bus.dwell>0?'已回到乘客席，按 E 下车':'已回到乘客席，按 E 预约下车')
  }
  const listen={capture:true,signal};
  window.addEventListener('keydown',key,listen);
  window.addEventListener('keyup',key,listen);
  window.addEventListener('blur',reset,listen);
  document.addEventListener('visibilitychange',reset,listen);
  if(__DEV__)api.coach=q;
  bus.driverStep=step;D.updates.push(visual);
  centre();panel.show();
}
