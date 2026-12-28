// Public areas from SUSTech-2017-205. Origin of the 37 × 12.60 m passage is X,Z.
// Keep the two cores, both stair wells and the lift shafts as openings in every floor.
import {P,cx as X,cz as Z,base as b,main as a,third as t,roof as r,labEast as E,ink,linen,straw,soffit,ledge,slate,al,green,brick,ochre} from './frame.js';
import {turn,service,spots,extinguisher,plantRoom,desk,chair,shelving} from './common.js';
import {courtPlant} from './courtPlant.js';
import {labShell} from './labShell.js';
import {labRooms} from './labRooms.js';
const half=P*.5,W=4.102,W0=10.829,v=47.843,C=4.474,B=6.307;
// Section 10 scales to 3.40 m between the first and last nosings.
const runNorth=-1.691,runSouth=1.709,returnN=-4.376,returnS=4.376;
const tile=0xd5d2ca,red=0xc7653a;
export function northEdge(x){return x<28.83?-68.741+(x-W)*.2769:-61.889+.0103*(x-28.83)}
export const southEdge=x=>-16.831-(x-W)*.0267;
export function coreLabs(k){
 const {T,out,world,worldYaw,axis,box,block,wall,partition,rect,poly,windows,shape,rail,beam,tree,plant,face,zone2,lamp,print,logo,spawn}=k;
 // North, south floor plates and the central spine. Heights refer to finished floors.
 for(let [y,h1]of [[b,a-.254],[a,t-.289],[t,r-.27]]){
  const base=y===b,third=y===t,m=third?'tile':'stone',L=base?.208:third?.289:.254,clr=third?0xdedbd1:tile;
  const slab=(x,z,q,u,co=clr,mat=m)=>rect(mat,x,Z+z,q,Z+u,y,co,true,L);
  const wing=third?{n:61.852,s:52.104}:{n:v,s:v};
  const edge=third?E:()=>v;
  poly('tile',[[W,northEdge(W)],[28.835,northEdge(28.835)],[wing.n,northEdge(wing.n)],[edge(Z-B),Z-B],[W,Z-B]],y-L,y,0xddd9d0);
  poly('tile',[[W,Z+B],[edge(Z+B),Z+B],[wing.s,southEdge(wing.s)],[W,southEdge(W)]],y-L,y,0xddd9d0);
  if(base)slab(W,-B,X,B,0xd6cfc0,'tile');
  if(third)slab(W,-B,X,B);
  const low=base?W0:X;
  // 1.83 m clear north and south galleries and the west lobby.
  for(let j of [-1,1]){
   let [z,H]=j<0?[-B,-C]:[C,B];
   slab(low,z,v,H);
   if(!base)rail(24.6,Z+j*(C+.045),j===-1&&y===a?37.323:38.993,Z+j*(C+.045),y,y,1.097,ink);
   box('lime',31.786,y-(base?.097:third?.372:.425),Z+j*(C+.022),14.319,base?.204:third?.715:.863,.139,0xd7d1c5);
   if(!base)for(let x of y===a&&j===-1?[24.565]:[24.565,39.07])box('lime',x,(y+h1)*.5,Z+j*4.589,.348,h1-y,.312,linen,0,true)
  }
  slab(X,-C,14.107,-3.111);
  slab(X,3.111,14.107,C);
  slab(14.107,-C,18.298,C);
  slab(18.29,-1.377,24.647,C);
  // Stair landings are separate from their sloping proxies.
  if(base)slab(18.29,-C,24.647,-1.377);
  else slab(18.29,-C,19.665,-1.377);
  slab(39.002,-C,42.654,runNorth-.002);
  if(!third)slab(39.002,runNorth-.002,42.654,C);
  if(y===a)slab(37.316,-C,39.004,-4.126);
  slab(42.654,-C,v,C);
  if(third)poly('tile',[[v,Z-B],[E(Z-B),Z-B],[E(Z+B),Z+B],[v,Z+B]],y-L,y,0xded9d0);
  // West landing: ground faces the lawn, upper levels face east.
  if(!base){
   wall(X,-3.109+Z,X,3.109+Z,y,h1,red,.118,'lime',false);
   wall(X,Z-C,14.138,Z-C,y,h1,linen,.135);
   wall(X,Z+C,14.138,Z+C,y,h1,linen,.135);
   for(let j of [-1,1]){
    wall(X,Z+j*3.089,X,Z+j*C,y,h1,linen,.165);
    box('panel',12.571,y+1.156,Z+j*3.745,2.735,2.298,.783,0xbbb9b0,0,true);
    box('edge',13.978,y+1.151,Z+j*3.736,.133,2.308,.925,0x7b7b72,0,true);
    box('edge',14.061,y+1.166,Z+j*3.512,.043,.159,.034,slate)
   }
  }else{
   for(let j of [-1,1]){
    wall(X,Z+j*3.103,X,Z+j*C,b,h1,red,.169);
    wall(X,Z+j*C,14.172,Z+j*C,y,h1,straw,.162);
    let left=j===-1?0:6.311+C;
    partition(X,Z-B+left,X,Z-B+left+B-C,y,h1,[[.916,1.442,'检测中心西厅',{dir:1,glass:true,tag:false}]],linen);
   }
  }
  const dir=y===b?1:-1;
  // The lintel is kept above the level indicator.
  const portal=axis(X,Z-C,X,Z+C);
  if(y===b)sillHeader(k,portal,2.741,Math.max(h1,8.875),.017,red);
  let p=axis(14.168,Z+C,14.168,Z-C);
  if(base)k.sill(p,1.365,7.571,b,a-.26,.018,0xb95b37,.116,'lime',false);
  // Flush toilet and service cores flank the enclosed stair on the west.
  wall(18.312,Z-C,24.653,Z-C,y,h1,0xdfdcd2,.147);
  wall(18.312,Z-1.354,24.647,Z-1.354,y,h1,linen,.163);
  wall(18.314,Z+C,24.647,Z+C,y,h1,linen,.164);
  partition(18.312,Z-C,18.312,Z+C,y,h1,[[1.504,2.75,'',{clear:true,tall:2.654}],[5.412,1.423,'卫生间',{color:0xa0a697,sub:'TOILETS',swing:-1}]],straw);
  const cy=axis(24.643,Z+C,24.643,Z-C);
  if(base)partition(24.643,Z-C,24.643,Z+C,y,h1,[[2.031,1.434,'',{pane:true,y:1.661,h:.653}],[6.678,1.419,'',{pane:true,y:1.664,h:.611}]],red);
  if(y===a){
   for(let l of [a,a+3.485])partition(24.643,Z-C,24.643,Z+C,l,l+3.485,[[1.913,1.33,'',{pane:true,y:1.696,h:.617}],[6.811,1.391,'',{pane:true,y:1.697,h:.626}]],red);
  }
  if(third)partition(24.643,Z-C,24.643,Z+C,y,h1,[[1.932,1.354,'',{pane:true,y:1.964,h:.614}],[6.805,1.419,'',{pane:true,y:1.968,h:.648}]],red);
  cy.box('edge',4.439,y+.019,.117,8.826,.023,.031,0x8d4831);
  zone2('检测中心 · 服务核 '+y,20.86,Z+1.47,22,()=>{
   service(k,18.598,Z-1.219,24.463,Z+4.314,y,-1,3);
   k.lamp(21.935,Z-2.983,h1-.042,1.233);
   const z=Z-.891;
   extinguisher(k,axis(18.263,z-1,18.263,z+1),.68,y,1);
  },y-.19,h1+.018);
  // Band of glass by the east stairs and glazed public entrance.
  const glass=axis(v,Z+B,v,Z-B);
  if(y===a){
   k.windows(glass,.074,3.607,y+.03,h1-.071,.01,1.115,.067,'glass',slate,[y+1.187,y+2.632,y+4.517]);
   k.windows(glass,9.011,12.544,y+.03,h1-.071,.01,1.115,.067,'glass',slate,[y+1.187,y+2.632,y+4.517]);
   for(let i=0;i<3;i++)k.opening(glass,4.507+1.8*i,1.8,y,['检测中心正门南侧','检测中心正门','检测中心正门北侧'][i],{tall:2.609,glass:true,tag:false});
   k.windows(glass,3.607,9.007,y+2.684,h1-.078,.011,1.804,.068,'glass',slate,[y+4.518]);
   glass.box('metal',6.31,y+2.735,.02,5.46,.134,.133,0x2a413e);
   print(glass,6.31,y+2.748,-.056,1.769,.128,'安全出口    EXIT','','exit',-1)
  }else if(base){
   wall(v,Z-B,v,Z+B,b,a-.28,linen,.203);
   wall(42.699,Z-C,v,Z-C,b,h1,straw,.166);
   wall(42.701,Z+C,v,Z+C,b,h1,straw,.172);
   partition(42.728,Z-C,42.728,Z+C,y,h1,[[.95,1.274,'服务用房',{color:0x84878a,dir:1}]],linen);
   zone2('检测中心 · 后勤间',45.3,Z,15,()=>{
    for(let q of [-1,1]){
     shelving(k,46.99,Z+q*1.858,b,3.316,2.024,.608,-half,{boxes:true,coat:0x899394,m:4});
     lamp(45.084,Z+q*2.14,a-.346,.37,1.084)
    }
    box('inside',40.357,b+1.06,Z+2.99,1.67,2.12,.716,0x909b9e,0,true);
    lamp(40.791,Z+1.01,a-.34,1.23);
    shelving(k,43.268,Z+1.022,b,4.741,1.933,.531,half,{boxes:true,m:4,coat:0x8d9899});
    extinguisher(k,axis(43.507,Z+C,44.507,Z+C),1.02,b,-1)
   },b-.48,a-.106)
  }
  // The 1F straight stair is beside the service room. From the 2F
  // gallery a yellow pier frames an opening to the glass lobby (VR 17).
  if(base){
   wall(39.074,Z+C,42.714,Z+C,y,h1,0xe5decf,.177);
   wall(39.074,Z+C,39.074,Z-C,y,h1,0xd1bc85,.144);
   partition(39.048,Z-C,42.695,Z-C,y,h1,[[1.896,1.324,'强电间',{color:0x756f68,dir:1,sub:'ELECTRICAL'}]],0xe5decf)
  }else{
   for(let j of [-1,1]){
    if(y===a&&j===-1){
     box('lime',39.4455,(y+h1)*.5,Z-4.034,.743,h1-y,.732,0xd49439,0,true)
    }else{
     wall(39.01,Z+j*C,42.714,Z+j*C,y,h1,ochre,.212);
     wall(42.606,Z+j*C,42.606,Z+j*3.764,y,h1,ochre,.194)
    }
   }
  }
  if(!base)rail(42.591,Z+runNorth+.009,42.591,Z+4.35,y,y,1.083,ink);
  zone2('检测中心 · 走廊 '+y,29.103,Z,65,()=>{
   for(let j of [-1,1])spots(k,11.292,Z+j*5.462,47.376,Z+j*5.462,h1,13,.129);
   spots(k,16.155,Z-4.042,16.155,Z+4.047,h1,3,.177);
   spots(k,44.935,Z-4.065,44.935,Z+4.055,h1,3,.154);
   for(let j of [-1,1]){
    const f=axis(24.076,Z+j*4.558,25.076,Z+j*4.558);
    print(f,-.534,y+1.798,.027*j,.691,.393,j===1?'←  电梯厅':'电梯厅  →','LOBBY','way',j)
   }
   const g=axis(18.277,Z-C,18.277,Z+C);
   print(g,3.456,y+1.898,.079,.557,.412,y===b?'1F':y===a?'2F':'3F','西楼梯','room');
   if(!base)plant(14.834,Z+3.609,y,1.814)
  },y-.83,h1+.8)
 }
 // Tall west portal: the two fronts are continuous on the raised levels.
 for(let [q,o] of [[-1,'北'],[1,'南']]){
  let xx=12.49,z=Z+q*1.554;
  const [wx,,wz]=k.world(xx,0,z);
  out.lifts.push({label:'检测中心'+o+'梯',x:wx,z:wz,yaw:worldYaw(half),reverseGround:true,width:3.098,depth:3.215,levels:[b,a,t].map(v=>k.elevation+v),floorNames:['1F','2F','3F'],interior:0x935b45});
  wall(X,Z+q*3.083,X,Z+q*C,b,8.872,red,.17)
 }
 wall(X,Z-3.114,X,Z+3.114,a-.132,8.853,red,.17,'lime',false);
 // West switchback. The intermediate landing at 6.59 m has no public doors.
 for(let [lo,hi]of [[b,a],[a,a+3.49],[a+3.49,t]]){
  let mid=(lo+hi)/2;
  k.flight(19.663,Z-3.657,23.235,Z-3.657,1.432,lo,mid,lo===b?10:11,{both:true,c:0xc8c6bf});
  rect('stone',23.231,Z-4.4,24.554,Z-1.442,mid,tile);
  k.flight(23.234,Z-2.151,19.665,Z-2.151,1.443,mid,hi,lo===b?10:11,{both:true,c:0xc8c6bf});
  if(lo===a){
    rect('stone',18.365,Z-4.4,19.674,Z-1.441,hi,tile);
    rail(18.382,Z-4.39,18.382,Z-1.433,hi)
  }
  k.lamp(23.858,Z-2.989,mid+2.551,.668)
 }
 // E-03 and Section 10. Two straight runs beside the electrical room,
 // then four flights in the separate two-bay return stair of the lobby.
 // Green concrete stringers remain continuous, while a plane per run carries the visitor.
 const leaf=0x8faa67,stair=(lo,hi,x,z,q,n)=>{
   k.flight(x,Z+z,x,Z+q,1.739,lo,hi,n,{both:x>39,rails:x<39?[-.8255]:[],id:'stone',c:0x999997,tread:0xe3dfd2});
   const len=Math.hypot(hi-lo,q-z),theta=Math.atan2(hi-lo,Math.abs(q-z));
   for(let side of [-1,1])shape('paint','box',[x+.851*side,(lo+hi)*.5-.131,Z+(z+q)*.5],[len+.127,.47*Math.cos(theta),.109],leaf,q>z?-half:half,0,theta);
   shape('paint','box',[x,(lo+hi)*.5-.298,Z+(z+q)*.5],[len+.172,.14,1.768],leaf,q>z?-half:half,0,theta)
 };
 const mx=38.2035,entry=(b+a)*.5;
 stair(b,entry,mx,4.05,1.20,10);
 rect('stone',mx-.872,Z-1.372,mx+.872,Z+1.202,entry,0xc6c4bd);
 box('paint',mx,entry-.294,Z-.085,1.743,.216,2.58,leaf);
 for(const x of [mx-.826,mx+.826]){
  if(x<39)rail(x,Z+1.199,x,Z-1.369,entry,entry,1.011);
  box('paint',x,entry-.147,Z-.085,.096,.478,2.576,leaf)
 }
 stair(entry,a,mx,-1.37,-4.131,10);
 rail(mx-.826,Z-4.131,mx-.826,Z-4.497,a,a,1.011);
 rail(39.074,Z-3.668,39.074,Z+runNorth+.002,a);
 box('paint',39.067,a-.21,Z+(-3.668+runNorth)*.5,.178,.514,3.679+runNorth,leaf);
 for(let [lo,hi]of [[a,a+3.49],[a+3.49,t]]){
  const mid=(lo+hi)*.5;
  stair(lo,mid,39.946,runNorth,runSouth,11);
  const dz=returnS-runSouth,ms=(returnS+runSouth)*.5,dm=runNorth-returnN,mn=(runNorth+returnN)*.5;
  rect('stone',39.028,Z+runSouth-.002,42.635,Z+returnS,mid,0xbabab3);
  box('paint',40.836,mid-.317,Z+ms,3.603,.233,dz+.018,leaf);
  for(let x of [39.067,42.589]){
   rail(x,Z+runSouth+.015,x,Z+returnS-.044,mid);
   box('lime',x,mid-.18,Z+ms,.142,.60,dz+.009,leaf)
  }
  stair(mid,hi,41.731,runSouth,runNorth,11);
  if(lo===a){
   rect('stone',39.028,Z+returnN,42.635,Z+runNorth+.002,hi,0xbabbb4);
   box('paint',40.836,hi-.303,Z+mn,3.603,.217,dm+.009,leaf);
   for(let x of [39.071,42.53]){
    rail(x,Z+returnN+.056,x,Z+runNorth-.001,hi);
    box('lime',x,hi-.184,Z+mn,.147,.60,dm+.011,leaf)
   }
  }
  if(hi===t){
   rail(39.074,Z+returnN+.075,39.074,Z+runNorth+.002,hi);
   box('paint',39.067,hi-.21,Z+mn,.178,.514,dm+.036,leaf)
  }
 }
 // First floor gardens sit within a pale curb and river stone margin.
 rect('stone',24.636,Z-C,39.013,Z+C,b,0xd4cdba,true,.191);
 rect('stone',24.849,Z-3.995,37.281,Z+3.961,b+.217,0xc7b7a0,true,.323);
 rect('lawn',25.106,Z-3.753,37.043,Z+3.742,b+.234,0x889455,false,.053);
 courtPlant(k);
 labShell(k);labRooms(k);
 spawn('检测中心',[66.632,1.718,-60.715],[57.2,4.781,-48.773],'沿东北侧花岗岩大阶梯上到平台，左转后沿廊进二楼门厅。','科研');
 spawn('检测中心中庭',[38.211,a+1.638,Z-5.248],[30.351,a+2.444,Z+1.282],'向东进入阶梯厅，向西绕过内院到电梯。','科研');
}
function sillHeader(k,f,y,Y,d,c){if(Y>y)k.sill(f,0,f.L,y,Y,d,c,.148,'lime',false)}

