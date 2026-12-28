// Station access and the independent iPark footbridge over Liuxian Avenue.
// Each deck edge is trimmed at the returns, escalator landings and lift doors.
import * as T from 'three';
import {PI,at,yaw,distance,p3,mix} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {baseY,stations,guide} from './line.js';
import {lift} from './station.js';
const edge=0xa3b2b5,deck=0xc5cac6,truss=0x779298,roof=0xd7dfda,navy=0x294456;
const bg='#2b566d',white='#edf4f6';
function pier(f,x,z,b,s=1){
 const h=f.k.H(...f.p(x,z))-baseY;
 f.ctr(x,(b+h-1.391)*.5,z,.937*s,b-h+.46,1.08*s,0xbdc1b7,'stone',0,true,true);
 f.ctr(x,b-.684,z,1.413*s,.489,2.511*s,0xbac1bb,'shaft');
 f.ctr(x,h+.107,z,1.13*s,.378,1.257*s,0x959d94,'shaft');
}
function span(f,x0,z0,x1,z1,b,{minus=[],plus=[],canopy=true,tri=false,holes=[],shade=deck}={}){
 const {k}=f;
 const U=(u,v)=>f.p(u,v);
 f.deck(x0,z0,x1,z1,b,shade,'stationDeck',.457,holes,{side:'shaft',under:0xa3abac,uv:.224});
 const along=x1-x0>z1-z0;
 const P=(u,v)=>along?[u,v]:[v,u],a=along?x0:z0,A=along?x1:z1,w=along?z0:x0,W=along?z1:x1;
 if(canopy){
  f.ctr((x0+x1)/2,b+3.419,(z0+z1)/2,x1-x0+.077,.141,z1-z0+.077,roof,'shaft',0,true);
  f.ctr((x0+x1)/2,b+3.307,(z0+z1)/2,along?x1-x0:.512,.034,along?.512:z1-z0,0x627276,'shaft');
  const n=Math.ceil((A-a)/5.368);
  for(let i=0;i<n;i++){
   const [x,z]=P(mix(a,A,(i+.5)/n),(w+W)/2);
   f.ctr(x,b+3.274,z,along?2.341:.178,.042,along?.178:2.341,0xd4e3e7,'bright');
   if(i%2===0)k.light(f.p(x,z),b+2.924,15.72,9.48,0xe3f3ff);
  }
 }
 for(const side of [-1,1]){
  let cuts=[...(side<0?minus:plus)].sort((p,q)=>p[0]-q[0]),c=side<0?w+.079:W-.079;
  let start=a;
  for(let [to,next] of [...cuts,[A,A]]){
   to=Math.min(A,to);
   if(to>start+.051){
    const [x,z]=P(start,c),[X,Z]=P(to,c);
    f.rail(x,z,X,Z,b,1.254,{glass:true,color:edge});
    f.wall(x,z,X,Z,b-.135,b+.123,.167,0xbee0dc,'shaft',false,false);
    f.wall(x,z,X,Z,b+.522,b+.559,.047,0x65777b,'shaft',false,false);
    if(canopy){
     f.wall(x,z,X,Z,b+3.139,b+3.484,.244,edge,'shaft',false,false);
     const n=Math.max(1,Math.ceil((to-start)/5.411));
     for(let i=0;i<=n;i++){
      const u=mix(start,to,i/n),[xx,zz]=P(u,c);
      f.ctr(xx,b+1.621,zz,.196,3.236,.193,edge,'shaft');
      if(tri&&i<n){
       const [x2,z2]=P(mix(start,to,(i+1)/n),c);
       f.beam(xx,b+(i%2?3.209:.181),zz,x2,b+(i%2?.181:3.209),z2,.125,truss,'shaft','block');
      }
     }
    }
   }
   start=Math.max(start,next);
  }
 }
}
function stairs(f,name,entry,top,width,b,{slope=true,tri=false,clear=0,base,turn=false}={}){
 const {k}=f;
 const P=f.p(...entry),Q=f.p(...top),len=distance(P,Q),a=yaw(P,Q);
 const g=frame(k,P,a),h=base??k.H(...P)-baseY+.041;
 const rise=b-h,w=width*.5;
 g.stairs(0,0,len,0,width,h,b,{count:Math.ceil(rise/.169),glass:true,stone:0x9da4a1,side:0xc4cdca,stairsMat:'shaft',depth:.296});
 const n=Math.ceil(len/4.735);
 const pt=(u,y,z)=>g.pt(u,h+u*rise/len+y,z);
 g.k.panel(g.p(0,0),g.p(len,0),h+.108,b+.109,h+.847,b+.858,0xafced1,'smoke');
 g.rail(0,0,len,0,h,.967,{glass:true,dy:rise,color:0x354548});
 for(let sign of [-1,1]){
  const z=sign*(w-.057);
  k.rod(pt(0,3.346,z),pt(len,3.346,z),.104,edge,'shaft','block');
  k.rod(pt(0,1.168,z),pt(len,1.168,z),.039,0x667172,'shaft','tube');
  for(let i=0;i<=n;i++){
   const u=len*i/n,y=h+rise*i/n;
   g.ctr(u,y+1.71,z,.127,3.389,.121,0x91a6b2,'shaft');
   if(sign===1)g.ctr(u,y+3.352,0,.153,.108,width,0x697f86,'shaft');
  }
 }
 k.rod(pt(.431,3.243,0),pt(len-.321,3.243,0),.047,0xeef4ee,'bright','block');
 k.slab(g.rect(0,-w-.116,len,w+.116),(x,z)=>h+3.564+rise*g.uv([x,z])[0]/len,.124,roof,'shaft',[],{collision:false,under:0x8e9d9e,side:'shaft'});
 for(let sign of [-1,1]){
  g.ctr(.147,h+.539,sign*.082,.307,.761,.151,0x5b6460,'shaft');
  g.ctr(-.019,h+.702,sign*.082,.039,.077,.073,sign<0?0x1f8462:0xc0412d,'line');
 }
 const label=name.slice(-2).includes('A')?name.slice(-2):name.slice(-1);
 g.ctr(.09,h+3.13,0,.169,.491,width+.139,0x426781,'shaft');
 g.sign(-.007,-w+.136,-.007,w-.136,h+3.126,.416,name.startsWith('智园')?'智园过街天桥':label+'　'+name.replace(/站.*/,'站')+'　 5 号线',white,bg);
 // A paired strip of tactile paving ties the entrance to the sidewalk.
 g.ctr(-.353,h+.009,0,.513,.021,width-.077,0xaba796,'stationDeck');
 if(rise>7.211&&len>20)pier(g,len*.587,0,h+rise*.587,.79);
 if(clear)g.rail(len,-w,len,w,b,1.076);
 const off=width*.235,route=[[.366,off,h+.366*rise/len],[len-.19,off],[len+1.098,off,b]];
 guide(k,g,name+' 上行',route);
 guide(k,g,name+' 下行',[[len+1.146,-off,b],[len-.276,-off],[.172,-off,h+.172*rise/len]]);
 g.spawn(name+'出入口',-2.324,off,k.H(...g.p(-2.324,off))-baseY,len,.297,b+1.08);
 return {a,len,h,g};
}
function arrow(f,x,z,y,a,text){
 const {k}=f,pt=frame(k,f.p(x,z),f.a+a);
 pt.ctr(0,y+2.615,0,3.114,.466,.128,navy,'shaft');
 pt.sign(-1.474,.07,1.474,.07,y+2.614,.363,text,white,'#253b45');
 pt.sign(1.474,-.07,-1.474,-.07,y+2.614,.363,'↑   5号线   进站  Trains',white,'#253b45');
 for(let u of [-1.145,1.145])pt.posts(u,0,y+2.829,y+3.357,.033,edge,false);
}
function mainStation(k){
 const s=stations[0],f=frame(k,s.origin,s.angle),b=s.hall;
 k.zone='S0-bridge';
 // A and B join the second storey of the shopping arcade opposite.
 span(f,-40.741,10.21,-35.409,84.29,b);
 span(f,45.727,10.21,50.959,84.65,b,{plus:[[65.734,70.138],[73.74,77.934]]});
 for(let x of [-38.072,48.344])for(let z of [18.561,44.213,72.229])pier(f,x,z,b);
 const liftB=lift(f,52.826,75.868,.036,b,-PI*.5,'塘朗站 B 口电梯');
 span(f,50.959,73.74,55.09,77.934,b,{minus:[[73.6,78.15]],holes:[liftB]});
 f.rail(50.959,73.74,50.959,73.744,b);
 f.rail(50.959,77.93,55.09,77.93,b);
 f.rail(50.959,73.74,55.09,73.74,b);
 stairs(f,'塘朗站 B',[69.687,67.94],[50.959,67.94],4.165,b);
 arrow(f,-38.07,16.467,b,PI,'A   ↑   塘朗城广场');
 arrow(f,48.364,16.27,b,PI,'B   ↑   塘朗城');
 // North-facing covered bridges at the Baoneng side of the station.
 span(f,44.644,-40.874,49.752,-10.21,b);
 span(f,44.648,-45.883,73.591,-40.874,b,{minus:[[59.787,64.264],[68.697,73.515]],plus:[[44.438,49.812]]});
 f.rail(44.685,-45.878,44.685,-40.871,b,1.224,{glass:true});
 f.rail(73.561,-45.877,73.561,-40.875,b,1.224,{glass:true});
 const liftC=lift(f,62.026,-47.857,.036,b,0,'塘朗站 C 口电梯');
 span(f,59.787,-50.066,64.264,-45.883,b,{holes:[liftC],plus:[[59.672,64.414]]});
 f.rail(59.787,-50.009,59.787,-45.855,b,1.214,{glass:true});
 f.rail(64.264,-50.009,64.264,-45.855,b,1.214,{glass:true});
 stairs(f,'塘朗站 C',[70.85,-69.76],[70.85,-45.883],4.134,b);
 pier(f,47.154,-34.26,b);pier(f,66.452,-43.396,b);
 span(f,-40.422,-46.307,-35.258,-10.21,b,{minus:[[-46.449,-41.518]]});
 stairs(f,'塘朗站 D',[-66.78,-43.92],[-40.422,-43.92],4.271,b);
 span(f,-40.412,-49.132,-35.271,-46.307,b,{minus:[[-41,-35]],plus:[[-40.53,-35.21]]});
 pier(f,-37.833,-36.236,b);
 arrow(f,-37.857,-15.631,b,0,'D   ↑   宝能环球汇');
 arrow(f,47.159,-16.394,b,0,'C   ↑   南方科技大学');
 f.spawn('塘朗站 · C 口天桥',47.145,-38.579,b,47.155,-7.614,b+1.661);
 guide(k,f,'塘朗站 C 口进站',[[70.862,-42.019,b],[47.207,-42.019],[47.207,-6.839,b]]);
 guide(k,f,'塘朗站 D 口进站',[[-38.89,-43.14,b],[-37.838,-39.243],[-37.838,-6.992,b]]);
 guide(k,f,'塘朗站 A 口过街',[[-38.068,80.762,b],[-38.037,8.26,b]]);
 guide(k,f,'塘朗站 B 口过街',[[48.336,81.223,b],[48.325,8.732,b]]);
}
function eastStation(k){
 const s=stations[1],f=frame(k,s.origin,s.angle),b=s.hall;
 k.zone='S1-bridge';
 span(f,-48.683,16.7,-43.347,102.383,b,{minus:[[49.694,54.523],[97.246,102.64]],plus:[[97.26,102.147]],tri:true});
 for(let z of [29.61,49.77,79.42,100.278])pier(f,-46.057,z,b);
 const liftA=lift(f,-41.454,99.759,k.H(...f.p(-41.454,99.759))-baseY+.045,b,-PI*.5,'长岭陂站 A1 口电梯');
 span(f,-43.347,97.26,-39.542,102.147,b,{minus:[[97.114,102.361]],holes:[liftA]});
 f.rail(-43.347,102.272,-39.548,102.272,b);
 f.rail(-43.347,97.26,-39.548,97.26,b);
 stairs(f,'长岭陂站 A1',[-75.46,92.83],[-48.683,99.824],4.163,b);
 stairs(f,'长岭陂站 A2',[-72.29,49.1],[-48.683,52.059],4.026,b);
 span(f,-52.648,-21.453,-44.816,-16.7,b,{minus:[[-52.219,-44.794]],plus:[[-50.138,-44.679]]});
 f.rail(-44.818,-21.445,-44.818,-16.714,b,1.126,{glass:true});
 stairs(f,'长岭陂站 D',[-71.274,-19.143],[-52.648,-19.143],4.314,b);
 span(f,55.665,-21.448,61.126,-16.7,b,{plus:[[55.503,61.211]]});
 f.rail(61.121,-21.443,61.121,-16.708,b);
 stairs(f,'长岭陂站 C',[34.991,-19.096],[55.665,-19.096],4.141,b);
 arrow(f,-46.004,25.62,b,PI,'A1  A2   ↑   留仙大道');
 f.spawn('长岭陂站 · 过街连廊',-45.511,86.49,b,-46.01,57.18,b+1.314);
 guide(k,f,'长岭陂 A1 口天桥',[[-46.015,99.931,b],[-46.015,13.139,b]]);
 guide(k,f,'长岭陂 C 口进站',[[57.63,-19.016,b],[58.75,-10.14,b]]);
 guide(k,f,'长岭陂 D 口进站',[[-50.94,-19.022,b],[-47.39,-18.958],[-47.126,-11.008,b]]);
}
function greenway(k){
 // The lower bridge is above both carriageways and below all four rail lines.
 const start=[706.976,236.451],end=[790.46,300.509],L=distance(start,end),a=yaw(start,end),f=frame(k,start,a);
 const h=x=>x<=0?0:Math.min(1,x);
 const way=[[0,38.27],[15.02,38.78],[33.791,39.827],[54.212,41.058],[72.441,42.084],[82.04,42.017],[98.228,39.774],[101.049,k.H(...f.p(101.049,0))+.05]].map(([x,y])=>[x,y-baseY]);
 const w=2.02;
 k.zone='eastFootway';
 f.deck(-2.493,-2.66,0,2.662,way[0][1],deck,'stationDeck',.415);
 f.rail(-2.493,-2.653,-2.493,2.654,way[0][1],1.216);
 const offset=1.146;
 for(let j=0;j<way.length-1;j++){
  const [x,y]=way[j],[X,Y]=way[j+1];
  f.deck(x,-w,X,w,(u,v)=>mix(y,Y,h((f.uv([u,v])[0]-x)/(X-x))),deck,'stationDeck',.416);
  for(let d of [-1,1]){
   const z=d*(w-.083);
   f.rail(x,z,X,z,y,1.296,{dy:Y-y,glass:true,color:0xa2b3b8});
   f.beam(x,y+.712,z,X,Y+.712,z,.036,0x788685,'shaft');
   f.beam(x,y-.293,z,X,Y-.293,z,.132,0x637c7c,'shaft','block');
  }
  if(j!==1&&j!==3&&j!==4&&j!==way.length-2)pier(f,x,0,y,.867);
 }
 pier(f,61.197,0,41.44-baseY,.843);
 const stairs1=stairs(f,'智园桥 北梯',[-1.246,-17.65],[-1.246,-2.66],2.398,way[0][1]);
 const stairs2=stairs(f,'智园桥 南梯',[-1.246,33.12],[-1.246,2.662],2.408,way[0][1]);
 f.spawn('南山智园 · 留仙大道天桥',5.808,.143,way[0][1]+.197,33.114,.15,way[2][1]+2.129);
 guide(k,f,'南山智园天桥过街',[[.6,.31,way[0][1]+.027],[54.018,.31],[98.81,.31,way[6][1]-.14]]);
}
export function connections(k){mainStation(k);eastStation(k);greenway(k);}
