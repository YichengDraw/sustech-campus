import {PI,TAU} from '../science/kit.js';
import {mid,rects} from '../engineering/common.js';
export {mid,mix,guard,deck,grille,rects,lampArray,column,closedDoor,cutwall,glazing,slats,screen} from '../engineering/common.js';
export const white=0xf6f3ea,pearl=0xe9e6df,dark=0x41474a,anod=0x5a5b5c,concrete=0xb8b9b5,cedar=0xb7896a,clay=0xa26239;
export function group(k,name,area,lo,hi,radius,fn,band=4){
 const [x,z,u,v]=area,t=k.t;
 const g=k.zone(name,mid(x,u),mid(z,v),.57*Math.hypot(u-x,v-z)+radius+47,fn);
 k.internal.push({g,t,x:x-radius,z:z-radius,u:u+radius,v:v+radius,lo:lo-band,hi:hi+band});
 return g
}
export function textureSheet(k,name,points,h0,h1,c,id='pave',tiles=4,collide=true){
 const A=points.map(p=>new k.T.Vector2(...p));
 const tri=k.T.ShapeUtils.triangulateShape(A,[]);
 const H=(u,v)=>typeof h1==='function'?h1(u,v):h1;
 const B=(u,v)=>typeof h0==='function'?h0(u,v):h0;
 const map=(p,fun)=>[p[0],fun(...p),p[1]];
 const verts=[],idx=[];
 function slab(a,b,c0,tint,up){
   if(((b[0]-a[0])*(c0[2]-a[2])-(b[2]-a[2])*(c0[0]-a[0])>0)===up)[b,c0]=[c0,b];
   k.face(id,a,b,c0,c0,tint,[a,b,c0,c0].flatMap(p=>[p[0]/tiles,-p[2]/tiles]));
   if(up&&collide){
     const i=verts.length/3;
     for(const p of [a,b,c0])verts.push(...(k.t?k.t.v(...p):p));
     idx.push(i,i+1,i+2)
   }
 }
 for(const tt of tri){
   const P=tt.map(j=>points[j]);
   slab(...P.map(p=>map(p,H)),c,true);
   if(h0!=null)slab(...P.map(p=>map(p,B)),c,false)
 }
 if(h0!=null)for(let j=0;j<points.length;j++){
   const p=points[j],q=points[(j+1)%points.length];
   const a=map(p,H),b=map(p,B),c0=map(q,B),d=map(q,H),du=Math.hypot(a[0]-d[0],a[2]-d[2]);
   const uv=k.uv(du/tiles,Math.abs(a[1]-b[1])/tiles);
   k.face(id,a,b,c0,d,c,uv);
   k.face(id,d,c0,b,a,c,uv)
 }
 if(collide&&verts.length){
   const geo=new k.T.BufferGeometry();
   geo.setAttribute('position',new k.T.Float32BufferAttribute(verts,3));geo.setIndex(idx);
   const mesh=new k.T.Mesh(geo);mesh.name=name;mesh.visible=false;k.group.add(mesh);k.out.colliders.push({mesh})
 }
}
export function plane(k,x,z,u,v,base,top,color,id='pave',solid=true,tiles=3.6){
 if(u<=x+.003||v<=z+.003)return;
 k.block(id,x,z,u,v,base,top-.015,color);
 k.floor(id,x,z,u,v,top,color,tiles);
 if(solid)k.collision(mid(x,u),mid(top,base),mid(z,v),u-x,top-base,v-z)
}
export function wall(k,a,b,y,h,th,col,id='plaster',solid=true){
 const f=k.axis(...a,...b);f.box(id,f.L*.5,y+h*.5,0,f.L,h,th,col,solid);return f
}
export function glassBay(k,f,l,r,y,h,{pitch=1.42,offset=0,bar=anod,transom=2.52,base=0,glazing='window',tint=0x6a858d,solid=true,weight=.054}={}){
 const n=Math.max(1,Math.round((r-l)/pitch)),w=(r-l)/n,bottom=y+base,top=y+h,midY=mid(bottom,top);
 if(r-l<.073||top<=bottom+.01)return;
 if(base>.03)f.box('pier',mid(l,r),y+base*.5,offset,r-l,base,.17,pearl);
 for(let t of [bottom,top,...(base<transom-.17&&h>transom+.18?[y+transom]:[])])f.box('trim',mid(l,r),t,offset,r-l+.021,weight,.124,bar);
 for(let i=0;i<=n;i++)f.box('steel',l+w*i,midY,offset,weight,h-base,.121,bar);
 if(glazing==='glass'){
   const groups=Math.min(n,Math.max(1,Math.round((r-l)/4.06)));
   for(let g=0;g<groups;g++){
      const first=Math.round(g*n/groups),end=Math.round((g+1)*n/groups);
      let seed,tone;
      for(let i=first;i<end;i++){
         const u=l+w*i,U=(i-first)/(end-first),V=(i+1-first)/(end-first);
         const sample=k.tint(tint,.84+k.rnd()*.211),unit=k.rnd();
         if(i===first){seed=unit;tone=sample}
         f.side('glass',u,u+w,bottom,top,offset-.008,tone,[U,0,V,0,V,1,U,1],[f.c,f.s,seed,1])
      }
   }
 }else f.side(glazing,l,r,bottom,top,offset,tint);
 if(solid)f.solid(mid(l,r),y+h*.5,offset,r-l,h,.096)
}
export function shutters(k,f,l,r,y,h,d=.178,gap=.192,tint=cedar,profile=.068,depth=.221,id='wood'){
 const count=Math.max(1,Math.ceil((r-l)/gap));
 for(let j=0;j<count;j++){
   const t=l+(j+.5)*(r-l)/count;
   f.box(id,t,y+h*.5,d,profile,h,depth,k.tint(tint,.866+.196*k.rnd()))
 }
 for(const H of [y+.101,y+h-.11])f.box('steel',(l+r)*.5,H,d-depth*.42,r-l,.058,.047,dark)
}
export function stoneStairs(k,a,b,width,lo,hi,steps,opts={}){
 const {id='pave',riser=0xc4c3bb,tile=0xe9e7db,side=0x939999,rail=[],slab=.281,under=null,trim=0x939495,guide=false}=opts;
 const f=k.axis(...a,...b),r=(hi-lo)/steps,l=f.L/steps,w=width*.5;
 for(let j=0;j<steps;j++){
   const x=(j+.5)*l,h=lo+(j+1)*r;
   f.box(id,x,h-(r+.046)*.5,0,l+.002,r+.046,width,riser);
   f.box(id,x-.009,h+.006,0,l+.022,.021,width+.014,tile);
   f.box('trim',x-.5*l+.034,h+.019,0,.031,.007,width-.064,trim);
   if(guide&&j%2===0)for(let s of [-1,1])f.box('strip',x-l*.5-.003,h-r*.55,w*s-s*.196,.009,.034,.198,0xffcc86)
 }
 const bot=x=>under??lo-slab+(hi-lo)*x/f.L;
 const A=f.at(0,bot(0),w),D=f.at(f.L,bot(f.L),w),B=f.at(0,bot(0),-w),C=f.at(f.L,bot(f.L),-w);
 const root=k.root||k;
 root.face('plaster',A,B,C,D,side);
 for(let s of [-1,1]){
   const p=f.at(0,lo-.041,w*s),q=f.at(f.L,hi-.041,w*s);
   if(s>0)root.face('pier',A,D,q,p,side);
   else root.face('pier',C,B,p,q,side)
 }
 for(const t of rail){
   const mat='rail';
   const c=opts.railColor||0x909597;
   root.beam(mat,f.at(-.16,lo+.95,t),f.at(f.L+.16,hi+1.005,t),.033,c,1,12);
   root.beam(mat,f.at(.03,lo+.591,t),f.at(f.L-.03,hi+.591,t),.018,c);
   for(let j=0;j<=steps;j+=Math.max(1,Math.floor(steps/4))){
     const i=Math.max(0,Math.min(j+.12,steps-.13));
     f.box('rail',i*l,lo+.506+r*i,t,.043,.96,.046,c)
   }
   f.solid(f.L/2,(lo+hi)/2+.551,t,f.L-.07,hi-lo+1.025,.056)
 }
 k.ramp(...a,...b,width,lo+.047,hi+.049)
}
export function railing(k,f,y,h=1.129,d=0,c=0x8d9496,kind='rail',solid=true){
 const n=Math.max(1,Math.ceil(f.L/.123));
 f.box(kind,f.L*.5,y+h,d,f.L+.015,.056,.066,c);
 f.box(kind,f.L*.5,y+.102,d,f.L,.034,.044,c);
 for(let j=0;j<=n;j++){
   f.box(kind,j*f.L/n,y+h*.5,d,.0165,h,.031,c)
 }
 if(solid)f.solid(f.L*.5,y+h*.5,d,f.L,h,.058)
}
