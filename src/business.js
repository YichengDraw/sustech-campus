import {gardenFront} from './gardenFront.js';
import {T,D,V,col,H,PI,TAU,point,relative,rng,clamp,dst,addBox,addSeat,spawn,standard,signal as U,lerp,lightDot,edges,landmarkGroup} from './base.js';
import {collegeKit} from './college.js';
import {support} from './seminar.js';
import {dacheng} from './dacheng.js';
import {bench,bin} from './streets.js';
const White=0xf0efeb,Dark=0x344044,Stone=0xc7c7bb;
export function business(parent,climate){
 const kit=collegeKit('商学院','703098307',{school:'sxy'});
 const {k,P,F,poly,rect,para,a,f,b,inside,trim,r,box,wall,shaft,panel,steps,floor,spot,rail,ground,pos,deck,stair,room,elevator,front,facade}=kit;
 const walkFin=standard('商学院 · 竖向白釉铝片',0xf4f5ef,.377,.163,{envMapIntensity:1.038});
 const L=81.683,R=159.617,back=88.053,tall=86.58,L2=96.564,R2=135.94;
 const out=poly([[L,0],[L,back],[L2,back],[L2,20.47],[R2,20.47],[R2,tall],[R,tall],[R,0]]);
 const plan=poly([[L,0],[L,back],[L2,back],[L2,64.715],[114.89,64.715],[114.89,20.47],[R2,20.47],[R2,tall],[R,tall],[R,0]]);
 const {rect:annex}=support(kit);
 stair(84.836,11.64,3.927,6.894);
 elevator(91.438,14.723,2.696,3.17,'西侧电梯');
 stair(152.151,9.971,3.884,6.862);
 elevator(148.317,14.177,2.614,3.047,'东侧电梯');
 // Keep the north stair on the corridor side of 101. The stair core
 // also separates the pair of small second-storey offices from the gallery.
 stair(141.249,78.453,3.758,6.797);
 for(let j=0;j<=5;j++){
   if(j===0)deck([plan],j);
   else if(j===1)deck([poly([[L,5.179],[L,back],[L2,back],[L2,64.715],[114.89,64.715],[114.89,20.47],[R2,20.47],[R2,tall],[R,tall],[R,0],[136.464,0],[136.464,5.179]]),rect(97.583,20.722,114.75,64.61),rect(119.217,5.836,131.478,12.502)],j);
   else if(j===2)deck([plan],j);
   else deck([out],j,j===5?'outdoorFloor':'indoorFloor')
 }
 // The four hall outlines and both banks of upper teaching rooms are laid
 // out in the same order, with their small crossover passages, as on the map.
 for(let [n,lo,hi]of [[104,19.39,33.979],[103,37.722,52.411],[102,52.411,67.899],[101,71.56,86.35]])
  room(n,146.52,lo,R-.278,hi,'west',{double:true,back:'glazed'});
 let west=[20.873,29.996,41.169,52.836,64.106,75.983];
 for(let i=0;i<5;i++)room(107+i,L+.301,west[i],91.88,west[i+1],'east',{back:'glazed'});
 for(let i=0;i<4;i++){
   let lo=19.004+11.108*i;
   room(209-i,150.742,lo,R-.299,lo+11.108,'west',{back:'glazed'});
   if(i>1)room(223+i,R2+.304,lo,146.751,lo+11.108,'east',{back:'glazed'})
 }
 for(let [n,T,U] of [[210,20.118,28.783],[211,28.783,36.34],[212,36.34,43.935],[213,43.935,51.586]])
  room(n,L+.325,T,90.622,U,'east',{back:'glazed'});
 // Supplementary rooms shown as outlines without a published virtual tour.
 for(let i=0;i<5;i++){
  let z=51.586+3.918*i;
  annex(1,L+.35,z,88.729,z+3.918,'east',{label:String(214+i),style:'office'})
 }
 for(let i=0;i<2;i++){
    annex(1,L+.35,79.561+4.139*i,88.699,79.561+4.139*(i+1),'east',{label:String(219+i),style:'office'});
    annex(1,R2+.316,78.756+3.754*i,140.025,78.756+3.754*(i+1),'east',{label:String(229+i),style:'office'})
 }
 for(let i=0;i<4;i++)annex(1,91.702,63.449+3.928*i,L2-.25,63.449+3.928*(i+1),'west',{label:String(224-i),style:'office'});
 for(let i=0;i<3;i++)annex(1,153.095,74.944+3.81*i,R-.34,74.944+3.81*(i+1),'west',{label:String(203-i),style:'office'});
 for(let i=0;i<2;i++)annex(1,150.755,63.437+4.111*i,R-.34,63.437+4.111*(i+1),'west',{label:String(205-i),style:'office'});
 annex(1,R2+.32,63.447,146.742,69.39,'east',{label:'227',style:'table'});
 annex(1,R2+.32,69.394,146.742,74.818,'east',{label:'228',style:'office'});
 annex(0,136.98,.531,145.834,11.944,'north',{label:'105',style:'studio'});
 annex(0,98.7,5.448,115.998,11.68,'north',{label:'106',style:'studio'});
 dacheng(kit);
 // Adjacent double-height halls. Only the exterior boundary and room numbers
 // are given, so the high-level wall lining and furniture here are approximate.
 for(let [z,Z,n]of [[41.631,52.983,'113'],[52.983,64.559,'112']]){
   let lo=F[0],hi=F[2]-.292,x=.5*(z+Z);
   wall(P(97.581,Z),P(114.84,Z),lo,hi,'warmWood',0xdec599,.18);
   k.doorway(P(97.627,z),P(97.627,Z),lo,hi,{k:'warmWood',label:n+' 厅',center:1.688,w:1.487,c:0xe2c4a1});
   wall(P(114.786,z),P(114.786,Z),lo,hi,'warmWood',0xe1bc92,.174);
   box('warmWood',P(113.48,x),2.545,9.285,lo,lo+.235,0xe6be95,a,true);
   box('ink',P(114.475,x),.249,6.702,.834,4.633,0xffffff,a,true);
   box('lightUp',P(114.334,x),.035,6.589,.918,4.546,0xcfd2d0,a,false);
   panel('南方科技大学商学院','COLLEGE OF BUSINESS',P(114.299,x),2.826,4.137,.835,a-PI/2,{color:'#204746',pixels:768});
   for(let i=0;i<9;i++){
    let u=111.15-1.288*i;
    for(let v of [-2.398,2.398]){
     f.desk(P(u,x+v),lo,a-PI/2,3.285,.436,{c:0xcdaf89,slab:true});
     for(let s of [-1.182,-.393,.393,1.182])f.seat(P(u-.596,x+v+s),lo,a-PI/2,'lecture',n+' 厅落座',0x33475d)
    }
   }
   for(let u=99.016;u<114;u+=2.854){
      box('tint',P(u,x),2.649,10.99,6.997,7.259,0xe1ded3,a,false,inside);
      for(let t of [-3.046,0,3.046])f.ceiling(P(u,x+t),6.992,a,.241,2.188)
   }
 }
 // Ground level gallery, central two-level foyer and balcony.
 for(let [i,z]of [[0,20.469],[1,20.472]]){
  let lo=F[i],hi=F[i+1]-.28;
  for(let u=95.038;u<146;u+=4.366){
   f.ceiling(P(u,17.642),hi,a,1.599,.277);
   if(i===1||u<115)f.ceiling(P(u,13.871),hi,a,1.073,.289)
  }
  for(let t=22;t<86;t+=4.107){
   f.ceiling(P(i===0?94.746:t>62.99?90.19:93.077,t),hi,a,.271,1.616);
   f.ceiling(P(i===0?141.158:148.824,t),hi,a,.272,1.629);
  }
  if(i===0)for(let l of [119.54,122.278,125.016,127.754,130.492])f.ceiling(P(l,9.144),F[2]-.283,a,.169,6.2);
  f.foliage(P(96.177,16.578),lo,1.934);
  f.foliage(P(136.31,11.92),lo,1.828);
  if(!i)for(let t of [24.874,32.166,43.439,56.886,65.331,73.481]){
    bench(inside,...para(137.427,t,lo),a-PI/2,'门厅长椅');
    if(t<73)f.foliage(P(137.541,t+1.742),lo,1.416)
  }
 }
 let balcony=rect(119.216,5.841,131.48,12.506);
 for(let e of edges(balcony))rail(e.p,e.q,F[1],1.068,Dark);
 for(let [u,U]of [[97.66,114.814]]){
    rail(P(u,20.543),P(U,20.543),F[1],1.15,Dark);
    rail(P(u,20.543),P(u,64.625),F[1],1.15,Dark)
 }
 f.reception(P(125.29,15.832),F[0],a,5.614,'南方科技大学商学院','COLLEGE OF BUSINESS');
 f.board(P(117.213,11.303),F[0],a,2.057,['商学院','3 F|智华教学楼连廊','2 F|206 – 213　225 – 226','1 F|101 – 111　大成礼堂'],{h:2.704,action:'查看楼层指引'});
 for(let i of [0,1]){
  const u=87.632+i*9.018;
  for(let v of [5.791,7.842])if(!(v<6&&i===0))f.seat(P(u,v),F[0],v===7.842?a+PI:a,'sofa','在会客区坐下',0x53716d);
  f.desk(P(u,6.856),F[0],a,1.193,.615,{height:.421});
 }
 // Upper storeys are inferred from the facade and the academic use. Keep
 // hotdesks, discussion areas and terraces distinct from rooms with public plans.
 for(let j=2;j<5;j++){
   let lo=F[j],hi=F[j+1]-.256;
   let xs=[21.265,32.148,43.041,53.883,64.795,75.624,86.917];
   for(let i=0;i<6;i++){
     let left=xs[i],right=xs[i+1];
     if(!(j===3&&i>1&&i<5))annex(j,L+.314,left,91.1,right,'east',{style:i%3===2?'office':'table',glass:i%3===1});
     if((i!==3||j===2)&&!(j===3&&i===1))annex(j,150.487,left,R-.297,Math.min(right,86.173),'west',{style:i%3===0?'table':'office',glass:i%4===3});
     if(i<5&&!(j===3&&i<2))annex(j,R2+.278,left,146.658,right,'east',{style:i%3===2?'studio':'table',glass:i%3===0})
   }
   for(let t=18;t<87;t+=3.764){
     f.ceiling(P(93.757,t),hi,a,.289,1.242);
     f.ceiling(P(148.563,t),hi,a,.289,1.35)
   }
   for(let u=96.763;u<146;u+=3.564)f.ceiling(P(u,17.078),hi,a,1.327,.27);
   if(j===3){
     // Recessed breezeway: the fourth storey reads as a horizontal void.
     shaft(P(82.08,6.55),P(130.521,6.55),lo,hi,{material:'tintedGlass',door:true,w:2.324,label:'四层露台',pitch:1.55});
     shaft(P(130.526,6.55),P(130.526,.018),lo,hi,{material:'tintedGlass'});
     rail(P(81.853,.128),P(130.572,.128),lo,1.143,Dark);
     for(let x=83.42;x<130.4;x+=2.748){
        b.disk('white',...para(x,.553,(lo+hi)*.5),.211,hi-lo,a,White,10,true);
        if(x<102||x>111)bench(inside,...para(Math.min(x,129.361),3.309,lo),a,'在露台远眺')
     }
     for(let u of [104.684,111.554,119.552])for(let t of [10.314,12.687]) {
        f.desk(P(u,t),lo,a,2.271,.751);
        for(let x of [-.701,0,.701])f.seat(P(u+x,t-.696),lo,a,'office','协作区落座',0x50676a)
     }
   }else{
     for(let [i,[u,U]]of [[99.26,112.419],[112.419,125.341],[125.341,137.251],[137.251,145.54]].entries()){
       annex(j,u,.391,U,12.461,'north',{style:i===3?'office':i===0?'studio':'table',glass:i===0||i===2})
     }
   }
   for(let [u,t]of [[92.766,20.109],[94.856,84.712],[149.189,76.533],[137.836,19.441]])f.foliage(P(u,t),lo,1.612);
   if(j===2){
      shaft(P(96.501,20.493),P(96.501,64.712),lo,hi,{door:true,label:'屋顶花园',w:2.442,material:'tintedGlass'});
      for(let [A,B]of [[[96.46,64.77],[114.895,64.77]],[[114.895,64.77],[114.895,20.35]]])rail(P(...A),P(...B),lo,1.246,Dark);
      for(let t of [24.771,34.378,50.614,59.747]){
        k.planter(P(106.067,t),lo,11.719,2.487,a,'shrub',{c:0xd9d9d4,h:.32});
        for(let i of [102.251,110.143])bench(inside,...para(i,t+1.885,lo),a+PI,'在长椅坐下')
      }
   }
 }

 // Curtain wall: articulated dark horizontal spandrels and rotated vertical
 // silver fins. The ends open into several inset exterior galleries.
 for(let j=0;j<5;j++){
   let lo=F[j],hi=F[j+1],silver={pitch:1.385,depth:.591,twist:-.27,w:.125,c:0x343d40};
   function fin(p,q,o={}){
    const facingWalk=p[0]===L&&q[0]===L||p[1]===0&&q[1]===0;
    let d=facingWalk?{
     pitch:1.371,aluminum:0xe6e9e4,twist:p[0]===L?.061:-.15,w:.159,
     c:0x444e52,depth:.56,head:j===4?.235:.142,sill:.129,
     divides:[.893,2.86,3.243]
    }:{};
    front(p,q,j,'dark',{...silver,...d,...o});
    if(facingWalk){
     let [u,v]=p,[U,V]=q;
     let L0=Math.hypot(U-u,V-v),n=Math.round(L0/1.371),zz=lo+(j===4?3.29:3.18);
     for(let i=0;i<n;i++){
      const m=(i+.5)/n,st=P(u+(U-u)*m,v+(V-v)*m);
      const alpha=p[0]===q[0]?a-PI*.5:a;
      // Narrow caps catch daylight in front of the dark inner mullion.
      if(p[0]===L){
       const z=v+(V-v)*m;
       box(walkFin,P(L-.621,z+.041),.398,.222,lo+.051,hi-.067,0xffffff,a-.064,false,b,true);
       box(walkFin,P(L-.821,z+.053),.025,.218,lo+.051,hi-.067,0xf0f0ed,a-.064,false,b,false);
       if(i%3===0)box('tint',P(L-.841,z+.046),.017,.179,hi-.424,hi-.409,0x86918f,a,false,trim,false);
       if(j<2){
        box('tint',P(L-.424,z+.025),.086,.164,lo+.19,hi-.14,0x374449,a,false,trim,false);
        if(i>n-14)box(walkFin,P(L-.642,z+.039),.334,.193,lo-.052,lo+.063,0xe4e8e3,a-.062,false,b,false)
       }
      }
      box('tint',st,L0/n-.189,.098,zz,zz+.058,0x8b9791,alpha,false,trim,false)
     }
    }
   }
   function gallery(u,t,T,sign){
    let A=P(u,t),B=P(u,T),x=u-3.358*sign;
    rail(A,B,lo,1.099,Dark);
    facade(P(x,t),P(x,T),lo,hi,'store',{material:'tintedGlass',pitch:1.256,door:true,label:'外廊门',w:1.791});
    for(let z of [t,T])facade(P(u,z),P(x,z),lo,hi,'store',{material:'tintedGlass'});
    for(let z=t+2.637;z<T;z+=4.91){
     b.disk('white',...para(u-sign*.483,z,(lo+hi)*.5),.178,hi-lo,a,0xe4e4db,10,true);
     bench(inside,...para(u-sign*1.618,Math.min(z,T-1.192),lo),a-PI*.5*sign,'在外廊坐下')
    }
   }
   if(j===2){
    fin([L,back],[L,12.059]);fin([L,3.825],[L,0]);
    front([L,12.059],[L,3.825],j,'store',{door:true,w:2.674,material:'tintedGlass',label:'连廊东门'})
   }else if(j===3){
    fin([L,back],[L,75.621]);fin([L,43.044],[L,6.504]);
    gallery(L,43.038,75.621,-1);rail(P(L,.131),P(L,6.579),lo,1.143,Dark)
   }else fin([L,back],[L,j<2?5.13:0]);
   if(j<2){
     for(let [u,U]of [[L,118.86],[118.86,129.059],[129.059,136.436]])front([u,5.189],[U,5.189],j,'store',{door:j===0&&u===118.86,pitch:1.384,material:'tintedGlass',label:'商学院正门',w:3.715,bars:[lo+.612,lo+2.989]});
     fin([136.452,5.21],[136.452,0]);fin([136.421,0],[R,0]);
     fin([114.82,64.631],[L2,64.631]);
     fin([114.82,20.476],[114.82,64.661]);
     fin([L2,64.626],[L2,back]);
     front([R2,20.472],[114.82,20.472],j,'store',{door:j===0,label:'内院门',material:'tintedGlass'});
     if(j===0){
      front([R,tall],[R2,tall],j,'store',{door:true,label:'东北门',center:18.372,material:'tintedGlass'});
      front([L2,back],[L,back],j,'store',{door:true,label:'西北门',material:'tintedGlass'});
     }else{
      fin([R,tall],[R2,tall]);fin([L2,back],[L,back])
     }
   }else{
     if(j===3)fin([130.495,0],[R,0]);
     else fin([L,0],[R,0]);
     fin([R,tall],[R2,tall]);fin([L2,back],[L,back]);
     fin([L2,j===2?64.68:20.47],[L2,back]);
     fin([R2,20.47],[L2,20.47])
   }
   if(j===3){
    fin([R2,tall],[R2,43.067]);
    gallery(R2,21.188,43.049,-1);
    fin([R2,21.196],[R2,20.479])
   }else fin([R2,tall],[R2,20.479]);
   if(j>=3){
    let z0=j===3?32.149:43.046,z1=j===3?43.042:53.881;
    fin([R,0],[R,z0]);gallery(R,z0,z1,1);
    if(j===3){gallery(R,53.888,64.792,1);fin([R,z1],[R,53.888]);fin([R,64.795],[R,tall])}
    else fin([R,z1],[R,tall]);
   }else fin([R,0],[R,tall]);
   for(let u of [94.487,149.717]){
    box('white',P(u,11.939),.967,.794,lo,hi,White,a,true);
    panel((j+1)+'F','商学院',P(u,11.476),lo+1.695,.772,.692,a,{weight:560,color:'#22635e',pixels:192})
   }
   if(j<=1)for(let t of [18.952,35.765,52.414,69.727,84.737]){
     for(let u of [145.774]){
       b.disk('white',...para(u,t,(lo+hi)*.5),.213,hi-lo,a,White,13,true);
       if(t<77.58)D.colliders.push({center:para(u,t,(lo+hi)*.5),cylinder:[hi-lo,.213]})
     }
   }
 }
 for(let i=0;i<20;i++){
   let u=83.237+2.701*i;
   b.disk('white',...para(u,.529,F[2]*.5),.325,F[2],a,0xe7eae8,16,true);
   D.colliders.push({center:para(u,.529,F[2]*.5),cylinder:[F[2],.325]});
   box('luminaire',P(u,2.767),.094,4.063,F[2]-.346,F[2]-.308,White,a,false,trim,false)
 }
 box('tint',P(108.934,2.59),54.769,5.201,F[2]-.313,F[2]-.191,Dark,a,false);
 box('tint',P(124.006,5.04),4.331,.243,2.724,3.396,0x274f50,a,false);
 panel('商学院','COLLEGE OF BUSINESS',P(124.021,4.908),3.062,2.481,.494,a,{color:'#faf9ed',pixels:512});
 gardenFront(kit,false);
 for(let side of [-1,1]){
   box('tint',P(123.964+side*5.02,5.124),6.005,.017,1.046,1.131,0xe7e8e7,a,false,inside,false);
   panel('SUSTech  南方科技大学','',P(123.964+side*2.784,5.102),1.087,.737,.074,a,{color:'#23615c',pixels:192})
 }
 for(let e of edges(out))wall(e.p,e.q,F[5],F[5]+.746,'tint',Dark,.248);
 for(let [u,t]of [[88.15,13.518],[151.924,12.476],[145.315,81.519],[87.613,65.812]]){
  box('white',P(u,t),6.69,6.922,F[5],F[5]+2.764,0xd1d3cf,a);
  for(let q of [-1,1])for(let i=0;i<9;i++)box('tint',P(u+q*3.383,t),.087,3.681,F[5]+.548+i*.154,F[5]+.673+i*.154,0x6d7678,a,false,b,false)
 }
 spot('正门',P(123.85,-7.132),.019,P(123.67,7.504),2.39,{kind:'建筑',desc:'一层有大成礼堂，三层连廊通往智华教学楼。'});
 spot('门厅',P(124.09,8.847),F[0],P(119.138,16.07),1.744);
 spot('西侧电梯厅',P(91.327,11.875),F[0],P(91.339,14.711),1.484);
 spot('屋顶花园',P(101.69,39.513),F[2],P(106.678,26.37),F[2]+1.886);
 spot('四层露台',P(100.417,4.903),F[3],P(90.268,-12.473),F[3]-1.889,{desc:'走到露台边，看看楼下的校园。'});
 return kit.finish(parent,climate,[],1074);
}

