// Local drawings use u east, v south. Return world x/z without changing the
// common site datum, which is added once at the root of the geometry kit.
import * as T from 'three';
import {PI,p3,at,shift,distance,yaw,mix} from '../center/kit.js';
import {steps,rail,curtain} from '../center/parts.js';
export const grade=.062,fieldAngle=.0252,platform=7.2,terrace=4.2,track=12.8;
export const runCenter=[439.65,-520.55],songCenter=[284.648,-486.04],practiceCenter=[428.8,-452.33];
export const steel=0x677475,concrete=0xbcc0bf,graphite=0x2c3437,amber=0xe77722;
export function frame(k,origin=runCenter,a=fieldAngle){
 const p=(u,v)=>shift(origin,a,u,v),pt=(u,y,v)=>p3(p(u,v),y);
 const uv=([x,z])=>shift([0,0],-a,x-origin[0],z-origin[1]);
 const q=pts=>pts.map(([u,v])=>p(u,v));
 const rect=(x,z,X,Z)=>[p(x,z),p(X,z),p(X,Z),p(x,Z)];
 const ctr=(x,y,z,w,h,d,c,m='solid',r=0,cast=false,hit=false)=>k.box(p(x,z),y,w,h,d,c,m,a+r,cast,hit);
 const block=(x,z,X,Z,b,t,c,m='solid',cast=false,hit=true)=>ctr((x+X)/2,(b+t)/2,(z+Z)/2,Math.abs(X-x),t-b,Math.abs(Z-z),c,m,0,cast,hit);
 const deck=(x,z,X,Z,y,color=0xdce0de,mat='slabs',depth=.24,holes=[],opts={})=>k.slab(rect(x,z,X,Z),y,depth,color,mat,holes,opts);
 const beam=(x,y,z,X,Y,Z,r,c=steel,m='alum',kind='tube')=>k.rod(pt(x,y,z),pt(X,Y,Z),r,c,m,kind);
 const posts=(x,z,base,top,r=.31,c=0xc6cbcc,hit=true)=>k.cyl(p(x,z),(base+top)/2,r,top-base,c,'alum',true,hit);
 const wall=(x,z,X,Z,base,top,d,c=concrete,m='solid',cast=true,hit=true)=>k.wall(p(x,z),p(X,Z),base,top-base,d,c,m,cast,hit);
 const gate=(x,z,X,Z,y,h,options={})=>curtain(k,p(x,z),p(X,Z),y,h,options);
 const railAt=(x,z,X,Z,b,h=1.12,options={})=>rail(k,p(x,z),p(X,Z),b,{dense:false,color:steel,height:h,...options});
 const stairs=(x,z,X,Z,w,b,t,options={})=>steps(k,p(x,z),p(X,Z),w,b,t-b,options);
 const sign=(x,z,X,Z,y,h,txt,c,bg,fs)=>k.sign(p(x,z),p(X,Z),y,h,txt,c,bg,fs);
 const spawn=(label,x,z,b,X,Z,Y=b+1.46)=>k.spawn(label,p(x,z),b,p(X,Z),Y);
 const handrail=(u,v,U,V,y,opts={})=>woven(k,p(u,v),p(U,V),y,opts);
 return {k,a,origin,p,pt,uv,q,rect,ctr,block,deck,beam,posts,wall,gate,rail:railAt,stairs,sign,spawn,handrail};
}
export function texture(size,h,fn,srgb=true,aniso=6){
 if(typeof document==='undefined')return null;
 const el=document.createElement('canvas');el.width=size;el.height=h;
 fn(el.getContext('2d'),size,h);
 const t=new T.CanvasTexture(el);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=aniso;t.minFilter=T.LinearMipMapLinearFilter;
 if(srgb)t.colorSpace=T.SRGBColorSpace;
 return t;
}
function wireNet(c,w,h){
 c.strokeStyle='#d3dad9';c.lineWidth=2.4;
 c.beginPath();
 for(let i=-8;i<=8;i++){
  c.moveTo(i*32,0);c.lineTo((i+8)*32,h);
  c.moveTo(i*32,h);c.lineTo((i+8)*32,0);
 }
 c.stroke();
}
export function addSafety(k){
 k.mm.mesh=new T.MeshStandardMaterial({map:texture(256,512,wireNet),alphaTest:.018,transparent:true,opacity:.94,depthWrite:false,forceSinglePass:true,roughness:.46,metalness:.41,side:T.DoubleSide});
}
export function woven(k,a,b,y,{height=1.07,dy=0,collide=true,color=0x536365,fill=true}={}){
 const L=distance(a,b);
 if(L<.1)return;
 rail(k,a,b,y,{height,dy,dense:false,collide,color});
 if(fill){
  const t=L/.54;
  k.face([p3(a,y+.107),p3(b,y+.107+dy),p3(b,y+height-.051+dy),p3(a,y+height-.051)],color,'mesh',[[0,0],[t,0],[t,.87],[0,.87]]);
 }
}
// A cylindrical beam with a matching continuous collision envelope. The
// broad legs are noticeable at walking height under the raised terraces.
export function columnV(f,x,y,z,X,Y,Z,r,c=0xa3a9ab,paint=false){
 const {k,p,pt}=f;
 const rod=(t,u,radius,col)=>k.rod(pt(mix(x,X,t),mix(y,Y,t),mix(z,Z,t)),pt(mix(x,X,u),mix(y,Y,u),mix(z,Z,u)),radius,col,'stone','round');
 if(paint){
  rod(0,.22,r,0xe97c36);rod(.22,.49,r,c);rod(.49,.67,r,0xe88847);rod(.67,1,r,c);
  rod(.223,.251,r+.004,0xe0d5be);rod(.652,.668,r+.004,0xece4ce);
 }else rod(0,1,r,c);
 const n=Math.max(1,Math.ceil(Math.hypot(x-X,z-Z)/(r*.46)));
 for(let i=0;i<n;i++){
  const t=(i+.5)/n;k.solidBox(p(mix(x,X,t),mix(z,Z,t)),mix(y,Y,t),r*1.88,(Y-y)/n+.012,r*1.88,f.a);
 }
 k.shadow(p(x,z),y,r*4+.85,r*4+.85,f.a);
}
export function aisle(f,x0,v,x1,start,top,width=1.4,count=Math.round((top-start)/.16)){
 f.stairs(x0,v,x1,v,width,start,top,{edge:false,count,stone:0x999d9c,stairsMat:'solid',depth:.23});
 const dx=(x1-x0)/count;
 for(let j=0;j<count;j++){
  const y=start+(top-start)*(j+1)/count;
  for(const dir of [-1,1])f.ctr(x0+dx*(j+.455),y+.003,v+dir*(width*.5-.091),Math.abs(dx)*.92,.006,.032,j%4===0?0xeb9a43:0xf0ead4,'alum');
 }
}
export function surface(f,x,z,X,Z,y,c,m,uvScale=1){
 const corners=[[x,z],[x,Z],[X,Z],[X,z]];
 f.k.face(corners.map(([a,b])=>f.pt(a,y,b)),c,m,corners.map(([a,b])=>[a*uvScale,b*uvScale]));
}
