// Three public teaching interactives. Values are generated from the inputs,
// with no location data, recordings or participant material from actual events.
import {PI,TAU,clamp} from '../kit.js';
import {Y,grey,ink,metal} from './frame.js';
import {sheet,stamp} from './fittings.js';
import {D} from '../../src/base.js';
import {explain} from './gestures.js';
const white='#f6fafc',night='#142e47',blue='#146a94',green='#288369',amber='#bf622d',brick='#9f3923',greyBlue='#567080';
const point=(x,y)=>[x,y];
const rad=a=>a*PI/180;
const station=[[13,14],[78,10],[47,64]];
const source=[[45,36],[24,51],[66,24]];
const latitudes=[22.6,0,46,70,-33.8];
const season=['春分','夏至','秋分','冬至'];
const names=['E3153','E3152','E3147'];
const titles=[
 ['相隔几秒的两声回响','波先后到达的时间','从三个台站找震中'],
 ['北纬 22.6° 的白昼','太阳直射点的移动','白天能有多长？'],
 ['一次摆动要多久？','摆长与周期','同一只摆，两个星球']
];
export function mechanism(id){
 const e={id,page:0,clock:0,running:true,shift:0};
 const reset=()=>Object.assign(e,{target:0,x:30,z:21,latitude:0,season:1,len:1,clock:0,running:true});
 function state(){
   if(id===0){
      const d=source[e.target];e.error=Math.hypot(e.x-d[0],e.z-d[1]);
      e.records=station.map(([x,z])=>{
         const m=Math.hypot(d[0]-x,d[1]-z),guess=Math.hypot(e.x-x,e.z-z);
         return {x,z,p:m/6,s:m/3.5,diff:m*(1/3.5-1/6),r:m,guess,error:guess-m}
      })
   }else if(id===1){
      const lat=latitudes[e.latitude],tilt=23.44*Math.sin(PI*.5*e.season);
      e.phi=lat;e.delta=tilt;e.height=90-Math.abs(lat-tilt);
      e.sunlight=24*Math.acos(clamp(-Math.tan(rad(lat))*Math.tan(rad(tilt)),-1,1))/PI
   }else{
      e.length=[.258,.407,.556][e.len];
      e.periods=[9.81,1.62].map(g=>TAU*Math.sqrt(e.length/g))
   }
 }
 reset();state();
 function apply(key){
   let result='';
   switch(key){
     case 'next':e.page=(e.page+1)%3;e.clock=0;break;
     case 'play':e.running=!e.running;result=e.running?'继续演示':'暂停演示';break;
     case 'reset':reset();e.page=id===0?2:0;result='恢复初始条件';break;
     case 'left':e.x=Math.max(0,e.x-3);e.page=2;break;
     case 'right':e.x=Math.min(90,e.x+3);e.page=2;break;
     case 'top':e.z=Math.min(72,e.z+3);e.page=2;break;
     case 'bottom':e.z=Math.max(0,e.z-3);e.page=2;break;
     case 'source':e.target=(e.target+1)%3;e.x=30;e.z=21;e.page=2;break;
     case 'latitude':e.latitude=(e.latitude+1)%latitudes.length;e.page=2;break;
     case 'season':e.season=(e.season+1)%4;e.page=1;break;
     case 'length':e.len=(e.len+1)%3;e.clock=0;e.page=1;break;
     case 'restart':e.clock=0;e.page=2;e.running=true;break
   }
   state();
   if(!result&&key!=='next'){
     if(id===0)result=e.error<.001?'找到震中，三个台站的距离都吻合':'估计震中  ('+e.x+', '+e.z+') 千米';
     if(id===1)result=season[e.season]+' · '+latitudeName(e.phi)+' · 白昼 '+e.sunlight.toFixed(2)+' 小时';
     if(id===2)result='摆长 '+(100*e.length).toFixed(1)+' 厘米'
   }
   return result||names[id]+' · '+titles[id][e.page]
 }
 return {e,apply}
}
function brush(c){
 const label=(s,x,y,n,col=night,a='left',b=510,w=1120)=>stamp(c,s,x,y,n,col,a,b,w);
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const line=(x,y,u,v,col,d=2)=>{c.lineWidth=d;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
 const circle=(x,y,r,col,w=0)=>{c.beginPath();c.arc(x,y,r,0,TAU);if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const curve=(pts,col,d=2)=>{c.beginPath();c.lineWidth=d;c.strokeStyle=col;for(let p of pts)c.lineTo(...p);c.stroke()};
 return {label,rect,line,circle,curve}
}
function seismic(c,e,b){
 const {label,rect,line,circle,curve}=b;
 const colors=[blue,amber,green],pos=(x,z)=>[640+x*5.73,637-z*5.73];
 const view=e.page;
 if(view===2||view===0){
   const region=[640,224.44,515.7,412.56];
   rect(...region,'#e4edf1');c.save();c.beginPath();c.rect(...region);c.clip();
   for(let i=0;i<=90;i+=9)line(...pos(i,0),...pos(i,72),'#c3d2d9',1.6);
   for(let i=0;i<=72;i+=9)line(...pos(0,i),...pos(90,i),'#c3d2d9',1.6);
   if(view===0){
      const o=pos(...source[e.target]),clock=e.clock%15;
      circle(...o,6*clock*5.73,blue,4);circle(...o,3.5*clock*5.73,amber,4);circle(...o,9,night)
   }else{
      for(let [i,r]of e.records.entries())circle(...pos(r.x,r.z),r.r*5.73,colors[i],3);
      const [x,z]=pos(e.x,e.z);rect(x-19,z-2,38,4,brick);rect(x-2,z-19,4,38,brick);
      if(e.error===0)circle(x,z,21,green,6)
   }
   for(let [i,r]of e.records.entries()){
      const [x,z]=pos(r.x,r.z);
      circle(x,z,17,white);circle(x,z,15,colors[i]);label('ABC'[i],x,z,20,white,'center',710)
   }
   c.restore();label('0',627,661,20);label('90 km',1159,661,20,greyBlue,'right');label('北 ↑',1153,193,22,blue,'right');
 }
 if(view===0){
   label('同一条路径，先到的是纵波。',53,247,32);label('纵波',53,356,28,blue);label('6.0 km/s',546,355,39,blue,'right',660);
   label('横波',53,438,28,amber);label('3.5 km/s',546,438,39,amber,'right',660);
   label('经过时间',53,574,25,greyBlue);label((e.clock%15).toFixed(1)+' 秒',547,573,46,night,'right',640)
 }else if(view===1){
   label('纵波与横波的时差越大，震源就越远。',53,224,32);
   const end=Math.max(18,Math.ceil(Math.max(...e.records.map(r=>r.s)))+1);
   const x=t=>497+Math.min(end,t)*675/end;
   for(let [i,r]of e.records.entries()){
      const y=312+i*126;
      label('台站 '+'ABC'[i],52,y,30,colors[i]);label('相隔 '+r.diff.toFixed(2)+' 秒',386,y,28,night,'right');
      rect(476,y-52,713,106,'#e1eaee');line(488,y,1178,y,'#93a8ad',1.6);
      const pts=[];
      const impulse=(t,phase)=>t<0?0:Math.sin(t*phase)*Math.exp(-t*1.33);
      for(let j=0;j<520;j++){
         const t=j*end/519,a=31*impulse(t-r.p,29)+56*impulse(t-r.s,21);
         pts.push(point(x(t),y+a))
      }
      curve(pts,colors[i],2.4);
      for(let [t,col]of [[r.p,blue],[r.s,amber]]){line(x(t),y-46,x(t),y+46,col,2.4);label(t===r.p?'P':'S',x(t)+9,y-35,18,col)}
      line(x(e.clock%end),y-40,x(e.clock%end),y+40,'#3e4d60',1.7)
   }
   label('0',495,661,21);label(end+' 秒',1170,661,20,greyBlue,'right')
 }else{
   label('台站',54,249,23,greyBlue);label('观测距离',294,249,23,greyBlue,'right');label('估计距离',554,249,23,greyBlue,'right');
   for(let [i,r] of e.records.entries()){
      const y=325+i*75;label('ABC'[i],54,y,33,colors[i],'left',680);label(r.r.toFixed(2)+' km',292,y,28,night,'right');
      label(r.guess.toFixed(2)+' km',553,y,28,Math.abs(r.error)<.01?green:brick,'right')
   }
   label(e.error===0?'三条距离同时吻合':'移动十字标记，寻找共同交点',55,588,31,e.error===0?green:blue,'left',671);
   label('估计位置  ('+e.x+', '+e.z+') km',55,648,23,greyBlue)
 }
}
function latitudeName(phi){
 return phi===0?'赤道':(phi>0?'北纬 ':'南纬 ')+Math.abs(phi)+'°'
}
function solarProfile(c,e,b){
 const {label,rect,line,circle,curve}=b,x=t=>585+t*545;
 const minute=Math.round(e.sunlight*60),hours=minute===0?'极夜':minute===1440?'极昼':Math.floor(minute/60)+' 时 '+(minute%60)+' 分';
 const align=latitudeName(e.phi);
 label(align,49,237,32,night,'left',660);
 label(season[e.season],50,308,38,blue,'left',640);
 if(e.page===1){
    const y=a=>398-a*6.8;
    const track=t=>Math.asin(Math.sin(rad(23.44))*Math.sin(TAU*t))*180/PI;
    rect(553,199,618,385,'#e3ecef');
    for(let v of [23.44,0,-23.44]){
       line(578,y(v),1133,y(v),v?'#b1c6cf':'#7699a1',1.88);
       label(v+'°',542,y(v),19,greyBlue,'right')
    }
    const p=[];
    for(let i=0;i<=220;i++)p.push(point(x(i/220),y(track(i/220))));
    curve(p,'#2b7282',4);
    for(let j=0;j<=4;j++){
       const v=j/4;
       line(x(v),209,x(v),574,'#acbdc3',1.22);
       circle(x(v),y(track(v)),j===e.season?13:6,j===e.season?amber:blue);
       label(season[j%4],x(v),614,21,j===e.season?amber:greyBlue,'center',580)
    }
    label('直射纬度',50,403,26,greyBlue);label(latitudeName(Math.abs(e.delta)<1e-6?0:+e.delta.toFixed(2)),50,458,40,green,'left',650);
    label('正午高度角  '+e.height.toFixed(2)+'°',50,589,26,blue);
    label('横轴为太阳黄经，每格 90°',862,658,20,greyBlue,'center')
 }else{
    label('白昼时间',50,408,25,greyBlue);label(hours,50,466,43,green,'left',670);
    label(e.height<0?'太阳整日位于地平线下':'正午高度角  '+e.height.toFixed(2)+'°',50,592,25,blue);
    const y=v=>433-v*132/90;
    rect(513,222,674,441,'#e6eff0');
    for(let t=0;t<=24;t+=6){
       line(x(t/24),245,x(t/24),588,'#bacad2',1.5);
       label(t+' 时',x(t/24),619,20,greyBlue,'center')
    }
    for(let v of [60,0,-60]){line(574,y(v),1143,y(v),v?'#afc6cc':'#587883',v?1.4:2.4);label(v+'°',566,y(v),19,greyBlue,'right')}
    const phi=rad(e.phi),delta=rad(e.delta),sun=t=>Math.asin(clamp(Math.sin(phi)*Math.sin(delta)+Math.cos(phi)*Math.cos(delta)*Math.cos(TAU*(t-.5)),-1,1))*180/PI;
    const p=[],i0=Math.round((.5-e.sunlight/48)*240),i1=240-i0;
    for(let i=0;i<=240;i++)p.push(point(x(i/240),y(sun(i/240))));
    curve(p,'#59788b',3.3);
    if(i1>i0){
       curve(p.slice(i0,i1+1),amber,5.6);
       for(let t of [i0,i1])circle(...p[t],7,amber)
    }
    label('太阳高度随当地太阳时变化',853,265,21,night,'center',620)
 }
}
function pendulumData(c,e,b){
 const {label,rect,line,circle,curve}=b;
 if(e.page===1){
   const x=t=>526+655*t/.64,y=t=>611-t*93.6;
   rect(461,244,746,402,'#e4edef');
   for(let t=0;t<=.601;t+=.2){line(x(t),261,x(t),611,'#b5c7cb',1.38);label(t.toFixed(1)+' m',x(t),633,18,greyBlue,'center')}
   for(let t of [0,1,2,3]){line(524,y(t),1184,y(t),'#b5c7cb',1.48);label(t+' s',514,y(t),17,greyBlue,'right')}
   for(let [i,g] of [9.81,1.62].entries()){
     const scale=L=>TAU*Math.sqrt(L/g),p=[];
     for(let j=0;j<=150;j++){let L=.64*j/150;p.push(point(x(L),y(scale(L))))}
     const tone=i?amber:blue;
     curve(p,tone,4.41);circle(x(e.length),y(scale(e.length)),10,tone);
     label(i?'月球':'地球',51,402+i*111,24,tone);
     label(e.periods[i].toFixed(3)+' 秒',382,402+i*111,31,tone,'right',610)
   }
   label('当前摆长',51,238,24,greyBlue);label((e.length*100).toFixed(1)+' cm',51,303,43,night,'left',661);
   label('摆长变为 4 倍，周期变为 2 倍。',51,628,23,green)
 }else{
   label('相同时间内，月球上的摆来回次数更少。',49,218,28,night);
   const g=Math.min(12,e.clock),rat=e.periods[1]/e.periods[0],start=78,width=1071;
   for(let [i,p] of e.periods.entries()){
      const y=343+i*193,col=i?amber:blue;
      label((i?'月球':'地球')+'     已完成 '+Math.floor(g/p)+' 个周期',70,y-51,28,col,'left',676);
      for(let j=0;j<12/p;j++){
          let x=start+j*p/12*width,w=Math.min(p,12-p*j)*width/12;
          rect(x,y,w-3,59,'#d7e2e6');if(g>j*p)rect(x,y,Math.max(0,Math.min(w-3,(g-j*p)*width/12)),59,col);
          line(x,y-4,x,y+66,'#bac4c7',1.64)
      }
      const u=start+g*width/12;line(u,y-13,u,y+72,night,2);circle(u,y-12,6,night)
   }
   label('从静止释放后  '+g.toFixed(1)+' 秒',72,658,25,greyBlue);
   label('周期之比约为 '+rat.toFixed(2),1154,658,25,green,'right',640)
 }
}

function sunlight(c,e,b){
 if(e.page)return solarProfile(c,e,b);
 const {label,rect,line,circle,curve}=b;
 const tilt=rad(e.delta),latitude=rad(e.phi),cx=861,cy=411,r=183;
 const loc=(x,y)=>[cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy-x*Math.sin(tilt)-y*Math.cos(tilt)];
 const fill=c.createLinearGradient(cx-r,cy,cx+r,cy);
 fill.addColorStop(0,'#63b9ce');fill.addColorStop(.498,'#3089ad');fill.addColorStop(.502,'#1a4e6d');fill.addColorStop(1,'#162d44');
 c.fillStyle=fill;c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();
 const pts=[];
 for(let angle=-75;angle<=75;angle+=15){
    const y=r*Math.sin(rad(angle)),a=r*Math.cos(rad(angle));
    line(...loc(-a,y),...loc(a,y),'#accaca',1.3)
 }
 line(...loc(0,-r-29),...loc(0,r+28),night,3);
 const [u,v]=loc(0,r+48);label('N',u,v,24,night,'center',690);
 const y=r*Math.sin(latitude),x=r*Math.cos(latitude);line(...loc(-x,y),...loc(x,y),'#ffd08c',5);
 circle(...loc(-x,y),7,'#eb7d46');circle(...loc(-x,y),10,white,2);
 for(let i=-2;i<3;i++){
    const z=cy+i*52;
    line(515,z,659,z,'#d07b39',3);curve([[648,z-7],[659,z],[648,z+7]],'#d07b39',3)
 }
 label('日光',576,247,23,amber,'center');label('昼',cx-74,cy+36,27,white,'center');label('夜',cx+74,cy+36,27,white,'center');
 label(e.phi===0?'赤道':(e.phi>0?'北纬 ':'南纬 ')+Math.abs(e.phi)+'°',52,237,35);
 label(season[e.season],52,312,44,blue,'left',670);
 const minutes=Math.round(e.sunlight*60);label(minutes===0?'极夜':minutes===1440?'极昼':Math.floor(minutes/60)+' 时 '+(minutes%60)+' 分',52,430,49,night,'left',650);
 label('太阳在地平线上方的时间',52,490,23,greyBlue);
 label('正午高度角  '+e.height.toFixed(2)+'°',52,612,29,green);
 for(let i=0;i<4;i++){
   const x=658+i*125;rect(x-50,632,104,46,i===e.season?blue:'#d9e6ea');label(season[i],x,655,21,i===e.season?white:blue,'center',630)
 }
}
function pendula(c,e,b){
 if(e.page)return pendulumData(c,e,b);
 const {label,rect,line,circle,curve}=b;
 const length=e.length;
 for(let i=0;i<2;i++){
   const color=i?amber:blue,g=i?1.62:9.81,period=e.periods[i],a=.152*Math.cos(TAU*e.clock/period);
   const x=i?936:330,y=262,d=length*451;
   label((i?'月球':'地球')+'   '+g.toFixed(2)+' m/s²',x,207,26,color,'center',625);
   rect(x-211,y-8,422,13,'#c6d5da');circle(x,y,8,night);
   line(x,y,x+d*Math.sin(a),y+d*Math.cos(a),night,3);circle(x+d*Math.sin(a),y+d*Math.cos(a),21,color);
   const wave=[];
   for(let j=0;j<=240;j++)wave.push(point(x-238+j*1.98,564-21*Math.cos((e.clock-4+j/60)*TAU/period)));
   line(x-236,564,x+237,564,'#b2bdb5',1.4);curve(wave,color,2.6);
   label('周期  '+period.toFixed(3)+'  秒',x,642,32,color,'center',650)
 }
 label('摆长 '+(length*100).toFixed(1)+' cm',652,377,28,night,'center',650)
}
function page(c,e){
 const b=brush(c),{label,rect,line}=b;
 rect(0,0,1260,812,'#f9faf7');
 const grad=c.createLinearGradient(0,0,1260,0);
 grad.addColorStop(0,'#123d5d');grad.addColorStop(1,'#166175');c.fillStyle=grad;c.fillRect(0,0,1260,88);
 label('南方科技大学    地球与空间科学系',51,42,25,white,'left',610);
 label(names[e.id]+'    /    0'+(e.page+1),1203,42,22,white,'right',510);
 const title=e.id===1&&!e.page?(e.phi===0?'赤道上':(e.phi>0?'北纬 ':'南纬 ')+Math.abs(e.phi)+'°')+' 的白昼':titles[e.id][e.page];
 label(title,50,149,39,night,'left',720);
 [seismic,sunlight,pendula][e.id](c,e,b);
 line(51,712,1209,712,'#afc2c9');
 const note=e.id===0?(e.page===2?'按方向键，每次移动 3 千米。图中为平面、均匀波速的理想模型。':'取均匀介质中的直线传播，三条波形均为模拟数据。'):
          e.id===1?'按太阳中心计算，忽略大气折射与地形遮挡。地轴倾角取 23.44°。':'小角度下  T = 2π √(L/g) 。图中的摆锤与桌面演示架共用时间。';
 label(note,53,757,21,greyBlue);
 if(e.id===1)label(e.microphone?e.microphone+' 号席正在发言':'讨论课',1209,756,20,e.microphone?brick:green,'right',640);
 else label(e.running?'演示中':'已暂停',1209,756,20,green,'right',640)
}
export function content(k,id,actions,group){
 const control=mechanism(id),e=control.e,key='essView'+id;
 const a=sheet(k,key,names[id]+' · 教学演示',1260,812,true);
 (k.out.ess??={})[names[id]]=e;
 function refresh(){
    page(a.c,e);a.map.needsUpdate=true
 }
 let last=-1;
 function press(key){
   if(key!=='next'){
      const actor=D.people?.actors?.find(a=>a.room===k.t.key);
      if(actor){actor.manualUntil=(actor.time??0)+90;actor.next=actor.manualUntil;actor.pressed=false}
   }
   const m=control.apply(key);refresh();return m
 }

 const f=k.t;
 actions.push((dt,x,y,z)=>{
    if(!e.running)return;
    const [u,v]=f.q(x,z);
    if(!group.visible||u< -f.w/2-1.4||u>f.w/2+1.4||v< -1.31||v>f.d+1.41||y<Y-.615||y>Y+(id===0?7.31:3.489))return;
    e.clock+=dt;
    if(id===1||(id===0&&e.page===2)||(id===2&&e.page===1))return;
    const frame=Math.floor(e.clock*18);
    if(frame!==last){last=frame;refresh()}
 });
 refresh();
 return {key,e,next:()=>press('next'),press,map:a.map,pose:explain(k.T,id,e)}
}
export function keyboard(k,atlas,f,x,y,d,ctrl,keys,w=.745,dy=.289){
 const K=k.root||k;
 const n=keys.length,h=n*dy+.096;
 f.box('seatBase',x,y,d,w+.077,h,.067,0x223344,true);
 for(let i=0;i<n;i++){
    const row=keys[i],cell=w/row.length;
    for(let j=0;j<row.length;j++){
       let [txt,key,label]=row[j];
       const a=x-w/2+cell*(j+.5),b=y+dy*(.5*n-i-.5),th=dy-.028;
       f.box('inside',a,b,d+.044,cell-.013,th,.025,0x42656c);
       f.side('essBadge',a-cell/2+.015,a+cell/2-.015,b-.07,b+.07,d+.059,0xffffff,atlas.tag('   '+txt,'',i>0?'#12475c':'#266761'));
       K.interact(f.at(a,b,d+.071),label||txt,()=>ctrl.press(key),2.061)
    }
 }
}
