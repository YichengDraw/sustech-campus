// SUSTech-2017-100, design sheets 02 & 04. Coordinates below are relative
// to the northwest structural datum, with the forecourt at y=0.
import {P,pad,deck as d,upper as u,mezz as m,top as h,hallEast as E,linen,straw,ledge,soffit,slate,brick,ink,al,ochre} from './frame.js';
import {galleryRail,galleryStair} from './gallery.js';
import {hallSkin} from './hallSkin.js';
import {hallRooms} from './hallRooms.js';
import {studio} from './studio.js';
import {service,serviceEast,extinguisher,spots,turn} from './common.js';
export const eastWall=z=>E(z)-3.12;
const t=u-.28,b=h-.26;
const w=eastWall;
const tile=0xd9d4cc,base=0xb6b1a6;
export function lectureHall(k){
 const {rect,block,box,poly,shadow,wall,axis,flight,incline,rail,partition,plant,pillar,beam,zone2,windows,shade,face,print,logo,tree,spawn}=k;
 const wood=0x8c6551;
 function fan(id,x,z,X,Z,right,level,c,s=true,th=.225){
  poly(id,[[x,z],[right(z),z],[right(Z),Z],[X,Z]],level-th,level,c,s)
 }
 // Plinth, raised loggias, west gate and twin ramps.
 rect('tile',7.34,2.9,35.92,11.934,d,tile);
 rect('granite',7.34,11.934,35.92,14.27,d,0xb9ae9b);
 rect('tile',.38,14.27,10.47,27.55,d,tile);
 rect('tile',10.47,14.27,12.1,27.55,d,tile);
 rect('granite',.37,27.55,35.94,29.9,d,0xb9ae9b);
 rect('tile',.38,29.9,35.94,38.9,d,0xe4e0d8);
 rect('tile',.38,38.9,35.94,41.81,d,tile);
 // Concrete skirt below the recessed courtyard. Leave the central lawn at grade.
 block('stone',7.34,2.91,35.93,14.26,-.21,d-.22,base,true);
 block('stone',.38,14.26,12.1,27.56,-.19,d-.22,base,true);
 block('stone',.38,27.55,35.94,41.81,-.175,d-.22,base,true);
 rect('tile',.38,0,10.58,2.9,d,tile);
 rect('tile',.38,2.9,7.34,6.844,d,tile);
 block('stone',.38,.015,10.57,2.9,-.145,d-.223,base,true);
 block('stone',.38,2.9,7.34,6.844,-.166,d-.223,base,true);
 block('stone',.38,11.91,7.34,14.27,-.146,d-.223,base,true);
 rect('granite',.38,11.91,7.34,14.27,d,0xb9ae9b);
 flight(.29,9.38,2.36,9.38,5.08,pad,pad+.82,6,{base:-.123,open:true,c:0xc2beb6});
 rect('tile',2.36,6.84,4.61,11.92,pad+.82,tile,true,.99);
 flight(4.61,9.38,7.34,9.38,5.08,pad+.82,d,7,{base:-.104,open:true,c:0xc2beb6});
 for(let z of [6.954,9.38,11.809]){
  for(let [x,X,l,h1]of [[.32,2.36,pad,pad+.82],[2.36,4.61,pad+.82,pad+.82],[4.61,7.34,pad+.82,d]])
   rail(x,z,X,z,l,h1,.947,0x929596,true)
 }
 for(let z of [6.838,11.923])wall(.34,z,7.35,z,pad,d+.13,linen,.157);
 pillar(2.94,3.19,d,t,.481);pillar(2.94,11.51,d,t,.381);
 pillar(7.022,11.51,d,t,.35);
 k.halo(3.75,9.395,t,1.67);
 rail(.48,.137,.48,6.799,d);rail(.48,11.934,.48,14.2,d);
 // At the north edge two 12.6 m ramps are separated by a level turning platform.
 for(let [a,c,lo,hi] of [[10.58,22.58,d,pad+.88],[24.02,35.89,pad+.88,pad]]){
  incline(a,1.454,c,1.454,2.83,lo,hi,'stone',0xcac4bc);rail(a,.133,c,.133,lo,hi,1.043,slate);
  let p=axis(a,.091,c,.091);
  
  face('stone',[c,-.09,.09],[a,-.09,.09],[a,lo-.02,.09],[c,hi-.02,.09],base,k.uv((c-a)/2.15,1));
  beam('metal',[a,lo+.89,2.626],[c,hi+.89,2.626],.03,0x9b9c9c)
 }
 rect('stone',22.58,.038,24.02,2.875,pad+.88,tile,true,1.14);
 rail(22.58,.133,24.02,.133,pad+.88);
 rail(.48,.133,10.58,.133,d);
 // The east portico has two parallel approaches: a stair and an exterior sloped walk.
 fan('tile',35.92,2.9,35.92,11.94,E,d,tile);
 fan('stone',35.92,2.9,35.92,11.94,E,d-.228,base,true,d);
 fan('tile',35.92,11.94,35.92,14.265,w,d,tile);
 fan('stone',35.92,11.94,35.92,14.265,w,d-.228,base,true,d);
 fan('deck',35.89,.018,35.89,2.9,E,pad,wood);
 fan('deck',35.93,18.706,35.93,29.94,w,pad,wood);
 fan('deck',35.94,29.94,35.94,42,E,pad,wood);
 const j=1.56;
 incline(E(11.939)-j,11.939,E(29.94)-j,29.94,3.094,d,pad,'deck',wood);
 for(const [a,q]of [[11.94,29.94],[2.923,11.94]]){
  const l=d,o=q===29.94?pad:d;
  rail(E(a)-.177,a,E(q)-.177,q,l,o,1.05,slate);
  face('stone',[E(q)-.063,-.15,q],[E(a)-.063,-.15,a],[E(a)-.063,l-.033,a],[E(q)-.063,o-.033,q],base,k.uv((q-a)/2.4,.84));
 }
 // Separated transverse steps to the recessed grade-level north apron.
 flight(40.68,.041,40.68,2.893,3.742,pad,d,11,{base:-.168,both:true,open:true,rail:0x979996});
 rail(35.92,3.036,38.785,3.036,d);
 rail(42.575,3.036,E(3.036)-.146,3.036,d);
 // A short, intermediate landing interrupts both banks of treads at the main door.
 flight(37.353,18.712,37.353,16.967,2.805,pad,pad+.9,6,{base:-.12});
 rect('tile',35.953,16.014,38.754,16.967,pad+.9,tile,true,1.04);
 flight(37.353,16.014,37.353,14.263,2.805,pad+.9,d,6,{base:-.114});
 for(let x of [36.026,38.67])for(let [a,c,y,Y]of [[18.71,16.967,pad,pad+.90],[16.967,16.014,pad+.9,pad+.9],[16.014,14.264,pad+.9,d]])rail(x,a,x,c,y,Y,1,0x777778,true);
 // Ground-level service enclosure behind the stairs. East concrete screen has a square opening.
 wall(38.822,14.264,38.822,18.685,pad,t,linen,.145);
 wall(38.822,14.264,40.003,14.264,d,t,linen,.145);
 wall(40.003,14.264,40.003,18.686,pad,t,linen,.142);
 const n=partition(38.823,18.685,40.003,18.685,pad,t,[[.586,.957,'设备间',{color:0x566064,single:true,thin:true,tag:false}]],linen);
 k.box('edge',39.414,pad+1.115,15.004,.889,2.23,.639,0x657679,0,true);
 k.shade(axis(38.97,15.349,39.835,15.349),.012,.826,pad+1.59,pad+2.086,.012,.061,false,0x353739,.042,.025);
 k.lamp(40,16,t,.77);
 const screen=partition(w(29.97),29.97,w(11.912),11.912,pad,t,[[4.242,2.58,'',{clear:true}]],linen,'lime',.244);
 k.sill(screen,2.952,5.532,pad,2.776,0,linen,.244,'lime',true);
 k.sill(screen,2.952,5.532,5.391,t,0,linen,.244,'lime',true);
 screen.box('edge',4.242,2.782,0,2.68,.066,.334,ledge);
 rail(w(27)-.18,27,w(22.434)-.18,22.434,pad,pad,1.99,ink,true,false);
 k.halo(39.343,36.317,t,1.875);
 // Lobby side of the same screen.
 const a0=axis(w(29.97)-.96,29.969,w(29.97)+.96,29.969);
 print(a0,.964,2.734,.125,.335,1.86,'二教 A','','vertical');
 // West open stair climbs north beside the courtyard; east stair climbs south, following the raking façade.
 rect('tile',0,.02,35.93,14.27,u,0xe3ded6,true,.28);
 rect('tile',0,14.27,10.49,27.55,u,tile,true,.28);
 rect('tile',0,27.55,35.93,42,u,0xe3ded6,true,.28);
 fan('tile',35.93,.02,35.93,14.27,E,u,tile,true,.28);
 fan('tile',35.93,27.55,35.93,42,E,u,tile,true,.28);
 rect('tile',10.49,14.27,12.132,15.752,u,tile,true,.28);
 flight(11.308,27.553,11.308,23.447,1.636,d,d+2.195,14,{rails:[-.774],base:d-.097});
 rect('tile',10.488,19.871,12.132,23.447,d+2.195,tile);
 rail(10.527,19.87,10.527,23.458,d+2.195);
 flight(11.308,19.871,11.308,15.749,1.636,d+2.195,u,14,{rails:[-.774]});
 galleryStair(k,d,u);

 rail(12.076,14.255,12.076,15.744,u);
 rail(10.423,27.63,12.103,27.63,u);

 wall(10.471,14.263,10.471,18.953,d,d+1.92,linen,.13);
 const es=z=>w(z)-.881;
 fan('tile',35.93,14.27,35.93,25.826,z=>es(z)-.845,u,tile,true,.28);
 fan('tile',35.93,25.826,35.93,27.55,E,u,tile,true,.28);
 const ex=E(25.826)-3.118;
 for(let [a1,b1,y,Y]of [[14.25,18.399,d,d+2.195],[21.694,25.832,d+2.195,u]]){
  flight(es(a1),a1,es(b1),b1,1.665,y,Y,14,{both:true})
 }
 fan('tile',es(18.392)-.845,18.392,es(21.706)-.845,21.706,z=>es(z)+.851,d+2.195,tile);
 for(let dx of [-.794,.794])rail(es(18.4)+dx,18.4,es(21.69)+dx,21.69,d+2.195);
 rail(es(14.278)-.898,14.278,es(25.826)-.898,25.826,u);
 rail(es(14.278)-.897,14.278,E(14.278)-.05,14.278,u);
 rail(ex+.069,25.882,E(25.882)-.09,25.882,u);
 rail(E(25.882)-.09,25.882,E(27.57)-.09,27.57,u);
 // Finishes and railings of the lower court, including a narrow planting curb.
 rect('lawn',12.102,14.266,35.91,27.54,.193,0x799456,true,.254);
 rect('stone',12.099,14.266,12.482,27.551,.311,0xc4bfb5,true,.451);
 for(let z of [14.169,27.638]){
  for(const [l,r] of [[12.115,16.753],[16.835,35.957]])galleryRail(k,l,r,z,d);

  box('lime',24.03,d-.143,z,23.847,.27,.189,linen);
  box('lime',24.03,u-.235,z,23.847,.442,.187,linen)
 }
 wall(35.928,14.24,35.928,27.578,.123,d+.285,linen,.198);

 // Keep nine clumps of low foliage at the three staking basins.
 // The trunks and split fan leaves follow the calibrated east panorama.
 for(const [x,z]of [[30.657,16.322],[27.799,22.049],[33.119,23.701]]){
  for(let i=0;i<3;i++){
   const a=x*.35+i*2.094;
   tree(x+.223*Math.cos(a),z+.197*Math.sin(a),5,.218+.034*i,1.55,.162,false)
  }
 }
 // Main walls are drawn from the contract plans. Cut-outs continue through collision geometry.
 const open={clear:true},pane=(y=1.75,h=.574)=>({pane:true,y,h,pitch:1.514});
 partition(10.473,2.925,35.93,2.925,d,t,[[4.262,4.482,'',pane(1.835,.78)],[13.366,7.052,'',pane(1.835,.78)],[21.743,4.205,'',pane(1.835,.78)]],linen);
 partition(10.473,2.924,10.473,11.934,d,t,[[1.51,1.59,'101 讲台侧门',{sub:'LECTURE HALL'}]],straw);
 partition(35.924,2.924,35.924,11.934,d,t,[[1.58,1.708,'101 东门',{dir:-1,sub:'LECTURE HALL'}],[5.917,3.56,'',pane(1.889,.611)]],straw);
 const room101=[[2.023,2.312,'',pane()],[5.704,1.708,'101 多功能厅',{sub:'LECTURE HALL'}],[10.052,4.208,'',pane()],[17.809,5.117,'',pane()],[22.366,1.715,'101 后门',{}],[24.306,1.404,'',pane()]];
 partition(10.473,11.934,35.924,11.934,d,t,room101,brick);
 // Restroom groups and west wall share the same footprint on both storeys.
 for(let y of [d,u]){
  const cap=y===d?t:b;
  partition(.422,14.297,7.366,14.297,y,cap,[],linen);
  partition(.422,27.503,7.366,27.503,y,cap,[[4.811,1.226,'杂物间',{tag:false,color:0x978a7b}]],linen);
  wall(.392,14.28,.392,27.557,y,cap,linen,.185);
  partition(7.36,14.281,7.36,27.516,y,cap,[[4.595,1.551,'',open],[8.611,1.54,'',open],[10.675,1.155,'无障碍卫生间',{dir:-1,color:0x939793}]],linen);
  wall(.44,20.802,7.36,20.802,y,y+3.264,linen,.139);
  wall(.444,24.313,7.36,24.313,y,y+3.264,linen,.145);
  wall(.44,26.016,7.36,26.016,y,y+3.264,linen,.133);
  zone2('二教 · 盥洗区',4,21,25,()=>{
   service(k,.635,14.91,7.124,20.226,y,1,4);
   service(k,.634,21.113,7.124,24.021,y,-1,3);
   serviceEast(k,y);
   k.lamp(5.411,25.159,y+2.922,.584);
   k.lamp(5.411,26.86,y+2.922,.584);
   const a=axis(7.364,27.507,7.364,14.281);
   print(a,6.89,y+1.731,.112,.638,.456,'卫生间','TOILETS','room')
  },y-.31,cap+.14)
 }
 // Lower southwest room and the actual MOOC recording suite.
 partition(.407,29.936,11.939,29.936,d,t,[[3.995,4.133,'',pane()],[7.852,1.572,'研讨室',{dir:-1,sub:'SEMINAR'}],[10.197,1.548,'',pane()]],ochre);
 partition(.407,38.912,11.939,38.912,d,t,[[1.2,1.396,'',pane(.716,2.098)],[3.577,1.549,'研讨室南门',{}],[7.966,5.218,'',pane(.716,2.098)]],straw);
 wall(11.94,29.921,11.94,38.928,d,t,linen,.207);
 wall(35.939,29.921,35.939,38.928,d,t,linen,.214);
 studio(k);
 // Upper teaching rooms open onto two enclosed galleries.
 for(let [x,X,z,Z,west,doors] of [
  [2.955,11.93,2.9,11.933,1,[[1.14,1.3,'201 教室',{}],[7.579,1.39,'201 东门',{}]]],
  [11.93,35.92,2.9,11.933,1,[[1.202,1.553,'202 教室',{}],[12.846,1.63,'202 中门',{}],[22.743,1.596,'202 东门',{}]]],
  [35.92,E(11.933),2.9,11.933,1,[[2.056,1.399,'203 教室',{}],[8.981,1.422,'203 东门',{}]]],
  [.43,11.93,29.929,38.903,-1,[[.939,1.295,'204 教室',{dir:-1}],[10.737,1.37,'204 东门',{dir:-1}]]],
  [11.93,35.92,29.929,38.903,-1,[[1.229,1.414,'艺术教室',{dir:-1}],[11.237,1.643,'艺术中心',{dir:-1}],[22.617,1.427,'艺术教室东门',{dir:-1}]]],
  [35.92,E(29.929),29.929,38.903,-1,[[.993,1.357,'设计工坊',{dir:-1,sub:'DESIGN WORKSHOP'}],[5.814,1.438,'工坊东门',{dir:-1}]]]
 ]){
  let openings=doors.slice();
  if(x===11.93){
   if(west===1)openings.push([5.673,3.576,'',pane(1.35,1.256)],[17.37,3.914,'',pane(1.238,1.877)],[20.98,1.73,'',pane(.857,1.656)]);
   else openings.push([5.466,4.553,'',pane(.914,2.212)],[15.867,2.882,'',pane(1.791,.986)],[19.122,2.566,'',pane(1.17,1.85)]);
  }else if(west===1||x<1)openings.push([(doors[1][0]+doors[0][0])*.5,3.316,'',pane(1.311,1.55)]);
  else openings.push([3.28,2.649,'',pane(.31,2.642)]);
  partition(x,west===1?Z:z,X,west===1?Z:z,u,m,openings,straw);
  if(x>.5)partition(x,z,x,Z,u,b,x===35.92&&west<0?[[1.937,1.272,'工坊内门',{glass:true}],[5.869,5.625,'',{pane:'clear',y:.277,h:2.835,pitch:.856}]]:[],linen);
  else wall(.43,z,.43,Z,u,b,linen,.195);
  if(west<0){
   const gaps=x===35.92?[[2.827,4.655,'',{pane:'clear',y:.117,h:3.245,frame:0x292f34,rows:[u+1.423,u+2.367],pitch:1.126}]]:x===11.93?[[1.375,1.267,'艺术教室南门',{glass:true}],[5.612,5.71,'',pane(.745,2.37)],[11.475,1.51,'南廊',{glass:true}],[16.766,6.514,'',pane(.723,2.306)],[22.861,1.403,'南廊',{glass:true}]]:[[3.201,1.43,'204 南门',{glass:true}],[6.777,4.57,'',pane(.69,2.332)],[10.61,1.34,'204 东南门',{glass:true}]];
   partition(x,Z,x===35.92?E(Z):X,Z,u,b,gaps,linen)
  }
 }
 // Narrow mezzanines above the central teaching rooms. Split ceilings leave the internal stairs clear.
 rect('tile',11.938,2.994,35.912,9.949,m,0xddd9ce,true,.183);
 rect('tile',22.181,9.949,35.912,11.916,m,0xddd9ce,true,.183);
 rect('tile',11.938,9.949,14.468,11.916,m,0xddd9ce,true,.183);
 flight(22.178,10.963,14.47,10.963,1.766,u,m,22,{both:true});
 rail(14.467,9.915,22.181,9.915,m);
 rect('tile',11.938,31.856,35.914,38.92,m,0xddd9ce,true,.18);
 rect('tile',11.938,29.93,25.366,31.856,m,tile,true,.18);
 rect('tile',33.687,29.93,35.914,31.856,m,tile,true,.18);
 flight(25.367,30.916,33.688,30.916,1.707,u,m,22,{both:true});
 rail(25.338,31.898,33.688,31.898,m);
 partition(0,11.933,E(11.933),11.933,m,b,[[7.34,2.383,'',pane(.973,1.65)],[13.983,2.637,'',pane(.769,2.026)],[23.888,1.553,'',pane(1.229,1.282)],[29.773,4.77,'',pane(.716,.896)],[41.428,3.54,'',pane(.667,1.62)]],linen);
 partition(0,29.929,E(29.929),29.929,m,b,[[5.551,2.533,'',pane(1.334,1.045)],[14.263,3.249,'',pane(.713,1.769)],[21.3,1.666,'',pane(.486,1.891)],[28.46,1.324,'',pane(1.493,1.053)],[39.3,1.948,'',pane(1.059,1.52)]],linen);
 hallSkin(k);
 // Soffit fixtures, address and equipment in common circulation areas.
 zone2('二教 · 门厅及回廊',23,21,88,()=>{
  for(const [y,l] of [[d,t],[u,b]]){
   if(y===u)for(let z of [13.085,28.79])spots(k,2.643,z,38.1,z,l,11);
   spots(k,8.884,15.496,8.884,26.15,l,4);
   const cabinets=y===d?[[9.868,11.93,1]]:[[9.868,11.93,1],[14.19,29.932,-1],[30.889,11.93,1],[34.62,29.932,-1]];
   for(let [x,z,dx] of cabinets)extinguisher(k,axis(x-1,z,x+1,z),1,y,dx);
  }
  spots(k,42.085,5.251,37,5.251,t,3);
  spots(k,37.94,8.16,37.94,11.545,t,2);
  spots(k,37.678,19.82,37.678,28.11,t,4);
  spots(k,36.937,15.817,36.937,26.447,b,4);
  spots(k,3.421,40.12,32.85,40.12,t,9);
  spots(k,3.421,40.12,32.85,40.12,b,9);
  plant(9.632,3.441,d,1.755);plant(35.094,12.398,d,1.347);
  plant(9.641,3.441,u,1.405)
 });
 hallRooms(k);
 spawn('第二教学楼',[46.245,1.69,46.78],[40.962,4.89,34.45],'从东南木平台进入。左边楼梯上中庭，右边坡道通向北廊。','教学');
 spawn('二教中庭',[21.817,d+1.61,28.577],[14.914,d+2.146,14.89],'从橙色连廊看庭院、棕榈和两侧楼梯。','教学')
}

