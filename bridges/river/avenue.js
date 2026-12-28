// The avenue has two one-way carriageways and an independent riverside bike deck.
// A centred planted median replaces the original two sets of overlapping rails.
import {D,H,T,PI,addBox,col,spawn,standard} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {garden} from './span.js';
import {underside} from './under.js';
import {passage,passageActive} from './passage.js';

const ivory=0xedeae0,yellow=0xe9ad48;
function paint(s,m){
 const {p}=m;
 const mark=(u,v)=>p(u,v,.027);
 function strip(u,v,x,z,d,c=ivory){
   let l=Math.hypot(x-u,z-v),X=(v-z)*.5*d/l,Z=(x-u)*.5*d/l;
   s.quad(mark(u+X,v+Z),mark(x+X,z+Z),mark(x-X,z-Z),mark(u-X,v-Z),c,l,d)
 }
 function band(i,j,v,d,dash=0,gap=0,c=ivory){
   for(let t=i;t<j;t+=dash?dash+gap:j-i+.1){
    const e=Math.min(j,t+(dash||j));
    for(let u=t;u<e-.005;u+=.985)strip(u,v,Math.min(e,u+.989),v,d,c)
   }
 }
 function arrow(u,v){
  strip(u-2.04,v,u+1.09,v,.152);
  s.tri(mark(u+.553,v-.445),mark(u+2.04,v),mark(u+.553,v+.445),ivory)
 }
 function bike(u,v,rev){
   const line=(x,z,a,b,d=.043)=>strip(u+x*rev,v+z*rev,u+a*rev,v+b*rev,d);
   for(let x of [-.472,.472]){
    for(let i=0;i<15;i++){
      const a=i*PI*2/15,b=a+PI*2/15;
      line(x+.276*Math.cos(a),-.119+.166*Math.sin(a),x+.276*Math.cos(b),-.119+.166*Math.sin(b),.036)
    }
   }
   line(-.472,-.119,-.136,.166);line(-.472,-.119,-.046,-.119);
   line(-.046,-.119,-.136,.166);line(-.046,-.119,.219,.125);
   line(-.136,.166,.219,.125);line(.472,-.119,.126,.28);
   line(.126,.28,.309,.28);line(-.226,.19,-.083,.19,.065)
  }
 return {band,arrow,bike}
}
function stretches(L,mid,rad,open){
 if(!open)return [[.16,L-.16]];
 return [[.16,mid-rad],[mid+rad,L-.16]].filter(([i,j])=>j-i>.42)
}
function side(m,pieces,v,dir,bike=false){
 const {b,p,a,beam,block}=m;
 const gardens=[];
 for(let [i,j] of pieces){
   const n=Math.ceil((j-i)/2.108),w=(j-i)/n;
   for(let k=0;k<n;k++){
    const u=i+w*k,e=u+w+.006;
    // Layered overhang and hangers, with a boxed concrete spandrel.
    beam('white',u,e,v,.054,.256,.283,0xb3b1a8);
    beam('white',u,e,v,-.278,.406,.433,0x9f9f95);
    beam('white',u,e,v+.031*dir,-.167,.046,.449,0x77776d,false);
    beam('tint',u,e,v,1.163,.072,.091,0x939d99);
    beam('tint',u,e,v,.253,.049,.063,0x647375,false);
    let [x,y,z]=p(u,v,.644);
    b.box('tint',x,y,z,.082,1.043,.091,a,0x56666a);
    if(bike){
     const count=Math.max(3,Math.round(w/.151));
     for(let t=1;t<count;t++){
       b.box('tint',...p(u+w*t/count,v,.702),.024,.882,.029,a,0x778686,false,false)
     }
     // Faint guide rail above the pedal height.
     beam('tint',u,e,v-.05*dir,.878,.042,.049,0x95a2a0,false)
    }else{
     for(let h of [.477,.725,.954])beam('tint',u,e,v,h,.037,.058,0x64736e,false);
     beam('white',u,e,v+dir*.153,.587,.426,.445,0xa89f94);
     beam('white',u,e,v+dir*.153,.776,.071,.488,0x82766a,false);
     b.box('tint',...p(u,v+dir*.379,.546),.088,.522,.049,a,0x617073,false,false)
    }
   }
   b.box('tint',...p(j,v,.644),.082,1.043,.091,a,0x56666a);
   block(i,j,v,.597,1.23,.174);
   if(!bike)gardens.push({i:i+.058,j:j-.092,v:v+dir*.239,h:1.046,w:.541,d:.451,scale:.96,rate:.781,flower:0xd61e3c,hang:dir});
 }
 if(gardens.length)garden(m,gardens,Math.round(v*1131),138)
}
function median(m,open){
 const {b,p,xy,L,a}=m;
 const [A,B]=D.g.roads.find(o=>o.k==='533171046').pts;
 function at(u){
   let [x,z]=xy(u,0);
   return .5*(A[0]+(B[0]-A[0])*(z-A[1])/(B[1]-A[1])-x)/Math.sin(a)
 }
 const rows=[];
 for(let [i,j]of stretches(L,20.57+.672*3.83,2.641,open)){
  rows.push({i,j,v:0,h:.776,d:.542,w:.489,scale:.747});
  const n=Math.ceil((j-i)/1.32);
  for(let k=0;k<n;k++){
    let t=i+k*(j-i)/n,u=t+(j-i)/n,v=(t+u)*.5,w=at(v);
    const d=Math.max(.331,Math.min(.688,-w*2-7.066));
    b.beam('white',p(t,at(t),.086),p(u,at(u),.086),.211,d,0xc6c4b6);
    b.beam('white',p(t,at(t),.207),p(u,at(u),.207),.088,d-.073,0x514738,false);
    for(let h=0;h<3;h++){
      let off=t+(u-t)*(h+.5)/3;
      b.oval('white',...p(off,at(off),.49),.391,.227+.056*Math.cos(off*4.91),d*.48,a,col(0x4a632b).multiplyScalar(.66+.12*Math.sin(off*2.42)),6,false)
    }
    addBox(...p(v,w,.329),u-t+.012,.722,d,a,{group:'median'});
  }
 }
 garden({...m,p:(u,v,h)=>p(u,at(u)+v,h)},rows,7281,79)
}
function atOpening(m,u,v){
 const k=m.r.k;
 if(k==='533171045')return 20.57-.68*v;
 if(k==='533171046')return 59.89-1.367*v;
 return 84.33-.677*v
}
export function avenue(m,s){
 const {b,p,r,L}=m;
 const bike=r.k==='1213988788',north=r.k==='533171045',lower=passageActive(),x=paint(s,m);
 underside(m,lower?v=>atOpening(m,0,v):null);
 if(bike){
  const finish=standard('滨水绿道 · 骑行铺装',0xffffff,.786,.035,{map:D.tex.asphalt,normalMap:D.tex.asphaltN,
   normalScale:new T.Vector2(.151,.151),side:T.DoubleSide,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const strip=new Soup();
  for(let u=0;u<L;u+=.85){
   let to=Math.min(L,u+.85);
   strip.quad(p(u,1.425,.013),p(to,1.425,.013),p(to,-1.425,.013),p(u,-1.425,.013),
     col(0xc28971).multiplyScalar(3.92),(to-u)/3,2.85/3,u/3,0);
  }
  b.group.add(strip.toMesh(finish,false));
  for(let sg of [-1,1])side(m,stretches(L,atOpening(m,0,sg*1.453),2.81,!lower),sg*1.453,sg,true);
  for(let sg of [-1,1])x.band(.34,L-.43,1.254*sg,.062);
  x.band(.64,L-.64,0,.084,1.71,1.49);
  for(let u of [9.5,L-9.5])for(let k of [-1,1])x.bike(u,k*.661,k);
  if(lower)passage(m);
  spawn('南科一路绿道桥',...p(36.62,.591,1.67),...p(62.251,.51,1.388),'风景',
    {desc:'七号门南边的独立步行和骑行通道，旁边是南科一路车行桥。'});
 }else{
  side(m,stretches(L,atOpening(m,0,5.198),north?2.777:3.843,!lower),5.198,1);
  if(north)median(m,!lower);
  x.band(.13,L-.066,-3.318,.132,0,0,yellow);
  x.band(.13,L-.066,3.35,.128);
  x.band(.683,L-.568,0,.138,3.51,4.22);
  for(let v of [-1.79,1.79])x.arrow(north?L-12.86:L-9.1,v);
 }
}
