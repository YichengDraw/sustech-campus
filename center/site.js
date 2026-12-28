import {eastPost} from './wayPost.js';
import {cutThrough} from './westCore.js';
import {northPorch,northDeck} from './northPorch.js';
import {museumHoles} from './museumStair.js';
import {helix,helixGate} from './helix.js';
import {restaurant} from './southWalk.js';
import {granite,paving} from './granite.js';
import {brass} from './brass.js';
import {eastLip,eastApproach} from './eastStair.js';
import * as T from 'three';
import {sprig} from './foliage.js';
import {PI,TAU,rad,distance,at,p3,edgeLoop,positive,shift,arc,yaw,boxRing,clamp,mix,contains} from './kit.js';
import {datum,cover,upper,lower,canopyVoids} from './plan.js';
import plates from './plates.json';
import {rail,steps,column,recLight,AL,STONE,WOOD} from './parts.js';
const F=.035;
function facadeDistance(p,a,b){
 const ax=b[0]-a[0],az=b[1]-a[1],n=ax*ax+az*az;
 return distance(p,at(a,b,clamp(((p[0]-a[0])*ax+(p[1]-a[1])*az)/n,0,1)));
}
function nearWall(p) {
 for (const ring of Object.values(lower)) {
  for(let i=0;i<ring.length;i++)if(facadeDistance(p,ring[i],ring[(i+1)%ring.length])<.45)return true;
 }
 return false;
}
function under(poly,p){
 return poly.some(([o,...v])=>contains(o,p)&&!v.some(r=>contains(r,p)));
}
function galleryGuard(k,a,b) {
 const L=distance(a,b),p=at(a,b,.5);
 if(L<.22||nearWall(p)||p[1]>60&&p[0]>-234&&p[0]<-212)return;
 // Make openings at the stair heads independently of the polygon vertex order.
 if(facadeDistance(at(...eastLip,.5),a,b)<.043)return;
 if(facadeDistance([-258.68,31.4],a,b)<.27||facadeDistance([-206.02,-51.51],a,b)<.54)return;
 if(helixGate(k,a,b))return;
 rail(k,a,b,5);
}
function platforms(k) {
 k.zone='shell';
 granite(k);paving(k);
 k.slab(cover,F,0,0xcbccca,'granite',[],{cast:false,collision:false,uv:.159});
 for(const [name,poly]of Object.entries(lower)){
  k.slab(name==='south'?restaurant:poly,datum,.12,0xe9eaf0,'tile',[],{cast:false,uv:.2,under:0xa2a5a2});
 }
 for(const [outer,...holes] of plates.mid){
  const walkVoids=contains(outer,[-266.231,39.492])?[...holes,...museumHoles]:holes;
  const {walk,voids,space}=northDeck(outer,walkVoids);
  k.slab(walk,5,.318,0xd7d9d8,'granite',cutThrough(walk,voids),{under:0xdcded8,edge:0xe3e4e2,uv:.18});
  [outer,...holes].forEach((ring,ri)=>{
   if(ri>0&&(contains(ring,[-188,-28])||contains(ring,[-169.77,-26.62])||contains(ring,[-202.27,35.3])))return;
   edgeLoop(ring,(a,b,i)=>{if(space&&!ri&&i<9)return;galleryGuard(k,a,b)});
  });
  if(space)northPorch(k,space);
 }
 for(const [outer,...holes]of plates.canopy){
  k.slab(outer,10,.385,0xf3f1ec,'roof',cutThrough(outer,holes),{under:0xa9adb0,edge:0xe5e7e4,side:'alum',soffit:'sheet'});
  [outer,...holes].forEach((r,ri)=>!(ri>0&&contains(r,[-169.77,-26.62]))&&edgeLoop(r,(a,b)=>{
    if(distance(a,b)<.09)return;
    k.wall(a,b,9.55,.61,.131,0xd3d7d8,'alum',true);
    k.wall(a,b,10.118,.053,.169,0xe8e9e6,'alum');
    if(!ri){
     const n=Math.ceil(distance(a,b)/1.86);
     for(let i=0;i<n;i++)k.box(at(a,b,i/n),9.85,.016,.59,.144,0x898f8e,'alum',yaw(a,b));
    }
  }));
 }
 // Exposed column grid and luminous metal canopy soffit.
 const all=[];
 function line(a,b,count,low=F,hi=9.64,r=.32,skip=[]) {
  for(let i=0;i<=count;i++) {
   if(skip.includes(i))continue;
   const p=at(a,b,i/count);
   if(all.some(q=>distance(q,p)<.65))continue;
   const top=under(plates.canopy,p)?hi:under(plates.mid,p)?4.69:low;
   if(top<=low+.1)continue;
   all.push(p);column(k,p,low,top,r);
   if(i<count) {
    const q=at(a,b,(i+.5)/count);
    if(under(plates.canopy,q))recLight(k,q,hi-.023,.4,.14,yaw(a,b));
   }
  }
 }
 line([-281.1,40.1],[-281.3,-15.2],6);
 line([-273.7,-28.2],[-214.94,-94.24],10);
 line([-214.94,-94.24],[-164.4,-70.96],8);
 line([-164.4,-70.96],[-162.42,38.54],12,F,9.6,.32);
 line([-162.42,38.54],[-216.6,66.83],7);
 line([-216.6,66.83],[-231.6,66.05],2);
 line([-231.6,66.05],[-281.1,40.1],6);
 line([-242.55,-25.51],[-177.13,5.24],9,F,9.61,.312,[5,6,7,8,9]);
 line([-219.6,-18.1],[-207.1,-42.2],4,F,9.63,.29,[0,1]);
 line([-239.39,-23.51],[-256.64,14.88],5);
 line([-256.67,14.88],[-257.69,28.4],2);
 line([-213.8,-11.4],[-191.1,-8.51],3,F,9.61,.3,[0]);

 line([-173.9,-3.19],[-166.06,-5.05],1,F,9.63,.317);
 line([-178.768,-9.07],[-166.114,-16.137],1,F,4.712,.315);
 // The canopy is perforated. Small tension cables cross the open eastern well.
 for(let i=0;i<48;i++){
  const x=-188.3+i*.488;
  const z=(x+188.58)*.464815+1.805,w=x<-184?-8.7:x<-177?-4.39:1.57;
  if(z-w>1)k.rod([x,9.992,w],[x,9.992,z],.017,0x899090,'alum');
 }
 for(let i=0;i<17;i++){
  const f=i/16,u=at([-224.82,-12.45],[-197.4,-.24],f),v=at([-219.18,-18.21],[-197.67,-9.44],f);
  k.rod(p3(u,9.91),p3(v,9.91),.022,0xa2aaa9);
 }
 eastApproach(k);
 steps(k,[-258.68,44.7],[-258.68,31.35],2.58,F,5-F,{count:30,landing:[15]});
 steps(k,[-198.7,-65.9],[-206.02,-51.51],3.86,F,5-F,{count:30,landing:[10,20]});
 helix(k);
}
function plantBed(k,center,w,d,turn=0,floral=false){
 k.box(center,F+.069,w,.14,d,0xadaca2,'stone',turn,false,true);
 k.box(center,F+.16,w-.15,.089,d-.15,0x46503c,'leaf',turn);
 const n=Math.round(w*d*5.19);
 for(let j=0;j<n;j++){
  const x=(k.rand()-.5)*(w-.43),z=(k.rand()-.5)*(d-.461),p=shift(center,turn,x,z),r=.334+.257*k.rand(),u=k.rand();
  const c=u<.33?0x3a5824:u<.66?0x6d8438:0x486536;
  k.primitive('globe',p,F+.267,r,.162+k.rand()*.21,r*.923,k.blend(c,.23),'leaf',k.rand()*PI);
  sprig(k,p,F+.367,r*.574,k.rand()*PI,floral&&k.rand()<.61);
 }
}
function tree(k,p,r,h) {
 // Use the same high-detail, wind-responsive foliage as the main landscape.
 k.extraTrees.push([p[0],p[1],k.extraTrees.length%3,h,.855,k.ground+F+.07,true]);
 k.shadow(p,F,3.43,3.43);
}
function outdoorBench(k,p,rot){
 const P=(x,z)=>shift(p,rot,x,z);
 for(const x of [-1.42,1.42]){
  k.box(P(x,0),F+.204,.235,.409,.55,0x999a8c,'stone',rot);
 }
 for(let i=0;i<5;i++)k.box(P(0,(i-2)*.113),F+.444,3.07,.074,.105,0xc6a771,'wood',rot);
 k.shadow(p,F,3.84,1.33,rot);k.solidBox(p,F+.238,3.05,.476,.562,rot);
 for(const x of [-.95,0,.95])k.seat(P(x,0),F,-rot,'在庭院长椅落座',.48);
}
export function site(k) {
 platforms(k);k.zone='green';
 plantBed(k,[-247,4.3],13.2,2.75,1.153,true);
 plantBed(k,[-203.5,-46.6],13.3,2.58,1.19,false);
 plantBed(k,[-178.1,24.535],6.725,1.863,.426,true);
 plantBed(k,[-235.2,-20.55],5.14,2.07,.63,true);
 for(const [p,r,h]of [[[-247.12,4.8],2.2,7.45],[[-205.5,-44.8],2.11,6.88]])tree(k,p,r,h);
 for(const [p,t]of [[[-218.75,13.9],0],[[-219.3,2.74],PI],[[-228.69,8.85],PI/2],[[-245.11,7.57],1.19],[[-210.57,8.81],-PI/2],[[-191.47,16.98],.212]])outdoorBench(k,p,t);
 brass(k);eastPost(k);
 k.zone='shell';
 k.spawn('南科大中心东广场',[-165.66,28.31],F,[-178.6,-6.88],7.42);
 k.spawn('中心下沉广场',[-235.6,14.21],F,[-190.9,-5.11],6.85);
 k.spawn('一丹图书馆平台',[-180.22,-3.63],5,[-195.29,-13.9],6.8);
}
