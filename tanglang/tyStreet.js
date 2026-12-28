// Tanglang D exit and the public map both place the entrance on the
// Liuxian Avenue side. The proportions of the sign, vertical piers, warm
// side panel and recessed glass entrance follow the Shenzhen Bendibao photo.
import {frame} from '../gym/frame.js';
import {mix,distance} from '../center/kit.js';

const ink=0x29383e,brass=0x9a8162,porcelain=0xd7d0c0,slate=0x777967;
function facade(t,x1,x2,north=false){
 const {f,a,b,k,level,south,north:back,city}=t;
 const y=level[2],top=level[4],edge=north?back:south;
 const begin=north?x2:x1,end=north?x1:x2;
 const curve=(u,h,v=0)=>f.pt(u,h,edge(u)+(north?-v:v));
 const glass=(u,v,h,H)=>{
  const p=[curve(u,h),curve(v,h),curve(v,H),curve(u,H)];
  k.face(p,0xbdd4d9,'tyWindow');k.face(p,0xc6dadd,'tySky');
  k.hit.collision(p,[0,1,2,0,2,3,2,1,0,3,2,0]);
 };
 const bar=(u,v,h,H,d,c,over=0)=>{
  city.strip(f.p(u,edge(u)),f.p(v,edge(v)),h,H,d,c,over+d*.5);
 };
 const n=Math.max(1,Math.round((x2-x1)/1.77));
 for(let i=0;i<n;i++){
  const u=mix(begin,end,i/n),U=mix(begin,end,(i+1)/n);
  glass(u,U,y+.063,top-.461);
  const signPier=!north&&u>-4.691&&u<-.784;
  const width=signPier?1.609:i%5===0?.327:.094;
  const sign=i%5===0||signPier;
  const s=north?-1:1;
  f.ctr(u,(y+top)*.5,edge(u)+s*(sign?.16:.018),width,top-y,sign?.457:.184,sign?porcelain:ink,sign?'stone':'tyMetal',0,sign,sign);
 }
 for(const [u,v,c,d] of [[y-.382,y+.21,porcelain,.43],[y+.206,y+.291,0x796e60,.463],
  [y+1.042,y+1.106,ink,.156],[y+3.077,y+3.149,ink,.156],[y+4.113,y+4.232,ink,.172],
  [y+5.092,y+5.16,ink,.143],[top-1.754,top-1.677,ink,.182],[top-.478,top+.024,porcelain,.45]]){
  bar(begin,end,u,v,d,c);
 }
}
function shopFront(t,l,r,back=false){
 const {city,north,south,f,level}=t,s=back?-1:1,z=back?north:south;
 const a=back?r:l,b=back?l:r;
 const p=f.p(a,z(a)),q=f.p(b,z(b));
 city.edge(p,q,-.221,level[2]-.105,2,9,0x9f9787,{pitch:3.111});
 city.strip(p,q,.018,.374,.357,0x746d61,.24);
 const n=Math.max(1,Math.round(Math.abs(r-l)/5.633));
 for(let i=0;i<n;i++){
  const u=mix(a,b,i/n),v=mix(a,b,(i+1)/n);
  f.ctr(u,4.536,z(u)+s*.157,.456,9.153,.586,porcelain,'stone',0,true,true);
  city.strip(f.p(u,z(u)),f.p(v,z(v)),4.036,4.737,.43,ink,.373);
  city.strip(f.p(u,z(u)),f.p(v,z(v)),4.782,5.017,.988,porcelain,.944);
 }
}
function glazed(t,u,v,h,H,z){
 const {k,f}=t;
 const n=Math.max(1,Math.round((v-u)/1.728));
 for(let j=0;j<n;j++){
  const x=mix(u,v,j/n),X=mix(u,v,(j+1)/n);
  f.ctr(x,(h+H)/2,z,.096,H-h,.187,ink,'tyMetal',0,true,true);
  f.ctr((x+X)/2,(h+H)/2,z,X-x-.053,H-h,.06,0xaac3c7,'tyPane',0,false,true);
  f.ctr((x+X)/2,h+.098,z,X-x,.173,.197,slate,'tyMetal');
 }
 f.ctr(v,(h+H)/2,z,.093,H-h,.184,ink,'tyMetal');
}
export function entry(t){
 const {city,f,k,zone,level,route,lamp}=t,[g,b,y,Y,r]=level;
 zone('留仙大道',293);
 city.include('979983991',r);
 shopFront(t,t.a,17.0035,true);shopFront(t,17.0035,t.b,true);
 shopFront(t,t.a,10.63);shopFront(t,29.264,t.b);
 const left=10.632,right=29.264,center=19.615,z=11.628;
 glazed(t,left,center-2.405,g,b-.073,z);
 glazed(t,center+2.405,right,g,b-.073,z);
 glazed(t,center-2.405,center+2.405,g+3.211,b-.073,z);
 glazed(t,left,right,b,y-.374,z);
 for(let u of [10.63,14.409,24.53,29.249]){
  f.ctr(u,(g+y)/2,z+.175,.499,y-g,.599,porcelain,'stone',0,true,true);
  f.ctr(u,g+.238,z+.175,.578,.535,.639,slate,'stone');
 }
 for(let s of [-1,1]){
  const x=center+s*3.111;
  f.ctr(x,1.998,z+.133,1.236,3.968,.486,0x976044,'tyWood',0,true,true);
  f.ctr(x,2.288,z+.387,.166,1.131,.046,0x1b3341,'tyMetal');
  f.sign(x-.346,z+.435,x+.346,z+.435,2.313,.158,s===1?'入 口':'3F  4F','#fff2e0','#233946',39);
 }
 f.ctr(19.966,b-.372,z+.175,18.991,.943,.611,ink,'tyMetal',0,true,true);
 f.ctr(19.966,b-.843,z+.653,18.879,.038,.079,0xffd5a2,'tyLamp');
 f.ctr(19.681,b+.075,z+.74,19.588,.229,2.679,0xc4c2b8,'tyMetal',0,true,true);
 f.ctr(19.322,b-.069,z+1.324,10.968,.068,1.467,0x937255,'tyWood');
 f.ctr(19.674,b-.502,z+2.058,12.669,.902,.262,0x26383e,'tyMetal',0,true);
 f.sign(15.739,z+2.196,23.631,z+2.196,b-.497,.607,'桃 源 之 光 书 馆','#fff1dc','',61);
 f.sign(11.549,z+.507,15.832,z+.507,b-.429,.245,'南 山 图 书 馆','#dcd4bf');
 for(let j=0;j<8;j++){
  const u=14.659+j*1.36;
  f.ctr(u,b-.103,z+1.065,.128,.047,.143,0xffdfaf,'tyLamp');
 }
 // White title and the warm-coloured panel on the higher curtain wall.
 const high=14.331;
 f.ctr(18.644,high,12.172,18.477,2.657,.188,0x273e46,'tyMetal',0,true);
 f.ctr(8.238,high,12.171,2.282,6.714,.231,0xbc6c45,'tyMatte');
 f.ctr(8.238,high-.216,12.297,1.873,.071,.056,0xe7b471,'tyMetal');
 f.sign(10.107,12.284,27.137,12.284,high+.067,1.646,'桃 源 之 光 书 馆','#faf2e7','',77);
 f.sign(7.616,12.311,8.836,12.311,high+.472,.746,'阅','#f5dcbb','',73);
 f.sign(7.526,12.329,8.944,12.329,high-.675,.27,'BOOKS','#f4dabb','',48);
 f.deck(10.377,11.61,29.526,16.974,g,0xa7a7a2,'slabs',.217,[],{cast:false});
 // A narrow paved sidewalk joins the bookshop doors and the D-exit
 // street. The established frontages continue beyond the terminal bay.
 f.deck(-23.895,11.398,10.378,16.971,g-.017,0xb5b1a3,'slabs',.165,[],{cast:false});
 f.deck(29.525,11.639,41.07,16.971,g-.017,0xb5b1a3,'slabs',.169,[],{cast:false});
 f.deck(-23.878,16.972,41.074,18.082,g-.035,0x787974,'stone',.171,[],{cast:false});
 f.deck(11.53,18.081,28.117,21.376,g-.034,0xaca79b,'slabs',.159,[],{cast:false});
 for(const u of [-18.835,-11.545,-4.582,4.025,10.731,28.791,36.653]){
  const v=18.936;
  f.ctr(u,.118,v,1.614,.226,1.656,0xa8a496,'stone',0,false,false);
  f.ctr(u,.217,v,1.447,.045,1.489,0x655344,'tyMatte');
  const p=f.p(u,v);k.extraTrees.push([...p,1,5.86+.921*Math.sin(u),.876,k.ground+.158,true]);
 }
 for(let j=0;j<10;j++){
  const u=11.024+j*1.889;
  if(Math.abs(u-19.612)<3.97)continue;
  f.posts(u,16.693,g,.791,.068,slate);
  k.cyl(f.p(u,16.693),.685,.072,.097,0xdeb457,'alum');
 }
 f.ctr(19.619,g+.009,12.432,4.192,.017,1.588,0x56504a,'tyMatte');
 for(const x of [12.639,16.511,23.029,27.176]){
  for(const h of [g,b]){
   for(const v of [.421,5.101,9.414]){
    if(x>22.33&&v<7)continue;
    const roof=h===g?b:y;
    f.ctr(x,roof-.31,v,.934,.083,.316,0xfff0da,'tyLamp');lamp(x,roof-.497,v,.891);
   }
  }
 }
 f.sign(11.515,3.747,18.361,3.747,3.795,.428,'桃源之光    3F  4F','#2b3937','#e4ddcb',43);
 f.ctr(14.903,3.813,3.661,7.547,1.467,.149,0xe2dccd,'tyMatte');
 k.light(f.p(19.631,12.638),3.643,5.631,6.156,0xffdeba);
 const end=221.906,step=18.744,p=k.H(...f.p(end,step))-k.ground;
 route('地铁D口到书馆',end,step,p,[[201.732,18.183],[158.211,18.187],[113.24,18.204],[69.357,17.274],[39.331,16.191],[19.612,15.624],[19.615,8.967]],g);
 route('书馆到地铁D口',19.615,8.963,g,[[19.61,15.603],[39.329,16.176],[69.379,17.27],[113.241,18.193],[158.191,18.193],[201.731,18.181],[end,step]],p);
 f.spawn('桃源之光书馆 · 街口',19.712,16.262,g,19.585,10.771,2.126);
}
export function windows(t){
 const {f,k,zone,level,a,b}=t;
 zone('阅览窗',439);
 facade(t,a,17.1132);facade(t,17.1132,b);
 facade(t,a,17.0035,true);facade(t,17.0035,b,true);
}

// Fill the walking strip west of exit D. A crossing stays level with the two
// mapped carriageways of Tangwu Road. The pavers sit on the common 22.2 m
// frontage and follow the building's own axis instead of the street grid.
export function pavement(t){
 const {f,zone,k,city}=t;
 zone('塘朗站外步行街',251);
 const tile=0xb7afa2,edge=0x7c766e;
 const path=(a,b,z,Z,y=.049)=>{
  f.deck(a,z,b,Z,y,tile,'slabs',.123,[],{cast:false,uv:.337});
  f.ctr((a+b)*.5,y+.001,Z-.136,b-a,.009,.272,edge,'stone');
 };
 path(41.072,169.559,11.644,19.852);
 path(183.779,222.88,10.933,21.162);
 path(222.881,224.061,14.441,21.173);
 path(29.526,41.07,18.084,19.861);
 path(-23.786,11.529,18.084,19.861);
 // A level crossing, with strips aligned to the sidewalk. No extra collision
 // geometry over the asphalt or the 5 cm kerb ramps.
 for(let j=0;j<14;j++){
  const x=169.956+j*1.033;
  f.ctr(x,.032,17.206,.523,.008,3.067,0xdfdcd2,'solid');
 }
 const strip=(a,b,z)=>{
  f.ctr((a+b)*.5,.057,z,b-a,.018,.369,0xc3a574,'stone');
  for(let n=0;n<4;n++)f.ctr((a+b)*.5,.069,z-.128+.082*n,b-a,.009,.033,0xb89569,'solid');
 };
 strip(41.078,169.11,16.242);strip(184.128,222.917,16.244);
 for(const x of [168.873,184.231,222.664]){
  f.ctr(x,.061,16.252,.936,.021,.739,0xd9bb80,'stone');
  for(let a=0;a<9;a++)for(let i=0;i<7;i++)k.cyl(f.p(x+(a-4)*.095,16.252+(i-3)*.095),.079,.021,.014,0xc79b60,'stone',false,false,'tube');
 }
 // Two pre-existing mapped trees occupy the paving.
 for(const [x,z] of [[42.12,13.96],[121.54,18.76]]){
  f.ctr(x,.072,z,1.721,.061,1.719,edge,'stone');f.ctr(x,.116,z,1.54,.039,1.538,0x6e5c44,'stone');
 }
 for(const u of [49.216,57.249,65.33,73.467,81.844,89.316,97.846,105.379,113.718,130.104,138.563,147.284,155.105,163.402,188.871,197.927,207.814,216.223]){
  const z=u<180?20.866:22.161;
  f.ctr(u,.103,z,1.749,.209,1.793,0xa8a798,'stone');
  f.ctr(u,.219,z,1.578,.051,1.606,0x655644,'stone');
  for(const d of [-.651,.651])f.ctr(u+d,.25,z,.081,.019,1.453,0x55514d,'tyMetal');
  const p=f.p(u,z);
  k.extraTrees.push([...p,1,6.324+.857*Math.sin(u*.711),.876,k.ground+.12,true]);
 }
 for(const u of [52.27,77.576,109.182,142.612,159.24,192.441,211.401]){
  const z=u<180?20.364:21.697;
  const oak=0x865938;
  for(const d of [-1,1]){
   f.ctr(u+d*.664,.207,z,.079,.408,.469,0x4e5655,'tyMetal');
   f.ctr(u+d*.664,.047,z,.143,.072,.527,0x787f7b,'tyMetal');
  }
  for(let j=0;j<5;j++)f.ctr(u,.449,z+(j-2)*.091,1.922,.071,.085,oak,'tyWood');
  k.solidBox(f.p(u,z),.237,1.913,.485,.452,f.a);
  for(const d of [-1,1]){
   k.seat(f.p(u+d*.509,z),0,-f.a,'桃源之光 · 步行街长椅',.491);
   k.seating.at(-1).hallCrowd=()=>false;
  }
 }
 for(const x of [169.082,184.324]){
  for(const v of [12.77,14.419,19.32]){
   k.cyl(f.p(x,v),.369,.071,.714,0x696b63,'alum',false,true);
   k.cyl(f.p(x,v),.623,.075,.054,0xeac984,'tyMetal');
  }
 }
}
