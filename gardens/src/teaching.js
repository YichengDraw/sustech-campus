import {vending} from './northHouse.js';
import {upperPrint} from './print.js';
import * as T from 'three';
import {PI,TAU} from '../../center/kit.js';
import {plant,table,shelf,chair,lounge,coffee} from '../../center/furniture.js';
import {child,group,ivory,ash,steel,iron,ink,jade,deck,slope,pave,pane,fins,acUnit,awning,banner,windowWall,tree,lamp,route,spot} from './model.js';
import {hedge,bed,bench,bikes,bins,fireplug,bulletin,ceilingGrid} from './street.js';
import {greyTop,faceGrey} from './gray.js';
import {lecture} from './lecture.js';
export const eastern=[
 {id:1,x:31.328,z:51.688,w:50.117,d:20.882,b:.553,h:4.729},
 {id:2,x:31.571,z:17.847,w:50.153,d:25.172,b:.553,h:4.724},
 {id:3,x:31.84,z:-19.254,w:50.121,d:24.231,b:.102,h:4.321}
];
const tile=0xd7bf9c,sea=0x348c89,warm=0xc69c87;
function windScreen(q,y,h,w){
 const {k}=q,n=Math.round(w/.813);
 q.ctr(0,y+(h-y)*.5,.075,w,h-y,.179,0x49585b,'sash');
 for(let i=0;i<=n;i++)q.ctr((i/n-.5)*w,y+(h-y)/2,.374,.137,h-y,.721,0xbcbfbd,'stucco',-.102,true,true);
 for(let dy of [.077,h-y-.084])q.ctr(0,y+dy,.384,w+.149,.169,.811,0x959c9a,'alum');
}
function lockers(q,u,v,b,count=10){
 const {k}=q,w=.478*count;
 q.ctr(u,b+1.186,v,w,2.365,.552,0x274a62,'read',0,true,true);
 for(let i=0;i<count;i++){
  const x=u+(i-(count-1)/2)*.478;
  for(let j=0;j<6;j++){
   q.ctr(x,b+.196+j*.391,v+.284,.449,.367,.039,i%4===0?0x7e9db1:0x4482a7,'read');
   q.ctr(x+.143,b+.209+j*.391,v+.311,.066,.032,.011,0xd8e1de,'read');
  }
 }
 q.ctr(u,b+2.401,v,w+.059,.116,.624,0x82919c,'alum');
 q.ctr(u,b+1.311,v+.326,.584,.745,.054,0xb4a693,'read');
 q.ctr(u,b+1.382,v+.374,.416,.349,.048,0x285d61,'line');
 q.sign(u-.18,v+.421,u+.18,v+.421,b+1.391,.089,'自助取件');
}
function landings(f,r){
 const {k}=f,{id,b,h,w,d}=r;
 group(k,id===3?'LAlumniTrim':'LTeachTrim',()=>{
  for(let s of [-1,1]){
   const q=child(f,w*.5*s,id===3?4.371:3.718,s*PI/2);
   for(let j=0;j<4;j++){
    const y=h+j*3.613;
    q.ctr(0,y-.109,.907,2.568,.216,1.961,0xacafae,'stone',0,true,true);
    pane(q,.011,y+1.258,.279,1.361,2.535,{frames:1,fr:steel});
    for(let i of [-1,1])q.rail(i*1.247,.284,i*1.247,1.846,y,1.045,{dense:true,collide:false});
    q.rail(-1.25,1.847,1.25,1.847,y,1.044,{dense:true,collide:false});
    if(j===3)q.ctr(0,y+2.904,.931,2.756,.133,1.953,steel,'alum',0,true);
   }
   const g=child(f,s*(w/2-1.995),0,s>0?PI:0);
   g.stairs(-.836,6.993,-.836,2.912,1.673,b,b+1.828,{count:11});
   g.block(-1.752,1.227,1.789,2.918,b+1.618,b+1.826,0xc0b8ad,'stone',true);
   g.rail(-1.73,1.275,-1.73,2.882,b+1.828);
   g.rail(-1.766,1.25,1.776,1.25,b+1.81);
   g.rail(1.734,1.256,1.734,2.885,b+1.81);
   if(id===1&&s<0){upperPrint(g,r);continue}
   g.block(.012,2.892,1.807,3.115,b,h,faceGrey,'stucco',true);
   pane(g,.869,b+2.785,3.124,1.237,1.931,{frames:1,fr:steel,lit:false});
  }
 });
}
function portal(q,{id,w,d,b,h}){
 const {k}=q;
 const color=id===3?sea:faceGrey;
 const span=w/2;
 for(let s of [-1,1]){
  const f=child(q,0,d*.5*s,s>0?0:PI);
  for(let i=0;i<(id===3?8:7);i++){
   const x=(i-(id===3?3.5:3))*(w-1.573)/(id===3?7:6);
   f.ctr(x,b+(h-b)*.5,-.426,.671,h-b,.693,color,'stucco',0,true,true);
   f.ctr(x,b+.172,-.426,.693,.346,.692,id===3?0x3e7874:0x999b99,'stone');
   if(s>0||id===3)f.ctr(x,h-.229,-2.295,.514,.421,4.112,0xd9d6cb,'solid',0,true);
  }
  if(s>0||id===3)f.beam(-span+.231,h-.513,-1.154,span-.231,h-.513,-1.154,.065,0x9d231e);
  if(s>0||id===3)f.beam(-span+.258,h-.657,-1.367,span-.258,h-.657,-1.367,.047,0x902c25);
  if(s>0||id===3)for(let i=0;i<14;i++){
   const u=(i-6.5)*(w-2.226)/14;
   f.ctr(u,h-.151,-2.119,1.033,.079,.217,0xf8e7cd,'lamp');
   if(i%3===1)k.light(f.p(u,-2.093),h-.37,7.597,5.96,0xffe9cd);
  }
 }
 if(id!==3){
  q.stairs(0,d*.5+1.184,0,d*.5-.03,w,.052,b,{count:3,edge:false,stone:0xcfc4b4});
  for(let s of [-1,1]){
   const f=child(q,s*w/2,0,s*PI/2);
   const z=s>0?-1:1;
   f.stairs(z*(d*.5-2.134),1.284,z*(d*.5-2.134),0,4.179,.048,b,{count:3,edge:false});
  }
 }
 const e=child(q,-span,-d*.5+1.02,-PI/2);
 if(id===3){
  const u=-d/2+5.871;
  const west=child(q,-span,0,-PI/2);
  for(let j=0;j<8;j++)west.ctr(u,h+.904+j*1.805,.273,11.771,1.806,.202,j%2?0xd7d9d8:0xb9c2c6,'stucco');
  banner(west,u,h+5.613,.417,'3','荔园',0x396775);
  // Small projecting service landings on the west end, visible in the
  // general affairs photograph looking from the raised lawn towards 6.
  for(let j=0;j<4;j++){
   const x=u+6.661,y=h+j*3.613;
   west.ctr(x,y+.053,.651,2.831,.164,1.16,0xc4c9cb,'stone',0,true);
   west.ctr(x,y+.966,1.224,2.729,.049,.064,0x5b696c,'alum');
   for(let i=-7;i<=7;i++)west.ctr(x+.187*i,y+.568,1.223,.026,.803,.026,0x667476,'alum');
   for(let s of [-1,1])west.ctr(x+s*1.349,y+.966,.678,.054,.047,1.182,0x616f72,'alum');
   west.ctr(x+.324,y+.492,.535,1.012,.658,.508,0xd9dcdb,'alum');
  }
  for(let j=0;j<4;j++){
   const x=-17.619+j*3.016;
   q.ctr(x,b+.541,-8.223,2.885,1.131,.535,0xc4bc9f,'read',0,false,true);
   q.ctr(x,b+.976,-8.488,2.841,.279,.043,0x609498,'read');
   for(let i=0;i<5;i++){
    q.ctr(x+(i-2)*.518,b+.537,-8.497,.479,.471,.042,i%2?0xa8b98b:0x9eb8ba,'read');
    q.ctr(x+(i-2)*.518,b+.589,-8.541,.238,.02,.027,0x364841,'alum');
   }
  }
 }else banner(e,id===2?3.827:1.615,h+2.424,.387,''+id,'荔园',0x3d757d);
}
function panelWave(f,b,h){
 const {k}=f;
 // Western end wall. Shape and mullion profile follow the 787 panorama.
 const n=46,lo=-1.926,hi=4.461,bits=[];
 const delta=u=>.271*Math.sin(u*1.746+.661);
 const points=[];
 for(let i=0;i<=n;i++){
  const u=lo+(hi-lo)*i/n;
  const v=(u-lo)/(hi-lo),soft=Math.sqrt(Math.max(0,1-Math.pow((v-.5)*2,10)));
  bits.push([u,b+1.915+delta(u)-.96*soft,b+1.915+delta(u)+.96*soft]);
 }
 const contour=[[-2.526,b],[5.294,b],[5.294,h],[-2.526,h]];
 const hole=[...bits.map(([x,y])=>[x,y]),...bits.slice(1,-1).reverse().map(([x,y,Y])=>[x,Y])];
 const face=(pts,m,c,offset=0,cast=false)=>{
  let rings=pts.map(a=>a.map(([x,y])=>new T.Vector2(x,y)));
  let ix=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)),all=rings.flat();
  for(let t of ix)k.face(t.map(i=>f.pt(all[i].x,all[i].y,offset)),c,m,t.map(i=>[all[i].x*.334,all[i].y*.334]),cast);
 };
 face([contour,hole],'stucco',0x343e46,.17,true);
 face([hole],'glass',0x8cabb1,.033);
 k.solidBox(f.p(1.384,.084),(h+b)/2,7.82,h-b,.263,f.a);
 for(let i=0;i<hole.length;i++){
  const [u,y]=hole[i],[U,Y]=hole[(i+1)%hole.length];
  f.beam(u,y,.177,U,Y,.177,.087,0x8e989a,'steel');
  f.beam(u,y,.053,U,Y,.053,.054,0x677372,'alum');
 }
 for(let i of [7,23,38]){
  const [u,y,Y]=bits[i];f.ctr(u,(y+Y)/2,.031,.062,Y-y,.082,0x414a50,'alum');
 }
 f.ctr(-4.162,h-.527,.061,3.298,1.038,.213,0x35424a,'stucco',0,true,true);
 f.ctr(-5.467,b+1.421,.069,.68,2.945,.211,0x35424a,'stucco',0,true,true);
 f.ctr(-2.775,b+1.456,.069,.454,2.937,.211,0x35424a,'stucco',0,true,true);
 windowWall(f,-5.168,-2.884,.041,b,3.116,-4.041,'荔园2栋活动室',1.937,steel);
 for(let x of [-5.234,-2.911])f.beam(x,b,.174,x,b+2.957,.174,.079,0x939ba2,'alum');
 f.ctr(-4.035,b+2.752,.163,1.223,.174,.064,0x9d3026,'solid');
 f.sign(-4.596,.213,-3.51,.213,b+2.759,.142,'平安喜乐');
 f.stairs(-4.019,1.386,-4.019,.156,2.663,.051,b,{edge:false,count:3});
}
function westRoom(q,r){
 const {k}=q,{w,d,b,h}=r;
 const f=child(q,-w*.5,-d*.5+5.802,-PI/2);
 group(k,'LTeach',()=>{
  panelWave(f,b,h);
  f.ctr(-.195,b+2.047,-8.097,11.251,h-b,.254,0xdeceb4,'read',0,true,true);
  for(let x of [-5.721,5.223])f.ctr(x,b+2.095,-4.043,.217,h-b,8.172,0xe8e4dc,'solid',0,true,true);
  f.ctr(5.211,b+2.093,-.011,.206,h-b,.311,0x3c4549,'solid',0,true,true);
  group(k,'LWave',()=>{
  ceilingGrid(f,-5.537,-7.892,5.001,-.173,h-.105,4,3);
  shelf(k,f.p(-1.775,-7.775),b,f.a,5.722,{height:2.179});
  for(let u of [-1.841,1.528])table(k,f.p(u,-5.344),b,f.a,2,{lamps:false,color:0xd0b892,label:'荔园 · 活动室',props:.362});
  coffee(k,f.p(2.389,-2.187),b,.495);
  for(let s of [-1,1])lounge(k,f.p(2.389+1.026*s,-2.184),b,f.a+s*PI/2,s===1?0x529592:0xbe845d,'荔园 · 靠窗');
  plant(k,f.p(4.481,-1.027),b,1.738);
  });
  spot(f,'荔园2栋 · 活动室',-3.661,-2.084,b,2.542,-2.205,b+1.273,'学习');
  route(f,'荔园2栋西侧活动室',[-4.041,2.255,.049],[[-4.036,-2.039],[.427,-2.144]],b);
 });
}
function eastWall(q,r){
 const {id,w,d,h,b}=r;
 const x=w/2-5.118;
 const Z=d/2-4.211;
 q.block(11.016,-d/2+.355,x,Z,b,h,0xabaead,'stucco',true);
 for(let u of [12.79,16.29,19.028])pane(q,u,b+1.782,Z+.062,2.34,1.78,{fr:steel});
 for(let j=0;j<5;j++){
  const e=child(q,x,-d/2+1.953+j*3.181,PI/2);
  pane(e,0,b+1.739,.056,2.217,1.624,{fr:steel});
 }
}
function classroom(f,r){
 const {k}=f,{id,b,h,d,w}=r;
 const q=child(f,-5.631,-d/2+.671);
 const len=id===1?14.206:17.832;
 group(k,'LTeach',()=>{
  for(let s of [-1,1])q.ctr(8.372*s,(h+b)/2,len*.5,.175,h-b,len,0xe6e2d6,'stucco',0,true,true);
  for(const [x,X]of [[-8.369,1.157],[3.861,8.372]]){
   q.ctr((x+X)/2,b+.461,len,X-x,.922,.18,ivory,'stucco',0,true,true);
   q.gate(x,len,X,len,b+.91,1.791,{pitch:1.16,sill:.037,framing:steel});
  }
  windowWall(q,1.134,3.898,len,b,2.789,2.48,'荔园'+id+'栋101后门',2.124,iron,true,2.36);
  q.ctr(0,(h+b+2.617)*.5,len,16.742,h-b-2.617,.223,faceGrey,'stucco',0,true,true);
  q.ctr(3.916,b+2.913,len+.123,1.079,.347,.103,0x375e63,'read');
  q.sign(3.422,len+.184,4.426,len+.184,b+2.923,.259,'101');
  q.ctr(0,(h+b)*.5,-.163,16.752,h-b,.178,0xdfcfa6,'read',0,true,true);
 });
 lecture(q,id,b,h,len);
 const front=d-.671;
 route(q,'荔园'+id+'栋南广场上台阶',[2.479,front+2.226,.048],[[2.479,front-.771],[2.49,len+1.059],[2.474,len-1.553]],b);
}
function teaching(q,r){
 const {k}=q,{id,b,h,w,d}=r;
 group(k,'LTeach',()=>{
  greyTop(q,w,d,h,4,'LTeachTrim',{n:14,m:6,h:3.613,ends:[0],lobby:id===1});
  deck(q,-w/2,-d/2,w/2,d/2,b,0xe0d0b2,'apron',3.314,b+.092);
  if(id===1){
   const g=child(q,-w/2+1.995,0);
   q.deck(-w/2,-d/2,w/2,d/2,h,0xe2dfd4,'interior',.197,[g.rect(-1.722,1.157,1.812,6.971)],{uv:.33,under:0xe1dfd6,edge:0xbbbbac});
  }else q.ctr(0,h-.093,0,w,.184,d,0xe1dfd6,'stucco',0,true,true);
  portal(q,r);
  const f=child(q,0,-d/2,PI);
  windScreen(child(f,id===1?0:-3.783,0),b,h,id===1?w-.122:w-7.736);
  eastWall(q,r);classroom(q,r);
  const g=child(q,w/2-8.531,d/2-3.867);
  lockers(g,0,0,b,id===2?12:7);
  vending(q,12.171,d/2-3.715,b,1);
  if(id===2)westRoom(q,r);
  for(let u of [-16.972,-9.322,2.758,9.963,17.531]){
   const v=d/2-.917;
   q.ctr(u,h-.562,v,1.525,.704,1.327,0xc4c3b9,'alum');
   for(let s of [-1,1])q.ctr(u+.294*s,h-.561,v+.684,.532,.519,.073,0x424e50,'alum');
  }
 });
 landings(q,r);
 group(k,'LTeachStreet',()=>{
  for(let x of [-16.549,-7.183,7.144,16.647])bed(q,x,d/2+2.502,.048,2.454,1.172,{flowers:true,deep:.344});
  if(id===1){
   for(let x of [-18.321,-5.546,8.317,18.672])bikes(q,x,-d/2-2.069,PI,733+Math.floor(x),8,.058);
   bulletin(q,-w/2-.741,4.954,.056,-PI/2);
  }
  if(id===2){
   bikes(q,10.142,d/2+2.048,0,766,8,.052);
   bench(q,-12.374,d/2-2.27,b,2.734,PI,'荔园 · 架空层');
  }
 });
}
function alumni(q,r){
 const {k}=q,{w,d,h,b}=r;
 group(k,'LAlumni',()=>{
  greyTop(q,w,d,h,4,'LAlumniTrim',{n:14,m:6,h:3.613,ends:[0]});
  deck(q,-w/2,-d/2,w/2,d/2,b,0xc9c0ae,'apron',3.197,.181);
  q.ctr(0,h-.101,0,w,.201,d,0xd3d1c7,'stucco',0,true,true);
  portal(q,r);
  q.block(-17.668,-8.061,17.696,-7.824,b,h,sea,'stucco',true);
  for(let s of [-1,1]){
   q.block(17.639*s,-8.026,17.892*s,5.056,b,h,sea,'stucco',true);
   q.block(s*2.922,4.864,s*17.758,5.054,b,h,sea,'stucco',true);
   for(let i=0;i<4;i++)pane(q,s*(4.827+i*3.487),b+1.696,5.133,2.61,1.576,{fr:0x528378,frames:3});
  }
  windowWall(q,-3.042,3.042,4.976,b,3.038,0,'荔园3栋校友会大厅',2.141,iron);
  q.ctr(0,b+3.511,5.019,6.207,1.155,.204,sea,'stucco',0,true,true);
  q.sign(-2.693,5.133,2.693,5.133,b+3.373,.344,'南方科技大学校友会');
  group(k,'LAlumniHall',()=>{
  q.ctr(0,b+1.943,-3.526,9.913,3.867,.242,0x316e66,'read',0,true,true);
  q.sign(-3.618,-3.387,3.618,-3.387,b+2.331,.607,'南方科技大学校友会');
  q.sign(-3.704,-3.387,3.704,-3.387,b+1.823,.278,'SUSTech Alumni Association');
  q.ctr(0,b+.514,-1.563,6.332,1.017,1.138,0xba9666,'wood',0,true,true);
  q.ctr(0,b+1.055,-1.561,6.538,.084,1.232,ivory,'desk');
  q.ctr(0,b+.653,-.971,6.337,.072,.052,0xe1dbbe,'read');
  for(let i of [-1,1]){
   plant(k,q.p(i*4.294,-1.536),b,1.923);
   q.block(i*10.657,-7.978,i*10.956,4.888,b,h,ivory,'read',true);
   coffee(k,q.p(i*7.276,1.178),b,.604);
   for(let s of [-1,1])lounge(k,q.p(i*7.276,1.178+s*1.273),b,q.a+(s>0?0:PI),0x487977,'荔园3栋 · 会客');
  }
  ceilingGrid(q,-10.19,-5.961,10.181,4.426,h-.142,6,3);
  });
  spot(q,'荔园3栋 · 校友会大厅',2.216,3.553,b,-2.059,-2.988,b+1.463,'建筑');
  route(q,'荔园3栋进校友会',[0,13.793,.044],[[0,5.933],[0,2.917],[.02,.072]],b);
 });
 landings(q,r);
}
function paths(L){
 const {k}=L;
 group(k,'LTeachStreet',()=>{
  for(const [z,Z]of [[-35.138,-31.21],[-7.204,-3.198],[3.613,5.534],[30.384,32.682],[38.339,41.218],[61.991,67.73]])pave(L,5.744,z,59.894,Z,.046,warm);
  for(const [z,Z]of [[-31.614,-7.109],[5.031,30.517],[41.021,62.168]]){
   pave(L,3.917,z,6.983,Z,.051,warm);
   pave(L,56.161,z,60.114,Z,.052,warm);
  }
  for(let u of [8.019,19.438,31.257,44.622,53.496]){
   tree(L,u,66.687,.053,6.898+k.rand()*2.176,1,.761);
   tree(L,u,-34.329,.067,6.516+k.rand()*1.251,0,.686);
  }
  for(let v of [-25.042,-15.732,-6.357,8.417,18.857,28.226,45.092,53.478,60.319]){
   tree(L,59.224,v,.061,5.972+k.rand()*1.791,0,.664);
  }
  for(let z of [-8.4,12.927,25.198,39.754,48.673,57.488]){
   bed(L,4.592,z,.071,.998,2.394,{deep:.414,flowers:true});
  }
  for(let z of [-26.723,1.671,30.456,49.748])lamp(L,4.873,z,.068,4.259);
  bins(L,10.494,-5.898,.061);
  bins(L,52.148,63.864,.061);
  spot(L,'荔园1栋和2栋',4.483,35.238,.058,44.77,38.343,4.787,'建筑');
 });
}
export function teachingHalls(L){
 paths(L);
 for(const r of eastern){
  const q=child(L,r.x,r.z);
  if(r.id===3)alumni(q,r);else teaching(q,r);
 }
}
