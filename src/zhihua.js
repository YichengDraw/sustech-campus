import {arcadeGlass} from '../library/arcade-glass.js';
import {schoolOptics} from './zhihuaOptics.js';
import {hallJoinery} from './studyHall.js';
import {gardenFront} from './gardenFront.js';
import {T,D,V,col,H,PI,TAU,point,relative,rng,clamp,dst,addBox,addSeat,spawn,standard,signal as U,lerp,lightDot,edges,landmarkGroup} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture,CN} from './geom.js';
import {line} from './architecture.js';
import {collegeKit,campusXY,levels,plane} from './college.js';
import {local,bench,bin} from './streets.js';
const White=0xeeefed,Dark=0x2e363a,Gray=0xafb3b5;
export function zhihua(parent,climate){
 const kit=collegeKit('智华教学楼','703098306');
 const {k,P,F,poly,rect,para,a,f,b,inside,trim,r,box,wall,shaft,panel,steps,floor,spot,rail,ground,pos,deck,stair,room,elevator,front,facade}=kit;
 const W=55.21,D1=84.22,D2=86.56;
 const ring=poly([[0,0],[0,D1],[20.88,D1],[20.88,17.93],[41.733,17.93],[41.733,D2],[W,D2],[W,0]]);
 const enclosure=poly([[0,0],[0,18.77],[41.733,18.77],[41.733,D2],[W,D2],[W,0]]);
 const full=poly([[0,0],[0,D1],[42.175,D1],[42.175,D2],[W,D2],[W,0]]);
 const courts=[rect(26.214,17.93,41.733,35.75),rect(25.172,48.236,41.733,74.76)];
 // Main front and east stair cores, next to the locations drawn by the classroom guide.
 stair(6.53,8.25,3.714,6.9);
 stair(49.36,78.34,3.891,6.851);
 elevator(3.82,11.82,2.739,3.115,'西侧电梯');
 elevator(46.48,82.256,2.693,2.922,'东侧电梯');
 for(let j=0;j<=5;j++){
  if(j<2)deck([j===0?full:poly([[0,2.701],[0,D1],[42.175,D1],[42.175,D2],[W,D2],[W,5.49],[11.604,5.49],[11.604,2.701]]),...courts],j);
  else if(j===2)deck([full,rect(23.59,19.08,41.733,35.75),rect(23.59,48.236,41.733,75.69)],j,'outdoorFloor');
  else deck([enclosure],j,j===5?'outdoorFloor':'indoorFloor')
 }
 // The first two lecture levels have paired three-hall rows and a separate wing
 // of flat teaching rooms facing the business school. The third plan opens onto
 // the terrace above the stepped rooms. The two upper plates are L-shaped.
 for(let j of [0,1]){
  const N=100*(j+1),lo=F[j],hi=F[j+1]-.277;
  for(let i=0;i<3;i++)room(N+6+i,0.32,16.449+18.58*i,14.296,16.449+18.58*(i+1),'east',{double:true});
  for(let i=0;i<4;i++)room(N+5-i,44.173,17.63+i*13.423,54.919,17.63+(i+1)*13.423,'west',{back:'glazed'});
  if(j===0){
   room(116,18.39,17.97,25.843,26.607,'west',{back:'inside'});
   room(115,18.39,26.607,25.843,35.23,'west',{back:'inside'});
   room(112,18.39,35.87,24.96,50.59,'west',{back:'inside'});
   room(113,25.33,36.123,32.795,45.776,'north',{back:'inside'});
   room(114,32.795,36.123,40.251,45.776,'north',{back:'inside'});
   box('tint',P(49.379,74.693),10.21,6.193,lo,hi,0xd6d3cb,a,true);
   wall(P(25.78,18.07),P(25.78,35.2),lo,hi,'white',White,.144);
  }else{
   room(201,44.173,71.325,54.919,77.895,'west',{back:'glazed'});
   room(213,18.39,17.97,25.843,26.607,'west',{back:'inside'});
   room(212,18.39,26.607,25.843,35.23,'west',{back:'inside'});
   room(210,18.39,35.87,32.79,45.778,'north',{back:'inside',double:true});
   room(211,32.795,36.123,40.251,45.776,'north',{back:'inside'})
  }
  for(let [i,c] of courts.entries()){
    for(let e of edges(c)){
     if(i===0&&(e.i===0||e.i===1))continue;
     if(i===1&&e.i===3)continue;
     shaft(e.p,e.q,lo,hi,{door:i===1&&j===0&&e.i===0,open:false,label:'天井门',bars:[lo+2.912],material:'bentGlass'})
    }
  }
  k.doorway(P(39.92,75.56),P(43.94,75.56),lo,hi,{wood:false,w:1.59,label:'东走廊门'});
  for(let t=19;t<=70;t+=4.45){
    f.ceiling(P(16.47,t),hi,a,1.034,.237);
    f.ceiling(P(42.88,t),hi,a,1.156,.263);

  }
  if(j===1)for(let u=25.6;u<40.6;u+=2.96)f.ceiling(P(u,47.04),hi,a,1.274,.262);
 }
 for(let j of [2,3,4]){
  let n=(j+1)*100,lo=F[j],hi=F[j+1]-.275;
  for(let i=0;i<7;i++)room(n+7-i,44.173,17.63+i*8.473,54.919,17.63+(i+1)*8.473,'west',{back:'glazed'});
  room(n+8,42.21,3.717,j===2?52.576:54.944,14.198,'north',{back:j===2?'inside':'glazed',rightOpen:false});
  room(n+9,32.099,4.742,41.983,14.198,'north',{back:'glazed'});
  room(n+10,22.407,4.742,32.099,14.198,'north',{back:'glazed'});
  if(j>=3)room(n+11,12.805,4.742,22.407,14.198,'north',{back:'glazed'});
  if(j===2){
   // The public lounge opens onto a shaded reading deck over the main halls.
   for(let u of [13.7,17.2,20.7]){
    f.desk(P(u,8.751),lo,a,1.642,.95);
    for(let sign of [-1,1])for(let i of [-.412,.412])f.seat(P(u+i,8.751+sign*.789),lo,sign===1?a+PI:a,'office','在共享区落座',0xe7a946)
   }
   shaft(P(29.48,18.65),P(41.75,18.65),lo,hi,{door:true,label:'三层露台',material:'tintedGlass',w:2.35,pitch:1.36});
   shaft(P(.24,18.65),P(29.48,18.65),lo,hi,{door:true,label:'共享区门',w:2.216});
   for(let [t,T] of [[19.11,35.75],[48.236,75.69]]){
    rail(P(23.59,t),P(23.59,T),lo,1.134,Dark);
    for(let z of [t,T])rail(P(23.59,z),P(41.733,z),lo,1.134,Dark)
   }
   for(let z of [24.1,37.77,53.513,69.83]){
    let c=P(9.35,z);
    k.planter(c,lo,12.03,3.724,a,'shrub',{h:.311,c:0xe1e2df});
    for(let j of [-1,1])bench(inside,...para(17.43,z+j*1.04,lo),a-PI/2,'露台长椅')
   }
   for(let j of [0,1,2]){
    let t=26+j*20;
    f.foliage(P(20.194,t),lo,1.722)
   }
  }else{
   front([41.74,18.77],[0,18.77],j,'white',{pitch:1.596,w:.789});
  }
  for(let t=19;t<77;t+=3.751)f.ceiling(P(43.037,t),hi,a,.299,1.665);
  for(let x=5.7;x<43;x+=4.07)f.ceiling(P(x,16.331),hi,a,1.48,.371);
  for(let [t,T] of [[18.78,33.68],[33.68,49.82],[49.82,68],[68,86.49]]){
   front([41.73,T],[41.73,t],j,'dark',{pitch:1.37,depth:.316,twist:.04,w:.084})
  }
 }
 const padY=F[0];
 // White window punched ribbon on the auditorium end, plus the triple-height
 // dark recessed bay and the glass passage across the axial lawn.
 for(let j=0;j<5;j++){
   const lo=F[j],hi=F[j+1];
   if(j===2){
    front([W,0],[W,3.89],j,'dark',{pitch:1.294,depth:.392});
    front([W,12],[W,D2],j,'white',{w:.884,pitch:1.493,depth:.541});
    front([W,3.89],[W,12],j,'store',{door:true,w:2.68,label:'连廊西门',material:'tintedGlass'})
   }else front([W,0],[W,D2],j,'white',{w:.884,pitch:1.493,depth:.541});
   front([W,D2],[41.73,D2],j,'white',{w:.932,pitch:1.636});
   if(j<2){
    front([41.73,D2],[41.73,D1],j,'solid',{mat:'white',c:White});
    front([41.73,D1],[0,D1],j,j?'white':'store',j?{pitch:1.61}:{material:'tintedGlass',door:true,label:'西北门'});
    for(let i=0;i<3;i++){
     let X=16.449+i*18.58;
     front([0,X+18.58],[0,X],j,'white',{w:1.313,pitch:2.305,depth:.484,sill:.49})
    }
    front([0,84.22],[0,72.18],j,'white',{w:.98,pitch:1.71});
   }else if(j===2){
    for(let [p,q]of [[[41.73,D2],[41.73,D1]],[[41.73,D1],[0,D1]],[[0,D1],[0,18.77]]]){
     wall(P(...p),P(...q),lo,lo+1.192,'white',White,.298)
    }
   }
   front([0,j<2?16.45:18.77],[0,0],j,'white',{w:.893,pitch:1.58});
   if(j<2){
    front([0,2.736],[11.57,2.736],j,'solid',{mat:'white',c:White,depth:.299});
    front([11.57,2.736],[11.57,5.52],j,'store',{material:'tintedGlass'});
    for(let [p,q,n,door] of [[11.57,23.098,8,false],[23.098,40.663,12,j===0],[40.663,54.94,10,false]]){
     front([p,5.52],[q,5.52],j,'store',{material:'tintedGlass',door,w:3.024,label:'智华教学楼正门',pitch:(q-p)/n,bars:[lo+.541,lo+2.833]})
    }
   }else if(j===2){
    front([0,0],[13.06,0],j,'white',{w:.831,pitch:1.59});
    front([13.06,0],[W,0],j,'dark',{pitch:1.396,twist:.183,depth:.796});
   }else if(j===3){
    front([0,0],[13.161,0],j,'white',{w:.934,pitch:1.727,depth:.641});
    front([13.161,1.89],[W,1.89],j,'store',{pitch:1.806,material:'tintedGlass',bars:[lo+.923,lo+3.043]});
    front([13.161,0],[13.161,1.916],j,'solid',{mat:'white',depth:.253});
    for(let u=14.734;u<55;u+=2.175){
     box('tint',P(u,.917),.026,1.939,hi-.381,hi-.332,0x525655,a,false,trim,false);
    }
   }else{
    front([0,0],[W,0],j,'white',{w:.968,pitch:1.942,depth:.614,sill:.419,head:.224});
   }
   let lev=F[j];
   const dest=['106 – 108　/　102 – 105','206 – 208　/　201 – 205','共享区　/　301 – 310','研讨室　/　401 – 411','机房　/　501 – 511'][j];
   kit.floorTag(11.574,8.368,j,dest);
   wall(P(10.237,8.533),P(12.683,8.533),lev,hi-.26,'tint',0xdadbda,.291);
   for(let X of [2.26,5.51,10.736,15.37,20.86,33.47,41.76,48.78,54.59]){
    if(j>1&&X>12.8)continue;
    for(let t of [7.11,14.801]){
     if(t===7.11&&X<11)continue;
     b.disk('white',...para(X,t,(lo+hi)*.5),.214,hi-lo,a,0xeaeae6,12,true);
     D.colliders.push({center:para(X,t,(lo+hi)*.5),cylinder:[hi-lo,.219]})
    }
   }
 }
 // Linear colonnade framing the green-axis elevation.
 for(let i=0;i<=20;i++){
  let u=1.842+i*2.622;
  b.disk('white',...para(u,.612,F[2]*.5),.318,F[2],0,0xecece9,23,true);
  b.disk('satin',...para(u,.612,F[0]+.045),.321,.086,0,0xa0a19e,23,false);
  b.disk('tint',...para(u,.612,F[2]-.369),.326,.038,0,0x746e65,23,false);
  D.colliders.push({center:para(u,.612,F[2]*.5),cylinder:[F[2],.323]});
  box('tint',P(u,3.037),.052,4.987,F[2]-.341,F[2]-.287,0x454a49,a,false,trim,false)
 }
 // Continuous soffit over the front columns. The entry is open through two floors.
 box('tint',P(33.86,2.583),42.74,5.36,F[2]-.302,F[2]-.171,0x3f4744,a,false);
 // Ceramic-frit spandrel over the edge of the slab and its two aluminium
 // pressure caps. From the arcade only the dark twin of the cantilever reads.
 box('satin',P(33.331,5.326),43.239,.058,F[1]-.579,F[1]+.113,0x43645d,a,false,b,false);
 for(let y of [F[1]-.578,F[1]+.092])box('tint',P(33.331,5.286),43.239,.036,y,y+.043,0x213937,a,false,b,false);
 for(let [u0,u1,n] of [[11.57,23.098,8],[23.098,40.663,12],[40.663,54.94,10]]){
  for(let j=0;j<n;j++){
   let u=lerp(u0,u1,j/n);
   box('tint',P(u,5.308),.05,.067,F[1]-.579,F[1]+.123,0x303d3c,a,false,trim,false)
  }
 }
 // Unbroken granite apron across the old slab edge, meeting the square
 // via a 1.8 percent fall. The same triangles support feet and wheeled traffic.
 {
  const sheet=k.layer('indoorFloor','entrance');
  const grade=F[0],toe=-1.58,apron=toe-grade/.018,edge=.0026;
  const stone=col(0xe5e1d9).multiplyScalar(1.89);
  function corner(u,v,k=1){
   const y=lerp(edge,grade,clamp((v-apron)/(toe-apron),0,1)*k);
   return para(u,v,y);
  }
  function patch(a,b,c){
   sheet.tri(a,b,c,stone,[a[0]/3.35,-a[2]/3.35,b[0]/3.35,-b[2]/3.35,c[0]/3.35,-c[2]/3.35]);
   k.proxy.tri(a,b,c)
  }
  for(let [v,V] of [[apron,toe],[toe,0]]){
   let A=corner(0,v),B=corner(W,v),C=corner(W,V),E=corner(0,V);
   patch(A,B,C);patch(C,E,A);
   let l=corner(-2.713,v,0),L=corner(-2.713,V,0),r=corner(W+2.713,v,0),R=corner(W+2.713,V,0);
   patch(l,A,E);patch(E,L,l);patch(B,r,R);patch(R,C,B)
  }
 }
 // Three strips of tactile paving along the unobstructed edge of the portico.
 for(let j=0;j<79;j++){
  let u=12.9+j*.527,v=-1.28;
  const x=P(u,v),lo=H(...x)-ground;
  if(lo<F[0]-.164||lo>F[0]+.143)continue;
  const y=Math.max(lo+.009,F[0]+.006);
  box('tint',x,.523,.321,y-.014,y-.002,0x968d7e,a,false,trim,false);
  for(let s of [-1,0,1])box('satin',P(u,v+s*.087),.479,.031,y-.003,y+.005,0xafa58f,a,false,trim,false)
 }
 for(let [i,v] of [0,1,2].entries()){
   if(!i)panel('智华教学楼','ZHIHUA TEACHING BUILDING',point(...P(5.691,2.736),a,0,.198),3.061,3.734,.814,a,{weight:570,color:'#2c5653',pixels:896})
 }
 for(let i of [-1,1]){
  wall(P(31.88+1.65*i,5.386),P(31.88+7.91*i,5.386),1.098,1.182,'tint',0x628078,.013,false);
  panel('SUSTech   南方科技大学','',P(31.88+2.31*i,5.354),1.141,.883,.094,a,{color:'#2d5051',pixels:256});
 }
 box('tint',P(31.88,5.38),3.66,.139,2.824,3.31,0x233f3f,a,false);
 panel('智华教学楼','ZHIHUA TEACHING BUILDING',P(31.88,5.284),3.075,1.977,.395,a,{weight:580,color:'#77a4a4',pixels:512});
 f.reception(P(23.428,12.402),F[0],a,4.38,'智华教学楼','ZHIHUA TEACHING BUILDING');
 f.board(P(30.61,14.206),F[0],a,2.559,['智华教学楼','5 F|教学机房','4 F|研讨教室','3 F|授课教室　共享区','2 F|阶梯教室　研讨教室','1 F|阶梯教室　多媒体教室'],{h:2.706,action:'教学空间导览'});
 for(let j of [0,1]){
   for(let x of [13.84,18.313,23.657,29.83,35.41,40.67,46.289,51.47])f.ceiling(P(x,10.682),F[j+1]-.28,a,2.822,.321);
   for(let z of [9.74,12.407])for(let x of [46.286,50.408]){
     f.desk(P(x,z),F[j],a,1.97,.748);
     for(let u of [-.62,0,.62])f.seat(P(x+u,z-.719),F[j],a,'office','在等候区坐下',0x69757c)
   }
   for(let x of [13.936,37.992,53.806])f.foliage(P(x,8.09),F[j],1.725);
 }
 for(let i=0;i<11;i++){
  const u=1.831+8.996*(i%2),t=20.81+5.46*i;
  box('tint',P(u,t),2.105,3.247,F[2]+.037,F[2]+.382,0xbcc1c0,a,true,inside);
  box('tint',P(u,t),1.97,3.136,F[2]+.377,F[2]+.456,0x839a9d,a,false,inside)
 }
 for(let e of edges(enclosure))wall(e.p,e.q,F[5],F[5]+.71,'white',0xecefea,.187);
 for(let [x,z] of [[4.323,11.39],[47.671,80.15],[48.36,26.671]]){
  box('white',P(x,z),5.03,7.066,F[5],F[5]+2.26,0xe0e3de,a);
  for(let j=0;j<6;j++)box('darkMetal',P(x,z+3.543),2.344,.087,F[5]+.434+j*.175,F[5]+.565+j*.175,0xe2e1db,a,false)
 }
 spot('正门',P(31.71,-7.287),.016,P(31.91,6.217),2.216,{kind:'建筑',desc:'未来广场北侧，通向阶梯教室和共享区。'});
 spot('门厅',P(31.727,7.64),F[0],P(21.621,11.38),1.589);
 spot('电梯厅',P(3.82,8.417),F[0],P(3.82,13.55),1.52);
 spot('三层露台',P(18.443,33.772),F[2],P(8.372,66.04),F[2]+2.474);
 spot('共享区',P(16.474,12.916),F[2],P(15.763,4.372),F[2]+1.495);
 // The suspended third-floor passage has a two-storey clear span below.
 const bridge0=55.144,bridge1=81.889;
 for(let t of [3.84,12.073]){
  let p=P(bridge0,t),q=P(bridge1,t);
  if(t>5)[p,q]=[q,p];
  shaft(p,q,F[2],F[3]-.248,{material:'tintedGlass',pitch:1.49,bars:[F[2]+1.082,F[2]+2.431],beam:.051});
  // The outer line of columns aligns with the teaching-building colonnade,
  // with a wider opening at the centre of the pedestrian route.
  let v=t<5?.652:t;
  for(let u of [55.416,61.114,66.013,71.025,76.173,81.351]){
   b.disk('white',...para(u,v,F[2]*.5),.313,F[2],0,0xedece9,23,true);
   b.disk('satin',...para(u,v,.049),.317,.094,0,0xb1b0ab,23,false);
   D.colliders.push({center:para(u,v,F[2]*.5),cylinder:[F[2],.313]})
  }
 }
 floor([rect(bridge0,3.83,bridge1,12.13)],F[2],'indoorFloor',{depth:.519});
 floor([rect(bridge0,3.83,bridge1,12.13)],F[3],'outdoorFloor',{depth:.392});
 for(let u=57.12;u<81;u+=3.83){
   f.ceiling(P(u,7.916),F[3]-.399,a,1.46,.176);
   for(let t of [7.957])box('luminaire',P(u,t),.078,6.956,F[2]-.533,F[2]-.513,0xffffff,a,false,trim,false)
 }
 spot('空中连廊',P(60.356,8.46),F[2],P(79.273,8.024),F[2]+1.587);
 hallJoinery(kit);gardenFront(kit,true);
 schoolOptics('sj');
 const g=kit.finish(parent,climate,['949595081'],1215);
 const panes=new Map();
 g.group.traverse(o=>{
   const m=o.material;
   if(m?.name!=='tintedGlass')return;
   if(!panes.has(m)){
    const front=m.clone();
    front.onBeforeCompile=m.onBeforeCompile;
    const key=m.customProgramCacheKey();front.customProgramCacheKey=()=>key;
    panes.set(m,front)
   }
   o.material=panes.get(m);
 });
 // Dynamic leaves use the same sealed bronze-lite glass as the fixed
 // surrounds. The planar return is restricted to the closed leaf. When
 // opened they revert to their normal environment samples.
 const fixed=panes.values().next().value;
 for(const door of D.doors){
  if(door.label!=='智华教学楼正门'||!fixed)continue;
  door.pivot.traverse(o=>{
    if(o.material?.name==='glass2')o.material=fixed;
    if(o.material?.name==='chalk'){
      const frosting=o.material.clone();
      frosting.color.set(0x85aaa1);
      frosting.transparent=true;frosting.opacity=.544;
      o.material=frosting
    }
  });
 }
 const stopGlass=arcadeGlass(panes.values(),P(11.57,5.52),P(54.94,5.52),ground+.041,ground+F[2]-.266,{day:.141,night:.77,power:.152,reach:19});
 const prior=g.dispose;
 g.dispose=()=>{stopGlass();prior?.()};
 return g
}

