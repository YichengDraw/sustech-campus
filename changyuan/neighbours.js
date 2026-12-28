import {at,positive,distance,PI,p3,rad,yaw,edgeLoop,shift,frame,faceFrame,expand,shade,datum,A,B,id,cw,loop,section,fillet,lineFace,roundRect,ink,shadow,steel,metal,silver,bronze,honey,gold,glass,ash,beige,stone,contains,seedRand} from './buildings.js';
import {terrace} from '../tanglang/highrise.js';
const face=0xb69789,bands=0x6f5144,clay=0xb99b89,chalk=0xd0bcaf,sill=0xd2ccbe;
function community(city){
 const k=city.k,d=city.map.get(id(35));if(!d)return;
 const origin=[971.95,70.61],f=frame(k,origin,43.38*rad);
 const base=d.ground-datum,y=base+10.52,top=base+49.57,levels=12,pitch=(top-y)/levels;
 // The rose-coloured corner house in the CMAD street photograph has two
 // narrow connected wings and a recessed double row of balconies.
 const p=cw(d.footprint), 
       r=cw(f.q([[-13.98,-7.78],[-13.98,10.41],[-2.91,10.41],[-2.91,4.67],[1.22,4.67],[1.22,14.71],[12.92,14.71],[12.92,-7.53],[11.91,-7.53],[11.91,-14.95],[.12,-14.95],[.12,-3.71],[-2.93,-3.71],[-2.93,-7.78]]));
 k.zone='长源花园低层';
 const near=city.near('长源花园 · 住宅灰砖',origin,273),detail=city.near('长源花园 · 花窗',origin,133);
 city.include(id(35),top+5.21,r,origin);
 city.wall(p,base-2.59,base+.881,1,24,0x785c4f,{pitch:3.75,close:false});
 city.wall(p,base+.881,y,3,5,0xa2806d,{pitch:2.834,cap:0x827768});
 for(let q of [base+.889,base+4.109,y-.408,y-.093]){
  city.band(p,q-.11,q+.159,.413,bands,.397);
 }
 edgeLoop(p,(a,b,i)=>{
  const w=distance(a,b);if(w<4.93)return;
  let n=Math.max(1,Math.round(w/3.7));
  for(let j=0;j<=n;j++)city.pier(a,b,j/n,base+.121,y,.653,.811,j%2?clay:bands);
  if(i===0||i===11||i===9){
   const f=faceFrame(k,a,b);
   city.box(f,0,base+3.97,1.311,Math.min(w,9.7),.428,2.721,bands);
   city.box(f,0,base+4.201,1.311,Math.min(w,9.85),.087,2.775,0xdad0bb);
   k.light(f.p(0,1.085),base+3.52,23,7.4,0xffdec0);
  }
 });
 const sign=faceFrame(k,...loop(p,0));
 sign.sign(-2.884,.936,2.884,.936,base+4.73,.72,'长源社区工作站','#e7d9c1','#493a33');
 edgeLoop(r,(a,b,i)=>{
   const l=distance(a,b),f=faceFrame(k,a,b),h=l/2;
   if(l<4.99){
    city.edge(a,b,y,top,levels,24,face,{pitch:3});
    return;
   }
   const sliding=i===0||i===5||i===6||i===9;
   // Solid corner piers leave only the two stacked bay windows on the
   // gable ends. Slender white mullions and projecting sills break the stack.
   const slots=sliding?[0,.078,.338,.689,.917,1]:[0,.272,.475,.514,.704,1];
   for(let j=0;j<5;j++){
    const l0=slots[j],l1=slots[j+1],window=j===1||j===3;
    const mode=window?2:j===2&&sliding?7:24;
    city.edge(...section(a,b,l0,l1,mode===7?-.37:0),y,top,levels,mode,window?chalk:mode===7?bands:face,{repeat:mode===7?2:1});
   }
   for(const l0 of [.013,slots[1],slots[2],slots[3],slots[4],.987])city.pier(a,b,l0,y,top,.146,.167,chalk,0,near);
   for(let j=0;j<levels;j++){
    const h=y+j*pitch;
    for(let m of [1,3]){
      city.strip(...section(a,b,slots[m]-.009,slots[m+1]+.009),h+.358,h+.524,.238,sill,.187,0,near);
      city.strip(...section(a,b,slots[m],slots[m+1]),h+.881,h+.921,.102,0x74655b,.137,0,detail);
    }
    if(sliding){
      city.strip(...section(a,b,.31,.704),h+.068,h+.346,.968,chalk,.459);
      city.strip(...section(a,b,.329,.693),h+.346,h+1.052,.112,j>8?bands:0x84685e,.369);
      city.strip(...section(a,b,.329,.694),h+1.024,h+1.16,.127,sill,.427,0,near);
    }
   }
 });
 city.cap(r,top,0x9f978e);city.band(r,top+.19,top+.737,.234,bands,.272);
 city.band(r,top-.141,top+.312,.467,chalk,.391);
 city.band(r,top-2*pitch-.291,top-2*pitch+.281,.366,0x74564b,.311);
 city.band(r,y-.121,y+.372,.321,bands,.235);
 city.roof(f,4.2,-1.42,top,6.221,5.622,face,3.934);
 city.box(f,4.2,top+3.912,-1.42,6.74,.415,6.122,bands);
 for(let j of [-1,1])city.box(f,4.2+j*1.51,top+1.877,1.413,1.036,1.347,.122,ink);
 city.box(f,-6.91,top+1.223,-1.79,4.07,2.412,4.51,clay);
 city.box(f,-6.91,top+2.47,-1.79,4.29,.258,4.73,bands);
}
function nursery(city){
 const k=city.k,d=city.map.get(id(38));if(!d)return;
 const p=cw(d.footprint),y0=d.ground-datum,w=3.95,t=y0+3*w;
 k.zone='长源幼儿园';city.include(id(38),t+.351,p,d.center);
 const near=city.near('长源 · 园舍窗架',d.center,231);
 const pad=cw(terrace([[1002.5,63],[1016,53.9],[1035.8,44.1],[1054.62,74.83],[1078.78,78.36],[1083.34,93.65],[1079.47,98.11],[1027.52,91.51]],2.48,4));
 k.slab(pad,y0+.132,1.165,0xd2cbb5,'slabs',[],{uv:.216,edge:0x9e996f});
 city.wall(p,y0-1.683,y0+.243,1,24,0xa7a695,{pitch:4.33,close:false});
 for(let j=0;j<3;j++){
   const base=y0+j*w,head=base+w,low=base+.727;
   edgeLoop(p,(a,b,i)=>{
    const wide=distance(a,b),nu=Math.max(1,Math.round(wide/3.02));
    const front=wide>18;
    city.edge(a,b,base+.143,low,1,24,0xc9bda4,{repeat:nu,collision:false});
    city.edge(a,b,low,head-.49,1,wide<5?24:11,wide<5?0xb4a883:0x485557,{repeat:nu*2,collision:false});
    city.edge(a,b,head-.492,head+.096,1,24,0xdddad0,{repeat:nu,collision:false});
    if(!j)k.barrier(a,b,y0,3*w,.15);
    if(front){
      for(let m=1;m<nu;m++){
       city.pier(a,b,m/nu,base+.183,head-.369,.208,.219,m%3===0?0xacb093:0xd8d6c9);
       city.pier(a,b,(m-.5)/nu,low,head-.442,.059,.094,0x42585a,.079,near);
      }
      city.strip(a,b,base+2.773,base+2.857,.112,0x667674,.118,0,near);
    }
   });
   city.band(p,head-.347,head+.162,.569,0xe7e4db,.432);
   city.band(p,head-.148,head-.089,.073,0x778581,.449,0,near);
 }
 city.cap(p,t+.069,0x8c8e83);
 city.band(p,t+.101,t+.633,.225,0xd6d5c8,.198);
 // Two rectangular arrays of roof-mounted panels separated at the elbow,
 // placed directly from the oblique view of the courtyard.
 for(let [a,b,width,offset,cols,rows]of [
    [[1032.12,51.98],[1046.32,82.939],12.19,.36,8,4],
    [[1053.75,84.31],[1076.27,87.09],8.06,.013,6,3]]){
   let f=faceFrame(k,a,b);
   city.box(f,0,t+.427,offset,f.l,.437,width,0x626967);
   for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
     let x=f.l*((i+.5)/cols-.5),z=offset+width*((j+.5)/rows-.5);
     city.box(f,x,t+.777,z,f.l/cols-.197,.134,width/rows-.203,0xc6cacc);
     city.box(f,x,t+.859,z,f.l/cols-.412,.045,width/rows-.39,0xb4bfcb,0,near);
     for(let m of [-1,0,1])city.box(f,x+(f.l/cols-.476)*m*.274,t+.904,z,.035,.061,width/rows-.414,0x878b8a,0,near);
   }
 }
 city.band(pad,y0+.131,y0+.442,.191,0x827d66);
 city.band(pad,y0+1.476,y0+1.554,.101,0x777464);
 edgeLoop(pad,(a,b)=>{
   k.barrier(a,b,y0+.127,1.47);
   let n=Math.max(1,Math.round(distance(a,b)/.476));
   for(let i=0;i<n;i++)city.pier(a,b,i/n,y0+.356,y0+1.451,.054,.083,0x897f60,.021,near);
 });
}
export function neighbours(city){community(city);nursery(city)}
