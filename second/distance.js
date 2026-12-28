import {P,A,X,Z,deck,upper,top,labEast as E,hallEast as e,cx as xo,cz as zo,main as a,third as u,roof as r,linen,straw,ledge,slate,brick,ochre} from './frame.js';
import {northEdge as N,southEdge as S} from './lab.js';
import {edge,portalZ} from './labShell.js';
const dull=0xb8b49d,teal=0x45626a,cream=0xdfded6,maroon=0x562c31;
export function silhouette(k){
 const {axis,box,block,face,rect,poly,sill,wall,beam}=k;
 k.under(k.far,()=>{
  const slab=(x,z,X,Z,y,c,t=.268)=>rect('paint',x,z,X,Z,y,c,false,t);
  const upperWall=(x,z,X,Z,l,h,c,t=.206)=>wall(x,z,X,Z,l,h,c,t,'paint',false);
  const body=(x,z,X,Z,l,h,c)=>block('paint',x,z,X,Z,l,h,c);
  const strip=(g,x,X,y,h,d,c,t=.22)=>sill(g,x,X,y,h,d,c,t,'paint',false);
  const wing=(z,Z,H,c,low=H-.28)=>poly('paint',[[.029,z],[e(z),z],[e(Z),Z],[.016,Z]],low,H,c,false);
  const intake=(x,z,y,w,d)=>{
   box('paint',x,y+.613,z,w,1.217,d,0xaaa9a3);
   box('paint',x,y+1.234,z,w*.722,.065,d*.674,0x616964)
  };
  // Preserve the two different inner courts, the off-axis roofs and the solar screens.
  for(let [z,q,l]of [[0,14.268,0],[27.55,42,0]]){
   wing(z,q,upper,cream,upper-.624);wing(z,q,top,dull);
   const g=axis(e(q),q,e(z),z);strip(g,0,g.L,upper-.641,top+.587,-.162,cream);
  }
  body(.244,2.885,35.912,11.914,-.1,upper,linen);
  body(.244,14.266,7.358,27.535,-.11,upper,linen);
  body(.244,29.91,35.914,41.92,-.1,upper,0x576768);
  body(.197,14.195,10.519,27.61,upper,top,cream);
  slab(7.355,14.211,12.082,27.548,top,dull);
  poly('paint',[[35.93,14.22],[e(14.22)-3,14.22],[e(27.59)-3,27.59],[35.93,27.59]],top-.275,top,dull,false);
  for(let z of [14.278,27.509]){
   const g=axis(10.479,z,35.948,z),j=z<20?1:-1;
   strip(g,0,g.L,0,deck,-j*.12,0xaca396);
   strip(g,0,g.L,deck,upper,-j*2.076,j===1?brick:ochre);
   strip(g,0,g.L,upper,top+.5,0,cream);
   for(let i=0;i<4;i++)strip(g,i*6.01+1.119,i*6.01+3.861,upper+1.223+i%2*.534,upper+2.534+i%2*.531,j*.109,teal,.102);
   for(let y of [deck])strip(g,0,g.L,y+.074,y+1.05,0,0x5a594f,.068)
  }
  for(let [g,dir]of [[axis(0,0,e(0),0),-1],[axis(0,42,e(42),42),1],[axis(0,0,0,11.94),-1],[axis(e(14.24),14.24,e(27.55),27.55),1]]){
   strip(g,0,g.L,upper,top+.357,0,dir<0?maroon:0x423d38,.281);
   if(dir>0)for(let j=0;j<13;j++)strip(g,0,g.L,upper+.237+j*.523,upper+.324+j*.523,dir*.157,0x716259,.118);
   else for(let x=.202;x<g.L;x+=.498)g.box('paint',x,(upper+top)/2,-.176,.095,top-upper,.107,0x7e4244);
   strip(g,0,g.L,top+.384,top+.633,0,cream)
  }
  upperWall(0,11.91,0,41.938,upper,top+.576,cream);
  upperWall(e(12.021)-3,12.02,e(29.91)-3,29.91,0,upper,straw);
  for(let x of [12.044,24.039,35.943])for(let z of [3,42])box('paint',x,3.101,z,.536,5.946,.548,straw);
  for(let j=0;j<4;j++)for(let i of [0,1])intake(2.46+3.22*i,16.384+2.731*j,top-.148,1.39,1.76);
  const g=axis(4.023,N(4.023),4.023,S(4.023)),w=47.841;
  for(let [z,q]of [[N(4.023),zo-6.321],[zo+6.318,S(4.023)]])upperWall(4.022,z,4.022,q,.034,r+1.239,linen);
  upperWall(4.02,zo-6.325,4.02,zo+6.318,8.351,r+1.262,linen);
  body(10.841,zo-4.544,24.668,zo+4.479,.016,r+.8,brick);
  strip(g,.607,24.676,u+.72,u+2.463,.147,0x51504a,.126);
  const outside=[[4.057,N(4.057)],[28.823,N(28.823)],[61.838,N(61.838)],[52.107,S(52.107)],[4.057,S(4.057)]];
  const z0=zo-4.47,z1=zo+4.47;
  const roof=pts=>poly('paint',pts,r-.278,r,dull,false);
  roof([outside[0],outside[1],outside[2],[E(z0),z0],[4.021,z0]]);
  roof([[4.021,z1],[E(z1),z1],outside[3],outside[4]]);
  slab(4.03,z0,24.648,z1,r,dull);
  roof([[39.055,z0],[E(z0),z0],[E(z1),z1],[39.055,z1]]);
  for(let z of [z0,z1])upperWall(24.624,z,39.089,z,b0,r,cream);
  upperWall(39.035,z0,39.035,z1,.011,r,ochre);
  poly('paint',[[w,N(w)],outside[2],outside[3],[w,S(w)]],u-.41,u,cream,false);
  poly('paint',[[w,N(w)],outside[2],outside[3],[w,S(w)]],-.02,a,ledge,false);
  const f=edge(k);strip(f,-22.718,21.755,u-1.129,r+1.278,0,linen,.198);
  strip(f,-18.96,21.117,u+1.299,u+3.475,.131,teal,.129);
  f.box('paint',4.541,u+3.974,.181,4.724,5.738,1.582,linen);
  for(let q of [-19.392,-13.065,-6.78,6.697,13.059,19.652])f.box('paint',q,(a+u)*.5,-2.638,1,u-a,1,linen);
  for(let i=0;i<10;i++)f.box('paint',0,(10-i)*.152,.418+i*.862,10.988,(10-i)*.304,.877,ledge);
  upperWall(w,N(w),w,S(w),a,u,0x4f676c);
  for(let [x,z,X,Z]of [[...outside[0],...outside[1]],[...outside[1],...outside[2]],[...outside[3],...outside[4]]]){
    let g=axis(x,z,X,Z);
    strip(g,0,g.L,0,r+1.224,0,cream);
    for(let y of [1.523,5.298,11.534])strip(g,.374,g.L-.572,y,y+(y<3?.738:1.571),-.167,teal,.124)
  }
  for(let [x,z,X,Z]of [[7.368,-58.236,21.025,-45.813],[7.318,-32.914,20.618,-20.422],[26.853,-31.281,47.843,-19.976],[51.528,-56.417,57.998,-48.133]]){
    slab(x-.513,z-.517,X,Z,r+.246,0xa4a39d);
    for(let i=x+.426;i<X-.353;i+=3.265)for(let j=z+.524;j<Z-.564;j+=3.293)intake(i,j,r+.25,1.596,1.649)
  }
 })
}
const b0=.139;
export function distanceLOD(k){
 const {group,far,T,out}=k;
 const full=new T.Group();full.name='二教和检测 · 近景';
 for(const child of [...group.children])full.add(child);
 const middle=far.clone(true);middle.name='二教和检测 · 远景';
 middle.position.set(0,0,0);middle.rotation.set(0,0,0);middle.visible=false;
 group.add(full,middle);group.updateMatrixWorld(true);
 const update=out.update;
 let prev=1;
 out.update=(dt,t,cam,night=0)=>{
   const p=cam.position,dx=p.x-(X+26),dz=p.z-(Z-10),dy=p.y-(k.elevation+6);
   const close=dx*dx+dz*dz+dy*dy<(prev?232:218)**2;
   full.visible=close;middle.visible=!close;
   if(close)update(dt,t,cam,night);else k.materials.update(night,t);
   prev=close
 }
}

