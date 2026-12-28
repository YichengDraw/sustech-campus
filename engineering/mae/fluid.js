import {panel,canvas,PI,TAU,ground as Y,graphite,rand,print,stroke,disc} from './hardware.js';
import {table,wheel,switches,pressure,motor,crank,part,azure,frame,stainless,rubber,black} from './labTools.js';
import {waterTable,waterStep,taps,g as gravity} from './mechanics.js';
const cloudy=0xe2e0d9,red=0xac4232,blue=0x3a729f;
function caseUnit(f,x,z,y,ink,display=false,caption='管路流量测量',q=0){
 const {box,label}=f;
 box(x,y+.334,z,.859,.667,.462,0xc0c1bd,'inside');
 box(x,y+.662,z,.861,.029,.46,0xdeffff,'rail');
 box(x,y+.325,z+.237,.793,.591,.039,0xe9e8df);
 box(x,y+.374,z+.259,.527,.337,.022,0x33363b,'seatBase');
 if(display)label(x,y+.375,z+.272,.493,.291,[0,0,1,0,1,1,0,1],'maeFlow');
 else box(x,y+.374,z+.276,.477,.288,.014,0x464943,'inside');
 label(x,y+.597,z+.259,.416,.077,ink.badge(caption));
 switches(f,x+.196,y+.113,z+.277);
 for(let t of [-1,1])for(let s of [-1,1])box(x+t*.361,y+.313+s*.242,z+.258,.017,.017,.009,0x5b6266,'seatBase');
 for(let j=-3;j<=3;j++)box(x+.429,y+.418+j*.023,z,.007,.009,.238,0x777c79);
 f.solid(x,y+.327,z,.856,.662,.463);
}
function pressureReadout(k,state){
 const {ctx:c,map}=canvas(k,'maeFlow',468,278,{lit:false,fast:true});
 return ()=>{
  const q=state.flux*1000;
  c.fillStyle='#132b38';c.fillRect(0,0,468,278);
  print(c,'管路流量',21,22,20,'#bfdbd6');print(c,q.toFixed(2)+' L/s',443,22,23,'#eac970','right');
  stroke(c,[[20,47],[448,47]],'#558185');
  const u=22;
  for(let j=0;j<taps.length;j++){
   const x=19+j*75,v=state.levels[j];
   c.fillStyle='#284652';c.fillRect(x,72,49,98);
   c.fillStyle='#56b8c1';c.fillRect(x,170-v*206,49,v*206);
   print(c,(state.levels[j]*1000).toFixed(0),x+25,189,17,'#d2ece9','center');
   print(c,state.speeds[j].toFixed(2),x+25,217,17,'#f0dbad','center');
  }
  stroke(c,[[18,236],[448,236]],'#436c73');
  print(c,'水柱高度  /  mm',20,254,15,'#a6d6d7');
  print(c,'断面流速  /  m·s⁻¹',444,254,15,'#e5cd9d','right');
  map.needsUpdate=true;
 };
}
function waterRig(env,x,z,angle,live=false){
 const {k,ink,actions,g}=env;
 const f=panel(k,x,z,angle),{box,rod,shape,label}=f;
 const yt=Y+.814,state=waterTable();
 table(f,0,0,yt,3.351,.964,stainless,true);
 box(-1.135,Y+.463,0,.927,.567,.831,stainless,'rail');
 caseUnit(f,-1.15,-.068,yt,ink,live,'变截面流量演示');
 box(.089,Y+.237,.012,1.431,.227,.638,0x939b9d,'rail');
 box(.061,Y+.361,.014,1.389,.031,.621,0x759ba6);
 box(1.111,Y+.196,.051,.695,.033,.514,0x868887,'rail');
 box(1.347,Y+.161,.182,.097,.082,.116,0x555c61,'seatBase');
 motor(f,1.093,Y+.21,.051,1,.973,0x6c8680);
 for(let s of [-1,1])box(.193+s*.748,yt+.391,-.303,.039,.789,.039,stainless,'rail');
 box(.193,yt+.778,-.301,1.549,.05,.042,stainless,'rail');
 box(.193,yt+.456,-.285,1.419,.559,.041,0xdee1d9);
 box(.193,yt+.158,-.273,1.383,.071,.047,0x84949c,'rail');
 for(let j=0;j<=25;j++){
  const y=yt+.216+j*.02;
  box(.193,y,-.263,j%5===0?1.358:1.304,j%5===0?.0031:.0014,.005,j%5===0?0x7a9293:0xb2bfbc);
 }
 const levels=[],Y0=yt+.214;
 const positions=[-.416,-.168,.083,.326,.581,.806];
 const diamFactor=.94;
 const r0=.023;
 for(let i=0;i<6;i++){
  const u=positions[i],r=taps[i]*diamFactor*.5;
  if(i>0)rod(positions[i-1],yt+.116,.126,u,yt+.116,.126,taps[i-1]*diamFactor*.5,0x6e97a9,'window',taps[i]/taps[i-1],16);
  rod(u-.017,yt+.116,.126,u+.017,yt+.116,.126,r+.007,0x979ea1,'rail',1,12);
  rod(u,yt+.116,.126,u,yt+.163,.126,.0065,0x996d39,'rail');
  rod(u,yt+.161,.132,u,yt+.158,-.199,.0075,0x7f888e,'rail');
  rod(u,yt+.154,-.199,u,yt+.222,-.199,.012,0x858b8a,'rail');
  rod(u,Y0,-.204,u,Y0+.526,-.204,.0225,0x96b8c0,'window',1,12);
  rod(u-.012,Y0,-.186,u-.012,Y0+.526,-.186,.0017,0xd4e1de,'inside');
  rod(u,Y0+.509,-.204,u,Y0+.541,-.204,.024,0x5b7074,'seatBase');
  if(live){
   const stem=part(k,g,f,u,Y0,-.204,(q,o)=>{
    q.rod(0,0,0,0,1,0,.0172,0x327691,'inside',1,12);
    q.rod(0,.986,0,0,1,0,.0182,0x9dd5df,'inside',1,12);
   });levels.push(stem);stem.scale.y=state.levels[i];
  }else rod(u,Y0,-.204,u,Y0+state.levels[i],-.204,.0176,blue,'inside',1,12);
 }
 for(let [a,b,c]of [[-.653,-.414,-.651],[.806,1.31,1.28]]){
  rod(a,yt+.116,.126,b,yt+.116,.126,r0,stainless,'rail',1,14);
  rod(c,yt+.116,.126,c,Y+.363,.126,r0,stainless,'rail',1,14);
  rod(c,yt+.116,.124,c,yt+.269,.124,.019,0xb67f43);
  rod(c,yt+.255,.129,c,yt+.278,.129,.048,red,'seatBase');
 }
 box(1.267,yt+.139,-.136,.446,.243,.35,0xb2b8b5);
 rod(1.268,yt+.203,-.187,1.268,yt+.551,-.187,.024,stainless);
 pressure(f,1.268,yt+.527,-.127,.124,ink,.436);
 f.solid(.456,yt+.347,-.067,2.255,.693,.557);
 const dial=part(k,g,f,1.114,yt+.192,.428,q=>crank(q,0,0,0,.116,0xad3930));
 rod(1.114,yt+.193,.378,1.114,yt+.193,.029,.017,stainless,'rail');
 dial.rotation.z=-state.valve*1.342;
 if(!live)return null;
 const draw=pressureReadout(k,state);draw();
 const change=()=>{
  state.speed=(state.speed+1)%4;
  return '流量设为 '+[.293,.614,.931,1.183][state.speed].toFixed(2)+' 升/秒，观察细管中的水柱。';
 };
 f.control(1.114,yt+.192,.522,'调节演示流量',change,1.859);
 f.control(-1.142,yt+.391,.281,'调节演示流量',change,2.04);
 let elapsed=0;
 actions.push((dt,t,u,y,v)=>{
  if(Math.abs(u-x)>14||Math.abs(v-z)>14||y>5.68)return;
  if(Math.abs(state.speed-state.valve)<.00001&&Math.max(...state.vertical.map(Math.abs))<.000096)return;
  waterStep(state,Math.min(.091,dt));
  dial.rotation.z=-state.valve*1.342;
  for(let [j,p]of levels.entries())p.scale.y=state.levels[j];
  elapsed+=dt;if(elapsed>.061){draw();elapsed=0;}
 });
 return {f,state,levels,change,dial};
}
function bench(env,x,z,angle,mode){
 const {k,ink}=env;
 const f=panel(k,x,z,angle),{box,rod,shape}=f;
 const top=Y+.886,width=2.532;
 table(f,0,0,top,width,.938,stainless,true,true);
 if(mode===2){
  for(let j=-2;j<=2;j++){
   box(j*.411,top+.167,-.067,.383,.296,.56,0x6a7882,'rail');
   rod(j*.411,top+.261,.196,j*.411,top+.261,.282,.061,0x7b8180);
   crank(f,j*.411,top+.258,.277,.073,j===2?0x933c34:0x4a6066);
  }
 }else{
  caseUnit(f,-.751,-.041,top,ink,false,mode?'局部阻力测量':'沿程压力测量');
  for(let t of [-1,1]){
   rod(t*.471+.496,top,-.34,t*.471+.496,top+.621,-.34,.017,frame);
   rod(t*.471+.496,top+.547,-.347,t*.471+.496,top+.547,.357,.012,stainless);
  }
  rod(.013,top+.557,-.335,.98,top+.557,-.335,.016,stainless);
  motor(f,.494,top+.011,-.051,mode?-1:1,.937);
  for(let j=0;j<5;j++){
   const u=top+.133+j*.081,v=.222-.097*j;
   rod(-.228,u,v,1.123,u,v,.023,stainless,'rail',1,12);
   rod(1.017,u,v,1.127,u,v,.033,red,'seatBase');
   rod(1.098,u,v,1.098,top-.421,v,.018,stainless);
   rod(1.079,u,v,1.129,u,v,.027,0x76766d,'rail');
   rod(-.163,u,v,-.12,u,v,.031,0x9f6d41,'rail');
  }
 }
}
function reservoir(k){
 const f=panel(k,69.151,3.356,-PI/2),{box,rod,shape}=f;
 box(0,Y+.583,0,4.74,1.119,1.866,0x23538b,'seatBase',true);
 box(-.733,Y+1.769,.032,3.102,2.123,1.663,0x245785,'seatBase',true);
 for(let i=-2;i<=1;i++){
   const u=i*.766-.291;
   box(u,Y+2.005,.87,.592,.991,.023,0x275782,'inside');
   for(let h of [1.446,2.559])box(u,Y+h,.896,.675,.08,.086,0x286092,'seatBase');
 }
 for(let i=0;i<4;i++){
  box(1.819,Y+1.661+i*.181,.776,.873,.028,.233,0x3373a7,'seatBase');
  box(.933+i*.308,Y+1.604,.838,.052,.963,.064,0x225181,'seatBase');
 }
 for(let i=0;i<3;i++)box(.866+i*.341,Y+1.676,.813,.265,.771,.012,0x5185b1,'window');
 for(let u of [-2.373,-1.676,-.854,.032,.918,1.721,2.362]){
  box(u,Y+.639,.94,.057,1.241,.079,azure);
  if(u<1)box(u,Y+1.867,.879,.059,1.939,.088,azure);
 }
 for(let h of [Y+.216,Y+1.079,Y+1.257])box(0,h,.952,4.75,.079,.087,0x24619b,'seatBase');
 box(-.733,Y+2.822,.879,3.123,.089,.134,0x28689f,'inside');
 for(let j=0;j<4;j++)rod(-1.576+j*.066,Y+2.736,.939,-1.576+j*.066,Y+2.361,.943,.009,stainless);
 const path=[[-.74,Y+2.774,.056],[-.74,Y+3.013,.115],[-.65,Y+3.137,.311],[-.555,Y+3.165,.82],[-.41,Y+3.081,1.014],[-.22,Y+2.91,1.079],[-.17,Y+2.483,1.083],[-.017,Y+2.376,1.087],[.856,Y+2.357,1.086],[1.107,Y+2.323,1.083],[1.174,Y+2.154,1.083],[1.179,Y+1.247,1.084]];
 for(let i=1;i<path.length;i++){
  rod(...path[i-1],...path[i],.105,0x246aaf,'seatBase',1,16);
  const [x,y,z]=path[i];shape('sphere',x,y,z,.217,.221,.22,0x2361a2,'seatBase');
 }
 for(let h of [1.524,2.148])rod(1.179,Y+h,1.084,1.179,Y+h+.063,1.084,.139,0x18548c,'seatBase',1,16);
 for(let j of [0,1,2])box(1.027+j*.414,Y+1.661,.653,.351,.764,.279,0x526878,'window');
}
function duct(k,ink,x,z,angle){
 const f=panel(k,x,z,angle),{box,rod}=f;
 const b=Y+.792;
 table(f,0,0,b,3.527,1.121,frame,true);
 for(let s of [-1,1]){
  const u=s*1.334;
  box(u,b+.535,0,.079,1.064,.071,stainless,'rail');
  box(u,b+.97,0,.373,.263,.479,0x949a96,'seatBase');
  motor(f,u,b+1.08,.012,s,.917,0x758a7e);
 }
 box(.021,b+.633,0,2.145,1.005,.924,0xb9b6ab,'rail');
 for(let a of [-1,1]){
  box(a*1.083,b+.627,.001,.068,1.094,1.119,0x868f8d,'rail');
  for(let j=0;j<5;j++)rod(a*1.107,b+.21+j*.21,-.266,a*1.107,b+.21+j*.21,.474,.014,black,'seatBase');
 }
 box(0,b+.608,.47,1.287,.686,.021,0x45646e,'window');
 box(0,b+.554,.484,.896,.132,.056,0xb3ede9,'window');
 for(let j=0;j<3;j++)pressure(f,(j-1)*.319,b+.234,.544,.089,ink,j*.52);
 f.solid(0,b+.618,0,3.179,1.243,.927);
}
export function water(env){
 const {k,ink}=env;
 reservoir(k);
 duct(k,ink,65.272,3.252,-PI/2);
 for(let x of [57.128,60.142,63.194])bench(env,x,1.569,0,x>61?2:1);
 const rig=waterRig(env,59.913,8.563,-PI/2,true);
 waterRig(env,63.559,8.58,-PI/2);
 bench(env,67.142,8.543,-PI/2,1);
 bench(env,56.873,5.097,0,0);
 bench(env,60.19,5.011,0,1);
 bench(env,69.134,11.349,-PI/2,2);
 for(let j=0;j<3;j++){
  const stack=panel(k,69.289,6.491+j*1.173,-PI/2);
  table(stack,0,0,Y+.753,1.039,.817,0x315d90,true,true);
  for(let t of [-1,1])stack.box(.469*t,Y+1.119,-.338,.054,.838,.082,0x2768a6);
  stack.box(0,Y+1.534,-.316,1.039,.065,.11,0x3879b0);
  if(j!==2){
   const boxY=Y+.982;
   stack.box(0,boxY,0,.661,.448,.49,0xb2936f,'panel');
   stack.box(0,boxY+.226,0,.67,.015,.081,0xcdaf85);
   stack.box(-.123,boxY+.032,.247,.223,.124,.009,0xe4ddc8);
  }
 }
 for(let x of [56.272,59.345]){
  const f=panel(k,x,13.452,PI);
  table(f,0,0,Y+.774,2.358,.872,frame,true,true);
  for(let s of [-1,1])f.box(.528*s,Y+.958,0,.849,.331,.551,0xa78867,'panel');
 }
 k.spawn('力航 · 流体力学教学实验室',[56.496,Y+1.65,11.628],[61.575,1.464,6.084],'面向银色实验台的红色手轮按 E，比较流量、流速和六处水柱的高度。','室内');
 k.spawn('力航 · 水柱演示',[58.226,Y+1.65,9.015],[59.887,1.174,8.42],'理想等高管道中，窄段的流速较大，静压较低。','室内');
 return rig;
}

