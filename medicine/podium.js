import {skylight} from './roofscapes.js';
import {jamb,cap,pavers,spandrel} from './rotunda.js';
import {sunkenPatio} from './patio.js';
import {garden,enclosure,northSteps,glassRail} from './trellis.js';
import poly from 'polygon-clipping';
import {PI,TAU} from '../science/kit.js';
import {floor,FL,platform,skyCourt,court,bandTone,plaster,H,metal,ash,bodies,B,A,W,D,core,oriented,points} from './frame.js';
import {slab,side,middle,rect,fillet,circ,around,edge,path,surface} from './geometry.js';
import {panes} from './envelope.js';
import {socket} from './links.js';
import {liftSlot,shaft,stairSlot,switchback,portal,incline} from '../academic/corridors.js';
import {railing,plane,white,pearl,dark,anod,concrete,cedar,clay,group,stoneStairs,glassBay,wall} from '../academic/fabric.js';
import {tree,localLight,tufts,pole,edgeBench,lamp,border} from '../academic/landscape.js';
const inlay=0x989e9e;
const fair=0xebebea,stone=0xc8c9c6,frame=0x68716e;
export const centralLift={x:0,z:20.074,w:3.121,d:2.83,yaw:0,label:'医学院圆庭'};
export const centralStair={x:-1.894,z:-18.522,width:1.894,dir:-1,run:4.917,landing:1.932};
export const ringR=11.717;
export const lobbyXY=[[-30,-1],[-21,-28],[-7,-50],[9,-51],[22,-25],[33,0],[24,22],[13.15,47.8],[10,52.9],[-11,52.9],[-16.5,47.8],[-26,25]];
const lowerXY=[[-25.15,2],[-16.35,-16.52],[16.35,-16.52],[22.85,-.245],[25,24],[15.626,34.41],[-17.653,34.41],[-29.62,20.56]];
const order=p=>p.length>1&&Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<1e-6?p.slice(0,-1):p;
export function plate(k,shape,exclusions,y,opts,holes=[]){
 const polys=poly.difference([shape,...holes],...exclusions.map(p=>[p]));
 for(let [ext,...cut]of polys){
   const ring=order(ext);if(ring.length<3)continue;
   slab(k,ring,y,cut.map(order),opts)
 }
 return polys
}
const outside=(b,j,o=.071)=>points(b.t,b.path.at(b.offset[j]+o));
function blank(k,p,y,u,v,r=0){
 const f=k.axis(...p,...y);f.box('plaster',f.L*.5,(u+v)*.5,0,f.L+.145,v-u,.216,0xe8e8e4,true)
}
function arris(k,p,y0,y1,tint=bandTone){
 for(let j=0;j<p.length-1;j++){
  const f=k.axis(...p[j],...p[j+1]);f.side('backing',0,f.L,y0,y1,0,tint)
 }
}
function ringGuard(k,y,rad,far){
 const p=circ(rad,56),q=circ(rad+.091,56);
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,f=k.axis(...p[i],...p[j]),u=f.L*.5;
  f.box(far?'backing':'rail',u,y+1.139,0,f.L+.018,.059,.069,0x788080);
  if(far)continue;
  f.box('rail',u,y+.109,0,f.L+.014,.069,.087,0x899392);
  f.box('rail',0,y+.611,0,.041,1.101,.079,0x717d80);
  f.box('rail',0,y+.058,0,.123,.116,.179,0x87989c);
  f.side('window',.018,f.L-.018,y+.137,y+1.089,0,0x9fbebc);
  f.solid(u,y+.586,0,f.L+.01,1.175,.083)
 }
}
function rotunda(k,art,doors,far){
 const r=ringR,panels=44;
 for(let j=0;j<2;j++){
   const y=floor(j+1),v=y+H;
   const phase=PI/2-PI/panels*2;
   const xz=(i,d=r)=>[Math.cos(phase+i*TAU/panels)*d,Math.sin(phase+i*TAU/panels)*d];
   for(let i=0;i<panels;i++){
     if(!far&&j===0&&i===1)continue;
     const hasDoor=!far&&j===0&&i===0;
     const f=k.axis(...xz(i),...xz(i+(hasDoor?2:1)));
     if(hasDoor){
       let h=doors.pair(f,f.L*.5,2.775,'下沉花园',false,y,-1);
       for(let a of [0,f.L*.5+1.382])glassBay(k,f,a,a+.285,y,H-1.057,{weight:.036});
       panes(k,f,h,v-1.055,{real:true,solid:false,cols:true})
     }else{
       const base=j===0?y+.022:y+.546,top=v-1.112;
       panes(k,f,base,top,{real:true,far,cols:false,mullions:false,frame:0x2d393a,transom:-1});
       if(!far){
         jamb(k,phase+i*TAU/panels,r,base,top,j);
         cap(k,f,base,top,j===1)
       }
     }
   }
   spandrel(k,r,v,j===1,far)
 }
 ringGuard(k,skyCourt+.273,r+.178,far);
 const deck=skyCourt+.019;
 for(let [u,v,c]of [[r+.394,r+.511,0xc0c4c3],[r+.86,r+.911,0xdbdcd9],[r+2.8,r+3.117,0x949e9f]]){
   surface(k,'backing',circ(v,104),deck+.014,c,[circ(u,104)])
 }
 if(far)return;
 sunkenPatio(k,r);
 pavers(k,skyCourt+.039,r+.312,r+2.786,6,88,false);
 for(let j=0;j<12;j++){
   const a=j*TAU/12,x=Math.cos(a)*10.261,z=Math.sin(a)*10.261;
   k.beam('steel',[x,FL+.014,z],[x,FL+.042,z],.089,0x7f8583,1,10);
   k.beam('strip',[x,FL+.043,z],[x,FL+.049,z],.067,0xfff2cf,1,10)
 }
 k.spawn('医学院 · 下沉花园',[.48,FL+1.65,6.328],[-.288,FL+12.24,-7.336],'从圆庭底部抬头，可看见两层环形玻璃廊和各楼退台。','庭院');
 k.spawn('医学院 · 环廊',[-9.856,FL+1.65,13.04],[5.19,FL+1.836,-8.79],'贴近下沉庭院的弧形窗边，向北望入庭院。','庭院')
}
function glassLobby(k,doors){
 const f=k.axis(-11.2,52.848,10.55,52.848);
 const openings=[4.7,10.825,16.95];
 let s=0;
 for(let [i,x]of openings.entries()){
  const a=x-1.387,b=x+1.387;
  panes(k,k.axis(...xat(f,s),...xat(f,a)),FL,skyCourt-.43,{real:true,cols:true});
  let h=doors.pair(f,x,2.774,['医学院南门西侧','医学院南门','医学院南门东侧'][i],false,FL,1);
  panes(k,k.axis(...xat(f,a),...xat(f,b)),h,skyCourt-.43,{real:true,cols:true,solid:false});
  s=b
 }
 panes(k,k.axis(...xat(f,s),...xat(f,f.L)),FL,skyCourt-.43,{real:true,cols:true});
 for(let j=0;j<12;j++){
   const u=.57+j*1.856;
   f.box('sealBay',u,FL+6.34,-.082,.064,6.89,.24,0x4f5c60)
 }
 for(let y of [FL+3.435,FL+5.766,FL+8.089]){
    f.box('sealBay',.5*f.L,y,.051,f.L,.074,.094,0x3b4e4f);
    f.box('steel',.5*f.L,y-.041,-.113,f.L,.027,.133,0x8e9393)
 }
 for(let j=0;j<4;j++)f.box('strip',2.74+j*5.36,skyCourt-.456,-1.852,1.806,.035,.081,0xffefdd)
}
function xat(f,t,d=0){const [x,y,z]=f.at(t,0,d);return [x,z]}
export function podium(k,art,doors,far=false){
 const low=court,mid=FL,high=skyCourt;
 const atr=circ(ringR+.029,88),stair=rect(...stairSlot(centralStair)),lift=rect(...liftSlot(centralLift));
 const cover=path(lobbyXY,2.308,far?4:13).at(0);
 // Level 2 wraps the front hall. Keep a sight line from the entry doors
 // to the reception counter and the suspended lights above it.
 const balcony=path([[-6.76,38.683],[6.76,38.683],[6.76,51.454],[-6.76,51.454]],2.257,12).at(0);
 for(let j=far?1:0;j<=3;j++){
  const shape=j===0?path(lowerXY,1.73,10).at(0):cover;
  const holes=j<=1?[lift]:j===2?[atr,lift,stair,balcony]:[atr,lift,stair];
  const exclude=bodies.filter(b=>b.lo<=j).map(b=>outside(b,j,-.33));
  const opts={h:j===0?.2:.472,id:far?'backing':j===3?'gardenStone':'marble',size:j===3?4.641:3.6,
     tint:j===3?0xf0ede6:0xe3e2dd,wall:'backing',wallTint:bandTone,ceiling:far?'backing':'plaster',solid:!far};
  if(!far&&j===3)exclude.push(skylight);
  plate(k,shape,exclude,floor(j)-.018,opts,holes);
 }
 rotunda(k,art,doors,far);
 garden(k,art,doors,cover,far);
 if(far){
   const f=k.axis(-11.2,52.848,10.55,52.848);f.side('backing',0,f.L,mid,high-.326,0,0x3b575f);
   return
 }
 shaft(k,centralLift,[low,mid,platform,high]);switchback(k,centralStair,[mid,platform,high],art);
 for(let i=0;i<balcony.length;i++)glassRail(k,balcony[i],balcony[(i+1)%balcony.length],platform-.012);
 glassLobby(k,doors);
 enclosure(k,art,doors,cover,lowerXY);
 northSteps(k,art,doors);
 for(let x of [-15.683,15.683])for(let z of [-8.16,-.6,7.16]){
  k.beam('plaster',[x,low,z],[x,high,z],.361,0xedece5,1,18);
  k.out.colliders.push({center:k.world(x,(low+high)*.5,z),cylinder:[high-low,.373]})
 }
 for(let i=0;i<22;i++){
   const a=i*TAU/22,x=Math.cos(a)*14.127,z=Math.sin(a)*14.127;
   for(let y of [mid,platform,high]){
    k.beam('sealBay',[x,y-.49,z],[x,y-.462,z],.139,0x575b59,1,10);
    k.beam('glow',[x,y-.495,z],[x,y-.486,z],.117,0xffedce,1,10)
   }
 }
}
