import {PI,TAU} from '../science/kit.js';
import {axes,core,oriented,floor,H,court,FL,platform,A,W,D,teal,post,metal} from './frame.js';
import {path,slab,surface,rect,fillet,edge} from './geometry.js';
import {group,plane,stoneStairs,cutwall,glassBay,wall,slats,grille,white,mid,pearl,cedar} from '../academic/fabric.js';
import {lamp,localLight,tree,edgeBench,tufts} from '../academic/landscape.js';
import {acoustic,sound,dais,pad,bottle,indoorBromeliads} from '../engineering/furnishings.js';
import {clock} from '../academic/av.js';
import {portal} from '../academic/corridors.js';

const steel=0x999e9d,gold=0xdab88f;
export const auditorium=axes('R','医学院报告厅',0,38.44,180,0,20.447,14.58);
export const length=14.58,daisEnd=2.912,seatsStart=4.59,rowPitch=.921;
const y0=FL-.015,height=H-.461;
export const halfw=z=>5.222+z*.341;
export const entranceAt=2.831;
export function sideSpec(sign){
 const dir=sign<0;
 const x=halfw(0),u=halfw(length),l=Math.hypot(u-x,length),q=entranceAt*l/length;
 return dir?{pts:[-x,0,-u,length],u:q}:{pts:[u,length,x,0],u:l-q}
}
export function seatBank(k,x0,y,z,n,{pitch=.592,color=0x366264,wood=0xb3825e,aisle=true,label='坐下听报告'}={}){
 const w=pitch-.099;
 for(let i=0;i<n;i++){
   const x=x0+i*pitch,tone=k.tint(color,.927+k.rnd()*.118);
   k.shape('fabric','cushion',[x,y+.436,z],[w,.104,.453],tone);
   k.shape('fabric','cushion',[x,y+.723,z+.222],[w,.104,.594],tone,0,1.45);
   k.shape('panel','box',[x,y+.761,z+.279],[w-.034,.032,.41],wood,0,1.45);
   k.shape('seatBase','box',[x,y+.784,z+.303],[.262,.021,.048],0x4a4551,0,1.45);
   k.shape('seatBase','box',[x,y+.375,z+.054],[w-.064,.043,.339],0x3b3e42);
   k.seat(x,y+.49,z,0,label)
 }
 for(let i=0;i<=n;i++){
   const x=x0+pitch*(i-.5);
   k.shape('seatBase','box',[x,y+.328,z+.104],[.042,.58,.262],0x343738);
   k.shape('seatBase','box',[x,y+.028,z+.104],[.076,.044,.417],0x30343a);
   k.shape('honey','box',[x,y+.636,z+.025],[.079,.046,.439],wood)
 }
 const X=x0+(n-1)*pitch*.5;
 k.floor('shadow',x0-.515,z-.421,x0+pitch*(n-1)+.515,z+.545,y+.009,0x29221c,pitch*(n-1)+1.03,.966,0,0);
 k.collision(X,y+.309,z-.008,n*pitch+.043,.567,.438);
 k.collision(X,y+.74,z+.219,n*pitch-.021,.521,.112);
 if(aisle)for(let s of [-1,1]){
  let x=X+s*(.5*n*pitch+.025);
  k.box('inside',x,y+.252,z+.102,.034,.207,.2,0x392e2b);
  k.box('strip',x+s*.021,y+.23,z+.092,.01,.017,.09,0xffcb92)
 }
}
function shell(k,art,doors){
 const w=halfw(0),b=halfw(length);
 const faces=[k.axis(-w,0,w,0),k.axis(b,length,-b,length)];
 for(let [i,f]of faces.entries()){
   f.box(i?'plaster':'honey',f.L*.5,y0+height*.5,0,f.L+.111,height,.21,i?0xe7e6df:0xa97851,true);
   if(i)acoustic(k,f,0,f.L,y0,height,.115,0xa07250);
 }
 for(let dir of [-1,1]){
   const {pts,u}=sideSpec(dir),f=k.axis(...pts),rev=k.axis(...pts.slice(2),...pts.slice(0,2));
   const width=2.248,n=f.L-u,t=width*.5+.109;
   portal(k,f,u,width,y0,height,'报告厅'+(dir===1?'西门':'东门'),doors,true,-1);
   for(let [l,r]of [[0,n-t],[n+t,rev.L]]){
     acoustic(k,rev,l,r,y0,height,.094,0xc49873);
     let g=Math.round((r-l)/1.774);
     for(let j=0;j<g;j++){
       const q=l+(j+.5)*(r-l)/g;
       rev.box('honey',q,y0+height*.5,.162,.084,height,.097,0x875c3c);
       rev.box('glow',q,y0+height-.733,.218,.03,.857,.017,0xffdfb4)
     }
   }
   acoustic(k,rev,n-t,n+t,y0+2.587,height-2.587,.095,0xc49873);
   rev.box('strip',n,y0+2.872,.156,.421,.139,.04,0x7dd29e);
   art.plate(f,u,y0+3.043,.096,1.917,.38,'报告厅','AUDITORIUM',true,310,79);
   for(let kx of [u-1.365,u+1.365])f.box('honey',kx,y0+height*.5,.103,.157,height,.082,0xbd9366);
   for(let z=0;z<2;z++)sound(k,rev,rev.L*(.38+.306*z),y0+3.658,.284,.312,.521)
 }
 const info=k.axis(-w,0,w,0);
 info.box('marble',w,y0+2.297,-.113,2*w-.077,4.59,.107,0xd1d0c8);
 const back=k.axis(w,0,-w,0);
 art.text(back,w,y0+2.761,.215,5.961,.589,'南方科技大学医学院',teal,{n:625,m:72,depth:.055});
 art.text(back,w,y0+2.184,.222,5.112,.211,'SCHOOL OF MEDICINE  |  SUSTECH',0x414c4a,{n:531,m:33,depth:.021});
 for(let x of [-4.321,-4.02,-3.726,3.726,4.02,4.321])k.box('goldRib',x,y0+height*.5,-.188,.148,height,.139,0xb89269);
 k.floor('marble',-w,0,w,4.32,y0+.008,0xdcd1c6,3.6)
}
function seating(k){
 const h=i=>y0+.025+i*.118,r=i=>seatsStart+rowPitch*i;
 const s=seatsStart-rowPitch*.5,end=r(9)+rowPitch*.5;
 const cover=(a,b)=>[[-halfw(a)+.1,a],[halfw(a)-.1,a],[halfw(b)-.1,b],[-halfw(b)+.1,b]];
 slab(k,cover(.116,s),h(0)-.004,[],{id:'carpet',tint:0x967975,h:.019,solid:false});
 for(let i=0;i<10;i++){
   let a=r(i)-rowPitch*.5,b=a+rowPitch,top=h(i);
   slab(k,cover(a,b),top,[],{id:'carpet',tint:0xa2948a,h:top-y0+.009,wall:'honey',wallTint:0xac855f,solid:true,size:2.47});
   seatBank(k,-4.5*.592,top,r(i),10);
   const wing=Math.max(1,Math.floor((halfw(a)-5.109)/.592));
   for(let s of [-1,1]){
     const left=s>0?4.68:-4.68-.592*(wing-1);
     seatBank(k,left,top,r(i),wing,{color:0x476565});
     k.box('trim',s*3.693,top+.006,a+.036,1.1,.011,.038,0xb79561);
   }
 }
 slab(k,cover(end,length-.083),h(9),[],{id:'carpet',tint:0x9d8d85,h:h(9)-y0,solid:true});
 k.spawn('医学院 · 报告厅',[3.648,h(9)+1.65,13.96],[-.295,y0+2.136,.042],'顺着两侧过道走向讲台，屏幕右边的控制器可以切换内容。座席、内装和课件为示意。','讲堂')
}
function stage(k,art,controller){
 const f=k.axis(-5.2,0,5.2,0),y=y0+.242,w=halfw(0);
 plane(k,-4.455,.089,4.455,daisEnd,y0+.011,y,0xe5bb89,'honey');
 for(let s of [-1,1]){
   const x=s*3.631;
   plane(k,x-.796,daisEnd,x+.796,daisEnd+.357,y0+.005,y0+.133,0xe0b688,'honey');
   k.box('strip',x,y0+.111,daisEnd+.363,1.491,.017,.012,0xffdfa1)
 }
 k.box('trim',0,y-.005,daisEnd,8.901,.041,.029,0xd4b890);
 for(let x of [-3.019,-2.15,-1.28,-.4,.469,1.347,2.235,3.11])k.box('inside',x,y-.118,daisEnd+.005,.002,.201,.014,0x634037);
 for(let x of [.683,9.717])for(let j=0;j<3;j++)sound(k,f,x,y0+3.058+j*.337,.31,.55,.336);
 controller.monitor(f,5.2,y0+2.478,5.816,.239);
 controller.attach(f,8.728,y+1.143,.188);
 clock(k,f,1.427,y0+2.285,.497,.263);
 dais(k,2.182,y,2.228,{...art,next:controller.next});k.collision(2.182,y+.581,2.228,.952,1.168,.519);
 for(let i=0;i<2;i++){
   const x=-1.887+1.449*i;
   k.box('panel',x,y+.718,2.301,1.434,.097,.693,0xa4764e,0,true);
   k.box('panel',x,y+.394,2.618,1.432,.676,.086,0x926445);
   for(let dx of [-.58,.58])k.box('panel',x+dx,y+.341,2.277,.091,.661,.589,0x9a6a44);
   pad(k,x,y+.771,2.289,0x39464e);bottle(k,x-.487,y+.771,2.192);
   k.beam('inside',[x-.38,y+.776,2.491],[x-.372,y+1.158,2.432],.013,0x303334);
   k.beam('inside',[x-.372,y+1.158,2.432],[x-.357,y+1.199,2.219],.018,0x303334);
   k.shape('fabric','cushion',[x,y+.421,1.592],[.548,.106,.502],0x343537,PI);
   k.shape('fabric','cushion',[x,y+.762,1.341],[.542,.088,.721],0x353738,PI,1.461);
   k.box('seatBase',x,y+.21,1.59,.06,.35,.064,steel);k.box('seatBase',x,y+.028,1.59,.334,.054,.343,steel);
   k.seat(x,y+.481,1.59,PI,'讲台座位')
 }
}
function lights(k){
 const top=y0+4.426;
 for(let j=0;j<10;j++){
   const z=.811+1.423*j,w=halfw(z-.697)-.124;
   const y=top-.109*Math.sin((j+1)*.72);
   k.box('plaster',0,y+.089,z,2*w,.174,1.375,0xecebe5);
   k.box('trim',0,y+.02,z+.686,2*w,.066,.036,0xa59c93);
   k.box('glow',0,y+.033,z+.714,2*w,.021,.028,0xffe3b7);
   const n=Math.max(4,Math.floor(w/1.072));
   for(let i=0;i<n;i++){
     const x=(i+.5-n*.5)*2*w/n;
     k.beam('inside',[x,y-.023,z],[x,y+.004,z],.128,0x525759,1,12);
     k.beam('glow',[x,y-.035,z],[x,y-.016,z],.103,0xffecd5,1,12)
   }
 }
 for(let x of [-3.871,3.871]){
   grille(k,k.axis(x-.966,0,x+.966,0),.967,y0+.53,.192,1.777,.274)
 }
 localLight(k,.31,y0+4.09,3.653,7.66,22.917,0xffe4bc);
 localLight(k,-.241,y0+4.05,9.821,8.56,28.13,0xffe8ca)
}
export function hall(K,art,doors,controller){
 const k=oriented(K,auditorium);
 group(k,'医学院 · 报告厅和报告厅门厅',[-10.25,0,10.25,length],y0,y0+height,49,()=>{
   shell(k,art,doors);
   K.hallFurniture=k.zone('报告厅 · 室内陈设',0,7.3,78,()=>{seating(k);stage(k,art,controller);lights(k)})
 },2.84)
}
