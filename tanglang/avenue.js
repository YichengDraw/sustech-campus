import {distance,yaw,at,p3,mix,edgeLoop,positive} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame,expand,normalizedFrame,terrace} from './highrise.js';
import {shade} from './mesh.js';
import {guide} from './line.js';

const cream=0xd3c3a5,retreat=0x544e4c,ivory=0xe2d3b6,stone=0xbcae95;
const dark=0x3a4249,silver=0xe1e4df;
const byte=(x)=>String(x);
export const kdKeys=[646148318,646148319,1360544287,669046558,669046560].map(byte);
export const bnKeys=[646148315,646148316,646148317,646148321,646148324,646148325,813752057,813752058,813752059].map(byte);
export const podiumKeys=[979983986,979983987,979983988,979983989,979983990,979983991,979983992,979983993,1187628260,1187628261,12463913].map(byte);

function deckShape(style){
 return g=>{
  const s=style===1,fascia=s?0xd1d1c1:style===2?0xd5c6a8:0xacbbc3;
  // Underside and the solid return of each protruding balcony.
  const y=s?.276:.191;
  g.box(0,.0,.487,1,y,.98,fascia);
  g.floor(.49,-y*.5-.008,-.008,-.49,.976,0x5b5f5d);
  const l=style===1?.592:.279;
  g.rect(-.499,y*.5,.98,.499,l,.98,fascia);
  g.rect(-.499,y*.5,0,-.499,l,.98,fascia);
  g.rect(.499,y*.5,.98,.499,l,0,fascia);
  const glass=s?0x8b9c9f:0x71848a;
  g.rect(-.493,l,.956,.493,1.041,.956,glass);
  g.rect(-.493,l,.03,-.493,1.041,.956,glass);
  g.rect(.493,l,.956,.493,1.041,.03,glass);
  g.rect(-.51,1.032,.975,.51,1.097,.975,0x455053);
  g.rect(-.488,l-.028,.994,.488,l+.029,.994,0xe7e2d4);
  for(let j=-1;j<=1;j++){
   const x=.248*j;
   g.rect(x-.006,l,.972,x+.006,1.063,.972,0x51585b);
  }
  if(style===2){
   g.rect(-.506,-.064,.991,.506,.033,.991,0xb7aa91);
   g.rect(-.506,-.11,.996,.506,-.071,.996,0x837b6c);
  }
 };
}
const standardDeck=[0,1,2,3].map(deckShape);
export function loggia(city,a,b,y0,t,n,r,width,kind=1,depth=1.29){
 const {k}=city,L=distance(a,b);
 if(L<.5)return;
 const e=faceFrame(k,a,b),x=L*(r-.5);
 const h=(t-y0)/n;
 for(let j=0;j<n;j++){
  city.instance('阳台 '+kind,standardDeck[kind],e,x,y0+j*h,.009,width,1,depth,354);
 }
 // End cheek and grille backing remain visible even at the long-range LOD.
 for(const s of [-1,1])city.box(e,x+s*(width*.5-.071),(y0+t)*.5,.063,.153,t-y0,.384,kind===1?dark:stone);
}

function canopy(city,f,x,z,w,y,c){
 const h=.363,sub=city.near('橱窗雨篷',f.origin,292);
 city.box(f,x,y,z+.977,w,h,2.34,c,0,sub);
 city.box(f,x,y-.015,z+2.163,w,.119,.09,0x6c6050,0,sub);
 for(const s of [-1,1]){
  city.box(f,x+s*(w*.5-.484),y+.131,z+.816,.147,.179,2.173,0x836e4f,0,sub);
  city.box(f,x+s*w*.3,y-.201,z+1.18,.277,.047,.088,0xf7e1b3,-1.94,sub);
 }
}

function shopEdge(city,a,b,t,stone,cream,mode=9){
 const {k}=city,L=distance(a,b),f=faceFrame(k,a,b);
 const n=Math.max(1,Math.round(L/5.821)),slot=L/n;
 city.edge(a,b,-1,t,1,L<1.2?0:mode,stone,{pitch:2.96});
 const group=city.near('沿街铺面',f.origin,460);
 for(let j=0;j<n;j++){
  const x=-L*.5+(j+.5)*slot;
  city.box(f,x-slot*.5,t*.482,.109,.453,t+.32,.622,cream,0,group);
  city.box(f,x-slot*.5,.427,.109,.547,.83,.774,0x8f887a,0,group);
  if(slot<2.45)continue;
  city.box(f,x,t-1.017,.137,slot-.511,.721,.36,0x484a47,0,group);
  city.box(f,x,t-1.445,.17,slot-.493,.084,.374,stone,0,group);
  for(const sign of [-1,1]){
   city.box(f,x+sign*.072,1.587,.095,.038,.959,.147,0xd6bf91,0,group);
   city.box(f,x+sign*1.064,1.685,.082,.069,3.391,.16,0x453b33,0,group);
  }
  city.box(f,x,.285,.109,slot-.381,.561,.269,0x79756c,0,group);
 }
 city.strip(a,b,t-.483,t+.087,.612,cream,.496);
 city.strip(a,b,t-1.587,t-1.457,.638,cream,.589);
}
function keda(city){
 const {k}=city;
 const estate=[[ -9.64,542.26],[39.61,512.59],[84.55,483.36],[131.98,452.64],[151.1,476.16],[174.58,547.57],[125.02,562.14],[101.03,567.37],[108.41,600.02],[30.35,621.91],[21.51,598.28],[18.89,583.21],[5.58,561.89]];
 const plinth=positive(estate)?estate.reverse():estate;
 city.include('kd-plinth',6.12,plinth,[82,540]);
 city.zone('科大雅苑',[75,539],235);
 city.cap(plinth,5.03,0x929a87);
 edgeLoop(plinth,(a,b)=>{
  shopEdge(city,a,b,5.03,stone,cream);
 });
 city.band(plinth,5.04,5.64,.324,0xaba892,.139);
 city.band(plinth,5.61,5.712,.433,ivory,.2);
 // Street-side service bays with slightly different signs and glazing.
 const storefront=[['生活超市',7],['咖啡',5],['花店',4.6],['便利店',6.7],['面包坊',5.7]];
 const walk=[[39.61,512.59],[-9.64,542.26]],g=faceFrame(k,...walk);
 for(let j=0;j<5;j++){
  const x=(j-2)*11.42,txt=storefront[j][0],w=storefront[j][1];
  g.sign(x-w*.5,.439,x+w*.5,.439,4.002,.573,txt,'#ece0c4','#343636');
 }
 const name=frame(k,[-.978,556.31],2.094);
 canopy(city,name,0,0,8.16,4.166,0x564b3c);
 name.sign(-3.501,2.227,3.501,2.227,4.166,.316,'华 晖 云 门　　科大雅苑','#f7ddb1','#29251d');
 const photoPoint=[-14.31,539.13];
 k.spawn('科大雅苑 · 学苑大道',photoPoint,k.H(...photoPoint)-k.ground,[23.66,519.22],15.1);
 // Shrub bands and trees in the raised patio on the second storey.
 const bed=city.near('科大雅苑平台绿化',[67,540],256);
 for(const [x,z,w,d,r]of [[41,565,34,6,.54],[81,546,39,6,.412],[113,512,22,9,.541],[97,556,22,4,.23],[25,574,19,5,.53]]){
  const f=frame(k,[x,z],r);
  city.box(f,0,5.31,0,w,.74,d,0x928972,0,bed);
  city.box(f,0,5.76,0,w-.417,.531,d-.411,0x526934,0,bed);
  for(let j=0;j<Math.floor(w/8);j++){
   const p=f.p((j+.55)*8-w/2,0);
   k.extraTrees.push([p[0],p[1],2,5.871+j*.73,1,k.ground+5.941,true]);
  }
 }
 for(const [i,key]of kdKeys.entries()){
  const d=city.map.get(key);if(!d)continue;
  const ring=d.footprint,{f}=normalizedFrame(k,d);
  const bottom=7.436,n=37,top=117.22;
  city.include(key,120);
  city.wall(ring,4.872,bottom,1,8,0x514c44,{pitch:3.3,close:false});
  const outline=city.wall(ring,bottom,top,n,2,retreat,{
   cap:0xb7b3a5,pitch:3.172,
   select:(a,b,j,outline)=>{
    const L=distance(a,b);
    if(L<2.283)return {mode:L<1.56?0:12,col:cream};
    if(L<4.73&&j%3===1)return {mode:8,col:0x433e39};
    if(L>7){
     const cnt=Math.max(1,Math.round(L/12.2)),w=Math.min(3.8,L/(cnt*2.4));
     for(let z=0;z<cnt;z++){
      const pos=(z+(z%2?.62:.38))/cnt;
      loggia(city,a,b,bottom,top,n,pos,w,2,1.44);
     }
    }
    return {mode:L<4.42?6:2,col:L<4.42?stone:retreat};
   }
  });
  edgeLoop(outline,(a,b,j)=>{
   const L=distance(a,b);if(L<1.)return;
   const subdivisions=Math.max(1,Math.round(L/6.831));
   for(let t=0;t<subdivisions;t++){
    const front=Math.max(0,L/subdivisions),wide=j%3===0?.876:.527;
    city.pier(a,b,t/subdivisions,4.981,top+1.574,Math.min(wide,front*.338),.414,cream);
    if(L>5)city.pier(a,b,(t+.067)/subdivisions,7.011,top+1.357,.109,.211,0xb3a387);
   }
   if(L>5.4&&L<12.5&&j%3===0){
    city.pier(a,b,.453,5,top+2.169,1.52,.346,cream);
    city.pier(a,b,.276,5,top+1.746,.219,.376,ivory);
    city.pier(a,b,.601,5,top+1.971,.158,.374,ivory);
    city.pier(a,b,.435,bottom,top,.247,.401,0x89785c);
   }
  });
  const h=(top-bottom)/n;
  for(let floor of [0,3,16,33,37]){
   const y=bottom+h*floor;
   city.band(outline,y-.279,y+.127,.521,cream,.447);
   if(!floor||floor===37)city.band(outline,y+.148,y+.337,.622,ivory,.533);
  }
  city.band(outline,top+.287,top+1.344,.335,0xbba989,.154);
  if(i===3){
   city.roof(f,-24,-.66,top,12.6,9.5,stone,3.7);
   city.roof(f,21,1,top,14.52,9,stone,3.7);
  }else city.roof(f,1,.63,top,13.18,7.19,stone,3.14);
 }
}

function wovenPair(city,d,h,n,half){
 const {k}=city,{f}=normalizedFrame(k,d),ring=d.footprint;
 const b=20.971,crown=h-2.22,slab=(crown-b)/n;
 city.include(d.k,h+1.853);
 city.wall(ring,17.853,b,1,8,0x303638,{close:false});
 let long;
 const outline=city.wall(ring,b,crown,n,1,dark,{pitch:3.11,cap:0xacafb0,
  select:(a,z)=>{
   const L=distance(a,z);
   if(L>32&&(!long||L>distance(...long))){
    long=[a,z];return {skip:true};
   }
   if(L>10.3){
    loggia(city,a,z,b,crown,n,.54,Math.min(4.12,L*.297),1,1.391);
   }
   return L<9.09?{mode:6,col:0xbfc0b1}:{mode:1,col:0x4b5358};
  }
 });
 if(long){
  const [a,z]=long;
  const g=faceFrame(k,a,z),cores=half?1:2;
  // The gate-facing elevation is two mirror-image cores. Exterior cabinets,
  // protruding balconies and full-height paired white fins have distinct bays.
  const prof=[0,.012,.098,.112,.185,.329,.423,.5,.577,.671,.815,.888,.902,.988,1];
  const modes=[0,1,0,1,7,13,1,1,13,7,1,0,1,0];
  for(let l=0;l<cores;l++){
   const x=l/cores,X=(l+1)/cores,c=.5*(x+X);
   for(let j=0;j<modes.length;j++){
    const r=x+prof[j]/cores,R=x+prof[j+1]/cores;
    const p=at(a,z,r),q=at(a,z,R),w=distance(p,q),mode=modes[j];
    city.edge(p,q,b,crown,n,mode,mode===0?silver:dark,{repeat:1});
    if(mode===0)city.strip(p,q,17.92,crown+1.95,.733,silver,.575);
    if(mode===7){
     loggia(city,a,z,b,crown,n,(r+R)*.5,w,1,1.633);
     city.strip(p,q,crown-.22,crown+1.982,1.071,0xbbbbb1,.94);
    }
   }
   city.pier(a,z,c,17.98,crown+1.611,.528,1.27,0x293238);
   city.strip(at(a,z,c-.23/cores),at(a,z,c+.23/cores),crown-.21,crown+2.175,1.45,0x373c3e,1.032);
   const mid=(c-.5)*g.l;
   city.box(g,mid,19.41,.235,4.51,2.98,1.37,0xb5b2a6);
   for(let u of [-.376,-.218,.239,.388]){
    city.box(g,mid+g.l*u/cores,19.411,0,.585,3.196,.662,0xc2c1ba);
   }
  }
 }
 edgeLoop(outline,(a,q)=>{
  const L=distance(a,q);if(L<3||L>32)return;
  city.pier(a,q,.039,17.939,h,.466,.548,silver);
  if(L>10)city.pier(a,q,.957,b,h,.377,.387,silver);
 });
 city.band(ring,b-.331,b,.555,0x706f69,.312);
 city.band(ring,crown,crown+1.151,.387,0x788184,.188);
 if(half)city.roof(f,0,0,crown,9.24,8,0x656d72,3.131);
 else for(let x of [-19.36,19.36])city.roof(f,x,1.78,crown,10.13,8.842,0x697072,3.22);
}

function southBlock(city,d,stories,top){
 const {k}=city,{f}=normalizedFrame(k,d),ring=d.footprint;
 city.include(d.k,top+3.01);
 const low=20.774,n=stories-4;
 city.wall(ring,17.842,low,1,8,0x434c4f,{close:false});
 const out=city.wall(ring,low,top,n,1,0x454e56,{pitch:3.013,select:(a,b,j)=>{
  const L=distance(a,b);
  if(L<1.7)return {mode:0,col:0xc6c8c0};
  if(L>9.7){
   const count=Math.max(1,Math.round(L/16.6));
   for(let p=0;p<count;p++){
    loggia(city,a,b,low,top,n,(p+.481)/count,Math.min(5.163,L/count*.413),1,1.423);
   }
  }
  if(j%4===0)return {mode:6,col:0xb7b9b3};
 }});
 edgeLoop(out,(a,b)=>{
  const L=distance(a,b);
  if(L<2.1)return;
  city.pier(a,b,0,17.94,top+1.267,.454,.539,silver);
  const count=Math.max(1,Math.round(L/9.05));
  for(let j=1;j<count;j++)city.pier(a,b,j/count,low,top+.947,.317,.421,0xa7aaa5);
 });
 city.band(out,top,top+1.227,.312,0x91938c,.167);
 if(d.k==='813752057')for(let x of [-16.94,16.94])city.roof(f,x,1.665,top,8.458,8.219,0x7b8483,3.341);
 else city.roof(f,0,-1.484,top,11.3,8.842,0x71797b,3.396);
}

function twins(city){
 const {k}=city,d=city.map.get('646148321');if(!d)return;
 const {f}=normalizedFrame(k,d);
 const b=17.886,mid=36.19,top=192.763;
 city.include(d.k,199.94);
 city.wall(d.footprint,b,mid,5,3,0x627277,{pitch:2.754});
 city.band(d.footprint,mid-.439,mid+.141,.77,0x999f9c,.43);
 for(let sign of [-1,1]){
  const t=frame(k,f.p(sign*31.48,-sign*11.039),f.a+(sign>0?Math.PI:0));
  const outline=t.q([[-19.41,16.421],[18.264,16.421],[18.264,-16.05],[-10.021,-16.05],[-10.021,5.762],[-19.41,5.762]]);
  const out=city.wall(outline,mid,top,41,3,0x3f4b4d,{pitch:2.404,cap:0xa4aba8});
  edgeLoop(out,(a,b,j)=>{
   const l=distance(a,b);
   city.pier(a,b,0,mid,top+5.31,.866,.627,0xc1c6be);
   let n=Math.max(1,Math.round(l/6.588));
   for(let i=1;i<n;i++)city.pier(a,b,i/n,mid,top+.29,i%2?.186:.333,.229,i%2?0x63767b:0xbabdb8);
   if(l>25.1){
    const x=.287;
    city.pier(a,b,x,mid,top+1.14,1.792,.417,0xa8b0aa);
    city.pier(a,b,x,mid,top,.945,.516,0x55616b);
   }
   city.edge(a,b,top,top+5.119,1,8,0x727d80,{pitch:2.48});
  });
  city.band(out,top+5.105,top+5.335,.722,0xb9c4c1,.452);
  city.band(out,top+5.315,top+5.519,.695,0xe9f1e8,.462,-1.192);
  city.roof(t,-3,-5.35,top,16.216,12.39,0x7e8584,6.141);
  for(let j of [0,1,2,3]){
   city.box(t,3.426*j-10.874,top+5.635,7,2.7,1.405,6.81,0x737e80);
  }
  for(let j of [12,27]){
   const y=mid+(top-mid)*j/41;
   city.band(out,y-.476,y+.499,.266,0x454c50,.225);
   city.band(out,y+.537,y+.649,.311,0xe0dfd7,.254,-.794);
  }
 }
 // Architectural bridges leave a tall open slot between both curtain walls.
 for(const [base,height]of [[mid-.164,3.115],[top-6.612,6.201]]){
  city.box(f,0,base+height*.5,0,26.987,height,8.177,0x697b85);
  city.box(f,0,base+height,0,27.081,.473,8.941,0xadbbb6);
  for(let s of [-1,1])for(let i=0;i<12;i++){
   city.box(f,2.126*(i-5.5),base+height*.5,s*4.096,.267,height,.277,0xbec7c4);
  }
 }
}
export function towers(city){
 keda(city);
 for(let key of bnKeys){
  const d=city.map.get(key);
  if(!d||key==='646148321')continue;
  if(key==='646148315'||key==='646148316'||key==='646148317')wovenPair(city,d,135.947,38,key==='646148317');
  else if(key==='813752057')southBlock(city,d,42,134.064);
  else if(key==='813752058')southBlock(city,d,45,143.117);
  else southBlock(city,d,47,148.814);
 }
 twins(city);
}
