import * as T from 'three';
import {clippedRow} from '../src/pruned.js';
import apron from './approach.json';
import {PI,clamp,seedRand} from '../center/kit.js';
import {frame,texture} from '../gym/frame.js';
import {parking,staticCycle} from '../lakeside/parking.js';
import {tuft} from '../lakeside/planting.js';
import {pave,blendPaving,lamp,road,paving,bed,ballplant,topiary,tree,stripe,mark,yellow,stalls,vending,arrow,drain} from './street.js';
import {sheet} from './finishes.js';
import {moped,bins} from './service.js';
import {route} from './body.js';
import {car} from './fleet.js';

const pale=0xbebcb1,green=0x6c994e,grey=0x8d9694;
const span=[-38.53,-34.04,-28.85,-23.41],heights=[49.2,48.57,48.40,47.70];
const parts=u=>{
 const i=u<=span[1]?0:u<=span[2]?1:2;
 const g=(heights[i+1]-heights[i])/(span[i+1]-span[i]);
 return [heights[i]+clamp(u-span[i],0,span[i+1]-span[i])*g,g];
};

function hydrant(q,x,z,b){
 const {k}=q;k.zone='pickets';
 const r=0xbd2724;
 for(const [h,d,l,c] of [[.36,.094,.713,r],[.12,.13,.069,r],[.015,.135,.062,0x594f40],[.72,.134,.045,r],[.818,.057,.084,r],[.45,.096,.083,0xf1e6b4]]){
  k.cyl(q.p(x,z),b+h,d,l,c,'trim');
 }
 k.primitive('dome',q.p(x,z),b+.735,.246,.137,.246,r,'trim',q.a);
 q.beam(x-.199,b+.552,z,x+.199,b+.552,z,.069,r,'trim','round');
 q.beam(x,b+.504,z,x,b+.504,z+.157,.091,r,'trim','round');
 for(let s of [-1,1])q.beam(x+.161*s,b+.552,z,x+.221*s,b+.552,z,.091,0xa5a8a1,'trim','round');
 k.solidBox(q.p(x,z),b+.374,.35,.744,.297,q.a);
}
function box(q,x,z,b,a=0){
 const {k}=q,r=frame(k,q.p(x,z),q.a+a);
 k.zone='charging';
 r.ctr(0,b+1.276,0,3.32,2.433,1.759,0xbbbdb4,'trim',0,true,true);
 r.ctr(0,b+2.486,0,3.454,.092,1.916,0xd3d6d3,'trim');
 r.ctr(0,b+.134,0,3.364,.191,1.837,0x949891,'render');
 for(let i=0;i<4;i++){
  const u=(i-1.5)*.797;
  r.ctr(u,b+1.271,.891,.763,2.102,.043,0xd1d1ca,'trim');
  r.ctr(u+.292,b+1.255,.926,.027,.175,.028,0x434741,'trim');
  sheet(r,u,b+.593,.919,.638,.443,'baffle',0x838c89);
  r.ctr(u,b+1.768,.927,.178,.078,.008,0xdcaf24,'trim');
 }
}
function ivy(f,t,patches){
 const {k,w,h,b,n}=f,q=frame(k,f.p(t*w,0),f.a+t*PI/2);
 k.zone='vines';
 const rand=seedRand(7125+f.number*503+t*19);
 for(const [x,r,lo,hi] of patches){
  const top=Math.min(h*n,hi),w=Math.round(1.248*r+.401);
  for(let j=0;j<w;j++){
   const u=x+(j-(w-1)*.5)*r/w;
   let y=top-(.5+rand()*1.1)*Math.abs(u-x)/Math.max(r,.2);
   const min=lo+rand()*2.041,l=y-min,m=Math.max(1,Math.round(l/1.491));
   if(l<.52)continue;
   const H=l/m;
   for(let i=0;i<m;i++){
    const z=.041+j*.0024+i*.003;
    const dr=Math.sin(i*.82+j*.173)*.232+(rand()-.5)*.317;
    // A layer of mature leaves and a shorter, lighter flush near the
    // edges of the vines obscure different areas of the masonry.
    const width=r/w*(1.829+rand()*.495),ht=H*(1.776+rand()*.467);
    sheet(q,u+dr,b+y-H*(i+.447),z,width,ht,'ivyStrands',k.blend(0x649346,.227));
    if((i+j)%3!==0)sheet(q,u+dr+.273,b+y-H*(i+.779),z+.029,width*.727,ht*.718,'ivyStrands',k.blend(0x72994c,.215));
   }
   if(j%3===0){
    q.beam(u,b+min-.731,.09,u+.257,b+min+1.912,.076,.012,0x68503e,'pole');
    q.beam(u+.074,b+min+.152,.09,u-.211,b+min+1.481,.073,.008,0x68503e,'pole');
   }
  }
 }
}
function curbTree(q,x,z,b,t=1,h=6.7,dir=1){
 bed(q,x-.904,x+.904,z,b,1.406,{h:.281,c:0x628f3b,buds:false});
 tree(q,x,z,b+.063,h,t,.928,true);
 if(dir)lamp(q,x+dir*1.179,z,b);
}
function patchGround(a,x,z){
 const [,v,grid]=a;
 const u=clamp((x-grid[0][0])/(grid.at(-1)[0]-grid[0][0])*(grid.length-1),0,grid.length-1);
 const j=Math.min(grid.length-2,Math.floor(u));
 const point=([X,to,Y])=>{
  const f=clamp((z-v)/(to-v)*(Y.length-1),0,Y.length-1),i=Math.min(Y.length-2,Math.floor(f));
  return Y[i]+(Y[i+1]-Y[i])*(f-i);
 };
 return point(grid[j])*(1-(u-j))+point(grid[j+1])*(u-j);
}
function slopeMesh(q,pick,x0,z0,x1,z1,y,mat='pavers',color=paving){
 const {k}=q;
 const [key,z,grid]=pick;
 const full=x0==null;
 const a=full?grid:Array.from({length:5},(_,i)=>{
  const x=x0+(x1-x0)*i/4;
  return [x,z1,Array.from({length:6},(_,j)=>patchGround(pick,x,z0+(z1-z0)*j/5)+y)];
 });
 const rows=a[0][2].length,pts=[],tris=[],uv=[],edges=[],v0=full?z:z0;
 const uvscale=mat==='pavers'?.416:.253;
 for(const [i,[x,d,heights]]of a.entries()){
  for(let j=0;j<rows;j++){
   const v=v0+(d-v0)*j/(rows-1),b=heights[j];
   const p=q.pt(x,b,v);
   const n=pts.push(p)-1;
   uv.push([p[0]*uvscale,p[2]*uvscale]);
   if(i&&j)for(let ids of [[n-rows-1,n-rows,n],[n-rows-1,n,n-1]]){
    k.face(ids.map(c=>pts[c]),color,mat,ids.map(c=>uv[c]));tris.push(...ids);
   }
   if(j===rows-1&&full&&key!=='main'&&key!=='east'&&key!=='west'){
    const b0=patchGround(pick,x,v-.203);
    edges.push([q.pt(x,b0+.011,v-.203),q.pt(x,b+.009,v-.063)]);
   }
  }
 }
 k.hit.collision(pts,tris);
 for(let i=1;i<edges.length;i++)k.face([edges[i-1][0],edges[i-1][1],edges[i][1],edges[i][0]],yellow,'roadmark');
}
function junction(By){
 const {k}=By.C5;
 k.zone='aprons';
 for(let g of apron){
  const q=g[0]==='8'?By.C8:By.C5;
  slopeMesh(q,g,null,null,null,null,0,'tar',road);
 }
}
// Planting banks at the ends of the two ramps. Round off the side nearest
// the hydrant, leaving the paving and the access path clear.
function bank(f,x,z,y,length,depth,colour,seed){
 const {k}=f;
 k.zone='grove';
 f.ctr(x,y+.043,z,length-.15,.099,depth-.124,0x576c37,'render');
 const edge=(u,d,h)=>{
  const over=Math.max(0,Math.abs(u-length*.5)-length*.277)/(.223*length);
  return f.pt(x+u-length*.5,y+.076+h,z+d*(1-.254*over**2.7));
 };
 clippedRow(k,edge,length,depth,(u,v)=>.241+.022*Math.sin(u*4)+v*.014,seed,colour);
 k.solidBox(f.p(x,z),y+.152,length-.157,.343,depth*.811,f.a);
}
function swords(q,x,z,y,length,depth,seed,h=.758,red=false){
 const {k}=q,r=seedRand(seed);
 k.zone='grove';
 const count=Math.ceil(length*depth*5);
 for(let i=0;i<count;i++){
  const u=x+length*((i+r())/count-.5),v=z+depth*(r()-.5),scale=h*(.717+r()*.532);
  for(let j=0;j<25;j++){
   const a=2.399*j+u,reach=(j+.37)/25,l=scale*(.644+.383*r())*(1-.31*reach);
   const turn=new T.Quaternion().setFromEuler(new T.Euler(-1.161+1.166*reach+.174*r(),a,.271*(r()-.5),'YXZ'));
   const tint=(red?[0x7e322e,0x58272d,0x985542,0xb6635c,0x804134,0x642330]:[0x799b47,0x6c992a,0x577235,0xb4c352,0x738d45,0x829f38])[Math.floor(r()*6)];
   k.primitive('blade',q.p(u,v),y,l*(.063+.07*r()),l*.757,l,tint,'leaf',turn);
  }
 }
}
function borderGarden(f,x,z,y,seed,treeAt=0){
 const {k}=f;
 const length=3.761;
 bed(f,x-length/2,x+length/2,z,y,2.223,{h:.01,trim:false});
 k.solidBox(f.p(x,z),y+.17,length-.102,.336,2.135,f.a);
 clippedRow(k,(u,d,h)=>f.pt(x+u-length/2,y+.082+h,z+.826+d),length,.701,()=>.257,seed,0x74a53d);
 swords(f,x,z-.237,y+.105,length-.207,1.427,seed+109,.523);
 swords(f,x,z-.444,y+.109,length-.278,.689,seed-313,.883,true);
 if(treeAt)tree(f,treeAt,z+1.34,y+.059,7.211,0,.702);
}
function hydrantStand(f,x,z,b){
 const {k}=f,q=frame(k,f.p(x,z),f.a+.452);
 k.zone='pickets';
 for(let t of [-1,1]){
  for(let u of [-.194,.194])q.beam(u,b+.018,t*.217,u,b+.633,0,.016,0xb5a179,'trim');
  q.beam(-.199,b+.081,t*.192,.199,b+.081,t*.192,.015,0xc3ae83,'trim');
 }
 q.ctr(0,b+.591,0,.435,.162,.047,0xc2af84,'trim');
 q.ctr(0,b+.587,.032,.351,.109,.018,0xede5ce,'trim');
 q.sign(-.163,.047,.163,.047,b+.593,.071,'请勿停车','#864638');
 k.shadow(q.p(0,0),b,.726,.536,q.a);
}
function sideFront(f){
 const {k,w,d,entry,number,street:b}=f;
 const west=number===8,s=west?-1:1;
 const y=b+.014;
 const l=west?-w+.046:-w-.001,r=west?w+.006:w;
 const profile=apron.find(p=>p[0]===String(number));
 const yAt=(x,z)=>patchGround(profile,x,z);
 pave(f,l,d-.005,r,13.33,y,'tar',road,{t:.106,hit:true});
 const i=west?-23.79:-9.822,slots=west?13:12;
 stalls(f,i,d+.062,d+4.877,slots,2.546,y,number*117,{skip:west?[3,9]:[4,10]});
 const c=entry-4.983*s;
 for(const [x,a] of [[c,3.03],[entry+4.833*s,2.14]]){
  const x0=x-a*.5,x1=x+a*.5;
  pave(f,x0-.357,d,x1+.367,13.325,y+.021,'pavers',paving,{t:.088,hit:true});
  slopeMesh(f,profile,x0-.357,13.325,x1+.367,d+4.686,.021);
  bank(f,x,d+(west?1.738:1.435),y+.018,west&&x===c?a+.479:a-.054,west?3.106:2.568,west?0x70973b:0x97ba40,15817+number*14+Math.floor(x));
  if(x===c){
   topiary(f,x-.384*s,d+2.033,y+.261,west?.571:.636,377+number,west?0x597d39:0x683646);
   const tx=x+(west?-.932:.019),tz=d+(west?2.683:2.338);
   tree(f,tx,tz,b+.117,west?6.517:5.754,west?1:0,west?1.058:.719);
   const lx=x-.853*s,lz=d+(west?3.281:3.677);
   lamp(f,lx,lz,yAt(lx,lz)+.024,.961,west?0x969fa3:0xbac1bb);
   if(west){
    const plate=frame(k,f.p(lx,lz),f.a-.052);
    for(let i=0;i<5;i++)plate.sign(-.031,.041,.031,.041,yAt(lx,lz)+1.34-.084*i,.079,'3T106'[i],'#394648');
   }
  }else topiary(f,x-.261*s,d+1.419,y+.239,.464,997+number,0x748f3d);
 }
 if(!west){
  const z=d+3.517;
  hydrant(f,c-.304,z,yAt(c-.304,z)+.023);
  hydrantStand(f,c+.395,z+.089,yAt(c+.395,z+.089)+.032);
 }
 else{
  moped(f,c-.409,d+3.661,PI*.554,yAt(c-.409,d+3.661)+.033,373);
  k.parked.at(-1).color=0xdde2e4;
  // The blue parking marker on the planting island (329, 388).
  const x=entry-4.915,z=d+3.89,B=yAt(x,z)+.025;
  const sign=frame(k,f.p(x,z),f.a-.096);
  k.zone='pickets';
  for(let u of [-.391,.391])sign.posts(u,0,B,B+1.922,.029,0x55656a);
  sign.ctr(0,B+1.137,0,.862,1.562,.116,0x4b5f68,'trim',0,true);
  sign.ctr(0,B+1.141,.069,.807,1.508,.021,0x648c9d,'trim');
  sign.ctr(0,B+.933,.086,.753,.916,.021,0x4f9ba6,'trim');
  sign.sign(-.331,.103,.332,.103,B+1.665,.447,'P','#edf5f9');
  sign.sign(-.305,.108,.305,.108,B+1.014,.184,'停车场','#dbf3f7');
  sign.sign(-.3,.108,.3,.108,B+.806,.095,'PARKING','#e9f2ef');
 }
 for(let u of [-.147*w,.81*w*s]){
  if(Math.abs(u-entry)>6.259)lamp(f,u,d+.206,y);
 }
 const routeZ=d+5.121;
 route(f,f.name+' · 下车处',[entry,routeZ,yAt(entry,routeZ)],[[entry,d+2.837],[entry,d-2.03]],f.b);
}
function southernPassage(f){
 const {k,d,w,number,street:b}=f,west=number===8,y=b+.019;
 const z0=-d,z1=-21.166;
 pave(f,-w-.027,z1,w+.031,z0,y,'pavers',paving,{t:.162,hit:true});
 const a=west?-1:1;
 if(west){
  pave(f,15.737,-18.089,25.12,-14.833,y+.005,'tar',road);
  stripe(f,15.74,-17.982,25.108,-17.982,y+.006,.105);
  stripe(f,15.74,-14.952,25.108,-14.952,y+.006,.105);
  borderGarden(f,23.038,z1+1.476,y,20617,24.167);
  for(const [l,r] of [[-25.07,-6.218],[-3.996,9.041],[12.944,24.972]]){
   const width=l<-20?3.714:1.589;
   pave(f,l,z0-width,r,z0,y+.031,'lawn',0x94c465,{t:.14,hit:true});
   if(width>3)box(f,.63*l+.37*r,z0-1.599,y+.053,PI);
   else bed(f,l+.21,r-.324,z0-.751,y+.049,1.101,{h:.293});
   lamp(f,l+1.164,z0-width+.346,y+.044);
  }
  for(let x of [-23.614,-18.895,-9.184,1.138,7.364,14.758,23.197])tree(f,x,z0-.901,y+.074,x<10?7.319:6.154,1,.884,true);
  for(let [l,r] of [[-24.94,-13.57],[-10.114,13.584]]){
   bed(f,l,r,z1+.69,y,1.302,{h:.658,c:0x719142,buds:true});
   for(let i=0;i<Math.floor((r-l)/5);i++)tree(f,l+1.831+i*5.281,z1+.681,y+.056,10.166+i%2,4,.748);
  }
  for(let [i,x] of [-17.527,-10.684,-2.21,4.591].entries())car(f,x,z1+2.612,PI*.5+(i%2)*PI,y,i+219);
  parking(f,9.926,z1+2.516,0,399,6,y);
  bins(f,-6.726,z0-.425,y,PI);
  drain(f,-4.907,-16.373,y);
  route(f,'创园8、9栋 · 红砖巷',[-24.793,-15.879,y],[[4.729,-15.858],[17.827,-16.401],[17.828,-18.032],[17.821,-23.927]],f.b);
 }else{
  pave(f,-23.411,-18.128,-12.224,-15.758,y+.004,'tar',road);
  stripe(f,-23.394,-18.018,-12.228,-18.018,y+.006,.096);
  borderGarden(f,-21.223,z1+1.482,y,73427,-22.117);
  stalls(f,-20.936,-10.737,-15.665,8,2.524,y,315,{skip:[4]});
  // June 2021, view 410: short nose-in parking bays opposite the palm row.
  // A half-width patch at each end keeps the two drainage strips continuous.
  pave(f,.087,-11.873,2.014,-10.532,y+.036,'lawn',0xcee08a,{t:.147,hit:true});
  pave(f,18.572,-12.331,w,-10.532,y+.036,'lawn',0xcee08a,{t:.147,hit:true});
  const paint=[0x1e242a,0x313335,0x22292e,0x344350,0xc4c9c9,0x2c3131]
  for(let i=0;i<=6;i++){
   const x=2.412+2.62*i
   stripe(f,x,-10.796,x,-15.432,y,.091,mark)
   stripe(f,x-(i?.342:0),-15.432,x+(i<6?.342:0),-15.432,y,.091,mark)
   if(i<6&&i!==4)car(f,x+1.309+.083*Math.cos(i*6.79),-13.122+.057*Math.sin(i*2.321),i%4===1?-.019:PI+.047*Math.sin(i+1),y,i+232,{body:i===0?'suv':'sedan',finish:paint[i]})
  }
  lamp(f,1.209,-11.788,y+.051,.945,0xbac1bf);
  tree(f,20.619,-11.361,y+.055,5.9,1,1.017,true);
  bed(f,-11.793,22.651,z1+.83,y,1.566,{h:.01,trim:false});
  k.solidBox(f.p(5.398,z1+.821),y+.117,34.368,.249,1.417,f.a);
  clippedRow(k,(u,d,h)=>f.pt(u-11.803,y+.078+h,z1+.92+d),34.401,1.783,()=>.164,73645,0x77aa3b);
  swords(f,16.562,z1+1.277,y+.093,8.986,.664,11187,.648);
  swords(f,16.552,z1+.406,y+.154,8.846,.414,44176,.936,true);
  for(let x of [-11.527,-7.043,-2.242,2.525,5.922,10.364,17.261,21.918])tree(f,x,z1+1.013,y+.06,10.725+Math.sin(x),4,.776);
  for(let x of [-11.903,4.608,14.565,19.933])lamp(f,x,z1+1.267,y,.924,0x9ca9a8);
  vending(f,-12.434,z1+.548,y);
  bins(f,-11.013,z1+2.06,y);
  drain(f,-6.79,-17.269,y);
  route(f,'创园5、6栋 · 棕榈巷',[23.438,-16.859,y],[[-9.87,-17.172],[-16.104,-17.944],[-16.104,-23.438]],f.b);
 }
 f.spawn(f.name+' · 砖巷',-a*12.104,-16.924,y,a*9.171,-15.709,y+2.683);
}
function northernPassage(f) {
 const {k,w,number,d,street:b}=f,west=number===9,y=b+.013;
 const z0=-d,z1=-24.964,mid=-18.407,up=mid-1.8,dn=mid+1.8;
 pave(f,-w-.06,z1,w+.06,up,y,'pavers',paving,{t:.122,hit:true});
 pave(f,-w-.06,dn,w+.06,z0+.018,y,'pavers',paving,{t:.122,hit:true});
 pave(f,-w-.06,up,w+.06,dn,y,'tar',road,{t:.122,hit:true});
 for(let z of [up+.109,dn-.109])stripe(f,-w+.114,z,w-.066,z,y,.135);
 for(let x of [-w*.59,w*.58])arrow(f,x,mid,y,1,.903);
 if(west){
  for(let [i,x] of [-20.919,-14.413,-6.505,14.415,20.812].entries())car(f,x,dn+1.245,PI*(.499+i%2),y,i+411);
  bed(f,-2.786,9.03,dn+1.858,y,1.918,{h:.279,c:0x71993b,buds:false});
  for(let x of [-18.668,-10.81,-4.326,1.39,7.694,16.967,22.981])tree(f,x,z0-.834,y+.025,7.426,2,.886,true);
  for(let [l,r] of [[-24.839,-13.031],[-10.913,-6.421],[-4.703,13.294]])bed(f,l,r,z1+.883,y,1.286,{h:.662,c:0x659247});
  bed(f,21.398,24.994,z1+.921,y,1.556,{h:.01,trim:false});
  swords(f,23.146,z1+1.072,y+.088,3.036,1.013,87361,.838);
  k.solidBox(f.p(23.151,z1+.933),y+.217,3.442,.432,1.317,f.a);
  bins(f,23.477,z1+2.011,y);
  for(let x of [-23.321,-16.961,-9.399,-2.107,4.54,10.593])tree(f,x,z1+1.321,y+.07,6.875,0,.879,true);
  tree(f,24.527,z1+3.198,y+.03,5.893,0,.71);
  for(let x of [-21.449,-9.733,1.973,14.976])lamp(f,x,up-.537,y);
  parking(f,-1.036,z1+2.844,0,407,4,y);
  drain(f,11.73,mid+.462,y);
 }else{
  for(let [l,r] of [[-23.109,-18.617],[-16.115,3.428],[8.123,12.729],[15.304,22.915]]){
   bed(f,l,r,dn+1.2,y,1.614,{h:.294,c:0x749744,buds:false});
   for(let i=0;i<(r-l-2)/5.398;i++)tree(f,l+1.251+5.398*i,dn+1.292,y+.102,6.312+i%2,1,.912,true);
  }
  borderGarden(f,-21.226,z1+1.469,y,79654);
  for(let [l,r] of [[-23.103,-20.871],[-12.167,-6.121],[-4.47,10.829],[14.059,22.903]]){
   bed(f,l,r,up-1.08,y,1.462,{h:.3,c:0x64923d,buds:false});
   if(l>-20)bed(f,l,r,z1+.817,y,1.496,{h:.448,c:0x638943,buds:true});
   for(let i=0;i<(r-l-1)/5.912;i++)tree(f,l+.687+5.912*i,up-1.187,y+.076,6.899+i%2,0,1.014,true);
  }
  bins(f,-17.7,dn+3.313,y,PI);
  for(let x of [-19.911,-3.311,12.978])lamp(f,x,dn+.506,y);
  parking(f,11.875,z1+1.308,0,408,4,y);
  drain(f,-14.018,mid-.313,y);
 }
 const x=west?17.963:-16.089;
 route(f,f.name+' · 荫道',[-w+.411,mid,y],[[x,mid],[x,z1-.24],[x,z1-2.523]],f.b);
 f.spawn(f.name+' · 林荫道',west?13.831:-17.535,mid+.121,y,west?-16.817:19.088,mid-.593,y+2.367);
}

function median(f) {
 const {k}=f;
 const y=u=>parts(u)[0]-k.ground+.078;
 const b=(x,z)=>y(f.uv([x,z])[0]),m=(span[1]+span[2])*.5;
 k.zone='aprons';
 const band=(x,z,X,Z,mat='pavers',color=paving,offset=0)=>{
  const hit=offset===0;
  f.deck(x,z,X,Z,(a,v)=>b(a,v)+offset,color,mat,hit?.203:0,[],{uv:mat==='tar'?.257:.416,cast:false,collision:hit,edge:0xadada6});
 };
 for(let i=0;i<3;i++){
  const l=span[i],r=span[i+1];
  if(i===1)band(l,-89.72,r,13.337,'tar',road);
  else{
   for(let [a,c,path] of [[-89.72,-83.12,1],[-83.12,-54.211,0],[-54.211,-50.188,1],[-50.188,10.624,0],[10.624,13.337,1]])
    band(l,a,r,c,path?'tar':'pavers',path?road:paving);
  }
 }
 const paint=(x,z,X,Z,color=mark)=>band(x,z,X,Z,'roadmark',color,.008);
 for(const t of [-1,1]){
  let x=t>0?span[2]:span[1],X=t>0?span[3]:span[0],step=t>0?2.576:2.573;
  const edge=x-.148*t;
  for(let [l,r] of [[-83.147,-54.937],[-49.475,-21.063],[-11.429,9.692]])stripe(f,edge,l,edge,r,y(edge)+.003,.123);
  const rows=t>0?[[-82.038,9,[1,3,7]],[-45.431,9,[1,3,5,7,8]],[-10.176,8,[0,3,5,7]]]:[[-81.943,9,[2,6]],[-45.44,9,[1,3,4,6,8]],[-10.391,8,[0,2,4,6]]];
  k.zone='parking';
  for(const [start,count,skip] of rows){
   const u=x+t*.038,U=X-t*.117;
   for(let i=0;i<=count;i++){
    const z=start+i*step;
    paint(u,z-.041,U,z+.041);
    paint(u,z-(i?.383:.049),u+.071*t,z+(i<count?.383:.049));
    if(i===count)break;
    // The corner of Building Eight has a gap before the canopy,
    // room for its hydrant, and a dark sedan beyond the trimmed pocket.
    const west8=t<0&&start===-10.391,east5=t>0&&start===-10.176;
    if(west8&&i===4)continue;
    const v=z+step*.5-(west8&&i===3?.437:0);
    if(west8?[0,1,3,5].includes(i):skip.includes(i)){
     if((i+count)%3===0&&v<-49)continue;
     const cx=x+t*(west8&&i===3?1.111:1.262);
     const ht=v>-21?8.945:v<-49?7.074:8.236;
     if(west8||east5)tree(f,cx,v,y(cx),i===3?7.843:6.793,i===3?1:2,i===3?.759:.659);
     else tree(f,cx,v,y(cx),ht+Math.sin(v*3.971)*.84,(i+t+3)%3,v>-46?1.112:.99,false);
     const side=frame(k,f.p(cx,v),f.a+PI/2);
     bed(side,-1.035,1.035,0,y(cx)+.029,1.237,{h:.291,c:0x639740,buds:false});
     if(i%2===1&&!west8)lamp(f,cx+t*1.471,v,y(cx+t*1.471));
     continue;
    }
    const xc=(x+X)*.5+(west8&&i===2?.153:0);
    const [,slope]=parts(xc),a=t*.5*PI+(i%4===3?PI:0);
    const finish=west8?(i===7?0x9c2332:i===2?0x20232b:i>=5?0xe2e2df:0):east5&&i===2?0xcfd2d4:0;
    car(f,xc,v+.041*Math.sin(v),west8&&i===7?.5*PI:a,y(xc),Math.round(v*81)+t,{dx:slope,compact:true,...(finish?{body:'sedan',finish}:{})});
   }
  }
  if(t<0){
   hydrant(f,x-3.752,-2.709,y(x-3.752));
   hydrant(f,x-3.936,-46.962,y(x-3.936));
   lamp(f,x-1.15,-47.163,y(x-1.15));
  }else{
   lamp(f,x+1.386,-10.982,y(x+1.386));
  }
 }
 for(let [l,r] of [[-83.38,-55.368],[-49.172,-19.107],[-11.391,6.672]])stripe(f,m,l,m,r,y(m)+.002,.117,yellow,r>0?0:4.67);
 for(let i=-3;i<=3;i++)paint(m+i*.707-.188,10.563,m+i*.707+.188,13.077);
 for(let s of [-1,1]){
  const p=m+s*1.202;
  for(let z of [-76.159,-38.265,-6.216]){
   const path=[[-1.412,-.099],[.392,-.099],[.283,-.301],[1.123,0],[.283,.301],[.392,.099],[-1.412,.099]];
   const coords=path.map(([x,v])=>f.p(p+v,z-s*x));
   k.slab(coords,(x,z)=>b(x,z)+.009,0,mark,'roadmark',[],{cast:false,collision:false});
  }
 }
 for(const z of [-85.991,-54.084,-22.791,-8.701])drain(f,m-.834,z,y(m-.834)+.004);
 for(const [z,tag] of [[-52.13,'北'],[-16.77,'南']]){
  route(f,'创园 · '+tag+'口跨街',[m-9.311,z,y(-38.53)],[[m-5.515,z],[m,z],[m+10.641,z]],y(-23.41));
 }
 route(f,'创园 · 中巷直通',[m+.5,13.612,y(m+.5)],[[m+.5,-23.452],[m+.5,-54.92],[m+.5,-86.336]],y(m+.5));
 f.spawn('创园 · 中巷',m-.529,8.029,y(m-.529),m+.299,-32.112,y(m)+3.798);
}
function whiteFence(f,x,z,Z,b){
 const {k}=f;
 k.zone='pickets';
 const n=Math.max(1,Math.round((Z-z)/2.871));
 const step=(Z-z)/n;
 f.wall(x,z,x,Z,b-.319,b+.324,.264,pale,'render',true,false);
 k.solidBox(f.p(x,(Z+z)/2),b+.772,.277,1.862,Z-z,f.a);
 for(let i=0;i<=n;i++){
  const v=z+step*i;
  f.ctr(x,b+.914,v,.321,1.728,.332,0xc8cac7,'render',0,true);
  f.ctr(x,b+1.784,v,.369,.092,.373,0xe3e0dd,'render');
  if(i===n)break;
  for(let y of [.473,1.448,1.661])f.ctr(x,b+y,v+step*.5,.085,.069,step-.284,0xd4d9d7,'trim');
  for(let j=1;j<16;j++)f.ctr(x,b+1.07,v+.166+(step-.332)*j/16,.048,1.19,.042,0xd7dbd7,'trim');
 }
}
function east(f){
 const {k,street:b}=f,y=b+.012;
 const v0=-88.514,v1=15.724;
 const west=28.682,east=32.418;
 pave(f,23.378,v0,west,v1,y,'pavers',paving,{t:.114,hit:true});
 pave(f,west,v0,east,v1,y,'tar',road,{t:.114,hit:true});
 pave(f,east,v0,34.985,v1,y,'pavers',paving,{t:.114,hit:true});
 for(const z of [-52.149,-16.104]){
  pave(f,23.388,z-1.748,west,z+1.748,y+.009,'tar',road);
 }
 for(const [l,r]of [[-85.821,-54.711],[-49.387,-18.137],[-13.916,9.646]])stripe(f,west+.144,l,west+.144,r,y,.111);
 stripe(f,east-.123,-86.583,east-.123,13.228,y,.117);
 k.zone='parking';
 const q=frame(k,f.p(23.4,0),f.a-PI/2);
 for(const [i,v,count,skip]of [[0,-82.116,9,[1,4,6]],[1,-45.684,9,[2,4,8]]]){
  stalls(q,v,-.23,-5.067,count,2.571,y,411+i*12,{skip});
  for(const n of skip){
   const z=v+(n+.5)*2.571;
   if(n===4){
    stripe(f,23.791,z-1.207,28.076,z+1.216,y,.147);
    stripe(f,23.791,z+1.207,28.076,z-1.216,y,.147);
   }else curbTree(q,z,-4.148,y,1,6.124,n===1?-1:1);
  }
 }
 for(const [i,z] of [-75.824,-57.927,-38.665,-29.725,-21.303,-10.416,-3.698,3.325].entries())car(f,33.687,z,i%3?0:PI,y,i+144);
 for(let z of [-80.824,-65.547,-49.662,-41.758,-15.922,7.216])curbTree(q,z,-10.327,y,1,6.6,-1);
 for(let i=0;i<14;i++)if(i!==8)moped(q,-10.631+i*1.006,-2.111,PI*(i%3===1?.797:1.136),y,1307+i);
 parking(q,6.938,-1.741,PI,482,6,y);
 stripe(f,24.107,-11.244,27.506,-11.244,y,.105,mark);
 stripe(f,27.506,-11.244,27.506,3.222,y,.105,mark);
 for(let [x,z]of [[26.693,-12.31],[25.07,10.121]]){
  bed(f,x-.886,x+.791,z,y,1.217,{h:.383,c:0x7c9638});
  tree(f,x,z,y+.124,5.341,1,.87,true);lamp(f,x+.978,z,y);
 }
 for(let i=0;i<7;i++)stripe(f,28.289+i*.745,11.221,28.289+i*.745,13.68,y,.358,mark);
 const sign=frame(k,f.p(27.355,10.573),f.a);
 sign.posts(0,0,y,y+2.441,.033,grey,true);
 sign.beam(0,y+2.356,0,0,y+2.356,.049,.353,0xb3221c,'trim','disc');
 sign.ctr(0,y+2.356,.067,.487,.111,.032,0xe6e9e1,'trim');
 sign.ctr(0,y+1.793,.037,.831,.312,.041,0xe7e7dd,'trim');
 sign.sign(-.362,.064,.363,.064,y+1.799,.128,'单 向 通 行','#232632');
 const north=frame(k,f.p((west+east)*.5,0),f.a+PI/2);
 for(let z of [-78.027,-60.238,-32.617,-6.543,5.742])arrow(north,-z,0,y,-1,.932);
 whiteFence(f,35.123,-88.658,-14.936,y);
 whiteFence(f,35.123,-10.063,14.773,y);
 k.zone='grove';
 for(let i=0;i<17;i++){
  const z=-86.484+i*6.069;
  const gap=z>-14.32&&z< -10.06;
  tree(f,gap?37.113:36.266,gap?-15.78:z,y+.108,7.732+Math.sin(i),i%3,gap?.909:1.18);
  for(let j=0;j<3;j++){
   const v=z+j*1.887;
   if(v< -15.44||v> -8.784)tuft(k,f.p(36.027,v),y+.164,2.581,2.894,2.027+Math.sin(i+j),green,f.a);
  }
 }
 for(let z of [-76.333,-41.476,-20.139,4.87])drain(f,31.852,z,y);
 route(f,'创园东 · 单行线',[30.593,15.216,y],[[30.473,-14.219],[30.397,-51.742],[30.561,-87.353]],y);
 f.spawn('创园东 · 单行线口',30.572,13.754,y,28.597,-12.692,y+2.386);
}
function west(f,westBlock){
 const {k,w,street:b}=westBlock,y=b+.012;
 const l=-100.879,r=-96.02;
 pave(f,l,-89.352,r,15.595,y,'tar',road,{t:.114,hit:true});
 pave(f,r,-89.352,-88.491,15.595,y,'pavers',paving,{t:.114,hit:true});
 stripe(f,l+.129,-86.223,l+.129,12.057,y,.111);
 for(const [z,Z]of [[-84.648,-54.539],[-49.884,-18.952],[-13.147,11.309]])stripe(f,r-.119,z,r-.119,Z,y,.131);
 const q=frame(k,f.p(r,0),f.a-PI/2);
 for(let z of [-70.932,-33.815,.013]){
  const length=z<-.1?11.311:9.678;
  for(let s of [-1,1]){
   const x=z+s*.5*(length+2.112),span=length-2.112;
   pave(q,x-span*.498,-7.193,x+span*.498,-2.416,y+.074,'lawn',0x8daf60,{t:.149,hit:true});
   bed(q,x-span*.473,x+span*.473,-4.321,y+.085,2.961,{h:.722,c:0x649447});
   for(let t of [-1,1])tree(q,x+t*span*.199,-3.913,y+.162,7.916,1,.93,true);
   for(let i=0;i<3;i++)ballplant(q,x+(i-1)*2.15,-3.148,y+.149,.553,0x683a4d);
   car(q,x,-1.119,PI*.5+Math.round(z)*PI,y,Math.round(11+z)+s*57);
   for(let v of [x-2.937,x+2.937])stripe(q,v,-.087,v,-2.215,y,.097,mark);
  }
  for(const t of [-1,1])stripe(q,z+t*1.563,-.102,z-t*1.563,-2.163,y,.141);
  lamp(q,z+2.171,-2.203,y);
 }
 bins(q,-12.327,-2.338,y);
 bins(q,-48.491,-2.627,y);
 for(let z of [-75.761,-54.117,-32.371,-17.087,-3.673])drain(q,z,1.123,y);
 for(let z of [-70.936,-33.817,.001]){
  const pos=z<-45?-88.593:z<-13?-88.704:-88.781;
  route(f,'创园 · 西侧山墙 '+Math.round(z),[r-1.714,z,y],[[-93.139,z],[pos-1.731,z],[pos+2.623,z]],westBlock.b);
 }
 route(f,'创园 · 西街全程',[-98.521,11.572,y],[[-98.542,-26.111],[-98.69,-85.421]],y);
 f.spawn('创园西 · 垂直绿化',-98.37,-9.415,y,-95.617,-31.192,y+3.796);
}
function northEdge(f){
 const {k,street:b,w,d,number}=f,y=b+.016;
 const Z=-18.719;
 pave(f,-w-.155,Z,w+.187,-d+.051,y,'pavers',paving,{t:.127,hit:true});
 pave(f,-w-.155,Z+.239,w+.187,Z+4.139,y+.011,'tar',road);
 for(let i=0;i<8;i++){
  const x=-w+1.952+i*(w*2-3.342)/7;
  if(i===2)lamp(f,x,-d-1.178,y);
  else tree(f,x,-d-1.014,y,6.78+(i%3)*.829,i%3,.888,true);
 }
 for(let [l,r]of [[-w+.236,-w+9.547],[-w+12.626,w-3.679]])bed(f,l,r,-d-.927,y,1.45,{h:.617,c:0x648234});
 f.wall(-w-.051,Z-.031,w+.034,Z-.031,y-.359,y+.68,.16,pale,'render',true,true);
 f.rail(-w-.051,Z-.031,w+.034,Z-.031,y+.663,.963,{color:0xdfe3df});
 for(let i=0;i<8;i++){
  const x=-w+(i+.5)*w*.25;
  f.ctr(x,y+1.95,Z-.563,w*.252,3.917,.815,0x8c8e83,'render',0,true,true);
  for(let j=0;j<3;j++)sheet(f,x+(j-1)*w*.086,y+2.8+.238*Math.sin(i+j),Z-.122,w*.121,2.417+.871*Math.cos(j-i),'trailing',k.blend(0x618a42,.33));
 }
 route(f,'创园'+number+'栋 · 北墙',[-w+.682,Z+2.536,y],[[w-.24,Z+2.536]],y);
}
// South perimeter, June 2021 nodes 327–329, 388 and 406. Measure across
// the asphalt centreline in C5 coordinates. The lane bends opposite the
// pedestrian alley. The paved setbacks take up the rise into the lawn.
function southEdge(f){
 const {k}=f,ground=(x,z)=>k.H(...f.p(x,z))-k.ground;
 const grade=x=>(x< -31.35?-1.552/59.548:5.794/62.085);
 const lane=x=>17.609+(x+31.35)*grade(x);
 const verge=x=>lane(x)+1.925*Math.hypot(1,grade(x));
 const surface=(x,d=0)=>ground(x,verge(x)+d);
 const lip=x=>surface(x,-.153)+.106;
 const hedgeDepth=.535,metal=0xdde1df,rand=seedRand(200627);
 // One strip shares its vertices with the walkable surface below it.
 function strip(x,X,d,D,y,c,mat,hit=false){
  const n=Math.ceil((X-x)/.692),tri=[],p=[];
  for(let i=0;i<=n;i++){
   const u=x+(X-x)*i/n,r=verge(u);
   for(let v of [d,D])p.push(f.pt(u,y(u,v),r+v));
   if(i===0)continue;
   const j=i*2;
   for(const ids of [[j-2,j-1,j],[j,j-1,j+1]]){
    const pts=ids.map(a=>p[a]);
    k.face(pts,c,mat,mat==='roadmark'?null:pts.map(([x,,z])=>[x*.416,z*.416]));
    if(hit)tri.push(...ids);
   }
  }
  if(hit)k.hit.collision(p,tri);
 }
 function line(x,X,d,width){
  strip(x,X,d-width*.5,d+width*.5,(u,v)=>surface(u,v)+.013,yellow,'roadmark');
 }
 k.zone='aprons';
 for(const [x,X]of [[-88.647,-34.198],[-28.246,27.183],[34.107,40.24]]){
  line(x,X,-.341,.116);
  if(x>34)continue;
  for(let u=x+1.09;u<X-1.1;u+=5.223)line(u,Math.min(u+2.411,X),-1.93,.101);
 }
 for(const [x,X]of [[-88.647,-34.198],[-28.246,40.24]])strip(x,X,.063,hedgeDepth,lip,0xb1b1ac,'slabs',true);

 // Each bay follows the running grade independently. Paired stanchions,
 // a narrow cap and two lower rails carry vertical, evenly spaced bars.
 function railing(x,d,X,D,y,Y){
  k.zone='pickets';
  const z=verge(x)+d,Z=verge(X)+D,dx=X-x,dz=Z-z;
  const length=Math.hypot(dx,dz),n=Math.max(1,Math.round(length/1.979));
  const A=f.p(x,z),B=f.p(X,Z),angle=f.a-Math.atan2(dz,dx);
  const rot=new T.Quaternion().setFromEuler(new T.Euler(0,angle,Math.atan2(Y-y,length),'YXZ'));
  const w=Math.hypot(length,Y-y)/n,bars=Math.max(2,Math.round(w/.123));
  k.barrier(A,B,Math.min(y,Y),1.288+Math.abs(Y-y),.091);
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=f.p(x+dx*t,z+dz*t),b=y+(Y-y)*t;
   k.box(p,b+.018,w-.006,.181,.197,0xa7a49c,'render',rot);
   for(const [h,H,W]of [[.222,.038,.036],[1.126,.038,.036],[1.264,.047,.057]])
    k.box(p,b+h,w-.005,H,W,metal,'trim',rot,true);
   for(let j=0;j<=bars;j++){
    const post=j===0||j===bars,q=(i+.023+(1-.046)*j/bars)/n;
    const h=post?.675:.75,p=f.p(x+q*dx,z+q*dz);
    k.box(p,y+q*(Y-y)+h,post?.035:.028,post?1.169:1.037,post?.041:.029,metal,'trim',angle,true);
   }
  }
 }
 function lawn(x,X){
  const n=Math.ceil((X-x)/5.884);
  for(let i=0;i<n;i++){
   const a=x+(X-x)*i/n,b=x+(X-x)*(i+1)/n;
   railing(a,hedgeDepth,b,hedgeDepth,lip(a),lip(b));
  }
  k.zone='grove';
  const L=X-x,sections=Math.ceil(L/.84);
  const grid=Array.from({length:sections+1},(_,i)=>surface(x+L*i/sections,1.152));
  const row=(s,v,h)=>{
   const t=clamp(s/L,0,1)*sections,i=Math.min(sections-1,Math.floor(t));
   return f.pt(x+s,grid[i]+(grid[i+1]-grid[i])*(t-i)+h-.051,verge(x+s)+1.152+v);
  };
  clippedRow(k,row,L,.921,(u,v)=>.944+.081*Math.cos((x+u)*.42)+.028*v,Math.floor(x*321+72000),0x739746);
 }
 // The white rail returns around each bicycle pocket. Mottled grey slabs
 // face the road, with a red paver border at the back and between bays.
 function setback(x,X,d,capacity=0){
  k.zone='aprons';
  const y=u=>Math.max(lip(u)+.012,surface(u,d+.033)+.025);
  const shoulder=hedgeDepth+.457;
  const ramp=(u,v)=>lip(u)+(y(u)-lip(u))*clamp((v-hedgeDepth)/(shoulder-hedgeDepth),0,1);
  if(!capacity)strip(x,X,.062,hedgeDepth,lip,0xb1b1ac,'slabs',true);
  strip(x,X,hedgeDepth,shoulder,ramp,0xb8b6ad,'slabs',true);
  strip(x,X,shoulder,d-.244,y,0xb8b6ad,'slabs',true);
  strip(x,X,d-.244,d,ramp,0xba8672,'pavers',true);
  for(let u of [x,X])railing(u,hedgeDepth,u,d,lip(u),y(u));
  const n=Math.ceil((X-x)/1.878);
  for(let i=0;i<n;i++){
   const a=x+(X-x)*i/n,b=a+(X-x)/n;
   railing(a,d,b,d,y(a),y(b));
  }
  if(!capacity)return;
  k.zone='charging';
  const width=(X-x-.29)/capacity;
  for(let i=0;i<capacity;i++){
   const step=x+.145+i*width,u=step+width*(.42+.19*rand());
   if(i%2===0){
    for(const [v,V]of [[hedgeDepth,shoulder],[shoulder,d-.247]])
     strip(step-.081,step+.081,v,V,(u,v)=>ramp(u,v)+.013,0xad7864,'pavers');
   }
   if(i===2||i===5||i%7===6)continue;
   const bay=frame(k,f.p(u,verge(u)+d-1.043-.057*rand()),f.a+(i%3===0?PI:0)+rand()*.332-.179);
   const b=y(u);
   staticCycle(bay,b,i+Math.ceil(101-x));
   k.solidBox(bay.p(0,0),b+.434,.401,.869,1.631,bay.a);
  }
 }
 for(let [x,X]of [[-88.647,-54.112],[-44.188,-34.198],[-28.246,-7.617],[2.63,15.79],[23.468,40.24]])lawn(x,X);
 setback(-54.112,-44.188,2.946,11);
 setback(-34.198,-28.246,1.701);
 setback(-7.617,2.63,2.932,12);
 setback(15.79,23.468,2.915,8);
 // The taller trees stand inboard of the hedge. The bicycle bays
 // retain their own tree pits behind the rail, clear of the handlebars.
 for(let [i,u]of [-85.65,-77.32,-69.38,-61.21,-54.65,-48.17,-41.2,-34.73,-25.8,-18.6,-11.93,-4.47,2.47,10.78,16.87,23.812,31.73,37.12].entries()){
  const x=u+.48*(rand()-.5),bay=u< -44.188&&u> -54.112||u<2.63&&u> -7.617||u>15.79&&u<23.468;
  const z=verge(x)+(bay?4.381:3.173)+rand()*1.733;
  tree(f,x,z,ground(x,z),8.454+1.884*rand(),[2,3,0,2,3,0,2][i%7],.713+.116*rand(),false,false);
 }
 for(let x of [-71.79,-38.415,-12.556,8.12,33.117]){
  const z=verge(x)+.886;
  lamp(f,x,z,ground(x,z),1.097,0xbac1bb);
 }
 // The open notice board at the bend is inset from the yellow line.
 k.zone='pickets';
 const x=36.111,z=verge(x)+.167,b=lip(x),steel=0x414b52;
 const q=frame(k,f.p(x,z),f.a+PI-Math.atan(grade(x)));
 for(const s of [-1,1]){
  q.ctr(s*.979,b+.929,0,.092,1.975,.13,steel,'trim',0,true);
  q.ctr(s*.979,b+.033,0,.193,.091,.193,0x626763,'trim');
 }
 q.ctr(0,b+1.202,0,1.931,1.377,.058,steel,'trim',0,true);
 q.ctr(0,b+1.228,.04,1.815,1.163,.028,0x303b40,'trim');
 q.ctr(0,b+1.946,.076,2.226,.077,.431,0x657073,'trim',0,true);
 q.ctr(0,b+1.936,.304,2.228,.049,.033,0x9dadae,'trim');
 q.sign(-.729,.071,.729,.071,b+1.7,.118,'公 告 栏','#c8d3d2');
 for(let t=0;t<2;t++){
  const u=-.656+.443*t;
  q.ctr(u,b+1.199,.066,.409,.657,.017,t?0xd8dfd9:0xeeefdf,'trim');
  q.ctr(u,b+1.457,.079,.319,.019,.009,t?0x606e76:0x974c3e,'trim');
  if(t)continue;
  for(let i=0;i<=8;i++)q.ctr(u,b+1.413-i*.059,.079,.341,.006,.007,0x5e6f71,'trim');
  for(let v of [-.168,-.081,.168])q.ctr(u+v,b+1.177,.079,.005,.472,.007,0x5e6f71,'trim');
  for(let i=0;i<6;i++)q.ctr(u,b+1.383-i*.059,.079,.286-.028*(i%3),.009,.007,0x7f8a89,'trim');
 }
 k.solidBox(q.p(0,0),b+.973,2.001,1.957,.151,q.a);
 const U=x-1.735,g=surface(U,-.119);
 const grate=frame(k,f.p(U,verge(U)-.119),q.a);
 grate.ctr(0,g+.011,0,.461,.019,.253,0x384143,'pole');
 for(let i=0;i<8;i++)grate.ctr((i-3.5)*.058,g+.023,0,.021,.012,.247,0x676e6c,'pole');
}
export function innovation(k,By){
 const f=By.C5;
 junction(By);
 for(let q of [By.C5,By.C8]){sideFront(q);southernPassage(q);}
 for(let q of [By.C6,By.C9])northernPassage(q);
 for(let q of [By.C7,By.C10])northEdge(q);
 median(f);east(f);west(f,By.C8);southEdge(f);
 ivy(By.C5,-1,[[-6.083,4.163,1.104,22],[1.103,3.41,10.011,19.723]]);
 ivy(By.C6,-1,[[-7.146,3.684,4.394,22.847],[5.361,4.714,9.632,22.978]]);
 ivy(By.C7,-1,[[-5.632,2.87,4.614,12.514]]);
 ivy(By.C8,1,[[4.527,3.917,3.464,21.815]]);
 ivy(By.C9,1,[[-8.046,3.773,1.032,23],[-2.825,4.362,9.171,22.211],[2.723,3.91,2.79,19.881]]);
 ivy(By.C10,1,[[-5.814,4.251,7.937,18.328]]);
 for(let q of [By.C8,By.C9,By.C10])ivy(q,-1,[[-7.126,3.818,1.767,19.655],[5.936,3.259,2.397,21.71],[.676,4.187,11.638,19.991]]);
}
