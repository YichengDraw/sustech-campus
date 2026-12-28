import {gifts} from './merch.js';
// Student Services Center. The university's announcement lists the functions;
// relative placement of the presentation screens, display bays and meeting room
// is an interpretation of that announcement and the published building plan.
import * as T from 'three';
import {PI,TAU,shift,yaw,at,p3} from './kit.js';
import {frame} from '../gym/frame.js';
import {lower} from './plan.js';
import {curtain,partition} from './parts.js';
import {table,chair,lounge,notice,plant,monitor,volume,coffee} from './furniture.js';
const schools=['致仁','树仁','致诚','树德','致新','树礼','创业'];
const palette=[0x28665f,0x274565,0xbd5544,0x73548e,0xe17a36,0x417c78,0x2871a1];
const y=5,wood=0xc29c74,teal=0x276268,trim=0x38454a;
const S=()=>yaw(lower.south[4],lower.south[5]);
function signs(k,state){
 const w=1280,h=1152;
 let ctx,map;
 if(typeof document!=='undefined'){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  ctx=el.getContext('2d');map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 }
 k.mm.campusService=new T.MeshBasicMaterial({map,toneMapped:false});
 const text=(s,x,y,n,c='#fafaf1',heavy=500,fit=w)=>{
  ctx.fillStyle=c;ctx.font=heavy+' '+n+'px "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  ctx.fillText(s,x,y,fit);
 };
 const rect=(x,y,s,q,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,s,q);};
 const slides=[
  ['窗 口 服 务','办事大厅','本科生教务','研究生事务','卡证办理','档案户籍'],
  ['书 院 文 创','展示空间','书院纪念品','主题文具','特色读物','文化交流'],
  ['自 助 服 务','自助服务区','学生证明','学籍信息','校园卡','打印服务']
 ];
 const forest='#083c42',off='#d6ede9',ochre='#ffad63';
 function paint(){
  if(!ctx)return;
  ctx.save();ctx.textAlign='left';ctx.textBaseline='middle';
  rect(0,0,w,640,'#e4f0ed');
  const a=slides[state.slide];
  rect(0,0,w,111,forest);text('学生事务中心',64,54,48,off,700);
  text('STUDENT SERVICES CENTER',428,58,26,'#aad1cd',600);
  text('南科大中心     2F',982,57,29,ochre,600,252);
  text(a[1],66,243,78,'#133f42',670,428);
  text(a[0],72,337,31,'#437a79');
  for(let i=0;i<4;i++){
   const X=608+308*(i%2),Y=155+193*Math.floor(i/2);
   rect(X,Y,284,168,i===2?'#376b67':'#cedfdb');
   text('0'+(i+1),X+24,Y+39,24,i===2?ochre:'#557c78',710);
   text(a[2+i],X+24,Y+111,36,i===2?off:'#093e41',595,241);
  }
  for(let i=0;i<3;i++)rect(73+57*i,483,46,7,state.slide===i?'#ce6927':'#aac6c3');
  rect(0,554,w,86,'#1b5954');
  text('入口服务台   →   书院文创   →   多媒体会议室   →   办事大厅',68,597,30,off,510,1089);
  const x=818;rect(0,640,x,512,'#102328');
  if(state.meeting){
   rect(1,641,x-2,510,'#f5efe4');rect(1,641,27,509,'#27716c');
   text('书院交流',78,757,68,'#174448',700);
   text('RESIDENTIAL COLLEGES',81,831,25,'#627875');
   for(let i=0;i<schools.length;i++){
    const u=73+102*i;
    rect(u,912,89,76,'#'+palette[i].toString(16));
    text(schools[i],u+12,950,27,'#fffcf1',600);
   }
   text('南方科技大学    ·    学生事务中心',76,1084,29,'#34726f',500);
  }else{
   text('SUSTech',61,741,43,'#d1e6e1',680);text('多媒体会议室',61,848,59,'#e9f4ec',620);
   text('输入源    HDMI  1',65,958,31,'#88aaa7',500);
   rect(64,1045,76,5,'#ffeeb8');
  }
  rect(x,640,w-x,512,'#eef5ef');rect(x,640,w-x,99,'#1d6163');
  text('08   自助服务',x+29,691,41,off,630);
  text('校园卡',x+38,819,48,forest,670);
  rect(x+38,898,384,122,state.print?'#b5723d':'#388581');
  text(state.print?'演示卡已送出':'补卡演示',x+67,955,40,'#faf7e2',630);
  text('体验样机',x+39,1085,27,'#527977',500);
  ctx.restore();map.needsUpdate=true;
 }
 function panel(a,b,lo,hi,index){
  const [x,z,X,Z]=[[1,1,w-1,639],[1,641,817,1151],[819,641,1279,1151]][index];
  const uv=[[x,Z],[X,Z],[X,z],[x,z]].map(([p,q])=>[p/w,1-q/h]);
  k.face([p3(a,lo),p3(b,lo),p3(b,hi),p3(a,hi)],0xffffff,'campusService',uv);
 }
 paint();return {paint,panel};
}
function wave(k,f,mid,depth,x0,x1){
 // Several flat ceiling baffles wrap the oak service drum.
 for(let i=0;i<18;i++){
  const t=(i+.5)/18,xx=x0+(x1-x0)*t,h=.122+.153*(.5+.5*Math.sin(t*TAU));
  f.ctr(xx,9.29-h/2,mid,.092,h,depth,0xd8b583,'wood');
  if(i%6===2)f.ctr(xx,9.28-h,mid,.07,.024,depth-.13,0xffd7a0,'lamp');
 }
}
function foyer(k,f,o,state){
 const {p,ctr,block}=f;
 // Two staffed windows and a padded consultation area.
 const options=['研究生事务','本科生教务'];
 for(let i=0;i<2;i++){
  const x=3.49+3*i,z=3.688;
  ctr(x,5.437,z,2.937,.881,.877,wood,'wood',0,false,true);
  ctr(x,5.91,z,2.993,.068,.986,0xece7db,'desk');
  ctr(x,5.46,z+.452,2.794,.614,.052,0xe6e0d3,'read');
  monitor(k,p(x-.629,z-.015),5.947,f.a+PI);
  chair(k,p(x-.534,z-.934),5,f.a+PI,{swivel:true,col:0x455858,label:'在服务台内侧坐下'});
  chair(k,p(x+.509,z+.938),5,f.a,{col:0x67918d,label:'在咨询台前坐下'});
  ctr(x+.466,5.967,z+.177,.437,.04,.31,0x1c484f,'read');
  volume(k,p(x+1.131,z+.03),5.947,f.a,i?0x964925:teal);
  for(const u of [-.973,.973])ctr(x+u,8.66,z,.017,.988,.017,0x545454,'steel');
  notice(k,p(x-1.181,z),p(x+1.181,z),8.079,'0'+(i+1)+'    '+options[i],{h:.432,c:0x9a6537,bg:'#235657',txt:'#fff9e8'});
  k.light(p(x,z),8.76,12,8);
 }
 wave(k,f,3.762,4.987,1.93,8.13);
 block(2.08,1.281,7.892,1.686,5,6.243,0x8e9c98,'desk');
 for(let i=0;i<10;i++){
  const x=2.393+i*.578;
  ctr(x,5.621,1.703,.563,1.198,.034,0xd3b289,'wood');
  ctr(x+.132,5.751,1.741,.098,.015,.017,0x394747,'steel');
 }
 // The large display faces the open route to the eastern stair.
 block(10.98,4.281,17.446,4.641,5,9.208,0xd4b387,'wood');
 for(let i=0;i<37;i++)ctr(11.041+i*.1763,7.104,4.658,.081,4.21,.113,wood,'wood');
 ctr(14.207,7.014,4.736,5.428,2.791,.163,0x222725,'read');
 o.panel(p(11.544,4.825),p(16.87,4.825),5.682,8.345,0);
 ctr(14.209,8.639,4.764,5.864,.029,.088,0xffdea8,'lamp');
 k.light(p(14.138,5.455),7.211,7.9,6.319,0xa5d5cd);
 k.action(p(14.17,4.899),6.877,'切换服务导览',()=>{
  state.slide=(state.slide+1)%3;o.paint();return ['办事大厅','书院文创与展示','自助服务区'][state.slide];
 },4.1);
 for(let j=0;j<3;j++){
  const x=10.235+j*2.946;
  lounge(k,p(x+.408,2.145),5,f.a+PI*.668,[0xc17752,0x4d8581,0xa86c51][j]);
  coffee(k,p(x-.136,2.59),5,.322,.526);
  lounge(k,p(x-.708,3.141),5,f.a-PI*.343,0x6f7e82);
 }
 plant(k,p(1.542,5.13),5,1.739);
 plant(k,p(9.119,4.884),5,1.141);
 plant(k,p(17.99,5.227),5,1.778);
 // Exposed shelves behind glass. Book, cup and pin colours refer to colleges.
 for(let i=0;i<schools.length;i++){
  const x=10.153+i*1.349,z=11.512;
  const color=palette[i],turn=f.a+PI;
  ctr(x,6.633,z+.203,1.345,3.216,.08,wood,'wood');
  ctr(x-.649,6.599,z,.043,3.213,.514,0x8f6643,'wood');
  ctr(x,5.33,z,1.346,.67,.508,0xbb966e,'wood',0,false,true);
  k.barrier(p(x-.655,z),p(x+.655,z),5.11,3.045,.469);
  for(let j=0;j<4;j++){
   const h=5.688+j*.637;
   ctr(x,h,z,1.34,.05,.511,0xb78761,'wood');
   ctr(x,h-.035,z-.207,1.278,.024,.039,0xffdeb9,'lamp');
  }
  notice(k,p(x+.58,z-.196),p(x-.58,z-.196),7.889,schools[i]+'书院',{h:.253,c:color,bg:'#'+color.toString(16)});
  for(let j=0;j<3;j++)volume(k,p(x+.302,z),5.718+.054*j,turn,[0xd8b669,color,0xf6ebd9][j],.248,.311,.055);
  gifts(k,f,x,z,i,color,schools[i]+'书院');
  ctr(x-.267,5.951,z,.409,.427,.038,0xe6d2b2,'wood');
  ctr(x-.267,5.951,z-.022,.342,.376,.014,color,'read');
  f.sign(x-.144,z-.038,x-.383,z-.038,5.954,.123,schools[i],'#f9f5e9');
  k.panel(p(x+.65,z-.252),p(x-.65,z-.252),5.669,5.669,8.223,8.223,0xe0f6f8,'glass');
  if(i%2===0)k.light(p(x,z-.296),7.44,6.9,4.234);
 }
 ctr(14.24,8.633,11.627,9.657,.674,.692,wood,'wood');
 f.sign(15.953,11.268,12.626,11.268,8.633,.343,'书院文创   COLLEGES','#45352d');
}
function meeting(k,f,o,state){
 const {p,ctr,block}=f;
 const wall={glaze:'glass',ratio:0,framing:trim,pitch:1.249};
 curtain(k,p(19.511,.278),p(19.511,8.264),5,4.291,wall);
 curtain(k,p(19.511,8.264),p(29.356,8.264),5,4.291,{...wall,doors:{t:.721,width:2.057,label:'多媒体会议室门'}});
 partition(k,p(29.356,.278),p(29.356,8.264),5,4.292,0xd4bd99);
 for(let i=0;i<21;i++)ctr(29.255,7.152,.499+i*.369,.078,4.246,.123,0xc69c6b,'wood');
 for(let i=0;i<6;i++){
  const u=.383+i*1.319;
  ctr(19.518,6.484,u+.512,.17,.002,.84,teal,'read');
  ctr(19.527,6.43,u+.512,.146,.107,.831,teal,'read');
 }
 for(let i=0;i<8;i++)if(i!==5&&i!==6)ctr(20.151+i*1.197,6.43,8.266,1.134,.107,.14,teal,'read');
 ctr(29.119,7.077,4.19,.166,2.258,3.612,0x272c30,'alum');
 o.panel(p(29.024,2.443),p(29.024,5.937),5.992,8.171,1);
 ctr(29.033,8.269,4.187,.287,.156,.337,0x222729,'read');
 k.rod(p3(p(28.842,4.187),8.269),p3(p(29.047,4.187),8.269),.066,0x35404b,'mirror','round');
 ctr(28.991,5.712,4.19,.193,.231,2.905,0x444847,'read');
 for(let i=0;i<4;i++)ctr(28.882,5.71,3.091+i*.725,.036,.147,.159,0x212725,'rubber');
 table(k,p(23.91,4.199),5,f.a,5,{width:5.196,depth:1.942,swivel:true,chairColor:0x345252,props:.188,color:0xe5d9b9,lamps:false,label:'在多媒体会议室就座'});
 wave(k,f,4.198,3.868,20.68,27.079);
 for(let i=0;i<5;i++){
  const x=21.794+i*1.055;
  ctr(x,5.762,4.193,.388,.012,.181,trim,'alum');
  f.beam(x,5.77,4.214,x+.127,5.977,4.055,.01,trim);
  f.beam(x+.117,5.954,4.07,x+.152,5.982,4.028,.02,0x212a2b);
 }
 for(const u of [2.33,5.83])k.light(p(24.067,u),8.799,18,8.8);
 for(const u of [p(26.301,4.228),p(28.76,4.141)]){
  k.action(u,6.174,()=>state.meeting?'关闭会议演示':'打开会议演示',()=>{
   state.meeting=!state.meeting;o.paint();return state.meeting?'会议屏已切换到书院介绍。':'会议屏已待机。';
  },2.674);
 }
 notice(k,p(23.183,8.375),p(25.027,8.375),6.871,'多媒体会议室',{h:.29,bg:'#25625f'});
}
function terminal(k,o,state){
 // The university confirms self-service terminal 08. The panel below is
 // a simulation with a blank sample; it has no identity or network state.
 const x=-233.227+7*1.124,z=40.913;
 o.panel([x+.288,z-.401],[x-.288,z-.401],6.127,6.629,2);
 const ticket=new T.Group();k.getZone().add(ticket);
 const before=k.zone;k.zone='sscCard';
 const movable=k.bind(ticket,()=>{
  k.box([x,z-.308],5.752,.093,.007,.059,0xf0ede4,'desk');
  k.box([x,z-.308],5.757,.093,.002,.018,teal,'read');
  k.box([x+.031,z-.294],5.757,.016,.002,.011,0xd28237,'read');
 });
 k.zone=before;
 k.box([x,z-.377],5.741,.122,.039,.019,0x131c1e,'rubber');
 k.action([x,40.45],6.287,()=>state.print?'演示卡退回 8 号机':'试用 8 号自助机',()=>{
  state.print=!state.print;o.paint();return state.print?'下方卡槽已送出演示卡。':'演示卡已退回。';
 },2.011);
 k.updaters.push(dt=>{
  const target=state.print?-.116:0;
  if(Math.abs(ticket.position.z-target)<.0001)return;
  ticket.position.z+=Math.sign(target-ticket.position.z)*Math.min(.073*dt,Math.abs(ticket.position.z-target));
  movable.dirty=true;
 });
}
export function students(k){
 const old=k.zone;k.zone='commons';
 const state={slide:0,meeting:false,print:false};
 const o=signs(k,state);
 const f=frame(k,lower.south[4],S());
 foyer(k,f,o,state);meeting(k,f,o,state);terminal(k,o,state);
 const c=f.p(14.22,11.238);
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  if(k.zones.sscGifts)k.zones.sscGifts.visible=Math.hypot(camera.position.x-c[0],camera.position.z-c[1])<23;
  if(k.zones.sscCard)k.zones.sscCard.visible=Math.hypot(camera.position.x+225.36,camera.position.z-40.91)<11;
 });
 k.visitsSSC=[
  ['学生事务中心 · 书院文创',f.p(14.744,8.391),5,f.p(13.443,11.312),6.973],
  ['学生事务中心 · 多媒体会议室',f.p(20.496,5.864),5,f.p(28.224,4.123),6.823]
 ];
 k.zone=old;
}
