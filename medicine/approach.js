import {PI,TAU} from '../science/kit.js';
import {oriented,FL,life,platform,teal} from './frame.js';
import {westHouse} from './housing.js';
import {path,rect,slab,surface,fillet,side,circ,around} from './geometry.js';
import {shapeExclusions} from './trellis.js';
import {plate} from './podium.js';
import {gardens} from './quadrangle.js';
import {plane,group,mid,stoneStairs} from '../academic/fabric.js';
import {incline} from '../academic/corridors.js';
import {pole,tree,edgeBench,tufts,lamp,localLight} from '../academic/landscape.js';
const y1=FL-.055,y2=life-.036,quartz=0xe6e3db,dim=0xb7bbad;
const slabOptions=far=>({h:.368,id:far?'backing':'gardenStone',tint:quartz,size:4.8,solid:!far});
function platformTree(k,x,z,y,far,n=2){
 const rim=path(rect(x-1.506,z-1.303,x+1.506,z+1.303),.441,5);
 slab(k,rim.at(0),y+.141,[],{h:.142,id:far?'backing':'shrub',tint:0x507c3f,wallTint:0xd9dfd6,solid:false});
 if(far)return;
 fillet(k,rim,[[.133,y+.064,0xbcbabb],[.133,y+.212,0xcdceba],[-.087,y+.219,0xe7e4df],[-.087,y+.113,0xc6c6be]],'backing');
 tree(k,x,z,5.972+k.rnd()*1.552,n,1.116,y+.143,true,true);
 for(let i=0;i<5;i++){
   const a=i*TAU/5;
   tufts(k,x+Math.cos(a)*.995,y+.142,z+Math.sin(a)*.831,1.03,.416,.809,0x5d823a,2)
 }
}
function teachingFront(k,art,far){
 const lot=path([[-10.39,-48.951],[-21.1,-68.7],[-47.39,-78.31],[-50.371,-93.976],[-33.31,-91.228],[-20.146,-88.837],[-18.441,-91.089],[-9.397,-91.35],[-6.53,-86.367],[11.36,-86.568],[16.624,-82.418],[37.94,-82.394],[60.386,-84.646],[74.481,-56.437],[57.231,-47.147],[26.337,-41.872],[11.923,-48.136]],2.06,far?3:9);
 plate(k,lot.at(0),shapeExclusions(1,-.031),y1,slabOptions(far));
 if(far)return;
 // The main pedestrian crossing meets the graded service road below the garden.
 incline(k,[-14.192,-90.328],[-14.192,-94.807],5.491,y1+.014,4.954,{rail:false,id:'gardenStone',lines:false,height:.272});
 const plant=(vs,r,trees,edges=[],green=false)=>gardens(k,vs,r,y1,trees,edges,green,false);
 plant([[6.491,-79.691],[31.775,-79.141],[42.34,-77.69],[15.788,-65.493],[6.146,-63.701]],2.144,
    [[10.476,-74.631,6.331,1],[16.284,-75.374,8.467,2],[23.341,-74.197,7.979,2],[12.38,-68.291,6.637,1]],[[2],[3]],true);
 plant([[-27.823,-85.513],[-22.98,-86.701],[-5.859,-82.354],[-2.669,-76.653],[-6.23,-76.488]],1.397,
   [[-16.63,-81.998,6.488,2],[-9.714,-80.529,5.746,1]],[[1],[2]],false);
 plant([[-34.257,-89.188],[-30.529,-90.618],[-28.768,-87.538],[-31.621,-86.667]],.644,
    [[-31.324,-88.538,5.04,2]],[],false);
 for(let [x,z]of [[4.741,-58.097],[6.381,-84.071],[29.156,-80.642],[43.318,-79.506],[-39.164,-88.863]])platformTree(k,x,z,y1,far);
 for(let [x,z,t]of [[9.315,-63.263,.468],[20.166,-66.571,.491],[-12.956,-85.581,2.864],[30.312,-71.971,.441]])edgeBench(k,x,z,3.643,y1,t);
 for(let [x,z]of [[-3.115,-73.371],[-9.714,-86.412],[18.351,-80.746],[31.842,-72.338],[49.77,-82.188],[-1.041,-57.817]])pole(k,x,z,y1,4.725);
 for(let z of [-56.821,-63.211,-69.167])for(let x of [-1.241,3.913]){
   const h=y1+.011;
   k.box('sealBay',x,h,z,.084,.014,5.825,0xaab1ad)
 }
 const f=k.axis(3.849,-61.472,2.238,-61.154);
 f.box('backing',.891,y1+1.173,0,.952,2.34,.204,0x344c56,true);
 art.plate(f,.891,y1+1.924,.136,.827,.341,'医学院','SCHOOL OF MEDICINE',true);
 art.plate(f,.891,y1+1.351,.136,.777,.289,'公寓   ↑','RESIDENCE',true,162,61);
 art.plate(f,.891,y1+.951,.136,.777,.289,'西北楼   ←','WEST WING',true,162,61);
 k.spawn('医学院 · 北花园',[.784,y1+1.65,-76.583],[4.737,y1+7.339,-50.494],'从生活区到教学楼要经过两条道路和一段高差。北门连接首层公共环廊。','庭院')
}
export const approachX=-14.184;
function trail(k,art,far){
 const a=approachX;
 const terrace=path([[-24.018,-116.308],[-22.646,-130.298],[-18.999,-132.575],[-8.612,-132.285],[-4.72,-127.675],[23.376,-127.684],[42.552,-126.221],[45.743,-116.449],[23.222,-112.58],[-4.64,-114.649],[-9.319,-107.566],[-12.413,-106.418],[-16.863,-106.387],[-21.64,-112.344]],1.774,far?3:8);
 slab(k,terrace.at(0),y2,[],slabOptions(far));
 if(far)return;
 const run=6.112,lo=5.889;
 plane(k,a-2.552,-109.756,a+2.552,-106.514,y2-.469,y2+.014,quartz,'gardenStone');
 incline(k,[a,-99.348],[a,-100.634],4.521,5.33,lo+.069,{id:"gardenStone",height:.339,rail:false,lines:false,col:0xd2d3ce});
 stoneStairs(k,[a,-100.588],[a,-100.588-run],4.501,lo,y2,19,{
   id:'gardenStone',tile:0xefece5,riser:0xc8c7c4,side:0xb4b5b7,rail:[-2.135,2.135],guide:true,under:4.793
 });
 for(let s of [-1,1])for(let j=0;j<4;j++){
   const x=a+s*2.56,z=-101.356-1.528*j;
   const y=lo+(y2-lo)*Math.min(1,(-z-100.59)/run);
   k.box('gardenStone',x,mid(y+.036,5.14),z,.746,y+.036-5.14,1.522,0xd4d6d6);
   lamp(k,x,z,y+.099,.409)
 }
 for(let s of [-1,1])k.box('gardenStone',a+1.739*s,y2+.016,-119.234,.139,.019,19.443,dim);
 gardens(k,[[-9.268,-126.388],[-6.013,-126.308],[-5.852,-116.227],[-10.229,-114.972]],.867,y2,[[-7.821,-119.282,6.328,1],[-8.103,-123.571,4.186,2]],[[3]],true);
 gardens(k,[[-20.662,-126.531],[-17.734,-127.978],[-17.783,-111.245],[-21.763,-115.738]],.964,y2,[[-19.672,-121.417,7.783,1],[-19.643,-116.562,5.756,2]],[[1]],true);
 for(let [x,z]of [[-11,-112.591],[-17.183,-129.552],[8.073,-115.376],[33.147,-124.541]])pole(k,x,z,y2,4.644);
 for(let i=0;i<7;i++){
   let x=-.437+i*6.697;
   platformTree(k,x,-123.951,y2,false,i%3===0?2:1);
   if(i%2===0)edgeBench(k,x-1.354,-121.912,3.366,y2)
 }
 for(let i=0;i<5;i++){
   let x=3.893+i*6.722;
   platformTree(k,x,-116.208,y2,false,i%3===0?2:1);
 }
 for(let i=0;i<8;i++){
    const x=11.635+i*5.437,z=-141.293-6.951*k.rnd();
    const h=k.Y(x,z);
    tree(k,x,z,5.57+2.532*k.rnd(),i%3===1?1:2,.873,h,true,true)
 }
 for(let [x,z]of [[31.482,-136.896],[25.743,-151.287],[10.783,-140.361],[40.231,-140.523]]){
   const y=k.Y(x,z);
   for(let i=0;i<6;i++){
     const u=x+(k.rnd()-.5)*3.64,v=z+(k.rnd()-.5)*3.517;
     tufts(k,u,k.Y(u,v),v,1.503,.714,2.06,0x6a8a44,3)
   }
 }
 k.spawn('医学院 · 林荫步道',[-14.123,y2+1.65,-118.135],[.065,y2+1.472,-119.676],'公共步道和休息长椅，向北过路可到公寓区。','步道')
}
function campusLane(K,art,far){
 const k=oriented(K,westHouse);
 const lot=path([[38.838,19.411],[42.878,18.419],[47.073,18.349],[49.284,26.106],[52.104,28.625],[70.231,28.442],[71.937,25.676],[85.218,23.631],[86.643,28.624],[77.551,38.704],[74.689,39.385],[68.052,36.546],[44.27,36.865],[39.826,34.785]],2.982,far?3:9);
 slab(k,lot.at(0),y2,[],{...slabOptions(far),h:.732});
 if(far)return;
 for(let x of [39.384,45.936])k.box('sealBay',x,y2+.012,24.993,.099,.019,9.041,0x909a98);
 for(let z of [29.848,35.741])k.box('sealBay',58.905,y2+.012,z,21.741,.019,.104,0x969d9d);
 for(let [x,z,s]of [[49.908,32.571,1],[63.721,27.792,1],[72.641,27.518,1],[34.77,31.197,2],[26.44,27.363,2],[20.627,28.572,1],[13.13,28.21,2],[53.44,23.371,1],[59.116,24.476,1]]){
  const u=k.Y(x,z);
  if(x===49.908)continue;
  tree(k,x,z,6.1+1.94*k.rnd(),s,1.037,u,true,true)
 }
 for(let [x,z]of [[37.967,31.925],[49.492,27.206],[62.855,31.446],[76.392,31.442]])lamp(k,x,z,k.Y(x,z)+.151,.647);
 for(let [x,z]of [[46.878,32.513],[57.361,29.051],[71.051,35.356]])pole(k,x,z,y2,4.494);
 for(let [x,z]of [[54.749,34.985],[62.164,34.962]])edgeBench(k,x+3.267,z,3.267,y2,PI);
 const f=k.axis(47.379,21.846,45.386,21.826);
 f.box('backing',.978,y2+1.074,0,.977,2.142,.201,0x36505a,true);
 art.plate(f,.978,y2+1.739,.126,.846,.357,'学生公寓','RESIDENCE',true,272,66);
 art.plate(f,.978,y2+1.24,.126,.846,.264,'食堂   ←','DINING HALL',true,192,58)
}
export function approach(K,art){
 for(let far of [false,true]){
    const generate=()=>{teachingFront(K,art,far);trail(K,art,far);campusLane(K,art,far)};
    if(far)K.under(K.far,generate);
    else K.zone('医学院 · 北门与林荫道',0,-107,362,generate)
 }
}
