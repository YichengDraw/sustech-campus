import {G,level} from './frame.js';
import {PI} from '../science/kit.js';
import {mid,guard,section,ivory,steel} from './common.js';
export const shafts={
 north:{sx:1.83,sz:80.72,dir:-1,x:8.69,z:77.724,yaw:0,name:'工学院北楼',floors:10},
 south:{sx:1.83,sz:170.23,dir:1,x:8.69,z:173.103,yaw:PI,name:'工学院南楼',floors:9},
 amber:{sx:17.98,sz:184.1,dir:-1,name:'工学院南楼橙梯',floors:5}
};
const run=4.795,landing=1.57,width=2.045;
export const slot=a=>[a.sx-.03,Math.min(a.sz,a.sz+a.dir*(run+landing)),a.sx+width*2+.03,Math.max(a.sz,a.sz+a.dir*(run+landing))];
export const well=a=>[a.x-1.424,a.z-1.33,a.x+1.424,a.z+1.33];
export const spiralOpening=[16.394,54.683,23.362,61.638];
export const amberOpening=[17.843,175.706,23.32,184.102];
export function addLift(k,A){
 const [x,,z]=k.world(A.x,0,A.z);
 (k.out.lifts??=[]).push({x,z,yaw:k.worldYaw(A.yaw),width:2.84,depth:2.646,
   label:A.name+'客梯',levels:Array.from({length:A.floors},(_,i)=>k.elevation+level(i+1)),interior:0xae8669})
}
export function dogleg(k,A,j,accent=false){
 const {sx:x,sz:z,dir:s}=A;
 const h=level(j),h2=level(j+1),hh=mid(h,h2),rise=hh-h;
 const n=Math.ceil(rise/.169),p=run/n,step=rise/n,edge=z+s*run;
 const color=accent?0xdf8025:0xe9e5da,trim=accent?0x3f3935:0x8f9491,wood=accent?0xb97042:0xe6e1d1;
 const [a,b,c,d]=accent?amberOpening:slot(A);
 k.block('inside',x,Math.min(edge,edge+s*landing),x+2*width,Math.max(edge,edge+s*landing),hh-.225,hh,color,true);
 for(let q=0;q<2;q++){
   const xl=x+q*width,xr=xl+width,xa=mid(xl,xr),z0=q?edge:z,z1=q?z:edge,dir=q?-s:s;
   const base=q?hh:h;
   k.ramp(xa,z0-dir*.055,xa,z1+dir*.055,width+.005,base+.042,base+rise+.063);
   const left=dir>0?xr:xl,right=dir>0?xl:xr;
   const t=accent?.253:.203;
   k.face('inside',[right,base-t,z0],[left,base-t,z0],[left,base+rise-t,z1],[right,base+rise-t,z1],color);
   for(let i=0;i<n;i++){
     const zi=z0+i*p*dir,zz=zi+p*dir,bot=base+i*step,top=bot+step;
     const id=accent?'honey':'plaster';
     k.face(id,[left,top,zi],[right,top,zi],[right,top,zz],[left,top,zz],wood);
     k.face(id,[left,bot,zi],[right,bot,zi],[right,top,zi],[left,top,zi],k.tint(wood,.84));
     for(let side of [xl,xr]){
       let u=[side,top,zi],v=[side,top,zz],w=[side,top-t,zz],m=[side,bot-t,zi];
       if((side===xl)!==(dir>0))k.face('inside',u,v,w,m,color);
       else k.face('inside',v,u,m,w,color)
     }
     k.box('trim',xa,top+.004,zi+dir*.041,width-.031,.009,.031,accent?0xa76335:0x9d988e)
   }
   for(let xx of [xl+.036,xr-.036]){
     k.beam(accent?'honey':'rail',[xx,base+1.018,z0],[xx,base+rise+1.018,z1],.036,accent?0xcc8438:steel);
     k.beam('inside',[xx,base-.04,z0],[xx,base+rise-.04,z1],.083,color);
     const count=accent?n*2:6;
     for(let i=0;i<=count;i++){
       const t=i/count;
       const foot=base+rise*t-.015;
       const length=accent&&q===0&&xx<xl+.08?h2-.395-foot:1.06;
       k.box(accent?'inside':'rail',xx,foot+length*.5,z0+(z1-z0)*t,accent?.043:.031,length,accent?.063:.036,trim)
     }
     // A thin rail is placed on both sides, leaving a continuous turning space on the landing.
     k.collision(xx,base+.5*rise+.56,mid(z0,z1),.062,rise+1.1,run-.02)
   }
 }
 const back=edge+s*(landing-.036);
 if(accent){
   k.box('amber',x+width,hh-.267,back,2*width,.617,.118,color);
   k.box('amber',x+width,hh-.279,mid(edge,back),2*width,.492,landing,color);
   k.box('amber',x-.068,h2-.447,mid(b,d),.176,.831,d-b,color);
   guard(k,k.axis(x,back,x+width*2,back),hh,1.13,'balcony',trim);
   for(let xx of [x,x+2*width])guard(k,k.axis(xx,edge,xx,back),hh,1.13,'balcony',trim);
   k.box('amber',x+width,hh,mid(z,edge),.172,h2-h,run,0xeb8c21,0,true);
   k.box('amber',x+width,mid(h,hh),mid(back,edge),.181,hh-h,landing,0xe18824,0,true);
   k.box('amber',x+width,h2-.397,z+.049,width*2+.243,.731,.153,0xee951c);
   k.box('amber',x+width,hh-.056,edge-.064,.137,h2-h+.114,.139,0xe88725,0,true);
   
   for(const sgn of [-1,1])k.box('inside',x+width+sgn*(width+.023),hh-.23,mid(edge,back),.11,.46,landing,color);
   guard(k,k.axis(a,b,c,b),h2,1.12,'balcony',trim);
   for(let xx of [a,c])guard(k,k.axis(xx,b,xx,d),h2,1.12,'balcony',trim);
   guard(k,k.axis(a,d,x+width,d),h2,1.12,'balcony',trim);
   guard(k,k.axis(x+width*2,d,c,d),h2,1.12,'balcony',trim);
   k.box('amber',x+2*width-.146,h2-.212,z-.014,.173,.419,.348,color)
 }else{
   for(let xx of [x-.062,x+2*width+.063]){
     k.box('plaster',xx,mid(h,h2),mid(b,d),.126,h2-h,d-b,ivory,0,true)
   }
   k.box('plaster',x+width,mid(h,h2),back+s*.108,2*width,.02+h2-h,.167,ivory,0,true);
   k.box('glow',x+width,hh+1.386,back-s*.037,1.416,.11,.053,0xffe6ca)
 }
}
export function spine(k,type){
 const A=shafts[type];
 addLift(k,A);
 for(let j=1;j<A.floors;j++){
   const bounds=slot(A);
   section(k,A.name+'楼梯 '+j,bounds,level(j),level(j+1),13.1,()=>dogleg(k,A,j))
 }
 const a=slot(A);
 k.box('plaster',mid(a[0],a[2]),level(A.floors)+.55,A.sz+A.dir*(run+landing),a[2]-a[0],1.13,.086,ivory,0,true);
 guard(k,k.axis(A.sx,A.sz,A.sx+width,A.sz),level(A.floors),1.1,'guard',steel);
 for(let xx of [a[0],a[2]])guard(k,k.axis(xx,a[1],xx,a[3]),level(A.floors),1.1,'guard',steel)
}
export function spiral(k){
 const x=19.28,z=58.45,inner=1.063,outer=2.78,lo=level(2),hi=level(3),sweep=PI*1.5;
 const count=28,step=(hi-lo)/count,delta=sweep/count,start=PI*.5;
 const rim=0x96272e,stain=0x85232b,tread=0xd0926a;
 const pt=(t,r,y)=>[x+r*Math.cos(start+t*delta),y,z+r*Math.sin(start+t*delta)];
 const verts=[],tris=[];
 for(let i=0;i<=count;i++){
   const y=lo+i*step;
   if(i===count)break;
   const top=y+step;
   // The walking surface, soffit and curved stringers use the same arc
   // stations. A single chord here left a 10 mm line of daylight at the rim.
   for(let j=0;j<4;j++){
     const u=i+j*.25,v=u+.25,h0=y+.25*j*step-.296,h1=h0+.25*step;
     k.face('honey',pt(u,inner,top),pt(v,inner,top),pt(v,outer,top),pt(u,outer,top),tread);
     k.face('plaster',pt(u,outer,h0),pt(v,outer,h1),pt(v,inner,h1),pt(u,inner,h0),ivory);
   }
   k.face('honey',pt(i,outer,y),pt(i,inner,y),pt(i,inner,top),pt(i,outer,top),0xb37349);
   for(let [r,sgn] of [[inner,-1],[outer,1]]){
     const edge=sgn<0?.84:.27,up=y+edge,down=y-.335;
     for(let seg=0;seg<4;seg++){
       const l=i+seg*.25,j=i+(seg+1)*.25,v=seg*step*.25,m=(seg+1)*step*.25;
       const a=pt(l,r,down+v),b=pt(j,r,down+m),c=pt(j,r,up+m),d=pt(l,r,up+v);
       k.face('crimson',a,b,c,d,rim);k.face('crimson',b,a,d,c,rim);
       k.beam('honey',pt(l,r,y+1.118+v),pt(j,r,y+1.118+m),.042,0xc99053);
       k.beam('crimson',pt(l,r,up+v),pt(j,r,up+m),.026,rim)
     }
     for(let q=0;q<3;q++){
       const t=i+q/3,h=y+q*step/3;
       k.beam('inside',pt(t,r,h+edge-.021),pt(t,r,h+1.11),.017,stain)
     }
     const a0=pt(i,r,y),b0=pt(i+1,r,y);
     k.axis(a0[0],a0[2],b0[0],b0[2]).solid(r*Math.sin(delta*.5),y+.42,0,2*r*Math.sin(delta*.5)+.02,1.47,.056)
   }
 }
 // Subdivide radially so that adjacent triangles follow the helicoid tangent even close to the inner stringer.
 const cols=8,sub=3;
 for(let i=0;i<=count*sub;i++){
   for(let j=0;j<=cols;j++){
     const t=i/sub,r=inner+(outer-inner)*j/cols;
     verts.push(...pt(t,r,lo+step*t+.023));
     const m=i*(cols+1)+j,n=m+cols+1;
     if(j<cols&&i<count*sub)tris.push(m,n,n+1,m,n+1,m+1);
   }
 }
 const g=new k.T.BufferGeometry();
 g.setAttribute('position',new k.T.Float32BufferAttribute(verts,3));g.setIndex(tris);
 const m=new k.T.Mesh(g);m.visible=false;k.group.add(m);k.out.colliders.push({mesh:m});
 const [a,b,c,d]=spiralOpening,exit=x+inner;
 k.block('plaster',exit,z-.011,c,d,hi-.323,hi,ivory,true);
 k.floor('marble',exit,z,c,d,hi+.002,0xfff8e7,4.2);
 k.box('plaster',exit,hi-.34,mid(z,d),.134,.65,d-z,ivory);
 k.box('plaster',mid(exit,c),hi-.34,d,c-exit,.65,.124,ivory);
 for(let segment of [[a,b,c,b],[a,b,a,d],[a,d,exit,d],[exit,d,exit,z],[c,b,c,d]])guard(k,k.axis(...segment),hi,1.11,'balcony',stain)
}
