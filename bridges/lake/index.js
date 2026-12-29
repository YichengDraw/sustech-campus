import {T,D,H,PI,TAU,point,standard,spawn,addBox,lightDot,smooth} from '../../src/base.js';
import {sign,paintTexture} from '../../src/geom.js';
import {axis,tactile,tiles} from './kit.js';
import {garden} from './garden.js';
import {deck,rails,headPlate} from './rail.js';
import {avenue} from './avenue.js';
import {park} from './park.js';
import {stream} from './stream.js';
import {plantedInlet} from './inlet.js';
import {lakesideBulletin} from './bulletin.js';
import {southGrowth,northGrowth} from '../../hydro/rimGrowth.js';

function welcome(b,r){
  const path=axis(r.pts),end=path.length,w=r.w/2+r.side-.043;
  const left=()=>-w,right=()=>w;
  const g=garden(b,path.xy(end/2),566,66,175);
  deck(b,path,.28,end-.28,left,right,'welcome');
  const entry=D.g.roads.find(o=>o.k==='533171017');
  const walkway=entry?axis([...entry.pts,...r.pts.slice(1)]):path;
  const start=walkway.length-end;
  if(entry){
    const half=entry.w/2-.034;
    tiles(b,walkway,5.725,start,()=>-half,()=>half,.024,'welcome','风雨操场 · 桥头砖道',4.14,.429);
    // Bring the two kerbs of the approach up to the bridge shoulders.
    for(const side of [-1,1]){
      const [x,z]=side<0?[-101.30,-174.375]:[-96.975,-175.925];
      const A=[x,H(x,z)+.015,z],C=walkway.p(start+.066,side*(w-.149),.015);
      const M=A.map((a,i)=>(a+C[i])*.5);
      b.beam('white',A,M,.135,.178,0xcec9bc);
      b.beam('white',M,C,.135,.178,0xc8c3b8);
      const a=path.at(0).a;
      const endPot=(u,v,h)=>path.p(u,side*(w+v),h);
      b.box('tint',...endPot(.368,.278,.77),.192,.431,.30,a,0x86462f);
      b.box('tint',...endPot(.368,.278,.967),.203,.042,.34,a,0x994d30);
      b.box('steel',...endPot(.352,.244,.538),.044,.042,.399,a,0x8d8a7d);
      b.box('steel',...endPot(.352,.451,.739),.044,.427,.024,a,0x8d8a7d);
      g.mound(endPot(.342,.311,1.061),.231,.257,.228,a,0x699344,14,0,true);
    }
    // Tactile warning surface before the Chuangzhi South Road crossing.
    const pad=5.936,v=-.934;
    b.box('white',...walkway.p(pad,v,.037),.431,.025,.445,walkway.at(pad).a,0x9d825b);
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      b.disk('white',...walkway.p(pad+i*.078,v+j*.078,.055),.019,.014,0,0xb39872,7,false);
    }
  }
  tiles(b,walkway,start,start+end+.17,left,right,.024,'welcome','迎新桥 · 旧砖步道',4.14,.426);
  const lane=u=>-.883*(1-smooth(end-1.84,end+3.67,u));
  tactile(b,walkway,entry?6.15:start,start+end+.046,u=>lane(u-start),.038,true);
  for(let side of [-1,1]){
    const x=path.p(.281,w*side,.89);
    headPlate(b,path,.376,w*side,side===-1?'WELCOME':'迎新桥');
    if(side===1)D.sensors.push({pos:x,reach:2.51,label:'看迎新桥桥牌',action:()=>'迎新桥　WELCOME BRIDGE　沿桥向北可到湖畔宿舍。'});
  }
  for(let side of [-1,1]){
    const v=side*w;
    rails(b,path,.376,end-.527,()=>v,side,'welcome',g);
    path.parts(0,end,.953,(u,t)=>{
      let at=j=>path.p(j,v-.32*side,.022);
      b.beam('white',at(u+.003),at(t-.003),.032,.273,0xd2c6ad,false);
    });
  }
  // The bridge pavers continue to the tree beds and meet a perpendicular
  // path before the glazed corner (April 2022, panoramas 566 and 567).
  const onward=D.g.roads.find(o=>o.k==='533171018');
  if(onward){
    const north=axis(onward.pts.slice(0,3)),corner=north.at(.01).l;
    tiles(b,north,.16,corner+2.12,()=>-2.287,()=>2.287,.036,'welcome','迎新桥 · 湖畔宿舍前场',4.14,.414);
    tactile(b,north,.051,corner+2.12,u=>lane(u+end),.048,true);
    for(let side of [-1,1]){
      let n=side>0?14:10;
      for(let j=0;j<n;j++){
        const u=.58+j*.416, v=side*(2.953+.021*Math.cos(j*1.63));
        g.mound(north.p(u,v,.17),.49,.316+.031*Math.sin(j),.53,north.at(u).a,side>0?0x426d31:0x517530,24,0,true);
      }
    }
  }
  {
    const x=-116.91,z=-200.62,h=H(x,z);
    const P=(r,a,y)=>[x+Math.cos(a)*r,h+y,z+Math.sin(a)*r];
    for(let j=0;j<3;j++){
      const a=-.472+j*TAU/3;
      b.beam('tint',P(.726,a,-.031),P(.09,a,1.91),.052,.06,0x726044,false);
      b.beam('tint',P(.133,a,1.772),P(.133,a+TAU/3,1.772),.041,.036,0x504734,false);
      b.beam('tint',P(.11,a,1.708),P(.11,a+TAU/3,1.708),.054,.025,0x343932,false);
    }
    for(let i=0;i<51;i++){
      const v=i%3,u=(i-v)/3;
      let a=x-2.42+u*.384,c=z+1.039+v*.372+.007*u*u;
      g.mound([a,H(a,c)+.209,c],.54,.403+.058*Math.cos(i),.429,.19,0x416426,18,i%7?0:0xd5486e,true);
    }
  }
  g.finish();
  spawn('迎新桥',...path.p(2.86,.097,1.68),...path.p(end+5.103,.17,1.742),'地标',
    {desc:'穿过簕杜鹃花栏到湖畔宿舍，左手边是跌水花园。'});
}

function cycleSign(b,path,u,v){
  const [x,y,z]=path.p(u,v),a=path.at(u).a+PI/2;
  const l=(i,j,h)=>{let [X,Z]=point(x,z,a,i,j);return [X,y+h,Z]};
  b.box('white',...l(0,0,.679),.073,1.38,.075,a,0xddded9,true);
  b.box('white',...l(0,0,1.435),.488,.608,.045,a,0xe8e8e2);
  const map=paintTexture('lake-no-bikes',228,204,(c,w,h)=>{
    c.strokeStyle='#282c26';c.lineWidth=8;
    for(let x of [61,165]){c.beginPath();c.arc(x,122,32,0,TAU);c.stroke()}
    c.beginPath();
    for(let [i,q] of [[61,122],[86,79],[139,79],[109,122],[61,122],[109,122],[82,62],[69,62],[95,62]])c.lineTo(i,q);
    c.moveTo(165,122);c.lineTo(135,61);c.lineTo(156,61);c.stroke();
    c.lineWidth=12;c.strokeStyle='#ca3026';c.beginPath();c.arc(114,101,91,0,TAU);c.stroke();
    c.beginPath();c.moveTo(48,34);c.lineTo(179,166);c.stroke();
  });
  b.label(standard('lake-no-bikes',0xffffff,.78,0,{map,alphaTest:.34}),...l(0,.024,1.523),.352,.319,a);
  b.label(sign('请勿骑行','NO CYCLING',{color:'#332e25',ratio:2.84,pixels:256}),...l(0,.024,1.249),.407,.149,a);
}
function buoy(b,path,u,v){
  const [x,y,z]=path.p(u,v),a=path.at(u).a;
  b.disk('tint',x,y+.588,z,.043,1.235,0,0x994029);
  b.disk('tint',x,y+.084,z,.123,.138,0,0xaa9b8c);
  const ring=b.mesh(new T.TorusGeometry(.313,.069,8,36),standard('lake-buoy',0xed5422,.692,.061));
  let [X,Z]=point(x,z,a,0,-.087);
  ring.position.set(X,y+.827,Z);ring.rotation.y=a;
  for(let i=0;i<4;i++){
    const band=b.mesh(new T.TorusGeometry(.313,.0714,8,5,.247),'white');
    band.position.copy(ring.position);band.rotation.set(0,a,PI*.5*i+.628,'YXZ');
  }
  addBox(x,y+.56,z,.72,1.21,.158,a);
}
function wetland(b,r){
  const path=axis(r.pts),w=r.w/2+r.side-.027,end=path.length;
  const left=()=>-w,right=()=>w;
  deck(b,path,.06,end-.06,left,right,'walk');
  tiles(b,path,-.116,end+.12,left,right,.024,'walk','跌水花园 · 浅石步道',3.45,.617);
  for(let side of [-1,1])rails(b,path,.25,end-.336,()=>w*side,side,'walk');
  for(let [i,u] of [2.26,11.061,21.87,31.83].entries()){
    const side=w*(i%2?1:-1);
    const [x,y,z]=path.p(u,side),a=path.at(u).a;
    b.box('darkMetal',x,y+.644,z,.149,1.186,.154,a,0xb9ad9b,true);
    for(let k of [-1,1]){
      let [X,Z]=point(x,z,a,k*.075,0);
      b.box('lamp',X,y+.678,Z,.008,.793,.101,a,0xfff1dd,false,false);
    }
    lightDot(x,y+1.09,z,5.168,5.83);
  }
  cycleSign(b,path,end-.375,w+.112);
  buoy(b,path,end-5.716,-w);
  stream(b);
  spawn('跌水花园',...path.p(end-1.24,.071,1.678),...path.p(13.2,-1.05,.783),'地标',
    {desc:'从迎新桥向一丹图书馆方向，溪水沿植被岛和低堰逐级流下。'});
}

export function lakePaints(r){
  return ['533171019','533171017','533170992','918536122','639323924','580326324'].includes(r.k);
}

export function lake(b,s,r){
  switch(r.k){
    case '533171019':welcome(b,r);southGrowth(b);plantedInlet(b);lakesideBulletin(b);return true;
    case '974593019':wetland(b,r);return true;
    case '918536119':park(b,r);return true;
    case '533170992':{
      const next=D.g.roads.find(o=>o.k==='918536122');
      if(!next)return false;
      avenue(b,s,r,next);northGrowth(b,axis([...r.pts,...next.pts.slice(1)]));return true;
    }
    case '918536122':return D.g.roads.some(o=>o.k==='533170992');
    default:return false;
  }
}
