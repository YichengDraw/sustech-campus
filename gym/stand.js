import {PI,mix,at,distance,yaw} from '../center/kit.js';
import {frame,songCenter,fieldAngle,grade,aisle} from './frame.js';
import {row} from './seats.js';
import {sunkenRoad,westernFace,passage} from '../hydro/stands.js';
import {sprig} from '../center/foliage.js';
const lower=1.93,rise=.353,run=.818;
const stairgrey=0x81929e,blue=0x5e9fd1,pink=0xe897a3;
function alcove(f,z){
 // Two different cabinets sit on the running-track side of the opening.
 const {k}=f;
 for(let i=0;i<2;i++){
  const v=z-(i?.581:-.55),w=i?1.29:.84,t=i?1.998:2.09;
  f.ctr(.469,t/2+.05,v,.848,t,w,0xb7292b,'alum',0,true,true);
  f.ctr(.893,.16,v,.03,.23,w-.1,0x312d2f,'rubber');
  f.ctr(.908,1.367,v+.108,.04,1.03,w-.338,0xdce4d9,'read');
  const n=i?8:4;
  for(let j=0;j<n;j++){
   for(let a=0;a<4;a++){
    const zz=v+.108+(j+.5-n/2)*.108,y=1.754-a*.242;
    f.ctr(.936,y,zz,.058,.163,.078,[0x9ccfd4,0xf4ad48,0xf1edb4,0x419c69,0x297b94,0xc64032][(j+5*a)%6],'alum');
    f.ctr(.939,y+.087,zz,.048,.028,.037,0xe7e4d5,'alum');
    f.ctr(.964,y-.022,zz,.011,.044,.079,0xf8e5c8,'read');
   }
  }
  for(let a=0;a<4;a++)f.ctr(.966,1.655-a*.242,v+.108,.044,.025,w-.306,0xc6d0cd,'alum');
  f.ctr(.974,1.36,v+.108,.014,1.036,w-.337,0x7fabc5,'glass');
  f.ctr(.916,1.326,v-w*.5+.151,.027,.537,.19,0x222a33,'alum');
  f.ctr(.937,1.448,v-w*.5+.151,.017,.181,.143,0x316364,'line');
  f.ctr(.91,.517,v+.06,.026,.277,w*.638,0x1d272c,'rubber');
  f.ctr(.939,.6,v+.06,.038,.068,w*.638,0x788387,'alum');
  f.sign(.936,v+.444*w,.936,v-.444*w,1.955,.115,i?'运动补给':'饮用水','#ffe6bd');
  k.shadow(f.p(.544,v),grade,1.21,w+.81,f.a);
 }
}
function containers(f,z){
 const {k}=f;
 for(let j=0;j<3;j++){
  const v=z+j*.627,c=[0x394655,0x92534a,0x306ea6][j];
  f.ctr(.498,.51,v,.513,.86,.519,c,'rubber',0,false,true);
  f.ctr(.518,.984,v,.554,.093,.568,c,'rubber');
  f.sign(.761,v+.208,.761,v-.208,.666,.117,['其他垃圾','有害垃圾','可回收物'][j]);
  for(const d of [-1,1])f.beam(.318,.145,v+d*.213,.318,.145,v+d*.272,.074,0x252e31,'rubber','round');
  k.shadow(f.p(.502,v),grade,1,.874);
 }
}
export function stand(k,feature){
 const f=frame(k,songCenter,fieldAngle);
 const back=(feature.footprint||feature.rings[0]).map(f.uv).filter(([x])=>x<-.1).sort((a,b)=>a[1]-b[1]);
 function xBack(z){
  const n=back.findIndex(pt=>pt[1]>=z);
  if(n<1)return back[n===0?0:back.length-1][0];
  const [x,m]=back[n-1],[X,M]=back[n];return mix(x,X,(z-m)/(M-m));
 }
 function outline(z,Z){return [[0,z],[0,Z],[xBack(Z),Z],...back.filter(p=>p[1]>z+.001&&p[1]<Z-.001).reverse(),[xBack(z),z]];}
 k.zone='west';
 const lowered=sunkenRoad();
 if(lowered)passage(f,xBack,outline,grade);
 else k.slab(f.q(outline(-51.17,51.16)),grade,.158,0x939294,'slabs',[],{cast:false});
 const openings=[[-15.3,-9.34],[33.63,39.26]];
 // End platforms and the two elevated bridges have stairs to the track.
 for(const [z,Z]of openings){
  const h=lower+4*rise;
  k.slab(f.q(outline(z,Z)),h,.38,0xb2b4b3,'stone',[],{edge:stairgrey});
  f.handrail(-.05,z,-.05,Z,h,{height:.99,fill:false,color:0xa7b5bd});
  if(!lowered)f.rail(xBack(z),z,xBack(Z),Z,h);
  f.wall(-.03,z,-.03,Z,h-.7,h+.22,.23,stairgrey);
  for(const [v,d]of [[z,-1],[Z,1]]){
   const X=xBack(v);
   f.wall(X,v,0,v,0,h-.02,.172,stairgrey);
   const base=v+d*1.088;
   f.stairs(3.896,base,-.12,base,1.96,grade,lower,{count:12,stone:0xb1b7ba,side:stairgrey,handrails:false});
   for(const s of [-1,1]){
    const b=base+s*.991;
    f.rail(3.867,b,-.162,b,grade,.925,{dy:lower-grade});
    const a=f.pt(3.90,.066,b),q=f.pt(-.122,lower+.11,b);
    k.face([a,f.pt(-.122,.066,b),q],stairgrey,'stone');
    k.face([a,q,f.pt(-.122,.066,b)],stairgrey,'stone');
   }
   // Keep a full-width turn into the forward aisle at the first landing.
   f.block(-1.51,v,-.115,v+2.14*d,lower-.32,lower,stairgrey,'stone',false,true);
   f.stairs(-1.5,base,-4.563,base,1.93,lower,h,{count:9,stone:0xafb3b6,edge:false});
   f.block(xBack(base)+.17,v,-4.546,v+2.137*d,h-.36,h,stairgrey,'stone',true,true);
   f.rail(-4.56,base-1.045*d,-1.42,base-1.045*d,h,1.01,{dy:lower-h});
  }
  for(let j=0;j<4;j++)f.ctr(xBack((z+Z)/2)*.51,h-.444,z+.5+j*1.485,1.59,.024,.095,0xd8ebe8,'lamp');
  k.light(f.p(-3.03,(z+Z)*.5),h-.55,5.2,5.8);
 }
 // The west wall follows the curving approach road. Metal blades wrap the
 // narrow back offices. The ivy is densest on the northern section.
 const regions=[[-51.17,-17.45],[-7.19,31.48],[41.41,51.16]];
 const bays=[[-51.17,-39.48,3],[-39.48,-28.4,4],[-28.4,-17.45,5],[-7.19,5.6,9],[5.6,18.49,10],[18.49,31.48,9],[41.41,51.16,4]];
 for(const [v,V]of regions){
  k.slab(lowered&&v>38?f.rect(-3.948,v,0,V):f.q(outline(v,V)),lower,.22,0xb4bec3,'stone',[],{edge:stairgrey,under:stairgrey});
  f.wall(0,v,0,V,0,lower+.14,.18,stairgrey);
  f.handrail(-.029,v+.07,-.029,V-.07,lower,{height:.856,fill:false,color:0xa8b6bf});
  for(const z of [v,V])f.wall(lowered&&v>38?-3.933:xBack(z),z,0,z,.026,lower,.13,stairgrey);
 }
 for(let bin=0;bin<bays.length;bin++){
  const [v,V,n]=bays[bin],top=lower+n*rise,w=V-v,stair=(v+V)/2;
  const need=1.201+n*run,xEnd=-need;
  const stepWidth=1.12;
  aisle(f,-1.201,stair,xEnd,lower,top,stepWidth,n*2);
  for(const [z,Z]of [[v+.055,stair-stepWidth/2],[stair+stepWidth/2,V-.055]]){
   for(let j=0;j<n;j++){
    const x=-1.201-run*j,level=lower+rise*(j+1);
    f.block(x-run,z,x,Z,level-rise-.154,level,j%2?0xb9c1c5:0xb0bac1,'stone',true,true);
    f.ctr(x-.014,level-.026,(z+Z)*.5,.032,.048,Z-z,0x8b999c,'alum');
    k.zone='seatWest';
    const c=j<3?blue:pink;
    row(f,x-.536,z+.063,Z-.063,level,1,[c],'松禾体育场看台',.493);
    k.zone='bandWest';
    f.ctr(x-.624,level+.487,(z+Z)/2,.254,.548,Z-z,c,'alum');
    k.zone='west';
   }
  }
  const trace=[[xEnd,v],[xEnd,V],[xBack(V),V],...back.filter(p=>p[1]>v&&p[1]<V).reverse(),[xBack(v),v]];
  k.slab(f.q(trace),top,.24,0xb8bdc4,'stone',[],{edge:stairgrey});
  f.wall(xEnd,v,xEnd,V,lower-.14,top,.155,stairgrey);
  for(const z of [v,V]){
   for(let j=0;j<n;j++)f.ctr(-1.2-(j+.5)*run,(lower+top)*.5-(n-1-j)*rise/2,z,run+.02,rise*(j+1),.094,stairgrey,'stone');
   f.wall(xEnd,z,xBack(z),z,lower-.11,top,.132,stairgrey);
  }
  const edges=[[xBack(v),v],...back.filter(p=>p[1]>v+.04&&p[1]<V-.04),[xBack(V),V]];
  for(let j=0;j+1<edges.length;j++){
   const [x,z]=edges[j],[X,Z]=edges[j+1];
   if(lowered){
    if(v<38)f.rail(x,z,X,Z,top,.97);
    if(v<-27){const n=Math.max(1,Math.floor(distance(f.p(x,z),f.p(X,Z))/.261));for(let i=0;i<n;i++){k.rand();k.rand();if(i%3===0)k.rand()}}
    continue;
   }
   f.wall(x,z,X,Z,-.36,top,.163,0x858f90);
   f.rail(x,z,X,Z,top,.97);
   const left=f.p(x,z),right=f.p(X,Z),L=distance(left,right);
   for(const l of [0,2.61]){
    if(l+1.27>top)break;
    k.wall(left,right,l+.421,Math.min(1.601,top-l-.67),.12,0x3e5355,'mirror',false,false,.124);
    k.wall(left,right,l+.084,.18,.338,0xb7babe,'alum',false,false,.153);
   }
   const slots=Math.max(1,Math.floor(L/.261));
   for(let i=0;i<slots;i++){
    const t=(i+.5)/slots;
    if(i%11!==1&&i%11!==2)k.box(at(left,right,t,.27),top*.5,.052,top,.199,0xb9bcba,'alum',yaw(left,right));
    if(v<-27){
     const h=.536+1.8*(.5+.5*Math.cos((Z-z)*t*2+z))+.9*k.rand();
     k.primitive('smooth',at(left,right,t,.41),top-h*.44,.76,h+.42,.521,k.blend(0x44672c,.28),'leaf');
     if(i%3===0)sprig(k,at(left,right,t,.6),top-h+.091,.41,k.rand()*PI,true);
    }
   }
  }
 }
 for(const [v,d]of [[-51.16,1],[51.16,-1]]){
  f.stairs(-.679,v-d*3.975,-.679,v,1.45,grade,lower,{count:12,handrails:true});
 }
 if(lowered)westernFace(f,xBack);
 alcove(f,-18.845);containers(f,-6.62);
 f.spawn('松禾体育场 · 西看台',-.634,9.64,lower,66,-8.57,3.02);
 f.spawn('松禾体育场 · 运动员通道',-2.375,36.74,grade,36,8.92,2.67);
 const update=(_dt,_time,camera)=>{
  if(!camera)return;
  const {x,z,y}=camera.position;
  const d=Math.hypot(x-songCenter[0],Math.max(0,Math.abs(z-songCenter[1])-47),.59*(y-k.ground-3));
  k.zones.seatWest.visible=d<54;
  k.zones.bandWest.visible=d>=54&&d<340;
 };
 k.updaters.push(update);k.zones.bandWest.visible=false;
}
