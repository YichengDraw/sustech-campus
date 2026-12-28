import {sunBlinds} from './reading.js';
import {lawnFront,patioDetails} from './showcase.js';
import {depot,highlandEscape} from './depot.js';
import {distantDining} from './distance.js';
// Joy Highland 5. The 43.4 m upper floor plan fixes the room grid and the
// narrow upper bar. The lawn side is a single-storey dining extension.
import {PI} from '../../center/kit.js';
import {child,GX,ivory,ash,steel,iron,ink,jade,group,deck,pave,slope,pane,awning,banner,fins,windowWall,acUnit,tree,lamp,route,spot} from './model.js';
import {refectoryTable,diningCeiling,stall,mealStation,trayReturn} from './dining.js';
import {balustrade} from '../../lakeside/finishes.js';
import {plant} from '../../center/furniture.js';
const B=GX+.451,soffit=B+4.048,roof=soffit+5*3.113;
const red=0xc45131;
export function joyHall(X){
 const f=child(X,52.09,25.4,-PI/2),{k}=f;
 group(k,'XBlock',()=>{
  // Dining walls and first-floor terrace over the steel extension.
  depot(f,B,soffit);
  f.block(-19.5,-10.23,-19.287,.336,GX-.057,soffit,ivory,'stucco',true);
  f.block(19.247,-10.23,19.5,9.131,GX-.088,soffit,ivory,'stucco',true);
  f.block(-19.64,-10.575,19.65,9.251,soffit-.215,soffit+.04,0xc6c5c0,'solid',true);
  f.ctr(.04,soffit+.15,9.238,39.58,.168,.173,0x959294,'alum',0,true);
  for(const x of [-19.575,19.575])f.ctr(x,soffit+.121,4.722,.176,.188,9.33,0x66686b,'alum',0,true);
  // Per the public upper plan, one stepped-back row of bedrooms and a gallery.
  f.block(-19.48,-10.305,19.5,.191,soffit+.04,roof,0xf0eee7,'stucco',true);
  for(const z of [-10.275,.17])f.ctr(0,roof+.254,z,39.12,.536,.179,ivory,'stucco',0,true);
  for(const x of [-19.47,19.47])f.ctr(x,roof+.254,-5.047,.164,.536,10.67,ivory,'stucco',0,true);
  f.ctr(0,roof+.021,-5.04,38.9,.043,10.36,0xb7b5aa,'stone');
  f.ctr(17.93,roof+1.001,-7.131,3.143,2.024,5.102,0xe0e0d8,'stucco',0,true,true);
  f.ctr(18.01,roof+2.026,-7.14,3.27,.132,5.251,0xbfbfb9,'stone');
  for(let i=0;i<5;i++){
   let h=soffit+.052+i*3.113;
   f.ctr(0,h+1.61,-10.398,38.72,1.613,.157,0x374047,'sash');
   f.ctr(0,h+1.593,.214,37.88,1.658,.094,0x4a5151,'sash');
   for(let s of [-1,1])f.ctr(0,h+1.61+s*.859,-10.385,38.941,.09,.239,0xd7d5cf,'solid',0,true);
  }
  banner(child(f,-19.529,-8.453,-PI/2),0,B+1.37,.04,'5','欣园',0x8a3e2d);
  // The doors face the lawn and the road. Keep the kitchen wing service-only.
  const s=child(f,-19.415,4.681,-PI/2);
  for(const side of [-1,1])s.ctr(side*4.029,B+1.966,0,.91,3.974,.228,ivory,'stucco',0,true,true);
  windowWall(s,-3.63,3.63,0,B,3.464,.04,'欣园餐厅东门',2.27,ink);
  s.ctr(0,B+3.658,0,7.76,.513,.255,ivory,'stucco',0,true,true);
  s.ctr(0,B+2.942,.118,3.387,.584,.064,0xfff2e8,'read');
  s.sign(-1.66,.163,1.66,.163,B+2.948,.485,'欣 园 餐 厅','#a72a2e');
  awning(s,0,B+3.635,.114,7.05,2.164,red,.627);
  s.ctr(0,B-.265,.652,7.67,.515,1.352,0xbaafa3,'solid',0,false,true);
  s.stairs(.04,2.217,.04,1.301,2.69,GX+.026,B,{edge:false,count:3,stone:0xcfc9bd});
  for(const v of [-1,1]){
   balustrade(k,s.p(v*1.43,1.251),s.p(v*3.8,1.251),B);
   balustrade(k,s.p(v*3.8,.09),s.p(v*3.8,1.251),B);
  }
  // Grille-clad piers and two fronts on the long axis of the lawn.
  const edge=[-19.38,-14.61,-8.65,-2.541,3.56,9.66,14.56,19.361];
  for(let i=0;i<edge.length-1;i++){
   const a=edge[i]+.448,b=edge[i+1]-.448,p=(a+b)/2;
   if(i===1){
    windowWall(f,a,b,9.018,B,3.388,p,'欣园餐厅草坪门',2.142,ink);
    f.ctr(p,B+2.943,9.118,2.341,.582,.085,ivory,'read');
    f.sign(p-1.097,9.173,p+1.097,9.173,B+2.938,.408,'欣 园 餐 厅','#a32724');
    f.stairs(p,10.281,p,9.183,b-a-.04,GX+.055,B,{edge:false,count:3,stone:0xd7d2c8});
   }else{
    f.ctr(p,B+.34,9.047,b-a,.815,.161,ivory,'stucco',0,true);
    f.gate(a,9.018,b,9.018,B+.626,2.762,{pitch:1.673,sill:.05,framing:iron,split:2.29});
   }
   f.ctr(p,B+3.615,9.04,b-a+.02,.503,.21,ivory,'stucco',0,true,true);
  }
  for(const x of edge){
   f.ctr(x,B+1.85,9.044,.886,4.138,.154,0xece9df,'stucco',0,true,true);
   f.ctr(x,B+1.354,9.256,1.107,2.83,.34,0xebe9e1,'solid',0,true);
   fins(f,x,B+1.341,9.432,1.031,2.74,0xfffdfa,2.617);
  }
  lawnFront(f,B,edge);
  group(k,'XIndoor',()=>sunBlinds(f,B,edge));
 });
 group(k,'XTrim',()=>{
  for(let j=0;j<5;j++){
   const h=soffit+.052+j*3.113;
   for(let i=0;i<11;i++){
    const x=-16.968+3.393*i;
    pane(f,x,h+1.61,-10.511,3.346,1.636,{dir:-1,fr:0x393d40,frames:3});
    pane(f,x-.165,h+1.61,.303,2.831,1.644,{fr:0x69665d,frames:3,gain:4.875+1.42*Math.sin(i*32.214+j*57.977)});
    fins(f,x+1.437,h+1.593,.359,.474,1.68,0xfff6e8,1.23);
    f.ctr(x-.161,h+1.256,.347,2.844,.052,.049,0xb4b2a9,'alum');
    for(let j=0;j<3;j++)f.ctr(x-.894+j*.787,h+1.046,.382,.026,.385,.023,0xbdb7a8,'alum');
    if(i%3===1)f.ctr(x-.54,h+1.532,-10.575,.052,.94,.148,0x545b5b,'alum');
   }
   acUnit(f,18.57,h+.725,.294);
   const s=child(f,-19.496,-5.04,-PI/2);
   pane(s,3.93,h+1.48,.034,.579,1.518,{frames:1,fr:ivory});
  }
 });
 group(k,'XIndoor',()=>{
  f.ctr(-19.189,B+2.667,4.588,.161,.178,.581,0x307453,'read');
  const archive=child(f,-19.068,4.588,PI/2);
  archive.sign(-.273,.016,.273,.016,B+2.667,.105,'安全出口');
  // The east pair opens between narrow glazed side panels. The inside
  // has a deep reveal, a transom and one rail across each side light.
  f.ctr(-19.235,B+2.539,4.681,.162,.102,4.822,0x313b38,'alum');
  for(let s of [-1,1]){
   const v=4.616+s*2.91;
   f.ctr(-19.336,B+1.664,4.681+s*2.31,.164,3.328,.079,0x393c39,'alum');
   f.ctr(-19.344,B+1.875,4.681+s*1.703,.108,.059,1.178,0x343832,'alum');
   f.ctr(-19.299,B+.062,4.681+s*1.714,.184,.121,1.143,0x4d504a,'alum');
   f.ctr(-19.32,B+1.692,v,.223,3.392,1.369,0xe9e4d4,'stucco');
   f.ctr(-19.125,B+3.032,v,.244,.304,.316,0x303536,'read');
  }
  pave(f,-18.921,3.532,-18.162,5.781,B+.007,0xa4413a,'read',3.14);
  pave(f,-12.682,7.888,-10.563,8.928,B+.009,0xd55b58,'read',3.14);
  const menu=['麻辣烫','特色小炒','刀削面','手工水饺','民族特色','粥粉面'];
  for(let i=0;i<menu.length;i++)stall(f,-11.86+i*5.129,1.117,B,5.126,menu[i],0,i);
  f.ctr(.953,B+3.561,1.223,32.174,.247,1.229,0x1e48b1,'read');
  f.ctr(.953,B+3.77,1.217,32.227,.159,1.229,ivory,'solid');
  for(let x of [-14.523,-4.171,6.061,16.331])f.ctr(x,B+1.87,1.25,.428,3.811,.957,0xe8e6cd,'read',0,true,true);
  diningCeiling(f,-19.305,.57,19.268,8.997,soffit-.247,0);
  const centers=[-15.67,-8.13,-5.37,-2.63,.121,2.943,5.765,8.56,11.42,14.22];
  distantDining(f,centers,[4.395,7.439],B,0);
  for(const [i,x]of centers.entries())for(const z of [4.395,7.439])refectoryTable(f,x,z,B);
  trayReturn(f,17.716,5.646,B,-PI/2);
  mealStation(f,-6.253,1.117,B,'小炒饭',0);mealStation(f,4.031,1.117,B,'时蔬套餐',1);
  plant(k,f.p(17.71,8.157),B,1.562);
  plant(k,f.p(-18.521,1.374),B,1.86);
  spot(f,'欣园餐厅',-17.83,5.917,B,-4.84,4.67,B+1.39,'生活','靠草坪的一面是长窗。窗口的餐盘可以拿起，按 G 放到桌上。');
  spot(f,'欣园餐厅 · 小炒档',-9.83,2.863,B,-5.77,1.52,B+1.334,'生活');
  route(f,'欣园草坪门进餐厅',[-11.64,12.362,GX+.038],[[-11.641,10.182],[-11.641,5.908],[11.851,5.908]],B);
  route(f,'欣园东门进餐厅',[-22.583,4.725,GX+.009],[[-19.453,4.72],[-17.587,4.728],[-17.587,5.948],[-11.66,5.943]],B);
  route(f,'欣园从草坪进门取餐',[-11.64,11.938,GX+.055],[[-11.651,2.601],[-6.332,2.493]],B);
 });
 group(k,'XPatio',()=>{
  patioDetails(f,B);
  pave(f,-20.44,9.124,20.61,13.131,GX+.039,0xdbd7cc,'apron',4.88);
  for(const x of [-5.11,3.739,10.25]){
   f.ctr(x,GX+.823,10.419,1.491,.078,.743,0x6b5947,'wood',0,false,true);
   for(const i of [-1,1])for(const j of [-1,1]){
    f.ctr(x+i*.635,GX+.423,10.419+j*.285,.054,.756,.054,iron,'alum');
    const pos=f.p(x+i*.387,10.419+j*.726);
    k.box(pos,GX+.482,.451,.07,.391,0x4a4236,'wood',f.a,false,true);
    k.box(f.p(x+i*.387,10.419+j*.906),GX+.704,.46,.435,.066,0x4c4537,'wood',f.a);
    k.seat(pos,GX+.039,-f.a+(j<0?PI:0),'欣园草坪 · 露台');
    for(const a of [-1,1])for(const b of [-1,1])f.ctr(x+i*.387+.187*a,GX+.259,10.419+j*.726+.162*b,.029,.406,.029,iron,'alum');
   }
  }
 });
 highlandEscape(f,soffit);
 return f;
}
