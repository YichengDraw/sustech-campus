import {q,I,PI,TAU,edge,seeded} from './frame.js';
import {inner,atX} from './paths.js';
import {bench,ivory,chrome,graphite,grass,ochre} from './architecture.js';
const blue=0x419ec1,lake=0x3591b7,cyan=0x7ed1d5,red=0xd74f38,yellow=0xeec03d,orange=0xe8822b,green=0x75af46,rope=0xbbb8ac,black=0x242b31;
const wood=0x90552e,pine=0xad6e40,beige=0x875733,soil=0x563425;
function pad(k,s,x0,x1,z0,z1,c,raise=.033){
 const points=[],idx=[],N=Math.ceil(x1-x0),M=Math.ceil(z1-z0);
 for(let a=0;a<=N;a++)for(let b=0;b<=M;b++){
   let x=x0+(x1-x0)*(a/N),z=z0+(z1-z0)*(b/M);
   points.push(s.at(x,s.point(x,z)+raise,z));
   const i=points.length-1;
   if(a&&b)idx.push(i-M-2,i-M-1,i,i-M-2,i,i-1)
 }
 k.surface(s.l,'paint',points,idx,c)
}
export function picket(s,A,B,h=1.153){
 const L=Math.hypot(A[0]-B[0],A[1]-B[1]);
 const a=Math.atan2(A[1]-B[1],B[0]-A[0]);
 const f=s.sub(A[0],0,A[1],a),N=Math.ceil(L/.146),M=Math.ceil(L/2.577);
 for(let j=0;j<=N;j++){
   const x=L*j/N,y=f.point(x,0);
   f.box(x,y+h*.503,0,.056,h,.058,0xf1f0e7,'trim');
   f.shape('box',x,y+h,0,.041,.042,.057,0xf1f0e7,'trim',0,0,PI/4)
 }
 for(let j=0;j<=M;j++){
   const x=L*j/M,y=f.point(x,0);
   f.box(x,y+h*.542,0,.112,h*1.071,.115,ivory,'trim');
   f.shape('box',x,y+h*1.078,0,.082,.081,.114,ivory,'trim',0,0,PI/4);
   if(j===M)continue;
   let x1=L*(j+1)/M,y1=f.point(x1,0);
   for(let r of [.198,.811])f.beam(x,y+h*r,.025,x1,y1+h*r,.023,.058,.056,0xf2f1ea,'trim');
   f.solid((x+x1)/2,(y+y1)*.5+h*.486,0,L/M,h,.134)
 }
}
function spinning(k,s,x,y,z,kind,scale=1,angle=PI){
 const T=k.T,F=s.f.sub(x,y,z,angle),pivot=new T.Group();
 pivot.name=kind==='fan'?'风车':kind==='petal'?'花朵风轮':'转肩轮';
 pivot.position.set(F.x,F.y,F.z);pivot.rotation.y=angle+s.f.a;s.l.g.add(pivot);
 const layer=k.layer(pivot.name,F,49,0,pivot);
 const r=k.scope(layer,I);
 if(kind==='fan'){
  for(let j=0;j<4;j++){
    let t=j*PI/2+.375,v=Math.cos(t),u=Math.sin(t),h=scale;
    r.beam(.047*u,.047*v,0,h*u,h*v,0,.091,.053,j%2?blue:yellow,'inside');
    for(let i of [-1,1]){
      r.beam(.218*h*u+i*.089*v,.218*h*v-i*.089*u,0,h*u+i*.141*v,h*v-i*.141*u,0,.042,.061,j%2?blue:yellow,'inside')
    }
    for(let i of [.28,.49,.73,.98])r.beam(h*i*u-.127*v,h*i*v+.127*u,0,h*i*u+.127*v,h*i*v-.127*u,0,.036,.039,j%2?blue:yellow,'inside')
  }
 }else if(kind==='petal'){
   for(let j=0;j<5;j++){
     let t=j*TAU/5,u=Math.sin(t),v=Math.cos(t);
     r.shape('ball',u*scale*.268,v*scale*.268,0,scale*.247,scale*.493,.069,j%2?0xb2c9d2:blue,'inside',0,0,-t)
   }
 }else{
  r.shape('thin',0,0,0,scale,scale,.956,0x87979e,'inside');
  for(let t of [0,PI/3,2*PI/3])r.beam(Math.sin(t)*scale*.49,Math.cos(t)*scale*.49,0,-Math.sin(t)*scale*.49,-Math.cos(t)*scale*.49,0,.034,.033,0x738689,'inside');
  r.rod([0,scale*.422,.041],[0,scale*.422,.151],.025,black,'inside');
 }
 r.shape('ball',0,0,.018,.169,.169,.147,kind==='wheel'?0x82969d:green,'inside');
 let speed=kind==='wheel'?0:.087;
 k.animate.push((dt,time,camera)=>{
  if(!s.l.g.visible||!layer.g.visible)return;
  const drag=kind==='wheel'?0:.19+.084*Math.sin(time*.359);
  speed+=(drag-speed)*(1-Math.exp(-dt*.93));pivot.rotation.z+=dt*speed
 });
 return ()=>{speed=Math.min(13,Math.max(5.1,speed+5.04))}
}
function slide(k,s,x,y,z,width,run,direction=0,c=yellow){
 const f=s.sub(x,0,z,direction);
 const end=f.point(0,run)+.193,start=y-.074;
 const ys=t=>start+(end-start)*((1-Math.cos(t*PI))*.5);
 for(let j=0;j<10;j++){
  const a=j/10,b=(j+1)/10;
  let p=[[-width*.5,ys(a),a*run],[-width*.5,ys(b),b*run],[width*.5,ys(b),b*run],[width*.5,ys(a),a*run]];
  f.quad(p,c,'shell',true);
  for(let x of [-1,1])f.beam(x*width*.5,ys(a)+.08,a*run,x*width*.5,ys(b)+.08,b*run,.112,.203,orange,'inside')
 }
 f.box(0,end-.086,run,width+.096,.166,.317,c,'inside');
 for(let t of [.338,.762]){
   const h=ys(t)-f.point(0,t*run);
   f.pipe(0,ys(t)-h*.5,t*run,.057,h,0x555a54,'inside',10,1,true)
 }
}
function stair(s,x,y,z,width,run,direction=0,c=pine){
 let t=s.sub(x,0,z,direction),low=t.point(0,run)+.048;
 let h=y-low,n=Math.ceil(h/.172);
 for(let j=0;j<n;j++)t.box(0,y-h*j/n-.058,(j+.5)*run/n,width,.118,run/n+.016,c,'inside');
 t.quad([[-width/2,y,0],[-width/2,low,run],[width/2,low,run],[width/2,y,0]],0x6f482b,'shell',true);
 for(let a of [-1,1]){
  const u=a*width*.5;
  for(let m of [0,.731])t.beam(u,y+m,0,u,low+m,run,.079,.081,wood,'inside');
  for(let j=0;j<=n;j++){
    const p=j/n;
    t.box(u,y-h*p+.377,run*p,.041,.759,.044,wood,'inside')
  }
 }
}
function bridge(s,x0,x1,z,h){
 const N=21,len=x1-x0;
 const y=t=>h-.298*Math.sin(t*PI);
 for(let j=0;j<N;j++){
  const u=j/N,v=(j+1)/N,a=x0+u*len,b=x0+v*len;
  s.beam(a,y(u),z,b,y(v),z,1.067,.089,pine,'inside');
  s.quad([[a,y(u)+.036,z-.515],[a,y(u)+.036,z+.515],[b,y(v)+.036,z+.515],[b,y(v)+.036,z-.515]],wood,'shell',true);
  for(let side of [-1,1]){
    const w=z+side*.531;
    for(let t of [.131,.464,.82])s.beam(a,y(u)+t,w,b,y(v)+t,w,.035,.032,rope,'inside');
    for(let t=0;t<3;t++){
      let q=.26*t;
      s.beam(a,y(u)+q,w,b,y(v)+q+.264,w,.019,.018,rope,'inside');
      s.beam(b,y(v)+q,w,a,y(u)+q+.264,w,.019,.018,rope,'inside')
    }
    if(j%3===0)s.box((a+b)/2,y(u)+.421,w,.029,.867,.029,rope,'inside')
  }
 }
}
function playWind(k,l){
 const floor=l.point(-26.403,85.776),s=l.sub(-26.403,floor,85.776),h=1.28;
 for(let x of [-2.642,2.642]){
  const t=s.sub(x,0,0);
  t.box(0,h-.087,0,1.661,.174,1.832,x>0?yellow:lake,'inside',true);
  for(let r of [-1,1])for(let p of [-1,1]){
   t.pipe(r*.718,1.316,p*.794,.063,2.719,black,'inside',10,1,true);
   for(let yy of [h-.051,2.19])t.pipe(r*.718,yy,p*.794,.087,.051,0x838b8c,'inside',10)
  }
  t.box(0,h+.451,-.786,1.429,.737,.076,x>0?yellow:blue,'inside',true);
  for(let p of [-1,1]){
   let z=p*.692;
   t.box(0,2.698,z,1.616,.079,.081,x>0?yellow:blue,'inside');
   for(let r of [-1,1])t.beam(0,3.372,z,r*.837,2.682,z,.09,.083,x>0?yellow:blue,'inside')
  }
  for(let p of [-1,1])t.shape('box',p*.413,3.033,0,1.128,.069,1.729,x>0?0xf0c546:blue,'inside',0,0,-p*.676)
 }
 bridge(s,-1.819,1.819,0,h);
 slide(k,s,2.642,h,.864,.974,3.818,0,yellow);
 stair(s,-2.643,h,.866,1.158,2.718,0,pine);
 // Tensioned rope tunnel below the rotor.
 for(let n=0;n<=10;n++){
   let x=-3.316+.636*n;
   s.shape('thin',x,.883,-1.619,1.128,1.128,.929,rope,'inside',PI/2)
 }
 for(let a=0;a<12;a++){
  let phi=a*TAU/12;
  for(let t=0;t<10;t++){
    let i=phi+t*.136,j=i+.136;
    s.beam(-3.316+t*.636,.883+.564*Math.sin(i),-1.619+.564*Math.cos(i),-2.68+t*.636,.883+.564*Math.sin(j),-1.619+.564*Math.cos(j),.017,.02,rope,'inside')
  }
 }
 s.solid(-.132,.679,-1.634,6.453,1.397,1.019);
 s.pipe(-2.661,1.629,-.887,.051,3.257,black,'inside',10);
 const main=spinning(k,s,-2.661,2.836,-1.019,'fan',1.044);
 for(let r of [-1,1]){
   const x=3.896*r;
   s.pipe(x,1.146,-1.166,.048,2.326,black,'inside',10,1,true);
   s.beam(x,2.294,-1.166,x+r*.146,2.739,-1.189,.067,.067,black,'inside')
 }
 const side=spinning(k,s,4.051,2.728,-1.197,'petal',.921);
 const extra=spinning(k,s,-4.042,2.753,-1.203,'petal',.796);
 s.box(3.847,1.107,-1.272,.216,.231,.052,0x247d9b,'inside');
 s.shape('ball',3.85,1.112,-1.324,.13,.129,.119,0xf9b039,'inside');
 s.action(3.846,1.096,-1.374,'转动风车',()=>{main();side();extra();return '三只风车一起转了起来。'},2.27);
 for(let j=0;j<5;j++){
   let x=4.676,z=.647+j*.814,h=.295+.056*(j%3);
   s.pipe(x,h*.5,z,.064,h,graphite,'inside',10);
   s.pipe(x,h,z,.176,.129,[red,yellow,green,blue,orange][j],'inside',10,1,true)
 }
}
function ship(k,l){
 const s=l.sub(-38.311,l.point(-38.311,86.428),86.428),h=.912;
 s.box(0,h*.5,0,6.432,h,2.365,wood,'inside',true);
 for(let j=0;j<38;j++)s.box(-3.121+j*.169,h+.027,0,.157,.044,2.376,j%3?pine:wood,'inside');
 for(let t of [-1,1]){
  for(let j=0;j<6;j++)s.box(0,.109+j*.148,t*1.193,6.427,.135,.041,j%2?wood:beige,'inside');
  for(let j=0;j<28;j++){
    let x=-3.147+j*.232;
    if(t===1&&Math.abs(x)<.74)continue;
    s.box(x,1.343,t*1.179,.07,.82,.073,j%3?wood:pine,'inside')
  }
  for(let j of [-1,1])s.box(1.968*j,1.763,t*1.173,2.549,.087,.077,pine,'inside');
  if(t<0)s.box(0,1.763,t*1.173,1.593,.087,.077,pine,'inside');
  s.solid(0,1.343,-1.201,6.388,.802,.064);
  for(let j of [-1,1])s.solid(j*1.963,1.327,1.197,2.433,.784,.087);
  for(let x of [-2.749,-1.558,0,1.558,2.749]){
   s.shape('torus',x,.466,1.216*t,.389,.389,.659,soil,'inside');
   s.rod([x,.466,1.222*t],[x,.466,1.237*t],.152,0x395a69,'inside',10)
  }
 }
 for(let r of [-1,1])for(let p of [-1,1])s.box(-1.169+r*.879,1.872,p*.897,.112,1.893,.115,wood,'inside',true);
 for(let d of [-1,1])s.shape('box',-1.17,2.93,d*.527,2.384,.137,1.138,beige,'inside',0,d*.362);
 s.box(-1.174,3.162,0,2.429,.126,.127,soil,'inside');
 for(let x of [-1.655,-.749])s.shape('torus',x,2.449,-.912,.417,.417,.953,0xf5d6a0,'inside');
 s.box(1.413,1.884,0,.118,3.712,.118,wood,'inside');
 s.box(1.203,3.456,0,.487,.322,.031,0xc74434,'inside');
 s.box(1.403,2.817,0,1.436,.081,.069,pine,'inside');
 s.quad([[.732,2.691,.046],[.732,1.966,.029],[2.109,2.03,.051],[2.107,2.698,.042]],0xffecd2,'shell');
 const wheel=s.sub(2.751,h,-.011,-PI/2);
 wheel.box(0,.462,0,.097,.891,.081,wood,'inside');
 const spin=spinning(k,wheel,0,.851,.068,'wheel',.597,0);
 wheel.action(0,.849,.172,'转动木船舵轮',()=>{spin();return '舵轮在转动。'},1.878);
 stair(s,0,h+.032,1.205,1.257,1.704,0);
 slide(k,s,-3.201,h+.041,0,1.183,3.373,-PI/2,orange);
 for(let x of [-2.466,.06])s.seat(x,h+.065,-.728,PI,'坐在木船上')
}
function exercise(k,l){
 for(let i=0;i<2;i++){
  const x=-14.15+4.722*i,z=83.692;
  const s=l.sub(x,l.point(x,z),z);
  s.pipe(0,.852,0,.068,1.704,0x437488,'inside',10,1,true);
  s.box(0,1.48,0,1.256,.061,.065,0x7a9ba1,'inside');
  const spin=[];
  for(let t of [-1,1]){
    s.rod([t*.521,1.481,.134],[t*.521,1.481,-.177],.046,0x697979,'inside',10);
    spin.push(spinning(k,s,t*.521,1.488,-.208,'wheel',.664));
    s.pipe(t*.52,.072,-.653,.244,.103,0x679ca3,'inside',12)
  }
  s.action(0,1.42,-.244,'转动健身轮',()=>{for(let f of spin)f();return '两侧的转轮开始旋转。'},1.974)
 }
 for(let t=0;t<3;t++){
  let x=-15.015+3.018*t,z=90.226;
  let s=l.sub(x,l.point(x,z),z);
  for(let r of [-1,1]){
   s.pipe(r*.58,.969,0,.068,1.978,0x598b9a,'inside',10,1,true);
   s.pipe(r*.58,2.045,0,.082,.129,0xabb4ae,'inside',10)
  }
  s.rod([-.602,1.956,0],[.602,1.956,0],.044,chrome,'inside',10);
  for(let j=-2;j<=2;j++)s.rod([j*.152,1.431,0],[j*.152,1.946,0],.032,t%2?0x668889:0x989f96,'inside',10)
 }
}
export function playground(k){
 const c=q.sub(-30.72,33.389,87.391);
 const s=k.scope(k.layer('活动场 · 围栏与地垫',c,138),q),l=k.scope(k.layer('活动场 · 游戏设施',c,76),q);
 pad(k,s,-54.339,-19.814,82.573,96.546,0x51ad94);
 pad(k,s,-18.166,-6.43,81.054,93.694,0x57abba);
 for(let z of [82.701,96.337])picket(s,[-54.396,z],[-19.816,z]);
 picket(s,[-54.403,82.703],[-54.403,96.337]);
 picket(s,[-19.829,82.709],[-19.829,89.167]);
 picket(s,[-19.829,91.362],[-19.829,96.339]);
 const east=s.sub(-20.019,0,86.278,PI*.5);
 east.box(0,east.point(0,0)+.738,.259,1.247,.418,.082,0xf7efe3,'inside');
 east.sign('活动区',0,east.point(0,0)+.751,.304,.927,.294,{color:'#338a79',sub:'PLAYGROUND'});
 // White pickets continue round the west lawn at the foot of block 5.
 picket(s,[-81.255,84.113],[-56.21,84.961],1.01);
 picket(s,[-81.256,84.116],[-84.412,97.247],1.01);
 playWind(k,l);ship(k,l);exercise(k,l);
 const pad0=l.sub(-45.785,l.point(-45.785,90.317),90.317);
 for(let t of [-1,1]){
  pad0.pipe(1.229*t,.646,0,.087,1.289,black,'inside',10,1,true);
  pad0.box(1.229*t,.574,0,.562,.091,.512,t<0?orange:blue,'inside');
  pad0.box(1.229*t,.831,.219,.481,.509,.067,t<0?yellow:cyan,'inside');
  pad0.seat(1.229*t,.641,0,0,'活动区座位')
 }
 pad0.box(0,.498,0,3.375,.136,.18,yellow,'inside',true);
 pad0.box(0,.218,0,.296,.429,.452,green,'inside');
 const ballPos=[-32.991,0,91.731];ballPos[1]=l.point(ballPos[0],ballPos[2])+.196;
 k.loose(l.f,ballPos,'拿起软球',{radius:.15,mass:.172,bounce:.56,friction:.77,drag:.426,sport:'foam'},v=>{
  v.shape('ball',0,0,0,.3,.3,.3,orange,'inside');
  for(let t of [0,PI/2])v.shape('thin',0,0,0,.304,.304,.398,0xffdb67,'inside',t)
 });
 for(let [x,z,a] of [[-17.006,92.578,0],[-9.639,92.45,0],[-50.481,92.496,0],[-32.384,94.827,0]]){
  bench(l.sub(x,l.point(x,z)+.038,z),0,0,2.36,a,'场边长椅')
 }
 l.spawn('教师公寓活动场',-19.015,null,90.352,[-28.332,34.031,85.293],'内街南侧 · 风车、木船和健身轮','庭院')
}

