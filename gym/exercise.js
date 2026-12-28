import * as T from 'three';
import {wetProfile} from '../hydro/littoral/weight.js';
import {dumbbell} from './casting.js';
import {PI,TAU,p3,shift,mix} from '../center/kit.js';
import {track,texture,surface,steel,graphite,amber,frame} from './frame.js';
import {roofY} from './roof.js';
const shell=0x3f4544,black=0x262b2c,chrome=0x9ca8a9,grip=0x212526,orange=0xe89624;
function belt(c,w,h){
 c.fillStyle='#373f43';c.fillRect(0,0,w,h);
 for(let i=0;i<30;i++){
  c.fillStyle='#485156';c.fillRect(i*w/30,0,1,h);c.fillStyle='#293134';c.fillRect(i*w/30+1,0,.8,h);
 }
 c.fillStyle='#c48242';c.fillRect(5,0,12,19);c.fillRect(5,h-19,12,19);
}
function treadmill(f,x,z,b,featured){
 const {k,a,p}=f;
 k.shadow(p(x,z),b,3.21,1.485,a);
 f.ctr(x,b+.106,z,2.041,.191,.754,shell,'alum',0,false,true);
 f.ctr(x+.765,b+.211,z,.516,.175,.782,black,'rubber');
 for(const side of [-1,1]){
  const t=z+side*.392;
  f.ctr(x,b+.16,t,2.074,.141,.059,chrome,'alum');
  f.ctr(x-.784,b+.154,t,.207,.158,.069,black,'rubber');
  f.beam(x+.722,b+.171,t,x+.46,b+1.386,t,.046,shell,'alum','round');
  f.beam(x+.66,b+.289,t,x+.436,b+1.297,t,.028,chrome,'steel');
  f.beam(x+.52,b+1.098,t,x-.032,b+1.022,t,.027,grip,'rubber','round');
  f.beam(x-.032,b+1.022,t,x-.09,b+.987,t,.027,grip,'rubber','round');
  f.beam(x+.515,b+1.116,t,x+.466,b+1.113,z+side*.191,.021,chrome,'alum');
 }
 f.ctr(x+.559,b+.799,z,.173,1.258,.827,shell,'alum',0,false,false);
 k.solidBox(p(x+.567,z),b+.856,.338,1.35,.86,a);
 f.ctr(x+.478,b+1.117,z,.235,.083,.664,black,'rubber');
 f.ctr(x+.377,b+1.169,z,.065,.025,.106,0xd24c2c,'rubber');
 f.ctr(x+.459,b+1.397,z,.103,.309,.628,black,'rubber');
 f.ctr(x+.402,b+1.402,z,.017,.264,.556,0x243a43,'alum');
 for(let j=0;j<9;j++){
  const h=.035+.055*(.5+.5*Math.sin((j+x+z)*1.241));
  f.ctr(x+.39,b+1.309+h*.5,z-.198+j*.048,.012,h,.027,h>.077?orange:0x7ab5a5,'line');
 }
 if(featured){
  const tex=texture(512,256,belt);
  k.mm.belt=new T.MeshStandardMaterial({map:tex,roughness:.88});
  const corners=[[x-.995,z-.322],[x-.995,z+.322],[x+.581,z+.322],[x+.581,z-.322]];
  k.face(corners.map(([u,v])=>f.pt(u,b+.204,v)),0xffffff,'belt',[[0,0],[0,1],[1.072,1],[1.072,0]]);
  const state={on:false,speed:0,m:0};
  const lamp=new T.Mesh(new T.BoxGeometry(.018,.044,.083),new T.MeshBasicMaterial({color:0x384b45}));
  lamp.position.fromArray(f.pt(x+.386,b+1.488,z+.16));lamp.rotation.y=a;k.getZone().add(lamp);
  const label=()=>state.on?'停止跑步机':'启动跑步机';
  k.action(p(x+.36,z),b+1.397,label,()=>{
   state.on=!state.on;lamp.material.color.setHex(state.on?0x86ffb2:0x384b45);
   return state.on?'跑带逐渐加速至 6 km/h':'正在减速 · 累计 '+Math.round(state.m)+' 米';
  },2.14);
  k.updaters.push(dt=>{
   const v=state.on?6/3.6:0;
   if(Math.abs(v-state.speed)<.003)state.speed=v;
   state.speed+=Math.min(1,dt*1.87)*(v-state.speed);
   if(!state.speed)return;
   state.m+=dt*state.speed;
   if(tex)tex.offset.x=(tex.offset.x+dt*state.speed*.678)%1;
  });
 }else{
  f.ctr(x-.211,b+.201,z,1.593,.015,.651,0x313738,'rubber');
  for(let j=-2;j<=2;j++)f.ctr(x+.22*j,b+.209,z,.012,.004,.639,0x515453,'alum');
 }
 f.sign(x+.387,z-.163,x+.387,z+.134,b+1.477,.062,featured?'6.0  km/h':'0.0  km/h','#c5efd9');
}
function bar(f,x,z,y,small=false){
 const {k}=f,a=small?.214:1.04;
 const r=small?.092:.203;
 f.beam(x,y,z-a,x,y,z+a,small?.015:.021,chrome,'steel','round');
 for(const side of [-1,1]){
  const p=small?.093:.667;
  const n=small?2:3;
  for(let i=0;i<n;i++){
   const off=p+(small?.036:.056)*i;
   f.beam(x,y,z+side*off,x,y,z+side*(off+(small?.035:.051)),r-(small?.007:.02)*i,small?black:[0x305155,0x545d61,0x9f6331][i],'rubber','round');
  }
  f.beam(x,y,z+side*(a-.045),x,y,z+side*(a-.005),.028,0x687575,'steel','round');
 }
}
function bench(f,x,z,b){
 const {k,p,a}=f;
 for(const s of [-1,1]){
  f.ctr(x+.63,b+.056,z+s*.536,1.212,.118,.094,black,'alum');
  f.ctr(x+.814,b+.818,z+s*.538,.1,1.619,.087,graphite,'alum');
  f.ctr(x+.758,b+1.202,z+s*.538,.121,.057,.076,chrome,'steel');
  for(let i=0;i<8;i++)f.ctr(x+.759,b+.57+i*.095,z+s*.538,.024,.027,.027,0x1a2022,'alum');
  f.ctr(x+s*.586,b+.195,z,.116,.383,.113,shell,'alum');
  f.ctr(x+s*.586,b+.061,z,.133,.112,.523,black,'rubber');
 }
 bar(f,x+.727,z,b+1.263);
 f.ctr(x+.355,b+.432,z,1.117,.116,.354,black,'rubber');
 f.ctr(x-.52,b+.432,z,.552,.116,.342,0x695244,'rubber');
 f.ctr(x,b+.348,z,1.594,.119,.101,chrome,'alum');
 k.solidBox(p(x+.658,z),b+.738,.578,1.465,1.79,a);
 k.solidBox(p(x,z),b+.246,1.712,.492,.392,a);
 k.shadow(p(x,z),b,3.02,2.25,a);
}
function tower(f,x,z,b,active=false){
 const {k,p,a}=f;
 f.ctr(x,b+.095,z,1.027,.187,1.28,shell,'alum');
 f.ctr(x,b+2.168,z,.912,.152,1.184,black,'alum');
 for(const s of [-1,1]){
  f.ctr(x+.237,b+1.135,z+s*.541,.122,2.157,.095,shell,'alum');
  f.ctr(x-.239,b+1.153,z+s*.524,.094,2.173,.087,shell,'alum');
  f.posts(x-.19,z+s*.147,b+.189,b+2.117,.018,chrome,false);
  f.beam(x+.388,b+.22,z+s*.534,x+1.09,b+.11,z+s*.534,.069,black);
  f.beam(x+.107,b+2.203,z+s*.53,x+.91,b+2.201,z+s*.68,.028,chrome);
  f.beam(x+.91,b+2.201,z+s*.68,x+.95,b+2.084,z+s*.818,.039,grip);
 }
 const n=19;
 const pad=(j)=>{
  f.ctr(x-.19,b+.208+(j+.5)*.059,z,.361,.049,.533,0x292f31,'rubber');
  f.ctr(x-.006,b+.208+(j+.5)*.059,z,.017,.023,.051,j===13?0xffaf35:0x747e83,'alum');
 };
 for(let j=0;j<13;j++)pad(j);
 f.ctr(x+.282,b+1.058,z,.102,.993,.531,0x343e41,'rubber');
 f.beam(x-.182,b+2.256,z,x+.865,b+2.256,z,.013,black);
 for(const u of [x-.182,x+.846])f.beam(u,b+2.219,z-.029,u,b+2.219,z+.029,.074,0x657174,'steel','round');
 f.ctr(x+.785,b+.096,z,1.198,.15,.142,shell,'alum');
 f.ctr(x+.88,b+.284,z,.153,.349,.159,shell,'alum');
 f.ctr(x+.86,b+.483,z,.689,.158,.46,0x342f2c,'rubber');
 k.solidBox(p(x,z),b+1.123,1.024,2.23,1.24,a);k.solidBox(p(x+.854,z),b+.273,.855,.566,.521,a);
 const counter=()=>{
  for(let j=13;j<n;j++)pad(j);
  f.beam(x-.186,b+1.337,z,x-.186,b+2.243,z,.012,0x879291);
 };
 const bar=()=>{
  f.beam(x+.841,b+1.939,z,x+.841,b+2.223,z,.018,0x9aa3a4);
  f.beam(x+.841,b+1.939,z-.433,x+.841,b+1.939,z+.433,.022,chrome,'steel');
  for(const s of [-1,1])f.beam(x+.841,b+1.939,z+s*.434,x+.841,b+1.854,z+s*.741,.028,grip,'rubber','round');
 };
 if(active){
  const high=new T.Group(),low=new T.Group();k.getZone().add(high,low);
  const top=k.bind(high,bar),bottom=k.bind(low,counter);
  let x0=0,v=0,t=0,n=0;
  k.action(p(x+.851,z),b+1.721,'下拉训练杆',()=>{
   if(t>0)return '训练杆正在回位';
   t=1.227;v=.48;n++;return '高位下拉 · 第 '+n+' 次';
  },2.34);
  k.updaters.push(dt=>{
   if(t<=0&&x0===0)return;
   t-=dt;
   const target=t>.526?.404:0;
   const step=Math.min(.033,dt);
   v+=(target-x0)*step*94-v*step*16;x0+=v*step;
   if(t<=0&&Math.abs(x0)<.0013&&Math.abs(v)<.036)x0=v=0;
   high.position.y=-x0;low.position.y=x0;top.dirty=bottom.dirty=true;
  });
 }else{counter();bar();}
 k.shadow(p(x+.32,z),b,2.885,2.144,a);
}
function cycle(f,x,z,b){
 const {k,p,a}=f;
 for(const d of [-1,1]){
  f.beam(x+d*.516,b+.061,z-.282,x+d*.516,b+.061,z+.282,.054,black,'rubber');
  f.beam(x+.449,b+.116,z+.084*d,x+.657,b+.897,z+.066*d,.028,shell);
  f.beam(x+.51,b+1.014,z+.202*d,x+.274,b+1.047,z+.236*d,.027,black,'rubber');
  f.beam(x,b+.329,z+.135*d,x+.148*d,b+.329+.089*d,z+.165*d,.021,chrome,'steel');
  f.ctr(x+.148*d,b+.329+.089*d,z+.229*d,.092,.039,.159,0x1d2123,'rubber');
 }
 f.beam(x-.534,b+.125,z,x+.553,b+.123,z,.059,shell);
 f.beam(x-.041,b+.131,z,x-.298,b+.908,z,.041,chrome);
 f.beam(x+.143,b+.135,z,x+.466,b+1.046,z,.044,black);
 f.beam(x-.123,b+.515,z,x+.388,b+.773,z,.052,0xaf4631);
 f.beam(x+.321,b+.36,z-.069,x+.321,b+.36,z+.069,.258,0x444b4f,'alum','disc');
 f.beam(x+.321,b+.36,z-.078,x+.321,b+.36,z+.078,.211,black,'rubber','disc');
 f.beam(x+.321,b+.36,z-.109,x+.321,b+.36,z+.109,.044,chrome,'steel','round');
 f.ctr(x-.306,b+.914,z,.24,.085,.181,0x322f2d,'rubber');
 f.ctr(x+.455,b+1.025,z,.091,.061,.571,shell,'alum');
 f.ctr(x+.486,b+1.134,z,.136,.164,.244,graphite,'alum');
 k.solidBox(p(x,z),b+.521,1.171,1.041,.547,a);k.shadow(p(x,z),b,2.274,1.42,a);
}
function looseWeights(f){
 const {k,p,a}=f;
 const colorM=0x485154;
 const sections=[[.016,.392,0,0xaab4b5],[.097,.086,-.136,0x283135],[.097,.086,.136,0x283135],[.071,.015,-.185,colorM],[.071,.015,.185,colorM]];
 const displacer=wetProfile(sections,12),hull=new Float32Array(displacer.verts.flat());
 const cast=dumbbell()
 const make=(z)=>{
  const mesh=new T.Mesh(cast.g,cast.m);
  mesh.name='橡胶哑铃';mesh.castShadow=mesh.receiveShadow=true;mesh.position.fromArray(p3(p(-34.19,z),k.ground+track+.958));mesh.rotation.y=a;
  k.loose.add(mesh);
  k.toys.push({mesh,pos:mesh.position.toArray(),yaw:a,size:[.188,.193,.388],hull,displacer,label:'拿起哑铃',mass:7.5,friction:.91,bounce:.083,drag:.21});
 };
 k.mm.weight=new T.MeshStandardMaterial({vertexColors:true,roughness:.537,metalness:.283});
 for(let i=0;i<2;i++)make(-11.914+i*.598);
 for(let i=0;i<2;i++){
  const pos=p(-32.386+i*.765,-15.722),r=.29+i*.031;
  const ball=new T.Mesh(new T.SphereGeometry(r,28,16),new T.MeshStandardMaterial({color:i?0xb68e42:0x497485,roughness:.616}));
  ball.castShadow=ball.receiveShadow=true;ball.position.fromArray(p3(pos,k.ground+track+r+.043));k.loose.add(ball);
  k.toys.push({mesh:ball,pos:ball.position.toArray(),radius:r,label:'拿起健身球',sport:'fitness',mass:1.612,friction:.86,bounce:.589,drag:.278});
 }
}
export function gymroom(f){
 const {k,p,a}=f,b=track;
 k.zone='equipment';
 k.loose??=new T.Group();k.loose.name='体育用品';
 for(let i=0;i<7;i++)treadmill(f,-22.317,-15.592+i*1.547,b,i===3);
 for(let i=0;i<5;i++)cycle(f,-22.764,-2.365+i*1.602,b);
 for(const [x,z]of [[-29.107,-16.245],[-29.107,-12.56],[-29.107,-8.881],[-28.335,15.165]])bench(f,x,z,b);
 for(let j=0;j<4;j++)tower(f,-27.184,-1.273+j*3.581,b,j===1);
 for(const d of [-1,1]){
  f.ctr(-34.192,b+.432,-9.541+d*2.903,.646,.865,.073,graphite,'alum');
  for(let i=0;i<2;i++)f.ctr(-34.192+d*.182,b+.38+i*.449,-9.541,.094,.075,5.876,0x434c50,'alum');
 }
 f.ctr(-34.191,b+.806,-9.541,.488,.044,5.861,0x555f62,'alum',0,false,true);
 for(let i=0;i<10;i++){
  bar(f,-34.19,-11.914+i*.552,b+.511,true);
  if(i>=2)bar(f,-34.19,-11.914+i*.552,b+.942,true);
 }
 k.solidBox(p(-34.189,-9.54),b+.36,.55,.72,5.87,a);
 looseWeights(f);
 for(let j=0;j<4;j++){
  const x=-34.064+(j%2)*1.395,z=-19.559+Math.floor(j/2)*2.893;
  f.ctr(x,b+.014,z,.855,.028,2.02,j%2?0xaa5e33:0x62888c,'sport');
  f.beam(x-.389,b+.115,z-.907,x+.389,b+.115,z-.907,.096,0x664d46,'rubber','round');
 }
 // Black exposed joists, ventilation services and paired downlights.
 for(const x of [-35.21,-33.745,-32.64,-28.728,-26.191,-23.17,-20.66]){
  const y=roofY(x)-2.462;
  f.beam(x,y,-22.723,x,y,21.078,x< -34?.103:.073,0x6b7575,'alum','round');
 }
 for(const x of [-32.711,-25.631]){
  const y=roofY(x)-2.577;
  f.ctr(x,y,-3.781,.804,.397,36.241,0x717975,'alum');
  for(let i=-6;i<=4;i++){
   const z=i*3.494;
   f.ctr(x,y,z,.825,.434,.098,0x44494a,'alum');
   f.ctr(x,y-.228,z,.528,.087,.58,0x353d3e,'alum');
  }
 }
 for(const z of [-21.644,-17.423,-13.021,-8.73,-4.383,0,4.432,8.832,13.152,17.728,21.863]){
  const t=x=>roofY(x)-2.937;
  f.beam(-35.821,t(-35.821),z,-19.227,t(-19.227),z,.062,0x434849);
  for(const x of [-34.078,-29.464,-24.418,-21.364]){
   if(x<-27&&z>0&&z<12.04)continue;
   f.ctr(x,t(x)-.085,z,.154,.181,.19,0x45494a,'alum');
   f.ctr(x,t(x)-.189,z,.136,.026,.146,0xffe4c4,'lamp');
   if(x===-29.464||x===-21.364)k.light(p(x,z),t(x)-.285,9.72,8.21,0xffe2bf);
  }
 }
 f.wall(-36.317,-24.014,-36.317,24.014,b,16.977,.102,0x3f4849,'alum',false,true);
 for(let j=0;j<17;j++){
  const v=-23.017+j*2.713;
  f.ctr(-36.211,b+1.443,v,.054,2.724,2.652,0x92a0a1,'mirror');
 }
 for(let j=0;j<4;j++){
  const x=-34.915+j*2.176;
  f.ctr(x,b+.249,19.698,1.831,.486,.552,0x988275,'wood',0,false,true);
  for(const t of [-.551,0,.551])k.seat(p(x+t,19.698),b,-a,'健身房休息椅',.49);
 }
 f.spawn('润杨体育馆 · 健身房',-24.528,-16.991,b,-25.111,-5.314,b+1.187);
}

// Reused by the small fitness room on the lakeside promenade.
export {treadmill, bench, tower, cycle};
