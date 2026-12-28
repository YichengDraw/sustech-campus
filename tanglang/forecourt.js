// Hand-laid approach to the glass portals. The colour bands and trellises
// follow the entry photos; grades come from the stitched street surface.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {at,p3,mix,seedRand} from '../center/kit.js';

function pavers(c,w,h){
 const r=seedRand(712);
 const swatches=['#ad9e84','#b3ad9e','#b9b3a2','#c1b6a1','#c7b9a2','#bcb9af','#978979','#d6c4a6','#b7a894','#c5c2b9','#a9a290','#beb9ac'];
 c.fillStyle='#786e64';c.fillRect(0,0,w,h);
 for(let j=0;j<32;j++){
  const step=j%11===0?2:1;
  for(let i=-1;i<11;i++){
   const x=w*(i*.1-(j%2)*.05),y=h*j/32;
   c.fillStyle=swatches[Math.floor(r()*swatches.length)];c.fillRect(x+1.052,y+.876,w*.1-1.817,h/32-1.479);
   c.fillStyle='#ffffff22';c.fillRect(x+1.11,y+.94,w*.1-2.454,1.166);
   c.fillStyle='#332a2317';c.fillRect(x+1.02,y+h/32-2.231,w*.1-2,1.341);
  }
 }
 const layer=c.getImageData(0,0,w,h),a=layer.data;
 for(let j=0;j<a.length;j+=4){
  const q=(r()-.5)*27+(r()-.5)*11;
  a[j]+=q;a[j+1]+=q;a[j+2]+=q;
 }
 c.putImageData(layer,0,0);
}
const shadow=0x606b65,stone=0xb9b6af;
function inset(f,x,z,y,r=.38){
 const {k}=f,p=f.p(x,z);
 k.cyl(p,y+.008,r,.013,0x7d7662,'iMetal',false,false,'disc');
 k.cyl(p,y+.019,r*.93,.012,0x3f4949,'iMetal',false,false,'disc');
 k.cyl(p,y+.027,r*.879,.009,0x656057,'iMetal',false,false,'disc');
 for(let i=-4;i<=4;i++){
  const u=i*r*.164,vz=Math.sqrt(Math.max(0,(r*.841)**2-u*u));
  f.ctr(x+u,y+.035,z,.011,.012,vz*1.91,0x454440,'iMetal');
  f.ctr(x,y+.035,z+u,vz*1.91,.012,.009,0x454440,'iMetal');
 }
}
function display(f,u,v,y,s=1){
 const side=s===1,title=side?'园 区 书 吧':'咖 啡 ・ 简 餐';
 for(let i of [-1,1]){
  f.beam(u+i*.323,y,v+.104,u+i*.24,y+1.213,v,.026,0xd6bd91,'iWood');
  f.beam(u+i*.317,y,v-.418,u+i*.24,y+1.043,v,.022,0xb49776,'iWood');
 }
 f.ctr(u,y+.686,v+.038,.713,.881,.053,0xc6ae83,'iWood',0,true,true);
 f.ctr(u,y+.688,v+.071,.686,.839,.03,side?0x713b2b:0x9c4930,'iIvory');
 f.sign(u-.271,v+.091,u+.271,v+.091,y+1.003,.087,title,'#fff0d8','',32);
 f.sign(u-.234,v+.096,u+.234,v+.096,y+.91,.038,side?'READING ROOM':'IPARK CAFE','#e5cdb0','',33);
 for(let j=0;j<3;j++)f.ctr(u,y+.416+j*.049,v+.088,.257+.073*j,.014,.009,0xf1d2b4,'iIvory');
 if(side){
  f.ctr(u,y+.716,v+.114,.25,.27,.032,0xe7c598,'iIvory',.028);
  f.ctr(u-.073,y+.716,v+.139,.027,.265,.014,0x8b5331,'iIvory');
 }else{
  f.ctr(u,y+.685,v+.14,.187,.176,.08,0xf7e6cf,'iIvory');
  f.beam(u+.086,y+.648,v+.146,u+.158,y+.687,v+.146,.013,0xf5e5ca,'iIvory');
  f.beam(u+.156,y+.687,v+.146,u+.083,y+.735,v+.146,.013,0xf5e5ca,'iIvory');
  f.ctr(u,y+.58,v+.093,.334,.016,.017,0xe9d4ae,'iIvory');
 }
 f.k.shadow(f.p(u,v+.11),y,1.117,.811,f.a);
}
function tree(f,x,z,h,i){
 const p=f.p(x,z),{k}=f,t=k.H(...p)-k.ground+.04;
 const q=.755;
 f.deck(x-q,z-q,x+q,z+q,t+.044,0x625645,'iMatte',.095,[],{cast:false,collision:false});
 for(const a of [-1,1]){
  f.ctr(x,t+.062,z+q*a,q*2+.073,.089,.077,stone,'iIvory');
  f.ctr(x+q*a,t+.062,z,.077,.089,q*2-.04,stone,'iIvory');
 }
 k.extraTrees.push([...p,i,h,.91,t+k.ground-.079,true]);
}
export function forecourt(city,o){
 const {f,a3,x}=o,{k}=f;
 city.zone(o.id+' · 铺装',f.origin,151);
 k.mm.iApproach??=new T.MeshStandardMaterial({roughness:.763,metalness:.023,side:T.DoubleSide,map:texture(1024,1024,pavers)});
 const al=a3?-13.217:-13.984,bt=a3?13.323:14.11,b=a3?10.277:7.617;
 const cover=(x,z)=>{
   const p=f.p(x,z),v=f.k.H(...p)-k.ground;
   return p3(p,v+.037);
 };
 const low=(x,z)=>k.H(...f.p(x,z))-k.ground+.037;
 const start=-.061,w=bt-al;
 const strip=o.approach;
 if(strip){
  const {x,z0,z1,jamb,low}=strip;
  for(let i=0;i<8;i++){
   const a=x+(i/4-1)*jamb,c=a+jamb/4;
   const q=[[a,z0],[a,z1],[c,z1],[c,z0]];
   k.face(q.map(([u,v])=>{const p=f.p(u,v);return p3(p,low(...p)+.004);}),
     0xf3f0e8,'iApproach',q.map(([u,v])=>[u*.372,v*.372]));
  }
 }
 const n=24,m=10;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=mix(al,bt,i/n),U=mix(al,bt,(i+1)/n),v=mix(start,b,j/m),V=mix(start,b,(j+1)/m);
  const points=[[u,v],[u,V],[U,V],[U,v]];
  const col=i===0||i===n-1||j===m-1?0xb9b9b1:0xebe9e5;
  k.face(points.map(([x,z])=>cover(x,z)),col,'iApproach',points.map(([x,z])=>[x*.372,z*.372]));
 }
 for(const i of [-1,1])for(let j=0;j<n;j++){
  const a=mix(al,bt,j/n),c=mix(al,bt,(j+1)/n);
  const v=i===1?b-.932:.474;
  f.wall(a,v,c,v,low((a+c)*.5,v)-.01,low((a+c)*.5,v)+.009,.062,shadow,'iMetal',false,false);
 }
 for(const [j,u]of [[1,al+2.661],[2,bt-2.662]]){
  const z=b-1.892;
  tree(f,u,z,7.89+j*.58,j-1);
 }
 if(a3){
  tree(f,-8.319,3.731,6.58,1);tree(f,7.685,3.85,6.97,0);
  inset(f,-.096,4.213,low(-.096,4.213),.316);
  display(f,-5.496,.719,low(-5.496,.719),1);
  display(f,-6.336,.694,low(-6.336,.694),-1);
 }
 for(let i=0;i<(a3?2:1);i++){
  const u=a3?5.571+i*.796:11.11,v=a3?1.375:1.85,p=f.p(u,v);
  k.bikeBays.push({x:p[0],z:p[1],a:f.a-.147+.219*i,y:k.H(...p)+.041,t:i});
 }
}
