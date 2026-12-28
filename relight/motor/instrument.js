import {T,clamp,TAU} from '../../src/base.js';
import {solid,rings,arcWire} from '../../src/parts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const black=0x151a1c,dark=0x293236,shell=0x3f4a4f,silver=0xb8bfbb;
const font='system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif';
function block(b,x,y,z,w,h,d,r,c,a=0){
  b.put(new RoundedBoxGeometry(w,h,d,2,r),'white',x,y,z,1,1,1,a,c)
}
function column(b){
  rings(b,[0,0,0],.169,.0169,0x1b2225,[0,0,0],14,66);
  for(const s of [-1,1]){
    b.beam('white',[s*.169,.009,0],[s*.03,-.005,.005],.047,.027,dark);
    b.beam('white',[s*.148,.031,.011],[s*.052,.024,.02],.0038,.0022,silver);
    b.beam('white',[s*.062,-.158,0],[s*.019,-.015,.008],.024,.017,dark);
    b.beam('white',[s*.058,-.134,.011],[s*.045,-.038,.016],.004,.0025,silver);
    block(b,s*.101,.004,.017,.064,.035,.015,.004,black);
    for(let i=-1;i<=1;i++){
      const x=s*.101+.018*i;
      block(b,x,.004,.025,.014,.022,.005,.0018,shell);
      b.box('white',x,.004,.028,.007,.0014,.0008,0,silver);
      if(i>0)b.box('white',x,.004,.028,.0014,.007,.0008,0,silver)
    }
    b.oval('white',s*.158,.045,0,.016,.032,.015,[0,0,s*.256],black,14)
  }
  for(let i=0;i<97;i++){
    const t=i*TAU/97,c=Math.cos(t),s=Math.sin(t);
    if(Math.abs(s)<.19||s<-.84&&Math.abs(c)>.22&&Math.abs(c)<.42)continue;
    const pt=(r,j,h)=>[c*r-s*j,s*r+c*j,h];
    b.rod('white',pt(.155,-.002,.0098),pt(.160,.002,.0148),.00057,0x767b77,4)
  }
  b.rod('white',[0,0,-.051],[0,0,.011],.04,black,24);
  block(b,0,0,.014,.143,.112,.044,.019,0x757f81);
  block(b,0,0,.032,.141,.107,.029,.013,0x30383a);
  rings(b,[0,.005,.047],.021,.0013,silver,[0,0,0],7,32);
  b.beam('white',[-.012,-.001,.048],[-.003,.014,.048],.002,.002,silver);
  b.beam('white',[-.003,.014,.048],[.005,.001,.048],.002,.002,silver);
  b.beam('white',[.001,.006,.048],[.009,.014,.048],.002,.002,silver);
  b.beam('white',[.009,.014,.048],[.013,.003,.048],.002,.002,silver);
  rings(b,[0,0,0],.169,.0173,0xaa885a,[0,0,1.529],12,6,.084)
}
function consoleShell(b){
  block(b,0,1.013,-.878,1.521,.162,.332,.049,0x242d30);
  block(b,0,1.019,-.72,1.421,.079,.105,.018,shell);
  block(b,0,1.062,-.693,1.403,.035,.045,.008,0x997557);
  for(let s of [-1,1]){
    const x=s*.672;
    b.rod('white',[x,1.087,-.831],[x,1.087,-.696],.051,black,25);
    rings(b,[x,1.087,-.693],.049,.0031,0x7d8888,[0,0,0],6,29);
    for(let i=-2;i<3;i++)b.box('white',x,1.087+i*.0132,-.692,.087-i*i*.006,.0032,.005,0,0x606a69);
    b.rod('white',[-.416,1.065,-.888],[-.416,1.127,-.68],.042,dark,15);
    b.rod('white',[-.416,1.098,-.749],[-.416+.216*s,1.109,-.691],.0075,black,10);
    b.rod('white',[-.416+.166*s,1.109,-.706],[-.416+.223*s,1.109,-.688],.014,black,16);
    b.rod('white',[-.416+.197*s,1.109,-.693],[-.416+.201*s,1.109,-.692],.0143,silver,14);
    arcWire(b,[[s*.796,1.009,-.821],[s*.822,1.026,-.242],[s*.833,1.031,.077]],.028,black,8,12)
  }
  // Recessed LCD binnacle, trimmed bezels and leading lip.
  for(let [x,y,z,w,h] of [[-.417,1.148,-.869,.386,.116],[-.012,1.159,-.765,.267,.154]]){
    block(b,x,y,z,w+.032,h+.025,.047,.012,0x526061,[-.191,0,0]);
    block(b,x,y+.001,z+.004,w+.027,h+.021,.045,.011,black,[-.191,0,0]);
  }
  block(b,-.417,1.222,-.947,.409,.024,.171,.007,black,[-.037,0,0]);
  for(let i=-8;i<=8;i++)b.box('white',.36+i*.022,1.091,-.709,.012,.008,.012,0,0x333e42);
  for(const s of [-1,1]){
    block(b,s*.081,1.015,-.671,.121,.043,.034,.011,black);
    for(let i=-1;i<=1;i++)block(b,s*.081,1.016+.009*i,-.651,.108,.0025,.006,.001,0x6b7471)
  }
  block(b,-.002,1.013,-.643,.021,.022,.011,.003,0x8d2420);
  block(b,-.188,1.476,-.612,.224,.074,.033,.014,black,[-.08,-.21,0]);
  b.rod('white',[-.181,1.488,-.611],[-.158,1.612,-.414],.011,black,12);
  block(b,-.158,1.616,-.405,.073,.034,.097,.012,0x4e5353);
  // Trim around the windshield and sun visors.
  for(const s of [-1,1]){
    arcWire(b,[[s*.791,1.01,-1.09],[s*.766,1.181,-1.035],[s*.715,1.574,-.551],[s*.678,1.636,-.437]],.027,0x383f42,9,20);
    arcWire(b,[[s*.739,1.028,-1.179],[s*.705,1.212,-.971],[s*.661,1.521,-.528],[s*.641,1.607,-.431]],.038,0x383e40,9,20);
    arcWire(b,[[s*.709,1.054,-1.131],[s*.673,1.208,-.968],[s*.63,1.509,-.541],[s*.602,1.605,-.421]],.012,0x22272a,7,16);
    block(b,s*.405,1.629,-.363,.416,.031,.141,.012,0x686d6c,[-.047,0,0])
  }
}
export function placard(parent,w,h,pos,rot,px,py,name){
  const canvas=document.createElement('canvas');canvas.width=px;canvas.height=py;
  const ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
  const material=new T.MeshBasicMaterial({map,toneMapped:false,fog:false});
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),material);
  plane.name=name;plane.position.fromArray(pos);plane.rotation.set(...rot,'YXZ');
  parent.add(plane);
  return {plane,ctx,map,material,send(value){
    map.needsUpdate=true;material.color.setScalar(value)
  },dispose(){map.dispose();material.dispose();plane.geometry.dispose();plane.removeFromParent()}}
}
const label=(g,s,x,y,size=26,c='#f3f8f8',weight=500,align='center')=>{
  g.fillStyle=c;g.font=weight+' '+size+'px '+font;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)
};
function gauges(panel,q,night){
  const g=panel.ctx,n=Math.round(q.speed*3.6);
  g.fillStyle='#0b1418';g.fillRect(0,0,864,256);
  const glow=g.createRadialGradient(420,264,45,420,264,360);
  glow.addColorStop(0,'#164b4e');glow.addColorStop(1,'#121a1f');
  g.fillStyle=glow;g.fillRect(6,6,852,244);
  for(const right of [false,true]){
    const x=right?740:124,y=127,k=right?clamp(.32+.59*q.torque-.2*q.brake,.11,1):n/90;
    g.lineCap='round';
    for(let c=0;c<2;c++){
      g.strokeStyle=c===0?'#36474f':right?'#70d5ed':'#99f4af';g.lineWidth=c?10:6;g.beginPath();
      g.arc(x,y,89,Math.PI*.77,Math.PI*(.77+1.46*(c?k:1)));g.stroke()
    }
    if(right){
      label(g,'功率',x,y-14,21,'#a4b5b9');
      label(g,Math.round(q.torque*94)+'%',x,y+18,32)
    }else{
      label(g,'本程',x,y-14,20,'#b9c6cc');
      label(g,q.mileage<1000?Math.round(q.mileage)+' m':(q.mileage/1000).toFixed(1)+' km',x,y+18,28)
    }
  }
  label(g,n,425,110,136,'#f8ffff',590);label(g,'km/h',426,197,25,'#bfe5df',470);
  label(g,q.gear,571,127,43,'#b2ffc5',620);
  if(q.signal&&q.blink)label(g,q.signal===-1?'◀':'▶',q.signal<0?278:575,48,42,'#92ffba');
  if(q.park)label(g,'驻车',287,134,24,'#ffca88');
  panel.send(1.35-night*.52)
}
function routeScreen(nav,q,night,clock){
  const g=nav.ctx;
  g.fillStyle='#101c22';g.fillRect(0,0,528,304);
  const zone=q.road||'南方科技大学';
  label(g,zone,30,43,31,'#e5f6f3',590,'left');
  label(g,clock,498,43,24,'#c2ddd7',500,'right');
  g.strokeStyle='#435458';g.lineWidth=1;g.beginPath();g.moveTo(31,79);g.lineTo(497,79);g.stroke();
  const x=121,y=185;
  g.beginPath();g.arc(x,y,77,0,TAU);g.strokeStyle='#29454d';g.lineWidth=10;g.stroke();
  const a=q.heading-Math.PI/2;
  for(let i=0;i<8;i++){
    const t=i*TAU/8;g.beginPath();g.moveTo(x+74*Math.cos(t),y+74*Math.sin(t));g.lineTo(x+80*Math.cos(t),y+80*Math.sin(t));g.lineWidth=3;g.strokeStyle='#95b5be';g.stroke()
  }
  function arrow(angle,r,c){
    g.fillStyle=c;g.beginPath();g.moveTo(x+Math.cos(angle)*r,y+Math.sin(angle)*r);
    g.lineTo(x+Math.sin(a)*12,y-Math.cos(a)*12);g.lineTo(x-Math.sin(a)*12,y+Math.cos(a)*12);g.fill()
  }
  arrow(a,59,'#b4f7ad');arrow(a+Math.PI,53,'#64898e');
  label(g,'N',x,124,15,'#f4ffde');
  label(g,'校园试驾',241,137,26,'#a7c2c8',420,'left');
  const dist=q.mileage<1000?Math.round(q.mileage)+' m':(q.mileage/1000).toFixed(2)+' km';
  label(g,dist,240,191,47,'#ecf9f8',530,'left');
  label(g,q.wiperCaption||(q.wet>.4?'湿滑路面':'自由驾驶'),242,242,22,'#c1eee8',420,'left');
  nav.send(1.21-night*.48)
}

export function controls(car,q,api,leather){
  const trim=leather.material(false,.673),hide=leather.material(false,.518);
  const sw=leather.project(solid('转向盘',column,hide,false),.078);
  const console=leather.project(solid('前仪表台',consoleShell,trim,false),.112);
  const mount=new T.Group();mount.position.set(-.416,1.132,-.637);
  mount.rotation.x=-.41;mount.add(sw);car.add(mount,console);
  const panel=placard(car,.386,.107,[-.417,1.158,-.836],[-.191,0,0],864,256,'车速仪表');
  const nav=placard(car,.267,.154,[-.012,1.166,-.735],[-.191,0,0],528,304,'中控显示器');
  let last=-99,dark=0;
  nav.resetDisplay=()=>{
    const z=Math.floor(api.climate.hour*60),text=String(Math.floor(z/60)%24).padStart(2,'0')+':'+String(z%60).padStart(2,'0');
    routeScreen(nav,q,dark,text)
  };
  return {nav,update(t,night,inside,parked){
    sw.rotation.z=-q.steer*13.42;
    hide.emissive.setRGB(.0017*night,.002*night,.0026*night);
    trim.emissive.setRGB(.0023*night,.0032*night,.0031*night);
    nav.plane.visible=panel.plane.visible=!parked;
    if(parked||t<last+(inside?.06:.5))return;
    dark=night;
    gauges(panel,q,night);
    if(!inside||q.gear!=='R')nav.resetDisplay();
    last=t
  },dispose(){
    panel.dispose();nav.dispose();sw.geometry.dispose();console.geometry.dispose()
  }}
}

