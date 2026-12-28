import {P,pad,deck as d,upper as u,mezz as m,top as h,linen,straw,ledge,slate,brick,ink,al} from './frame.js';
import {pocketGarden} from './pocket.js';
// The teaching hall has an enclosed upper gallery north and south of its court.
// Coordinates for the north wall come from inverting VR 15 and the ground-plan grid.
const north=14.171,south=27.639,west=12.143,east=35.895;
const crest=x=>Math.max(h+.563,17.058-.1935*(x-west));
const end=west+(17.058-h-.563)/.1935;
const pale=0xe7e6df;
export function courtGallery(k){
 pocketGarden(k);
 const {axis,box,beam,wall,partition,face,rect,sill,windows,print}=k;
 function skin(z,dir,holes){
   const a=axis(0,z,36,z);
   const top=x=>(dir===1?crest(x):h+.563);
   const area=(l,r,y,Y,cut=true)=>{
     if(r-l<.007||Y-y<.006)return;
     a.box('lime',(l+r)*.5,(y+Y)*.5,.007,r-l,Y-y,.2,pale,cut);
     // Split horizontal and vertical panel joints at every opening.
     const sheet=(x,b,L,H)=>a.box('edge',x,b,.1085*dir,L,H,.003,0xbcbcb4);
     for(let i=0;i<17;i++){let x=west+i*1.486;
      if(x>l+.025&&x<r-.025)sheet(x,(y+Y)*.5,.009,Y-y)}
     for(let i=0;i<11;i++){
      let b=u+.123+i*.797;if(b>y+.021&&b<Y-.042)sheet((l+r)*.5,b,r-l,.008)
     }
   };
   const wedge=(l,r,y)=>{
    if(r-l<.007)return;
    if(dir===1&&l<end-.001&&r>end+.001){wedge(l,end,y);wedge(end,r,y);return}
    let L=top(l),R=top(r),o=Math.min(L,R,y+Math.max(0,Math.min(h,y+8)-y));
    if(o>y+.008)area(l,r,y,o);
    if(Math.abs(L-R)<.001){area(l,r,Math.max(o,y),L,false);return}
    const low=Math.max(y,o);
    for(let q of [-1,1]){
     let pts=[[l,low],[r,low],[r,R],[l,L]];
     if(q<0)pts.reverse();
     face('lime',...pts.map(([x,a0])=>a.at(x,a0,.007+.10*q)),pale,pts.flatMap(([x,y])=>[x/3.6,y/3.6]))
    }
    if(low<h-.04)a.solid((l+r)*.5,(h+low)*.5,0,r-l,h-low,.209);
    const alpha=Math.atan2(R-L,r-l);
    k.shape('edge','box',a.at((l+r)*.5,(L+R)*.5,0),[Math.hypot(r-l,R-L),.061,.247],0xbbbfb8,0,0,alpha)
   };
   // Each vertical bay has a separate combination of translucent, fixed and vent windows.
   let start=west;
   for(let [l,r,rows]of holes){
    wedge(start,l,u-.011);
    let base=u;
    for(let [lo,hi,n,q,v]of rows){
     area(l,r,base,lo);base=hi;
     const horiz=Array.from({length:q-1},(_,j)=>lo+(hi-lo)*(j+1)/q);
     windows(a,l,r,lo,hi,.017*dir,(r-l)/n,.049,'glass',0x474e51,horiz,true,0xA4B9B9,{face:dir,lip:.113,efficiency:.45,outer:27,court:true});
     a.box('stone',(l+r)*.5,lo-.027,.035*dir,r-l+.013,.049,.291,0x9b9e99);
     a.box('edge',(l+r)*.5,hi-.021,.091*dir,r-l,.041,.031,0x737e7c);
     if(v){
      let l0=l+.03,r0=l+(r-l)/n-.026,L=r0-l0,t=(hi-lo)/q-.055;
      let bot=lo+.037,tip=bot+t;
      const slope=(x,y)=>a.at(x,y,dir*(.127+(tip-y)*.295));
      face('glass',slope(l0,bot),slope(r0,bot),slope(r0,tip),slope(l0,tip),0x9aaeb3);
      for(let b of [bot,tip])beam('metal',slope(l0,b),slope(r0,b),.027,ink,1,5);
      for(let x of [l0,r0])beam('metal',slope(x,bot),slope(x,tip),.026,ink,1,5)
     }
    }
    wedge(l,r,base);start=r
   }
   wedge(start,east,u-.011)
 }
 skin(north,1,[
   [13.612,15.859,[[7.595,9.893,2,3,true]]],
   [15.861,18.133,[[12.267,14.491,2,3,false]]],
   [18.352,22.155,[[8.419,9.893,3,2,false]]],
   [22.212,23.721,[[12.186,13.607,1,2,true]]],
   [23.885,26.866,[[7.609,8.345,2,1,true]]],
   [26.942,29.078,[[9.177,9.893,1,1,false]]],
   [29.918,32.09,[[7.619,9.092,2,2,true]]],
   [33.457,34.911,[[8.406,9.893,1,2,false]]]
 ]);
 skin(south,-1,[
   [13.417,15.096,[[7.338,8.143,1,1,true]]],
   [15.384,17.486,[[8.939,10.438,2,2,false]]],
   [17.991,18.864,[[11.116,11.901,1,1,true]]],
   [19.395,23.996,[[7.662,9.139,4,2,false]]],
   [24.026,25.436,[[11.184,12.631,1,2,false]]],
   [25.547,29.21,[[8.423,9.878,3,2,false]]],
   [29.348,31.553,[[10.676,12.822,2,3,false]]],
   [31.918,34.889,[[7.642,9.162,2,2,true]]]
 ]);
 // Raking strip above the north passage, set back from the exterior louvres.
 const z0=11.928,z1=14.256,roof=x=>crest(x)-.579,L=end-west;
 k.incline(west,(z0+z1)/2,end,(z0+z1)/2,z1-z0,roof(west),roof(end),'stone',0xb8b8ac);
 face('lime',[west,roof(west)-.257,z0],[end,roof(end)-.257,z0],[end,roof(end)-.257,z1],[west,roof(west)-.257,z1],0xd6d4c8);
 for(let q of [-1,1]){
  let z=z0+.092*q;
  let pts=[[west,h-.252],[end,h-.252],[end,roof(end)-.056],[west,roof(west)-.056]];
  if(q<0)pts.reverse();
  face('lime',...pts.map(([x,y])=>[x,y,z]),pale)
 }
 wall(west,z0,west,z1,h-.25,roof(west),pale,.17);
 for(let o of [.092,.21]){
   beam('edge',[west,crest(west)+o,north],[end,crest(end)+o,north],.013,0x6f7979,1,6)
 }
 for(let i=0;i<=12;i++){let x=west+L*i/12;box('edge',x,crest(x)+.104,north,.015,.218,.015,0x757d7e)}
 // Solid, stucco-clad returns to the western stair and the upper landings.
 wall(10.431,15.762,10.431,27.632,u-.053,u+1.223,linen,.148);
 // VR15 left and front show the parapet behind the stair, not across the open side.
 box('lime',12.104,h-1.069,20.922,.151,2.368,13.346,linen);
 wall(12.111,26.891,12.111,27.586,u+1.128,h-.251,linen,.173);
 wall(12.091,14.266,12.091,27.58,.134,d+.262,0xd3cec2,.183);
 // The solid skirt is continuous to the half landing. Above it the stair
 // soffit and rear parapet show in silhouette through the clerestory.
 wall(12.068,14.277,12.068,23.452,d+.232,d+1.865,0xd2cdc1,.208);
 const rampSection=(x,X,z,Z,y,Y,offset)=>{
    let l=Math.hypot(Z-z,Y-y);
    k.shape('lime','box',[(x+X)*.5,(y+Y)*.5-offset,(z+Z)*.5],
      [l,.302,X-x],linen,P*.5,0,Math.atan2(Y-y,z-Z))
 };
 rampSection(10.438,12.146,27.498,23.337,d,d+2.195,.205);
 // Square-sided parapet behind the flight, visible from the south passage.
 for(const [z,Z,lo,hi] of [[27.563,23.437,d,d+2.195],[23.437,19.865,d+2.195,d+2.195],[19.865,15.754,d+2.195,u]]){
  let x=10.477,base=d-.01;
  for(const [a,s] of [[x+.076,1],[x-.076,-1]]){
   const quad=[[a,base,z],[a,base,Z],[a,hi+1.012,Z],[a,lo+1.012,z]];
   if(s<0)quad.reverse();
   face('lime',...quad,linen,k.uv(Math.abs(Z-z)/3.6,(hi-base+1)/3.6))
  }
  face('lime',[x-.076,lo+1.012,z],[x+.076,lo+1.012,z],[x+.076,hi+1.012,Z],[x-.076,hi+1.012,Z],linen);
  wall(x,z,x,Z,d-.01,Math.min(hi,lo)+1.001,0xdedbd2,.133)
 }
 for(let z of [14.246,27.55]){
  box('lime',11.279,u-.335,z,1.792,.682,.174,linen);
  box('lime',10.439,u+1.615,z,.145,3.27,.319,linen);
 }
 for(let q of [-1,1]){
  let z=q<0?north:south;
  box('lime',35.936,(h+u)/2,z,.218,h-u,.213,pale);
  box('lime',35.935,(u+h)*.5,z-q*.37,.21,h-u,.692,pale)
 }
 box('lime',35.939,u+.547,20.844,.207,1.095,13.114,pale,0,true);
 box('lime',35.939,(u+h)*.5,21.179,.266,h-u,.453,pale,0,true);
 box('lime',35.939,h-.464,20.871,.225,.929,13.317,pale);
 // A silver tactile strip near the ochre gallery acts as the camera datum of VR 15.
 k.zone2('二教 · 中庭沿廊',23.6,20.89,34,()=>{
  // Door canopy and shadow reveals along the gallery, below the upper slabs.
  for(let [z,Z] of [[11.942,14.241],[27.573,29.93]]){
    let y=u-.292;
    box('lime',18.136,y,(z+Z)*.5,35.442,.021,Z-z,0xa89d8e);
    for(let i=0;i<13;i++){
     let x=1.657+2.796*i,s=(z+Z)*.5;
     box('dark',x,y-.054,s,.128,.101,.149,0x282727);
     box('soffitLamp',x,y-.107,s,.074,.009,.09,0xfff2df)
    }
  }
  // Spindly saplings and the temporary timber braces visible in the early panorama.
  const rand=k.rnd;
  for(const [x,z,H,r]of [[16.191,16.686,2.77,.844],[18.505,22.699,2.421,1.013],[23.155,17.521,2.215,.727]]){
   k.shadow(x,z,.197,1.42,1.21);
   const head=[x+.035,H*.39,z-.037];
   beam('honey',[x,.188,z],head,.021,0x594230,.647,6);
   for(let i=0;i<17;i++){
    const angle=i*2.399+rand()*.51,L=r*(.32+rand()*.66);
    const v=[x+Math.cos(angle)*L,H*(.51+.566*rand()),z+Math.sin(angle)*L];
    const start=[head[0],head[1]*(.36+.64*rand()),head[2]];
    beam('honey',start,v,.011,0x55442c,.354,4);
    for(let j=0;j<34;j++){
     const t=.401+rand()*.626,rot=j*2.32+rand()*.763;
     let a=start.map((o,ix)=>o+(v[ix]-o)*t);
     a[0]+=Math.sin(rot)*.139;a[2]+=Math.cos(rot)*.128;
     const w=.021+.022*rand(),len=.083+.119*rand(),b=[a[0]+Math.cos(rot)*len,a[1]+len*(rand()-.401),a[2]+Math.sin(rot)*len];
     const side=t=>[(a[0]+b[0])*.5+Math.sin(rot)*t*w,(a[1]+b[1])*.5+.012,(a[2]+b[2])*.5-Math.cos(rot)*t*w];
     face('foliage',a,side(1),b,side(-1),[0x4e632d,0x607137,0x87974e,0x636e2a][j%4])
    }
   }
  }
  for(let [x,z,H]of [[30.657,16.322,6.01],[27.799,22.049,5.395],[33.119,23.701,4.892]]){
   let y=H*.414;
   for(let j=0;j<3;j++){
     const a=j*P*2/3+z,at=r=>[x+Math.cos(a)*r,.196,z+Math.sin(a)*r],top=at(.106);
     top[1]=y;beam('honey',at(1.308),top,.025,0x938376,.79,6)
   }
   beam('edge',[x,y-.052,z],[x,y+.049,z],.135,0x493f35,1,10)
  }
  for(let [x,z]of [[17.366,28.466],[33.113,13.113]]){
   for(let i=0;i<6;i++)for(let j=0;j<26;j++){
    const u=x-.116+i*.0464,v=z-.585+j*.0468;
    beam('rail',[u,d+.0001,v],[u,d+.0046,v],.016,0x574e3e,.88,10);
    beam('metal',[u,d+.0046,v],[u,d+.009,v],.0141,0xded9cf,.82,10)
   }
  }
  const f=axis(0,29.936,36,29.936);
  for(let x of [19.733,33.751]){
   f.box('edge',x,d+.402,-.118,.494,.184,.064,ink);
   print(f,x,d+.4,-.156,.473,.157,'←  安全出口','','exit',-1)
  }
  // Recessed metal notice holders above the short extinguisher cans.
  for(let x of [10.819,23.618,34.803]){
   const edge=.129;
   f.box('edge',x,d+1.33,-.101,.616,.837,.032,0x616159);
   f.box('paint',x,d+1.33,-.12,.573,.794,.014,0xceccc3);
   print(f,x,d+1.541,-edge,.51,.109,'消防安全','','paper',-1);
   for(let i=0;i<11;i++)f.box('edge',x,d+1.381-i*.032,-edge,.445-i%4*.021,.008,.002,0x88817f);
   f.box('edge',x,d+.326,-.207,.466,.637,.219,0x91281e);
   f.box('edge',x,d+.667,-.202,.486,.044,.248,0xa5392b);
   f.box('dark',x,d+.679,-.192,.128,.049,.055,ink);
   print(f,x,d+.476,-.321,.359,.124,'灭火器','','red',-1);
   k.shadow(x,29.72,d+.001,.936,.453)
  }
  // Deep-set slots above the ochre wall have a fine vertical privacy screen.
  for(let [l,r,y,h] of [[13.697,15.054,2.539,.831],[20.776,24.46,2.692,.88],[27.831,31.862,2.697,.815]]){
    for(let x=l+.048;x<r-.02;x+=.068)f.box('metal',x,d+y+h*.5,-.064,.011,h-.04,.052,0x333432);
  }
  const end=axis(5.324,27.52,9.976,27.52);
  print(end,1.36,d+2.128,.118,.42,.642,'1','','clear');
  const q=axis(13.08,11.933,14.08,11.933);
  q.box('edge',10.048,d+1.392,.13,.739,1.098,.073,0xd8c79e);
  print(q,10.048,d+1.573,.173,.664,.229,'公共空间','','paper');
  for(let i=0;i<13;i++)q.box('edge',10.039,d+1.337-i*.029,.171,.557-.043*(i%4),.008,.023,0x867962)
 },d-.439,u+.24)
}
