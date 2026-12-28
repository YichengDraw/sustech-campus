import {earthWing} from './ess/floor.js';
import {lowerLanding} from './ess/frame.js';
import {PI} from './kit.js';
import {Ground,Deck,Level} from './campus.js';
import {graphics} from './graphics.js';
import {circulation} from './circulation.js';
import {auditorium} from './auditorium.js';
import {seminars} from './seminars.js';
import {lectureInk} from './lectureInk.js';
import {publicHall} from './publicHall.js';
import {coffeeShop} from './coffeeShop.js';
import {dials} from '../academic/av.js';
const white=0xf4eee3,dark=0x344446,pale=0xdcd5c6,stone=0xddd9cb;
const f0=Ground,f1=Deck,ceiling=f1-.465,roof=Level-.32;

// A flight follows a horizontal reference axis. Both the inclined collision mesh
// and the landings use local coordinates in the whole science block.
function flight(k,tools,x,z,u,v,w){
 const {box,beam,face}=k,f=k.axis(x,z,u,v);
 const count=13,landing=1.39,run=(f.L-landing)*.5,rise=(f1-f0)*.5;
 const step=rise/count,pitch=run/count;
 function rail(a,b,y,h){
   for(let sign of [-1,1]){
     const t=sign*w*.5;
     const n=Math.ceil((b-a)/1.18);
     for(let i=0;i<n;i++){
       const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;
       const lo=y+(h-y)*i/n,hi=y+(h-y)*(i+1)/n;
       f.box('rail',l,lo+.538,t,.043,1.085,.057,0xbbc7c9);
       f.box('trim',l,lo+.054,t,.107,.124,.136,0x9d9ca0);
       face('window',f.at(l+.019,lo+.086,t),f.at(r-.018,hi+.086,t),f.at(r-.018,hi+1.021,t),f.at(l+.019,lo+1.021,t),0x86a6a7);
       f.solid((l+r)*.5,(hi+1.068)*.5,t,r-l+.002,hi+1.068,.094)
     }
     f.box('rail',b,h+.538,t,.041,1.095,.057,0xb9c3c7);
     beam('rail',f.at(a,y+1.07,t),f.at(b,h+1.07,t),.031,0xb0bdbc,1,10);
     beam('trim',f.at(a,y+.119,t),f.at(b,h+.119,t),.013,0x777c78)
   }
 }
 for(let j=0;j<2;j++){
   const l=j*(run+landing),y=f0+j*rise;
   for(let i=0;i<count;i++){
     const h=y+(i+1)*step,p=l+(i+.5)*pitch;
     f.box('plaster',p,(h+f0)*.5,0,pitch+.003,h-f0,w,0xede9de);
     f.box('marble',p-.011,h-.021,0,pitch+.029,.047,w+.045,0xfaf3e9);
     f.box('trim',p-pitch*.5+.038,h+.004,0,.024,.011,w-.058,0x847a6a);
     if(i%3===1)f.box('glow',p-pitch*.5-.007,h-.075,0,.017,.021,w-.14,0xffeecf);
     if(h>f0+.331)f.solid(p,(h+f0-.285)*.5,0,pitch,h-f0-.285,w-.01)
   }
   const a=f.at(l,0),b=f.at(l+run,0);
   k.ramp(a[0],a[2],b[0],b[2],w+.008,y+.053,y+rise+.052);
   rail(l,l+run,y,y+rise);
   if(j===0){
     f.box('marble',run+landing*.5,f0+rise*.5,0,landing,rise,w,0xf4eddb,true);
     rail(run,run+landing,f0+rise,f0+rise)
   }
 }
}

// The two outer corridors and the galleries around the multipurpose atrium.
export function spaces(k,shell){
 const {box,block,axis,spawn,interact,shape,seat,floor}=k;
 const art=graphics(k),tools=circulation(k,art),ink=lectureInk(k),actions=[];
 const {windowWall,balustrade,gallery,downlight,consolePlant}=tools;
 dials(k,k.climate);
 const paint=(x,z,u,v,y=f0,h=ceiling)=>block('plaster',x,z,u,v,y,h,white,true);
 const slab=(x,z,u,v)=>block('marble',x,z,u,v,-.094,f0,0xf4eddf,true);
 const top=(x,z,u,v)=>block('plaster',x,z,u,v,ceiling,f1,white,true);
 const upper=(x,z,u,v)=>block('matt',x,z,u,v,f1-.002,roof,0x333e3e,true);
 const pin=(x,z,w=.774,d=.771)=>{
   box('pier',x,3.938,z,w,7.925,d,pale,0,true);
   box('trim',x,.155,z,w+.027,.123,d+.019,0x8c8983)
 };
 const lights=(x,z1,z2,h=ceiling,pitch=2.737)=>{
   const n=Math.max(1,Math.round((z2-z1)/pitch));
   for(let j=0;j<n;j++)downlight(x,h,z1+(j+.5)*(z2-z1)/n,.069)
 };
 function sofa(x,z,n,s=1,y=f0,label='坐在休息区'){
   const len=n*.681,light=y>3;
   box('honey',x,y+.22,z,.739,.328,len,0xb37849,0,true);
   box('inside',x,y+.104,z,.744,.081,len+.009,0x78503d);
   box('honey',x-s*.363,y+.535,z,.094,.807,len,0xb67847,0,true);
   for(let i=0;i<n;i++){
     const q=z-len*.5+(i+.5)*.681;
     shape('fabric','cushion',[x+s*.046,y+.422,q],[.668,.161,.631],light?0x987b63:0x528587,PI*.5);
     shape('fabric','cushion',[x-s*.269,y+.704,q],[.666,.142,.594],light?0xba9577:0x698e8c,PI*.5*s,-PI*.542);
     seat(x,y+.486,q,s*PI*.5,label);k.out.seating.at(-1).posture={floorY:k.elevation+y}
   }
   floor('shadow',x-.716,z-len/2-.32,x+.716,z+len/2+.31,y+.008,0x211b19,1.432,len+.63,0,0)
 }
 function elevator(f,x){
   f.box('trim',x,1.338,0,1.628,2.541,.111,0x7f8180);
   for(let s of [-1,1]){
     f.box('rail',x+s*.357,1.293,.055,.707,2.347,.037,0xaeadad);
     f.box('trim',x+s*.668,1.304,.077,.018,2.294,.009,0x888888)
   }
   f.box('inside',x,2.798,.036,.325,.16,.067,0x26312f);
   f.box('beacon',x,2.799,.077,.017,.086,.02,0xeab575);
   f.box('rail',x+.991,1.275,.046,.101,.343,.062,0xbbb7af);
   f.box('inside',x+.992,1.269,.082,.042,.041,.011,dark)
 }
 function service(x,z,a,b,faceEast=true,doors=true){
   block('matt',x,z,a,b,-.021,ceiling,0x333936,true);
   const f=faceEast?axis(a,b,a,z):axis(x,z,x,b);
   f.box('plaster',f.L*.5,1.977,.019,f.L,3.812,.076,white);
   f.box('trim',f.L*.5,.17,.068,f.L,.152,.048,0x786c59);
   if(doors){
     const n=Math.max(1,Math.floor(f.L/6.31));
     for(let j=0;j<n;j++){
       const u=(j+.5)*f.L/n;
       f.box('honey',u,1.25,.073,1.18,2.319,.058,0xb57947);
       f.box('panel',u,1.241,.113,1.097,2.249,.043,0xc48955);
       f.box('trim',u+.42,1.169,.148,.099,.331,.04,0x978c76);
       f.box('trim',u+.374,1.176,.186,.174,.029,.043,0xb5aca2);
       f.box('inside',u-.219,1.611,.143,.192,.629,.019,0x65797b);
       f.box('trim',u,.175,.153,1.089,.137,.017,0x837669);
       f.box('panel',u+.893,1.523,.054,.328,.163,.031,0xc7c0ad)
     }
   }
 }
 function westWing(){
   slab(35.92,63.551,45.434,130.514);
   slab(45.434,63.551,55.164,68.559);
   slab(45.434,81.401,55.164,104.963);
   slab(45.434,118.752,55.164,130.514);
   // Preserve the set-back vehicular drop-off along the full-height western colonnade.
   for(let v of [87.33,95.76,104.246,112.706,121.14])pin(28.713,v,1.208,1.32);
   shell.foot([35.91,63.57,35.91,92.54],{pitch:4.11,width:.44});
   shell.foot([35.91,100.287,35.91,130.51],{pitch:4.289,width:.461});
   windowWall(axis(35.91,92.54,35.91,100.287),[{x:4.176,w:2.639,door:'理学院西门',main:true}]);
   shell.foot([35.91,130.52,55.07,130.52],{pitch:4.256,width:.381});
   upper(35.91,63.55,55.06,81.77);
   upper(35.91,81.77,45.28,85.812);
   upper(35.91,85.812,54.98,130.52);
   shell.foot([55.11,130.51,55.11,118.782],{pitch:3.647,width:.47});
   for(let [a,b]of [[68.55,81.51],[104.96,118.744]]){
     const f=axis(55.069,b,55.069,a);
     for(let i=0;i<4;i++){
       const u=(i+.5)*f.L/4;
       f.box('pier',u,6.04,.122,1.718,3.99,.299,stone);
       f.side('glass',u+.863,Math.min(f.L,u+.863+f.L/4-1.728),4.031,7.929,.087,0x486469,undefined,[f.c,f.s,.39+i*.075,1])
     }
     f.side('glass',0,f.L/8-.853,4.031,7.929,.087,0x46636c,undefined,[f.c,f.s,.71,1]);
     f.box('steel',f.L*.5,4.021,.123,f.L,.293,.13,dark)
   }
   service(35.909,63.55,42.342,92.54);
   service(35.909,100.287,42.342,130.514);
   service(45.54,63.55,55.07,68.454,false,false);
   service(45.54,118.787,55.075,130.52,false,false);
   paint(42.34,63.549,45.66,64.318);paint(42.33,128.74,45.68,130.519);
   paint(36.01,92.386,42.391,92.54);paint(35.97,100.287,42.391,100.464);
   // Deck and soffit stop at the open stair well.
   top(35.931,63.573,45.423,130.52);
   top(45.42,63.571,55.095,68.515);
   top(45.423,81.373,55.055,81.893);
   top(45.42,85.685,55.114,105.015);
   top(45.427,118.733,55.087,130.514);
   paint(45.418,81.411,55.131,82.299);
   paint(45.412,85.033,55.021,88.514);
   flight(k,tools,45.394,83.662,55.086,83.662,2.588);
   for(let x of [46.291,48.561,50.831,53.101])downlight(x,7.836,83.66);
   const lift=axis(45.413,88.519,55.021,88.519);
   lift.box('honey',lift.L*.5,1.964,.019,lift.L,3.728,.104,0xd3a570);
   for(let l of [1.299,3.706])elevator(lift,l);
   paint(45.461,101.461,55.091,104.974);
   shell.foot([55.12,105.037,55.12,101.448],{full:true});
   shell.foot([55.085,68.584,55.085,63.55],{full:true});
   paint(54.893,81.576,55.156,84.36,f0,3.81);
   paint(35.928,92.515,36.069,100.302,f1,roof);
   for(let v of [63.975,72.54,81.012,101.826,110.194,119.175,130.114]){
     pin(35.814,v,.717,.728)
   }
   for(let [x,z,w]of [[36.774,92.93,7.139],[36.774,99.72,7.137],[42.656,126.36,2.776]])box('glow',x+w*.5,ceiling-.043,z,w,.059,.081,0xffedcb);
   lights(43.861,64.66,128.74);
   for(let x of [37.251,40.124])lights(x,92.654,100.17);
   for(let v of [89.996,100.74])for(let x of [46.28,49.32,52.462])downlight(x,ceiling,v);
   ink.sign(axis(42.354,110,42.354,98),7.736,2.48,.064,2.928,'←   P1078      C1038   →','PHYSICS     /     CHEMISTRY',1);
   ink.sign(axis(45.401,126.213,45.401,118.714),3.461,1.749,.052,1.811,'卫生间','RESTROOMS',0);
   ink.sign(axis(45.364,82.005,45.364,85.074),1.543,3.127,.058,2.323,'二层展廊   ↗','UPPER GALLERY',1);
   ink.sign(axis(35.993,100.272,35.993,92.579),3.551,3.386,.061,2.156,'西门','WEST EXIT');
   for(let [x,z]of [[36.961,93.412],[41.313,99.096],[43.927,65.23],[43.78,127.472]])consolePlant(x,z,1.707);
   interact([49.391,1.56,88.742],'查看理学院导览',()=> '走进大厅后，正面是 1142，右转通往数学系报告厅。物理系和化学系在西翼两端。');
 }

 function eastWing(){
   // Keep the two opaque service volumes either side of the public north stair.
   paint(90.444,56.503,112.72,69.537,-.274,roof);
   // Leave the parallel flight from the second-storey gallery to the third floor clear.
   paint(97.287,69.526,112.72,84.258,-.277,f1);
   paint(99.965,69.526,112.72,84.258,f1,roof);
   shell.foot([90.43,56.541,90.43,69.53],{width:.42});
   shell.foot([112.72,101.455,112.72,56.52],{pitch:3.672,width:.433});
   windowWall(axis(90.43,69.539,90.43,84.35),[],f0,roof,2.073);
   for(let v of [58.26,62.442,66.427,70.712,74.964,79.09,83.273,103.51])pin(89.762,v,1.045,1.181);
   slab(90.43,69.539,97.296,84.301);
   flight(k,tools,95.815,70.98,95.815,80.511,2.637);
   gallery(90.432,80.51,97.298,84.284);

   balustrade(94.5,70.976,94.5,80.515);
   balustrade(94.5,70.978,97.27,70.978);
   // The gallery on the west side of the stair provides a view into the north court.
   gallery(90.434,69.551,94.494,80.511);
   gallery(94.492,69.551,97.273,70.983);
   lights(92.713,69.662,83.783);
   lights(92.449,69.661,83.95,7.773);
   lights(95.724,69.663,83.95,7.773);
   paint(90.47,69.542,97.253,69.703);
   paint(90.449,69.51,97.317,84.214,7.78,7.955);
   ink.sign(axis(90.497,69.755,97.242,69.755),3.479,2.637,.087,3.124,'二层展廊    ↗','UPPER GALLERY',1);
   ink.sign(axis(97.231,84.167,97.231,80.553),1.898,5.849,.044,2.418,'报告厅    ↘','LECTURE HALL',1);
   // Cover the small service gap around the public hall without blocking the stair.
   paint(94.54,84.19,96.2095,84.367,0,7.923);
   paint(97.2105,84.19,112.725,84.367,0,7.923);
   paint(94.487,101.21,112.74,101.817,0,7.931);
   paint(112.03,84.32,112.725,101.409,0,7.92);
   slab(90.428,101.411,97.578,141.93);
   slab(97.575,132.84,112.722,141.93);
   windowWall(axis(90.431,101.448,90.431,106.82),[],f0,roof);
   windowWall(axis(90.426,106.82+7*35.11/9,90.426,141.929),
     [{x:138.241-(106.82+7*35.11/9),w:2.657,door:'数学系入口',sign:art.tag('数学系','MATHEMATICS',1)}],f0,roof,1.711);
   const rear=axis(112.719,106.82,112.719,101.458);
   rear.side('window',0,rear.L,.058,roof,.019,0x88acb0);
   rear.solid(rear.L*.5,3.941,.004,rear.L,7.987,.102);
   for(let x of [.051,1.923,3.76,rear.L-.069])rear.box('steel',x,3.94,.081,.079,7.947,.137,dark);
   for(let y of [2.621,5.259])rear.box('steel',rear.L*.5,y,.079,rear.L,.091,.115,dark);
   rear.box('pier',.422,3.944,.148,.854,7.929,.314,0xebe4ce);
   rear.box('pier',4.792,3.944,.148,1.075,7.929,.314,0xebe4ce);
   lowerLanding(k,ceiling,f1,roof);
   paint(97.579,132.768,112.636,132.905);
   for(let v of [101.971,111.947,132.366])pin(97.497,v,.615,.686);
   for(let z of [113.31,115.822,129.453]){
     box('panel',97.502,1.974,z,.183,3.713,2.401,0xcd9d72);
     if(z===119.035||z===126.477)continue;
     box('honey',97.343,1.284,z,.083,2.389,1.252,0xbc8059);
     box('trim',97.273,1.153,z+.448,.067,.236,.081,0xc5baaa)
   }
   ink.sign(axis(97.254,119.342,97.254,125.488),3.132,3.202,.084,2.414,'地空系  3F  ↑','EARTH AND SPACE SCIENCES',1);
   ink.sign(axis(97.212,122.47,97.212,129.46),4.762,2.81,.048,2.122,'卫生间    →','RESTROOMS',1);
   ink.sign(axis(97.448,132.926,112.639,132.926),2.831,2.969,.05,4.374,'←    M1001      1142','MATHEMATICS     /     LECTURE HALL',1);
   ink.sign(axis(90.457,141.911,90.457,134.155),3.65,3.392,.083,2.287,'东南门','SOUTH-EAST EXIT',1);
   for(let x of [91.705,95.921])lights(x,101.721,141.833);
   for(let x of [99.52,102.34,105.13,108.04,110.88])lights(x,133.091,141.761);
   for(let z of [103.442,111.039,119.854,128.961]){
     box('glow',93.839,ceiling-.044,z,.094,.057,5.634,0xffefd1)
   }
   for(let [x,z]of [[91.425,102.876],[91.892,132.347],[98.594,141.001],[111.042,133.912],[111.51,140.318]])consolePlant(x,z,1.877)
 }
 function galleryFurniture(){
   sofa(42.944,89.377,7);sofa(42.958,114.984,6);
   sofa(99.553,137.535,7);sofa(106.515,137.47,7,-1);
   sofa(56.324,96.875,6,1,Deck,'坐在二层休息区');
   sofa(91.447,114.595,7,1,f0,'在前厅休息');
   sofa(91.45,126.637,7,1,f0,'在前厅休息');
   sofa(91.396,73.428,6);sofa(91.393,78.429,6);
   for(let v of [137.542,139.318]){
     box('panel',103.09,.397,v,1.241,.562,1.292,0xaf7c4e,0,true);
     box('marble',103.09,.718,v,1.31,.084,1.368,0xeadaab)
   }
   for(let i=0;i<8;i++){
     const x=94.123+(i%2?.217:0),z=113.185+i*2.321;
     const f=axis(x-.251,z+.566,x+.251,z-.566);
     f.box('inside',f.L*.5,1.381,0,f.L,2.175,.053,0xf0eada);
     f.box('trim',f.L*.5,2.487,0,f.L+.112,.056,.071,dark);
     f.side('conference',.097,f.L-.097,.351,2.419,.031,0xffffff,ink.panels[i]);
     axis(x+.251,z-.566,x-.251,z+.566).side('conference',.097,f.L-.097,.351,2.419,.031,0xffffff,ink.panels[(i+5)%8]);
     for(let d of [0,f.L]){
       f.box('trim',d,1.301,0,.062,2.413,.063,0x525953);
       f.box('trim',d,.124,0,.076,.052,.574,0x636865)
     }
     f.solid(f.L*.5,1.33,0,f.L+.114,2.421,.082)
   }
   const a=axis(101.372,132.965,110.758,132.965);
   for(let i=0;i<5;i++){
     const x=1.012+1.787*i;
     a.box('honey',x,1.692,0,1.571,2.55,.094,0xbc8d60);
     a.side('sign',x-.75,x+.75,.469,2.902,.051,0xffffff,art.panels[i])
   }
   interact([94.137,1.349,117.807],'阅读展廊说明',()=> '数学、物理与化学的常见图形。沿走廊向北是数学系报告厅，再往前可进入学院大厅。')
 }
 westWing();eastWing();galleryFurniture();
 publicHall(k,art,tools,ink);
 const main=auditorium(k,art,tools,ink);
 spawn('理学院',[72.221,1.734,123.935],[72.21,3.183,97.996],'沿庭院进入一层 B1 门，左侧为咖啡区，右侧为 1142 报告厅。');
 spawn('理学院 · 大厅',[80.763,1.739,94.233],[58.813,3.396,94.712],'展墙后是咖啡区，从西侧廊道可以到达物理和化学报告厅。','室内');
 spawn('理学院 · 空中连廊',[62.749,Deck+1.65,87.576],[85.861,4.77,90.758],'从二层玻璃栏板俯瞰大厅，沿连廊可到两侧楼梯。','室内');
 spawn('理学院 · 1142 报告厅',[110.581,Ground+1.652+1.522,88.396],[94.961,3.252,93.291],'座位分为三区。门边可调节灯光，讲台电脑能切换投影。','室内');
 // Keep the earlier landmarks in their original order.
 k.out.spawns.push(k.out.spawns.shift());
 const side=seminars(k,art,tools,ink,actions);
 coffeeShop(k,art,tools,ink,actions);
 const ess=earthWing(k,art,tools,ink,actions);
 const prior=k.out.tick;
 k.out.tick=(dt,t,u,y,v,night)=>{
   prior?.(dt,t,u,y,v,night);k.advanceClock?.();
   for(let action of actions)action(dt,u,y,v,night)
 };
 return [main,...side,...ess]
}
