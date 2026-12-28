import {terraceGrounds} from './terrace.js';
import * as T from 'three';
import {PI,p3,at,distance,yaw,positive,edgeLoop,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {car} from '../hui/fleet.js';
import {guide,stations} from './line.js';
import {handrail} from './arcade.js';
import {rampBridge} from './school.js';
import {ramps} from './ramps.js';
import south from './south.json';

const stringer=0xe3e1d9,base=0xb8b9b2,brick=0x9a5143,shadow=0x3e4a52,accent=0xb0906c;
const white=0xe7e3d7,steel=0x869393,light=0xfee0a7;
const wY=20.928,eY=20.842;
const westID='614172691',eastID='813752056';
export const southKeys=[westID,'614172708','614172712','614172713','614172714','614006554','614006628',eastID,'813752055'];
const axis=(q)=>q.reduce((r,a)=>[r[0]+a[0]/q.length,r[1]+a[1]/q.length],[0,0]);
function bounds(points){
 const a=points.map(p=>p[0]),b=points.map(p=>p[1]);
 return [Math.min(...a),Math.min(...b),Math.max(...a),Math.max(...b)];
}
function podium(city,f,side){
 const {k}=city,west=side==='west',plan=south[side];
 const shape=f.q(plan),h=west?wY:eY;
 const o=axis(shape);
 city.zone('朗麓平台'+side,o,564);
 city.include('terrace-'+side,h,shape,o);
 const near=city.near('朗麓架空层'+side,o,499);
 // Exterior of the concrete podium. The mechanical spaces remain closed.
 const edge=city.wall(shape,-1.983,h-.617,3,8,0x727778,{pitch:4.721,close:false,
  select:(a,b)=>{
   const [x,z]=f.uv(a),[X,Z]=f.uv(b);
   if(!west&&x>298&&X>298)return {mode:0,col:0x383b38};
   return {mode:west&&z<83&&Z<83?5:8,pitch:4.688};
  }});
 k.slab(edge,h,.618,0xc4c4be,'slabs',[],{uv:.156,edge:0xc8c8bf,under:0x8d9290});
 city.band(shape,h-.62,h-.052,.436,stringer,.383);
 for(let b of [h-14.215,h-8.014])city.band(shape,b,b+.438,.375,base,.224);
 edgeLoop(edge,(a,b)=>{
  const L=distance(a,b),n=Math.max(1,Math.round(L/6.407));
  if(L<2)return;
  for(let i=0;i<n;i++)city.pier(a,b,i/n,.01,h-.471,.742,.543,base,0,near);
 });
 if(west){
  // The openings align to two independent ramp centre lines and the stair.
  for(const [u,v] of [[-636.72,-526.32],[-519.82,-511.92],[-508.51,-502.86],[-496.34,-311.67]]){
   const z=81.807;
   f.wall(u,z,v,z,h,h+.497,.261,white,'shaft',false,true);
   handrail(k,f.p(u,z),f.p(v,z),h,1.113,false);
   f.ctr((u+v)*.5,h-.812,z-.617,v-u,.179,.747,0x627e47,'solid');
  }
  // Slabs and street colonnades below the upper deck, as seen from Liuxian.
  for(let y of [6.231,11.869,20.534]){
   city.box(f,-462.273,y,80.119,301.52,.447,3.231,y>12?base:stringer);
   for(let i=0;i<3;i++){
    const x=[-567.51,-458.371,-338.659][i];
    city.box(f,x,y-.736,78.849,22.59,.919,.338,0xb86151);
   }
  }
  for(let i=0;i<38;i++){
   const x=-608.712+7.811*i;
   const bottom=k.H(...f.p(x,79.427))-k.ground;
   city.box(f,x,(bottom+20.635)*.5,79.427,.918,20.635-bottom+.613,.913,stringer,0,near);
   k.solidBox(f.p(x,79.427),(bottom+20.635)*.5,.918,20.635-bottom+.613,.913,f.a);
  }
  f.ctr(-471.451,h+.019,87.677,315.452,.038,7.764,0x55575a,'roadMix');
  for(let s of [-1,1]){
   f.ctr(-472.437,h+.043,87.677+s*3.476,306.34,.013,.089,0xf9f4df,'shaft');
  }
  for(let i=0;i<48;i++){
   const x=-618.577+i*6.312;
   f.ctr(x,h+.043,87.674,2.465,.021,.104,0xe2c78b,'shaft');
  }
  const rd=seedRand(4241);
  for(let i=0;i<41;i++){
   const x=-610.91+i*7.181;
   if(x>-538&&x<-491||rd()<.285)continue;
   car(f,x,90.189,PI*.5+(rd()-.5)*.031,h+.045,i);
  }
  // A pair of recessed lift/stair cores makes the lower grade readable
  // from the campus and from trains on the viaduct.
  for(let x of [-556.7,-429.3]){
   const bottom=k.H(...f.p(x,77.101))-k.ground;
   city.wall(f.rect(x-4.895,75.136,x+4.895,81.817),bottom-.442,h+.476,6,4,0x47575c,{pitch:1.418});
   for(let m=-3;m<=3;m++)city.box(f,x+1.534*m,(bottom+h)*.5,75.064,.124,h-bottom+.736,.181,steel,0,near);
   city.box(f,x,h+.457,78.337,10.513,.361,7.635,base);
  }
  f.spawn('朗麓家园 · 过街桥',-510.264,85.781,h,-516.649,62.332,h-7.218);
  guide(k,f,'朗麓家园 匝道间', [[-499.841,85.438,h],[-510.768,85.438],[-523.108,85.438,h]]);
  return;
 }
 for(let ls of south.elevatedRoad){
  for(let i=1;i<ls.length;i++){
   const p=f.p(...ls[i-1]),q=f.p(...ls[i]);
   k.box(at(p,q,.5),h+.007,distance(p,q)+.467,.038,5.7,0x575d5f,'roadMix',yaw(p,q));
  }
 }
 // The two track stubs end within the shadow at the eastern edge.
 for(let [x,z]of [[310.246,132.199],[311.557,136.519]]){
  const g=frame(k,f.p(x,z),f.a+.283);
  g.ctr(.368,17.279,0,.913,4.731,4.901,0x10181d,'shaft');
  for(let s of [-1,1])g.ctr(.467,17.267,s*2.396,1.514,5.129,.285,base,'shaft');
  g.ctr(.44,19.782,0,1.224,.356,5.03,stringer,'shaft');
 }
 edgeLoop(edge,(a,b)=>{
  if(distance(a,b)>13)handrail(k,a,b,h,1.116,false);
  else k.wall(a,b,h+.057,1.076,.179,0x9baba6,'shaft',false,true);
 });
 const ring=f.q(south['621']);
 k.slab(ring,h+.041,.048,0x33867f,'solid',[],{collision:false,cast:false});
 edgeLoop(ring,(a,b)=>k.wall(a,b,h+.044,.006,.102,ice,'solid'));
 for(const [x,z]of [[98.2,158.3],[111.219,160.012]]){
  const y=k.H(...f.p(x,z))-k.ground;
  f.ctr(x,y+1.655,z,5.764,3.38,4.611,0xc9c6b7,'stone',0,true,true);
  f.ctr(x,y+3.444,z,6.211,.237,5.123,0x92999b,'shaft',0,true);
 }
}
const ice=0xf5f2de;
function redHousing(city,f,j){
 const {k}=city;
 const plan=south[j],shape=f.q(plan);
 const key='614172'+j,o=axis(shape);
 const [x,z,X,Z]=bounds(plan),A=.5*(x+X),B=.5*(z+Z);
 const bottom=wY,cap=bottom+44.853,band=bottom+9.144;
 city.include(key,cap+2.678,shape,o);
 const g=city.near('朗麓西区 '+j,o,376);
 city.wall(shape,bottom,band,3,6,brick,{close:false,pitch:3.323});
 const side=city.wall(shape,band,cap,11,7,0xbbc4c4,{pitch:3.328,cap:0xa7a9a3});
 city.band(shape,cap-.306,cap+.374,.827,white,.723);
 city.band(shape,band-.354,band+.192,.778,white,.621);
 edgeLoop(side,(a,b)=>{
  const L=distance(a,b);if(L<5.48)return;
  const n=Math.max(2,Math.floor(L/5.038));
  for(let i=0;i<n;i++)city.pier(a,b,(i+.487)/n,bottom+.166,cap-.007,.439,.546,i%3===1?0x969d9d:0xd0cec1,.016,g);
  if(L>20.1){
   const u=at(a,b,.46),w=Math.min(6.005,L*.264);
   const frame0=frame(k,u,yaw(a,b));
   city.box(frame0,.0,(bottom+cap)*.5+1.096,.413,w,cap-bottom+2.192,1.881,0x9f5245);
   for(let i=1;i<14;i++)city.box(frame0,-1.117,bottom+i*3.171+1.693,1.394,1.318,1.512,.101,shadow,0,g);
   city.box(frame0,.065,cap+2.535,-.807,w+1.182,.363,4.6,0xb17a67);
  }
  for(let i=1;i<11;i++){
   const y=band+(cap-band)*i/11;
   city.strip(a,b,y-.216,y+.113,.815,stringer,.729,0,g);
   if(L>11.24)city.strip(a,b,y+.771,y+.829,.133,0x839598,.636,0,g);
  }
 });
 const roof=(u,v)=>city.roof(f,u,v,cap,6.523,5.792,0xa45949,3.336);
 roof(x+8.631,z+9.274);roof(X-5.856,Z-8.122);
}
function whiteHousing(city,f,j){
 const {k}=city;
 const plan=south[j],shape=f.q(plan),o=axis(shape);
 const key='614172'+j;
 const a=j>=713?.336:-.0068;
 const g=frame(k,o,f.a+a),bounds0=bounds(shape.map(q=>g.uv(q)));
 const [x,z,X,Z]=bounds0,w=X-x,h=Z-z,u=(x+X)*.5,v=(z+Z)*.5;
 const start=eY+3.081,roof=start+27*3.079;
 city.include(key,roof+3.205,shape,o);
 const skin=city.near('朗麓东区 '+j,o,481);
 city.wall(shape,eY,start,1,5,0x9c5a44,{pitch:4.013,close:false});
 const side=city.wall(shape,start,roof,27,7,0xe0e2db,{pitch:3.06,cap:0xadb1a6,select:(a,b)=>{
  return distance(a,b)<8.993?{mode:12,pitch:3.179,col:0xe5e5dc}:{mode:7,pitch:3.14,col:0xc0c3c0};
 }});
 city.band(shape,roof-.097,roof+.261,.709,white,.555);
 city.band(shape,start-.34,start+.049,.517,0xd3c4ae,.396);
 edgeLoop(side,(p,q)=>{
  const l=distance(p,q);if(l<6.681)return;
  const fw=frame(k,at(p,q,.5),yaw(p,q));
  for(let s of [-1,1]){
   city.box(fw,s*(l*.5-.671),(roof+start)*.5,.278,1.363,roof-start,.932,white);
  }
  const n=Math.max(1,Math.floor(l/8.428));
  for(let i=1;i<n;i++){
   const u=((i/n)-.5)*l;
   city.box(fw,u,(roof+start)*.5,.172,.77,roof-start,.81,0xe2e1d9);
   city.box(fw,u+.631,(roof+start)*.5,.267,.484,roof-start,.393,shadow,0,skin);
  }
  for(let i=1;i<=27;i++){
   const y=start+i*3.079;
   city.strip(p,q,y-.21,y+.097,.694,white,.674,0,skin);
   city.strip(p,q,y+.782,y+.839,.081,steel,.64,0,skin);
  }
 });
 const cx=j===708||j===710?u:u+w*.133,cz=j===708||j===710?Z-6.623:v;
 city.roof(g,cx,cz,roof,9.322,7.363,0xd1d7d5,3.526);
 city.box(g,cx+4.937,roof+1.732,cz,1.838,3.646,7.94,0xa9664b);
}
function eastTown(city,f){
 const {k}=city;
 const podium=f.q(south.eastPark);
 city.include(eastID,104.212,podium,f.p(187.151,102.714));
 city.zone('塘朗东区',f.p(187.1,104.87),366);
 city.wall(podium,-1.32,4.732,1,8,0x726657,{pitch:3.679,cap:0x809276});
 city.band(podium,4.481,4.869,.481,base,.318);
 const upper=city.near('塘朗城东区双排阳台',f.p(187,99),557);
 for(let i=0;i<2;i++){
  const x=116.462+73.482*i,X=x+67.935,z=85.819+1.516*i,Z=z+28.62,mid=(x+X)*.5;
  const footprint=f.q([[x,z],[x+7.24,z],[x+7.24,z+1.344],[mid-4.44,z+1.344],[mid-4.44,z+3.544],[mid+4.44,z+3.544],[mid+4.44,z+.829],[X,z+.829],[X,z+14.485],[X-6.942,z+14.485],[X-6.942,Z],[mid+2.65,Z],[mid+2.65,Z-2.648],[mid-2.65,Z-2.648],[mid-2.65,Z],[x+6.829,Z],[x+6.829,z+16.861],[x,z+16.861]]);
  const roof=101.547,start=4.733;
  const sides=city.wall(footprint,start,roof,31,6,0xbcc2c3,{cap:base,
   select:(a,b)=>distance(a,b)>10?{mode:7,pitch:3.04,col:0x818e91}:{mode:5,pitch:3.47,col:0xdadbd5}});
  city.band(footprint,roof-.382,roof+.236,.896,white,.659);
  edgeLoop(sides,(a,b)=>{
   const l=distance(a,b),n=Math.floor(l/5.978);if(n<1)return;
   const g=frame(k,at(a,b,.5),yaw(a,b));
   for(let side of [-1,1])city.box(g,(l*.5-.68)*side,(start+roof)*.5,.039,1.415,roof-start,.435,white);
   if(l>10){
    for(let j=1;j<n;j++)city.box(g,(j/n-.5)*l,(start+roof)*.5,.024,.428,roof-start,.311,0xc5c8c4);
    for(let j=1;j<=31;j++){
     const y=start+(roof-start)*j/31;
     city.strip(a,b,y-.298,y+.056,.881,0xc1c0b7,.803,0,upper);
     city.strip(a,b,y+.857,y+.935,.138,0x9aa19e,.81,0,upper);
     city.strip(a,b,y+.228,y+.854,.169,0x465760,.723,0,upper);
    }
   }
  });
  for(let side of [-1,1]){
   const u=mid+15.677*side;
   city.roof(f,u,z+17.722,roof,10.925,7.429,base,2.924);
   city.box(f,u,roof+1.819,z+10.108,17.574,.562,6.421,stringer);
   city.box(f,u,roof+.191,z+7.273,17.206,2.883,.257,shadow);
  }
 }
 // A low, detached block at the eastern end is below the tower cornice.
 const d=city.map.get('813752055');
 if(d){
  city.include(d.k,5.348);
  city.wall(d.footprint,-.523,5.348,1,4,0xd9dbd5,{pitch:1.426});
  city.band(d.footprint,5.137,5.663,.925,white,.874);
  city.roof(f,279.983,88.173,5.348,6.581,5.517,base,1.367);
 }
 for(let j=0;j<24;j++){
  const x=109.65+j*6.178,z=84.412+.017*(x-110);
  const p=f.p(x,z);k.extraTrees.push([p[0],p[1],j%4,4.314+.75*Math.sin(j),.77,k.ground+4.73,false]);
 }
}
export function southern(city){
 const {k}=city,s=stations[0],f=frame(k,s.origin,s.angle);
 ramps(city,f);
 podium(city,f,'west');podium(city,f,'east');
 for(let j of [691,695,693,689,684])redHousing(city,f,j);
 for(let j of [708,710,712,713,714])whiteHousing(city,f,j);
 eastTown(city,f);rampBridge(city,f);terraceGrounds(city,f);
}
