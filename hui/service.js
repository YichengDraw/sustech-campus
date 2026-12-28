import {PI,TAU,p3,at,clamp,seedRand} from '../center/kit.js';
import {clippedRow} from '../src/pruned.js';
import {frame,texture} from '../gym/frame.js';
import {tuft} from '../lakeside/planting.js';
import {waterBottle} from '../lakeside/appliances.js';
import {parking} from '../lakeside/parking.js';
import {table,chair,plant} from '../center/furniture.js';
import {edge,tree,bed,lamp,ballplant,vending,drain,mark,yellow,stripe,pave,blendPaving} from './street.js';
import {route} from './body.js';
import {sheet} from './finishes.js';
import {windowBay,condenser} from './exterior.js';

const concrete=0xbdbcb2,green=0x719044,glaze=0x67808a,dark=0x364340;
const seats=[0x1d2425,0x99372d,0x223746,0x8a4240,0x343939,0x394947,0x242d2c,0x596a6e,0x9a8687];
export function moped(q,x,z,a,b,id,wire=false){
 const {k}=q,rnd=seedRand(id*331+119);
 const origin=q.p(x,z),r=q.a+a+(rnd()-.5)*.198,scale=.928+rnd()*.129;
 const color=seats[~~(rnd()*seats.length)];
 (k.parked??=[]).push({x:origin[0],y:b,z:origin[1],type:'moped',a:r,color,scale});
 k.solidBox(origin,b+.381,.372,.763,1.446*scale,r);
 const f=frame(k,origin,r);
 k.solidBox(f.p(0,-.328),b+.889,.617,.218,.203,r);
 k.shadow(origin,b,1.156,2.088,r);
 if(wire){
  const v=q.pt(x-.195,b+1.03,.116),t=f.pt(-.104,b+.487,.139);
  const p=s=>[v[0]+(t[0]-v[0])*s-.083*Math.sin(PI*s),v[1]+(t[1]-v[1])*s-.399*Math.sin(s*PI),v[2]+(t[2]-v[2])*s];
  for(let j=0;j<6;j++)k.rod(p(j/6),p((j+1)/6),.006,0x242927,'rubber');
 }
}
function charge(q,b,l,r,count,seed){
 const {k}=q;
 k.zone='charging';
 const mid=(l+r)/2,span=r-l;
 q.ctr(mid,b+1.091,.068,span,.12,.122,0x86959a,'trim');
 q.ctr(mid,b+1.08,.137,span-.022,.09,.022,0x3a8bb5,'trim');
 const n=Math.max(1,Math.round(span/1.51));
 // The source shows a shallow translucent canopy carried by triangular brackets.
 q.ctr(mid,b+3.263,.922,span+.074,.039,2.012,0xa07e45,'glaze',0,true);
 q.ctr(mid,b+3.241,1.946,span+.159,.096,.064,0x333d3b,'trim');
 q.ctr(mid,b+3.206,.172,span+.159,.128,.106,0x313736,'trim');
 for(let j=0;j<=n;j++){
  const x=l+j*span/n;
  q.ctr(x,b+3.214,.957,.047,.068,1.989,0x423935,'trim');
  q.ctr(x,b+2.956,.056,.058,.545,.062,0x424542,'trim');
  q.ctr(x,b+2.785,.764,.057,.068,1.454,0x454540,'trim');
  q.beam(x,b+2.769,1.471,x,b+3.196,1.926,.031,0x454541,'pole');
  q.ctr(x,b+3.043,.249,.037,.179,.402,0x59564c,'trim');
 }
 for(let j=0;j<3;j++)q.ctr(mid,b+3.233,.408+j*.638,span,.024,.031,0x968572,'trim');
 q.ctr(mid,b+1.381,.147,.49,.509,.097,0x427993,'trim');
 q.ctr(mid-.061,b+1.484,.203,.251,.116,.021,0x9bd2cc,'line');
 for(let j=0;j<3;j++)q.ctr(mid-.048+j*.059,b+1.249,.21,.033,.035,.018,0xb9c8c2,'trim');
 q.sign(mid-.193,.208,mid+.198,.208,b+1.363,.066,'充电服务','#f4f5ec');
 const step=span/count;
 const rand=seedRand(seed*1842+318);
 for(let i=0;i<count;i++){
  const x=l+step*(i+.514);
  q.ctr(x-.189,b+1.062,.142,.175,.116,.034,0xc5cdcb,'trim');
  for(let j of [-1,1])q.ctr(x-.189+j*.031,b+1.056,.161,.015,.034,.009,0x383d3c,'trim');
  q.ctr(x-.197,b+1.099,.157,.016,.014,.017,0x9fd278,'line');
  if(i%10===3||rand()<.07)continue;
  const back=rand()>.189;
  const z=.949+rand()*.373,turn=(back?0:PI)+(rand()-.5)*.36;
  moped(q,x,z,turn,b+.019,seed+i,back&&i%2===0);
  if(i%5!==1){
   const o=k.parked.at(-1),d=frame(k,[o.x,o.z],o.a),h=b+.764*o.scale,p=rand()>.5?1:-1
   const tint=[0xeee9dc,0x333339,0x215387,0xb64536,0x1c2327,0xe9efe8][(i+seed)%6];
   const u=.027*p,v=.138+.185*rand();
   k.primitive('smooth',d.p(u,v),h+.132,.247,.247,.284,tint,'trim',d.a)
   k.primitive('smooth',d.p(u,v-.094),h+.113,.224,.14,.114,0x344046,'trim',d.a)
   k.cyl(d.p(u,v),h+.071,.121,.017,0x22252a,'rubber')
   d.beam(u+.116*p,h+.08,v-.011,u+.151*p,h-.143,v-.098,.008,0x1b1918,'rubber')
  }
 }
}
function sapling(q,x,z,y,h){
 const {k}=q;
 k.zone='grove';
 // The 2021 terrace panorama shows light, recently planted crowns.
 tree(q,x,z,y+.007,h,10,.913);
 const r=seedRand(5718+Math.floor(x*188));
 k.cyl(q.p(x,z),y+.003,.457,.012,0x8c7054,'render',false,false,'disc');
 for(let i=0;i<16;i++){
  const a=i*2.399,R=.276+.172*r(),d=.087+.139*r();
  k.primitive('globe',q.p(x+Math.sin(a)*R,z+Math.cos(a)*R),y+.01,d,.028,d,0x95765b,'render',a);
 }
 const height=h*.304;
 for(let i=0;i<3;i++){
  const a=TAU*i/3+.373,dx=Math.cos(a),dz=Math.sin(a);
  q.beam(x+.989*dx,y+.011,z+.989*dz,x+dx*.072,y+height,z+dz*.072,.021,0x899392,'pole','round');
 }
 k.cyl(q.p(x,z),y+height,.098,.082,0x3b4741,'trim');
}
function bankIvy(wall,y,width){
 const {k}=wall,r=seedRand(5148);
 k.zone='grove';
 clippedRow(k,(x,d,h)=>wall.pt(x-width,y+.137+h,1.013+d),2*width,.708,x=>.265+.031*Math.sin(x*3.7),4471,0x648544);
 clippedRow(k,(x,d,h)=>wall.pt(x-width,y+2.456+h,.263+d),2*width,.551,x=>.636+.058*Math.sin(x*1.37),4417,0x789344);
 for(let j=0;j<Math.ceil(2*width/.612);j++){
  const x=.612*(j+.4)-width,z=.248+(j%4)*.017;
  const len=1.413+1.434*r(),green=[0x729340,0x7a9b56,0x4d7945,0x519044][j%4];
  sheet(wall,x,y+2.967-len*.5,z,1.386+.513*r(),len,'ivyStrands',green,j%3===1?-1:1);
  const L=.439+r()*.811;
  sheet(wall,x+.038,y+3.02-.5*L,.453+.016*(j%5),1.157+r()*.54,L,'ivyStrands',j%4?0x89ab4e:0x669234);
 }
}
function chargingRow(f){
 const {k,w,d,street:b}=f;
 const q=frame(k,f.p(0,-d),f.a+PI);
 const y=b+.014;
 const map=k.mm.chargeLane.map;
 if(map){
  const [X,Z]=q.uv([0,0]);map.rotation=-q.a;map.offset.set(X/4.8,Z/4.8);
 }
 pave(q,-w-.245,-.079,w+.257,4.782,y,'chargeLane',0xfff9f9,{t:.176,hit:true,u:1/4.8});
 pave(q,-w+.016,0,w-.011,1.025,y+.011,'slabs',0xb5b5b0,{u:.698});
 k.zone='charging';
 q.ctr(0,y+.009,1.026,2*w,.02,.242,0x848b88,'trim');
 for(let i=0;i<490;i++)q.ctr(-w+.061+.098*i,y+.02,1.023,.041,.01,.182,0x485451,'trim');
 charge(q,y,-21.728,-10.457,13,786);charge(q,y,-3.986,16.774,24,619);
 parking(q,-7.547,1.101,0,62,6,y+.018);
 for(let x of [-20.88,-10.671,-2.213,11.792,21.191])drain(q,x,2.943,y);
 pave(q,-w-1.21,4.787,w+1.346,8.854,y+.045,'lawn',0x86dd64,{t:.319,hit:true,u:.224});
 q.wall(-w-.221,4.822,w+.353,4.822,y-.089,y+.063,.117,0xa8b1a9,'render',false,false);
 for(const [i,x] of [-21.81,-15.68,-9.48,-3.71,1.141,6.893,11.782,16.791,21.869].entries()){
  sapling(q,x,i===4?7.221:6.392+.199*Math.sin(i*.896),y+.054,5.526+.612*Math.sin(i*14));
 }
 for(let x of [-13.199,10.592,22.523])lamp(q,x,6.287,y+.067,.93,0xadb9b2);
 k.zone='grove';
 const stop=8.803;
 q.wall(-w-1.207,stop,w+1.223,stop,y-.191,y+2.897,.435,0x69765a,'render',true,true);
 const wall=frame(k,q.p(0,stop),q.a+PI);
 bankIvy(wall,y,w+.815);
 k.solidBox(q.p(0,stop-1.013),y+.224,2*w+1.642,.326,.718,q.a);
 for(let i=0;i<30;i+=4){
  const x=i*(w*2+1.662)/30-w-.138,v=stop+1.412,site=k.H(...q.p(x,v))-k.ground;
  const bank=site<y+1.31;
  tree(q,x,v,bank?site:y+1.629,7.09+k.rand()*2.341,i%3,1.127,false,!bank);
 }
 q.spawn('创园 · 电动车充电棚',17.123,3.158,y,-2.127,3.617,y+1.801);
 route(q,'创园4栋 · 沿充电棚通行',[-23.712,3.011,y],[[23.652,3.142]],y);
 // A red lane turns east and descends to the staff cafeteria.
 k.zone='aprons';
 const top=(x,z)=>{
  const [u]=f.uv([x,z]);return y+.005-clamp((u-31.862)/7.142,0,1)*.833;
 };
 k.slab(f.rect(w,-12.341,41.71,-17.402),top,.282,0xede6dc,'pavers',[],{cast:false,uv:.416});
 for(let x of [26.279,30.559,34.991,38.376]){
  const h=top(...f.p(x,-14.667));
  drain(f,x,-14.666,h);
 }
 f.wall(24.294,-17.438,27.19,-17.438,y,y+.421,.219,0x98a396,'render',false,true);
 for(let x of [26.844,31.232,36.344]){
  const p=f.p(x,-18.267),h=k.H?k.H(...p)-k.ground:y;
  tree(f,x,-18.267,h,6.77,1,.927,true);
 }
 route(f,'创园4栋 · 到教工餐厅后巷',[22.738,-15.239,y],[[30.844,-15.283],[39.013,-15.163],[45.517,-15.277]],b-.802);
 vending(f,19.068,-.884,b+.015);
 q.spawn('创园4栋 · 绿荫步道',-22.559,3.698,y,17.595,3.245,y+3.064);
}
export function bins(q,x,z,b,a=0){
 const {k}=q;
 const s=frame(k,q.p(x,z),q.a+a);
 k.zone='charging';
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.606,c=[0x9e382e,0x365e53,0x405e76,0x373d3d][i];
  s.ctr(x,b+.481,0,.541,.814,.516,c,'trim',0,true,true);
  s.ctr(x,b+.899,0,.573,.095,.562,c,'trim');
  s.ctr(x,b+.947,-.271,.379,.063,.048,0x272d2f,'trim');
  s.ctr(x,b+.639,.264,.212,.157,.009,0xc1d3c4,'trim');
  for(let t of [-1,1])s.beam(x+.189*t,b+.088,-.197,x+.189*t+.027,b+.088,-.197,.086,0x333c3a,'rubber','round');
 }
}
function annex(f){
 const {k,w,d,street:b}=f;
 const x=19.299,l=3.912,y=b+.051;
 k.zone='aprons';
 pave(f,w-.032,-8.391,24.821,10.876,b+.026,'pavers',0xebe3da,{t:.397,hit:true});
 pave(f,w+.089,-7.776,x+.31,2.402,y,'slabs',0xb6bcb8,{t:.118,hit:true,u:.526});
 k.zone='main';
 f.block(x,-7.766,x+l,3.441,b+.016,b+3.095,0xbfc0b5,'sheet',true,true);
 f.ctr(x+l*.5,b+3.093,-2.172,l+.164,.116,11.351,0xc3c4ba,'trim',0,true,true);
 const side=frame(k,f.p(x,-2.166),f.a-PI*.5);
 for(let i=0;i<4;i++){
  const u=(i-1.5)*2.614;
  windowBay(side,u,.173,b+1.823,1.761,1.339,2,{bar:i>1,tint:0x7e8278});
  for(let s of [-1,1])side.ctr(u+s*1.303,b+1.574,.034,.049,3.002,.051,0x868f90,'trim');
 }
 const a=w+.661,v=.962;
 f.ctr(a,y+1.711,v,1.201,3.442,.417,0x535763,'render',0,true,true);
 f.ctr(a,y+2.278,v+.223,1.033,1.619,.102,0x6d4341,'trim');
 f.sign(a-.413,v+.28,a+.412,v+.28,y+2.583,.773,'3','#f5f3e9');
 f.sign(a-.438,v+.28,a+.437,v+.28,y+2.064,.287,'创园','#fcf6ee');
 f.sign(a-.451,v+.281,a+.455,v+.281,y+1.799,.089,'INNOVATION PARK','#eee8df');
 f.ctr((x+w)*.5,y+3.438,-.511,x-w+.512,.165,4.914,0xbec1bc,'trim',0,true,true);
 for(let t of [-1,1]){
  f.ctr((x+w)*.5,y+3.241,-.511+t*1.871,x-w+.354,.159,.088,0x797f7f,'trim');
  f.ctr((x+w)*.5,y+3.167,-.509+t*1.504,.986,.039,.144,0xefe9cf,'lamp');
 }
 k.light(f.p(17.079,.472),y+2.985,17.1,7.23);
 bins(f,x+2.235,3.923,b+.035,PI*.037);
 k.zone='grove';
 pave(f,16.707,4.421,22.199,9.741,y+.019,'lawn',0xa8c278,{t:.171,hit:true,u:.409});
 tree(f,19.284,6.751,y+.047,5.281,1,.847,true);
 for(let x of [17.565,19.572,21.49])ballplant(f,x,8.747,y+.067,.426,x<18?0x793d4f:0x557635);
 const g=frame(k,f.p(w,4.811),f.a+PI/2);
 condenser(g,0,.041,y+.012,2);
 f.spawn('创园3栋 · 门廊',16.302,7.138,y,16.902,.122,y+1.864);
 route(f,'创园3栋 · 穿过门廊',[16.101,8.862,y],[[16.061,3.454],[17.057,1.32],[17.333,-.19],[w-1.52,0]],f.b);
}
// Form the elbows in the local drawing plane so the clips, drop pipes and
// bundles follow the same recess across the canteen's irregular façade.
function lineRun(q,points,r,colour){
 const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const near=(a,b)=>lerp(a,b,Math.min(.398,Math.max(r*1.8,.031)/Math.hypot(...b.map((v,i)=>v-a[i]))));
 let prev=points[0];
 const join=v=>{
  q.beam(...prev,...v,r,colour,'trim','round');
  if(r>.018)q.k.primitive('smooth',q.p(v[0],v[2]),v[1],2.068*r,2.068*r,2.068*r,colour,'trim');
  prev=v;
 };
 for(let i=1;i<points.length-1;i++){
  const p=points[i],a=near(p,points[i-1]),c=near(p,points[i+1]);
  join(a);
  for(let t of [.333,.667,1])join(lerp(lerp(a,p,t),lerp(p,c,t),t));
 }
 join(points.at(-1));
}
function canteenEaves(f){
 const {k,w,d,street:b}=f,q=frame(k,f.p(0,d),f.a);
 const porcelain=0xe2ded3,plaster=0xdbd6cb;
 k.zone='hoses';
 q.ctr(0,b+3.578,.556,2*w-.271,.148,1.225,plaster,'render',0,true);
 q.ctr(0,b+3.695,1.125,2*w-.272,.226,.118,0xbcb5ac,'fascia',0,true);
 for(let x of [-12.45,-6.384,-1.251,1.299,4.51,7.917,10.712]){
  q.ctr(x,b+3.392,.55,.293,.24,1.178,plaster,'render',0,true);
  if(x< -3||x>9)q.ctr(x,b+2.784,.137,.906,1.08,.243,0xbfbcb0,'render');
 }
 for(let x of [-11.867,-5.801,-.651,7.373,11.295]){
  q.posts(x,.196,b+.021,b+3.131,.053,0xd1c9b5,false);
  for(let h of [.257,1.364,2.534,3.088]){
   k.cyl(q.p(x,.196),b+h,.063,.039,0xc7c1b0,'trim');
   q.ctr(x,b+h,.084,.021,.031,.166,0x9c9c8f,'trim');
  }
  lineRun(q,[[x,b+3.126,.196],[x,b+3.212,.196],[x-.285,b+3.212,.767],[x-.672,b+3.212,.872],[x-.672,b+3.442,.872]],.053,porcelain);
 }
 q.beam(-w+.273,b+3.394,1.032,w-.32,b+3.394,1.032,.049,porcelain,'trim','round');
 for(let x of [-4.335,-2.891,-1.389,.192,1.713,3.279,4.837,6.391,7.931,9.596]){
  q.beam(x-.034,b+3.394,1.032,x+.035,b+3.394,1.032,.062,0xe5e1dd,'trim','round');
  lineRun(q,[[x,b+3.401,1.032],[x,b+3.401,1.254],[x,b+3.604,1.254],[x,b+3.604,1.177]],.038,0xe4e0d6);
  q.ctr(x,b+3.463,1.028,.025,.087,.058,0x989a92,'trim');
 }
 for(let j=0;j<3;j++){
  const y=b+3.319+.028*j,z=.203+.023*j;
  lineRun(q,[[-3.986,y,z],[-.723,y,z],[-.631,y-.083,z],[-.17,y-.083,z],[.004,y,z],[1.044,y,z],[1.147,y-.095,z],[1.467,y-.095,z],[1.581,y,z],[4.151,y,z],[4.247,y-.111,z],[4.746,y-.111,z],[4.857,y,z],[7.506,y,z],[7.645,y-.116,z],[8.241,y-.116,z],[8.358,y,z],[10.371,y,z]],.012,porcelain);
 }
 q.ctr(2.214,b+3.343,.229,.098,.128,.091,0xe8e4d7,'trim');
 lineRun(q,[[2.214,b+3.405,.231],[2.214,b+3.467,.231],[2.214,b+3.467,.903]],.012,0xbab6ab);
 k.cyl(q.p(2.214,.903),b+3.464,.126,.083,0x989b99,'trim',false,false,'disc');
 k.cyl(q.p(2.214,.903),b+3.417,.108,.023,0xdce1dd,'lamp',false,false,'disc');
 // Condenser, insulation and the little camera beside the light.
 const u=.093;
 q.ctr(u,b+2.698,.364,1.051,.712,.462,0xddd8c9,'trim',0,true);
 sheet(q,u,b+2.698,.604,1.033,.696,'vent');
 for(let x of [u-.362,u+.362]){
  q.ctr(x,b+2.306,.319,.046,.05,.653,0x777979,'trim');
  q.beam(x,b+2.041,.04,x,b+2.291,.55,.024,0x787877,'trim');
 }
 for(let j=0;j<7;j++)q.ctr(u+.531,b+2.631+j*.041,.353,.018,.016,.178,0x8f9084,'trim');
 lineRun(q,[[u+.516,b+2.566,.434],[u+.596,b+2.566,.434],[u+.596,b+3.11,.434],[u+.225,b+3.145,.153]],.023,0xb6b5a7);
 q.beam(.571,b+3.519,.903,.571,b+3.303,.903,.023,0xa09e93);
 q.beam(.527,b+3.346,.856,.644,b+3.253,.996,.077,0xd9d7ce,'trim','round');
 q.beam(.644,b+3.253,.996,.659,b+3.242,1.015,.058,0x393c39,'trim','round');
}
function returnCounter(f,y){
 const {k,d}=f,q=frame(k,f.p(6.151,d),f.a);
 k.zone='charging';
 q.ctr(0,y+.412,.354,1.502,.792,.587,0x888c86,'steel',0,false,true);
 q.ctr(0,y+.838,.374,1.555,.064,.651,0xaaa89f,'steel');
 q.ctr(0,y+.87,.376,1.558,.012,.655,0xa0a19c,'steel');
 q.ctr(0,y+.909,.055,1.55,.122,.031,0x999995,'steel');
 q.ctr(0,y+.067,.633,1.491,.083,.094,0x535552,'trim');
 k.shadow(q.p(0,.413),y+.014,2.041,1.033,q.a);
 for(let j of [-1,1]){
  const x=j*.371,blue=0x2f57bc;
  q.ctr(x,y+.457,.661,.729,.679,.023,0xa3a29c,'steel');
  q.ctr(x,y+.745,.683,.54,.035,.051,0x626464,'trim');
  q.ctr(x,y+.75,.711,.542,.028,.041,0xc7c5bc,'steel');
  q.ctr(x,y+.886,.39,.572,.027,.433,0x203879,'trim');
  for(let s of [-1,1]){
   q.ctr(x,y+1.044,.39+s*.213,.588,.329,.021,blue,'trim');
   q.ctr(x+s*.283,y+1.044,.39,.022,.329,.434,blue,'trim');
   q.ctr(x,y+1.204,.39+s*.219,.606,.035,.033,0x3c68ca,'trim');
   q.ctr(x+s*.29,y+1.204,.39,.031,.035,.462,0x3965c9,'trim');
   q.ctr(x,y+1.179,.39+s*.233,.602,.014,.017,0x253d89,'trim');
  }
  for(let i=-2;i<=2;i++)q.ctr(x+i*.109,y+1.037,.621,.011,.276,.024,0x4166c7,'trim');
 }
}
function back(f){
 const {k,w,d,street:b}=f;
 const y=b+.022;
 pave(f,-16.916,d-.146,w+1.129,d+5.923,y,'pavers',0xe8e4db,{t:.186,hit:true});
 pave(f,-w,d,w-.262,d+1.15,y+.014,'slabs',0xd2ccc3,{u:.481});
 parking(f,-7.984,d+.956,0,61,8,y+.026);
 k.zone='charging';
 for(let i=0;i<6;i++)moped(f,8.651+i*.834,d+1.055,i===3?PI:0,y+.032,378+i);
 returnCounter(f,y);
 moped(f,4.933,d+.966,-.137,y+.027,802);
 f.ctr(7.575,y+.231,d+.477,.941,.068,.486,0xa0774a,'wood',0,false,true);
 for(let j of [-1,1])f.ctr(7.575+j*.359,y+.131,d+.477,.048,.232,.394,0x454c48,'trim',0,false,true);
 k.seat(f.p(7.57,d+.517),y,-f.a+PI,'教工餐厅门外',.28);
 canteenEaves(f);
 for(let x of [-12.317,-3.136,6.019])drain(f,x,d+3.924,y);
 f.spawn('创园 · 餐厅入口',4.961,d+4.512,y,2.012,d-.329,y+1.566);
 route(f,'创园 · 红砖食堂巷',[-15.117,d+3.317,y],[[13.717,d+3.018]],y);
}
function pruned(q,x,z,b){
 const {k}=q;
 k.zone='grove';
 q.ctr(x,b+.106,z,3.583,.218,1.691,0x898f90,'render',0,false,true);
 q.ctr(x,b+.209,z,3.337,.04,1.486,0x645b45,'render');
 for(let i of [-1,0,1])tuft(k,q.p(x+i*1.031,z),b+.236,1.544,1.381,.634,0x54802d,q.a);
 const trunk=0x6d5942;
 q.beam(x-.172,b+.136,z,x+.113,b+2.724,z-.079,.092,trunk,'pole');
 for(let j=0;j<4;j++){
  const a=2.139*j,x0=x+.52*Math.cos(a),z0=z+.329*Math.sin(a),y=b+.98+j*.506;
  const sz=1.49-j*.148;
  q.beam(x,y-.454,z,x0,y,z0,.048,trunk,'pole');
  k.primitive('smooth',q.p(x0,z0),y,sz*1.234,.528,sz,0x415927,'leaf',a);
  for(let i=0;i<8;i++){
   const t=TAU*i/8;
   tuft(k,q.p(x0+Math.cos(t)*sz*.338,z0+Math.sin(t)*sz*.276),y+.079,sz*.68,sz*.606,.487,0x67973a,q.a+t);
  }
 }
 k.solidBox(q.p(x,z),b+1.306,.349,2.581,.44,q.a);
}
function front(f){
 const {k,w,d,street}=f;
 const b=street+.062;
 k.zone='aprons';
 const height=(x,z)=>{
  const [u,v]=f.uv([x,z]);return b+clamp((v-d)/5.643,0,1)*clamp(.053-.0145*u,-.287,.338);
 };
 const cap=f.rect(-w-.376,d-.022,w+.057,d+6.031);
 k.slab(cap,height,.526,0xf1e8db,'pavers',[],{cast:false,uv:.383});
 const y=(x,z)=>height(...f.p(x,z));
 for(let x of [-14.639,-.924,14.824]){
  const z=d+4.933,h=y(x,z);
  pruned(f,x,z,h);
  lamp(f,x+1.135,z+.193,h+.203);
 }
 for(let x of [-21.612,-3.596,13.535]){
  drain(f,x,d+2.274,y(x,d+2.274));
 }
 bed(f,-24.485,-22.184,d+.449,b,.839);
 bed(f,-9.318,-7.148,d+.411,b,.781);
 bed(f,1.731,5.147,d+.411,b,.765);
 bed(f,10.983,20.262,d+.397,b,.777);
 k.zone='charging';
 for(let x of [-7.817,20.591]){
  f.posts(x,d+5.542,y(x,d+5.542),y(x,d+5.542)+2.616,.034,0x8e9795);
  f.ctr(x,y(x,d+5.542)+2.391,d+5.537,.564,.364,.041,0xa6b5ae,'trim');
  f.sign(x-.241,d+5.561,x+.241,d+5.561,y(x,d+5.542)+2.392,.218,'创园','#f3eee4');
 }
 f.spawn('创园 · 设计工作坊前',17.338,d+4.103,b-.13,7.876,d+.121,b+1.618);
 route(f,'创园1栋 · 入口步道',[-22.653,d+2.742,b+.113],[[19.115,d+2.742]],b-.121);
}
function terrace(f){
 const {k,w,d,street}=f,y=street+.035;
 pave(f,w-.029,-d-.057,w+2.923,d+.35,y,'pavers',0xf1ebdf,{t:.432,hit:true});
 k.zone='charging';
 for(let j=0;j<2;j++){
  const z=3.814+j*4.891,x=w+1.244;
  k.cyl(f.p(x,z),y+.762,.524,.063,0xae8760,'wood',true,true);
  k.cyl(f.p(x,z),y+.396,.057,.754,0x747f7c,'pole',true,true);
  k.cyl(f.p(x,z),y+.051,.319,.055,0x535b5c,'pole');
  k.cyl(f.p(x,z),y+1.233,.029,2.441,0x98a3a1,'trim');
  k.primitive('urn',f.p(x,z),y+1.825,.392,1.561,.391,0x577978,'textile',f.a);
  k.cyl(f.p(x,z),y+1.562,.144,.069,0x345a56,'textile');
  k.cyl(f.p(x,z),y+2.673,.054,.148,0x494c4b,'pole');
  for(let t of [-1,1])chair(k,f.p(x,z+.961*t),y,f.a+(t>0?0:PI),{label:'创园1栋 · 伞下小桌',col:0x474b44,frame:0x4e534c});
  if(j===1)waterBottle(f,x+.24,z+.238,y+.801);
 }
 for(let i=0;i<3;i++)tree(f,w+.747+i*.333,d+.626+i*.312,y+.001,5.18+i*.728,4,.731);
 // Bright red standpipe, brackets and exterior condenser rails in the
 // gap separating the staff restaurant and the design workshop.
 const side=frame(k,f.p(.013,-d),f.a+PI);
 for(let s of [-1,1]){
  const x=s>0?10.138:-1.141;
  side.beam(x-6.282,y+.214,.111,x+5.012,y+.214,.111,.058,0xb64c42);
  side.beam(x-6.282,y+.087,.113,x+5.012,y+.087,.113,.033,0xcc6456);
  for(let i=0;i<4;i++)side.ctr(x-5.989+3.42*i,y+.156,.087,.057,.234,.127,0x6d7772,'trim');
 }
}
// At the west end of the charging lane, panorama 419 looks back along
// the grass bank and across the side road (404 / 409). The two modelled
// streets have different floor elevations. Tie the grades with a short,
// tapering run of brickwork and keep a clear gap in the roadside fence.
function westLanding(garage,street){
 const {k}=garage,q=frame(k,garage.p(0,-garage.d),garage.a+PI);
 const y0=garage.street+.014,y1=street.street+.012;
 const from=garage.w-.617;
 const samples=16,pts=[],uv=[],tris=[];
 k.zone='aprons';
 const P=(s,t)=>{
  const a=q.p(from,.171+4.492*t),b=street.p(34.962,-10.287-4.302*t);
  return [a[0]+s*(b[0]-a[0]),a[1]+s*(b[1]-a[1])];
 };
 for(let j=0;j<=samples;j++){
  const s=j/samples;
  // Above u≈30 the upper street and its grade mesh overlap.
  const h=y0+Math.min(1,s/.756)*(y1-y0)+.006;
  for(let i=0;i<4;i++){
   const t=[0,.024,.976,1][i],p=P(s,t),n=pts.length;
   pts.push([p[0],h,p[1]]);uv.push([p[0]/4.8,p[1]/4.8]);
   if(i&&j)for(const ids of [[n-5,n-4,n],[n-5,n,n-1]]){
    k.face(ids.map(v=>pts[v]),i===2?0xe8dbd9:0xaeaead,i===2?'chargeLane':'render',ids.map(v=>uv[v]));
    tris.push(...ids);
   }
  }
 }
 k.hit.collision(pts,tris);
 for(let i of [0,3])for(let j=1;j<=samples;j++){
  const a=pts[(j-1)*4+i],b=pts[j*4+i];
  const base=v=>[v[0],Math.min(v[1]-.091,k.H(v[0],v[2])-k.ground-.081),v[2]];
  const strip=[base(a),base(b),b,a];
  if(i===0)strip.reverse();
  k.face(strip,0xaaa8a4,'render');
  k.hit.collision(strip,[0,1,2,0,2,3]);
 }
 // Granite strips mark the approach at the end of the cycle spaces.
 for(let j=0;j<6;j++)pave(q,21.321+j*.33,1.172,21.52+j*.33,4.626,y0+.004,'slabs',0xb9b9b2,{u:.864});
 bins(q,22.06,.468,y0+.015);
 const targets=[.34,.72,1].map(s=>q.uv(P(s,.63+.23*s)));
 targets.push(q.uv(street.p(30.502,-13.984)));
 route(q,'创园4栋 · 充电棚到创园东路',[23.219,3.023,y0],targets,y1);
}
export function service(k,By){
 chargingRow(By.C4);westLanding(By.C4,By.C5);annex(By.C2);back(By.C2);front(By.C1);terrace(By.C1);
}
