import {coveredBikes,rackWall} from './northRack.js';
import {cycleRoof} from './canopy.js';
import {distantDining} from './distance.js';
import {PI} from '../../center/kit.js';
import {balustrade} from '../../lakeside/finishes.js';
import {plant,monitor} from '../../center/furniture.js';
import {G,child,group,ivory,ash,steel,iron,ink,jade,pave,deck,slope,tree,lamp,awning,fins,pane,banner,windowWall,acUnit,route,spot} from './model.js';
import {bed,bench,bins,bulletin,bikes,fireplug} from './street.js';
import {refectoryTable,mealStation,stall,diningCeiling,trayReturn} from './dining.js';
import {faceGrey,greyTop,greyRow,stairTower} from './gray.js';
const B=.646,F=B+4.197,E=F+3.818,step=3.612,W=54.93,D=24.16;
const levels=[.049,F,E,E+step,E+step*2];
const lightGrey=0xc7c8c6,canvas=0xc53029;
const liftX=-16.452,liftZ=8.834,liftWidth=2.682,liftDepth=2.543;
const xp=[-11.123,-8.386,-5.69,-3.051,-.361,2.334,5.038,9.037,12.462,15.59,18.45,21.182,23.851];
const zp=[-9.685,-6.717,-3.71,-.626,2.603,5.855,9.218];
const mealSpots=[['家常小炒','烧味套餐','潮式卤水','大众菜','时令蔬菜'],['广式靓汤','韩日料理','西北面食','汤粉面','特色小炒']];
function front(q,north){
 const {k}=q;
 const list=north?[[ -11.423,-2.531,-6.982,'荔园餐厅北门']]:[[3.499,10.328,6.982,'荔园餐厅南门 · 西'],[11.26,17.24,13.962,'荔园餐厅南门 · 东']];
 const start=list[0][0],last=list.at(-1)[1],center=(start+last)/2;
 let x0=-W/2;
 for(const [x,X,g,label] of list){
  q.ctr((x0+x)/2,(B+F)/2-.171,0,x-x0,F-B+.318,.376,faceGrey,'stucco',0,true,true);
  windowWall(q,x,X,.023,B,2.616,g,label,2.208,0x777b7c,false,2.363);
  q.ctr((x+X)/2,B+3.272,.068,X-x,1.341,.256,0x626768,'alum',0,true,true);
  fins(q,(x+X)/2,B+3.229,.207,X-x,1.357,0x90928e,1.815);
  for(const s of [-1,1]){
   const u=g+s*1.522;
   q.ctr(u,B+1.618,.108,.162,.159,.048,0xac3d26,'solid');
  }
  q.ctr(g-1.811,B+1.825,.116,.335,.451,.043,0x568583,'solid');
  q.ctr(g-1.809,B+1.797,.142,.271,.303,.018,ivory,'solid');
  q.ctr(g+1.961,B+1.548,.13,.393,.516,.044,0xc37144,'solid');
  q.sign(g+1.776,.157,g+2.136,.157,B+1.604,.078,'就餐须知');
  x0=X;
 }
 q.ctr((x0+W/2)*.5,(B+F)/2-.171,0,W/2-x0,F-B+.318,.376,faceGrey,'stucco',0,true,true);
 const left=start-(north?.181:1.904),right=last+.47;
 q.ctr((left+right)/2,B+3.962,.226,right-left,.145,.21,0x616766,'alum');
 awning(q,(left+right)/2,B+3.991,.157,right-left,1.746,canvas,.289);
 // The identification is set directly on the wall above the fabric shades.
 q.sign(center-2.241,.26,center+2.241,.26,F+.413,north?.691:.619,'荔园餐厅','#2f3333');
 q.sign(center-2.417,.26,center+2.417,.26,F+.067,.156,'LYCHEE HILLS DINING HALL','#282f34');
 const a=start-1.893,b=last+1.84;
 q.block(a,.116,b,1.727,-.017,B-.008,0xc5b6a3,'stone',true);
 q.stairs((a+b)/2,3.292,(a+b)/2,1.711,b-a,.046,B,{count:4,stone:0xc9b8a2,edge:false});
 for(const u of [a+.089,b-.082]){
  balustrade(k,q.p(u,.225),q.p(u,1.688),B);
  q.rail(u,3.232,u,1.688,.062,1.056,{dy:B-.046,dense:true});
 }
 for(let j=0;j<3;j++)acUnit(q,north?4.93+1.044*j:-5.28+1.137*j,B+3.037,.229);
 for(const x of north?[7.91,12.468,18.41]:[-10.22,-15.197,-20.818,22.149]){
  pane(q,x,B+1.698,.241,2.417,1.541,{frames:3,lit:false,vent:.342});
 }
 if(north){
  bulletin(q,-13.572,3.391,.052,0,2.739);
  bins(q,1.152,1.926,.041);
  // The north door carries a row of green and yellow notices.
  for(let j=0;j<4;j++){
   const u=-11.374+j*.851;
   q.ctr(u,B+.735,.115,.773,1.246,.019,0x9cc674,'read');
   q.ctr(u,B+.756,.129,.726,1.112,.012,0xe6d771,'read');
   q.ctr(u,B+1.163,.138,.556,.049,.008,0x537a47,'read');
   for(let t=0;t<4;t++)q.ctr(u-.045,B+.976-.062*t,.138,.391,.024,.007,0x799153,'read');
   q.ctr(u+.114,B+.389,.137,.392,.191,.008,0xa0b963,'read');
  }
  cycleRoof(q);rackWall(q);

  // Short sloping walk meets the raised northern porch.
  slope(q,b+4.869,.966,b,.966,1.433,.049,B,0xcbc7b7,.102);
  q.rail(b+4.869,1.678,b,1.678,.056,1.003,{dy:B-.044});
 }else{
  fireplug(q,20.367,.791,.046);
  banner(q,-25.408,B+2.27,.241,'6');
 }
}
function tables(f,y,kind){
 const {k}=f;
 distantDining(f,xp,zp,y,kind);
 const zone=kind===1?'LFoodLow':'LFoodHigh';
 group(k,zone,()=>{
  const s=child(f,-14.637,0,PI/2);
  for(let i=0;i<5;i++){
   const u=-5.124+i*3.636;
   stall(s,u,0,y,3.627,mealSpots[kind-1][i],kind,i);
  }
  for(let i of [1,3])mealStation(s,-5.038+i*3.636,0,y,mealSpots[kind-1][i],i===1?2:1);
  s.ctr(2.148,y+3.268,.078,18.226,.147,.276,0xeae7dd,'solid');
  s.sign(-10.108,-.472,-7.485,-.472,y+3.079,.244,kind===1?'荔园餐厅  一层':'荔园餐厅  二层','#31594f');
  for(const x of xp)for(const z of zp)refectoryTable(f,x,z,y,kind);
  if(kind===1)refectoryTable(f,25.823,-9.348,y,kind,1);
  const eastern=child(f,26.794,0,-PI/2);
  trayReturn(eastern,-2.311,0,y);
  plant(k,f.p(26.221,-5.743),y,1.337);
  plant(k,f.p(-12.562,10.793),y,1.79);
  for(let x of [-7.04,.972,10.709,19.825])for(let z of [-5.214,4.168]){
   const h=kind===1?F-B-.194:E-F-.194;
   f.ctr(x,y+h/2,z,.598,h,.597,ivory,'solid',0,true,true);
   f.ctr(x,y+.445,z,.611,.911,.611,0xc9b899,'read');
   f.ctr(x,y+.913,z,.637,.039,.634,0x615e52,'read');
   f.ctr(x,y+.077,z,.632,.139,.639,iron,'read');
   const q=child(f,x,z,x<0?PI/2:-PI/2);
   q.ctr(0,y+1.866,.353,.627,1.224,.092,ink,'read');
   q.ctr(0,y+1.866,.406,.56,1.161,.026,(z<0?0x307584:0xad6842),'read');
   q.sign(-.26,.426,.26,.426,y+2.168,.118,'荔园餐厅');
   q.ctr(0,y+1.866,.425,.374,.284,.013,0xead6b1,'read');
   q.ctr(0,y+1.866,.438,.293,.207,.014,x>0?0xa74724:0x648441,'read');
   q.sign(-.269,.43,.269,.43,y+1.551,.113,z>0?'光盘行动':'珍惜粮食');
   q.ctr(0,y+2.458,-.353,.332,.511,.094,0x76ab95,'read');
  }
  diningCeiling(f,-15.191,-11.781,27.133,11.791,y+(kind===1?3.552:3.364),kind);
 });
}
function envelope(f){
 const {k}=f;
 const w=W/2,d=D/2;
 group(k,'LCanteen',()=>{
  deck(f,-w,-d,w,d,B,0xe7ded2,'interior',3.013,.685);
  const well=f.rect(liftX-liftDepth/2,liftZ-liftWidth/2,liftX+liftDepth/2,liftZ+liftWidth/2);
  f.deck(-w,-d,w,d,F,0xeae5db,'interior',.239,[well],{uv:.334,under:0xefece6,edge:0xbebdbd});
  f.block(-w,-d,-w+.358,d,B,F,faceGrey,'stucco',true);
  f.block(-15.892,-d,-15.413,7.478,B,E,0xe7e3d8,'solid',true);
  f.block(-15.892,10.186,-15.413,d,B,E,0xe7e3d8,'solid',true);
  for(let y of [B,F]){
   f.ctr(-15.378,y+.124,-2.356,.109,.27,19.573,0x726b60,'read');
   f.ctr(-15.371,y+3.225,8.866,.076,1.157,2.942,0xf0e9d3,'read');

  }
  const [lx,lz]=f.p(liftX,liftZ);
  k.lifts.push({x:lx,z:lz,yaw:f.a+PI/2,width:liftWidth,depth:liftDepth,levels:[G+B,G+F],label:'荔园餐厅'});
  for(let s of [-1,1]){
   const q=child(f,0,s*d,s>0?0:PI);
   front(q,s<0);
   if(s>0){
    greyRow(q,W,F,E-F,14,0,'LCanteenTrim',[],true);
   }else{
    // Opening to the metal staircase, in the line of the second-floor windows.
    const a=-16.986,g=1.172,lo=-w,hi=w;
    for(const [x,X,n]of [[lo,a-g,2],[a+g,hi,11]])greyRow(child(q,(x+X)*.5,0),X-x,F,E-F,n,0,'LCanteenTrim',[],true);
    windowWall(q,a-g,a+g,.052,F,2.908,a,'荔园餐厅二层外廊门',2.087,0x49666c);
    q.ctr(a,F+3.205,.044,2.438,.971,.214,faceGrey,'stucco',0,true,true);
   }
   const e=child(f,s*w,0,s*PI/2);
   greyRow(e,D,F,E-F,6,0,'LCanteenTrim',[],true);
   if(s>0)greyRow(e,D,B,F-B,6,0,'LCanteenTrim',[],true);
   else for(let i=0;i<5;i++)pane(e,-9.266+4.571*i,B+1.956,.096,1.958,1.613,{frames:2,vent:.489});
  }
  greyTop(f,W,D,E,3,'LCanteenTrim',{n:14,m:6,h:step,back:[2]});
 });
 const q=child(f,20.198,-d,PI);
 group(k,'LFire',()=>{
  const path=stairTower(q,levels,'LCanteenTrim');
  for(let h of levels.slice(2)){
   pane(q,3.214,h+1.251,.213,1.385,2.437,{frames:1,fr:0x667171});
   q.ctr(2.726,h+1.176,.271,.062,.328,.064,0xadb7b7,'alum');
  }
  bulletin(q,-1.641,4.329,.052,0,3.697);
  q.ctr(-1.646,2.13,4.37,3.728,.273,.442,0x28544f,'read');
  q.sign(-3.369,4.607,.031,4.607,2.128,.215,'SUSTech    荔园');
  route(q,'荔园北楼梯进二楼餐厅',[3.219,3.001,.052],[...path.slice(0,6),[3.217,-1.089],[3.227,-3.321]],F);
  route(q,'荔园6栋北楼梯到五层外廊',[3.219,3.001,.052],path,levels.at(-1));
 });
}
export function lyHall(L){
 const {k}=L,f=child(L,-36.35,-19.532);
 envelope(f);
 tables(f,B,1);tables(f,F,2);
 group(k,'LFoodPatio',()=>{
  pave(f,-27.502,12.015,27.819,14.921,.051,0xbe8373);
  pave(f,-27.571,-16.344,27.741,-11.991,.045,0xb98676);
  // East and west ends of the restaurant.
  pave(f,27.523,-12.336,31.717,12.342,.039,0xd2aa93);
  pave(f,-31.121,-12.305,-27.324,12.368,.042,0xc08e7b);
  coveredBikes(f);
  bikes(f,-13.48,13.352,0,618,8,.059);
  for(const x of [-25.417,-16.049,-1.549,24.489])tree(f,x,14.361,.059,5.72+k.rand()*1.889,x===-.549?1:0,.76);
  for(const x of [-23.311,-16.132,-1.667])tree(f,x,-15.582,.059,6.974,1,x===-16.132?.65:.743);
  lamp(f,2.799,14.851,.056,4.508);
  lamp(f,14.917,-15.755,.056,4.108);
  lamp(f,-16.526,-15.984,.056,3.873);
  bins(f,23.324,13.328,.059);
  bench(f,-3.582,13.197,.041,2.631,PI,'荔园餐厅 · 门前');
  bench(f,29.216,-2.263,.045,2.441,-PI/2,'荔园餐厅 · 东侧');
 });
 spot(f,'荔园餐厅',6.998,10.424,B,-3.528,3.597,B+1.168,'生活','餐厅有两层，北侧的室外楼梯和餐厅西侧电梯通向二楼。');
 spot(f,'荔园餐厅 · 二楼',16.927,-10.553,F,-2.881,-3.386,F+1.158,'生活');
 spot(f,'荔园餐厅 · 取餐处',-12.797,3.758,B,-14.561,1.31,B+1.29,'生活');
 route(f,'荔园南门穿餐厅到北广场',[6.982,16.876,.043],[[6.982,11.031],[6.981,-7.601],[6.982,-17.981]],.049);
 route(f,'荔园南门到窗口',[6.982,17.161,.037],[[6.981,7.577],[-12.862,7.567],[-12.856,-1.483]],B);
 route(f,'荔园南门东侧进餐厅',[13.96,16.947,.046],[[13.963,7.676],[7.185,7.603]],B);
 route(f,'荔园二层外廊门到电梯',[16.982,-10.542,F],[[16.982,7.538],[-13.124,7.538],[-13.946,8.862]],F);
 return f;
}
