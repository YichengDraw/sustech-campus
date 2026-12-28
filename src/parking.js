import {T,D,H,point,V,PI,rng,addBox,landmarkGroup,standard,signal as U} from './base.js';
import {Batch,sign} from './geom.js';
import {coach,busLength,busWidth} from './shuttleModel.js';
import {smallCoach} from './minicoach.js';
import {createFleet} from '../hui/fleet.js';

// Xinyuan terminal. The three noses, adjacent car stalls and marked
// turning box are visible from panorama nodes 858 and 859 (April 2022).
export function parking(parent){
 let b=new Batch('停车区 · 车位与轮挡',new T.Group(),96);
 const parked=[],cars=[],random=rng(51040);
 function layby(x,z,a,height=null){
  const f=(u,v,h=.021)=>{
   let [X,Z]=point(x,z,a,u,v);return [X,(height??H(X,Z))+h,Z]
  };
  function stripe(u,v,q,r,c=0xdfddd0,w=.089){
   let n=Math.ceil(Math.hypot(q-u,r-v)/1.29);
   for(let i=1;i<=n;i++){
    let p=t=>f(u+(q-u)*t/n,v+(r-v)*t/n);
    b.beam('white',p(i-1),p(i),.011,w,c,false)
   }
  }
  function chock(u,v,sw){
   for(let s of [-1,1]){
    let p=s*sw+u;
    b.box('white',...f(p,v,.077),.508,.137,.153,a,0x202425,false,true);
    for(let k of [-1,1])b.box('white',...f(p+.13*k,v,.09),.113,.124,.158,a,0xd59431,false,true)
   }
  }
  function car(u,v,type,color,da=0,scale=.96){
   let [X,y,Z]=f(u,v,.013),angle=a+da;
   const suv=type==='suv',moto=type==='moped',l=moto?1.64:suv?4.73:4.66,w=moto?.526:suv?1.89:1.8,h=moto?1.13:suv?1.72:1.46;
   let gp=z=>{let [x1,z1]=point(X,Z,angle,0,z);return height??H(x1,z1)};
   let gy=gp(1.24),fy=gp(-1.24),pitch=Math.atan((fy-gy)/2.48);
   let orientation=new T.Quaternion().setFromEuler(new T.Euler(pitch,angle,0,'YXZ'));
   cars.push({type,x:X,y,z:Z,color,scale,orientation});
   addBox(X,y+(moto?.49:.514)*scale,Z,w*scale,.822*scale,l*scale,angle,{group:'停放车辆'});
   if(!moto)addBox(X,y+(h*.5+.386)*scale,Z,(w-.21)*scale,(h-.77)*scale,(suv?3.124:2.56)*scale,angle,{group:'停放车辆'});
   b.contact(X,y,Z,w*2.05,l*1.375,angle);
   b.contact(X,y+.004,Z,w*1.446,l*1.107,angle)
  }
  function shuttle(u,v,line,n){
   const [X,y,Z]=f(u,v,.019),model=coach(line,n,true);
   const {root}=model;
   root.name='停靠 · 校园巴士 '+line+' 路';root.position.set(X,y,Z);root.rotation.y=a;
   parent.add(root);landmarkGroup(root,X,Z,377);
   let bus={model,curve:0,accel:0,speed:0,distance:0,door:0,dwell:0,hud:null,x:X,y,z:Z};
   model.pose(bus,70);parked.push(bus);
   addBox(X,y+1.647,Z,busWidth-.04,2.74,busLength-.09,a,{group:'停放校巴'});
   for(let d of [-2.18,2.18])addBox(...f(u,v+d,.30),2.31,.572,.711,a,{group:'校巴轮组'})
  }
  return {f,car,shuttle,chock,stripe}
 }
 {
  const a=-.693,t=layby(234.65,-1169.9,a),{stripe,chock,shuttle,car,f}=t;
  for(let i=-2;i<=2;i++){
   let u=(i-.5)*3.36;
   stripe(u,-5.037,u,4.92,0xeab04c,.121);
   stripe(u-.226,-5.03,u+.226,-5.03,0xeab04c,.122);
   if(i<2)chock(i*3.36,2.733,1.027)
  }
  stripe(-8.4,4.92,5.04,4.92,0xeab04c,.113);
  stripe(-8.4,-5.03,5.04,-5.03,0xeab04c,.113);
  for(let i=-1;i<=1;i++)shuttle(3.36*i,i===1?.114:i===0?-.109:0,i===0?2:1,13+i);
  const paint=sign('校 巴','BUS',{pixels:320,ratio:1.74,color:'#edac49',weight:700});
  b.label(paint,...f(-6.72,-.342,.036),2.41,1.414,[-PI/2,PI+a,0]);
  for(let i=0;i<=4;i++){
    let u=-8.51-i*2.73;
    stripe(u,-4.817,u,.779);
    stripe(u-.17,-4.817,u+.17,-4.817);
    if(i<4)chock(u-1.365,.076,.811)
  }
  stripe(-19.43,.779,-8.51,.779);
  car(-9.81,-1.963,'sedan',0x21272e,.021,.975);
  car(-12.55,-1.902,'suv',0xbbbec2,-.025,.968);
  for(let i=0;i<10;i++){
    let u=-19.39+i*2.728;
    let k=f(u,1.065,.388);if(u>-8.5)break;
    b.disk('steel',...k,.045,.763,0,0x3e454a);
    b.disk('white',...f(u,1.065,.685),.047,.081,0,0xe9b843)
  }
 }
 // 2021 panorama node 482: coach at the south side of Huiyuan 1.
 smallCoach(parent,b,348.326,44.717,-724.844,3.009801);
 const fleet=createFleet(cars,{anchor:0,near:24.2,mid:67.6});
 parent.add(b.flush(),fleet.group);
 D.parking={parked,cars};
 D.updates.push((dt,t,cam)=>{
  fleet.update(cam);
  for(let o of parked)if(o.model.root.visible)o.model.pose(o,cam.position.distanceTo(o.model.root.position))
 })
}
