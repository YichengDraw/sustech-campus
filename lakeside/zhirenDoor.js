// Narrow shopfront mullions and double doors in the glazed ground floor.
import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {PI} from '../center/kit.js';
export function finishDoor(k){
 const leaves=k.doors.slice(-2);
 const delta=new T.Vector3(),turn=new T.Quaternion();
 for(const d of leaves){
  // Stop both leaves before the physics motor would nudge someone out
  // of the doorway. Reopening uses the normal paired-door controller.
  d.guard=(point,height,radius)=>{
   if(Math.abs(point.y-d.center.y)>(height+d.size[1])*.5)return false;
   turn.copy(d.rot).invert();
   delta.copy(point).sub(d.center).applyQuaternion(turn);
   const across=Math.max(0,Math.abs(delta.x)-d.size[0]/2);
   const depth=Math.max(0,Math.abs(delta.z)-d.size[2]/2);
   if(Math.hypot(across,depth)>=radius+(d.open?.009:.111))return false;
   if(!d.open)for(const other of leaves)other.open=true;
   return true;
  };
  const [bars,pane]=d.pivot.children;
  bars.material.color.setHex(0x596161);
  const size=pane.geometry.parameters;
  pane.geometry.dispose();
  pane.geometry=new T.PlaneGeometry(size.width,size.height);
  pane.material.dispose();
  pane.material=k.mm.swingGlass;
 }
}
export function officeTrim(q,width){
 const {k,w,d,i}=q;
 const x=i-width/2,X=i+width/2;
 const c=0x30383a;
 for(const h of [x*.5,X+(w-X)*.5]){
  const W=h<x?x:w-X;
  q.ctr(h,.851,.019,W,.037,.054,c,'alum');
 }
 for(const u of [0,w])q.ctr(u,2.125,.045,.083,4.143,.056,c,'alum');
 const ww=x/3;
 q.ctr(ww/2,3.911,.032,ww-.03,.67,.093,0x252e30,'alum');
 for(let n=0;n<9;n++)q.ctr(ww/2,3.605+n*.074,.091,ww-.049,.028,.056,0x565f5f,'brushed');
 q.sign(x+.045,.064,i-.03,.064,2.799,.144,'致仁书院','#afb6b1');
 q.sign(x+.063,.064,i-.059,.064,2.599,.159,'办公室','#afb6b1');
 q.sign(i+.033,.064,X-.031,.064,2.832,.119,'OFFICE OF','#adb3b2');
 q.sign(i+.05,.064,X-.048,.064,2.684,.114,'ZHIREN','#adb3b2');
 q.sign(i+.047,.064,X-.048,.064,2.535,.111,'COLLEGE','#adb3b2');
 const side=frame(k,q.p(w,0),q.a+PI/2);
 side.ctr(d*.5,.852,.021,d-.012,.037,.054,c,'alum');
 notices(q);
}

// Original prints for the notice strip, not photographs. The blue facade,
// green book fair, navy and ochre arrangement follow view 568.
function graphics(c,w,h){
 const tau=Math.PI*2;
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}
 function label(text,x,y,size,color,limit=218){
  c.fillStyle=color;
  c.font='bold '+size+'px "Noto Sans CJK SC","PingFang SC",sans-serif';
  c.fillText(text,x,y,limit);
 }
 function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill();}
 function poly(p,col){c.fillStyle=col;c.beginPath();c.moveTo(...p[0]);for(const v of p.slice(1))c.lineTo(...v);c.closePath();c.fill();}
 function facade(s){
  const dark=s?'#222c3a':'#405463',light=s?'#c9c4ac':'#ece8d6';
  const g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#559ac3');g.addColorStop(.64,'#d3e0e1');g.addColorStop(1,'#b3bfbc');
  box(0,0,256,512,g);
  for(let x=55;x<192;x+=25){
   let y=104+.002*(x-122)**2;
   disc(x,y,18,'#ffffff36');
  }
  poly([[72,231],[257,89],[257,448],[75,432]],light);
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   const a=i*.2,b=a+.154,l=77+184*a,r=77+184*b;
   const lo=232+37*j-a*(142-24*j),hi=232+37*j-b*(142-24*j);
   poly([[l,lo],[r,hi],[r,hi+34*b+21],[l,lo+34*a+21]],dark);
   if((i+2*j)%3)poly([[l+14,lo-4],[l+22,lo-8],[l+22,lo+24+31*a],[l+14,lo+29+31*a]],'#ba7255');
  }
  box(0,440,256,72,'#26394c');
  for(let i=0;i<194;i++)disc((76*Math.sin(i*71.4)+66),408+Math.cos(i*25.61)*44+Math.sin(i*.713)*8,4+i%9,['#a54859','#d68e8d','#ce576e','#78464a','#603c4c'][i%5]);
  label('湖畔',21,81,32,'#ffffff');
  label('LAKESIDE',23,104,12,'#eff8fb');
  label('致仁书院',155,492,20,'#f0f4f7');
 }
 facade(false);
 c.save();c.translate(256,0);
 box(0,0,256,512,'#57bfbc');
 disc(126,152,94,'#f0ebc3');
 disc(126,152,78,'#22a4ad');
 for(let j=0;j<6;j++){
  let x=73+17*j,y=112+24*Math.cos(j*.32);
  box(x,y,14,62,['#275368','#d59633','#eee990'][j%3]);
  box(x+1,y+17,12,5,'#f9e7be');
 }
 for(let i=0;i<3;i++){
  poly([[35,195+i*8],[95,185+i*8],[130,192+i*8],[130,211+i*8],[97,206+i*8],[35,213+i*8]],'#d2a342');
  poly([[221,195+i*8],[157,185+i*8],[126,192+i*8],[126,211+i*8],[157,206+i*8],[221,213+i*8]],'#f2d169');
 }
 label('湖畔阅读',26,299,39,'#ffffff');
 label('READING TOGETHER',29,325,17,'#164a5e');
 for(let j=0;j<8;j++)box(29,367+j*12,101+(j*137)%86,4,'#277d82');
 label('致仁书院',137,492,18,'#115562');c.restore();
 const names=['书院生活','湖畔四季','创意工坊','运动时光','致仁书院','校园生活'];
 for(let j=0;j<6;j++){
  const i=j+2;
  c.save();c.translate(i%4*256,Math.floor(i/4)*512);
  if(j===1){facade(true);c.restore();continue;}
  let navy=['#1f3054','#335479','#283d6a','#627da4','#c2d3d7','#385a77'][j],paper=j===4?'#34515a':'#e4ecee';
  box(0,0,256,512,navy);
  label('SUSTech',19,42,19,paper);
  label(names[j],17,107,41,paper);
  label('ZHIREN COLLEGE',18,139,17,paper);
  box(15,162,226,229,paper);
  if(j===0){
   for(let i=0;i<6;i++){
    const x=52+74*(i%3),y=212+117*Math.floor(i/3);
    disc(x,y,23,'#4c6575');disc(x,y,18,'#bfced2');
    disc(x+3,y-3,11,'#476c88');box(x-22,y+32,44,7,'#6e8997');
   }
  }else{
   for(let i=0;i<7;i++){
    const y=180+i*16;
    poly([[30,295],[75,y],[126,229],[174,302-i*7],[226,y+51],[226,365],[30,365]],['#87a4b5','#2a536b','#5a8693','#557f91','#5e6378','#386380','#2f4c67'][i]);
   }
   disc(171,224,26,j===3?'#d47868':'#dab677');
  }
  for(let i=0;i<5;i++)box(17,416+i*11,137+(67*i+j*51)%83,3.1,paper);
  label('致仁书院',165,497,17,paper);c.restore();
 }
}
function notices(q){
 const {k,w,d}=q,mat='zhirenPrint';
 k.mm[mat]=new T.MeshStandardMaterial({map:texture(1024,1024,graphics),roughness:.491,metalness:.016,side:T.FrontSide});
 const post=(f,x,i,W=.549,y=1.37)=>{
  const z=.041,lo=y-W*.901,hi=y+W*.901;
  const u=i%4*.25+.0015,v=1-.5*Math.floor(i/4)-.0015;
  f.ctr(x,y,z-.012,W+.009,hi-lo+.009,.008,0xbfc1b9,'solid');
  // Paper seen through the glass from the inside. Four adhesive corners,
  // a warm reverse tint and a faint line of show-through on the heavier ink.
  for(const du of [-1,1])for(const dv of [-1,1]){
   const v=x+du*(W/2-.021),py=y+dv*(W*.901-.028);
   f.ctr(v,py,.024,.037,.054,.001,0xa4a593,'read');
   f.ctr(v,py-.002*dv,.023,.027,.043,.001,0xc4c4b7,'read');
  }
  f.ctr(x,y-.894*W,.024,W,.014,.001,0xaead9f,'solid');
  f.ctr(x,y-.557*W,.023,W*.85,.006,.001,0xb4bbb7,'solid');
  f.k.face([f.pt(x-W/2,lo,z),f.pt(x+W/2,lo,z),f.pt(x+W/2,hi,z),f.pt(x-W/2,hi,z)],0xb7c3c9,mat,[[u,v-.497],[u+.247,v-.497],[u+.247,v],[u,v]]);
  for(const side of [-1,1])f.ctr(x+side*(W*.5-.026),y+.901*W,z+.003,.031,.047,.003,0x847d73,'brushed');
 };
 post(q,1.791,0,.591);post(q,3.977,1,.594);
 const side=frame(k,q.p(w,0),q.a+PI/2);
 for(let j=0;j<9;j++)post(side,(j+.497)*d/11,j===7?2:j%8,.57,1.381);
 q.ctr(5.31,1.734,.036,.284,.186,.009,0x21715e,'read');
 q.sign(5.18,.044,5.44,.044,1.747,.084,'办公室','#d3e6e3');
}

// Clear cabinet return next to the recessed hall. Dimensions inferred from
// the paired vending fronts, floor joint and adjacent glazing modules.
function cabinet(q,u,z,W,D,H,color,n){
 const {k}=q;
 const base=.083,face=z+D*.5,t=base+H;
 q.ctr(u,.056,z,W-.029,.065,D-.027,0x303531,'rubber');
 const slab=(x,y,l,w,h,d,c,m='brushed')=>q.ctr(x,y,face+l,w,h,d,c,m);
 q.ctr(u,base+H/2,z,W,H,D,color,'alum',0,true,true);
 slab(u,t-.103,.007,W-.025,.186,.023,n?0x4b4f4d:0xece6d9);
 slab(u,t-.21,.021,W-.019,.016,.014,0xc4c0b8);
 slab(u,t-.643,.016,W-.037,.802,.034,0x213336,'read');
 slab(u-.061,t-.656,.038,W-.184,.755,.014,0x424d49);
 slab(u+W*.5-.069,t-.427,.054,.09,.143,.016,0x0f252c,'rubber');
 slab(u+W*.5-.069,t-.404,.064,.08,.084,.007,0x9dbbb7,'line');
 for(let j=0;j<5;j++)slab(u+W*.5-.069,t-.518-j*.039,.059,.064,.023,.011,j===4?0xaf6659:0xadaea3);
 const nc=n?4:5;
 const colors=[0xa66046,0xcdbc80,0x7599a1,0x456371,0x8f3536,0xb38d48];
 for(let i=0;i<4;i++){
  const h=t-.985+i*.186;
  slab(u-.059,h,.066,W-.171,.019,.082,0x969c91);
  slab(u-.059,h-.007,.111,W-.166,.013,.009,0xd5c3a2);
  k.zone='services';
  for(let j=0;j<nc;j++){
   const cx=u-.058+((j+.5)/nc-.5)*(W-.189);
   const r=Math.min(.03,(W-.19)/(2.533*nc));
   q.posts(cx,face+.077,h+.011,h+.127,r,colors[(j*2+i+n)%6],false);
   q.posts(cx,face+.077,h+.093,h+.113,r*1.07,0xe1ddd4,false);
   q.posts(cx,face+.077,h+.127,h+.152,r*.59,0xaaa89d,false);
   q.posts(cx,face+.077,h+.147,h+.153,r*.642,0x939e94,false);
  }
  k.zone='shops';
 }
 slab(u-.06,t-.643,.113,W-.162,.789,.004,0xb9d4d9,'glass');
 slab(u,base+.306,.008,W-.112,.151,.021,0x233134,'rubber');
 slab(u,base+.368,.029,W-.097,.016,.045,0xadb4aa);
 for(let j=0;j<5;j++)slab(u,base+.05+j*.019,.016,W-.137,.009,.017,0x394346);
 if(n){
  slab(u-.009,base+.611,.015,W-.019,.388,.045,0xe78275,'read');
  slab(u+.048,base+.657,.039,W*.427,.104,.019,0xd0c3a0);
  q.sign(u-W*.454,face+.028,u+W*.454,face+.028,t-.104,.08,'冷 饮','#e6e4cf');
 }
 k.shadow(q.p(u,z),.075,W*1.44,D*1.53,q.a);
}
export function hallFront(f){
 const {k}=f;
 k.zone='shops';
 // Recess beside the lift lobby, bounded by the open aisle to its east
 // and the solid eastern wall of the coffee corner to its west.
 f.ctr(48.153,2.201,19.459,.916,4.269,2.304,0xe6e3d9,'stucco',0,true,true);
 // The dark return is viewed very obliquely from the square. Keep the
 // existing doors, paired pivots and actual through route behind this jamb.
 const inset=frame(k,f.p(48.681,20.579),f.a+PI/2);
 const recess=2.177;
 inset.ctr(recess/2,1.694,-.049,recess,3.234,.039,0x151b1f,'read');
 const black=0x1c282a;
 for(let i=0;i<5;i++){
  const u=recess*i*.25,U=recess*(i+1)*.25;
  inset.ctr(u,1.724,.018,.052,3.256,.076,black,'alum');
  if(i===4)break;
  k.panel(inset.p(u,0),inset.p(U,0),.118,.118,3.351,3.351,0x5a7b80,'studyGlass');
 }
 for(const b of [.116,1.097,2.54,3.363])inset.ctr(recess*.5,b,.019,recess,.062,.074,black,'alum');
 inset.ctr(recess*.5,3.801,-.037,recess,.879,.139,0xe5e2d3,'stucco',0,true);
 inset.ctr(recess*.5,.086,.032,recess,.071,.179,0x747568,'solid');
 inset.ctr(.111,1.431,.087,.036,.647,.079,0x354042,'brushed');
 for(const b of [1.152,1.71])inset.ctr(.111,b,.057,.036,.037,.112,black,'alum');
 f.ctr(47.497,.166,20.769,2.352,.189,.081,0xb1ac9c,'solid');
 f.ctr(47.497,2.166,20.72,2.362,4.216,.223,0xeee9de,'stucco',0,true,true);
 f.ctr(47.497,4.196,20.728,2.389,.277,.239,0xe4ddcb,'stucco',0,true);
 f.sign(46.795,20.845,47.974,20.845,3.102,.087,'湖 畔 宿 舍','#443f38');
 f.sign(46.903,20.845,47.865,20.845,2.922,.095,'LAKESIDE','#3b3932');
 f.sign(46.907,20.845,47.865,20.845,2.32,.861,'1','#262725');
 f.sign(46.67,20.845,48.106,20.845,1.842,.151,'南方科技大学','#2a2c26');
 f.sign(46.734,20.845,48.04,20.845,1.714,.063,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','#45483f');
 f.sign(46.309,20.621,46.309,20.826,2.418,.381,'1','#292a28');
 // Preserve the full width of the lobby door. The metal pipework turns
 // into the cream return above, with dark sleeves at the saddle clips.
 k.zone='shops';
 for(const [i,z] of [20.159,20.28,20.395].entries()){
  const x=51.374-i*.117,r=.041+i*.003;
  const H=3.146-i*.034,bend=.094;
  f.posts(x,z,.087,H-bend,r,0xd7d5c6,false);
  for(let j=0;j<6;j++){
   const arc=t=>[x+bend*(1-Math.cos(t)),H-bend+bend*Math.sin(t),z];
   f.beam(...arc(PI*j/12),...arc(PI*(j+1)/12),r,0xd6d4c5,'alum','round');
  }
  f.beam(x+bend,H,z,51.803,H,z,r,0xd6d4c5,'alum','round');
  for(const y of [1.781,2.563]){
   f.posts(x,z,y-.018,y+.018,r+.006,0x505752,false);
   f.ctr((x+51.782)/2,y,z,51.782-x,.024,.023,0x7d7d72,'brushed');
  }
 }
 f.ctr(51.734,2.217,20.479,.094,4.285,.468,0xede9d8,'stucco',0,true,true);
 f.ctr(51.733,.181,20.515,.101,.19,.456,0xb5b0a5,'solid');
 const turn=frame(k,f.p(51.228,20.862),f.a+.609);
 cabinet(turn,-.243,.014,.451,.406,1.629,0xdddcd0,0);
 cabinet(turn,.223,0,.457,.419,1.696,0xe3786e,1);
 // A freestanding white cooler sits below the building numeral.
 const cool=frame(k,f.p(47.489,21.224),f.a+.129);
 const frameInk=0x313b3e;
 cool.ctr(0,.813,0,1.048,1.537,.632,0xdcdcd5,'solid',0,true,true);
 cool.ctr(0,.043,0,.952,.046,.571,0x3f4542,'rubber');
 cool.ctr(-.069,.986,.325,.586,.997,.039,0x394542,'brushed');
 for(let i=0;i<8;i++)cool.ctr(-.074,.555+.123*i,.348,.514,.106,.033,frameInk,'rubber');
 for(let i=0;i<2;i++)cool.ctr(-.373+i*.63,.982,.354,.032,1.077,.032,0xeee9e0,'brushed');
 cool.ctr(.307,1.269,.343,.161,.341,.039,0x1b2a31,'rubber');
 cool.ctr(.307,1.33,.364,.133,.175,.012,0x325059,'read');
 cool.ctr(.307,1.02,.347,.131,.031,.024,0x384444,'steel');
 for(let v of [.138,.207,.276])cool.ctr(0,v,.321,.785,.015,.023,0x5f6666,'alum');
 k.shadow(cool.p(0,0),.075,1.425,1.332,cool.a);
 // Reveal, downstand and the narrow aluminium trims at the shadow line.
 f.ctr(50.282,4.147,19.476,2.824,.306,2.441,0xe2e0d5,'stucco',0,true);
 for(const x of [49.071,49.436,49.801]){
  f.beam(x,3.853,18.348,x,3.853,20.516,.054,0xcfcabb,'alum','round');
  f.beam(x,3.853,20.518,x,3.963,20.568,.054,0xcfcabb,'alum','round');
 }
 f.ctr(50.316,3.962,20.569,2.677,.063,.076,0x9e9987,'alum');
 f.ctr(49.564,2.073,20.552,.223,4.018,.298,0xece9d8,'stucco',0,true,true);
 f.ctr(49.544,.152,20.552,.259,.192,.329,0x948e7f,'solid');
 f.ctr(49.544,1.77,20.711,.173,.378,.018,0xbe5752,'read');
 f.ctr(49.544,1.993,20.711,.173,.071,.018,0x857267,'read');
 f.ctr(49.544,2.076,20.711,.173,.074,.018,0xd5d6d2,'read');
 f.ctr(49.435,1.043,20.557,.039,1.904,.249,0xa64254,'read');
 for(let i=0;i<4;i++){
  const y=1.417+i*.137;
  f.ctr(51.597,y,19.152,.026,.119,.179,i===3?0xd2c6af:0x963c36,'read');
 }
 k.zone='shops';
}
