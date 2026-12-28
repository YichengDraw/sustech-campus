// BaoNeng Global. The cross streets remain at grade below the two retail
// decks. The atrium and three secondary openings are aligned to the OSM
// road centrelines and the opening-week aerial photograph.
import * as T from 'three';
import {frame} from '../gym/frame.js';
import {p3,at,yaw,distance,PI,edgeLoop,positive,seedRand} from '../center/kit.js';
import {terrace,faceFrame,expand} from './highrise.js';
import {banner,market,railLights,shopLift,bench,handrail} from './arcade.js';
import {podiumKeys} from './avenue.js';
import {guide,stations} from './line.js';

const b=4.926,m=7.22,roof=17.925;
const beige=0xc8b999,ivory=0xe3dccb,tin=0x877860,warm=0xffdb9b,grey=0x35434a;
const fy=(k)=>frame(k,stations[0].origin,stations[0].angle);
const arched=(x,z,rx,rz,n=36)=>Array.from({length:n},(_,i)=>{
 const a=i*2*PI/n;return [x+rx*Math.cos(a),z+rz*Math.sin(a)];
});
const patch=(f,x,z,X,Z,r=3,n=4)=>terrace(f.rect(x,z,X,Z),r,n);
const C_court=[-109.15,-128.86],quay=-145.68;
const holes=f=>[
 patch(f,-77.4,-138.31,-42.85,-119.09,7.23),
 f.q(arched(...C_court,20.137,18.86,48)),
 terrace(f.q([[-181,-123.42],[-139,-130.962],[-139,-113.615],[-181,-107.53]]),6.5,4),
 terrace(f.q([[-221.4,-115.817],[-190,-121.915],[-190,-105.44],[-221.4,-100.063]]),5.72,4)
];
function shell(city,folio){
 const {k}=city,f=fy(k);
 city.zone('环球汇裙房',f.p(-98,-147),382);
 for(let index=0;index<8;index++){
  const d=city.map.get(podiumKeys[index]);if(!d)continue;
  const shape=positive(d.footprint)?d.footprint.slice().reverse():d.footprint;
  const bridge=index===1||index===4||index>5;
  const bottom=index>5?9.197:bridge?b-.087:-.31,top=index>5?16.976:roof;
  city.include(d.k,top);
  const face=(a,q)=>{
   // Preserve the roof and unaffected plaza frontage of the G podium.
   if(index===5&&folio){
    const bounds=folio.cut(a,q);
    if(!bounds)return;
    [a,q]=bounds;
   }
   let [x,z]=f.uv(a),[X,Z]=f.uv(q);
   const u=(x+X)/2,v=(z+Z)/2,L=distance(a,q);
   if(L<.02)return;
   const door=index===3&&((v>-49.1&&v<-48.25)||(v<-113.8&&v>-115.4&&u<-33.8&&u>-69));
   const avenue=index===2&&v<-199||index===0&&v<-239;
   const road=index===5&&v>-62||index===3&&v>-82;
   const many=Math.max(1,Math.round(L/7.59));
   const trim=city.near('环球汇檐下',f.p(-115,-133),396);
   const westGate=index===4&&v>-65.82||index===1&&v<-197;
   const color=avenue||road||westGate?beige:ivory;
   const uAt=(x0)=>at(a,q,(x0-x)/(X-x));
   let pieces=[[a,q]],inside=null;
   if(door){
    const one=uAt(-43.28),two=uAt(-34.68);
    const start=x<X?one:two,end=x<X?two:one;
    pieces=[[a,start],[end,q]];inside=[start,end];
   }
   
   for(const [p,r]of pieces){
    const dim=distance(p,r);
    if(dim<.023)continue;
    if(!bridge){
     city.edge(p,r,bottom,b,1,dim<1.?0:9,0x9b9284,{pitch:3.09});
     city.strip(p,r,.071,.376,.26,0x7d776b,.146);
    }
    city.edge(p,r,bridge?bottom:b,top,index>5?2:3,dim<1.61?0:9,0xc9bc9d,{pitch:2.736});
    const body=faceFrame(k,p,r);
    const n=Math.max(1,Math.round(dim/6.93));
    for(let i=0;i<n;i++){
     const a=(i+.5)/n,center=dim*(a-.5);
     if(!bridge){
      city.box(body,center-dim/(2*n),2.463,.16,.581,4.964,.846,ivory,0,trim);
      city.box(body,center-dim/(2*n),.273,.18,.698,.623,.966,0x7c7666,0,trim);
      city.box(body,center,4.124,.128,dim/n-.168,.887,.443,0x393833,0,trim);
      if(dim>3&&i%2===0&&Math.abs(z-Z)<19&&index!==2)
       banner(body,center-dim/(n*2)+.411,.367,center+dim/(n*2)-.411,3.841,4.473,(index*3+i)%16);
      if(avenue||road){
       city.box(body,center,3.626,.361,dim/n-.161,.039,.051,warm,-1.384,trim);
       city.box(body,center,4.776,.574,dim/n-.051,.223,1.299,color,0,trim);
      }
     }
     city.box(body,center-dim/(2*n),11.221,.074,.133,12.39,.282,0x968972,0,trim);
    }
    for(const y of (index>5?[9.265,13.401,top-.334]:[b,9.265,13.401,top-.334])){
     city.strip(p,r,y-.409,y+.264,.426,color,.301);
     if(L>10)city.strip(p,r,y+.238,y+.331,.476,warm,.354,-.641,trim);
    }
   }
   if(inside){
    const [p,r]=inside;
    city.edge(p,r,bottom,v<-110?b-.03:m-.093,1,v<-110?9:0,beige);
    city.edge(p,r,v<-110?m+2.277:m+3.662,top,2,9,beige);
    city.strip(p,r,top-.641,top,.683,ivory,.393);
    city.strip(p,r,v<-110?m+2.244:m+3.516,v<-110?m+3.24:m+4.46,.741,color,.377);
   }
  };
  edgeLoop(shape,face);
  city.cap(shape,top,0xadac9b,true);
  if(bridge)city.cap(shape,bottom-.074,0xd0c2a7,false);
  city.band(shape,top+.003,top+.479,.364,ivory,.189);
  if(index!==3)city.band(shape,b-.141,b+.069,.56,0xb4a68c,.484);
 }
}

function promenades(city){
 const {k}=city,f=fy(k);
 city.zone('环球汇环廊',f.p(-110,-128),252);
 const deck=f.q([[-266.3,-123.82],[-188,-134],[-137,-154.56],[-132.7,-162],[-129,-170.27],[-93,-173.236],[-88,-158.561],[-79,-149.88],[-33,-149.27],[-5,-144.411],[11.5,-140.729],[11.5,-114.141],[-25,-107.223],[-73.824,-107.142],[-119,-98.497],[-176,-91.971],[-238,-83.576],[-266.3,-84.518]]);
 const cuts=holes(f);
 k.slab(deck,b,.394,0xbab5a8,'slabs',cuts,{side:'solid',under:0x958f82,uv:.254});
 for(const [j,hole]of cuts.entries()){
  railLights(k,expand(hole,-.034),b-.81,.895);
  edgeLoop(hole,(a,q)=>{
   k.wall(a,q,b-.93,.159,.175,ivory,'shaft');
   k.wall(a,q,b+.077,.122,.151,warm,'bright');
   handrail(k,a,q,b+.086,1.192);
   k.wall(a,q,b+.006,.023,.443,0x8d826a,'shaft',false,false,.382);
   k.wall(a,q,b+.015,.022,.172,0xe5deca,'shaft',false,false,.795);
  });
  if(j===1){
   const outer=f.q(arched(...C_court,22.41,21.12,48));
   edgeLoop(outer,(a,p)=>k.wall(a,p,b+.017,.023,.087,0xae9473,'alum'));
  }
 }
 // The two road levels remain open at the four crossings below.
 for(const [x,z]of [[-204,-97],[-205,-121.8],[-187.7,-102.847],[-185.1,-124.06],[-179.6,-105],[-178.1,-126.8],[-156.5,-109.581],[-154.93,-132],[-143.666,-111.292],[-144.16,-133.011],[-127.457,-139.666],[-125.821,-114.579],[-91.7,-141.37],[-93.425,-113.664],[-56,-116.641],[-49,-140.79],[-30,-117.62],[-31,-138.94],[-10,-137.9],[-10,-114.96]]){
  f.posts(x,z,-.031,b-.168,.471,0xc5bcae);
  f.ctr(x,.478,z,1.078,.956,1.078,0x6e6c65,'shaft');
  f.ctr(x,b-.693,z,1.562,.659,1.58,0xc9bfad,'stone');
  for(let s of [-1,1])f.ctr(x,2.888,z+.464*s,.843,1.254,.079,jade((x*z)|0),'bright');
 }
 for(const [x,z,X,Z]of [[-127,-139,-127,-118],[-93,-139,-93,-118],[-118,-143,-100,-143],[-118,-114,-100,-114]]){
  const n=7;
  for(let i=-n;i<=n;i++){
   const l=i/(2*n)+.5;
   f.ctr(x+(X-x)*l,.067,z+(Z-z)*l,X===x?3.57:.579,.009,X===x?.632:3.57,0xd3d5ca,'solid');
  }
 }
 // Side approaches between the ground-level drop-off and raised ring.
 const asc=(x,z,X,depth)=>{
  f.stairs(x,z,X,z,depth,.051,b,{glass:true,landing:[10,21],stone:0xc2b4a1,stairsMat:'shaft'});
  const dir=Math.sign(X-x),entry=X+dir;
  const label=x>0?'东阶':'西阶';
  f.spawn('西丽宝能环球汇 · '+label,x-dir*3,z,.04,X,z,b+1.669);
  guide(k,f,'环球汇 '+label+'上',[[x-dir*.73,z,.046],[entry,z,b]]);
  guide(k,f,'环球汇 '+label+'下',[[entry,z,b],[x-dir*.63,z,.04]]);
 };
 asc(26.11,-135.986,11.5,5.312);
 asc(-281.29,-96.593,-266.3,4.612);
 for(const [x,z,Z]of [[11.5,-133.33,-114.14],[11.5,-140.63,-138.67],[-266.3,-123.41,-98.91],[-266.3,-94.274,-84.55]])
  f.rail(x,z,x,Z,b,1.182,{glass:true});
 f.spawn('西丽宝能环球汇 · 环形广场',-88.63,-116.46,b,-127.42,-135.824,b+2.881);
 guide(k,f,'环球汇 两街西向',[[-37.89,-115.988,b],[-42.4,-117.15],[-57.381,-117.47],[-78.93,-115.42],[-85.66,-114.276],[-93.82,-110.273],[-103.178,-107.862],[-114.696,-107.54],[-124.02,-112.59],[-134.118,-117.63],[-136.904,-106.43],[-184.189,-103.244],[-225.33,-96.322],[-247.4,-96.736,b]]);
 guide(k,f,'环球汇 环形北段',[[-85.123,-119.306,b],[-85.242,-136.634],[-92.629,-145.146],[-99.34,-149.68],[-108.974,-151.277],[-118.24,-149.75],[-127.71,-143.214],[-133.184,-131.443],[-132.94,-119.982,b]]);
 guide(k,f,'环球汇 东侧平台',[[-36.817,-117.726,b],[1.799,-117.593],[6.989,-120.932],[7.246,-135.966],[11.274,-135.986,b]]);
 guide(k,f,'环球汇 塘悟路',[[-108.16,-206.576,.037],[-108.14,-130.17],[-112.976,-74.16,.037]]);
 guide(k,f,'环球汇 塘朗东路',[[-233.161,-109.546,.037],[-162.144,-120.583],[-106.687,-129.236],[-46.16,-128.725],[26.72,-123.931,.037]]);
}
function jade(n){
 return [0x7ec8b1,0xd4b595,0x87b4c7,0xdac094,0xca948c][Math.abs(n)%5];
}
function deckD(city){
 const {k}=city,f=fy(k);
 city.zone('环球汇天桥层',f.p(-39,-86),148);
 const low=.052,soffit=10.91;
 // A shallow drop brings the station concourse through the south arcade
 // onto the raised ring. The clear end of the bridge is 5.14 metres wide.
 f.deck(-43.382,-96.311,-34.623,-48.994,m,0xd3ccc0,'slabs',.293,[],{uv:.216});
 f.deck(-43.349,-115.576,-34.622,-104.883,b+.009,0xcec7bb,'slabs',.288,[],{uv:.212});
 f.stairs(-38.92,-104.889,-38.92,-96.305,8.704,b,m,{count:15,landing:[8],glass:true,stone:0xc6b8a4,stairsMat:'shaft'});
 f.ctr(-38.978,soffit+.083,-80.621,9.076,.291,63.95,0xdbd6c8,'read',0,true);
 market(f,-43.277,-49.078,-43.277,-96.292,m,soffit,{seed:1,count:7,depth:2.817});
 market(f,-34.658,-96.307,-34.658,-56.653,m,soffit,{seed:6,count:6,depth:2.686});
 for(const side of [-1,1]){
  const x=side<0?-43.327:-34.651;
  f.ctr(x,(b+soffit)*.5,-105.718,.271,soffit-b,18.938,0x867c67,'stone',0,true,true);
  f.ctr(x-side*.24,soffit-.146,-106.414,.194,.113,17.03,0xceb38b,'bright');
  const offset=x-side*1.48;
  f.ctr(offset,soffit-.088,-79.737,.561,.164,60.117,0x74675b,'wood');
  f.ctr(offset,soffit-.187,-79.737,.083,.046,60.091,warm,'bright');
  f.ctr(offset,m+.012,-72.594,.101,.017,46.315,0x866f50,'alum');
  for(let j=0;j<10;j++){
   f.ctr(offset-side*.754,soffit-.088,-50.716-6.101*j,.307,.033,.307,warm,'bright');
  }
 }
 f.ctr(-34.666,9.063,-52.864,.228,3.755,7.433,ivory,'stone',0,true,true);
 f.ctr(-39.05,9.985,-48.311,10.069,.948,1.461,0x313d43,'shaft');
 f.sign(-42.844,-47.559,-35.255,-47.559,9.986,.711,'宝能环球汇　BAONENG GLOBAL','#fff1d8','#273139');
 f.ctr(-39.05,9.444,-48.311,10.069,.078,1.511,warm,'bright');
 for(const x of [-41.876,-34.776])f.rail(x,-48.989,x===-41.876?-40.43:-35.25,-48.989,m,1.078);
 for(let z of [-53.723,-76.251,-94.757,-110.357]){
  k.light(f.p(-39,z),soffit-.541,13,8.76,0xffe4ae);
  f.ctr(-39,9.977,z,3.73,.519,.117,0x3e3330,'shaft');
  f.sign(-40.77,z+.07,-37.23,z+.07,9.98,.394,'↑　环形广场　Plaza','#ffefcf','#352e2b');
  f.sign(-37.23,z-.07,-40.77,z-.07,9.98,.391,'地铁 5 号线　↑','#ffefcf','#352e2b');
 }
 f.spawn('宝能环球汇 · D 口连廊',-38.809,-52.328,m,-39.112,-66.514,m+1.602);
 guide(k,f,'塘朗站 D 口至环廊',[[-37.874,-33.614,m],[-37.812,-51.961],[-38.94,-95.765],[-38.892,-115.274,b]]);
 guide(k,f,'环球汇 连廊至地铁',[[-37.928,-116.877,b],[-38.963,-101.293],[-38.872,-68.176],[-37.836,-38.634,m]]);
}

function raisedArcade(city){
 const {k}=city,f=fy(k);
 const x=-80.743,X=-35.437,z=-147.407,Z=-140.188;
 const levels=[b,9.287,13.451];
 city.zone('环球汇北廊',f.p(-62,-144),168);
 const lift=shopLift(f,-58.354,-145.776,levels,0,'宝能环球汇观光梯',['L1','L2','L3']);
 const rises=[[-79.76,-68.88],[-47.377,-36.492]];
 for(let j=0;j<3;j++){
  const y=levels[j],t=levels[j+1]??17.784;
  if(j>0){
   const [a,d]=rises[j-1];
   const gap=f.rect(a,-145.047,d,-142.706);
   f.deck(x,z,X,Z,y,0xc7bdac,'slabs',.333,[lift,gap],{uv:.288,under:0xc9bfad,side:'shaft'});
   f.rail(x,z,x,Z,y,1.198,{glass:true});
   f.rail(X,z,X,Z,y,1.198,{glass:true});
   f.rail(x,Z,X,Z,y,1.192,{glass:true});
   f.rail(a,-145.047,a,-142.706,y,1.14);
   for(const v of [-145.047,-142.706])f.rail(a,v,d,v,y,1.086,{glass:true});
   railLights(k,f.rect(x-.041,Z+.025,X+.014,Z+.049),y-.625,.688);
  }
  if(j<2){
   const [a,d]=rises[j];
   f.stairs(a,-143.877,d,-143.877,2.359,y,t,{glass:true,count:27,stone:0xd0c4b1,stairsMat:'shaft'});
   guide(k,f,'环球汇 北廊 '+(j+1)+' 层上',[[a-.574,-143.864,y],[d+.708,-143.864,t]]);
   guide(k,f,'环球汇 北廊 '+(j+2)+' 层下',[[d+.676,-143.86,t],[a-.58,-143.86,y]]);
  }
  // Overhead slot lights articulate each landing and lead to the lift.
  f.ctr((x+X)*.5,t-.431,-140.797,X-x,.062,.173,warm,'bright');
  for(const u of [-78.316,-62.51,-43.614]){
   k.light(f.p(u,-141.78),t-.887,16,9.4,0xffe4b9);
  }
  for(let i=0;i<=6;i++){
   const a=x+i*(X-x)/6;
   f.posts(a,-140.588,y,t,.246,0xe4dac4);
  }
 }
 f.sign(-69.353,-147.01,-65.724,-147.01,16.989,1.275,'C 馆','#fffaee','#6f6658');
 f.spawn('宝能环球汇 · C 馆观景廊',-54.72,-141.771,levels[2],-89.132,-126.32,8.932);
 guide(k,f,'环球汇 三层看台',[[-37.778,-141.688,levels[2]],[-63.293,-141.688],[-77.912,-141.688,levels[2]]]);
}
function entrance(city){
 const {k}=city,f=fy(k);
 city.zone('环球汇南门',f.p(-113,-66),264);
 const a=-124.186,W=23.31,z=-64.511;
 const x=a+W*.5;
 f.ctr(x,18.824,z+2.647,W+2.15,.813,6.799,0xc6b498,'stone',0,true);
 f.ctr(x,18.344,z+5.976,W+2.181,.164,.41,warm,'bright');
 for(let j=0;j<18;j++){
  const X=x+(j-8.5)*1.231;
  f.ctr(X,18.348,z+2.317,.218,.437,4.424,0xb8a184,'shaft');
 }
 f.ctr(x,10.954,z+.185,W+.34,10.521,.373,0x5f706f,'shaft');
 const e=frame(k,f.p(x,z+.427),f.a);
 // Lattice around the large horizontal oval in the elevation.
 for(let i=0;i<25;i++){
  const u=(i-12)*.958,cap=4.155*Math.sqrt(Math.max(0,1-(u/8.782)**2));
  for(const s of [-1,1]){
   const h=5.436-cap;
   e.ctr(u,10.966+s*(cap+h*.5),.05,.141,h,.231,ivory,'shaft',0,true);
  }
 }
 for(let j=-6;j<=6;j++){
  const delta=j*.892,w=8.759*Math.sqrt(Math.max(0,1-(delta/4.157)**2));
  for(const s of [-1,1]){
   const l=11.763-w;
   e.ctr(s*(w+l*.5),10.966+delta,.072,l,.141,.257,ivory,'shaft');
  }
 }
 for(let i=0;i<48;i++){
  const a=i*PI/24,b=(i+1)*PI/24;
  e.beam(8.761*Math.cos(a),10.966+4.155*Math.sin(a),.168,8.761*Math.cos(b),10.966+4.155*Math.sin(b),.168,.166,ivory,'shaft','tube');
 }
 e.ctr(0,11.263,.1,15.471,2.311,.293,0x263841,'shaft');
 e.sign(-6.978,.267,6.978,.267,11.264,1.882,'宝 能 环 球 汇','#ffffee','#203342');
 e.sign(-5.793,.261,5.793,.261,9.547,.629,'BAONENG  GLOBAL','#efead8','#223339');
 for(let i=0;i<6;i++){
  const u=a+2.881+3.628*i;
  f.ctr(u,4.562,z-13.152,.299,.047,25.599,warm,'bright');
 }
 for(const s of [-1,1]){
  for(let j=0;j<3;j++){
   const p=f.p(x+s*(13.693+j*3.321),-61.537);
   k.extraTrees.push([p[0],p[1],4,8.774+j*.627,.963,k.ground,false]);
  }
 }
}
export function hub(city,folio){
 shell(city,folio);promenades(city);deckD(city);raisedArcade(city);entrance(city);
}
