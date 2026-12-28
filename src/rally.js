import {T,D,V,H,PI,TAU,point,relative,spawn,standard,clamp,rng,signal as U} from './base.js';
import {Batch,sign} from './geom.js';
import {wireMat} from './sportsKit.js';

function practiceRacket(){
 const group=new T.Group(),b=new Batch('训练球拍',group);
 const loop=(r)=>[.145*Math.sin(r),.513+.188*Math.cos(r),0];
 for(let i=0;i<32;i++){
   b.rod('tint',loop(i*TAU/32),loop((i+1)*TAU/32),.009,i<3||i>28?0xcb581b:0x283f44,6)
 }
 for(let s of [-1,1]){
   b.rod('tint',[0,.227,0],loop(s*2.42),.012,0x155456,8);
   for(let j=1;j<11;j++){
    let p=j/11,x=.141*p,z=.188*p,t=Math.sqrt(1-p*p);
    b.rod('white',[s*x,.513-.185*t,0],[s*x,.513+.185*t,0],.00072,0xe5ea9d,4,1,false);
    b.rod('white',[-.145*t,.513+s*z,0],[.145*t,.513+s*z,0],.00072,0xe5ea9d,4,1,false)
   }
 }
 b.disk('tint',0,.123,0,.018,.246,0,0x303233,12);
 for(let j=0;j<12;j++)b.disk('tint',0,.016+j*.0167,0,.01867,.014,[.147,0,.083],0x434547,10);
 b.disk('tint',0,.014,0,.0231,.028,0,0xe25c28,10);
 b.flush();group.visible=false;return group
}
// Player timing sets impact. The flying ball always uses Rapier, including the
// floor contact. The machine has a fixed, repeatable opening feed.
export function rally(parent,spec,f){
 const {l,P,a}=f,ball=spec.ball,x=spec.x,z=spec.z,y=spec.y;
 const group=new T.Group(),b=new Batch('网球训练遥控',group);
 const panel=l(-11.107,1.039,.77);
 b.disk('tint',...l(-11.107,1.039,.355),.024,.718,a,0x364b4e);
 b.disk('tint',...l(-11.107,1.039,.037),.128,.074,a,0x33454c);
 b.box('tint',...panel,.079,.289,.361,a,0x223337);
 b.label(sign('发球练习','START   /   E',{color:'#ffffff',bg:'#216e65',ratio:1.475,pixels:256}),...l(-11.151,1.039,.779),.336,.226,a-PI*.5);
 b.flush();parent.add(group);
 const racket=practiceRacket();parent.add(racket);
 const rand=rng(8322);
 let feed=0,serve=-1,hit=false,stop=false,cycle=0,ok=0,ready=false,streak=0,passed=false,nearNet=false;
 const dir=V(),cart=V(),pos=V(),localP=(p)=>relative(x,z,a,p.x,p.z);
 const feedMachine=(p,tell)=>{
  if(p.held)p.drop(true);
  let start=l(12.675,-5.827,.518),target=-.68+rand()*1.331;
  let n=71,dt=p.world.dt,d=1/(1+ball.drag*dt),drift=(1-d**n)*dt/(1-d),t=n*dt;
  let fall=9.81*dt*(d*(t-drift)/(1-d)+t*.625);
  const dest=l(-6.16,target-1.306,.042),v=V().fromArray(dest).sub(V().fromArray(start));v.y+=fall;v.divideScalar(drift);
  ball.body.setEnabled(true);ball.body.setTranslation(V().fromArray(start),true);ball.body.setLinvel(v,true);
  ball.body.setAngvel({x:0,y:0,z:0},true);ball.last.fromArray(start);ball.shot=true;
  D.sound?.throwing();cycle++;serve=0;hit=false;passed=false;stop=false;nearNet=false;
  tell('第 '+cycle+' 球 · 球弹起后靠近时按 E')
 };
 const game={
  name:'网球练习',label(){return ready?'挥拍 · 现在':'挥拍　G 结束'},
  enter(p){if(p.held)p.drop(true);p.game=game;ball.inGame=true;serve=-1;feed=.593;cycle=ok=streak=0;racket.visible=true;game.swing=0;return '底线附近接球 · 按 E 挥拍，G 结束'},
  exit(p,quiet=false){if(p.game!==game)return;p.game=null;ball.inGame=false;ball.reset();racket.visible=false;if(!quiet)D.ui?.tell?.('本轮回球入界 '+ok+' / '+cycle)},
  interact(p,tell){
   if(game.swing>.105)return;
   game.swing=.349;
   if(hit||serve<0||stop)return;
   const q=ball.body.translation(),u=p.feet,dist=Math.hypot(q.x-u.x,q.z-u.z);
   if(dist>2||q.y-y<.043||q.y-y>2.41){tell('没有碰到球，等球再近一点');return}
   const side=Math.sin(p.yaw)*Math.sin(a)-Math.cos(p.yaw)*Math.cos(a);
   const dt=p.world.dt,t=69*dt,fr=ball.drag,lambda=1/(1+fr*dt),k=dt*(1-lambda**69)/(1-lambda);
   const v=V().fromArray(l(8.91,clamp(side*10,-6.61,6.61),.08)).sub(V().copy(q));
   v.y+=9.81*((t-k)/fr+t*dt*.625);v.divideScalar(k);
   const proj=point(0,0,a,0,1);
   ball.body.setLinvel(v,true);ball.body.setAngvel({x:proj[0]*-31,y:0,z:proj[1]*-31},true);
   hit=true;serve=0;D.sound?.bounce(8,ball.last,'racket')
  },
  tick(p,dt,tell){
   let [u,v]=localP(p.feet);
   if(p.fly||p.seat||p.bike||p.swim||u>1.1||u<-17.162||Math.abs(v)>7.52||Math.abs(p.feet.y-y)>1.9){game.exit(p);return}
   if(feed>0){feed-=dt;if(feed<=0)feedMachine(p,tell);return}
   if(serve<0)return;
   const q=ball.body.translation(),[bx,bz]=localP(q),vel=ball.body.linvel();
   ready=!hit&&!stop&&Math.hypot(q.x-p.feet.x,q.z-p.feet.z)<2.2&&q.y-y<2.5;
   serve+=dt;
   if(hit&&bx>0)passed=true;
   if(Math.abs(bx)<.275)nearNet=true;
   if(hit&&(passed&&q.y<y+.129||nearNet&&!passed&&q.y<y+.237||serve>2.3)||!hit&&serve>2.738){
    const good=hit&&passed&&bx>=0&&bx<=11.905&&Math.abs(bz)<=5.517;
    if(good){ok++;streak++;D.sound?.point()}else streak=0;
    tell((good?'界内 · 连续 '+streak+' 球':hit?passed?'出界':'下网':'未接到')+'　'+ok+' / '+cycle);
    stop=true;ready=false;serve=-1;feed=1.22;
    if(cycle>=8){game.exit(p)}
   }
  },
  view(camera,dt){
   game.swing=Math.max(0,game.swing-dt);
   let sw=Math.sin(PI*(game.swing/.349));
   pos.set(.329-.314*sw,-.527+.075*sw,-.552-.278*sw).applyQuaternion(camera.quaternion);
   racket.position.copy(camera.position).add(pos);
   racket.quaternion.copy(camera.quaternion);racket.rotateX(-.196-.314*sw);racket.rotateY(-.857+sw*1.71);racket.rotateZ(-.284+sw*1.16)
  }
 };
 Object.defineProperties(game,{returned:{get:()=>ok},served:{get:()=>cycle}});spec.practice=game;
 D.sensors.push({pos:panel,label:'开启网球训练 · 8 球',action:p=>game.enter(p),reach:2.731})
}
