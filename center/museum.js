import * as T from 'three';
import {miniatureShadows} from './museumShadow.js';
import {PI,TAU,distance,at,shift,yaw,p3,boxRing,seedRand} from './kit.js';
import {datum} from './plan.js';
import {rail,doorPair,recLight} from './parts.js';
import {museumPrints,interpret} from './museumPrints.js';
import {museumStair,museumLift,museumHoles} from './museumStair.js';
import {museumEntry,entryPoint} from './museumEntry.js';
import {lecture,sculptures} from './museumObjects.js';
import {galleryMaterials} from './museumLight.js';
const white=0xe9e9e5,stone=0x666466,track=0x303033,black=0x1d2022,metal=0x798383;
const xL=-277.272,xW=-273.949,xR=-263.991,zn=21.415,zs=34.816;
const centre=-268.97,cz=28.118;
export function museum(k){
 const old=k.zone;k.zone='museum';
 const print=museumPrints(k),rand=seedRand(20240714),G={objectSpots:[],casters:[],lamps:[],photo:{value:0},ground:k.ground};
 galleryMaterials(k,G);k.museum=G;
 museumEntry(k,print);
 const put=(p,y,w,h,d,c=white,mat='museumWall',a=0,hit=false)=>k.box(p,y,w,h,d,c,mat,a,false,hit);
 const post=(p,y,r,h,c=black,mat='museumMetal')=>k.cyl(p,y,r,h,c,mat,false,false,'round');
 const spot=(p,y,q,h,id='art',dispersion=29,strength=12.3,base=0)=>{
  const A=new T.Vector3(p[0],y,p[1]),D=new T.Vector3(q[0],h,q[1]).sub(A).normalize();
  const temp=(d)=>A.clone().addScaledVector(D,d),P=(d)=>[temp(d).x,temp(d).z];
  const color=id==='vest'?0xb9bcbb:black;
  post(p,y+.078,.015,.161,color);post(p,y+.152,.054,.043,color);
  const rot=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),D);
  k.primitive('round',P(.019),temp(.019).y,.098,.105,.098,color,'museumMetal',rot);
  k.primitive('round',P(.142),temp(.142).y,.119,.192,.119,color,'museumMetal',rot);
  k.primitive('round',P(.237),temp(.237).y,.107,.012,.107,metal,'steel',rot);
  k.primitive('round',P(.245),temp(.245).y,.089,.009,.089,0xfbf3dd,'lamp',rot);
  const v=temp(.254);
  if(id==='sculpt'&&strength>11)G.objectSpots.push(v.toArray());
  G.lamps.push([...v.toArray(),.054,strength,72,dispersion,id==='art'?.241:id==='vest'?.365:.284,...D.toArray(),base]);
 };
 // Main gallery. Two cut-outs on the long wall connect the white approach
 // gallery to the darker room. The vestibule goes on to the lift and stair.
 for(let level=0;level<2;level++){
  const b=level?5:datum,top=level?9.598:4.643,hi=top-b;
  const cut=level?[museumHoles[0]]:[],shape=[[xL-.096,zn],[xR+.171,zn],[xR+.17,44.495],[-277.369,37.149]];
  k.slab(shape,b+.009,0,stone,'museumStone',cut,{cast:false,collision:false,uv:.29});
  function wall(x,z,X,Z){
   const p=[x,z],q=[X,Z];
   k.wall(p,q,b,hi,.149,white,'museumWall',true,true);
   k.wall(p,q,b+.013,.044,.159,0x9a9b9b,'museumMetal');
  }
  // Walls along the galleries are opaque. Outside the original glazed
  // envelope remains visible, with a narrow service space behind.
  wall(xL-.075,zn-.084,xL-.075,37.107);
  wall(xR+.075,zn-.074,xR+.075,zs+.133);
  wall(xW,zn,xW,23.092);
  wall(xW,25.429,xW,32.046);
  wall(xW,zs,xR+.15,zs);
  wall(xW-.078,zn-.075,-266.702,zn-.075);
  wall(-264.921,zn-.075,xR+.154,zn-.075);
  wall(xL-.126,zn-.075,-277.158,zn-.075);
  wall(-274.815,zn-.075,xW,zn-.075);
  put([-265.8115,zn-.075],b+(hi+2.511)*.5,1.781,hi-2.511,.148,white,'museumWall',0,true);
  doorPair(k,[-266.677,zn-.076],[-264.946,zn-.076],b,level?'文博中心二层展厅北门':'文博中心一层展厅北门',2.46);
  put([-265.81,zn-.075],b+2.527,1.837,.091,.197,0x525654,'museumMetal');
  for(let x of [-266.704,-264.92])put([x,zn-.075],b+1.251,.055,2.502,.194,0x626864,'museumMetal');
  // Elevator side returns are clear of the exposed doors, sensors and sill.
  for(let x of [-277.192,-274.782])put([x,20.11],b+hi/2,.062,hi,2.463,white,'museumWall',0,true);
  put([-275.986,18.865],b+hi/2,2.47,hi,.045,white,'museumWall',0,true);
  put([-275.986,zn-.08],b+(2.921+hi)*.5,2.414,hi-2.921,.103,white,'museumWall',0,true);
  for(const z of [24.259,33.431])put([xW,z],b+(3.196+hi)*.5,.15,hi-3.196,z<27?2.341:2.803);
  // The wall foot along the white vestibule is a low bench, with framed
  // studies above. The doorway, elevator and spiral clearances stay open.
  put([xL+.187,29.362],b+.173,.371,.329,10.317,white,'museumWall',0,true);
  put([xL+.222,29.362],b+.083,.203,.103,10.32,0x97928e,'museumMetal');
  // Black open grid. Rails receive the individually aimed cylindrical spots.
  const ceiling=b+3.738,drop=top-ceiling;
  put([centre,cz],top-.056,9.974,.096,13.463,0x212121,'museumMetal');
  for(const side of [-1,1]){
   put([centre+side*4.895,cz],.5*(top+ceiling),.057,drop,13.316,0x2e2e2e,'museumMetal');
   put([centre,cz+side*6.633],.5*(top+ceiling),9.818,drop,.031,0x303030,'museumMetal');
  }
  for(let i=0;i<9;i++){
   const x=-273.844+i*1.2212;
   put([x,cz],ceiling,.047,.078,13.338,track,'museumMetal');
   put([x,cz],ceiling-.041,.023,.01,13.261,0x131516,'museumMetal');
   if(i%2===0)for(let j=0;j<=5;j++)post([x,21.609+2.586*j],ceiling+.5*drop,.009,drop,metal);
  }
  for(let j=0;j<11;j++){
   const z=21.654+j*1.291;
   put([centre,z],ceiling+.011,9.861,.042,.049,track,'museumMetal');
   if(j%2===0){
    const x=-273.79,Z=z+.266;
    k.rod([x,ceiling+.433,Z],[x+9.672,ceiling+.433,Z],.035,track,'museumMetal');
    k.rod([x,ceiling+.566,Z+.095],[x+9.672,ceiling+.566,Z+.095],.047,0x424345,'museumMetal');
   }
  }
  for(const x of [-272.02,-265.895])for(const z of [23.59,32.64])air(k,[x,z],ceiling+.05);
  for(const p of [[-270.181,26.189],[-267.235,30.792],[-265.019,24.232],[-272.717,31.739]]){
   put(p,b+.012,.39,.005,.39,0x797777,'museumMetal');
   put(p,b+.015,.372,.003,.372,0x696769,'museumStone');
   for(const i of [-1,1])for(const j of [-1,1])post([p[0]+.162*i,p[1]+.162*j],b+.018,.006,.003,0xa4a4a3);
  }
  // White inner porch ceiling stops just before the stairwell.
  put([-275.617,28.568],b+3.487,3.355,.13,14.307,white,'museumWall');
  put([-275.654,28.548],b+3.403,.038,.055,13.593,0xbabbbd,'museumMetal');
  put([-271.684,35.664],b+3.59,10.723,.126,1.421,white,'museumWall');
  put([-271.732,36.17],b+3.504,9.397,.045,.037,0xbbbbbf,'museumMetal');
  for(let i=0;i<6;i++){
   const p=[-275.939+1.712*i,35.998];
   post(p,b+3.49,.062,.052,0xe7e7e8);post(p,b+3.458,.05,.016,white,'lamp');
   if(i%2===1)spot([p[0],36.16],b+3.36,[p[0],34.897],b+1.63,'vest',18,6.733,b);
  }

  // Frames and placement shadow. Art labels remain readable at eye level.
  function picture(i,p,w,h,a=0,y=1.597,m=.052,depth=.057,vest=false){
   const typ=i>=5?0x5b5b5a:0xd4d6d2,meta=i>=5?'museumMetal':'museumWall';
   const at=(u,d)=>shift(p,a,u,d);
   put(at(0,depth*.5),b+y,w,h,depth,typ,meta,a);
   put(at(0,depth+.002),b+y,w-.027,h-.027,.009,0xf8f6f1,'museumWall',a);
   for(const sign of [-1,1]){
    put(at(sign*(w-.018)/2,depth+.012),b+y,.018,h,.025,typ,meta,a);
    put(at(0,depth+.012),b+y+sign*(h-.018)/2,w-.036,.018,.025,typ,meta,a);
   }
   print('art'+i,p,b+y,w-2*m,h-2*m,a,depth+.009);
   const u=w*.5+.206;
   put(at(u,.008),b+y-h*.36,.295,.062,.016,0xd1d1cf,'museumWall',a);
   print('note'+i,at(u,.018),b+y-h*.36,.291,.054,a);
   interpret(k,i,at(u,.041),b+y-h*.36,w>2?1.52:1.228);
   const pos=vest?[-275.654,at(0,0)[1]]:at(0,1.485);
   let high=vest?b+3.258:ceiling-.167;
   if(!vest){
    if(Math.abs(Math.sin(a))>.62){
     const x=-273.844+1.2212*Math.round((pos[0]+273.844)/1.2212);pos[0]=x;
    }else pos[1]=21.654+1.291*Math.round((pos[1]-21.654)/1.291);
   }
   if(pos[1]>35.1){pos[1]=36.16;high=b+3.36;}
   spot(pos,high,p,b+y,vest?'vest':'art',w>2?14:24,w>2?11.16:vest?6.79:8.8,b);
   if(w>2.334&&Math.cos(a)>.7){
    const s=at(.728,1.409),q=at(.659,.064);
    spot([s[0],pos[1]],high,q,b+y,'art',26,4.29,b);
   }
  }
  for(let j=0;j<3;j++)picture((level?9:0)+j,[xL+.001,32.69-j*3.095],1.234,.923,PI/2,1.615,.124,.059,true);
  picture(level?5:3,[xW-.076,29.118],1.375,1.086,-PI/2,1.551,.113,.056,true);
  picture(level?9:0,[xL+.001,35.839],1.517,1.382,PI/2,1.674,.052,.052,true);
  // The wall facing the entrance carries a title, a short introductory
  // text and the current floor number. Both are original visitor aids.
  if(level)picture(10,[-269.274,zs+.078],3.075,1.86,0,1.779,.086);
  else print('preface',[-270.899,zs+.079],b+1.693,4.62,3.08);
  print('floor'+level,[-265.385,zs+.083],b+2.364,2.168,.412);
  print('route'+level,[-265.363,zs+.084],b+1.404,.752,1.004);
  if(!level){
   picture(2,[-270.454,zn+.002],3.244,1.799,0,1.71,.039);
   picture(7,[xR-.001,24.248],2.844,1.451,-PI/2,1.666,.043);
   picture(6,[xR-.001,28.944],2.152,1.486,-PI/2,1.687,.031);
   picture(4,[xR-.001,32.997],1.216,1.112,-PI/2,1.663,.032);
   picture(3,[xW+.076,27.119],1.77,1.211,PI/2,1.618,.087);
   picture(1,[xW+.076,30.314],1.77,1.211,PI/2,1.618,.087);
   picture(5,[-268.635,zs-.076],3.355,1.436,PI,1.659,.033);
   for(const [u,v]of [[-2.427,0],[1.231,-1.3],[1.231,1.284]])spot([centre+u,cz+v],ceiling-.163,[centre,cz],b+.626,'sculpt',25,15.19,b);
  }else{
   picture(8,[xR-.001,24.924],1.429,1.364,-PI/2,1.615,.037);
   picture(9,[xR-.001,29.146],1.029,1.328,-PI/2,1.584,.044);
   picture(10,[xR-.001,32.241],1.443,1.514,-PI/2,1.625,.058);
   picture(5,[xW+.076,27.16],1.422,1.129,PI/2,1.593,.056);
   picture(11,[xW+.076,30.43],1.313,1.257,PI/2,1.575,.039);
   for(const [u,v] of [[-3.49,3.861],[3.479,-2.799]])spot([centre+u*.69,cz+v+1.289],ceiling-.163,[centre+u,cz+v],b+1.436,'sculpt',38,12.311,b);
   spot([-272.629,24.239],ceiling-.169,[-272.626,22.395],b+1.25,'sculpt',17,10.61,b);
   lecture(k,b,print,G);
  }
  spot([-275.68,23.992],b+3.267,[-274.413,21.92],b+1.437,'vest',23,8.67,b);
  sculptures(k,b,print,level,G);
  k.light([centre,cz],b+3.13,11.43,6.98,0xf6f3f0);
  k.light([-275.47,28.67],b+2.913,7.12,4.651,0xfff0e2);
  k.light([-272.64,36.811],b+3.16,7.191,5.069,0xfff1de);
 }
 museumStair(k);miniatureShadows(k,G);
 k.spawn('文博中心 · 展厅 101',[-272.381,33.424],datum,[centre-.071,27.649],1.476);
 k.spawn('文博中心 · 西座旋梯',[-271.117,36.863],datum,[-266.364,39.574],2.139);
 k.spawn('文博中心 · 展厅 212',[-272.285,33.829],5,[centre,22.301],6.749);
 // Limit additional draw submissions to the visible end of the west wing.
 k.updaters.push((dt,t,cam)=>{
  if(cam&&!k.group.userData.lockLOD)k.zones.museum.visible=Math.hypot(cam.position.x+270,cam.position.z-30)<88&&(cam.position.y-k.ground<22.9);
 });
 k.zone=old;
}
function air(k,p,h){
 const put=(x,y,z,w,d,c=white,t=.026)=>k.box([p[0]+x,p[1]+z],h+y,w,t,d,c,'museumMetal');
 put(0,.234,0,.993,.991,metal,.391);
 put(0,0,0,.958,.958,0xbdbdbb,.097);
 put(0,-.059,0,.897,.894,0xe9e9e3);
 put(0,-.076,0,.713,.693,0x47494b,.022);
 for(let i=0;i<16;i++)put(0,-.083,(i-7.5)*.041,.697,.019,0x868888,.012);
 for(const s of [-1,1]){
  put(s*.39,-.076,0,.039,.747,0x727777);
  put(0,-.076,s*.391,.743,.046,0x686a69);
  put(s*.409,-.093,0,.013,.739,0xe2e4e0);
  put(0,-.093,s*.413,.744,.015,0xdededa);
 }
}

