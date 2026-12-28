import {PI} from '../science/kit.js';
import {admin,oriented} from './frame.js';
import {W,D,Y0,Y1,Y2,Y3,front,entrance,court,eastCourt,offices,well,levels,shaftO} from './officeData.js';
import {mid,group,white,pearl,dark,anod,concrete,cedar,clay,glassBay,shutters,plane,wall,deck,rects,railing,stoneStairs,cutwall,closedDoor,lampArray,textureSheet} from './fabric.js';
import {switchback,shaft,portal} from './corridors.js';
import {tree,tufts,grass,border,lamp,edgeBench,reflectingPool,localLight} from './landscape.js';
import {brickRail} from './oFacade.js';
import {roof,rect} from './roofs.js';
const plaster=0xf1ede5;
function courses(k,art){
 const gaps=[court,eastCourt];
 const atrium=[17.823,35.063,26.273,D+.213];
 // 2Cb lower deck wraps the water, while the entry void and planted atrium continue to the next storey.
 deck(k,[.058,.073,W-.065,D-.003],Y1,[...gaps,well],'marble',0xe7e3da,.476,3.843);
 deck(k,[.056,.034,W-.052,D-.047],Y2,[...gaps,well,offices.west.slot,offices.east.slot,offices.south.slot,atrium,[26.264,35.065,52.361,D+.301]],'marble',0xe8e4d9,.442,3.813);
 deck(k,[.056,.034,W-.052,18.152],Y3,[well,offices.west.slot,offices.east.slot],'marble',0xeae5dd,.396,3.76);
 plane(k,.06,18.152,17.882,29.145,Y3-.475,Y3,0xc6c4b9,'flag',true,3.603);
 k.block('flag',.068,.055,W-.064,18.11,Y0-.297,Y1-.409,0xbcb9b1,true);
 k.block('flag',.06,18.015,17.844,D-.133,Y0-.217,Y1-.409,0xbebeb7,true);
 k.block('flag',17.827,29.128,57.901,D-.127,Y0-.229,Y1-.409,0xc1c0b9,true);
 k.block('flag',58.028,29.128,W-.06,D-.992,Y0-.244,Y1-.413,0xbdbcb6,true);
 for(let [a,b,c,d] of [[.267,18.171,18.135,18.171],[18.153,18.188,18.153,29.158],[58.043,18.137,58.043,29.116],[52.208,18.137,52.208,29.116],[18.151,29.099,18.151,35.037],[17.861,35.03,17.861,46.876],[17.881,35.028,52.328,35.028],[52.51,35.085,52.51,46.876]]){
   if(a===.267||a===18.151)continue;
   brickRail(k,k.axis(a,b,c,d),Y2,true)
 }
 for(let [a,b,c,d] of [[26.23,35.027,26.23,46.97],[17.878,46.87,26.23,46.87]]){
   brickRail(k,k.axis(a,b,c,d),Y1)
 }
 for(let [a,b,c,d] of [[35.424,18.117,43.704,18.117],[17.861,18.219,17.861,29.087],[17.847,29.062,.125,29.062]]){
   brickRail(k,k.axis(a,b,c,d),Y3)
 }
 // Lower colonnade and upper terrace.
 for(let z of [13.055,17.987,29.346,35.241,46.896]){
   for(let x of [9.623,17.949,26.486,35.198,43.921,52.311,58.043,69.812]){
     if(z===13.055&&x>26&&x<52||z===29.346&&x<17.6||z===46.896&&x>29&&x<49)continue;
     const high=z<19?Y3-.18:z>34&&x>25?Y2+3.616:Y2-.14;
     k.box('pier',x,mid(Y1,high),z,.463,high-Y1,.479,0xe6e2da,0,true);
     k.box('trim',x,Y1+.103,z,.49,.209,.508,0x939391)
   }
 }
 for(let x of [52.751,57.603]){
   for(let z of [20.167,26.862]){
     k.box('plaster',x,mid(Y1,Y3-.106),z,.284,Y3-Y1-.106,.312,0xe8e5de,0,true)
   }
 }
 roof(k,rect(52.359,18.143,57.945,29.112),Y3-.241,{tile:'eve',color:0xc7c8bf,th:.284,soffit:0xdeded9});
 k.box('hall',39.312,Y2+3.644,40.462,26.146,.381,12.943,0xd1ccc2);
 for(let x of [27.743,30.481,33.249,35.996,38.788,41.512,44.344,47.106,49.883]){
   k.box('steel',x,Y2+3.423,40.927,.093,.169,11.829,0x837467);
   k.box('glow',x,Y2+3.332,40.899,.057,.051,10.425,0xffeac8)
 }
 for(let z of [36.047,39.66,43.291,46.598])for(let x of [27.683,50.946]){
   k.box('pier',x,mid(Y1,Y2+3.602),z,.361,Y2+3.602-Y1,.378,pearl,0,true)
 }
 // The building's eastern link and western lounge connect the first and second-storey circulation loops.
 for(let [x,z,X,Z] of [[10.212,19.792,16.434,28.031],[25.141,14.353,66.861,17.24],[19.184,30.791,58.764,34.252],[53.266,18.866,57.221,27.921]]){
   lampArray(k,[x,z,X,Z],Y2-.454,Math.max(1,Math.ceil((X-x)/4.23)),Math.max(1,Math.ceil((Z-z)/3.646)),false)
 }
 for(let [x,z] of [[15.941,17.722],[23.332,14.914],[36.237,15.984],[48.413,16.864],[54.772,22.651],[41.635,34.275],[35.922,43.963],[28.862,41.949]]){
   localLight(k,x,Y2-.816,z,10.238,10.443).baked=true;
 }
}
function service(k,f,y,h,holes=[],doors=[]){
 cutwall(k,f,y,h,holes,plaster,.183,'plaster');
 for(let u of doors){
   closedDoor(k,f,u,y,1.06,0xa47657);
   f.box('trim',u+.851,y+1.527,.161,.456,.158,.047,0xb5ada0)
 }
}
function north(k,y,i,doors,art){
 const H=i===0?Y2-Y1-.418:i===1?Y3-Y2-.342:4.188;
 if(i===0){
   // 2Cb conference room has a large glass partition facing the court and two public entrances.
   const south=k.axis(30.041,13.027,49.243,13.027),gaps=[[.394,2.373],[15.143,17.127]];
   let u=0;
   for(let [left,right] of gaps){
     glassBay(k,south,u,left,y,H,{pitch:1.534});
     const top=doors.pair(south,mid(left,right),right-left,'办公楼 101 会议室',false,y);
     glassBay(k,south,left,right,top,y+H-top,{pitch:1.037});
     u=right
   }
   glassBay(k,south,u,south.L,y,H,{pitch:1.102});
   for(let [a,b] of [[30.043,49.233]])for(let x of [a,b])k.box('plaster',x,y+H/2,6.562,.193,H,12.925,plaster,0,true);
   for(let x of [3.238,14.43])art.plate(south,x,y+1.571,.113,.812,.254,'101','会议室',true);
   const west=k.axis(11.845,13.024,26.394,13.024);
   glassBay(k,west,0,2.271,y,H);
   glassBay(k,west,5.232,10.994,y,H);
   glassBay(k,west,13.097,west.L,y,H);
   west.box('steel',3.746,y+3.613,.117,2.931,1.239,.119,0x8f8d80);
   west.box('steel',12.042,y+3.616,.093,2.11,1.246,.116,0x8a887e);
   art.plate(west,3.768,y+3.114,.193,1.862,.349,'电梯    楼梯','LIFT    STAIRS',true,334,96);
   service(k,k.axis(26.481,13.026,30.026,13.026),y,H,[],[2.137]);
   service(k,k.axis(49.181,13.025,W,13.025),y,H,[[3.517,7.594,H]],[1.271,9.526,14.824,17.83]);
   wall(k,[26.386,.161],[26.386,12.967],y,H,.193,pearl);
   wall(k,[57.02,.105],[57.02,13.014],y,H,.196,pearl);
   for(let x of [49.651,52.159])k.box('plaster',x,y+H*.5,3.998,.163,H,7.772,pearl,0,true);
   const westWing=k.axis(9.493,42.098,9.493,.232);
   service(k,westWing,y,H,[],[2.211,8.431,14.574,20.694,28.624,34.111]);
   // Small entrance to the southwest stairs underneath the 201 meeting hall.
   service(k,k.axis(.188,41.792,9.508,41.792),y,H,[],[4.929]);
   wall(k,[18.066,46.892],[18.066,35.242],y,H,.178,plaster);
   const eastWing=k.axis(57.953,29.396,57.953,D-.081);
   service(k,eastWing,y,H,[],[2.593,13.771]);
   wall(k,[58.037,29.381],[70.141,29.381],y,H,.182,plaster);
   return
 }
 const tertiary=i===2;
 const northEnd=tertiary?35.396:W-.143;
 // Central corridor follows the office partition and the paired north-side stairs.
 const z1=7.553,z2=10.744;
 if(tertiary){
   service(k,k.axis(24.943,z1,northEnd,z1),y,H,[],[1.721,7.711]);
   service(k,k.axis(35.412,z2,12.239,z2),y,H,[[11.897,13.776,2.539]],[1.323,5.384,18.931]);
   const f=k.axis(35.412,z2,12.239,z2);
   doors.pair(f,12.836,1.879,'办公楼三层研讨室',true,y);
   art.plate(f,14.375,y+1.618,.13,.832,.277,'研讨室','SEMINAR',true);
   for(let x of [17.821,26.184])k.box('plaster',x,y+H*.5,14.429,.168,H,7.228,pearl,0,true);
   const west=k.axis(35.582,18.08,35.582,.166);
   cutwall(k,west,y,H,[[7.761,10.221,2.741]],pearl,.164);
   doors.pair(west,8.991,2.46,'办公楼三层平台',false,y);
   art.plate(west,11.018,y+1.563,.156,.974,.282,'连廊','TERRACE',true);
   const e=k.axis(43.708,7.741,W-.218,7.741);
   service(k,e,y,3.229,[[8.876,12.421,3.199]],[1.571,5.473,18.711,23.861]);
   wall(k,[43.625,.224],[43.625,7.724],y,3.281,.178,pearl);
   // Southern edge of the roof is open to the planted terrace.
   for(let x of [37.004,41.388])for(let z of [1.861,15.191]){
     border(k,x-.815,z-1.421,x+.779,z+1.311,y,.446,true,0x5f8043)
   }
   for(let x of [46.016,61.371])edgeBench(k,x,16.871,4.063,y,0,0xaf7846);
   edgeBench(k,3.414,27.417,4.86,y,0);
   edgeBench(k,11.718,27.413,4.778,y,0);
   for(let x of [2.661,7.685,13.835]){
     border(k,x-1.517,20.527,x+1.535,22.636,y,.493,true,0x657b4a);
     tree(k,x,21.578,2.671,5,1.195,y+.452,false,false)
   }
   const exit=k.axis(16.953,18.036,.697,18.036);
   // Opening between the rear conference wing and the western roof garden.
   glassBay(k,exit,0,3.166,y,3.694);glassBay(k,exit,5.613,exit.L,y,3.695);
   doors.pair(exit,4.389,2.447,'办公楼露台花园',false,y);
   glassBay(k,exit,3.166,5.613,y+2.72,.979);
   service(k,k.axis(10.331,17.929,10.331,.494),y,H,[],[3.639,8.63,11.42]);
   return
 }
 const n1=k.axis(24.991,z1,52.386,z1);
 service(k,n1,y,H,[[6.556,8.554,2.531]],[1.219,4.483,22.333,25.913]);
 doors.pair(n1,7.555,1.998,'办公楼 209 会议室',true,y,-1);
 art.plate(n1,9.226,y+1.628,.134,.825,.273,'209','会议室',true);
 for(let x of [30.712,44.241])k.box('plaster',x,y+H*.5,3.845,.173,H,7.269,pearl,0,true);
 service(k,k.axis(56.214,z1,northEnd,z1),y,H,[],[1.547,5.859,10.195]);
 service(k,k.axis(northEnd,z2,13.974,z2),y,H,[[12.041,17.637,H]],[1.981,6.32,10.518,20.111,24.331,28.221,32.442,36.612,40.722,45.119,50.255,53.56]);
 wall(k,[52.292,z2],[52.292,17.953],y,H,.185,pearl);
 wall(k,[57.997,z2],[57.997,17.953],y,H,.185,pearl);
 const west=k.axis(8.652,28.873,8.652,.397);
 service(k,west,y,H,[],[3.038,8.175,13.548,19.364,26.212]);
 const f1=k.axis(18.12,18.023,52.225,18.023);
 glassBay(k,f1,0,f1.L,y,H,{base:.919,pitch:1.323,glazing:'glass'});
 const f2=k.axis(58.132,18.023,W-.132,18.023);
 glassBay(k,f2,0,f2.L,y,H,{base:.908,pitch:1.384,glazing:'glass'});
 // The southwest room has a side gallery and a pair of doors.
 const g=k.axis(13.945,41.519,13.945,29.131);
 service(k,g,y,5.423,[[.396,2.314,2.54],[9.842,11.767,2.54]]);
 for(let x of [1.355,10.805]){
   doors.pair(g,x,1.922,'办公楼 201 会议室',true,y);
   art.plate(g,x<6?x+1.514:x-1.542,y+1.603,.138,.838,.272,'201','会议室',true)
 }
 for(let z of [29.205,41.531])wall(k,[.063,z],[13.974,z],y,5.418,.196,pearl);
 service(k,k.axis(58.071,29.338,58.071,46.935),y,3.566,[],[1.664,6.776,12.429]);
}
function trims(k,i,y){
 const h=i===0?4.092:i===1?3.751:3.732;
 const shapes=i===0?[[9.677,13.184,69.88,17.991],[10.302,3.883,26.223,12.856],[50.04,8.115,56.698,12.717]]:
  i===1?[[8.952,7.624,69.818,10.644],[9.252,3.861,24.874,7.575],[9.121,11.538,13.817,18.232],[52.565,10.901,57.78,18.069]]:
  [[10.531,7.62,35.423,10.654],[11.009,3.779,24.808,7.582],[10.547,10.881,17.657,17.881]];
 for(let [x,z,X,Z] of shapes){
   k.box('hall',mid(x,X),y+h+.069,mid(z,Z),X-x,.139,Z-z,0xf1eee7);
   for(let h0 of [z+.307,Z-.278])k.box('trim',mid(x,X),y+h-.018,h0,X-x,.031,.033,0xaca695);
   lampArray(k,[x+.316,z+.163,X-.359,Z-.16],y+h-.014,Math.ceil((X-x)/3.41),Math.ceil((Z-z)/3.307),false)
 }
 if(i===1){
   for(let [x,z,X,Z] of [[10.016,18.376,17.33,28.748],[14.286,29.672,17.59,41.162],[17.997,29.505,51.896,34.387],[52.612,18.537,57.447,29.007]]){
     k.box('hall',mid(x,X),y+3.886,mid(z,Z),X-x,.163,Z-z,0xf1eee7);
     lampArray(k,[x+.158,z+.143,X-.159,Z-.16],y+3.791,Math.ceil((X-x)/3.712),Math.ceil((Z-z)/3.504),false)
   }
 }
}
export function spine(k,art,doors){
 courses(k,art);
 for(let [i,y] of levels.entries())north(k,y,i,doors,art);
 for(let s of Object.values(offices)){
   const g=oriented(k.root,s.f),options=s.a;
   group(g,s.f.label+' · 楼梯',[options.x,options.z-6.8,options.x+3.823,options.z+6.717],Y1,levels[s.n-1]+3.77,18,()=>{
     switchback(g,options,levels.slice(0,s.n),art)
   },3.335)
 }
 shaft(k,shaftO,levels);
 for(let [i,y] of levels.entries()){
   group(k,'办公楼 · '+(i+1)+' 层吊顶',[0,0,W,D],y,y+4.232,14.88,()=>trims(k,i,y),2.65)
 }
 k.spawn('办公楼 · 露台花园',[4.381,Y3+1.65,25.286],[14.534,Y3+1.155,20.764],
  '屋顶花园位于三楼西南侧，沿北侧走廊可达电梯。')
}
