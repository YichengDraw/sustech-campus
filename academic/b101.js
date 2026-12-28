import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {G,axes,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,plane,railing,grille} from './fabric.js';
import {sound,machine,pad,bottle} from '../engineering/furnishings.js';

export const B101=axes('B101','人文社科 B101 报告厅',8.1,-13.72,-90,0,6.543,16.2);
const W=B101.w,D=B101.d,x0=W*.5,Y=G;
const baseColor=0x2a2c2d;
function foldingChair(k,x,z,col,front){
 const p=(dx,h,d)=>[x+dx,Y+h,z+d];
 k.shape('fabric','cushion',p(0,.443,-.003),[.45,.077,.429],col);
 k.shape('seatBase','cushion',p(0,.709,.216),[.459,.051,.456],0x242425,0,PI*.5-.124);
 k.shape('fabric','cushion',p(0,.718,.188),[.441,.045,.428],col,0,PI*.5-.124);
 k.shape('seatBase','box',p(0,.765,.246),[.439,.067,.036],0x191b1e,0,-.124);
 for(let s of [-1,1]){
   for(let dir of [-1,1]){
     const u=s*.204;
     k.shape('seatBase','box',p(u,.226,dir*.143),[.022,.449,.025],0x242529,0,-dir*.148);
     k.shape('inside','box',p(u,.035,.17*dir),[.033,.051,.044],0x191c20)
   }
   k.shape('seatBase','box',p(s*.213,.543,.19),[.021,.221,.034],0x333337,0,-.19);
   k.shape('seatBase','box',p(s*.216,.6,.041),[.024,.036,.298],0x34353a);
   k.shape('seatBase','box',p(s*.213,.522,-.076),[.021,.159,.026],0x303033)
 }
 k.floor('shadow',x-.371,z-.353,x+.371,z+.353,Y+.012,0x292319,.742,.706,0,0);
 k.seat(x,Y+.483,z,0,front?'报告厅前排':'坐下听讲')
}
function writingTable(k,x,z,width,front=true){
 const steel=0xe9e9e4,low=front?1:-1;
 k.box('inside',x,Y+.729,z,width,.046,.536,0xf8f7f2);
 k.box('trim',x,Y+.704,z,width-.023,.015,.499,0xdbdad5);
 for(let s of [-1,1]){
   const u=x+s*(width*.5-.084);
   k.box('seatBase',u,Y+.066,z,.049,.044,.527,steel);
   k.shape('seatBase','box',[u,Y+.386,z],[.047,.636,.058],steel,0,-.176*low);
   k.box('seatBase',u,Y+.67,z,.069,.057,.411,steel);
   for(let q of [-1,1])k.box('seatBase',u,Y+.037,z+q*.213,.068,.068,.051,0x2e3334)
 }
 k.box('inside',x,Y+.461,z-.181*low,width-.207,.332,.022,0xf0f0ed);
 for(let h of [.312,.566])for(let u=x-width/2+.155;u<x+width/2-.134;u+=.038){
   k.shape('inside','box',[u,Y+h,z-.196*low],[.019,.037,.007],0x989997)
 }
 k.collision(x,Y+.376,z,width,.752,.539);
 k.floor('shadow',x-width*.55,z-.44,x+width*.55,z+.44,Y+.012,0x413a31,width*1.1,.88,0,0)
}
function chairs(k){
 for(let j=0;j<9;j++){
   const z=5.294+j*1.1;
   for(let s of [-1,1])for(let i=0;i<5;i++){
     const x=x0+s*(.728+.489*i);
     foldingChair(k,x,z,k.pick([0x72858a,0x78868b,0x505f66,0x81969b]),false)
   }
   for(let s of [-1,1])k.collision(x0+s*1.706,Y+.398,z,2.411,.784,.451)
 }
 for(let s of [-1,1]){
   const x=x0+1.778*s;
   writingTable(k,x,3.32,2.508);
   for(let i=-1;i<=1;i++){
     const a=x+i*.777;
     foldingChair(k,a,3.919,0x72848b,true);
     if(i!==0)bottle(k,a+.224,Y+.756,3.169,true);
     if(i===1)pad(k,a,Y+.755,3.333,0x57606b,-.076)
   }
   k.collision(x,Y+.39,3.946,2.034,.783,.426)
 }
}
function ceiling(k){
 const y=Y+3.316;
 // Continuous acoustic panel ceiling on a 0.6 by 1.2 grid with light panels and air-return slots.
 k.box('hall',x0,y+.074,D*.5,W-.135,.151,D-.117,0xf9faf7);
 for(let x=.263;x<W-.12;x+=.601)k.box('inside',x,y-.003,D*.5,.008,.009,D-.366,0xc9c8c2);
 for(let z=.315;z<D;z+=1.19)k.box('inside',x0,y-.003,z,W-.242,.009,.007,0xcfcbc7);
 for(let j=0;j<7;j++){
   const z=1.144+j*2.272;
   for(let i=0;i<4;i++){
     const x=x0+(i-1.5)*1.372;
     k.box('trim',x,y-.019,z,1.277,.042,.374,0xdadbd7);
     k.box('glow',x,y-.042,z,1.213,.015,.316,0xf8f9fc)
   }
   if(j%2===1)for(let u of [1.388,x0,W-1.388]){
     k.box('inside',u,y-.01,z-.941,1.129,.043,.246,0xbdbebd);
     for(let q=-2;q<=2;q++)k.box('inside',u,y-.033,z-.941+q*.042,1.054,.011,.021,0x505155)
   }
   k.shape('inside','cyl1',[x0,y-.047,z+.477],[.063,.077,.063],0xe9e8e0)
 }
 for(let z of [1.45,5.72,11.39,14.24])for(let x of [.295,W-.295]){
   k.shape('inside','cyl1',[x,y-.035,z],[.084,.032,.084],0xd2d1c8);
   k.shape('glow','cyl1',[x,y-.052,z],[.052,.009,.052],0xfff5dc)
 }
 const camera=(x,z,reverse)=>{
   const d=reverse?-1:1;
   k.box('inside',x,y-.041,z,.324,.086,.197,0x414343);
   k.shape('inside','sphere',[x,y-.116,z],[.18,.148,.175],0x1a2023);
   k.beam('trim',[x,y-.118,z+d*.045],[x,y-.118,z+d*.139],.044,0x383e40,1,12);
   k.beam('inside',[x,y-.118,z+d*.138],[x,y-.118,z+d*.141],.038,0x172025,1,12)
 };
 camera(x0,.477,false);camera(x0,D-.435,true)
}
function curtains(k){
 for(let [side,ranges] of [[1,[[.221,1.722],[7.557,8.162],[11.198,11.608],[14.972,16.096]]],[-1,[[3.381,4.517],[7.716,8.117],[11.13,11.62],[15.048,16.032]]]]){
   const x=x0+side*(x0-.152);
   const f=k.axis(x,.152,x,16.022);
   f.box('trim',f.L*.5,Y+3.193,.017,f.L,.104,.064,0xafa8a1);
   for(let [a,b] of ranges){
     const folds=Math.ceil((b-a)/.113),n=folds*4;
     const point=(j,h)=>[x-side*(.061+.05*Math.cos(PI*.5*j)),Y+h,a+(b-a)*j/n];
     for(let j=0;j<n;j++){
       const col=k.tint(0xceb6a2,.835+.199*Math.sin(j*PI*.5));
       const a=point(j,.094),b=point(j+1,.094),c=point(j+1,3.235),d=point(j,3.235);
       k.face('fabric',a,b,c,d,col);k.face('fabric',d,c,b,a,col)
     }
   }
 }
}
function display(k,art,control){
 const front=k.axis(0,.126,W,.126);
 const wall=0xf1eee6;
 for(let i=0;i<6;i++){
   front.box('inside',(i+.5)*W/6,Y+1.67,.019,W/6-.009,3.294,.048,wall);
   front.box('inside',(i+.5)*W/6,Y+.068,.059,W/6-.003,.128,.047,0xbdbcb6)
 }
 const mountX=x0+.236;
 control.monitor(front,mountX,Y+1.784,3.166,.091);
 control.attach(front,W-.429,Y+1.301,.053);
 for(let x of [.589,W-.57])sound(k,front,x,Y+2.785,.169,.256,.487);
 const uv=k.materials.sticker('human-logo',464,148,(c,w,h)=>{
   const color='#263746';c.fillStyle='#efede6';c.fillRect(0,0,w,h);
   c.strokeStyle=color;c.lineWidth=5;c.beginPath();c.arc(70,74,51,0,TAU);c.stroke();
   c.beginPath();c.moveTo(22,76);c.lineTo(70,41);c.lineTo(118,76);
   c.moveTo(32,103);c.lineTo(86,68);c.lineTo(117,92);
   c.moveTo(59,68);c.lineTo(109,104);c.moveTo(70,24);c.lineTo(70,41);c.stroke();
   art.letters(c,'人文社会科学学院',289,43,34,309,CN,color,674);
   art.letters(c,'SUSTech School of',287,85,21,307,CN,color,655);
   art.letters(c,'Humanities and Social Sciences',288,112,19,308,CN,color,655)
 });
 front.box('window',1.341,Y+2.377,.084,1.077,.361,.038,0xeae8e0);
 front.side('sign',.814,1.866,Y+2.211,Y+2.547,.105,0xffffff,uv);
 for(let x of [.815,1.862])for(let h of [2.214,2.548])front.box('rail',x,Y+h,.112,.031,.031,.014,0x999890);
 const rear=k.axis(W,D-.143,0,D-.143);
 for(let s of [-1,1]){
   const x=x0+s*1.999;
   rear.box('window',x,Y+1.395,.034,1.731,2.357,.056,0xd1ebed);
   rear.box('trim',x,Y+2.579,.081,1.745,.026,.039,0x929c9f);
   sound(k,rear,x0+s*2.754,Y+2.791,.159,.277,.448);
   const wallTV=s<0?k.axis(.202,8.776,.202,5.941):k.axis(W-.202,5.941,W-.202,8.776);
   control.monitor(wallTV,1.417,Y+2.653,1.466,.201);
   sound(k,wallTV,2.557,Y+2.815,.164,.298,.346)
 }
}
function furniture(k,art,control,items){
 const x=1.097,z=1.488;
 k.shape('seatBase','cyl1',[x,Y+.534,z],[.241,1.053,.232],0x303130);
 for(let [h,r,c] of [[.036,.384,0x2a2d2f],[.986,.391,0x1e2123],[1.017,.38,0xf3f3e9]]){
   k.shape('inside','cyl1',[x,Y+h,z],[r,.033,r],c)
 }
 k.box('inside',x,Y+1.058,z,.232,.066,.198,baseColor);
 k.beam('seatBase',[x,Y+1.057,z+.043],[x,Y+1.374,z+.072],.016,baseColor);
 k.beam('seatBase',[x,Y+1.374,z+.072],[x+.09,Y+1.42,z-.043],.023,baseColor);
 k.collision(x,Y+.504,z,.636,1.032,.626);
 k.interact([x,Y+1.086,z-.133],'切换讲台演示',control.next,2.137);
 writingTable(k,x0+.271,1.628,1.984,false);
 k.shape('fabric','cushion',[x0+.339,Y+.458,.932],[.517,.133,.429],0xafa593,PI);
 k.shape('fabric','cushion',[x0+.339,Y+.743,.706],[.532,.112,.599],0xb7ab95,PI,PI*.5-.124);
 k.shape('seatBase','box',[x0+.339,Y+.244,.932],[.057,.425,.066],0x838a88);
 k.box('seatBase',x0+.339,Y+.059,.932,.429,.061,.432,0x4c5555);
 k.seat(x0+.339,Y+.516,.932,PI,'讲者座位');
 k.collision(x0+.339,Y+.373,.932,.516,.75,.493);
 pad(k,2.835,Y+.753,1.64,0x797974,.088);
 machine(k,x0+.196,Y+.752,1.649,PI);
 bottle(k,4.284,Y+.756,1.588,true);
 items.tumbler(k,x0+.614,Y+.755,1.535,0xa5acb2);
 items.book(k,1.342,Y+.756,3.416,-.08,'岭南院落','#386979');
 k.box('seatBase',2.749,Y+.779,1.814,.147,.054,.088,baseColor);
 k.beam('seatBase',[2.768,Y+.787,1.796],[2.816,Y+1.02,1.728],.008,baseColor);
 k.beam('seatBase',[2.816,Y+1.02,1.728],[2.87,Y+1.106,1.572],.012,baseColor);
 k.shape('seatBase','sphere',[2.869,Y+1.107,1.566],[.035,.034,.058],0x121618)
}
export function hall101(K,art,controls,items){
 const k=oriented(K,B101);
 const area=[0,0,W,D],ctrl=controls[0];
 group(k,'B101 · 屏幕和讲台',area,Y,Y+3.32,13.72,()=>{
   k.floor('carpet',.073,.135,W-.067,D-.139,Y+.01,0xf2f1e9,2.146);
   display(k,art,ctrl);ceiling(k);curtains(k);furniture(k,art,ctrl,items)
 },3.626);
 group(k,'B101 · 96 席',area,Y,Y+3.32,8.131,()=>chairs(k),2.224);
 k.spawn('人文社科 B101 报告厅',[x0,Y+1.669,10.262],[x0+.233,Y+1.856,.301],
  '按校方活动照片布置双侧屏幕、玻璃窗和九排听众席。讲台旁可切换演示，前排有可拿起的讲义。','室内');
 k.spawn('人文社科 B101 · 讲台',[1.952,Y+1.664,.741],[x0+.189,Y+1.213,9.821],
  '可从讲台前看向中央过道和后门。桌边保温杯可取放。','室内')
}
