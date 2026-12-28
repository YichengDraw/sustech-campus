import {behindCounter,deskDetails} from './serviceShelf.js';
import {readingWay,occupiedTables} from './northReading.js';
import {pictureWall} from './pictureWall.js';
import {cinema} from './cinema.js';
import {guests} from './visitors.js';
import {counter} from './service.js';
import * as T from 'three';
import {D as campus} from '../src/base.js';
import {PI,TAU,rad,clamp,arc,shift,at,distance,yaw,boxRing,edgeLoop,p3,contains} from './kit.js';
import {datum,upper,lower,void2,void3,void4,roofY,lift,liftOpening} from './plan.js';
import {recLight,curtain,rail,column,steps,partition,furnitureBase} from './parts.js';
import {carpetArea,ceiling,chair,lounge,table,coffee,volume,monitor,plant,shelf,notice,overhead} from './furniture.js';
import {stairwell} from './steps.js';
import {compactStacks} from './compact.js';
import {third,fourth} from './upper.js';
const B=datum,ink=0x3a3d41,oak=0xad754d,pearl=0xece6db;
const sets=[0x58747e,0xad4744,0x91a240,0xcaa86a,0x64647d,0xeadccb];
const holes2=[void2,liftOpening],holes3=[void3,liftOpening],holes4=[void4,liftOpening];
function core(k,y,h){
 // Common eastern service core. The shaft and lift doors are supplied by
 // the campus movement system, which uses the same aperture as the slabs.
 const west=lift.x-lift.depth*.5,east=y<10?-166.78:-162.92;
 const z0=-35.048,z1=-20.326,nz=lift.z-lift.width/2,sz=lift.z+lift.width/2;
 const wall=(a,b)=>partition(k,a,b,y,h,0xe7e4de,.126);
 wall([west,z0],[east,z0]);wall([west,z1],[east,z1]);
 wall([west,z0],[west,nz]);wall([west,sz],[west,z1]);wall([east,z0],[east,z1]);
 if(y>10)k.slab([[west,z0],[east,z0],[east,z1],[west,z1]],y+h,.123,0xe4e0d6,'read',[liftOpening],{collision:false});
 for(const z of [-32.2,-22.2]){
  const p=[west-.085,z];
  k.box(p,y+1.116,.061,2.232,1.097,0x956950,'wood',0,false,true);
  k.box([p[0]-.034,p[1]],y+1.118,.041,2.147,.998,0xc5a281,'wood');
  k.box([p[0]-.106,p[1]+.31],y+.98,.109,.038,.218,0x818388,'alum');
  k.box([p[0]-.067,p[1]],y+1.693,.018,.188,.213,0x553c2d,'wood');
 }
 notice(k,[west-.09,nz-.867],[west-.09,nz-.183],y+1.772,['1F','2F','3F','4F'][Math.round(y/5)],{txt:'#524434',bg:'#ede4d5',h:.445});
 k.light([west-1.325,lift.z],y+3.06,14,7.2);
}
function enclosure(k,r,y,h,color=0xd1b899,open={}){
 edgeLoop(r,(a,b,i)=>{
  const o=open[i];
  if(o){
   const t=o.t||.5,w=o.width||1.68,dw=w/(2*distance(a,b)),u=at(a,b,t-dw),v=at(a,b,t+dw);
   if(o.glass){
    curtain(k,a,b,y,h,{doors:{width:w,t,fixed:true},glaze:'glass',framing:0xc9ceca,sill:.048,pitch:1.21});
   }else {
    partition(k,a,u,y,h,color);partition(k,v,b,y,h,color);
    k.wall(u,v,y+2.42,h-2.42,.13,color,'read');
    for(const p of [u,v])k.box(p,y+1.21,.077,2.43,.198,0x5b4439,'wood',yaw(a,b));
   }
   if(o.sign){
    const A=at(u,v,-.173,-.124),B=at(u,v,1.173,-.124);
    notice(k,B,A,y+2.717,o.sign,{h:.302,bg:'#876143',txt:'#fff8e2'});
   }
  }else partition(k,a,b,y,h,color);
 });
}
function kiosks(k,p,y,rot,n=2){
 (k.kiosks??=[]).push({p,y,rot,n});
 overhead(k,p,y+2.76,rot,'自助借还  Self-Service',1.834,.275,1.27);
 k.action(shift(p,rot,0,.057),y+2.76,'查看图书馆楼层',()=> '一层密集书库与学习区，二层服务台和电脑区，三层报告厅和讨论间，四层研习大厅。');
}
function groupLounge(k,p,y,t=0,count=3,size=1.176){
 const block=p[1]===-33.724||p[1]===-27.221;
 const y2=p[1]===-33.724;
 const q=(x,z)=>[-184.966+x,-34.326+z];
 if(block){
  const near=y2?[[4.969,5.902,-.574,0xa02231],[7.128,4.984,2.094,0x98232c],[7.328,2.759,2.149,0x98282f]]:
    [[4.473,8.694,3.601,0xa02b32],[3.536,9.146,3.063,0xb9c52d],[4.111,10.847,.699,0xc1af3f]];
  const center=y2?q(7.236,3.911):q(3.759,9.991);
  coffee(k,center,y,.374,.47);volume(k,center,y+.508,t+.26);
  for(const [x,z,a,c] of near){
   k.rand();
   lounge(k,q(x,z),y,a,c);
  }
  return;
 }
 const fabric=null;
 coffee(k,p,y,.383,.481);
 volume(k,p,y+.516,t+.26);
 for(let i=0;i<count;i++){
  const rot=t+i*TAU/count;
  const color=sets[Math.floor(k.rand()*sets.length)];
  lounge(k,shift(p,rot,0,size),y,rot,fabric?.[i]??color);
 }
}
export function display(k,a,b,y,h=1.76,label='放映',color=0x2d3033){
 const center=at(a,b,.5),length=distance(a,b),rot=yaw(a,b),front=at(a,b,.5,.103);
 k.wall(a,b,y-.109,h+.218,.134,0x282728,'read');
 const mat=new T.MeshStandardMaterial({color,roughness:.43,metalness:.07});
 const screen=new T.Mesh(new T.PlaneGeometry(length-.153,h),mat);
 screen.position.set(front[0],y+h*.5,front[1]);screen.rotation.y=rot;
 screen.receiveShadow=true;k.getZone().add(screen);
 const graph=new T.Group();screen.add(graph);graph.visible=false;
 (k.displays??={})[label]=graph;
 const c=document.createElement('canvas');c.width=1024;c.height=512;
 const g=c.getContext('2d');
 const gradient=g.createLinearGradient(0,0,c.width,c.height);gradient.addColorStop(0,'#153d44');gradient.addColorStop(1,'#33595c');
 g.fillStyle=gradient;g.fillRect(0,0,c.width,c.height);
 g.lineWidth=2;
 for(let j=0;j<42;j++){
  g.strokeStyle='rgba(184,218,192,.35)';g.beginPath();
  for(let i=0;i<512;i+=3){
   const x=548+5.22*j+106*Math.cos(.0097*i+.088*j),u=i+26*Math.sin(x/108);
   if(i===0)g.moveTo(x,u);else g.lineTo(x,u);
  }
  g.stroke();
 }
 g.fillStyle='#c9e29f';g.fillRect(71,126,79,7);
 g.fillStyle='#fff6e3';g.textBaseline='middle';g.font='62px "Noto Sans CJK SC", sans-serif';
 g.fillText('让光走进书页',68,244);
 g.font='28px sans-serif';g.fillStyle='#d5e2d4';g.fillText('YIDAN LIBRARY',72,328);
 g.font='21px "Noto Sans CJK SC",sans-serif';g.fillText('南方科技大学  /  一丹图书馆',72,439);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const bm=new T.MeshBasicMaterial({map:t,toneMapped:false});
 const picture=new T.Mesh(new T.PlaneGeometry(length-.177,h-.024),bm);picture.position.z=.006;graph.add(picture);
 const active=()=>{graph.visible=!graph.visible;return graph.visible?'投影已打开':'投影已关闭';};
 const sensor=(p,base=y+.42)=>k.action(p,base,()=>graph.visible?'关闭'+label:'打开'+label,active,2.43);
 sensor(at(a,b,.5,.16));return sensor;
}
function floorOne(k){
 carpetArea(k,lower.yidan,B,0x918d89);
 ceiling(k,lower.yidan,holes2,4.68,{drop:.22,base:0xe6e1d9,pitch:2.54,northRoom:true});
 core(k,B,4.297);
 compactStacks(k);cinema(k,k.filmData);
 // Northwest circulation and storage at the back of the lending floor.
 const service=[[-187.23,-76.29],[-178.31,-72.28],[-189.39,-47.51],[-200.52,-47.51]];
 enclosure(k,service,B,4.303,0xd9c8b0,{1:{t:.51,sign:'楼梯间  Stairs',width:1.558},2:{t:.31,width:1.82,sign:'饮水点'}});
 partition(k,[-195.12,-47.39],[-197.51,-41.39],B,4.246,0xcaa584);
 for(let j=0;j<5;j++){
  const z=-63.5+j*4.07;
  table(k,[-180.14,z],B,0,3,{width:3.436,depth:1.14,props:.28,chairColor:[0xc5baa6,0xbdb0a1],label:'在书库查阅'});
 }
 readingWay(k,[-187.952,-15.811],3.247,PI/2);
 // Six workstations next to the 24-hour entrance.
 const t=-.467;
 table(k,[-209.762,-19.94],B,t,3,{screen:true,width:3.854,depth:1.34,lamps:false,swivel:true,chairColor:0x7a7774,label:'使用电脑'});
 overhead(k,[-209.13,-20.307],3.34,t,'电脑区  24HR',1.674,.274,.934);
 kiosks(k,[-211.25,-23.04],B,-.621,2);
 for(let j=0;j<3;j++){
  const p=[-206.04+j*1.365,-26.66-j*2.57];
  table(k,p,B,-.504,2,{width:2.217,lamps:false,props:.41});
 }
 for(let j=0;j<5;j++){
  const p=[-190.62+j*3.298,-15.953];
  table(k,p,B,PI/2,2,{width:3.861,depth:1.097,props:.61,modesty:false,color:0xdcc49d,frame:0x474242,chairColor:[0x635653,0x77675f,0xaa3b27,0x715e55,0x645653]});
 }
 if(k.stationery)occupiedTables(k,B+.756);
 for(const [p,r]of [[[-203.02,-15.705],.62],[[-198.72,-16.07],1.76],[[-182.604,-22.177],.213],[[-179.611,-27.221],1.63],[[-179.886,-33.724],.131],[[-179.607,-38.491],1.257]])groupLounge(k,p,B,r);
 for(const p of [[-192.6,-19.94],[-184.169,-23.965],[-182.75,-18.922],[-199.25,-14.161],[-176.44,-39.48]])plant(k,p,B,1.48);
 for(const p of [[-184.18,-20.57],[-175.968,-21.324],[-175.968,-30.08],[-175.968,-39.331],[-184.955,-46.99],[-175.968,-49.18],[-175.968,-58.89],[-175.968,-65.42]])column(k,p,B,4.41,.362);
 for(const p of [[-194.5,-16.08],[-210.4,-20.7],[-181.86,-29.3],[-179.11,-50.1],[-173.69,-59.84]])k.light(p,3.69,18,10);
 k.spawn('一丹一层中庭',[-187.43,-19.03],B,[-189.073,-31.46],2.86);
 k.spawn('一丹 24 小时学习区',[-194.205,-15.477],B,[-180.569,-16.25],1.293);
}
function reception(k){
 const p=[-203.721,-19.82],r=2.473,angle=1.124,P=(x,z)=>shift(p,angle,x,z);
 counter(k,P,angle,r);
 column(k,p,5,9.371,.471);
 for(const t of [-.591,.562]){
  const pos=shift(p,angle+t,0,r-.095);
  monitor(k,pos,6.15,angle+t+PI);
 }
 // Folded desk card, upright books, scanner and a small ceramic bird.
 k.box(P(0,r+.012),6.257,.409,.193,.041,0xf0ece0,'read',angle);
 k.sign(P(-.173,r+.034),P(.173,r+.034),6.267,.062,'欢迎咨询  SERVICE','#554333','',51);
 k.box(P(0,r+.012),6.172,.428,.027,.134,0xb2a894,'alum',angle);
 for(let j=0;j<6;j++){
  const q=P(-.844+.037*j,r-.203),h=.215+.032*Math.cos(j*1.87);
  k.box(q,6.142+h/2,.035,h,.179,[0x485e66,0xaf6a4e,0x857254][j%3],'desk',angle);
  k.box(q,6.191,.033,.023,.181,0xe1d9c8,'read',angle);
 }
 k.primitive('globe',P(.711,r-.12),6.218,.165,.156,.131,0xe8d3b4,'desk');
 k.primitive('globe',P(.761,r-.085),6.309,.088,.095,.087,0xb72f1a,'desk');
 k.box(P(.22,r-.186),6.197,.281,.071,.181,0x494c51,'desk',angle);
 k.box(P(.22,r-.118),6.221,.152,.028,.068,0x609b9a,'line',angle);
 k.shadow(p,5,6.012,6.02);

 const front=P(0,r+.373);
 k.action(front,6.31,'查看服务台指引',()=> '二层有教参书、检索电脑与新书展台。沿中庭东侧楼梯可到三、四层。');
 plant(k,P(-1.11,r-.338),6.16,.48);volume(k,P(1.05,r-.268),6.16,angle);
 // A mixed display of new books and small objects behind the desk.
 const display=P(0,-2.542);
 shelf(k,display,5,angle,4.541,{height:2.359,depth:.452,frame:0xa48768,back:0xb3a496,shelves:false});
 k.rand();k.rand(); // Two tint samples used by the standard two-sided stack.
 behindCounter(k,display,angle);deskDetails(k,P,angle,r);
 for(const a of [.746,1.023])chair(k,shift(p,angle+a,0,r+.756),5,angle+a,{label:'坐在服务台旁'});
 for(const x of [-3.023,.868]){
  const v=P(x,-1.73);
  k.box(v,9.234,.95,.046,.486,0xaaa99e,'alum',angle);
  for(let j=-8;j<=8;j++)k.box(shift(v,angle,j*.051,0),9.209,.024,.013,.413,0x42484b,'alum',angle);
 }
 // Two flat book trucks near the curved windows.
 for(let j=0;j<2;j++){
  const q=[-207.337-j*.919,-14.767-j*.446],t=-.381;
  const point=(u,v)=>shift(q,t,u,v);
  const tube=(x,y,z,a,b,c,r=.011,col=0xa0a3a0,mat='alum',type='tube')=>
   k.rod(p3(point(x,z),y),p3(point(a,c),b),r,col,mat,type);
  for(const x of [-.287,.287])for(const z of [-.218,.218]){
   tube(x-.022,5.075,z,x+.022,5.075,z,.068,0x39393a,'rubber','round');
   tube(x-.037,5.075,z,x+.037,5.075,z,.027,0x939693,'alum','round');
   for(const s of [-1,1])k.box(point(x+s*.028,z+.014),5.111,.009,.088,.033,0x83898b,'alum',t);
   k.box(point(x,z+.014),5.153,.071,.018,.065,0x777a7d,'alum',t);
  }
  k.box(q,5.444,.743,.571,.529,0xbec0bd,'alum',t,false,true);
  k.box(q,5.733,.779,.041,.561,0x575954,'rubber',t);
  k.box(q,5.763,.772,.027,.551,0xcacdc7,'alum',t);
  k.box(q,5.781,.673,.017,.465,0x41474a,'rubber',t);
  k.box(q,5.792,.608,.011,.415,0x858888,'alum',t);
  for(const side of [-1,1]){
   const x=side*.373,z=side*.261;
   k.box(point(0,z),5.548,.302,.136,.016,0x435764,'read',t);
   k.box(point(0,z*1.036),5.563,.158,.017,.004,0xcccbbf,'read',t);
   k.box(point(0,z*1.036),5.531,.226,.009,.004,0x909da0,'read',t);
   tube(x,5.183,-.251,x,5.183,.251,.02,0x43474a,'rubber');
   tube(-.354,5.174,z,.354,5.174,z,.017,0x43474a,'rubber');
   for(const edge of [-1,1])tube(x,5.19,edge*.261,x,5.73,edge*.261,.012);
   tube(x+.021*side,5.61,-.126,x+.021*side,5.61,.126,.012,0x656868);
   for(const edge of [-1,1])tube(x,5.61,edge*.126,x+.022*side,5.61,edge*.126,.012);
  }
  k.shadow(q,5,1.286,1.052,t);
 }
 k.light(p,8.484,19,8);
}
function laptopGate(k,x,z){
 k.box([x,z],5.464,.163,.91,1.431,0xb1b3ac,'alum',0,false,true);
 k.box([x,z],5.944,.171,.083,1.447,0x4f5c5b,'alum');
 k.box([x,z+.46],5.995,.111,.03,.213,0x4edb95,'line');
 k.panel([x,z-.593],[x,z+.455],6.008,6.008,6.243,6.243,0xd3eeec,'glass');
}
function gallery(k){
 const B=5;
 if(campus.modules?.fuguang?.buildGallery)campus.modules.fuguang.buildGallery(k);
 else for(let j=0;j<5;j++){
  const x=-188.651+j*3.117,z=-14.881,r=.082;
  k.box([x,z],B+.145,1.837,.29,.554,0xd0c4af,'read',r,false,true);
  k.box([x,z],B+1.39,1.634,2.4,.137,0xe9e2d7,'desk',r,false,true);
  k.box(shift([x,z],r,0,-.082),B+1.484,1.37,1.779,.029,sets[j],'textile',r);
  for(let q=0;q<6;q++){
   const yaw=new T.Quaternion().setFromEuler(new T.Euler(0,r,-.36+q*.078,'YXZ'));
   k.box(shift([x,z],r,-.405+.14*q,-.106),B+1.3+.131*Math.cos(q*1.047+j),.105,1.037+.25*Math.sin(q*1.42),.015,sets[(q+j+2)%6],'desk',yaw);
  }
  k.shadow([x,z],B,2.351,.91,r);
 }
 overhead(k,[-189.732,-17.70],8.15,PI,'展览区  Exhibition',1.815,.318,1.114);
}
function floorTwo(k){
 carpetArea(k,lower.yidan,5,0xaeb0a9,holes2);
 ceiling(k,lower.yidan,holes3,9.615,{drop:.255,pitch:2.28,base:0xd6d6d0});
 core(k,5,4.271);reception(k);gallery(k);
 for(const x of [-196.076,-194.399,-192.73])laptopGate(k,x,-15.273);
 kiosks(k,[-199.489,-13.764],5,PI,2);
 for(let j=0;j<3;j++)lounge(k,[-213.47+j*1.249,-20.339-1.474*j],5,-1.862,sets[4-j]);
 for(let j=0;j<2;j++)groupLounge(k,[-198.841-j*1.47,-24.403-j*3.818],5,.42+j*.771,2);
 // Ten double-sided four-place study desks set parallel to the west facade.
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  const p=shift([-203.313,-33.985],-.509,(j-.5)*3.244,(i-2)*2.762);
  table(k,p,5,-.509,2,{depth:1.085,width:2.234,chairColor:[0xded6c7,0xc6855d],props:.51,label:'安静学习'});
 }
 // Thirty-four computer stations on five rows.
 for(let j=0;j<5;j++){
  table(k,[-176.854,-37.194+3.717*j],5,0,j<2?4:3,{screen:true,width:4.969,depth:1.44,lamps:false,swivel:true,frame:ink,chairColor:0x786b60,label:'使用电脑'});
 }
 overhead(k,[-176.854,-21.604],8.064,0,'电脑区  Computer Hub',2.129,.31,1.077);
 const reserve=[[-188.564,-59.598],[-178.241,-58.311],[-178.347,-44.226],[-193.861,-47.266]];
 enclosure(k,reserve,5,4.267,0xd8d1bf,{2:{glass:true,t:.504,width:2.526,sign:'203  教参书室'}});
 for(let j=0;j<4;j++)shelf(k,[-182.553,-55.421+j*1.924],5,0,6.049,{frame:0x998062});
 table(k,[-189.42,-51.05],5,PI/2,3,{width:3.608,depth:1.126});
 for(let j=0;j<4;j++){
  const x=-196.231+j*2.93;
  shelf(k,[x,-44.15+j*.198],5,1.234,2.72,{height:1.566,frame:0xc0a37f});
 }
 guests(k,enclosure,display);
 for(let j=0;j<3;j++)table(k,[-171.551,-62.33+5.56*j],5,0,3,{screen:true,width:4.26,depth:1.328,lamps:false,seats:false});
 for(const p of [[-185.683,-18.382],[-207.5,-17.94],[-179.757,-41.224],[-173.423,-15.706]])plant(k,p,5,1.565);
 for(const p of [[-194.502,-17.512],[-203.887,-31.996],[-177.411,-28.159],[-181.819,-47.31]])k.light(p,8.457,21,10);
 k.spawn('一丹二层服务台',[-197.03,-17.736],5,[-204.031,-19.928],6.424);
}
export function library(k){
 k.zone='rooms';
 floorOne(k);floorTwo(k);stairwell(k);
 carpetArea(k,upper.yidan,10,0xb1b2ae,holes3);
 carpetArea(k,upper.yidan,15,0xaca9a4,holes4);
 ceiling(k,upper.yidan,holes4,14.66,{drop:.179,base:0xd4d3ce,pitch:2.676});
 core(k,10,4.419);core(k,15,4.118);
 third(k,{enclosure,display,groupLounge});fourth(k,{enclosure,groupLounge});
 pictureWall(k);
 k.zone='shell';
}
