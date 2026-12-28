// Modelled against the south face of gate six and the approach to gate five,
// SUSTech April 2022 nodes 55, 632, 956, 957, 958. Dimensions are estimates.
import {D,T,H,TAU,PI,point,standard,rng,col,addBox} from '../src/base.js';
import {Soup,paintTexture,CN} from '../src/geom.js';
import {local} from '../src/streets.js';

const enamel=0xdadbd3,smoke=0x454b47;
function ironPole(c,u,v,h,hand){
 const {b,fine:f,G,a}=c,[x,y,z]=G(u,v),p=local(a,x,z,y);
 // Narrow support with two different length arms, a dome and a rain hood.
 b.disk('white',...p(0,0,h*.5-.048),.067,h+.121,a,enamel,14,true,.74);
 f.disk('steel',...p(0,0,.066),.079,.156,a,0xd1cebd,13);
 f.disk('white',...p(0,0,h+.025),.057,.052,a,0xc5c4be,13);
 addBox(...p(0,0,h*.5),.13,h,.13,a);
 const j=h*.53;
 b.box('white',...p(.179,.004,j),.279,.491,.314,a,0xb5b7b0);
 f.box('steel',...p(.179,-.152,j),.253,.458,.021,a,0xe0e2d9,false,false);
 for(let i=0;i<5;i++)f.box('tint',...p(.189,-.166,j-.121+i*.024),.162,.008,.008,a,0x545550,false,false);
 for(let i of [-1,1])f.disk('steel',...p(0,0,j+.179*i),.069,.023,a,0x979996,10,false);
 b.rod('white',p(0,0,h-.284),p(-.388*hand,.217,h-.161),.028,enamel);
 b.rod('white',p(-.388*hand,.217,h-.161),p(-.388*hand,.217,h-.272),.025,enamel);
 b.disk('white',...p(-.388*hand,.217,h-.332),.115,.135,a,enamel,15,true,.529);
 f.oval('ink',...p(-.388*hand,.217,h-.414),.087,.088,.087,a,0xbcc4c2,12);
 const z0=h*.71;
 b.rod('white',p(0,0,z0),p(-.716,.19,z0+.02),.024,enamel);
 b.rod('white',p(0,0,z0-.229),p(-.273,.083,z0+.012),.018,enamel);
 f.disk('darkMetal',...p(-.709,.19,z0+.072),.034,.126,a,smoke,8);
 f.box('steel',...p(-.707,.19,z0+.159),.134,.087,.207,[-.18,a+.51,0],0xcccec7);
 f.box('darkMetal',...p(-.761,.098,z0+.137),.086,.066,.02,[-.18,a+.51,0],0x1a2728);
 f.contact(x,y+.055,z,.69,.69,a)
}
function turf(c,u0,u1,v0,v1,height){
 const {b,G}=c,r=rng(449133),g=new Soup(),S=new Soup();
 const m=D.land?.terrain?.material?.find?.(m=>m.name==='地表 / grass')||standard('校门 · 草沿',0xf4f2dd,.971,0,{map:D.tex.meadow||D.tex.grass,side:T.DoubleSide});
 const blade=standard('校门 · 细草',0xffffff,.937,0,{side:T.DoubleSide,vertexColors:true});
 const nu=Math.ceil((u1-u0)/.31),nv=Math.ceil((v1-v0)/.31),fu=(u1-u0)/nu,fv=(v1-v0)/nv;
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
   const u=u0+i*fu,v=v0+j*fv;
   const pt=(x,z)=>G(u+x*fu,v+z*fv,height(u+x*fu,v+z*fv));
   const C=col(0xf8f7e5).multiplyScalar(1.04+.046*Math.sin(u*1.76+v*2.9));
   g.quad(pt(0,0),pt(0,1),pt(1,1),pt(1,0),C,fv/3.1,fu/3.1,v/3.1,u/3.1);
   for(let t=0;t<2;t++){
    const [x,y,z]=pt(r(),r()),d=.003+.003*r(),f=TAU*r();
    for(let k=0;k<4;k++){
     const phase=f+1.571*k,dx=Math.cos(phase),dz=Math.sin(phase);
     S.tri([x-dz*d,y-.007,z+dx*d],[x+dz*d,y-.007,z-dx*d],[x+dx*.021,y+.008+r()*.025,z+dz*.021],k%3?0xa6aa69:0xabae6f)
    }
   }
 }
 for(let i=0;i<g.p.length/3;i++){g.uv[i*2]=g.p[3*i];g.uv[i*2+1]=-g.p[3*i+2]}
 const tile=g.toMesh(m,false);
 b.group.add(tile);c.fine.group.add(S.toMesh(blade,false))
}
function spotted(c,u,v,h,radius){
 const {fine:b,G,a}=c,[x,y,z]=G(u,v);
 b.contact(x,y+.096,z,1.93*radius,1.93*radius,a);
 b.oval('tint',x,y+h*.524,z,radius*.77,h*.47,radius*.7,a,0x25391b,8,false);
 const R=rng(78611),m=new Soup();
 for(let i=0;i<391;i++){
   let t=TAU*R(),z0=R()*1.96-.71,d=Math.sqrt(Math.max(.05,1-z0*z0*.72)),U=radius*d*Math.cos(t),V=radius*d*Math.sin(t);
   let Y=h*.521+z0*h*.433+rngSeed(i)*h*.02;
   let leaf=col([0x3e5628,0x54723c,0x5e723e,0x50632c,0x71834d][i%5]).multiplyScalar(.71+z0*.31+R()*.24);
   let l=.027+.024*R();
   const q=(r,k,j)=>[x+U*(1+r)+k*l*Math.sin(t),y+Y+j*l,z+V*(1+r)-k*l*Math.cos(t)];
   m.quad(q(-.24,0,-.7),q(-.09,1,.14),q(.086,.37,.47),q(-.09,-.75,.29),leaf)
 }
 b.group.add(m.toMesh(standard('校门 · 球灌',0xffffff,.934,.018,{side:T.DoubleSide}),false))
}
function rngSeed(i){return Math.sin(.466*i)}
function decal(c){
 const {G,b}=c;
 const map=paintTexture('六号门 · 识别区',1024,264,(g,w,h)=>{
  g.strokeStyle=g.fillStyle='#e2dfd3';g.lineWidth=23;g.strokeRect(10,10,w-20,h-20);
  g.font='bold 159px '+CN;g.textAlign='center';g.textBaseline='middle';
  for(const [i,t] of [...'识别区'].entries())g.fillText(t,200+312*i,136,173)
  const r=rng(88619);
  for(let i=0;i<1790;i++)g.clearRect(r()*w,r()*h,1+r()*4,.6+r()*1.45)
 });
 const mat=standard('六号门 · 路面识别区',0xfffdf7,.845,.037,{map,alphaTest:.334,side:T.DoubleSide});
 let q=new Soup();
 const make=(i,j)=>G(2.695-2.884*i,-1.075+1.214*j,.034);
 for(let i=0;i<12;i++){
  let u=i/12,v=(i+1)/12;q.quad(make(u,0),make(v,0),make(v,1),make(u,1),0xe5e4dc,1/12,1,u,0)
 }
 b.group.add(q.toMesh(mat,false))
}
function rim(c){
 const {G,b,fine:f,a}=c;
 const [x,y,z]=G(3.974,2.99),F=local(a,x,z,y),cover=new Soup();
 const point=(d,r,h)=>F(Math.cos(d)*r,Math.sin(d)*r-.995,h);
 for(let j=0;j<24;j++){
  const A=PI*(1+j/24),B=PI*(1+(j+1)/24);
  cover.tri(F(0,-.96,.115),point(B,.873,.115),point(A,.873,.115),0xb7b3a9);
  cover.quad(point(A,.871,-.125),point(A,.873,.115),point(B,.873,.115),point(B,.871,-.125),j%5?0x9d9686:0x918a83);
  const q=(t,r)=>G(3.974+Math.cos(t)*r,1.995+Math.sin(t)*r,.026);
  c.paint.quad(q(A,1.016),q(A,1.117),q(B,1.117),q(B,1.016),0xe0b358)
 }
 b.box('white',...F(0,.379,.047),1.747,.134,2.752,a,0xbbb6aa);
 b.box('white',...F(0,.379,-.041),1.747,.149,2.742,a,0x9d9686);
 b.group.add(cover.toMesh(standard('六号门 · 岗亭基石',0xffffff,.927,.042,{side:T.DoubleSide}),true));
 for(const sign of [-1,1]){
  const u=3.974+1.064*sign;
  c.paint.quad(G(u-.049,1.989,.027),G(u-.049,4.223,.027),G(u+.049,4.223,.027),G(u+.049,1.989,.027),0xd9b355)
 }
 const P=G(4.603,1.209,.005),B=local(a,...[P[0],P[2],P[1]]);
 b.disk('tint',...B(0,0,.327),.059,.651,a,0x28282a,15);
 for(let j=0;j<5;j++)f.disk('white',...B(0,0,.094+j*.115),.06,.057,[.31,a,.22],0xdbb238,15,false);
 b.disk('darkMetal',...B(0,0,.659),.061,.03,a,smoke,14);
 b.contact(...B(0,0,.033),.417,.417,a);
 D.colliders.push({center:B(0,0,.327),cylinder:[.651,.06]})
}
// A short run of portable crowd rail is parked along the wall. The pedestrian
// lane remains continuous and the hinges follow the common door solver.
export function southernApron(c){
 const {G,b,a,fine:f}=c;
 rim(c);decal(c);
 ironPole(c,7.175,2.188,4.424,1);
 ironPole(c,-6.098,.069,3.82,-1);
 spotted(c,7.751,2.954,1.114,.544);
 const A=G(6.526,3.066),Q=local(a,A[0],A[2],A[1]);
 for(let j=-1;j<2;j++){
  let u=.048*j;
  for(const z of [-.735,.735])b.rod('steel',Q(u,z,.114),Q(u,z,.947),.017,0xa59b74);
  for(const h of [.122,.348,.941])b.rod('steel',Q(u,-.747,h),Q(u,.746,h),.018,0x9c9160);
  for(let i=0;i<9;i++)f.rod('steel',Q(u,-.623+i*.151,.129),Q(u,-.623+i*.151,.944),.01,0x8e8558,6)
 }
 b.box('tint',...Q(-.064,0,.632),.028,.238,.573,a,0x29433b);
 addBox(...Q(0,0,.495),.163,.917,1.476,a);
 const m=G(-5.64,.584),W=local(a,m[0],m[2],m[1]);
 f.box('tint',...W(-.032,-.457,.476),.186,.73,.101,a,0x343c34);
 f.box('tint',...W(-.032,-.514,.478),.177,.661,.02,a,0x399497,false,false);
 for(let i=0;i<4;i++)f.box('tint',...W(-.032,-.531,.384+i*.041),.134,.008,.01,a,0xebeae3,false,false);
 // Hedge at the outside edge of the two-lane avenue.
 const row=rng(456071);
 for(let j=0;j<37;j++){
   const x=-15.47+.774*j,v=20.86+(x<0?.236:.427)*x;
   if(x>11.86)continue;
   b.oval('tint',...G(x,v,.541),.547,.31+.096*row(),.663,a,j%2?0x718035:0x515e26,8,false)
 }
 // Secondary stem beside the root flare in the overlapping 55 and 632 views.
 const grow=(u,v,t,h,w)=>{
    const [x,y,z]=G(u,v);(D.extraTrees??=[]).push([x,z,t,h,w]);return [x,y,z]
 };
 const trunk=grow(8.698,3.368,0,7.897,.862),L=local(a,trunk[0],trunk[2],trunk[1]);
 for(let j=0;j<15;j++){
  const q=TAU*j/15,dx=Math.cos(q),dz=Math.sin(q),scale=.863+.324*row();
  const end=[L(.376*dx*scale,.362*dz*scale,-.052),L(.171*dx,.174*dz,.233),L(.112*dx-.05,.146*dz,.756),L(.043*dx,.068*dz,1.145)];
  for(let k=0;k<3;k++)f.rod('timber',end[k],end[k+1],.039*scale*(1-k*.16),0x977e6a,7,.761,false)
 }
 f.box('tint',...L(.016,-.177,.938),.168,.112,.015,a+.21,0x457761,false,false);
 for(let x of [-.039,.035])f.box('white',...L(x,-.188,.943),.061,.029,.013,a+.21,0xe6e6db,false,false);
 f.contact(...L(0,0,.126),1.401,1.167,a);
 for(let [u,v,h]of [[-14.28,17.644,6.42],[-9.34,19.172,7.65],[-3.88,20.169,6.78],[2.4,22.14,8.312],[7.372,24.031,7.461]])grow(u,v,2,h,1.061);
 turf(c,6.754,10.257,1.622,4.377,(u,v)=>Math.max(.023,.041+.023*(v-1.622)))
}
export function northernLawn(c){
 ironPole(c,8.098,-35.074,3.412,-1);
 ironPole(c,5.074,-31.11,3.924,1);
 turf(c,4.127,12.079,-35.756,-28.482,(u,v)=>.037+.071*Math.min(1,Math.max(0,Math.max((6.117-u)*1.26,(-v-32.8)*1.69))));
 const {G,b}=c;
 for(let j=0;j<14;j++)b.beam('white',G(4.126,-35.256+j*.394,.043),G(4.126,-34.869+j*.394,.043),.08,.087,0xbab7aa,false)
}
