import {D,V,PI,TAU,relative,point,col} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {crownCard,leaves} from '../../src/vegetation.js';
import {local} from '../../src/streets.js';
import {shadow,shadePlinth} from '../west/detail.js';

// Street panoramas 202204_958_3 and 958_3_11 show the staggered green
// cabinets, pale projecting caps, smaller front row and a low tubular rail.
// Sizes, louvres and electrical safety graphics are approximated.
function cabinet(c,u,v,w,d,h,doors,body,turn=0){
 const {G,a,b,fine,litter}=c,[x,y,z]=G(u,v),A=a+turn,L=local(A,x,z,y);
 const zf=-d*.5,face=col(body).multiplyScalar(1.24);
 b.box('concrete',...L(0,0,-.022),w+.155,.384,d+.158,A,0xcaccc3);
 b.box('darkMetal',...L(0,0,.205),w+.044,.075,d+.042,A);
 b.box('tint',...L(0,0,h*.5+.11),w,h-.22,d,A,body,true);
 b.box('tint',...L(0,0,h-.045),w+.052,.08,d+.055,A,0x162f29);
 b.box('tint',...L(0,0,h+.023),w+.116,.054,d+.113,A,0x8b9891);
 b.box('tint',...L(0,0,h+.055),w+.066,.023,d+.061,A,0xb0b6a9);
 shadePlinth(c,u,v,turn?d:w,turn?w:d);
 const pitch=(w-.104)/doors;
 for(let i=0;i<doors;i++){
  let p=(i-(doors-1)*.5)*pitch,s=i%2?-1:1;
  const F=(du,dh,dz=0)=>L(p+du,zf-.022-dz,dh);
  b.box('tint',...F(0,h*.5+.076,-.015),pitch-.012,h-.394,.022,A,face);
  fine.box('tint',...F(0,.411),pitch*.76,.163,.014,A,0x102721,false,false);
  for(let k=0;k<5;k++)fine.box('tint',...F(0,.347+.032*k,.014),pitch*.758,.016,.031,[.28,A,0],face,false,false);
  for(let t of [.32,h-.19])fine.rod('tint',F(-s*pitch*.484,t,.006),F(-s*pitch*.484,t+.071,.006),.014,0x657166,6);
  const lock=s*(pitch*.49-.052),y=.11+h*.52;
  fine.box('darkMetal',...F(lock,y,.008),.052,.166,.025,A);
  fine.rod('aluminium',F(lock,y-.05,.032),F(lock,y+.047,.032),.011,0xe0e2d6,7);
  if(i!==Math.floor(doors*.5))continue;
  const Y=h-.313,at=(dx,dy,dz)=>F(dx,Y+dy,dz);
  fine.box('white',...at(0,0,.004),.159,.15,.008,A,0xe1e5dc,false,false);
  const tri=(r,d,k)=>litter.tri(at(-r,-r*.57,d),at(0,r*1.12,d),at(r,-r*.57,d),k);
  tri(.069,.009,0x242b25);tri(.054,.01,0xf1c833);
  litter.tri(at(.014,.045,.011),at(-.022,.001,.011),at(0,.003,.011),0x242b25);
  litter.tri(at(-.013,.011,.011),at(-.013,-.021,.011),at(.018,.011,.011),0x242b25);
  fine.box('tint',...at(0,-.056,.009),.095,.009,.004,A,0x425056,false,false);
 }
 for(let s of [-1,1]){
  const x=s*(w*.5+.009);
  fine.box('tint',...L(x,.01,h-.259),.021,.159,d*.65,A,0x172e28,false,false);
  for(let j=0;j<5;j++)fine.box('tint',...L(x+s*.016,.01,h-.322+.032*j),.026,.018,d*.65,A,face,false,false);
 }
}
function utilities(c){
 const {b,G,a,fine}=c;
 cabinet(c,8.572,-10.788,1.452,.898,1.716,2,0x234431,PI*.5);
 cabinet(c,12.369,-11.332,2.629,1.343,1.951,3,0x214239);
 cabinet(c,12.218,-13.228,1.868,.847,1.133,2,0x284b3b);
 cabinet(c,14.043,-13.23,1.383,.783,1.345,2,0x355849);
 cabinet(c,17.405,-11.807,2.891,1.084,1.853,4,0x214233);
 cabinet(c,19.634,-11.641,1.33,1.124,1.657,2,0x2c4d3c);
 let last;
 for(let [u,v] of [[10.693,-10.124],[10.693,-12.044],[10.693,-14.121],[12.856,-14.121],[15.129,-14.121],[15.129,-12.088],[15.129,-10.124]]){
  let p=G(u,v,.757);
  b.rod('aluminium',G(u,v,-.036),p,.028,0xc0cac4,8);
  fine.disk('steel',...G(u,v,.033),.067,.081,a,0xb5b5b5,8);
  if(last)b.rod('aluminium',last,p,.03,0xc5c9c3,8);
  last=p
 }
 // A flush multi-panel service cover in front of the mown grass.
 const [x,y,z]=G(15.04,-27.281),L=local(a,x,z,y+.062);
 b.box('concrete',...L(0,0,-.074),2.058,.134,1.623,a,0xbebdaf);
 for(let i=0;i<5;i++)for(let j of [-1,1]){
  let p=(i-2)*.395;
  fine.box('white',...L(p,j*.39,-.012),.387,.028,.771,a,i%2?0xbebfb4:0xc9c9bf,false,false);
  for(let t of [.14,.632])fine.disk('darkMetal',...L(p,j*t,.005),.019,.006,a,0x747975,7,false);
  for(let t of [-1,1])fine.box('white',...L(p+t*.126,j*.39,.005),.009,.005,.637,a,0xa1a19a,false,false)
 }
 const F=(h)=>G(17.02,-20.038,h);
 b.disk('cement',...F(-.03),.421,.122,a,0xffffff,18);
 fine.disk('steel',...F(.035),.342,.015,a,0xd3d1c8,18,false);
 fine.disk('tint',...F(.044),.304,.012,a,0xb4b5aa,18,false);
 for(let s of [-1,1])fine.box('darkMetal',...G(17.02+s*.199,-20.038,.053),.057,.009,.023,a,0x767c7c,false,false)
}

// Keep the site's existing tree types and heights. Pull each trunk just far
// enough back to put all three anchors on the grass, clear of the road signs.
function supports(c){
 const {x,z,a,G,b,fine}=c;
 for(let tree of D.g.trees){
  if(Math.abs(tree[0]-x)>35||Math.abs(tree[1]-z)>10)continue;
  let [u,v]=relative(x,z,a,tree[0],tree[1]);
  if(Math.abs(u-6.62)>.91||![-33.394,-26.087,-17.935].some(k=>Math.abs(v-k)<1.082))continue;
  const U=v>-28&&v<-24?6.502:8.042+.091*Math.sin(v),V=Math.max(-30.938,v);
  if(Math.hypot(U-u,V-v)>3)continue;
  u=U;v=V;
  if(v>-28&&v<-24)tree[3]*=.852;
  let h=tree[3]*.1,r=[.166,.21,.28,.204][tree[2]]*h;
  if(!r)continue;
  [tree[0],tree[1]]=point(x,z,a,u,v);
  const [X,Y,Z]=G(u,v),L=local(a,X,Z,Y),top=h*2.05+.155;
  fine.disk('white',...L(0,0,.508),r*1.093,1.081,a,0x8f8c7c,12,true,.752);
  for(let t of [-.063,0,.059])fine.disk('tint',...L(0,0,top+t),r*1.291,.042,a,t?0x4e493a:0x7b7869,10);
  for(let k=0;k<3;k++){
   let p=.12+v*.015+TAU*k/3,du=Math.cos(p),dv=Math.sin(p);
   const l=1.452+.134*Math.sin(k+v),P=G(u+l*du,v+l*dv,-.038);
   b.rod('tint',P,L(du*r,dv*r,top+.138),.025,0x9d9d8c,7);
   fine.rod('steel',L(du*r,dv*r,top-.1),L(du*r,dv*r,top+.112),.035,0x847f69,6);
   fine.contact(P[0],P[1]+.047,P[2],.48,.43,a)
  }
  shadow(c,u,v,2.041,1.78,.018)
 }
}

// Clumps of long, pale, bent leaves turn the corner between the transformer
// bank and the road. Shorter and much sparser shoots break up the lawn.
function grass(c){
 const {G,random:r,litter}=c;
 function tuft(u,v,h,long){
  const [x,y,z]=G(u,v,-.012),phase=r()*TAU;
  for(let i=0;i<(long?13:5);i++){
   let t=phase+i*2.39996,dx=Math.cos(t),dz=Math.sin(t);
   let rad=h*(.04+r()*.22),len=h*(.42+r()*.71),w=long?.014+r()*.014:.007+r()*.013;
   let lean=h*(.18+r()*.557),color=col(long?(i%3?0x788b5e:0x627d56):(i%3?0x889141:0x556f2d)).multiplyScalar(.531+r()*.724);
   const P=(f,s,l)=>[x+dx*(rad+lean*f*f)-dz*w*s,y+l*len,z+dz*(rad+lean*f*f)+dx*w*s];
   const tip=P(1,0,.96-.43*lean/h);
   if(long){
    let A=P(.55,-.74,.639),B=P(.55,.74,.639);
    litter.quad(P(0,-1,0),P(0,1,0),B,A,color);
    litter.tri(A,B,tip,color.multiplyScalar(1.43))
   }else litter.tri(P(0,-1,0),P(0,1,0),tip,color)
  }
 }
 for(let i=0;i<65;i++){
  const t=i/64,u=8.971+11.621*t,v=-15.211+.174*Math.cos(t*7);
  for(let j=-1;j<=1;j++)tuft(u+r()*.146,v+.317*j+.094*r(),.564+.247*r(),true)
 }
 for(let i=0;i<34;i++){
  let t=i/33;
  for(let s of [-1,1])tuft(8.957+.212*s+.61*Math.sin(t*2.396),-15.21-5.843*t,.501+.214*r(),true)
 }
 for(let i=0;i<870;i++){
  let u=6.797+14*r(),v=-15.913-r()*15.857;
  if(Math.abs(u-15.04)<1.103&&Math.abs(v+27.281)<.855||Math.hypot(u-17.02,v+20.038)<.487)continue;
  let patch=.5+.25*Math.sin(1.746*u+.387*v)+.25*Math.cos(.852*u+1.332*v);
  tuft(u,v,.046+.088*r()*patch,false)
 }
}

// At the north pavement the photo shows a continuous irregular dark hedge,
// pale stones along its base, and taller crowns behind it. Use the landscape
// renderer for the layers that remain visible at long range.
function northEdge(c){
 const {G,a,b,fine,green,litter,random:r}=c;
 const sprays=new Soup();
 const tree=(u,v,t,h,w)=>{
  const [x,,z]=G(u,v);
  (D.extraTrees??=[]).push([x,z,t,h,w])
 };
 for(let [u,v,t,h] of [[-13.979,-6.69,1,8.432],[-12.481,-13.391,0,9.428],[-15.92,-17.644,2,11.562],[-12.733,-21.478,1,8.768],[-16.2,-26.234,0,11.476],[-13.38,-30.64,1,10.271],[-12.48,-36.009,2,8.976]])tree(u,v,t,h,1.08);
 for(let i=0;i<17;i++){
  const v=-3.943-i*2.081,h=3.098+.521*Math.sin(v*.696)+r()*.71;
  tree(-10.29-.119*r(),v,5,h,.983);
  b.box('white',...G(-9.939,v,.627),1.376,1.262,2.096,a,0x25391c,true,false);
  shadow(c,-9.427,v,3.16,2.55,.018)
 }
 for(let i=0;i<38;i++){
  let v=-3.27-.923*i,h=1.312+r()*1.016+.313*Math.sin(.624*v);
  let u=-9.092+.173*Math.cos(v*1.469),ru=.728+.317*r(),rv=.668+.361*r();
  // Interleaved twig sprays wrap round the lower face, where the
  // main tree renderer leaves a gap beneath its broadleaf crowns.
  const centre=V(...G(u-.273,v,h*.409));
  for(let j=0;j<64;j++){
   const t=(r()-.5)*2.574,ph=(r()-.47)*2.607;
   const U=u+ru*Math.cos(ph)*Math.cos(t),W=v+rv*Math.cos(ph)*Math.sin(t);
   const Y=.097+h*(.51+.455*Math.sin(ph)),size=.57+.368*r();
   const tip=V(...G(U,W,Y)),base=V(...G(u-.269,v+(r()-.5)*.795,Math.max(.052,Y+size*(.12-.76*Math.sin(ph)))));
   const color=col(0x96bd98).multiplyScalar(.453+.392*r()+Math.sin(ph)*.174);
   crownCard(sprays,base,tip,size,(r()-.5)*PI,color,centre);
   if(j%5===0){
    const [x,y,z]=tip.toArray(),angle=r()*TAU;
    for(let s of [-1,1]){
     const dx=.081*Math.sin(angle+s*.729),dz=.081*Math.cos(angle+s*.729);
     const P=(k,w,high)=>[x+k*dx+w*dz,y+high*.072,z+k*dz-w*dx];
     green.quad(P(-.27,0,-.34),P(.45,-.352,.227),P(1.18,0,.29),P(.46,.364,.125),0x456734)
    }
    if(h>1.934&&ph>.82&&j%3===0)fine.oval('white',x,y+.04,z,.034,.022,.033,a,0xb74331,5,false)
   }
  }
 }
 fine.group.add(sprays.toMesh(leaves('oak'),false));
 for(let [u,v,w] of [[-8.279,-7.335,.43],[-8.041,-13.95,.267],[-8.218,-19.323,.486],[-8.106,-20.318,.342],[-8.056,-21.045,.38],[-8.299,-26.706,.51],[-8.362,-33.177,.476]]){
  fine.oval('white',...G(u,v,.032),w*.618,w*.421,w,a+.593*r(),0x959689,6);
  shadow(c,u,v,w*1.496,w*2.418,.015)
 }
 for(let i=0;i<187;i++){
  let [x,y,z]=G(-7.661-.743*r(),-2.49-36.273*r(),.014);
  let t=r()*TAU,dx=.063*Math.sin(t),dz=.063*Math.cos(t);
  litter.quad([x-dx,y,z-dz],[x+dz*.449,y+.009,z-dx*.449],[x+dx,y+.002,z+dz],[x-dz*.38,y+.013,z+dx*.38],i%3?0x8b703d:0xac924d)
 }
}

export function plants(c){
 utilities(c);
 supports(c);
 grass(c);
 northEdge(c)
}
