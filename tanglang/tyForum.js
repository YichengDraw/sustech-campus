import {alcove} from './tyNature.js';
// The published opening-day photographs show a dark presentation wall and a
// single pale reading chair with a round side table. This small auditorium
// is fitted to the open bay behind the café, a plausible reconstruction.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {local,chair,sofa,tea,journal,garden} from './tySeats.js';
import {bay,rng} from './tyShelf.js';

function visual(c,w,h,index){
 const r=rng(49728);
 const col=['#debb83','#9ed2c7','#adc6e4'][index],base=['#3f3132','#1d353b','#243248'][index];
 const b=c.createLinearGradient(0,0,w,h);
 b.addColorStop(0,base);b.addColorStop(.69,'#171b23');b.addColorStop(1,base);
 c.fillStyle=b;c.fillRect(0,0,w,h);
 c.fillStyle=col;
 const point=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 for(const s of [-1,1]){
  for(let i=0;i<2074;i++){
   const t=r(),a=(t*1.43-.224)*Math.PI;
   const x=w*.129*Math.sin(a)+(r()-.5)*(r()*w*.216);
   c.globalAlpha=r()*.66+.023;
   point(s===-1?x:w-x,h*t,r()*2.5+.18);
  }
 }
 c.globalAlpha=1;
 c.textBaseline='middle';c.textAlign='center';
 c.font='500 31px sans-serif';c.fillText('桃 源 之 光 书 馆',w*.5,h*.145);
 c.fillRect(w*.5-39,h*.206,78,2.1);
 c.fillStyle='#f4f0e5';c.font='600 79px serif';
 c.fillText(['西丽湖大讲堂','阅读一座城','摄影与光影'][index],w*.5,h*.464);
 c.font='400 28px serif';c.fillText(['读书与生活','从街道、山林到湖畔','清晨与日落之间'][index],w*.5,h*.631);
 c.fillStyle=col;c.font='500 19px sans-serif';c.fillText('X I L I   L A K E     /     L E C T U R E S',w*.5,h*.864);
}
function theatre(t){
 const {f,k,level,lamp,zone,route}=t,[,,y,Y]=level;
 zone('西丽湖大讲堂',91);
 const ink=0x23282c,white=0xe5ddcd,oak=0x986942,wood=0x745038;
 const screen=texture(1280,720,(c,w,h)=>visual(c,w,h,0));
 k.mm.tyPanel=new T.MeshBasicMaterial({map:screen,toneMapped:false});
 const x=24.611,b=-22.624,front=-11.844,L=13.391,R=35.458;
 f.wall(L,b,R,b,y,Y-.214,.266,ink,'tyMatte');
 f.wall(L,b,L,front,y,Y-.188,.251,white,'tyMatte');
 f.wall(L,front,19.829,front,y,Y-.212,.205,white,'tyMatte');
 f.wall(22.087,front,31.428,front,y,Y-.212,.205,white,'tyMatte');
 f.wall(33.629,front,R,front,y,Y-.212,.205,white,'tyMatte');
 f.wall(19.816,front,22.103,front,y+2.532,Y-.258,.237,white,'tyMatte');
 f.wall(31.411,front,33.65,front,y+2.532,Y-.258,.237,white,'tyMatte');
 f.ctr(20.926,y+2.703,front+.143,4.083,.516,.082,0x3a4447,'tyMetal');
 f.sign(19.39,front+.193,22.489,front+.193,y+2.712,.329,'西丽湖大讲堂','#f5e7cb');
 for(const u of [L+.181,R-.166]){
  for(let j=0;j<58;j++){
   const z=b+.145+j*.183;
   f.ctr(u,y+1.953,z,.098,3.801,.131,j%4===0?oak:wood,'tyWood');
  }
 }
 f.deck(x-6.6,b+.14,x+6.6,-19.399,y+.312,0x997a5c,'tyWood',.313);
 f.deck(x-6.66,-19.448,x+6.66,-19.036,y+.154,0xb79167,'tyWood',.161);
 for(let i of [-1,1]){
  f.ctr(x,y+(i>0?.168:.034),i>0?-19.397:-19.035,13.131,.028,.009,0xffd5a8,'tyLamp');
  f.ctr(x+i*6.449,y+1.971,b+.152,.17,3.796,.18,0xd4b58a,'tyMetal');
  garden(t,x+7.534*i,-20.804,y,1.934);
  garden(t,x+8.376*i,-21.369,y,1.036);
 }
 const zh=b+.165,h=y+.466,H=y+3.693,W=6.111;
 f.ctr(x,y+2.081,b+.121,W+.168,3.369,.075,ink,'tyMetal');
 k.face([f.pt(x-W*.5,h,zh),f.pt(x+W*.5,h,zh),f.pt(x+W*.5,H,zh),f.pt(x-W*.5,H,zh)],0xffffff,'tyPanel',[[0,0],[1,0],[1,1],[0,1]]);
 for(const s of [-1,1]){
  for(let j=0;j<27;j++){
   const u=x+s*(3.275+.111*j);
   f.ctr(u,y+1.866,b+.162,.054,3.681,.143,j%5===0?0x925832:0x784e36,'tyWood');
  }
  const u=x+5.941*s;
  f.ctr(u,y+.647,-19.743,.473,.671,.476,ink,'tyMetal');
  for(let j=0;j<2;j++)f.beam(u,y+.532+.263*j,-19.514,u,y+.532+.263*j,-19.48,j?.071:.127,0x14191a,'tyMetal','round');
  f.ctr(u,y+2.882,-20.389,.437,.829,.428,ink,'tyMetal',0,true);
  f.ctr(u,y+3.551,-20.388,.128,.558,.169,ink,'tyMetal');
  for(let j=0;j<11;j++)f.ctr(u,y+2.552+.064*j,-20.158,.389,.015,.021,0x394243,'tyMetal');
  for(let i=0;i<4;i++){
   const a=x+s*(.81+i*1.351);
   f.beam(a,y+3.827,-19.983,a,y+3.439,-20.207,.106,ink,'tyMetal','round');
   f.beam(a,y+3.439,-20.207,a,y+3.421,-20.218,.089,0xffebc4,'tyLamp','round');
   lamp(a,y+3.364,-20.263,.911);
  }
 }
 sofa(f,x+.517,-20.983,y+.312,Math.PI,.785,0xd6c9b9,'讲堂嘉宾席');
 const table=f.p(x-.288,-20.339);
 k.cyl(table,y+.791,.293,.041,oak,'tyWood');k.cyl(table,y+.576,.036,.41,0xc6af76,'tyMetal');
 k.cyl(table,y+.322,.201,.021,0xc2a578,'tyMetal');
 tea(f,x-.294,y+.818,-20.348);
 // Local screen selection. The three illustrated pages are original, with
 // subjects drawn from the documented city, culture and photography talks.
 const consoleX=x+3.247;
 f.ctr(consoleX,y+.915,-20.823,.569,1.186,.363,wood,'tyWood',0,true,true);
 f.ctr(consoleX,y+1.516,-20.825,.727,.082,.555,oak,'tyWood');
 f.ctr(consoleX,y+1.562,-20.837,.296,.045,.216,0x24272b,'tyMetal');
 for(let j=0;j<3;j++)f.ctr(consoleX-.094+j*.091,y+1.587,-20.873,.056,.008,.054,j===2?0x92c3c0:0xf3f1dc,'tyScreen');
 f.beam(consoleX+.261,y+1.532,-20.696,consoleX+.179,y+1.771,-20.928,.009,ink,'tyMetal');
 f.beam(consoleX+.179,y+1.77,-20.928,consoleX+.177,y+1.784,-20.981,.019,ink,'tyMetal','round');
 let index=0;
 k.action(f.p(consoleX,-20.733),y+1.538,'切换讲堂投影',()=>{
  index=(index+1)%3;
  if(screen){const {image}=screen;visual(image.getContext('2d'),image.width,image.height,index);screen.needsUpdate=true;}
  return ['西丽湖大讲堂 · 读书与生活','阅读一座城 · 从街道、山林到湖畔','摄影与光影 · 清晨与日落之间'][index];
 },2.138);
 for(let j=0;j<4;j++)for(let c=0;c<3;c++)for(let i=0;i<5;i++){
  const u=x+(c-1)*5.398+(i-2)*.871;
  chair(f,u,-17.716+j*1.175,y,0,'讲堂听众席',j%2===0?0x946347:0xab7d58);
 }
 route('讲堂听众席',20.684,-4.639,y,[[20.881,-13.503],[21.921,-13.522],[21.921,-18.624],[24.174,-18.621]]);
 route('讲堂上台',21.921,-17.617,y,[[21.921,-20.417],[23.512,-20.173]],y+.312);
 route('讲堂东门',32.564,-10.97,y,[[32.521,-13.477],[27.319,-13.438],[27.319,-18.632]]);
 f.spawn('桃源之光 · 西丽湖大讲堂',21.912,-13.453,y,x,y+1.696,b);
}
export function portal(t){
 const {f,k,level,lamp,zone,seed:r}=t,[,,y]=level;
 zone('简阅书架',105);
 const g=local(f,-18.634,5.949,Math.PI);
 const wheat=0xb78253;
 for(const s of [-1,1]){
  const u=s*1.732;
  bay(local(g,u,0),r,y,1.223,6,1,{art:true,lit:true,color:wheat});
  g.ctr(u,y+2.524,0,1.236,.333,.416,0x845636,'tyWood');
  g.sign(u-.498,.217,u+.498,.217,y+2.541,.179,s===1?'简阅畅销':'简阅精选','#fff3d3');
  g.ctr(s*1.113,y+1.345,-.146,.076,2.689,.681,0x979693,'tyMatte',0,true,true);
  g.ctr(s*.911,y+.048,-.143,.421,.094,.674,wheat,'tyWood');
  g.ctr(s*.717,y+.228,-.143,.043,.381,.671,wheat,'tyWood');
  g.ctr(s*.917,y+.417,-.143,.456,.064,.696,0x918678,'tyCloth',0,false,true);
  k.seat(g.p(s*.923,-.137),y,-g.a,'桃源之光 · 书架边坐凳',.453);
  k.cyl(g.p(s*.914,.077),y+.189,.094,.166,0x725c40,'tyWood');
  for(let i=0;i<5;i++)g.beam(s*.916,y+.271,.066,s*.916+.083*Math.sin(i*2),y+.331,.066+.057*Math.cos(i*2),.019,0x42764e,'tyLeaf');
 }
 g.ctr(0,y+3.267,-.039,4.709,1.181,.493,wheat,'tyWood',0,true,true);
 g.ctr(0,y+3.258,.213,4.611,1.105,.022,0x263f39,'tyMatte');
 g.ctr(0,y+2.666,.181,4.565,.021,.054,0xffdbab,'tyLamp');
 alcove(g,y+3.258);
 g.beam(0,y+3.746,-2.593,0,y+2.191,-2.593,.009,0x1d2525,'tyMetal');
 k.cyl(g.p(0,-2.593),y+2.143,.119,.203,0x1c2223,'tyMetal');
 k.cyl(g.p(0,-2.593),y+2.027,.097,.045,0xffefc7,'tyLamp');
 lamp(-18.634,y+1.955,8.542,.717);
}
export function cultural(t){theatre(t);portal(t);}
