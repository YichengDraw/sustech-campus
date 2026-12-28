import {PI} from '../science/kit.js';
import {mid,white,pearl,dark,anod,concrete,cedar,clay,glassBay,stoneStairs,cutwall,wall,plane,railing,textureSheet} from './fabric.js';

export const liftSlot=({x,z,w=2.8,d=2.64})=>[x-w*.5-.004,z-d*.5-.004,x+w*.5+.004,z+d*.5+.004];
export function shaft(k,shaft,levels){
 const {x,z,w=2.8,d=2.64,yaw=PI,label}=shaft;
 const [u,,v]=k.world(x,0,z);
 (k.out.lifts??=[]).push({x:u,z:v,yaw:k.worldYaw(yaw),width:w,depth:d,
   label:label+'客梯',levels:levels.map(y=>k.elevation+y),interior:0xb68457});
 const high=levels.at(-1)+3.015;
 k.box('plaster',x,high+.261,z,w,.54,d,pearl);
 for(let i=0;i<levels.length;i++){
   const y=levels[i],a=x+Math.sin(yaw)*(d*.5+.57),b=z+Math.cos(yaw)*(d*.5+.57);
   k.box('glow',a,y+2.921,b,1.455,.039,.13,0xfff7da,yaw);
 }
}
export const stairSlot=({x,z,dir=1,width=1.635,run=3.515,landing=1.68})=>[x-.01,Math.min(z,z+(run+landing)*dir),x+2*width+.01,Math.max(z,z+(run+landing)*dir)];
export function switchback(k,A,levels,art){
 const {x,z,dir=1,width=1.635,run=3.515,landing=1.68}=A;
 const [x0,z0,x1,z1]=stairSlot(A);
 const end=z+dir*run,back=end+dir*landing;
 const y=levels[0],h=levels.at(-1)-y+3.48;
 for(let u of [x0-.07,x1+.07])k.box('plaster',u,y+h*.5,mid(z0,z1),.144,h,z1-z0,pearl,0,true);
 k.box('plaster',x+width,y+h*.5,back+dir*.079,width*2+.32,h,.16,white,0,true);
 for(let i=0;i<levels.length-1;i++){
   const a=levels[i],b=levels[i+1],m=mid(a,b),steps=Math.round((m-a)/.1635);
   const rail=[-width*.5+.053,width*.5-.053];
   stoneStairs(k,[x+width*.5,z],[x+width*.5,end],width,a,m,steps,{rail,id:'marble',riser:0xe6e1d4,tile:0xfffcf1,guide:true});
   stoneStairs(k,[x+width*1.5,end],[x+width*1.5,z],width,m,b,steps,{rail,id:'marble',riser:0xe6e1d4,tile:0xfffcf1,guide:true});
   plane(k,x,Math.min(end,back),x+2*width,Math.max(end,back),m-.231,m,0xf1eee9,'marble');
   k.box('inside',x+width,mid(a,b),mid(z,end),.097,(b-a)+.519,run,0xe0ddd3,0,true);
   k.box('glow',x+width,m+1.98,back-dir*.065,1.512,.081,.123,0xffecce);
   const f=dir===1?k.axis(x1,back,x0,back):k.axis(x0,back,x1,back);
   art.plate(f,width,m+1.42,.093,.88,.34,(i+1)+'F   →   '+(i+2)+'F','楼梯',false,243,83)
 }
 const t=levels.at(-1);
 railing(k,k.axis(x0,z,x+width,z),t,1.212);
 k.box('plaster',x+width,t+1.072,mid(z,end),.109,2.148,run,pearl,0,true)
}
export function portal(k,f,x,w,y,h,name,doors,wood=false,flip=1){
 const top=doors.pair(f,x,w,name,wood,y,flip);
 const ranges=[[x-w*.5,x+w*.5,top-y]];
 if(wood)cutwall(k,f,y,h,ranges);
 else {
   glassBay(k,f,0,x-.5*w,y,h);
   if(y+h>top+.04)glassBay(k,f,x-.5*w,x+.5*w,top,y+h-top,{pitch:1.68,transom:99});
   glassBay(k,f,x+.5*w,f.L,y,h)
 }
 return ranges
}
export function incline(k,a,b,width,lo,hi,{rail=true,base=null,col=0xd0d1cb,id='flag',height=.2,lines=true,start,landing}={}){
 const f=k.axis(...a,...b),root=k.root||k;
 const w=width*.5,oblique=start||landing;
 const cut=(section,t,x,y)=>section?section[0].map((v,i)=>v+(section[1][i]-v)*(.5-t/width)):f.at(x,y,t);
 const edge=t=>[cut(start,t,0,lo),cut(landing,t,f.L,hi)];
 const [A,B]=edge(w),[D,C]=edge(-w),low=p=>[p[0],base??p[1]-height,p[2]];
 // Keep the paving square when the last courses meet an oblique curb.
 const paving=oblique?[A,B,C,D].flatMap(([x,y,z])=>[
    ((x-A[0])*f.c+(z-A[2])*f.s)/3.2,((x-A[0])*f.s-(z-A[2])*f.c)/3.2
 ]):k.uv(f.L/3.2,width/3.2);
 root.face(id,A,B,C,D,col,paving);
 root.face('plaster',low(D),low(C),low(B),low(A),concrete);
 root.face('pier',low(A),low(B),B,A,concrete);
 root.face('pier',low(C),low(D),D,C,concrete);
 for(let s of [-1,1]){
   const [p,q]=edge(w*s);p[1]+=.026;q[1]+=.026;
   root.beam('pier',p,q,.09,0xb2b5b2,1,6);
   if(lines){
     const [c,d]=edge(s*(w-.174)),[e,g]=edge(s*(w-.241));
     const lift=p=>[p[0],p[1]+.009,p[2]];
     if(s>0)root.face('trim',...([c,d,g,e].map(lift)),0x8e8e8e);
     else root.face('trim',...([e,g,d,c].map(lift)),0x8e8e8e)
   }
   if(rail){
     const d=s*(w-.061),n=Math.max(1,Math.round(f.L/1.52));
     const [l,r]=edge(d),axis=oblique?root.axis(l[0],l[2],r[0],r[2]):f;
     const z=oblique?0:d,delta=axis.L/n,rise=r[1]-l[1];
     for(let h of [.12,.957,1.072])root.beam('rail',axis.at(0,l[1]+h,z),axis.at(axis.L,r[1]+h,z),h>1?.038:.023,0x8c9191);
     for(let j=0;j<=n;j++){
       const y=l[1]+rise*j/n;
       axis.box('rail',delta*j,y+.532,z,.051,1.066,.056,0xa8a8a6);
       if(j<n){
         const ym=l[1]+rise*(j+.5)/n;
         axis.solid(delta*(j+.5),ym+.524,z,delta,1.15+Math.abs(rise)/n,.068)
       }
     }
   }
 }
 if(oblique)root.ramp(...a,...b,width,lo+.007,hi+.007,[A,B,C,D].map(([x,y,z])=>[x,y+.007,z]));
 else k.ramp(...a,...b,width,lo+.007,hi+.007)
}
