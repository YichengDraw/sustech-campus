import {deck} from './terrace.js';
// Modelled from the two aerial views, section 2A-1-1 and the library's
// courtyard-facing photograph. All levels are relative to the public plaza.
import * as T from 'three';
import {edgeLoop,distance,at,p3,yaw,seedRand,PI,shift,contains} from './kit.js';
import {skyVoid,upper} from './plan.js';
import beds from './deckRows.json';
const frame=0x9fa8a7,paint=0xf0efe9,cap=0xd2d3ce;
function curb(k,a,b,roof,drop,rise,color,mat='alum'){
 k.panel(a,b,roof(...a)+drop,roof(...b)+drop,roof(...a)+rise,roof(...b)+rise,color,mat);
}
function stringer(k,a,b,height,dy,r,c){
 k.rod(p3(a,height(...a)+dy),p3(b,height(...b)+dy),r,c);
}
export function lantern(k,roof){
 const height=(x,z)=>roof(x,z)+1.624;
 k.slab(skyVoid,height,.186,0xd2d7d8,'roof',[],{cast:true,collision:true,edge:0xcdd3d4,under:0xe3e5df});
 edgeLoop(skyVoid,(a,b,i)=>{
  const n=Math.round(distance(a,b)/1.469),ang=yaw(a,b),rise=i===0||i===2;
  curb(k,a,b,roof,-.284,.236,paint);
  curb(k,a,b,roof,1.253,1.532,cap);
  stringer(k,a,b,roof,.211,.037,cap);stringer(k,a,b,roof,1.283,.051,cap);
  for(let j=0;j<n;j++){
   const u=at(a,b,j/n),v=at(a,b,(j+1)/n);
   const p=at(u,v,.5);
   const wall=rise||(i===1&&j===0)||(i===1&&j===n-1);
   if(wall)k.wall(u,v,roof(...p)+.131,1.283,.122,cap,'alum',true);
   else{
    curb(k,u,v,roof,.229,1.281,0x91a4ae,'towerGlass');
    k.rod(p3(u,roof(...u)+.233),p3(u,roof(...u)+1.265),.034,0x385051);
   }
   k.solidBox(p,roof(...p)+.722,distance(u,v),1.799,.098,ang);
  }
 });
 for(let z=-38.56;z<-21.97;z+=1.259){
  const x=z<-36?-192.53:z<-30?-193.09+.143*(z+36):-192.3+.624*(z+30);
  const a=[x,z],b=[-183.12,z];
  stringer(k,a,b,roof,1.639,.019,0xe5e8e8);
  k.wall(a,b,roof(...a)+1.21,.24,.083,0xd8d4ce,'alum');
 }
}
function sedum(){
 if(typeof document==='undefined')return null;
 const e=document.createElement('canvas'),N=512;
 e.width=e.height=N;
 const c=e.getContext('2d'),rand=seedRand(7845);
 c.fillStyle='#676440';c.fillRect(0,0,N,N);
 const colors=['#737842','#787a47','#9b8755','#5f6f33','#969750','#b2a767','#6e7434'];
 for(const [r,n]of [[55,260],[15,1620],[4,7401],[1.66,27300]]){
  c.globalAlpha=r>12?.437:.38;
  for(let i=0;i<n;i++){
   const x=rand()*N,y=rand()*N,a=r*rand(),b=(.232+.7*rand())*a;
   c.fillStyle=colors[Math.floor(rand()*colors.length)];
   const angle=rand()*PI;
   for(let u of [x,...(x<r?[x+N]:x>N-r?[x-N]:[])])for(let v of [y,...(y<r?[y+N]:y>N-r?[y-N]:[])]){
    c.beginPath();c.ellipse(u,v,a,b,angle,0,PI*2);c.fill();
   }
  }
 }
 const tex=new T.CanvasTexture(e);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4;tex.colorSpace=T.SRGBColorSpace;
 return tex;
}
function walkway(k){
 k.mm.sedum=new T.MeshStandardMaterial({map:sedum(),roughness:.94,side:T.DoubleSide});
 deck(k,beds);
}
function tray(k,a,b,roof,col,depth=.11,height=.092){
 const n=distance(a,b),g=yaw(a,b);
 const dy=roof(...b)-roof(...a);
 const q=new T.Quaternion().setFromEuler(new T.Euler(0,g,Math.atan2(dy,n),'YXZ'));
 k.box(at(a,b,.5),roof(...at(a,b,.5))+.077,Math.hypot(n,dy),height,depth,col,'alum',q,true);
}
export function services(k,roof){
 // The white cross-frame on the service wing encloses four terracotta panels.
 const c=[-264.57,-.862],angle=1.158;
 const p=(u,v)=>shift(c,angle,u,v);
 for(let u of [-2.811,2.811])for(let v of [-3.54,3.54]){
  const ps=[p(u-2.655,v-3.356),p(u+2.655,v-3.356),p(u+2.655,v+3.356),p(u-2.655,v+3.356)];
  k.slab(ps,(x,z)=>roof(x,z)+.693,.397,0xa15d45,'clay',[],{edge:paint,side:'alum',under:0x9b9b8d});
 }
 const top=(x,z)=>roof(x,z)+.738;
 for(let u of [-5.71,0,5.71])tray(k,p(u,-7.22),p(u,7.22),top,paint,.318,.233);
 for(let v of [-7.08,0,7.08])tray(k,p(-5.88,v),p(5.88,v),top,paint,.337,.24);
 for(let v of [-6.96,6.96])k.box(p(-5.76,v),roof(...p(-5.76,v))+.717,.811,1.323,.763,paint,'alum',angle,true,true);
 const poly=upper.west;
 edgeLoop(poly,(a,b)=>{
  const A=at(a,b,0,-.324),B=at(a,b,1,-.324);
  tray(k,A,B,roof,0xdee0db,.22,.155);
 });
}
function collector(k,x,z,n){
 // Dark banks and their continuous rails, sized from the south roof photograph.
 const span=1.742*n,length=2.02,ang=-.256;
 const rot=new T.Quaternion().setFromEuler(new T.Euler(ang,0,0));
 for(let j=0;j<n;j++){
  const u=x+1.742*(j+.5);
  k.box([u,z],10.787,1.731,.069,length,0xaaaead,'alum',rot,true);
  k.box([u,z+.012],10.822,1.649,.037,1.944,0x263744,'roofSheet',rot);
  for(let r of [-1,0,1]){
   const t=.483*r;
   k.box([u,z+.018+t],10.846+.252*t,1.65,.007,.012,0x7b868b,'alum',rot);
  }
  if(j%2===0)for(let v of [1,-1])k.box([u,z+v*.743],10.358+.118*v,.092,.776+.238*v,.069,0x979e9b,'alum');
 }
 for(let t of [-1,1])k.box([x+span/2,z+t*.946],10.78+.245*t,span+.041,.133,.065,frame,'alum');
 k.solidBox([x+span/2,z],10.501,span,1.00,1.951,0);
}
export function utilities(k,machine,roof){
 k.mm.roofSheet=new T.MeshStandardMaterial({roughness:.177,metalness:.35,envMapIntensity:1.17,side:T.DoubleSide});
 walkway(k);
 // Equipment stacks kept behind the central roof line.
 for(let j=0;j<4;j++)collector(k,-244.429,25.963+j*3.182,j<2?23:19);
 for(let t of [-1,1])for(let i=0;i<3;i++){
  const p=[t<0?-241.756+i*2.72:-205.137+i*2.41,t<0?39.893:35.912];
  machine(k,p,10.234,2.14,1.7,1.451);
  k.box(p,10.107,2.37,.184,1.914,0x90968f,'stone',0,false,true);
  k.solidBox(p,10.943,2.16,1.41,1.705,0);
 }
 for(let j=0;j<3;j++){
  k.wall([-242.114,37.853+j*.222],[-202.336,37.853+j*.222],10.189,.171,.143,0xb3b6aa,'alum');
 }
 k.box([-223.527,43.748],11.31,7.893,2.638,4.363,0xc5c8bd,'stone',0,true,true);
 k.box([-223.527,44.077],12.696,8.421,.218,5.107,0xe1e3dc,'alum');
 k.wall([-225.599,46.06],[-222.214,46.06],10.001,2.271,.122,0x606b6e,'steel');
 for(let j=0;j<5;j++){
  const p=[-234.23+5.816*j,58.78-Math.abs(2-j)*1.721];
  k.cyl(p,10.312,1.861,.542,0x8c979b,'alum',true,true);
  k.cyl(p,10.635,1.947,.109,0xbec9ca,'alum',true);
  k.cyl(p,10.691,1.792,.026,0xb7ccce,'roofSheet');
  for(let i=0;i<12;i++){
   const a=i*PI/6;
   k.rod([p[0],10.83,p[1]],[p[0]+1.841*Math.cos(a),10.708,p[1]+1.841*Math.sin(a)],.023,0xdbdfdc);
  }
 }
 // Air return, service risers and expansion joints on the library roof.
 for(const [p,w,d,h]of [[[-165.027,-30.41],2.454,12.529,1.773],[[-169.114,-58.902],1.371,2.446,.991],[[-184.7,-50.06],1.118,1.05,.849]]){
  k.box(p,roof(...p)+h*.47,w,h,d,0xe2e4df,'alum',0,true,true);
  k.box(p,roof(...p)+h*.99,w+.215,.173,d+.179,0xd7ddd8,'alum');
  for(let j=0;j<4;j++)k.box([p[0]+w*.503,p[1]],roof(...p)+.424+j*.151,.053,.096,Math.min(d-.33,2.237),0x66726f,'steel');
 }
 for(const [a,b]of [[[-193.22,-53.658],[-163.54,-53.686]],[[-187.601,-21.03],[-163.374,-21.041]],[[-179.453,-9.82],[-163.108,-9.821]]])tray(k,a,b,roof,0xb4b6ae,.313,.148);
}
