import {T,D,V,H,PI,point,relative,col,addBox,addSeat,standard,lightDot} from './base.js';
import {Batch,Soup,sign} from './geom.js';
import {line} from './architecture.js';
import {bench,bin} from './streets.js';
import {ivy} from './ivy.js';
import {heatField} from '../hydro/collector.js';
import {pierRun} from '../hydro/arcade.js';

export function poolWing(c){
 const {P,p,poly,rect,a,k,f,ground,plinth,roof,sand,dark,terra}=c;
 const {b,inside,trim,wall,box,shaft,floor,spot,doorway,steps,rail,panel,r,planter}=k;
 // Treat the two sections of the narrows as arcades and leave a clear route
 // between the forecourt, pool entrance and teaching spaces.
 // These blocks flank the entrance, and the arcade beneath the collectors
 // continues toward the university clinic.
 let side=poly([[-30.72,-26.208],[-26.678,-37.943],[-15.324,-60.23],[-7.65,-80.273],[-6.743,-73.135],[-8.271,-23.444]]);
 let north=poly([[-8.327,-77.812],[-.378,-97.331],[16.816,-141.612],[26.989,-147.787],[70.15,-173.674],[73.56,-166.673],[30.09,-130.663],[23.79,-111.33],[24.12,-93.41],[.367,-93.23],[-5.627,-77.812]]);
 floor([side],plinth,'outdoorFloor',{depth:.15});
 // This slab folds down at the wall of the raised tennis deck. The upper
 // setback is in fieldHouse; retain the existing entrance route underneath.
 const solarWing=[...side.slice(0,5),P(-8.271,-23.444),P(-8.488,-17.37),P(-35.49,-17.863),P(-31.38,-27.28)];
 heatField(c,solarWing,6.282);
 for(let i of [3,4,5]){
   wall(solarWing[i],solarWing[i+1],5.78,6.532,'white',sand,.17);
   wall(solarWing[i],solarWing[i+1],6.532,6.566,'tint',0xb9b8a7,.192,false)
 }
 wall(P(-31.38,-27.28),P(-30.72,-26.208),3.693,6.77,'white',sand,.22);
 wall(P(-35.49,-17.863),P(-31.38,-27.28),6.109,6.691,'white',sand,.226);
 for(const u of [-27.843,-17.513,-8.566]){
   // The last column is cast into the west wall. Keep its back face in
   // place behind the slot of glazing visible in the club photograph.
   const inside=u>-9?.122:0;
   box('white',P(u-.5*inside,-22.702),.412-inside,.482,plinth,5.935,0xd7cebe,a,true)
 }
 floor([north],plinth,'outdoorFloor',{depth:.162});
 let garden=north;
 floor([garden],9.237,'roofLawn',{depth:.397,finish:0xedf0af});
 for(let [u,v,U,V] of [[-30.72,-26.208,-26.678,-37.943],[-26.67,-37.93,-15.324,-60.23],[-15.324,-60.23,-7.65,-80.273]]){
   const A=P(u,v),B=P(U,V),{L,at,a}=line(A,B);
   let n=Math.ceil(L/5.271);
   for(let i=0;i<=n;i++)box('white',at(i*L/n),.32,.566,plinth,5.94,sand,a,true);
   wall(A,B,3.693,6.77,'white',sand,.283);
   ivy(k,B,A,6.77,t=>4.722+.771*Math.sin(t*6.38+v));
 }
 // The covered link is aligned with the long edge of the pool.
 const link=poly([[-10.815,-74.493],[-7.992,-74.324],[-8.549,-23.19],[-12.173,-23.267]]);
 floor([link],.061,'outdoorFloor',{depth:.152});
 floor([link],5.971,'outdoorFloor',{depth:.245});
 const placePier=pierRun(c);
 for(let v=-27.817;v>=-73.68;v-=5.55){
  // The west end is supported by the club wall and recessed entrance.
  if(v>=-39.)continue;
  placePier(v);
  f.ceiling(P(-10.1,v+.413),5.681,a,1.153,.198)
 }
 for(let j=0;j<4;j++){
  let u=-19.923+j*2.294,v=-30.537;
  box('white',P(u,v),2.156,.68,.093,2.296,0xccd9d8,a,true);
  for(let i=0;i<3;i++)for(let h=0;h<4;h++){
   let x=u+(i-1)*.697,y=.403+h*.533;
   box('tint',P(x,v+.363),.667,.033,y-.251,y+.254,(i+h+j)%4===0?0x267277:0xeeeeeb,a,false,inside,false);
   box('ink',P(x+.216,v+.387),.093,.037,y-.046,y+.042,0xffffff,a,false,trim,false);
   box('tint',P(x-.107,v+.386),.201,.027,y+.119,y+.146,0x849991,a,false,trim,false)
  }
 }
 f.reception(P(-18.807,-25.46),plinth,a,4.386,'游泳池','SWIMMING POOL');
 f.foliage(P(-20.473,-27.985),plinth,1.22);
 spot('泳池入口',P(-24.242,-22.11),.11,P(-11.394,-26.672),1.36,{kind:'运动'});
 for(let v of [-35.21,-39.218,-43.115,-47.116]){
  bench(inside,...p(-13.769,v,plinth),a+PI*.5,'游泳池长椅')
 }
 // A low screen before the changing areas, with translucent clerestories.
 wall(P(-15.28,-54.351),P(-15.28,-34.041),plinth,3.41,'white',0xddd6c7,.163);
 wall(P(-15.288,-34.086),P(-23.341,-34.086),plinth,3.458,'white',0xdcd7c5,.161);
 for(let [v,name] of [[-42.271,'更衣室'],[-49.342,'淋浴区']])panel(name,'',P(-15.177,v),2.247,1.934,.584,a+PI*.5,{bg:'#296663',pixels:384});
 // The roof edge steps up here and follows the diagonal centreline.
 // Keep the same public passage and land each post directly under the slab.
 for(let v of [-79.63,-85.416,-91.232]){
  const west=-8.327+(v+77.812)/(-97.331+77.812)*7.949;
  const east=-5.627+(v+77.812)/(-93.23+77.812)*5.994;
  for(let u of [west+.426,east-.426]){
   b.disk('white',...p(u,v,4.461),.198,8.836,0,sand,16);
   D.colliders.push({center:p(u,v,4.485),cylinder:[8.937,.198]});
   trim.disk('white',...p(u,v,8.617),.244,.391,0,0xd8c9b5,16,false,1.322)
  }
 }
 wall(north[0],north[9],6.176,9.191,'white',sand,.232);
 for(let i of [0,8])wall(north[i],north[i+1],8.332,9.157,'white',sand,.212);
 f.ceiling(P(-4.068,-85.061),8.681,a+.358,1.216,.229)
 for(let j of [0,2,3,5,6,7,8,9]){
   let x=north[j],y=north[(j+1)%north.length];
   wall(x,y,9.147,9.532,'white',sand,.184)
 }
 // Double-height northern court and access through the stepped passage.
 for(let [A,B] of [[[.172,-109.398],[22.46,-109.398]],[[22.46,-109.398],[22.46,-94.022]],[[22.46,-94.022],[.172,-94.022]],[[.172,-94.022],[.172,-109.398]]]){
   let from=P(...A),to=P(...B);
   if(A[0]===B[0])shaft(from,to,plinth,4.153,{door:true,w:2.179,tag:'羽毛球区',label:'羽毛球区入口',en:'BADMINTON',bars:[1.01,3.183]});
   else wall(from,to,plinth,4.153,'white',0xe3d8cc,.209);
   shaft(from,to,4.148,8.56,{material:'tintedGlass',pitch:1.637,bars:[6.297]});
   wall(from,to,8.514,9.545,'white',sand,.2)
 }
 for(let [A,B,h] of [[[1.243,-97.665],[17.063,-141.57],4.881],[[17.063,-141.57],[26.989,-147.787],3.398],[[26.989,-147.787],[70.15,-173.674],4.322]]){
  let A0=P(...A),B0=P(...B),{L,a,at}=line(A0,B0),n=Math.ceil(L/7.21);
  for(let j=0;j<=n;j++)box('white',at(L*j/n),.458,.487,plinth,h,sand,a,true);
  wall(A0,B0,h,9.692,'white',sand,.424);
  ivy(k,B0,A0,9.739,t=>h+.582*Math.sin(19.63*t)+.401,{offset:.188})
 }
 let fran=line(P(27.188,-147.53),P(69.961,-173.056));
 const Q=(u,d=0)=>fran.at(u,d);
 for(let t of [1.213,10.457,20.14,30.022,39.113]){
   let at=Q(t,1.211);lightDot(...k.pos(at,3.7),19.3,7.3)
 }
 const h=4.438;
 for(let u of [.24,6.48,13.588,19.311,26.817,34.12]){
   let full=u<18?10.197:7.725,span=5.637;
   let from=Q(u,1.264),to=Q(u+span,1.264);
   shaft(from,to,plinth,h,{bars:[1.093,3.327],door:u===.24||u===13.588,w:2.219,tag:u===.24?'社康中心':'',label:'服务大厅玻璃门'});
   wall(Q(u,full),Q(u+span,full),plinth,h,'white',sand,.18)
 }
 wall(Q(0,1.27),Q(0,10.457),plinth,h,'white',0xeeeeea);
 wall(Q(18.959,1.26),Q(18.959,10.28),plinth,h,'white',0xeee6d9);
 floor([[Q(0,1.15),Q(0,10.592),Q(19.012,10.592),Q(19.012,1.15)]],h,'outdoorFloor');
 f.reception(Q(9.784,7.327),plinth,fran.a+PI,5.48,'社康中心','COMMUNITY HEALTH SERVICE');
 for(let i=0;i<4;i++)for(let u of [5.944,12.778])f.seat(Q(u+i*.641,4.02),plinth,fran.a,'study','候诊椅',0x3e7e79);
 f.foliage(Q(.96,9.047),plinth,1.345);f.foliage(Q(17.954,8.918),plinth,1.145);
 panel('社康中心','COMMUNITY HEALTH SERVICE',Q(8.195,-.346),4.254,6.149,.993,fran.a+PI,{bg:'#246961',pixels:768});
 spot('社康中心前厅',Q(2.663,4.199),plinth+.014,Q(10.177,6.274),1.562,{kind:'生活',desc:'按路边标识定位的公共接待区，陈设为估建。'});
 for(let i=0;i<10;i++){
   let w=1.04+r()*.246,[x,z]=fran.at(19.737+i*1.736,-.741);
   D.extraTrees.push([x,z,5,w,1.413,H(x,z),false])
 }
}
