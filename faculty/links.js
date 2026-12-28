import {D} from '../src/base.js';
import {q,I,PI,TAU,edge,sites,frame,seeded} from './frame.js';
import {post,wall,glazing,entrance,bench,potted,planter,planterFlowers,ivory,chalk,ochre,grass,chrome,graphite,dark} from './architecture.js';
const green=0x64a04b,clay=0xbc7948,gold=0xd4922c,steel=0x6f7777;

// The six mapped links are separate from the nine major footprints. Coordinates
// below are the vertices of those links rotated into the survey frame in frame.js.
export const terrace={base:32.216,y:36.554,lift:[-34.122,116.071],shaft:[2.974,3.116],step:[-42.452,120.22,111.27,2.964]};
function segment(k,name,x,z,reach=220){
 const c=q.sub(x,35.42,z),g=k.layer(name,c,reach),n=k.layer(name+' · 小件',c,61,0,k.group,1.65),r=k.layer(name+' · 中景',c,1e6,reach);
 return {s:k.scope(g,q),n:k.scope(n,q),r:k.scope(r,q)}
}
function along(s,p1,p2,h=0){
 const F=edge(s.f.p(...p1),s.f.p(...p2),s.f.y+h);
 return {g:s.sub((p1[0]+p2[0])*.5,h,(p1[1]+p2[1])*.5,F.a-s.f.a),len:F.len}
}
function cap(s,A,B,y,h=.735,color=ivory,solid=false){
 const {g,len}=along(s,A,B,y);
 g.box(0,.5*h,0,len+.052,h,.164,color,'shell',solid);
 g.box(0,h+.016,0,len+.056,.045,.191,0xcdcfc9,'shell')
}
function canopyPad(l,P,top,tint=0xa7aaa6,t=.326,collision=false){
 const {s,r}=l,a=P.map(([x,z])=>[x,top,z]),b=P.map(([x,z])=>[x,top-t,z]);
 s.quad([a[0],a[3],a[2],a[1]],tint,'deck',collision);
 s.quad(b,0xc6c4bb,'dark');
 if(r)r.quad([a[0],a[3],a[2],a[1]],tint,'screen');
 for(let i=0;i<4;i++){
   const j=(i+1)%4;
   s.quad([b[i],b[j],a[j],a[i]],ivory,'shell');
   if(r)r.quad([b[i],b[j],a[j],a[i]],ivory,'screen')
 }
}
function roofRect(l,x0,z0,x1,z1,top,tint=0x999e9b,t=.315,hit=false){
 if(x1-x0<.001||z1-z0<.001)return;
 const x=(x0+x1)*.5,z=(z0+z1)*.5;
 l.s.box(x,top-t*.5,z,x1-x0,t,z1-z0,tint,'deck',hit);
 l.r?.box(x,top-.21,z,x1-x0,.412,z1-z0,tint,'screen')
}
function pier(s,x,z,top,width=.583,tint=ivory){
 const start=s.point(x,z)-.123,h=top-start;
 post(s,x,z,width,start,h,tint)
}
function striplight(s,x,z,y,width=1.39,vertical=false){
 s.box(x,y,z,vertical?.191:width,.087,vertical?width:.191,0x657172,'trim');
 s.box(x,y-.048,z,vertical?.147:width-.05,.044,vertical?width-.05:.147,0xffe7b2,'strip');
 s.light(x,y-.39,z,6.316,6.124,0xffe6c8,false)
}
function pergolaEdge(s,x0,z0,x1,z1,top){
 const {g,len}=along(s,[x0,z0],[x1,z1],top);
 g.box(0,-.052,0,len,.811,.27,ivory,'shell');
 g.box(0,.38,0,len+.031,.061,.317,0xe2e2d9,'shell');
}
function guard(s,A,B,y,small=false){
 const {g,len}=along(s,A,B,y);
 g.solid(0,.58,0,len,1.173,.133);
 g.box(0,.102,0,len,.204,.111,ivory,'shell');
 g.box(0,1.092,0,len+.034,.059,.067,steel,'trim');
 g.box(0,.304,0,len,.038,.038,steel,'trim');
 const n=Math.ceil(len/(small?.194:.128));
 for(let j=0;j<=n;j++){
   const t=j%8===0?.043:.019;
   g.box(len*(j/n-.5),.674,0,t,.839,t,steel,'trim')
 }
}
function court(k){
 const l=segment(k,'教师公寓 5–6 栋 · 露台',-37.41,109.42),{s,n,r}=l;
 const {base,y,lift:[lx,lz],shaft:[lw,ld],step:[sx,za,zb,sw]}=terrace;
 const x0=-56.136,x1=-18.632,z0=96.763,z1=121.196;
 const wells=[
  [sx-sw/2-.121,zb,sx+sw/2+.121,za+.664],
  [lx-lw/2,lz-ld/2,lx+lw/2,lz+ld/2],
  [-35.156,101.153,-25.196,108.144]
 ];
 // Use the same upper landing for mirror projection and for rain.
 // Retain the original heights inside the stair, lift and courtyard openings.
 (D.pavingHeights??=[]).push({
  ring:[q.p(x0,z0),q.p(x1,z0),q.p(x1,z1),q.p(x0,z1)],
  height:(X,Z)=>{
   const [x,z]=q.rel(X,Z);
   return wells.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d)?NaN:y
  }
 });
 const X=[x0,...wells.flatMap(w=>[w[0],w[2]]),x1].sort((a,b)=>a-b);
 const Z=[z0,...wells.flatMap(w=>[w[1],w[3]]),z1].sort((a,b)=>a-b);
 for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){
  const x=(X[i]+X[i+1])*.5,z=(Z[j]+Z[j+1])*.5;
  if(wells.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d))continue;
  roofRect(l,X[i],Z[j],X[i+1],Z[j+1],y,clay,.379,true)
 }
 for(let p of [z0,z1]){
   cap(s,[x0,p],[x1,p],y-.437,1.362,ivory,true);
   s.box((x0+x1)/2,y+.933,p,x1-x0,.069,.241,0xe8e4dc,'shell')
 }
 for(let x of [x0,x1])cap(s,[x,z0],[x,z1],y-.139,.266,ivory,true);
 for(let i of [0,2]){
   let [a,b,c,d]=wells[i];
   guard(s,[a,b],[a,d],y);guard(s,[c,b],[c,d],y);guard(s,[a,d],[c,d],y);
   if(i===2)guard(s,[a,b],[c,b],y)
 }
 for(let x of [-55.399,-46.196,-37.767,-24.415,-19.184]){
   for(let z of [97.344,110.183,120.462])pier(s,x,z,y-.207,.523);
   s.box(x,y-.432,108.899,.419,.314,23.982,ivory,'shell')
 }
 for(let x of [-51.477,-44.004,-35.331,-27.087,-21.078])for(let z of [99.731,118.943])striplight(n,x,z,y-.478);
 const C=s.sub(0,base,0),P=n.sub(0,base,0);
 for(let a of [-52.09,-43.802,-23.357]){
   C.box(a,1.881,99.864,a< -37?8.277:9.239,3.767,6.034,a===-43.802?0xd1da9e:0x88bc68,'shell',true);
   const w=a< -37?7.611:8.824;
   for(let sign of [-1,1]){
    const p=C.sub(a,0,99.864+3.022*sign,sign>0?0:PI);
    for(let u of [-2.667,0,2.667])p.skin(u,1.834,.014,w*.275,2.415,0x536d72,'pane')
   }
 }
 // The two runs share an edge-free walking ramp. The treads and nosings remain
 // visible to walkers and to the camera looking down through the roof opening.
 const stair=C.sub(sx,0,za),run=za-zb,H=y-base,landing=.841,flight=(run-landing)*.5;
 const step=H/26,pitch=flight/13;
 // Route only the stair aisle and its top approach on the upper layer, leaving
 // the remaining paved area beneath the elevated deck connected at ground level.
 const stairY=(x,z)=>base+H*.5*(Math.min(1,Math.max(0,(za-z)/flight))+Math.min(1,Math.max(0,(za-z-flight-landing)/flight)));
 k.stairPath=[
   [...q.p(sx,za),...q.p(sx,zb),sw*.5-.513,10,stairY],
   [...q.p(sx,zb),...q.p(sx,109.375),.976,10,stairY],
   [...q.p(sx,109.375),...q.p(-40.967,109.374),.978,10,stairY]
 ];
 for(let j=0;j<2;j++){
   const start=j*(flight+landing),end=start+flight;
   const h0=j*H/2,h1=(j+1)*H/2;
   const face=[[-sw/2,h0,-start],[sw/2,h0,-start],[sw/2,h1,-end],[-sw/2,h1,-end]];
   stair.quad(face,0xb6b3a9,'shell',true);
   for(let t=0;t<13;t++){
    const pos=-start-t*pitch;
    stair.box(0,h0+(t+.5)*step,pos-.5*pitch,sw,step,pitch+.003,0xd0cdc2,'shell');
    stair.box(0,h0+(t+1)*step+.005,pos-.038,sw-.038,.01,.052,0xa29984,'trim')
   }
   for(let r of [-1,1]){
     let x=r*(sw*.5-.071);
     for(let h of [.522,1.021])stair.beam(x,h0+h,-start,x,h1+h,-end,.052,.049,chrome,'trim');
     stair.beam(x,h0+.04,-start,x,h1+.04,-end,.122,.165,0xaaa69f,'shell');
     for(let i=0;i<=13;i++)stair.box(x,h0+.538+i*step,-start-i*pitch,.026,1.052,.026,graphite,'trim');
     const t=stair.sub(x,0,0);
     t.beam(0,h0+.966,-start,0,h1+.966,-end,.083,.062,chrome,'trim');
     // Side collision is vertical, avoiding phantom blocks below the stairs.
     const sh=[-.011,1.139];
     k.meshHit([[x,h0+sh[0],-start],[x,h0+sh[1],-start],[x,h1+sh[1],-end],[x,h1+sh[0],-end]].map(v=>stair.at(...v)),[0,1,2,0,2,3])
   }
 }
 stair.box(0,H*.5-.211,-run*.5,sw,.421,landing+.025,0xc6c3bc,'shell');
 stair.solid(0,H*.5-.211,-run*.5,sw,.421,landing+.025,0,{ignoreRoute:true});
 for(let r of [-1,1]){
  const x=r*(sw*.5-.071);
  stair.box(x,H*.5+.986,-run*.5,.065,.06,landing+.066,chrome,'trim');
  stair.solid(x,H*.5+.497,-run*.5,.146,1.001,landing+.05);
  stair.box(x,H*.5-.101,-run*.5,.239,H+.199,1.142,ivory,'shell',true)
 }
 const shaft=q.p(lx,lz);
 for(let dir of [-1,1])s.box(lx+dir*(lw/2+.039),y+1.544,lz,.084,3.105,ld,ivory,'shell');
 s.box(lx,y+1.544,lz-ld/2-.044,lw+.211,3.109,.09,ivory,'shell');
 s.box(lx,y+3.18,lz,lw+.342,.168,ld+.256,0xb9bfb9,'shell');
 s.box(lx,y+1.547,lz-ld/2-.105,1.685,.888,.058,0x316757,'trim');
 s.sign('露台',lx,y+1.55,lz-ld/2-.145,1.401,.631,{color:'#fff2ce',sub:'TERRACE    2F',rotate:PI});
 k.out.lifts.push({x:shaft[0],z:shaft[1],yaw:q.a,width:lw,depth:ld,label:'教师公寓露台电梯',levels:[base,y],floorNames:['1F','2F'],interior:0xab9e8c});
 C.box(lx,-.052,lz+ld/2+1.447,lw+.13,.104,2.86,0xb1a898,'landing',true);
 C.box(sx,-.052,za+.675,sw+.176,.104,1.433,0xc7bfb3,'landing',true);
 for(let x of [-36.439,-31.687])C.box(x,2.008,lz,1.363,3.984,3.355,ivory,'shell',true);
 C.sign('平台电梯',-31.682,1.863,lz+1.691,1.079,.318,{sub:'LIFT',color:'#345d4a'});
 C.sign('露台',-46.18,1.812,120.744,.422,.282,{sub:'2F',color:'#3c5c55',density:182});
 const B=s.sub(0,y,0),R=n.sub(0,y,0);
 for(let z of [98.066,119.956]){
  for(let x of [-50.944,-29.319,-23.218])planter(R,x,z,4.796,.611,.592)
 }
 for(let [x,z,a] of [[-50.168,101.04,PI],[-47.638,117.571,0],[-22.403,118.487,0],[-38.729,99.038,PI]])bench(R,x,z,2.238,a,'露台长椅');
 for(let [x,z,h] of [[-53.263,117.776,4.276],[-46.284,99.03,3.821],[-20.541,99.032,3.462],[-26.671,119.276,3.733]]){
   B.pipe(x,.269,z,.869,.549,0xa59577,'trim',12,.964,true);
   B.pipe(x,.551,z,.817,.035,0x604a2f,'trim',12);
   B.tree(x,z,2,h,.69,.531,false)
 }
 for(let z of [100.2,117.433])for(let x of [-52.984,-22.679]){
  R.box(x,.524,z,.179,1.041,.186,graphite,'trim',true);
  R.box(x,.906,z,.191,.139,.194,0xffe7b4,'strip');
  R.light(x,1.169,z,4.507,4.196,0xffda92,false)
 }
 B.spawn('教师公寓露台',-40.967,.032,109.374,[-28.395,1.386,101.731],'教师公寓 5–6 栋连廊 · 楼梯和电梯通向一楼','庭院');
 C.spawn('教师公寓连廊',-39.877,null,124.369,[-42.439,2.382,114.681],'沿楼梯上露台，右侧是电梯','庭院')
}
function westPass(k){
 const l=segment(k,'教师公寓 3–5 栋 · 架空廊',-67.178,83.342),{s,n}=l;
 const T=36.836;
 // Slotted ceiling, visible yellow reveal, green returns and the upper white band.
 const points=[
  [[-77.347,65.88],[-53.911,73.399]],[[-76.263,79.521],[-55.014,78.35]],
  [[-77.743,84.919],[-55.424,84.614]],[[-79.183,89.699],[-55.769,89.577]],[[-82.868,96.68],[-56.213,96.774]]
 ];
 const lerp=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
 for(let j=0;j<4;j++){
  let [A,B]=points[j],[D,C]=points[j+1];
  if(j===1||j===2){
   for(let [start,end] of [[0,.105],[.441,.562],[.884,1]]){
    let Q=[lerp(A,B,start),lerp(A,B,end),lerp(D,C,end),lerp(D,C,start)];
    canopyPad(l,Q,T);
    for(let t of [start,end])cap(s,lerp(A,B,t),lerp(D,C,t),T-.397,1.067,j===1?ochre:ivory)
   }
  }else canopyPad(l,[A,B,C,D],T);
  pergolaEdge(s,...A,...D,T);pergolaEdge(s,...B,...C,T)
 }
 for(let [A,B] of points.slice(1,4)){
   cap(s,A,B,T-.44,1.171,ivory);
   const {g,len}=along(s,A,B,T-.553);
   g.box(0,0,0,len,.173,.218,0xb7bab3,'shell')
 }
 for(let x of [-75.377,-65.899,-55.892]){
   for(let z of [76.187,85.374,90.021])pier(s,x,z,T-.302,.542,z>85.9?green:ivory);
   striplight(n,x,75.895,T-.476,1.313,true);
   s.box(x,T-.413,81.167,.476,.317,19.249,ivory,'shell')
 }
 s.box(-67.929,34.177,90.989,21.423,3.906,8.693,green,'shell',true);
 for(let x of [-75.633,-70.078,-64.934,-59.889]){
   const win=s.sub(x,0,86.61,PI);
   win.skin(0,34.188,.101,3.182,2.751,0x47716e,'pane')
 }
 const ext=s.sub(-57.202,0,91.288,PI/2);
 ext.skin(0,34.017,.107,3.986,2.611,0x355b5e,'pane');
 for(let x of [-70.878,-60.559])striplight(n,x,83.895,T-.666,1.321);
 // The east end shades the paving beside the 3rd residence and Club.
 roofRect(l,-55.297,69.973,-42.221,74.738,T,0x9ea295);
 cap(s,[-55.297,74.689],[-42.217,74.689],T-.496,1.027);
 pier(s,-42.692,73.388,T-.199,.466)
}
function guestGate(k){
 const l=segment(k,'教师公寓 6 栋至专家公寓 · 斜撑',-4.247,134.165),{s,n}=l;
 const t=36.388;
 const A=[-18.603,121.202],B=[7.11,121.238],C=[9.608,147.565],D=[-13.692,147.503];
 const u=[-17.209,128.375],v=[7.809,128.434];
 const a=[-15.613,137.449],b=[8.703,137.598];
 canopyPad(l,[A,B,v,u],t);
 canopyPad(l,[a,b,C,D],t);
 canopyPad(l,[u,[-12.7,128.39],[-12.7,137.477],a],t);
 canopyPad(l,[[-4.63,128.393],v,b,[-4.63,137.466]],t);
 for(let [p,q] of [[A,D],[B,C],[[-12.717,128.398],[-12.717,137.49]],[[-4.63,128.398],[-4.63,137.49]],[[ -12.717,128.398],[-4.63,128.398]],[[-12.717,137.49],[-4.63,137.49]]])cap(s,p,q,t-.435,1.443);
 // Narrow portal with diagonal white fins, reconstructed from panorama 525.
 s.box(4.686,34.113,122.059,5.151,4.146,1.648,ivory,'shell',true);
 s.box(5.281,34.148,132.077,5.594,4.196,6.812,ivory,'shell',true);
 for(let j=0;j<=8;j++){
   const x=7.238-j*.621;
   s.beam(x,32.182,128.662,x-1.729,t-.316,128.641,.071,.095,chalk,'shell');
   s.box(x-.105,t-.457,125.809,.071,.204,5.727,0xd2d3cd,'shell')
 }
 s.box(2.765,34.106,137.808,11.863,4.014,4.538,ivory,'shell',true);
 s.skin(8.735,34.268,137.965,3.365,3.176,0x45646d,'pane',PI/2);
 for(let x of [-14.351,-5.437,1.867])for(let z of [128.618,137.882,145.181])pier(s,x,z,t-.221,.451);
 for(let x of [-12.216,-3.112,4.633])striplight(n,x,127.125,t-.687,1.427,true);
 for(let x of [-13.287,-4.049])striplight(n,x,141.349,t-.457,1.292)
}
function guestLink(k){
 const l=segment(k,'专家公寓连廊 · 天井',-32.722,158.39),{s,n}=l;
 const t=36.498,x0=-51.149,x1=-13.727,z0=146.916,z1=170.596;
 roofRect(l,x0,z0,x1,z1,t,0xc98552,.45);
 for(let z of [z0,z1])cap(s,[x0,z],[x1,z],t-.481,1.179);
 const p=s.sub(0,32.19,0);
 p.box(-32.415,1.909,161.937,36.735,3.921,16.914,ivory,'shell',true);
 for(let z of [153.448,170.414])for(let j=0;j<7;j++){
   const q=p.sub(-48.407+j*5.218,0,z,z===153.448?PI:0);
   q.skin(0,1.919,.061,3.698,2.612,0x466474,'pane');
   q.box(0,.486,.074,3.719,.072,.245,0xe3e1d8,'shell')
 }
 for(let x of [-47.673,-41.712,-35.751,-29.79,-23.829,-17.868]){
   pier(s,x,147.498,t-.457,.491);
   striplight(n,x,149.497,t-.536,1.467);
 }
 for(let x of [-41.213,-24.556]){
   s.box(x,t+.123,158.656,9.393,.234,8.039,0xb38566,'shell');
   s.box(x,t+.251,158.656,8.99,.04,7.633,0x536776,'trim');
   for(let j=-4;j<=4;j++)s.box(x+j*1.031,t+.297,158.656,.051,.075,7.744,0xd2d5d0,'trim');
   for(let j=-3;j<=3;j++)s.box(x,t+.303,158.656+j*1.115,9.196,.067,.061,0xc1cac6,'trim')
 }
 for(let x of [-48.703,-32.83,-16.951]){
   bench(n.sub(x,32.204,152.836),0,0,2.994,0,'专家公寓连廊长椅');
   potted(n.sub(x,32.17,0),2.083,152.286,1.663)
 }
}
function uphill(k){
 const l=segment(k,'教师公寓 1–3 栋 · 弧廊',-61.502,31.794),{s,n,r}=l;
 const stations=[
 [[-79.222,13.273],[-52.69,21.211]],[[-74.142,23.388],[-50.382,28.898]],
 [[-71.173,34.764],[-47.887,36.318]],[[-69.719,42.286],[-46.241,49.978]]
 ];
 for(let j=0;j<3;j++){
  const [A,B]=stations[j],[D,C]=stations[j+1];
  const top=[38.919,38.202,37.462][j];
  canopyPad(l,[A,B,C,D],top,0x9fa39c,.38);
  for(let [p,q] of [[A,D],[B,C],[D,C]])cap(s,p,q,top-.482,1.087);
  for(let pt of [D,C]){
   let x=pt[0]+(pt===D?1.342:-1.342),z=pt[1]-.722;
   pier(s,x,z,top-.321,.587);
   striplight(n,x+.633,z-2.826,top-.488,1.25,true)
  }
  // Walls leave a covered, passable path along both curved edges.
  const a=[(A[0]+B[0])*.5,(A[1]+B[1])*.5],b=[(D[0]+C[0])*.5,(D[1]+C[1])*.5];
  const {g,len}=along(s,a,b);
  // The south end meets tower 3 at an oblique angle. Trim to the
  // outside face of its glazing so the link stays outside the lobby.
  let right=(len+.583)/2,capX=right;
  if(j===2){
   const wallX=(u,v)=>sites.T3.sides[3].rel(...g.f.p(u,v))[0],x0=wallX(0,0);
   const dx=wallX(1,0)-x0,dz=wallX(0,1)-x0;
   const m=7.211,cut=-12.264-x0;
   capX=(cut-dz*m)/dx;
   const edgeV=(cut-dx*right)/dz;
   const rim=[[-right,-m],[right,-m],[right,edgeV],[capX,m],[-right,m]];
   const low=31.96;
   for(let i=0;i<rim.length;i++){
    const [x,z]=rim[i],[u,v]=rim[(i+1)%rim.length];
    g.quad([[x,low,z],[x,top,z],[u,top,v],[u,low,v]],ivory,'shell',true)
   }
   g.solid((capX-right)*.5,(low+top)*.5,0,right+capX-.061,top-low,m*2-.06);
   g.solid((right+capX)*.5,(low+top)*.5,(edgeV-m)*.5,right-capX-.06,top-low,m+edgeV-.06)
  }else g.box(0,(31.96+top)/2,0,len+.583,top-31.96,14.422,j===1?0xe0dcca:ivory,'shell',true);
  for(let dir of [-1,1]){
    let width=Math.min(len*.654,(right+(dir>0?capX:right))*.713);
    let w=g.sub(dir>0?(capX-right)*.5:0,top-2.315,dir*7.249,dir<0?PI:0);
    w.skin(0,0,0,width,2.681,0x394f55,'pane')
  }
 }
 const m=segment(k,'教师公寓 2–4 栋 · 食堂外廊',-4.042,25.67),top=39.089;
 const A=[-12.619,12.998],B=[12.791,12.705],C=[6.431,39.384],D=[-20.164,39.992];
 canopyPad(m,[A,B,C,D],top,0xa1a299,.343);
 for(let [a,b] of [[A,D],[B,C]])cap(m.s,a,b,top-.4,1.073);
 cap(m.s,D,C,top-1.636,2.047);
 for(let p of [[-14.336,21.551],[-16.771,30.118],[-19.321,39.104],[11.442,17.174],[9.772,24.334],[7.497,36.719],[-10.1,37.204],[-2.486,37.374]]){
   const [x,z]=p;
   if(z>25&&x>8)continue;
   pier(m.s,x,z,top-.264,.463);
   striplight(m.n,x-.62,z-1.649,top-.559,1.447,true)
 }
 // Covered approach at the north side of the faculty club.
 const corner=segment(k,'Faculty Club · 北廊',-34.33,30.89);
 roofRect(corner,-48.984,29.463,-17.934,34.383,37.226,0x919591);
 cap(corner.s,[-48.984,29.463],[-17.934,29.463],36.812,.947);
 for(let x of [-46.472,-36.782,-25.706,-19.587]){
   pier(corner.s,x,30.044,36.926,.479);
   striplight(corner.n,x+1.329,31.811,36.792)
 }
}
export function links(k){court(k);westPass(k);guestGate(k);guestLink(k);uphill(k)}

