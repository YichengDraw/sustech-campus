import {garden,driveway} from './forecourt.js';
import {PI,TAU} from '../science/kit.js';
import {admin,oriented} from './frame.js';
import {W,D,Y0,Y1,Y2,Y3,front,entrance,court,eastCourt} from './officeData.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {tree,tufts,grass,border,lamp,pole,edgeBench,reflectingPool,localLight} from './landscape.js';
import {incline} from './corridors.js';
import {brickRail} from './oFacade.js';

export function arrival(k,art){
 const [x,X]=entrance,y=Y0+.009,v=53.573;
 const bot=Y1,top=Y2+.025,h=top-y;
 const lower=54.074,upper=D+.014;
 // The 2022 street view shows a seven-riser toe flight, an intermediate landing and eleven more risers.
 const w=16.364,f0=front-w*.5,f1=front+w*.5;
 const m=y+(bot-y)*7/18;
 const rail=[-w*.5+.079,-4.927,4.927,w*.5-.079];
 stoneStairs(k,[front,lower],[front,51.991],w,y, m,7,{tile:0xddd9d0,riser:0xbdbebc,id:'flag',under:y-.104,rail,guide:true});
 plane(k,f0,50.771,f1,51.991,y-.123,m,0xd7d7d3,'flag');
 stoneStairs(k,[front,50.771],[front,upper],w,m,bot,11,{tile:0xe5e4de,riser:0xc6c6c3,id:'flag',under:y-.137,rail,guide:true});
 for(let u of rail){
   k.beam('rail',[front+u,m+.984,52.048],[front+u,m+.975,50.67],.032,0x8b8e90,1,12);
   k.collision(front+u,m+.491,51.375,.076,1.055,1.368)
 }
 for(let s of [-1,1]){
   const xx=s<0?x:X,a=s<0?x+.246:f1+.027,b=s<0?f0-.027:X-.246;
   for(let i=0;i<5;i++){
     const z=lower-(lower-upper)*(i+1)/5,zz=lower-(lower-upper)*i/5;
     const u=mid(a,b),rise=(bot-y)*(i+1)/5;
     k.block('stone',a,z,b,zz,y-.147,y+rise,0xb3b3b0,true);
     k.box('flag',u,y+rise+.027,zz-.127,b-a+.007,.072,.241,0xe0ded5);
     k.floor('shrub',a+.048,z+.047,b-.048,zz-.265,y+rise+.009,0x82904b,1.42);
     for(let v=a+.344;v<b-.127;v+=.55){
        tufts(k,v,y+rise+.029,z+.44,.652,.177,.561,i%2===0?0x6f9147:0x87a648,2);
        if(i<=2)for(let j=0;j<4;j++){
          k.shape('bloom','shrub',[v+(k.rnd()-.5)*.551,y+rise+.12+.086*k.rnd(),z+.515+.372*k.rnd()],
            [.071,.054,.072],k.pick([0xcb4b2f,0xe3a137,0xbb3227,0xc1722c,0xdd9250]))
        }
     }
   }
   k.box('eve',xx,mid(y,top),mid(D,v),.46,h,v-D+.177,0x565a5e,0,true);
   k.box('steel',xx,mid(y,top),v+.103,.463,h,.239,0x8c8e91);
   k.box('strip',xx-s*.226,mid(y+.232,top-.192),v+.228,.074,h-.424,.023,0xffedce);
   k.box('trim',xx-s*.197,mid(y,top),v+.091,.08,h,.306,0xc2c2be)
 }
 k.box('eve',mid(x,X),top-.102,mid(D,v),X-x+.436,.426,v-D+.216,0x51575c);
 k.box('trim',mid(x,X),top-.076,v+.135,X-x+.451,.427,.163,0xb8b9b7);
 k.box('strip',mid(x,X),top-.264,v+.231,X-x-.044,.055,.029,0xf8cf94);
 k.box('steel',mid(x,X),top+.169,v+.05,X-x+.445,.084,.353,0x505457);
 for(let j=0;j<8;j++){
   const a=x+1.813+j*(X-x-3.626)/7;
   for(let z of [48.58,51.18]){
     k.shape('trim','cyl1',[a,top-.319,z],[.134,.052,.134],0x686761);
     k.shape('glow','cyl1',[a,top-.342,z],[.112,.036,.112],0xffeed0);
     if((j%2===0)===(z<50))localLight(k,a,top-.51,z,9.892,12.548,0xffe8c6,true)
   }
 }
 // The garage entrance below the east wing is kept outside the occupied floor plan.
 const q=k.axis(60.786,D,69.08,D),z=D-.732;
 q.box('soffit',q.L*.5,mid(Y0,Y1+.475),-.828,q.L,Y1+.475-Y0,.106,0x343534,true);
 q.box('eve',q.L*.5,Y1+.429,-.304,q.L,.172,.908,0x585b5b);
 for(let j=0;j<14;j++)q.box('trim',q.L*.5,Y0+.071+.148*j,-.749,q.L,.115,.026,0x464948);
 for(let u of [.194,q.L-.197])q.box('pier',u,mid(Y0,Y1+.43),-.296,.389,Y1+.43-Y0,.889,0xe4e3de,true);
 art.plate(q,q.L*.5,Y1+1.072,.473,3.463,.593,'地下车库','PARKING',true,431,86);
 for(let i=0;i<3;i++){
   const x=61.557+i*2.985;
   k.beam('steel',[x,y,49.361],[x,y+.616,49.361],.061,0x515355,1,10);
   k.beam('trim',[x,y+.464,49.361],[x,y+.545,49.361],.066,0xefbd41,1,10)
 }
 k.spawn('办公楼',[38.397,Y0+1.679,67.032],[39.477,Y1+2.775,46.241],
  '立信路一侧的大台阶和深色雨棚。进入门厅后可从庭院两侧走到会议室和楼梯。');
 k.spawn('办公楼 · 前厅',[34.736,Y1+1.65,44.044],[40.608,Y1+1.346,31.226],
  '沿遮雨的连廊绕过水池可到北侧会议区，西边有楼梯和电梯。')
}
function pavers(k,shape,y,base,id='flag',tint=0xd5d4cc){
 return textureSheet(k,'立信路拼花花岗岩',shape,base,y,tint,id,3.215,true)
}
export function plaza(k,art){
 const h=Y0+.009;
 // Overall edge from the office corner to the tree line was triangulated from panorama nodes 451–455.
 const l=21.293,r=59.166,B=68.612,A=54.074;
 plane(k,l,A,r,B,h-.5,h,0xe9e8e7,'forecourt',true,5.248);
 for(let x of [l+.206,l+1.292,r-1.105,r-.215])k.box('stone',x,h+.009,mid(A,B),.093,.019,B-A,0x948f8b);
 for(let x=l+2.347;x<r-2.006;x+=5.624)k.box('trim',x,h+.009,B-.173,.062,.028,.172,0x6c7172);
 plane(k,22.214,D,25.544,A,h-.222,h,0xc9c9c3,'flag');
 plane(k,53.692,D,56.263,A,h-.255,h,0xd0cec7,'flag');
 // Transition to the two retained sections of Lixin Road at the elevations of the graded ground.
 const width=5.402;
 const s1=20.392,s2=22.809,ct=65.192;
 const u0=k.Y(s1,ct)+.126;
 incline(k,[s1,ct],[s2,ct],width,u0,h+.017,{rail:false,id:'flag',col:0xcccac1,lines:false});
 const walkZ=68.608;
 const low=.686,lastZ=70.228;
 stoneStairs(k,[mid(l,r),lastZ],[mid(l,r),walkZ],r-l,low,h,4,{tile:0xd9d9d4,riser:0xa9a9a4,id:'flag',under:.073});
 for(let i=0;i<15;i++){
   const x=l+(r-l)*i/15,X=l+(r-l)*(i+1)/15;
   const ring=[[x,lastZ],[X,lastZ],[X,73.851],[x,73.851]];
   pavers(k,ring,(x,z)=>z<71?low+.008:k.Y(x,z)+.057,(x,z)=>k.Y(x,z)-.132,'flag',0xc3c2be)
 }
 driveway(k,h);
 for(let dir of [1,-1]){
   const x=dir===1?r:l;
   const from=dir===1?68.651:55.2,to=dir===1?70.371:61.5;
   plane(k,dir===1?x:x-.173,from,dir===1?x+.173:x,to,h-.558,h+.075,0xc4c2b9,'stone');
 }
 // Trees, plinths, guide lights and smaller planting beds outside the two side volumes.
 for(let [x,z,X,Z,h0] of [[.594,48.753,17.502,60.697,.135],[.557,60.804,17.517,62.046,.142]]){
   border(k,x,z,X,Z,h,h0,true,0x729343,false);
   const n=(X-x)*.961;
   for(let i=0;i<n;i++){
     let u=x+.664+i,v=z+.721+k.rnd()*(Z-z-.981);
     if(u<X-.2)tufts(k,u,h+h0,v,1.016,.621,1.213,0x668333,3)
   }
 }
 for(let [x,z,h0,n,r] of [[3.332,53.596,7.461,1,.794],[10.473,55.196,6.266,2,.723],[16.783,52.879,6.154,1,.691],
 [14.794,58.437,4.615,0,.796],[57.613,51.793,4.34,1,.616],[71.985,48.379,7.641,1,.961],
 [74.471,43.368,6.88,1,.934],[72.945,33.645,5.972,1,.866],[75.095,26.714,6.47,1,.956],
 [-5.398,41.759,8.957,2,1.074],[-4.917,25.604,7.666,0,1.01],[-4.897,10.882,8.116,1,1.102]]){
   let plant=z>48.4&&x>.5&&x<60?h+.14:k.Y(x,z)-.055;tree(k,x,z,h0,n,r,plant,true)
 }
 for(let [x,z] of [[15.016,62.163],[59.568,57.298],[21.595,71.793],[69.721,60.163],[72.262,31.186]])pole(k,x,z,k.Y(x,z),4.223);
 for(let x of [22.136,57.683])for(let z of [54.496,66.314])lamp(k,x,z,h,.881);
 for(let x of [4.596,8.276,12.013])edgeBench(k,x,62.327,2.513,k.Y(x,62.327),0,0xa57143);
 garden(k,art,h);
 // Tight stone trough continues around the rear wall.
 for(let [x,z,X,Z] of [[-.121,-2.884,W+.209,-.02],[-2.853,-2.83,-.128,D+.214],[W+.04,-2.751,W+2.843,D+.173]]){
   plane(k,x,z,X,Z,Y0-.712,Y0+.021,0xd8d7cd,'flag')
 }
}
function island(k,x,z,w,d,y,c){
 const ring=[];
 for(let j=0;j<19;j++){
   const t=j/19*TAU;
   const dx=Math.cos(t),dz=Math.sin(t);
   ring.push([x+dx*w*.5*(.91+.09*Math.cos(t*3))+.212*dz,z+dz*d*.5*(1+.128*Math.cos(3*t))+.41*dx])
 }
 textureSheet(k,'镜池树岛',ring,y-.231,y+.041,c,'gravel',1.923,true);
 for(let j=0;j<ring.length;j++){
   const [x,z]=ring[j],[u,v]=ring[(j+1)%ring.length];
   const dx=(u-x)*.049,dz=(v-z)*.049;
   k.beam('stone',[x-dx,y+.057,z-dz],[u+dx,y+.057,v+dz],.084,0xbdbcb4,1,8)
 }
 for(let j=0;j<13;j++){
   const t=k.rnd()*TAU,r=.293+k.rnd()*.446;
   const u=x+Math.cos(t)*r*w*.453,v=z+Math.sin(t)*r*d*.45;
   tufts(k,u,y+.051,v,.917,.166+.239*k.rnd(),.688,0x799346,2);
   grass(k,u,y+.076,v,8,0x557d3a)
 }
 tree(k,x,z,4.679+k.rnd()*1.935,2,.822,y+.024,false,true);
 lamp(k,x+w*.304,z+.199,y+.059,.462)
}
export function pools(k){
 const p=Y1-.146;
 // Two basins and five planted islands, traced from the entrance-level plan (2Cb).
 for(let [x,z,u,v] of [court,eastCourt]){
   plane(k,x,z,u,v,p-.387,p,0x45585a,'flag');
   reflectingPool(k,x+.013,z+.014,u-.016,v-.014,p,{trim:.077});
   for(let [a,b,c,d] of [[x,z,x+.292,v],[u-.292,z,u,v],[x+.279,v-.272,u-.283,v],[x+.284,z,u-.279,z+.251]]){
     plane(k,a,b,c,d,p-.21,Y1+.013,0x9c9d98,'stone')
   }
 }
 for(let [a,b,c,d] of [[22.247,25.882,7.539,3.717],[28.224,21.523,12.527,5.024],[41.523,20.771,9.422,3.448],[45.246,25.954,10.977,5.1],[63.386,25.598,7.962,3.583]]){
   island(k,a,b,c,d,p+.104,0xdbdbd8)
 }
 for(let z of [18.691,28.621])for(let x of [20.493,33.615,49.292,58.683,68.576])lamp(k,x,z,Y1,.543);
 const light=Y1+.031;
 for(let [x,z,w,d] of [[20.491,40.519,2.857,3.765],[23.469,42.807,2.668,2.367]]){
   border(k,x-w/2,z-d/2,x+w/2,z+d/2,light,.192,true,0x698132);
   tree(k,x,z,4.091,2,.768,light+.146)
 }
 for(let x of [11.543,15.255])for(let z of [21.046,26.994]){
   k.box('pier',x,Y1+2.186,z,.468,4.359,.466,0xdddcd7,0,true)
 }
 edgeBench(k,16.726,23.735,4.638,Y1,PI*.5);
 edgeBench(k,16.394,28.219,3.113,Y1,PI);
 edgeBench(k,28.237,30.156,4.82,Y1,PI*.002);
 edgeBench(k,38.091,30.156,4.831,Y1,PI*.002);
 edgeBench(k,46.138,30.156,4.716,Y1,PI*.002);
 k.spawn('办公楼 · 镜池',[19.638,Y1+1.648,16.912],[42.842,Y1+.744,23.582],
  '一层走廊围合两座水池，池中的五处种植岛按首层平面图布置。')
}
