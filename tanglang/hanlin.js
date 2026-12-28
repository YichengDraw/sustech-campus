// 31 storeys incl. one semi-basement on the west, 15 on the east. The aggregate OSM trace is
// divided into the two tower plates visible in the developer's aerial.
// Absolute heights and the set-back of the crown are estimates.
import {frame} from '../gym/frame.js';
import {distance,mix,seedRand} from '../center/kit.js';
import {faceFrame,expand} from './highrise.js';
import site from './cuiSite.json';
import {bench} from './arcade.js';
import {loggia} from './avenue.js';
const alloy=0xd3d6d5,brown=0x50443a,ink=0x374146,white=0xe7e7df,light=0xffdeac;

// Granular cut-stone courses, expansion joints and a central paving band
// follow the court. The grey driving lanes in front retain their clearance.
function pave(f,x,z,X,Z,h,c,nu,nv){
 const {k}=f,w=X-x,d=Z-z;
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
  const a=x+w*i/nu,b=x+w*(i+1)/nu,u=z+d*j/nv,v=z+d*(j+1)/nv;
  const knot=[[a,u],[a,v],[b,v],[b,u]];
  k.face(knot.map(([p,q])=>f.pt(p,h,q)),c,'slabs',knot.map(([p,q])=>[p*.436,q*.436]));
 }
}
function garden(city,f,g){
 const {k}=f;
 pave(f,-45.883,-34.023,55.441,39.066,.051,0xaaa49a,5,5);
 k.solidBox(f.p(4.779,2.5215),.015,101.324,.069,73.089,f.a);
 for(const [x,z,X,Z]of [[-41.414,-22.052,46.474,-21.414],[-42.141,31.071,53.178,31.641],
  [-8,-34.013,-7.623,39.066],[4.624,-34.023,5.014,14.051],[21.9,15.1,22.48,38.96],[-26.05,22.83,-25.6,38.99]]){
  pave(f,x,z,X,Z,.062,0x5e625f,1,1);
 }
 function plant(x,z,w,d,r,style){
  f.ctr(x,.286,z,w,.469,d,0x888578,'solid',0,false,true);
  city.box(f,x,.502,z,w+.088,.105,d+.073,0xc8bdb1,0,g);
  f.ctr(x,.713,z,w-.361,.378,d-.4,0x62763c,'leaf');
  const count=Math.max(1,Math.floor(w/5.671)),a=w/count;
  for(let i=0;i<count;i++){
   const u=x+a*(i+.5-count*.5);
   const p=f.p(u,z);
   k.extraTrees.push([...p,style,r+Math.cos(u*.41)*.388,.79,k.ground+.554,true]);
   city.box(f,u,.599,z+d*.5-.09,.392,.047,.159,light,-1.6,g);
   city.box(f,u,.623,z+d*.5-.09,.49,.046,.202,brown,0,g);
  }
  k.shadow(f.p(x,z),.063,w+1.91,d+1.89,f.a);
 }
 for(const p of [[-38.43,-26.55,3.16,6.88,6.51,0],[-17.219,-27.5,9.343,3.982,6.39,0],[-12.811,35.937,8.678,2.759,7.29,1],[-37.612,35.934,8.971,2.793,5.918,1],[11.631,-29.634,12.883,2.979,6.891,1],[32.46,-30.134,12.651,2.777,6.81,0],[33.573,35.99,9.134,2.81,6.936,1],[9.514,35.99,9.123,2.81,6.321,1],[-43.934,5.643,2.337,15.274,5.947,1],[49.23,-3.132,5.192,23.256,7.226,0],[39.505,19.474,5.771,2.717,6.44,0],[5.621,20.747,13.113,2.657,6.12,0]])plant(...p);
 for(const [x,z,a,n]of [[-12.984,33.826,3.14159265,6],[11.815,-27.363,0,6],[-17.312,-24.653,0,4],[4.94,22.821,0,4],[33.53,-28.026,0,4]])bench(f,x,z,.052,a,n,'弘基 · 林荫长椅');
 for(const [x,z,n,w]of [[-25.58,-33.71,12,1.67],[29.4,-33.71,10,1.731],[-25.36,38.484,20,1.694],[20.932,38.468,18,1.688],[22.3,24.17,12,1.713]]){
  for(let j=0;j<n;j++){
   if(j===n/2-1||j===n/2)continue;
   const u=x+(j+.5-n/2)*w;
   f.posts(u,z,.048,.729,.09,0x666866);
   k.cyl(f.p(u,z),.645,.092,.074,light,'line');
   k.shadow(f.p(u,z),.067,.49,.516,f.a);
  }
 }
 for(const [x,z]of [[-32.1,-22.8],[3.73,-12.322],[28.18,-32.472],[36.846,15.924],[-6.714,17.152],[-24.973,31.052],[25.844,29.182]])k.light(f.p(x,z),3.983,7.31,7.663,0xffd799);
}
// Frontage seen from the elevated metro. Deep glazing is real geometry:
// a dark threshold, columns with stone feet and a reflected entry screen.
function porch(city,g,f,w,h,depth,title){
 const {k}=f,c=0xbdbbad,outline=0x44474b;
 const q=f.p(-w/2,.063),r=f.p(w/2,.063);
 k.panel(q,r,.082,.082,h,h,0x99b6bd,'glass');
 k.barrier(q,r,.071,h,.096);
 city.box(f,0,h-.056,-depth*.463,w+.053,.087,depth*1.077,0xb8b5aa,0,g);
 const mullions=Math.max(4,2*Math.round(w/2/1.683));
 for(let j=0;j<=mullions;j++){
  const u=w*(j/mullions-.5);
  city.box(f,u,h/2,.059,.087,h,.106,outline,0,g);
  if(j%4===0&&j!==0&&j!==mullions){
   city.box(f,u,h/2,-depth*.651,.571,h,.813,c,0,g);
   city.box(f,u,.383,-depth*.651,.692,.622,.909,0x4e5052,0,g);
   city.box(f,u,h-.513,-depth*.651,.603,.046,.828,0xffe8c2,-1.371,g);
  }
 }
 for(let j=0;j<w/2;j++){
  const x=-w/2+(j+.48)*2;
  city.box(f,x,h-.397,-depth*.537,.068,.039,depth*.838,light,-1.987,g);
 }
 for(const u of [-1,1]){
  city.box(f,u*(w/2-.309),h/2,-depth*.5,.622,h,depth+.21,c,0,g);
  city.box(f,u*(w/2-.309),h/2,.101,.55,h,.069,0xa4a29e,0,g);
  city.box(f,u*(w/2-.531),h/2,.141,.049,h,.059,0xffeccd,-1.14,g);
  city.box(f,u*2.727,1.884,.28,.292,3.676,.483,alloy,0,g);
  city.box(f,u*.154,1.637,.118,.047,1.268,.081,0xdadad6,0,g);
  city.box(f,u*(w*.334),1.987,-depth*.683,.91,3.726,.098,0x372d29,0,g);
 }
 for(const y of [.182,3.276,h-.137])city.box(f,0,y,.111,w,.124,.107,outline,0,g);
 for(const y of [1.065,1.118])city.box(f,0,y,.104,w,.034,.017,0xe5decf,0,g);
 city.box(f,0,3.78,.965,7.293,.324,2.493,0xa3a3a1,0,g);
 city.box(f,0,3.613,1.936,6.893,.037,.073,0xffdfbd,-1.947,g);
 city.box(f,0,3.816,2.206,7.397,.394,.079,0x373f40,0,g);
 f.sign(-2.623,2.264,2.623,2.264,3.8,.273,title,'#ffe9cc');
 // Recessed stone behind the desk and a fan of suspended reflected bars.
 const rnd=seedRand(8062);
 const m=2*Math.round(w/2/2.845),s=(w-.092)/m;
 for(let i=0;i<m;i++){
  const x=(i+.5-m*.5)*s,trim=i===1||i===m-2;
  const col=trim?0x413937:[0x978c7a,0xaaa393,0xbab3a5,0xb1a89c][i%4];
  city.box(f,x,h*.497,-depth+.138,s-.027,h*.996,.127,col,-.057,g);
  if(trim)for(const q of [-.49,.0,.49]){
   city.box(f,x+q*s,h*.51,-depth+.25,.082,h*.847,.079,0x97825d,0,g);
   city.box(f,x+q*s,h*.523,-depth+.299,.042,h*.749,.021,0xffdfa1,-1.279,g);
  }
  else for(let j=0;j<5;j++){
   const a=x-s*.463,y=rnd()*(h-1.44)+.53,u=x+(.01-rnd()*.34)*s,v=y-.374+rnd()*.55;
   g.bar(f.pt(a,y,-depth+.208),f.pt(u,v,-depth+.208),.008,0x706c62,4);
   g.bar(f.pt(u,v,-depth+.208),f.pt(x+s*.463,y+.061,-depth+.208),.009,0x67625b,4);
  }
 }
 for(const i of [-1,1]){
  const u=i*.285*w;
  city.box(f,u,1.916,-depth+.663,1.086,3.764,.133,0x382f2e,0,g);
  for(let j=-1;j<=1;j++)city.box(f,u+j*.263,2.716,-depth+.728,.033,1.889-.14*j*j,.053,0xffdfac,-1.723,g);
  f.posts(u,-depth+1.05,.114,.899,.307,0x7d6753,false);
  for(let j=0;j<21;j++){
   const t=rnd()*2*Math.PI,v=rnd()*.773;
   g.bar(f.pt(u,.823,-depth+1.061),f.pt(u+Math.cos(t)*v,.998+rnd()*1.417,-depth+1.083+Math.sin(t)*v),.032,0x547743,4);
  }
 }
 const topY=Math.min(h-.461,6.383);
 for(let j=0;j<57;j++){
  const x=Math.sin(j*.83)*.674+Math.cos(j*.238)*3.11,z=-depth*.563+1.12*Math.sin(j*.164),y=topY+Math.sin(j*.381)*.148-Math.cos(j*.164)*.286;
  g.bar(f.pt(x,y,z),f.pt(x,h-.077,z),.008,0x968164,3);
  g.bar(f.pt(x-.061,y-.031,z-.044),f.pt(x+.18,y+.123,z+.062),.037,0xffe2ad,5,-1.352);
 }
 city.box(f,0,1.147,-depth+1.066,5.697,.961,.972,0x655b46,0,g);
 city.box(f,0,1.617,-depth+1.093,5.721,.071,.993,0xd2b997,0,g);
 city.box(f,0,.663,-depth+1.532,5.497,.037,.017,0xffeab4,-1.71,g);
 f.sign(-2.728,-depth+.311,2.728,-depth+.311,3.069,.461,title.split('　')[0],'#332e2a');
 city.box(f,0,1.063,-depth+.431,5.625,1.978,.433,0x414745,0,g);
 city.box(f,0,1.989,-depth+.481,5.815,.077,.523,0x8b7f68,0,g);
 city.box(f,0,1.943,-depth+.749,5.582,.046,.018,0xffeac5,-1.811,g);
 city.box(f,0,.132,.055,w,.132,.37,outline,0,g);
 k.light(f.p(0,1.295),3.493,10.427,8.21,light);
}
function glazing(city,f,g){
 const {k}=f;
 const A=f.q([[-38.291,-18.661],[-16.177,-18.181],[-10.477,-11.843],[-10.529,14.379],[-12.773,23.843],[-38.009,24.067]]);
 const B=f.q([[-5.118,-8.786],[21.801,-8.519],[22.152,-25.377],[40.971,-25.052],[39.907,-9.854],[42.249,-9.94],[41.859,14.045],[-5.414,14.045]]);
 const high=148.94;
 city.include('1187613472',high,A,f.p(-24,2.5));
 const Aw=city.wall(expand(A,-.478),-.931,11.947,2,9,0x526069,{
  cap:0x514e49,pitch:2.758,select:(a,b,i)=>({skip:i===0||i===4})
 });
 // Street side parallel to Liuxian Avenue and rear side parallel to
 // Tanglang East Road. Derive each pair from the polygon after winding.
 for(const j of [0,4]){
  const h=faceFrame(k,Aw[j],Aw[(j+1)%Aw.length]),w=h.l,wall=frame(k,h.p(0,-4.649),h.a);
  city.edge(wall.p(-w*.5,0),wall.p(w*.5,0),-.21,11.947,2,0,0x373d42);
  porch(city,g,h,w,11.935,4.61,'弘 基 翰 林 九 锡　 A');
 }
 city.band(A,11.889,12.251,2.093,0xb3afa5,1.732);
 city.band(A,12.164,12.279,1.917,white,1.816);
 city.band(A,11.78,11.881,1.241,0xffdea3,1.668,-1.361);
 city.band(A,5.787,5.962,.391,alloy,.201,0,g);
 const t0=12.244,t1=141.32,steps=28;
 const outline=city.wall(A,t0,t1,steps,15,0x7d8e95,{cap:0x959da1,pitch:3.215});
 city.fins(outline,t0,t1,1.421,.053,.071,0x616e75,1,g);
 for(let j=0;j<=steps;j++){
  const y=mix(t0,t1,j/steps);
  city.band(A,y-.098,y+.179,.47,0xd0d6d2,.391);
  city.band(A,y+.036,y+.164,.081,0xfff0cc,.423,-1.27);
  city.band(A,y-.287,y-.108,.198,0x495663,.149,0,g);
 }
 const cap=expand(A,-.17);
 city.wall(cap,t1,high,1,25,0x9aa9b2,{cap:0x969d9e,pitch:1.251});
 city.fins(cap,t1,high,1.301,.053,.058,0xa9b3b9);
 city.band(A,high-.014,high+.136,.333,0xc0cccb,.156);
 for(const j of [0,4]){
  const h=faceFrame(k,outline[j],outline[(j+1)%outline.length]);
  h.sign(-7.32,.066,7.32,.066,146.16,1.878,'弘基翰林 · 九锡','#ffe6bf');
  city.box(h,0,141.641,-.126,h.l-.491,.071,.271,light,-1.781);
 }
 city.roof(f,-23.12,.301,high,13.304,19.163,0xadb5b6,2.787);
 // The lower east wing has a trim horizontal street facade, while the
 // north and west elevations recess into balconies visible in the aerial.
 const lowRoof=49.853;
 city.include('hanlin-apartment',lowRoof+3.638,B,f.p(21.267,.117));
 const Bw=city.wall(expand(B,-.314),-.968,5.467,1,9,0x425058,{pitch:2.967,select:(a,b,i)=>({skip:i===0})});
 const h=faceFrame(k,Bw[0],Bw[1]);
 city.edge(h.p(-h.l*.5,-3.736),h.p(h.l*.5,-3.736),-.517,5.49,1,0,0x484243);
 porch(city,g,h,h.l,5.417,3.693,'弘 基 朗 寓　 B');
 const B1=city.wall(B,5.463,lowRoof,14,10,0x656d75,{pitch:3.564,cap:0x999e9f,
  select:(a,b,i)=>({mode:i===0||i===1?10:i===2||distance(a,b)<2.722?8:2,col:i===0?0x75878f:i===1?0x7b888d:0x5e5f5e})});
 for(let j=0;j<=14;j++){
  const y=mix(5.464,lowRoof,j/14);
  city.band(B,y-.131,y+.112,.369,0xd6d8d2,.328);
  city.strip(B1[0],B1[1],y+.073,y+.118,.043,0xfff1cc,.339,-.692);
 }
 for(let j of [4,6,7]){
  const a=B1[j],b=B1[(j+1)%B1.length],L=distance(a,b),n=Math.floor(L/5);
  for(let i=0;i<n;i++)loggia(city,a,b,5.498,lowRoof,14,(i+.5)/n,L/n*.856,3,1.131);
 }
 city.band(B,lowRoof,lowRoof+1.131,.217,0xb9bdbf,.176);
 city.strip(B1[0],B1[1],lowRoof,lowRoof+3.278,.162,0x8b9ba7);
 city.fins(B,lowRoof,lowRoof+1.343,1.228,.041,.049,alloy,1,g);
 city.roof(f,8.264,2.716,lowRoof,11.182,8.318,0xb7bdc0,3.338);
 city.roof(f,32.162,-7.125,lowRoof,10.104,17.681,0x909697,3.819);
 h.sign(-5.168,.603,5.168,.603,51.716,1.193,'弘 基　朗 寓','#f2e8cf');
}
export function hanlin(city){
 const d=city.map.get('1187613472');if(!d)return;
 // Signed offset was fitted against the unobstructed edge of the
 // construction tower in the official view from 智园翠谷. It stays within
 // the original construction parcel; the old OSM block measured the base.
 const [x,z,a]=site.hanlin,f=frame(city.k,[x,z],a),{k}=f,g=city.near('弘基 · 檐下与沿街门户',f.origin,339);
 city.zone('弘基 · 商业裙房',f.origin,375);
 garden(city,f,g);glazing(city,f,g);
 // The forecourt is public-facing. There is no modeled access into the flats.
 f.spawn('弘基翰林大厦 · 北庭',-26.874,-30.16,.052,-23.112,-17.269,6.963);
 f.spawn('弘基朗寓 · 留仙大道',20.971,35.231,.052,21.647,13.879,6.992);
 k.visits.push(['弘基 · 留仙大道至 A 座',[...f.p(-25.36,39.217),0],[f.p(-25.36,32.027),f.p(-25.33,25.654)],.052]);
 k.visits.push(['弘基 · 留仙大道至 B 座',[...f.p(20.932,39.201),0],[f.p(20.932,26.199),f.p(22.297,19.059),f.p(22.395,15.255)],.052]);
 k.visits.push(['弘基 · 从塘朗东路到大厦北门',[...f.p(-26.143,-40.168),0],[f.p(-26.213,-34.421),f.p(-26.117,-30.611),f.p(-26.231,-21.131)],.052]);
}
