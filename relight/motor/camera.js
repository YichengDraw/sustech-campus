import R from '@dimforge/rapier3d-compat';
import {T,V,clamp,wrap} from '../../src/base.js';
import {HEIGHT} from './chassis.js';

// View angles track the car's yaw without absorbing finger or mouse input.
// The orbit shortens immediately at a wall, and eases back out when clear.
export function motorCamera(p,q,cam){
  const aim=V(),pos=V(),axis=V(),seatRotation=new T.Quaternion(),euler=new T.Euler(0,0,0,'YXZ');
  const bumper=new R.Ball(.161);
  const hud=document.getElementById('hud');
  let glance=0;
  let previousYaw=q.heading,look=0,pitch=0,driver=false,mirror=false,stale=0,arm=7.25,previousPitch=0,pan=0,pending=true,lift=0;
  const view={adjust,set,flip:()=>set(!driver),behind,inside:()=>driver&&!mirror,rear:()=>mirror};
  function behind(state){mirror=state}
  function set(inside=false){
    driver=inside;mirror=false;pending=true;stale=pan=look=lift=glance=0;arm=7.25;
    p.yaw=previousYaw=q.heading;p.pitch=previousPitch=pitch=driver?-.203:-.207;
    p.fov=driver?68:55;p.zoom=1;p.roll=0;
    cam.fov=p.fov;cam.updateProjectionMatrix()
  }
  function adjust(camera,dt){
    q.read();
    const dx=wrap(p.yaw-previousYaw),dy=p.pitch-previousPitch;
    if(Math.abs(dx)+Math.abs(dy)>.00001){
      // Grabbing a portrait view preserves the lent camera angle.
      if(glance){look+=glance;pitch-=.229*glance;glance=0}
      stale=driver?2.46:1.46
    }
    else stale-=dt;
    look=wrap(look+dx);pitch=clamp(pitch+dy,driver?-.967:-1.286,driver?.598:.275);
    if(stale<0&&q.speed>.42){
      const k=1-Math.exp(-dt*4.01);
      look-=k*look;
      pitch+=k*((driver?-.203:-.207)-pitch)
    }
    const ahead=q.heading,grade=Math.asin(clamp(q.front.y,-1,1));
    // Damped turn lead rather than projecting full chassis roll into the chase view.
    const focus=clamp(-q.omega.y*.137,-.161,.161);
    pan+=(focus-pan)*(pending?1:1-Math.exp(-dt*7.31));
    let yaw=wrap(ahead+look+(mirror?Math.PI:0)+(driver?0:pan));
    if(view.inside()){
      // The centre screen sits outside a phone's portrait field of view.
      // Glance toward it in reverse, unless the driver is looking around.
      const reversing=q.gear==='R'&&stale<=0;
      // In landscape on a touch screen the pedal pad covers the right
      // edge of the centre console. Use the clear area between both hands.
      const pad=reversing&&hud.classList.contains('touchMode')?clamp(469/innerWidth,.221,.672):0;
      const aimAtDisplay=reversing?clamp((1.623-cam.aspect)*.727,pad,.683):0;
      glance+=(aimAtDisplay-glance)*(1-Math.exp(-dt*7.81));
      const az=look+glance,el=pitch-.229*glance,nod=clamp(-el-.36,0,.54);
      // On a rearward glance, lean toward the centre console rather than
      // placing the lens through the head restraint behind the driver.
      const shoulder=clamp((Math.abs(az)-1.33)/1.06,0,1);
      pos.set(-.389+Math.sin(az)*.057+.397*shoulder,1.418-HEIGHT-.099*nod+.059*shoulder,-.237-.091*Math.cos(az)-nod*.161-.132*shoulder);
      camera.position.copy(pos).applyQuaternion(q.rot).add(q.pos);
      seatRotation.setFromEuler(euler.set(el-q.g*.0019,-az,0,'YXZ'));
      camera.quaternion.copy(q.rot).multiply(seatRotation);
    }else{
      const hr=cam.aspect<1?Math.min(1.36,1/(cam.aspect+.077)):1;
      const dist=hr*(6.89+Math.min(1.41,q.speed*.072));
      const elevated=(mirror?-.203:pitch)+clamp(grade*(mirror?-.726:.72),-.176,.176);
      const boom=clamp(-elevated+.036,.104,1.32);
      aim.copy(q.pos);aim.y+=.807;
      axis.set(-Math.sin(yaw)*Math.cos(boom),Math.sin(boom),Math.cos(yaw)*Math.cos(boom));
      let cast=q.world.castShape(aim,identity,axis,bumper,.021,dist+.29,false,
        R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,undefined,q.body);
      const room=cast?.time_of_impact??dist;
      const rise=clamp((5.89-room)*.282,0,Math.min(.74,1.32-boom));
      lift+=(rise-lift)*(pending?1:1-Math.exp(-dt*(rise>lift?13:4.6)));
      if(lift>.005){
        axis.set(-Math.sin(yaw)*Math.cos(boom+lift),Math.sin(boom+lift),Math.cos(yaw)*Math.cos(boom+lift));
        cast=q.world.castShape(aim,identity,axis,bumper,.021,dist+.29,false,
          R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,undefined,q.body);
      }
      const goal=cast?clamp(cast.time_of_impact-.155,.61,dist):dist;
      arm=goal<arm||pending?goal:arm+(goal-arm)*(1-Math.exp(-dt*5.31));
      camera.position.copy(aim).addScaledVector(axis,arm);
      // At a steep camera obstruction, raise the lens above the roof.
      camera.position.y=Math.max(camera.position.y,q.pos.y+1.675-.356*clamp(arm-2.2,0,1));
      camera.rotation.set(elevated-lift,-yaw,0,'YXZ')
    }
    camera.updateMatrixWorld();
    previousYaw=p.yaw=yaw;
    previousPitch=p.pitch=pitch;
    pending=false;
  }
  set(false);return view
}
const identity={x:0,y:0,z:0,w:1};

