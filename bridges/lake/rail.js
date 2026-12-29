import {T,point,standard,rng} from '../../src/base.js';
import {Soup,paintTexture,CN} from '../../src/geom.js';
import {lerp3,tint,barrier,mesh,masonry} from './kit.js';
import {railCap} from './caprail.js';
const white=0xd6dcd9;
function level(p,up){return [p[0],p[1]+up,p[2]]}

// The same white fins appear at the dormitory bridge and at Lixin Road.
// End posts have a stone base with two shoulders and a white metal finial.
export function rails(b,path,start,end,V,side,kind,garden) {
  // The short grass verge and two electrical cabinets stand in front of
  // the western rail end on the actual bridge. The bank starts near u=4.
  if(kind==='drive'&&side<0)start=2.975;
  const park=kind==='park',welcome=kind==='welcome',walk=kind==='walk';
  const f=park?.085:walk?.104:welcome?.375:.394;
  const base=walk?-.32:park?-.273:welcome?-.335:-.409;
  const high=park?1.103:welcome?1.167:1.124;
  const t=park?.179:walk?.232:welcome?.353:.325;
  const block=new Soup(),r=rng(start*10132+side*3039+41);
  const p=(u,h=0)=>path.p(u,V(u),h);
  const top=park?0x6f3c26:welcome?0xf4f4f1:white;
  // Jointed stone face, with a dark drip edge and a lighter coping.
  path.parts(start,end,1.27,(u,v)=>{
    const A=p(u),B=p(v);
    const len=Math.hypot(B[0]-A[0],B[2]-A[2]);
    const a=Math.atan2(A[2]-B[2],B[0]-A[0]);
    function offset(P,d,h){
      const [x,z]=point(P[0],P[2],a,0,d);
      return [x,P[1]+h,z]
    }
    const light=tint(0xf4efe9,.914+.123*r());
    for(let s of [-1,1]){
      let j=t*.5*s;
      const P=h=>offset(A,j,h),Q=h=>offset(B,j,h);
      block.quad(P(base),Q(base),Q(f-.026),P(f-.026),park?0xde743b:light,len/3.8,(f-.026-base)/3.8,u/3.8,.084);
      if(!park&&s===-side){
        b.box('white',...offset(A,j+s*.001,(f-.035)/2),.005,f-.035,.003,a,0x867f77,false,false);
      }
    }
    b.beam('white',level(A,f-.019),level(B,f-.019),.05,t+.035,park?0xc55f31:tint(0xd5d0c5,.91+.13*r()));
    b.beam('white',level(A,-.055),level(B,-.055),.115,t-.027,park?0xe26a2c:0x96958e);
    b.beam('white',level(A,base+.011),level(B,base+.011),.063,t+.033,park?0xa6542d:0x858377);
  });
  mesh(b,block,park?'white':masonry('wall'),park?'栈桥橙色边梁':'桥缘石材',false);
  if(walk)return;
  const cap=park?null:railCap(b,kind);
  path.parts(start,end,12.9,(u,v)=>{
    const A=p(u),B=p(v);
    const a=Math.atan2(A[2]-B[2],B[0]-A[0]),len=Math.hypot(B[0]-A[0],B[2]-A[2]);
    barrier(A,B,high,Math.max(.19,t));
    const floor=f+.026,rail=park?high-.064:welcome?high-.142:high-.173;
    function beam(y,h,d,c,material='tint'){
      b.beam(material,level(A,y),level(B,y),h,d,c);
    }
    beam(floor,.023,park?.066:.114,park?0x657073:white);
    beam(rail,.024,park?.077:.126,park?0x798180:white);
    if(park)beam(high,.065,.129,top);
    else cap.build(A,B,high,welcome?.129:.118,welcome?.032:.029,top);
    if(welcome){
      beam(high-.018,.006,.117,0x8b9290);
      beam(floor+.013,.006,.126,0xf8f9ef);
    }
    const count=Math.max(1,Math.round(len/(park?1.55:1.275)));
    const blades=Math.max(2,Math.round(len/count/(park?.118:welcome?.112:.124)));
    for(let j=0;j<count;j++){
      const position=(t,h)=>level(lerp3(A,B,(t+j)/count),h);
      b.box('tint',...position(0,(floor+high)/2),park?.055:.028,high-floor,park?.076:.113,a,park?0x939d9b:white);
      if(!park){
        b.box('tint',...position(0,floor+.009),.079,.026,.146,a,0xc6c8c3);
        const join=(t,d,h)=>{let [x,y,z]=position(t,h);[x,z]=point(x,z,a,0,d);return [x,y,z]};
        for(let d of [-.026,.026]){
          b.disk('steel',...join(d*count/len,-side*.04,floor+.024),.0068,.008,a,0xc8c7c0,6,false);
          if(j%2===0)b.disk('tint',...join(.011,d,high+.016),.0061,.0035,a,0xadada8,7,false)
        }
        if(j%3===0)b.box('tint',...join(.086,0,high+.001),.003,.0319,welcome?.129:.118,a,0x838b8e,false,false);
      }
      for(let k=1;k<blades;k++){
        let c=park?0x9ba4a4:welcome?tint(0xdce3e7,.82+r()*.115):white;
        b.box('tint',...position(k/blades,(floor+rail)/2),park?.022:welcome?.014:.012,rail-floor,park?.037:.073,a,c,false,true);
      }
    }
    if(garden)garden.trough(A,B,side,welcome);
  });
  cap?.flush();
  for(let u of [start,end]){
    const a=path.at(u).a;
    const tube=(w,d,h,y,c)=>b.box('tint',...p(u,y),w,h,d,a,c);
    if(park){
      tube(.092,.11,high,high/2,0x647275);
      tube(.15,.148,.052,high,top);
    }else{
      tube(.265,.312,.528,.252,0xbdbbb1);
      tube(.188,.221,.77,.835,white);
      tube(.242,.265,.039,1.193,white);
      tube(.219,.237,.026,1.22,0xd7dbd8);
      tube(.172,.182,.061,1.251,white);
      b.oval('tint',...p(u,1.342),.086,.09,.086,a,white,10);
    }
  }
}

// The top walking and driving mesh stays on the common terrain. A separate
// soffit, inset beams and transverse supports give the deck volume over water.
export function deck(b,path,start,end,left,right,kind) {
  const park=kind==='park',walk=kind==='walk',q=new Soup();
  const color=park?0xc35227:walk?0xaaa397:0xa29e96;
  const depth=park?.25:walk?.298:kind==='welcome'?.314:.378;
  path.parts(start,end,1.65,(u,v)=>{
    const A=path.p(u,left(u),-depth),B=path.p(u,right(u),-depth);
    const C=path.p(v,right(v),-depth),E=path.p(v,left(v),-depth);
    q.quad(A,E,C,B,color);
    for(let [P,Q] of [[A,E],[C,B]])q.quad(P,Q,level(Q,depth-.023),level(P,depth-.023),color);
    for(let t of [.145,.855]){
      b.beam('white',lerp3(A,B,t),lerp3(E,C,t),.149,.196,park?0xa24d27:0x76796e);
    }
  });
  mesh(b,q,standard('lake-soffit',0xffffff,.84,.012,{vertexColors:true,side:T.DoubleSide}),'桥底横梁');
  const count=Math.max(1,Math.ceil((end-start)/(park?6.85:8.2)));
  for(let i=1;i<count;i++){
    let u=start+(end-start)*i/count;
    const A=path.p(u,left(u),-depth-.092),B=path.p(u,right(u),-depth-.092);
    b.beam('white',lerp3(A,B,.068),lerp3(A,B,.932),.222,.438,park?0x8e5133:0x8d9188);
    for(let t of [.215,.785]){
      const [x,y,z]=lerp3(A,B,t);
      if(park)b.disk('steel',x,y-.82,z,.11,1.64,path.at(u).a,0x746b56);
      else b.box('white',x,y-.995,z,.48,2.01,.55,path.at(u).a,0x949285);
    }
  }
}

// Oxide-coloured folded name plates. The south-west face at node 564 reads
// WELCOME / BRIDGE, with the two cut lines turned through a quarter turn.
export function headPlate(b,path,u,v,legend,postTop=1.237){
  const a=path.at(u).a-Math.PI/2;
  const w=.354,h=.793,[x,y,z]=path.p(u,v,postTop-h*.5);
  // Use a rigid frame on bends, so the painted face clears the metal.
  const axis=offset=>[x-Math.sin(a)*offset,y,z-Math.cos(a)*offset];
  b.box('tint',...axis(-.136),w,h,.088,a,0xac5526);
  const tag='lake-nameplate-'+legend;
  const map=paintTexture(tag,224,510,(c,W,H)=>{
    const gradient=c.createLinearGradient(0,0,W,H);
    gradient.addColorStop(0,'#e79c4e');gradient.addColorStop(.46,'#be6628');gradient.addColorStop(1,'#a34f1c');
    c.fillStyle=gradient;c.fillRect(0,0,W,H);
    c.fillStyle='#5a2613';c.textAlign='center';c.textBaseline='middle';
    c.shadowColor='#f7be79';c.shadowOffsetY=3;c.shadowBlur=1;
    if(legend==='WELCOME'){
      c.translate(W*.5,H*.5);c.rotate(Math.PI*.5);
      c.font='900 83px Arial';c.fillText('WELCOME',0,-42,468);
      c.font='900 102px Arial';c.fillText('BRIDGE',0,48,468);
    }else{
      c.font='700 128px '+CN;
      [...legend].forEach((ch,i)=>c.fillText(ch,W/2,99+157*i));
    }
  });
  b.label(standard(tag,0xffffff,.62,.13,{map}),...axis(-.183),w-.009,h-.008,a);
}
