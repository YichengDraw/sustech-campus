// 1019 in the north wing. The lecture photo gives the right-hand window,
// blue drapes, recessed cove, pinstripe wall and two lecterns. Dimensions
// and the allocation of the two west window bays are an estimate.
import {PI,TAU,rand} from '../science/kit.js';
import {level} from './frame.js';
import {cutwall,section,steel,ivory} from './common.js';
import {machine,bottle} from './furnishings.js';
import {lectureBoard} from './courseArt.js';
import {forumFurniture} from './courseFurniture.js';

const Y=level(10),H=Y+3.178,Z=26.416,wall=9.517,L=12.714;
const screenX=4.917,screenZ=26.067,screenW=3.632,screenH=2.099,screenY=Y+1.967;
const white=0xf4f1ed,dark=0x222528,aluminium=0xa9aaa6,sand=0xddd3c6;
export const stagePlate={
 name:'1019 报告厅',range:[.3,12.688,9.458,26.414,Y+.009,H+.041],
 display:[screenX,screenY,screenZ,-screenW,'forum'],beam:Y+2.58,
 buttons:[[9.346,Y+1.451,22.936,-PI*.5],[9.346,Y+1.416,15.535,-PI*.5],[2.848,Y+1.293,26.074,PI]]
};

function envelope(k,art,doors){
 const {box,block,axis}=k;
 const side=axis(wall,Z,wall,L);
 const openings=[14.197,24.391].map(z=>[Z-z-.961,Z-z+.961,2.55]);
 cutwall(k,side,Y,3.24,openings,0xe3ddd1,.176);
 for(const [l,r] of openings){
   const u=(l+r)/2;
   doors.pair(side,u,r-l,'北楼 1019 报告厅',true,Y+.01);
   art.place(side,u,Y+2.776,1.578,.341,'1019  报告厅','SEMINAR ROOM',0);
   const f=axis(wall,L,wall,Z);
   const v=side.L-u;
   f.box('trim',v,Y+2.735,.119,.479,.189,.054,steel);
   f.side('courseSign',v-.226,v+.226,Y+2.657,Y+2.814,.15,0xffffff,art.label('安全出口','EXIT',4,202,76))
 }
 block('plaster',.229,Z-.093,wall+.058,Z+.093,Y,H+.084,sand,true);
 k.floor('marble',.32,L,9.435,26.317,Y+.012,0xded5ca,2.177);
 k.collision(4.88,Y+.004,19.514,9.11,.016,13.59);
 // Public corridor from the north lifts. Door spacing follows the grid; the
 // rooms behind these closed doors have no verified use or numbering.
 const wing=axis(10.259,73.156,10.259,Z+.062);
 cutwall(k,wing,Y,3.31,[],0xf0ece3,.177);
 block('plaster',.185,73.075,10.319,73.251,Y,H+.055,ivory,true);
 block('plaster',wall+.086,Z-.092,10.282,Z+.092,Y,H+.077,sand,true);
 block('trim',12.677,L,12.701,83.39,Y,Y+.104,0x9d938a);
 block('trim',.297,L-.02,12.684,L+.012,Y,Y+.121,0x9d938a);
 section(k,'北楼十层办公廊十楼',[9.3,12.61,12.77,80.19],Y,H,11.31,()=>{
   for(let i=0;i<8;i++){
     const u=2.479+i*5.83;
     const q=wing,w=1.19;
     q.box('honey',u,Y+1.195,.134,w,2.39,.137,0xb27f4b);
     q.box('honey',u,Y+1.167,.204,w-.092,2.334,.017,0xd4a16a);
     q.box('trim',u+.391,Y+1.073,.221,.053,.247,.045,steel);
     q.box('rail',u+.32,Y+1.08,.274,.211,.027,.03,steel);
     q.box('inside',u-.934,Y+1.182,.117,.119,.144,.05,0x413d38);
     const at=u+.834;
     q.box('honey',at,Y+1.195,.143,.489,2.39,.117,0xcf9556);
     q.box('inside',at,Y+1.179,.206,.404,2.272,.018,0xd5dedd);
     q.side('window',at-.188,at+.188,Y+.076,Y+2.312,.221,0xc0d3d0);
     q.box('trim',u+.228,Y+.084,.212,1.702,.132,.012,0xaa8f77)
   }
   for(let z=L+2.486;z<77.4;z+=5.831){
     k.beam('trim',[11.563,H-.209,z],[11.563,H-.183,z],.208,0xc6c6c3,1,20);
     k.beam('inside',[11.563,H-.224,z],[11.563,H-.212,z],.167,0x8e918f,1,20);
     k.beam('trim',[11.563,H-.228,z],[11.563,H-.226,z],.119,0xe3e0d9,1,20)
   }
   const end=axis(9.181,L,12.699,L);
   art.place(end,1.886,Y+1.638,1.735,.438,'北楼  ·  十层','NORTH  /  LEVEL 10',1,.029);
   for(let z of [73.339,46.771,27.233]){
     const blade=axis(10.415,z,12.59,z);
     art.place(blade,1.065,Y+2.644,1.743,.382,'↑   1019 报告厅','SEMINAR ROOM',0,.021);
     for(let i of [.42,1.712])blade.box('trim',i,Y+3.001,.026,.017,.491,.015,steel)
   }
   const ret=axis(12.69,31.589,10.439,31.589);
   art.place(ret,1.122,Y+2.664,1.702,.352,'↑   电梯厅','LIFTS',0,.024);
   for(let u of [.414,1.825])ret.box('trim',u,Y+3.018,.024,.017,.468,.015,steel)
 })
}
function curtains(k){
 const {box,face}=k;
 const rnd=rand(95782);
 const paint=0x344957;
 for(let [z,l,r] of [[16.317,.611,.926],[22.14,.544,1.746]]){
   const a=z-2.154,b=z+2.154;
   box('trim',.517,H-.11,z,.089,.061,5.072,steel);
   for(let [u,w]of [[a-.342,l+.342],[b-r,r+.342]]){
     const n=Math.ceil(w/.153),m=n*9;
     const phase=rnd()*1.2;
     const point=(i,t)=>{
       const q=i/m,theta=q*TAU*n+phase;
       const x=.548+.062*Math.cos(theta)+.025*t*Math.sin(theta*.784)+.007*Math.sin(theta*2.315+1.32);
       return [x,H-.134-(2.969-.019*Math.sin(theta*.145))*t,u+w*q+t*.025*Math.sin(theta*.238)]
     };
     for(let i=0;i<m;i++)for(let [s,t]of [[0,.077],[.077,.37],[.37,.986],[.986,1]]){
       const v=.762+.234*Math.cos((i+.5)*TAU*n/m+phase)+.037*rnd();
       const col=k.tint(paint,v*(t===1?.69:t<.1?.85:1));
       const A=point(i,s),B=point(i+1,s),C=point(i+1,t),D=point(i,t);
       face('fabric',A,B,C,D,col,[0,s,1,t,1,t+1,0,s+1]);
       face('fabric',B,A,D,C,k.tint(col,.92))
     }
     for(let j=0;j<n;j++)k.beam('trim',[.541,H-.121,u+j*w/n],[.536,H-.192,u+j*w/n],.0092,steel);
   }
   box('marble',.326,Y+1.027,z,.229,.063,4.337,0xe5e0d6)
 }
 // White power lead visible against the return next to the blue curtain.
 let p=[.531,H-.123,24.866];
 for(let i=1;i<=13;i++){
   const u=i/13,q=[.527-.117*Math.sin(PI*u),H-.122-.333*Math.sin(PI*u),24.866+.382*u];
   k.beam('inside',p,q,.0058,0xf2f2ee);p=q
 }
 box('inside',.441,H-.181,25.263,.101,.31,.139,white)
}
function cove(k){
 const {block,box,beam}=k;
 const shallow=0xf7f5ed;
 const x0=.349,x1=9.431,z0=12.705,z1=26.332;
 for(let [x,z,X,Z] of [[x0,z0,x1,z0+.491],[x0,z1-.475,x1,z1],[x0,z0+.49,.972,z1-.475],[x1-.476,z0+.49,x1,z1-.475]]){
   block('hall',x,z,X,Z,H-.195,H-.026,white)
 }
 for(let z of [z0+.584,z1-.572])box('glow',5.02,H-.096,z,7.969,.059,.089,0xffedd3);
 for(let x of [1.058,x1-.559])box('glow',x,H-.096,19.524,.088,.059,12.423,0xffefd9);
 for(let x of [.975,x1-.477])box('hall',x,H-.177,19.524,.139,.074,12.667,shallow);
 for(let z of [z0+.496,z1-.482])box('hall',4.975,H-.177,z,8.016,.074,.131,shallow);
 for(let z of [14.699,17.71,20.242,23.73])for(let x of [2.328,4.91,7.488]){
   box('trim',x,H-.014,z,1.266,.048,.347,0xbebbb2);
   box('glow',x,H-.041,z,1.206,.027,.294,0xfff8f1);
   for(let d of [-1,1])box('inside',x+d*.551,H-.057,z,.006,.009,.294,white)
 }
 for(let z of [16.137,22.14])for(let x of [1.755,7.064]){
   box('inside',x,H-.023,z,.564,.044,.564,0x656762);
   for(let i=0;i<6;i++)box('inside',x,H-.049,z+(i-2.5)*.093,.567,.035,.073,0xe9e5dd)
 }
 for(let z of [14,18.526,23.276])for(let x of [3.38,8.201]){
   beam('trim',[x,H-.059,z],[x,H-.022,z],.048,0xc9c7c3);
   beam('inside',[x,H-.085,z],[x,H-.056,z],.027,0xe2ded4)
 }
}
function stage(k,next){
 const {box,block,beam,axis,face,shape}=k;
 const wallCol=0xb5a99b;
 const wallF=axis(9.437,Z-.096,.312,Z-.096),u=9.437-screenX;
 wallF.box('acoustic',u,Y+1.536,.094,5.755,3.063,.181,0xdbd3cb);
 for(let i=0;i<4;i++){
   const x=i<2?.474+i*.827:7.992+.762*(i-2);
   box('plaster',x+.37,Y+1.495,26.299,.761,2.979,.092,0xd6c8bc)
 }
 wallF.box('trim',u,Y+.041,.194,5.755,.071,.04,0xb3a99d);
 for(let d of [-1,1]){
   const x=screenX+3.887*d;
   box('inside',x,Y+2.119,26.241,1.864,.007,.013,wallCol);
   for(let h of [1.35,2.136])box('inside',x,Y+h,12.753,1.848,.012,.012,wallCol);
 }
 for(let x of [1.217,2.018,7.825,8.62]){
   box('inside',x,Y+1.494,26.243,.009,2.951,.012,0xbab0a5)
 }

 for(let z=15.818;z<23.17;z+=1.042)box('inside',9.421,Y+1.415,z,.01,2.75,.012,0xc5b9af);
 box('inside',9.417,Y+2.102,18.908,.018,.008,7.301,0xaeaaa4);
 // The black screen surround floats slightly in front of the acoustic battens.
 box('inside',screenX,screenY,screenZ+.028,screenW+.112,screenH+.139,.036,0x1b1b1e);
 wallF.side('forum',u-screenW/2,u+screenW/2,screenY-screenH/2,screenY+screenH/2,Z-.096-screenZ,0xffffff);
 box('trim',screenX,Y+.867,screenZ,screenW+.168,.029,.053,0xc1c0bc);
 box('inside',screenX,H-.16,screenZ,screenW+.273,.141,.129,0x282728);
 // Wall-mounted PTZ camera and small receiver to the right of the projection.
 const x=2.614;
 box('seatBase',x,Y+2.106,26.051,.223,.024,.19,dark);
 box('seatBase',x,Y+2.121,26.11,.104,.124,.047,dark);
 beam('seatBase',[x,Y+2.112,26.036],[x,Y+2.16,26.036],.074,0x171818,1,16);
 shape('seatBase','sphere',[x,Y+2.197,26.036],[.143,.14,.124],dark);
 beam('seatBase',[x,Y+2.197,25.994],[x+.007,Y+2.192,25.942],.048,0x181818,1,15);
 beam('rail',[x+.007,Y+2.192,25.941],[x+.008,Y+2.191,25.937],.028,0x344555,1,15);
 box('beacon',x-.044,Y+2.148,25.975,.008,.006,.008,0x81db96);
 for(let s of [-1,1])box('seatBase',x+s*.076,Y+2.168,26.037,.019,.077,.067,dark);
 for(let x of [2.746,2.846,6.783,7.283,7.39]){
   box('inside',x,Y+.239,26.132,.091,.094,.023,0xede6da);
   for(let d of [-1,1])box('inside',x+d*.008,Y+.251,26.118,.005,.012,.01,0x55504e);
   box('inside',x,Y+.225,26.118,.004,.012,.01,0x55504e)
 }
 for(let x of [1.289,8.556]) {
   box('seatBase',x,Y+2.568,25.997,.273,.418,.248,dark);
   box('inside',x,Y+2.568,25.869,.236,.372,.015,0x202021);
   for(let y of [2.505,2.681])beam('seatBase',[x,Y+y,25.86],[x,Y+y,25.849],y<2.61?.072:.029,0x27272a,1,18)
 }
 // Ceiling projector and offset lens.
 beam('trim',[screenX,H-.224,20.969],[screenX,H,20.969],.029,aluminium);
 box('inside',screenX,H-.217,20.969,.512,.151,.434,0xe6e1da);
 box('seatBase',screenX,H-.233,21.189,.442,.086,.013,dark);
 beam('trim',[screenX+.149,H-.223,21.173],[screenX+.149,H-.223,21.227],.048,0x252930,1,16);
 beam('beacon',[screenX+.149,H-.223,21.228],[screenX+.149,H-.223,21.235],.033,0xa8bfd6,1,16);
 for(let i=-5;i<=5;i++)box('seatBase',screenX+i*.023,H-.216,20.749,.014,.073,.009,0x4e5259);
 // Mahogany lectern with mitred hood. The slim, lighter second stand
 // sits in the rear corner, as in the department's photograph.
 const x0=1.973,z=24.71,red=0x603938;
 box('panel',x0,Y+.061,z,.871,.103,.539,red);
 box('panel',x0,Y+.476,z,.534,.804,.387,red);
 box('panel',x0,Y+.858,z,.694,.082,.476,0x4d2f2f);
 const ring=(y,w,d)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x0+a*w*.5,Y+y,z+b*d*.5]);
 const r=ring(.879,.652,.434),s=ring(1.003,1.111,.606);
 for(let i=0;i<4;i++)face('panel',r[i],s[i],s[(i+1)%4],r[(i+1)%4],0x593335);
 box('panel',x0,Y+1.025,z,1.123,.064,.63,red);
 box('panel',x0,Y+1.094,z-.293,1.134,.175,.07,0x673c40);
 for(let d of [-1,1])box('panel',x0+d*.536,Y+1.072,z+.017,.055,.118,.569,0x60373b);
 machine(k,x0-.032,Y+1.059,z-.018,0);
 const led=0x36383a;
 box('seatBase',x0+.302,Y+1.069,z+.063,.087,.032,.192,led);
 box('beacon',x0+.302,Y+1.087,z+.064,.062,.004,.096,0x689695);
 for(let v of [-1,1])box('trim',x0+.299+v*.017,Y+1.088,z+.133,.021,.008,.015,0xa3a19f);
 beam('seatBase',[x0-.356,Y+1.056,z+.07],[x0-.37,Y+1.383,z+.016],.008,dark);
 beam('seatBase',[x0-.37,Y+1.383,z+.016],[x0-.221,Y+1.46,z+.236],.009,dark);
 beam('seatBase',[x0-.221,Y+1.46,z+.236],[x0-.191,Y+1.469,z+.287],.019,0x272629);
 k.collision(x0,Y+.592,z,1.071,1.17,.601);
 k.interact([x0+.306,Y+1.10,z+.068],'切换 1019 投影',next,2.479);
 const sx=2.672,sz=25.804;
 box('honey',sx,Y+.046,sz,.638,.072,.419,0xcc975e);
 box('honey',sx,Y+.558,sz,.427,1.019,.261,0xc38f50);
 box('inside',sx,Y+.545,sz-.145,.231,.82,.033,white);
 box('honey',sx,Y+1.071,sz,.737,.088,.416,0xc19363);
 k.collision(sx,Y+.545,sz,.679,1.09,.391)
}
export function northForum(k,art,doors,P){
 envelope(k,art,doors);
 const next=lectureBoard(k);
 const area=[.309,L,9.524,26.35];
 const stageMesh=section(k,'1019 报告厅设备',area,Y,H,33,()=>{
    curtains(k);cove(k);stage(k,next)
 });
 let seats;
 const scope=section(k,'1019 报告厅休息座',area,Y,H,20,()=>{
    seats=forumFurniture(k,P)
 });
 k.spawn('工学院北楼 1019 报告厅',[4.86,Y+1.679,13.147],[4.573,Y+1.667,25.961],
    '向讲台走近可切换流线演示，门边面板可调灯。窗帘、投影和桌椅参考校方现场照片，开间与排布为估计。','室内');
 return {seats,scope,stageMesh}
}
