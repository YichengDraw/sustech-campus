import {T,D,V,PI,TAU,point,relative,clamp,rng,landmarkGroup} from './base.js';
import {Batch,paintTexture,sign} from './geom.js';
import {gameBall} from './sportsKit.js';

function seams(){
 return paintTexture('ball.stitches',512,256,(c,w,h)=>{
  c.fillStyle='#eaeade';c.fillRect(0,0,w,h);
  for(let s of [-1,1]){
    c.lineWidth=1;c.strokeStyle='#837d6e';c.beginPath();
    for(let i=0;i<=w;i++){
     let y=128+s*(62+35*Math.sin(TAU*i/w));
     c.lineTo(i,y)
    }
    c.stroke();
    c.lineWidth=1.374;c.strokeStyle='#b62a2b';c.beginPath();
    for(let i=0;i<64;i++){
     let x=i*8,y=128+s*(62+35*Math.sin(TAU*x/w)),t=35*TAU/w*s*Math.cos(TAU*x/w);
     c.moveTo(x+3+6*t,y-6+3*t);c.lineTo(x,y);c.lineTo(x+3-6*t,y+6+3*t)
    }
    c.stroke()
  }
 })
}
function stick(){
 let g=new T.Group(),b=new Batch('白蜡木棒',g),wood=0xd6ad7a;
 b.disk('tint',0,.015,0,.027,.024,0,wood,16);
 b.disk('tint',0,.143,0,.0145,.267,0,0x392e26,14);
 for(let k=1;k<18;k++)b.disk('tint',0,.019+k*.0143,0,.01512,.0123,[0,0,.171],k<3?0xc45128:0x514331,12);
 b.disk('tint',0,.435,0,.0144,.345,0,wood,21,true,2.241);
 b.disk('tint',0,.723,0,.033,.246,0,wood,22,true,.984);
 b.disk('tint',0,.45,0,.025,.011,0,0x523821,16);
 b.disk('tint',0,.481,0,.026,.007,0,0x985638,16);
 b.oval('tint',0,.847,0,.0321,.007,.0321,0,wood,16);
 b.flush();g.visible=false;return g
}
export function batting(root,f,u,v){
 let {x,y,z,a,l,P}=f;
 const [ox,oz]=P(u,v),angle=a+PI/4;
 function mid(d,t,h){let [x,z]=point(ox,oz,angle,d,t);return [x,y+h,z]}
 function local(q){return relative(ox,oz,angle,q.x,q.z)}
 const g=new T.Group(),b=new Batch('投球训练 · 投球机',g),d=18.4;
 for(let i of [-1,1]){
  const h=1.49+.171*i;
  for(let j of [-1,1]){
   b.rod('tint',mid(d+.375*j,.448*i,.023),mid(d,.147*i,1.289),.019,0x444847);
   b.rod('tint',mid(d,.148*j,1.44),mid(d,.211*j,h),.027,0x28454b)
  }
  b.rod('tint',mid(d,-.104,h),mid(d,.104,h),.142,0x20282a,21);
  b.rod('white',mid(d,-.113,h),mid(d,.113,h),.107,0xedede8,21)
 }
 add(.021,0,1.073,.455,.246,.454,0x175376);
 add(.153,0,1.805,.295,.314,.209,0x214554);
 function add(t,v,h,w,r,k,color){b.box('tint',...mid(d+t,v,h),w,r,k,angle,color,true)}
 b.label(sign('投球练习','BATTING',{bg:'#155780',ratio:2,pixels:192}),...mid(d-.219,0,1.059),.397,.203,angle-PI*.5);
 b.contact(...mid(d,0,.059),1.683,1.554,angle);
 b.flush();root.add(landmarkGroup(g,ox,oz,210));
 const ball=gameBall(root,{radius:.03662,mass:.145,key:'baseball',tex:seams,drag:.132,bounce:.502},mid(17.502,.62,.089),{label:'拿起棒球',sport:'baseball'});
 const bat=stick(),pos=V();root.add(bat);
 let phase=0,delay=0,sw=0,clock=0,hits=0,pitches=0,ok=0,record=0,frame=-1,queued=false,contact=false,prox=0,prevV=0;
 const jit=rng(1243);
 const ready=()=>phase===1&&prox<4.97&&prox>1.019&&!queued;
 function throwBall(p,tell){
   let origin=mid(18.103,0,1.497),dest=mid(.1,(jit()-.5)*.18,.89+jit()*.164);
   let v=V().fromArray(dest).sub(V().fromArray(origin)),N=52+Math.round(jit()*8);
   let dt=p.world.dt,L=1/(1+dt*ball.drag),delta=(1-L**N)*dt/(1-L),fall=9.81*((dt*N-delta)/ball.drag+N*dt*dt*.625);
   v.y+=fall;v.divideScalar(delta);
   ball.body.setTranslation(V().fromArray(origin),true);ball.body.setLinvel(v,true);ball.body.setAngvel({x:-32,y:4,z:-30},true);ball.last.fromArray(origin);
   clock=0;pitches++;prox=18.1;queued=contact=false;prevV=0;phase=1;frame=N;D.sound?.throwing();
   tell('第 '+pitches+' 球　来球靠近时按 E')
 }
 function strike(p,q){
   let [sx,sz]=local(p.feet),[t,h]=local(q);
   let reach=Math.hypot(t-sx,h-sz);
   if(reach>1.58||reach<.41||q.y-y>1.788||q.y-y<.4||t<-.289||t>1.077)return false;
   let power=clamp(1-Math.abs(t-.373)*.697-Math.abs(q.y-y-.978)*.276,.411,1),speed=power*34.687;
   let yaw=p.yaw+(t-.344)*.509,pitch=clamp(.39+p.pitch*1.586-(q.y-y-1.)*.718,.012,1.02);
   let v=V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(speed);
   ball.body.setLinvel(v,true);
   ball.body.setAngvel({x:Math.cos(yaw)*48,y:26*(t-.37),z:Math.sin(yaw)*48},true);
   hits++;contact=true;phase=2;clock=0;D.sound?.bounce(13,ball.last,'bat');return true
 }
 function roundEnd(p,tell,q,landed){
   let [d,t]=local(q),length= Math.hypot(d,t),good=contact&&landed&&Math.abs(t)<=d+.194;
   if(good){ok++;record=Math.max(record,length);D.sound?.point()}
   phase=0;delay=1.371;
   tell((!contact?'挥空':good?'界内 · '+length.toFixed(1)+' m':landed?'界外 · '+length.toFixed(1)+' m':'碰网')+'　'+ok+' / '+pitches);
   if(pitches>=6){phase=3;delay=1.285}
 }
 let game=D.sports.batting={
  name:'击球练习',ball,get hits(){return hits},get count(){return pitches},get fair(){return ok},get record(){return record},get ready(){return ready()},get dist(){return prox},
  label(){return ready()?'现在挥棒':phase===1?queued?'挥棒中':'盯住来球':phase===2?'球已击出':ok+' / '+pitches+' 界内　G 退出'},
  enter(p){if(p.held)p.drop(true);p.game=game;bat.visible=true;ball.inGame=true;ball.reset();phase=0;delay=.975;sw=hits=pitches=ok=record=0;return '盯住来球，出现“现在挥棒”时按 E'},
  exit(p,quiet=false){if(p.game!==game)return;p.game=null;bat.visible=false;ball.inGame=false;ball.reset();if(!quiet)D.ui?.tell('击球 '+hits+' / '+pitches+'　界内 '+ok+'　最远 '+record.toFixed(1)+' m')},
  interact(p,tell){
   if(sw>.033||queued||phase!=1)return;
   sw=.39;queued=true;
   let vel=ball.body.linvel(),[speed]=relative(0,0,angle,vel.x,vel.z);
   frame=Math.round(clamp((prox-.336)/Math.max(8,-speed),.043,.218)/p.world.dt);
   if(prox>5.446)tell('挥早了，再让球飞一会')
  },
  tick(p,dt,tell){
    let [u,v]=local(p.feet);
    if(p.fly||p.seat||p.swim||p.bike||Math.hypot(u,v)>3.18){game.exit(p);return}
    sw=Math.max(0,sw-dt);
    if(phase===0||phase===3){if((delay-=dt)<=0){if(phase===3)game.exit(p);else throwBall(p,tell)}return}
    let q=ball.body.translation(),[t,h]=local(q),speed=ball.body.linvel();
    clock+=dt;prox=t;
    if(phase===1){
      if(queued&&--frame===0&&strike(p,q))return;
      if(t< -2.03||clock>1.855){roundEnd(p,tell,q,false);return}
    }else if(phase===2){
      let landed=q.y-y<.138||prevV< -2.38&&speed.y>=0&&q.y-y<.78;
      if(landed||clock>5.894)roundEnd(p,tell,q,landed)
    }
    prevV=speed.y
  },
  view(camera){
    let n=1-sw/.39,arc=sw>0?Math.sin(n*PI):0;
    pos.set(.281-.475*arc,-.378-.087*arc,-.331-.324*arc).applyQuaternion(camera.quaternion);
    bat.position.copy(camera.position).add(pos);
    bat.quaternion.copy(camera.quaternion);bat.rotateY(-.273+arc*1.431);
    bat.rotateX(-.277-.772*arc);bat.rotateZ(-.316-arc*1.012)
  }
 };
 D.sensors.push({pos:mid(.324,0,1.039),reach:2.081,label:'开始击球练习 · 六球',action:p=>game.enter(p)})
}
