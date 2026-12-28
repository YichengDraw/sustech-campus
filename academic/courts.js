import {PI,TAU} from '../science/kit.js';
import {G,F,human,west,east,center,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {tree,tufts,grass,border,lamp,edgeBench,reflectingPool,localLight} from './landscape.js';
import {incline} from './corridors.js';

function moon(k,x,centerZ,H,t){
 const side=k.axis(x,-11.949,x,.144),u=centerZ+11.949;
 const root=k.root||k;
 const height=4.053,cy=1.542,radius=1.804,edge=.119;
 for(let [a,b] of [[0,u-radius],[u+radius,side.L]]){
   side.box('moonrock',mid(a,b),H+height*.5,0,b-a,height,edge*2,0xb1b5b5,true)
 }
 const n=56;
 function surface(corners,d,col,id='moonrock'){
   const pts=corners.map(([x,y])=>side.at(x,y+H,d));
   root.face(id,...pts,col,corners.flatMap(([x,y])=>[x/2.6,y/2]))
 }
 for(let j=0;j<n;j++){
   const a=PI*j/n,b=PI*(j+1)/n;
   const A=u-radius*Math.cos(a),B=u-radius*Math.cos(b);
   for(let sign of [1,-1]){
     let ya=Math.max(0,cy+sign*radius*Math.sin(a)),yb=Math.max(0,cy+sign*radius*Math.sin(b));
     const bottom=sign>0?height:0;
     if(ya===0&&yb===0)continue;
     const corners=[[A,ya],[B,yb],[B,bottom],[A,bottom]];
     if(ya===0&&sign<0)corners.reverse();
     const pts=[side.at(A,H+ya,edge),side.at(B,H+yb,edge),side.at(B,H+yb,-edge),side.at(A,H+ya,-edge)];
     root.face('pier',...pts,0xaeaead);
     for(let d of [-edge,edge]){
       surface(corners,d,0xb1b5b5);
       root.beam('stone',side.at(A,H+ya,d),side.at(B,H+yb,d),.044,0xb7b8b5,1,7)
     }
   }
 }
 side.box('stone',side.L*.5,H+height+.023,0,side.L,.084,.296,0xa5a6a3);
 for(let s of [-1,1]){
   side.solid(u+s*(radius-.223),H+.366,0,.447,.734,.226);
   side.solid(u+s*(radius-.381),H+2.981,0,.747,1.211,.226)
 }
 side.solid(u,H+3.6,0,radius*2,.685,.219);
 for(let s of [-1,1]){
   const pair=side.at(u+s*(radius+.214),H+.378,.194);
   root.box('steel',...pair,.218,.078,.116,dark,side.a);
   root.box('strip',...side.at(u+s*(radius+.214),H+.369,.255),.191,.048,.015,0xffe2bc,side.a)
 }
}
const paving=0xd3d1c8;
function gallery(k,t){
 const w=t===west,m=w?38.4:0,start=F(t,1),ctr=w?11.617:26.756;
 plane(k,-.011,-11.966,38.421,-.006,start-(w?2.524:.923),start-.009,paving,'flag');
 const outside=w?0:38.4;
 k.box('plaster',outside,start+.562,-5.94,.178,1.113,11.889,white,0,true);
 k.box('stone',outside,start+1.151,-5.94,.221,.079,11.908,0xb3b2ab);
 for(let x of [m])moon(k,x,-7.948,start,t);
 for(let [a,b] of [[.89,ctr-3.208],[ctr+3.147,37.211]]){
   let p=[a,-9.591,b,-2.37];
   reflectingPool(k,...p,start);
   const span=b-a;
   border(k,a+.729,-8.9,b-.931,-3.02,start,.229,true,0x567737,false);
   for(let j=0;j<Math.max(1,Math.floor(span/5));j++){
     const x=a+1.784+(j+.484)*(span-3.51)/Math.max(1,Math.floor(span/5)),z=-4.331-2.542*k.rnd();
     if(w&&x>23.5&&x<28.5||!w&&x>8.5&&x<14.5)continue;
     tree(k,x,z,4.21+k.rnd()*1.132,j%2===1?1:2,.816,start+.212,false);
   }
   for(let h of [a+.491,b-.497])for(let z of [-9.1,-2.812])lamp(k,h,z,start+.035,.673);
   const length=Math.min(4.42,.467*span);
   edgeBench(k,a+.8,-2.052,length,start,0);
   edgeBench(k,b-.8,-9.958,length,start,PI)
 }
 const x=w?26.196:11.322;
 plane(k,x-1.793,-11.956,x+1.793,-1.531,start+.075,start+.241,0xb8b5aa,'flag');
 for(let z of [-10.532,-8.884,-7.213,-5.569,-3.862]){
   k.box('trim',x,start+.246,z,3.44,.019,.027,dark)
 }
 const txt=t.label+(w?' · 月洞门':' · 回廊');
 k.spawn(txt,w?[35.471,start+1.887,-8.359]:[3.947,start+1.887,-8.279],w?[38.524,start+1.622,-7.949]:[20.154,start+1.348,-5.884],
  '三层教研楼与低层研讨室之间的庭院，沿廊下可经过月洞门，连桥接通三翼。')
}
function central(k){
 const t=G-.011;
 plane(k,0,-21.774,8.125,.019,-.564,t,paving,'flag');
 plane(k,8.12,-13.731,40.614,.022,-1.427,t,paving,'flag');
 for(let [a,b] of [[.478,23.246],[33.207,39.988]]){
   reflectingPool(k,a,-11.777,b,-1.698,t);
   const w=b-a,n=Math.max(1,Math.round(w/6.24));
   for(let i=0;i<n;i++){
     const x=a+(i+.5)*w/n;
     if(i===0&&w>16){
       border(k,x-1.817,-9.651,x+1.888,-4.773,t,.279,false);
       tree(k,x,-7.714,5.362,1,.856,t+.273)
     }else{
       border(k,x-2.112,-10.479,x+2.196,-3.916,t,.162,true,0x6e823f);
       tree(k,x-.414,-7.197,3.918+k.rnd()*.732,2,.925,t+.146)
     }
     for(let z of [-11.286,-2.23])lamp(k,x,z,t,.541)
   }
   edgeBench(k,(a+b)*.5-1.749,-1.494,3.504,t,0);
 }
 for(let z of [-10.178,-8.546,-6.934,-5.238,-3.521,-1.744]){
   k.box('trim',28.367,t+.003,z,8.137,.008,.028,0x99998d)
 }
 k.spawn('人文社会科学学院 · B 栋中庭',[28.33,G+1.65,-10.284],[27.984,G+1.617,.832],
 '北门厅和三层教研楼之间的通廊，正前方通往教研楼，身后为 B101 报告厅。');
 k.spawn('人文社会科学学院 · 三层露台',[3.615,G+9.67,3.722],[23.879,G+9.65,1.045],
 '建筑师屋面图中的退台。穿过玻璃门后可沿两座露天连桥走到相邻楼翼。')
}
function westStair(K){
 const k=oriented(K,west),h=F(west,1),y=G-.012;
 const left=38.4,right=40.421,end=44.514,l=-10.777,r=-5.102,v=mid(l,r);
 plane(k,left,-11.918,right,-.04,-.695,h-.009,0xbfbfba,'flag');
 stoneStairs(k,[end,v],[right,v],r-l,y,h-.011,12,{id:'flag',riser:0x8d908c,tile:0xb8b7af,side:0xa9aaa6,under:y-.242,rail:[],guide:true});
 for(let z of [l+.058,r-.052]){
   const f=k.axis(end,z,right,z);
   incline(k,[end,z],[right,z],.141,y+.011,h+.027,{rail:false,col:0xb9bab7,base:y-.155,lines:false});
   k.beam('rail',[end,y+1.039,z],[right,h+1.039,z],.033,0x9ca09e,1,12);
   for(let i=0;i<=8;i++){
     let x=end+(right-end)*i/8;
     k.box('rail',x,y+.534+(h-y)*i/8,z,.032,1.056,.042,0x838584)
   }
   f.solid(f.L*.5,mid(y,h)+.524,0,f.L,3.038,.063);
   railing(k,k.axis(left,z,right,z),h,1.048)
 }
 // The retaining beds use the same deflected break line as the west threshold in plan 2Ca.
 for(let i=0;i<4;i++){
   const z=r+1.236*i,h1=h-.471*(i+.036),b=right+1.026*i;
   plane(k,left,z,b+1.122,z+1.229,y-.196,h1,0xbcbcb7,'flag');
   if(b-left>.6)border(k,left+.091,z+.115,b+.961,z+1.09,h1,.028,true,0x63793c)
 }
 const p1=west.p(right,-11.935),p2=west.p(right,-.039),p3=west.p(end,l);
 const loop=[[-19.047,-21.968],[-.008,-21.766],[.021,.055],[.018,6.49],west.p(38.378,6.45),west.p(38.4,0),p2,p1,west.p(38.342,-11.995),west.p(38.346,-21.026)];
 textureSheet(K,'西院下台',loop,y-.481,y,0xd4d1c7,'flag',3.201,true);
 const q=west.p(38.4,0),s=west.p(38.4,6.454);
 const darkWall=K.axis(...q,...s);darkWall.box('flag',darkWall.L*.5,mid(y,h),0,darkWall.L,h-y,.199,0xaaa79d,true);
 for(let i=0;i<4;i++){
   const L=3.407-.562*i,z=-6.275+i*1.254;
   border(K,-10.514+.722*i,z,-1.03,z+1.252,y,1.714-.412*i,true,0x5f7d45)
 }
 K.spawn('人文社科西院 · 月洞门',west.v(47.68,G+1.65,-7.091),west.v(38.374,h+1.55,-7.925),'折线形屋檐下的宽阶梯，月洞门通往西翼。')
}
function eastStair(K){
 const y=G-.014,h=F(east,1)-.012;
 const e=40.609,a=43.423,b=48.103,l=-10.84,r=-5.547,v=mid(l,r);
 plane(K,e,-21.497,a,6.391,h-.423,y,paving,'flag');
 const p=east.p(0,-11.981),q=east.p(0,.043),s=east.p(0,6.418),t=east.p(0,-20.968);
 textureSheet(K,'东院下台',[[a,-22.345],[61.444,-22.345],t,p,q,s,[a,6.427]],h-.451,h,0xd7d4c8,'flag',3.2,true);
 stoneStairs(K,[b,v],[a,v],r-l,h,y,12,{tile:0xbab8b1,riser:0x949596,side:0xa3a39f,id:'flag',under:h-.232,guide:true,rail:[-2.626,2.628]});
 for(let i=0;i<4;i++){
   const lo=r+i*1.372,hi=lo+1.367,a0=a+i*1.139,right=53.513-i*.518;
   const base=1.788-i*.432;
   border(K,a0,lo,right,hi,h,base,true,0x6d8849)
 }
 for(let z of [l+.09,r-.095])railing(K,K.axis(a-.52,z,a,z),y,1.036);
 railing(K,K.axis(a,r,a,6.342),y,1.103);
 border(K,a,1.663,48.138,5.672,h,.573,true,0x668237);
 edgeBench(K,57.671,-16.257,4.163,h,PI*.204);
 K.spawn('人文社科东院 · 折檐',[54.447,h+1.653,-7.273],[43.122,G+1.612,-9.871],
   '低两米的东院，沿台阶上行到中庭，向东去月洞门和讨论室。')
}
function boulevard(k){
 for(let [x,z,X,Z] of [[-13.427,-19.8,-11.283,-11.021],[50.651,-19.7,52.477,-11.621]]){
   const y=x<0?G:F(east,1),b=x<0?4.687:3.928;
   const X0=X+.24;
   k.box('wood',x,y+b*.5,z,.232,b,.702,clay,0,true);
   k.box('wood',x,y+b*.5,Z,.232,b,.725,clay,0,true);
   k.box('wood',x,y+b,-15.51,.273,.243,Z-z+.426,clay);
   k.box('strip',x,y+b-.119,-15.565,.137,.039,Z-z,0xffe2bc);
   for(let i=0;i<17;i++)k.box('wood',mid(x,X0),y+b-.064,z+(Z-z)*i/16,X0-x,.121,.096,0x98613d);
   localLight(k,x,y+b-.393,mid(z,Z),7.492,8.413)
 }
}
export function courts(K){
 {
   central(K);gallery(oriented(K,east),east);gallery(oriented(K,west),west);
   westStair(K);eastStair(K);boulevard(K)
 }
}
