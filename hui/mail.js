import {signal as air} from '../src/base.js';
import * as T from 'three';
import {PI,TAU,at,yaw,distance,edgeLoop,seedRand} from '../center/kit.js';
import {frame,texture} from '../gym/frame.js';
import {plant,chair} from '../center/furniture.js';
import {sheet,ivory} from './finishes.js';
import {windowBay,condenser} from './exterior.js';
import {stripe,arrow} from './street.js';
import {route} from './body.js';
import {packageBox} from '../lakeside/appliances.js';
const pale=0xe9e9e4,grey=0x9a9ea3;
function roomTrim(q,x,y,t,j,i){
 const {k}=q,id=String((j+1)*100+[1,10,22][t]+i);
 print(q,id,x-.714,y+1.89,-1.871,.276,.152);
 for(let v of [.06,.133,.207])q.ctr(x,y+2.205+v,-1.859,.929,.022,.026,0x55605f,'trim');
 q.ctr(x+.346,y+1.022,-1.85,.071,.181,.025,0x4d5253,'trim');
 if(!j&&((i+t)%4===1||t===2&&(i===2||i===4))){
  const a=frame(k,q.p(x,-1.86),q.a);
  const p=(u,v)=>a.pt(u,y+1.576+v,0);
  if(k.mailMarks.spring)k.face([p(-.273,0),p(0,-.273),p(.273,0),p(0,.273)],0xffffff,'mailPrint',k.mailMarks.spring);
 }
 if(j||i%4!==0)return;
 q.ctr(x+1.208,y+1.721,-1.997,.336,.127,.039,0x97665f,'trim');
 print(q,'notice',x+1.208,y+1.721,-1.973,.315,.121);
}
// Steel gate at the first bay of the mail-room wing, panorama 480.
function sideGate(q,x,b){
 const {k}=q;
 const z=-1.837;
 q.ctr(x,b+2.571,z+.196,2.531,.083,.483,0x87918b,'trim');
 q.ctr(x-.82,b+1.276,z+.061,.359,.263,.022,0xe7ecec,'trim');
 q.ctr(x-.82,b+1.321,z+.076,.278,.036,.011,0x58747b,'trim');
 for(let j=0;j<3;j++)q.ctr(x-.84,b+1.268-.034*j,z+.076,.194+j*.034,.014,.011,0x657570,'trim');
 q.ctr(x,b+1.262,z-.107,2.484,2.525,.089,0x303940,'trim');
 for(let s of [-1,1]){
  const u=x+s*.609;
  q.ctr(u,b+1.181,z-.026,1.175,.523,.062,0x949f9e,'trim');
  q.ctr(u,b+.941,z+.012,1.175,.036,.068,0xadb3af,'trim');
  q.ctr(u,b+2.194,z+.012,1.175,.043,.068,0xa8afab,'trim');
  for(let v of [-1,1])q.ctr(u+v*.569,b+1.113,z,.044,2.191,.078,0x7e8f8e,'trim');
  for(let j=1;j<12;j++)q.ctr(u+(j-6)*.094,b+1.093,z-.017,.017,2.154,.029,0x859896,'trim');
  q.ctr(x+.074*s,b+1.175,z+.057,.023,.287,.048,0xb6bdbb,'trim');
 }
 for(let i=0;i<3;i++)q.ctr(x,b+2.282+i*.075,z-.027,2.361,.024,.059,0x798785,'trim');
 q.ctr(x-.609,b+1.66,z+.047,.43,.232,.011,0x41676e,'trim');
 q.sign(x-.801,z+.059,x-.417,z+.059,b+1.66,.084,'随手关门');
 q.ctr(x+1.829,b+1.559,z-.092,.674,.329,.038,0x404e57,'trim');
 q.sign(x+1.562,z-.058,x+2.116,z-.058,b+1.629,.085,'慧园 7 栋','#ebebe1');
 q.sign(x+1.541,z-.058,x+2.093,z-.058,b+1.507,.054,'WISDOM PARK','#cbced0');
 const u=x+1.989,v=-1.621;
 q.ctr(u,b+.151,v,1.159,.305,.457,0x936349,'wood',0,false,true);
 q.ctr(u,b+.307,v,1.03,.029,.409,0x574332,'render');
 for(let j=0;j<17;j++){
  const a=j*2.399,d=(j*.984%1)-.5,w=u+.833*d,l=v+.12*Math.cos(a);
  const y=b+.498+.156*Math.sin(j*3.751);
  q.beam(w,b+.306,l,w+.059*Math.sin(a),y,l+.076*Math.cos(a),.008,0x567239,'trim');
  k.primitive('globe',q.p(w,l),y,.114,.122,.107,j%5===0?0xc95636:0x5d8334,'trim');
 }
}
// Kiosk, standing guide and leaflet rack on the north return.
function floorGuide(q,x,b){
 const {k}=q,off=-1.656;
 q.ctr(x,b+.68,off,.552,1.36,.381,0xe4e6e0,'trim',0,true,true);
 q.ctr(x,b+.067,off,.607,.121,.436,0x626c70,'trim');
 q.ctr(x,b+1.558,off-.056,.608,.554,.279,0xd6dcd7,'trim');
 q.ctr(x,b+1.564,off+.089,.522,.367,.024,0x344045,'trim');
 print(q,'map',x,b+1.566,off+.111,.488,.325);
 q.ctr(x,b+1.202,off+.189,.159,.039,.046,0x2c3a38,'trim');
 q.ctr(x,b+1.207,off+.219,.093,.009,.013,0x5bae82,'trim');
 q.ctr(x,b+.921,off+.191,.361,.017,.024,0x3e4342,'trim');
 q.ctr(x-.641,b+.873,off-.062,.638,1.71,.031,0xcbcfc9,'trim');
 print(q,'stand',x-.641,b+.873,off-.041,.612,1.681);
 for(let s of [-1,1]){
  q.ctr(x-.641+.181*s,b+.036,off-.044,.013,.069,.387,0x4e585a,'trim');
  q.ctr(x+.619+s*.259,b+.55,off,.025,1.086,.248,0xa5a9a5,'trim');
 }
 for(let j=0;j<3;j++){
  const t=b+.148+j*.34;
  q.ctr(x+.621,t,off,.549,.039,.263,0x899191,'trim');
  for(let i=0;i<2;i++)q.ctr(x+.497+i*.244,t+.138,off+.022,.184,.241,.079,[0xf1e6de,0x687fa1,0xbc5851,0xe8e5d7,0x6b9184,0xdfb368][j*2+i],'trim');
  q.ctr(x+.62,t+.106,off+.126,.537,.026,.025,0xbcbfba,'trim');
 }
 k.solidBox(q.p(x-.034,off-.024),b+.521,1.821,1.053,.343,q.a);
}
// Yellow hatch by the iron gate, plus the bay to its left (pano 480).
function bayPaint(q,b){
 const gold=0xe2b04d;
 function stroke(x,z,X,Z,w=.106){
  stripe(q,x,z,X,Z,b,w,gold);
 }
 const a=1.131,d=3.169,z=.355,Z=2.44;
 stroke(a,z,d,z);stroke(a,z,a,Z);stroke(a,Z,d,Z);stroke(d,z,d,Z);
 stroke(a,z,d,Z,.127);stroke(a,Z,d,z,.127);
 const u=-1.324,v=.538,w=5.226;
 stroke(u,v,a,z);stroke(u,v,u,w);stroke(a,Z,a,w);stroke(u,w,a,w);
 for(let i=0;i<4;i++)print(q,'staff'+i,(u+a)/2,b+.011,1.587+i*.846,.622,.668,true);
}
function officeBay(q,x,y,grille){
 const {k}=q,m=y+1.678,w=1.422,h=1.522;
 // The room-depth shader needs each pane's own local axes. Batch these
 // windows with the other exterior panes so they retain instance transforms.
 const old=k.zone;k.zone='fenestra';
 sheet(q,x,m,-1.977,w,h,'office',grille?0x9caaa8:0x7a9299);
 k.zone='sashes';
 k.primitive('sash2',q.p(x,-1.923),m,w,h,1,0x7d8785,'trim',q.a);
 if(grille)sheet(q,x,m,-1.86,w-.026,h-.043,'fence',0xbfcac7);
 k.zone=old;
 q.ctr(x,y+.885,-1.917,w+.094,.064,.211,0xbbc0bf,'trim');
}
// Flower troughs under the barred windows of the stair wing (pano 478).
function windowRow(f,q){
 const {k,b,street}=f,B=street+.018;
 const r=seedRand(451169);
 for(const x of [6.252,8.04,9.836,13.361,15.149,16.943,28.112,29.91,31.636]){
  const z=.481;
  q.ctr(x,B+.16,z,1.693,.308,.514,0xa36f52,'wood',0,true,true);
  q.ctr(x,B+.316,z,1.717,.043,.539,0x804c36,'wood');
  q.ctr(x,B+.34,z,1.635,.015,.443,0x584634,'render');
  for(let s of [-1,1])q.ctr(x+s*.632,B+.162,z,.047,.316,.535,0x80573c,'wood');
  for(let j=-1;j<2;j++){
   const u=x+.549*j,h=.39+.151*r();
   k.primitive('globe',q.p(u,z),B+.426,.624,h*.672,.486,0x314c2a,'leaf',q.a);
   k.primitive('thicket',q.p(u,z),B+.493,.782,h,.683,j?0x59803d:0x678d42,'shrub',q.a+.149*r());
   for(let i=0;i<5;i++){
    const a=(r()-.5)*.498,v=(r()-.5)*.355;
    const y=B+.428+h*(.514-.305*Math.hypot(a,v));
    k.primitive('globe',q.p(u+a,z+v),y,.077,.066,.072,r()<.67?0xc74231:0xec7661,'leaf');
   }
  }
 }
 const x=26.443;
 q.beam(x,b+.037,-1.824,x,b+2.777,-1.824,.055,0xbc4034,'trim','round');
 for(let h of [.606,1.937])q.ctr(x,b+h,-1.86,.154,.046,.187,0xadbbb9,'trim');
 q.ctr(x-.433,b+1.193,-1.882,.604,.812,.213,0xc4c8c4,'trim');
 q.ctr(x-.433,b+1.193,-1.761,.526,.743,.041,0x364240,'pane');
 q.ctr(x-.433,b+1.193,-1.732,.433,.187,.034,0xbb3c34,'trim');
 q.sign(x-.614,-1.71,x-.256,-1.71,b+1.194,.089,'消火栓');
}
// Horizontal stencil and corner ticks on the short loading space by No.104.
// Existing No.7 drive, from the direction arrow to the loading bay.
// Preserve the curved curb, vehicle positions and the clear path into 104.
function approach(q,b){
 const paint=0xe4e4d9;
 const turn=frame(q.k,q.p(.572,8.695),q.a+.829);
 arrow(turn,0,0,b,-1,.83);
 stripe(q,-3.679,10.355,2.514,5.692,b,.106,paint,3.312);
 stripe(q,3.477,5.416,7.122,5.509,b,.102,paint,3.336);
 stripe(q,8.116,5.776,12.218,6.443,b,.099,paint,3.319);
 stripe(q,3.554,3.608,25.97,3.608,b,.106,paint,3.37);
}
function mailBay(q,b){
 const gold=0xe0b65a;
 for(let x of [11.188,17.167]){
  const s=x<14?1:-1;
  stripe(q,x,.446,x,3.144,b,.116,gold);
  stripe(q,x,3.144,x+s*.973,3.144,b,.117,gold);
 }
 for(let i=0;i<4;i++)print(q,'staff'+i,12.742+.938*i,b+.011,1.548,.653,.669,true);
 const x=14.143;
 q.k.slab(q.q([[x-.223,2.374],[x+.223,2.374],[x,2.697]]),b+.008,0,gold,'roadmark',[],{cast:false,collision:false});
}
// The blue collection box and wheeled bins sit back from the gate (pano 480).
function sidePad(q,L,b){
 const {k}=q;
 k.zone='gallery';
 q.deck(L-4.973,-.001,L-.753,1.061,b,0xb4b9b7,'cleanTile',.262,[],{cast:false});
 const u=L-4.122;
 q.ctr(u,b+.744,.478,1.296,1.493,.804,0x396794,'trim',0,true,true);
 q.ctr(u,b+1.496,.478,1.326,.103,.842,0x527ca0,'trim');
 q.ctr(u,b+1.173,.888,.821,.217,.039,0x334860,'trim');
 q.ctr(u,b+1.283,.919,.884,.057,.162,0x7e97a3,'trim');
 q.ctr(u,b+.682,.885,.928,.523,.018,0x66849e,'trim');
 q.ctr(u,b+.697,.898,.181,.213,.014,0xb8c7cc,'trim');
 for(let i=0;i<3;i++){
  const x=L-2.983+i*.742,z=.453+.085*Math.sin(i*4.82);
  q.ctr(x,b+.556,z,.619,.881,.688,i===2?0x323c42:0x414848,'trim',0,true,true);
  q.ctr(x,b+1.012,z,.661,.092,.717,0x313938,'trim');
  q.ctr(x,b+.938,z+.355,.212,.044,.056,0x848e8d,'trim');
  for(let s of [-1,1])q.beam(x+.251*s,b+.105,z-.248,x+.308*s,b+.105,z-.248,.105,0x293030,'rubber','round');
 }
 // The bundle turns towards the rain cover over the gate.
 for(let i=0;i<2;i++){
  const h=b+3.013+i*.05;
  q.beam(L-4.399,h,.054,L-.527,h,.054,.018,0x808d87,'trim');
  q.beam(L-.527,h,.054,L-.268,h-.237,.054,.018,0x808d87,'trim');
  q.beam(L-.268,h-.237,.054,L-.261,h-.576,.054,.018,0x808d87,'trim');
 }
 for(let i=0;i<3;i++)q.ctr(L-3.819+i*1.451,b+3.036,.046,.039,.145,.082,0x6c7979,'trim');
}
function groundDetails(f,q,t,L){
 const {k,b}=f;
 k.zone='gallery';
 if(t===0){serviceBays(q,L/2,b);bayPaint(q,f.street+.018);mailBay(q,f.street+.018);approach(q,f.street+.018);}
 if(t===1)windowRow(f,q);
 if(t===2)floorGuide(q,L*2.987/9,b);
 // Trunking under the leading edge of the slab and an occasional riser.
 q.ctr(L/2,b+2.805,-.192,L,.061,.161,0xa4aeab,'trim');
 q.ctr(L/2,b+2.723,-.167,L,.022,.033,0x909995,'trim');
 for(let i=0;i<L-1.3;i+=2.656)q.ctr(i+.562,b+2.76,-.186,.029,.136,.177,0x78807b,'trim');
 for(let u of (t===1?[3.615,33.227]:[7.309,25.182])){
  q.beam(u,b,-1.866,u,b+2.782,-1.866,.04,0xb0b7b4,'trim','round');
  for(let h of [.334,1.886,2.712])q.ctr(u,b+h,-1.888,.111,.069,.153,0xa1a4a0,'trim');
 }
}
// Small signs share one texture. Retain the existing post office
// room number. Other door plates follow the model's order around the court.
function mailStationery(k){
 const marks=k.mailMarks={};
 const map=texture(1536,1024,(c,W,H)=>{
  const ink='#294850',sheet='#efede6';
  function card(id,x,y,w,h,C){
   marks[id]=[[x+2,y+h-2],[x+w-2,y+h-2],[x+w-2,y+2],[x+2,y+2]].map(([a,b])=>[a/W,1-b/H]);
   c.setTransform(1,0,0,1,x,y);box(0,0,w,h,C);
  }
  function box(x,y,w,h,C){c.fillStyle=C;c.fillRect(x,y,w,h)}
  function label(x,y,f,t,C=sheet,width=240){
   c.fillStyle=C;c.textAlign='center';c.textBaseline='middle';
   c.font='600 '+f+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
   c.fillText(t,x,y,width);
  }
  for(let j=0;j<7;j++)for(let n=1;n<31;n++){
   const index=j*32+n-1,s=String(100*(j+1)+n);
   card(s,index%16*96,Math.floor(index/16)*48,96,48,'#32645e');
   box(5,5,85,1.4,'#e3e5d9');label(48,26,30,s);
  }
  card('map',0,672,344,216,'#284a60');
  box(2,36,340,151,'#e4ebe4');label(169,20,18,'慧园 7 栋    楼层导览');
  box(37,58,29,110,'#6c939e');box(66,58,99,24,'#749e9a');
  box(66,142,93,26,'#649086');box(78,91,49,36,'#abc492');
  box(98,142,28,26,'#cf6c43');box(37,96,29,24,'#dcb057');
  for(let [j,C]of ['#cf6c43','#dcb057','#abc492'].entries()){
   box(197,72+j*32,14,14,C);label(256,78+j*32,17,['收发室','楼梯间','庭院'][j],ink);
  }
  label(169,200,11,'WISDOM PARK    •    07');
  card('stand',348,672,142,350,'#e3e6e3');
  box(5,7,132,46,'#30636d');label(71,30,19,'服务指引');
  for(let i=0;i<5;i++){
   const y=78+i*49;
   box(18,y,106,20,'#b14e41');label(71,y+11,13,['收发室','邮件接收','取件登记','校内投递','楼层导览'][i]);
   box(29,y+25,85,2,'#627679');box(34,y+30,75,2,'#747b7a');
  }
  label(71,332,13,'SUSTech','#315a61');
  card('spring',494,672,176,176,'#aa2d27');
  c.translate(88,88);c.rotate(-PI/4);label(0,0,91,'福','#381b17');
  card('notice',496,852,173,84,'#ad433a');label(86,42,25,'禁止吸烟');
  card('label',675,672,165,116,'#efeee6');
  for(let i=0;i<34;i++)box(12+i*4,68,i%5===0?3:i%2===0?2:1,31,'#273334');
  box(11,13,143,23,'#37544e');label(82,26,16,'SUSTech');
  box(16,44,77,5,'#454c4a');box(16,54,109,5,'#515855');
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
   const id='ABC'[i]+(j+1);
   card(id,846+i*81,672+j*38,78,36,['#33686b','#42668b','#9d6647'][i]);
   label(39,18,24,id);
  }
  card('register',1090,672,161,236,'#ecebe1');
  box(9,8,142,23,'#3f6564');label(80,21,14,'邮件签收登记');
  for(let i=0;i<12;i++)box(9,47+i*15,142,1.1,'#707d7d');
  for(let x of [9,44,113,150])box(x,47,1,166,'#6e7876');
  for(let i=0;i<4;i++){
   card('staff'+i,680+i*96,916,90,90,'transparent');
   label(45,46,73,'公务专用'[i],'#dda54a');
  }
  card('workstation',1256,672,279,171,'#375761');
  label(138,17,13,'慧园收发室');box(5,31,268,130,'#dadfdf');box(5,31,63,130,'#52716d');
  for(let j=0;j<5;j++){
   const y=48+j*23;
   box(15,y,39,4,'#bfd7d1');box(81,y,31+j*7,4,'#546e6f');
   box(159,y,30,4,'#657678');box(219,y-3,37,10,j===1?'#dc9863':'#7eab8c');
  }
 });
 k.mm.mailPrint=new T.MeshStandardMaterial({map,alphaTest:.27,roughness:.616,metalness:.063,emissiveMap:map,emissive:0xedf3eb,emissiveIntensity:.26});
}
function print(q,id,x,y,z,w,h,flat=false){
 const a=w/2,b=h/2;
 const P=(u,v)=>flat?q.pt(x+u,y,z-v):q.pt(x+u,y+v,z);
 const uv=q.k.mailMarks[id];
 if(uv)q.k.face([P(-a,-b),P(a,-b),P(a,b),P(-a,b)],0xffffff,'mailPrint',uv);
}
function postDesk(q,x,b){
 const {k}=q;
 // Small items face the seated clerk. The signing clipboard and pen
 // rest at the visitor's side, clear of the carryable parcel.
 const screen=frame(k,q.p(x-.62,-4.522),q.a+PI);
 print(screen,'workstation',0,b+1.288,0,.592,.33);
 q.ctr(x-.62,b+.932,-4.477,.252,.022,.171,0x454c50,'trim');
 for(let i=0;i<9;i++)q.ctr(x-.844+.031*i,b+1.386,-4.441,.012,.037,.012,0x282f34,'trim');
 q.ctr(x-.62,b+.941,-4.678,.475,.041,.152,0x313639,'trim');
 for(let i=0;i<15;i++)for(let j=0;j<4;j++){
  const u=x-.62+(i-7)*.03;
  q.ctr(u,b+.966,-4.627-j*.032,.027,.012,.027,i%7?0x565e61:0x424745,'trim');
 }
 k.primitive('globe',q.p(x-.964,-4.669),b+.943,.073,.047,.117,0x2d3337,'trim',q.a);
 q.ctr(x+.189,b+.928,-4.183,.269,.017,.379,0x2e5667,'trim');
 q.ctr(x+.189,b+.938,-4.177,.241,.009,.346,0xede8dc,'trim');
 print(q,'register',x+.189,b+.944,-4.177,.24,.343,true);
 q.ctr(x+.19,b+.948,-4.355,.111,.021,.037,0x8f9392,'trim');
 q.beam(x+.373,b+.93,-4.256,x+.422,b+.93,-4.036,.009,0x354e79,'trim');
 q.beam(x+.374,b+.93,-4.262,x+.378,b+.93,-4.238,.011,0xb3bbbe,'trim');
 // Label printer beside the three low packets.
 q.ctr(x-1.149,b+1.01,-4.472,.228,.184,.262,0xb7c0c2,'trim');
 q.ctr(x-1.149,b+1.067,-4.475,.236,.093,.253,0x555e63,'trim');
 q.ctr(x-1.149,b+1.115,-4.461,.169,.018,.023,0x30363a,'trim');
 q.ctr(x-1.149,b+1.16,-4.462,.141,.091,.009,0xdedfd8,'trim');
 q.ctr(x-1.149,b+1.142,-4.456,.107,.017,.007,0x374246,'trim');
}
function carton(q,x,z,y,w=.568,d=.412,h=.235){
 const {k}=q;
 q.ctr(x,y+h/2,z,w,h,d,k.blend(0xba8c56,.276),'render');
 q.ctr(x,y+h/2,z,w*.096,h+.004,d+.004,0xb4a073,'trim');
 const wide=Math.min(.156,w*.352);
 print(q,'label',x+w*.218,y+h+.003,z+.041,wide,.683*wide,true);
 if(Math.sin(x*381.51+y*57.32)<.443)print(q,'label',x-w*.205,y+h*.544,z+d*.5+.004,wide,.689*wide);
 q.ctr(x,y+h+.004,z,.006,.006,d*.938,0x7d633e,'trim');
}
function rack(q,x,z,y,width=3,levels=5,id='A'){
 const {k}=q;
 k.solidBox(q.p(x,z),y+1.094,width,2.188,.521,q.a);
 for(let t of [-1,1])for(let s of [-1,1])q.ctr(x+t*(width/2-.036),y+1.067,z+s*.244,.052,2.134,.041,0x506e74,'trim');
 for(let i=0;i<levels;i++){
  q.ctr(x,y+.123+i*.413,z,width,.063,.547,0xa9b0a7,'trim');
  print(q,id+(i+1),x-width*.5+.155,y+.124+i*.413,z+.278,.116,.052);
  const count=Math.floor(width/.584);
  for(let j=0;j<count;j++)if(k.rand()>.162)carton(q,x+width*((j+.5)/count-.5),z,y+.153+i*.413,.39+k.rand()*.151,.39,.143+k.rand()*.213);
 }
}
// Narrow service doors flanking the mail room. The main 104 remains openable.
function serviceBays(q,x,b){
 for(let s of [-1,1]){
  const u=x+s*4.443;
  q.ctr(u,b+1.254,-1.943,.992,2.509,.103,0x536664,'trim');
  q.ctr(u,b+1.03,-1.886,.851,2.062,.039,s<0?0xb7b7a4:0xaaa99a,'render');
  q.ctr(u,b+2.296,-1.889,.828,.331,.044,0x435250,'pane');
  for(let j=0;j<4;j++)q.ctr(u,b+2.153+j*.081,-1.841,.838,.021,.031,0x657573,'trim');
  q.ctr(u+.287,b+.998,-1.847,.047,.148,.047,0x4e5858,'trim');
  q.ctr(u+.239,b+1.013,-1.81,.126,.032,.042,0x788482,'trim');
  q.ctr(u-.632,b+1.793,-1.987,.226,.151,.071,0x587765,'trim');
  for(let j=0;j<3;j++)q.ctr(u-.632,b+1.769+j*.026,-1.948,.161-.026*j,.009,.013,0xc1d4c4,'trim');
  q.ctr(u-1.353,b+1.822,-1.976,.327,.114,.064,0xa54437,'trim');
  print(q,'notice',u-1.353,b+1.82,-1.94,.305,.109);
 }
 for(let i=0;i<3;i++){
  const y=b+.155+.311*i;
  q.ctr(x+5.877,y,-1.552,.639,.298,.544,i%2?0xb38853:0xb59765,'render');
  q.ctr(x+5.877,y,-1.552,.083,.304,.556,0x958157,'trim');
  print(q,'label',x+6.039,y+.019,-1.27,.147,.102);
 }
 q.k.solidBox(q.p(x+5.877,-1.552),b+.461,.639,.927,.544,q.a);
 for(let s of [-1,1]){
  const u=x+5.872+.601*s,z=-1.505;
  q.ctr(u,b+.303,z,.466,.606,.559,s>0?0x33609e:0x6696b7,'trim',0,false,true);
  q.ctr(u,b+.623,z,.491,.046,.593,s>0?0x4a78ac:0x80b0cd,'trim');
  q.ctr(u,b+.506,z+.281,.143,.051,.014,0x324f59,'trim');
 }
}
function post(f,q,x){
 const {k,b,h}=f,w=3.673;
 k.zone='mail';
 const Y=b+h-.184;
 q.wall(x-w,-2,x-1.033,-2,b,Y,.151,pale,'render');
 q.wall(x+1.12,-2,x+w,-2,b,Y,.151,pale,'render');
 q.wall(x-1.035,-2,x+1.122,-2,b+2.38,Y,.153,pale,'render');
 q.gate(x-1.028,-2,x+1.12,-2,b,2.39,{sill:0,pitch:.67,doors:{doorH:2.323,width:1.429,label:'收发室玻璃门'}});
 for(let u of [-w,w])q.wall(x+u,-2,x+u,-7.392,b,Y,.147,ivory,'render');
 q.wall(x-w,-7.359,x+w,-7.359,b,Y,.151,0xe1e1da,'render');
 for(let s of [-1,1])q.ctr(x+s*2.375,b+.434,-1.914,2.513,.865,.037,grey,'render');
 q.ctr(x,b+.007,-1.423,1.866,.014,.866,0x414a48,'textile');
 for(let j=-4;j<=4;j++)q.ctr(x,b+.017,-1.423+j*.087,1.8,.005,.018,0x525957,'trim');
 q.ctr(x,b+2.628,-1.885,1.816,.415,.062,0x5f887a,'trim');
 q.sign(x-.819,-1.845,x+.819,-1.845,b+2.681,.212,'慧园收发室');
 q.sign(x-.847,-1.845,x+.847,-1.845,b+2.518,.091,'Huiyuan Mail Room');
 q.ctr(x-1.336,b+1.61,-1.88,.326,.171,.056,0x497164,'trim');
 q.sign(x-1.481,-1.848,x-1.187,-1.848,b+1.603,.147,'104');
 for(let i=0;i<5;i++)carton(q,x-1.536-i*.011,-1.541,b+i*.247,.689,.511,.242);
 q.ctr(x+2.292,b+.167,-1.557,.822,.334,.573,0x73a3c4,'trim',0,false,true);
 q.ctr(x+2.292,b+.343,-1.557,.856,.053,.591,0x8bc0d5,'trim');
 for(let s of [-1,1])q.ctr(x+2.292+.312*s,b+.311,-1.257,.114,.066,.021,0x446777,'trim');
 carton(q,x+1.478,-1.444,b,.624,.617,.486);
 k.solidBox(q.p(x+1.478,-1.444),b+.246,.631,.492,.629,q.a);
 k.solidBox(q.p(x-1.576,-1.539),b+.629,.704,1.258,.511,q.a);
 for(let i=0;i<2;i++)rack(q,x+(i-.5)*3.471,-6.942,b,3.252,5,i?'B':'A');
 const side=frame(k,q.p(x+w-.37,-4.87),q.a-PI/2);
 rack(side,0,0,b,3.183,5,'C');
 q.ctr(x,b+.432,-4.38,4.191,.858,.721,0xc8d3d1,'desk',0,false,true);
 q.ctr(x,b+.884,-4.38,4.272,.069,.836,0xc6a67b,'wood');
 q.ctr(x,b+.456,-3.997,4.121,.288,.044,0x2b6055,'trim');
 q.sign(x-1.799,-3.964,x+1.799,-3.964,b+.45,.222,'邮件接收    取件登记    校内投递');
 postDesk(q,x,b);
 packageBox(q,x+1.06,-4.336,b+.927);
 for(let i=0;i<3;i++)carton(q,x-1.686,-4.335,b+.915+i*.141,.591,.42,.141);
 q.ctr(x-.62,b+1.283,-4.48,.637,.374,.069,0x3b4644,'trim');
 q.ctr(x-.62,b+1.032,-4.48,.118,.323,.093,0x404545,'trim');
 plant(k,q.p(x-3.002,-2.689),b,1.379);
 chair(k,q.p(x-.38,-5.476),b,q.a+PI,{col:0x404b4b,label:'在收发室坐下'});
 for(let i of [-1,1])for(let j of [-1,1]){
  q.ctr(x+1.55*i,Y-.112,-4.72+j*1.181,1.234,.061,.244,0xe8edce,'lamp');
  k.light(q.p(x+1.558*i,-4.72+j*1.181),Y-.23,16.3,6.64,0xffefce);
 }
 k.action(q.p(x+.259,-3.944),b+1.059,'查看收发指引',()=> '邮件由慧园 7 栋 104 收发室转交。模拟包裹可以拿起，随后放到台面上。');
 q.spawn('慧园 7 栋 · 收发室',x-.045,-2.921,b,x-1.078,-6.722,b+1.33);
 route(q,'收发室到柜台',[x,1.333,f.street+.047],[[x,-1.032],[x,-3.42]],b);
}
function stairs(f,q,c){
 const {k,b,h,n,top}=f,x=c-.859,X=c+.859,d0=-2.045,d1=-5.042,d2=-6.663;
 k.zone='stairs';
 for(let s of [-1,1])q.wall(c+s*1.862,d2-.076,c+s*1.862,d0,b,top,.167,0xd5d5ce,'render');
 q.wall(c-1.86,d2-.138,c+1.86,d2-.138,b,top,.165,0xd5d5ce,'render');
 const path=[];
 for(let j=0;j<n-1;j++){
  if(j)path.push([x,-1.163]);
  path.push([x,d1-.731],[X,d1-.731],[X,-1.149]);
  let y=b+j*h,Y=y+h*.5;
  q.deck(c-1.821,d2-.042,c+1.821,d1+.009,Y,0xbfc1b9,'slabs',.172,[],{cast:false});
  for(let u=0;u<2;u++){
   const z=u?d1:d0,Z=u?d0:d1,cy=u?Y:y,cx=u?X:x;
   q.stairs(cx,z,cx,Z,1.669,cy,cy+h/2,{count:10,edge:false,stairsMat:'render',stone:0xc5c7c1,depth:.164});
   q.rail(cx+(u?-1:1)*.771,z,cx+(u?-1:1)*.771,Z,cy,1.119,{dense:false,dy:h/2});
  }
  q.ctr(c,Y+1.472,d2-.022,1.374,.436,.057,0x455c55,'trim');
  q.sign(c-.66,d2+.013,c+.66,d2+.013,Y+1.48,.316,(j+1)+'F  ↑  '+(j+2)+'F');
  q.ctr(c,Y+1.792,d2+.177,1.04,.038,.177,0xffe9c5,'lamp');
  k.light(q.p(c,d2+.352),Y+1.733,12,6.1,0xffeccd);
 }
 q.rail(c-1.822,d0-.041,c-.029,d0-.041,top-h,1.11,{dense:false});
 route(q,'慧园7栋 · 从庭院登顶',[x,-1.177,b],path,b+(n-1)*h);
 route(q,'慧园7栋 · 外廊步下',[X,-1.164,b+(n-1)*h],[...path.slice(0,-1).reverse(),[x,-1.177]],b);
}
function arcRun(p,q,r,d=2.4){
 const v=at(p,q,1-d/distance(p,q)),w=at(q,r,d/distance(q,r));
 return Array.from({length:10},(_,i)=>{
  const t=i/9;return at(at(v,q,t),at(q,w,t),t);
 });
}
// Balconies of Wisdom Park 7 (June 2021, 477–479). Each piece hangs
// from its own shoulder line. Reuse the draped meshes over all floors.
function weathering(k){
 const map=texture(768,192,(c,w,h)=>{
  const r=seedRand(700475);
  c.fillStyle='#f5f5f3';c.fillRect(0,0,w,h);
  const fade=c.createLinearGradient(0,0,0,h);
  fade.addColorStop(0,'#585b4c32');fade.addColorStop(.16,'#88847e0b');fade.addColorStop(.81,'#919a9003');fade.addColorStop(1,'#867d700e');
  c.fillStyle=fade;c.fillRect(0,0,w,h);
  for(let j=0;j<197;j++){
   const x=Math.floor(w*r()),wide=.46+3.71*r(),high=(.112+r()**3*.789)*h;
   const shade=c.createLinearGradient(x,0,x,high);
   shade.addColorStop(0,'#4854551b');shade.addColorStop(.4,'#60645111');shade.addColorStop(1,'#333c2600');
   c.fillStyle=shade;c.fillRect(x,0,wide,high);
  }
  const p=c.getImageData(0,0,w,h);
  for(let i=0;i<p.data.length;i+=4){
   const k=(r()-.5)*16;
   for(let j=0;j<3;j++)p.data[i+j]+=k;
  }
  c.putImageData(p,0,0);
  c.fillStyle='#918e83';c.fillRect(0,h*.822,w,1.32);
  c.fillStyle='#ffffff';c.fillRect(0,h*.822+1.39,w,1.23);
 });
 k.mm.parapet=new T.MeshStandardMaterial({map,roughness:.864,metalness:.017,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
}
function bandFinish(k,A,B,y,j,n,offset){
 const h=j<n?1.247:.714,angle=yaw(A,B),l=distance(A,B),q=frame(k,A,angle);
 const P=(x,h)=>q.pt(x,y-.08+h,.094);
 const u=offset/5.71+j*.271,U=u+l/5.71;
 k.face([P(0,0),P(l,0),P(l,h),P(0,h)],0xf7faff,'parapet',[[u,.004],[U,.004],[U,.993],[u,.993]]);
}
// Apply the site's wind only below the hanger. A gust reaches pieces in
// order along the gallery. Displacement and its normal share the bend.
function cotton(k){
 const m=k.mm.laundry=k.mm.textile.clone();
 m.side=T.DoubleSide;
 m.map=texture(256,256,(c,w,h)=>{
  const r=seedRand(763147);
  c.fillStyle='#efeeed';c.fillRect(0,0,w,h);
  for(let i=0;i<256;i++){
   c.fillStyle=i%2?'#665a5620':'#ffffff22';
   c.fillRect(i,0,.6,h);
   c.fillRect(0,i,w,.4);
  }
  for(const y of [7,13,235,239]){
   c.fillStyle='#67665c48';c.fillRect(0,y,w,1);
   for(let j=0;j<64;j++){
    c.fillStyle=r()<.3?'#b9b0a6':'#ebeae8';c.fillRect(j*4,y-.44,3,1.1);
   }
  }
 });
 if(k.rawBake)return;
 // The kit applies the existing indoor irradiance field before frame 1.
 // Chain that material callback once, keeping its lighting and uniforms.
 let ready=false;
 k.updaters.push(()=>{
  if(ready)return;ready=true;
  const base=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(shader,renderer){
   base.call(this,shader,renderer);
   Object.assign(shader.uniforms,{dryTime:air.time,dryWind:air.wind,dryAxis:air.windDir,dryFlow:air.windFlow});
   shader.vertexShader='uniform float dryTime,dryWind;uniform vec2 dryAxis,dryFlow;\n'+shader.vertexShader
   .replace('#include <defaultnormal_vertex>',`
    #ifdef USE_INSTANCING
     vec3 pin=instanceMatrix[3].xyz;
     vec2 axis=vec2(dot(instanceMatrix[0].xz,dryAxis),dot(instanceMatrix[2].xz,dryAxis));
     float phase=dot(pin.xz-dryFlow*.29,vec2(.522,.328))+pin.y*.831;
     float wave=sin(dryTime*2.395+phase)+.47*sin(dryTime*4.92+phase*2.117);
     float fall=max(0.,-position.y-.054);
     vec2 bend=(axis*(.018+.017*wave)+vec2(-axis.y,axis.x)*.009*sin(phase*1.715+dryTime*3.486))*dryWind;
     objectNormal.y+=dot(objectNormal.xz,bend)*2.*fall;
    #endif
    #include <defaultnormal_vertex>`)
   .replace('#include <begin_vertex>',`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
     transformed.xz+=fall*fall*bend;
     transformed.y+=.52*fall*fall*fall*dot(bend,bend);
    #endif`);
  };
  m.customProgramCacheKey=()=>key+'-cotton';
  m.needsUpdate=true;
 });
}
function laundryGeometry(kind){
 const pos=[],uv=[],tris=[];
 // Successive rings describe the cotton shell. Fold depth grows below
 // the hanger, with a second, finer ripple at the loose hem.
 function drape(levels,count,phase,fold){
  const start=pos.length/3;
  for(let j=0;j<levels.length;j++){
   const [h,w,d,x=0]=levels[j],v=j/(levels.length-1);
   for(let i=0;i<count;i++){
    const u=i/count,a=TAU*u,c=Math.cos(a),s=Math.sin(a);
    const ripple=Math.sin(5*a+.7*phase+2.18*v)+.43*Math.sin(8*a+phase-v*1.76);
    const t=fold*(.27+.73*v);
    pos.push(x+c*w+.39*t*ripple,-h-t*(.45*Math.sin(3*a+phase)+.203*c),d*s+t*ripple+.012*v*Math.sin(phase+v*3.871));
    uv.push(u,v);
    if(j===0)continue;
    const a0=start+(j-1)*count+i,a1=start+(j-1)*count+(i+1)%count;
    tris.push(a0,a1,a0+count,a1,a1+count,a0+count);
   }
  }
 }
 if(kind==='slacks'){
  drape([[0,.195,.029],[.042,.194,.041],[.106,.207,.052],[.191,.209,.065],[.247,.203,.063]],18,1.73,.013);
  for(let s of [-1,1]){
   const h=s>0?.044:0;
   drape([[.187,.103,.062,s*.102],[.274,.106,.067,s*.108],[.534,.088,.053,s*.116],[.718,.082,.046,s*.126],[.924-h,.076,.041,s*.123],[.938-h,.079,.043,s*.123]],12,s*.914,.016);
  }
 }else if(kind==='towel'){
  drape([[0,.219,.009],[.048,.224,.029],[.242,.227,.035],[.439,.226,.028],[.591,.223,.03],[.622,.227,.031]],22,2.731,.024);
 }else{
  const light=kind==='shirt';
  drape([[0,.075,.034],[.023,.092,.038],[.065,.204,.048],[.131,.226,.073],[.227,.216,.079],[.396,.198,.061],[.573,.222,.057],[.642,.226,.056],[.669,.231,.061]],22,light?.71:2.18,.022);
  for(let s of [-1,1]){
   const cut=light?.311:.597,offset=s>0?.016:0;
   drape([[.061,.033,.027,s*.176],[.117,.08,.061,s*.206],[.209,.078,.067,s*.229],[.237,.072,.069,s*.237],[cut-.019+offset,.062,.058,s*.26],[cut+offset,.063,.059,s*.265]],12,s*1.956,.013);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(tris);g.computeVertexNormals();return g;
}
function laundryLine(q,x,Y,l,j){
 const {k}=q;
 // Keep the shared variations of the surrounding buildings unchanged.
 const palette=[0xacc3ce,0xebe8de,0x53636d,0x456787,0xaca2ac,0xb8caca,0x33585b,0x263444,0x9e4843];
 const primary=palette[Math.floor(k.rand()*palette.length)],size=k.rand(),angle=k.rand()-.5,accent=k.rand()>.5?0xd3c8ae:0x385667;
 const r=seedRand(Math.floor(2149+x*3107+l*31+j*673));
 const n=r()<.196?1:r()<.395?2:r()<.688?3:4;
 const front=x+.699+1.284*angle;
 for(let i=0;i<n;i++){
  const u=front+(i-(n-1)*.5)*.427;
  if(u>l-.75)continue;
  const turn=PI*(r()<.27?-1:1)*(.278+.191*r())+.22*angle;
  const drop=.047*r(),y=Y-.118-drop;
  const kind=['shirt','shirt','sweater','slacks','towel'][Math.floor(5*r())];
  const tint=i===0?primary:i===1&&r()>.412?accent:palette[Math.floor(r()*palette.length)];
  const width=.817+.207*r(),length=.838+.176*(i?r():size);
  const a=frame(k,q.p(u,-.531),q.a+(kind==='towel'?0:turn));
  if(kind==='towel'){
   for(let s of [-1,1])a.ctr(.151*s,Y-.141,0,.021,.071,.048,0x828b87,'trim');
  }else{
   a.beam(0,y-.073,.002,0,y+.014+drop,0,.006,0xb7b6b3,'trim');
   for(let s of [-1,1])a.beam(0,y-.073,0,.194*width*s,y-.152,0,.008,0x969fa2,'trim');
   if(kind==='slacks')a.beam(-.194*width,y-.152,0,.194*width,y-.152,0,.008,0xbbc0be,'trim');
  }
  const h=kind==='towel'?.008-drop:kind==='slacks'?.143:.093;
  k.primitive(kind,a.p(0,0),y-h,width,length,.852+.32*r(),tint,'laundry',a.a);
 }
}
function dryingRacks(q,L,Y){
 const {k}=q;
 const n=Math.max(1,Math.round((L-1.348)/3.474)),w=(L-1.348)/n;
 for(let i=0;i<=n;i++){
  const u=.674+i*w;
  q.ctr(u,Y-.064,-.527,.032,.141,.054,0x939491,'trim');
  if(i===n)continue;
  q.beam(u,Y-.118,-.531,u+w,Y-.118,-.531,.016,0xbbbebd,'trim');
 }
}
// Follow the straight side and round return of the existing grass island.
// Leave room for the adjacent cycle stands and the pavement lamp.
function yardHedge(f){
 const {k,street}=f,base=street+.142;
 const r=seedRand(712754);
 k.zone='grove';
 function shrub(x,z,w,d,h,a){
  k.primitive('globe',f.p(x,z),base+h*.31,w*.846,h*.798,d*.897,0x314e22,'leaf',a);
  k.primitive('thicket',f.p(x,z),base+h*.342,w,h,d,r()<.354?0x5c8434:0x71933c,'shrub',a);
 }
 const arc=(angle,R)=>[-1.5+R*Math.cos(angle),-1.314+R*Math.sin(angle)];
 for(let i=0;i<16;i++){
  const z=-6.957+i*.371,u=.837+.032*(r()-.5);
  shrub(u,z,.619,.632,.393+r()*.09,f.a+.14*(r()-.5));
 }
 for(let i=1;i<=10;i++){
  const a=i*PI/20;
  shrub(...arc(a,2.325),.631,.643,.374+r()*.092,f.a-a);
 }
 for(let i=0;i<7;i++){
  const z=-6.519+i*.791;
  shrub(-.243+.261*Math.cos(i*1.481),z,1.327,1.38,.749+r()*.328,f.a-.216*r());
 }
 shrub(-1.216,-.398,1.252,1.381,1.233,f.a-.734);
}
export function mailCourt(f){
 const {k,b,street,h,n,top}=f,outline=f.q(f.plan.outline);
 const [A,B,C,D,E,F,G,H,I]=outline;
 for(const name of ['shirt','sweater','slacks','towel'])k.geos[name]=laundryGeometry(name);
 cotton(k);
 weathering(k);mailStationery(k);
 const round=[A,B,C,D,E,...arcRun(E,F,G),...arcRun(F,G,H),H,I];
 const side=(a,z)=>frame(k,a,yaw(a,z));
 const inner=[[E,F],[F,G],[G,H]].map(([x,z])=>({q:side(x,z),l:distance(x,z)}));
 const flights=inner[1].q,center=inner[1].l/2+.749;
 const holes=[flights.rect(center-1.817,-6.691,center+1.817,-2.045)];
 k.zone='main';
 k.slab(round,b,.229,0xa1a6a7,'cleanTile',[],{edge:grey});
 edgeLoop(round,(a,z)=>k.wall(a,z,street-2.942,2.923,.246,0x999d98,'render',true,true));
 const rails=round.slice(4,-1);
 for(let j=1;j<=n;j++){
  const y=b+j*h;
  k.slab(round,y,.19,0xbabdb8,j===n?'roof':'cleanTile',j===n?[]:holes,{edge:pale,under:0xe5e6e1});
  let offset=0;
  for(let i=0;i<rails.length-1;i++){
   bandFinish(k,rails[i],rails[i+1],y,j,n,offset);
   offset+=distance(rails[i],rails[i+1]);
   k.wall(rails[i],rails[i+1],y-.08,j<n?1.247:.714,.182,pale,'render',true,true);
   k.wall(rails[i],rails[i+1],y+(j<n?1.153:.621),.051,.191,0xd8d8d6,'trim');
  }
 }
 const outer=[[A,B],[B,C],[C,D],[D,E],[H,I],[I,A]];
 for(let [o,[a,z]]of outer.entries()){
  const q=side(a,z),L=distance(a,z),count=Math.floor(L/3.798);
  k.zone='main';
  q.ctr(L/2,.5*(b+top),-.173,L,top-b,.324,0xdddedb,'render',0,true,true);
  q.ctr(L/2,top+.354,-.104,L,.701,.239,0xdbdcd8,'render',0,true,true);
  if(L>12){
   for(let i=0;i<=count/2;i++)q.ctr(i*L/Math.floor(count/2),top+1.451,-.132,.151,1.684,.143,0xdbdeda,'render',0,true);
   q.ctr(L/2,top+2.218,-.136,L,.164,.161,0xd9dcdb,'render',0,true);
  }
  if(o===3)sidePad(q,L,street+.098);
  if(o===3||o===4){
   q.ctr(L/2,top+1.086,-.156,L,2.117,.336,0xdfe3df,'render',0,true,true);
   q.ctr(L/2,top+2.221,-.142,L+.34,.192,.506,0xe5e5df,'render',0,true,true);
  }
  for(let j=0;j<n;j++){
   const y=b+j*h;
   for(let i=0;i<count;i++){
    const u=L*(i+.527)/count;
    if(o===3||o===4){
     if(i===0&&j===2)windowBay(q,u,.172,y+1.635,.92,.808,1);
     continue;
    }
    const w=L>10?1.637:.936;
    windowBay(q,u,.175,y+1.644,w,1.477,2,{bar:j<3});
    if(j&&L>10)condenser(q,u-1.332,.058,y+.728);
   }
   k.zone='equipment';
   if(j===0)for(let i=1;i<count;i+=2)q.posts(i*L/count-.159,.11,street,top+.354,.055,0xa8afab,false);
  }
 }
 for(let [t,{q,l}]of inner.entries()){
  const count=t===0?9:t===1?12:9,step=l/count;
  const mailX=l/2;
  for(let j=0;j<n;j++){
   const y=b+j*h,Y=y+h-.174;
   k.zone='gallery';
   const gap=!j&&t===0?[mailX-3.673,mailX+3.673]:t===1?[center-1.879,center+1.879]:null;
   for(let [x,X]of (gap?[[-2.749,gap[0]],[gap[1],l+2.72]]:[[-2.749,l+2.72]])){
    const u=t===0?Math.max(.351,x):x,v=t===2?Math.min(X,l-.367):X;
    q.wall(u,-2.116,v,-2.116,y,Y,.207,0xe8ecf0,'render',true,true);
    q.wall(u,-1.982,v,-1.982,y,y+.874,.041,grey,'render',false,false);
   }
   if(j)dryingRacks(q,l,Y);
   q.ctr(l/2,Y-.076,-.226,l,.049,.067,0x959da0,'trim');
   for(let i=0;i<count;i++){
    const x=(i+.487)*step;
    if(gap&&x>gap[0]-1.038&&x<gap[1]+1.038)continue;
    if(!t&&!j&&!i){
     sideGate(q,x,y);
    }else if(!j&&(t===2&&(i===3||i===6)||t===1&&[1,2,3,7,8,10].includes(i))){
     officeBay(q,x,y,t===1);
    }else{
     q.ctr(x,y+1.269,-1.949,1.038,2.545,.103,0x687671,'trim');
     q.ctr(x,y+1.046,-1.895,.936,2.092,.059,0xaaa99b,'render');
     q.ctr(x,y+2.346,-1.891,.929,.312,.041,0x465857,'pane');
     q.ctr(x+.346,y+1.014,-1.832,.131,.036,.077,0x586966,'trim');
     q.ctr(x-.714,y+1.89,-1.896,.287,.171,.044,0x36594f,'trim');
     roomTrim(q,x,y,t,j,i);
    }
    if(i%2===0){
     q.ctr(x,Y-.064,-1.256,.744,.045,.149,0xffebc7,'lamp');
     if(!j||i%4===0)k.light(q.p(x,-1.223),Y-.251,9.21,5.28,0xffe2bf);
    }
    if(j&&k.rand()<.721)laundryLine(q,x,Y,l,j);
   }
  }
  if(t===0)post(f,q,mailX);
  groundDetails(f,q,t,l);
  const y=b+(n-1)*h;
  route(q,'慧园7栋 · '+(t+1)+' 翼顶层外廊',[3.336,-1.094,y],[[l-3.311,-1.094]],y);
 }
 yardHedge(f);
 stairs(f,flights,center);
 const foot=(q,u)=>[...q.p(u,-1.06),b+(n-1)*h];
 const pth=[foot(inner[0].q,7),foot(inner[0].q,inner[0].l-2.326),foot(flights,2.195),foot(flights,inner[1].l-1.941),foot(inner[2].q,1.918),foot(inner[2].q,18.683)];
 k.visits.push(['慧园7栋 · 环廊贯通',pth[0],pth.slice(1),b+(n-1)*h]);
 k.spawn('慧园 7 栋 · 院落',[316.69,-706.01],street,[295.57,-699.15],b+5.037);
}
