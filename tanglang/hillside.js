// Low-confidence park structures. Geometry and story counts are retained
// from the map. Their facade treatment is regional interpretation; none
// of the doors here is presented as a documented interior.
import {frame} from '../gym/frame.js';
import {distance,seedRand,mix,edgeLoop,at} from '../center/kit.js';
import {normalizedFrame,faceFrame} from './highrise.js';
import {shade} from './mesh.js';
import site from './cuiSite.json';
const tile=0x454e51,wall=0xb4b4ac,slate=0x6f7470,mahogany=0x772e20,bronze=0xa47e46,stone=0xa69d8c;
function eaves(city,g,f,base){
 const seed=seedRand(616),{k}=f;
 const roof=(x,z)=>{
  const r=Math.abs(z)/3.986,edge=Math.max(0,(Math.abs(x)-4.24)/1.511);
  return base+4.331-1.286*r+.176*r*r+.161*edge*edge*(.49+r*.51);
 };
 const p=(x,z,h=0)=>f.pt(x,roof(x,z)+h,z);
 const c=[-5.704,-5.236,-4.76,-4.152,-2.235,0,2.235,4.152,4.76,5.236,5.704];
 for(let dir of [-1,1]){
  for(let j=0;j<6;j++){
   const z=3.892*dir*j/6,Z=3.892*dir*(j+1)/6;
   for(let i=0;i<c.length-1;i++){
    const x=c[i],X=c[i+1];
    const pts=[p(x,z),p(X,z),p(X,Z),p(x,Z)];
    g.face(pts,shade(tile,.731+seed()*.21));
    g.face(pts.map(([x,y,z])=>[x,y-.117,z]),0x573924);
    if(j===5){
     g.face([p(x,Z),p(X,Z),p(X,Z,-.166),p(x,Z,-.166)],0x3a4447);
     g.bar(p(x,Z,-.163),p(X,Z,-.163),.038,0x844437,4);
    }
   }
  }
  // Repeated ridges give the ceramic tile roof real side-light edges.
  for(let i=0;i<=68;i++){
   const x=mix(-5.641,5.641,i/68),s=shade(0x586264,.819+.181*seed());
   for(let j=0;j<3;j++)g.bar(p(x,dir*3.887*j/3,.011),p(x,dir*3.887*(j+1)/3,.011),.041,s,5);
   g.bar(p(x,dir*3.838,.004),p(x,dir*3.968,-.016),.051,s,6,0,true);
   if(i%3===0)g.bar(p(x,dir*1.406,-.16),p(x,dir*3.824,-.164),.066,0x78432c,4);
  }
  for(let n of [-1,1]){
   const u=5.364*n;
   for(let j=0;j<6;j++){
    const z=dir*j*.612,Z=dir*(j+1)*.612;
    g.face([f.pt(u,base+2.611,z),f.pt(u,base+2.611,Z),p(u,Z,.084),p(u,z,.084)],0xc8c6b9);
    g.bar(p(u,z,.113),p(u,Z,.113),.078,0x596260,5);
   }
  }
 }
 for(let i=0;i<c.length-1;i++){
  const x=c[i],X=c[i+1];
  g.bar(p(x,0,.123),p(X,0,.123),.139,0x697172,6);
  g.bar(p(x,0,.225),p(X,0,.225),.061,0x9b8968,5);
 }
 k.solidBox(f.origin,base+3.539,10.611,.637,6.93,f.a);
}
function shrine(city){
 const {k}=city,id='919021692',d=city.map.get(id);if(!d)return;
 const [x,z,a,H]=site.shrine,f=frame(k,[x,z],a),Y=H-k.ground+.079;
 city.include(id,Y+4.556);
 city.zone('智园翠谷 · 陆纛宫',f.origin,175);
 const g=city.near('陆纛宫 · 硬山顶与门廊',f.origin,253);
 const b=(x,y,z,w,h,d,c,e=0)=>city.box(f,x,Y+y,z,w,h,d,c,e,g);
 const walls=f.rect(-5.223,-3.273,5.224,1.991);
 city.wall(walls,Y-.847,Y+2.984,1,0,wall,{cap:0x584439,pitch:2.4});
 city.band(walls,Y+.066,Y+.56,.147,0x787b76,.111);
 city.band(walls,Y+2.651,Y+2.717,.099,0x706c60,.077);
 f.deck(-5.726,-3.716,5.728,4.161,Y,0xb5b1a6,'slabs',.441,[],{cast:false});
 f.deck(-4.678,4.169,4.674,5.372,Y-.038,0xaaa89e,'slabs',.326,[],{cast:false});
 eaves(city,g,f,Y);
 for(let u of [-4.597,-1.774,1.774,4.597]){
  f.posts(u,3.043,Y+.162,Y+3.337,.121,mahogany,true);
  k.cyl(f.p(u,3.043),Y+.135,.203,.281,stone,'stone',false,false);
  k.cyl(f.p(u,3.043),Y+.321,.171,.108,slate,'stone');
  for(const v of [2.614,2.713,2.912])b(u,v,3.043,.687+(v-2)*.59,.085,.386,mahogany);
 }
 b(0,2.83,3.041,10.478,.224,.254,0x7b392b);
 b(0,2.753,3.176,10.279,.037,.036,0xaf8c46);
 b(0,2.572,3.223,2.121,.619,.137,0x392b22);
 for(const y of [2.285,2.869])b(0,y,3.302,2.098,.031,.031,bronze);
 f.sign(-.829,3.305,.829,3.305,Y+2.587,.412,'陆 纛 宫','#ebba6e','',55);
 for(const s of [-1,1]){
  b(s*.603,1.224,2.069,1.193,2.392,.165,mahogany);
  for(let j=0;j<5;j++)b(s*(j*.226+.154),1.212,2.157,.025,2.284,.021,0x55251c);
  for(const y of [.443,1.167,1.937])b(s*.604,y,2.189,1.13,.064,.036,0x562818);
  b(s*1.282,1.235,2.092,.149,2.47,.275,0xb2ab9e);
  b(s*.187,1.16,2.205,.16,.186,.045,bronze);
  for(let j=0;j<10;j++){
   const pt=i=>f.pt(s*.187+.068*Math.cos(i*.6283185),Y+1.091+.074*Math.sin(i*.6283185),2.238);
   g.bar(pt(j),pt(j+1),.011,0xaa8b4a,5);
  }
  b(3.422*s,1.51,2.098,1.733,1.11,.152,0x414444);
  for(let j=-5;j<=5;j++)b(3.422*s+.149*j,1.51,2.211,.028,1.08,.044,mahogany);
  for(let j=-2;j<=2;j++)b(3.422*s,1.51+.241*j,2.203,1.741,.035,.052,mahogany);
  for(let j=0;j<8;j++){
   const u=1.44+.421*j;
   b(u*s,.926,2.021,.412,.138,.067,j%2?0xb3b2ab:0xa7a9a5);
  }
 }
 b(0,.074,2.181,2.683,.149,.49,stone);
 k.solidBox(f.p(0,2.115),Y+1.202,2.791,2.411,.189,f.a);
 k.light(f.p(.01,2.7),Y+2.392,2.31,4.442,0xffc688);
 for(const s of [-1,1])b(s*2.677,2.657,3.102,.097,.064,.144,0xf8dfbb,-.966);
 k.visits.push(['智园翠谷 · 陆纛宫廊前',[...f.p(-4.21,3.724),Y],[f.p(4.139,3.731)],Y]);
}
function lowHouse(city){
 const id='1590391298',d=city.map.get(id);if(!d)return;
 const {k}=city,{f}=normalizedFrame(k,d);
 const y=k.H(...d.center)-k.ground+.124,h=y+3.596;
 const g=city.near('麦地巷 · 林间小屋',f.origin,169);
 city.include(id,h+.438);
 city.zone('麦地巷 · 林间小屋',f.origin,184);
 city.wall(d.footprint,y-1.28,h,1,0,0xb6b5ab,{cap:0x929692});
 city.band(d.footprint,y-.142,y+.489,.113,0x6a716e,.097);
 city.band(d.footprint,h-.117,h+.144,.34,0xbdbdb5,.308);
 city.band(d.footprint,h+.143,h+.195,.366,0x626b6b,.331);
 f.deck(-3.693,-2.925,3.67,3.254,y-.073,0x9d9f94,'slabs',.347,[],{cast:false});
 for(let s of [-1,1]){
  const a=frame(k,f.origin,f.a+(s===1?0:Math.PI));
  a.beam(2.746,y-.054,2.389,2.746,h+.048,2.389,.057,0x97968a,'alum');
  a.beam(2.746,y+.027,2.389,2.746,y-.011,2.607,.055,0x868985,'alum');
  for(let j=0;j<3;j++)city.box(a,2.746,y+.279+1.332*j,2.322,.142,.047,.241,0x727976,0,g);
  city.box(a,3.042,y+2.458,0,.119,1.168,1.816,0x444b49,0,g);
  for(let j=0;j<9;j++)city.box(a,3.136,y+1.963+.123*j,0,.116,.081,1.735,0x78868a,0,g);
  for(let d of [-1,1])city.box(a,3.121,y+2.458,d*.906,.149,1.214,.058,0x858c8d,0,g);
  city.box(a,0,y+1.21,2.248,1.677,2.418,.093,0x515e5e,0,g);
  for(const u of [-.838,0,.838])city.box(a,u,y+1.236,2.314,.054,2.414,.072,0x8c9490,0,g);
  for(let i=0;i<21;i++)city.box(a,0,y+.31+.078*i,2.306,1.571,.071,.084,0x717977,0,g);
  for(const u of [-1.858,1.858]){
   city.box(a,u,y+2.438,2.246,.926,.836,.15,0x434b4d,0,g);
   for(let j=0;j<8;j++)city.box(a,u,y+2.097+j*.094,2.34,.925,.046,.067,0x75807e,0,g);
  }
 }
}
function eastBuilding(city){
 const id='919022453',d=city.map.get(id);if(!d)return;
 const {k}=city,{f}=normalizedFrame(k,d),y=d.ground-k.ground;
 const g=city.near('麦地巷 · 东侧附属楼',f.origin,274);
 city.include(id,y+33.75);
 city.zone('麦地巷 · 九层楼',f.origin,269);
 city.wall(d.footprint,y-1.056,y+4.13,1,9,0x687271,{pitch:3.221,close:false});
 const a=city.wall(d.footprint,y+4.13,y+31.72,8,5,0xb9c0ba,{pitch:3.018,cap:0xa2a49f,select:(p,q,i)=>distance(p,q)>29?{mode:5}:{mode:6,col:0xd7d4c7}});
 for(let j=0;j<=8;j++){
  const t=mix(y+4.13,y+31.72,j/8);
  city.band(a,t-.11,t+.193,.272,j%4?0xe1ded4:0xc1b8a1,.231);
  city.band(a,t-.166,t-.107,.17,0x626d6c,.167,0,g);
 }
 city.band(a,y+31.681,y+32.649,.166,0xcecec5,.12);
 edgeLoop(a,(p,q)=>{
  const h=faceFrame(k,p,q),l=distance(p,q);
  const n=Math.round(l/3.018);
  for(let i=0;i<n;i++){
   const x=(i/n-.5)*l;
   const accent=i===Math.floor(n*.327)||i===Math.ceil(n*.734);
   city.box(h,x,y+17.618,.076,accent?1.012:.151,28.239,accent?.473:.231,accent?0xe7e2d4:0xcacece,0,g);
   if(accent)city.box(h,x,y+17.69,.35,.739,27.775,.096,0xa5ada9,0,g);
  }
  for(let j=0;j<Math.floor(n/2);j++){
   const x=(j/Math.floor(n/2)-.5)*l;
   h.ctr(x,y+2.051,.087,.447,4.221,.556,0xbab8b1,'stone',0,true,true);
  }
 });
 city.roof(f,-14.433,1.867,y+31.727,9.163,7.264,0x9da3a1,1.451);
 city.roof(f,8.118,-1.066,y+31.727,10.101,5.937,0xa7aaa8,1.532);
 const q=frame(k,f.p(0,11.41),f.a);
 q.ctr(0,y+3.722,1.413,9.644,.26,3.216,0xa4a29b,'alum',0,true);
 q.ctr(0,y+3.591,1.391,8.79,.06,2.891,0x715f4c,'wood');
 for(const x of [-3.915,3.915])q.ctr(x,y+1.82,2.587,.189,3.714,.203,0x797c72,'alum',0,true,true);
 for(const x of [-3.386,-1.796,-.184,1.434,3.267])city.box(q,x,y+3.536,1.749,.141,.043,.201,0xffe6b7,-1.395,g);
 k.light(q.p(0,1.817),y+3.302,6.194,6.337,0xffe1bf);
 // The public street is on a long shallow slope. Taper the apron back
 // to terrain on each side of the entrance and follow it to the kerb.
 q.deck(-5.483,-.131,5.514,3.437,y+.053,0xaca99d,'slabs',.239,[],{cast:false});
 const low=(x,z)=>k.H(...q.p(x,z))-k.ground+.037;
 const height=(X,Z)=>{
  const [x,z]=q.uv([X,Z]);return mix(y+.053,low(x,z),Math.max(0,Math.min(1,(z-3.437)/3.174)));
 };
 for(let j=0;j<9;j++){
  const z=3.435+j*3.142,Z=z+3.142;
  k.slab(q.rect(-1.737,z,1.737,Z),height,.131,0xc4bca9,'slabs',[],{cast:false,uv:.353});
  for(const x of [-1.76,1.76])k.slab(q.rect(x-.084,z,x+.084,Z),(X,Z)=>height(X,Z)+.009,.119,0x7d796d,'slabs',[],{cast:false,collision:false});
 }
 // Recessed bronze handles, mullions, two vision bands and a drain mat.
 for(const s of [-1,1]){
  for(const x of [.029,1.103,2.299,3.416]){
   city.box(q,x*s,y+1.689,.161,.054,3.307,.106,0x99978b,0,g);
  }
  for(const h of [.128,.961,1.131,2.678,3.315]){
   city.box(q,s*1.702,y+h,.183,3.38,h===1.131?.023:.074,.069,h===.961||h===1.131?0x9d9e92:0x676966,0,g);
  }
  q.beam(.167*s,y+.638,.287,.167*s,y+1.751,.287,.021,0xb99967,'alum');
  for(const h of [.721,1.668])q.beam(.167*s,y+h,.187,.167*s,y+h,.289,.014,0xb99967,'alum');
  q.ctr(4.406*s,y+1.707,.167,.394,3.397,.469,0x777874,'stone',0,true,true);
  q.ctr(4.406*s,y+1.754,.411,.226,2.614,.055,0xa0a194,'stone');
  k.shadow(q.p(4.417*s,.391),y+.056,.756,.815,q.a);
  for(const z of [5.87,13.534,21.614]){
   const x=s*5.976,p=q.p(x,z),b=low(x,z);
   k.extraTrees.push([...p,2,6.15+1.472*Math.cos(z),.984,b+k.ground-.046,true]);
  }
 }
 q.ctr(0,y+.058,1.047,3.48,.017,1.477,0x494b45,'solid');
 for(let j=0;j<=25;j++)city.box(q,0,y+.068,.354+j*.055,3.38,.006,.01,j%2?0x5c605a:0x686863,0,g);
 k.shadow(q.p(0,.313),y+.056,8.446,2.611,q.a);
 k.visits.push(['麦地巷 · 九层楼临街入口',[...q.p(0,31.614),low(0,31.614)],[q.p(0,6.21),q.p(0,1.424)],y+.067]);
}
export function hillsideBuildings(city){
 shrine(city);lowHouse(city);eastBuilding(city);
}
