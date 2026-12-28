// Open display rooms, fitted to the measured 3.50 m bay, living depth and
// 2.30 m wet zone. Fittings are typical, with no occupants or room numbers.
import * as T from 'three';
import {PI,TAU,shift,at} from '../center/kit.js';
import {frame,surface} from '../gym/frame.js';
import {monitor,volume,smallItems} from '../center/furniture.js';
import {book,cup} from './appliances.js';
import {storey} from './plans.js';
import {ivory,iron,white,screen,balustrade} from './finishes.js';
const birch=0xe1c7a4,ply=0xdac09e,veneer=0xf2dcba,powder=0xbec6c7,chrome=0x9ba8a7,slate=0x516264;
const LINEN=[0x67899d,0xd4af7f,0x6a978b,0xc28980];
function anchor(f,x,z,y){
 const pivot=new T.Group();pivot.position.fromArray(f.pt(x,y,z));pivot.rotation.y=f.a;
 f.k.getZone().add(pivot);return pivot;
}
function hinge(f,x,z,b,d,h,label,panel=true,direction=1){
 const {k}=f;
 const hinge=anchor(f,x,z,b+.013);
 const u=x+d*.5;
 const binding=k.bind(hinge,()=>{
  const trim=panel?0x885939:iron,mat=panel?'wood':'alum';
  for(const X of [x+.036,x+d-.036])f.ctr(X,b+h/2,z,.072,h,.054,trim,mat);
  for(const level of [.126,h-.064])f.ctr(u,b+level,z,d,level<1?.237:.128,.055,trim,mat);
  f.ctr(u,b+h/2+.038,z,d-.132,h-.31,.033,panel?0xbc956c:0xabcbcc,panel?'wood':'glass');
  for(const t of [-1,1]){
   const handle=x+d-.102;
   f.ctr(handle,b+1.055,z+t*.039,.043,.162,.044,chrome,'steel');
   f.ctr(handle-.048,b+1.08,z+t*.067,.143,.024,.037,chrome,'steel');
   if(panel)for(const h of [.39,1.58,1.96])f.ctr(u,b+h,z+t*.021,d-.177,.017,.012,0x9e704e,'wood');
  }
 });
 let a=hinge.rotation.y;
 k.updaters.push(()=>{if(hinge.rotation.y===a)return;a=hinge.rotation.y;binding.dirty=true;});
 k.doors.push({pivot:hinge,angle:-PI*.498*direction,size:[d,h,.068],offset:[d*.5,h*.5,0],label});
}
function structure(f,b,L,title){
 const {k}=f;
 const H=b+storey-.188;
 k.zone='struct';
 for(const side of [-1,1]){
  f.wall(1.7*side,.046,1.7*side,L+2.24,b,H,.091,0xe7e1d4,'solid',true,true);
  f.wall(.566*side,.046,1.731*side,.046,b,H,.115,ivory,'stucco',true,true);
  f.ctr(.569*side,b+1.117,.046,.058,2.234,.166,0x724d39,'wood');
  f.ctr(1.655*side,b+.069,L/2+.037,.052,.133,L-.106,0xb6b09e,'solid');
 }
 f.ctr(0,b+2.21,.046,1.195,.079,.166,0x724d39,'wood');
 f.wall(-.6,.046,.6,.046,b+2.217,H,.115,ivory,'stucco');
 f.ctr(1.047,b+1.977,-.039,.69,.386,.076,iron,'alum');
 f.ctr(1.047,b+1.974,-.084,.617,.293,.02,0x8badaa,'pane');
 f.ctr(-1.035,b+1.571,-.031,.762,.227,.045,0x38554d,'read');
 f.sign(-.709,-.055,-1.366,-.055,b+1.575,.143,title,'#ffefc4');
 f.wall(.528,L,1.703,L,b,H,.113,white,'solid');
 f.wall(-1.691,L,.531,L,b+2.208,H,.108,ivory,'solid');
 f.ctr(-1.132,b+1.094,L,1.051,2.197,.033,0x9cb4b1,'glass',0,false,true);
 for(const u of [-1.64,-.612,.474])f.ctr(u,b+1.118,L,.076,2.236,.096,iron,'alum');
 f.ctr(-.578,b+2.212,L,2.179,.071,.106,iron,'alum');
 f.ctr(-.578,b+.032,L,2.178,.057,.105,iron,'alum');
 k.zone='suiteFit';
 surface(f,-1.655,.102,1.655,L-.043,b+.005,0xf0eddf,'porcelain',1/2.4);
 hinge(f,-.526,.056,b,1.051,2.166,'样板间房门');
 hinge(f,-.569,L+.005,b,1.001,2.162,'阳台玻璃门',false);
 // A ceiling rail and two folded linen curtains flank the glass.
 f.ctr(-.579,b+2.335,L-.157,2.082,.037,.054,0xb1b1a3,'steel');
 for(const x of [-1.408,.386])screen(f,x,b+1.203,L-.157,x<0?.478:.16,2.232,0xd6c7aa,'cloth',-1,false,'curtain');
 f.ctr(-.398,b+2.64,L-.133,.977,.307,.243,0xf7f1e2,'read');
 f.ctr(-.392,b+2.54,L-.257,.858,.054,.02,0x57645f,'alum');
 f.ctr(.011,b+2.666,L-.255,.044,.012,.014,0x59cd90,'line');
 f.ctr(.656,b+2.635,L-.093,1.124,.048,.056,0xbcb9ab,'alum');
 f.ctr(1.247,b+2.378,L-.094,.048,.556,.056,0xbcb9ab,'alum');
 f.ctr(1.247,b+2.104,L-.098,.117,.135,.089,white,'solid');
 f.ctr(-.863,b+1.213,.123,.156,.112,.058,white,'read');
 for(const x of [-.897,-.827])f.ctr(x,b+1.211,.158,.05,.082,.014,0xe3e4db,'read');
 // Lighting along the side of the room leaves the fan disk clear.
 for(const x of [-.858,.858])for(const z of [L*.31,L*.704]){
  f.ctr(x,H-.033,z,.163,.06,.938,0xbcbeb5,'alum');
  f.ctr(x,H-.069,z,.135,.022,.907,0xffe3a5,'lamp');
 }
 const master=k.light(f.p(0,L*.53),H-.435,16.4,5.3,0xffe0bd);
 const panel={o:f.p(0,0),a:f.a,L,on:true};
 (k.localLamps??=[]).push(panel);
 f.ctr(.887,b+1.208,.123,.103,.105,.058,0xeee9df,'read');
 f.ctr(.887,b+1.206,.157,.064,.087,.015,0xfefdfa,'desk');
 f.ctr(.887,b+1.227,.165,.027,.004,.003,0x97d5bb,'line');
 k.action(f.p(.887,.174),b+1.204,()=>panel.on?'关掉样板间照明':'打开样板间照明',()=>{
  panel.on=!panel.on;
  master.intensity=panel.on?16.4:0;
  return panel.on?'室内照明已开':'室内照明已关';
 },1.602);
}
function fans(f,b,L){
 const {k}=f,pivots=[];
 let state=0,rate=0;
 for(const z of L>5.6?[L*.265,L*.695]:[L*.5]){
  f.posts(0,z,b+2.617,b+2.956,.017,powder,false);
  f.posts(0,z,b+2.865,b+2.976,.063,0xe2e0ce,false);
  f.posts(0,z,b+2.58,b+2.684,.103,0xd7d6c6,false);
  f.posts(0,z,b+2.56,b+2.599,.086,powder,false);
  const pivot=anchor(f,0,z,b+2.624);
  const binding=k.bind(pivot,()=>{
   for(let j=0;j<3;j++){
    const a=j*TAU/3;
    f.ctr(.338*Math.cos(a),b+2.622,z-.338*Math.sin(a),.526,.017,.112,0xefe9d5,'alum',a);
    f.ctr(.117*Math.cos(a),b+2.619,z-.117*Math.sin(a),.123,.029,.049,0xc3bfae,'steel',a);
   }
  });
  pivots.push([pivot,binding]);
 }
 const names=['打开吊扇','加大风速','关闭吊扇'];
 k.action(f.p(-.86,.17),b+1.216,()=>names[state],()=>{state=(state+1)%3;return ['吊扇正在停转','吊扇已调到低速','吊扇已调到高速'][state];},1.934);
 const [cx,cz]=f.p(0,L/2);
 k.updaters.push((dt,t,camera)=>{
  if((!state&&rate<.003)||!camera||Math.hypot(camera.position.x-cx,camera.position.z-cz)>26)return;
  rate+=([0,4.556,8.33][state]-rate)*(1-Math.exp(-1.639*dt));
  for(const [pivot,binding]of pivots){pivot.rotation.y=(pivot.rotation.y-rate*dt)%TAU;binding.dirty=true;}
 });
}
function pillow(q,x,z,y,col,index){
 const {k}=q;
 const w=.911;
 k.primitive('mattress',q.p(x,z),y+.055,1.958,.113,w,0xf2f2df,'cloth',q.a);
 const sign=index%2?-1:1;
 k.primitive('pillow',q.p(x-sign*.745,z-.012),y+.165,.417,.154,.683,0xf5f0e3,'cloth',q.a+.026);
 for(let i=0;i<3;i++){
  const u=x+sign*(.635-.023*i);
  k.primitive('quilt',q.p(u,z),y+.134+i*.049,.59,.057,.806,col,'cloth',q.a+.013*i);
  if(i<2)q.beam(u+sign*(i%2?.288:-.288),y+.156+i*.049,z-.404,u+sign*(i%2?.288:-.288),y+.156+i*.049,z+.404,.047,col,'cloth','round');
 }
 for(let i=0;i<2;i++)q.ctr(x+sign*(.41+i*.042),y+.262,z,.013,.003,.784,0xc3d1c8,'cloth',.026);
}
function stool(q,x,z,b){
 const {k}=q;
 q.ctr(x,b+.445,z,.387,.025,.379,birch,'wood');
 q.ctr(x,b+.806,z+.168,.403,.164,.023,birch,'wood');
 for(const u of [x-.182,x+.182]){
  q.ctr(u,b+.229,z-.169,.024,.446,.024,powder,'alum');
  q.ctr(u,b+.446,z+.172,.023,.882,.023,powder,'alum');
  q.ctr(u,b+.116,z,.023,.022,.324,powder,'alum');
  for(const s of [-1,1])q.ctr(u,b+.015,z+s*.17,.034,.03,.034,iron,'solid');
 }
 k.solidBox(q.p(x,z+.025),b+.294,.366,.588,.337,q.a);k.seat(q.p(x,z),b,-q.a,'在宿舍书桌前坐下',.459);
 k.shadow(q.p(x,z),b,.939,.873,q.a);
}
function desk(q,x,z,b,i,high=false){
 const {k}=q;
 q.ctr(x,b+.741,z,1.328,.052,.679,veneer,'wood',0,false,true);
 q.ctr(x,b+.34,z-.319,1.327,.694,.027,birch,'wood');
 q.ctr(x+.648,b+.667,z,.027,1.33,.662,birch,'wood');
 q.ctr(x+.508,b+.375,z+.094,.261,.72,.482,ply,'wood');
 q.ctr(x+.508,b+.114,z+.353,.219,.182,.023,birch,'wood');
 q.ctr(x+.508,b+.616,z+.349,.217,.144,.034,veneer,'wood');
 q.ctr(x+.508,b+.629,z+.371,.082,.017,.032,chrome,'steel');
 q.ctr(x+.507,b+.235,z+.08,.211,.025,.443,birch,'wood');
 q.ctr(x,b+1.245,z-.302,1.322,.955,.021,0xe1ceb3,'wood');
 for(const v of [1.421,1.691])q.ctr(x,b+v,z-.198,1.323,.023,.289,birch,'wood');
 q.ctr(x+.362,b+1.231,z-.211,.022,.927,.227,birch,'wood');
 q.ctr(x+.507,b+1.094,z-.179,.275,.033,.271,veneer,'wood');
 q.ctr(x,b+1.402,z-.069,.594,.027,.043,0xffe8aa,'lamp');
 // A small collection of books in the shelf, with varying heights and colours.
 for(let j=0;j<10;j++){
  const h=.162+k.rand()*.068;
  const u=x-.584+j*.039,t=j%5;
  q.ctr(u,b+1.43+h/2,z-.177,.033,h,.16,[0x285e63,0xbb744f,0xe1cc97,0x746954,0x636f91][t],'read');
  q.ctr(u,b+1.454,z-.09,.023,.012,.016,0xf6deba,'read');
 }
 k.solidBox(q.p(x,z-.1),b+.377,1.326,.754,.493,q.a);
 const top=b+.768;
 if(i%3===0)monitor(k,q.p(x-.117,z-.04),top,q.a);
 else if(i%3===1)smallItems(k,q.p(x-.103,z+.057),top,q.a);
 else{
  volume(k,q.p(x-.348,z+.083),top,q.a+.213,0x4d8a8c);
  q.posts(x+.196,z-.142,top,top+.149,.054,0xad8254,false);
  for(let m=0;m<5;m++)q.beam(x+.196,top+.056,z-.139,x+.166+m*.019,top+.208+.059*k.rand(),z-.151,.006,0x345a5c);
 }
 if(i===0)book(q,x+.311,z+.096,top,0x944d3d);
 stool(q,x-.136,z+.621,b);
}
function wardrobe(q,u,b,operable=false,w=.613,h=1.698){
 const {k}=q;
 q.ctr(u,b+h/2,.028,w,h,.043,ply,'wood');
 for(const s of [-1,1])q.ctr(u+s*(w/2-.013),b+h/2,.33,.026,h,.623,birch,'wood');
 for(const v of [.141,.515,1.325,h-.016])q.ctr(u,b+v,.336,w,.023,.633,birch,'wood');
 const x=u-.006;
 q.ctr(x,b+.325,.652,w-.06,.347,.027,0xe0c69e,'wood');
 q.ctr(x+.196,b+.342,.673,.018,.113,.032,chrome,'alum');
 k.solidBox(q.p(u,.306),b+h/2,w,h,.615,q.a);
 if(operable){
  for(let i=0;i<3;i++){
   q.ctr(x,b+.579+i*.09,.379,w*.62,.092,.435,LINEN[i],'cloth');
  }
  for(let i=0;i<2;i++)q.ctr(x,b+1.39+i*.068,.394,w*.689,.058,.407,0xd8c299,'cloth');
  const pivot=anchor(q,x,.669,b+1.105);
  const binding=k.bind(pivot,()=>{
   q.ctr(x,b+1.105,.669,w-.052,1.139,.027,veneer,'wood');
   q.ctr(x+.184,b+1.124,.694,.019,.149,.032,chrome,'steel');
  });
  const geom={pivot,active:false,size:[w-.041,1.139,.042],offset:[0,0,0]};k.kinematics.push(geom);
  let open=false,t=0;
  k.action(q.p(x+.052,.688),b+1.183,()=>open?'拉回衣柜门':'推开衣柜门',()=>{
   open=!open;return open?'衣柜打开了':'衣柜合上了';
  },1.652);
  k.updaters.push(dt=>{
   if(t===(open?1:0))return;
   t=Math.min(1,Math.max(0,t+(open?1:-1)*dt/.566));
   pivot.position.fromArray(q.pt(x+w*.889*t*t*(3-2*t),b+1.105,.669));binding.dirty=true;geom.active=true;
  });
 }else{
  q.ctr(x,b+1.105,.661,w-.052,1.139,.027,veneer,'wood');
  q.ctr(x+.184,b+1.124,.686,.019,.149,.031,chrome,'steel');
 }
}
function upper(q,b,i){
 const {k}=q;
 for(const u of [-.989,.989])for(const v of [.058,.944]){
  q.ctr(u,b+1.038,v,.051,2.06,.047,powder,'alum');
  q.ctr(u,b+.019,v,.062,.036,.062,iron,'solid');
  q.ctr(u,b+2.084,v,.053,.035,.05,0x78807e,'alum');
 }
 for(const v of [.039,.947])q.ctr(0,b+1.739,v,2.011,.063,.044,powder,'alum');
 for(let i=-4;i<=4;i++)q.ctr(i*.205,b+1.723,.484,.044,.039,.91,powder,'alum');
 q.ctr(0,b+1.772,.49,2.014,.037,.881,0xc29c6e,'wood',0,false,true);
 pillow(q,0,.503,b+1.793,LINEN[i],i);
 for(const x of [-.996,.989])q.beam(x,b+2.022,.049,x,b+2.022,.948,.019,powder);
 for(const x of [-.853,-.46,.046,.482])q.beam(x,b+1.776,.955,x,b+2.091,.955,.014,powder);
 q.beam(-.853,b+2.092,.955,.483,b+2.092,.955,.019,powder);
 // The ladder is kept out of the chair and the central aisle.
 for(const x of [.608,.961])q.beam(x,b+.063,.986,x,b+1.823,.986,.017,chrome);
 for(let j=0;j<6;j++)q.ctr(.785,b+.243+j*.285,.986,.36,.034,.058,chrome,'alum');
 k.solidBox(q.p(.785,.946),b+.942,.396,1.842,.073,q.a);
 wardrobe(q,-.633,b,i===0);desk(q,.337,.354,b,i);
 k.shadow(q.p(0,.589),b,2.573,1.667,q.a);
}
function lowBed(q,b,i){
 const {k}=q;
 q.ctr(0,b+.204,.516,1.997,.355,.961,ply,'wood',0,false,true);
 for(const x of [-.484,.484]){
  q.ctr(x,b+.202,1.01,.946,.308,.023,veneer,'wood');
  q.ctr(x,b+.32,1.028,.149,.019,.023,chrome,'alum');
 }
 q.ctr(-.977,b+.446,.516,.041,.788,.984,birch,'wood');
 pillow(q,0,.518,b+.378,LINEN[i],0);
 k.seat(q.p(.104,.924),b,PI-q.a,'在床沿休息',.486);
}
function sink(f,y,z,total=2){
 const {k}=f;
 const u=-1.345;
 const holes=[];
 const radii=[.188,.237];
 for(let i=0;i<total;i++){
  const v=z+(i-(total-1)/2)*.942;
  const ring=(rx,rz)=>Array.from({length:30},(_,j)=>f.p(u+rx*Math.sin(j*TAU/30),v+rz*Math.cos(j*TAU/30)));
  holes.push(ring(...radii));
  const color=0xf7f4ed;
  const a=ring(.191,.242),d=ring(.143,.192),e=ring(.023,.023);
  for(let j=0;j<a.length;j++){
   const l=(j+1)%a.length;
   const pt=(p,h)=>[p[0],y+h,p[1]];
   k.face([pt(a[l],.856),pt(a[j],.856),pt(d[j],.719),pt(d[l],.719)],color,'read');
   k.face([pt(d[l],.719),pt(d[j],.719),pt(e[j],.689),pt(e[l],.689)],color,'read');
  }
  f.posts(u,v,y+.678,y+.694,.026,slate,false);
  f.posts(u,v,y+.338,y+.685,.032,0xe9e8df,false);
  f.beam(u,y+.34,v,-1.66,y+.309,v,.033,0xe9e8df,'solid');
  f.posts(-1.575,v,y+.858,y+1.038,.022,chrome,false);
  f.beam(-1.573,y+1.029,v,-1.408,y+1.019,v,.016,chrome,'steel','round');
  f.posts(-1.408,v,y+.987,y+1.026,.017,chrome,false);
  f.ctr(-1.564,y+1.049,v,.079,.019,.041,chrome,'steel');
  if(i===0){
   const flow=new T.Mesh(new T.CylinderGeometry(.0065,.008,1,9),new T.MeshStandardMaterial({color:0xa9d8dc,roughness:.132,transparent:true,opacity:.73}));
   flow.name='洗漱台水流';flow.position.fromArray(f.pt(-1.407,y+.842,v));flow.visible=false;k.getZone().add(flow);
   let time=0;
   k.action(f.p(-1.402,v),y+1.045,()=>time>0?'关上水龙头':'打开水龙头',()=>{
    time=time>0?0:5.15;flow.visible=time>0;return time?'水龙头将在五秒后自动关闭':'已关闭水龙头';
   },1.821);
   k.updaters.push((dt,t)=>{
    if(time<=0)return;
    time-=dt;
    const h=.293*Math.min(1,Math.max(0,time*7),Math.max(0,(5.15-time)*7));
    flow.position.y=y+.99-h/2;flow.scale.y=h;flow.scale.z=flow.scale.x=.921+.158*Math.sin(t*58);
    if(time<=0)flow.visible=false;
   });
  }
 }
 f.deck(-1.642,z-.976,-1.062,z+.976,y+.857,0x665f55,'solid',.048,holes,{edge:0x655f52,cast:false,collision:false});
 k.solidBox(f.p(u,z),y+.775,.585,.181,1.965,f.a);
 f.ctr(-1.627,y+.931,z,.05,.153,1.952,0x645f56,'solid');
 f.ctr(-1.638,y+1.56,z,.037,1.117,1.902,0xa9bcbc,'mirror');
 for(let j=0;j<3;j++){
  const v=z+.252+j*.075;
  f.posts(-1.426,v,y+.854,y+.977,.027,[0xc28455,0x8c9d96,0xddd9bd][j],false);
  f.posts(-1.426,v,y+.974,y+.995,.015,0x355a55,false);
 }
}
function washroom(f,b,L,n){
 const {k}=f;
 const v=L+2.3,H=b+storey-.188;
 k.zone='struct';
 f.wall(.521,v-.119,1.727,v-.119,b,H,.137,ivory,'stucco');
 f.wall(.522,L+.038,.522,L+.411,b,H,.075,ivory,'solid');
 f.wall(.522,L+1.295,.522,v-.061,b,H,.075,ivory,'solid');
 f.wall(.522,L+.41,.522,L+1.295,b+2.044,H,.077,ivory,'solid');
 f.wall(-1.718,v-.046,.532,v-.046,b,b+.14,.118,0xb7b1a5,'solid');
 balustrade(k,f.p(-1.67,v-.057),f.p(.489,v-.057),b+.126,1.056);
 screen(f,-.793,b+1.463,v+.451,.784,2.92,0xe2c0a7,'louver',1,true);
 f.ctr(1.082,b+.292,v+.152,.754,.534,.306,0xe1e4dc,'solid');
 screen(f,1.082,b+.295,v+.308,.749,.511,white,'ac');
 k.zone='suiteFit';
 surface(f,-1.636,L+.068,1.649,v-.095,b+.004,0x898c86,'porcelain',.833);
 f.ctr(-.539,b+2.47,v-.396,2.033,.019,.029,chrome,'steel');
 for(const u of [-1.527,.389])f.ctr(u,b+2.708,v-.396,.017,.52,.019,powder,'alum');
 screen(f,-1.479,b+1.253,v-.41,.326,2.384,0xf3e3ac,'cloth',-1,false,'curtain');
 sink(f,b,L+1.091,n===4?2:1);
 // Offset utility hatch, cistern, floor channel, squat pan and shower.
 f.ctr(1.111,b+.869,L+.214,.479,.344,.243,white,'read');
 f.posts(1.111,L+.198,b+.062,b+.712,.041,0xf1eddd,false);
 f.ctr(1.102,b+.039,L+.565,.463,.072,.719,0xeeeee8,'read');
 k.primitive('smooth',f.p(1.102,L+.565),b+.073,.269,.027,.429,0x8a9e9b,'solid');
 for(const x of [.923,1.298])for(let i=0;i<14;i++)f.ctr(x,b+.078,L+.289+i*.042,.087,.013,.011,0xcfcfc5,'read');
 f.ctr(1.622,b+1.491,L+.836,.054,.82,1.09,chrome,'steel');
 for(const t of [-1,1]){
  f.ctr(1.589,b+1.492,L+.836+t*.267,.028,.79,.514,0xb8c0c0,'brushed');
  f.ctr(1.565,b+1.492,L+.836+t*.043,.024,.164,.02,chrome,'steel');
 }
 f.ctr(1.624,b+1.148,L+1.784,.103,.052,.286,chrome,'steel');
 f.beam(1.566,b+1.149,L+1.701,1.566,b+2.109,L+1.701,.016,chrome,'steel');
 f.beam(1.566,b+2.092,L+1.701,1.381,b+2.092,L+1.701,.016,chrome,'steel');
 f.posts(1.381,L+1.701,b+2.042,b+2.086,.076,chrome,false);
 f.ctr(.525,b+2.024,L+.848,.102,.074,.919,iron,'alum');
 const q=frame(k,f.p(.524,L+.427),f.a-PI/2);
 hinge(q,0,0,b,.855,1.962,'卫浴磨砂门',false,-1);
 f.ctr(1.277,b+.021,L+1.94,.117,.029,.119,chrome,'steel');
}
export function suite(q,r,x,b,j,room,id){
 const {k}=q;
 const f=frame(k,q.p(x+1.75,-r.depth),q.a),L=r.depth-2.3,low=room.low;
 const title=room.beds===4?'四人样板间':low?'双人矮床样板':'双人样板间';
 structure(f,b,L,title);fans(f,b,L);
 for(const s of [-1,1]){
  const Q=z=>frame(k,f.p(s*1.658,z),f.a-s*PI/2);
  if(low){
   lowBed(Q(2.585+s*.68),b,s===1?1:0);
   const g=Q(s===1?.914:4.201);
   desk(g,0,.354,b,s===1?0:2);wardrobe(g,.979,b,false,.576);
  }else{
   upper(Q(L*.526-(room.beds===4?1.193:0)),b,s===1?1:0);
   if(room.beds===4)upper(Q(L*.526+1.193),b,s===1?3:2);
   else{
    const z=.422;
    const g=Q(z);
    wardrobe(g,0,b,false,.602);
    f.ctr(s*1.367,b+1.841,z,.592,.246,.589,ply,'wood');
   }
  }
  k.zone='suiteFit';
 }
 washroom(f,b,L,room.beds);
 f.spawn('湖畔 '+id+' 栋 · '+title,.034,.635,b,-.243,L+.108,b+1.21);
}
