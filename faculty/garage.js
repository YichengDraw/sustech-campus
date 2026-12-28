import {D} from '../src/base.js';
import {q,PI,I,TAU} from './frame.js';
const U=-30.263,V0=-18.487,V1=8.862,BACK=11.641;
const concrete=0xbdbbb1,cream=0xe9e7df,warm=0xf9c338,maroon=0xba3726,smoke=0x394145;
export const grade=v=>35.478-3.962*Math.min(1,Math.max(0,(v-V0)/(V1-V0)));
export function hasGarage(k){
 return k.H(...q.p(U,5.62))<33.1
}
export const northwalk=[[-35.781,-18.862],[-35.816,-10.027],[-35.869,1.762],[-36.121,12.576],[-36.283,14.239]];
function align(H,rows){
 for(let row of rows){
   const [name,kind,len,pts]=row;
   if(name!=='p2'||kind!==3||!pts.length)continue;
   const A=q.rel(...pts[0]),B=q.rel(...pts.at(-1)),reverse=B[1]<A[1];
   const [s,e]=reverse?[B,A]:[A,B];
   if(Math.hypot(s[0]+23.315,s[1]+23.804)>2.4||Math.hypot(e[0]+36.28,e[1]-14.298)>2.2)continue;
   const path=[s,[-24.185,-21.173],[-24.912,-20.081],[-25.65,-19.771],[-32.119,-19.431],[-34.418,-19.28],[-35.349,-19.178],...northwalk.slice(0,-1),e];
   const out=[];
   for(let j=1;j<path.length;j++){
    const [u,v]=path[j-1],[x,z]=path[j],n=Math.ceil(Math.hypot(x-u,z-v)/.55);
    for(let i=j===1?0:1;i<=n;i++){
     const [X,Z]=q.p(u+(x-u)*i/n,v+(z-v)*i/n);
     const clearance=v< -18.1?.191:.475;
     out.push([X,Z,H(X,Z)+.028,clearance,clearance])
    }
   }
   row[2]=out.reduce((l,p,j)=>l+(j?Math.hypot(p[0]-out[j-1][0],p[1]-out[j-1][1]):0),0);
   row[3]=reverse?out.reverse():out
 }
}
function gate(k,s,x,z,side){
 const y=grade(z),f=s.f.sub(x,y,z);
 const m=s.sub(x,y,z);
 m.box(0,.472,0,.326,.984,.387,0x514f47,'trim',true);
 m.box(0,.747,0,.34,.542,.401,warm,'inside');
 m.box(0,1.035,0,.36,.047,.441,smoke,'inside');
 m.box(0,.731,-.207,.233,.242,.014,0x171b1e,'inside');
 m.box(0,.788,-.222,.162,.051,.017,0x7fd19b,'strip');
 m.box(0,.682,-.221,.111,.053,.022,0xe9463a,'inside');
 const pivot=new k.T.Group();
 pivot.name='车库道闸';pivot.position.fromArray(f.at(0,.938,.214));pivot.rotation.order='YXZ';pivot.rotation.y=s.f.a;
 k.group.add(pivot);
 const arm=k.scope(k.layer(pivot.name,f,69,0,pivot),I),w=2.861;
 arm.box(side*w/2,0,0,w,.092,.041,0xe8e9e7,'inside');
 for(let j=0;j<7;j++)arm.shape('box',side*(.318+j*.364),0,0,.152,.096,.044,maroon,'inside',0,0,.113);
 arm.shape('ball',0,0,0,.211,.211,.075,0x424747,'inside');
 const part={pivot,size:[w,.1,.059],offset:[side*w/2,0,0],active:true};
 (k.out.kinematics??=[]).push(part);
 let angle=0,target=0;
 function toggle(){target=target?0:1.485;return target?'道闸升起。':'道闸降下。'}
 m.action(0,.744,-.236,()=>target?'降下道闸':'升起道闸',toggle,2.65);
 m.action(0,.747,.256,()=>target?'降下道闸':'升起道闸',toggle,2.65);
 k.animate.push(dt=>{
  if(Math.abs(angle-target)<.00001)return;
  angle+=Math.sign(target-angle)*Math.min(2.01*dt,Math.abs(target-angle));
  pivot.rotation.z=side*angle;part.active=true
 })
}
export function garage(k){
 if(!hasGarage(k))return;
 const f=q.sub(U,0,0),l=k.layer('教师公寓 · 北停车入口',f.sub(0,33,0),162),r=k.layer('北停车入口 · 道闸',f.sub(0,33,0),74);
 const a=k.scope(l,f),n=k.scope(r,f);
 // The driven surface cuts below the four-metre terrain samples. Lower
 // the rain base only between the walls. The roof remains a real collider.
 (D.rainCuts??=[]).push({
  ring:[f.p(-3.455,V0),f.p(3.455,V0),f.p(3.455,BACK),f.p(-3.455,BACK)],
  height:(x,z)=>grade(f.rel(x,z)[1])+.029
 });
 k.out.alignLanes=rows=>align(k.H,rows);
 // Both the lane and impact surface follow the constrained terrain. The side
 // retaining walls enclose the slivers that connect it back to the upper walk.
 function stripe(s,x,v,end,w,c,mat='rampMark',off=.049){
   const y=grade(v)+off,h=grade(end)+off;
   s.quad([[x-w/2,y,v],[x-w/2,h,end],[x+w/2,h,end],[x+w/2,y,v]],c,mat);
 }
 for(let [v,z1]of[[V0,V1],[V1,BACK]]){
   stripe(a,0,v,z1,6.91,0x87898a,'ramp',.029);
   for(let i of [-1,1]){
     stripe(n,i*3.061,v,z1,.118,0xe9ad39);
     stripe(n,i*.096,v,z1,.083,0xf0ebe0)
   }
 }

 for(let j=0;j<11;j++){
    const z=-13.655+j*1.807,y=grade(z);
    n.box(0,y+.018,z,.361,.069,.354,0xc14633,'inside');
    n.pipe(0,y+.247,z,.129,.457,0xca422e,'inside',12,.261);
    n.pipe(0,y+.287,z,.079,.087,cream,'inside',12,.818);
    n.solid(0,y+.204,z,.267,.412,.272)
 }
 for(let side of [-1,1]){
  const x=side*3.615,z0=V0+.38,end=BACK+.29,N=17;
  for(let j=0;j<N;j++){
    let z=z0+j*(end-z0)/N,z1=z0+(j+1)*(end-z0)/N,d=z1-z;
    const cap=v=>34.97+1.026*Math.min(1,Math.max(0,(-v-10.409)/7.731));
    const h0=cap(z),h1=cap(z1),y=Math.max(h0,h1);
    let y0=Math.min(grade(z),grade(z1))-.238;
    const points=[[x-.23,y0,z],[x+.23,y0,z],[x-.23,y0,z1],[x+.23,y0,z1],[x-.23,h0,z],[x+.23,h0,z],[x-.23,h1,z1],[x+.23,h1,z1]];
    for(let arr of [[0,2,6,4],[1,5,7,3],[4,6,7,5],...(j===0?[[0,4,5,1]]:j===N-1?[[2,3,7,6]]:[])]){
      a.quad(arr.map(i=>points[i]),concrete,'shell')
    }
    a.beam(x,h0+.019,z,x,h1+.019,z1,.516,.075,cream,'shell');
    a.solid(x,(y+y0+.817)/2,z+d/2,.449,y-y0+.817,d);
    n.beam(x,h0+.723,z,x,h1+.723,z1,.059,.056,smoke,'trim');
    for(let j=0;j<8;j++)n.box(x,h0+(h1-h0)*(j+.5)/8+.368,z+(j+.5)*d/8,.025,.698,.025,0x555e5d,'trim');
    if(z>-11){
      n.box(side*3.371,grade(z)+.59,z,.038,.229,.143,0x292e2d,'inside');
      n.box(side*3.344,grade(z)+.589,z,.024,.136,.121,0xffc636,'strip')
    }
  }
  gate(k,n,side*3.114,-14.937,-side)
 }
 const bottom=31.516;
 a.box(0,34.332,8.701,6.963,.491,6.701,concrete,'shell',true);
 a.box(0,34.401,5.276,7.543,.724,.306,cream,'shell');
 a.box(0,33.964,5.219,6.657,.133,.077,0x342d22,'trim');
 for(let j=-13;j<=13;j++){
  const x=j*.243;
  n.quad([[x-.103,33.898,5.177],[x+.019,33.898,5.177],[x+.095,34.031,5.177],[x-.027,34.031,5.177]],0xeabd45,'paint')
 }
 a.box(0,bottom+1.46,11.185,7.48,3.11,.283,0x4a5251,'shell',true);
 for(let j=0;j<23;j++){
   n.box(0,bottom+.069+j*.11,11.022,6.714,.093,.044,0x6a7372,'inside');
 }
 a.box(0,bottom+1.38,8.327,.31,2.798,5.99,0xb5b3a9,'shell',true);
 const label=n.sub(0,34.401,5.076,PI);
 label.box(0,0,0,3.612,.521,.046,0x2e5646,'inside');
 label.sign('地下车库',0,0,.029,2.614,.408,{sub:'PARKING  /  B1',color:'#f2f5ed',density:161});
 for(let t of [-1,1]){
   a.box(t*1.55,33.944,7.385,1.484,.059,.206,0xffe7bf,'strip');
   a.light(t*1.54,33.639,7.364,3.713,4.351,0xffefd8,false);
   n.sign('限高 2.1 m',t*1.782,33.039,10.951,1.916,.231,{rotate:PI,color:'#ffffff',bg:'#883630',density:110})
 }
 const post=n.sub(-3.912,n.point(-3.912,-17.164),-17.164,PI);
 post.box(0,1.333,0,.087,2.667,.081,0x596060,'trim',true);
 post.box(0,2.591,0,.728,.892,.063,0x205576,'inside');
 post.sign('P',0,2.741,.037,.573,.514,{color:'#ffffff',density:174});
 post.sign('地下车库',0,2.338,.038,.637,.141,{color:'#ffffff',density:169});
 for(let j=-18;j<=18;j++){
    const x=j*.181,y=n.point(x,-18.53);
    n.box(x,y+.013,-18.615,.169,.048,.281,0x414744,'trim');
    for(let t of [-.058,-.013,.031,.075])n.box(x+t,y+.043,-18.615,.017,.018,.263,0x7f8382,'trim')
 }
 a.spawn('教师公寓停车入口',1.682,null,-18.681,[1.083,33.631,5.42],'教师公寓 1、2 栋之间 · 可操作道闸','入口')
}
