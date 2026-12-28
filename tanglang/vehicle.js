// Shenzhen Line 5. The stations share an A-type six-car formation with a
// 4.56 m door pitch. Cab fronts follow the 05A2106 series photographs.
import * as T from 'three';
import {PI,clamp,mix} from '../center/kit.js';
import {texture} from '../gym/frame.js';
import {Panels,finish,setInstances,draw,shade} from './mesh.js';
import {carDoors,centres,doors,lines,onTrack,baseY} from './line.js';
const shell=0xe5e1d7,lip=0xa7aaab,black=0x1c2327,rim=0x343d41,metal=0xa0a6aa,
      ivory=0xedeae1,purple=0x884378,strap=0xa75694,navy=0x264153,emerald=0x096550;
const UV=[[0,0],[1,0],[1,1],[0,1]];
function paintAtlas(east){
 return texture(2048,1024,(g,w,h)=>{
  const rect=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x,y,W,H);};
  function label(x,y,c,sz,str,right=false){
   g.fillStyle=c;g.font='bold '+sz+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';
   g.textAlign=right?'right':'left';g.fillText(str,x,y);
  }
  rect(0,0,w,h,'#f0efe8');rect(0,0,w,10,'#933977');
  const stops=['赤 湾','前海湾','西 丽','大学城','塘 朗','长岭陂','深圳北站','五 和','布 吉','太 安','黄贝岭','大剧院'];
  const stations=east?stops:stops.reverse();
  rect(79,158,w-158,11,'#88396f');
  for(let j=0;j<stations.length;j++){
   const x=79+(w-158)*j/(stations.length-1),col=['塘 朗','长岭陂'].includes(stations[j])?'#b42f59':'#343743';
   label(x-53,137,col,35,stations[j]);
   g.fillStyle=col;g.beginPath();g.arc(x,164,16,0,2*PI);g.fill();
   g.fillStyle='#f5f4eb';g.beginPath();g.arc(x,164,8,0,2*PI);g.fill();
  }
  label(46,74,'#783568',48,'5 号线  LINE 5');label(w-60,74,'#253139',40,east?'往大剧院   To Grand Theater    →':'往赤湾   To Chiwan    →',true);
  label(56,235,'#464942',28,'主要车站  /  Selected stations');label(w-60,236,'#266247',32,'请先下后上    Please let passengers exit first',true);
  rect(0,256,w,256,'#1c252a');rect(14,270,w-28,228,'#13181d');
  label(58,402,'#efb565',88,'5');label(248,407,'#f6b458',71,east?'开往   大剧院':'开往   赤湾');
  label(1982,411,'#f6b458',59,east?'TO GRAND THEATER':'TO CHIWAN',true);
  for(let j=0;j<4;j++){
   const x=j*512,c=['#a7dfd2','#b9c6ee','#f4dea5','#bdd4ee'][j];
   rect(x,512,512,512,c);
   for(let l=0;l<6;l++){
    g.beginPath();g.fillStyle=['#004a61','#835d98','#843f2a','#134376'][j];g.globalAlpha=.15+l*.067;
    g.moveTo(x,1024);for(let i=0;i<=32;i++)g.lineTo(x+i*16,730+l*51+29*Math.sin(i*.18+j-l));g.lineTo(x+512,1024);g.closePath();g.fill();
   }
   g.globalAlpha=1;
   label(x+36,614,'#193740',55,['观水  ·  阅湖','灯火  ·  城市','寻迹  ·  大沙河','远山  ·  塘朗'][j]);
   label(x+34,667,'#234349',30,'SHENZHEN    /    '+['YUEHU','CITY LIGHTS','DASHA RIVER','TANGLANG'][j]);
   g.fillStyle='#f5efe2';g.beginPath();g.arc(x+377,767,48,0,2*PI);g.fill();
  }
 },true,6);
}
function uv(x,y,w,h){
 const a=x/2048,b=(x+w)/2048,c=1-y/1024,d=1-(y+h)/1024;
 return [[a,d],[b,d],[b,c],[a,c]];
}
// Body panels around a true window opening. The near side and the interior
// have separate returns so looking out through the glass shows the reveal.
function sideBay(b,g,x0,x1,s){
 const z=s*1.528,Z=s*1.457,x=(x0+x1)*.5,W=x1-x0;
 const pane=W>1.61;
 for(let side of [z,Z]){
  const outer=side===z,c=outer?shell:ivory,e=outer?0:.24;
  b.rect(x0,1.108,side,x1,1.628,side,c,e);
  b.rect(x0,1.628,side,x1,1.818,side,outer?purple:ivory,e);
  b.rect(x0,1.818,side,x1,1.934,side,c,e);
  b.rect(x0,2.947,side,x1,3.277,side,c,e);
  if(!pane)b.rect(x0,1.934,side,x1,2.947,side,c,e);
  else{
   const u=x-Math.min(1.13,W*.394),v=x+(x-u);
   b.rect(x0,1.934,side,u,2.947,side,c,e);
   b.rect(v,1.934,side,x1,2.947,side,c,e);
  }
 }
 if(!pane)return;
 const u=x-Math.min(1.13,W*.394),v=2*x-u;
 for(const px of [u,v]){
  b.rect(px,1.934,z,px,2.947,Z,black);
  b.box(px,2.441,s*1.492,.047,1.044,.086,rim);
 }
 for(const y of [1.945,2.934])b.box(x,y,s*1.492,v-u,.047,.086,black);
 g.rect(u,1.952,s*1.497,v,2.927,s*1.497,0x87a8ad);
}
function body(cab){
 const b=new Panels(),g=new Panels(),start=cab?-11.79:-10.94,end=cab?9.508:10.94;
 const sideDoors=cab?carDoors(5):carDoors(2);
 for(let sign of [-1,1]){
  let left=start;
  for(const door of sideDoors){
   sideBay(b,g,left,door-.713,sign);left=door+.713;
   b.box(door,3.2,sign*1.49,1.431,.157,.083,shell);
   for(const x of [door-.719,door+.719])b.box(x,2.147,sign*1.492,.035,2.048,.086,rim,.045);
   b.box(door,1.114,sign*1.431,1.478,.034,.19,metal);
   b.box(door,1.133,sign*1.353,1.42,.006,.043,0xd9aa35,.15);
  }
  if(end-left>.008)sideBay(b,g,left,end,sign);
  b.profile(start,end,[[.667,1.311*sign,lip],[.801,sign*1.475],[1.112,sign*1.527],[1.112,sign*1.439]],shell);
  b.profile(start,end,[[3.265,1.53*sign],[3.499,1.484*sign],[3.628,1.315*sign,lip],[3.675,1.092*sign,0x8c9293],[3.675,0]],shell);
  // Interior overhead ventilation, diffused lighting, toe rails and plate.
  b.profile(start,end,[[3.267,1.454*sign],[3.319,1.185*sign],[3.327,.983*sign],[3.34,.689*sign],[3.344,0]],ivory,.29);
  b.floor(start,3.309,sign*.861,end,sign*.684,0xfff9ed,1.74);
  b.floor(start,3.319,sign*.618,end,sign*.565,0x47535b,.081);
  b.floor(start,3.312,sign*.639,end,sign*.628,lip,.17);
  b.box((start+end)*.5,.929,sign*1.282,end-start,.075,.074,0x525c63);
 }
 b.floor(start,1.12,-1.499,end,1.499,0x70818b,.171);
 for(let d of [-1,1]){
  for(let i=0;i<5;i++)b.floor(start,3.313,d*(.519+i*.022),end,d*(.528+i*.022),0x626c6f,.119);
  b.floor(start,3.311,d*.969,end,d*1.006,0x6d7679,.15);
  b.floor(start,3.329,d*.457,end,d*.481,0x83918e,.194);
  b.floor(start,1.123,d*.972,end,d*.991,0x43565d,.148);
 }
 for(let i=-4;i<=4;i++){
  const x=i*2.273;
  b.floor(x-.008,3.315,-.486,x+.008,.486,0x87969a,.211);
  if(i%2===1||i%2===-1){
   b.floor(x-.376,3.316,-.21,x+.376,.21,0x818b8d,.116);
   for(let j=-6;j<=6;j++)b.floor(x-.33,3.311,j*.027-.008,x+.33,j*.027+.008,0xb9c2bf,.19);
  }
 }
 b.floor(end,.722,-1.329,start,1.329,0x4e5758);
 for(const x of cab?[start]:[start,end]){
  for(const s of [-1,1])b.rect(x,1.104,s*.735,x,3.328,s*1.464,ivory,.21);
  b.rect(x,3.095,-.75,x,3.34,.75,ivory,.21);
 }
 if(cab)cabEnd(b,g);
 return {body:b.build(),glass:g.build()};
}
function cabEnd(b,g){
 // Rounded scarf of the leading coach. The black mask, blades, emergency
 // gangway door and lights have slightly different wrap around the corners.
 const profiles=[
  [.696,1.222,11.525,.185],[.798,1.395,11.65,.164],[1.097,1.5,11.727,.178],
  [1.388,1.518,11.776,.235],[2.003,1.493,11.78,.278],[2.953,1.375,11.653,.34],
  [3.37,1.316,11.541,.40],[3.565,1.207,11.352,.392],[3.639,1.064,11.20,.381]
 ];
 const F=(idx,v,off=0)=>{const [y,w,x,c]=profiles[idx];return [x-c*v*v+off,y,w*v];};
 for(let j=1;j<profiles.length;j++){
  for(let i=-6;i<6;i++){
   if(j<=2&&i>=-3&&i<3)continue;
   let color=j>4?black:shell;
   if(j===3&&i>=-3&&i<3)color=0xd3d2cc;
   const v=i/6,V=(i+1)/6;
   b.face([F(j-1,v),F(j-1,V),F(j,V),F(j,v)],color);
  }
  for(const s of [-1,1]){
   const x=F(j-1,s),y=F(j,s),u=[9.498,x[1],1.525*s],v=[9.498,y[1],1.525*s];
   if(j<3){u[2]=s*1.34;v[2]=s*1.45;}
   b.face([u,x,y,v],j>=8?lip:shell);
  }
 }
 b.floor(9.457,3.665,-1.116,11.1,1.11,lip);
 b.rect(9.485,1.099,-1.51,9.485,3.334,1.51,ivory,.24);
 b.box(9.439,2.112,.08,.055,1.976,.863,rim);
 b.rect(9.404,1.16,-.312,9.404,3.077,.478,0xcdd4d2,.2);
 b.rect(9.399,2.188,-.261,9.399,2.9,.413,navy,.08);
 for(const s of [-1,1]){
  b.quad(10.251,2.376,1.52*s,1.143,1.031,black);
  b.quad(10.31,2.385,1.529*s,.911,.892,0x38494f);
  b.face([[9.501,1.63,1.534*s],[10.892,1.934,1.522*s],[9.502,1.818,1.535*s]],purple);
  b.bar([9.695,1.359,1.566*s],[9.695,2.969,1.566*s],.018,metal);
  b.box(10.229,.862,s*1.37,1.327,.32,.118,rim);
  for(let j=0;j<6;j++)b.box(10.222,.741+j*.047,s*1.435,1.32,.01,.02,lip);
  // Windshields and recessed lamp bezels.
  const visor=(v,y,d=0)=>[11.827-(y-2.022)*.134-.133*v*v+d,y,v*s];
  b.face([visor(.465,2.038),visor(1.224,2.139),visor(1.125,3.092),visor(.45,3.101)],0x25363c,.18);
  b.face([visor(.491,2.123,.005),visor(1.18,2.223,.005),visor(1.101,3.031,.005),visor(.488,3.031,.005)],0x374e54,.14);
  if(s<0){b.bar(visor(.837,2.053,.046),visor(1.125,2.684,.046),.019,black);b.bar(visor(1.139,2.293,.059),visor(.972,2.927,.059),.014,black);}
  const beam=(v,y,o=0)=>[11.829-.139*v*v+o,y,v*s];
  b.face([beam(.71,1.446),beam(1.228,1.472),beam(1.204,1.803),beam(.703,1.695)],0x626a68);
  b.face([beam(.734,1.482,.018),beam(1.19,1.506,.018),beam(1.188,1.752,.018),beam(.734,1.67,.018)],0x999d97);
  b.bar(beam(1.058,1.612,.013),beam(1.058,1.612,.034),.085,rim,12,.06,true);
  b.box(11.553,1.053,s*1.027,.152,.253,.264,rim);
  for(let j=0;j<4;j++)b.box(11.641,.956+j*.061,s*1.031,.018,.011,.276,metal);
 }
 b.face([[11.917,1.223,-.425],[11.917,1.223,.425],[11.654,3.349,.4],[11.654,3.349,-.4]],rim);
 b.face([[11.927,1.254,-.393],[11.927,1.254,.393],[11.833,2.029,.384],[11.833,2.029,-.384]],shell);
 b.face([[11.856,2.048,-.338],[11.856,2.048,.338],[11.712,3.123,.329],[11.712,3.123,-.329]],0x26383f,.128);
 // Geometric metro symbol, twin green tracks through a junction.
 for(let s of [-1,1])for(let v of [-1,1]){
  b.bar([11.892,1.82,.046*s],[11.892,1.607,.046*s],.013,emerald);
  b.bar([11.891,1.713,.01*s],[11.892,1.714+.045*v,.096*s],.013,emerald);
  b.bar([11.896,1.714+.045*v,.096*s],[11.896,1.714+.108*v,.112*s],.014,emerald);
 }
 b.box(11.591,.786,0,.274,.507,1.146,0x25292b);
 b.bar([11.663,.733,0],[12.156,.733,0],.107,black,10,0,true);
 b.box(12.13,.724,0,.196,.26,.41,0x505353);
 b.bar([12.217,.735,.062],[12.262,.735,.062],.094,black,12,0,true);
}
function headLights(leading){
 const b=new Panels();
 for(const d of [-1,1]){
  const c=leading?0xfff2d3:0xff4329;
  b.bar([11.728,1.598,d*.848],[11.784,1.598,d*.848],.071,c,16,leading?3.14:1.182,true);
  b.box(11.52,3.205,d*.84,.081,.039,.178,c,.911);
 }
 return b.build();
}
function farCar(){
 const q=new Panels();
 q.box(0,2.147,0,22.32,2.927,3.012,shell,.024);
 for(let d of [-1,1]){
  q.quad(0,2.442,1.512*d,21.67,1.046,0x304349,-.34);
  q.quad(0,1.712,1.519*d,21.96,.199,purple,.044);
  q.rect(d*11.166,2.077,-1.376,d*11.166,3.35,1.376,black);
  q.box(0,.639,d*.665,22.63,.742,.744,rim);
 }
 q.box(0,3.66,0,16.851,.27,1.731,0x898d87);
 return q.build();
}
function gangway(){
 const q=new Panels();
 q.box(0,1.089,0,1.661,.055,1.633,0x54606a,.21);
 q.box(0,3.115,0,1.393,.086,1.79,rim);
 for(let s of [-1,1]){
  q.box(0,2.136,s*.834,1.491,2.164,.218,0x41474a,.146);
  for(let j=0;j<9;j++)q.box((j-4)*.112,2.132,s*.831,.061,2.156,.29,0x282e31,.167);
 }
 return q.build();
}
function pantograph(){
 const q=new Panels();
 q.box(0,3.711,0,2.191,.066,1.13,rim);
 for(const d of [-1,1]){
  const rod=(x,y,z,X,Y,Z,r)=>q.bar([x,y,d*z],[X,Y,d*Z],r,rim);
  rod(.761,3.775,.46,-.612,4.279,.34,.056);
  rod(-.612,4.279,.34,.426,4.661,.31,.036);
  rod(.466,3.775,.44,-.792,4.271,.329,.018);
  rod(-.783,4.279,.325,.256,4.663,.325,.02);
  rod(.379,4.697,.65,.372,4.536,.928,.025);
  rod(.379,4.697,0,.379,4.697,.661,.024);
  q.box(-.783,3.8,d*.431,.194,.146,.174,0x7f6b52);
 }
 return q.build();
}
function underbody(){
 const b=new Panels();
 for(let d of [-1,1]){
  for(let x of [-6.43,-1.75,2.72,6.28]){
   b.box(x,3.737,0,3.45,.16,1.708,0x96999a);
   b.box(x,3.814,d*.5,2.519,.023,.458,0x52585a);
   for(let i=0;i<8;i++)b.box(x+(i-3.5)*.278,3.829,d*.501,.063,.013,.458,0xadb0af);
   b.box(x,.62,d*.818,3.191,.54,.652,rim);
  }
  b.bar([-9.44,.692,1.231*d],[9.44,.692,1.231*d],.05,0x3c403f);
 }
 return b.build();
}
function bogie(){
 const b=new Panels();b.box(0,.547,0,2.88,.238,1.471,rim);
 for(let sign of [-1,1]){
  b.box(0,.508,.94*sign,2.871,.272,.153,0x242d31);
  b.bar([0,.545,.97*sign],[0,.733,.97*sign],.318,black,12,0,true);
  for(let x of [-1.25,1.25]){
   b.bar([x,.421,0],[x,.421,.985*sign],.084,rim,10,0,true);
   b.bar([x,.421,.646*sign],[x,.421,.807*sign],.42,0x414449,14,0,true);
   b.bar([x,.421,.896*sign],[x,.421,1.095*sign],.132,0x595e5d,8,.032,true);
   b.box(x,.581,.99*sign,.602,.114,.149,0x393b40);
  }
 }
 return b.build();
}
function doorLeaf(){
 const p=new Panels(),g=new Panels();
 // Origin on the joint, +x toward the frame. Sliding leaves are reflected
 // about the joint, on both sides of the car.
 for(let z of [-.017,.017]){
  const e=z<0?.23:.02;
  p.rect(0,1.125,z,.722,1.627,z,ivory,e);
  p.rect(0,1.627,z,.722,1.818,z,z>0?purple:ivory,e);
  p.rect(0,1.818,z,.722,1.927,z,ivory,e);
  p.rect(0,1.927,z,.101,2.942,z,ivory,e);
  p.rect(.619,1.927,z,.722,2.942,z,ivory,e);
  p.rect(0,2.942,z,.722,3.184,z,ivory,e);
  p.rect(.042,1.123,z*1.1,.701,1.171,z*1.1,0x545658,e);
 }
 p.box(.014,2.139,0,.028,2.04,.045,rim,.12);
 p.box(.703,2.139,0,.031,2.04,.036,lip,.131);
 for(let x of [.101,.619])p.box(x,2.43,0,.033,1.031,.052,rim,.13);
 for(let y of [1.928,2.944])p.box(.36,y,0,.557,.031,.049,rim,.13);
 p.box(.623,2.062,.002,.051,.146,.061,0xe5a628,.16);
 g.rect(.111,1.931,.001,.613,2.938,.001,0x85a2a5);
 return {shell:p.build(),glass:g.build()};
}
function cabin(){
 const b=new Panels();
 // The polished bench is folded from a single stainless steel sheet. Separate
 // seats have a shallow depression in the front lip and a raised perimeter.
 for(let s of [-1,1]){
  b.box(0,1.378,1.257*s,2.822,.426,.391,0x82898b,.147);
  b.profile(-1.426,1.426,[[1.382,.972*s],[1.543,.966*s],[1.593,1.035*s],[1.561,1.391*s],[1.618,1.411*s],[1.923,1.447*s]],0xbcc5ca,.18);
  for(let i=-2;i<=2;i++){
   b.bar([i*.467,1.557,1.047*s],[i*.467,1.581,1.355*s],.006,0x929d9e,5,.092);
  }
  for(let d of [-1,1]){
   const x=d*1.428;
   b.box(x,1.593,1.241*s,.032,.724,.43,0xb8bdbd,.24);
   b.bar([x,1.131,.934*s],[x,1.867,.938*s],.024,metal,8,.11);
   b.bar([x,1.867,.938*s],[x,1.934,1.021*s],.024,metal,8,.11);
   b.bar([x,1.934,1.021*s],[x,1.934,1.452*s],.024,metal,8,.11);
  }
  // Ceiling grab rail; the straps are separately instanced and sway.
  b.bar([-2.292,2.996,.828*s],[2.292,2.996,.828*s],.021,metal,7,.21);
  b.bar([0,1.126,s*.852],[0,3.31,s*.824],.022,metal,9,.18);
  b.bar([0,1.125,s*.852],[0,1.185,s*.851],.046,lip,9,.239,true);
  b.bar([0,3.21,s*.827],[0,3.314,s*.824],.037,lip,9,.273,true);
  b.box(0,1.467,1.217*s,2.897,.038,.447,0x586364,.138);
  b.bar([-1.398,2.981,.826*s],[-1.39,3.318,.815*s],.02,metal,7,.2);
  b.bar([1.396,2.981,.826*s],[1.39,3.31,.815*s],.02,metal,7,.2);
 }
 return b.build();
}
function grips(){
 const b=new Panels();
 for(const u of [-1.1,-.718,-.337,.337,.718,1.1]){
  for(const s of [-1,1]){
   const z=.827*s;
   b.box(u,.027,z,.056,.06,.058,0xc6caca,.291);
   b.box(u,-.045,z,.033,.136,.018,strap,.24);
   const pts=[[0,-.089],[-.054,-.127],[-.09,-.202],[-.073,-.229],[.067,-.229],[.09,-.202],[.054,-.127],[0,-.089]];
   for(let j=1;j<pts.length;j++){
    const [x,y]=pts[j-1],[X,Y]=pts[j];
    b.bar([u+x,y,z],[u+X,Y,z],.0131,strap,5,.271);
   }
  }
 }
 return b.build();
}
function passengerMap(){
 const b=new Panels();
 for(let s of [-1,1]){
  b.rect(.953*s,3.003,1.449*s,-.953*s,3.233,1.449*s,0xffffff,.54,uv(0,0,2048,256));
  for(let i=0;i<4;i++){
   const x=-1.17+.776*i;
   b.rect(x+.134*s,3.018,.825*s,x-.134*s,3.253,.825*s,0xeeeeee,.354,uv(i*512,512,512,512));
  }
 }
 return b.build();
}
function notice(){
 const b=new Panels();
 b.rect(-.89,2.98,0,.89,3.197,0,0xffffff,.82,uv(0,256,2048,256));
 return b.build();
}
function numberSheet(){
 return texture(1024,256,(g,w,h)=>{
  g.fillStyle='#e5e1d7';g.fillRect(0,0,w,h);
  g.fillStyle='#292625';g.font='bold 158px sans-serif';g.textAlign='center';
  g.fillText('5471',250,185);g.fillText('5476',767,185);
 });
}
function numberPlate(isWest){
 const b=new Panels();
 const u=uv(isWest?512:0,0,512,256);
 b.face([[11.611,.782,1.219],[11.67,.782,.798],[11.68,.98,.798],[11.611,.98,1.219]],0xffffff,.058,u);
 return b.build();
}
// The car's front and rear pivots follow the rails independently. A single
// tangent at the coach centre would cut through a sharp curve at both ends.
const vx=new T.Vector3(),vy=new T.Vector3(),vz=new T.Vector3(),cen=new T.Vector3(),high=new T.Vector3(0,1,0);
export function pose(li,s,out=new T.Matrix4(),span=15.7){
 const a=li.at(s-span*.5),b=li.at(s+span*.5);
 vx.set(b.x-a.x,b.y-a.y,b.z-a.z).normalize();vz.crossVectors(vx,high).normalize();vy.crossVectors(vz,vx);
 out.makeBasis(vx,vy,vz);
 return out.setPosition((a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5);
}
export function makeFleet(k){
 const root=new T.Group();root.name='深圳地铁 5 号线 · 车辆';k.group.add(root);
 const painted=finish(k,{roughness:.427,metalness:.222}),
       clear=finish(k,{transparent:true,depthWrite:false,roughness:.124,metalness:.395,opacity:.29,forceSinglePass:true,envMapIntensity:.74}),
       plate=finish(k,{map:numberSheet(),roughness:.44,metalness:.096}),
       brushed=finish(k,{roughness:.282,metalness:.732,envMapIntensity:.98});
 const instances=[];
 const bodies=[0,1].map((d)=>centres.map((x,j)=>{
  const pivot=new T.Object3D();pivot.position.set(-200,-210,0);root.add(pivot);
  const o={pivot,size:[j===0||j===5?23.591:21.875,3.193,3.043],offset:[0,2.178,0],active:false,near:false};
  k.kinematics.push(o);
  return o;
 }));
 const point=new T.Vector3(),zero={x:0,y:0,z:0};
 function moveCollider(o,d,matrix){
  if(!o.body)return;
  if(d>145){
   if(o.near){o.near=false;o.active=false;o.body.setEnabled(false);}
   return;
  }
  const g=o.pivot,first=!o.near||g.position.distanceToSquared(point.setFromMatrixPosition(matrix))>64;
  matrix.decompose(g.position,g.quaternion,g.scale);o.active=true;o.near=true;
  if(first){
   point.fromArray(o.offset).applyMatrix4(matrix);point.y+=baseY;
   o.body.setTranslation(point,true);o.body.setRotation(g.quaternion,true);o.body.setEnabled(true);
  }
 }
 function group(name,g,c,m=painted,shadow=false){
  const q=setInstances(root,'地铁 · '+name,g,m,c,shadow);instances.push(q);return q;
 }
 const carriage=body(false),trailer=body(true),leaf=doorLeaf();
 const middle=group('中间车',carriage.body,8,painted,true),heads=group('头车',trailer.body,4,painted,true);
 const middleWindows=group('侧窗',carriage.glass,8,clear),headWindows=group('头车窗',trailer.glass,4,clear);
 const far=group('列车远景',farCar(),12,painted,true),light=group('前照灯',headLights(true),2),tail=group('尾灯',headLights(false),2);
 const plates=[group('5476',numberPlate(true),2,plate),group('5471',numberPlate(false),2,plate)];
 const gang=group('风挡',gangway(),10),pant=group('受电弓',pantograph(),4),chassis=group('设备',underbody(),12),trucks=group('转向架',bogie(),24);
 const leafs=group('客室门',leaf.shell,240),leafGlass=group('门玻璃',leaf.glass,240,clear);
 const seats=group('不锈钢座椅',cabin(),48,brushed),straps=group('拉环',grips(),48);
 const maps=passengerMap(),sign=notice();
 const cards=[true,false].map((east,i)=>{
  const m=finish(k,{map:paintAtlas(east),roughness:.48,metalness:.035});
  return {id:group('线路 '+i,maps,60,m),notice:group('方向 '+i,sign,4,m)};
 });
 const a=new T.Matrix4(),sm=new T.Matrix4(),m=new T.Matrix4(),tmp=new T.Matrix4(),flip=new T.Matrix4().makeRotationY(PI),r=new T.Matrix4();
 function add(mesh,matrix){mesh.setMatrixAt(mesh.count++,matrix);}
 function rel(x,y=0,z=0,orientation=0){
  tmp.makeTranslation(x,y,z);if(orientation)tmp.multiply(flip);
  return sm.multiplyMatrices(m,tmp);
 }
 // Locations of the two parallel formations in the current frame.
 const trainM=[0,1].map(()=>centres.map(()=>new T.Matrix4()));
 function update(states,eye){
  for(const b of instances)b.count=0;
  for(let dir=0;dir<2;dir++){
   const v=states[dir],li=lines[dir],base=v.pos;
   const signed=dir?-1:1;
   const lead=li.at(base);
   if(!v.visible||Math.hypot(lead.x-eye.x,lead.z-eye.z)>1830){for(let o of bodies[dir])moveCollider(o,1e6);continue;}
   for(let i=0;i<6;i++){
    const x=centres[i],s=base+x,first=i===0,cab=first||i===5,eta=first?-1:1;
    pose(li,s,m);
    const p=cen.setFromMatrixPosition(m),d=Math.hypot(p.x-eye.x,p.y+baseY-eye.y,p.z-eye.z);
    trainM[dir][i].copy(m);moveCollider(bodies[dir][i],d,m);
    if(d>295){
     add(far,a.copy(m).scale(vx.set(cab?1.066:1,1,1)));
     if(cab)add(signed===eta?light:tail,first?sm.multiplyMatrices(m,flip):m);
     continue;
    }
    const shell=first?sm.multiplyMatrices(m,flip):m;
    add(cab?heads:middle,shell);add(cab?headWindows:middleWindows,shell);
    if(cab){add(signed===eta?light:tail,shell);if(d<66)add(plates[+first],shell);}
    if(i!==5)add(gang,pose(li,base+(i-2)*22.8,a,2.4));
    if(i===1||i===4)add(pant,rel(i===1?-7.77:7.77));
    add(chassis,m);
    if(d<102)for(let j of [-1,1])add(trucks,pose(li,s+j*7.85,a,2.5));
    const localDoors=carDoors(i);
    for(let j=0;j<5;j++){
     const u=localDoors[j],P=base+x+u;
     for(let side of [-1,1]){
      const opening=side===-signed?v.open:0;
      for(let k of [-1,1]){
       a.makeScale(k,1,side);
       a.setPosition(u+k*opening*.727,0,side*(1.497-.057*opening));
       sm.multiplyMatrices(m,a);add(leafs,sm);add(leafGlass,sm);
      }
     }
     if(d<63)add(cards[dir].id,rel(u));
     if(j===4||d>98)continue;
     const bay=u+2.28;
     add(seats,rel(bay));
     if(d<41) {
      r.makeRotationZ(.026*Math.sin(v.now*2.695+bay*.176)+.064*v.acc*signed);
      add(straps,rel(bay,2.992).multiply(r));
     }
    }
    if(cab&&d<47)add(cards[dir].notice,rel(eta*9.384,0,0,!first).multiply(r.makeRotationY(PI/2)));
   }
  }
  for(let b of instances)draw(b);
 }
 return {root,update,trainM};
}
