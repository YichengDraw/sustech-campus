// The centred circular court stair of the architects' first-floor plan.
// The 5 m gallery edge defines the start of the upper landing. Plan units: m.
import {PI,TAU,at,distance,p3,yaw} from './kit.js';
import {rail} from './parts.js';
const a=[-223.5932,-13.9795],b=[-231.067,-17.6589],L=distance(a,b);
const x=(a[0]-b[0])/L,z=(a[1]-b[1])/L;
const H=at(a,b,3.009/L),R=2.973,r=1.414,count=30,alpha=20.29*PI/180;
const centre=[H[0]-z*3.761,H[1]+x*3.761],half=R*Math.sin(alpha);
const local=(u,v)=>[centre[0]+u*x+z*v,centre[1]+u*z-x*v];
const point=(t,rho)=>local(rho*Math.sin(t),rho*Math.cos(t));
const ramp=i=>.035+(5-.035)*i/count;
const position=i=>alpha+(TAU-2*alpha)*i/count;
const outer=local(half,3.761),inner=local(-half,3.761);
const body=0xd5d5cf,grey=0x9da5aa,steel=0xb4b6b2,shade=0xa1a29a;
export function helixGate(k,p,q){
 if(distance(p,a)<.003&&distance(q,b)<.003){
  rail(k,a,outer,5);rail(k,inner,b,5);return true;
 }
 return false;
}
export function helix(k){
 const t=position(count),steps=[0,1,2,2,3,0],reverse=[0,2,1,2,0,3];
 function strip(p,q,A,B,y,z,c,under=false,m='solid'){
  const v=[p3(p,y),p3(q,y),p3(B,z),p3(A,z)];
  const order=under?[0,1,2,3]:[0,3,2,1],pts=order.map(i=>v[i]);
  k.face(pts,c,m,pts.map(v=>[v[0]*.18,v[2]*.18]),true);
 }
 function railcap(i,rho){
  const e=position(i),f=position(i+1),p=point(e,rho),q=point(f,rho);
  const y=ramp(i),Y=ramp(i+1),n=rho>2?5:2;
  const A=p3(p,y+1.128),B=p3(q,Y+1.128);
  k.rod(A,B,.031,steel,'alum');k.rod(p3(p,y+.271),p3(q,Y+.271),.021,grey,'alum');
  k.barrier(p,q,y,1.253,.079);
  for(let j=0;j<n;j++){
   const v=point(e+(f-e)*j/n,rho),h=ramp(i+j/n)+.142;
   if(j===0){
    k.box(v,h+.494,.028,.986,.044,grey,'alum',yaw(p,q));
    k.box(v,h+.012,.081,.026,.086,steel,'alum',yaw(p,q));
   }else k.box(v,h+.556,.015,.871,.023,steel,'alum',yaw(p,q));
  }
 }
 for(let i=0;i<count;i++){
  const e=position(i),f=position(i+1),y=ramp(i),Y=ramp(i+1);
  const p=point(e,r),q=point(e,R),A=point(f,r),B=point(f,R);
  // Independent grain on each raised wedge, with two slim non-slip lines.
  strip(p,q,A,B,Y,Y,i%2?0xd2d0c9:0xd5d4d0,false,'granite');
  k.panel(q,p,y,y,Y,Y,0xb0b2b2,'alum',true);
  for(const step of [.027,.049]){
   const u=point(e,r+.074),v=point(e,R-.074);
   k.wall(u,v,Y+.0004,.0016,.007,0x666966,'alum',false,false,step);
  }
  // A cast stringer, continuous on the underside, with the inner well open.
  strip(p,q,A,B,y-.221,Y-.221,body,true);
  for(const rho of [r,R]){
   const s=rho===r?1:-1;
   const u=point(e,rho),v=point(f,rho),j=point(e,rho+s*.072),l=point(f,rho+s*.072);
   if(s===1)k.panel(u,v,y-.221,Y-.221,y+.167,Y+.167,body,'solid',true);
   else k.panel(v,u,Y-.221,y-.221,Y+.167,y+.167,body,'solid',true);
   if(s===1)k.panel(l,j,Y,Y,Y+.167,y+.167,shade);
   else k.panel(j,l,Y,Y,y+.167,Y+.167,shade);
   if(s===1)strip(u,j,v,l,y+.167,Y+.167,0xe5e4db);
   else strip(j,u,l,v,y+.167,Y+.167,0xe5e4db);
   railcap(i,rho+s*.037);
  }
  const v=[p3(p,y+.02),p3(q,y+.02),p3(B,Y+.02),p3(A,Y+.02)];
  k.hit.collision(v,reverse);
  k.hit.collision(v.map(([x,y,z])=>[x,y-.245,z]),steps);
 }
 const land=[inner,outer,point(alpha,R),point(alpha,r)];
 for(let j=1;j<=5;j++)land.push(point(alpha*(1-.4*j),r));
 land.push(point(t,R));
 k.slab(land,5,.222,0xd7d9d8,'granite',[],{uv:.18,under:body,edge:body});
 for(let i=1;i<land.length;i++){
  if(i===land.length-2)continue;
  rail(k,land[i],land[(i+1)%land.length],5,{color:steel});
 }
}
