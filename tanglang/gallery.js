import {parking,parkingLabels,parkingLevels} from './garage.js';
import {dress} from './display.js';
// Tanglang Plaza's retail spaces follow the lifted shopping corridor seen
// in the operator's publication and the J&A atrium photographs. Bay lengths,
// lighting layout and the precise void geometry are modeled estimates.
import {frame} from '../gym/frame.js';
import {PI,p3,at,edgeLoop,distance,yaw,seedRand} from '../center/kit.js';
import {terrace,expand} from './highrise.js';
import {market,shopLift,bench,handrail} from './arcade.js';
import {guide} from './line.js';
import {flight} from './escalator.js';
import {poster} from './retailLook.js';
const ivory=0xe5e3dc,glow=0xffefd6,dove=0xa5a5a4,grey=0x6b6f76,dark=0x28292b;
const brass=0xb28a56,steel=0x747b7e,glass=0x99bac2;
const north=10.6,south=35.02,axis=22.81,thick=.789;
const names=['M','L1','L2','L3','RF'];
const west=-149.83,east=66.21;
const transit=[-87.15,8.35],span=9.45;
const lifts=[[-71.77,36.374],[-68.584,36.374],[2.198,36.374]];
function holes(f,j){
 const s=j===0?.211:j===1?.0:j===2?.217:j===3?.37:1.553;
 const flip=j%2===0?-1:1;
 const shape=(x,X,c,r,l)=>{
  const t=flip*c,u=axis+t,v=axis-t;
  return terrace(f.q([[x+s,u-r+s],[X-s,v-l+s],[X-s,v+l-s],[x+s,u+r-s]]),j===4?3.923:3.767,6);
 };
 return [
  shape(-145.179,-96.54,.996,4.212,6.297),
  shape(-62.669,-6.26,1.251,6.369,3.595),
  shape(29.81,61.019,-.815,4.106,6.423)
 ];
}
function escalatorHole(f,u){
 const x=u,X=x+span;
 return terrace(f.q([[x,axis-6.116],[X,axis-4.977],[X,axis+6.061],[x,axis+5.556]]),2.481,4);
}
function ribbon(k,outline,d,D,y,c,mat){
 const a=d===0?outline:expand(outline,d),b=D===0?outline:expand(outline,D);
 edgeLoop(a,(p,q,i)=>{
  const j=(i+1)%a.length;
  k.face([p3(p,y),p3(q,y),p3(b[j],y),p3(b[i],y)],c,mat);
 });
}
function fascia(f,ring,y,escalator=false,sky=false){
 const {k}=f;
 const q=expand(ring,.102);
 const lip=y-thick;
 // Polished curved composite fascia with an inset white cove.
 edgeLoop(q,(a,b,i)=>{
  if(!sky){
   const u=f.uv(a),v=f.uv(b);
   
   if(escalator&&Math.abs(u[0]-v[0])<.01&&Math.min(u[1],v[1])<axis-1.42&&Math.max(u[1],v[1])>axis+1.42){
    const s=Math.sign(v[1]-u[1]);
    guard(k,a,f.p(u[0],axis-s*1.462),y);
    guard(k,f.p(u[0],axis+s*1.462),b,y);
   }else guard(k,a,b,y);
  }

 });
 ribbon(k,ring,-.008,sky?1.457:.839,lip-.026,ivory,'galleryTrim');
 ribbon(k,ring,.151,.264,lip-.033,glow,'galleryLine');
 ribbon(k,ring,.337,.36,lip-.031,0x48494c,'galleryEdge');
 ribbon(k,ring,.808,.827,lip-.031,0x343c43,'galleryEdge');
 if(!sky){
  ribbon(k,ring,.011,.379,y+.005,0x575453,'galleryEdge');
  ribbon(k,ring,.338,.381,y+.011,0xbbac94,'galleryFascia');
 }
}
function guard(k,a,b,y){
 const L=distance(a,b);
 if(L<.042)return;
 const n=Math.max(1,Math.round(L/1.57));
 k.panel(a,b,y+.047,y+.047,y+1.126,y+1.126,glass,'galleryPane');
 k.wall(a,b,y+.007,.058,.087,dark,'galleryEdge');
 k.wall(a,b,y+1.097,.037,.047,0x7b8582,'galleryEdge');
 k.barrier(a,b,y,1.141,.093);
 for(let i=0;i<n;i++){
  const p=at(a,b,i/n),q=at(a,b,i/n,-.044);
  k.box(p,y+.511,.116,1.047,.073,0x343d41,'galleryEdge',yaw(a,b));
  k.box(q,y+.436,.082,.841,.021,0x887866,'galleryFascia',yaw(a,b));
 }
}
function canopies(f,rings,y){
 const {k}=f;
 for(let i=0;i<rings.length;i++){
  const ring=rings[i],q=expand(ring,.065),top=y+1.771;
  edgeLoop(q,(a,b)=>{
   guard(k,a,b,y);
   k.panel(a,b,y+.121,y+.121,top,top,0x92aeb7,'galleryPane');
   k.wall(a,b,top,.134,.163,dove,'galleryTrim');
   k.wall(a,b,y+.037,.155,.157,dove,'galleryTrim');
   const n=Math.ceil(distance(a,b)/1.86);
   for(let j=0;j<n;j++)k.box(at(a,b,j/n),y+.887,.089,1.81,.143,dark,'galleryEdge',yaw(a,b));
  });
  const q1=expand(ring,-.83),q2=expand(ring,-1.419);
  ribbon(k,ring,.142,-1.431,top+.128,ivory,'galleryTrim');
  ribbon(k,ring,.127,-1.431,top-.094,ivory,'galleryTrim');
  ribbon(k,ring,-.646,-.761,top-.101,glow,'galleryLine');
  edgeLoop(q2,(a,b)=>k.wall(a,b,top-.093,.217,.079,ivory,'galleryTrim'));
  k.slab(q2,top+.108,.031,glass,'galleryPane',[],{cast:false,side:'galleryPane'});
  const [a,b,c,d]=[q2[6],q2[7],q2[20],q2[21]];
  const count=Math.ceil(distance(a,b)/2.33);
  for(let j=0;j<=count;j++){
   const t=j/count,u=at(a,b,t),v=at(d,c,t);
   k.wall(u,v,top-.084,.167,.084,dove,'galleryTrim',true);
  }
 }
}
function bank(f,u,j,b,t){
 const {k}=f;
 for(let s of [-1,1]){
  const z=axis+s*.743;
  const label='塘朗城 '+(u<0?'西':'东')+'扶梯 '+(s>0?names[j]+'→'+names[j+1]:names[j+1]+'→'+names[j]);
  flight(f,u,z,u+span,z,1.459,b,t,s,{handles:true,pitch:.398,speed:.546,label});
  const enter=s>0?u-1.33:u+span+1.33,leave=s>0?u+span+1.228:u-1.286;
  guide(k,f,label,[[enter,z,s>0?b:t],[leave,z,s>0?t:b]]);
 }
 const u1=u+span;
 for(let s of [-1,1]){
  const z=axis+s*1.438;
  f.beam(u,b-.278,z,u1,t-.278,z,.131,grey,'galleryTrim','block');
  f.beam(u,b-.344,z,u1,t-.344,z,.023,glow,'galleryLine','tube');
 }
 const a=f.p(u,axis-1.465),q=f.p(u1,axis-1.465),c=f.p(u1,axis+1.465),d=f.p(u,axis+1.465);
 k.face([p3(d,b-.411),p3(c,t-.411),p3(q,t-.411),p3(a,b-.411)],0xd4d2cd,'galleryTrim');
 for(let s of [-1,1]){
  const v=u-1.348,z=axis+s*2.142;
  f.ctr(v,b+.07,z,.564,.154,1.056,dark,'galleryEdge',0,false,true);
  f.ctr(v,b+1.028,z,.154,1.944,.982,dark,'galleryEdge',0,true,true);
  poster(k,f.p(v-.081,z-.458),f.p(v-.081,z+.458),b+.194,b+1.934,(j+(s>0?3:0))%8);
 }
}
function storeLine(city,f,x,z,X,Z,b,t,j,seed,count){
 const {k}=f;
 if(distance([x,z],[X,Z])<.273)return;
 const g=market(f,x,z,X,Z,b,t,{seed:seed+j*5,count,depth:3.137,color:ivory,back:0x38383a,glass:'galleryPane',cast:false});
 dress(city,g,j,b,t,seed,count);
 if(z===Z){
  (k.galleryLamps??=[]).push({x,X,j,z,n:count||Math.max(1,Math.round(g.l/7.531)),first:seed+j*5});
 }
 g.ctr(0,t-.119,.386,g.l,.221,.939,0xe9e7dd,'galleryTrim');
 g.ctr(0,t-.247,.695,g.l,.041,.078,glow,'galleryLine');
 g.ctr(0,b+.005,.614,g.l,.01,.186,0x48433f,'galleryEdge');
 g.ctr(0,b+.011,.473,g.l,.013,.029,0xbb9468,'galleryFascia');
}
function entry(f,u,b,t,j){
 const {k}=f;
 for(const s of [-1,1]){
  const x=u+s*3.033;
  f.wall(x,0,x,.721,b,t,.371,dark,'galleryEdge');
  f.wall(x,.684,x,9.477,b,t,.255,ivory,'galleryTrim');
  f.ctr(x-.175*s,t-.191,5.097,.072,.074,8.748,glow,'galleryLine');
  f.ctr(x-.162*s,b+.262,5.097,.079,.513,8.748,0x86684e,'galleryTrim');
  for(let v of [1.721,5.977,8.431])f.ctr(x-.163*s,(b+t)*.5,v,.043,t-b,.041,grey,'galleryEdge');
  f.ctr(x-.216*s,b+1.974,6.902,.092,2.198,1.577,dark,'galleryEdge');
  poster(k,f.p(x-.274*s,6.902-.735*s),f.p(x-.274*s,6.902+.735*s),b+.943,b+2.993,j*2+(s>0?1:0));
 }
 f.ctr(u,t-.55,8.267,4.491,.606,.14,dark,'galleryEdge',0,true);
 f.sign(u+2.129,8.191,u-2.129,8.191,t-.548,.511,'↑  商场    Shops    M','#fff3da','#252b31');
 f.sign(u-2.129,8.351,u+2.129,8.351,t-.548,.511,'↑  5号线    Metro','#fff3da','#252b31');
 f.spawn('塘朗城广场 · '+(j===0?'A':'B')+'口门厅',u,3.914,b,u,14.37,b+1.724);
 guide(k,f,'塘朗城 '+(j===0?'A':'B')+' 连桥进商场',[[u,-8.213,b],[u,13.076,b]]);
 guide(k,f,'塘朗城 '+(j===0?'A':'B')+' 商场返连桥',[[u,15.227,b],[u,-12.814,b]]);
}
function liftLobby(f,x,X,b,t,j){
 const {k}=f;
 f.wall(x,35.016,x,38.713,b,t,.273,ivory,'galleryTrim');
 f.wall(X,35.016,X,38.713,b,t,.273,ivory,'galleryTrim');
 f.wall(x,38.446,X,38.446,b,t,.164,ivory,'galleryTrim');
 const arr=lifts.map(r=>r[0]).filter(u=>u>x&&u<X);
 for(let u of arr){
  for(let s of [-1,1]){
   f.ctr(u+1.379*s,(b+t)*.5,35.134,.188,t-b,.193,dove,'galleryTrim');
   f.ctr(u+1.297*s,(b+t)*.5,35.017,.033,t-b,.049,glow,'galleryLine');
  }
  f.ctr(u,t-.556,35.096,2.547,1.096,.161,0xc7c2ba,'galleryTrim');
  f.sign(u+.817,34.991,u-.817,34.991,t-.47,.332,j<0?parkingLabels[j+2]:names[j],'#433928','#d9ceb9');
 }
 if(arr.length===2){
  const center=(arr[0]+arr[1])*.5;
  f.ctr(center,(b+t)*.5,35.164,.313,t-b,.382,dove,'galleryTrim');
  f.ctr(center,b+1.675,34.947,.324,.554,.122,dark,'galleryEdge');
 }
}
function corridor(city,f,j,b,t,connections){
 const {k}=f;
 const soffit=t-thick;
 const g=(x,z,X,Z,seed,n)=>storeLine(city,f,x,z,X,Z,b,soffit,j,seed,n);
 if(!j){
  const [a,d]=connections;
  g(west,north,a-3.079,north,4);g(a+3.079,north,d-3.079,north,10);g(d+3.079,north,east,north,14);
  for(let [i,u] of connections.entries())entry(f,u,b,soffit,i);
 }else g(west,north,east,north,8);
 g(east,south,4.15,south,3);g(.21,south,-66.703,south,1);g(-73.694,south,west,south,8);
 g(west,south,west,north,1,3);g(east,north,east,south,11,3);
 liftLobby(f,-73.694,-66.703,b,soffit,j);liftLobby(f,.21,4.15,b,soffit,j);
 // Broad paving strips and quiet seating in the crossings between atria.
 for(const x of [-92.23,-3.593,23.828]){
  for(const s of [-1,1]){
   const z=axis+s*4.057;
   bench(f,x,z,b,s<0?PI:0,4,'塘朗城休憩区');
  }
  f.ctr(x,soffit-.433,axis,.126,.552,4.197,dark,'galleryEdge');
  const msg='↑  '+names[j]+'     电梯  Lift    ↑';
  f.sign(x+.072,axis+1.968,x+.072,axis-1.968,soffit-.439,.42,msg,'#fff5de','#272f35');
  f.sign(x-.072,axis-1.968,x-.072,axis+1.968,soffit-.439,.42,msg,'#fff5de','#272f35');
  for(let s of [-1,1])f.ctr(x,soffit-.142,axis+s*1.594,.036,.284,.036,grey,'galleryEdge');
 }
 for(let x=-139.91;x<64;x+=22.411)for(let z of [13.52,32.21])k.light(f.p(x,z),soffit-.267,6.5,9.232,0xffe5cd);
 const route=(p,X,y,x,z)=>guide(k,f,'塘朗城 '+names[j]+p,[[X,y,b],[x,z,b]]);
 for(let [part,u,U] of [['西',-144,-79],['中',-79,-5],['东',-5,63]]){
  route(' 北廊'+part,u,13.673,U,13.673);
  route(' 南廊'+part,U,32.139,u,32.139);
 }
 for(let u of [-71.77,-68.584,2.198])route(' 电梯'+u,u,13.568,u,33.457);
 for(let u of [-89.379,-75.496,6.111,20.322])route(' 扶梯穿廊'+u,u,13.741,u,31.735);
}
function roofDeck(city,f,rf,liftHoles){
 const {k}=f;
 city.zone('塘朗城 · 天台',f.p(-39,21),385);
 for(const [a,b] of [[west-6.351,east+6.119]]){
  f.wall(a,.515,b,.515,rf,rf+.54,.617,ivory,'galleryTrim');
  handrail(k,f.p(a,1.191),f.p(b,1.191),rf);
  for(let x of [a,b]){
   f.wall(x,.51,x,68.062,rf,rf+.518,.617,ivory,'galleryTrim');
   handrail(k,f.p(x,.521),f.p(x,67.9),rf);
  }
  handrail(k,f.p(a,67.754),f.p(b,67.754),rf);
 }
 // Access canopies have transparent returns, a solid service wall and a
 // level floor connected to the public lifts.
 for(let [x,X] of [[-73.694,-66.703],[.21,4.15]]){
  liftLobby(f,x,X,rf,rf+3.485,4);
  f.ctr((x+X)*.5,rf+3.582,35.927,X-x+.679,.238,6.773,ivory,'galleryTrim',0,true,true);
  f.ctr((x+X)*.5,rf+3.418,33.238,X-x-.029,.062,.097,glow,'galleryLine');
 }
 const r=seedRand(383813);
 for(let j=0;j<9;j++){
  const x=-145.825+j*25.882;
  f.ctr(x,rf+.349,3.968,14.227,.698,2.655,concrete,'stone',0,true,true);
  f.ctr(x,rf+.737,3.968,13.846,.074,2.387,0x637640,'solid');
  for(let u=0;u<3;u++){
   const p=f.p(x+4.61*(u-1),3.977);
   k.extraTrees.push([p[0],p[1],j%4,5.261+r()*1.469,.81+r()*.202,k.ground+rf+.722,false]);
  }
  bench(f,x,6.847,rf,0,5,'塘朗城屋顶花园');
  for(let u of [-8.511,8.511]){
   f.posts(x+u,4.683,rf,rf+1.028,.081,grey,true);
   f.ctr(x+u,rf+.857,4.683,.207,.239,.207,glow,'galleryLine');
  }
 }
 for(let i=0;i<12;i++){
  const x=-141.83+17.72*i;
  if(x>-77&&x<-64||x>-1&&x<7)continue;
  f.ctr(x,rf+.309,36.547,8.338,.629,2.313,ivory,'stone',0,true,true);
  f.ctr(x,rf+.689,36.547,7.992,.195,2.014,0x62834d,'solid');
  const p=f.p(x,36.547);k.extraTrees.push([...p,4,5.424,.846,k.ground+rf+.769,false]);
 }
 f.spawn('塘朗城屋顶花园',-71.509,31.909,rf,-81.605,7.937,rf+1.836);
 guide(k,f,'塘朗城 屋顶由西至东',[[-147.992,11.722,rf],[-67.802,11.722],[-2.428,11.722],[66.479,11.722,rf]]);
 for(let [x]of lifts)guide(k,f,'塘朗城 屋面客梯'+x,[[x,33.941,rf],[x,10.98,rf]]);
}
const concrete=0xc2beb1;
export function gallery(city,f,levels,links,limits){
 const {k}=f;
 const shafts=lifts.map(([x,z],i)=>shopLift(f,x,z,[...parkingLevels,...levels],PI,'塘朗城 '+(i===2?'东座':'西座 '+(i+1))+'客梯',[...parkingLabels,...names],2.515,2.517));
 parking(city,f,shafts,levels,liftLobby,lifts);
 const [x,X,Z]=limits;
 for(let j=0;j<5;j++){
  const b=levels[j];
  city.zone('塘朗城'+names[j],f.p(-41,22),j===4?447:194);
  let atria=j===0?[]:holes(f,j),voids=[...atria];
  if(j>0&&j<4)for(let u of transit)voids.push(escalatorHole(f,u));
  voids.push(...shafts);
  f.deck(x,j===0?-.028:0,X,Z,b,j===4?0xd6d2c7:0xffffff,j===4?'slabs':'tileTown'+j,thick,voids,{
   edge:0x92989e,side:'galleryFascia',under:j?0xffffff:0x83858a,soffit:j?'ceilingGrid':'galleryTrim',uv:.161});
  for(let ring of atria)fascia(f,ring,b,false,j===4);
  if(j===4){
   canopies(f,atria,b);
   roofDeck(city,f,b,shafts);
  }else{
   if(j)for(let u of transit)fascia(f,escalatorHole(f,u),b,true);
   corridor(city,f,j,b,levels[j+1],links);
   if(j<3)for(let u of transit)bank(f,u,j,b,levels[j+1]);
  }
 }
 f.spawn('塘朗城广场 · 中庭',-63.972,22.499,levels[1],-34.782,22.625,levels[1]+3.566);
 f.spawn('塘朗城广场 · 东廊',32.721,14.526,levels[2],-15.664,21.528,levels[2]+2.031);
 f.spawn('塘朗城广场 · 西廊',-106.331,31.867,levels[3],-71.484,25.168,levels[3]+1.675);
}

// The outer stone-and-glass wall is opaque apart from the M-level entrances.
// Keep the upper gallery visible through the bridge openings and rooflights.
export function galleryVisibility(f){
 const {k}=f,lookup=names.slice(0,4).map(n=>'CITY-塘朗城'+n);
 k.updaters.push((dt,t,camera)=>{
  const a=camera.position,[u,v]=f.uv([a.x,a.z]),y=a.y-k.ground;
  const interior=u>-157&&u<73&&v>-1&&v<69&&y>5.391&&y<35;
  const upper=y>=28.026&&y<60&&u>-167&&u<87&&v>1&&v<52;
  const bridge=y>4.824&&y<14.217&&v>-62&&v<1&&Math.min(Math.abs(u+38.089),Math.abs(u-48.343))<9.6-.09*v;
  for(let i=0;i<4;i++){
   const g=k.zones[lookup[i]];
   if(g)g.visible=interior||upper||bridge&&i<(v>-4?4:2);
  }
 });
}
