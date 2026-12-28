// 302, reconstructed from the 16 April 2024 and 19 March 2026 photographs.
// The room outline and placement inside the north glazing are estimates.
import * as T from 'three';
import {PI,TAU,seedRand} from './kit.js';
import {frame,texture} from '../gym/frame.js';
import {core,C} from './westCore.js';
import {walnutDoor} from './visitors.js';
import {plant,notice} from './furniture.js';
import {display} from './westDisplay.js';
import {lecture302} from './westDay.js';
import {table302} from './westTable.js';
import {westSeating} from './westSeating.js';
const b=10.019,h=13.319,W=0xe7e6e2,steel=0x969a98;
const lower=-5.98,deep=11.16;
function floorcloth(k,r){
 const rd=seedRand(302);
 const map=texture(384,384,(c,w,h)=>{
  const raw=c.createImageData(w,h),rgb=raw.data;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const n=4*(i+w*j),o=158+rd()*40+7*Math.sin(.995*i)+6*Math.cos(j*PI)+4*Math.cos(i*PI);
   rgb[n]=o;rgb[n+1]=o;rgb[n+2]=o+3;rgb[n+3]=255;
  }
  c.putImageData(raw,0,0);
 });
 k.mm.greyWeave=new T.MeshStandardMaterial({roughness:.931,map,metalness:.018});
 const {pt}=r;
 k.face([pt(lower,b,0),pt(lower,b,deep),pt(-.026,b,deep),pt(-.026,b,0)],0x838586,'greyWeave',[[0,0],[0,11],[5.94,11],[5.94,0]]);
}
function card(k){
 if(k.rawBake)return;
 const pivot=k.doors.at(-1).pivot;
 const map=texture(160,240,(c,w,h)=>{
  c.fillStyle='#106457';c.fillRect(0,0,w,h);
  c.textAlign='center';c.fillStyle='#fafaf5';
  c.font='600 24px "Noto Sans CJK SC", sans-serif';
  c.fillText('会议室',80,30);
  c.fillStyle='#f1efea';c.fillRect(7,43,146,186);
  c.fillStyle='#22514d';c.font='bold 46px sans-serif';
  c.fillText('302',80,104);
  c.fillStyle='#2a4948';c.font='500 16px "Noto Sans CJK SC", sans-serif';
  c.fillText('教学工作部',80,155);
  c.font='500 11px sans-serif';c.fillText('MEETING ROOM',80,182);
  c.fillRect(28,126,104,1);
 });
 const geo=new T.PlaneGeometry(.182,.273);
 const sign=new T.Mesh(geo,new T.MeshBasicMaterial({map,color:0xe1ded4}));
 sign.name='302 · 会议室门牌';sign.rotation.y=PI;sign.position.set(.95,1.573,-.0365);pivot.add(sign);
}
function envelope(k,r){
 const {p,ctr,wall}=r;
 for(let z of [-.066,deep+.066]){
  wall(lower-.066,z,.075,z,b,h+.262,.134,W,'solid',false,true);
  wall(lower,z,.036,z,b,b+.117,.158,steel,'alum',false,false);
 }
 wall(lower-.066,-.141,lower-.066,.415,b,h+.26,.14,W,'solid',false,true);
 wall(lower-.066,1.633,lower-.066,deep+.147,b,h+.264,.069,0xc6d2d6,'studyGlass',false,true);
 wall(lower-.066,.415,lower-.066,1.633,b+2.565,h+.261,.042,0xb4c9cc,'studyGlass',false,true);
 walnutDoor(k,p(lower-.066,.415),p(lower-.066,1.633),b,'南科大中心 · 302会议室门',1,2.556,0xd5b582);card(k);
 wall(lower,1.634,lower,deep,b,b+.115,.128,0xb4b6b3,'alum',false,false);
 notice(k,p(lower-.156,1.826),p(lower-.156,2.696),11.594,'302   会议室',{h:.188,c:0x365e61,bg:'#1d5d58',txt:'#f4f7ee'});
 notice(k,p(lower-.156,2.038),p(lower-.156,2.485),11.345,'302',{h:.279,c:0xe9e9e6,bg:'#f4f7f3',txt:'#203637'});
 ctr(-.288,b+1.65,.234,.606,h-b,.504,W,'solid',0,false,true);
 ctr(-.242,b+1.65,deep-.193,.515,h-b,.413,W,'solid',0,false,true);
 ctr(-2.998,h+.035,deep*.5,5.991,.07,deep,0xf0f0ee,'solid');
 const strokes=texture(96,128,(c,w,h)=>{
  for(let j=0;j<4;j++){
   const z=j*32,g=c.createLinearGradient(0,z,0,z+32);
   for(let [t,s]of [[0,'#858988'],[.09,'#d5d2ce'],[.26,'#f1f0ec'],[.84,'#d9d8d5'],[1,'#a9aaaa']])g.addColorStop(t,s);
   c.fillStyle=g;c.fillRect(0,z,w,32);
  }
 });
 k.mm.slats=new T.MeshStandardMaterial({map:strokes,side:T.DoubleSide,roughness:.691,metalness:.13});
 // Six panels behind the opaque glass partition. Twinned pull cords and
 // individual bottom weights retain relief at eye height.
 const end=deep-start,x=lower+.013,n=6;
 for(let j=0;j<n;j++){
  const z=start+end*j/n,Z=z+end/n,a=b+.121,e=h-.052;
  const pt=(y,t)=>r.pt(x,y,t);
  k.face([pt(a,Z-.006),pt(a,z+.006),pt(e,z+.006),pt(e,Z-.006)],0xd7d7d5,'slats',[[0,0],[1,0],[1,28.4],[0,28.4]]);
  ctr(x-.009,(a+e)/2,z,.052,e-a,.021,0xb5b7b6,'alum');
  for(let m of [z+.23,Z-.221])ctr(x+.006,(a+e)/2,m,.007,e-a,.006,0xadb1b4,'read');
  const l=Z-.167;
  for(let d of [-.01,.01]){
   ctr(x+.018,e-.911,l+d,.004,1.822,.004,0xd6d6d6,'read');
   k.cyl(p(x+.018,l+d),e-1.843,.009,.048,0xc7c7c6,'read');
  }
  ctr(x,e+.008,.5*(z+Z),.071,.076,Z-z-.008,0xd1d1d0,'alum');
 }
}
const start=1.633;
function downlight(k,r){
 const {p,ctr}=r;
 for(let i=0;i<4;i++)for(const d of [-1,1]){
  const u=-3.042+d*1.338,v=1.091+i*3.033;
  k.cyl(p(u,v),h-.009,.094,.012,0xaeb2b1,'alum');
  k.cyl(p(u,v),h-.019,.073,.017,0xfefaed,'lamp');
  k.light(p(u,v),h-.159,11.912,5.532,0xfff2db);
 }
 for(let v of [1.494,6.483,9.471]){
  ctr(-3.083,h-.011,v,1.196,.019,.201,0xc8c9c8,'read');
  for(let j=-3;j<=3;j++)ctr(-3.083,h-.022,v+j*.021,1.149,.009,.009,0xe9e9e7,'read');
 }
 for(let v of [3.555,8.343]){
  ctr(-3.067,h-.014,v,.576,.026,.56,0x919393,'alum');
  for(let j=0;j<6;j++){
   const w=.532-.072*j;
   for(let s of [-1,1]){
    ctr(-3.067+s*w*.5,h-.032-j*.002,v,.023,.027,w,0xd0d0cd,'alum');
    ctr(-3.067,h-.032-j*.002,v+s*w*.5,w,.028,.023,0xd0d0cd,'alum');
   }
  }
 }
}
function shades(k,r,control){
 const {p,ctr,beam}=r;
 const x=-.171,y=h-.083;
 const cloth=k.mm.cottonShade=new T.MeshStandardMaterial({roughness:.81,metalness:.012,color:0xe5dcc8,transparent:true,opacity:.912,depthWrite:false});
 const top=new T.Group(),hem=new T.Group(),pt=p(x,.539);
 top.position.set(pt[0],y,pt[1]);hem.position.copy(top.position);
 k.getZone().add(top,hem);
 const n=7,length=10.344,step=length/n;
 for(let j=0;j<n;j++){
  const z=.403+j*step,Z=.403+(j+1)*step;
  beam(x,y,z,x,y,Z,.053,0xd8d6cf,'alum');
  if(j===0||j===n-1){
   const side=j===0?z+.042:Z-.025;
   beam(x-.033,y,side,x-.033,b+.914,side,.003,0xbdbbb5);
   beam(x-.033,y,side+.031,x-.033,b+.913,side+.031,.003,0xbdbbb5);
   ctr(x-.033,b+.923,side+.015,.019,.037,.041,0xaaa8a1,'read');
  }
 }
 const H=2.243;
 const screen=k.bind(top,()=>{
  for(let j=0;j<n;j++)ctr(x-.009,y-H/2,.403+(j+.5)*step,.011,H,step-.033,0xe7e1d2,'cottonShade');
 });
 const weight=k.bind(hem,()=>{
  for(let j=0;j<n;j++)ctr(x-.009,y-H,.403+(j+.5)*step,.025,.039,step-.027,0xcac8c2,'alum');
 });
 const u=-4.656;
 ctr(u,b+1.347,.03,.251,.162,.064,0xe9e8e4,'desk');
 for(let side of [-1,1]){
  ctr(u+.051*side,b+1.349,.066,.079,.114,.017,0x9da19d,'read');
  ctr(u+.051*side,b+1.376,.077,.036,.007,.002,0x8bb8bc,'line');
 }
 r.sign(u-.235,.077,u+.235,.077,b+1.535,.103,'电动卷帘','#f9fcf5','#2c6c65');
 const toggle=()=>{
  control.open=!control.open;
  return control.open?'302 · 升起窗帘':'302 · 放下窗帘';
 };
 control.toggle=toggle;
 k.action(p(u,.081),b+1.371,'升降 302 窗帘',toggle,2.063);
 k.action(p(-.211,10.693),b+1.457,'升降 302 窗帘',toggle,1.956);
 k.updaters.push((dt)=>{
  const old=control.travel;
  control.travel=Math.min(1,Math.max(0,old+(control.open?1:-1)*dt*.356));
  if(old===control.travel)return;
  const amount=control.travel*control.travel*(3-2*control.travel);
  control.transmit.value=amount;
  top.scale.y=1-.916*amount;hem.position.y=y+H*.916*amount;
  screen.dirty=weight.dirty=true;
 });
}
export function westMeeting(k){
 k.zone='westMeeting';
 const r=frame(k,C(4.125,-25.115),core(k).a+PI*.5+Math.atan2(2.051,15.422));
 const {p}=r;
 const state=k.west.conference={lesson:0,open:false,travel:0,transmit:{value:0},frame:{p}};
 floorcloth(k,r);envelope(k,r);downlight(k,r);shades(k,r,state);
 const first=k.seating.length;
 table302(k,r);westSeating(k,r);display(k,r,state);lecture302(k,r,state,first);
 plant(k,p(-.737,1.319),b,2.176);
 r.spawn('南科大中心 · 302 会议室',-3.157,10.572,b,-3.009,.988,b+1.426);
}

