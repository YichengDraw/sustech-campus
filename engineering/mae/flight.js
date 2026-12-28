import {simulatorAudio} from './simulatorSound.js';
import {runway,runwayStep,runwayHint} from './airport.js';
import {corridorFloor} from './campusFlight.js';
import {trimDial} from './labTools.js';
import {roundLabel,flexibleCord,PI,TAU,clamp,rand,panel,stool,workstation,ground as Y,graphite,milk,satin,disc,print,stroke} from './hardware.js';
import {body,fuselage,seatIn,gripAt,yoke} from './cockpit.js';
import {airspace} from './horizon.js';
import {initial,step,rideTilt} from './flightDynamics.js';
import {flightInstruments} from './instruments.js';
import {seat} from '../furnishings.js';

const midnight=0x222627,frameCol=0x73787b,aluminium=0xb0b4b7;
function bellow(q){
 const {k}=q;
 q.box(0,Y+.21,.07,1.79,.337,2.246,0x24272a,'seatBase',true);
 q.box(0,Y+.403,.071,1.827,.049,2.23,0x353939,'seatBase');
 for(let t of [-1,1])for(let s of [-1,1]){
  q.rod(s*.806,Y+.012,t*.96,s*.806,Y+.186,t*.96,.031,aluminium);
  q.rod(s*.806,Y,t*.96,s*.806,Y+.039,t*.96,.07,midnight,'seatBase');
 }
 q.shade(0,Y,.14,2.788,3.645);
 const bands=96,low=Y+.408,base=Y+1.037;
 function point(j,r,h){const v=j*TAU/bands;return q.at(Math.sin(v)*r*.828,h,Math.cos(v)*r*.839+.044);}
 for(let i=0;i<bands;i++){
  const r=.909+.041*Math.cos(23*i*TAU/bands),R=.909+.041*Math.cos(23*(i+1)*TAU/bands);
  for(let j=0;j<4;j++){
   const lo=low+(base-low)*j/4,hi=low+(base-low)*(j+1)/4;
   const d=j%2?.026:0,D=.026-d;
   k.face('seatBase',point(i,r+d,lo),point(i+1,R+d,lo),point(i+1,R+D,hi),point(i,r+D,hi),0x16211f);
  }
 }
 q.solid(0,Y+.698,.036,1.386,.582,1.487);
 q.box(.91,Y+.297,-.651,.055,.151,.151,0xefd16e);
 q.rod(.94,Y+.297,-.651,.994,Y+.297,-.651,.036,0xba241a,'seatBase');
 const steps=3;
 for(let i=0;i<steps;i++){
  const h=Y+(i+1)*.182,x=1.778-i*.312;
  q.box(x,h-.031,.015,.351,.061,.693,0x50585a,'seatBase',true);
  for(let j=-4;j<=4;j++)q.box(x+j*.034,h+.002,.015,.009,.005,.667,0x393f3f,'seatBase');
  for(let t of [-1,1])q.box(x,h-.042,.329*t,.359,.082,.043,satin,'rail');
  for(let s of [-1,1])for(let t of [-1,1]){
   q.box(x+s*.141,(Y+h)/2,.287*t,.043,h-Y,.047,aluminium,'rail');
  }
 }
}
function buttonDeck(q,ink){
 const {k}=q;
 const f=q.place(1.395,.734,.138);
 f.box(0,Y+.617,0,.331,.995,.28,0x525951,'seatBase');
 f.box(0,Y+.111,0,.436,.139,.337,0x252a2b,'seatBase');
 f.box(0,Y+1.148,0,.441,.067,.412,0x242b33,'seatBase');
 f.solid(0,Y+.587,0,.389,1.193,.339);
 f.label(0,Y+.942,.146,.276,.061,ink.badge('动感飞行模拟器'));
 for(let t of [-1,1]){
  f.rod(.079*t,Y+1.172,0,.079*t,Y+1.197,0,.048,satin,'rail');
  f.rod(.079*t,Y+1.193,0,.079*t,Y+1.222,0,.041,t<0?0x358764:0xbc322b,'seatBase');
 }
 return f;
}
function exerciseSeat(q,u,v,id,ink,bench=0){
 const f=q.place(u,v),b=Y+.761;
 const {box,rod,shape}=f;
 const wood=0xd7cebc,width=1.323;
 box(0,b-.021,0,width,.042,.681,0xe3e0d5);
 box(0,b-.308,-.291,width-.03,.529,.031,wood);
 box(0,b+.216,-.324,width,.472,.041,0xd7d5ce);
 box(0,b+.464,-.326,width,.024,.047,0x443a2f);
 box(-width*.5+.013,b-.157,0,.029,1.193,.676,wood);
 box(-width*.5+.013,b+.429,0,.033,.015,.674,0x4c403b);
 if(id===3)box(width*.5-.013,b-.157,0,.029,1.193,.676,wood);
 box(0,b-.044,.342,width,.021,.034,0x6c5e4a);
 f.solid(0,Y+.614,0,1.299,1.22,.648);
 f.shade(0,Y,.071,1.591,1.051);
 if(bench){
  const stand=f.place(.186,-.118);
  workstation(stand,bench===2?{id:'maeLabels',uv:ink.add('aero',261,147,(c,w,h)=>{
   c.fillStyle='#233e49';c.fillRect(0,0,w,h);
   for(let i=0;i<13;i++){
    const path=[];
    for(let j=0;j<=110;j++){
     const a=j/110,pathVal=36*Math.sin(a*PI)*Math.exp(-a*1.6);
     path.push([21+a*197+i*.94,63+i*2.84-pathVal]);
    }
    stroke(c,path,'#7ab6cc',1);
   }
   print(c,'AIRFOIL     /     04',14,18,10,'#dceeea');
  })}:null,b+.008);
  f.box(-.358,b+.057,-.126,.213,.116,.221,0x6a6960,'panel');
  f.box(-.432,b+.013,.144,.351,.024,.201,0xe8e6df,'inside');
  f.box(-.421,b+.027,.144,.281,.009,.139,0xe2dad1,'inside');
 }else{
  trainingKit(f,ink,b,id);
  box(.012,b+.058,.247,.251,.119,.274,0x262a2d,'seatBase');
  box(.012,b-.024,.328,.238,.148,.068,0x191c20,'seatBase');
  rod(.012,b+.083,.346,.012,b+.083,.541,.014,satin);
  yoke(f,b+.084,.012,.539,true);
  for(let t of [-1,1])rod(.012+.077*t,b-.118,.302,.012+.077*t,b-.013,.302,.014,graphite,'seatBase');
  box(.371,b-.084,.349,.14,.192,.149,graphite,'seatBase');
  for(let j=-1;j<=1;j++){
   const u=.373+j*.044;
   const d=1+j*.31;
   rod(u,b-.059,.352,u,b+.107,.379+.023*d,.008,0x37393a,'seatBase');
   box(u,b+.132,.389+.022*d,.034,.064,.041,[0x2d3031,0x3457a3,0xb63627][j+1],'inside');
   box(u,b-.053,.431,.026,.047,.011,0x4b4847,'seatBase');
  }
  box(.014,Y+.061,.072,.383,.101,.328,0x1c2227,'seatBase');
  for(let j of [-1,1])shape('box',j*.11,Y+.144,.114,.082,.045,.233,0x2b3136,'seatBase',0,.298);
 }
 if(id===1||id===3){
  stool(f,.019,bench?.688:.959,true,bench?'坐在图形工作台':'观察桌面飞行控制台',id===1?.128:-.077);
 }
}
function devices(env){
 const {k,ink}=env;
 stores(k,ink);
 const bank=panel(k,113.117,3.743,-PI/2);
 for(let i=0;i<4;i++)exerciseSeat(bank,(i-1.5)*1.326,0,i,ink);
 const rear=panel(k,113.819,3.743,PI/2);
 for(let i=0;i<4;i++)exerciseSeat(rear,(i-1.5)*1.326,0,i,ink,i%2===1?1:2);
 const second=panel(k,117.213,8.477,-PI/2);
 for(let i=0;i<3;i++)exerciseSeat(second,(i-1)*1.331,0,i===2?3:i,ink);
 const opp=panel(k,117.911,8.477,PI/2);
 for(let i=0;i<3;i++)exerciseSeat(opp,(i-1)*1.331,0,i===2?3:i,ink,i===0?2:1);
 const rack=panel(k,122.97,7.847,-PI/2),y=Y+.837;
 for(let i=-1;i<=1;i++){
  const d=i*1.381;
  rack.box(d,y,0,1.367,.057,.827,0x614b43,'honey');
  rack.solid(d,Y+.435,.042,1.348,.879,.816);
  for(let t of [-1,1])rack.box(d+.623*t,Y+.427,0,.079,.817,.69,0x919699,'seatBase');
  rack.box(d,Y+.496,-.303,1.211,.432,.038,0xb7b3a9);
  rack.shade(d,Y,0,1.931,1.099);
  if(i===-1){
   workstation(rack.place(d,.015),{id:'maeLabels',uv:ink.add('instruments',252,142,(c,w,h)=>{
    c.fillStyle='#1d548b';c.fillRect(0,0,w,h);
    for(let j=0;j<8;j++)for(let t=0;t<4;t++)disc(c,14+31*j,22+t*27,7,t===2?'#7cadaa':'#577b98');
    print(c,'SIMULATION',129,126,13,'#e0edf7');
   })},y+.028);
   const [x,,z]=rack.at(d,Y,.817);seat(k,x,Y,z,PI/2+.149,'mesh','坐在实验台前');
   k.collision(x,Y+.442,z,.44,.735,.471);
  }else{
   rack.box(d,y+.343,0,1.109,.616,.117,0xd6d3ce);
   rack.box(d,y+.069,.102,1.133,.084,.385,0xdbdbd8);
   for(let j=-1;j<=1;j++){
    const x=d+.309*j;
    rack.rod(x,y+.407,.05,x,y+.407,.124,.109,0x484846,'rail',1,24);
    rack.rod(x,y+.407,.124,x,y+.407,.134,.083,0xc8c8be,'inside',1,24);
    roundLabel(rack,x,y+.407,.136,.081,trimDial(ink));
    rack.rod(x,y+.407,.139,x+.042,y+.459,.139,.004,0x292a2c,'seatBase',1,5);
    rack.label(x,y+.563,.062,.178,.035,ink.badge(['气压','转速','电压'][j+1]));
    for(let q=0;q<3;q++)rack.box(x+.056*(q-1),y+.203,.071,.029,.041,.042,[0x3b3731,0x8e3a34,0x346a52][q]);
   }
  }
 }
 const cabinet=panel(k,119.442,10.331,PI);
 for(let i=-2;i<=2;i++){
  const u=.956*i;
  cabinet.box(u,Y+.617,0,.953,1.23,.671,0xdbdbd4,'inside',true);
  cabinet.box(u,Y+1.249,0,.957,.048,.681,0x76736a);
  for(let t of [-1,1]){
   cabinet.box(u+.231*t,Y+.662,.344,.451,1.077,.019,0xd3d2ce);
   cabinet.box(u+.063*t,Y+.607,.369,.024,.184,.036,graphite);
  }
 }
 for(let i of [-1,1,2]){
  cabinet.box(i*.971,Y+1.456,-.008,.618,.367,.446,0xa98763,'inside');
  cabinet.box(i*.971,Y+1.639,-.008,.621,.009,.076,0xd8af80,'inside');
  cabinet.box(i*.971,Y+1.479,.218,.218,.121,.005,0xefece7);
 }
 const ad=panel(k,115.292,.336);
 ad.box(0,1.944,.039,2.763,1.198,.066,0x98a4a7);
 const ux=ink.add('aircraft poster',463,199,(c,w,h)=>{
  print(c,'翼型与气动布局',14,18,18,'#174e69');print(c,'AIRCRAFT  /  DESIGN',444,17,11,'#5c7a7d','right');
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){
   c.save();c.translate(53+89*i,61+49*j);c.scale(.743,.55);
   const len=41-i*3;
   c.fillStyle=['#36546b','#557078','#996552'][j];
   c.beginPath();for(let [x,y]of [[-42,-3],[-31,-5],[-12,-5],[6-i*3,-len],[14,-len],[6,-5],[32,-3],[39,-18],[43,-18],[41,0],[43,18],[39,18],[32,3],[6,5],[14,len],[6-i*3,len],[-12,5],[-31,5],[-42,3]])c.lineTo(x,y);c.fill();c.restore();
  }
 });
 ad.label(0,1.944,.075,2.732,1.171,ux);
}
function pilot(env,q,device,screen,instruments,s){
 const {k,actions}=env,{T}=k,{base,shell,controls,move}=device;
 const f0=-k.worldYaw(q.yaw),audio=simulatorAudio();
 const V=()=>new T.Vector3(),A=V(),B=V(),C=V();
 const localQ=new T.Quaternion(),rot=new T.Quaternion();
 const angles=new T.Euler(0,0,0,'YXZ');
 const fresh=()=>({x:V(),y:V(),position:V(),S:V(),bend:V(),shape:'grip',scale:.987});
 const hand=fresh(),handLeft=fresh();
 let floor=null,rider=null,filming=-1,active=true,screenClock=0,measureClock=0;
 function pose(){
  const p=rider;if(!p)return;
  shell.updateWorldMatrix(true,true);
  A.fromArray(seatIn).applyMatrix4(shell.matrixWorld);
  p.feet.copy(A);p.feet.y-=p.eye;p.vel.setScalar(0);p.speed=0;
  p.yaw=f0+clamp(Math.atan2(Math.sin(p.yaw-f0),Math.cos(p.yaw-f0)),-1.313,1.41);
  p.pitch=clamp(p.pitch,-.999,.636);
  let M=controls[1].matrixWorld;
  for(let sign of [-1,1]){
   const h=sign===1?hand:handLeft;
   h.position.set(sign*gripAt[0],gripAt[1],gripAt[2]).applyMatrix4(M);
   h.x.set(.031,.982*sign,-.169*sign).transformDirection(M);
   h.y.set(.933*sign,-.036,.359).transformDirection(M);
   h.S.set(seatIn[0]+sign*.182,.976,.397).applyMatrix4(shell.matrixWorld);
   h.bend.set(sign*.361,-.931,.225).transformDirection(shell.matrixWorld);
  }
 }
 function exit(p,quiet=false){
  if(p!==rider)return;
  if(filming>=0){
   filming=-1;Object.assign(s,initial());instruments.display(s);screen.signal();
  }
  audio.close();rider=null;p.game=null;p.roll=0;p.vel.setScalar(0);p.clear();p.world.player.setEnabled(true);
  move(0,0,0,0,0,0);
  if(!quiet)p.warp({name:'飞行模拟实验室',pos:k.world(...q.at(2.614,Y+1.65,.656)),target:k.world(...q.at(.71,1.572,.093))});
 }
 const game={
  name:'飞行练习',ride:true,hand,handLeft,
  label:()=>active?s.airport?runwayHint(s):(s.rejoin>0?'重新进场':s.warning?'低空 · S 拉起':s.campus?'飞越南科大':'机场练习')+' · 暂停 · A D 转弯 · W S 俯仰 · G 离舱':'恢复练习 · G 离舱',
  exit,
  interact(p,tell){
   active=!active;
   if(!active&&!s.airport){s.roll=0;s.pull=0;s.p=0;s.bank=0;s.assist=0;s.gamma=0;s.pitch=0;s.climb=0;move(0,0,0,0,0,0);instruments.display(s);screen.signal();}
   tell(active?'练习继续':'演示已暂停，按 E 继续');
  },
  seat(p,pressed=false){
   if(s.airport&&pressed){
    const landing=!['approach','flare','touch','halt'].includes(s.phase);
    Object.assign(s,runway(landing));active=true;
    move(0,0,0,0,0,0,s);pose();instruments.display(s);screen.signal();
   }
   p.yaw=f0-.15;p.pitch=s.airport?-.107:-.301;
  },
  tick(p,dt){
   if(p!==rider||p.fly||p.game!==game){exit(p,true);return;}
   if(active&&filming<0){
    const down=p.input.down,control={pull:Number(down.has('KeyS'))-Number(down.has('KeyW'))-p.input.mz,
     roll:Number(down.has('KeyD'))-Number(down.has('KeyA'))+p.input.mx,boost:down.has('ShiftLeft')||down.has('ShiftRight')||p.input.run,brake:down.has('KeyX'),flap:down.has('KeyC')||p.input.up<-.41};
    if(s.airport)runwayStep(s,dt,control);else step(s,dt,control,floor);
    move(...rideTilt(s),s.roll,s.pull,s);
    if((screenClock+=dt)>.019){screen.signal();screenClock=0;}
    if((measureClock+=dt)>.037){instruments.display(s);measureClock=0;}
   }
   if(filming<0)audio.update(s,active);
   pose();
  },
  view(camera){
   if(!rider)return;
   // Keep the eye and both wrists in the moving platform's coordinate frame.
   shell.updateWorldMatrix(true,false);
   camera.position.fromArray(seatIn).applyMatrix4(shell.matrixWorld);
   rot.setFromRotationMatrix(shell.matrixWorld);
   angles.set(rider.pitch,f0-rider.yaw,0,'YXZ');localQ.setFromEuler(angles);
   camera.quaternion.copy(rot.multiply(localQ));camera.updateMatrixWorld(true);
  }
 };
 function board(p,campus=true){
  if(!p||p.game||p.held||p.bike||p.bus||p.fly||p.swim||p.guide||p.lift||p.seat)return '请先在踏步旁站稳。';
  if(campus)floor??=corridorFloor();
  Object.assign(s,campus?initial(true):runway());active=true;
  p.game=game;rider=p;p.clear();p.world.player.setEnabled(false);p.speed=0;p.vel.setScalar(0);
  p.yaw=f0-.15;p.pitch=campus?-.301:-.107;pose();instruments.display(s);screen.signal();
  if(!campus)return '机场练习 · Shift 加速，S 拉起，C 调襟翼，X 刹车，空格切换进近。';
  return '飞越南科大'+' · A D 转弯，W S 俯仰，Shift 加速，空格回正视角，G 离舱。';
 }
 // Replay the same flight controls for a film frame, independently of
 // browser frame rate, aperture samples and seek order.
 function stage(seconds,steer,warm=0){
  if(!rider)return;
  const hz=1152,target=Math.max(0,Math.round(hz*(seconds+warm)));
  if(filming<0||target<filming){Object.assign(s,initial(true));filming=0}
  while(filming<target){
   step(s,1/hz,steer((filming+.5)/hz-warm),floor);filming++;
  }
  move(...rideTilt(s),s.roll,s.pull,s);pose();instruments.display(s);screen.signal();
 }
 return {board,game,stage,audio,state:s,device,rider:()=>rider,count:screen.count,screen};
}
export function flight(env){
 const {k,ink}=env,{x,z,angle}=fuselage;
 const q=panel(k,x,z,angle);
 const state=initial(),out=airspace(k,state),inst=flightInstruments(k,ink);
 inst.display(state);
 const device=body(env,out,inst);
 bellow(q);const control=buttonDeck(q,ink);
 devices(env);
 const game=pilot(env,q,device,out,inst,state);
 q.control(.814,1.987,.002,'坐进飞行模拟器 · 飞越南科大',p=>game.board(p,true),2.427);
 control.control(0,1.357,.041,'启动飞行模拟器 · 机场练习',p=>game.board(p,false),1.89);
 k.spawn('力航 · 飞行模拟实验室',[115.929,Y+1.65,6.572],[120.082,1.91,3.076],
  '白色模拟舱和桌面操纵盘参考校方设备照。面向舱门按 E 飞越校园，旁边按钮台可启动机场练习。','室内');
 return {q,control,...game};
}


function trainingKit(f,ink,b,id){
 const {box,rod,shape}=f;
 const t=-.329,a=.113;
 // Mechanical clamps, cable glands and leads between the desk controls.
 box(.514,b+.027,-.216,.193,.044,.094,0xd7d5cb);
 for(let x of [.447,.489,.535,.577]){
   rod(x,b+.047,-.211,x,b+.053,-.211,.016,0x605d56,'seatBase');
 }
 for(let j=0;j<3;j++)box(.012,b+.081+j*.012,.384,.132,.004,.004,0x5c5f61);
 flexibleCord(f,[[.008,b+.058,.117],[-.013,b+.051,.05],[-.073,b+.009,-.073],[.077,b+.007,-.181],[.321,b+.01,-.134],[.406,b+.066,-.18],[.448,b+.086,-.209],[.448,b+.052,-.211]],.0041);
 flexibleCord(f,[[.361,b-.012,.348],[.307,b+.036,.215],[.207,b+.026,.114],[.238,b+.006,-.016],[.392,b+.005,-.054],[.511,b+.038,-.111],[.539,b+.096,-.174],[.535,b+.051,-.212]],.0038);
 flexibleCord(f,[[.149,Y+.089,-.036],[.248,Y+.141,-.056],[.343,Y+.177,-.15],[.342,b-.044,-.201]],.0049);
 if(id===0||id===1){
  const u=t-.065;
  box(u,b+.062,.045,.371,.123,.236,0xe7e1d3);
  box(u,b+.079,.169,.349,.062,.012,0x533d31);
  box(u,b+.117,.169,.349,.018,.012,0xe59c64);
  for(let i=-2;i<=2;i++)rod(u+.067*i,b+.068,.171,u+.067*i,b+.068,.184,.009,0x242527,'seatBase');
  box(u,b+.132,.045,.337,.019,.219,0xd7d1c6);
  f.label(u,b+.084,.177,.144,.036,ink.badge('数据采集'));
  if(id===0){
   box(t-.134,b+.023,.262,.179,.043,.101,0x2a2a2d,'seatBase');
   rod(t-.137,b+.023,.249,t-.137,b+.083,.218,.021,0xac3a2a,'seatBase');
   box(t-.137,b+.106,.213,.067,.058,.051,0xb9342a);
   rod(t-.099,b+.026,.267,t+.052,b+.03,.267,.011,satin);
   for(let x of [t+.001,t+.066])rod(x,b+.028,.264,x,b+.119,.267,.014,graphite,'seatBase');
  }
 }else{
  shape('box',t,b+.013,a,.286,.021,.201,0x895a3d,'inside',.078);
  shape('box',t,b+.016,a,.277,.013,.204,0xf0e5d0,'inside',.078);
  shape('box',t,b+.024,a,.287,.003,.209,0x3d626b,'inside',.078);
  rod(t-.129,b+.031,.066,t+.004,b+.031,.158,.0052,0x3b3a43,'seatBase');
 }
 if(id===3){
  // Lightweight headset stretched over the back panel.
  const x=-.427;
  const path=Array.from({length:14},(_,i)=>{
   const a=-1.97+i*3.94/13;
   return [x+.117*Math.sin(a),b+.384+.139*Math.cos(a),-.272-.028*Math.cos(a)];
  });
  flexibleCord(f,path,.0136,graphite,19);
  for(let t of [-1,1]){
   const u=x+t*.106;
   rod(u,b+.32,-.276,u,b+.32,-.197,.059,0x24272c,'seatBase',.97,12);
   rod(u,b+.32,-.203,u,b+.32,-.187,.041,0x363b41,'seatBase',.81,12);
  }
  flexibleCord(f,[[x+.106,b+.316,-.257],[x+.136,b+.117,-.208],[x+.049,b+.01,-.116],[x-.087,b+.008,-.125],[x-.103,b+.008,-.041],[x+.078,b+.007,-.008],[.004,b+.041,.132]],.0034);
 }
}
function stores(k,ink){
 const h=panel(k,116.323,.964),cab=panel(k,110.099,1.383,PI/2);
 const bottle=(f,x,z,y,tall=false)=>{
  const {rod,shape}=f,blue=0x5d879b;
  rod(x,y,z,x,y+.273,z,.138,blue,'window',1.007,16);
  rod(x,y+.271,z,x,y+.327,z,.14,0x6c9db3,'window',.236,16);
  rod(x,y+.326,z,x,y+.384,z,.034,0x6395ad,'window',1,12);
  for(let y0 of [.019,.117,.254])rod(x,y+y0,z,x,y+y0+.014,z,.144,0x8aafb7,'window',1,16);
  rod(x,y+.383,z,x,y+.412,z,.039,0x504f8d,'seatBase',1,12);
  rod(x,y+.004,z,x,y+.178,z,.131,0x6296ab,'window',1.02,16);
  f.solid(x,y+.167,z,.274,.339,.271);f.shade(x,y,z,.451,.46);
 };
 for(let j=0;j<2;j++)bottle(h,.911+.341*j,-.112,Y);
 const x=.124,y=Y+.951;
 h.box(x,Y+.475,.037,.361,.951,.387,0xb8c1ba,'inside',true);
 h.box(x,Y+.61,.232,.326,.312,.029,0x42474d);
 h.box(x,Y+.793,.232,.334,.073,.037,0x697378);
 h.box(x,Y+.472,.263,.313,.041,.124,0x50575c);
 for(let s of [-1,1]){
  h.box(x+.081*s,Y+.708,.256,.051,.067,.053,0x22292d);
  h.box(x+.081*s,Y+.761,.275,.049,.027,.036,s<0?0xbd4a39:0x436695);
 }
 bottle(h,x,.023,y);
 cab.box(0,Y+.468,0,.919,.924,.626,0x9e9d94,'inside',true);
 cab.box(0,Y+.941,0,.949,.04,.702,0x73655a,'honey');
 for(let d of [-1,1])cab.box(.219*d,Y+.491,.319,.426,.832,.03,0xc2bcb1);
 cab.box(-.148,Y+1.163,.013,.341,.411,.311,0x866145,'panel');
 cab.box(.214,Y+1.149,.032,.306,.373,.319,0xb08865,'inside');
 cab.box(.217,Y+1.138,.194,.196,.086,.006,0xf9eed6);
 cab.label(.217,Y+1.139,.198,.181,.041,ink.badge('教学器材'));
}

