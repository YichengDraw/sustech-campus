// Innovation Park 1 · room 619. Based on the institute's 2024 meeting
// photographs. The pair of long tables faces in, with a central row of plants.
import {PI,seedRand} from '../center/kit.js';
import * as T from 'three';
import {frame} from '../gym/frame.js';
import {plant} from '../center/furniture.js';
import {cup,book} from '../lakeside/appliances.js';
import {sheet} from './finishes.js';
import {route} from './body.js';
import {whiteboard,paper,wallClock,dispenser} from './furnishings.js';
import {windowReveal} from './reveal.js';
import {demo} from './screen.js';
const black=0x1c2226;
function timber(q){
 const {k,w,Y,B:b,L}=q;
 function ribs(f,start,end){
  if(end<=start)return;
  const n=Math.round((end-start)/.046);
  f.ctr((start+end)*.5,(Y+b)*.5,.011,end-start,Y-b,.067,0xcda771,'wood');
  for(let j=0;j<n;j++)f.ctr(start+(j+.5)*(end-start)/n,(Y+b)*.5,.044,.0047,Y-b,.0083,0x704e31,'trim');
  f.ctr((start+end)*.5,b+.061,.051,end-start,.118,.031,0x534232,'wood');
 }
 const wall=frame(k,q.p(0,.178),q.a);
 ribs(wall,-w+.086,w-.041);
 const west=frame(k,q.p(-w+.013,0),q.a+PI/2);
 ribs(west,-L+.162,-2.972);ribs(west,-.565,-.177);
 const back=frame(k,q.p(0,L-.171),q.a+PI);
 ribs(back,-w+.043,w-.068);
 wallClock(back,-.566,.074,b+2.495);
 for(let z of [5.167,12.677]){
  const board=frame(k,q.p(-w+.172,z),q.a+PI/2);
  whiteboard(board,0,0,b+1.557,3.325,1.514);
 }
}
function meshChair(q,x,z,angle,label){
 const {B:b,k}=q,r=frame(k,q.p(x,z),q.a+angle),p=r.p(0,0);
 k.primitive('cantilever',p,b,.945,.958,.985,0x8d928d,'alum',r.a);
 k.primitive('smooth',p,b+.439,.493,.084,.465,0x26282c,'textile',r.a);
 for(let j of [-1,1]){
  r.beam(j*.218,b+.421,.154,j*.227,b+.946,.279,.012,0x919595,'alum');
  r.ctr(j*.239,b+.645,.015,.061,.04,.374,black,'trim');
 }
 for(let h of [.526,.957]){
  const v=.181+(h-.526)*.206;
  r.beam(-.224,b+h,v,.224,b+h,v,.014,black,'rubber');
 }
 r.k.face([r.pt(-.225,b+.523,.178),r.pt(.225,b+.523,.178),r.pt(.225,b+.96,.276),r.pt(-.225,b+.96,.276)],0x26292d,'blinds',[[0,0],[1,0],[1,1],[0,1]]);
 k.seat(p,b,-r.a,label,.469);
 k.solidBox(p,b+.232,.455,.461,.469,r.a);
 k.solidBox(r.p(0,.224),b+.717,.444,.476,.089,r.a);
 k.shadow(p,b,1.024,.937,r.a);
}
function stationery(q,x,z,y,index,rnd,screen,laptop){
 const {k}=q;
 const t=frame(k,q.p(x,z),q.a);
 // Loose paper, a tissue box, the ribbed cardboard coffee sleeve, bottled water.
 if(index===3||index===14)laptop(t,.025,.044,y,.017,screen.id);
 else if(index%5!==2)paper(t,-.056,.104,y,rnd);
 else book(t,-.053,.115,y,index===7?0x732b29:0x2d3d52);
 if(index%2===0){
  t.ctr(.221,y+.036,-.127,.178,.071,.112,0x80aec8,'desk');
  t.ctr(.222,y+.064,-.126,.179,.022,.112,0x9acddb,'desk');
  t.ctr(.221,y+.076,-.125,.116,.004,.057,0xe1e2dd,'desk');
  t.ctr(.223,y+.091,-.127,.085,.033,.013,0xf6f6f3,'percale',.116);
 }
 if(index%3!==1){
  t.posts(-.245,.119,y,y+.099,.042,0xeae5d8,false);
  t.posts(-.245,.119,y+.013,y+.076,.043,0xb89766,false);
  t.posts(-.245,.119,y+.098,y+.111,.045,0xf8f5ed,false);
 }
 const x0=-.222,z0=-.087;
 k.cyl(t.p(x0,z0),y+.066,.037,.132,0xb3cada,'pane');
 k.cyl(t.p(x0,z0),y+.139,.024,.031,0x99afc9,'pane');
 k.cyl(t.p(x0,z0),y+.16,.016,.018,0x3c5b96,'rubber');
 k.cyl(t.p(x0,z0),y+.072,.039,.059,0xb7cced,'read');
 k.cyl(t.p(x0,z0),y+.087,.04,.018,0x547aad,'read');
 if(index%4===0){
  t.ctr(.067,y+.028,-.229,.151,.055,.044,0xeae9e2,'read');
  t.ctr(.063,y+.032,-.253,.073,.009,.004,0x576063,'read');
 }
}
function desk(q,x,z,y,length){
 const {k,B:b}=q;
 q.ctr(x,y-.024,z,length-.003,.047,.664,0xe8e0d3,'desk',0,false,true);
 q.ctr(x,y-.264,z-.264,length-.073,.401,.046,0xbabbb6,'desk',0,false,true);
 for(let t of [-1,1]){
  const u=x+(length*.5-.18)*t;
  q.ctr(u,b+.375,z-.047,.065,.684,.065,0x797978,'alum');
  q.ctr(u,b+.056,z,.083,.077,.589,0x797978,'alum');
  for(let j of [-1,1])q.ctr(u,b+.028,z+.242*j,.066,.049,.074,black,'rubber');
 }
 k.shadow(q.p(x,z),b,length+.18,1.017,q.a);
}
function tables(q,screen,laptop){
 const {k,B:b,Y,L,w}=q;
 const top=b+.758,rnd=seedRand(213142),v=L*.498,half=5.376;
 const names=q.label+' · 会议席';
 for(let sign of [-1,1]){
  const side=frame(k,q.p(sign*.995,v),q.a+sign*PI/2);side.B=b;
  for(let i=-3;i<3;i++)desk(side,(i+.5)*half/3,0,top,half/3);
  for(let i=0;i<12;i++){
   const u=(i-5.5)*half/6;
   meshChair(side,u,.68+rnd()*.037,rnd()*.11-.052,names);
   stationery(side,u,0,top,i+(sign===1?12:0),rnd,screen,laptop);
  }
  const end=frame(k,q.p(0,v+sign*(half+.334)),q.a+(sign===1?0:PI));end.B=b;
  for(let t of [-1,1])desk(end,t*.664,0,top,1.328);
  for(let i=-1;i<=1;i++){
   meshChair(end,i*.873,.692,rnd()*.114-.067,names);
   if(i===0)laptop(end,.027,.047,top,-.044,screen.id);else if(i===1)cup(end,.934,.119,top);
  }
  for(let j=0;j<12;j++)meshChair(q,sign*(w-.731),3.627+j*.989,sign*PI*.5,q.label+' · 旁听');
 }
 const n=10;
 for(let i=0;i<n;i++)plant(k,q.p((rnd()-.5)*.139,v+(i+.5-n/2)*.992),b,1.092+rnd()*.284,i%2?0x366143:0x315841);
}
function secondScreen(q,screen){
 const {B:b,k,w}=q;
 const panel=frame(k,q.p(w-1.599,.985),q.a-.329);
 const x=0,id=screen.id;
 panel.ctr(x,b+1.626,0,2.338,1.366,.128,0x171718,'trim',0,false,true);
 panel.ctr(x,b+1.621,.071,2.263,1.279,.026,0x1c2021,'pane');
 for(let t of [-1,1]){
  panel.ctr(t*.623,b+.613,0,.056,1.181,.064,0x444443,'trim');
  panel.ctr(t*.623,b+.067,0,.077,.061,.739,0x313334,'trim');
  for(let s of [-1,1])panel.beam(t*.623-.031,b+.042,s*.317,t*.623+.03,b+.042,s*.317,.043,black,'rubber','disc');
 }
 k.solidBox(panel.p(0,0),b+.498,1.546,.993,.354,panel.a);
 panel.ctr(.0,b+.975,.087,.539,.043,.054,0x8c9290,'alum');
 panel.ctr(.183,b+.963,.116,.038,.011,.008,0x57a088,'line');
 let active=false;
 const layer=new T.Mesh(new T.PlaneGeometry(2.255,1.266),screen.mat);
 layer.position.fromArray(panel.pt(0,b+1.627,.087));layer.rotation.y=panel.a;
 k.getZone().add(layer);layer.visible=false;
 k.action(panel.p(0,.179),b+1.116,()=>active?'关闭侧屏':'同步侧屏',()=>{
  active=!active;layer.visible=active;
  return active?'侧屏已同步。':'侧屏已关闭。';
 },1.93);
}
export function seminar619(base,{projector,control,laptop}){
 const {k,B:b,Y,w,L}=base;
 windowReveal(base,'oak');
 base.frontOpposite=true;
 const q=Object.assign(Object.create(base),frame(k,base.p(0,L),base.a+PI));q.B=b;
 timber(q);
 const screen=demo(q,'multipurpose',.379,Y-.184,3.701,2.081);
 projector(q,0,4.96);control(q,-2.726,.318,screen);
 const webcam=frame(k,q.p(2.184,.318),q.a);
 webcam.ctr(0,b+2.856,0,.189,.071,.194,black,'trim');
 webcam.posts(.0,.012,b+2.872,b+3.018,.066,black,false);
 webcam.beam(0,b+2.966,.023,0,b+2.966,.107,.046,0x2d3236,'rubber','round');
 secondScreen(q,screen);tables(q,screen,laptop);
 dispenser(q,-w+.663,L-.799,b);
 q.spawn(q.banner,.099,L-1.345,b,.41,.467,b+1.593);
 q.spawn(q.banner+' · 汇报席',.011,1.188,b,-.319,L-3.271,b+1.36);
 route(q,q.banner+' · 双侧通道',[-w+.699,1.781,b],[[-3.05,1.791],[-3.05,L-1.432],[2.944,L-1.432],[2.944,2.135],[.171,1.31]],b);
}

