// Store@SUSTech. The address is on the second level and the September 2026
// premises notice gives 70 square metres. Fit that area to the corner
// frontage in node67 of the 2022 street photography.
import * as T from 'three';
import {PI,at,shift,yaw,seedRand} from './kit.js';
import {frame} from '../gym/frame.js';
import {notice,plant,monitor,coffee,chair} from './furniture.js';
import {partition,curtain,doorPair,recLight} from './parts.js';
import {gifts,merchantSamples} from './merch.js';
import {tabletop} from './maquette.js';
const W=7.535,back=44.563,end=53.84,lead=0xc56c4b,off=0xe6dfce,coal=0x373937;
const palette=[0x9e3e2b,0x2a605f,0x275381,0xe6c58b,0xb72e34,0x27726d,0x655849];
export function storeFront(k,f){
 const {p,ctr,sign}=f;
 // Bronze aluminium soffit and the pressure channels of the shopfront.
 const top=9.614;
 ctr(-1.334,9.221,49.22,2.942,.796,9.478,0x5c625e,'alum');
 for(let i=0;i<8;i++){
  const l=44.498+i*1.179;
  ctr(-1.339,8.804,l+.587,2.894,.036,1.169,0x808476,'alum');
  ctr(-1.339,8.783,l,2.913,.012,.014,0x343834,'alum');
 }
 ctr(-2.792,9.194,49.207,.054,.769,9.461,0xaba69a,'alum');
 for(const v of [45.929,47.63,49.662]){
  ctr(-.106,6.918,v,.052,3.822,.061,0x7f4936,'alum');
  ctr(-.136,6.918,v,.012,3.826,.011,0xae765d,'alum');
 }
 ctr(-.096,7.452,47.793,.049,.067,3.813,0x864e37,'alum');
 for(let [z,v]of [[back,45.876],[49.704,53.963]]){
  ctr(.006,7.303,(z+v)/2,.17,4.603,v-z,lead,'clay',0,true,true);
  for(let j=1;j<7;j++)ctr(-.082,5+j*.666,(z+v)/2,.021,.011,v-z,0x733428,'clay');
 }
 for(const [z,v]of [[45.876,47.617],[47.617,49.694]]){
  const a=p(0,z),b=p(0,v);
  if(z===45.876){
   doorPair(k,a,b,5,'南方科技大学品牌文化店门',2.814,PI*.506);
   k.wall(a,b,7.813,.081,.177,0x333435,'alum');
   k.panel(a,b,7.89,7.89,top,top,0x98b9bc,'studyGlass');
   k.barrier(a,b,7.814,top-7.814);
  }else curtain(k,a,b,5,top-5,{ratio:0,pitch:1.181,glaze:'studyGlass',sill:.08});
 }
 for(let j=0;j<6;j++){
  ctr(-.106,6.906,48.078+j*.178,.153,3.789,.044,0xbe6244,'clay');
  ctr(-.181,6.906,48.078+j*.178,.009,3.785,.027,0x9e523e,'alum');
 }
 for(let i=0;i<3;i++)ctr(-.106,5.614+i*1.343,51.838,.016,.009,4.209,0x512b22,'clay');
 for(let v of [50.732,52.042])ctr(-.093,6.463,v,.009,2.902,.011,0x52251f,'clay');
 ctr(-.023,5.009,46.769,.291,.016,1.734,0x5e6561,'alum');
 // The sign reads from north to south along the outside wall.
 const a=50.834,b=53.041;
 sign(-.098,a,-.098,b,7.448,.308,'Store@SUSTech','#897d71');
 sign(-.098,a,-.098,b,7.137,.174,'南方科技大学 品牌文化店','#867b70');
 ctr(-.106,7.261,(a+b)/2,.013,.012,b-a,0xe6d8bd,'alum');
 const glyph=(y,z,r)=>f.pt(-.106,y+r*Math.sin(z),50.438+r*Math.cos(z));
 for(let i=0;i<28;i++)k.rod(glyph(7.282,i*PI/14,.295),glyph(7.282,(i+1)*PI/14,.295),.011,0xf2e4d1,'read');
 for(let i=-2;i<=2;i++){
  const u=50.437+i*.046;
  f.beam(-.106,7.239,u,-.106,7.441-.044*Math.abs(i),u+.045,.021,0xf3e3ca,'read');
 }
 ctr(-.108,7.184,50.438,.033,.029,.211,0xf1e2ca,'read');
}
function shelf(k,f,n){
 const {ctr,p}=f;
 for(let j=0;j<n;j++){
  const x=1.112*j;
  ctr(x,6.411,.162,1.109,2.82,.054,0xc8a270,'wood');
  for(let s of [-1,1])ctr(x+s*.544,6.411,.018,.022,2.822,.372,0x96714e,'wood');
  for(let z of [5.192,5.889,6.335,6.972,7.567]){
   ctr(x,z,0,1.092,.029,.355,off,'desk');
   if(z>6.13)ctr(x,z-.023,-.119,1.044,.009,.017,0xf7cd88,'lamp');
  }
  for(let s of [-1,1]){
   ctr(x+s*.268,5.513,0,.533,.543,.315,0xb5764f,'wood');
   ctr(x+s*.268,5.645,-.159,.117,.014,.028,0x646a61,'alum');
  }
  gifts(k,f,x,0,j,palette[(j+1)%7],'SUSTech','storeGifts');
  k.solidBox(p(x,.006),6.404,1.105,2.804,.378,f.a);
 }
}
function checkout(k,f){
 const {p,ctr,sign}=f;
 ctr(5.662,5.457,51.958,.723,.917,2.846,0x996d54,'wood',0,false,true);
 ctr(5.655,5.951,51.957,.811,.099,2.94,0xb69a73,'desk',0,false,true);
 for(let j=0;j<31;j++)ctr(5.288,5.476,50.61+j*.089,.031,.782,.031,0xba916e,'wood');
 monitor(k,p(5.793,51.914),6.01,f.a-PI/2,true);
 const q=frame(k,p(5.423,51.911),f.a+PI/2);
 q.ctr(0,6.167,0,.051,.35,.059,0x46474a,'steel');
 q.ctr(0,6.34,0,.313,.215,.044,coal,'desk');
 q.ctr(0,6.34,-.026,.292,.188,.009,0x345652,'line');
 q.sign(.134,-.032,-.134,-.032,6.366,.062,'欢迎光临','#fcf3c5');
 q.sign(.117,-.032,-.118,-.032,6.294,.04,'SUSTech','#e4e9d2');
 const {mug,penStand}=merchantSamples(k);
 mug(k,q,.679,-.006,6.012,palette[1]);penStand(k,q,.949,-.004,6.012,palette[0]);
 for(let i=0;i<6;i++)ctr(5.622,6.014+i*.038,50.921,.321,.037,.295,i%2?off:0x8b7358,'read',i*.021);
 k.shadow(p(5.649,51.967),5,1.581,3.638,f.a);
 k.action(p(5.198,51.88),6.214,'查看柜台的文创清单',()=> '本次陈列有手提袋、文具、杯子和南科大中心分层模型。靠近模型底座可以试着把楼层展开。',1.731);
}
export function storeInterior(k,f,n){
 const {p,ctr,sign}=f;
 const old=k.zone;
 k.zone='store';
 partition(k,p(.071,back),p(W,back),5,4.609,0xe2d8c6);
 partition(k,p(W,back),p(W,end),5,4.613,0xdad8d0);
 ctr(3.784,8.827,49.132,7.346,.125,9.051,0xefe8d8,'read');
 for(let x of [1.188,3.698,6.013]){
  ctr(x,8.682,49.106,.059,.101,8.751,0x37302a,'alum');
  for(let j=0;j<5;j++){
   const z=45.889+j*1.653;
   k.cyl(p(x,z),8.559,.08,.207,0x474544,'alum');
   k.cyl(p(x,z),8.441,.064,.027,0xffefdf,'lamp');
   k.light(p(x,z),8.369,6.232,4.52,0xffe9bc);
  }
 }
 for(let i=0;i<18;i++){
  const z=44.971+.488*i;
  ctr(3.816,5.007,z,7.167,.01,.478,i%3===1?0xc9ac8e:0xb99b7c,'veneer');
 }
 shelf(k,frame(k,p(6.661,44.928),f.a+PI),6);
 shelf(k,frame(k,p(7.146,49.56),f.a+PI/2),4);
 shelf(k,frame(k,p(1.05,53.451),f.a),5);
 const q=frame(k,p(3.484,47.966),f.a+PI);
 q.ctr(0,5.47,0,3.173,.919,.827,0xaf8660,'wood',0,false,true);
 q.ctr(0,5.96,0,3.333,.075,.895,0xe7cd9f,'desk',0,false,true);
 k.shadow(q.p(0,0),5.013,4.106,1.692,q.a);
 const {mug,notebook,tote}=merchantSamples(k);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.557;
  mug(k,q,x,-.057,6.002,palette[i]);
  mug(k,q,x+.18,-.056,6.002,0xe1cfb4);
  for(let j=0;j<3;j++)notebook(k,q,x-.125+j*.056,.199,6.002,palette[(i+j)%7],i+j);
 }
 tote(k,q,1.309,.084,6.003,palette[2],'SUSTech');
 tote(k,q,-1.332,.079,6.003,palette[1],'SUSTech');
 q.sign(1.237,-.417,-1.238,-.417,5.701,.272,'南方科技大学','#f2e4cf');
 tabletop(k,f,2.931,50.813,5.014,116,'文创建筑模型',true);
 checkout(k,f);
 plant(k,p(.726,52.421),5,1.496);
 f.spawn('南科大中心 · 品牌文化店',1.316,46.31,5,4.947,49.829,6.311);
 f.spawn('南科大中心 · 文创模型',2.982,52.432,5,2.906,50.759,5.961);
 k.updaters.push((dt,t,camera)=>{
  if(!camera||k.group.userData.lockLOD)return;
  const pos=p(3.82,49.178);
  const d=Math.hypot(camera.position.x-pos[0],camera.position.z-pos[1]);
  k.zones.store.visible=d<42;
  if(k.zones.storeGifts)k.zones.storeGifts.visible=d<22.7;
 });
 k.zone=old;
}
