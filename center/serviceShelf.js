// A small mixed display by the second-floor counter. The catalogue
// textures carry original covers and notes, not a copy of any real book.
import * as T from 'three';
import {PI,shift,seedRand,p3} from './kit.js';
import {tileW,tileH,CW,CH} from './catalogue.js';

export function behindCounter(k,p,angle){
 if(!k.stationery)return;
 const r=seedRand(181522),w=4.541,h=2.359,step=(h-.153)/6;
 const side=(a,b)=>shift(p,angle,a,b);
 // Local coordinates follow the original six bays and shelf depth.
 const bay=i=>(w-.042)*((i+.5)/6-.5);
 function cover(n,a,b,c,d,x,y,X,Y){
  const u=n%8*tileW,v=(n>>3)*tileH;
  let uv=[[x,Y],[X,Y],[X,y],[x,y]].map(([i,j])=>[(u+i)/CW,1-(v+j)/CH]);
  k.face([a,b,c,d],0xf4f0e8,'boundCopy',uv);
 }
 function display(A,U,V,id,bookHeight=.277,t=0){
  const W=.169,D=.031,L=bookHeight;
  const az=A+t,rot=new T.Quaternion().setFromEuler(new T.Euler(.098,az,0,'YXZ'));
  const base=shift(U,A,0,.039);
  const Q=(x,y,z)=>{
   const q=new T.Vector3(x,y,z).applyQuaternion(rot);
   return [base[0]+q.x,V+q.y+.0018,base[1]+q.z];
  };
  const front=(x,y)=>Q(x,y,D*.514);
  const centre=Q(0,L*.5,0);
  k.primitive('block',[centre[0],centre[2]],centre[1],W,L,D,0xe4d9bb,'desk',rot);
  cover(id,front(-W*.5,0),front(W*.5,0),front(W*.5,L),front(-W*.5,L),38,4,159,251);
  k.box(shift(U,A,0,.024),V+.011,.198,.019,.082,0x796453,'wood',A);
 }
 function file(A,U,V,n,id){
  let x=-.211;
  for(let j=0;j<n;j++){
   const w=.013+.019*r(),h=.233+.074*r(),d=.094+r()*.028;
   const a=(id+j*(id%3+1))%64;
   let q=shift(U,A,x+w/2,0),Q=(u,y)=>p3(shift(q,A,u,d/2+.0007),y+V);
   k.box(q,V+h*.5,w,h,d,0xd6cdbb,'desk',A);
   cover(a,Q(-w*.5,0),Q(w*.5,0),Q(w*.5,h),Q(-w*.5,h),4,5,29,251);
   x+=w+.002;
  }
 }
 function vase(A,U,V,id){
  let col=[0xdad5c8,0x383638,0x744932,0x637f7b][id%4];
  k.cyl(U,V+.032,.067,.061,0x4f4339,'wood');
  k.cyl(U,V+.069,.06,.014,0xdac480,'alum');
  k.primitive('globe',U,V+.135,.112,.161,.123,col,'desk');
  const q=shift(U,A,.016,.014);
  k.cyl(q,V+.22,.029,.094,col,'desk');
  k.cyl(q,V+.262,.037,.026,col,'desk');
 }
 for(let s of [-1,1]){
  let A=angle+(s<0?PI:0);
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   const y=5.109+step*j;
   const u=bay(i);
   const q=side(u,s*.129);
   const id=Math.floor(64*r());
   const n=Math.floor(r()*8);
   if(j<2||n<2)file(A,q,y,8+Math.floor(10*r()),id);
   else if(n===2||n===3){
    display(A,shift(q,A,-.115,0),y,id,.276,.03);
    if(j<5||n===2)display(A,shift(q,A,.164,.003),y,(id+47)%64,.26,-.121);
   }
   else if(n===4){
    vase(A,shift(q,A,.064,0),y,id);
    vase(A,shift(q,A,-.135,0),y,id+1);
   }else if(n===5){
    file(A,shift(q,A,-.032,0),y,9,id);
    display(A,shift(q,A,.178,-.014),y,(id+15)%64,.278);
   }
   else if(n===6){
    for(let l=0;l<5;l++)k.stationery.looseCopy(k,shift(q,A,.068+.013*Math.sin(l),.003),y+.025*l,A+.041*l,0xf2eedd,.181,.144,.025);
   }
  }
 }
}
export function deskDetails(k,P,angle,r){
 if(!k.stationery)return;
 // The upright red fold, visitor card, bird, two readers and a pen cup
 // are grouped toward the operator's side of the curved top.
 const p=P(-.762,r-.132);
 const box=(x,y,z,w,h,d,col,mat)=>k.box(shift(p,angle,x,z),y,w,h,d,col,mat,angle);
 box(.0,6.189,.104,.339,.057,.119,0x5b3732,'wood');
 for(let i=0;i<3;i++){
  const x=(i-1)*.101;
  const a=angle+(i-1)*.43;
  const q=shift(p,angle,x,.126-.022*Math.abs(i-1));
  const Q=(u,v)=>shift(q,a,u,v);
  k.box(q,6.303,.111,.194,.01,0xb43622,'read',a);
  k.primitive('face',Q(0,.0058),6.324,.071,.071,1,0x96341c,'read',a);
  k.primitive('circle',Q(0,.006),6.324,.081,.081,.036,0xdeae63,'alum',a);
  k.sign(Q(-.03,.012),Q(.03,.012),6.324,.046,['读','新','知'][i],'#f4ca91','',52);
 }
 const cup=P(1.19,r-.249),Q=(u,v)=>p3(shift(cup,angle,u,v),6.168);
 k.cyl(cup,6.227,.051,.131,0x6a3532,'read');
 k.cyl(cup,6.293,.052,.007,0xad804d,'alum');
 k.cyl(cup,6.297,.044,.003,0x322623,'read');
 for(let i=0;i<8;i++){
  const v=i*1.174,t=Math.cos(v),s=Math.sin(v);
  const a=Q(.012*t,.012*s),b=Q(.067*t,.067*s);
  a[1]+= .068;b[1]+=.187+.043*Math.sin(i*2.048);
  k.rod(a,b,.0043,[0x687075,0x4f4542,0xd49768,0xa53122][i%4],'alum');
 }
}

