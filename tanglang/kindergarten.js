// The address in the Nanshan school directory is 科大雅苑. The low wall,
// painted lintel, orange arc, sun hood and stripes are from the entrance
// photograph. Gate orientation, roof and courtyard fixtures are estimates.
import {mix,edgeLoop,distance,seedRand,at} from '../center/kit.js';
import {normalizedFrame,faceFrame} from './highrise.js';
import {frame} from '../gym/frame.js';
const white=0xe7e6df,clay=0xe36633,honey=0xd8ba84,stainless=0xa0a7a5,blue=0x526f94;
const green=0x5d955f,yellow=0xf0c65d;
const pi=Math.PI;
function gate(city,f,g){
 const {k}=f;
 const b=(x,y,z,w,h,d,c,e=0)=>city.box(f,x,y,z,w,h,d,c,e,g);
 const r=(a,z,A,Z,y,t,c)=>g.face([f.pt(a,y,z),f.pt(A,y,Z),f.pt(A,t,Z),f.pt(a,t,z)],c);
 const frameBar=(x,y,z,u,h,v,c,w=.025)=>g.bar(f.pt(x,y,z),f.pt(u,h,v),w,c,5);
 // Long stone lintel and cream wood panels behind the blue lettering.
 b(-.51,3.465,-.149,15.71,.903,.417,honey);
 for(let j=0;j<52;j++){
  const x=-8.243+.303*j;
  b(x,3.487,.065,.287,.774,.021,j%3===0?0xdfc397:0xe7cca1);
 }
 b(-.51,3.96,-.351,15.79,.14,.941,white);
 b(-.51,3.012,-.209,15.814,.1,.847,white);
 f.sign(-6.615,.093,6.71,.093,3.529,.503,'深圳市南山区南方科技大学附属幼儿园','#293e66','',59);
 f.sign(-4.127,.093,4.218,.093,3.179,.111,'KINDERGARTEN AFFILIATED TO SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','#46526a');
 for(const [x,w,c]of [[-8.012,.567,white],[-2.786,.61,honey],[2.875,.614,honey],[7.097,.524,white]]){
  b(x,1.532,-.234,w,3.06,.674,c);
  b(x,.269,-.248,w+.052,.486,.719,0x626563);
 }
 for(const x of [0,-5.176,4.891])b(x,2.964,-.29,2.74,.037,.101,0xfee6ba,-1.158);
 // Warm white guard room, two recessed panes and a low grey baseboard.
 b(-5.399,1.57,-1.82,4.79,2.845,3.158,0x918578);
 b(-3.936,1.531,-.11,1.632,2.897,.211,honey);
 b(-3.943,1.728,.023,1.336,1.067,.066,0x344755);
 b(-3.947,1.722,.061,1.267,.983,.021,0x86acbd,-.094);
 b(-5.794,2.389,-.051,1.686,.417,.224,white);
 b(-5.873,1.227,-.219,1.464,2.156,.171,0x607a86,-.071);
 for(const u of [-6.581,-5.845,-5.166])b(u,1.237,-.089,.052,2.339,.08,stainless);
 b(-5.848,1.133,-.049,1.394,.277,.096,0x4d728d);
 f.sign(-6.512,.006,-5.203,.006,1.127,.121,'值　班　室','#e8e9db');
 // Slatted gate and the folded lower wheel frame. Closed by default as
 // this model describes only the street-facing side of the campus.
 for(let i=0;i<33;i++){
  const x=-2.414+i*.158;
  b(x,.991,-.424,.073,1.585,.083,0x93938f);
 }
 for(const v of [.238,.816,1.629,1.792])b(.043,v,-.431,5.273,.081,.115,stainless);
 for(const i of [-2,-1,0,1,2]){
  b(i*.959,.122,-.414,.162,.199,.075,0x363d41);
  frameBar(i*.959-.349,.245,-.349,i*.959+.349,.777,-.349,0x5e6867);
 }
 for(const i of [-1,1]){
  b(.091+i*2.394,1.23,-.298,.201,2.356,.294,0x757d80);
  b(.091+i*2.394,1.619,-.119,.174,.307,.087,0x1f2b37);
  b(.091+i*2.394,1.684,-.068,.098,.037,.021,0x5bdbae,-.426);
 }
 b(4.868,1.517,-.458,3.941,2.936,.317,0xf2f1e9);
 r(3.611,-.271,6.182,-.271,.923,2.141,0xcead7b);
 b(4.89,1.532,-.246,2.388,1.061,.04,0xf3edda);
 f.sign(3.938,-.201,5.864,-.201,1.826,.171,'南方科技大学','#903d2c');
 f.sign(3.875,-.201,5.924,-.201,1.491,.207,'附属幼儿园','#203f59');
 f.sign(3.944,-.201,5.847,-.201,1.193,.082,'SUSTECH　KINDERGARTEN','#4e5a5b');
 // The profile is a shallow painted arc above the rectangular lintel.
 const arch=(u)=>4.001+1.196*(1-(u/7.398)**2);
 for(let j=0;j<34;j++){
  const X=mix(-7.397,7.397,j/34),Y=mix(-7.397,7.397,(j+1)/34);
  const x=X-.507,u=Y-.507,h=arch(X),H=arch(Y);
  g.face([f.pt(x,4.002,.021),f.pt(u,4.002,.021),f.pt(u,H,.021),f.pt(x,h,.021)],clay);
  g.face([f.pt(x,h,.021),f.pt(u,H,.021),f.pt(u,H,-.196),f.pt(x,h,-.196)],0xf68d53);
  g.face([f.pt(u,4.002,-.195),f.pt(x,4.002,-.195),f.pt(x,h,-.195),f.pt(u,H,-.195)],clay);
  frameBar(x,h,.027,u,H,.027,0xff9a64,.031);
 }
 for(const u of [-1.67,-.201,1.314]){
  const x=u-.478,y=4.545-.034*u*u;
  for(let j=0;j<10;j++){
   const t=j*pi/5,z=t+pi/5,r=j%2?.074:.193,R=j%2?.193:.074;
   g.face([f.pt(x,y,.044),f.pt(x+r*Math.sin(t),y+r*Math.cos(t),.044),f.pt(x+R*Math.sin(z),y+R*Math.cos(z),.044)],0xfff0d5);
  }
 }
 // Canvas hood and roller case over the public noticeboard.
 b(-12.668,1.19,-.322,8.843,2.252,.266,white);
 b(-12.569,1.517,-.119,7.31,1.237,.133,0xa7a69a);
 for(let i=0;i<5;i++){
  const x=-15.413+1.423*i;
  b(x,1.517,-.037,1.389,1.118,.066,0xecead6);
  b(x,1.928,.001,1.104,.093,.012,i%2?0x83a6bb:0xe39254);
  for(let j=0;j<5;j++)b(x,1.766-j*.094,.003,i%2?.901:.947,.029,.017,0xafa894);
  b(x,1.179,.002,1.031,.169,.011,i%2?0x7e9f82:0xa1bbca);
 }
 const a=-16.897,c=-8.264;
 g.face([f.pt(a,2.456,-.39),f.pt(a,2.173,.751),f.pt(c,2.173,.751),f.pt(c,2.456,-.39)],0x35639a);
 b((a+c)/2,2.112,.761,c-a,.131,.05,blue);
 for(const u of [a,a+2.87,a+5.8,c])frameBar(u,2.366,-.371,u,2.113,.749,white,.032);
 b(7.959,1.814,-.63,.956,3.54,1.007,0xe8ded3);
 const p=f.p(0,.741);
 k.light(p,3.006,4.837,5.547,0xffe5bd);
 k.barrier(f.p(-16.862,-.189),f.p(8.361,-.189),0,3.25,.49);
 k.barrier(f.p(a,.756),f.p(c,.756),2.071,.137,.064);
}
function ribbon(city,f,g){
 const {k}=f;
 // Low wall and rail of the neighborhood school. Uprights are grouped
 // into one static far-facing panel mesh and clipped beyond the street.
 const section=(x,z,X,Z,b=.067)=>{
  const a=f.p(x,z),e=f.p(X,Z),l=distance(a,e),n=Math.max(1,Math.round(l/2.636));
  city.strip(a,e,b-.196,b+.761,.272,0xd3d2ca,.136,0,g);
  for(const y of [.771,.959,1.598,1.886])city.strip(a,e,b+y,b+y+.061,.104,stainless,.052,0,g);
  for(let j=0;j<n;j++){
   const p=at(a,e,j/n),h=frame(k,p,f.a);
   city.box(h,0,b+1.036,0,.323,2.113,.32,white,0,g);
   city.box(h,0,b+1.863,0,.338,.227,.338,clay,0,g);
   for(let i=1;i<12;i++){
    const q=at(a,e,(j+i/12)/n);
    g.bar([q[0],b+.764,q[1]],[q[0],b+1.933,q[1]],.022,0x748589,4);
   }
  }
  k.barrier(a,e,b-.296,2.398,.289);
 };
 section(-32.477,13.948,-32.477,-21.046);
 section(46.201,13.948,46.201,-19.687,.24);
 section(-7.223,13.948,46.201,13.948);
 section(40.274,-19.471,46.216,-19.687,.283);
 f.ctr(22.633,.361,12.458,41.335,.471,.955,0x4d7240,'leaf');
 for(const [x,z]of [[-4.283,12.731],[3.287,12.571],[12.986,12.247],[25.374,12.242],[40.331,11.958]]){
  const p=f.p(x,z);k.extraTrees.push([...p,1,5.325+.482*Math.sin(x),.81,k.ground+.133,true]);
 }
}
function yard(city,f,g){
 const {k}=f;
 const y=.099;
 f.deck(-12.578,-18.972,35.344,-1.093,y,0x649569,'solid',.199,[],{cast:false});
 f.deck(-32.314,10.615,46.018,13.824,y,0x719972,'solid',.169,[],{cast:false});
 f.deck(-32.562,13.848,-6.797,16.452,.073,0x849579,'slabs',.118,[],{cast:false});
 for(let i=0;i<10;i++){
  const x=-23.24+i*1.613;
  if(i===4||i===5||i===6)continue;
  f.posts(x,16.106,.078,.642,.067,0x727671);
  k.cyl(f.p(x,16.106),.571,.069,.083,0xf0b159,'solid');
 }
 const colors=[0xd68149,0xdeb44a,0x7eba9c,0x3987a0];
 for(let j=0;j<4;j++){
  const z=-4.132-j*.863;
  city.box(f,6.1,y+.013,z,33.627,.022,.838,colors[j],0,g);
  city.box(f,6.1,y+.017,z+.396,33.635,.029,.022,white,0,g);
 }
 for(const z of [-11.438,-12.094])city.box(f,7.658,y+.012,z,21.946,.018,.029,white,0,g);
 // Round motifs in the play surface, drawn in the same perspective as the yard.
 for(const [x,z,r,c]of [[-4.811,-13.216,2.692,0xdba945],[3.113,-13.229,2.011,0x54a599],[12.347,-13.18,2.91,0xe8cc69],[19.869,-13.592,1.767,0x57a5aa]]){
  k.cyl(f.p(x,z),y+.021,r,.026,c,'solid',false,false,'disc');
 }
 // A raised shade sail gives the inner court its own shadow. The actual
 // outline of play equipment is unknown and is shown only schematically.
 const q=[[23.527,3.118,-16.801],[34.12,3.673,-16.72],[34.027,2.946,-6.918],[23.614,3.797,-7.221]];
 const ps=q.map(([x,h,z])=>f.pt(x,h,z));
 for(let i=0;i<4;i++){
  const [x,h,z]=q[i];
  f.posts(x,z,y,h+.073,.058,white);
  const p=f.pt(28.421,2.928,-11.798);
  g.face([ps[i],ps[(i+1)%4],p],i%2?0x6e9cac:0x558491);
 }
 for(const [x,z,h,c]of [[27.52,-12.187,1.392,clay],[31.479,-12.262,1.251,yellow]]){
  city.box(f,x,h,z,1.716,.172,1.53,0xad824a,0,g);
  for(let i of [-1,1])for(let j of [-1,1])f.posts(x+i*.728,z+j*.68,y,h+.812,.043,c,false);
  const apex=f.pt(x,h+1.163,z);
  for(let i=0;i<4;i++){
   const a=i*pi*.5,b=a+pi*.5;
   g.face([apex,f.pt(x+1.23*Math.sin(a),h+.816,z+1.23*Math.cos(a)),f.pt(x+1.23*Math.sin(b),h+.816,z+1.23*Math.cos(b))],c);
  }
 }
}
export function kindergarten(city){
 const id='919008908',d=city.map.get(id);if(!d)return;
 const {k}=city,{f}=normalizedFrame(k,d),ring=d.footprint;
 city.include(id,13.78);
 city.zone('科大雅苑 · 幼儿园',f.origin,214);
 const g=city.near('附属园 · 校门与走廊',f.origin,279);
 const wall=city.wall(ring,-.032,11.284,3,5,0xeee8de,{pitch:3.376,cap:0xb2b1a6});
 const random=seedRand(4229);
 for(let j=0;j<=3;j++){
  const y=j*3.776;
  city.band(wall,y+.102,y+.402,.365,white,.342);
  city.band(wall,y+.405,y+.572,.368,j>0?clay:0xd5a683,.345);
  city.band(wall,y+.574,y+.689,.301,0xf2f0e8,.299);
 }
 // Alternating vertical piers separate the groups of white-framed windows.
 edgeLoop(wall,(p,q,i)=>{
  const l=distance(p,q),u=faceFrame(k,p,q),n=Math.max(1,Math.round(l/3.376));
  if(l<3.281)return;
  for(let j=0;j<=n;j++){
   const x=l*(j/n-.5);
   city.box(u,x,5.891,.159,j%2?.171:.517,11.361,j%2?.359:.514,j%2?white:0xdadbd5,0,g);
   if(j%2===0&&j>0&&j<n)for(let m=0;m<3;m++){
    city.box(u,x,m*3.776+1.294,.445,.261,.819,.061,random()>.34?0xe1a365:0x73a2ad,0,g);
   }
  }
  for(let j=0;j<3;j++){
   const y=j*3.776;
   city.box(u,0,y+1.353,.135,l,.083,.067,0xe3ded7,0,g);
   city.box(u,0,y+3.402,.122,l,.092,.072,0xeee7dc,0,g);
   if(l>43){
    const col=i===1?0xeb7336:0xc6cfcd;
    for(let n=0;n<3;n++)city.box(u,0,y+1.141+.161*n,.337,l,.026,.034,col,0,g);
   }
  }
 });
 city.band(wall,11.895,12.449,.173,white,.195);
 city.band(wall,12.452,12.534,.235,0xbfc6c3,.214);
 city.roof(f,-22.168,-9.184,11.284,8.455,7.788,0xc8c8c0,1.581);
 city.roof(f,34.297,5.634,11.284,7.66,4.921,0xc1c1b9,1.489);
 for(const u of [-4.896,15.938]){
  for(let j=0;j<5;j++)city.box(f,u+(j-2)*1.743,11.429,5.728,1.594,.264,3.331,0x566e84,0,g);
 }
 yard(city,f,g);ribbon(city,f,g);
 gate(city,frame(k,f.p(-15.541,13.964),f.a),g);
 k.visits.push(['科大雅苑 · 沿塘朗东路步道',[...f.p(-30.342,15.727),.012],[f.p(-8.461,15.669),f.p(16.433,15.634),f.p(40.393,15.595)],.05]);
}
