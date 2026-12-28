import {q,I,PI,TAU,edge,sites,seeded} from './frame.js';
import {hasGarage} from './garage.js';
import {front} from './public.js';
import {lower,inner,atX} from './paths.js';
import {bench,potted,fern,planterFlowers,ivory,chrome,graphite} from './architecture.js';

const lime=0x819934,herb=0x546b2c,pine=0x354e2c,soil=0x694a37,burgundy=0xa5334e,plum=0x7d3343,olive=0x6f7d33;
function garden(k,x,z,title,F=q,entry=false){
 const c=F.sub(x,0,z),f=F.sub(x,k.H(c.x,c.z)-F.y,z);
 const s=k.scope(k.layer(title+' · 绿篱',f,116,0,k.group,1.24),F);
 const n=k.scope(k.layer(title+' · 花木',f,52,0,k.group,1.55),F);
 const cell=new Map();
 function nearest(f,x,z){
   const [wx,wz]=f.p(x,z),i=Math.floor(wx/15),j=Math.floor(wz/15),name=i+','+j;
   if(!cell.has(name)){
     const a=(i+.5)*15,b=(j+.5)*15;
     cell.set(name,k.layer(title+' · 近枝',I.sub(a,k.H(a,b),b),27,0,k.group,1.46))
   }
   return k.scope(cell.get(name),f)
 }
 const rnd=seeded(Math.floor(Math.abs(739*x+2479*z+9037)));
 function tree(x,z,t=1,h=5.5,w=.86,stakes=false){
   const y=s.point(x,z);
   s.tree(x,z,t,h,w,null,true);
   if(stakes&&h>3.19){
    let Y=y+Math.min(2.027,h*.327),r=h*.016;
    n.pipe(x,Y,z,r+.042,.087,0x74634d,'inside',10);
    for(let j=0;j<3;j++){
      let a=TAU*j/3+.517,d=.986+r,u=Math.sin(a),v=Math.cos(a),b=x+d*u,c=z+d*v;
      n.beam(b,n.point(b,c)-.041,c,x+u*(r+.019),Y,z+v*(r+.019),.048,.044,0xa9a08c,'trim')
    }
   }
   n.contact(x,y+.013,z,w*2.03,w*1.751)
 }
 function shrub(x,z,h=.71,w=.953,c=herb,d=w){
   let y=s.point(x,z);
   s.shape('clump',x,y+h*.488,z,w*.952,h*.932,d*.952,c,'green');
   n.contact(x,y+.013,z,w*1.56,d*1.365);
   const tip=nearest(F,x,z);
   const r1=seeded(Math.floor((x*2159+z*8727)*3)),count=Math.round(254*Math.sqrt(w*d*h));
   for(let j=0;j<count;j++){
    let t=1-1.81*(j+.434)/count,a=2.39996*j+.17*r1(),r=Math.sqrt(1-t*t)*.476;
    const c1=new k.T.Color(c).multiplyScalar((.88+.51*r1())*(.923+.34*t));
    const span=.252+r1()*.148;
    tip.shape('sprig',x+w*Math.sin(a)*r,y+h*(.483+.469*t),z+d*Math.cos(a)*r,span,span*.785,span,c1,'sprig',a,Math.acos(t)*.877,(r1()-.5)*1.381)
   }
 }
 function hedge(x0,z0,x1,z1,h=.581,w=.772,c=herb){
   const len=Math.hypot(x1-x0,z1-z0),r=-Math.atan2(z1-z0,x1-x0),along=s.sub(x0,0,z0,r),p=n.sub(x0,0,z0,r);
   const count=Math.max(1,Math.ceil(len/1.546)),d=len/count;
   for(let j=0;j<count;j++){
     const x=(j+.5)*d,y=p.point(x,0);
     along.shape('hedge',x,y+h*.472,0,d+.257,h,w,c,'green');
     p.contact(x,y+.011,0,d*1.912,w*1.673)
   }
   const r1=seeded(Math.abs(x0*4287+z1*7128)),rate=entry?49.5:33.3;
   for(let j=0;j<len*rate;j++){
    let u=(j+.18)/rate,v=w*(r1()-.5)*.891,y=p.point(u,v),span=.251+r1()*.164;
    let along=nearest(p.f,u,v),side=j%4<=1,dir=j%2?1:-1;
    let c1=new k.T.Color(c).multiplyScalar(.809+.619*r1());
    along.shape('sprig',u,y+(side?h*(.313+.474*r1()):h-.064),side?w*(entry?.498:.43)*dir:v,span,span*.744,span,c1,'sprig',
      side?dir<0?PI:0:r1()*TAU,side?1.189:r1()*.786,.441-r1()*.887)
   }
 }
 function ti(x0,z0,x1,z1,h=.921){
   let count=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0)/.364));
   for(let j=0;j<count;j++){
    let t=(j+.5)/count,x=x0+t*(x1-x0),z=z0+t*(z1-z0),y=n.point(x,z);
    const H=h*(.834+rnd()*.285);
    if(entry){
     // Two loose rows of young red ti rosettes behind the low hedge.
     const R=seeded(10913+149*j),v=z+(j%2?.123:-.123)+.077*R();
     const palette=[0x942942,0x632a3b,0xbc3e59,0xa4284d,0x62363a,0xce4c62,0x812341];
     n.shape('bush',x,y+H*.443,v,.297,H*.428,.317,plum,'leaf');
     for(let m=0;m<16;m++){
      const a=2.4*m+1.115*j+.211*R(),upper=m%3===1;
      const pitch=(upper?.115:.612)+.601*R(),length=H*(.28+.231*R());
      const r=Math.sin(pitch)*length*.412,cy=H*(upper?.678:.515)+Math.cos(pitch)*length*.443;
      n.shape('blade',x+r*Math.sin(a),y+cy,v+r*Math.cos(a),.078+.05*R(),length,.392,
        palette[(m+3*j)%palette.length],'leaf',a,pitch,(R()-.5)*.677)
     }
     continue
    }
    n.shape('bush',x,y+H*.483,z,.447,H*.632,.426,plum,'leaf');
    for(let m=0;m<9;m++){
     let r=TAU*m/9+t*1.249,a=m%2?.7:1.099;
     n.shape('blade',x+.177*Math.cos(r),y+H*(.669+rnd()*.173),z+.177*Math.sin(r),.19,H*.705,.298,m%3?burgundy:plum,'leaf',PI/2-r,a)
    }
   }
 }
 function meadow(x,z,count=7,r=.95){
  for(let j=0;j<count;j++){
   let t=rnd()*TAU,u=rnd()*r,X=x+u*Math.cos(t),Z=z+u*Math.sin(t),y=s.point(X,Z);
   fern(n,X,y+.011,Z,.248+.303*rnd(),0x77904c,6)
  }
 }
 function bollard(x,z){
  const h=n.point(x,z);
  n.pipe(x,h+.337,z,.081,.666,graphite,'trim',10,1,true);
  n.pipe(x,h+.555,z,.084,.149,0xffe4a8,'strip',10);
  n.light(x,h+.706,z,3.882,4.195,0xffd994,false)
 }
 return {s,n,tree,shrub,hedge,ti,meadow,bollard}
}
function service(k){
 // The west entrance has two tiers of low hedge, red ti, a young tree and a
 // single clipped bronze ball immediately to the left of the tactile path.
 const f=front('T3');
 const {s,n,tree,shrub,hedge,ti,meadow,bollard}=garden(k,0,5.332,'生活服务中心',f,true);
 hedge(-10.341,4.672,-1.647,4.672,.749,1.148,pine);
 hedge(-10.23,5.217,-1.68,5.217,.477,.724,herb);
 ti(-10.159,3.549,-2.128,3.549,1.097);
 hedge(1.787,3.687,8.144,3.687,.731,1.314,herb);
 hedge(1.746,4.871,9.383,4.871,.419,.83,lime);
 hedge(5.899,5.904,10.487,5.904,.691,.72,pine);
 shrub(-2.832,7.179,.927,1.323,0x774d39);
 shrub(2.149,6.977,.731,1.011,0x6b9337);
 shrub(3.236,8.41,.838,1.037,0x557939);
 shrub(5.967,7.823,1.031,1.328,0x4b6c30);
 tree(-1.968,6.196,1,2.141,.491);
 tree(8.627,6.92,2,5.955,.913,true);
 tree(-8.113,7.755,1,6.269,.861,true);
 tree(-12.377,7.764,0,7.744,.919);
 for(let x of [-6.898,6.444])meadow(x,7.96);
 for(let x of [-4.869,-4.127])n.box(x,n.point(x,7.882)+.025,7.882,.549,.038,.48,0x98978d,'inside');
 bollard(4.285,4.314);
 // From the main road into the two covered western courtyards.
 const w=garden(k,-81.6,54.23,'新民路内侧');
 for(let [x,z,h] of [[-88.745,-8.344,6.54],[-84.514,-1.68,7.631],[-84.387,8.11,6.478],[-81.739,17.701,6.333],[-79.186,23.286,6.103],[-78.019,31.952,5.429],[-77.751,40.107,6.772],[-80.514,67.994,5.782],[-82.879,75.376,6.466],[-83.341,90.791,4.887]])w.tree(x,z,1,h,.821,h<6.55);
 w.hedge(-81.918,5.174,-80.489,12.165,.841,1.397);
 w.hedge(-79.74,14.627,-76.213,31.077,.625,.865,pine);
 w.hedge(-80.124,66.641,-80.937,72.918,.663,1.137,pine);
 w.ti(-79.842,68.063,-80.514,72.427,.914);
 for(let x of [-81.753,-79.843,-77.989])w.shrub(x,73.047,.713,1.4,olive);
}
function bicycleBay(k,x,z,a,style=2){
 const [u,v]=q.p(x,z);
 (k.out.bikeBays??=[]).push({x:u,z:v,y:k.H(u,v)+.028,a:q.a+a,t:style})
}
function north(k){
 const {s,n,tree,shrub,hedge,ti,meadow,bollard}=garden(k,-26.958,-3.036,'教工餐厅门前');
 for(let [x,z,h] of [[-62.923,-11.955,6.132],[-54.044,-9.779,7.348],[-47.77,-11.693,6.746],[-36.737,-13.649,6.1],[-31.475,-12.298,6.94],[-11.033,-16.138,4.396],[-5.17,-16.074,5.614],[1.352,-17.082,4.554],[9.163,-18.215,5.721],[14.514,-11.86,6.341],[18.11,-15.264,5.448]])if(!hasGarage(k)||x<-36||x> -25)tree(x,z,2,h,.862,true);
 hedge(-13.548,-15.438,-2.174,-16.241,.534,.779,lime);
 ti(-12.136,-14.704,-6.788,-15.472,.92);
 shrub(-12.231,-16.451,.814,1.097,herb);
 shrub(-10.781,-16.808,.692,.849,lime);
 shrub(-8.908,-15.867,.811,.949,pine);
 hedge(-13.313,-11.937,-13.313,-10.172,.55,.732,lime);
 ti(-12.864,-12.107,-12.864,-10.444,.947);
 // Vegetated retaining edge beside the north approach and the cycle racks.
 hedge(-25.251,-17.396,-25.237,12.182,.889,1.036,pine);
 hedge(-25.916,-16.716,-25.916,12.042,.583,.873,herb);
 for(let j=0;j<14;j++){
  let z=-15.932+j*1.969,y=n.point(-25.824,z);
  n.box(-26.164,y+.167,z,.34,.413,1.98,0xbbbbb3,'inside');
  n.box(-26.164,y+.388,z,.436,.058,1.988,0xd8d7cb,'inside')
 }
 for(let r of [-1,1]){
  const z=r<0?-4.21:5.489;
  for(let j=0;j<3;j++){
   const a=z+j*.87;
   bicycleBay(k,-23.411,a,-PI/2+(j-1)*.095,[2,4,0][j]);
   const h=n.point(-24.241,a);
   for(let d of [-1,1])n.box(-24.247,h+.24,a+d*.244,.054,.418,.047,graphite,'trim');
   n.box(-24.247,h+.456,a,.047,.047,.532,graphite,'trim')
  }
 }
 if(hasGarage(k)){
   for(let z of [-10.26,-3.176,4.963,9.982,20.578])tree(-38.703,z,0,5.326,.763);
   hedge(-38.548,-7.168,-38.757,12.453,.724,1.064,pine);
   hedge(-25.867,16.552,-25.867,26.467,.651,.938,herb);
   for(let z of [1.586,8.605])bench(n.sub(-37.678,n.point(-37.678,z)+.027,z),0,0,2.293,-PI/2,'教工餐厅庭院');
   for(let x of [-30.257,-36.843]){tree(x,19.558,0,5.62,.875);meadow(x,19.41,6,1.76)}
   for(let x of [-30.242,-35.167])bench(n.sub(x,n.point(x,16.376)+.031,16.376),0,0,2.31,0,'教工餐厅庭院');
   for(let t of [-38.068,-25.294])bollard(t,11.233)
 }else{
 for(let x of [-37.622,-30.22])for(let z of [-3.196,6.915,17.721,25.364])tree(x,z,x<-34?0:2,5.13+Math.abs(Math.sin(z))*1.18,.782);
 for(let x of [-39.015,-27.353]){
   hedge(x,-9.841,x,12.569,.538,.859,pine);
   hedge(x,16.149,x,25.568,.611,.963,herb)
 }
 for(let z of [-6.597,.426,7.448]){
  meadow(-37.247,z,16,2.183);meadow(-29.756,z,12,1.623);
  n.tree(-35.158,z+.293,5,1.14,1.313,null,false)
 }
 for(let [x,z,a] of [[-38.197,-.739,-PI/2],[-28.933,.512,PI/2],[-37.784,7.27,-PI/2],[-29.267,8.78,PI/2]])bench(n.sub(x,n.point(x,z)+.025,z),0,0,2.286,a,'教工餐厅庭院');
 for(let t of [-36.289,-28.992])bollard(t,10.238);
 }
 const t1=front('T1'),gate=garden(k,1.317,4.148,'一栋西门',t1);
 for(let sign of [-1,1]){
  gate.hedge(sign*2.36,4.699,sign*6.141,4.699,.679,.903,herb);
  gate.ti(sign*2.411,3.648,sign*5.991,3.648,.981);
  gate.tree(sign*4.686,7.207,0,4.49,.767,true);
  gate.shrub(sign*2.463,8.21,.88,1.146,olive)
 }
}
function east(k){
 const {s,n,tree,shrub,hedge,ti,meadow,bollard}=garden(k,13.888,42.867,'明德路西侧');
 for(let [x,z,h,t] of [[17.472,-8.138,6.525,2],[18.63,-2.835,5.014,0],[17.397,3.814,5.66,2],[16.105,10.929,6.079,1],[14.755,15.833,6.091,1],[14.317,24.026,5.778,0],[12.214,29.656,5.149,1],[11.191,39.314,6.173,2],[10.337,46.729,6.206,1],[10.13,54.653,6.376,1],[11.441,61.698,5.459,1],[8.24,72.123,5.879,0],[12.077,82.755,7.125,3],[10.918,90.337,5.324,2],[13.696,96.744,6.218,2],[14.521,102.033,6.44,1],[11.728,108.588,6.201,1],[14.744,118.914,4.41,0]])tree(x,z,t,h,.821,true);
 hedge(15.441,-10.698,15.137,1.868,.831,1.072,pine);
 hedge(15.306,4.113,14.626,14.026,.914,1.168,herb);
 ti(14.194,4.263,14.193,9.517,.917);
 hedge(9.002,42.396,9.083,62.621,.618,1.036,pine);
 hedge(10.226,41.698,10.185,45.93,.583,1.073,lime);
 ti(9.835,58.691,9.991,61.149,1.087);
 for(let a of [[11.755,43.48],[12.011,63.267],[11.37,87.355],[9.999,111.995],[11.553,119.982]])shrub(...a,.982,1.31,herb);
 for(let z of [-5.433,13.749,45.158,56.494,90.331])meadow(z<20?17.946:10.821,z,12,1.771);
 hedge(8.811,118.042,9.741,122.058,.817,1.38,pine);
 ti(9.122,104.224,9.601,108.164,1.047);
 const south=garden(k,10.371,146.344,'专家公寓东门');
 for(let [x,z,h] of [[12.556,130.868,5.657],[14.909,135.068,6.457],[12.459,140.332,6.057],[15.998,146.079,5.631],[16.565,154.531,5.611],[19.817,158.669,6.47],[22.228,164.068,6.227],[15.24,169.851,5.561],[26.198,170.565,5.969]])south.tree(x,z,1,h,.881,true);
 south.hedge(12.262,128.379,11.17,137.016,.811,1.479,herb);
 south.ti(10.743,129.248,10.332,138.515,1.021);
 south.hedge(16.79,143.718,17.159,152.762,.84,1.041,pine);
 south.hedge(19.459,164.887,22.115,168.334,.887,1.331,herb);
 for(let t=0;t<5;t++)south.shrub(16.868+1.353*t,159.124+t*.471,.719,1.443,t%2?herb:lime)
}
function club(k){
 const {s,n,tree,shrub,hedge,ti,meadow,bollard}=garden(k,-32.364,70.184,'Faculty Club 前庭');
 const rows=[[-42.042,65.579,4.022],[-36.638,72.436,5.528],[-26.139,70.909,5.346],[-20.473,72.653,5.891],[-13.185,71.497,5.891],[-7.542,72.331,6.321],[1.031,71.569,5.104],[4.38,72.056,5.996],[-4.893,86.114,5.144],[-3.159,83.672,5.374],[3.665,87.813,5.441]];
 for(let [x,z,h] of rows)tree(x,z,2,h,.797,true);
 for(let [x,z,h] of [[-39.132,70.135,.921],[-36.68,70.575,.858],[-24.33,71.256,.923],[-22.92,71.267,.734],[-17.394,72.092,.855],[-1.082,71.053,.99],[4.537,71.778,.803]])shrub(x,z,h,1.284,h>.91?herb:olive);
 hedge(-45.556,65.921,-40.715,65.977,.771,1.166,pine);
 hedge(-39.938,73.032,-35.165,73.276,.637,1.432,herb);
 hedge(-26.337,73.642,-20.092,72.881,.627,1.15,pine);
 ti(-22.141,70.73,-18.769,70.549,1.084);
 hedge(-13.361,71.776,-7.458,71.507,.672,1.06,herb);
 hedge(-3.026,71.616,4.52,71.368,.781,1.157,pine);
 ti(-1.63,70.687,3.756,70.488,.887);
 hedge(-4.389,84.699,-3.852,91.452,.61,.814,pine);
 ti(-2.906,85.015,-2.416,89.098,.911);
 for(let r of [-68.113,-61.854,-57.662]){
  let z=atX(inner,r)-5.549;
  shrub(r,z,.748,1.148,herb);
  shrub(r+1.49,z+.18,.846,1.168,olive)
 }
 ti(-64.426,74.145,-60.876,74.403,.918);
 for(let [x,z] of [[-37.692,69.191],[-25.686,69.707],[-12.124,72.829],[-4.472,86.396]])meadow(x,z,11);
 for(let [x,z,a] of [[-43.973,63.322,PI],[-24.529,64.324,PI],[-9.437,67.688,0]]){
  bench(n.sub(x,n.point(x,z)+.039,z),0,0,2.37,a,'教工活动区长椅')
 }
}
function lowerCourt(k){
 const {s,n,tree,shrub,hedge,ti,meadow,bollard}=garden(k,-44.477,133.11,'专家公寓前庭');
 for(let [x,z,h] of [[-79.91,129.13,6.6],[-72.18,129.66,5.34],[-60.581,129.567,5.408],[-49.646,128.958,5.221],[-26.075,128.261,5.718],[-64.882,142.249,4.691],[-45.281,140.929,4.651],[-38.466,140.538,5.735],[-27.677,141.08,5.73],[-20.224,140.882,5.844]])tree(x,z,1,h,.782,true);
 for(let x of [-79.451,-64.727,-55.767,-50.474,-40.144,-27.935,-19.795]){
  const z=atX(lower,x)+5.171;
  shrub(x,z,.843,1.23,herb);
  shrub(x+1.417,z-.193,.739,1.296,olive)
 }
 hedge(-63.771,128.174,-55.792,127.889,.676,1.084,pine);
 hedge(-75.832,130.935,-70.129,130.551,.688,.927,herb);
 ti(-73.178,129.82,-68.885,129.496,1.068);
 hedge(-47.431,128.482,-45.145,128.242,.671,1.171,herb);
 hedge(-38.653,128.019,-37.207,127.877,.623,1.18,pine);
 hedge(-26.674,140.05,-22.271,140.027,.783,1.058,pine);
 ti(-46.716,140.467,-40.51,140.346,.914);
 for(let x of [-56.442,-37.642,-23.463])bollard(x,142.169);
 for(let [x,z] of [[-68.553,128.777],[-78.718,130.46],[-46.617,141.742],[-27.618,139.707]])meadow(x,z);
 for(let x of [-54.141,-52.968,-51.372])bicycleBay(k,x,123.171,.248,x<-53?3:2);
 const ss=garden(k,-36.73,170.274,'公寓南侧林荫路');
 for(let x=-72.09,j=0;x<9.55;x+=5.514,j++){
   ss.tree(x,173.273+.323*Math.cos(j),j%3,4.619+Math.cos(x)*.867,.818,j%2===0);
   if(j%3!==1)ss.shrub(x-.876,173.015,.611,1.041,j%2?pine:herb)
 }
 for(let [x,z,h] of [[-85.332,151.016,6.011],[-82.236,144.472,5.562],[-80.024,154.832,4.448],[-81.723,160.237,6.289],[-80.238,169.16,6.333]])ss.tree(x,z,1,h,.852,true);
 ss.hedge(-56.347,171.617,-39.161,171.513,.513,.823,herb);
 ss.hedge(-21.811,171.621,-9.811,171.688,.548,.827,pine)
}
export function planting(k){service(k);north(k);east(k);club(k);lowerCourt(k)}

