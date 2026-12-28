import {T,D,PI,addBox,addSeat,lightDot,standard,spawn,smooth} from '../../src/base.js';
import {Batch,place,block,pivotDoor,sign,paintTexture,CN} from '../../src/geom.js';
import {local} from '../../src/streets.js';
import {az,floorPt,plinth} from './axis.js';
import {limestone} from './columns.js';
import {retract} from '../kit.js';

const frame=0x778080,gold=0xdfb875,white=0xf5f2e9,linen=0xdfdbd0,matte=0x3b4546;
const fender=()=>standard('闸机 · 钢',0xb3b9b9,.285,.73,{envMapIntensity:1.075});
const light=(c)=>standard('主校门 · LED '+c,c,.19,.15,{emissive:c,emissiveIntensity:1.215});
function turnstiles(b,side){
 const gap=1.12,begin=9.667,along=-.357,panels=[];
 const [x,y,z]=floorPt(side*begin,along,.014),L=local(az,x,z,y);
 const steel=fender();
 const screen=sign('↑','PASS',{ratio:.749,pixels:96,weight:600,color:'#81f5c6',bg:'#132429',illuminated:true});
 for(let j=0;j<4;j++){
  let u=side*j*gap;
  for(let q of [-1,1]){
   b.box(steel,...L(u,q*.708,.445),.187,.864,.216,az);
   b.box(steel,...L(u,q*.708,.061),.225,.113,.244,az,0xa3a5a6);
   b.box('ink',...L(u,q*.708,.913),.195,.042,.2,az);
   b.box('darkMetal',...L(u,q*.592,1.142),.044,.497,.054,az);
   b.box('tint',...L(u,q*.643,1.343),.18,.277,.077,[-.188*q,az,0],0x424b4b);
   b.label(screen,...L(u,q*.686,1.339),.142,.206,[-.188,az+(q<0?PI:0),0]);
  }
  b.box(steel,...L(u,0,.911),.201,.137,1.626,az);
  b.box('glass2',...L(u,0,.484),.029,.696,1.31,az,0xd9e9e5,false,false);
  b.box('ink',...L(u,0,.985),.172,.013,1.19,az);
  b.box('steel',...L(u,0,.135),.081,.08,1.349,az);
  b.box(steel,...L(u,0,.502),.178,.756,.136,az);
  b.contact(...L(u,0,.004),.817,2.43,az);
  addBox(...L(u,0,.502),.191,.962,1.627,az);
  if(j===3)break;
  const root=new T.Group();root.name='主校门 · 玻璃闸机';b.group.add(root);
  let pair=[];
  for(let i of [1,-1]){
   const s=side*i,f=u+(i<0?side*gap:0)+s*.093;
   const pivot=place(new T.Group(),az,...L(f,0,0));root.add(pivot);
   const doorLeaf=new Batch('行人闸翼',pivot);
   const w=gap*.5-.108;
   doorLeaf.box('glass2',s*w*.5,.523,0,w,.701,.017,0,0x85eeee,false,false);
   doorLeaf.box('aluminium',s*.029,.523,0,.061,.763,.055);
   doorLeaf.box('white',s*w*.5,.706,0,w,.036,.02,0,0xfdfdf5,false,false);
   doorLeaf.box(steel,s*w,.523,0,.015,.692,.02,0,0xc2d7d6,false,false);
   doorLeaf.flush();
   let d={pivot,size:[w,.743,.031],angle:1.53*s,offset:[s*w*.5,.52,0],label:'通行闸'};
   D.doors.push(d);pair.push(d)
  }
  const tags=[];
  const [d,e]=pair;d.mate=e;e.mate=d;
  for(let q of [-1,1]){
   let led=block(light(0xc33922),...L(u,q*.821,.802),.137,.027,.018,az,false);
   b.group.add(led);tags.push(led);
   const spot=L(u+side*.13,q*.766,1.36);
   D.sensors.push({pos:spot,reach:1.685,label:'刷校园卡',when:()=>!d.open,action(p){p.world.toggle(d);return '欢迎通行'}})
  }
  panels.push({pair,tags,seconds:0,open:false})
 }
 const update=dt=>{
  for(let f of panels){
   const [d,e]=f.pair;
   if(f.open!==d.open){
    f.open=d.open;f.seconds=0;
    for(let tag of f.tags)tag.material=light(d.open?0x3af5a4:0xc33922);
   }
   if(!f.open)continue;
   if((f.seconds+=dt)>4.85){
    let p=D.player.feet;
    if(Math.hypot(p.x-d.center.x,p.z-d.center.z)<1.639||Math.hypot(p.x-e.center.x,p.z-e.center.z)<1.639)continue;
    d.open=e.open=false
   }
  }
 };
 D.updates.push(update);
 if(typeof __DEV__!=='undefined'&&__DEV__)(D.gateTiming??=[]).push(update)
}
function desk(b,L,s,mode){
 
 const face=az+(s===1?-PI*.5:PI*.5);
 const pt=(u,v,y)=>L(-s*u,v,y);
 b.box('tint',...pt(1.005,-.113,.765),.677,.06,2.837,az,0xa49170,true);
 b.box('white',...pt(1.219,-.113,.429),.048,.622,2.825,az,0xd3cabb);
 for(let d of [-1.484,.028,1.282])b.box('white',...pt(.999,d,.426),.615,.663,.061,az,0xe0dacc,true);
 b.contact(...pt(.986,-.136,.087),1.968,3.929,az);
 b.box('darkMetal',...pt(1.068,.27,.808),.219,.025,.334,az);
 b.box('steel',...pt(1.144,.27,.975),.036,.312,.073,az);
 let monitor=block('dark',...pt(1.091,.267,1.101),.64,.375,.056,face+PI);
 b.group.add(monitor);
 const tex=paintTexture('校园访客 · 总图',512,288,(g,w,h)=>{
  g.fillStyle='#e7efed';g.fillRect(0,0,w,h);
  g.fillStyle='#174544';g.fillRect(0,0,w,52);g.fillStyle='#ecfcf5';g.font='bold 23px '+CN;g.fillText('南方科技大学   校园导览',23,35);
  g.fillStyle='#285150';g.font='500 18px '+CN;
  for(let [j,str]of ['二号桥   ·   未来广场','左侧   理学院、琳恩图书馆','右侧   商学院、智华教学楼','沿河向西   一号门'].entries())g.fillText(str,23,101+j*42);
  g.save();g.beginPath();g.rect(254,53,256,234);g.clip();
  g.translate(379,184);g.scale(.163,.163);
  for(let d of D.g.buildings){
   if(d.zone!=='campus')continue;g.fillStyle='#26716b';g.beginPath();
   for(let [x,z] of d.rings[0])g.lineTo(x-110,z+38);
   g.fill()
  }
  g.fillStyle='#e66a28';g.beginPath();g.arc(48,384,31,0,2*PI);g.fill();g.restore()
 });
 const ui=standard('主校门 · 访客显示',0xffffff,.31,.06,{map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.437});
 let display=block(ui,...pt(1.058,.267,1.101),.606,.348,.004,face+PI,false);b.group.add(display);
 b.box('ink',...pt(.798,.21,.808),.156,.023,.417,az);
 for(let row=0;row<4;row++)for(let i=0;i<12;i++)b.box('white',...pt(.743+row*.031,.039+.031*i,.821),.027,.004,.027,az,0x636867,false,false);
 b.oval('tint',...pt(.817,.622,.82),.048,.023,.038,az,0xbabeb6,9,false);
 b.box('white',...pt(.984,-.647,.812),.236,.033,.32,az+.136,0xeae9d9);
 b.box('tint',...pt(.944,-.663,.836),.128,.012,.021,az+.738,0x184871);
 b.disk('tint',...pt(1.142,-1.117,.905),.052,.213,0,s===1?0x428782:0xc9803f,12);
 b.disk(fender(),...pt(1.142,-1.117,1.012),.054,.034,0,0xa4b6b3,12);
 // Chair, steel feet and an ordinary visitor-side desk.
 b.box('darkMetal',...pt(.075,.45,.505),.512,.09,.54,az,0xc5cebd,true);
 b.box('darkMetal',...pt(-.193,.45,.758),.071,.516,.537,az);
 b.disk('steel',...pt(.064,.449,.287),.044,.412,0,0xffffff,9);
 for(let k=0;k<5;k++){
  let gx=.064+Math.cos(k*PI*.4)*.297,gz=.449+Math.sin(k*PI*.4)*.297;
  b.rod('steel',pt(.064,.449,.191),pt(gx,gz,.145),.027,0xffffff,5);b.oval('ink',...pt(gx,gz,.119),.045,.045,.033,0,0xffffff,7)
 }
 b.contact(...pt(.064,.449,.092),1.767,1.677,az);
 addSeat(...pt(.076,.45,.551),PI-face,'窗口值班椅');
 const sensor=pt(.921,.253,1.143);
 D.sensors.push({pos:sensor,reach:1.548,label:()=>display.visible?'关闭导览屏':'打开导览屏',action:()=>{display.visible=!display.visible;return display.visible?'校园导览已开启':'导览屏已关闭'}});
 const ctl=pt(.896,1.048,.834);
 b.box('tint',...ctl,.19,.075,.283,az,0x1a4145);
 b.box('tint',...pt(.903,1.101,.887),.062,.024,.068,az,0xb43b1c);
 b.box(light(0xf5be60),...pt(.903,.989,.878),.024,.024,.037,az);
 D.sensors.push({pos:pt(.81,1.043,.926),reach:1.58,label:mode.label,action:mode.action});
 b.label(sign('场景','',{color:'#f4e5c1',bg:'#254548',ratio:2.2,pixels:128}),...pt(.796,1.042,.833),.113,.052,face+PI);
}

function pavilion(b,s,mode){
 const [x,y,z]=floorPt(s*14.86,-.354,.012),L=local(az,x,z,y);
 const stone=standard('主校门 · 岗亭石灰石',0xffffff,.76,.014,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.086,.086)});
 limestone(stone);
 const wc=3.15,dc=4.131,wu=wc/2,dv=dc/2,top=3.891;
 const B=(m,u,v,y,w,d,t,c=0xffffff,hit=false,shade=true)=>b.box(m,...L(u,v,y),w,t,d,az,c,hit,shade);
 B('white',0,0,.018,wc+.264,dc+.269,.154,linen,true);
 B(stone,0,0,3.09,wc,dc,.817,0xfdfcf6,true);
 B('white',0,0,3.618,wc+.236,dc+.236,.235,0xe6e5db,true);
 B(stone,0,0,3.781,wc+.396,dc+.394,.115);
 B('white',0,0,top,wc+.45,dc+.451,.105,0xe7e6dd);
 B('slate',0,0,top+.056,wc+.197,dc+.198,.017,0xf8f7f0,false,false);
 B(stone,0,0,2.643,wc+.095,dc+.089,.13);
 B('white',0,0,3.478,wc+.145,dc+.143,.053,0xc9c6bd);
 for(let u of [-1,1])for(let v of [-1,1]){
  B(stone,u*(wu-.179),v*(dv-.177),1.39,.366,.364,2.687,0xeeeeeb,true);
  B('white',u*(wu-.16),v*(dv-.162),.45,.411,.406,.834,0xe1ded4);
  B('white',u*(wu-.16),v*(dv-.162),.857,.45,.451,.093,0xdbd8d2)
 }
 const glass=standard('主校门 · 反射玻璃'+s,0x5c8590,.142,.491,{transparent:true,opacity:.34,depthWrite:false,envMapIntensity:1.25,side:T.DoubleSide,forceSinglePass:true});
 glass.emissive.setHex(0xffd6a2);
 D.updates.push((_dt,_t,camera,night)=>{
   const out=smooth(2.87,9.8,Math.hypot(camera.position.x-x,camera.position.z-z));
   glass.emissiveIntensity=(.006+.122*out)*night;
   glass.opacity=.232+.108*out;
   glass.envMapIntensity=.706+.444*out
 });
 for(let [u,v,a,w,N]of [[0,dv,az,wc-.692,3],[-s*wu,0,az-s*PI/2,dc-.694,4],[s*wu,0,az+s*PI/2,dc-.694,4]]){
  const [X,Y,Z]=L(u,v,0),W=local(a,X,Z,Y);
  let pane=(m,u,v,h,w,d,t,c=0xffffff,hit=false,shade=true)=>b.box(m,...W(u,v,h),w,t,d,a,c,hit,shade);
  pane(stone,0,-.101,.443,w,.202,.871,0xfdfbf6,true);
  for(let h of [.162,.644])pane('white',0,.002,h,w,.004,.009,0xb5b3af,false,false);
  pane('white',0,-.011,.886,w+.047,.335,.098,0xe7e2d9,true);
  for(let h of [.936,2.553,2.175])pane('darkMetal',0,-.079,h,w,.089,.047,0xbab6ad);
  for(let j=0;j<=N;j++){
   let t=(j/N-.5)*w;pane('darkMetal',t,-.079,1.742,.037,.097,1.63,0xc9cec6);
   if(j===N)continue;
   let c=t+w/N*.5;
   pane(glass,c,-.086,1.741,w/N-.036,.016,1.586,0xffffff,false,false);
   if(u*s>0||j===0)for(let l=0;l<9+(u*s>0?8:0);l++)
      b.box('aluminium',...W(c,-.148,2.482-l*.044),w/N-.026,.013,.071,[.356,a,0],0xe2dfd6,false,false);
  }
  addBox(...W(0,-.078,1.713),w,1.74,.064,a)
 }
 const opening=1.147;
 for(let i of [-1,1])B(stone,i*(wc+opening)*.25,-dv+.102,1.335,(wc-opening)*.5,.19,2.629,0xffffff,true);
 B(stone,0,-dv+.103,2.499,opening,.201,.261,0xefebe1,true);
 B('darkMetal',0,-dv+.102,2.349,opening,.207,.058);
 const door=pivotDoor(b.group,...L(opening*.5,-dv+.087,.105),az+PI,opening,2.221,1,'值班室玻璃门');
 door.angle=1.555;
 for(let k=0;k<2;k++){
  B('white',0,-dv-.176-.089*k,.032-.011*k,1.42,.378,.09,0xe6e1da);
  B('lamp',0,-.924+k*1.87,2.665,1.49,.189,.058,0xfff6dd,false,false)
 }
 lightDot(...L(0,0,2.372),9.45,5.31,0xffe3be);
 b.label(sign('值班室','',{color:'#3b433f',ratio:4,pixels:192}),...L(0,-dv-.005,2.478),.529,.146,az+PI);
 b.contact(...L(0,0,.007),wc*1.85,dc*1.74,az);
 desk(b,L,s,mode);
 if(s===-1)spawn('主校门值班室',...L(-.376,1.358,1.763),...L(.899,1.101,.904),'室内',{gate:true,desc:'对准桌上的红色按钮，按 E 依次切换新春灯笼、启用仪式和日常布置。'})
}
export function checkpoints(b,holiday,event){
 const gates=[-1,1].map(sign=>retract(b,floorPt(sign*(plinth-1.324),-.469,.014),az,-sign,plinth-1.351,{parked:1.319,pedestrian:true,height:1.243,color:0xd8dcdf}));
 let state=0;
 function set(n){
  state=n;holiday.visible=n===1;
  if(n===2)for(let g of gates)if(!g.open)g.sensor.action();
  const active=n===2&&gates.every(g=>g.value===1);
  if(event.visible!==active){
   event.visible=active;
  }
 }
 for(let g of gates)g.sensor.when=()=>state!==2;
 // The carriage pads stay at the jambs. When both leaves are closed, their
 // heads meet in the middle within reach of a pedestrian on either side.
 const closed=()=>state!==2&&gates.every(g=>!g.moving&&!g.open);
 for(let side of [-1,1]){
  D.sensors.push({pos:floorPt(0,-.469+.342*side,1.034),reach:2.669,
   when:closed,label:'打开两侧伸缩门',action(){
    if(!closed())return;
    for(let g of gates)g.sensor.action();
    return '伸缩门正在打开'
   }})
 }
 const mode={
  label:()=>['挂上新春灯笼','布置启用仪式','恢复日常布置'][state],
  action(){
   set((state+1)%3);
   return ['已恢复日常布置','主校门换上了新春灯笼','2023 年 9 月 20 日　·　主校门启用仪式'][state]
  }
 };
 D.updates.push(()=>{if(state===2&&!event.visible)set(2)});
 for(let i of [-1,1]){
  turnstiles(b,i);pavilion(b,i,mode)
 }
}
