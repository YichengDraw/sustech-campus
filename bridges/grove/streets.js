import {D,H,PI,col,addBox,addSeat,lightDot,lerp} from '../../src/base.js';
import {section,marker,stormDrain} from './kit.js';
import {planting,tuft,bouquet,shoreFlowers} from './planting.js';

// The broad route past the library sits between granite planting seats.
// On the eastern junction the south side has a solid, waist-high parapet.
// At both locations, preserving the breaks is important for through traffic.
function planter(k,u0,u1,v,dir,opt={}){
 const {b,p,angle,trim,q,railSolid}=k;
 const h=opt.height||.504,ledge=opt.seat!==false,d=ledge?.52:.267,w=opt.plant===false?0:1.268;
 const n=Math.ceil((u1-u0)/.942);
 for(let j=0;j<n;j++){
  let u=lerp(u0,u1,j/n),U=lerp(u0,u1,(j+1)/n),m=.5*(u+U),a=angle(m),tone=col(0xafafa8).multiplyScalar(.901+.118*q());
  let A=p(u,v),C=p(U,v);
  let strip=(m,v0,y,h,d,c,shadow=true,draw=b)=>draw.beam(m,p(u+.003,v+dir*v0,y),p(U-.003,v+dir*v0,y),h,d,c,shadow);
  strip('white',0,(h-.168)*.5+.046,h-.115,d,tone);
  strip('white',0,.024,.14,d-.053,0x787e75,false);
  strip('white',0,h-.083,.041,d+.003,0x676c63,false);
  strip('white',0,h-.036,.071,d+.047,0xc3c3bb);
  strip('white',0,h-.009,.021,d+.054,0xc8c8c2,false,trim);
  for(let i=1;i<3;i++)strip('white',0,h*.33*i,.0054,d+.004,0x9b9a96,false,trim);
  railSolid(A,C,h,d);
  if(ledge&&j%4===2&&j<n-1){
   let [x,y,z]=p(m,v-dir*.074,h+.018);
   addSeat(x,y,z,-a+(dir<0?PI:0),'坐在花池边')
  }
  if(!w)continue;
  let m0=v+dir*(d*.5+w*.5-.042);
  strip('white',d*.5+w*.5-.042,(h-.067)*.5-.025,h-.052,w,0x645442,false);
  strip('white',d*.5+w*.5-.042,h-.069,.065,w,0x48552e,false);
  strip('white',d*.5+w-.047,h*.48,h,.169,0x929388);
  for(let i=0;i<3;i++){
    let t=lerp(u,U,(i+.5)/3),v0=m0+dir*.137;
    bouquet(k,p(t,v0,h-.044),.494,.478,14,1.25);
    bouquet(k,p(t,v0-dir*.32,h-.044),.324,.268,10,1.15);
    let [x,y,z]=p(t,v0,h+.138);
    tuft(k,x,y,z,.209,.398,.23,false)
  }
  if(j===0||j===n-1){
    let t=j===0?u:U;
    b.box('white',...p(t,m0,h*.451),.121,h*.994,w+.095,a,0xb4b4ab,true);
    b.box('white',...p(t,m0,h-.029),.177,.078,w+.129,a,0xc9c8c1)
  }
 }
}
export function libraryApproach(b,r){
 const k=section(b,r),{L,at,p,surface,angle}=k;
 surface((t,v)=>p(t,v,.046),-3.42,0,-4.605,4.605,'tile',0xb0afa8,.44,.56);
 surface((t,v)=>p(t,v,.043),0,L,-4.684,4.684,'brick',0xb7b2ab,.454,.53);
 for(let pair of [[.53,8.47],[12.24,L-.331]]){
  planter(k,...pair,-4.2,-1);
 }
 planter(k,.31,L-6.04,4.25,1);
 // Trees are planted inside the hedge line, never across the through route.
 for(let [t,v] of [[3.39,-5.06],[15.24,-5.06],[6.88,5.18]]){
   const [x,z]=at(t,v);
   if(D.surface(x,z,1)!=='void')(D.extraTrees??=[]).push([x,z,0,6.5+k.q(),.724,H(x,z)+.37,true])
 }
 // Open, stepped end to the planting seat. Three shallow risers descend
 // into the lawn-side shortcut visible to the right of the electronic board.
 for(let i=0;i<3;i++){
  let t=L-6.02+i*.54;
  b.box('white',...p(t+.275,5.116,.066*(3-i)),.56,.134*(3-i),2.36,angle(t),i===1?0xbbb9b3:0xc4c3bc);
  b.box('white',...p(t+.521,5.116,.134*(3-i)),.058,.012,2.37,angle(t),0x8d8b86,false,false);
  addBox(...p(t+.271,5.116,.066*(3-i)),.552,.134*(3-i),2.36,angle(t))
 }
 // Walkable side path and a recessed grated rain inlet on each side.
 surface((t,v)=>p(t,v,.025),8.5,12.22,-7.71,-4.02,'brick',0xc2b9ad,.43,.49);
 for(let [t,v] of [[6.44,-3.77],[14.54,-3.77],[12.86,3.814]])stormDrain(k,t,v);
 for(let [t,v] of [[4.3,-4.61],[14.458,4.63]]){
  let [x,y,z]=p(t,v,.686);
  b.disk('tint',x,y-.078,z,.042,.284,0,0x435550,8);
  b.disk('lamp',x,y+.072,z,.059,.081,0,0xf3e9c8,8,false);
  b.disk('tint',x,y+.137,z,.085,.051,0,0x3a443a,8,true,.73);
  lightDot(x,y+.086,z,3.49,3.45,0xffe9c9)
 }
 k.finish(planting());return true
}
export function crossroads(b,r){
 const k=section(b,r),{L,at,p,surface}=k;
 // The road here crosses a buried part of the canal. Streetview shows a
 // red paver strip, a low wall and a path opening, without open water.
 surface((t,v)=>p(t,v,.052),-.14,L-.21,-3.744,3.79,'gray',0xb9b5ac,.331,.417);
 surface((t,v)=>p(t,v,.048),-.14,L-.21,3.77,4.46,'plain',0xb7b4ac,.44,.76);
 // Survey 142 looks south: steps on the west, a narrow garden path,
 // then the solid stone wall on the east. The low step caps are walkable.
 const start=4.74,end=L-1.12;
 planter(k,start,end,4.38,1,{height:.826,seat:false,plant:false});
 surface((t,v)=>p(t,v,.034),2.783,4.668,4.46,10.59,'gray',0x9b968b,.42,.34);
 for(let j=0;j<3;j++){
   const v=3.317+j*.391,h=.151*(j+1),u=.402;
   const a=p(-1.938,v),c=p(2.744,v);
   let upper=(t,y)=>p(t,v,y);
   b.beam('white',upper(-1.938,h*.5),upper(2.744,h*.5),h,.396,0xc3c1b5);
   b.beam('white',upper(-1.938,h-.014),upper(2.744,h-.014),.04,.428,0xd1d0c9);
   addBox(...p(u,v,h*.5),4.682,h+Math.abs(c[1]-a[1])*.45,.385,k.angle(u))
 }
 let [x,z]=at(6.35,6.038);
 shoreFlowers(k,x,z,1.28,1.671,0xe5c0b6,9);
 marker(k,...at(1.46,-4.965),.55);
 (D.extraTrees??=[]).push([...at(1.65,7.17),0,6.637,.78]);
 k.finish(planting());return true
}
