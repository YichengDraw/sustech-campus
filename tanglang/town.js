import {garageEdge} from './garage.js';
// Shenzhen Metro published the parking-to-roof sequence and the two elevated
// entrances. Floor elevations interpolate the storeys to the surveyed bridge
// and the massing in their photographs. Dimensions below are in metres.
import {frame} from '../gym/frame.js';
import {stations} from './line.js';
import {retailFinish,poster} from './retailLook.js';
import {gallery} from './gallery.js';
import {at,distance,edgeLoop,positive,PI,seedRand} from '../center/kit.js';
import {bench,market} from './arcade.js';

export const townKeys=['752102721','614172715','614172716','614172717'];
const concrete=0xc7c7bf,white=0xe0dbcf,shadow=0x444f55,silver=0xb1b8b9;
const bronze=0x947552,dark=0x313e47,light=0xffdfa1;
export const levels=[7.22,12.1,17.2,22.52,28.13],rf=levels[4];
export const connections=[-38.089,48.343];
const west=-156.4,east=72.7,back=68.185;
const limits=[west,east,back];
export function townFrame(k){
 const s=stations[0],f=frame(k,s.origin,s.angle);
 return frame(k,f.p(0,84.28),s.angle-.006834);
}
function towers(city,f){
 const {k}=city;
 for(let i=0;i<3;i++){
  const id=townKeys[i+1],d=city.map.get(id);if(!d)continue;
  const rect=d.footprint.map(f.uv);
  const x=Math.min(...rect.map(p=>p[0])),X=Math.max(...rect.map(p=>p[0]));
  const z=Math.min(...rect.map(p=>p[1])),Z=Math.max(...rect.map(p=>p[1]));
  const w=X-x,q=Z-z,mid=.5*(x+X),center=.5*(z+Z);
  const isA=i===0,hotel=i===2;
  const top=isA?196.7:139.16,main=top-(isA?8.45:7.13);
  const crown=top-(isA?1.37:1.06);
  const shape=f.rect(x+.18,z+.22,X-.18,Z-.22);
  city.include(id,top,shape);
  const skin=city.near('塘朗城西区·'+i,f.p(mid,center),494);
  const floors=isA?38:33,h=(main-rf)/floors;
  const split=isA?[0,12,25,floors]:[0,10,22,floors];
  for(let s=0;s<3;s++){
   const start=split[s],n=split[s+1]-start,b=rf+h*start,t=rf+h*(start+n);
   city.wall(shape,b,t,n,isA?11:6,isA?0x9ba7ab:0xc2c3be,{
    close:false,
    select:(a,q)=>{
     const [u,v]=f.uv(a),[U,V]=f.uv(q);
     const side=Math.abs(v-V)>7;
     return side?{mode:5,pitch:4.33,col:0xd2d3cc}:{pitch:isA?2.862:3.61,mode:hotel&&s===0?4:isA&&s===2?3:6};
    }
   });
   if(s>0){
    city.band(shape,b-.73,b+.674,.694,isA?0x6f7477:0x526067,.572);
    city.band(shape,b-.769,b-.587,.737,concrete,.658);
    city.band(shape,b+.531,b+.702,.713,concrete,.659);
    if(isA)city.band(shape,b-.624,b-.532,.759,light,.668,-.418);
   }
   if(s===0&&hotel)city.band(shape,t-.431,t+.552,.891,0xcac4b8,.815);
  }
  city.wall(shape,main,crown,1,8,0x7c8382,{pitch:1.409});
  city.band(shape,crown-.165,crown+.21,.882,white,.838);
  city.band(shape,crown-.336,crown-.184,.861,light,.823,-.55);
  for(const sign of [-1,1]){
   const v=sign<0?z:Z,front=(u,y,w,h,d,c,e=0,m)=>city.box(f,u,y,v+sign*(d*.5-.13),w,h,d,c,e,m);
   const n=isA?6:9;
   for(let j=0;j<=n;j++){
    const u=x+1.12+j*(w-2.24)/n;
    const d=isA?1.007:.59;
    if(isA||j===0||j===n)front(u,(rf+main)*.5,j===0||j===n?1.258:.891,main-rf,d,white);
    front(u,(main+crown)*.5,1.039,crown-main,d+.09,white);
    if(j<n){
     front(u+(w-2.24)*.5/n,crown-.547,(w-2.24)/n,.099,d-.214,light,-.97);
     front(u+(w-2.24)*.5/n,crown-1.253,(w-2.24)/n,.195,d-.263,silver);
    }
    if(isA&&sign<0)front(u,(rf+crown)*.5,.059,crown-rf,d+.061,0xf5e5be,-.127,skin);
   }
   // Typical window rows, the two deep shadow joints and corner piers.
   for(let j=1;j<=floors;j++){
    const y=rf+j*h;
    front(mid,y-.023,w,isA?.233:.421,isA?.439:.398,isA?0xbfc4c5:0xdfdbd0,0,skin);
    if(!isA&&(!hotel||j>10))front(mid,y-.596,w-.32,.106,.481,0x80898a,0,skin);
   }
   if(!isA){
    for(let j=0;j<(hotel?11:16);j++){
     const u=mid+(j-(hotel?5:7.5))*(hotel?4.206:2.987);
     const b=hotel?rf+10*h:rf;
     front(u,(b+main)/2,.199,main-b,.364,0xc9cac5,0,skin);
     if(hotel)front(u,rf+5*h,.456,10*h,.541,white,0,skin);
    }
   }
   const u=sign<0?x:X;
   city.box(f,u,(rf+crown)*.5,z+.592,1.46,crown-rf,1.966,white);
   city.box(f,u,(rf+crown)*.5,Z-.6,1.46,crown-rf,2.113,white);
   city.box(f,u,(rf+main)*.5,center,.816,main-rf,2.78,dark);
   city.box(f,u+sign*.285,(rf+main)*.5,center+2.674,.417,main-rf,1.79,concrete);
   city.box(f,u,main+3.79,center,.713,crown-main,1.131,white);
  }
  city.roof(f,mid-5.74,center,crown,21.833,12.417,silver,1.623);
  city.roof(f,mid+11.411,center,crown,9.442,8.326,concrete,1.118);
  if(hotel){
   city.zone('君璞酒店',d.center,299);
   f.ctr(mid,rf+3.876,z-.459,21.107,2.167,.363,0x493e3b,'shaft');
   f.sign(mid+9.24,z-.667,mid-9.24,z-.667,rf+3.855,1.534,'深铁塘朗城君璞酒店','#ffe6bd','#493e3b');
  }
 }
}
function exterior(city,f){
 const {k}=city;
 const id=townKeys[0],ring=f.rect(west,0,east,back);
 const n=(a,b)=>f.p(a,b);
 const near=city.near('塘朗 · 外檐',n(-41,12),456);
 city.include(id,rf,ring,n(-42,33));
 garageEdge(city,f,ring,west,east,levels[0]-.43);
 // The transfer storey has a continuous dark band below the cream cladding.
 const exposed=[f.p(west,0),f.p(west,back),f.p(east,back),f.p(east,0)];
 city.edge(exposed[0],exposed[1],levels[0]-.43,rf,4,3,0xb9b5b0,{pitch:2.03});
 city.edge(exposed[1],exposed[2],levels[0]-.43,rf,4,11,0xb4b5af,{pitch:2.63});
 city.edge(exposed[2],exposed[3],levels[0]-.43,rf,4,3,0xb3b8b8,{pitch:2.15});
 city.band(ring,5.869,6.706,1.546,white,1.25);
 city.band(ring,2.341,2.952,1.056,0xb9ac98,.864);
 for(let i=0;i<36;i++){
  const u=west+1.39+i*6.447;
  city.box(f,u,2.784,-.473,.694,6.203,1.214,concrete,0,near);
 }
 const a=connections[0],b=connections[1],door=2.65;
 for(const [u,v] of [[west,a-door],[a+door,b-door],[b+door,east]]){
  city.edge(n(v,0),n(u,0),levels[0]-.43,levels[1],1,4,0x79898d,{pitch:1.728});
 }
 for(const [u,v,style,top]of [[west,-94.96,4,levels[3]],[-94.96,a-5.612,0,levels[3]],[a-5.612,a+5.612,4,levels[3]],[a+5.612,39.74,0,levels[3]],[39.74,east,4,rf]]){
  const t=style?0x87989a:0xe3dbcb;
  city.edge(n(v,0),n(u,0),levels[1],top,top===rf?3:2,style,t,{pitch:1.717});
  if(!style){
   for(let j=0;j<6;j++)city.box(f,(u+v)*.5,levels[1]+(j+1)*(top-levels[1])/6,-.045,v-u,.066,.124,0xc4bdb1);
   for(let j=1;j<Math.ceil((v-u)/4.21);j++)city.box(f,u+j*4.21,(levels[1]+top)*.5,-.029,.018,top-levels[1],.09,0xc7c0b4,0,near);
  }else{
   for(let j=0;j<=Math.round((v-u)/1.75);j++)city.box(f,u+j*1.75,(levels[1]+top)*.5,-.073,.109,top-levels[1],.29,0xa4aba9,0,near);
   for(let j=0;j<6;j++)city.box(f,(u+v)*.5,levels[1]+j*(top-levels[1])/6,-.134,v-u,.107,.329,silver,0,near);
  }
 }
 for(const [u,v,c]of [[west,-54.95,0xa7784d],[-54.95,39.74,0xe5dfd1]]){
  city.edge(n(v,0),n(u,0),levels[3],rf,1,0,c,{pitch:4.711});
  for(let j=0;j<2;j++)city.box(f,(u+v)*.5,levels[3]+j*.236,-.142,v-u,.163,.358,0xd9cfc2);
 }
 city.box(f,-57.598,17.584,-.42,10.281,23.386,.894,0x7c827d);
 for(let j=0;j<6;j++)city.box(f,-61.898+j*1.72,17.414,-.89,.071,23.22,.225,silver);
 city.band(ring,rf-.438,rf+.343,.832,white,.655);
 city.band(ring,rf-.808,rf-.718,.631,light,.466,-.594);
 city.zone('塘朗城 · 北门',n(-41,0),425);
 f.ctr(-57.6,24.061,-1.138,8.9,3.12,.417,0x373b3d,'shaft');
 f.sign(-53.544,-1.361,-61.667,-1.361,24.688,1.396,'塘朗城','#fff7ea','#373b3d');
 f.sign(-53.544,-1.361,-61.667,-1.361,23.312,.851,'TANG LANG  TOWN','#fece99','#373b3d');
 // Original eight-poster sequence follows the sign rectangles in the survey.
 for(const start of [-144.785,5.876]){
  const len=start<0?6:4;
  for(let j=0;j<len;j++){
   const u=start+j*(start<0?7.682:7.932),v=u+7.128;
   const b=start<0?22.778:17.343,t=start<0?27.462:25.989;
   city.box(f,(u+v)/2,(b+t)*.5,-.419,v-u+.139,t-b+.155,.342,shadow,0,near);
   poster(k,f.p(v,-.596),f.p(u,-.596),b,t,(j+(start>0?6:0))%8);
  }
 }
 // Pedestrian bridge abutments. Keep the two concrete bridge decks uncovered.
 for(const x of connections){
  const y=levels[0];
  for(const side of [-1,1]){
   f.ctr(x+side*2.61,y+1.968,-.123,.334,3.936,.877,0x836947,'galleryEdge',0,true,true);
   f.ctr(x+side*2.414,y+1.88,-.417,.073,3.76,.109,light,'galleryLine');
  }
  f.ctr(x,y+3.617,-.319,5.567,.691,1.028,dark,'galleryEdge',0,true,true);
  f.sign(x+2.566,-.841,x-2.566,-.841,y+3.581,.601,'塘朗城广场    M','#fff2db','#24313b');
 }
}
export function tanglangTown(city){
 const f=townFrame(city.k);
 retailFinish(f);exterior(city,f);towers(city,f);
 gallery(city,f,levels,connections,limits);
}
