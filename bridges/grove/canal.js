import {shadeDeck} from '../river/shade.js';
import {D,T,H,PI,TAU,point,col,lerp,clamp,addBox,spawn,lightDot} from '../../src/base.js';
import {Soup,sign} from '../../src/geom.js';
import {section,marker} from './kit.js';
import {planting,tuft,bouquet} from './planting.js';

// The five openings are read in overlapping pairs from the 2022 sequence
// 81, 83, 84, 85, 86, 87, 88. Heights come from the banks of the live mesh.
const crossings=[-55.4,-41.4,-27.4,-13.4,.6];
const ceramic=0xd79370;

function pot(k,x,z,a,width=1.21,depth=.683,height=.576,canal=true) {
 const {b,trim,q}=k,y=H(x,z)+.022;
 const L=(u,v,h)=>{let [X,Z]=point(x,z,a,u,v);return [X,y+h,Z]};
 const base=canal?.738:.952,tint=col(canal?ceramic:0xe49956).multiplyScalar(.873+.211*q());
 // A wide, hollow rim and tapered walls distinguish the troughs from the
 // rectangular containers around the vehicle crossing.
 const half=width*.5,d=depth*.5;
 for(let s of [-1,1]){
  const Q=(v,w)=>L(v*half*(w?1:base),s*d*(w?1:base),w?height:.039);
  const R=(v,w)=>L(s*half*(w?1:base),v*d*(w?1:base),w?height:.039);
  k.pavement.quad(Q(-1,0),Q(1,0),Q(1,1),Q(-1,1),tint,width,height,768,0);
  k.pavement.quad(R(-1,0),R(1,0),R(1,1),R(-1,1),tint,depth,height,768,0);
  trim.box('white',...L(0,s*(d-.016),height-.006),width,.028,.032,a,0xe5a480,false,false);
  trim.box('white',...L(s*(half-.016),0,height-.006),.032,.028,depth,a,0xe5a480,false,false)
 }
 const root=Math.min(...[-1,1].flatMap(i=>[-1,1].map(j=>H(...point(x,z,a,i*half*base,j*d*base))))) - y;
 b.box('white',...L(0,0,(.046+root)*.5),width*base*.97,.062-root,depth*base*.959,a,0x805445,false,false);
 b.box('white',...L(0,0,height-.056),width-.039,.046,depth-.041,a,0x342f23,false,true);
 b.contact(x,y+.029,z,width*1.42,depth*1.66,a);
 addBox(...L(0,0,height*.493),width*.972,height,depth*.969,a);
 for(let p of [-.33,0,.33]){
  const o=L(p*width,0,height-.052);
  for(let v of [-1,1])bouquet(k,L(p*width,v*d*.54,height-.066),.302+width*.09,.308+q()*.063,12,.93+q()*.304);
  bouquet(k,o,.329+width*.12,.346,8,.976);
  tuft(k,...o,.226,.27,.2,canal)
 }
}

function waterEdge(z,side){
 // East and west edges of the signed 921139427 ring. Use the original
 // vertices, retaining its gentle bend past the south end of Yidan Library.
 const [a,b,c]=side>0?
  [[-144.177,-63.87],[-144.465,-19.581],[-138.523,26.082]]:
  [[-149.831,-64.423],[-150.242,-21.773],[-144.177,26.359]];
 const [p,q]=z<b[1]?[a,b]:[b,c];
 return lerp(p[0],q[0],(z-p[1])/(q[1]-p[1]))
}

function arched(k,z,index,solid){
 const {b,surface,pavement}=k;
 const w=1.448,west=waterEdge(z,-1)-.694,east=waterEdge(z,1)+.694,L=east-west,span=.363+(index===2?.048:0);
 // Average the parabolic soffit over the water, excluding the two abutments.
 const water=D.g.water.find(q=>q.k==='921139427');
 if(water){
   const run=(L-2*.694)/L;
   const clearance=(H(west,z)+H(east,z))*.5+.049-.23-water.y+span*(1-run*run/3);
   shadeDeck([west,z],[east,z],2*w,clearance)
 }
 function A(u,v,h=0){
   const t=u/L,W=waterEdge(z+v,-1)-.694,E=waterEdge(z+v,1)+.694;
   const y=lerp(H(W,z+v),H(E,z+v),t)+4*t*(1-t)*span;
   return [lerp(W,E,t),y+.049+h,z+v]
 }
 const N=22;
 surface(A,0,L,-w,w,'tile',0xcfcdc6,L/N+.0001,w+.01);
 for(let j=0;j<N;j++){
  const u=L*j/N,U=L*(j+1)/N;
  solid.quad(A(u,-w),A(u,w),A(U,w),A(U,-w));
  for(let sign of [-1,1]){
   const v=w*sign;
   pavement.quad(A(u,v),A(U,v),A(U,v,-.081),A(u,v,-.081),0xb8bbb6,U-u,.081,768+u,0);
   pavement.quad(A(u,v,-.081),A(U,v,-.081),A(U,v,-.111),A(u,v,-.111),0x776f61,U-u,.03,768+u,.1);
   pavement.quad(A(u,v*.974,-.096),A(U,v*.974,-.096),A(U,v*.974,-.231),A(u,v*.974,-.231),0x999994,U-u,.136,768+u,.16);
  }
  pavement.quad(A(u,-w*.976,-.23),A(U,-w*.976,-.23),A(U,w*.976,-.23),A(u,w*.976,-.23),0x625d55,U-u,w*2,768+u,0)
 }
 // Blend the narrow raised rim into the collision floor. The terrazzo and
 // bridge top sit 42 and 49 mm above H, and the bicycle wheel meets both.
 for(let i of [0,L]){
  const j=i===0?-.567:L+.567;
  function apron(v){
    let [X,,Z]=A(j,v);
    return [X,H(X,Z)-.011,Z]
  }
  if(i===0)solid.quad(apron(-w),apron(w),A(i,w),A(i,-w));
  else solid.quad(A(i,-w),A(i,w),apron(w),apron(-w));
  let v=i===0?.15:-.15;
  b.box('white',...A(i+v,0,-.418),.382,.813,2*w-.115,0,0x938d83,false,false);
  b.beam('white',A(i,-w,-.02),A(i,w,-.02),.063,.034,0xadaca3,false)
 }
 if(index===1){
   const O=A(.5*L,-.053,1.665);
   spawn('一丹图书馆 · 石拱桥',...O,...A(.5*L,-.053,.894).map((v,i)=>i===2?v+8.3:i===0?v+1.49:v),'风景',{desc:'水面上连续五道浅拱，向西走到一丹图书馆的长廊。'})
 }
}

// Square tree wells and the three loose supports on the young trees.
function treeWell(k,x,z,braced=true){
 const {b,trim,q}=k,y=H(x,z),r=.568;
 const pt=(u,v,h=0)=>[x+u,H(x+u,z+v)+h,z+v];
 b.box('white',x,y+.035,z,1.163,.057,1.169,0,0x565036,false,false);
 b.contact(x,y+.048,z,1.88,1.88);
 for(let s of [-1,1]){
  b.beam('white',pt(-r,s*r,.065),pt(r,s*r,.065),.048,.051,0x908e7f,false);
  b.beam('white',pt(s*r,-r,.065),pt(s*r,r,.065),.048,.052,0x908e7f,false)
 }
 for(let j=0;j<7;j++){
  let a=j*2.396;
  bouquet(k,pt(.326*Math.cos(a),.326*Math.sin(a),.057),.257,.097+q()*.082,7,.865)
 }
 if(!braced)return;
 const h=1.375+.27*q();
 trim.disk('tint',x,y+h,z,.133,.153,0,0x495344,9,false);
 for(let j=0;j<3;j++){
  let a=TAU*j/3+.273,dx=Math.cos(a),dz=Math.sin(a);
  let p=pt(dx*.714,dz*.714,.037),t=[x+dx*.094,y+h+.033,z+dz*.094];
  trim.rod('tint',p,t,.0188,0x79796e,5,1,false);
  trim.rod('tint',p,pt(dx*.714,dz*.714,.183),.0244,0x363d36,5,1,false)
 }
}
// The red standpipe and low steel guard flank the second row of trees in
// node 86. The yellow 慢 marker belongs to the near well, not the hydrant.
function hydrant(k){
 const {b,trim,bud}=k,x=-136.941,z=-24.287,y=H(x,z)+.043;
 const P=(u,v,h)=>[x+u,y+h,z+v];
 const red=0xa92822,bright=0xca3b2c;
 for(let d of [-1,1]){
  let v=d*.234;
  for(let u of [-.417,.417]){
   b.rod('tint',P(u,v,-.04),P(u,v,.596),.031,red,7);
   trim.box('tint',...P(u,v,.023),.126,.031,.119,0,red,false,false)
  }
  b.rod('tint',P(-.428,v,.591),P(.428,v,.591),.032,bright,7);
  for(let h of [.119,.592])b.rod('tint',P(.417*d,-.247,h),P(.417*d,.247,h),.03,red,7)
 }
 b.disk('tint',...P(0,0,.256),.083,.526,0,red,10);
 for(let h of [.039,.34,.482])trim.disk('tint',...P(0,0,h),.118,.041,0,bright,10,false);
 b.disk('tint',...P(0,0,.532),.093,.096,0,bright,10,true,.48);
 b.rod('tint',P(-.203,0,.274),P(.203,0,.274),.071,0x911e18,8);
 for(let s of [-1,1])trim.rod('tint',P(.168*s,0,.274),P(.216*s,0,.274),.089,bright,9,1,false);
 b.contact(x,y,z,1.39,.98);
 addBox(...P(0,0,.298),.89,.607,.521,0);
 // Pano 86. Solve the plane pose using the three visible corners of the
 // sign and the surveyed camera. Its base stays inside the first tree well.
 const [X,Z]=[-137.249,-14.8524],Y=H(X,Z),h=25.96-Y;
 const a=Math.atan2(.2941,-.9558),s=Math.sin(a),c=Math.cos(a);
 const face=(u,r,d)=>[X+c*u+s*(d+.038),25.901+r,Z-s*u+c*(d+.038)];
 b.disk('tint',X,Y+h*.5,Z,.023,h,0,0x838985,10,false);
 for(let [d,R,color] of [[-.008,.257,0x585f5d],[0,.257,0x242321],[.0033,.203,0xdcb32b]]){
  bud.tri(face(-R,-R*.568,d),face(R,-R*.568,d),face(0,R*1.178,d),color);
 }
 for(let r of [-.078,.031])
  trim.box('steel',...face(0,r,-.026),.177,.031,.023,a,0x9c9b94,false,false);
 let glyph=sign('慢','',{ratio:1,pixels:128,weight:700,tracking:0,color:'#161714'});
 trim.label(glyph,...face(0,.001,.009),.199,.203,a);
 D.colliders.push({center:[X,Y+.5*h,Z],cylinder:[h,.036]})
}

// Submerged clumps in the gaps between low arches, visible in the lateral
// views 83, 84 and 87. All stems start on the correct side of the waterline.
function reeds(k){
 const {leaf,q}=k,reach=D.g.water.find(w=>w.k==='921139427');
 const pocket=D.g.water.find(w=>w.k==='955206099:17.1')?.y??reach.y;
 const levels=z=>z<-61.264?pocket:z<3.664?reach.y:D.g.water.find(w=>w.k===(z<6.002?'955206099:18.0':z<8.224?'955206099:19.0':'955206099:20.0'))?.y??reach.y;
 for(let [side,z0,len] of [[1,-50.5,4.13],[-1,-37.79,4.86],[1,-21.6,3.2],[-1,-10.4,6.04],[1,-7.96,3.61],[-1,5.884,8.237],[1,14.68,9.158],[-1,-66.637,9.421],[-1,-66.831,7.312]]){
  const n=Math.ceil(len/(z0<-57?.152:.249));
  for(let i=0;i<n;i++){
   let m=(i+q())/n,z=z0+m*len,x=waterEdge(z,side)-side*(.202+q()*(z<-57?.951:.742));
   let y=levels(z),root=[x,y-.041,z],height=(z<-57?1.055:.651)+.414*Math.sin(PI*m)+q()*.27;
   for(let j=0;j<14;j++){
     const angle=j*2.4+q(),dx=Math.cos(angle),dz=Math.sin(angle),r=.164+q()*.371,w=.012+q()*.027;
     let h=height*(1.06+q()*.252-r*.664);
     let A=[x+dx*r*.22-dz*w,y+h*.662,z+dz*r*.22+dx*w],B=[x+dx*r*.22+dz*w,y+h*.662,z+dz*r*.22-dx*w];
     let C=[x+dx*r*.6-dz*w*.56,y+h*.914,z+dz*r*.6+dx*w*.56],E=[x+dx*r*.6+dz*w*.56,y+h*.914,z+dz*r*.6-dx*w*.56];
     let tip=[x+dx*r,y+h*(1.113-.232*r),z+dz*r];
     const c=col(q()<.14?0xa7a055:q()<.43?0x5d833a:0x638732).multiplyScalar(.744+q()*.429);
     leaf.tri(root,A,B,c.clone().multiplyScalar(.58));leaf.quad(A,C,E,B,c);
     leaf.tri(C,tip,E,c.clone().multiplyScalar(1.119))
   }
  }
 }
}

function quays(k){
 const {b,trim,surface,q}=k;
 const solid=new Soup();
 for(let [i,z] of crossings.entries())arched(k,z,i,solid);
 hydrant(k);reeds(k);
 const collision=new T.Mesh(solid.toGeo(),D.mats.white);
 collision.name='一丹水渠 · 五座浅拱桥面';
 D.colliders.push({mesh:collision,group:'groveDeck'});
 // Banding follows the channel and does not cross the water. Sidewalk widths
 // taper past the fifth bridge to leave the existing driving lane clear.
 for(let s of [-1,1]){
  const bank=(z,u,h=.029)=>{let x=waterEdge(z,s)-u;return [x,H(x,z)+h,z]};
  const from=-63.735,end=25.603;
  const F=(z,t)=>{
    const edge=waterEdge(z,s),road=-137.58+clamp((z+59)/87,0,1)*3.14;
    // The raised western pavement terminates on the outer stair cheek,
    // continuing beside it at grade while the 13 treads descend.
    const limit=s<0?-157.87+8.456*clamp((z-2.166)/1.848,0,1):road;
    let u=s<0?t*(edge-limit):(1-t)*(edge-limit);
    return bank(z,u,.042)
  };
  surface(F,from,end,0,1,'band',0xb5b6af,.497,.078,true);
  for(let [x,z,t,h] of D.g.trees){
    if(Math.hypot(x+137.67,z+16.96)<.057)z=-14.82;
    if(z<=from||z>=end)continue;
    const dx=s*(x-waterEdge(z,s));
    if(dx>1.426&&dx<(s<0?6.25:6.46))treeWell(k,x,z,h<8.43)
  }
  const trees=s<0?[-60.147,-48.531,-34.527,17.77]:[-48.12,-34.03,-15.90,-6.28,8.52];
  for(let z of trees){
    const x=s>0&&z===-15.90?-141.34:waterEdge(z,s)+(s<0?-3.712:2.59);
    if(D.g.trees.some(t=>Math.hypot(t[0]-x,t[1]-z)<3.6))continue;
    (D.extraTrees??=[]).push([x,z,0,6.2+q()*.932,.65]);
    treeWell(k,x,z)
  }
  // A stone sill with slender wet reveal and a shallow rope between pots.
  const n=Math.ceil((end-from)/1.11);
  for(let j=0;j<n;j++){
    let z=lerp(from,end,j/n),Z=lerp(from,end,(j+1)/n);
    let P=(q,y)=>bank(q,s*.008,y);
    b.beam('white',P(z,-.235),P(Z,-.235),.498,.133,0x9c9b8e,false);
    b.beam('white',P(z,.004),P(Z,.004),.076,.223,0xb9b9ac,false);
    trim.beam('tint',P(z,-.056),P(Z,-.056),.025,.161,0x696c62,false)
  }
  // The first four intervals use a double drooping cord and a dark garden
  // light. The fifth opens onto a longer reed bed in front of the gallery.
  let gaps=[[-63.1,crossings[0]-2.16],...crossings.slice(1).map((v,i)=>[crossings[i]+2.16,v-2.16]),[crossings.at(-1)+2.16,24.98]];
  for(let [idx,[z0,z1]] of gaps.entries()){
    // In the last interval an old banyan projects over the water on
    // a retained island. Finish the cord with its pot just before the tree.
    if(s<0&&idx===4)z1=-7.948;
    let count=Math.max(1,Math.round((z1-z0)/3.61));
    const off=-s*.61;
    const F=(z,h=0)=>bank(z,off,h);
    for(let m=0;m<=count;m++){
      const z=lerp(z0,z1,m/count),[x,,Z]=F(z);
      const a=-PI*.5+Math.atan((waterEdge(z+.4,s)-waterEdge(z-.4,s))/.8);
      pot(k,x,Z,a,1.19,.68,.559,true);
      if(m===count)break;
      const end=lerp(z0,z1,(m+1)/count);
      for(let dv of [0,.061]){
       const to=t=>bank(lerp(z+.547,end-.547,t),off+s*.21,.456+dv-.239*(4*t*(1-t)));
       for(let j=0;j<6;j++)trim.rod('tint',to(j/6),to((j+1)/6),.0093,0xc4b895,4,1,false);
       for(let t of [0,1])trim.disk('tint',...to(t),.034,.028,0,0x69594b,6,false)
      }
      if(m===1||count===1||(s>0&&idx===0&&m===0)){
        let [x,y,Z]=bank(z+(idx===0?.957:.928),-s*.224,.524);marker(k,x,Z,.588);
        if((idx+s)%2===0)lightDot(x,y+.07,Z,3.026,4.142,0xffecd0)
      }
    }
  }
 }
}

export function northCrossing(b,r){
 const k=section(b,r),{L,p,surface,at,angle}=k;
 const a=angle(0);
 surface((u,v)=>p(u,v,.049),.001,L,-4.62,4.62,'band',0xbdbdb7,.405,.366);
 for(let s of [-1,1]){
   for(let i=0;i<8;i++){
    let t=i*L/8,T=(i+1)*L/8;
    b.beam('white',p(t,4.582*s,-.131),p(T,4.582*s,-.131),.28,.21,0x9e9e92);
   }
 }
 // Panorama 79, north side only. The opposite view looks directly
 // down a low wet sill to the five stone arches through a band of sedges.
 for(let [u,v] of [[3.96,4.106],[6.19,4.106],[8.134,4.106]]){
   const [x,z]=at(u,v);
   pot(k,x,z,a,1.717,.574,.564,false)
 }
 for(let z of [-77.097,-78.53]){
  const x=-147.652-(z+73.826)*.29-.538;
  pot(k,x,z,-1.29,1.19,.518,.531,false)
 }
 for(let z of [-75.79,-77.387]){
  const x=-143.046-(z+73.782)*.249+.54;
  pot(k,x,z,-1.326,1.284,.517,.532,false)
 }
 // The slim, blue-sleeved lamp is visible on the east end in nodes 78 and 79.
 const [x,y,z]=p(2.044,4.173);
 b.disk('white',x,y+2.597,z,.057,5.197,0,0xe2e5e4,9);
 b.disk('tint',x,y+.433,z,.067,.874,0,0x214375,9);
 b.rod('white',[x,y+5.16,z],p(2.044,3.134,5.336),.043,0xe0e3e0,7);
 b.box('white',...p(2.044,3.152,5.279),.207,.115,.602,a,0xdfe1de);
 b.box('lamp',...p(2.044,3.152,5.211),.138,.035,.477,a,0xfdf7ec,false,false);
 D.colliders.push({center:[x,y+2.52,z],cylinder:[5.02,.063]});
 lightDot(...p(2.044,3.151,5.165),29,10.31,0xffecd4);
 spawn('一丹图书馆 · 北水渠',...p(5.535,1.742,1.659),-144,23.76,-85.08,'风景',{desc:'橙色花钵围在水渠边，往南可沿水岸走到五座小拱桥。'});
 k.finish(planting());
 const garden=section(b,{k:'921139427',name:'一丹东岸',pts:[[-147,-63.81],[-141,25.84]]});
 quays(garden);
 garden.finish(planting());
 return true
}
