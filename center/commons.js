import {diningSet,foodHall,bank} from './foodHall.js';
import {lottery} from './foodDay.js';
import {booths,quickService} from './foodWindows.js';
import {core,C,cutsW} from './westCore.js';
import {restaurant} from './southWalk.js';
// Southern dining room follows the glazed perimeter in the published ground
// plan. Stall names are drawn from the university's catering introduction.
// Service desks upstairs and furniture are interpretive, as no survey exists.
import * as T from 'three';
import {PI,TAU,shift,yaw,at,distance,boxRing,edgeLoop,contains,p3,clamp} from './kit.js';
import {datum,lower,diningOpening} from './plan.js';
import {column,recLight,rail,steps,curtain,partition,furnitureBase} from './parts.js';
import {table,chair,ceiling,lounge,coffee,plant,monitor,carpetArea,notice,overhead,volume,smallItems} from './furniture.js';
const B=datum;
const food=['大众餐','风味面档','川湘小炒','粤式小炒','潮汕风味','手工面食','西式套餐','素食'];
const panels=['#965135','#9a3d2c','#365453','#514933','#844239','#76412b','#2f534f','#4b6343'];
const colorFood=[0xca8558,0xeaaf6b,0x929c45,0x9aad54,0xb95e3d,0xdeb076,0x85a550,0xdf8d49];
const diningColors=[0xe9deca,0xdcb576,0x85664c,0x9fae9b,0x996047,0xd7b977,0xdfa568];
function tray(k,p,y,rot){
 const P=(x,z)=>shift(p,rot,x,z);
 k.box(p,y+.013,.427,.026,.31,0x89624a,'read',rot);
 for(const s of [-1,1]){
  k.box(P(s*.205,0),y+.028,.014,.054,.307,0xb89774,'read',rot);
  k.box(P(0,s*.145),y+.028,.426,.054,.014,0xb89774,'read',rot);
 }
 const bowl=P(-.085,-.011),plate=P(.078,-.037);
 k.cyl(bowl,y+.075,.071,.098,0xefe5d0,'read',false,false,'tube');
 k.primitive('smooth',bowl,y+.116,.135,.06,.132,0xf1e6d5,'read',rot);
 k.cyl(plate,y+.041,.091,.031,0xeee5d3,'read',false,false,'tube');
 for(let i=0;i<5;i++)k.primitive('globe',P(.084+(k.rand()-.5)*.095,-.044+(k.rand()-.5)*.081),y+.072,.066,.043,.078,colorFood[(i+Math.floor(k.rand()*6))%8],'read',rot);
 for(const d of [.096,.106])k.box(P(-.008,d),y+.034,.221,.007,.007,0x513a2a,'read',rot);
}
function stall(k,p,rot,index,w=4.043,label=food[index]){
 const P=(x,z)=>shift(p,rot,x,z),color=panels[index%panels.length];
 k.box(p,B+.488,w,.976,.962,0xc7b799,'desk',rot,false,true);
 k.box(P(0,.489),B+.489,w-.13,.751,.047,0xc1a67b,'wood',rot);
 k.box(P(0,.062),B+1.022,w+.05,.093,1.191,0xd8d6cd,'desk',rot);
 k.box(P(0,-.83),B+3.473,w,1.654,.143,0xe6ddd2,'read',rot);
 k.box(P(0,.029),B+2.683,w,.188,.939,0x8a8e8a,'alum',rot);
 k.box(P(0,.05),B+2.562,w-.213,.057,.453,0xffe0a7,'lamp',rot);
 for(const s of [-1,1]){
  k.box(P(s*w*.488,-.331),B+2.167,.152,4.334,1.821,0xdfdccd,'read',rot,false,true);
  k.box(P(s*w*.438,.24),B+1.772,.026,1.463,.034,0x7d7872,'alum',rot);
 }
 for(let i=0;i<5;i++){
  const x=(i-2)*.537;
  k.box(P(x,-.039),B+1.143,.475,.158,.454,0xa3a5a2,'alum',rot);
  k.box(P(x,-.039),B+1.224,.441,.021,.426,0x686863,'read',rot);
  for(let j=0;j<13;j++){
   const pos=P(x+(k.rand()-.5)*.362,-.041+(k.rand()-.5)*.346);
   k.primitive('globe',pos,B+1.241+k.rand()*.051,.145,.121,.119,k.blend(colorFood[(i+index)%8],.286),'read',rot);
  }
 }
 k.panel(P(-.426*w,.267),P(.434*w,.267),B+1.378,B+1.378,B+1.976,B+1.976,0xd8f0ef,'glass');
 k.box(P(0,.267),B+1.979,.884*w,.039,.035,0xd4d4d0,'alum',rot);
 k.box(P(w*.363,.461),B+1.183,.09,.252,.086,0x343935,'read',rot);
 k.box(P(w*.363,.471),B+1.36,.262,.184,.043,0x242e2f,'alum',rot);
 k.box(P(w*.363,.499),B+1.36,.215,.151,.012,0x5a8681,'read',rot);
 notice(k,P(-w*.474,.592),P(w*.474,.592),B+2.953,'0'+(index+1)+'    '+label,{h:.683,d:.145,bg:color,c:0x503828,txt:'#fff3d8',light:true});
 k.box(P(0,.068),B+3.732,w-.14,.88,.913,0xcead82,'wood',rot);
 for(let i=0;i<4;i++){
  const t=(i-1.5)*w*.203;
  k.box(P(t,.512),B+3.702,w*.197,.632,.081,0xf7e5bf,'read',rot);
  k.primitive('face',P(t,.559),B+3.711,.47,.47,.018,0xe2d3b9,'read',rot);
  for(let j=0;j<6;j++)k.primitive('face',P(t+.029*Math.cos(j)+.105*Math.sin(j*1.31),.563+j*.002),B+3.722+.106*Math.cos(j*.842),.174,.143,.013,colorFood[(i+j)%8],'read',rot);
 }
 k.light(P(0,1.219),B+2.472,8.7,5.5);
 k.action(P(0,.822),B+1.52,'查看'+label+'窗口',()=>label+'窗口　沿柜台取餐，餐盘可送至大厅两侧的回收处。',1.86);
}
function returnStation(k,p,y,rot){
 const P=(x,z)=>shift(p,rot,x,z);
 k.box(p,y+.877,2.329,1.749,.653,0xa2a6a2,'alum',rot,false,true);
 k.box(P(0,.297),y+1.206,2.172,.833,.078,0x474a47,'alum',rot);
 k.box(P(0,.623),y+.842,2.227,.062,.602,0xc3c6bc,'alum',rot,false,true);
 k.box(P(0,.338),y+.689,2.211,.249,.054,0x5f6766,'steel',rot);
 for(let j=-15;j<=15;j++)k.box(P(.067*j,.612),y+.874,.005,.002,.538,0x7f8484,'steel',rot);
 (k.foodReturns??=[]).push([p3(P(0,.623),k.ground+y+.873),rot]);
 for(let i=0;i<4;i++)k.box(P((i-1.5)*.536,.287),y+1.234,.031,.693,.137,0x99a09f,'alum',rot);
 notice(k,P(-1.157,.355),P(1.159,.355),y+1.81,'餐具回收  Tray Return',{h:.344,c:0x365a4d,bg:'#38584f'});
 k.light(P(0,.856),y+2.35,7.6,5);
}
function dining(k){
 ceiling(k,restaurant,[diningOpening],4.68,{pitch:2.155,drop:.132,base:0xe0e1dc,pierce:[restaurant]});
 for(const x of [-235.672,-213.59]){
  const x1=x-8.168,x2=x+8.168;
  for(const q of [x1,x2])partition(k,[q,26.552],[q,40.839],B,4.343,0xdecdb9);
  partition(k,[x1,26.552],[x2,26.552],B,4.343,0xd3c6b6);
  partition(k,[x1,36.733],[x<-225?x2:x,36.733],B,4.343,0xdfdad1);
  if(x>-225)partition(k,[x,26.552],[x,40.839],B,4.343,0xeee9e0);
 }
 // The previous stalls used a shared random stream. Keep later campus
 // furniture in place while each dining preview has its own generator.
 for(let i=0;i<8*5*13*4;i++)k.rand();
 booths(k);
 overhead(k,[-224.74,28.836],3.066,PI,'中心餐厅    DINING HALL',3.35,.462,1.17);
 overhead(k,[-224.74,39.847],3.25,0,'风味档口   01 — 06',2.697,.341,1.039);
 returnStation(k,[-245.681,39.52],B,-.303);
 returnStation(k,[-205.16,45.154],B,.684);
 // Successive table rows trace the fan of the facade. Preserve four entrances,
 // a continuous queueing area and the broad cross aisles on the original plan.
 const served=[];
 const holds=[[-245.68,39.52],[-205.16,45.154],[-182.44,45.019],[-185.45,32.84],[-177.37,28.063]];
 const columns=[[-229.138,54.128],[-212.882,52.847],[-200.435,45.679],[-189.342,41.109],[-179.953,36.479],[-242.639,48.211],[-246.127,30.552]];
 foodHall(k,columns);
 k.zone="mealRows";
 function available(p,rot){
  const [x,z]=p;
  if(x<-201.105&&z<46.61||x>-226.5&&x<-222.76||x>-219.1&&x<-216.51||x>-248.927&&x<-246.52)return false;
  if(holds.some(q=>distance(p,q)<2.44)||columns.some(q=>distance(p,q)<1.813))return false;
  for(const dx of [-1.022,1.022])for(const dz of [-1.082,1.082]){
   if(!contains(lower.south,shift(p,rot,dx,dz)))return false;
  }
  return served.every(q=>distance(p,q)>1.939);
 }
 for(const j of [4,5,6,7]){
  const a=lower.south[j],b=lower.south[j+1],L=distance(a,b),rot=yaw(a,b);
  let ticket=k.seating.length;if(j===4)bank(k,a,rot);
  for(let row=0;row<6;row++){
   for(let dx=.976;dx<L-.2;dx+=2.198){
    const q=at(a,b,dx/L,1.572+row*2.585);
    if(!available(q,rot))continue;
    served.push(q);if(j===4){lottery(k,ticket,q,rot);ticket+=4;continue;}
    diningSet(k,q,rot);
    if(row%2===0&&Math.floor(dx/2.198)%3===1)k.light(q,3.155,14.5,7.675,0xfff6e9);
   }
  }
 }
 for(const p of [[-245.702,44.029],[-204.449,39.216],[-229.345,43.796],[-219.311,43.774],[-201.059,46.192],[-190.019,39.899],[-180.842,42.795],[-192.332,49.124],[-208.448,57.993],[-253.349,48.787]])plant(k,p,B,1.653);
 quickService(k);
 k.zone='commons';
 k.spawn('中心餐厅档口',[-223.89,47.091],B,[-214.334,41.318],1.946);
 k.spawn('中心餐厅用餐区',[-224.759,53.598],B,[-235.918,51.628],1.481);
}
function services(k){
 steps(k,[-202.276,27.151],[-202.276,41.817],2.649,B,5-B,{count:30,glass:true,stone:0xe0d9cb});
 for(const [i,a]of diningOpening.entries()){
  if(i===2)continue;
  rail(k,a,diningOpening[(i+1)%4],5,{glass:true});
 }
 overhead(k,[-202.273,26.727],3.41,PI,'2F   学生事务大厅',2.051,.277,.877);
 ceiling(k,restaurant,[],9.61,{pitch:2.354,drop:.176});
 carpetArea(k,restaurant,5,0xb9b4aa,[diningOpening]);
 const y=5,desks=['学生事务','教务','研究生服务','校园卡','学籍与证明','校园服务'];
 partition(k,[-245.606,26.481],[-205.694,26.481],5,4.299,0xd8c7b4);
 notice(k,[-236.8,26.604],[-228.674,26.604],7.612,'学生事务大厅    Student Services',{h:.869,txt:'#fff2d1',bg:'#295c58'});
 for(let j=0;j<6;j++){
  const p=[-239.608+j*4.459,30.556];
  k.box(p,y+.433,4.246,.862,1.09,0xb59473,'wood',0,false,true);
  k.box(p,y+.905,4.361,.111,1.206,0xe6dfd0,'desk');
  k.box([p[0],p[1]+.556],y+.374,3.993,.486,.054,0xcee2db,'read');
  for(const dx of [-.918,.918]){
   monitor(k,[p[0]+dx,p[1]-.051],y+.959,PI,true);
   chair(k,[p[0]+dx,p[1]+.951],y,0,{label:'在事务窗口坐下'});
  }
  overhead(k,p,y+2.869,0,(j+1)+'  '+desks[j],2.211,.421,1.153);
  k.light(p,y+3.046,13,8);
 }
 // Eight kiosks, including the campus-card machine named in the public guide.
 for(let j=0;j<8;j++){
  const x=-233.227+j*1.124,z=40.913;
  k.box([x,z],y+.892,.753,1.786,.693,0xe2e5e4,'read',0,false,true);
  k.box([x,z-.355],y+1.381,.622,.523,.038,0x274340,'alum');
  k.box([x,z-.378],y+1.381,.558,.456,.033,0x8dbfb8,'read');
  k.box([x,z-.489],y+1.009,.682,.116,.427,0xb3bdb9,'alum');
  k.box([x,z-.363],y+.746,.32,.071,.052,0x313d38,'read');
  notice(k,[x+.315,z-.391],[x-.315,z-.391],y+1.782,'0'+(j+1),{h:.153,bg:'#27554e',txt:'#ecf5dd'});
 }
 overhead(k,[-229.34,40.987],7.965,PI,'自助服务  Self-Service',3.442,.398,1.124);
 for(const x of [-240.64,-231.928,-219.947,-210.644]){
  for(let row=0;row<3;row++){
   for(let j=0;j<6;j++)chair(k,[x+(j-2.5)*.714,34.947+row*1.357],5,0,{col:row%2===0?0x749595:0xb9ac96,label:'在等候区休息'});
  }
 }
 for(let j=0;j<5;j++){
  const x=-243.192+j*7.47;
  const u=[x,45.61],v=[x+7.47,45.61];
  curtain(k,u,v,5,4.321,{doors:{t:.23,width:1.603,fixed:true},pitch:1.496,framing:0x545857});
  if(j<4)partition(k,v,[v[0],j===0?52.601:56.192],5,4.2);
  table(k,[x+3.88,49.18],5,PI/2,3,{lamps:false,width:3.211,chairColor:0x788383,label:'在休息区坐下'});
 }
 for(const p of [[-245.22,36.082],[-235.82,42.557],[-224.1,32.602],[-217.611,42.729],[-206.44,35.917]])plant(k,p,5,1.82);
 k.spawn('二层学生事务大厅',[-244.816,33.421],5,[-226.754,30.634],6.782);
}
function west(k){
 const poly=lower.west;
 const north=[[-277.639,18.718],...poly.slice(1,7),[-261.79,20.902],[-274.698,20.902],[-274.698,18.718]];
 ceiling(k,north,[],4.68,{pitch:2.58,base:0xd1cdbf,pierce:cutsW});
 // The southern end of this bay is the public museum, not more cafe seats.
 for(let j=0;j<4;j++){
  stall(k,C(15.573,-9.794+3.812*j),core(k).a-PI/2,j,3.756,['茶饮','手工面食','西式套餐','地方小吃'][j]);
 }
 for(const p of [[-275.284,12.356],[-272.44,12.296],[-272.719,18.954],[-268.195,18.821],[-264.244,12.191],[-264.06,15.293]]){
  table(k,p,B,0,2,{depth:.783,width:1.59,lamps:false,props:.068,chairColor:diningColors,label:'临窗用餐'});
  if(k.rand()<.367)tray(k,p,B+.758,.069);
 }
 for(let i=0;i<5;i++){
  const p=[-268.067+i*2.075,12.56-i*4.407];
  if(contains(poly,p))coffee(k,p,B,.573,.722,0xcdad84);
 }
 for(let i=0;i<3;i++){
  const q=[-261.314+i*3.128,-13.673+i*1.449];
  table(k,q,B,1.113,4,{width:4.034,depth:.978,lamps:false,chairColor:diningColors,label:'在餐桌旁坐下'});
 }
 partition(k,C(-.342,10.123),C(-.342,1.958),B,4.287,0xddccac);
 for(const p of [[-276.729,18.237],[-263.909,18.789],[-268.934,15.758],[-261.639,-3.538]])plant(k,p,B,1.726);
 for(const p of [[-272.241,12.467],[-268.631,17.514],[-257.76,-8.344]])k.light(p,3.244,18,12);
 k.spawn('南科大中心西侧用餐区',[-271.209,19.678],B,[-272.024,11.702],1.324);
}
export function commons(k){
 k.zone='commons';dining(k);services(k);west(k);k.oldForum=k.seating.length;k.zone='shell';
}
