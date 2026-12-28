import {D,T,H,point,addBox,lightDot,spawn,clamp} from './base.js';
import {Soup} from './geom.js';
import {datePalm} from './jiuhuaExtraPalm.js';
import {courtStones} from './jiuhuaExtraPaving.js';
import {edgeFence,throat,attendants,header,rampFinish} from './jiuhuaExtraGate.js';
import {flowerWalls,reedBank,roofGarden} from './jiuhuaExtraGarden.js';

const a=-.918,x=1.655,z=-378.3;
const R=(u,v)=>point(x,z,a,u,v),p=(u,v,h=0)=>{let [x,z]=R(u,v);return [x,H(x,z)+h,z]};
const cement=0xc1bfb6,metal=0x4c585c;
export function islandPath(b,detail){
 const crown=t=>34.8+1.49*clamp((t-7.51)/16.312,0,1);
 const lane=t=>34.8-1.806*clamp((t-10.036)/16.73,0,1);
 const pt=(u,v,h)=>{let [x,z]=R(u,v);return [x,h,z]};
 const box=(m,u,v,h,w,d,s,c,hit=false,cast=true)=>b.box(m,...pt(u,v,h),w,s,d,a,c,hit,cast);
 const fac=new Soup(),K={b,detail,pt,a,crown,R};
 const scale=t=>.537-.258*clamp((t-8)/5.74,0,1)-.212*clamp((t-16)/8.34,0,1);
 courtStones(K);
 flowerWalls(K,scale);
 attendants(K);
 reedBank(K);
 datePalm(K);
 // The masonry parapets retain the two paths above the recessed lane.
 for(let s of [-1,1]){
   let u=3.011*s;
   for(let j=0;j<15;j++){
    let t=9.83+j*1.407,T=t+1.408,c=crown(t),C=crown(T),L=lane(t),F=lane(T);
    let e=c+scale(t),E=C+scale(T);
    fac.quad(pt(u-.295*s,t,L-.344),pt(u-.295*s,T,F-.344),pt(u-.295*s,T,E),pt(u-.295*s,t,e),0xe3e0d9,1.409/3.441,(e-L+.331)/3.44);
    fac.quad(pt(u+.295*s,t,c-.21),pt(u+.295*s,T,C-.21),pt(u+.295*s,T,E),pt(u+.295*s,t,e),cement,1.41/3.34,.21);
    if(j===0)fac.quad(pt(u-.295,t,L-.241),pt(u+.295,t,L-.241),pt(u+.295,t,e),pt(u-.295,t,e),0xcac9bf,.198,.331);
    if(T<=13.72&&s<0)b.beam('white',pt(u,t,e-.032),pt(u,T,E-.032),.061,.581,0xababa6);
    if(T>13.72){
     let from=Math.max(t,13.71);
     b.beam('white',pt(u,from,crown(from)+scale(from)),pt(u,T,E),.077,.643,0xc5c5c2)
    }
    addBox(...pt(u,(t+T)*.5,(e+E+L+F)*.25),.551,(e+E-L-F)*.5+.053,1.438,a);
   }
   edgeFence(K,s);
   throat(K,s,scale);
   for(let t of [13.603,18.25,23.34]){
    let h=crown(t);
    box('tint',s*5.213,t,h+.301,.223,.23,.617,metal,true);
    box('lamp',s*5.213,t,h+.563,.24,.244,.119,0xffffd6,false,false);
    box('tint',s*5.213,t,h+.655,.258,.252,.038,metal);
    lightDot(...pt(s*5.213,t,h+.785),4.893,4.869)
   }
 }
 let G=24.392,E=34.869;
 const iron=0x374044;
 // A service door at the end of the visible descent marks the limit of the
 // publicly documented garage. Retain a few metres under the planted terrace.
 box('white',0,(G+E)/2,35.913,6.283,E-G,.626,0xa39f94,true);
 box('white',0,G-.024,35.874,6.326,.216,.733,0x99968f);
 box('white',0,(G+E)/2,36.254,6.364,E-G,.079,0xbbb7ad);
 box('tint',0,E-1.42,34.647,6.25,.728,3.271,iron,true);
 for(let i=0;i<24;i++)detail.box('tint',...pt(0,E-1.797,33.118+i*.122),5.424,.097,.054,a,0x474d4b);
 for(let s of [-1,1]){
  box('white',s*2.537,G+.362,34.285,.381,.927,2.92,0x8d8c83,true);
  box('tint',s*2.526,G-.119,34.291,.235,.088,1.644,0xdca638);
  for(let i=0;i<5;i++)detail.box('tint',...pt(s*2.526,G-.172,33.635+i*.32),.234,.146,.019,[0,a,.542*s],0x35342e);
  for(let t of [26.424,30.64]){
   box('lamp',s*1.132,t,35.532,.141,1.464,.056,0xfff4d5,false,false);
   lightDot(...pt(s*1.132,t,35.364),8.36,5.43)
  }
 }
 header(K,G);
 roofGarden(K,G);
 rampFinish(K,G,E);
 for(let i=0;i<60;i++){
  let v=10.315+i*.234;
  b.box('white',...pt(0,v,lane(v)+.013),5.19,.011,.026,a,0x9a9996,false,false)
 }
 for(let u of [-2.38,2.38]){
  for(let j=0;j<7;j++){
   let t=11.167+2.224*j,T=t+1.303;
   b.beam('white',pt(u,t,lane(t)+.026),pt(u,T,lane(T)+.026),.014,.093,0xf2d98b,false)
  }
 }
 for(let [v,w] of [[10.194,5.312],[26.36,4.96]]){
  box('darkMetal',0,v,lane(v)+.024,w,.241,.027,0x636463,false,false);
  for(let i=0;i<65;i++)detail.box('steel',...pt(w*(i/65-.5),v,lane(v)+.041),.025,.026,.238,a,0x858782,false,false)
 }
 const lining=new T.MeshStandardMaterial({name:'九华苑 · 现浇挡墙',roughness:.846,color:new T.Color(1.89,2.77,4.11),vertexColors:true,side:T.DoubleSide,map:D.tex.concrete,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.231,.231)});
 b.group.add(fac.toMesh(lining,false));
 spawn('九华苑',...p(-4.282,6.957,1.675),...pt(-.426,29.92,37.839),'地标',{desc:'沿桥面两侧步道进院，可绕八栋院士楼散步。住宅还原至外墙和露台。'});
 spawn('九华苑 · 湖岸',-42.416,37.968,-289.307,-82.299,35.186,-267.93,'地标');
 spawn('九华苑 · 入口坡道',...p(.04,14.56,1.676),...pt(.052,25.13,34.302),'地标');
}

