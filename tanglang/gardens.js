import * as T from 'three';
import {distance,seedRand,edgeLoop,PI,at,p3,contains} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame,terrace,expand} from './highrise.js';
import {market,bench,handrail} from './arcade.js';
import {stations,guide} from './line.js';
import {coffeeRoom} from './refreshments.js';
import {podiumKeys} from './avenue.js';

const warm=0xffe3a6,brass=0xb49870;
const shade=0x556437,marble=0xe1d3b8;
const ringFloor=4.926;
function point(f,x,z,h,t,wide=1,y=0,hit=false){
 const p=f.p(x,z);f.k.extraTrees.push([p[0],p[1],t,h,wide,f.k.ground+y,hit]);
}
function pond(city,f,x,z,y){
 const {k}=city;
 const path=[];
 const water=k.mm.mallWater??=new T.MeshStandardMaterial({roughness:.129,metalness:.29,envMapIntensity:1.04,normalMap:k.mm.tile.normalMap,normalScale:new T.Vector2(.23,.473)});
 for(let i=0;i<52;i++){
  const t=i*PI/26,m=1+.19*Math.cos(3*t+.497)+.056*Math.sin(t*5.075);
  path.push(f.p(x+14.417*m*Math.cos(t),z+10.412*m*Math.sin(t)));
 }
 k.slab(path,y+.189,.113,0x42b4c0,'mallWater',[],{cast:false,side:'tile',uv:.057});
 city.band(path,y+.084,y+.329,.692,0xe5dec7,.455);
 city.band(path,y+.145,y+.218,.199,0x467a87,-.229);
 for(let j=-2;j<=2;j++){
  const a=x-3.122+j*2.903;
  f.ctr(a,y+.273,z,.045,.019,12.173,0x70c1c2,'shaft');
 }
 const center=f.p(x+6.442,z-2.831);
 k.cyl(center,y+.297,3.011,.22,0x9d956c,'stone',false,false,'disc');
 for(let s of [-1,1])point(f,x+6.442+s*.76,z-2.831,6.775,4,.769,y+.391);
}
function rooftop(city,f){
 const {k}=city,b=17.925,r=seedRand(513);
 city.zone('宝能空中花园',f.p(-146,-157),321);
 const roof=city.near('宝能空中花园',f.p(-143,-153),482);
 for(let idx of [0,2,5]){
  const d=city.map.get(podiumKeys[idx]);if(!d)continue;
  const path=d.footprint.map(p=>f.uv(p));
  const towers=['646148316','646148315','646148317','813752057','813752058','813752059','646148324','646148325'].map(q=>city.map.get(q)?.footprint).filter(Boolean);
  for(let i=0;i<176;i++){
   const u=-309+373*r(),v=-256+221*r();
   if(!contains(path,[u,v]))continue;
   const p=f.p(u,v);
   if(towers.some(t=>contains(t,p)))continue;
   if(Math.hypot((u+165)*.71,v+173)<13)continue;
   const L=3.555+5.194*r(),W=3.79+2.029*r(),a=2.95*r();
   const g=frame(k,p,a);
   if(!g.rect(-L/2,-W/2,L/2,W/2).every(q=>contains(d.footprint,q)))continue;
   city.box(g,0,b+.113,0,L,.347,W,0x92976b,0,roof);
   city.box(g,0,b+.49,0,L-.457,.652,W-.444,0x586943,0,roof);
   point(g,0,0,3.273+4.041*r(),Math.floor(3*r()),.866,b+.504);
   for(let j=0;j<4;j++)point(g,(r()-.5)*L,(r()-.5)*W,1.377+1.056*r(),5,1.419,b+.308);
  }
 }
 pond(city,f,-165,-173,b);
 for(const path of [
 [[30,-149],[-31,-157],[-77,-158],[-89,-173],[-130,-183],[-160,-204],[-179,-211],[-203,-191],[-206,-169],[-221,-151]],
 [[54,-170],[3,-170],[-48,-167],[-71,-169],[-88,-183],[-93,-195],[-123,-195],[-169,-220],[-180,-211]]
 ]){
  let last=f.p(...path[0]);
  for(const [x,z]of path.slice(1)){
   const q=f.p(x,z);
   city.strip(last,q,b+.019,b+.083,2.876,0xc6bc9b,1.439,0,roof);last=q;
  }
 }
 for(const [x,z,h]of [[-42,-159,7.31],[-143,-168,6.74],[-155,-151,5.71],[-178,-185,7.182],[-87,-162,5.291],[-50,-169,6.22]]){
  point(f,x,z,h,2,1.054,b+.09);
 }
 // The long southern canopy is translucent between its closely spaced fins.
 const track=f.rect(-123.335,-96.326,-33.919,-90.861);
 k.slab(track,b+.26,.214,0xc6cdce,'glass',[],{cast:false,collision:false});
 for(let i=0;i<65;i++){
  city.box(f,-122.659+1.367*i,b+.436,-93.57,.129,.325,5.441,0xdde1db,0,roof);
 }
}
function balloon(city,f,x,z,b){
 // A freestanding abstract balloon, using the plaza's original fairground
 // motif. No character models are used in this reconstruction.
 const p=f.p(x,z),{k}=f;
 k.cyl(p,b+.114,1.661,.227,0xc39d6b,'shaft',true,true,'disc');
 k.cyl(p,b+.281,1.427,.137,0xd3a276,'wood',true,false,'disc');
 k.cyl(p,b+.67,.952,.717,0xb87241,'wood',true,true,'disc');
 k.cyl(p,b+1.03,1.013,.118,warm,'bright',false,false,'disc');
 const curve=[[2.52,.618],[2.829,.938],[3.27,1.331],[4.16,1.851],[4.917,1.937],[5.511,1.782],[6.16,1.387],[6.658,.732],[6.807,.175]];
 let g=city.near('环廊灯饰',p,176);
 const map=(i,t)=>f.pt(x+curve[i][1]*Math.cos(t),b+curve[i][0],z+curve[i][1]*Math.sin(t));
 const n=32;
 for(let j=0;j<n;j++){
  const t=j*2*PI/n,T=(j+1)*2*PI/n;
  const c=[0xe69681,0xebaf8a,0xd28b87,0x9372a6,0x70a2b1,0xe1aa8f,0xf5c892,0xca6374][(j>>1)%8];
  for(let i=0;i<curve.length-1;i++){
   g.face([map(i,t),map(i+1,t),map(i+1,T),map(i,T)],c,-.651);
   if(j%4===0)g.bar(map(i,t),map(i+1,t),.035,warm,5,-1.086);
  }
  if(j%4===0)g.bar(f.pt(x+.845*Math.cos(t),b+1.075,z+.845*Math.sin(t)),map(0,t),.025,brass,6);
 }
 k.cyl(p,b+2.531,.649,.151,warm,'bright',false,false,'disc');
 k.cyl(p,b+6.844,.282,.267,0xe4a34d,'shaft',false,false,'disc');
 k.light(p,b+3.11,13.7,7.855,0xffb06e);
}
function urn(f,x,z,b,r=.518,h=1.926){
 const {k}=f,p=f.p(x,z);
 k.cyl(p,b+.352,r,.703,0xcabea7,'shaft',false,true,'round');
 k.cyl(p,b+.732,r+.037,.078,0xb2a389,'shaft',false,false,'round');
 k.cyl(p,b+.782,r-.089,.058,0x4d4031,'stone',false,false,'round');
 point(f,x,z,h,5,1.126,b+.756);
}
export function boulevard(city){
 const {k}=city,s=stations[0],f=frame(k,s.origin,s.angle);
 rooftop(city,f);
 const b=ringFloor;
 city.zone('巴士街口',f.p(-93,-121),265);
 // The entry signs are on the outdoor side of the two junctions.
 for(const [x,z,r]of [[-61.1,-48.231,.446],[-47.833,-52.46,1.2],[-141.554,-53.886,-.638],[-83,-153.816,1.539],[57.385,-69.94,.11]]){
  const g=frame(k,f.p(x,z),f.a+r);
  g.ctr(0,2.211,0,1.242,4.527,.293,grey,'shaft',0,true,true);
  g.sign(-.57,.159,.57,.159,4.014,.613,'环球汇','#fce5c4','#293540');
  for(let j=0;j<5;j++){
   g.ctr(0,3.298-.567*j,.156,1.105,.509,.02,[0xb4815b,0x7c8e87,0xca8564,0x8f8899,0x66899a][j],'read');
   g.sign(-.481,.178,.481,.178,3.298-.567*j,.238,['影院','餐饮','商店','环廊','地铁'][j],'#fffbdd','#3b444c');
  }
 }
 city.zone('环球汇外摆',f.p(-108,-129),166);
 for(let j=0;j<5;j++){
  const x=-28.93+j*4.827;
  f.ctr(x,7.037,-126.389,.656,4.337,.656,0xdfd5bf,'shaft',0,true,true);
  f.ctr(x,8.914,-126.463,.953,.624,.97,0xc0b093,'shaft');
  f.ctr(x,7.057,-126.027,.493,1.075,.068,0x988d77,'read');
 }
 // The two enclosed bridges have arcade shops on the first public deck.
 market(f,-30.247,-140.382,-9.145,-140.382,b,9.101,{count:3,seed:13,depth:2.46});
 market(f,-8.677,-115.272,-31.556,-115.272,b,9.101,{count:4,seed:1,depth:2.26});
 market(f,-245.217,-111.784,-222.237,-115.407,b,9.111,{count:3,seed:8,depth:2.118});
 market(f,-218.438,-93.47,-245.815,-89.717,b,9.111,{count:4,seed:7,depth:2.249});
 for(const [x,z,a]of [[-14.54,-138.07,.04],[-28.731,-138.141,.0],[-241.68,-109.394,.226],[-220.117,-97.849,.088],[-140.881,-149.72,.65],[-132.911,-153.44,1.091]]){
  bench(f,x,z,b,a,3,'环球汇 · 休息长凳');
  point(f,x+2.04,z+.295,1.931,5,1.409,b+.474);
 }
 for(const [x,z,X,Z]of [[-31.693,-136.53,-9.46,-135.351],[-31.816,-120.113,-10.023,-118.976],[-243.138,-107.775,-221.469,-111.061],[-244.016,-94.139,-221.636,-97.584]]){
  f.wall(x,z,X,Z,8.787,8.875,.139,warm,'bright',false,false);
  const L=distance([x,z],[X,Z]);
  for(let j=0;j<4;j++){
   const p=at(f.p(x,z),f.p(X,Z),(j+.5)/4);
   k.cyl(p,8.633,.271,.071,0xffe4c5,'bright',false,false,'round');
  }
 }
 city.zone('环球汇广场',f.p(-108,-129),245);
 balloon(city,f,-131.831,-148.619,b);
 for(const [x,z]of [[-87.57,-150.521],[-94.91,-154.81],[-123.385,-153.051],[-85.741,-110.152],[-32.36,-134.696],[-33.843,-122.067],[-245.926,-93.831]]){
  urn(f,x,z,b,.599,2.43);
 }
 for(const [x,z]of [[-48.93,-115.936],[-218.065,-119.391],[-154.433,-106.248],[-144.743,-133.851],[-136.486,-112.324],[-137.943,-140.032]]){
  bench(f,x,z,b,.071,3,'环球汇 · 环廊');
 }
 for(const [a,z,x,Z,seed]of [[-138.134,-146.328,-132.987,-157.033,10],[-91.42,-153.293,-83.93,-146.327,6],[-115.34,-105.726,-121.447,-105.41,4]]){
  market(f,a,z,x,Z,b,9.206,{count:1,seed,depth:1.443});
 }
 // A quieter alcove for refreshments on the north side of the ring.
 city.zone('环球汇咖啡',f.p(-110,-159),103);
 coffeeRoom(f,-110,-159.377,b,'环形广场 · 咖啡店',4.242);
}
const grey=0x373f40;
