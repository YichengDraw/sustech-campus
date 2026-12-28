// Pool training corner. Geometry from the student swimming club's
// "水上排球" photograph and the 23 July 2019 plan. Coordinates measured in
// metres in the pool frame. The old image only fixes the visible faces.
import {restKit,kickboardFinish,sideChairs} from './linen.js';
import {T,D,PI,TAU,standard,addSeat,addBox} from '../src/base.js';

import {galleryTrim} from './arcade.js';

const galv=0xc7ccc7;
export function clubCorner(k,f,level,clock){
 const {b,trim}=k,{l:P,a}=f;
 kickboardFinish(D.pool.equipment?.[1]);
 const slab=(u,v,h,w,d,t,c,solid=true,m='white',cast=true)=>
  b.box(m,...P(u,v,h),w,t,d,a,c,solid,cast);
 const face=(u,v,h,w,d,t,c,m='tint',cast=false)=>
  trim.box(m,...P(u,v,h),w,t,d,a,c,false,cast);
 const rod=(A,B,r,c=galv,m='steel',n=8,cast=false)=>
  trim.rod(m,P(...A),P(...B),r,c,n,1,cast);
 // Guard chair with welded, splayed ladder legs and a curved seat.
 function perch(u,v,turn,ring=false){
  const angle=a+turn,C=Math.cos(turn),S=Math.sin(turn);
  const p=(x,z,h)=>P(u+C*x+S*z,v+C*z-S*x,h+level);
  const bar=(q,w,r=.017,c=galv)=>trim.rod('steel',p(...q),p(...w),r,c,8,1,false);
  const pl=(x,z,h,w,d,t,c,m='tint')=>trim.box(m,...p(x,z,h),w,t,d,angle,c,false,true);
  for(const s of [-1,1]){
   for(const j of [-1,1]){
    bar([s*.527,j*.57,.04],[s*.297,j*.243,1.821],.022);
    pl(s*.527,j*.57,.032,.067,.068,.064,0x494542,'tint');
    bar([s*.297,j*.243,1.819],[s*.297,j*.235,2.04],.017);
   }
   bar([s*.297,-.248,2.039],[s*.297,.235,2.039]);
   bar([s*.513,.546,.136],[s*.513,-.546,.136]);
   bar([s*.422,.435,.797],[s*.422,-.435,.797]);
   bar([s*.329,.309,1.482],[s*.329,-.309,1.482]);
   bar([s*.411,-.405,.881],[-s*.298,-.244,1.795],.013)
  }
  for(let i=0;i<6;i++){
    const t=.222+.247*i;
    pl(0,.57-.182*t,t,.999-.245*t,.09,.027,0xb7c0bd,'steel');
    if(i===5)pl(0,.394,t+.009,.718,.329,.026,0x929c9b,'aluminium')
  }
  pl(0,-.034,1.792,.593,.497,.065,0xb8bfbc,'aluminium');
  pl(0,-.023,1.855,.541,.419,.064,0x28b5cb);
  for(let i=-4;i<=4;i++){
    const d=i*.060,z=-.221+.037*i*i/16;
    pl(d,z,2.081,.062,.049,.456-.005*i*i,0x26adc3)
  }
  addBox(...p(0,0,.487),.971,.967,1.013,angle);
  addBox(...p(0,0,1.449),.764,.961,.746,angle);
  if(!ring)return;
  const cord=(i,R=.331,forward=.05)=>{const t=i/32*TAU;return [R*Math.cos(t)-.052,.477+forward,1.189+R*Math.sin(t)]};
  for(let i=0;i<32;i++){
    const c=i%8<2?0xfce6b9:0xf27f1e;
    bar(cord(i),cord(i+1),.059,c);
    bar(cord(i,.409),cord(i+1,.409),.006,0xf0dab9);
    if(i%8===1)bar(cord(i,.409),cord(i,.262,.094),.008,0xffefcf);
  }
  bar([.301,.598,.196],[.409,.116,3.732],.013,0xb3babd);
 }
 perch(-27.946,3.715,PI*.5,true);
 perch(-12.711,-14.678,0);
 // Seven blue plastic side chairs. Keep a clear strip between the seats,
 // the pool gutter and the two entries to the arcade.
 const side=sideChairs(trim.group);
 function chairAt(u,v,yaw=0,dressed=false){
   const C=Math.cos(yaw),S=Math.sin(yaw),p=(x,z,h)=>P(u+C*x+S*z,v+C*z-S*x,level+h);
   side(p,a+yaw);
   addBox(...p(0,0,.216),.483,.436,.45,a+yaw);
   addBox(...p(0,-.214,.662),.439,.419,.047,a+yaw);
   if(dressed)restKit(trim.group,p,a+yaw);
   addSeat(...p(0,.021,.469),PI-a-yaw,'池边休息椅')
 }
 for(let j=0;j<7;j++)chairAt(-24.751+.573*j,-14.936+(j===2?.105:j===6?.181:.015),[.17,.09,.09,-.087,-.019,.022,-.196][j],j===4);
 for(let j=0;j<3;j++)chairAt(-11.376+.548*j,-14.814,.043);
 // The north pool wall has a long horizontal slot cut into its blue
 // finish. The perimeter behind it keeps the basketball court exits.
 const U=-36.791,low=-15.667,high=13.407,blue=0x7991a0;
 const poolFace=galleryTrim();
 slab(U,(low+high)*.5,4.65,.244,high-low,9.34,blue,true,poolFace);
 const slot=(v,V)=>{
   let z=.5*(v+V);
   face(U+.129,z,4.494,.031,V-v,.846,0x222d30);
   face(U+.151,z,4.505,.033,V-v-.105,.754,0x9dafb3,'tintedGlass');
   face(U+.175,z,4.078,.142,V-v+.06,.052,0x636d72);
   for(let d=v+.032;d<V;d+=1.24)face(U+.183,d,4.474,.052,.049,.807,0x394446,'aluminium');
 };
 slot(-13.216,-6.803);slot(-5.731,.853);slot(2.411,9.215);
 for(let z=-13.087;z<12.74;z+=3.743)face(U+.124,z,4.51,.014,.022,8.62,0x667880);
 for(let z of [-4.712,6.945]){
    face(U+.143,z,1.031,.111,1.066,2.14,0x394148);
    for(let i=0;i<19;i++)face(U+.205,z,1.189+.031*i,.051,.889,.018,0x252d32)
 }
 // A sheltered opening at the pool end leads into the existing changing
 // wing. The remaining entry to the lobby stays open at its south end.
 const V=-15.707,stone=0x9c987d;
 function bay(u,U,bottom,top,depth=.201,v=V,c=stone){
   slab((u+U)*.5,v,(bottom+top)*.5,U-u,depth,top-bottom,c,true,poolFace);
 }
 // The pool end turns the corner against the wall of the sports hall.
 // Carry the eave back to the existing solar wing without moving its roof.
 bay(-36.909,-31.683,.002,6.316,.179,V,0x6f8490);
 bay(-31.681,-19.472,.002,5.944);
 bay(-36.9,-10.066,5.852,6.164,2.196,-14.585,0x9f947b);
 bay(-36.9,-10.066,5.561,6.547,.137,-13.523,0xbfb18e);
 bay(-36.9,-10.066,6.547,6.619,.178,-13.523,0xaaa591);
 for(let j=0;j<7;j++){
  const u=-35.668+4.022*j;
  face(u,-14.586,5.728,.263,2.086,.295,0x99917d,'white',true);
  face(u,-13.453,6.059,.017,.007,.974,0x9b8866);
  face(u+.011,-13.451,6.059,.008,.007,.974,0xd2c39a)
 }
 face(-23.483,-13.504,5.548,26.834,.045,.027,0x797054,'aluminium');
 bay(-19.472,-13.834,4.107,5.944);
 bay(-13.834,-10.066,.002,5.944);
 // Painted overhead beam and two recessed leaves. The clear part of
 // the portal is kept open between the jambs, not replaced by a texture.
 for(let u of [-19.447,-13.866])bay(u-.082,u+.082,.002,4.127,2.013,V-.925,0x88806f);
 bay(-19.42,-13.873,4.058,4.209,1.95,V-.942,0x89816d);
 for(let u of [-18.796,-14.505]) {
   bay(u-.544,u+.544,.004,3.189,.157,V-1.855,0x7c7462);
   face(u,V-1.767,1.274,1.018,.066,2.539,0x43473e);
   face(u,V-1.732,1.873,.417,.013,.208,0xbac0b4)
 }
 bay(-30.576,-22.159,2.399,3.217,.062,V+.134,0x393c37);
 face(-26.349,V+.186,2.809,8.279,.068,.701,0x9c9f8d,'tintedGlass');
 for(let i=0;i<=7;i++)face(-30.446+1.164*i,V+.232,2.817,.044,.04,.811,0x494f45,'aluminium');
 for(let z of [2.387,3.233])face(-26.391,V+.215,z,8.431,.179,.048,0x9b9781,'aluminium');
 face(-21.098,V+.129,2.659,1.977,.141,.461,0x52b6b4);
 // The photograph resolves the turquoise sign but not its lettering.
 // Give the installation a conventional poolside notice.
 const plate=P(-21.098,V+.205,2.659);
 k.panel('泳池边请勿奔跑','',[plate[0],plate[2]],plate[1]-k.ground,1.881,.382,a,{pixels:512,tracking:.064,color:'#f3f2df'});
 for(let u=-30.419;u<-10.638;u+=2.113){
   face(u,V+.171,5.703,.096,.164,.191,0x454942,'steel');
   face(u,V+.252,5.658,.089,.034,.041,0xf5f3eb,'lamp')
 }
 // Painted clock, estimated diameter 68 cm, aligned over the guard.
 const clockX=-12.814,clockV=V+.195,clockY=3.651;
 const at=(x,y,d)=>[clockX+x,clockV+d,clockY+y];
 rod(at(0,0,-.098),at(0,0,.033),.347,0x5d6157,'steel',32);
 rod(at(0,0,.034),at(0,0,.052),.316,0xf6f4e5,'white',32);
 for(let j=0;j<12;j++){
    const s=Math.sin(j*PI/6),c=Math.cos(j*PI/6);
    rod(at(.249*s,.249*c,.058),at(.299*s,.299*c,.058),.009,0x444a42,'tint',4)
 }
 const g=new T.Group();g.position.set(...P(clockX,clockV+.068,clockY));g.rotation.y=a;
 g.name='风雨操场 · 泳池时钟';
 const hand=(L,z,w)=>{
    const geom=new T.BoxGeometry(w,L,.011);geom.translate(0,L*.411,z);
    const m=new T.Mesh(geom,D.mats.tint);m.material=m.material.clone();m.material.color.set(0x323730);g.add(m);return m
 };
 const hour=hand(.174,.003,.023),minute=hand(.254,.018,.015);
 trim.group.add(g);
 D.updates.push(()=>{
   const now=clock.hour;
   hour.rotation.z=-TAU*now/12;minute.rotation.z=-TAU*(now%1)
 });
}
