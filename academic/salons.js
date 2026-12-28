import {PI,TAU,rand} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {G,F,human,west,east,center,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {tree,tufts,grass,border,lamp,edgeBench,reflectingPool,localLight} from './landscape.js';
import {bottle,pad,machine,indoorBromeliads} from '../engineering/furnishings.js';
const powder=0x454647;
export function guestChair(k,x,y,z,a,label='研讨桌座位',col=0x747f83){
 const c=Math.cos(a),s=Math.sin(a);
 const point=(dx,h,d)=>[x+c*dx-s*d,y+h,z+s*dx+c*d];
 const part=(X,Y,Z,w,h,d,col,id='seatBase',b=0)=>k.shape(id,'box',point(X,Y,Z),[w,h,d],col,-a,b);
 k.shape('fabric','cushion',point(0,.437,0),[.489,.097,.477],col,-a);
 k.shape('fabric','cushion',point(0,.725,.218),[.484,.088,.47],col,-a,PI*.5-.158);
 for(let q of [-1,1]){
   for(let j of [-1,1])part(q*.197,.212,j*.164,.021,.434,.022,powder,'seatBase',-.129*j);
   part(q*.189,.562,.223,.023,.283,.024,powder,'seatBase',-.154)
 }
 part(0,.407,0,.419,.042,.419,powder);
 part(0,.744,.267,.381,.161,.016,0x626971,'seatBase',-.156);
 k.floor('shadow',x-.46,z-.429,x+.46,z+.429,y+.005,0x29251e,.92,.858,0,0);
 if(label)k.seat(x,y+.479,z,a,label)
}
export function table(k,x,y,z,w,d,nx=3,nz=0,opts={}){
 const {wood=0xbf9463,frame=0x42484a,wide=true,notebook=true,collision=true,label='讨论座位'}=opts;
 k.box('honey',x,y+.726,z,w,.066,d,wood);
 k.box('seatBase',x,y+.676,z,w-.131,.047,d-.098,frame);
 const supports=Math.max(1,Math.round(w/2.108));
 for(let s of [-1,1])for(let j=0;j<=supports;j++){
   const X=x-w*.5+.137+j*(w-.274)/supports;
   k.box('seatBase',X,y+.342,z+s*(d*.5-.128),.071,.673,.067,frame)
 }
 k.box('trim',x,y+.762,z,w*.636,.009,.093,0x77736f);
 k.collision(x,y+.379,z,w,.758,d);
 for(let s of [-1,1]){
   const z0=z+s*(d*.5+.316);
   for(let i=0;i<nx;i++){
     const u=x-w*.5+(i+.5)*w/nx;
     guestChair(k,u,y,z0,s>0?0:PI,label,k.pick([0x515d6a,0x5a7378,0x677278,0x8c8980]));
     if(notebook&&k.rnd()<.35)pad(k,u+.041,y+.761,z+s*(d*.5-.203),0x474846,(k.rnd()-.5)*.427)
   }
   if(nx&&collision)k.collision(x,y+.403,z0,w-.255,.783,.412);
   const x0=x+s*(w*.5+.33);
   for(let i=0;i<nz;i++){
     const v=z-d*.5+(i+.5)*d/nz;
     guestChair(k,x0,y,v,-s*PI*.5,label)
   }
   if(nz&&collision)k.collision(x0,y+.4,z,.427,.78,d-.189)
 }
}
function bookRow(k,f,x,y,w,n=4){
 const top=y+n*.381+.262;
 f.box('honey',x,mid(y,top),0,w,top-y,.316,0x9a7149,true);
 for(let j=0;j<=n;j++)f.box('honey',x,y+.141+j*.381,.154,w+.061,.035,.377,0xa47d54);
 const count=Math.ceil(w/1.149),step=(w-.058)/count;
 for(let i=0;i<=count;i++){
   let a=x-(w-.058)*.5+step*i;
   f.box('honey',a,mid(y,top),.189,.048,top-y,.322,0xac835d);
   if(i===count)continue;
   for(let j=0;j<n;j++){
     let xx=a+.031,limit=a+.94*step;
     if(k.rnd()>.84)limit-=.246;
     while(xx<limit-.057){
       const h=.21+.133*k.rnd(),l=.026+.048*k.rnd(),d=.159+.045*k.rnd();
       const col=k.pick([0x9c623d,0xc99b6a,0x8d3429,0x5a7a74,0x3a5451,0x60688a,0xe5ded0,0xd19c43,0xf0e5ce,0x47454a]);
       const yy=y+.156+j*.381;
       f.side('inside',xx,xx+l,yy,yy+h,.309+d*.093,col);
       if(k.rnd()<.71)f.side('inside',xx+.005,xx+l-.005,yy+.035,yy+.045,.338,0xdbc7ae);
       xx+=l+.004
     }
   }
 }
}
function salon(k,art,items){
 const y=G,clay=0xa5744b;
 k.box('plaster',8.126,y+1.84,3.227,.179,3.676,6.306,white,0,true);
 for(let area of [[.277,.269,7.976,6.271],[8.308,.263,24.09,6.245]]){
   const [x,z,X,Z]=area;
   k.box('hall',mid(x,X),y+3.483,mid(z,Z),X-x+.228,.27,Z-z+.227,0xf5f3ea);
   lampArray(k,area,y+3.343,x>1?5:3,3,false);
   for(let h of [.885,5.797])k.box('trim',mid(x,X),y+3.332,h,X-x-.213,.043,.102,0x797870)
 }
 const end=k.axis(7.967,.211,7.967,6.26);
 end.box('panel',2.893,y+1.645,.083,4.729,3.192,.129,0xbf946a);
 end.box('trim',2.874,y+1.574,.193,3.917,1.573,.083,dark);
 end.box('inside',2.874,y+1.574,.244,3.867,1.525,.037,0xe9e7df);
 end.box('trim',2.874,y+.796,.272,3.757,.042,.162,0x717671);
 table(k,3.856,y,2.761,4.618,1.528,5,1);
 machine(k,4.724,y+.764,2.268,PI-.052);
 pad(k,3.326,y+.764,3.228);
 bottle(k,4.374,y+.764,2.242);
 indoorBromeliads(k,.53,y,5.245,.574,1.621,false);
 const side=k.axis(8.293,6.278,8.293,.255);
 bookRow(k,side,2.81,y,4.474,6);
 const wall=k.axis(24.146,.319,24.146,6.206);
 bookRow(k,wall,3.064,y,5.311,5);
 const back=k.axis(19.37,6.307,11.252,6.307);
 bookRow(k,back,4.09,y,7.783,4);
 for(let x of [12.311,16.157,20.019]){
   table(k,x,y,2.295,1.216,2.858,0,4,{wood:0xd0a675,label:'阅览室座位'});
   k.box('honey',x,y+.931,2.295,.051,.333,2.747,0xac7d58);
   k.box('seatBase',x,y+1.182,2.295,.144,.071,2.663,0x5a5043);
   k.box('glow',x,y+1.146,2.295,.135,.019,2.594,0xffe5bc);
   for(let z of [1.045,3.536])k.box('trim',x,y+.979,z,.036,.398,.044,0x8c8777)
 }
 items.book(k,12.676,y+.767,2.355,-PI*.492,'建筑与城市','#804335','阅览室');
 items.tumbler(k,16.521,y+.768,3.338,0x8d8577);
 k.spawn('人文社科 · 阅览室',[10.039,G+1.65,5.165],[17.652,G+1.335,2.684],
   '依据首层图中的阅览桌和书架估建。沿书架走到底可回到一层主走廊。','室内')
}
import {eastGallery} from '../pottery/gallery.js';
function wingMeeting(k,art,items){
 const t=k.t,w=t===west,y=F(t,1),left=w?.212:16.426,right=left+21.76,z=-16.612;
 const bays=[left+5.341,left+16.331];
 for(let x of w?bays:[bays[0]]){
   table(k,x,y,z,6.294,2.163,7,2,{wood:0xbb9064,frame:0x484746});
   machine(k,x-.717,y+.766,z+.663,.067);
   bottle(k,x+1.211,y+.767,z-.632);
   pad(k,x-.148,y+.766,z-.799,0x984432);
   for(let s of [-1,1])for(let j=0;j<3;j++){
     const u=x+(j-1)*1.896;
     k.box('trim',u,y+3.298,z+2.589*s,1.34,.066,.32,0xa29e94);
     k.box('glow',u,y+3.25,z+2.589*s,1.27,.03,.276,0xf8f5e4)
   }
 }
 if(w){
 const middle=mid(left,right);
 k.box('steel',middle,y+3.249,z,.104,.105,8.315,dark);
 for(let q=0;q<10;q++){
   k.box('panel',middle+(q%2)*.197,y+1.607,-20.553+.145*q,.14,3.148,.605,0xbf9b7f,q%2?.537:-.537)
 }
 k.collision(middle,y+1.556,-19.879,.609,3.133,1.833);
 }else eastGallery(k,art,y);
 for(let s of w?[-1,1]:[-1]){
   const f=s<0?k.axis(left,-12.381,left,-20.463):k.axis(right,-20.463,right,-12.381);
   f.box('acoustic',4.048,y+1.603,.052,7.098,3.157,.095,0xb98962);
   f.box('inside',4.048,y+1.725,.124,3.052,1.773,.074,0x282c32);
   f.box('inside',4.048,y+1.725,.165,2.999,1.702,.034,0x1d272d);
   f.box('honey',4.048,y+.316,.354,4.051,.632,.428,0xb48c6a,true);
   for(let u of [1.314,6.72])f.box('seatBase',u,y+2.454,.224,.319,.627,.218,0x303436)
 }
 for(let Z of [-12.691,-19.921])for(let X of w?[left+.886,right-.894]:[left+.886]){
   indoorBromeliads(k,X,y,Z,.596,.504,false)
 }
 items.book(k,bays[w?1:0]+.647,y+.768,z+.638,-.117,w?'社科随笔':'专题研读',w?'#805449':'#3d6c69','研讨室');
 if(w)k.spawn('人文社科西翼 · 研讨室',[10.671,y+1.65,-13.269],[5.612,y+1.266,-17.292],
  '低层前翼研讨室按建筑师一层平面布置。桌椅、木饰面和讲义为估建。','室内')
}
function retreat(k){
 const t=k.t,c=t===center,w=t===west,y=F(t,3);
 const l=w?.495:c?.492:16.876,r=w?21.556:c?24.047:37.851;
 for(let i=0;i<4;i++){
   const z=2.341,u=l+.922+i*(r-l-1.85)/3;
   if(c&&i===1)continue;
   const planterLen=1.465;
   border(k,u-.705,z-.462,u+.705,z+.465,y,.414,true,0x698243);
 }
 edgeBench(k,l+2.569,1.487,3.36,y,0,0xb17d51);
 edgeBench(k,r-5.743,1.467,3.411,y,0,0xb17d51);
 for(let x of [l+1.355,r-1.265])lamp(k,x,4.548,y+.024,.692)
}
function waiting(k){
 const t=k.t;
 const [l,r]=t===west?[21.9,31.85]:t===center?[24.3,32.4]:[6.65,16.5];
 for(let i of [1,2]){
   let y=F(t,i),x=mid(l,r);
   const f=k.axis(l+.132,6.114,l+.132,.319);
   f.box('panel',2.877,y+1.718,.038,5.083,3.38,.087,0xb8916a);
   const title=t===center?'人文社会科学学院':t===west?'西翼':'东翼';
   k.art.text(f,2.801,y+1.883,.102,3.89,.586,title,0x3b382e,{n:t===center?912:198,m:108,depth:.039});
   for(let [x,q] of [[l+.479,1],[r-.483,-1]]){
     for(let z of [1.366,5.205])indoorBromeliads(k,x,y,z,.412,.63,true);
     let a=q>0?PI*.5:-PI*.5;
     edgeBench(k,x+.053*q,q>0?4.654:1.926,2.679,y,a,0xaf8159)
   }
   if(i===2){
     for(let z of [1.468,3.897]){
       k.beam('honey',[x,y+.567,z],[x,y+.627,z],.581,0xbc9166,1,24);
       k.beam('seatBase',[x,y,z],[x,y+.574,z],.223,0x435155,.461,12);
       for(let s of [-1,1])guestChair(k,x+s*.891,y,z,-s*PI*.5,'窗边等候座椅',0x8a806f);
       k.out.colliders.push({center:k.world(x,y+.31,z),cylinder:[.624,.578]})
     }
   }
 }
}
export function salons(K,art,items){
 const B=oriented(K,center);
 group(B,'B 一层 · 研读',[0,0,24.3,6.53],G,G+3.42,8.12,()=>salon(B,art,items),1.69);
 for(let t of human){
   const k=oriented(K,t);k.art=art;
   const y=F(t,3);
   group(k,t.label+' · 露台',[.176,0,t.w,6.39],y,y+3.72,67,()=>retreat(k),3.23);
   group(k,t.label+' · 等候区',[0,0,t.w,6.41],F(t,1),F(t,2)+3.4,9.93,()=>waiting(k),2.162);
   if(t!==center){
     const x=t===west?0:16.223,y=F(t,1);
     group(k,t.label+' · 室内',[x,-20.953,x+22.166,-11.869],y,y+3.421,9.921,()=>wingMeeting(k,art,items),2.613)
   }
 }
 const z=11.446,h=F(center,3);
 group(B,'B 三层 · 会议室',[8.095,8.61,24.355,14.4],h,h+4.383,8.883,()=>{
   for(let x of [12.137,20.231]){
     table(B,x,h,z,4.692,1.632,6,1,{frame:0x78716c,wood:0xb18054});
     B.box('hall',x,h+3.577,z,7.882,.173,5.357,0xf5eee4);
     lampArray(B,[x-3.51,9.056,x+3.503,14.012],h+3.48,3,3,false);
     machine(B,x+.869,h+.764,z-.692,PI+.17);
     const f=B.axis(x+3.882,8.987,x+3.882,14.184);
     f.box('inside',2.64,h+1.718,.105,3.813,1.816,.078,0x96948d);
     f.box('inside',2.64,h+1.718,.161,3.736,1.74,.062,0xf5f2e7)
   }
 },2.3);
 K.spawn('人文社科 · 连桥',[40.872,G+9.66,7.628],east.v(2.579,F(east,3)+1.65,7.594),
 '从 B 栋三楼向东下行，穿过露天桥廊到东翼。')
}
