import {conferenceKit,backrest} from './room819.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const shell819=backrest();
const padded=new RoundedBoxGeometry(1,1,1,1,.146);
import {CN} from '../src/geom.js';
import {rect,edge,along,pi,half} from './kit.js';
import {F} from './shell.js';
import {bench} from './gardens.js';
const metal=0x485058,pale=0xf1e7d5;
function chair(k,x,y,z,a=0,swivel=false){
 const f=along(x,z,-a),{box,seat,disk,contact,rod}=k;
 const chairpart=(u,h,v,w,H,d,c=0x313336)=>{
  let [X,Z]=f(u,v);
  if(swivel)(k.meetingBatch||k.fine).put(padded,k.m.satin,...k.W(X,y+h,Z),w,H,d,[-(h>.743?.091:0),-a,0],c,false);
  else box(X,y+h,Z,w,H,d,c,'satin',-a)
 };
 chairpart(0,.466,0,.52,.111,.5);
 if(!swivel)chairpart(0,.767,.242,.512,.635,.088);
 if(swivel){
  k.meetingBatch.put(shell819,k.m.satin,...k.W(x,y,z),1,1,1,-a,0x2b2929,false);
  disk(x,y+.276,z,.043,.294,metal,'alloy',8);disk(x,y+.097,z,.083,.13,metal,'alloy',8);
  for(let j=0;j<5;j++){
   let [X,Z]=f(Math.sin(j*1.257)*.288,Math.cos(j*1.257)*.288);
   rod([x,y+.118,z],[X,y+.087,Z],.018,0x929995);
   disk(X,y+.043,Z,.036,.069,0x242424,'alloy',8);
  }
  for(const s of [-1,1]){chairpart(s*.272,.669,-.006,.048,.05,.343);chairpart(s*.266,.568,.126,.039,.209,.042)}
 }else for(let s of [-1,1])for(let v of [-1,1])chairpart(s*.222,.207,v*.205,.033,.42,.033,0x474744);
 k.solid(x,y+.416,z,.487,.651,.479,-a);seat(x,y+.524,z,a,swivel?'会议椅':'研讨座位');contact(x,y,z,1.18,1.094)
}
function table(k,x,y,z,w,d,c=0xe0c7a4){
 const {box,contact}=k;
 box(x,y+.736,z,w,.069,d,c,'veneer',0,true,true);
 for(let s of [-1,1])for(let v of [-1,1])box(x+s*(w/2-.106),y+.353,z+v*(d/2-.106),.064,.714,.063,metal,'alloy');
 contact(x,y,z,w*1.66,d*1.67);
}
function paper(k,x,y,z,a=0){
 const {box}=k;
 box(x,y+.004,z,.217,.008,.29,0xeae8df,'satin',a);
 const f=along(x,z,a);
 for(let i=0;i<6;i++){
  let [X,Z]=f(0,(i-2.5)*.031);
  box(X,y+.0087,Z,i===0?.108:.165,.001,.003,i===0?0x277697:0x918e88,'satin',a)
 }
}
function indoorPlant(k,x,y,z,height=1.4){
 const {disk,contact,rod,rand,P,surf}=k;
 disk(x,y+.243,z,.218,.489,0xaca698,'satin',12,1.29);disk(x,y+.488,z,.284,.042,0x857e6c,'satin',12);
 disk(x,y+.515,z,.245,.02,0x423023,'matte',12);
 const leaf=surf('leaves');
 for(let j=0;j<17;j++){
  const f=along(x,z,j*2.399),h=y+.61+(height-.58)*j/17;
  const p=f(.134),q=f(.303+rand()*.2);
  rod([x,y+.5,z],[p[0],h,p[1]],.008,0x41623e,'matte');
  const c=[0x44663f,0x5c8143,0x617035,0x3c5b3a][j%4];
  leaf.quad(P(p,h),P(f(.276,.106),h+.061),P(q,h+.01),P(f(.264,-.107),h+.039),c)
 }
 contact(x,y,z,1.12,1.07)
}
// 819 is based on the university's 2025 and 2026 meeting photos. The table at centre has a longitudinal seam.
export function meeting(k){
 const {layer,inside,fine,B,spot,wall,box,sign,door,disk,action,screen,seat,contact,glazing}=k;
 const x=-404.32,z=-629.57,y=F[7],l=x-3.19,r=x+3.19,end=z+12.09;
 const conference=conferenceKit(k,x,y,z,end-1.196);
 wall([l,z],[r,z],y,y+3.87,.218,0xc7ac8a,'veneer',true,false);
 for(let i=0;i<10;i++)box(l+.313+i*.637,y+1.534,z+.113,.009,3.063,.005,0x88715b,'matte');
 wall([l,z],[l,end],y,y+3.98,.173,0xf2f0e8,'satin',true,false);
 const entry=end-1.196;
 wall([r,z],[r,entry-.624],y,y+3.98,.173,0xf2f0e8,'satin',true,false);
 wall([r,entry+.624],[r,end],y,y+3.98,.173,0xf2f0e8,'satin',true,false);
 wall([r,entry-.624],[r,entry+.624],y+2.36,y+3.98,.173,0xf2f0e8,'satin',true,false);
 door([r,entry],half,y,1.248,2.36,'819 会议室门',true,true);
 sign([r+.11,entry],y+2.711,1.89,.386,half,'819  会议室','MEETING ROOM');
 wall([l,end],[r,end],y,y+3.98,.158,0xd2b697,'veneer',true,false);
 box(x,y+3.204,z+6.021,6.24,.199,11.97,0xf5f2ed,'satin');
 for(let side of [-1,1]){
  const X=x+side*2.887;
  box(X,y+2.997,z+6.008,.455,.176,12.08,0xe9e5de,'satin');
  box(X-side*.24,y+3.042,z+6.01,.062,.037,11.871,0xffefdb,'lamps');
  box(X+side*.204,y+.063,z+5.044,.042,.114,9.971,0x484745,'satin');
  box(X,y+2.493,z+4.462,.207,.54,.353,0x252627,'matte');
  box(X,y+2.5,z+4.65,.195,.501,.032,0x171a1c,'matte')
 }
 for(let j=0;j<5;j++){
  const Z=z+1.55+j*2.13;
  box(x,y+3.093,Z,5.51,.032,.112,0x252d32,'matte');
  box(x,y+3.067,Z,4.218,.026,.059,0xfffcf6,'lamps');
  box(x-1.474,y+3.089,Z+.646,.455,.036,.718,0xbcbfb9,'satin');
  for(let t=0;t<8;t++)box(x-1.648+t*.051,y+3.063,Z+.646,.021,.027,.644,0x596167,'alloy')
 }
 for(let s of [-1,1]){
  const X=x+s*.51;
  for(let i=0;i<4;i++){
   const Z=z+3.441+i*1.86;
   table(k,X,y,Z,1.016,1.854,0xecd8b9)
  }
  for(let j=0;j<8;j++){
   const Z=z+2.942+j*.939;
   chair(k,x+s*1.354,y,Z,-s*half,true);
   conference.place(s,j,Z);
  }
 }
 box(x,y+.767,z+6.231,.014,.0067,7.433,0x7b6550,'satin');
 for(let j=0;j<6;j++)chair(k,x-2.64,y,z+4.21+j*.904,half,true);
 // Timber return at the presentation end and the recessed acoustic curtain.
 box(l+.108,y+1.527,z+1.071,.056,3.05,1.991,0xc7b298,'veneer');
 box(l+.158,y+1.164,z+1.176,.068,2.322,1.069,0x9e8a74,'veneer');
 box(l+.221,y+1.346,z+1.492,.059,.37,.049,0x293135,'alloy');
 for(let Z of [z+.695,z+1.642])box(l+.2,y+1.164,Z,.031,2.302,.017,0x73593f,'alloy');
 for(let i=0;i<4;i++)box(l+.105,y+1.177,z+2.51+i*.124,.033,.077,.081,0xa8a4a0,'satin');
 // Trolley, display, speakers and the row of suspended wall letters.
 box(x,y+1.573,z+.513,2.19,1.249,.089,0x151d23,'matte',0,true);
 box(x,y+.161,z+.367,1.361,.132,.48,0x24282a,'satin');
 for(let s of [-1,1])box(x+s*.469,y+.701,z+.411,.064,1.063,.067,0x333637,'alloy');
 let slide=0;
 const change=screen([x,z+.56],y+1.573,0,2.105,1.172,(g,i)=>{
  g.fillStyle=i===2?'#182831':'#f4f8fa';g.fillRect(0,0,1024,576);if(i===2)return;
  g.fillStyle='#297875';g.font='bold 28px '+CN;g.fillText('SUSTech   南方科技大学',44,62);
  g.fillStyle='#b64a38';g.font='600 60px '+CN;g.textAlign='center';g.fillText(i?'空中花园与光伏屋顶':'学术交流座谈会',512,251);
  g.fillStyle='#617781';g.font='28px '+CN;g.fillText(i?'ROOF GARDENS & SOLAR POWER':'第三科研楼    819 会议室',512,323);
  // A stylised skyline echoes the blue conference slide visible in the university photo.
  for(let j=0;j<3;j++){
   g.fillStyle=['#d6ecf1','#b0dce9','#82c2dc'][j];
   g.beginPath();g.moveTo(0,576);g.lineTo(0,466+j*35);
   g.bezierCurveTo(271,451+j*28,330,573,650,500+j*15);
   g.lineTo(1024,473+j*19);g.lineTo(1024,576);g.fill()
  }
  for(let [x,h,w] of [[36,54,42],[89,41,51],[146,23,84],[490,31,40],[549,60,24],[579,44,33],[619,76,23],[653,63,47],[720,110,25],[753,91,31],[806,179,26],[839,76,42],[891,121,22],[925,61,48],[978,78,36]]){
   let y=537-h;
   g.fillStyle='#469fc9';g.fillRect(x,y,w,h);
   g.fillStyle='#85cadd';g.fillRect(x+w*.62,y,w*.38,h);
   g.fillStyle='#b9e9f4';for(let r=y+8;r<530;r+=7)g.fillRect(x+2,r,.5*w,1);
   if(h>100){g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.6,y-39);g.lineTo(x+w,y);g.fillStyle='#59a7c5';g.fill()}
  }
  g.fillStyle='#f8fdff';g.fillRect(0,537,1024,4);
  g.textAlign='left'
 });
 action([x,y+1.49,z+.675],'切换会议屏',()=>{slide=(slide+1)%3;change(slide);return ['会议首页','花园与屋顶介绍','显示屏待机'][slide]},4.4);
 conference.finish();
 spot('第三科研楼 · 819 会议室',x,y,z+10.84,x,y+1.385,z+.3);
 layer(B)
}

// Public rooms are built as open galleries off continuous north / west corridors.
function workDesk(k,x,y,z,{screen=true,color=0x314d59}={}){
 const {box,contact}=k;
 box(x,y+.743,z,2.55,.067,1.305,0xd4bc95,'veneer',0,true);
 box(x,y+.395,z,.299,.704,1.109,0x7a7869,'satin');
 for(let i of [-1,1])box(x+i*1.11,y+.393,z,.105,.704,1.153,0xb3b2a9,'satin');
 if(screen){
  for(let i of [-1,1]){
   box(x+i*.616,y+1.139,z-.238,.582,.359,.046,0x2a353a,'matte');
   box(x+i*.616,y+1.139,z-.214,.554,.334,.007,color,'satin');
   box(x+i*.616,y+1.285,z-.208,.538,.015,.005,0x76918e,'satin');
   for(let j=0;j<5;j++)box(x+i*.616-.174+j*.027,y+1.102,z-.207,.019,.122+Math.sin(j*2.156)*.089,.007,0x649496,'satin');
   for(let j=0;j<4;j++)box(x+i*.616+.078,y+1.181-j*.032,z-.207,.193+j*.016,.007,.006,0xb8c4b5,'satin');
   box(x+i*.616,y+.86,z-.244,.098,.173,.047,0x33373b,'alloy');
   box(x+i*.616,y+.788,z+.261,.427,.024,.139,metal,'matte')
  }
 }
 contact(x,y,z,4.81,2.184)
}
function cabinet(k,x,y,z,w,h,face=0){
 const {box}=k,f=along(x,z,face);
 box(x,y+h*.5,z,w,h,.657,0xc9c8bf,'satin',face,true);
 const n=Math.max(1,Math.round(w/.695));
 for(let i=0;i<n;i++){
  const u=w*((i+.5)/n-.5);
  const [X,Z]=f(u,.336);box(X,y+h*.507,Z,w/n-.024,h-.075,.034,0xdeddd5,'satin',face);
  const [a,b]=f(u+w/n*.352,.375);box(a,y+1.03,b,.029,.173,.05,0x48504e,'alloy',face)
 }
}
function labBay(k,x,z,w,d,y,Y,name,code,variant=0){
 const {wall,box,glazing,sign,layer,fine,inside,contact,rand}=k;
 const L=x-w/2,R=x+w/2,back=z-d;
 for(const X of [L,R])wall([X,z],[X,back],y,Y,.156,0xe0e0d9,'satin',true,false);
 wall([L,back],[R,back],y,Y,.167,0xdeddd6,'satin',true,false);
 
 glazing([L,z],[R,z],y,y+2.83,{gap:2.26,mid:w/2,open:true,pitch:1.713});
 wall([L,z],[R,z],y+2.83,Y,.151,0xc4cbc5,'satin',true,false);
 if(name)sign([x,z+.1],y+3.132,2.874,.43,0,name,code);
 for(let i=0;i<3;i++){
  const X=x+(i-1)*w*.31;
  box(X,Y-.205,z-d/2,.24,.073,d*.91,0xfff9e9,'lamps');
  box(X+.201,Y-.152,z-d/2,.041,.07,d*.92,0x51575a,'alloy')
 }
 cabinet(k,x,y,back+.53,w-.696,2.274);
 for(let j=0;j<Math.floor((d-1.02)/3.816);j++){
  for(let s of [-1,1]){
   const X=x+s*w*.246,Z=z-2.89-j*3.714;
   if(variant===2||variant===3){
    workDesk(k,X,y,Z,{screen:variant===2,color:rand()>.5?0x385460:0x486659});
    for(const i of [-1,1]){
     const v=X+i*.624;
     box(v,y+.248,Z+.913,.36,.47,.389,metal,'satin');
     box(v,y+.481,Z+.958,.464,.09,.452,0x375361,'satin');
     box(v,y+.757,Z+1.14,.45,.491,.077,0x375361,'satin');
     k.seat(v,y+.522,Z+.947,0,'工作座位');
     if(variant===3)paper(k,v,y+.782,Z+.224);
    }
   }else{
    box(X,y+.432,Z,2.879,.807,1.266,0xdcdfda,'satin',0,true);
    box(X,y+.861,Z,2.96,.082,1.331,0x3b4b51,'satin');
    box(X,y+1.332,Z,2.533,.085,.482,0xabadac,'alloy');
    for(let v of [-1,1]){
     box(X+v*1.196,y+1.307,Z,.062,.875,.081,0x929b9d,'alloy');
     box(X+v*.699,y+.429,Z+.648,1.342,.727,.039,0xbac9c8,'satin');
     box(X+v*.699,y+.658,Z+.683,.275,.04,.046,0x586568,'alloy')
    }
    box(X+.43,y+1.137,Z+.291,.514,.508,.502,0xeeeeeb,'satin');
    box(X+.43,y+1.189,Z+.551,.368,.184,.031,0x2a4757,'satin');
    for(let a=0;a<5;a++)k.disk(X-.91+.15*a,y+1.491,Z,.058,.239,[0xbebd9b,0x5a9190,0x508195][a%3],'satin',8);
    contact(X,y,Z,4.43,2.243)
   }
  }
 }
}
function focusPods(k,j){
 const {wall,box,sign,glazing,seat,spot,layer,fine,inside,rand}=k;
 const y=F[j],Y=F[j+1]-.314;
 // Broken banks of offices leave both faces of the glazed tower accessible.
 for(let z of [-620,-646,-672,-705]){
  let d=z===-705?21:16.5,front=-392.42,back=-381.15;
  const to=z-d;
  for(let Z of [z,to])wall([front,Z],[back,Z],y,Y,.173,0xdddcd4,'satin',true,false);
  wall([back,to],[back,z],y,Y,.138,0xd3d9d7,'satin',true,false);
  glazing([front,to],[front,z],y,y+2.885,{gap:2.584,open:true,pitch:1.71,k:'glass'});
  wall([front,to],[front,z],y+2.885,Y,.14,0xcfcfca,'satin',true,false);
  box(front+.058,y+1.231,z-d*.245,.145,.122,d*.389,0x3b606b,'satin');
  if(j===5&&z===-620)sign([front-.098,z-8],y+3.27,5.26,.569,-half,'斯发基斯可信自主系统研究院','RESEARCH INSTITUTE OF TRUSTWORTHY AUTONOMOUS SYSTEMS','#224353','#f3e8cc',640);
  if(j===9&&z===-646)sign([front-.098,z-8],y+3.27,3.456,.539,-half,'科研交流区','RESEARCH COMMONS');
  for(let i=0;i<3;i++){
   const Z=z-3.245-i*(d-6.492)/2;
   const X=-386.67;
   workDesk(k,X,y,Z,{screen:(i+j)%2===0});
   box(X,Y-.155,Z,9.01,.059,.235,0xfff7df,'lamps');
   for(const s of [-1,1]){
    const v=X+s*.697;
    box(v,y+.248,Z+.989,.359,.473,.421,0x425559,'satin');
    box(v,y+.468,Z+.975,.491,.085,.454,0x73675d,'satin');
    box(v,y+.708,Z+1.174,.472,.46,.084,0x73675d,'satin');
    seat(v,y+.516,Z+.963,0,'研讨座位')
   }
  }
 }
 if(j===5)spot('第三科研楼 · 六楼研究院',-396.1,y,-622.82,-391.92,y+2.87,-629.37);
 if(j===9)spot('第三科研楼 · 十层西翼',-468.9,y,-668,-480,y+1.48,-678);
 if(j===7)sign([-395.24,-607.746],y+1.817,1.421,.28,0,'819  ↖','','#254757','#f8eee0',256)
}
function lobby(k){
 const {wall,box,sign,spot,action,layer,inside,fine,screen,contact,beam,disk}=k;
 const y=F[0];
 // Double-height vestibule at the southern canopy. The east lift stays in line with the door.
 const x=-405.41,z=-589.894;
 box(x,y+2.45,z-2.134,10.47,4.899,.522,0xd1ae88,'veneer',0,true,true);
 for(let i=-8;i<=8;i++)box(x+i*.6,y+2.423,z-1.858,.012,4.846,.04,0x896b53,'matte');
 box(x,y+4.572,z-1.714,10.44,.083,.285,0xffecc2,'lamps');
 sign([x,z-1.824],y+2.971,6.81,1.102,0,'南 方 科 技 大 学','SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','','#fff3de',896);
 box(x,y+.545,z,7.851,1.089,1.076,0xb78d65,'veneer',0,true,true);
 box(x,y+1.086,z,8.136,.108,1.332,0xd6d2c7,'satin');
 box(x,y+.611,z+.587,5.3,.817,.139,0x313c3b,'alloy');
 box(x,y+.182,z+.612,5.345,.035,.107,0xffdfae,'lamps');
 sign([x,z+.668],y+.644,3.096,.405,0,'接 待 台　/　INFORMATION','','','#f1edde',512);
 contact(x,y,z,12.1,3.3);
 indoorPlant(k,x-4.29,y,z,1.86);indoorPlant(k,x+4.28,y,z,2.05);
 for(const dx of [-1.96,1.95]){
  box(x+dx,y+1.437,z,.596,.395,.059,0x273235,'matte');
  box(x+dx,y+1.227,z,.094,.171,.119,0x404748,'alloy')
 }
 // Suspended fins, aluminium downlights, vertical reveal at the upper gallery.
 for(let j=0;j<45;j++)box(-413.78+j*.603,10.783,-588,.142,.32,11.808,0xc99765,'veneer');
 for(let j=0;j<7;j++)box(-412.22+j*3.615,10.591,-588,.136,.089,11.858,0xfff0de,'lamps');
 for(let z of [-582.08,-593.88]){
  box(-400.5,5.656,z,27.19,.519,.264,0x936b49,'veneer');
  box(-400.5,5.363,z,27.19,.056,.135,0xffebd2,'lamps');
 }
 for(let X of [-414.07,-386.975]){
  box(X,5.724,-588,.383,.491,12.34,0x946e50,'veneer');
  for(let z of [-582.17,-593.91]){
   box(X,5.619,z,.783,11.121,.785,0xd5d1c7,'chalk',0,true,true);
   box(X,.56,z,.866,.988,.866,0x616766,'alloy');
   contact(X,y,z,3.93,3.74);
  }
 }
 for(let i=0;i<5;i++)for(let s of [-1,1]){
  let X=-397+s*2.17;
  box(X,y+.009,-580.39-i*5,.059,.012,4.561,0xad8555,'alloy')
 }
 for(let z of [-581.3,-605.51]){
  box(-397,4.147,z,5.011,.667,.143,0x263a40,'alloy');
  sign([-397,z+.079],4.161,4.764,.537,0,'← 接待台　　 电梯 ↑　　楼梯 ↗','RECEPTION                      LIFTS                      STAIRS','','#f9f5e5',768);
  for(let s of [-1,1])box(-397+s*1.969,4.927,z,.032,1.131,.036,0x363f42,'alloy')
 }
 const X=-393.01,Z=-590;
 box(X,y+.735,Z,.511,1.402,.367,0x434d4e,'alloy',0,true);
 box(X,y+1.557,Z,1.941,1.131,.156,0x243033,'satin',0,true);
 contact(X,y,Z,2.141,1.121);
 const info=screen([X,Z+.08],y+1.554,0,1.845,1.031,(g,v)=>{
  g.fillStyle='#193944';g.fillRect(0,0,1024,576);g.fillStyle='#ffa454';g.fillRect(0,0,28,576);
  g.fillStyle='#e3f2f3';g.font='bold 48px '+CN;g.fillText(v?'花园漫步  /  TERRACE':'第三科研楼  /  DIRECTORY',85,94);
  g.font='39px '+CN;
  (v?['04   廊下步道 · 绿庭 · 木廊架','05   观景台 · 空中花园','沿东西两座花园台阶往返','漫游示意     轻触切换页签']:['01   南入口 · 接待台','04   下层花园　　05   上层花园','06   可信自主系统研究院','08   819 会议室　10   西翼']).forEach((line,j)=>g.fillText(line,87,202+j*93))
 });
 let mode=0;action([X,y+1.527,Z+.181],'切换楼层导览',()=>{mode=1-mode;info(mode);return mode?'已打开花园导览':'已打开楼层索引'});
 for(let i=0;i<3;i++){
  bench(k,-382.73,y,-582-i*4.57,3.052,half);
  bench(k,-419.4,y,-582-i*4.57,3.052,-half)
 }
 for(const x of [-383.02,-419.33])indoorPlant(k,x,y,-593.57,1.72);
 spot('第三科研楼 · 门厅',-396.88,y,-580.21,-404.88,y+2.47,-592.64)
}
export function rooms(k){
 const {layer,inside,fine,B,wall,box,sign,glazing,spot}=k;
 layer(inside);
 for(let i=0;i<10;i++){
  const y=F[i],Y=F[i+1]-.315;
  // The long galleries remain continuous, with a central junction at the west wing.
  for(let x of [-383.4,-401.11])for(let z of [-600.8,-640,-663.4,-692.5,-720,-734.7]){
   if(x<-400&&i===7&&z===-640)continue;
   box(x,(Y+y)/2,z,.703,Y-y,.724,0xe2dfd5,'satin',0,true);
   box(x,y+.27,z,.747,.533,.753,0x687170,'alloy')
  }
  for(let j=0;j<11;j++){
   let z=-618-j*10.886;
   box(-396.62,Y-.197,z,.286,.084,7.711,0xfff1de,'lamps');
   box(-396.28,Y-.126,z,.067,.04,10.84,0x60676a,'alloy');
   if(j%2===0&&j!==0)box(-398.3,y+.009,z,.038,.008,10.61,0x877e64,'alloy')
  }
  for(let x of [-482,-466.7,-456,-442,-427,-416,-402]){
   box(x,Y-.228,x===-416&&i>=4?-687.12:-671.8,7.871,.087,.308,0xffffef,'lamps');
   for(let z of [-667.86,-690.67]){
    if(z===-690.67&&x>-472&&x<-431)continue;
    if(z===-667.86&&x===-416&&i>=4)continue;
    box(x,(Y+y)/2,z,.65,Y-y,.656,0xe2ddd2,'satin',0,true)
   }
  }
  if(i>=3)focusPods(k,i);
  for(let x of [-473,-459.4,-442.7,-426.27]){
   box(x,y+.009,-669.93,12.33,.014,.079,0xb0a18b,'alloy');
   box(x,y+.009,-674.03,12.33,.014,.079,0xa99479,'alloy');
  }
  for(let z of [-690.1,-708.35,-727.32]){
   bench(k,-402.82,y,z,3.104,half);
   indoorPlant(k,-402.82,y,z+2.063,1.54)
  }
  sign([-396.02,-674.21],y+3.022,3.84,.463,0,'← 西翼     研讨空间 →','WEST WING     SEMINAR ROOMS');
  box(-396.02,y+3.022,-674.265,3.934,.563,.097,0x223d42,'alloy');
  for(let x of [-397.42,-394.62])box(x,(y+3.27+Y)/2,-674.26,.023,Y-y-3.27,.023,metal,'alloy');
  if(i<3){
   for(let x of [-446,-430.2,-414.4]){
    labBay(k,x,-602,13.516,15.344,y,Y,i===0?'科研交流室':'','RESEARCH COMMONS',2+i%2);
    labBay(k,x,-636.5,13.516,15.393,y,Y,i===0?'实验工作区':'','LAB SPACE',1)
   }
   for(const x of [-469,-451.2])labBay(k,x,-640.65,14.846,19.65,y,Y,null,'',1);
   for(let x of [-448.13,-426.8,-406,-383.89]){
    for(let z of [-596.65,-631,-657.4]){
     box(x,(Y+y)/2,z,.82,Y-y,.82,0xddd8cf,'satin',0,true)
    }
   }
   for(let z of [-597.37,-626,-661])box(-435,Y-.174,z,51.114,.078,.248,0xffecce,'lamps');
   if(i>0)labBay(k,-448,-581.56,18.6,12.21,y,Y,'研讨空间','SEMINAR',2);
   for(let z of [-617.89,-645.08,-688.9])labBay(k,-386.97,z,12.62,18.416,y,Y,'实验工作区','LAB SPACE',1);
   if(i===0)spot('第三科研楼 · 科研交流室',-430.2,y,-604.45,-433.44,y+1.38,-617.01)
  }
  // North-facing reading area and seminar suite shared with the western gallery.
  for(let x of [-462.83,-441.22]){
   labBay(k,x,-677.74,17.08,13.716,y,Y,'研讨空间','SEMINAR',i%2?2:3)
  }
  for(let x of [-480.45,-452.12,-433.4]){
   bench(k,x,y,-667.792,3.456,0);
  }
  if(i>=3){
   for(let z of [-633.3,-668.26,-694.67,-724.31]){
    bench(k,-405.964,y,z,3.04,half)
   }
   if(i!==7){
    workDesk(k,-404.77,y,-622.62,{screen:false});
    for(let s of [-1,1])chair(k,-404.77+s*.654,y,-621.64,0)
   }
  }
  for(let x of [-426.87,-412.019]){
   if(i<3)bench(k,x,y,-623.89,3.13,pi)
  }
  if(i===3){
   indoorPlant(k,-415.91,y,-623.58,1.811);
   indoorPlant(k,-416.08,y,-630.1,1.84);
   sign([-421.92,-626.996],y+3.182,3.87,.454,half,'花园出口　↑','GARDEN');
   spot('第三科研楼 · 四层花园廊',-416.8,y,-627.02,-428,y+1.52,-627.31)
  }
 }
 lobby(k);meeting(k);layer(B)
}
