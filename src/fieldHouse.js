import {T,D,H,PI,TAU,point,relative,spawn,standard,addBox,lightDot,rng,col,landmarkGroup} from './base.js';
import {Batch,Soup,sign,paintTexture} from './geom.js';
import {kit,line} from './architecture.js';
import {furnishings} from './interior.js';
import {integrate} from './locations.js';
import {ivy} from './ivy.js';
import {gardenRoof} from '../hydro/gardenRoof.js';
import {poolPorch} from '../hydro/portico.js';
import {gymGames} from './indoorGames.js';
import {swimmingPool} from './pool.js';
import {poolWing} from './poolWing.js';
import {local,bench,bin} from './streets.js';

export function fieldHouse(root,climate){
 const o=D.g.buildings.find(d=>d.k==='12870273'),ground=o.y;
 let k=kit('风雨操场',ground,o.c,{detailRange:197,insideRange:228,seed:82560}),f=furnishings(k);
 const {b,inside,trim,r,pos,wall,box,shaft,rail,panel,spot,floor,steps,doorway,planter}=k;
 const X=-23.21,Z=-194.78,a=-.51941,P=(u,v)=>point(X,Z,a,u,v),p=(u,v,h)=>pos(P(u,v),h),poly=pts=>pts.map(u=>P(...u)),rect=(u,v,U,V)=>poly([[u,v],[u,V],[U,V],[U,v]]);
 const plinth=.083,roof=9.614,eave=9.295,sand=0xd6be96,dark=0x463e35,terra=0xcb806e;
 const ctx={P,p,poly,rect,a,k,f,ground,plinth,roof,sand,dark,terra,climate};
 const base=poly([[-35.994,62.74],[-12.033,63.358],[-8.203,43.041],[20.597,12.919],[31.596,-13.27],[-8.647,-11.206],[-8.047,-24.245],[-31.38,-27.28],[-35.49,-17.863]]);
 const well=poly([[-21.969,13.847],[-4.182,13.93],[-4.218,23.666],[-9.391,28.781],[-22.339,28.781]]);
 floor([base],plinth,'outdoorFloor',{depth:.139,finish:col(0xadac9f).multiplyScalar(2.161)});
 // Measured setback above the entrance. The lower wing shares the lobby,
 // the raised tennis deck ends behind the two tanks on its north roof.
 const upper=[...base.slice(0,6),P(-8.488,-17.37),base[8]];
 gardenRoof(ctx,upper,well,eave);
 const cap=(A,B,h=roof,w=1.034)=>{
   wall(A,B,h,h+w,'white',0xcfbd9f,.156);wall(A,B,h+w,h+w+.074,'tint',0x999381,.195,false)
 };
 for(let i=0;i<upper.length;i++)cap(upper[i],upper[(i+1)%upper.length]);
 wall(upper[6],upper[7],6.187,eave,'white',0xd4c6aa,.234);
 wall(upper[6],base[6],5.946,6.529,'white',sand,.192);
 for(let i=0;i<well.length;i++){
  if(i===4){rail(well[4],P(-21.894,13.847),roof);continue}
  if(i===3){rail(well[3],P(-16.209,28.78),roof);rail(P(-19.276,28.78),well[4],roof);continue}
  rail(well[i],well[i+1],roof,1.157,0x3f4944)
 }
 // Courtyard staircase with two open flights and a landing kept within
 // the pentagonal daylight well visible from above.
 const mid=(roof+plinth)*.5;
 steps(P(-20.535,28.761),P(-20.535,19.155),plinth,mid,2.503,{n:28,edge:dark});
 floor([rect(-21.868,15.741,-16.425,19.189)],mid,'inStone',{depth:.255});
 steps(P(-17.762,19.136),P(-17.762,28.798),mid,roof,2.533,{n:28,edge:dark});
 rail(P(-21.868,19.193),P(-21.868,15.741),mid);
 rail(P(-21.868,15.741),P(-16.425,15.741),mid);
 rail(P(-16.425,15.741),P(-16.425,19.168),mid);
 planter(P(-11.266,20.144),plinth,5.672,7.874,a,'bamboo',{h:.48});
 for(let t of [16.435,20.532,24.463])bench(b,...p(-7.438,t,plinth),a+PI/2,'内院长椅');
 for(let [u,v] of [[-13.549,20.42],[-9.78,19.88]]){
   let [x,y,z]=p(u,v,.556);D.extraTrees.push([x,z,1,6.578,.894,y,false])
 }
 spot('内院楼梯',P(-20.54,30.382),plinth+.022,P(-20.535,18.38),4.038);
 spot('屋顶花园',P(-17.685,30.28),roof+.025,P(-1.61,-3.417),roof+1.543);
 // Screen at the street corner and terminal wall behind the blue canopies.
 function beam(u,v,h1=eave){
  b.disk('white',...p(u,v,(h1+plinth)*.5),.248,h1-plinth,a,0xdccbb0,16);
  D.colliders.push({center:p(u,v,(h1+plinth)*.5),cylinder:[h1-plinth,.248]});
  b.contact(...p(u,v,plinth),1.784,1.74,a)
 }
 for(let v of [-11.31,-3.25,4.79,12.91])for(let u of [-34.209,-25.847])beam(u,v);
 poolPorch(ctx,beam);
 for(let u of [-30.171,-26.904,-24.285,-8.112,-2.613,4.713])beam(u,31.686);
 wall(P(-35.726,7.122),P(-35.726,34.085),5.833,roof+.96,'white',sand,.387);
 wall(P(-35.726,1.973),P(-35.726,16.913),plinth,5.841,'white',sand,.39);
 wall(P(-35.726,-17.733),P(-35.726,8.263),5.823,roof+.961,'white',sand,.389);
 wall(P(-35.726,-12.468),P(-35.726,1.994),plinth,5.889,'white',sand,.391);
 wall(P(-35.726,-17.705),P(-31.334,-27.245),6.637,roof+.891,'white',sand,.346);
 ivy(k,P(-35.884,-17.819),P(-35.884,9.49),roof+1.058,s=>s<.189?5.99:s>.74?.73+8*(s-.74):.351,{trail:1.172});
 ivy(k,P(-31.531,-27.357),P(-35.88,-17.78),roof+1.045,6.88);
 ivy(k,P(-35.885,9.31),P(-35.885,20.359),roof+1.031,s=>s>.65?7.437+(s-.65)*6.363:3.487+s*5.315);
 for(let i=0;i<35;i++){
   let v=.68+i*1.741;
   if(v>6.161&&v<34.176)trim.box('tint',...p(-35.933,v,8.241),.015,4.704,.016,a,0xa99273,false,false);
 }
 // Recessed shadow lettering runs towards the courtyard entrance.
 panel('SPORTS CENTER','',P(-35.949,20.536),7.996,24.776,2.07,a-PI/2,{tracking:.267,color:'#31291d',pixels:2048,weight:780,mount:'far'});
 for(let [u,t,w]of [[-30.815,16.67,4.216],[-30.615,9.48,5.822],[-30.115,-8.43,5.189]]){
   shaft(P(u,t-w/2),P(u,t+w/2),plinth,3.621,{beam:.066,bars:[.57,1.746,2.78],pitch:.924});
   box('tint',P(u+.361,t),.535,w-.116,plinth,3.613,0x959d92,a,true);
   for(let v=-1;v<=1;v++){
     let text=v===-1?'场馆服务':v===0?'场地预约':'运动指南';panel(text,'SUSTech SPORTS',P(u-.084,t+w*.307*v),1.53,w*.248,1.106,a-PI/2,{bg:'#356b68',color:'#edeadd',pixels:320})
   }
 }
 // Main practice floor opens to the entrance lobby at the west end.
 function hall(A,B,color,door=false,material='tintedGlass',high=5.117){
   const {a,L,at}=line(A,B);
   wall(A,B,3.643,high,'white',color,.204);
   if(door)doorway(A,B,plinth,3.661,{w:1.93,c:color,label:door,wood:false,height:2.713,tag:true,center:door.includes("篮球馆西")||door.includes("篮球馆东")?4.313:undefined});
   else wall(A,B,plinth,3.661,'white',color,.21);
   shaft(A,B,high,eave-.43,{bars:[high+1.29,high+2.502],pitch:1.507,material});
   wall(A,B,eave-.432,eave,'white',color,.247);
   let n=Math.round(L/7.165);
   for(let i=1;i<n;i++)box('white',at(L*i/n),.361,.427,plinth,eave,color,a,true)
 }
 hall(P(-18.68,10.825),P(-18.68,-9.715),0xcba991,'篮球馆西门');
 hall(P(-18.68,-9.715),P(19.519,-9.715),0xd3ad93);
 hall(P(19.519,-9.745),P(19.519,10.825),0xceaa92,'篮球馆东门');
 hall(P(19.519,10.825),P(-18.68,10.825),0xd3ad93,'篮球馆南门');
 for(let s of [-1,1]){
   for(let j=-2;j<=2;j++){
    if(j===0)continue;
    let [x,y,z]=p(j*5.841,s>0?9.711:-8.52,plinth+.022);
    bench(inside,x,y,z,a+(s>0?PI:0),'篮球场边')
   }
 }
 // The four-court hall has vermilion walls, upper steel-framed windows, and red flooring.
 hall(P(-35.876,32.661),P(-12.137,32.661),terra,'匹克球馆入口','bentGlass',5.82);
 hall(P(-12.137,32.661),P(-12.137,62.531),terra);
 hall(P(-12.137,62.53),P(-35.856,62.53),terra);
 wall(P(-35.865,63.471),P(-12.078,63.471),plinth,roof+.889,'white',sand,.212);
 wall(P(-35.82,32.541),P(-35.82,62.617),plinth,1.531,'white',sand,.253);
 wall(P(-35.871,32.54),P(-35.871,62.671),6.512,roof+.947,'white',sand,.253);
 for(let [v,V] of [[32.537,38.732],[58.738,62.848]])wall(P(-35.884,v),P(-35.884,V),1.532,6.574,'white',sand,.257);
 for(let i=0;i<3;i++){
   let v=38.634+6.724*i;
   if(i===1)wall(P(-35.567,v),P(-35.567,v+6.76),1.74,6.724,'white',sand,.262);
   else shaft(P(-35.43,v),P(-35.43,v+6.69),1.536,6.736,{material:'tintedGlass',bars:[2.483,3.723,4.867,5.822],pitch:1.319});
 }
 for(let u of [-35.908,-12.24])for(let v=34.12;v<62;v+=5.716)wall(P(u-.113,v),P(u-.11,v+.019),.241,9.446,'tint',0x867253,.024,false,trim);
 for(let i=0;i<6;i++){
    let v=39.891+3.122*i,u=-37.427,w=1.524;
    for(let t of [-1,1])for(let j of [-1,1])trim.disk('aluminium',...p(u+w*j,v+w*t,1.18),.023,2.312,a);
    for(let s of [-1,1]){
      wall(P(u+s*w,v-w),P(u+s*w,v+w),2.162,2.457,'tint',0x0b8db9,.031,false,trim);
      wall(P(u-w,v+s*w),P(u+w,v+s*w),2.162,2.456,'tint',0x0c82b6,.031,false,trim);
    }
    let d=k.layer('whiteWall','trim'),q=p(u,v,3.437),poly=[p(u-w,v-w,2.457),p(u-w,v+w,2.457),p(u+w,v+w,2.457),p(u+w,v-w,2.457)];
    for(let j=0;j<4;j++)d.tri(poly[j],poly[(j+1)%4],q,j%2?0x1299c9:0x1e83b6)
 }
 ivy(k,P(-35.946,33.154),P(-35.946,38.394),roof+.849,s=>.614+5.127*Math.sin(s*PI));
 ivy(k,P(-36.024,57.711),P(-36.024,62.611),1.551,.131);
 for(let t of [41.519,46.447,51.339,56.149]){
   wall(P(-39.147,t-2.418),P(-39.147,t+2.454),.027,.396,'white',0xebdfc8,.374);
   for(let j=-3;j<=3;j++){
     let [x,y,z]=p(-39.116,t+.69*j,.346);D.extraTrees.push([x,z,5,.679+r()*.281,1.312,y,false])
   }
 }
 // Changes of level and the exposed concrete ramp of the north portal.
 steps(P(-37.895,-19.433),P(-30.91,-19.433),.034,.733,4.72,{n:5,edge:dark,rails:false});
 steps(P(-30.911,-19.433),P(-26.561,-19.433),.733,plinth,4.729,{n:5,rails:false});
 for(let j=0;j<22;j++)trim.box('tint',...p(-35.427+j*.197,-15.257,.582),.026,1.086,1.893,a,0x878680,false);
 floor([poly([[-38.83,63.316],[-38.823,-17.685],[-44.38,-21.963],[-47.1,63.349]])],.024,'inStone',{depth:.023,solid:false,finish:col(0xbc8271).multiplyScalar(2.441)});
 for(let i=0;i<45;i++){
   let v=-15.722+1.769*i;if(v>17.153&&v<33.473)continue;
   box('white',P(-41.557,v),5.338,.513,.031,.035,0x9c6862,a,false,b,false);
 }
 for(let i=0;i<4;i++){
   for(const [z,Z]of [[-19.344,15.273],[35.284,62.293]])box('white',P(-39.465+.048*i,(z+Z)*.5),.028,Z-z,.042,.046,0xd2a94c,a,false,b,false);
   for(const [z,Z]of [[15.273,17.221],[35.284,33.291]])trim.beam('white',p(-39.465+.048*i,z,.043),p(-37.632+.071*i,Z,.048),.029,.006,0xcea756,false);
 }
 for(let [u,v] of [[-33.92,15.831],[-32.026,-15.914],[-14.06,29.525]])bin(inside,...p(u,v,plinth),a-PI/2);
 // Access to the green roof, the two sports halls and the aquatic centre.
 for(let [u,v,h,rot,name] of [[-30.78,16.772,3.417,a-PI/2,'风雨操场'],[-20.271,29.576,2.991,a+PI,'天台网球场'],[-31.087,-12.32,3.115,a+PI,'游泳池']]){
  panel(name,'SUSTech  /  SPORTS',P(u,v),h,2.471,.707,rot,{bg:'#0e6764',color:'#eff2ee',pixels:512})
 }
 for(let i=0;i<4;i++){
  let [x,y,z]=p(-25.886+i*5.576,12.055,roof+.138);D.extraTrees.push([x,z,5,.623+r()*.43,1.561,y,false]);
 }
 // Corresponding planting on the lower roof of the opposite entrance.
 const plant=standard('roofLawn',0x94ad6e,.94,0,{map:D.tex.meadow,vertexColors:true});
 plant.color.setRGB(1.179,1.265,.966);
 spot('入口',P(-40.987,28.992),.061,P(-19.348,22.68),3.098,{kind:'建筑',desc:'阅湖东侧的绿墙体育场馆，内院楼梯上到网球场。'});
 gymGames(ctx);swimmingPool(ctx);poolWing(ctx);
 const result=k.finish();integrate('风雨操场',result,[o],root,climate,878)
}
