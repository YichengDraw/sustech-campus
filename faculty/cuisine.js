import {PI,TAU,seeded} from './frame.js';
const steel=0xc0c3bf,ink=0x2a2b29,white=0xf2efe7;
const grains=[0xb58141,0xc99953,0xe4b570,0xc08d52,0xb9874e];

// Chrome and walnut coffee service below the hanging glasses.
export function espresso(s,x,z,h=1.071){
 const b=s.sub(x,h,z);
 const steelTop=0xd0d1cb;
 for(let e of [-1,1]){
  b.box(e*.307,.031,0,.066,.062,.342,ink,'inside');
  b.shape('table',e*.344,.262,-.046,.048,.431,.386,ink,'lacquer');
  b.box(e*.319,.245,.159,.044,.284,.053,steel,'steel');
 }
 b.box(0,.198,-.12,.691,.348,.173,0x514d45,'inside');
 b.box(0,.247,-.023,.649,.256,.036,0x9b9b91,'steel');
 b.shape('table',0,.391,-.021,.766,.177,.465,ink,'lacquer');
 b.box(0,.411,.213,.737,.144,.044,steelTop,'steel');
 b.shape('table',0,.482,-.019,.724,.027,.448,steel,'steel');
 b.box(0,.081,.055,.664,.067,.338,0x4f4e48,'inside');
 for(let a=0;a<26;a++)b.box((a-12.5)*.024,.118,.093,.009,.006,.239,steel,'steel');
 for(let dir of [-1,1]){
  const u=dir*.154;
  b.pipe(u,.303,.134,.056,.082,steelTop,'steel',12,.89);
  b.pipe(u,.256,.134,.049,.027,ink,'lacquer',12);
  b.rod([u,.265,.159],[u+dir*.119,.265,.278],.013,ink,'inside');
  b.pipe(u,.232,.133,.013,.028,steel,'steel',10);
  for(let i=-2;i<=2;i++){
    b.rod([u+i*.038,.397,.233],[u+i*.038,.397,.248],.012,i===0?0xebc389:ink,'inside',9)
  }
  for(let j=0;j<=1;j++){
   const t=dir*(.149+j*.092);
   b.shape('teacup',t,.498,-.029,.084,.074,.084,white,'fitting');
   b.shape('thin',t+.043,.537,-.029,.039,.043,.065,white,'fitting')
  }
 }
 b.rod([-.29,.316,.172],[-.351,.201,.274],.009,steel,'steel');
 b.rod([-.351,.201,.274],[-.356,.107,.279],.009,steel,'steel');
 b.box(0,.426,.237,.051,.038,.01,0x6aa3ab,'strip')
}
export function barrel(s,x,z,h=1.071){
 const b=s.sub(x,h,z),r=.162;
 b.pipe(0,.209,0,r,.418,0xd4aa69,'inside',20,.896);
 for(let j=0;j<20;j++){
   const m=b.sub(0,0,0,TAU*j/20);
   m.beam(0,.02,r-.002,0,.394,r-.015,.043,.012,grains[(j*3)%5],'lacquer')
 }
 b.pipe(0,.423,0,.148,.024,0xc69551,'lacquer',20);
 b.pipe(0,.448,0,.036,.038,0x865339,'lacquer',12);
 for(let [y,rad] of [[.041,.172],[.331,.159]])b.pipe(0,y,0,rad,.028,0x564432,'steel',20);
 b.rod([.14,.112,0],[.213,.112,0],.015,steel,'steel');
 b.pipe(.207,.109,0,.019,.06,steel,'steel',10);
 b.box(.207,.148,0,.046,.018,.031,ink,'inside')
}
export function glassRack(s,x,y,z,w,d){
 const r=s.sub(x,y,z),v=0xb5c1c2;
 r.box(0,.681,0,w+.624,.288,d+.349,0xb18450,'lacquer');
 for(let side of [-1,1]){
   for(let h of [.012,.093,.239,.484]){
     r.box(0,h,side*d/2,w,.017,.019,v,'steel');
     r.box(side*w/2,h,0,.017,.017,d,v,'steel')
   }
   for(let j=0;j<=6;j++)r.box(w*(j/6-.5),.263,side*d*.5,.018,.539,.017,v,'steel');
   for(let j=0;j<=4;j++)r.box(side*w*.5,.263,d*(j/4-.5),.018,.526,.017,v,'steel');
   for(let j=-2;j<=2;j++){
     const u=j*w/5;
     r.pipe(u,.531,side*d*.361,.078,.027,ink,'inside',12);
     r.pipe(u,.516,side*d*.361,.066,.015,0xffdfab,'glow',12)
   }
 }
 // Stemware hangs in clusters at either end, leaving the centre aisle
 // of the rack open for service. Dimensions follow the rail spacing.
 const hooks=[
  [-.467,-.44,-.413,.412,.438],[-.469,-.441,-.413,.16,.186,.212],
  [-.47,-.443,.45,.477],[-.443,-.417,-.391,.299,.32,.341,.362],
  [-.47,-.446,.129,.151,.173,.312,.334,.356,.443,.465]
 ];
 for(const [row,arr] of hooks.entries()){
  const v=(row-2)*d/5;
  for(let u of [-.016,.016])r.box(0,.01,v+u,w,.016,.011,steel,'steel');
  for(const t of arr){
   const g=r.sub(t*w,.004,v);
   g.shape('westStem',0,0,0,1,1,1,0xb1c1c2,'steel');
   g.shape('westGlass',0,-.173,0,.084,.112,.084,0xe0e7e5,'window');
   g.shape('westRim',0,-.173,0,.084,.112,.084,0xd8e2dc,'steel')
  }
 }
 for(let j=0;j<5;j++)r.shape('westCup',-.84+j*.163,.022,d*.412,.115,.098,.115,white,'fitting')
}
export function mossWall(s,x,z){
 const m=s.sub(x,0,z),rand=seeded(22812);
 m.box(0,1.588,0,3.631,3.177,.182,0x2a7231,'green');
 for(let j=0;j<15;j++)for(let i=0;i<17;i++){
  const xx=(i-8)*.209+.087*(rand()-.5),h=.146+j*.202+(rand()-.5)*.067;
  m.shape('sprig',xx,h,.107+rand()*.057,.418,.384,.256,[0x4d9b39,0x65ac2e,0x37843c,0x55972a][(i+j)%4],'sprig',rand()*TAU,rand()*.54-.27,.32-rand()*.62)
 }
 for(let a of [-1.05,.21,1.207]){
  m.box(a,3.101,.294,.109,.105,.201,0x252723,'inside');
  m.box(a,3.04,.256,.083,.017,.117,0xffefce,'glow');
  m.light(a,2.36,.756,3.112,2.766,0xeaffdf,false,true)
 }
}
export function buffet(s,x,z,h=.869){
 const b=s.sub(x,h,z);
 for(let t of [-1,1]){
   b.box(.273*t,.131,0,.021,.211,.33,steel,'steel');
   b.box(.291*t,.19,0,.059,.028,.18,ink,'lacquer')
 }
 b.box(0,.026,0,.544,.052,.41,ink,'inside');
 b.box(0,.087,0,.331,.081,.304,0x3f423d,'steel');
 b.box(0,.077,.191,.113,.029,.04,0x3f423d,'inside');
 b.box(.027,.078,.212,.021,.019,.003,0x61ad68,'strip');
 b.shape('table',0,.171,0,.523,.088,.443,steel,'steel');
 b.shape('dome',0,.207,0,.539,.179,.465,0xc1af87,'steel');
 b.box(0,.387,.017,.091,.037,.052,0x40382e,'lacquer')
}
export function ceilingAC(s,x,z,h){
 const a=s.sub(x,h,z);
 a.box(0,0,0,.844,.024,.83,0xe5dec8,'inside');
 a.box(0,-.015,0,.523,.013,.516,0x514b46,'inside');
 for(let j=-7;j<=7;j++)a.box(0,-.025,j*.034,.513,.019,.009,0xd2c9b5,'inside');
 for(let t of [-1,1]){
   a.box(0,-.014,.333*t,.528,.009,.058,0x554f41,'inside');
   a.box(.333*t,-.014,0,.056,.009,.526,0x554f41,'inside');
   a.box(0,-.024,.334*t,.516,.019,.014,0xd6d0be,'inside');
   a.box(.334*t,-.024,0,.014,.019,.518,0xd6d0be,'inside')
 }
 a.box(.339,-.015,.351,.037,.014,.016,0xb3c98b,'strip')
}
