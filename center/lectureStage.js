// Dramatised library orientation. The slides are original illustrations.
import * as T from 'three';
import {D,PI,V,rng,wrap,clamp,lerp} from '../src/base.js';
import {frame,texture} from '../gym/frame.js';
const room='yidan-301',half=PI*.5;
const titles=['在一丹找书','书架上的顺序','走进学习空间','窗边的好位置'];
function paint(c,i){
 const family='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
 const teal='#214e52',cream='#f7f0df',amber='#ffb35e',paper='#ebebd8';
 const bg=c.createLinearGradient(0,0,1536,781);bg.addColorStop(0,'#15393e');bg.addColorStop(1,'#326060');
 c.fillStyle=bg;c.fillRect(0,0,1536,781);
 function text(t,x,y,f,color=cream,w=500){
  c.font=w+' '+f+'px '+family;c.fillStyle=color;c.fillText(t,x,y);
 }
 function line(x,y,a,b,color=paper,w=2){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=w;c.strokeStyle=color;c.stroke();
 }
 c.fillStyle=amber;c.fillRect(81,79,94,7);
 text('YIDAN   /   LIBRARY',201,93,25,cream,630);
 text(titles[i],80,258,77,cream,680);
 let how=[
  ['查书名或作者，记下索书号。','按字母和数字找到对应的架位。'],
  ['先读书标上方的分类号。','同一类图书，再按下一行的号码找。'],
  ['需要讨论，可以到三楼。','想安静阅读，试试四楼的窗边。'],
  ['把书放在光线充足的一侧。','适当转动书页，让反光离开视线。']
 ][i];
 for(let j=0;j<how.length;j++)text(how[j],86,367+62*j,31,'#e1eadb');
 text('一丹图书馆  ·  读者课堂',86,673,25,cream);
 text('0'+(i+1)+'    /    04',1284,676,26,amber,630);
 line(84,599,1442,599,'rgba(246,232,202,.29)');
 if(i===0){
  for(let j=0;j<51;j++){
   c.beginPath();
   const t=j/50;
   c.moveTo(1060,235+309*t);
   c.bezierCurveTo(1135,188+303*t,1286,164+338*t,1384-51*t,138+349*t);
   c.strokeStyle=j===0||j===50?amber:'rgba(220,235,206,.44)';c.lineWidth=j===0||j===50?4.3:1.69;c.stroke();
   c.beginPath();c.moveTo(1057,235+309*t);c.bezierCurveTo(996,188+301*t,878,170+329*t,788+47*t,147+334*t);c.stroke();
  }
  line(1059,234,1059,544,amber,3);
 }else if(i===1){
  for(let j=0;j<6;j++){
   let x=774+j*104,y=155+33*Math.cos(j*.89);
   c.fillStyle=[paper,'#79b6a8','#8fcdc2',amber,paper,'#b1cabe'][j];c.fillRect(x,y,98,524-y);
   c.fillStyle=cream;c.fillRect(x+2,392,94,98);
   for(let l=0;l<2;l++)text(l?['2','6','8','13','14','22'][j]:'O13',x+(l?31:24),431+l*41,23,teal,600);
   line(x+19,y+42,x+79,y+42,teal,5);
   line(x+21,y+62,x+78,y+62,teal,2);
  }
  line(743,526,1427,526,paper,5);
 }else if(i===2){
  for(let j=0;j<4;j++){
   const x=789,y=145+j*108;
   text((4-j)+' F',x,y,35,amber,600);
   text(['研习大厅     安静学习区','报告厅        讨论室','服务台        电脑区','密集书库     放映厅'][j],x+112,y,31,cream,550);
   line(x,y+35,x+574,y+35,'#76928c',1.5);
  }
 }else{
  line(929,108,929,514,paper,4);line(779,108,779,514,paper,4);
  for(const y of [108,293,514])line(779,y,929,y,paper,3);
  c.beginPath();c.moveTo(928,112);c.lineTo(1374,437);c.lineTo(1134,497);c.lineTo(928,285);
  c.closePath();c.fillStyle='rgba(247,198,91,.21)';c.fill();
  line(924,110,1374,438,amber,2);line(944,536,1426,410,paper,4);line(977,528,977,568,paper,3);
  for(let j=0;j<6;j++){
   let y=496-j*6;
   line(1125,y,1248,y-33,cream,3);
  }
  line(1257,434,1384,261,amber,2.5);
 }
}
function projection(k,x,z){
 const r=frame(k,[x+.083,z],half),{ctr,p,beam}=r;
 const w=5.546,h=2.814,c=12.189;
 ctr(0,c,.043,w+.154,h+.147,.091,0x1d1b19,'read');
 ctr(0,c,.089,w,h,.014,0x454444,'read');
 for(const s of [-1,1])ctr(s*2.853,12.13,.079,.181,4.237,.179,0x242123,'alum');
 for(let j=-2;j<3;j++){
  let u=j*1.071;
  ctr(u,14.089,.187,.152,.121,.227,0x29282a,'alum');
  beam(u,14.088,.235,u,13.989,.176,.063,0xd5cab6,'steel');
  beam(u,13.989,.176,u,13.971,.163,.053,0xffedd8,'lamp');
 }
 ctr(0,10.138,.026,.152,.173,.031,0xc7bba9,'alum');
 ctr(2.55,10.179,.069,.384,.185,.114,0x343130,'read');
 if(k.rawBake)return;
 const map=texture(1536,781,c=>paint(c,0));
 if(map)map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 const mat=new T.MeshBasicMaterial({map,toneMapped:true,color:new T.Color().setRGB(1.182,1.211,1.211)});
 const screen=new T.Mesh(new T.PlaneGeometry(w-.031,h-.031),mat);
 screen.position.fromArray(r.pt(0,c,.102));screen.rotation.y=half;
 screen.visible=false;screen.receiveShadow=false;screen.name='一丹 301 读者课堂';
 k.getZone().add(screen);(k.displays??={})['报告厅投影']=screen;
 return screen;
}
function crew(k,r,seats,center,state){
 const scope=k.getZone(),random=rng(80312);
 const palette=[0x474846,0x8d3431,0xc8af9e,0x404961,0x9fa59b,0xf2eedf,0x344842,0x6f7681,0xd4ccbf,0xbb9474,0xbfd3db];
 const present=[[2,3,7],[1,4,5,9],[0,2,6,7,11,13],[2,3,7,9,10,13],[1,5,6,12,16]];
 (D.programmes??={})[room]=[[9.94,10.87],[14.19,15.24],[18.87,19.61]];
 const focus=[-174.948,k.ground+12.446,center[1]];
 let j=0;
 for(const s of seats){
  if(!present[s.row]?.includes(s.col))continue;
  const {x,y,z,a}=s;
  const dx=focus[0]-x,dz=focus[2]-z,yaw=PI-a;
  const aim=clamp(wrap(Math.atan2(dx,dz)-yaw),-.681,.681);
  s.theatre=room;s.scope=scope;
  const n=j++;
  s.hallCrowd=()=>({
   x,y,z,yaw,key:131770+n,id:-1,place:s,seed:random(),active:random(),activity:'sit',audience:room,
   type:[1,3,4,2,7,5,9,0,6][Math.floor(random()*9)],top:palette[Math.floor(random()*palette.length)],
   scale:.876+.081*random(),width:.94+.037*random(),reading:false,standing:false,
   neutralYaw:aim*.852+.136*random()-.072,neutralPitch:Math.atan2(y+.713-focus[1],Math.hypot(dx,dz))*.762+.059*random()-.02,
   palmReach:.328
  });
 }
 (D.lectureStages??=[]).push(({actors,add,talks})=>{
  const [x,y,z]=r.pt(0,k.ground+10.012,-.569);
  const speaker=add(actors,{key:131745,x,y,z,yaw:r.a,room,role:'lecturer',activity:'serve',
   type:2,scale:.957,width:.994,head:0,nod:0,serve:.524,desk:1.062,top:0x565c69,pants:0x262d36});
  const hands=[0,1].map(()=>({p:V(),dir:V(),roll:0,grip:.129,amount:1}));
  Object.assign(speaker,{scope,hands,live:false,next:0,manualUntil:-50,
   page(){state.cycle(true);},
   present(a,t){
    const u=t*.974+a.key*.31,T=a.press,w=a.gesture;
    a.yaw=r.a+(.201+.144*Math.sin(u*.64))*(1-T)+.024*T;
    a.head=lerp(-.058+.326*Math.sin(.522*u),-.158,T);
    a.nod=lerp(.02+.051*Math.sin(1.422*u),.478,T);
    a.posture=.017+.046*T;
    const left=hands[0],right=hands[1];
    left.p.set(.223+.039*Math.sin(u*.705),1.191+.187*w+.041*Math.cos(1.223*u),.238+.156*w);
    left.dir.set(-.035-.114*w,.147+.352*w,.933).normalize();left.roll=.285+.361*w;left.grip=.156-.084*w;
    right.p.set(lerp(-.252-.091*w,-.066,T),lerp(1.173+.036*Math.sin(u),1.091,T),lerp(.248+.105*w,.362,T));
    right.dir.set(.143*(1-T),-.185-.359*T,.879).normalize();right.roll=.192+.215*T;right.grip=.197-.17*T;
   }
  });
  state.speaker=speaker;talks.set(room,speaker);
 });
}
export function seminar(k,r,seats,C,x){
 const screen=projection(k,x,C[1]);
 if(!screen)return;
 const state={index:0,manual:-1,t:0,wasLive:false,speaker:null,screen};
 function show(index){
  const map=screen.material.map;
  if(map&&index!==state.index){paint(map.image.getContext('2d'),index);map.needsUpdate=true;}
  screen.visible=true;state.index=index;
 }
 state.cycle=(fromStage=false)=>{
  const auto=fromStage===true;
  if(!auto){
   state.manual=state.t+90;
   if(state.speaker){const a=state.speaker;a.manualUntil=state.manual;a.next=a.manualUntil;a.pressed=false;}
  }
  if(!auto&&screen.visible&&state.index===3){screen.visible=false;return '报告厅投影已关闭';}
  show(screen.visible?(state.index+1)%4:0);
  return titles[state.index]+'  ·  '+(state.index+1)+' / 4';
 };
 const control=()=>!screen.visible?'打开报告厅投影':state.index===3?'关闭报告厅投影':'读者课堂 · '+titles[state.index+1];
 k.action([x+.212,C[1]],11.342,control,state.cycle,2.93);
 k.action(r.p(-.047,-.146),11.116,control,state.cycle,2.49);
 crew(k,r,seats,C,state);
 k.updaters.push((dt,t,camera)=>{
  state.t=t;
  if(!state.speaker)return;
  const live=state.speaker.live;
  if(t>=state.manual&&state.wasLive!==live){
   if(live)show(0);else screen.visible=false;
   state.wasLive=live;
  }
 });
}

