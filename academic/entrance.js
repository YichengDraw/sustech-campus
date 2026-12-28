import {PI,TAU,rand} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {G,F,human,west,east,center,oriented} from './frame.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,plane,wall,railing,stoneStairs,textureSheet,guard} from './fabric.js';
import {tree,tufts,grass,border,lamp,pole,edgeBench,reflectingPool,localLight} from './landscape.js';
import {incline} from './corridors.js';

function stone(k,art){
 const x=18.12,z=-42.374,y=k.Y(x,z)-.037;
 const f=k.axis(21.591,-42.106,14.648,-42.642),U=f.L*.5;
 const corners=[[.087,-.074],[.017,.627],[.101,1.217],[.905,2.011],[1.293,2.298],[1.601,2.361],
  [2.057,2.266],[3.294,2.347],[4.037,2.309],[5.368,2.321],[5.89,2.247],[6.39,1.897],[6.687,1.562],[6.907,.882],
  [6.959,.113],[6.923,-.166],[5.611,-.257],[3.701,-.302],[1.679,-.267]];
 const random=rand(841);
 const amber=0xd6ac71;
 const sections=[[-.712,.923,.874,.011],[-.49,1.036,1.005,.077],[.208,1.029,1.029,.051],[.443,.971,.952,.037],[.493,.909,.89,0]];
 const rings=sections.map(([d,sx,sy,v],j)=>corners.map(([u,h])=>{
   const a=U+(u-U)*sx,t=1.09+(h-1.09)*sy;
   return {a,t,p:f.at(a,y+t,d+(random()-.5)*v)}
 }));
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<corners.length;i++){
   const next=(i+1)%corners.length;
   const [a,b,c,d]=[rings[j][i],rings[j][next],rings[j+1][next],rings[j+1][i]];
   const col=k.tint(amber,.88+.363*random());
   k.face('rock',d.p,c.p,b.p,a.p,col,k.uv(Math.hypot(a.a-b.a,a.t-b.t)/3.43,(sections[j+1][0]-sections[j][0])/3.43,a.a/3.43,a.t/3.43))
 }
 for(let j of [0,4]){
   const middle=f.at(U,y+1.076,sections[j][0]),r=rings[j];
   for(let i=0;i<r.length;i++){
     let a=r[i],b=r[(i+1)%r.length];if(j===4)[a,b]=[b,a];
     k.face('rock',middle,a.p,b.p,b.p,amber,[U,1.08,a.a,a.t,b.a,b.t,b.a,b.t].map(x=>x/3.21))
   }
 }
 f.solid(U,y+1.021,-.087,f.L-.03,2.214,1.164);
 const tx=k.materials.sticker('school-motto',978,304,(p,w,h)=>{
   const face='"STKaiti","Kaiti SC","KaiTi","DFKai-SB",'+Song;
   p.font='760 110px '+face;p.textAlign='center';p.textBaseline='middle';
   for(let [text,left,top] of [['明德求是',91,83],['日新自强',331,221]]){
     for(let i=0;i<4;i++){
       p.save();p.translate(left+141*i,top+random()*7.183);p.rotate(.065*(random()-.518));
       p.transform(.937+random()*.117,0,-.088,1,0,0);
       p.fillStyle='#774926';p.fillText(text[i],2,2);
       p.fillStyle='#27271c';p.fillText(text[i],0,0);p.restore()
     }
   }
   p.fillStyle='#4a2f23';p.font='600 33px '+face;p.textAlign='center';
   p.fillStyle="#733728";p.fillRect(915,207,23,38)
 });
 f.side('letters',.758,6.517,y+.337,y+2.093,.501,0xffffff,tx);
 for(let i=0;i<65;i++){
   const a=i/65*TAU,dx=Math.cos(a)*4.082,dz=Math.sin(a)*1.322,p=f.at(U+dx,y,dz);
   tufts(k,p[0],k.Y(p[0],p[2])-.008,p[2],.412,.199+.059*random(),.344,i%2===0?0x7c7935:0x994731,2)
 }
 for(let u of [1.291,5.67]){
   const p=f.at(u,y+.104,1.678);
   k.shape('steel','box',p,[.359,.131,.145],0x323738,f.a,.911);
   k.shape('strip','box',f.at(u,y+.162,1.624),[.295,.024,.123],0xffda83,f.a,.911);
   localLight(k,...f.at(u,y+.284,1.516),4.239,5.316,0xffda9a,false,
     f.at(U+(u-U)*.812,y+1.268,.375),.468,.861)
 }
 k.spawn('校训石',[16.338,k.Y(16.338,-51.084)+1.668,-51.084],[18.327,y+1.591,-42.246],
 '立信路旁的校训石。两行字为“明德求是，日新自强”。沿草坪东侧坡道可到人文社会科学学院。')
}
function bridge(k){
 const low=F(east,1)-.014,high=G-.009;
 const street=[49.947,-59.281],end=[49.26,-35.171];
 const f=k.axis(...street,...end),x1=45.32,x2=49.466,x3=54.461,dis=x3-x1;
 const H=(x,z)=>k.Y(x,z)+.123;
 const z0=street[1],z1=end[1],half=dis*.5;
 const xx=(t,v)=>x1+v+(1-t)*.788;
 for(let j=0;j<13;j++){
   const t=j/13,T=(j+1)/13,zz=z0+(z1-z0)*t,Z=z0+(z1-z0)*T;
   for(let n=0;n<9;n++){
     const a=dis*n/9,b=dis*(n+1)/9;
     const ring=[[xx(t,a),zz],[xx(t,b),zz],[xx(T,b),Z],[xx(T,a),Z]];
     const c=n%2===0?0xe4d4b5:0xae9982;
     textureSheet(k,'人文楼北坡道前平台',ring,null,H,c,'cobble',1.952,true)
   }
 }
 const y=-.051;
 // The main bridge branches into an upper and a lower route. The eastern half starts its descent after the crest.
 const a=-31.419,b=-25.283,c=-16.772;
 const path=(x,z,X,Z,Y1,Y2,rail=true,base=null)=>{
   incline(k,[mid(x,X),z],[mid(x,X),Z],X-x,Y1,Y2,{col:0xdad9cf,id:'flag',rail,base})
 };
 textureSheet(k,'引桥',[[x1,z1],[x3,z1],[x3,a],[x1,a]],-.917,(x,z)=>z<a-.04?H(x,z):G-.025,0xdad8d1,'flag',3.261,true);
 path(x1,a,x2,c,G-.025,high);
 // At the upper end a landing turns west, away from the lower ramp.
 plane(k,43.387,c-.038,x2,-11.648,low-.191,high,0xdad9d3,'flag');
 railing(k,k.axis(x2-.046,c,x2-.046,-11.655),high,1.047);
 railing(k,k.axis(x2,-11.696,43.461,-11.696),high,1.038);
 border(k,x2-1.672,-11.623,x2,-10.915,low,.381,true,0x6a8242);
 railing(k,k.axis(x1,c,x1,a),high,.077,0,0x7d7d7a,'trim',false);
 plane(k,x2+.012,a,x3,b,low-.439,G-.027,0xd5d4ce,'flag');
 railing(k,k.axis(x3-.06,a,x3-.06,b),G-.027,1.047);
 path(x2+.018,b,x3,-14.163,G-.027,low,true,low-.111);
 for(let i=0;i<2;i++){
   let x=i?x3:x1,z=mid(a,z1),q=k.Y(x,z);
   lamp(k,x-(i?.229:-.229),z1+.358,q+.106,1.044)
 }
 for(let z of [-23.381,-20.941]){
   const bb=3.824;
   k.box('wood',45.431,mid(G,bb),z,.246,bb-G,.23,0x994d2e,0,true);
   k.box('wood',54.88,mid(low,bb),z,.276,bb-low,.237,0x994d2e,0,true);
   k.box('wood',50.184,bb,z,9.713,.246,.241,0xa85a37)
 }
 for(let j=0;j<=27;j++)k.box('wood',45.442+j*.348,3.851,-22.168,.108,.169,2.542,0xb5764d);
 k.box('strip',50.168,3.704,-23.403,9.169,.022,.072,0xffdbac);
 localLight(k,49.63,3.395,-22.641,7.578,12.919);
 // The ground wall between the two garden levels follows the same gradient.
 k.box('flag',44.261,mid(low,high),mid(-22.319,c),1.844,high-low,c+22.319,0xc9c9c4,true);
 k.box('flag',44.254,high-.011,mid(-22.319,c),1.881,.027,c+22.319,0xe2dfd4);
 k.spawn('人文社会科学学院',[47.53,k.Y(47.53,-43.376)+1.785,-43.376],[44.618,1.379,-17.435],
  '北侧入口。右边上桥通往 B101 报告厅和中庭，左边下坡到东院，可穿过月洞门或沿石阶上行。')
}
function garden(k,art){
 // Beds frame the approach in the university's 2022 panorama series.
 for(let [x,z,h,s,n] of [[-21,-33,6.1,1,1.05],[-16.4,-31.5,5.5,0,1],[-4.9,-37.5,7.2,2,1.138],[1.3,-34,6.433,2,1],
 [5.3,-31.9,6.1,1,.763],[9.1,-30.3,5.675,0,.891],[14.9,-31.24,6.726,1,.869],[22.63,-30.94,7.243,2,.885],
 [29.5,-29.53,5.707,1,.763],[43.882,-28.331,3.621,2,.91],[35.334,-37.971,6.273,1,1.012],
 [40.965,-47.31,7.265,2,1.011],[39.95,-57.01,6.19,1,.976],[31.835,-55.219,7.869,2,.963],[26.416,-55.181,6.63,0,1.018],
 [59.142,-53.464,7.275,0,1.128],
 [60.744,-41.535,6.138,2,1.117],[63.728,-32.191,6.422,2,.941],[73.024,-20.04,6.967,1,1],
 [78.116,-13.491,7.199,0,.918],[85.211,-6.814,5.591,0,1.044],[89.25,-4.848,6.7,1,.965]]){
   tree(k,x,z,h,s,n,k.Y(x,z)-.054,z>-39)
 }
 for(let i=0;i<50;i++){
   const x=6.547+i*.706,z=-27.456-.46*Math.cos(i*.26);
   tufts(k,x,k.Y(x,z),z,.981,.478+.249*k.rnd(),1.391,0x779d45,3)
 }
 for(let i=0;i<28;i++){
   const z=-31.915-i*.895,x=43.712-.556*Math.sin(.458*i);
   tufts(k,x,k.Y(x,z),z,1.613,.464+.282*k.rnd(),1.639,0x739041,4)
 }
 for(let [x,z,h,s] of [[37.236,-45.314,3.691,5],[32.794,-32.051,3.608,5],[11.575,-32.14,3.83,5],[2.891,-32.863,3.531,5],[-8.468,-35.471,2.654,5],[-6.051,-31.159,2.554,5],[59.432,-43.366,2.149,5],[56.687,-38.948,2.887,5]]){
   tree(k,x,z,h,s,1.213,k.Y(x,z)-.125,false,false)
 }
 for(let [x,z,h] of [[24.338,-55.524,4.973],[44.142,-53.441,4.024],[58.471,-54.347,4.579],[-8.849,-37.866,4.333],[-17.112,-25.16,4.169]])pole(k,x,z,k.Y(x,z),h);
 for(let [x,z] of [[44.493,-37.491],[57.611,-32.924]]){
   const y=k.Y(x,z);
   k.beam('inside',[x,y,z],[x,y+.792,z],.076,0xbd2926,1,12);
   k.beam('trim',[x,y+.697,z],[x,y+.739,z],.136,0xbf3025);
   k.shape('inside','sphere',[x,y+.773,z],[.224,.173,.224],0xc7311e);
   k.beam('trim',[x-.172,y+.479,z],[x+.172,y+.479,z],.057,0x963023,1,10)
 }
 for(let [x,z] of [[43.914,-41.521],[-10.144,-38.211]]){
   const y=k.Y(x,z);
   k.beam('steel',[x,y,z],[x,y+2.326,z],.042,0x858c8f);
   const f=k.axis(x+.343,z,x-.343,z);
   f.box('trim',f.L*.5,y+1.972,.01,.679,.854,.039,0xd8dedf);
   const sign=k.materials.sticker('humanities-access',116,141,(c,w,h)=>{
     c.fillStyle='#2878a6';c.fillRect(0,0,w,h);
     art.letters(c,'♿',w*.5,h*.358,59,w*.91);
     art.letters(c,'无障碍通道',w*.5,h*.767,17,w*.94)
   });f.side('sign',.024,f.L-.024,y+1.572,y+2.37,.033,0xffffff,sign)
 }
 const z=-24.832;
 reflectingPool(k,7.188,z,42.712,-20.454,.029,{trim:.135});
 for(let x of [9.618,14.836,24.183,30.224,36.012,40.927]){
   k.box('stone',x,.081,-22.614,.376,.061,4.561,0x696d67)
 }
 for(let t of [west,east]){
   const m=oriented(k,t),L=t===west?-1.342:-1.651;
   for(let j=0;j<8;j++){
     const x=2.293+j*4.781,z=-23.218-k.rnd()*.486,y=m.Y(x,z);
     for(let q=0;q<4;q++)tufts(m,x+q*.991-1.353,y,z,.996,.62,1.063,0x77963b);
     if(j%2===1)tree(m,x,z-.804,4.622,2,.842,y-.04,true)
   }
 }
}
function westWalk(k){
 const y=G-.015;
 const stops=[[-14.33,-39.659],[-12.837,-36.227],[-11.511,-33.019],[-8.862,-29.317],[-7.931,-26.481],[-7.684,-21.621]];
 const pts=stops.map(([x,z],j)=>[x,j===stops.length-1?y:k.Y(x,z)+.108,z]);
 for(let i=0;i<pts.length-1;i++){
   const [x,h,z]=pts[i],[a,H,b]=pts[i+1];
   const P=[[x-2.093,z],[x+2.093,z],[a+2.093,b],[a-2.093,b]];
   textureSheet(k,'西入口步道',P,null,(u,v)=>h+(H-h)*(v-z)/(b-z),0xd3c3aa,'cobble',2.021,true);
   for(let s of [-1,1]){
     const x1=x+2.652*s,z1=z+.081;
     tufts(k,x1,k.Y(x1,z1),z1,1.227,.58,1.361,0x83a243)
   }
 }
 const x=-7.759,z=-20.73;
 for(let s of [-1,1])k.box('wood',x+3.566*s,y+1.901,z,.261,3.813,.464,0xac7148,0,true);
 k.box('wood',x,y+3.916,z,7.386,.259,.473,0xa46741);
 k.box('strip',x,y+3.771,z,6.956,.041,.131,0xffcd9d);
 localLight(k,x,y+3.645,z,7.851,11.043)
}
export function entrance(k,art){
 bridge(k);westWalk(k);stone(k,art);garden(k,art)
}
