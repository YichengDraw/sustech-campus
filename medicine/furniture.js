import {PI,TAU} from '../science/kit.js';
import {group,mid,slats,glassBay,plane,wall,white,pearl,grille} from '../academic/fabric.js';
import {seat,machine,pad,bottle,indoorBromeliads} from '../engineering/furnishings.js';
import {CN} from '../science/materials.js';
import {clock} from '../academic/av.js';
import {localLight} from '../academic/landscape.js';

const steel=0x8f9497,iron=0x364040,locust=0xca9b6e,ash=0xaf8561;
export function loungeSeat(k,x,y,z,a=0,{color=0x38747c,frame=0xa18262,label='休息座',soft=false}={}){
 const sin=Math.sin(a),cos=Math.cos(a),w=soft?.681:.474;
 const P=(dx,dy,dz)=>[x+dx*cos-dz*sin,y+dy,z+dx*sin+dz*cos];
 k.shape('fabric','cushion',P(0,soft?.392:.427,0),[w,soft?.153:.086,soft?.617:.46],color,-a);
 k.shape('fabric','cushion',P(0,.664,soft?.277:.207),[w,soft?.167:.072,soft?.512:.449],color,-a,1.412);
 if(soft){
   k.shape('honey','box',P(0,.231,0),[w-.049,.206,.526],frame,-a);
   for(let d of [-1,1])k.shape('fabric','cushion',P(d*w*.473,.485,.013),[.113,.312,.594],color,-a)
 }else{
   k.shape('honey','box',P(0,.358,.014),[w-.015,.048,.417],frame,-a);
   for(let s of [-1,1])k.shape('seatBase','box',P(s*.176,.552,.214),[.025,.423,.024],frame,-a,-.093)
 }
 for(let i of [-1,1])for(let j of [-1,1]){
   const u=(soft?.116:.211),w0=soft?.284:.182,d=soft?.243:.157;
   k.shape('seatBase','box',P(w0*i,u,d*j),[.039,u*2+.021,.039],frame,-a,soft?0:-j*.139,soft?0:i*.084)
 }
 const r=soft?.525:.408;
 k.floor('shadow',x-r,z-r,x+r,z+r,y+.006,0x201c19,r*2,r*2,0,0);
 k.seat(x,y+.477,z,a,label);
 k.collision(...P(0,.255,.03),w+.018,.406,soft?.556:.366,-a);
 k.collision(...P(0,.694,soft?.277:.214),w-.028,.409,soft?.136:.091,-a)
}
export function table(k,x,y,z,w,d,{height=.762,col=0xd7ad7c,frame=0xb7b8b4,trestle=false}={}){
 k.box('honey',x,y+height-.027,z,w,.054,d,col,0,true);
 k.box('inside',x,y+height-.063,z,w-.056,.025,d-.048,0x635956);
 const xx=w*.5-.108,zz=d*.5-.116;
 for(let s of [-1,1]){
   if(trestle)k.box('honey',x+xx*s,y+(height-.047)*.5,z,.071,height-.047,d-.101,col);
   else{
     for(let p of [-1,1]){
       const u=x+xx*s,v=z+zz*p;
       k.shape('seatBase','box',[u,y+.016,v],[.058,.032,.062],iron);
       k.shape('seatBase','box',[u,y+(height-.061)*.5,v],[.048,height-.079,.048],frame)
     }
     k.shape('seatBase','box',[x+s*xx,y+height-.093,z],[.05,.059,2*zz+.046],frame)
   }
 }
 k.shape('seatBase','box',[x,y+height-.096,z],[2*xx,.093,.058],frame);
 k.floor('shadow',x-w*.5-.271,z-d*.5-.252,x+w*.5+.271,z+d*.5+.252,y+.008,0x443b33,w+.542,d+.504,0,0);
 return y+height
}
export function study(k,x,y,z,n=3,{pitch=1.057,style=0,paired=true,col=0xcaa37c,label='自习座位',details=true}={}){
 const w=n*pitch,d=paired?1.293:.736,h=table(k,x,y,z,w,d,{trestle:style===2,col,frame:0x999f9c});
 const g=.5*d+.261;
 for(let i=0;i<n;i++){
   let u=x+(i+.5-.5*n)*pitch;
   for(let s of paired?[-1,1]:[1]){
     const a=s>0?0:PI,v=z+s*g;
     loungeSeat(k,u,y,v,a,{color:[0x465f64,0xb16c3f,0x42535a,0x758688][(i+style)%4],frame:0x957758,label});
     if(!details)continue;
     let q=k.rnd();
     if(q<.144)machine(k,u,h,z+s*.27,a);
     else if(q<.341)pad(k,u-.122*s,h,z+s*.321,0x443934,a+(k.rnd()-.5)*.223);
     if(q>.871)bottle(k,u+.352*s,h,z+s*.154,q>.917)
   }
   if(paired)k.shape('seatBase','box',[u,h+.012,z],[.245,.022,.139],0x4c4c49)
 }
 if(style===2){
   for(let s of [-1,1])k.box('rail',x+s*(w*.5-.174),h+.231,z,.022,.461,.025,0x555757);
   k.box('inside',x,h+.456,z,w-.221,.044,.127,0x384143);
   k.box('glow',x,h+.429,z,w-.259,.018,.092,0xffebbd);
 }
 return h
}
export function pot(k,x,y,z,r=.33){
 k.beam('plaster',[x,y+.009,z],[x,y+.508,z],r*.77,0xdddbd0,1.19,16);
 k.beam('soil',[x,y+.507,z],[x,y+.517,z],r*.879,0x30251b,1,14);
 for(let j=0;j<11;j++){
   const ang=j*2.419,ca=Math.cos(ang),sa=Math.sin(ang),h=.558+k.rnd()*.81,w=.051+k.rnd()*.111,r0=(1.57-h)*r*2.23;
   const p=(u,v,t)=>[x+u*ca-t*sa,y+v,z+u*sa+t*ca];
   const b=p(.039,.498,0),a=p(.71*r0,.467+h*.762,0),top=p(r0,.492+h*.855,0),d=p(1.338*r0,.482+h*.691,0);
   const color=k.pick([0x467d41,0x578f46,0x388059,0x416f38,0x5d8a49]);
   k.beam('bloom',b,a,.01,0x769047);
   for(let s of [-1,1]){
     let E=p(.677*r0,.476+h*.667,s*w),F=p(1.027*r0,.418+h*.85,s*w*.934);
     k.face('bloom',p(.31*r0,.449+h*.473,0),E,F,a,color);
     k.face('bloom',a,F,d,top,k.tint(color,1.16))
   }
 }
 k.collision(x,y+.395,z,r*1.82,.743,r*1.82);
 k.floor('shadow',x-r-.349,z-r-.349,x+r+.349,z+r+.349,y+.004,0x312a23,2*r+.698,2*r+.698,0,0)
}
export function ringCeiling(k,x,y,z,r,lit=true){
 const n=32;
 const at=(a,t=0)=>[x+(r+t)*Math.cos(a),z+(r+t)*Math.sin(a)];
 for(let j=0;j<n;j++){
   const a=j*TAU/n,b=(j+1)*TAU/n,f=k.axis(...at(a),...at(b));
   f.box('steel',f.L*.5,y+.05,0,f.L+.021,.104,.146,0xa9abac);
   if(lit)f.box('glow',f.L*.5,y-.018,0,f.L+.021,.033,.11,0xfff4ce)
 }
}
export function lampRail(k,x0,z0,x1,z1,y,{pitch=2.93,mat='glow',tint=0xffedca,w=.091,bar=false,l=1.759}={}){
 const f=k.axis(x0,z0,x1,z1);
 const n=Math.max(1,Math.round(f.L/pitch));
 if(bar)f.box('inside',f.L*.5,y+.053,0,f.L,.053,.066,0x4a4947);
 for(let i=0;i<n;i++){
   let t=(i+.5)*f.L/n,f0=Math.min(l,f.L/n*.903);
   f.box('trim',t,y+.023,0,f0+.034,.066,w+.043,0x8f9996);
   f.box(mat,t,y-.013,0,f0,.021,w,tint)
 }
}
export function counter(k,x,y,z,w,{col=0xc89964,returnDesk=false}={}){
 k.box('acoustic',x,y+.504,z,w,.959,.864,col,0,true);
 k.box('steel',x,y+.061,z,w+.01,.118,.875,0x838b88);
 k.box('marble',x,y+.987,z,w+.107,.091,.969,0xe0dfd8);
 k.box('glow',x,y+.923,z+.453,w-.148,.023,.013,0xffdeae);
 k.box('honey',x,y+1.084,z+.372,w+.037,.17,.122,col);
 k.box('marble',x,y+1.183,z+.377,w+.11,.052,.287,0xd9dbdb,0,true);
 let X=x+w*.211;
 k.box('trim',X,y+1.091,z-.053,.328,.078,.139,0x4c5158);
 k.box('inside',X,y+1.257,z-.041,.057,.356,.042,0x37383b);
 k.shape('inside','box',[X,y+1.411,z-.03],[.493,.316,.061],0x292b2e,0,.077);
 k.shape('inside','box',[X,y+1.045,z-.317],[.372,.026,.116],0x37393c);
 if(returnDesk){
   k.box('inside',x-w*.193,y+.703,z+.453,.538,.17,.023,0x484749);
   k.box('trim',x-w*.193,y+.708,z+.472,.471,.094,.017,0x7e8887)
 }
}
