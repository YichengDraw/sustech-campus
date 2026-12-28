import {D,T} from '../src/base.js';
import {Batch} from '../src/geom.js';
import {F} from './shell.js';
// A virtual exhibit in the entry hall. Identical pendulums exchange tangential velocities at contact.
export function pendulum(k){
 const {W,m,group,disk,box,contact,layer,inside,animated,spot,action,sign}=k;
 const x=-388.75,z=-599.13,y=F[0],L=.615,r=.11;
 layer(inside);
 box(x,y+.447,z,2.646,.89,1.052,0x314452,'satin',0,true);
 box(x,y+.91,z,2.81,.082,1.16,0xc5ac8a,'veneer',0,true,true);
 box(x,y+.118,z,2.707,.039,1.138,0xf8bd6e,'lamps');
 box(x,y+.991,z,2.08,.073,.803,0x1b292d,'alloy');
 contact(x,y,z,4.457,2.637);
 for(const s of [-1,1]){
  for(const u of [-1,1])disk(x+s*.939,y+1.517,z+u*.33,.025,.985,0xb3bdc4,'alloy',32);
  for(let u of [-1,1]){
   disk(x+s*.939,y+1.036,z+u*.33,.044,.017,0x8b9295,'alloy',32);
   disk(x+s*.939,y+2.048,z+u*.33,.022,.022,0x8d9295,'alloy',6)
  }
  for(let j=-2;j<=2;j++){
   disk(x+j*2*r,y+2.043,z+s*.33,.012,.015,0x737979,'alloy',18);
   disk(x+j*2*r,y+1.982,z+s*.33,.009,.025,0x676969,'alloy',8);
  }
  box(x,y+2.012,z+s*.33,1.948,.053,.055,0xb1c8d2,'alloy');
 }
 sign([x,z+.534],y+.518,2.13,.415,0,'牛顿摆　 /　 碰撞演示',"NEWTON'S CRADLE",'','#fff2de',512);
 // The public display is isolated from the player by the raised plinth.
 const balls=[],metal=new T.MeshStandardMaterial({color:0xc6d5de,metalness:.917,roughness:.114,envMapIntensity:1.83});
 for(let j=0;j<5;j++){
  const pivot=new T.Group();pivot.position.set(...W(x+(j-2)*2*r,y+1.998,z));group.add(pivot);
  const parts=new Batch('牛顿摆 · '+(j+1),pivot);
  parts.oval(metal,0,-L,0,r,r,r,0,0xffffff,64,true);
  for(let side of [-1,1])parts.rod(m.alloy,[0,0,side*.33],[0,-L,0],.0024,0xcad0d3,9,1,false);
  for(let side of [-1,1])parts.rod(m.alloy,[0,-L+.1115,side*.0598],[0,-L+.093,side*.0499],.0082,0xbec3c2,10,.79,false);
  parts.flush();balls.push({pivot,a:0,v:0})
 }
 let active=false,lift=0;
 D.pendulum={balls,metal,L,advance};
 action([x,y+1.371,z+.44],()=>active?'停下牛顿摆':'释放牛顿摆',()=>{
  active=!active;lift=active?.54:0;
  balls.forEach((b,j)=>{b.v=0;b.a=0;b.pivot.rotation.z=b.a});
  return active?'已释放左端摆球':'牛顿摆已复位'
 });
 animated.push((t,n,p,dt)=>{
  const visible=Math.hypot(p.x-x,p.z-z,p.y-y-k.ground)<51;
  for(const q of balls)q.pivot.visible=visible;
  advance(dt)
 });
 function advance(dt){
  if(!active)return;
  if(lift>0){
   const during=Math.min(dt,lift);dt-=during;lift-=during;
   const u=1-lift/.54;
   balls[0].pivot.rotation.z=balls[0].a=-1.006*u*u*(3-2*u);
   if(!dt)return
  }
  const steps=Math.max(1,Math.ceil(dt*320)),h=dt/steps;
  let energy=0;
  for(let s=0;s<steps;s++){
   for(let b of balls){b.v-=h*(9.81/L*Math.sin(b.a)+.052*b.v);b.a+=h*b.v}
   for(let iter=0;iter<4;iter++)for(let j=0;j<4;j++){
    const a=balls[j],b=balls[j+1],delta=a.a-b.a;
    if(delta>=0&&a.v>b.v){
     const v=.497*(a.v-b.v)*2;
     a.v-=v;b.v+=v;a.a-=delta*.5;b.a+=delta*.5
    }
   }
  }
  for(let b of balls){b.pivot.rotation.z=b.a;energy+=b.a*b.a+b.v*b.v*.0627}
  if(energy<.00031){active=false;for(let b of balls)b.v=b.a=b.pivot.rotation.z=0}
 }
 spot('第三科研楼 · 牛顿摆',x,y,z+2.11,x,y+1.32,z);
}
