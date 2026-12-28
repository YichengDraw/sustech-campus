// Chuangyuan 7 · 412. The public December 2019 / July 2020 photographs
// show a flat corner room lit from two sides, with continuous rows of tables.
import * as T from 'three';
import {PI,TAU,seedRand} from '../center/kit.js';
import {frame,surface} from '../gym/frame.js';
import {waterBottle,cup,book} from '../lakeside/appliances.js';
import {plant} from '../center/furniture.js';
import {demo} from './screen.js';
import {flowLesson} from './flowLesson.js';
import {whiteboard,paper} from './furnishings.js';
import {route} from './body.js';
import {windowReveal} from "./reveal.js";

const porcelain=0xe9e6df,black=0x24232a,mahogany=0x784232,metal=0x252829;
function drapes(q){
 const {k,w,L,B,Y}=q,rod=Y-.108;
 const parts=[],r=seedRand(953);
 function bay(side,m,span,openA,openB){
  side.ctr(m,rod,.067,span,.069,.064,0x7e7268,'alum');
  for(let t of [-1,1]){
   const u=m+t*(span*.5-.003),v=.077+t*.056;
   const pivot=new T.Group();
   pivot.position.fromArray(side.pt(u,B,v));pivot.rotation.y=side.a;k.getZone().add(pivot);
   const width=span*.519;
   const linkage=k.bind(pivot,()=>{
    k.primitive('drapery',side.p(u-t*width/2,v),(Y+B)/2-.033,width,Y-B-.168,1,0x5f5248,'blinds',side.a);
    for(let j=0;j<8;j++)side.ctr(u-t*width*(j+.5)/8,rod-.043,v,.012,.085,.014,0x8b8679,'alum');
   });
   parts.push({pivot,linkage,open:t<0?openA:openB});
  }
 }
 const west=frame(k,q.p(-w+.109,.179),q.a+PI/2);
 const rear=frame(k,q.p(0,L-.12),q.a+PI);
 const pitch=(L-.316)/4;
 for(let j=0;j<4;j++)bay(west,-(j+.5)*pitch,pitch,[.23,.82,.93,.077][j],[.086,1,.264,.882][j]);
 for(let j of [-1,1])bay(rear,j*w*.49,w*.953,j<0?.239:.86,j<0?.074:.92);
 const state={fraction:0,target:0};
 k.action(q.p(-w+.221,2.259),B+1.318,()=>state.target?'拉开报告厅窗帘':'合上报告厅窗帘',()=>{
  state.target=1-state.target;
  return state.target?'两面窗帘正在合上。':'正在拉开窗帘。';
 },1.897);
 west.ctr(-2.071,B+1.358,.178,.094,.146,.044,0x5c5348,'alum');
 for(let v of [-1,1])west.ctr(-2.071,B+1.358+.032*v,.209,.063,.047,.012,0xd3d1c8,'trim');
 function set(){
  const v=state.fraction*state.fraction*(3-2*state.fraction);
  for(let {pivot,linkage,open}of parts){
   pivot.scale.x=open*(1-v)+v;linkage.dirty=true;
  }
  q.daylight=.956-.861*v;
 }
 set();
 k.updaters.push(dt=>{
  if(state.target===state.fraction)return;
  state.fraction+=Math.sign(state.target-state.fraction)*Math.min(dt*.633,Math.abs(state.target-state.fraction));set();
 });
 return state;
}
function shell(q){
 const {k,w,L,B:b,Y}=q;
 surface(q,-w,.111,w,L-.023,b,0xe3e2db,'cleanTile',.259);
 q.ctr(0,(Y+b)/2,.128,2*w,Y-b,.086,0xf4f1ee,'lining');
 q.ctr(0,b+.082,.191,2*w,.156,.057,0xbcb09f,'trim');
 // The ceiling photograph has shallow parallel light slots rather than
 // prefabricated square office light panels.
 q.ctr(0,Y+.082,L*.5,2*w,.091,L-.138,0xe5e1da,'lining');
 let previous=.128;
 for(let j=0;j<7;j++){
  const z=(j+.544)*(L-.361)/7+.131,lo=z-.116;
  q.ctr(0,Y-.019,(lo+previous)/2,2*w,.116,lo-previous,0xf5f4ed,'lining');
  for(let i=-3;i<4;i++){
   const u=i*1.357;
   q.ctr(u,Y+.005,z,1.104,.041,.113,0xbfc5c2,'trim');
   q.ctr(u,Y-.023,z,1.045,.018,.094,0xedf2f7,'lamp');
  }
  for(let t of [-1,1])k.cyl(q.p(t*.918,z+.534),Y-.104,.024,.067,0xb4ada1,'trim');
  previous=z+.116;
 }
 q.ctr(0,Y-.019,(previous+L)/2,2*w,.116,L-previous+.005,0xf5f4ed,'lining');
 for(let x of [-2.271,2.273])for(let z of [3.642,L-3.211]){
  q.ctr(x,Y-.101,z,.889,.081,.877,0xc3c3bd,'trim');
  q.ctr(x,Y-.148,z,.681,.045,.609,0xe3dfd1,'lining');
  for(let t of [-1,1]){
   q.ctr(x+.369*t,Y-.136,z,.065,.038,.659,0x655e54,'trim');
   q.ctr(x,Y-.145,z+.347*t,.621,.051,.063,0x8e9189,'trim');
  }
 }
 for(let t of [-1,1]){
  q.ctr(t*(w-.183),(Y+b)*.5,.361,.367,Y-b,.393,porcelain,'render',0,false,true);
  q.ctr(t*(w-.163),b+.115,.361,.393,.23,.436,0xb4afab,'trim');
  q.ctr(t*(w-.518),Y-.191,.217,.169,.153,.085,black,'trim');
 }
 const x=w-1.066,z=.223;
 q.ctr(x,b+1.155,z,1.133,2.311,.129,0x9f7545,'wood');
 q.ctr(x,b+1.119,z+.071,1.021,2.238,.024,0xc89b6e,'wood');
 q.ctr(x-.463,b+1.039,z+.102,.059,.149,.051,0xa3aba9,'alum');
 q.ctr(x-.392,b+1.062,z+.142,.151,.032,.029,0x999896,'alum');
 q.ctr(x,b+2.391,z,.366,.164,.123,0x206043,'line');
 q.sign(x-.165,z+.064,x+.165,z+.064,b+2.394,.079,'安全出口','#cbffee');
 windowReveal(q);return drapes(q);
}
function rostrum(q,screen){
 const {k,w,B:b,Y}=q,x=-3.16,z=1.154;
 const wood=0x482119;
 for(let [h,t,a,d,col]of [
  [.031,.062,.729,.608,0x3e2420],[.086,.051,.704,.585,wood],[.526,.861,.616,.49,wood],
  [.968,.041,.64,.511,0x481f19],[1.011,.044,.703,.536,0x6c3727],[1.036,.021,.731,.561,0x593021],
  [1.083,.078,.843,.591,0x743b27],[1.146,.067,.969,.669,wood]]){
  q.ctr(x,b+h,z,a,t,d,col,'wood');
 }
 q.ctr(x,b+1.234,z+.293,.967,.157,.061,wood,'wood');
 for(let t of [-1,1])q.ctr(x+t*.447,b+1.235,z,.073,.133,.644,wood,'wood');
 for(let i=-12;i<13;i++){
  const h=.056*(1-i*i/155);
  q.ctr(x+i*.0385,b+1.304+h*.5,z+.293,.039,h+.028,.061,wood,'wood');
 }
 q.ctr(x,b+1.189,z-.016,.381,.018,.269,0x3c4649,'trim');
 q.ctr(x,b+1.225,z-.036,.326,.035,.184,0x263133,'pane');
 for(let i=0;i<3;i++)q.ctr(x-.101+.102*i,b+1.251,z-.057,.074,.017,.049,[0x319478,0x89a4a1,0xb35c35][i],'line');
 k.solidBox(q.p(x,z),b+.651,.89,1.303,.63,q.a);
 k.shadow(q.p(x,z),b,1.55,1.46,q.a);
 k.action(q.p(x,z-.081),b+1.281,screen.command,screen.next,1.614);
 const A=x-.856;
 q.ctr(A,b+.438,z,.489,.849,.567,0x28292b,'trim',0,false,true);
 q.ctr(A,b+.892,z,.516,.064,.577,0x949e9c,'alum');
 for(let j=-3;j<=3;j++){
  q.ctr(A+j*.056,b+.932,z,.019,.018,.392,0x323637,'trim');
  q.ctr(A+j*.056,b+.956,z+Math.cos(j)*.094,.036,.021,.049,0xd7d3c5,'read');
 }
 for(let i=0;i<3;i++)q.ctr(A,b+.253+i*.21,z+.291,.411,.141,.029,0x151b1e,'rubber');
 q.ctr(x+.069,b+.376,.201,.196,.11,.056,0xbfbbb1,'trim');
 const knots=[q.pt(x+.069,b+.376,.229),q.pt(x+.054,b+.369,.312),q.pt(x+.171,b+.059,.474),q.pt(x-.137,b+.033,.614),q.pt(x-.49,b+.041,.973),q.pt(x-.49,b+.613,1.12)];
 const v=new T.CatmullRomCurve3(knots.map(p=>new T.Vector3(...p)));
 const l=v.getPoints(21);
 for(let i=0;i<21;i++)k.rod(l[i].toArray(),l[i+1].toArray(),.0067,metal,'rubber');
}
function bench(q,x,z,r,random,j){
 const {k,B:b,a}=q;
 const mahog=k.blend(0x955536,.084),w=1.596;
 q.ctr(x,b+.736,z,w,.044,.487,mahog,'wood',0,false,true);
 q.ctr(x,b+.724,z+.231,w,.022,.041,0x894a2a,'wood');
 q.ctr(x,b+.526,z-.185,w-.133,.341,.026,mahog,'wood',0,false,true);
 q.ctr(x,b+.693,z,w-.102,.044,.319,metal,'trim');
 for(let t of [-1,1]){
  q.ctr(x+t*.627,b+.387,z,.047,.63,.071,metal,'trim',0,false,true);
  q.ctr(x+t*.627,b+.057,z,.067,.082,.47,metal,'trim');
  q.ctr(x+t*.627,b+.658,z,.058,.077,.421,metal,'trim');
  for(let s of [-1,1])q.ctr(x+t*.627,b+.021,z+s*.194,.069,.041,.073,0x16191a,'rubber');
  for(let h of [.415,.624])q.beam(x+t*.637,b+h,z-.198,x+t*.637,b+h,z-.214,.0067,0xa8aba2,'alum','round');
  const u=x+t*.384,v=z+.519+(random()-.5)*.084;
  const theta=a+(random()-.5)*.136;
  const p=q.p(u,v);
  k.primitive('cantilever',p,b,1,1,1,0x656769,'alum',theta);
  k.primitive('highBack',p,b,.936,.876,.935,0x28282a,'textile',theta);
  k.seat(p,b,-a,'412 报告厅 · 听讲',.442);
  k.solidBox(p,b+.228,.433,.452,.452,theta);
  k.solidBox(q.p(u,v+.212),b+.687,.416,.496,.064,theta);
  k.shadow(p,b,1.14,.962,theta);
 }
 if((j+r)%3===0)paper(q,x+.248,z+.019,b+.759,random);
 if(j===0&&r>0||j===4&&r===2)waterBottle(q,x-.316,z-.121,b+.759);
 if(j===1&&r===3||j===6&&r===0)cup(q,x-.469,z-.052,b+.759);
 if(j===2&&r===1)book(q,x-.189,z,b+.759,0x334d64);
}
function hallTables(q){
 const {k,B:b,L}=q,r=seedRand(9011);
 for(let j=0;j<7;j++)for(let i=0;i<4;i++)bench(q,(i-1.5)*1.613-.216,2.661+j*1.173,i,r,j);
 const x=-3.121,z=2.642;
 k.cyl(q.p(x,z),b+.778,.111,.042,0x555959,'alum');
 k.cyl(q.p(x,z),b+.898,.028,.219,0x82837f,'alum');
 q.ctr(x,b+1.067,z,.262,.167,.034,0x262d31,'trim');
 q.ctr(x,b+1.069,z+.023,.236,.144,.012,0x3e4b53,'pane');
 k.cyl(q.p(x,z),b+1.17,.028,.049,black,'trim');
 plant(k,q.p(-q.w+.777,L-.753),b,1.588,0x4d795d);
}
export function fluidHall(q,projector){
 const {w,L,B:b,Y,k}=q;
 const cloth=shell(q);
 const lesson=flowLesson(q);
 whiteboard(q,0,.224,b+1.669,5.94,1.641);
 const screen=demo(q,'flow',.424,Y-.191,4.116,2.316,{lesson});
 projector(q,0,6.243);
 rostrum(q,screen);hallTables(q);
 k.lecture412={q,lesson,cloth,screen};
 q.spawn(q.banner,3.789,L-2.191,b,-.306,.419,b+1.755);
 q.spawn(q.banner+' · 讲台',-1.517,1.479,b,.319,L-1.576,b+1.329);
 route(q,q.banner+' · 右侧通道',[3.811,L-1.853,b],[[3.808,1.689],[.038,1.381],[-1.84,1.359]],b);
 route(q,q.banner+' · 对面窗帘',[-1.534,1.519,b],[[.074,1.597],[3.782,1.597],[3.782,L-.881],[-3.795,L-.882],[-4.178,L-1.84],[-4.178,2.371]],b);
}
