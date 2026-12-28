// Original mathematical and landscape prints for a fictional campus exhibition.
// Public photographs inform the placement, supports and lighting only.
import * as T from 'three';
import {PI,TAU,shift,p3,seedRand} from './kit.js';
const f='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
const labels=[
 ['岚线','RIDGE AFTER RAIN','近处山脊遮住了远山。山色越淡，空气里分散的光越多。'],
 ['潮汐图','TIDAL CHART','两道波相遇，波峰有时相加，有时互相抵消。'],
 ['午后的白桥','AFTERNOON CROSSING','桥墩和河岸在水里的影子，标出了水面倾斜的方向。'],
 ['浮岛','FLOATING SHORES','沿着相同高度连接山坡上的点，就会得到一条等高线。'],
 ['积云','CUMULUS','一朵云的明暗层次，来自水滴对光的一次次散射。'],
 ['回流','BACKWATER','岸边的水绕过石头，身后会出现方向相反的小涡旋。'],
 ['薄暮','TWILIGHT','夕阳紧贴山顶时，山体的轮廓会比白昼更清楚。'],
 ['倒影','WATERSIDE','平静的水面把入射光镜面反射，水波让倒影散开。'],
 ['岔口','JUNCTION','山脊分开两侧的径流。沿着谷底逆行，可以找到支流的起点。'],
 ['夜航','NIGHT COURSE','长曝光留下星光的弧线。越靠近天空的转轴，圆弧越短。'],
 ['同心','COINCIDENCE','两个不相同的周期只有在一定条件下才会回到同一起点。'],
 ['风廊','WIND CORRIDOR','每一条线都顺着一个瞬间的风向。相邻的轨迹在狭口处挤紧。'],
 ['回环','RETURN','从一点出发走过一整圈，你会回到原处。扭转后的带面会把左右两个方向换过来。'],
 ['谷地','VALLEY','一圈线沿竖轴收缩又张开，形成连续变化的曲面。'],
 ['向光','TOWARD LIGHT','观察雕塑和地面阴影。光移到侧面时，细小的褶皱也会留下长长的影子。'],
 ['折线','FOLD','用窄边连接几组倾斜的圆环，平直的边也能包围出弧面。']
];
export function museumPrints(k){
 const n=2048,tiles={},random=seedRand(20191123),can=typeof document==='undefined'||k.rawBake?null:document.createElement('canvas');
 if(can)can.width=can.height=n;
 const c=can?.getContext('2d');
 function tile(id,x,y,w,h,fn){
  const a=x+2,b=x+w-2,l=y+2,r=y+h-2;
  tiles[id]=[[a,r],[b,r],[b,l],[a,l]].map(([i,j])=>[i/n,1-j/n]);
  if(!c)return;
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();fn(w,h);c.restore();
 }
 function text(s,x,y,size,color,weight=450,max=1520){
  c.fillStyle=color;c.font=weight+' '+size+'px '+f;c.textBaseline='alphabetic';c.fillText(s,x,y,max);
 }
 function rect(color,x,y,w,h){
  c.fillStyle=color;c.fillRect(x,y,w,h);
 }
 function disk(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 }
 function lines(width,color,dots){
  c.lineWidth=width;c.strokeStyle=color;c.beginPath();
  for(const [x,y]of dots)c.lineTo(x,y);
  c.stroke();
 }
 function gradient(y,h,...colors){
  const paint=c.createLinearGradient(0,y,0,y+h);colors.forEach((q,i)=>paint.addColorStop(i/(colors.length-1),q));return paint;
 }
 // Multiple, non-periodic silhouettes leave pale gaps for mist.
 function scene(id){
  const palettes=[
   ['#a5c9db','#f2eacd','#dee5dc','#b6d0c6','#82afa7','#427f85','#2b505b'],
   ['#dcabaf','#f9cbac','#edc5ae','#bdaca7','#868793','#4b5969','#273847'],
   ['#cddee4','#e4e6df','#bfcbc5','#acb8a9','#889c8d','#52766d','#344e4f'],
   ['#8cb1ce','#dbe4d7','#98baba','#819e9e','#5a797f','#334858','#162d3b']
  ];
  const palette=palettes[(id===6||id===4)?1:id===2?2:id===7?3:0];
  rect(gradient(0,186,palette[0],palette[1]),0,0,512,320);
  disk(343-19*id,68+6*id,id===6?24:35,'rgba(255,247,212,.8)');
  for(let i=0;i<98;i++){
   let x=random()*574-30,y=random()*116;
   c.fillStyle='rgba(255,255,249,.077)';c.beginPath();c.ellipse(x,y,9+random()*58,1.5+6*random(),-.049,0,TAU);c.fill();
  }
  for(let layer=0;layer<5;layer++){
   c.fillStyle=palette[2+layer];c.beginPath();c.moveTo(0,353);
   for(let x=0;x<=516;x+=2){
    let a=.0093*x+layer*1.453+id*2.175;
    let y=107+23*layer+(22+2*layer)*Math.sin(a)+12*Math.sin(a*2.4-1)+4*Math.cos(5.11*a)+1.7*Math.cos(13.3*a)+random()*3.1;
    c.lineTo(x,y);
   }
   c.lineTo(516,355);c.fill();
  }
  const h=id===2?200:id===7?158:245;
  rect(gradient(h,320-h,palette[4],palette[1],palette[0]),0,h,512,320-h);
  for(let j=0;j<750;j++){
   const x=random()*526-7,y=h+random()*(320-h);c.globalAlpha=.057+random()*.34;
   rect(palette[1+Math.floor(6*random())],x,y,2+random()*33,random()*1.5);
  }
  c.globalAlpha=1;
  if(id===7){
   for(let j=0;j<680;j++){
    const x=random()*514,y=163+12*random(),w=.3+1.7*random();
    c.fillStyle='rgba(46,78,84,.56)';c.beginPath();c.ellipse(x,y,w,4+Math.pow(Math.abs(x-229)/290,3)*53*random(),.059,0,TAU);c.fill();
   }
   for(let j=0;j<9;j++){
    const x=94+j*9,y=174;
    rect('#253f47',x,y-23,1.48,23);
    rect('rgba(62,109,112,.37)',x-1,y+3,2,14+random()*6);
   }
   lines(3,'#314852',[[81,151],[113,137],[159,137],[183,151],[81,151]]);
   lines(4,'#625e46',[[55,174],[206,174]]);
  }
  if(id===2){
   for(let j=0;j<14;j++){
    const x=j*41,y=183-23*Math.sin((j+1)*.143);
    rect('#f2ead7',x,y,4,29+y*.07);rect('#846958',x+4,y,2,42);
    rect('rgba(72,81,81,.19)',x+2,y+41,3,21);
    lines(5.5,'#f3eddd',[[x-2,y],[x+41,183-23*Math.sin((j+2)*.143)]]);
    lines(1,'#e7ece4',[[x-2,y-6],[x+41,177-23*Math.sin((j+2)*.143)]]);
   }
  }
 }
 function chart(id){
  const dark=id===9||id===10,warm=id===5||id===8;
  rect(gradient(0,320,...(dark?['#172330','#314551']:warm?['#d6c6a9','#e4dcd2']:['#254c63','#307578'])),0,0,512,320);
  c.save();c.translate(256,160);
  if(id===9){
   for(let j=0;j<494;j++){
    const x=175*random(),y=(24+250*random())*(random()>.5?1:-1),a=Math.atan2(y,x)-PI*.49,r=Math.hypot(x,y);
    c.strokeStyle='rgba(242,234,217,'+(.19+random()*.5)+')';c.lineWidth=.45+random()**5*1.44;
    c.beginPath();c.arc(33,-27,r,a+j*3.4,a+j*3.4+.127+random()*.52);c.stroke();
   }
  }else if(id===3||id===10){
   for(let j=1;j<71;j++){
    const pts=[],r=j*4.59;
    for(let i=0;i<=360;i++){
     const a=i*TAU/360;
     const q=r*(1+.157*Math.sin(3*a+j*.034)+.054*Math.cos(7*a-.21)+.032*Math.cos(13*a-j*.12));
     pts.push([q*Math.cos(a)+.31*r,q*Math.sin(a)*.76]);
    }
    lines(j%5===0?1.674:.6,j%7===0?'#b2ded7':'rgba(243,211,159,.721)',pts);
   }
  }else{
   for(let j=0;j<82;j++){
    const pts=[];
    for(let x=-259;x<=259;x+=1.667){
     const u=.014*x+j*.112,fall=Math.exp(-.000059*x*x);
     const y=j*4-164+34*Math.sin(u)+fall*(21*Math.cos(.3*j+u*1.38)+12*Math.sin(x*.073+j*.224));
     pts.push([x+fall*(id===5?24:-16)*Math.cos(u+.168*j),y]);
    }
    lines(j%6===0?1.734:.789,j%4===0?'#d2955b':warm?'rgba(27,77,86,.74)':'rgba(230,239,221,.77)',pts);
   }
  }
  c.restore();
 }
 tile('lintel',0,0,1536,192,(w,h)=>{
  rect('#d5d7d4',0,0,w,h);
  text('文博中心展厅',14,153,133,'#b45c3c',600,793);
  text('Exhibition Hall of SUSTech Museum',827,151,39,'#a55b42',500,684);
 });
 for(let i=0;i<2;i++)tile('floor'+i,1536,i*96,512,96,(w,h)=>{
  rect('#303d3d',0,0,w,h);text(i?'212':'101',21,69,60,'#e8c875',600);
  text(i?'展厅与讲座':'文博中心展厅',168,66,41,'#f6f3ee',480);
 });
 for(let i=0;i<12;i++)tile('art'+i,(i%4)*512,192+320*(i>>2),512,320,(w,h)=>{
  if([0,2,4,6,7].includes(i))scene(i);else chart(i);
  for(let j=0;j<7700;j++)rect(random()>.5?'rgba(255,250,246,.096)':'rgba(21,33,41,.072)',random()*w,random()*h,1,1);
 });
 tile('banner',0,1152,512,512,(w,h)=>{
  rect(gradient(0,h,'#92d3d7','#a4dbd5','#d9e7da'),0,0,w,h);
  for(let j=0;j<36;j++){
   const curve=[];
   for(let y=-5;y<=520;y+=4)curve.push([265+j*8.5+16*Math.sin(y*.015+j*.18)+21*Math.cos(y*.028-j*.077),y]);
   lines(j%3===0?1.44:.74,'rgba(253,245,221,.64)',curve);
  }
  text('文博中心',33,59,19,'#224d4f',650);
  text('101  /  212',33,89,18,'#2f6061',510);
  for(let i=0;i<6;i++)text('山谷里的秩序'[i],216,99+63*i,53,'#fcfcf3',260);
  text('Order in the Valley',30,444,24,'#294749',530);
  text('数字校园  ·  互动展',32,477,16,'#376568');
 });
 tile('preface',512,1152,768,512,(w,h)=>{
  rect('#e7e8e4',0,0,w,h);
  for(let i=0;i<6;i++)text('山谷里的秩序'[i],650,91+61*i,53,'#588987',360);
  text('前 言',54,98,27,'#477875',510);
  let y=165;
  for(const s of ['沿着山往下走，溪水拐过几道弯，汇进阅湖。','有风的时候，水纹穿过桥下，脚步从桥面经过。','这次展览从这些日常的细节出发。','','一楼的画和雕塑描绘山与水。到了二楼，','灯影和投影让同一组线条随时间变化。','你可以在展台前转动雕塑，也可以走上讲台，','看两列水波相遇时，水面怎样变化。']){text(s,54,y,19,'#3b4343',420);y+=32;}
  text('数字校园原创展览     /     Order in the Valley',54,465,17,'#477875',510);
 });
 for(let i=0;i<2;i++)tile('route'+i,1280+i*384,1152,384,512,(w,h)=>{
  rect('#f3f1ed',0,0,w,h);text(i?'2F':'1F',24,99,86,'#316960',600);
  text('南科大中心  ·  西座',29,145,25,'#313a3a');
  for(const [j,a]of [[0,'101     山与水'],[1,'212     光与时间']]){
   text(a,30,260+j*79,31,j===i?'#275650':'#7e847e',j===i?600:420);
  }
  text('旋梯    →',30,430,25,'#415653',510);
  text('客梯在展廊尽头',30,470,21,'#526568',400);
 });
 for(const [i,[name,en]]of labels.entries())tile('note'+i,(i%4)*512,1664+96*(i>>2),512,96,(w,h)=>{
  rect('#e9eae6',0,0,w,h);text(''+(i+1).toString().padStart(2,'0'),16,66,46,'#628a80',550);
  text(name,99,65,45,'#21282c',540);text(en,346,65,22,'#586461',490,143);
 });
 const tex=can?new T.CanvasTexture(can):null;
 if(tex){tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;tex.needsUpdate=true;}
 k.mm.galleryPrint=new T.MeshStandardMaterial({map:tex,roughness:.697,metalness:.025});
 return function paint(key,p,y,w,h,a=0,d=0){
  const left=shift(p,a,-w/2,d),right=shift(p,a,w/2,d);
  k.face([p3(left,y-h/2),p3(right,y-h/2),p3(right,y+h/2),p3(left,y+h/2)],0xffffff,'galleryPrint',tiles[key]);
 };
}
export function interpret(k,i,p,y,reach=1.48){
 const [title,en,detail]=labels[i];k.action(p,y,'查看《'+title+'》',()=>detail,reach);
}

