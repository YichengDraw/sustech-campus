import {sectionTest} from './visibility.js';
import {PI} from '../science/kit.js';
import {G,level} from './frame.js';
export const glass=0x9dbab9,steel=0xa8aaa9,ivory=0xf3efe8,bronze=0xb8916d;
export const mid=(a,b)=>.5*(a+b);
export const len=(x,z)=>Math.hypot(x,z);
export const mix=(a,b,t)=>a+(b-a)*t;
export function rects(area,holes){
 let pieces=[area];
 for(const [a,b,c,d] of holes){
   const tiles=[];
   for(const [x,z,X,Z] of pieces){
     const A=Math.max(x,a),B=Math.max(z,b),C=Math.min(X,c),D=Math.min(Z,d);
     if(A>=C||B>=D){tiles.push([x,z,X,Z]);continue}
     for(let section of [[x,z,X,B],[x,D,X,Z],[x,B,A,D],[C,B,X,D]]){
       if(section[2]-section[0]>.006&&section[3]-section[1]>.006)tiles.push(section)
     }
   }
   pieces=tiles
 }
 return pieces
}
export function deck(k,area,y,holes=[],material='marble',color=0xfff9ed,depth=.26,unit=4.2){
 for(const [x,z,X,Z] of rects(area,holes)){
   k.block('plaster',x,z,X,Z,y-depth,y-.011,ivory);
   k.floor(material,x,z,X,Z,y,color,unit);
   k.collision(mid(x,X),y-depth*.5,mid(z,Z),X-x,depth,Z-z)
 }
}
export function section(k,name,area,y0,y1,r,fn){
 const [x,z,u,v]=area;
 const g=k.zone(name,mid(x,u),mid(z,v),Math.hypot(u-x,v-z)*.53+r+32,fn);
 k.internal.push({g,test:sectionTest(name,area,y0,y1,r)});
 return g
}
export function guard(k,f,y,h=1.18,kind='balcony',color=steel,offset=0){
 const len=f.L;
 if(len<.05)return;
 const n=Math.max(1,Math.ceil(len/(kind==='balcony'?.13:1.39)));
 f.box('rail',len*.5,y+h,offset,len+.04,.044,.068,color);
 if(kind!=='glass')f.box('trim',len*.5,y+.082,offset,len,.035,.047,color);
 for(let i=0;i<=n;i++){
   const t=len*i/n;
   if(kind==='balcony'){
     f.box('inside',t,y+(h-.058)*.5,offset,.019,h+.058,.039,color);
   }else{
     f.box('trim',t,y+h*.5,offset,.036,h,.038,color);
     if(i<n&&kind==='glass')f.side('window',t+.017,t+len/n-.017,y+.06,y+h-.036,offset,glass);
     if(i<n&&kind==='guard')for(let j=1;j<=3;j++)f.box('trim',t+len/n*.5,y+j*.271,offset,len/n,.019,.022,color)
   }
 }
 f.solid(len*.5,y+h*.5,offset,len,h,.075)
}
export function cutwall(k,f,y,h,openings=[],col=ivory,th=.175,kind='plaster',wainscot=true){
 const sorted=[...openings].sort((a,b)=>a[0]-b[0]);
 let prev=0;
 const build=(l,r,b,t)=>{
   if(r<=l||t<=b)return;
   f.box(kind,mid(l,r),mid(b,t),0,r-l,t-b,th,col,true);
   if(wainscot&&b===y)for(let sign of [-1,1])
     f.box('trim',mid(l,r),y+.072,sign*(.5*th+.005),r-l,.144,.012,0x988c82)
 };
 for(let [left,right,up=3.04] of sorted){
   build(prev,left,y,y+h);
   build(left,right,y+up,y+h);
   prev=right;
 }
 build(prev,f.L,y,y+h)
}
export function grille(k,f,x,y,d,w,h,color=0x667477){
 f.box('inside',x,y,d,w,h,.041,0x363e40);
 for(let i=0;i<w;i+=.756)f.box('trim',x-w/2+i,y,d+.031,.024,h+.023,.039,0xabadad);
 for(let z=y-h/2;z<y+h/2;z+=.067)f.side('trim',x-w/2,x+w/2,z,z+.034,d+.032,color)
}
export function glazing(k,f,y,t,slots=[],pitch=1.68,col=steel){
 let last=0;
 const segment=(a,b,bottom,top)=>{
   if(b-a<.02||top-bottom<.01)return;
   const n=Math.max(1,Math.round((b-a)/pitch));
   for(let i=0;i<=n;i++){
     const x=mix(a,b,i/n);
     f.box('trim',x,mid(bottom,top),0,.067,top-bottom,.104,col)
   }
   for(let h of [bottom+.036,bottom+1.2,bottom+2.89,top-.036]){
      if(h<top)f.box('trim',mid(a,b),h,0,b-a,.059,.112,col)
   }
   f.side('window',a,b,bottom,top,0,glass);
   f.solid(mid(a,b),mid(bottom,top),0,b-a,top-bottom,.077)
 };
 for(let [a,b,h] of slots){
   segment(last,a,y,t);segment(a,b,y+h,t);last=b
 }
 segment(last,f.L,y,t)
}
export function slats(k,area,y,opts={}){
 const [x,z,u,v]=area,dim=opts.ax==='z',a=dim?u-x:v-z,b=dim?v-z:u-x;
 const X=mid(x,u),Z=mid(z,v),d=opts.step||.218,thickness=opts.w||.083;
 const n=Math.max(1,Math.round(a/d)),height=opts.h||.16;
 k.box('soffit',X,y+height+.041,Z,u-x,.088,v-z,opts.sky||0x47413a);
 const col=opts.wood||0xd7af89;
 for(let i=0;i<n;i++){
   const h=(i+.5)*a/n;
   k.box('honey',dim?x+h:X,y+height*.5,dim?Z:z+h,dim?thickness:b,height,dim?b:thickness,col);
 }
 const nn=Math.max(1,Math.round(a/(opts.gapA||2.95))),mm=Math.max(1,Math.round(b/(opts.gapB||3.51)));
 for(let i=0;i<nn;i++)for(let j=0;j<mm;j++){
   const l=(Math.floor((i+.5)*n/nn)+1)*a/n,r=(j+.49)*b/mm;
   const w=Math.min(b/mm*.68,opts.light||1.64);
   k.box(opts.id||'glow',dim?x+l:x+r,y+.05,dim?z+r:z+l,dim?.083:w,.063,dim?w:.083,0xfff2dc);
 }
}
export function lampArray(k,area,y,nx,nz,vertical=true,id='glow'){
 const [x,z,X,Z]=area;
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
   const u=mix(x,X,(i+.5)/nx),v=mix(z,Z,(j+.5)/nz);
   k.box(id,u,y-.012,v,vertical?.107:1.36,.037,vertical?1.36:.107,0xfff5e3);
 }
}
export function column(k,x,z,start,stop,r=.52,col=0xb5b7b4){
 k.beam('matt',[x,start,z],[x,stop,z],r,col,1,32);
 k.beam('pier',[x,start+.026,z],[x,start+1.17,z],r+.006,0xdfdcd3,1,32);
 k.beam('trim',[x,start+.001,z],[x,start+.095,z],r+.011,steel,1,32);
 k.out.colliders.push({center:k.world(x,(start+stop)*.5,z),cylinder:[stop-start,r]})
}
export function closedDoor(k,f,x,y,w=1.13,col=0xb88254,door='honey'){
 f.box(door,x,y+1.161,.112,w+.093,2.312,.069,col);
 f.box(door,x,y+1.12,.152,w,2.226,.015,k.tint(col,.91));
 f.side('window',x-w*.26,x-w*.032,y+1.155,y+1.904,.167,0x657477);
 f.box('rail',x+w*.345,y+1.015,.168,.071,.242,.039,steel);
 f.box('rail',x+w*.286,y+1.069,.238,.16,.029,.061,steel)
}
export function screen(k,f,x,y,w,h,d=0,id='projector'){
 f.box('inside',x,y,d,w+.17,h+.17,.153,0x191c20);
 f.box('trim',x,y,d+.077,w+.061,h+.061,.021,0x373c42);
 f.side(id,x-w/2,x+w/2,y-h/2,y+h/2,d+.094,0xffffff)
}
