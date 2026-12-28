import {T,D,PI,TAU,clamp} from '../../src/base.js';
import {rearView} from './mirrors.js';
import {solid,arcWire,groupOf,rings} from '../../src/parts.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const black=0x131a1c,coal=0x283136,slate=0x465159,al=0x9babad,
      font='system-ui, "PingFang SC", "Noto Sans CJK SC", sans-serif';
const box=(b,x,y,z,w,h,d,r,c,a=0)=>{
  b.put(new RoundedBoxGeometry(w,h,d,2,r),'white',x,y,z,1,1,1,a,c)
};

// The original wheel is baked with the entire cabin. Reuse that cabin's
// buffers and replace only the triangles inside its wheel rim and spokes.
function omitWheel(g){
  const x=g.attributes.position.array,ix=g.index.array;
  const keep=[];
  function wheel(j){
    let i=j*3;
    return x[i]>-.85&&x[i]<-.378&&x[i+1]>1.307&&x[i+1]<1.648&&
      x[i+2]>-3.85&&x[i+2]<-3.35
  }
  for(let i=0;i<ix.length;i+=3)
    if(!(wheel(ix[i])&&wheel(ix[i+1])&&wheel(ix[i+2])))keep.push(ix[i],ix[i+1],ix[i+2]);
  const geo=g.clone();geo.setIndex(keep);return geo
}

function handwheel(b){
  // 447 mm outside diameter. Pivot in the stock bus model's column axis.
  const rod=(a,d,r,c,n=12)=>b.rod('white',a,d,r,c,n);
  rings(b,[0,0,0],.2055,.018,0x1c2225,[0,0,0],16,80);
  for(let side of [-1,1]){
    rings(b,[0,0,0],.2055,.0185,0x11181c,[0,0,side>0?-.12:PI-.56],13,22,.68);
    for(let angle of [-.14,.58]){
      const a=side>0?angle:PI-angle;
      rings(b,[.2055*Math.cos(a),.2055*Math.sin(a),0],.01775,.00129,slate,[Math.PI/2,0,a],5,24)
    }
    const x=side*.185;
    b.beam('white',[x,.012,0],[side*.048,-.003,.008],.047,.027,coal);
    b.beam('white',[x,.033,.014],[side*.084,.024,.019],.0045,.004,al);
    b.beam('white',[side*.115,-.17,0],[side*.039,-.017,.004],.03,.023,black);
    b.beam('white',[side*.104,-.16,.011],[side*.054,-.044,.021],.005,.003,slate);
    box(b,side*.122,.0015,.0175,.063,.035,.009,.004,black);
    for(let j=-1;j<=1;j++){
      const sx=.122*side+.018*j;
      box(b,sx,.001,.023,.0156,.023,.004,.00185,slate);
      b.box('white',sx,.001,.0255,.008,.0015,.0008,0,al);
      if(j>0)b.box('white',sx,.001,.0255,.0015,.008,.0008,0,al)
    }
    b.oval('white',side*.19,.042,0,.016,.042,.016,[0,0,side*.25],0x141c1f,14)
  }
  for(let i=0;i<116;i++){
    const a=i*TAU/116,c=Math.cos(a),s=Math.sin(a);
    if(Math.abs(s)<.15||s<-.62&&Math.abs(c)>.49&&Math.abs(c)<.68)continue;
    rod([c*.194+s*.003,s*.194-c*.003,.014],[c*.198-s*.003,s*.198+c*.003,.0168],.00051,0x535e5c,4)
  }
  rod([0,0,-.052],[0,0,-.012],.054,black,32);
  box(b,0,0,.01,.175,.116,.046,.021,0x222b2d);
  box(b,0,0,.021,.174,.114,.029,.014,slate);
  box(b,0,0,.03,.168,.108,.026,.012,coal);
  // Horn key and recessed arc, deliberately plain.
  rings(b,[0,.002,.043],.024,.0018,0x819394,[0,0,0],7,38);
  arcWire(b,[[-.013,.004,.0445],[-.007,.005,.0448],[.003,.012,.0446],[.003,-.006,.0447],[-.007,0,.0448],[-.013,0,.0445],[-.013,.004,.0445]],.0013,al,5,12);
  for(let h of [.011,.016])arcWire(b,[[h-.002,.009,.0445],[h,.003,.0445],[h-.002,-.003,.0445]],.0011,al,5,7)
}

function indicators(cabin){
  const amber=new T.MeshBasicMaterial({color:0xff8923});
  amber.color.multiplyScalar(3.76);
  const pair=[-1,1].map(side=>{
    const signal=solid('校巴 · 转向灯',b=>{
      b.rod('white',[1.008*side,.655,-4.364],[1.008*side,.655,-4.375],.047,0xffffff,16);
      b.box('white',1.017*side,1.005,4.355,.154,.158,.008,0,0xffffff);
      box(b,side*1.209,.754,-1.792,.009,.037,.108,.004,0xffffff);
    },amber,false);
    signal.visible=false;signal.castShadow=signal.receiveShadow=false;
    cabin.add(signal);return signal
  });
  return {update(q){
    const on=q.elapsed%.8<.425;
    pair[0].visible=on&&q.signal<0;pair[1].visible=on&&q.signal>0
  },dispose(){pair.forEach(m=>m.geometry.dispose());amber.dispose()}}
}

function consoleShell(b){
  box(b,-.614,1.152,-3.948,1.04,.216,.322,.035,coal);
  box(b,-.614,1.277,-3.934,.763,.159,.221,.029,black);
  box(b,-.614,1.345,-3.938,.598,.208,.094,.027,black,[-.524,0,0]);
  box(b,-.614,1.353,-3.914,.564,.168,.058,.012,0x465359,[-.524,0,0]);
  box(b,-.614,1.355,-3.91,.557,.16,.059,.012,0x172024,[-.524,0,0]);
  box(b,-.614,1.456,-3.96,.622,.027,.17,.012,0x182327,[-.082,0,0]);
  for(let s of [-1,1]){
    box(b,-.614+.298*s,1.356,-3.932,.026,.192,.137,.012,black,[-.42,0,0]);
    let x=-.614+.41*s;
    box(b,x,1.241,-3.945,.169,.106,.198,.013,coal,[-.13,0,0]);
    b.rod('white',[x,1.29,-3.936],[x,1.245,-3.81],.059,black,20);
    rings(b,[x,1.245,-3.81],.056,.004,0x617076,[-.33,0,0],6,26);
    for(let j=-2;j<3;j++)b.box('white',x,1.245+.014*j,-3.81-.0048*j,.098-.003*j*j,.003,.01,[-.33,0,0],slate);
    const p=[-.614+.193*s,1.448,-3.697];
    b.rod('white',[-.614,1.409,-3.639],p,.0085,black,9);
    b.rod('white',p,[-.614+.251*s,1.458,-3.695],.014,coal,12);
    for(let j=0;j<3;j++)b.rod('white',[-.614+(.215+.013*j)*s,1.452+.002*j,-3.696],[-.614+(.217+.013*j)*s,1.453+.002*j,-3.696],.0144,j===0?al:black,10)
  }
  box(b,-.098,1.181,-3.729,.255,.153,.231,.026,black,[-.54,-.217,0]);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const x=-.087+(j-1.5)*.051;
    const y=1.27-i*.028, z=-3.7+i*.047+(j-1.5)*.011;
    box(b,x,y,z,.041,.014,.039,.004,i===0?j===0?0xbf4934:j===3?0x148d7c:slate:coal,[-.5,-.215,0]);
    b.box('white',x-.001,y+.008,z+.003,.014,.002,.003,[-.5,-.215,0],al)
  }
  box(b,-.03,1.082,-3.674,.294,.126,.17,.018,black,[-.5,-.21,0]);
  // Anti-glare strip and local reading lights.
  box(b,-.615,2.563,-4.017,1.016,.072,.066,.016,0x222a2d);
  for(let i=0;i<6;i++)b.box('white',-.597+.037*i,2.548,-3.984,.029,.015,.007,0,slate);
}

function digital(parent,name,xy,rot,w,h,pixels){
  let canvas=document.createElement('canvas');
  canvas.width=pixels;canvas.height=Math.round(pixels*h/w);
  let g=canvas.getContext('2d',{alpha:false}),map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const m=new T.MeshBasicMaterial({map,fog:false});
  let pane=new T.Mesh(new T.PlaneGeometry(w,h),m);pane.name=name;
  pane.position.fromArray(xy);pane.rotation.set(...rot,'YXZ');parent.add(pane);
  function print(value,x,y,size,ink='#f2fcf9',align='center',weight=500){
    g.textAlign=align;g.textBaseline='middle';g.font=weight+' '+size+'px '+font;
    g.fillStyle=ink;g.fillText(value,x,y)
  }
  function apply(night){map.needsUpdate=true;m.color.setScalar(1.52-.72*night)}
  function dispose(){map.dispose();m.dispose();pane.geometry.dispose()}
  return {g,w:canvas.width,h:canvas.height,print,apply,dispose}
}

function cluster(d,q,night){
  const {g,w,h,print}=d, {bus:b}=q;
  g.fillStyle='#0b141c';g.fillRect(0,0,w,h);
  const top=g.createLinearGradient(0,0,0,h);
  top.addColorStop(0,'#1a2c34');top.addColorStop(.5,'#0c141a');top.addColorStop(1,'#050d14');
  g.fillStyle=top;g.fillRect(0,0,w,h);
  for(let side of [-1,1]){
    const x=w/2+side*264,y=h*.94,r=145;
    const level=side===-1?b.speed*3.6/30:clamp(Math.abs(b.accel)/2.4,0,1);
    const bright=side===-1?'#74e5ee':b.accel<0?'#4bedb7':'#fff1bb';
    for(let j=0;j<=30;j++){
      const a=.91*PI+.94*PI*j/30;
      const u=Math.cos(a),v=Math.sin(a),s=j%5===0?15:7;
      g.beginPath();g.moveTo(x+(r-s)*u,y+(r-s)*v);g.lineTo(x+r*u,y+r*v);
      g.strokeStyle=j/30<=level?bright:'#53707a';g.lineWidth=j%5===0?6:4;g.stroke();
      if(j%5===0)print(side===-1?j:Math.round(j/30*100),x+(r-36)*u,y+(r-36)*v,19,'#adc1c5')
    }
    let a=.91*PI+.94*PI*level;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+(r-6)*Math.cos(a),y+(r-6)*Math.sin(a));
    g.lineWidth=5;g.strokeStyle='#fd825d';g.stroke();
    print(side===-1?'km/h':b.accel<0?'回收':'驱动',x+34,y-5,19,'#6c9298','left')
  }
  print(Math.round(b.speed*3.6),w/2,h*.42,100,'#f1f8fb','center',600);
  print('km/h',w/2,h*.76,20,'#80c5c7');
  print((q.metres/1000).toFixed(2)+' km',w/2,h*.925,18,'#73969e');
  print(q.wantsOpen||b.door>0?'N':'D',w/2-94,h*.42,43,'#4fe7a1');
  print(q.wantsOpen||b.door>0?'门开':q.parking?'驻车':'就绪',w/2+98,h*.42,23,
    b.door>0||q.parking?'#ffbd51':'#59d9ab');
  if(q.signal&&q.elapsed%.8<.425)print(q.signal<0?'◀':'▶',w/2+q.signal*102,h*.14,30,'#80ff69');
  d.apply(night)
}
function timetable(d,q,night){
  const {g,w,h,print}=d,{bus:b}=q;
  const line=b.line===1?'#6af9bc':'#ff9fa7';
  g.fillStyle='#091c24';g.fillRect(0,0,w,h);g.fillStyle='#17313c';g.fillRect(0,0,w,74);
  print(b.line+' 路   '+(b.line===1?'顺':'逆')+'时针环线',24,37,29,line,'left',600);
  const u=Math.floor(q.elapsed);
  print(Math.floor(u/60)+':'+String(u%60).padStart(2,'0'),w-20,37,28,'#a4c8c7','right');
  const s=[(b.next+b.stops.length-1)%b.stops.length,b.next,(b.next+1)%b.stops.length];
  g.fillStyle='#396777';g.fillRect(40,106,5,121);
  for(let j=0;j<3;j++){
    g.beginPath();g.arc(42.5,106+j*60,j===1?12:7,0,TAU);
    g.fillStyle=j===1?line:'#6695a4';g.fill();
    print(b.stops[s[j]].name,72,106+j*60,j===1?35:26,j===1?line:'#9eb7ba','left');
  }
  print(Math.round(q.remaining)+' m',w-20,166,35,'#f4fff5','right');
  print(b.door>0?'车门开启':'车门关闭',w-20,226,22,'#9bb7c0','right');
  print('累计停靠   '+q.served+' 站',24,h-26,23,'#9db6b8','left');
  d.apply(night)
}

export function buildCab(q,api){
  const {cab,near}=q.bus.model;
  const fixed=cab.geometry;cab.geometry=omitWheel(fixed);
  const cabin=groupOf(near,'驾驶席');
  const rubber=new T.MeshStandardMaterial({vertexColors:true,roughness:.65,metalness:.11});
  const shell=new T.MeshStandardMaterial({vertexColors:true,roughness:.57,metalness:.11});
  D.installLight?.(rubber);D.installLight?.(shell);
  const pivot=groupOf(cabin,'转向柱',[-.614,1.474,-3.614]);pivot.rotation.x=-.971;
  const wheel=solid('校巴 · 活动方向盘',handwheel,rubber,false);
  pivot.add(wheel);
  const console=solid('校巴 · 仪表台',consoleShell,shell,false);cabin.add(console);
  const lcd=digital(cabin,'组合仪表',[-.614,1.371,-3.883],[-.524,0,0],.531,.144,912);
  const schedule=digital(cabin,'调度屏',[.469,2.211,-3.785],[-.076,-.128,0],.552,.309,560);
  const mirrors=rearView(api,q,cabin);
  const flash=indicators(cabin);
  let last=-1,displayed='';
  return {
    update(dt,t,cam,night){
      wheel.rotation.z=q.steering;
      rubber.emissive.setRGB(.0012*night,.0018*night,.0022*night);
      shell.emissive.setRGB(.0018*night,.0022*night,.0025*night);
      flash.update(q);
      mirrors.update(t,cam);
      const state=q.bus.next+'/'+(q.bus.door>0)+'/'+q.parking;
      if(q.elapsed-last>.073||displayed!==state){
        cluster(lcd,q,night);timetable(schedule,q,night);
        last=q.elapsed;displayed=state
      }
    },
    dispose(){
      cab.geometry.dispose();cab.geometry=fixed;cabin.removeFromParent();
      wheel.geometry.dispose();console.geometry.dispose();rubber.dispose();shell.dispose();
      lcd.dispose();schedule.dispose();mirrors.dispose();flash.dispose()
    }
  }
}
