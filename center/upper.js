import {slots} from './openings.js';
import {auditorium} from './lecture.js';
import {readingLamps} from './taskLight.js';
import {training} from './seminar.js';
import {discussions} from './study.js';
import {rocker} from './rocking.js';
// Yidan Library upper floors. Bay locations, room numbers and seat programs
// were transcribed from the library's four public floor guides.
import * as T from 'three';
import {PI,TAU,rad,arc,contains,clamp,mix,shift,at,distance,yaw,p3,edgeLoop,boxRing} from './kit.js';
import {upper,void3,void4,skyVoid,roofY} from './plan.js';
import {rail,partition,curtain,recLight,column,furnitureBase} from './parts.js';
import {carpetArea,chair,lounge,coffee,table,smallItems,monitor,plant,notice,shelf,overhead} from './furniture.js';
const oak=0x865e47,coal=0x28292b,metal=0x404649;
const accent=[0xe3a653,0x609499,0xb6b858,0x798db4,0xb56f5a,0xca9b65,0xb8ac72];
const chairs=[0xd7e3d7,0x7caab0,0xc66649,0x8d9f67,0xd6bf92];
function commons(k){
 discussions(k);
 // Informal collaboration bays 313–319, with shared writable screens.
 const places=[[-178.128,-29.012],[-174.373,-29.012],[-178.128,-24.845],[-174.373,-24.845],[-178.128,-20.61],[-174.373,-20.61],[-174.373,-16.375]];
 for(let i=0;i<places.length;i++){
  const p=places[i],a=[p[0]-1.484,p[1]-1.94],b=[p[0]+1.484,p[1]-1.94],color=accent[i];
  partition(k,a,b,10,2.031,color,.089);
  k.wall(a,b,10.86,1.039,.017,0xe8e9df,'desk',false,false,.056);
  k.box([p[0],p[1]-1.861],11.41,1.408,.842,.053,0x414847,'alum');
  k.box([p[0],p[1]-1.821],11.413,1.314,.753,.037,0x6c8283,'desk');
  notice(k,at(a,b,.142,.078),at(a,b,.858,.078),12.193,(313+i)+'  协作学习',{h:.248,bg:'#8c7254'});
  if(i%2===0)table(k,p,10,0,2,{width:1.908,depth:.86,lamps:false,props:.3,chairColor:[color,0xd48e55],label:'在协作区学习'});
  else {
   coffee(k,p,10,.466,.548,0xdcccaf);
   for(const s of [-1,1])lounge(k,[p[0]+s*1.018,p[1]],10,s*PI/2,color);
  }
 }
}
function floorLamp(k,p,y){
 k.cyl(p,y+.028,.193,.051,0x713633,'alum');
 k.cyl(p,y+.856,.016,1.679,0x993333,'alum',false,false,'tube');
 k.cyl(p,y+1.624,.237,.301,0xb13d35,'textile',false,false,'round');
 k.cyl(p,y+1.478,.215,.032,0xffcb9d,'lamp',false,false,'round');
 k.light(p,y+1.411,3.41,4.5);
}
export function third(k,helpers){
 if(!k.mm.studyLED)k.mm.studyLED=new T.MeshStandardMaterial({color:0xfffaed,roughness:.306,emissive:0xffebc8,emissiveIntensity:2.694});
 auditorium(k,helpers);training(k);commons(k);
 const core=[[-190.193,-66.584],[-180.317,-63.707],[-185.66,-50.309],[-196.324,-52.891]];
 helpers.enclosure(k,core,10,4.29,0xd5c6ad,{1:{sign:'楼梯间  Stairs',width:1.617}});
 for(const z0 of [-47.427,-38.341]){
  for(let j=0;j<3;j++)for(const x of [-178.293,-175.399]){
   table(k,[x,z0+j*2.731],10,0,2,{width:2.285,depth:1.032,props:.378,chairColor:[0xdfd5c7,0xd67458,0x7e746e],label:'安静学习'});
  }
 }
 for(const z of [-55.471,-53.523,-51.575,-49.627,-40.118,-30.637]){
  const x=z<-49?-180.572:-176.685;
  if(z===-30.637)continue;
  shelf(k,[x,z],10,0,z<-49?5.532:5.181,{height:1.46,frame:0xc5ac8a});
 }
 // West-facing lounge at the stair landing and red lamps by the south glazing.
 for(const [x,z,t] of [[-192.176,-47.283,.41],[-195.158,-42.429,1.712],[-186.426,-46.615,.174]]){
  helpers.groupLounge(k,[x,z],10,t,3,1.123);
 }
 for(const [x,z,t]of [[-169.052,-1.342,2.83],[-166.731,-1.197,3.37],[-174.732,-5.945,2.37],[-177.421,-9.417,2.591],[-164.344,-5.717,-1.429]]){
  rocker(k,[x,z],t);
  floorLamp(k,shift([x,z],t,.73,-.044),10);
 }
 helpers.groupLounge(k,[-168.337,-6.248],10,.782,3);
 for(const p of [[-167.37,-3.646],[-182.8,-43.91],[-173.226,-35.922],[-176.456,-21.676],[-189.746,-48.702]])k.light(p,13.36,19,10);
 k.spawn('一丹三层协作学习区',[-172.883,-11.344],10,[-175.133,-25.37],11.504);
}
function acousticWall(k,a,b,foot=19.056,side=0){
 const L=distance(a,b),n=Math.ceil(L/1.011);
 const A=(x,d=0)=>at(a,b,x/L,d),P=(x,y,d)=>p3(A(x,d),y);
 // The coloured inner lining is behind the splayed veneer returns. A
 // section normal to the east wall is deeper than one through the west.
 const colors=Array.from({length:n},()=>k.blend(0x966447,.075));
 const face=[-.187,-.271,-.283][side],glass=.089;
 const block=(x,z,low,top,depth,c,m='wood',off=0)=>{
  if(z-x>.001&&top-low>.001)k.wall(A(x),A(z),low,top-low,depth,c,m,false,false,off);
 };
 const holes=[],cuts=[];
 for(const [x,w,...ys]of slots[side])for(let i=0;i<ys.length;i+=2){
  const y=ys[i],h=ys[i+1],p=x-.5*w,q=x+.5*w;
  // The west cheek turns towards the reader. Near the south corner a
  // pair of openings sit within the same vertical panel at two heights.
  const left=Math.max(.008,p-[.329,.198,.092][side]);
  const right=Math.min(L-.007,q+[.065,.142,.387][side]);
  holes.push({x,w,p,q,y,h,left,right,sill:y-.061,head:h+.064});
  cuts.push(left,right);
 }
 for(let i=0;i<=n;i++)cuts.push(i*L/n);
 cuts.sort((x,y)=>x-y);
 for(let i=1;i<cuts.length;i++){
  const p=cuts[i-1],q=cuts[i];
  if(q-p<.0005)continue;
  const center=(p+q)*.5,idx=Math.min(n-1,Math.floor(center*n/L));
  const stop=roofY(...A(center))-.309;
  const gaps=holes.filter(r=>r.left<center&&center<r.right).sort((a,b)=>a.sill-b.sill);
  function skin(low,high){
   high=Math.min(high,stop);
   if(high<=low+.001)return;
   block(p,q,low,high,.126-face,colors[idx],'wood',.5*(face+.126));
   // Flush butt joints only. Narrow brass-toned sill returns below.
   for(const h of [20.623,22.194,23.78,25.361,26.945])
    if(h>low+.011&&h<high-.011)block(p,q,h-.0015,h+.002,.004,0x724833,'read',face-.002);
   if(p>.001&&Math.abs(p*n/L-Math.round(p*n/L))<.0001)
    block(p,p+.003,low,high,.004,0x6b4232,'read',face-.002);
  }
  let low=foot;
  for(const item of gaps){skin(low,item.sill);low=Math.max(low,item.head);}
  skin(low,stop);
 }
 const sideUV=[[.08,.13],[.08,.91],[.43,.91],[.43,.13]],trimUV=[[0,0],[0,.22],[1,.22],[1,0]];
 for(const {x,w,p,q,y,h,left,right,sill,head} of holes){
  const lb=P(left,sill,face),lt=P(left,head,face),rb=P(right,sill,face),rt=P(right,head,face);
  const back=glass-.021,bp=P(p,y,back),tp=P(p,h,back),bq=P(q,y,back),tq=P(q,h,back);
  k.face([lb,lt,tp,bp],0x96684a,'wood',sideUV);
  k.face([rb,bq,tq,rt],0x855438,'wood',sideUV);
  k.face([lb,bp,bq,rb],0xb47f53,'wood',trimUV);
  k.face([lt,rt,tq,tp],0x805637,'wood',trimUV);
  block(left-.007,right+.007,sill-.015,sill+.006,.037,0xbc835b,'wood',face-.012);
  block(p,q,y-.011,y+.012,.062,0xe9d1b5,'desk',glass-.038);
  for(const d of [p,q])block(d-.016,d+.016,y-.031,h+.028,.071,0x978a77,'alum',glass-.006);
  for(const t of [y,h])block(p,q,t-.018,t+.018,.062,0x969998,'alum',glass);
  if((side===2&&h-y>1.22)||(side===1&&h>22.1))
   block(p,q,y+(h-y)*.592,y+(h-y)*.624,.039,0xafb8bc,'alum',glass-.036);
  k.panel(A(p,glass),A(q,glass),y,y,h,h,0xe2eef6,'daylight');
 }
 block(.001,L-.001,foot-.12,foot+.001,.131-face,0xebe7de,'desk',(.131+face)*.5);
}

function slices(r,z){
 const span=[];
 edgeLoop(r,(a,b)=>{
  if((a[1]>z)!==(b[1]>z))span.push(mix(a[0],b[0],(z-a[1])/(b[1]-a[1])));
 });return span.sort((a,b)=>a-b);
}
function ceilingBaffles(k){
 // Individual timber fins under the slope. At the atrium every fin stops at
 // the roof-light frame, leaving the glazed aperture clear down to the steps.
 for(let z=-74.947;z<1.43;z+=.157){
  const range=slices(upper.yidan,z),hole=slices(skyVoid,z);
  if(range.length<2)continue;
  const y=roofY(0,z)-.522,span=hole.length===2?[[range[0],hole[0]],[hole[1],range[1]]]:[range];
  for(const [x0,x1] of span)if(x1-x0>.684){
   const stain=k.blend(0x966849,.127);
   if(z>-12.93 && z<.57 && x1> -162.51 && x0< -166.91){
    // The east ceiling return has shallow louvres across the reflected
    // daylight ribbon. Keep the enclosure, lamp rails and roof intact.
    const lo=x0+.2085,hi=x1-.2085,end=hi-3.97;
    k.box([(lo+end)*.5,z],y,end-lo,.261,.057,stain,'wood');
    k.box([(end+hi)*.5,z],y-.073,hi-end,.115,.059,stain,'wood');
    k.box([end-.003,z],y-.035,.021,.188,.149,0x57423a,'alum');
    const t=z+.0785,m=end+1.982;
    // A shallow glass roof above the timber louvres. At the edge of
    // the atrium the reflected bay frames are visible through the gaps.
    const lightY=roofY(m,t)-.497;
    k.box([m,t],lightY,3.875,.013,.156,0x7f929d,'daylight');
    if(Math.round((z+74.947)/.157)%11===0)
     k.box([m,t],lightY-.067,3.885,.121,.091,0x39373a,'alum');
    for(const u of [-1.837,-.678,.55,1.766])k.box([m+u,t],lightY-.029,.046,.048,.157,0x5b6268,'alum');
   }else k.box([(x0+x1)*.5,z],y,x1-x0-.417,.261,.057,stain,'wood');
  }
 }
 const pitch=Math.atan(.112),rot=new T.Quaternion().setFromEuler(new T.Euler(-pitch,0,0));
 for(let x=-194.37;x<-163;x+=2.84){
  for(let z=-73.45;z<.818;z+=1.761){
   const p=[x,z],y=roofY(x,z)-.717;
   if(!contains(upper.yidan,p)||contains(skyVoid,p))continue;
   if(!contains(upper.yidan,[x,z-.87])||!contains(upper.yidan,[x,z+.87]))continue;
   k.box(p,y,.112,.095,1.773,0x302f30,'alum',rot);
   if(z>-17.1){
    k.box(p,y-.029,.132,.018,1.773,0x171819,'alum',rot);
    k.cyl(p,y-.045,.071,.033,0x282627,'alum',false,false,'tube');
    k.cyl(p,y-.071,.044,.014,0xe9e2d7,'alum',false,false,'tube');
   }
   k.cyl(p,y-.069,.046,.032,0xffedc4,'lamp',false,false,'tube');
  }
 }
}
// The white end pier and open cubbies sit on the return of the
// west window wall below the clerestory. All furniture faces the desk rows.
function grandBays(k){
 const a=[-178.631,-8.33],b=[-179.774,-9.837],turn=yaw(a,b);
 const P=(u,v)=>shift(at(a,b,.5),turn,u,v);
 const box=(u,v,y,w,d,h,c,m='read')=>k.box(P(u,v),15+y,w,h,d,c,m,turn);
 k.wall(a,b,15.009,3.997,.589,0xf3f0e9,'read',true,true);
 k.wall(a,b,15.013,.123,.617,0x756d62,'alum');
 box(-.314,.298,1.379,.821,.014,1.389,0xcbc9be);
 box(-.314,.31,1.379,.793,.014,1.364,0xf2f1ec);
 box(.027,.339,1.274,.023,.039,.123,0x635e54,'alum');
 notice(k,P(-.678,.339),P(-.206,.339),16.587,'消火栓',{h:.225,txt:'#f9e8de',bg:'#9f271f',c:0x93241f,fs:42});
 box(-.442,.348,1.412,.46,.017,.114,0x90241b);
 for(let i=0;i<3;i++)box(-.452,.36,1.389+.022*i,.298+.028*i,.006,.007,0xf0d5c9);
 box(.431,.317,1.839,.127,.043,.396,0x383c39,'alum');
 box(.431,.34,1.866,.104,.016,.254,0xd4d0c6);
 box(.431,.346,1.714,.091,.013,.039,0x812a24);
 notice(k,P(.019,.318),P(.442,.318),15.502,'← 安全出口',{h:.153,txt:'#ecfbf7',bg:'#0d533a',c:0x39433f,fs:39});
 box(.417,.334,3.494,.152,.081,.085,0xe3e5df);
 box(.417,.387,3.487,.126,.036,.019,0x514942);
 for(let s of [-1,1])k.box(P(.761*s,.295),17.06,.009,4.084,.012,0xc5bfb4,'alum',turn);
 const centre=[-176.207,-5.815],S=(u,v)=>shift(centre,turn,u,v);
 const bay=(u,v,y,w,d,h,c,m='wood')=>k.box(S(u,v),15+y,w,h,d,c,m,turn);
 bay(0,-.158,.528,1.921,.03,1.043,0x865333);
 for(let i=-3;i<=3;i++)bay(i*.315,0,.533,.027,.343,1.014,0xb0734c);
 for(let j=0;j<=3;j++)bay(0,0,.038+j*.332,1.934,.351,.025,0xc68457);
 k.solidBox(centre,15.528,1.958,1.045,.347,turn);
 for(let i=0;i<3;i++){
  const u=(i-1)*.646;
  bay(u,.019,1.137,.215,.215,.202,0xeae6d8,'desk');
  bay(u,.019,1.242,.205,.205,.007,0x35291e,'read');
  for(let j=0;j<9;j++){
   const q=j*2.398,s=.088+.073*(j%4)*.37,point=S(u,.019);
   const a=[point[0],16.246,point[1]],b=[point[0]+Math.cos(q)*s,16.323+.027*(j%5),point[1]+Math.sin(q)*s];
   k.rod(a,b,.0034,0x505d21,'read');
   const turn=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(Math.cos(q),.45,Math.sin(q)).normalize());
   k.primitive('round',[b[0],b[2]],b[1],.063,.116,.051,[0x40692e,0x618d2f,0x789840][j%3],'read',turn);
  }
 }
 const axis=[-171.349,-7.738];
 k.cyl(axis,roofY(...axis)-.728,.449,.06,0x413d38,'alum',false,false,'round');
}
function ceilingGlaze(k){
 k.mm.daylight=new T.MeshBasicMaterial({color:0xf0f7ff,transparent:true,opacity:.801,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 k.mm.daylight.onBeforeCompile=s=>{
  s.uniforms.cNight=k.night;
  s.fragmentShader='uniform float cNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a*=1.-.949*cNight;outgoingLight*=2.252-2.215*cNight;\n#include <opaque_fragment>');
 };
}
function grand(k){
 const p=[[-183.83,-14.315],[-172.189,1.019],[-162.265,1.681],[-162.511,-14.946]];
 for(let i=0;i<3;i++)acousticWall(k,p[i],p[i+1],19.056,i);
 // 100 facing desk seats and nine at the east window.
 const right=-164.712;
 for(let j=0;j<5;j++){
  const n=14-2*j,w=n*.984;
  const p=[right-w*.5,-12.182+2.948*j];
  table(k,p,15,0,n,{width:w,depth:1.311,lamps:false,modesty:true,color:0xf3cb96,material:'wood',chairColor:0xeeeae0,frame:0x8f8271,props:.648,label:'在研习大厅阅读'});
  readingLamps(k,p,w,n);
 }
 table(k,[-162.853,-7.564],15,-PI/2,9,{width:9.632,depth:.633,lamps:false,modesty:true,sides:[1],color:0xd8b792,material:'wood',label:'在窗边阅读'});
 column(k,[-171.349,-7.738],15,roofY(-171.349,-7.738)-.311,.436);
 grandBays(k);
 for(const [x,z,h]of [[-171.78,.62,1.241],[-163.348,.875,1.569],[-180.137,-11.762,1.235],[-163.03,-13.729,1.449]])plant(k,[x,z],15,h);
 k.spawn('一丹四层研习大厅',[-179.46,-15.654],15,[-168.54,-5.127],18.208);
}
function quiet(k,{enclosure,groupLounge}){
 const office=[[-190.512,-65.029],[-182.327,-62.286],[-185.967,-53.243],[-195.029,-54.021]];
 enclosure(k,office,15,3.773,0xd5c4ae,{1:{sign:'饮水点',width:1.42}});
 k.slab(office,18.844,.196,0xcebcaa,'floor',[],{collision:false,cast:false});
 const opts={width:6.075,depth:1.115,chairColor:[0xe1d5bf,0xd37853,0xbeb6a6],props:.417,label:'安静学习',frame:0x746855};
 for(const [x,z,n]of [[-166.658,-60.831,8],[-175.649,-54.571,4],[-175.649,-28.191,4]]){
  for(let j=0;j<n;j++)table(k,[x,z+j*2.812],15,0,6,opts);
 }
 for(let i=0;i<6;i++)shelf(k,[-175.693,-40.476+i*1.816],15,0,5.966,{height:1.432,frame:0xb3916a});
 for(let j=0;j<4;j++)table(k,[-184.649,-72.567+j*2.58],15,0,4,{...opts,width:4.088,depth:1.003});
 for(let j=0;j<2;j++)table(k,[-177.324,-66.044+j*2.725],15,0,5,{...opts,width:4.817,depth:1.061});
 for(let i=0;i<3;i++){
  table(k,[-190.799,-50.21+i*2.898],15,-.104,2,{...opts,width:2.347,depth:1.007});
 }
 for(let i=0;i<6;i++)lounge(k,[-195.544+i*.061,-49.947+i*2.343],15,-1.63,i%2===1?0xac6753:0x8e8a72,'窗边安静阅读');
 for(const [x,z]of [[-181.683,-57.091],[-173.528,-58.676],[-180.812,-47.756],[-186.912,-50.574],[-181.454,-20.368]])plant(k,[x,z],15,1.548);
 for(const [x,z]of [[-173.142,-60.228],[-181.255,-47.155],[-184.574,-67.891],[-173.665,-26.272],[-189.751,-45.966]])column(k,[x,z],15,roofY(x,z)-.29,.329);
 k.spawn('一丹四层书架与自习区',[-180.472,-44.196],15,[-173.361,-34.628],16.429);
}
export function fourth(k,helpers){
 ceilingGlaze(k);ceilingBaffles(k);quiet(k,helpers);grand(k);
 for(const p of [[-172.52,-8.142],[-176.552,-16.966],[-167.12,-3.209],[-173.725,-26.978],[-172.571,-36.98],[-175.438,-46.707],[-167.63,-49.011],[-168.639,-56.963],[-175.787,-63.524],[-189.634,-48.841]]){
  k.light(p,18.197,23,12,0xffe7cb);
 }
}
