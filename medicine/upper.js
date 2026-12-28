// Only public circulation is reconstructed above the documented entrance floor.
// Closed rooms use generic entrances. No room numbering or specialised equipment is inferred.
import {PI,TAU,rand} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {A,B,W,D,oriented,bodies,floor,H,FL,court,teal,ash,post} from './frame.js';
import {group,plane,wall,mid,cutwall,glassBay,grille,white,pearl,column} from '../academic/fabric.js';
import {edgeBench,localLight} from '../academic/landscape.js';
import {clock} from '../academic/av.js';
import {pad,machine,bottle,indoorBromeliads} from '../engineering/furnishings.js';
import {study,loungeSeat,table,pot,lampRail,counter} from './furniture.js';
import {stacks} from './stacks.js';
import {wing} from './teaching.js';

const graphite=0x455355,iron=0x697777,alum=0x8e999c,height=H-.322;
const colors=[0xb88256,0xa08765,0x608385,0x526e81];
const names={A:'行政楼',B:'西南楼',C:'西北楼',D:'教学楼'};
function suite(k,x,z,u,v,y,i,col=0xe4e3de,seed=0){
 const d=(u-x),h=v-z;
 k.box('plaster',mid(x,u),y+height*.5,mid(z,v),d,height,h,col,0,true);
 const pts=[[x,z],[u,z],[u,v],[x,v]];
 for(let side=0;side<4;side++){
   const f=k.axis(...pts[(side+1)%4],...pts[side]),L=f.L;
   f.side('trim',0,L,y,y+.121,.003,0x8e9693);
   if(i!==side)continue;
   const n=Math.max(1,Math.floor(L/5.013)),step=L/n;
   for(let j=0;j<n;j++){
     const x0=j*step,u=x0+Math.min(1.213,step*.512),tone=colors[(seed+j)%4];
     f.side('honey',u-.606,u+.606,y+.002,y+2.385,.013,0x775f4b);
     f.side('honey',u-.531,u+.531,y+.014,y+2.293,.017,tone);
     f.side('sealBay',u-.481,u+.481,y+.023,y+.159,.021,0xa3a49d);
     f.side('backing',u-.261,u-.052,y+1.125,y+2.042,.021,0xa7b7b7);
     f.box('steel',u+.414,y+1.114,.052,.079,.295,.054,iron);
     f.box('trim',u+.357,y+1.156,.092,.175,.032,.031,0xccccbe);
     if(step>2.85){
      f.side('backing',u+.765,u+1.071,y+1.376,y+1.554,.006,0x537576);
      f.side('backing',u+.78,u+.863,y+1.428,y+1.506,.009,0xe6e3cf);
      f.side('backing',x0+1.863,x0+step-.443,y+3.011,y+3.674,.003,0x819799);
      for(let x=x0+1.865;x<x0+step-.444;x+=1.257)f.side('sealBay',x,x+.034,y+3.013,y+3.688,.017,iron);
      f.side('steel',x0+1.833,x0+step-.419,y+3.02,y+3.095,.024,iron)
     }
   }
   f.side('backing',0,L,y+2.666,y+2.71,.017,alum)
 }
}
function foyer(k,t,art,j,y){
 const {lift,stair}=stacks[t.key],v=lift.z+1.413,x=lift.x;
 const f=k.axis(x-1.493,v,x+1.493,v);
 for(let s of [-1,1])f.box('steel',1.493+s*1.47,y+1.562,0,.123,3.126,.178,0x9c9e9b);
 const label=j===0?'B1':j+' F';
 f.box('plaster',1.493,y+3.86,0,3.051,1.766,.293,0xf1eee9);
 art.plate(f,1.493,y+3.475,.158,1.818,.395,names[t.key]+'   ·   '+label,'南方科技大学医学院',true,181,49);
 for(let s of [-1,1])k.box('trim',x+s*1.433,y+.084,v-.294,.159,.162,.528,alum);
 const g=k.axis(stair.x,stair.z,stair.x+2*stair.width,stair.z);
 for(let a of [1.389,2.039])g.box('rail',a,y+4.112,.016,.012,1.208,.016,0xb8b9b3);
 art.plate(g,1.717,y+3.385,.017,1.112,.368,'楼梯   '+label,'STAIRS',false,151,57)
}
function adminRing(k,art,j,y){
 const school=j===0;
 for(let [x,z,u,v,front]of [
   [11.421,1.382,28.47,8.563,2],[30.249,1.846,39.234,10.735,3],
   [32.447,13.02,38.761,20.344,3],[32.447,20.561,36.928,school?24.776:30.062,3],
   [32.447,32.345,35.267,39.341,3],[11.038,39.786,30.891,47.312,0],
   [1.315,15.068,6.916,school?19.179:24.492,1],
   [1.312,school?23.434:27.057,6.8,37.247,1],
   [1.368,j===6?42.817:40.319,7.036,46.267,1]
 ])suite(k,x,z,u,v,y,front,0xe9e6dd,j);
 for(let [x,z,u,v]of [[9.31,10.549,29.6,10.551],[8.673,12.174,8.673,43.226],[30.767,9.524,30.767,41.847],[9.14,37.963,30.21,37.97]])lampRail(k,x,z,u,v,y+4.627,{w:.106,pitch:3.613,l:2.188});
 lampRail(k,1.9,school?21.51:26.131,7.217,school?21.511:26.131,y+4.588);
 if(j===2||j===6||school){
  pot(k,9.791,y,39.142,.352);
  edgeBench(k,14.385,39.317,3.311,y,PI,0xb68b63);
  for(let [x,z]of [[13.183,9.424],[17.827,9.424],[22.81,9.424]])edgeBench(k,x,z,2.903,y)
 }
}
function westSouth(k,art,j,y,movables){
 for(let [z,v]of [[j>=6?7.124:6.199,16.165],[19.319,30.098],[33.624,43.047],[46.246,55.491],[58.678,63.147]]){
   if(j<=1&&z>18&&z<47)continue;
   suite(k,-53.538,z,j>=6&&z<10?-48.969:-43.626,v,y,1,0xe6e7de,j)
 }
 const eastern=(z,v,left=-30.491)=>suite(k,left,z,-30.234+(z-2)*.371,v,y,3,0xe6e3d9,j+1);
 if(j!==2&&j!==3)eastern(12.916,17.454,-30.746);
 eastern(18.963,j===0?19.712:28.662);
 if(j===0)eastern(24.619,29.069);
 eastern(31.492,38.181);eastern(j===6?49.21:43.137,53.911);
 for(let [z,v]of [[18.847,29.371],[32.025,38.615],[42.238,53.861]])suite(k,-38.41,z,-33.374,v,y,3,0xdedbd2,j+2);
 for(let [x,z,u,v]of [[-41.313,15.252,-41.313,61.666],[-31.952,14.119,-31.952,57.113],[-52.41,17.583,-27.116,17.583],[-52.217,31.048,-20.424,31.048],[-45.311,40.415,-16.929,40.415],[-49.711,56.141,-18.36,56.141]]){
   lampRail(k,x,z,u,v,y+4.621,{l:1.97,pitch:3.898})
 }
 if(j<=1){
   for(let x of [-46.61,-51.249])for(let z of [23.591,28.569,34.047,39.564])study(k,x,y,z,3,{style:j,details:true,label:'西楼共享区'});
   for(let z of [21.022,25.163,29.667,35.75,39.477])lampRail(k,-53.931,z,-43.992,z,y+4.521,{pitch:2.117});
   for(let z of [20.378,30.998,42.444])pot(k,-48.288,y,z);
   if(j===1){
    const f=k.axis(-32.053,42.238,-39.236,42.238);
    art.text(f,3.491,y+2.629,.021,3.728,.468,'医学交流区',teal,{n:335,m:55,depth:.07});
    movables.book(k,-45.392,y+.762,23.972,.222,'医学与社会','#735037','南方科技大学医学院');
    k.spawn('医学院 · 西楼交流区',[-42.666,y+1.65,34.012],[-50.663,y+1.414,26.947],'西南楼靠窗的公共交流空间，家具和物品为示意。','公共空间')
   }
 }
 if(j===1||j===2||j===6){
   const f=k.axis(-30.565,42.127,-25.267,42.127);
   for(let x of [-28.672,-25.381,-22.421]){
      loungeSeat(k,x,y,39.786,PI,{soft:true,label:'西南楼休憩位',color:0x58716c});
      loungeSeat(k,x,y,42.48,0,{soft:true,label:'西南楼休憩位',color:0xc17e54});
   }
   pot(k,-18.664,y,43.445);pot(k,-29.336,y,13.266)
 }
 if(j===6||j===7){
   pot(k,-50.783,y,5.393);pot(k,-51.438,y,17.983)
 }
}
function westNorth(k,art,j,y,movables){
 for(let [x,z,u,v,i]of [
    [1.356,2.199,17.319,9.521,2],[20.72,1.592,34.86,9.467,2],
    [38.291,1.482,48.557,9.531,2],[54.626,1.872,71.446,9.523,2],
    [74.663,1.917,90.87,9.522,2],[1.914,14.323,18.841,22.529,0],
    [22.624,14.291,34.784,22.583,0],[37.526,14.298,49.038,22.563,0],
    [54.491,14.262,64.481,22.691,0],[66.634,14.317,72.806,25.313,1],
    [66.835,28.156,72.424,40.87,1],[66.81,54.622,72.586,69.663,1],
    [81.673,13.8,94.341,j===6?18.959:23.918,3],
    [81.741,26.413,94.263,36.285,3],[81.681,39.183,94.397,46.501,3],
    [81.656,53.439,94.251,63.441,3]
 ]){
   if(j===1&&x>=37.51&&x<64.61&&z>10)continue;
   if(j===6&&x===66.634)continue;
   suite(k,x,z,u,v,y,i,0xe4e7df,j+1)
 }
 for(let x of [75.307,79.659]){
   const p=x>76?[[12.234,66.053]]:[[11.826,43.319],[48.322,68.39]];
   for(let [a,b]of p)lampRail(k,x,a,x,b,y+4.69,{pitch:3.537,l:1.872})
 }
 lampRail(k,1.42,11.827,94.046,11.827,y+4.619,{w:.107,l:2.316,pitch:3.717});
 for(let z of [22.266,50.631])lampRail(k,74.216,z,94.781,z,y+4.362);
 if(j===1){
   for(let x of [39.761,44.414,49.282,54.142,58.627])study(k,x,y,18.661,3,{style:1,label:'西北楼共享区'});
   for(let x of [38.686,46.427,56.741,64.161])pot(k,x,y,22.913);
   for(let z of [16.648,20.569])lampRail(k,37.031,z,64.113,z,y+4.619);
   k.spawn('医学院 · 西北楼门厅',[51.677,y+1.65,3.772],[51.681,y+1.643,18.658],'从北侧进西北楼。首层房间沿走廊布置，开放区域的桌椅按用途估计。','门厅')
 }
 if([2,5,6,7].includes(j)){
   for(let z of [24.526,37.118,52.642])edgeBench(k,82.315,z,2.986,y);
   for(let [x,z]of [[65.531,19.691],[82.531,47.362],[80.913,64.136]])pot(k,x,y,z)
 }
}
function teachingNorth(K,art,j,y){
 const k=oriented(K,wing);
 for(let [x,z,u,v,d]of [
   [4.911,1.549,20.674,10.438,2],[23.691,1.492,38.631,10.372,2],
   [41.878,1.546,58.179,10.372,2],[4.041,16.211,15.051,26.533,0],
   [18.062,16.214,33.086,26.788,0],[36.021,16.212,47.963,27.92,0],
   [51.01,16.218,59.412,26.845,0],[4.843,28.633,9.317,34.928,1]
 ])suite(k,x,z,u,v,y,d,0xe4dfd6,j+3);
 lampRail(k,1.167,13.321,58.785,13.321,y+4.603,{w:.105,l:2.139,pitch:3.647});
 lampRail(k,16.617,15.631,16.617,38.52,y+4.656,{w:.105,l:2.139,pitch:3.647});
 if(j===6){
   pot(k,3.692,y,15.219);pot(k,3.494,y,21.416);
   edgeBench(k,6.382,11.184,3.331,y);
   edgeBench(k,11.261,11.114,3.331,y)
 }
}
function teachingSouth(k,art,j,y){
 if(j>2){
  for(let [x,z,u,v,d]of [[j===6?36.313:26.784,-10.698,41.748,-4.726,0],[44.331,-10.687,59.618,-4.08,0],[62.115,-10.657,80.611,-3.596,0],[40.892,-26.465,55.221,-15.647,2],[58.412,-26.84,74.319,-15.649,2]]){
   suite(k,x,z,u,v,y,d,0xe7e5db,j+3)
  }
  lampRail(k,25.231,-13.161,79.968,-13.161,y+4.656,{w:.105,l:2.139,pitch:3.647});
  lampRail(k,38.834,-27.582,38.834,-13.583,y+4.69);
 }else{
    for(let x of [64.49,71.191,77.216]){
      for(let z of [-21.611,-15.083,-8.538])study(k,x,y,z,4,{style:1,details:false,label:'东翼自习区'});
      lampRail(k,x,-26.52,x,-5.231,y+4.667,{l:2.278,pitch:3.737})
    }
    for(let z of [-24.394,-18.5,-12.172,-6.266])pot(k,81.329,y,z)
 }
}
export function upper(K,art,movables){
 for(let b of bodies){
    const t=b.t,k=oriented(K,t);
    const area={A:[0,0,46,49.5],B:[-55,2,-9,75],C:[0,0,96,75],D:[4,-80,85,-1]}[t.key];
    for(let j=b.lo;j<=b.n;j++){
      const y=floor(j);
      const name=names[t.key]+' · '+(j?j+'层':'下沉层');
      group(k,name,area,y,y+H, j<3?24:13,()=>{
        foyer(k,t,art,j,y);
        if(t===A&&j!==1)adminRing(k,art,j,y);
        if(t===B)westSouth(k,art,j,y,movables);
        if(t===W)westNorth(k,art,j,y,movables);
        if(t===D&&j>=2){teachingNorth(K,art,j,y);teachingSouth(k,art,j,y)}
      },1.103)
    }
 }
}
