// The covered western arcade climbs from the museum door onto the level
// of the northern plaza. The terrace fits below the existing roof line:
// the vehicle path outside it remains part of the site terrain.
import {rail,steps,recLight} from './parts.js';
import {PI,at,yaw,shift,distance,p3} from './kit.js';
import {frame} from '../gym/frame.js';
import {lower} from './plan.js';
export const northAngle=-.7236414263289556;
const centre=lower.north[1];
export const N=(u,v)=>shift(centre,northAngle,u,v);
export const northFrame=k=>frame(k,centre,northAngle);
export const northCore={x:N(18.375,49.791)[0],z:N(18.375,49.791)[1],yaw:northAngle+PI,width:2.442,depth:2.504,label:'南科大中心 · 北座客梯'};
const westX=-279.253,westW=2.842,westZ=20.294;
const plazaX=.496,plazaW=5.219,plazaZ=58.948;
const arcade=[
 [-277.647,westZ],[westX+westW/2,westZ],[westX-westW/2,westZ],[-281.654,westZ],[-281.742,-16.879],
 [-279.349,-21.249],[-273.081,-29.947],[-216.293,-95.634],lower.north[1]
];
export function northDeck(outer,holes){
 // The first nine edges of plates.mid follow these two walls exactly.
 // Join the new walking surface into the same collision manifold.
 if(Math.hypot(outer[0][0]+277.66,outer[0][1]-7.39)>.01)return {walk:outer,voids:holes};
 const wing=arcade.slice(0,-1);
 const u=plazaX-plazaW/2-.037,v=plazaX+plazaW/2+.037,end=69.176;
 const space=[N(u,plazaZ),N(v,plazaZ),N(v,end),N(u,end)];
 const w=northCore.width/2,d=northCore.depth/2;
 const lift=[N(18.375-w,49.791-d),N(18.375+w,49.791-d),N(18.375+w,49.791+d),N(18.375-w,49.791+d)];
 return {walk:[...wing,...outer.slice(9)],voids:[...holes,space,lift],space};
}
function climb(k,foot,head,width){
 const rot=yaw(foot,head),L=distance(foot,head),rise=(5-.035)/3;
 const rest=1.614,run=(L-2*rest)/3;
 const paint=0xb7b4aa,stone=0xb9b8b0,metal=0xa1abad;
 const P=(s,d=0)=>at(foot,head,s/L,d);
 for(let flight=0;flight<3;flight++){
  const y=.035+flight*rise,v=flight*(rest+run),a=P(v),b=P(v+run);
  steps(k,a,b,width,y,rise,{count:10,stone,side:0xc0bfba,depth:.214,handrails:false});
  for(let edge of [-1,1]){
   const c=(width*.5-.043)*edge;
   rail(k,P(v,c),P(v+run,c),y+.084,{dy:rise,height:.991,color:metal,dense:false});
   for(let s=1;s<=2;s++)k.rod(p3(P(v,c),y+s*.316+.081),p3(P(v+run,c),y+rise+s*.316+.081),.0131,metal);
  }
  if(flight===2)break;
  const z=v+run;
  k.box(P(z+rest*.5),y+rise-.17,rest+.005,.34,width,paint,'granite',rot,true,true);
  for(const edge of [-1,1]){
   const c=(width*.5-.043)*edge;
   rail(k,P(z,c),P(z+rest,c),y+rise+.084,{height:.991,color:metal,dense:false});
   for(let s=1;s<=2;s++)k.rod(p3(P(z,c),y+rise+s*.316+.081),p3(P(z+rest,c),y+rise+s*.316+.081),.0131,metal);
   if(flight===0)continue;
   const p=P(z+rest*.5,c*.866);
   k.box(p,(y+rise-.298)/2,.389,y+rise-.359,.225,0xb5b4af,'stone',rot,true,true);
   k.shadow(p,.035,1.057,.636,rot);
  }
 }
 // A continuous cheek keeps the waist of each flight clear below headroom.
 for(const side of [-1,1]){
  const offset=side*(width/2-.077),r=run+rest+.524;
  k.barrier(P(.089,offset),P(r,offset),.038,1.096,.117);
  const rear=run+rest+.943;
  const heights=[[0,.057],[run,1.431],[run+rest,1.431],[rear,1.431+.943/run*rise]];
  for(let j=1;j<heights.length;j++){
   const [u,h]=heights[j-1],[v,H]=heights[j];
   for(const extra of [-.052,.052]){
    let a=P(u,offset+extra),b=P(v,offset+extra),reverse=extra>0;
    k.panel(reverse?b:a,reverse?a:b,.03,.03,reverse?H:h,reverse?h:H,0xb8b8b2,'stone');
   }
  }
  if(side===1)k.box(P(rear),.953,.116,1.856,width-.095,0xb4b1aa,'stone',rot,true,true);
 }
 for(const edge of [-1,1])for(const head of [false,true]){
  const x=head?L+.425:-.416,level=head?5:.035;
  for(let i=0;i<3;i++)k.box(P(x+.105*(i-1),edge*width*.251),level+.006,.051,.009,width*.433,0x9e9380,'stone',rot);
 }
}
export function northPorch(k,space){
 for(let i=1;i<arcade.length;i++){
  const a=arcade[i-1],b=arcade[i],d=distance(a,b);
  if(i===2||d<.092)continue;
  rail(k,a,b,5,{height:1.109,color:0x899599});
  k.wall(a,b,4.315,.681,.124,0xbab9b4,'stone',true);
  k.wall(a,b,4.912,.078,.142,0xb2b4b3,'alum');
  if(d<2)continue;
  const n=Math.round(d/3.326);
  for(let j=0;j<n;j++){
   const f=(j+.5)/n,pt=at(a,b,f,1.826);
   recLight(k,pt,4.663,.376,.094,yaw(a,b));
   if(j%2===1)k.light(pt,4.391,9.2,6.41,0xffe2b9);
  }
 }
 for(let i=1;i<4;i++)rail(k,space[i],space[(i+1)%4],5,{height:1.117,color:0x899599});
 climb(k,[westX,36.004],[westX,westZ],westW);
 climb(k,N(plazaX,74.256),N(plazaX,plazaZ),plazaW);
 const north=northFrame(k);
 const {p,ctr,sign}=north;
 for(let j=0;j<10;j++){
  const a=p(-5.254,1.789+5.147*j),b=p(-.097,1.789+5.147*j);
  for(let l=0;l<3;l++)k.wall(a,b,5.0007,.0021,l===0?.309:.116,l===0?0xa5a4a0:0xbdbcbb,'granite',false,false,.216*l);
 }
 for(let i=0;i<21;i++){
  const z=56.244+i*.814,near=(z>58.56&&z<69.556)?3.246:-3.335,far=13.664;
  ctr((near+far)/2,5.003,z,far-near,.005,i%4===0?.564:.126,i%4===0?0xb1afac:0xa6a5a3,'granite');
 }
 for(const v of [60.06,66.787]){
  const x=13.756;
  for(const h of [4.803,4.632])ctr(x,h,v,13.948,.179,.19,0xd0cfca,'alum',0,true);
 }
 for(const v of [59.873,64.442,70.136])for(const x of [5.71,12.439]){
  const pt=p(x,v);
  recLight(k,pt,4.661,1.476,.078,northAngle);k.light(pt,4.363,12.77,6.35);
 }
 for(const [x,z,w]of [[8.76,63.294,3.011],[8.76,68.973,3.011]]){
  ctr(x,5.245,z,w,.449,.629,0xb2b0a8,'stone',0,true,true);
  ctr(x,5.476,z,w+.031,.027,.671,0xd1cdc1,'stone');
  for(let i=-1;i<2;i++){
   const pt=p(x+i*.863,z);k.seat(pt,5,-northAngle,'在北廊石凳休息',.489);k.seating.at(-1).separateAudience=true;
  }
  k.shadow(p(x,z),5,3.662,1.216,northAngle);
 }
 k.spawn('南科大中心北座 · 二层外廊',p(.513,56.482),5,p(10.742,53.279),7.041);
}
