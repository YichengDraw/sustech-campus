import {PI,TAU} from '../science/kit.js';
import {pole,lamp,tree,edgeBench,localLight} from '../academic/landscape.js';

const blue=0x26768b,yellow=0xeab546,iron=0x485251,tread=0x50565a;
function subassembly(k,x,y,z,name,fn){
 const K=k.root||k,pivot=new K.T.Group();
 pivot.name=name;
 pivot.position.fromArray(k.t?k.t.v(x,y,z):[x,y,z]);
 pivot.rotation.y=k.t?.a??0;
 K.group.add(pivot);
 const g=new K.T.Group();pivot.add(g);
 g.name=name+' · 转轴';
 K.under(g,()=>fn(K));
 const bodies=[];
 const register=(size,offset)=>{
    let p={pivot:g,size,offset,active:false};
    (K.out.kinematics??=[]).push(p);bodies.push(p)
 };
 function moving(){for(let o of bodies)o.active=true}
 return {g,register,moving}
}
function post(k,x,y,z,h,r=.06,c=blue){
 k.beam('sealBay',[x,y,z],[x,y+h,z],r,c,1,16);
 k.beam('trim',[x,y,z],[x,y+.073,z],r*1.665,iron,1,14);
 k.beam('sealBay',[x,y+h-.028,z],[x,y+h+.017,z],r*1.052,iron,1,16);
 k.out.colliders.push({center:k.world(x,y+h*.5,z),cylinder:[h,r+.017]})
}
export function wheels(k,x,y,z){
 post(k,x,y,z,1.971,.095);
 k.beam('sealBay',[x-.553,y+1.53,z],[x+.553,y+1.53,z],.063,blue,1,16);
 for(let s of [-1,1]){
   let u=x+s*.541,h=y+1.534,v=z+.244,r=.382;
   k.beam('sealBay',[u,h,z-.168],[u,h,z+.262],.069,blue,1,14);
   k.beam('steel',[u,h,z-.17],[u,h,z-.112],.084,iron,1,14);
   const {g,register,moving}=subassembly(k,u,h,v,'肩轮'+s,K=>{
     const p=(a,w=r)=>[Math.cos(a)*w,Math.sin(a)*w,0];
     for(let j=0;j<28;j++)K.beam('sealBay',p(j*TAU/28),p((j+1.073)*TAU/28),.026,yellow);
     for(let j=0;j<4;j++)K.beam('sealBay',[0,0,0],p(j*PI/2),.017,yellow);
     K.beam('trim',[0,0,-.031],[0,0,.064],.089,0x637173,1,18);
     K.beam('sealBay',[r,0,-.032],[r,0,.174],.033,tread,1,12);
     K.beam('trim',[r,0,.173],[r,0,.188],.037,0x8c999b,1,12)
   });
   register([.074,.074,.202],[r,0,.078]);
   let v0=0;
   k.tickHooks.push(dt=>{
      if(Math.abs(v0)<.024)return;
      const damping=.703,d=Math.exp(-damping*dt);
      g.rotation.z+=v0*(1-d)/damping;v0*=d;moving()
   });
   k.interact([u,h,v+.096],'转动'+(s>0?'右':'左')+'侧肩轮',()=>{
     v0=s*Math.min(Math.abs(v0)+4.78,12.84);return '肩轮在转动，松手后会逐渐停下'
   },2.659);
   k.collision(u,h,v-.017,.751,.744,.064)
 }
}
export function walker(k,x,y,z){
 for(let s of [-1,1]){
   let u=x+s*.521;
   post(k,u,y,z,.947,.066);
   k.beam('sealBay',[u,y+.885,z],[u,y+1.178,z-.432],.032,blue,1,12);
   k.beam('sealBay',[u,y+.924,z],[u-s*.171,y+.924,z],.071,yellow,1,14)
 }
 k.beam('sealBay',[x-.551,y+1.178,z-.432],[x+.551,y+1.178,z-.432],.037,blue,1,14);
 k.beam('trim',[x-.373,y+1.178,z-.432],[x+.373,y+1.178,z-.432],.04,iron,1,12);
 k.collision(x,y+1.157,z-.436,1.064,.076,.077);
 const legs=[-1,1].map(s=>{
   const {g,register,moving}=subassembly(k,x+s*.345,y+.924,z,'漫步机'+s,K=>{
      K.beam('trim',[.062*s,0,0],[-.056*s,0,0],.053,0x839194,1,12);
      K.beam('sealBay',[0,0,0],[0,-.69,0],.044,yellow,1,12);
      K.beam('sealBay',[0,-.69,0],[-s*.218,-.747,0],.047,yellow);
      K.box('sealBay',-s*.169,-.719,0,.24,.049,.387,yellow);
      K.box('inside',-s*.169,-.684,0,.222,.03,.357,0x3c4548);
      for(let i=-3;i<=3;i++)K.box('sealBay',-s*.169,-.665,i*.046,.212,.013,.014,0x566360)
   });
   register([.247,.081,.387],[-s*.169,-.694,0]);
   register([.076,.651,.066],[0,-.342,0]);
   return {g,moving,s}
 });
 let a=0,w=0;
 k.tickHooks.push(dt=>{
    if(Math.abs(a)+Math.abs(w)<.0005)return;
    const count=Math.max(1,Math.ceil(dt*123)),step=dt/count;
    for(let i=0;i<count;i++){
       w+=(-9.81/.704*Math.sin(a)-.624*w)*step;a+=w*step;
       if(Math.abs(a)>.863){a=Math.sign(a)*.863;w*=-.223}
    }
    for(let p of legs){p.g.rotation.x=p.s*a;p.moving()}
 });
 k.interact([x,y+.83,z+.063],'轻推漫步机',()=>{
   w=(w<0?-1:1)*Math.min(2.755,Math.abs(w)+2.489);return '两只踏板在前后摆动'
 },2.188)
}
export function bars(k,x,y,z){
 for(let s of [-1,1]){
   let u=x+s*.41;
   post(k,u,y,z-.769,1.255,.051);
   post(k,u,y,z+.769,1.255,.051);
   k.beam('sealBay',[u,y+1.277,z-.841],[u,y+1.277,z+.841],.035,yellow,1,12);
   k.collision(u,y+1.25,z,.061,.093,1.683)
 }
}
