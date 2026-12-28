import {D,T,H,PI,TAU,V,rad,col,rng,clamp,lerp,point,edges,standard,landmarkGroup,lightDot,spawn,addBox,dst,signal as U} from './base.js';
import {Batch,Soup,block,paintTexture,sign,CN} from './geom.js';
import {boardroom,lobbyMeeting} from './meetingRooms.js';
import {kit,line} from './architecture.js';
import {furnishings} from './interior.js';
import {local} from './streets.js';
import {integrate} from './locations.js';
// Plate coordinates of Zhubo Design's 2000-pixel floor plans. The scale bar is 8 m / 147.4 px.
// The ground floor image sits 42 pixels lower than the other three sheets.
const m=.05428,theta=-.6375,wing=theta-.3143,base=[-209.29,266.50];
const xy=(u,v)=>point(...base,theta,(u-417)*m,(v-564)*m);
const G=(u,v)=>xy(u,v-42);
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]].map(p=>xy(...p));
const polygon=points=>points.map(p=>xy(...p));
const F=[.046,5.77,9.93,14.11,18.29],stone=0xe2e2da,frame=0x444943;
function shading(k){
 const {layer,b,trim,ground,pos,r}=k;
 // Variable depth grating, folded plate motif with round punched openings.
 const key='白色三角孔板';
 let tex=paintTexture(key+'Alpha',64,64,(ctx,w,h)=>{
  ctx.fillStyle='white';ctx.fillRect(0,0,w,h);ctx.fillStyle='black';ctx.beginPath();ctx.arc(32,32,18.6,0,TAU);ctx.fill()
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;
 let white=standard(key,0xe5e7e5,.486,.21,{vertexColors:true,alphaMap:tex,alphaTest:.372,side:T.DoubleSide,shadowSide:T.DoubleSide});
 let metal=layer(key),shade=col(0xe7e7e2);
 const outer=polygon([[416,1378],[1396,1378],[1696,854],[1811,483],[1128,261],[416,564]]);
 const top=[15.45,19.68,19.68,19.68,19.68,15.45];
 const start=[5.37,5.38,5.38,5.39,5.34,5.4];
 const count=[43,27,18,33,34,37];
 for(let e of edges(outer)){
  const {i,p,q,l,a}=e,j=(i+1)%outer.length,s=line(p,q),n=count[i],step=l/n;
  const bottom=u=>i===1?lerp(4.73,5.4,u):lerp(start[i],start[j],u);
  const upper=u=>{
    if(i===0||i===4)return lerp(top[i],top[j],u);
    return top[i]
  };
  const wp=(u,h,z=0)=>pos(s.at(u,z),h);
  let nb=Math.ceil((Math.max(top[i],top[j])-Math.min(start[i],start[j]))/1.83);
  for(let z=0;z<=nb;z++){
   let intervals=i===4&&z<3?[[0,.148],[.26,1]]:[[0,1]];
   for(let [u,v] of intervals)b.beam('tint',wp(u*l,lerp(bottom(u),upper(u),z/nb)),wp(v*l,lerp(bottom(v),upper(v),z/nb)),.051,.115,0xbec1bd,true);
  }
  for(let u=0;u<=n;u++){
   let t=u/n,X=l*t;
   b.beam('tint',wp(X,i===4&&t>=.14&&t<.262?9.057:bottom(t)),wp(X,upper(t)),.049,.125,0xe2e6e1);
   if(u%5===1&&i!==1&&i!==4)for(let k=1;k<nb;k+=3){
    let h=lerp(bottom(t),upper(t),k/nb);
    trim.beam('steel',wp(X,h),wp(X,h,-.94),.038,.047,0xffffff,false)
   }
   if(u===n)continue;
   for(let row=0;row<nb;row++){
    const corner=(dx,f,depth=.038)=>{
     let v=(u+dx)/n;
     return wp(X+dx*step,lerp(bottom(v),upper(v),(row+f)/nb),depth)
    };
    let u0=t+.5/n;if(i===4&&u0>.143&&u0<.265&&row<3)continue;
    const wave=(.5+.5*Math.cos(TAU*(u0*(i===1?.86:1.34)+row*.104+i*.32)));
    let fraction=clamp(.34+.53*wave+.19*Math.sin(u*.115-row*.84),.16,1.01);
    if(i===1)fraction*=.78+.19*Math.sin(.6*row+.73);
    if(row===nb-1&&(i===0||i===4))fraction*=.57;
    let high=clamp(fraction*1.56,.27,1),wide=clamp(fraction*1.91,.34,1);
    let k0=corner(.032,.013),k1=corner(wide*.967,.013),k2=corner(.032,high*.976),uv=[0,0,21*wide,0,0,29*high];
    let c=col(0xffffff).multiplyScalar(.83+.164*r());
    metal.tri(k0,k1,k2,c,uv);
    if(fraction>.73){
     let s=clamp((fraction-.73)*1.79,.01,.51);
     metal.tri(k1,corner(.96,s),k2,c,[21,0,21,29*s,0,29])
    }
   }
  }
  if(i===1||i===4){
   let cols=i===1?[.05,.215,.37,.52,.687,.845]:[.087,.284,.491,.699,.914];
   for(let t of cols){
    const pt=s.at(t*l,-.203),h=bottom(t);
    b.disk('chalk',...pos(pt,h/2),.155,h+.17,0,0xf9faf6,12);
    D.colliders.push({center:pos(pt,h/2),cylinder:[h,.163]});
    b.disk('slate',...pos(pt,.119),.219,.225,0,0xefeee0,12)
   }
  }
 }
}
function pavilions(k,f){
 const {pos,box,floor,b,wall,shaft,doorway,panel,spot,planter,ground,inside,trim,steps,slash,rail}=k;
 // Sunken service cores and the three open structural bays on the main approach.
 let plinth=polygon([[412,553],[1121,251],[1819,472],[1714,840],[1403,1391],[405,1391]]);
 floor([plinth],F[0],'outdoorFloor',{depth:.22,finish:col(0xb2b8b5).multiplyScalar(1.7),uv:2.84});
 const lines=[[672,481,623,745,898,1052],[826,481,623,745,898,1052],[981,481,623,745,898],[1059,481,623,745,898,1052,1220,1375],[1214,481,623,745,898,1052,1220,1375],[1367,481,623,745,898,1052,1220,1375],[944,1052,1220,1375]];
 for(let [v,...xs] of lines)for(let u of xs){
  let P=G(u,v);
  box('white',P,.676,.676,0,F[1]-.1,0xd9dad5,theta);
  box('tint',P,.709,.709,.04,.194,0x85867c,theta,false)
 }
 for(let [x,y] of [[1147,386],[1292,434],[1439,482],[1586,529],[1732,577],[1119,472],[1264,519],[1411,568],[1558,615],[1704,662],[1082,585],[1227,632],[1375,680],[1522,727],[1667,777],[1055,671],[1199,718],[1347,766],[1494,814],[1640,862]])box('white',G(x,y),.67,.67,.026,F[1]-.1,0xd7d8d3,wing);
 // Small bamboo gardens in the two courts.
 for(let [u,v,w,d,a] of [[681,837,4.71,8.04,theta],[700,1190,5.72,4.17,theta],[997,1051,8.51,6.17,theta],[1420,589,13.82,3.14,wing],[1325,1310,7.7,3.87,theta],[1552,1169,3.92,5.17,theta]]){
  planter(G(u,v),.045,w,d,a,'bamboo',{h:.084,c:0x928878,scale:.88})
 }
 let dark=0x603930;
 const fl=F[0],hi=F[1]-.23;
 function core(a,b,w,d){
   let pc=xy(a+w/2,b+d/2);
   box('white',pc,w*m,d*m,fl,hi,0xedece2,theta,true)
 }
 core(477,573,152,169);
 wall(xy(1270,966),xy(1380,966),fl,hi,'white',0xdfdfd6);
 let stoneFloor=col(0xfff5ed).multiplyScalar(2.12);
 for(let r of [rect(739,622,1060,924),rect(619,932,904,1092),rect(1214,1008,1445,1176)])floor([r],fl+.012,'indoorFloor',{solid:false,depth:0,finish:stoneFloor,uv:2.76});
 let north=polygon([[475,743],[630,743],[630,879],[476,879]]);
 for(let e of edges(north))if(e.i!==0)shaft(e.p,e.q,fl,hi,{door:e.i===2,label:'西侧入口',pitch:1.49,bars:[2.78,4.34]});
 // Main entrance under the public passage. Glass lobby open toward the library.
 const hall=polygon([[737,620],[1062,620],[1062,926],[735,926]]);
 for(let e of edges(hall)){
  if(e.i===3){wall(e.p,e.q,fl,hi,'tint',dark,.33);continue}
  if(e.i===2){
   shaft(e.p,xy(905,926),fl,hi,{door:true,label:'行政楼大厅门',w:2.48,pitch:1.38,bars:[2.85,4.38]});
   wall(xy(905,926),xy(905,929),fl,hi,'tint',dark,.176);
   continue
  }
  shaft(e.p,e.q,fl,hi,{door:true,label:e.i===0?'行政楼北门':'行政楼大厅门',w:2.75,pitch:1.38,bars:[2.85,4.38],center:e.i===0?7.21:undefined})
 }
 for(let q of [[747,620],[1060,620]]){
  box('tint',xy(...q),2.31,.75,fl,hi,0x6b3c2f,theta,false);
 }
 f.reception(xy(817,779),fl,theta+PI/2,5.58,'行政楼','ADMINISTRATION');
 box('tint',xy(753,768),.18,8.5,fl,hi,0x683a2c,theta,true);
 panel('南方科技大学','SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',xy(756,768),2.843,5.18,1.16,theta+PI/2,{color:'#e2ccaa',weight:540,pixels:1280});
 f.board(xy(993,637),.762,theta,2.94,['行政楼','4F|露台　办公区','3F|连廊　办公区','2F|图书馆连桥','1F|大厅　庭院'],{h:2.17,action:'行政楼导览'});
 for(let u of [897,954,1015])for(let v of [684,788,878]){
  f.ceiling(xy(u,v),hi,theta,1.51,.272)
 }
 for(let u of [989,1012,1035]){
  for(let [v,q] of [[836,PI],[898,0]])f.seat(xy(u,v),fl,theta+q,'sofa','在等候区坐下',0x916353)
 }
 f.desk(xy(1010,867),fl,theta,1.91,.82,{height:.38,slab:true});
 for(let u of [755,1042])for(let v of [647,905])f.foliage(xy(u,v),fl,1.44);
 for(let [u,v] of [[966,715],[860,862],[1382,792],[1292,1148],[1312,1275],[705,1088]])lightDot(...pos(xy(u,v),4.14),46,11.7,0xffdda4);
 // West block public meeting space and central reading patio.
 let shell=rect(618,929,905,1094);
 for(let e of edges(shell))if(e.i===0||e.i===2)shaft(e.p,e.q,fl,hi,{door:e.i===0,w:2.02,center:e.i===0?8.36:undefined,bars:[2.51,4.43],label:'会议室门',material:'tintedGlass'});else wall(e.p,e.q,fl,hi,'tint',dark,.235);
 // The 745/1059 structural pier is on the other survey sheet (42 px offset).
 // Place the meeting table in the clear bay, with circulation at both ends.
 f.desk(xy(816,1012),fl,theta,5.42,2.006,{slab:true});
 for(let j=0;j<6;j++)for(let i of [-1,1])f.seat(xy(774+16.8*j,1012+27*i),fl,theta+(i<0?PI:0),'office','会议室座椅',0x38403e);
 lobbyMeeting(k,f,xy,theta,fl);
 f.ceiling(xy(819,1013),hi,theta,5.51,1.064);
 // Service + elevator space at the east end below the fourth floor.
 let eblock=rect(1212,1006,1448,1178);
 for(let e of edges(eblock)){
  if(e.i===0)continue;
  if(e.i===3)wall(e.p,e.q,fl,hi,'tint',dark,.25);
  else shaft(e.p,e.q,fl,hi,{door:e.i===2,label:'东翼入口',w:2.39,material:'tintedGlass',bars:[2.8,4.47]})
 }
 // East glass wing wraps the linear planted court.
 let E=polygon([[1187,345],[1739,515],[1645,811],[1187,683]]);
 for(let e of edges(E))if(e.i===3)shaft(e.p,e.q,fl,hi,{door:true,label:'东侧玻璃门',bars:[2.51,4.44]});else if(e.i===0||e.i===2)shaft(e.p,e.q,fl,hi,{door:e.i===2,label:'东侧大厅',pitch:1.06,material:'tintedGlass',bars:[2.72,4.43]});else wall(e.p,e.q,fl,hi,'tint',0x623d36,.25);
 let zen=polygon([[1263,488],[1555,579],[1542,668],[1231,570]]);
 for(let e of edges(zen))shaft(e.p,e.q,fl,hi,{bars:[3.81],material:'bentGlass'});
 for(let q of [[1230,401],[1432,435],[1619,694],[1564,740]])f.foliage(xy(...q),fl,1.34);
 for(let u of [1256,1328,1400,1472,1544])f.ceiling(xy(u,407+(u-1256)*.307),hi,wing,1.58,.46);
 let signP=G(1627,864);
 box('tint',signP,1.01,.71,fl,hi,0x673c31,wing,true);
 for(let [j,c] of [...'行政楼'].entries())panel(c,'',point(...signP,wing,0,.377),4.21-j*.709,.62,.62,wing,{pixels:256,weight:500});
 let letters=sign('ADMINISTRATION','',{pixels:1024,ratio:8.25});
 const logo=pos(point(...signP,wing,.339,.38),3.44);
 trim.put(new T.PlaneGeometry(1,1),letters,...logo,2.05,.194,1,[0,wing,-PI/2],0xffffff,false);
 spot('架空庭院',xy(1128,893),fl,xy(1009,729),2.12);
 spot('接待大厅',xy(939,720),fl,xy(810,792),1.21);
 spot('会议室',xy(762,957),fl,xy(818,1019),1.24);
 spot('东翼入口',xy(1407,1098),fl,xy(1366,716),4.93,{kind:'建筑'});
}


function upperLevels(k,f){
 const {b,inside,trim,box,shaft,wall,doorway,rail,floor,slash,steps,panel,planter,ground,pos,spot}=k;
 const elec=standard('磨砂钢门',0xaaa79a,.59,.54);
 const trimWhite=0xe2e5df;
 const east=(x,z)=>point(...xy(1133,281),wing,m*x,m*z);
 function row(a,c,y,h,opt={}){
  let {at,L}=line(a,c);
  if(L<.046)return;
  if(opt.glass){
   if(opt.sill)wall(a,c,y,y+opt.sill,'white',trimWhite,.198);
   shaft(a,c,y+(opt.sill||0),h,{frame:opt.frame||'darkMetal',pitch:opt.pitch||1.32,bars:[y+1.081,y+2.95],material:opt.mat||'tintedGlass',door:opt.door,label:opt.label,center:opt.middle});
   return
  }
  if(opt.gate){
   let center=opt.middle??L/2,w=opt.w||1.94;
   if(center>w/2+.2)row(a,at(center-w/2),y,h,{...opt,gate:false});
   if(L-center>w/2+.2)row(at(center+w/2),c,y,h,{...opt,gate:false});
   wall(at(center-w/2),at(center+w/2),y+2.88,h,'white',trimWhite);
   return
  }
  let n=Math.max(1,Math.floor(L/2.42)),len=L/n;
  for(let i=0;i<n;i++){
   let x=i*len,r=(((i+5)*7+Math.floor(y*4)+Math.round(a[0]))%7+7)%7;
   let l=Math.min(len*.68,[.76,1.72,1.06,1.23,.86,1.36,1.57][(r+i*4)%7]);
   let sill=.86+.27*((i+r)%4),height=[.87,1.37,1.89,.95,1.28][(r+2*i)%5];
   let top=Math.min(h-.35,y+sill+height);
   let u=at(x),s=at(x+(len-l)*.5),t=at(x+(len+l)*.5),v=at(x+len);
   wall(u,s,y,h,'white',trimWhite,.23);wall(t,v,y,h,'white',trimWhite,.23);
   wall(s,t,y,y+sill,'white',trimWhite,.23);wall(s,t,top,h,'white',trimWhite,.23);
   wall(s,t,y+sill,top,'darkMetal',0xffffff,.125,true,b,false);
   let w=line(s,t);
   for(let side of [-1,1]){
    let a=w.pos(.048,side*.071),b0=w.pos(.952,side*.071);
    wall(a,b0,y+sill+.054,top-.053,'smoked',0xffffff,.023,false,b,false)
   }
  }
 }
 const shell=(ring,y,h,glass,skip=[])=>{for(let e of edges(ring))if(!skip.includes(e.i))row(e.p,e.q,y,h,glass.includes(e.i)?{glass:true,sill:.52}:{});};
 function ceilingLine(A,B,y,n){
  let l=line(A,B);
  for(let i=0;i<n;i++)f.ceiling(l.pos((i+.5)/n),y,l.a,1.34,.235)
 }
 function nook(P,a,y,w,chairs=true){
  f.desk(P,y,a,w,.79,{chair:chairs,style:'office',fabric:0x515853,label:'靠窗座椅'});
  f.monitor(point(...P,a,0,-.127),y+.759,a,{on:false});
  let p=point(...P,a,.62,.076);
  for(let i=0;i<3;i++)box('white',p,.24,.33,y+.767+i*.037,y+.798+i*.037,[0x4b6668,0xb58959,0xd5d5c7][i],a+(i-1)*.087,false,trim,false)
 }
 // Western offices form two planted voids. The second court narrows above level two.
 const leftBase=rect(437,576,906,1361),leftC=rect(628,787,741,1164),shadow=col(0xa7aea1).multiplyScalar(1.71);
 const westStair=rect(483,577,609,629);
 for(let j of [1,2]){
  let lo=F[j],hi=F[j+1]-.264;
  let hole=j===1?leftC:rect(629,786,737,1161);
  let outline=j===1?leftBase:polygon([[437,576],[907,576],[907,1164],[1385,1164],[1385,1361],[437,1361]]);
  floor([outline,hole,westStair],lo);
  for(let e of edges(hole))row(e.p,e.q,lo,hi,{glass:e.i===1||e.i===3,sill:.335});
  if(j===1){
   row(xy(437,576),xy(720,576),lo,hi,{glass:true,sill:.53});
   shaft(xy(720,576),xy(782,576),lo,hi,{door:true,w:2.27,label:'西侧楼梯门'});
   row(xy(782,576),xy(906,576),lo,hi,{glass:true,sill:.53});
  }else row(xy(437,576),xy(906,576),lo,hi,{glass:true,sill:.53});
  row(xy(437,576),xy(437,1361),lo,hi,{glass:true,sill:.678});
  row(xy(437,1361),xy(j===1?906:1385,1361),lo,hi,{glass:true,sill:.355});
  row(xy(906,576),xy(906,1163),lo,hi,{gate:true,middle:10.07,w:2.08});
  if(j===1)row(xy(906,1163),xy(906,1361),lo,hi,{gate:true,middle:1.6,w:2.34});
  if(j===2){
   row(xy(906,1164),xy(1215,1164),lo,hi,{glass:true,sill:.247});
   row(xy(1385,1164),xy(1385,1361),lo,hi,{glass:true,sill:.47});
  }
  // Sash windows on the north corridor, with alternating side rooms.
  for(let i of [0,1]){
   let x=[628,742][i],xx=[742,905][i];
   wall(xy(x,576),xy(x,739),lo,hi,'white',0xf1f0e7,.155,true,inside);
   doorway(xy(x,740),xy(xx,740),lo,hi,{label:i===0?'会议室':'办公室',wood:i!==0,w:1.22,center:1.59});
   nook(xy((x+xx)*.5,613),theta,lo,2.29);
   if(i===0)f.bookcase(xy(687,731),lo,theta+PI,2.08,1.83,5);
   f.ceiling(xy((x+xx)*.5,668),hi,theta,2.26,.44)
  }
  ceilingLine(xy(489,761),xy(890,761),hi,6);
  wall(xy(437,740),xy(586,740),lo,hi,'white',0xe6e4dc,.178,true,inside);
  wall(xy(587,632),xy(587,740),lo,hi,'white',0xe6e6dc,.178,true,inside);
  for(let [v,v2] of [[787,963],[963,1162]]){
   let mid=(v+v2)/2;
   wall(xy(436,v),xy(579,v),lo,hi,'white',0xf0f1ec,.14,true,inside);
   doorway(xy(581,v),xy(581,v2),lo,hi,{label:'西区办公室',w:1.02,center:1.068,tag:false});
   nook(xy(481,mid),theta+PI*.5,lo,2.24);nook(xy(546,mid),theta-PI*.5,lo,2.24);
   f.ceiling(xy(522,mid),hi,theta,1.64,.364);
   wall(xy(742,v),xy(856,v),lo,hi,'white',0xf0f1ec,.14,true,inside);
   doorway(xy(856,v),xy(856,v2),lo,hi,{label:'办公室',w:1.088,center:1.051,tag:false});
   nook(xy(794,mid),theta,lo,1.86);f.ceiling(xy(796,mid),hi,theta,1.93,.31)
  }
  wall(xy(436,1162),xy(581,1162),lo,hi,'white',0xe7e5da);
  wall(xy(741,1162),xy(853,1162),lo,hi,'white',0xe7e5de);
  ceilingLine(xy(459,1190),xy(j===2?1221:896,1190),hi,j===2?10:6);
  let last=j===1?906:1382;
  let edgesX=j===1?[437,620,742,841,906]:[437,665,799,945,1101,1261,1384];
  for(let i=1;i<edgesX.length;i++){
   let x=edgesX[i-1],X=edgesX[i],u=(x+X)/2;
   if(i>1)wall(xy(x,1213),xy(x,1361),lo,hi,'white',0xe5e5dc,.14,true,inside);
   doorway(xy(X,1213),xy(x,1213),lo,hi,{label:i===1?'会客室':'办公室',w:1.054,tag:false});
   nook(xy(u,1323),theta+PI,lo,Math.min(2.22,(X-x)*m*.62),true);
   f.ceiling(xy(u,1278),hi,theta,1.97,.24)
  }
  f.foliage(xy(603,801),lo,1.11);
  for(let v of [791,1030,1272])lightDot(...pos(xy(875,v),lo+3.24),21,7.36,0xffdeb5);
  panel('行政楼  '+(j+1)+'F','WEST  WING',xy(844,742),lo+1.66,2.93,.696,theta,{bg:'#274441',pixels:512});
 }
 // Planted terrace at the roof of the low wing.
 let terrace=polygon([[437,576],[906,576],[906,1360],[436,1360],[436,1162],[745,1162],[745,787],[627,787],[627,944],[437,944]]);
 floor([terrace,westStair],F[3],'outdoorFloor',{uv:3.4});
 const opening=rect(437,944,627,1162);floor([opening],F[3]-.015,'outdoorFloor');
 for(let e of edges(terrace))if(![1].includes(e.i))rail(e.p,e.q,F[3],1.16,0x313938);
 for(let v of [637,734,1283]){
  for(let u of [522,685,834])planter(xy(u,v),F[3],5.14,2.503,theta,'bamboo',{h:.25,c:0x765a49,scale:.64})
 }
 for(let h of [9.93,14.11])rail(xy(906,763),xy(906,1114),h,1.08,frame);
 // Office block on the angled eastern wing. Paired rows of rooms around a three-storey lightwell.
 let eastVoid=[[191,155],[484,155],[484,263],[191,263]].map(q=>east(...q));
 let er=[[0,0],[689,0],[689,363],[0,363]].map(q=>east(...q));
 for(let j=1;j<=3;j++){
  let h=F[j],top=F[j+1]-.268;
  floor([er,eastVoid],h,'indoorFloor',{finish:col(0xd5d1c8).multiplyScalar(2)});
  row(er[0],er[1],h,top,{glass:true,sill:.26});
  row(er[1],er[2],h,top,{glass:true,sill:.26});
  row(er[2],er[3],h,top,{glass:true,sill:.18,gate:false,door:true,middle:(689-155)*m,label:'连廊玻璃门'});
  if(j===1)row(er[3],er[0],h,top,{glass:true,door:true,middle:(363-135)*m,label:'图书馆连桥门'});
  else row(er[3],er[0],h,top,{gate:true,middle:(363-294)*m,w:2.8});
  if(j===1)row(east(0,229),east(0,363),h,top,{gate:true,middle:3.46,w:2.09});
  for(let e of edges(eastVoid))row(e.p,e.q,h,top,{glass:true,sill:.37,pitch:1.07});
  for(let i of [0,1,2,3]){
   let x=[81,212,357,520,689][i],u=[81,212,357,520,689][i+1];
   wall(east(x,0),east(x,94),h,top,'white',0xe0e3df,.17,true,inside);
   doorway(east(x,94),east(u,94),h,top,{wood:i!==3,label:i===0?'讨论室':'办公室',w:1.12,tag:i===0});
   let mid=(x+u)/2;
   f.ceiling(east(mid,52),top,wing,2.11,.253);
   nook(east(mid,32),wing,h,2.26);
  }
  ceilingLine(east(45,125),east(675,125),top,9);
  ceilingLine(east(112,307),east(662,307),top,7);
  f.foliage(east(50,46),h,1.2);f.foliage(east(644,298),h,1.54);
  for(let u of [263,316,369,422]){
   f.seat(east(u,285),h,wing+PI,'sofa','天井旁坐下',0x656f65)
  }
  for(let u of [132,380,552])lightDot(...pos(east(u,127),h+3.35),27,7.88,0xffe5be);
 }
 floor([er,eastVoid],F[4],'outdoorFloor');
 for(let contour of [er,eastVoid])for(let e of edges(contour))rail(e.p,e.q,F[4],1.04,0x57615e);
 // Compact southeast tower and the glazed projecting meeting box.
 const SE=polygon([[1000,891],[1384,891],[1384,1164],[1211,1164],[1211,1023],[1000,1023]]),hole=rect(1270,896,1358,964);
 for(let j=1;j<=3;j++){
   let fl=F[j],hi=F[j+1]-.28;
   let ring=j<3?SE:polygon([[1000,891],[1384,891],[1384,1361],[906,1361],[906,1163],[1211,1163],[1211,1024],[1000,1024]]);
   const deck=j===3?polygon([[1213,891],[1384,891],[1384,1361],[906,1361],[906,1163],[1213,1163]]):ring;
   floor([deck,hole,rect(1273,967.5,1321,1023.5),rect(1325,967.5,1373,1023.5)],fl,'indoorFloor');
   for(let e of edges(ring)){
    if(e.i===0){
     row(e.p,e.q,fl,hi,{glass:true,door:true,middle:12.95,label:'内庭天桥门'})
    }else if(j<3&&e.i===2||j===3&&e.i===3){
      row(e.p,e.q,fl,hi,{gate:true,middle:j<3?5.71:9.05,w:2.18})
    }else if(j===1&&e.i===4)continue;
    else row(e.p,e.q,fl,hi,{glass:true,sill:.298})
   }
   if(j===2){
    const opts={label:'301 会议室',w:1.184,k:'administration-walnut',c:0x7e4c36,edge:0x4e3023};
    doorway(xy(1213,1024),xy(1213,957),fl,hi,{...opts,center:1.291});
    doorway(xy(1213,957),xy(1213,891),fl,hi,{...opts,center:2.342});
    boardroom(k,f,{id:301,a:theta+PI/2,h:fl,origin:xy(1000,957),width:132*m,length:213*m,ceiling:F[4]-.28});
    continue
   }
   if(j===3){
    wall(xy(1213,891),xy(1213,1024),fl-.28,hi,'administration-walnut',0x92583a);
    wall(xy(1092,1210),xy(1092,1361),fl,hi,'whiteWall',0xded9cd);
    const opt={label:'401 会议室',paired:true,w:1.706,wood:false,k:'whiteWall',c:0xe6e2d5,edge:0x453330};
    doorway(xy(1383,1210),xy(1234,1210),fl,hi,{...opt,center:2.46});
    doorway(xy(1234,1210),xy(1092,1210),fl,hi,{...opt,center:6.212});
    for(let x of [960,1044])nook(xy(x,1312),theta+PI,fl,2.17);
    boardroom(k,f,{id:401,a:theta-PI/2,h:fl,origin:xy(1380,1285),width:150*m,length:288*m,ceiling:hi});
    continue
   }
   doorway(xy(1213,1024),xy(1213,891),fl,hi,{label:'会议室',w:1.28,wood:false});
   f.desk(xy(1105,953),fl,theta,5.78,1.87,{slab:true});
   for(let j=0;j<5;j++)for(let i of [-1,1])f.seat(xy(1066+j*19.7,954+26.8*i),fl,theta+(i<0?PI:0),'office','会议桌旁',0x505653);
   f.ceiling(xy(1106,953),hi,theta,3.472,.37);
   lightDot(...pos(xy(1112,955),fl+3.16),34,9.42,0xffedd4)
 }
 let seRoof=polygon([[1000,891],[1384,891],[1384,1361],[906,1361],[906,1163],[1211,1163],[1211,1024],[1000,1024]]);
 floor([seRoof],F[4],'outdoorFloor');
 for(let e of edges(seRoof))rail(e.p,e.q,F[4],1.01,0x515a5a);
 box('concrete',xy(1317,982),6.74,8.61,F[4],F[4]+3.36,0xd8d5c8,theta,true);
 // Open terrace on the second level; upper levels use narrow metal bridges.
 floor([rect(907,1164,1384,1357)],F[1],'outdoorFloor',{finish:shadow});
 for(let [a,c] of [[[907,1357],[1384,1357]],[[1384,1357],[1384,1166]],[[908,1165],[1210,1165]]])rail(xy(...a),xy(...c),F[1],1.116,frame);
 for(let j of [1,2,3]){
  let a=east(155,362),c=xy(1237,893);
  slash(a,c,F[j],F[j],2.41,{pitch:.126});
  if(j>1)slash(xy(905,751),east(-1,294),F[j],F[j],2.69,{pitch:.122})
 }
 // Main north entry bridge spanning the library pond and road.
 let junction=east(0,135),Q=[-177.1,246.28],t1=[-177.10,267.23];
 slash(Q,t1,5.0,5.57,3.01,{edge:0x404842,pitch:.131});
 slash(t1,junction,5.57,F[1],3.01,{edge:0x404842,pitch:.131});
 for(let z of [255.5,263.57,272.31]){
    let x=-177.1+(z>268?.41:0);
    b.disk('chalk',...pos([x, z],2.566),.326,5.367,0,0xf2ede3,16);
    D.colliders.push({center:pos([x,z],2.55),cylinder:[5.32,.328]})
 }
 spot('图书馆连桥',[-177.1,255],5.24,[-177.1,280],7.31);
 spot('东翼连廊',east(238,124),F[1],east(650,124),1.54+F[1]);
 spot('三层庭院连桥',xy(1230,836),F[2],xy(876,761),F[2]+2.84);
 spot('屋顶花园',xy(861,1102),F[3],xy(650,680),F[3]+1.43);
}


function staircases(k,f){
 const {b,inside,trim,rail,slash,steps,wall,floor,box,shaft,doorway,ground,panel,pos,spot,planter}=k;
 // Broad outdoor stair with a return landing beside the north lobby.
 const low=xy(777,544),mid=xy(894,544);
 steps(low,mid,F[0],2.93,1.89,{n:17,edge:0x5c6967});
 floor([polygon([[890,458],[936,458],[936,566],[888,566]])],2.93,'outdoorFloor',{depth:.19});
 steps(xy(892,484),xy(783,484),2.93,F[1],1.83,{n:17});
 floor([polygon([[724,462],[783,462],[783,508],[774,523],[774,578],[724,578]])],F[1],'outdoorFloor',{depth:.23});
 rail(xy(724,462),xy(724,578),F[1],1.13,frame);
 // A controlled opening from the upper lobby to each landing.
 for(let [i,u] of [1297,1349].entries()){
  let [x,z]=xy(u,995.5);
  D.liftSpecs.push({x,z,yaw:theta,width:48*m,depth:56*m,levels:F.slice(0,4).map(y=>ground+y),label:'行政楼东翼 '+(i?'B':'A')+' 梯'});
 }
 spot('电梯厅',xy(1349,1051),F[0],xy(1349,990),1.42);
 // Switchback stair. The floor openings match the two flights, avoiding phantom floors.
 for(let i=0;i<3;i++){
   let lo=F[i],hi=F[i+1],half=(lo+hi)*.5;
   let A=xy(1271,912),B=xy(1346,912),C=xy(1346,947),D=xy(1271,947);
   steps(A,B,lo,half,1.56,{n:Math.round((half-lo)/.17),rails:false});
   steps(C,D,half,hi,1.56,{n:Math.round((hi-half)/.17),rails:false});
   rail(xy(1270,928),xy(1348,928),lo,1.03,frame,{to:half});
   rail(xy(1348,931),xy(1270,931),half,1.03,frame,{to:hi});
   floor([rect(1345,895,1382,967)],half,'inStone',{depth:.139});
   rail(xy(1380,896),xy(1380,965),half,1.09,frame);
   lightDot(...pos(xy(1252,936),lo+2.84),23,6.73,0xffeace)
 }
 for(let i=1;i<3;i++){
   let lo=F[i],hi=F[i+1],half=(lo+hi)*.5;
   steps(xy(608,616),xy(522,616),lo,half,1.33,{n:13,rails:false});
   steps(xy(522,590),xy(608,590),half,hi,1.33,{n:13,rails:false});
   floor([rect(480,578,523,629)],half,'inStone',{depth:.15});
   rail(xy(607,603),xy(521,603),hi,1.1,frame,{to:half,solid:false})
 }
 // The roof garden's arrival is marked with a small enclosed steel pavilion.
 floor([rect(473,572,622,634)],F[3]+2.75,'outdoorFloor',{depth:.131});
 for(let z of [575,632])shaft(xy(474,z),xy(623,z),F[3],F[3]+2.61,{material:'bentGlass',pitch:1.47});
 spot('东楼梯',xy(1241,1037),F[1],xy(1304,901),F[1]+1.7)
}
function grounds(k,f){
 let {r,b,box,wall,planter,ground,pos,trim,inside,rail,floor}=k;
 // Arrival forecourt and planted strips, following views from 创新路.
 let c=col(0x928f81).multiplyScalar(1.87);
 let plaza=[[-183.4,343.0],[-128.5,304.5],[-134.6,296.1],[-150.11,304.27],[-157.9,314.0],[-198.35,329.66]];
 floor([plaza],.031,'outdoorFloor',{depth:.084,solid:false,finish:c,uv:3.72});
 for(let [u,v,w,d] of [[341,994,5.31,15.28],[1311,1420,12,2.664],[1057,255,7.75,2.19],[1892,688,13.5,3.79]]){
   let angle=u>1800?wing+PI*.5:theta;
   planter(xy(u,v),.021,w,d,angle,'shrub',{h:.214,c:0x797a73})
 }
 for(let a of [[-139.54,293.8,6.5,3.72,.6],[-144.35,297.7,7.55,3.52,.58],[-150.3,301.9,6.8,3.45,.61]]){
  let [x,z,w,d,theta]=a;
  planter([x,z],0,w,d,theta,'shrub',{h:.24,c:0x858174});

 }
 // Two narrow strips separate the brick apron from the planting at the
 // south return. Sight lines stay clear at the revolving doors.
 const apron=(x,z,X,Z,w=.146)=>{
   const a=Math.atan2(z-Z,X-x),pt=(t,s)=>point(x,z,a,t,s);
   const L=Math.hypot(X-x,Z-z);
   floor([[pt(0,-w*.5),pt(L,-w*.5),pt(L,w*.5),pt(0,w*.5)]],.047,'outdoorFloor',{depth:.016,solid:false,finish:col(0xe2ded1),uv:.94});
 };
 apron(-174.314,335.784,-160.168,325.814,.209);
 apron(-169.85,335.287,-166.354,339.489,.172);
 apron(-175.851,329.843,-170.873,335.219);
 apron(-167.741,336.745,-155.255,325.743,.155);
 planter([-172.71,330.187],.034,3.526,2.267,.668,'shrub',{h:.112,c:0x89897a});
 planter([-164.22,325.323],.034,2.37,3.113,.666,'shrub',{h:.146,c:0x878780});
 // Granite at the south entrance continues to the small gap between
 // the lawn and the carriageway, meeting a square earth bed around the tree.
 {
   const x=-172.18,z=343.76,a=.774,pt=(u,v)=>point(x,z,a,u,v);
   const strip=(u,v,U,V,h,finish,uv=3.42)=>floor([[pt(u,v),pt(U,v),pt(U,V),pt(u,V)]],h,'outdoorFloor',{solid:false,depth:.035,finish:col(finish).multiplyScalar(1.72),uv});
   const bed=[pt(-.78,-.78),pt(.78,-.78),pt(.78,.78),pt(-.78,.78)];
   const ring=[pt(-3.047,-5.7),pt(6.27,-5.7),pt(6.27,2.057),pt(-3.047,2.057)];
   floor([ring,bed],.053,'outdoorFloor',{depth:.051,solid:false,finish:col(0xaaa697).multiplyScalar(2.04),uv:4.02});
   floor([bed],.011,'outdoorFloor',{solid:false,depth:0,finish:col(0x604939),uv:.917});
   for(const s of [-1,1]){
     strip(.801*s,-.818,.834*s,.818,.067,0xe9e5d9,.86);
     strip(-.826,.785*s,.826,.833*s,.067,0xe9e5d9,.86);
   }
   strip(-3.047,2.06,6.27,2.188,.056,0xd2cfc5,1.321);
   strip(-3.047,-.238,-.82,-.039,.056,0xb0aa9e);strip(.82,-.238,6.27,-.039,.056,0xb0aa9e);
   strip(-3.047,-4.829,6.27,-4.637,.058,0xe1e1d8);
 }
 // Small timber-clad flower tub left of the drive, survey 358.
 {
   const x=-168.745,z=342.034,a=.782,y=.055,at=local(a,x,z,ground+y),off=(u,v)=>point(x,z,a,u,v);
   const rnd=rng(358875)
   box('dark',[x,z],.637,.637,y-.005,y+.077,0x575754,a,true);
   box('tint',[x,z],.693,.693,y+.066,y+.584,0x734028,a,true);
   box('dark',[x,z],.66,.66,y+.58,y+.601,0x3f3022,a,false);
   for(let s of [-1,1]){
      for(let k=-1;k<=1;k+=2)box('tint',off(s*.35,k*.35),.041,.041,y+.039,y+.623,0xaeb7b6,a,false,trim);
      for(let i=0;i<5;i++){
        let q=y+.074+i*.102,tone=[0x99512d,0xa35b34,0x83462a,0x995732,0x934529][i];
        box('tint',off(s*.35,0),.019,.652,q,q+.097,tone,a,false,trim);
        box('tint',off(0,s*.35),.654,.019,q,q+.097,tone,a,false,trim);
      }
      for(let h of [.068,.579]){
        box('tint',off(s*.346,0),.044,.695,y+h,y+h+.042,0xc9cfca,a,false,trim);
        box('tint',off(0,s*.346),.695,.044,y+h,y+h+.042,0xc9cfca,a,false,trim);
      }
   }
   for(let i=0;i<125;i++){
     let u=.638*(rnd()-.5),v=.638*(rnd()-.5),h=.618+.131*rnd()-.25*(u*u+v*v);
     const [X,Y,Z]=at(u,v,h),bloom=col(rnd()<.31?0xb92a3b:0xd81b2b).multiplyScalar(.581+rnd()*.75);
     trim.oval('tint',X,Y,Z,.115,.046,.042,[rnd(),6.28*rnd(),rnd()],col(0x44642a).multiplyScalar(.69+rnd()*.78),4,false);
     if(i>17){
       for(let j=0;j<3;j++){
          let t=2.094*j+rnd()*.49;
          trim.oval('tint',X+Math.cos(t)*.016,Y+.068+.027*rnd(),Z-.016*Math.sin(t),.029,.016,.021,[rnd()*.7,t,.44],bloom,4,false)
       }
     }
   }
 }
 const x0=-172.83,z0=330.25;
 const pole=.708;
 for(let i=0;i<3;i++){
   let a=pole+TAU*i/3,at=point(x0,z0,a,1.041,.001),top=point(x0,z0,a,.096,.001);
   b.beam('dark',pos(at,.033),pos(top,2.506),.062,.055,0x776748);
 }
 for(let q of [[x0,z0,10.046],[-163.87,325.261,7.183],[-147.58,281.41,8.28],[-132.4,294.2,7.02],[-159.6,327.89,7.86],[-223.38,332.6,8.24],[-225.89,268.85,10.13]]){
   D.extraTrees??=[];D.extraTrees.push([q[0],q[1],0,q[2]])
 }
}
export function administration(root,climate){
 const d=D.g.buildings.find(o=>o.k==='1360556608');
 const k=kit('行政楼',d.y,d.c,{insideRange:146,detailRange:155,seed:34568}),f=furnishings(k);
 k.climate=climate;
 shading(k);
 pavilions(k,f);upperLevels(k,f);staircases(k,f);grounds(k,f);
 const res=k.finish();
 integrate('administration',res,[d],root,climate,1250)
}

