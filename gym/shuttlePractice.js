import * as T from 'three';
import {D} from '../src/base.js';
import {V,clamp,feed,Shuttle,ballR,corkArm} from './shuttleFlight.js';
import {Stroke,roll,frame as emptyPose} from './shuttleStroke.js';
import {frame,grade} from './frame.js';
import {materials,equipment} from './shuttleMesh.js';

const COUNT=8,HOME=-4.6;
const start=V(5.61,1.431,.047);
const series=[[.014,.019,0],[-.062,.073,1],[.074,-.041,.625],[.005,.132,2.15],
 [-.097,-.061,1.373],[.118,.047,1.665],[.022,.119,2.72],[-.056,.008,.353]];
const localAxis=V(0,1,0);
const smooth=v=>Math.round(3.6*v);
export function servePlan(pos,turn){
 const [z,h,change]=series[turn%COUNT];
 const target=V(clamp(pos.x,-5.62,-3.14)+.437,1.694+h,clamp(pos.z,-2.449,2.227)+.275+z);
 // Vary the feed velocity and launcher elevation to account for the player's
 // position at release. Later movement has to come from the player.
 const d=Math.hypot(start.x-target.x,start.z-target.z);
 const speed=33.42*Math.exp((d-9.658)/4.57)+change;
 let shot=feed(start,target,speed);
 if(!shot.velocity)shot=feed(start,target,speed*1.104);
 if(!shot.velocity)shot=feed(start,V(-4.163,1.694,.275),33.42);
 return shot;
}
export function training(k){
 const mode=k.mode;
 materials(k);
 const run=frame(k),f=frame(k,run.p(3.95,16.36),run.a+Math.PI),h=grade+.0116;
 const base=V(f.origin[0],k.ground+h,f.origin[1]),q=new T.Quaternion().setFromAxisAngle(localAxis,f.a);
 const origin=(point,out)=>out.copy(point).applyQuaternion(q).add(base);
 const sound=V(),pose=emptyPose(),flash={p:V(),q:new T.Quaternion()};
 const body={p:V(),yaw:0,pitch:0};
 const root=new T.Group();
 root.name='润杨体育馆 · 十号场羽球练习';root.visible=false;
 root.position.copy(base);root.position.y=h;root.quaternion.copy(q);
 const hall=mode.practice.root;
 hall.add(root);if(k.zones.ticketNet)hall.add(k.zones.ticketNet);
 const realNet=k.zones.ticketNet;
 const bird=new Shuttle(),bat=new Stroke();
 const hand={x:V(),y:V(),position:V(),S:V(),bend:V(),shape:'grip',scale:.936};
 let oldFov=62,settle=0;
 let gear,actor,round=0,ok=0,best=0,runOf=0,expect=0,feedIn=0;
 let shown=false,landed=false,contact=false,playing=false,returning=false,didSwing=false,stopped=false;
 const checks=[];
 const inMode=()=>mode.training;
 const spot='润杨体育馆 · 十号羽毛球场';
 k.spawn(spot,f.p(HOME,0),h,f.p(5.63,.04),h+1.769);
 k.spawns.at(-1).desc='场地切成羽毛球模式时，在十号场按 E 开始练习。看发球机绿灯挥拍，转身和抬头控制方向。';
 function readBody(p){
  const [x,z]=f.uv([p.feet.x,p.feet.z]);
  body.p.set(x,p.feet.y-base.y,z);
  body.yaw=p.yaw+f.a-Math.PI*.5;body.pitch=p.pitch;
 }
 const ready=()=>shown&&!landed&&!returning&&!stopped&&expect-bird.t<=.344&&expect-bird.t>.028;
 const postScore=(cue='')=>{
  mode.board=playing?{round,ok,cue}:null;
 };
 function release(){
  const shot=servePlan(body.p,round);
  bird.reset(start,shot.velocity);expect=shot.time;
  shown=true;landed=false;returning=false;stopped=false;didSwing=false;
  D.sound?.throwing();round++;postScore('第 '+round+' 球');
 }
 function captureHit(){
  const strike=bird.strike;
  const u=clamp((strike.when-bat.elapsed)*600+1,0,1);
  // Preserve the moment of string contact for one presentation frame.
  // Integration itself continues at ten substeps per physics tick.
  const F=bat.prev,G=bat.curr;
  for(const key of ['shoulder','grip','center','wrist'])pose[key].copy(F[key]).lerp(G[key],u);
  pose.orient.copy(F.orient).slerp(G.orient,u);
  pose.r.set(0,1,0).applyQuaternion(pose.orient);
  pose.n.set(0,0,1).applyQuaternion(pose.orient);
  pose.side.set(1,0,0).applyQuaternion(pose.orient);
  flash.q.copy(bird.q);
  flash.p.fromArray(strike.point).addScaledVector(pose.n,ballR).addScaledVector(bird.n,corkArm);
  contact=true;returning=true;
  D.sound?.bounce(10,origin(flash.p,sound),'racket');
  postScore(smooth(bird.v.length())+' km/h');
 }
 function obstacle(){
  // The launcher is a trolley with a pair of drive rollers and an open
  // feeder. The end wall of the hall runs just behind the near sideline.
  const v=bird.v,p=bird.p;
  if(p.z< -5.348&&v.z<0){p.z=-5.347;v.z*=-.257;v.x*=.482;v.y*=.661;}
  if(returning&&!bird.bounced&&p.x>5.573&&p.x<6.216&&Math.abs(p.z-start.z)<.27&&p.y<2.066&&v.x>0){
   let dz=Math.abs(p.z-start.z);
   const span=p.y<.26?.312:p.y<.512?.166:p.y<1.084?.06:p.y<1.55?.232:.058;
   const lip=p.y<.26?5.571:p.y<1.084?5.718:p.y<1.55?5.622:5.881;
   if(p.x>lip&&dz<span){
    p.x=lip;v.x*=-.121;v.y*=.81;v.z+=Math.sign(p.z-start.z)*.469;bird.w.z+=2.894;
   }
  }
 }
 function mark(tell){
  const hit=bird.strike;
  const drop=bird.drop;
  const inside=!!hit&&bird.passed&&!bird.net&&drop.x>=0&&drop.x<=6.7&&Math.abs(drop.z)<=3.05;
  const label=inside?'界内':!hit?'没接到':bird.net||drop.x<0?'下网':'出界';
  if(inside){ok++;runOf++;best=Math.max(best,runOf);D.sound?.point();}
  else runOf=0;
  landed=true;feedIn=round===COUNT?1.948:1.033;
  checks.push({round,inside,label,hit,drop,net:bird.net,post:bird.passed,reach:bat.maxReach});
  postScore(label);
  tell(label+(inside&&runOf>1?' · 连中 '+runOf+' 球':'')+'    '+ok+' / '+round);
 }
 function sync(pose,frame){
  gear.update(bird,frame,pose,ready(),shown,body.yaw);
  hand.x.copy(pose.r).applyQuaternion(q);
  hand.y.copy(pose.side).negate().applyQuaternion(q).applyAxisAngle(hand.x,roll);
  origin(pose.grip,hand.position);origin(pose.shoulder,hand.S);
  hand.bend.set(-.184,-.842,.621).applyAxisAngle(localAxis,-body.yaw).applyQuaternion(q);
 }
 const game={
  name:'羽球练习',hand,
  get served(){return round},get returned(){return ok},get ready(){return ready()},get tally(){return checks},
  get court(){return f},get equipment(){return gear},bird,bat,
  label(){
   if(ready()&&!bat.active)return '挥拍 · 现在';
   return (returning?'看落点':landed||!shown?'等待发球':bat.active?'挥拍中':'等绿灯挥拍')+'　'+ok+'/'+COUNT+'　G 结束'
  },
  enter(p){
   if(p.game||p.fly||p.seat||p.bike||p.held)return '请站到十号场，空出右手';
   if(!mode.training)return '请先切换成羽毛球场';
   readBody(p);if(Math.abs(body.p.y)>.36)return '请站在十号场的地面上';
   actor=p;oldFov=p.fov;settle=0;playing=true;p.game=game;
   p.yaw=Math.PI*.5-f.a;p.pitch=.057;p.zoom=1;p.roll=0;readBody(p);
   gear??=equipment(k,root);
   root.visible=true;realNet.visible=false;
   contact=shown=landed=returning=stopped=didSwing=false;
   ok=best=round=runOf=0;checks.length=0;
   bat.elapsed=1;bat.active=false;bat.maxReach=0;bat.swingCount=0;bat.pose(bat.curr,body);
   bird.reset(start,V(-1,0,0));bird.netLoad.time=4;
   sync(bat.curr);feedIn=1.866;postScore('八球练习');
   return '绿灯亮时按 E 挥拍，转身和抬头控制回球方向，G 结束';
  },
  interact(p,tell){
   if(!playing||p!==actor)return;
   if(!shown||returning||landed)return;
   if(bat.active)return;
   readBody(p);
   if(bat.start(bird,body)){
    didSwing=true;D.sound?.throwing();
   }
  },
  exit(p,quiet=false){
   if(p.game!==game)return;
   p.game=null;p.fov=oldFov;actor=null;playing=false;shown=false;
   root.visible=false;realNet.visible=true;postScore();
   if(!quiet)D.ui?.tell?.('界内 '+ok+' / '+round+' 球 · 最长连续 '+best+' 球');
  },
  tick(p,dt,tell){
   if(!playing||p!==actor)return;
   readBody(p);
   const u=body.p;
   if(!inMode()||p.fly||p.seat||p.bike||p.swim||Math.abs(u.z)>3.491||u.x>-.253||u.x< -7.157||Math.abs(u.y)>1.653){
    game.exit(p);return;
   }
   if(feedIn>0){
    feedIn-=dt;
    if(feedIn<=0){
     if(round>=COUNT){game.exit(p);return}
     release();
    }
   }
   const h=dt/10;
   for(let i=0;i<10;i++){
    if(shown){bird.integrate(h);obstacle();}
    bat.step(bird,body,h);
    if(!returning&&bird.strike)captureHit();
    if(shown&&bird.drop&&!landed)mark(tell);
   }
   if(!landed&&didSwing&&!returning&&bat.elapsed>bat.peak+.1&&!stopped){
    stopped=true;
    if(expect-bird.t>.343){stopped=false;didSwing=false;}
   }
  },
  view(camera,dt){
   if(!playing)return;
   // On a phone a forehand hit is beyond the right edge of the default
   // frustum. Turn the head slightly, keep the torso and the aim fixed.
   const aspect=camera.aspect,focus=clamp((1.46-aspect)/.919,0,1);
   actor.fov=Math.max(oldFov,clamp(Math.atan(.606/aspect)*360/Math.PI,73.5,102));
   settle=1-(1-settle)*Math.exp(-dt*10);
   if(focus>.001){
    camera.rotation.y-=.331*focus*settle;
    camera.updateMatrixWorld();
   }
   sync(contact?pose:bat.curr,contact?flash:null);contact=false;
  }
 };
 const at=f.pt(HOME,base.y+1.11,0);
 k.interact.push({label:'十号场 · 练习羽毛球',pos:at,reach:2.328,
  when:p=>inMode()&&!p.fly&&!p.held&&!p.seat&&!p.bike,action:p=>game.enter(p)});
 k.shuttle=game;
}
