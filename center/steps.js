// The stepped timber reading terrace and two parallel stair runs sit under
// the central roof light. Cut-outs are shared by the stairs, canopy and rails.
import * as T from 'three';
import {PI,TAU,shift,at,p3,distance,mix,yaw,edgeLoop,clamp,boxRing} from './kit.js';
import {steps,rail,column,partition,recLight} from './parts.js';
import {notice,shelf,overhead} from './furniture.js';
import {datum,void2,void3,void4} from './plan.js';
const B=datum,X=-187.531,WIDTH=3.363;
function westSide(z){
 return z<-30.3?-196.6+3.2*(-z-30.3)/9.2:-190.5+6.1*(z+21.8)/8.5;
}
function timberTerrace(k){
 const from=-21.77,to=-39.535,pitch=(from-to)/30,unit=(5-B)/30;
 // Pale maple page edges skip slightly left or right on successive risers.
 const xa=X-WIDTH/2,xb=X+WIDTH/2;
 steps(k,[X,from],[X,to],WIDTH,B,5-B,{count:30,edge:false,stone:0x996644,stairsMat:'veneer',depth:.298});
 for(let j=0;j<10;j++){
  const z0=from-3*j*pitch,z1=z0-3*pitch,base=B+unit*3*j;
  const left0=westSide(z0)+.019,left1=westSide(z1)+.019;
  const surf=base+3*unit;
  const ring=[[left0,z0],[xa,z0],[xa,z1],[left1,z1]];
  k.slab(ring,surf,surf-B,0xbf885d,'veneer',[],{cast:false,collision:true,edge:0xb77f55,under:0x75543a,side:'veneer',uv:.617});
  k.slab([[xb,z0],[-185.12,z0],[-185.12,z1],[xb,z1]],surf,surf-B,0xb77d52,'veneer',[],{cast:false,edge:0xb97d51,under:0x775543,side:'veneer',uv:.617});
  const bench=[(left0+xa)/2,z0-.254];
  if(xa-left0>1.19){
   for(let n=0;n<Math.floor((xa-left0)/1.06);n++){
    const p=[xa-.56-1.041*n,z0-.218],c=[0x254566,0x7a8490,0x797371,0x337376][(n+j)%4];
    k.primitive('smooth',p,surf+.041,.713,.086,.439,c,'textile');
    k.seat(p,surf-.41,PI,'坐在书页阶梯上',.498);
   }
  }
  // Walnut riser joints and pale reading-step inserts.
  k.wall([left0,z0+.006],[xa,z0+.006],surf-.034,.03,.026,0x8d683f,'wood');
  for(let n=0;n<3;n++){
   const z=z0-pitch*n;
   const xPos=X+.189*Math.sin((n+j)*1.214);
   k.box([xPos,z-pitch*.494],base+unit*(n+.562),WIDTH*.639,unit*.991,pitch+.024,0xe3e0d8,'desk');
   for(let j=0;j<3;j++)k.box([xPos,z+.011],base+unit*(n+.261+.182*j),WIDTH*.638,.004,.006,0xa19d96,'alum');
  }
 }
 const start=[xa+.188,from+.049],end=[xa+.188,to-.03];
 rail(k,start,end,B+.153,{height:.951,dy:5-B,glass:true});
 // The staggered book wall follows the two bends of the opening.
 const walls=[[[-190.62,-21.88],[-196.47,-30.23]],[[-196.47,-30.23],[-193.29,-39.58]]];
 for(const [a,b]of walls){
  const L=distance(a,b),n=Math.ceil(L/4.8);
  for(let i=0;i<n;i++){
   const u=at(a,b,i/n,-.28),v=at(a,b,(i+1)/n,-.28),center=at(u,v,.5),z=center[1];
   const base=Math.max(B,B+(from-z)*(5-B)/(from-to)-.46);
   shelf(k,center,base,yaw(u,v),distance(u,v)-.034,{height:2.58,lit:true,ends:false,collision:false,depth:.412,frame:0xe9ded0});
   k.wall(u,v,B,base-B+.149,.164,0xac7454,'wood');
   k.wall(u,v,base+2.587,Math.max(.074,8.36-base-2.587),.249,0x855f47,'wood');
   const level=base+3.097;
   if(level<8.075){
    const vent=at(u,v,.469,.136),axis=yaw(u,v);
    k.box(vent,level,.642,.242,.026,0xc4c6c3,'alum',axis);
    k.box(shift(vent,axis,0,.015),level,.607,.207,.011,0x495453,'read',axis);
    for(let l=0;l<6;l++)k.box(shift(vent,axis,0,.021),level+(l-2.5)*.034,.611,.017,.027,0xdfddd7,'alum',axis)
   }
  }
 }
 // A row of eye-level, backlit bookcases frames the base of the stair.
 shelf(k,[-193.012,-21.184],B,.248,4.679,{height:2.72,back:0xcab8a5,frame:0xf3ead7,lit:true,ends:false,collision:true,depth:.411});
}
function edgeGuards(k,outline,y,open){
 edgeLoop(outline,(a,b,i)=>{
  if(open[i]){
   const [x1,x2]=open[i],l=b[0]-a[0];
   if(Math.abs(l)<.12)return;
   const p=at(a,b,clamp((x1-a[0])/l,0,1)),q=at(a,b,clamp((x2-a[0])/l,0,1));
   rail(k,a,l>0?p:q,y,{glass:true});rail(k,l>0?q:p,b,y,{glass:true});
  }else rail(k,a,b,y,{glass:true});
 });
}
export function stairwell(k){
 timberTerrace(k);
 edgeGuards(k,void2,5,{0:[X-WIDTH*.5-.065,X+WIDTH*.5+.065]});
 const f2=[-181.978,-40.069],f3=[-181.978,-21.15],f3b=[-184.768,-21.15],f4=[-184.768,-40.07];
 steps(k,f2,f3,2.54,5,5,{count:30,glass:true,stairsMat:'desk',stone:0xe1dfda,side:0xf6f3e9});
 steps(k,f3b,f4,2.518,10,5,{count:30,glass:true,stairsMat:'desk',stone:0xe1dfda,side:0xf6f3e9});
 edgeGuards(k,void3,10,{2:[-186.133,-180.51]});
 edgeGuards(k,void4,15,{0:[-186.11,-183.349]});
 // The upper two flights are clearly signposted at either end.
 for(const [p,y,rot,text] of [[[-182.05,-40.78],8.23,PI,'3F  讨论间   报告厅  ↑'],[[-184.78,-20.68],13.27,0,'4F  研习大厅  ↑']]){
  overhead(k,p,y,rot,text,2.188,.291,1.042);
 }
 k.light([-187.63,-27.57],5.97,29,13);k.light([-187.98,-36.72],9.45,31,12);
 k.light([-183.41,-30.25],14.71,24,14);
}
