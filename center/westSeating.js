// Three types of movable chair appear in the 302 photographs. The narrow
// return aisle is between the five-spoke chairs and the spare side seats.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {frame,texture} from '../gym/frame.js';
import {PI,TAU,seedRand} from './kit.js';
const dark=0x262628,black=0x17181b,iron=0x444443,satin=0xacb1af,b=10.019;
function pad(k,n,w,h,d,r){
 k.geos[n]=new RoundedBoxGeometry(w,h,d,1,r);
}
function woven(k){
 const map=texture(128,128,(c,w,h)=>{
  for(let n=-5;n<=8;n++){
   const y=32*n;
   for(const s of [-1,1]){
    const X=s===1?0:w;
    c.beginPath();c.moveTo(X,y);c.lineTo(w-X,y+h);
    c.strokeStyle='#aaa7a5';c.lineWidth=16;c.stroke();
    c.strokeStyle='#ffffff';c.lineWidth=9;c.stroke();
   }
  }
 });
 k.mm.braid=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.738,metalness:.03,alphaTest:.111,transparent:true,opacity:.868,depthWrite:false,forceSinglePass:true});
}
// The back and the cushion surround follow the same section. The waist
// bends rearward at the shoulder. Both the black mesh and orange suede are
// offset towards the frame on each side, leaving an actual see-through back.
function profile(k,type,w,h,r,bulge,slant,n=14,m=12){
 const contour=[],vertices=[],indices=[],uv=[];
 const row=v=>{
  const t=Math.max(0,r-Math.min(h*v,h*(1-v)));
  return (w*.5+Math.sin(PI*v)*.014-r+Math.sqrt(Math.max(0,r*r-t*t)))*(1-.067*Math.cos(PI*v));
 };
 const V=(s,v)=>new T.Vector3(s*row(v),v*h,slant*v-bulge*s*s-.015*Math.sin(v*2.05*PI));
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const v=j/m,s=2*i/n-1,point=V(s,v),t=j*(n+1)+i;
  vertices.push(...point.toArray());uv.push(point.x*95,point.y*68);
  if(i<n&&j<m)indices.push(t,t+n+1,t+1,t+1,t+n+1,t+n+2);
 }
 for(let i=0;i<n;i++)contour.push(V(2*i/n-1,0));
 for(let j=0;j<m;j++)contour.push(V(1,j/m));
 for(let i=n;i>0;i--)contour.push(V(2*i/n-1,1));
 for(let j=m;j>0;j--)contour.push(V(-1,j/m));
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(indices);g.computeVertexNormals();k.geos[type]=g;
 k.geos[type+'Piping']=new T.TubeGeometry(new T.CatmullRomCurve3(contour,true),n*2+m*2,type==='crown'?.012:.015,5,true);
}
function fitting(k){
 pad(k,'castSeat',.472,.093,.454,.041);
 pad(k,'castArm',.067,.047,.271,.023);
 profile(k,'breath',.438,.462,.069,.067,.065,12,13);
 profile(k,'crown',.286,.126,.042,.035,.04,10,6);
 profile(k,'guestBack',.436,.276,.044,.043,.046,10,9);
 woven(k);
}
// Seat fronts are local -Z. The support behind the mesh is separate from
// the cover, so it remains visible through the weave at grazing angles.
function turnstile(k,p,a){
 const {p:q,beam,ctr}=frame(k,p,a);
 k.shadow(p,b-.007,.961,.92,a);
 k.primitive('castSeat',p,b+.403,1,1,1,0x28272a,'textile',a);
 ctr(0,b+.342,.044,.363,.047,.286,black,'rubber');
 k.cyl(p,b+.187,.028,.252,iron,'steel');
 k.cyl(p,b+.154,.039,.084,black,'rubber');
 for(let j=0;j<5;j++){
  const t=j*TAU/5,dx=.264*Math.cos(t),dz=.264*Math.sin(t);
  beam(0,b+.139,0,dx,b+.063,dz,.0215,dark,'alum');
  k.cyl(q(dx,dz),b+.058,.023,.024,black,'rubber');
  beam(dx-.017,b+.028,dz+.011,dx+.017,b+.028,dz+.011,.028,black,'rubber');
 }
 for(const s of [-1,1]){
  const u=s*.252;
  beam(s*.123,b+.349,.113,u,b+.373,.054,.018,iron);
  beam(u,b+.366,.044,u,b+.663,.052,.021,dark);
  beam(u,b+.544,.047,u,b+.651,-.051,.014,dark);
  k.primitive('castArm',q(u,.012),b+.676,1,1,1,0x2c2b2c,'rubber',a);
  beam(0,b+.633,.298,.177*s,b+.571,.216,.014,dark);
  beam(0,b+.622,.306,.196*s,b+.932,.229,.014,dark);
 }
 beam(0,b+.331,.139,0,b+.344,.261,.027,black);
 beam(0,b+.338,.259,0,b+.638,.304,.028,dark);
 ctr(0,b+.616,.278,.206,.053,.045,iron,'read');
 ctr(0,b+.998,.316,.066,.234,.042,iron,'read');
 for(const [name,y,z]of [['breath',.502,.222],['crown',1.004,.254]]){
  k.primitive(name,q(0,z),b+y,1,1,1,0x333236,'braid',a);
  k.primitive(name+'Piping',q(0,z),b+y,1,1,1,black,'rubber',a);
 }
 k.solidBox(q(0,.015),b+.234,.494,.451,.442,a);
 k.solidBox(q(0,.231),b+.713,.43,.549,.071,a);
 k.seat(p,b,-a,'在 302 会议桌旁就座',.449);
}
function sideSeat(k,p,a,ivory){
 const {p:q,beam,ctr}=frame(k,p,a);
 const edge=ivory?0xb2b7b9:0x303134;
 k.primitive('castSeat',p,b+.412,.955,.733,.945,ivory?0x343436:0x645346,'textile',a);
 for(let s of [-1,1]){
  const X=s*.216;
  for(let d of [-1,1]){
   beam(X,b+.055,d*.217,X,b+.391,d*.16,.0155,edge);
   beam(X-.017,b+.028,d*.217,X+.017,b+.028,d*.217,.026,black,'rubber');
  }
  beam(X,b+.38,-.17,X,b+.389,.175,.019,edge);
  beam(X,b+.382,.143,X,b+.884,.242,.015,ivory?satin:dark);
  beam(X,b+.385,.071,s*.239,b+.629,.067,.017,edge);
  k.primitive('castArm',q(.239*s,.012),b+.638,.81,.728,1,dark,'rubber',a);
 }
 if(ivory){
  for(let j=0;j<10;j++)ctr(0,b+.569+j*.033,.185+j*.0068,.443,.024,.021,0xd9d6ce,'desk');
  ctr(0,b+.888,.249,.456,.033,.023,0xe3e0d7,'desk');
 }else{
  k.primitive('guestBack',q(0,.201),b+.601,1,1,1,0xe6894a,'textile',a);
  // the back of the same woven panel, facing the glazed partition
  k.primitive('guestBackPiping',q(0,.201),b+.601,1,1,1,0x282624,'rubber',a);
 }
 k.shadow(p,b-.007,.789,.811,a);
 k.solidBox(p,b+.229,.437,.445,.428,a);
 k.solidBox(q(0,.203),b+.634,.434,.484,.063,a);
 k.seat(p,b,-a,'在 302 会议室旁听',.444);
}
export function westSeating(k,r){
 fitting(k);
 const rd=seedRand(3021187);
 for(const s of [-1,1]){
  const ivory=s>0;
  for(let j=0;j<7;j++){
   const u=-3.054+s*(1.197+rd()*.068),v=3.02+j*.94+(rd()-.5)*.083;
   const a=r.a+s*PI/2+(rd()-.5)*.225;
   turnstile(k,r.p(u,v),a);
   Object.assign(k.seating.at(-1),{slot:j,margin:s});
  }
  for(let j=0;j<11;j++){
   const u=(ivory?-.538:-5.581)+(rd()-.5)*.019,v=2.427+.722*j+(rd()-.5)*.061;
   sideSeat(k,r.p(u,v),r.a+s*PI/2+(rd()-.5)*.076,ivory);
  }
 }
}

