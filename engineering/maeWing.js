import {exhibit} from './exhibition.js';
import {indoorBromeliads} from './furnishings.js';
import {PI} from '../science/kit.js';
import {G} from './frame.js';
import {deck,cutwall,ivory,steel,lampArray,section,slats} from './common.js';
export function northLabs(k,art,doors,P){
 const {box,block,floor,axis}=k;
 const H=5.81;
 deck(k,[43.693,.09,124.13,19.71],G,[],'marble',0xf1ede5,.216,4.21);
 block('hall',43.638,.061,124.137,19.748,H,H+.268,0xdcdad6,true);
 const f=axis(43.58,-.016,43.58,19.817);
 doors.pair(f,16.493,2.626,'工学院北楼教学区入口',false,G,1);
 art.place(f,16.493,3.144,3.129,.622,'力学与航空航天工程系','MECHANICS AND AEROSPACE ENGINEERING',1);
 // The glass vestibule opens under the tall cross-passage. Its door is the
 // only connection at ground level between this wing and the western court.
 const t=axis(43.708,19.01,43.708,8.147);
 art.place(t,2.511,3.118,2.288,.491,'出口  ·  庭院','EXIT TO COURTYARD',1);
 exhibit(k,art,doors,P);
 corridor(k,art,P);
 // The flat return stops at the five room walls. The window-side strip
 // runs above the insulated transom. All fixtures share this ceiling datum.
 const pieces=[
    [43.673,10.964,54.648,19.737],[54.648,14.217,86.561,19.737],
    [86.561,.141,90.534,19.737],[90.534,15.826,105.053,19.737],
    [105.053,.141,109.228,19.737],[109.228,11.003,124.075,19.737]
 ];
 for(const [x,z,X,Z] of pieces)block('hall',x,z,X,Z,4.016,4.263,0xf5f2eb,true);
 const soffit=axis(43.693,19.451,124.107,19.451);
 soffit.box('inside',soffit.L/2,4.137,.008,soffit.L,.262,.27,0xefece6);
 for(const [x,z,X,Z] of [[86.664,.341,90.422,10.467],[105.173,.341,109.134,10.467]]){
    lampArray(k,[x,z,X,Z],3.849,1,3)
 }

 block('trim',54.59,.261,54.694,10.978,.078,.191,0x847e72);
 for(let x of [47.724,52.767,88.385,107.11])lampArray(k,[x-1.12,11.4,x+1.12,19.176],3.849,1,3);
 for(let z of [15.281,18.193])lampArray(k,[54.377,z-.418,85.827,z+.418],3.849,9,1);
 lampArray(k,[89.725,16.08,105.769,19.414],3.849,5,2);
 lampArray(k,[109.041,11.325,123.72,19.411],3.849,4,2);
 k.spawn('工学院北楼 · 力航教学区',[47.218,1.751,16.463],[71.82,1.914,16.57],
   '力学、航空教学室与模拟演示。位置按首层窗景推定。','室内')
}

function gallerySeat(k,x,z,n,dir,cloth){
 const {beam,box,shape}=k;
 const w=n*.697,a=dir>0?PI:0;
 const f=k.axis(x+dir*w/2,z,x-dir*w/2,z);
 f.box('seatBase',w/2,G+.178,0,w-.161,.257,.553,0x3d3330);
 f.box('honey',w/2,G+.299,0,w+.044,.064,.631,0xab8054);
 for(let i=0;i<n;i++){
    const u=(i+.5)*w/n,px=f.at(u,0,0)[0];
    shape('fabric','cushion',[px,G+.391,z],[.69,.137,.631],cloth,a);
    shape('fabric','cushion',[px,G+.612,z-dir*.276],[.686,.128,.61],cloth,a,PI*.5-.116);
    k.seat(px,G+.459,z+dir*.041,a,'力航教学区等候座');
    const s=k.out.seating.at(-1);s.posture={floorY:k.elevation+G};
    for(let d of [-1,1])f.box('rail',u+d*.231,G+.051,0,.043,.088,.467,0x676562)
 }
 for(let u of [.023,w-.023]){
   f.box('honey',u,G+.436,0,.052,.481,.631,0xa67b53);
   f.box('fabric',u,G+.668,0,.066,.072,.593,cloth)
 }
 f.solid(w/2,G+.244,0,w,.479,.659);
 f.solid(w/2,G+.653,.255,w,.499,.142)
}
function corridor(k,art,P){
 const {box,block,axis,beam}=k;
 const wood=0xd5ad80,mid=0xb59b7c;
 // The section of the veneered ceiling is taken from the architect's
 // corridor photograph. Continuation above the north hall is inferred.
 for(let [a,b,d] of [[43.69,54.65,10.993],[54.651,86.55,14.242],[86.55,90.523,.289],[90.526,105.066,15.854],[105.067,109.267,.289],[109.267,124.01,11.03]]){
   section(k,'力航公共走廊 · 木格栅',[a,d,b,19.61],G,4.115,39.84,()=>{
     const n=Math.floor((b-a)/.203);
     for(let j=0;j<n;j++){
       const x=a+(j+.5)*(b-a)/n;
       const back=d<1?13.827:d;
       box('honey',x,3.942,(back+19.538)/2,.073,.133,19.538-back,wood);
     }
     if(d<1){
       const n=66;
       for(let j=0;j<n;j++)box('honey',(a+b)/2,3.942,.284+(j+.5)*13.537/n,b-a-.021,.133,.07,wood)
     }
     if(d>1){
       box('honey',(a+b)/2,3.933,d+.046,b-a,.157,.071,mid);
       for(let x=a+.274;x<b-.392;x+=2.34)box('trim',x,3.89,d+.086,.024,.113,.033,steel)
     }
     box('honey',(a+b)/2,3.937,19.411,b-a,.153,.121,0xbc926b)
   })
 }
 section(k,'力航教学区 · 设备与标牌',[43.821,.536,124.11,19.61],G,4.112,31.27,()=>{
    for(let x of [45.962,50.354,57.415,64.415,71.467,78.486,85.526,92.68,102.231,111.788,118.77]){
      const h=x>89&&x<104?17.793:16.757;
      const z=h;
      beam('trim',[x,3.838,z],[x,3.904,z],.214,0x8e8c89,1,24);
      beam('inside',[x,3.819,z],[x,3.841,z],.197,0x626563,1,20);
      beam('inside',[x,3.81,z],[x,3.826,z],.136,0xd5d2c8,1,20);
      beam('rail',[x,3.807,z],[x,3.814,z],.04,0xb6b9b1,1,12);
      box('trim',x+.58,3.84,z+.181,.042,.106,.042,0xb4b7b6)
    }
    for(let [x,z,a,b]of [[54.051,17.112,'↑  力学教学实验室','MECHANICS'],[85.843,17.465,'↖   弧幕体验室','VIRTUAL REALITY'],[103.628,17.447,'↖   可视化   ·   飞行模拟','VISUALIZATION  /  SIMULATOR']]){
      const f=axis(x,z-1.123,x,z+1.123);
      art.place(f,1.123,3.083,1.893,.461,a,b,0,.027);
      art.place(axis(x,z+1.123,x,z-1.123),1.123,3.083,1.893,.461,'↑   庭院  ·  出口','COURTYARD  /  EXIT',0,.014);
      for(let d of [-1,1])box('rail',x,3.592,z+d*.657,.019,.653,.019,steel)
    }
    for(let [x,z,name,sub]of [[86.696,13.08,'↑   弧幕体验室','VIRTUAL REALITY'],[105.18,12.89,'↑   可视化   ·   飞行模拟','VISUALIZATION  /  SIMULATOR']]){
      const f=axis(x,z,x+3.84,z);
      art.place(f,1.92,3.095,1.857,.434,name,sub,0,.031);
      for(let d of [-1,1])box('rail',x+1.92+d*.633,3.592,z+.017,.018,.647,.018,steel);
      for(let d of [-1,1])f.box('trim',1.91+.997*d,3.081,0,.019,.411,.074,steel)
    }
    for(let [x,z]of [[48.807,10.984],[59.533,14.222],[62.518,14.222],[75.226,14.222],[79.175,14.222],[96.273,15.835],[116.639,11.015]]){
      const f=axis(x-.503,z,x+.503,z);
      f.box('inside',.498,.421,.013,.166,.091,.025,0xe1d9ca);
      for(let u of [.467,.529])for(let d of [-1,1])f.box('inside',u+.007*d,.432,.031,.004,.011,.009,0x4f4e47)
    }
    for(let [u,v,w,h]of [[45.183,10.995,4.96,3.245],[57.522,14.221,4.337,2.314],[73.031,14.221,4.676,2.314],[93.89,15.833,6.71,2.365],[110.451,11.015,7.244,3.041]]){
       const f=axis(u,v,u+w,v);
       for(let j=0;j<=w/.153;j++)f.box('honey',.077+j*.153,2.046,.014,.053,h,.024,wood);
       for(let side of [-1,1])f.box('trim',w/2,2.047+side*h*.5,.012,w,.036,.042,steel)
    }
    for(let [u,v,w,t,s]of [
      [47.689,10.995,3.113,'力学与航空航天工程系','MECHANICS AND AEROSPACE ENGINEERING'],
      [59.728,14.221,1.927,'流体力学','FLUID MECHANICS'],
      [75.367,14.221,1.995,'固体力学','SOLID MECHANICS'],
      [97.217,15.833,2.645,'可视化与虚拟现实','VISUALIZATION  /  VIRTUAL REALITY'],
      [114.108,11.015,3.019,'航空航天教学','AEROSPACE ENGINEERING']
    ])art.place(axis(u-2,v,u+2,v),2,2.062,w,w*.217,t,s,1,.055)
 });
 for(let [x,z,n,dir,col]of [[47.611,11.411,4,1,0x597679],[52.147,19.061,3,-1,0x596973],[59.729,14.648,3,1,0x586e79],[75.428,14.648,4,1,0x796b5d],[114.143,11.486,5,1,0x4c6871],[118.477,19.204,3,-1,0x4d626c]]){
   section(k,'教学区 · 靠背等候座',[x-2,z-.55,x+2,z+.55],G,1.951,28,()=>gallerySeat(k,x,z,n,dir,col))
 }
 for(let [x,z,l,w]of [[45.224,11.398,1.018,.554],[50.023,11.45,1.12,.578],[50.258,19.061,1.087,.528],[61.775,14.529,1.15,.498],[72.997,14.527,1.283,.512],[85.079,18.996,1.31,.497],[111.223,11.407,1.617,.538],[116.982,11.403,1.158,.536],[120.4,19.138,1.26,.535]]){
   section(k,'力航教学区 · 花台',[x-l/2,z-w/2,x+l/2,z+w/2],G,1.711,33,()=>{
     indoorBromeliads(k,x,G,z,l,w,x>80||x<51)
   })
 }
 for(let [x,z]of [[47.675,12.611],[114.13,12.697]]){
   section(k,'力航教学区 · 茶几',[x-.928,z-.419,x+.928,z+.419],G,1.13,29,()=>{
      box('honey',x,G+.478,z,1.476,.063,.578,0xd6af84);
      box('trim',x,G+.43,z,1.381,.043,.501,0x364348);
      for(let d of [-1,1])for(let s of [-1,1])box('seatBase',x+d*.61,G+.206,z+s*.207,.036,.424,.046,0x313c3e);
      k.collision(x,G+.256,z,1.479,.51,.578);
      P.cup(x-.461,G+.51,z+.011,1.221)
   })
 }
}
