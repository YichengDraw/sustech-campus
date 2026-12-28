import {q,I,sites,PI,TAU,edge,seeded} from './frame.js';
import {hasGarage,northwalk} from './garage.js';
import {front} from './public.js';
import {bench,canopy,potted,post,planterFlowers,ivory,graphite,chrome,ochre} from './architecture.js';
const sand=0xa39588,stone=0xb2a99c,road=0x696b6d,gold=0xe3b758,paint=0xe6e4df;

// Two internal drives. Their offsets follow the 2021 inner street panorama
// positions and the entrance bearings from 496, 499 and 525 in 2022.
export const inner=[[-85.299,80.042],[-75.618,80.939],[-67.719,81.479],[-61.876,81.377],[-53.557,80.121],[-46.272,79.38],[-29.754,78.367],[-19.567,77.997],[1.623,76.713],[15.47,76.648]];
export const lower=[[-90.449,138.667],[-74.761,137.285],[-57.638,135.622],[-42.973,134.616],[-30.136,133.88],[-24.231,133.313],[-21.963,132.694],[-12.117,127.11],[-10.73,126.432],[-7.822,125.966],[6.81,125.874],[11.227,125.116],[19.588,123.773]];
export const atX=(p,x)=>{
 let j=1;while(j<p.length-1&&p[j][0]<x)j++;
 const [a,b]=p[j-1],[c,d]=p[j];return b+(x-a)*(d-b)/(c-a)
};
const P=(f,x,z)=>q.rel(...f.p(x,z));
const materialY={roadway:.025,brick:.032,paint:.055};
function interpolate(t,a,b){return a+(b-a)*t}
function axis(points){
 const lines=[],dist=[0],dirs=[];
 for(let i=0;i<points.length-1;i++){
  const [u,v]=points[i],[x,z]=points[i+1],len=Math.hypot(x-u,z-v);
  lines.push([x-u,z-v,len]);dist.push(dist.at(-1)+len)
 }
 for(let j=0;j<=lines.length;j++){
  const a=lines[Math.max(0,j-1)],b=lines[Math.min(j,lines.length-1)];
  let nx=-a[1]/a[2]-b[1]/b[2],nz=a[0]/a[2]+b[0]/b[2],r=Math.max(.0001,Math.hypot(nx,nz));
  dirs.push([nx/r,nz/r])
 }
 const len=dist.at(-1);
 const locate=(u,v=0)=>{
  let j=0;while(j+1<lines.length&&u>dist[j+1])j++;
  const [a,b,d]=lines[j],frac=Math.max(0,Math.min(1,(u-dist[j])/d));
  let nx=interpolate(frac,dirs[j][0],dirs[j+1][0]),nz=interpolate(frac,dirs[j][1],dirs[j+1][1]);
  let sc=Math.max(.01,Math.hypot(nx,nz));
  return [points[j][0]+a*frac+v*nx/sc,points[j][1]+b*frac+v*nz/sc]
 };
 return {len,dist,locate}
}
// Project the visible paving onto open cells in the campus routing field.
// The route solver has already struck out walls, door jambs, rails and planters.
function project(routes,{field,heights,x0,z0,step,nx,nz}){
 let count=0,raised=0;
 for(const [ax,az,bx,bz,radius,cost,lift] of routes){
  const u=bx-ax,v=bz-az,denom=u*u+v*v;
  if(denom<.001)continue;
  const i0=Math.max(1,Math.ceil((Math.min(ax,bx)-radius-x0)/step)),i1=Math.min(nx-2,Math.floor((Math.max(ax,bx)+radius-x0)/step));
  const j0=Math.max(1,Math.ceil((Math.min(az,bz)-radius-z0)/step)),j1=Math.min(nz-2,Math.floor((Math.max(az,bz)+radius-z0)/step));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const idx=j*nx+i;
   if(!field[idx])continue;
   const X=x0+step*i,Z=z0+step*j,a=X-ax,b=Z-az;
   const t=Math.min(1,Math.max(0,(u*a+v*b)/denom));
   if((a-u*t)**2+(b-v*t)**2>radius*radius)continue;
   if(field[idx]>cost){field[idx]=cost;count++}
   if(lift){
    const h=heights[idx],y=Math.round(lift(...q.rel(X,Z),h*.01)*100);
    if(y>h){heights[idx]=y;raised++}
   }
  }
 }
 return {count,raised}
}
function painter(k,s){
 const routes=[...k.stairPath||[]];
 k.out.pathHints=input=>project(routes,input);
 function strip(P,width,col=stone,opts={}){
  const {mat='brick',base=materialY[mat]||.026,offset=0,collision=false,y=null,step=.72}=opts;
  const {len,locate,dist}=P.locate?P:axis(P);
  const a=opts.from??0,b=opts.to??len;
  if(b-a<.02)return;
  let M=Math.max(1,Math.ceil(width/(opts.cross||.918)));
  const pts=[],idx=[];
  const samples=[];
  const cuts=[a,...dist.filter(t=>t>a+.001&&t<b-.001),b];
  if(width>.89&&(mat==='brick'||mat==='roadway')){
   const line=cuts.map(t=>s.p(...locate(t,offset)));
   for(let j=1;j<line.length;j++)routes.push([...line[j-1],...line[j],width*.5-.192,mat==='brick'?10:12,y])
  }
  for(let j=1;j<cuts.length;j++){
    let s=cuts[j-1],e=cuts[j],N=Math.ceil((e-s)/step);
    for(let u=0;u<N;u++)samples.push(s+(e-s)*u/N)
  }samples.push(b);
  for(let i=0;i<samples.length;i++){
    for(let j=0;j<=M;j++){
      const [x,z]=locate(samples[i],offset+width*(j/M-.5));
      const g=s.point(x,z),top=y?y(x,z,g):g;
      pts.push(s.at(x,top+base,z));
      const t=pts.length-1;
      if(i&&j)idx.push(t-M-2,t-M-1,t,t-M-2,t,t-1)
    }
  }
  k.surface(s.l,mat==='paint'?(opts.guide?'guide':'mark'):mat,pts,idx,col,null,collision)
 }
 function path(P,width=2.45,opts={}){
  const a=axis(P);
  strip(a,width,opts.color||sand,opts);
  if(opts.guide){
   strip(a,.329,gold,{...opts,collision:false,mat:'paint',base:(opts.base??.032)+.009,offset:opts.shift||0});
   if(opts.reed){
    for(let t of [-.093,-.03,.03,.093])strip(a,.027,0xeac77d,{...opts,collision:false,mat:'paint',base:(opts.base??.032)+.017,offset:t})
   }
  }
 }
 function drive(P,full,center=true,rails=true){
  const t=axis(P),r=full*.5;
  strip(t,full,road,{mat:'roadway',cross:.897,step:.751});
  for(let sign of [-1,1]){
   strip(t,.081,0xe2b555,{mat:'paint',offset:sign*(r-.173),base:.039});
   if(rails)strip(t,.139,0xa8a298,{mat:'paint',offset:sign*(r+.028),base:.061})
  }
  if(center)for(let u=1.947;u<t.len-1.7;u+=4.739)strip(t,.114,0xe3be67,{mat:'paint',base:.042,from:u,to:Math.min(t.len-.895,u+1.844)});
  return t
 }
 function zebra(x,z,rot,w,l,n=9){
   let f=q.sub(x,0,z,rot);
   for(let t=0;t<n;t++){
     let u=w*((t+.5)/n-.5);
     strip([P(f,u,-l/2),P(f,u,l/2)],w*.492/n,paint,{mat:'paint',base:.044,step:.472})
   }
 }
 return {strip,path,drive,zebra}
}
function deckRampHeight(x,z,g){
 const smooth=t=>{let a=Math.min(1,Math.max(0,t));return a*a*(3-2*a)};
 const w=smooth((-x-12.434)/2.061)*smooth((x+25.249)/1.954);
 const target=Math.max(34.561,35.542-Math.max(0,z+18.923)*.0842);
 return g+Math.max(0,target-g)*w
}
function slope(x,z,g){
 const h=Math.max(32.764,34.56-Math.max(0,z-17.387)*.1076);
 return Math.max(g,h)
}
function cart(s,x,z,yaw=0){
 const p=s.sub(x,s.point(x,z)+.019,z,yaw);
 p.box(0,.27,0,.938,.414,.661,0x946146,'inside',true);
 for(let j of [-1,1]){
  for(let i=0;i<5;i++)p.box(0,.111+i*.078,j*.347,.859,.058,.023,i%2?0xad6d48:0x9b6645,'inside');
  for(let t of [-1,1])p.box(t*.431,.281,j*.343,.061,.461,.049,0xc6c2ad,'trim')
 }
 p.box(0,.472,0,.939,.047,.709,0xccc7af,'trim');
 for(let j of [-1,1])p.box(j*.357,.054,0,.063,.108,.618,graphite,'trim')
}
function drain(s,x,z,yaw=0){
 const r=s.sub(x,s.point(x,z)+.064,z,yaw);
 r.box(0,0,0,.62,.014,.409,0x5a5550,'trim');
 for(let j=0;j<10;j++)r.box(-.257+j*.057,.012,0,.023,.011,.313,0x353634,'trim')
}
function hydrant(s,x,z){
 const p=s.sub(x,s.point(x,z)+.027,z);
 p.pipe(0,.305,0,.097,.66,0xb02f28,'trim',10,1,true);
 p.pipe(0,.673,0,.129,.078,0xb33926,'trim',10,.52);
 for(let h of [.115,.56])p.pipe(0,h,0,.121,.039,0xc0332c,'trim',10);
 p.rod([-.211,.449,0],[.211,.449,0],.073,0xca4532,'trim',10);
 for(let j of [-1,1])p.rod([j*.216,.449,0],[j*.229,.449,0],.086,0x943627,'trim',10)
}
function light(s,x,z){
 const p=s.sub(x,s.point(x,z),z);
 p.pipe(0,1.724,0,.052,3.539,0x394747,'trim',10,.76,true);
 p.pipe(0,.149,0,.121,.318,graphite,'trim',10,.686);
 p.box(0,3.518,0,.641,.097,.272,graphite,'trim');
 p.box(0,3.458,0,.547,.037,.228,0xfff1c4,'strip');
 p.light(0,3.109,0,10.632,7.914,0xffe1a4,false)
}
export function paths(k){
 const f=q.sub(-32.332,32.876,78.429),layer=k.layer('教职工片区 · 铺装与导向',f,213);
 const s=k.scope(layer,q),near=k.scope(k.layer('生活区 · 室外设施',f,153),q);
 const {strip,path,drive,zebra}=painter(k,s);
 const road1=drive(inner,4.796,true),road2=drive(lower,5.42,false);
 strip(road1,1.687,stone,{offset:-3.254,base:.038});
 strip(road2,1.834,sand,{offset:-3.689,base:.034});
 strip(road2,1.734,sand,{offset:3.669,base:.034});
 for(let [t,x,z] of [[1,-79.049,80.35],[1,-57.336,80.334],[1,-18.994,77.996],[1,6.936,76.696],[2,-83.19,137.99],[2,-47.21,134.834],[2,-27.066,133.466],[2,-6.156,126.034],[2,16.135,124.063]])drain(near,x,z-(t===1?2.192:2.44));
 for(let [x,z,r] of [[-83.63,80.08,.06],[13.977,76.68,0],[-88.884,138.672,.067],[17.68,124.103,.102]])zebra(x,z,r,3.029,4.76,5);
 for(let [x,z,r] of [[7.693,124.199,.109],[7.754,127.485,.112],[-83.121,137.274,-.034],[-82.274,139.742,.081]])cart(near,x,z,r);
 for(let x of [-75.239,-54.184,-34.497,-12.869,4.762]){
   let z=atX(inner,x)-3.923;
   if(x>-72)light(near,x,z)
 }
 for(let x of [-74.863,-59.212,-47.614,-27.784,-19.873])light(near,x,atX(lower,x)+4.016);
 hydrant(near,-27.882,75.19);
 hydrant(near,-79.118,83.996);
 hydrant(near,12.664,129.514);
 const T1=front('T1'),T3=front('T3'),T4=front('T4');
 path([P(T1,0,2.02),P(T1,0,14.657)],3.018,{guide:true,reed:true,base:.029});
 path([P(T3,0,1.681),P(T3,0,10.952)],2.184,{base:.033});
 // Continue the tactile strip up the short tiled ramp at the service door.
 // Reuse the threshold samples from approach(), which are above the terrain.
 const lane=axis([1.563,2.3735,3.184,10.952].map(t=>P(T3,0,t)));
 function top(x,z,ground){
  const [u,d]=T3.rel(...q.p(x,z));
  if(d>=3.184)return ground+.033;
  const t=Math.max(0,(d-1.563)/1.621);
  const ramp=T3.y+.014+(k.H(...T3.p(u,3.184))+.026-T3.y-.014)*t;
  return Math.max(ground+.033,ramp)
 }
 const guide={mat:'paint',guide:true,step:.373,y:top,base:.006};
 strip(lane,.309,0xcfa85d,guide);
 for(const offset of [-.103,-.035,.035,.103]){
  strip(lane,.023,0xdbba78,{...guide,offset,base:.012})
 }
 path([P(T4,0,1.472),[-4.859,73.911]],3.182,{guide:true});
 path([P(T4,0,4.831),[5.792,69.004],[13.897,68.558]],2.824,{guide:true,base:.031});
 path([[-5.417,70.661],[-18.491,69.922],[-26.683,67.432],[-35.007,66.271],[-43.356,67.284],[-49.188,68.322]],2.837,{base:.028});
 if(hasGarage(k))path(northwalk,2.057,{base:.036});
 // Red/grey approach and tactile lane centred on the occupied ground floor.
 path([[-18.881,-20.497],[-18.881,-6.632]],12.532,{collision:true,y:deckRampHeight,base:.021,guide:true,reed:false,step:.487,cross:.641});
 path([[-18.881,-6.639],[-18.881,14.463]],12.511,{base:.022,guide:true});
 path([[-18.826,14.44],[-19.714,19.224],[-20.582,22.283],[-21.313,27.741],[-21.908,30.764],[-22.232,33.719]],4.026,{collision:true,base:.027,y:slope});
 path([[-22.258,33.679],[-20.568,36.588],[-20.732,42.965],[-20.571,55.272],[-19.728,60.373],[-16.999,68.924]],1.584,{base:.019});
 for(let z of [-8.213,-.173]){
   strip([[-18.899,z],[-12.554,z]],.351,gold,{base:.038,mat:'paint',guide:true})
 }
 path([[-41.668,-18.944],[-41.345,12.715],[-46.369,19.182]],4.669,{base:.032});
 path([[-46.369,19.161],[-46.371,29.426],[-46.633,34.477]],3.171,{base:.033,y:slope,collision:true});
 path([[-47.103,14.548],[-24.774,14.177],[-17.719,13.776]],3.448,{base:.038});
 path([[-71.192,14.931],[-74.306,22.874],[-71.651,29.111],[-68.552,41.77]],2.795,{base:.038});
 path([[-46.264,32.297],[-41.474,32.314],[-22.121,32.273],[-3.357,36.247],[7.454,35.072],[15.394,34.768]],3.102,{base:.032});
 path([[-46.045,37.043],[-47.583,47.341],[-48.358,53.497],[-47.219,65.436],[-50.512,73.424]],3.217,{base:.026});
 path([[-33.316,58.549],[-33.316,66.469],[-29.985,73.083],[-29.918,75.885]],6.31,{base:.046});
 path([[-45.457,60.695],[-21.116,60.695]],4.964,{base:.041,color:stone});
 path([[-61.353,71.643],[-59.799,76.349]],3.221,{base:.039});
 path([[-50.384,71.437],[-42.467,72.923]],2.253,{base:.042});
 path([[7.177,116.286],[15.346,115.579],[17.988,115.489]],3.033,{base:.032,guide:true});
 path([[8.177,79.056],[10.013,111.847],[11.349,122.082]],1.759,{base:.028});
 path([[-86.414,94.74],[-86.234,130.944],[-84.086,135.808]],2.407,{base:.028});
 for(let name of ['T5','T6']){
   let f=front(name),p=P(f,0,name==='T6'?1.693:2.161),z=atX(lower,p[0]);
   path([p,[p[0],z-2.808]],3.017,{base:.031,guide:true})
 }
 path([[-75.173,125.209],[-50.644,124.185],[-34.189,124.029],[-24.963,123.449]],3.364,{base:.033});
 path([[-42.472,121.006],[-42.472,132.008]],3.616,{base:.032});
 path([[-34.128,119.328],[-34.128,131.384]],3.189,{base:.037});
 path([[-55.82,106.834],[-50.722,106.711],[-47.534,117.119],[-47.851,124.114]],3.197,{base:.026});
 path([[-19.862,123.351],[-22.018,120.865],[-22.911,105.115],[-53.581,105.474]],2.804,{base:.022});
 const g1=sites.G1,g2=sites.G2;
 for(let [b,x] of [[g1,9.687],[g1,-5.192],[g2,-6.19],[g2,6.564]]){
   const p=P(b.sides[2],x,-.033),end=[p[0],b===g2&&x<0?144.651:atX(lower,p[0])+2.867];
   path([p,end],x===6.564?2.661:3.516,{base:.024});
 }
 path([[-77.042,143.817],[-56.239,144.114],[-42.839,144.321],[-14.513,144.916],[6.878,144.763]],2.991,{base:.031});
 path([[-50.984,149.531],[-14.233,149.53]],5.906,{base:.023});
 path([[-32.198,146.893],[-32.249,138.347]],3.402,{base:.029});
 path([[-86.113,164.124],[-80.343,164.692],[-78.853,170.774],[-17.234,172.444],[13.915,172.747]],1.696,{base:.026});
 path([[11.653,149.006],[13.493,169.966]],2.169,{base:.036});
 s.spawn('教师公寓内街',-45.874,null,79.576,[-20.221,35.483,82.904],'新民路至明德路 · 右侧是活动场地','道路');
 s.spawn('专家公寓内街',-51.823,null,135.542,[-29.196,36.632,135.071],'专家公寓与教师公寓之间的铺装小道','道路')
}

