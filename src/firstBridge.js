// 一号桥西侧。2022-04 校方全景 210 向上游、238 从桥头看步道。
// 桥上沿用原桥的里程和横距。岸边另沿 1464262514 排列，避开创业路。
import {D,H,V,PI,TAU,col,rng,landmarkGroup} from './base.js';
import {Batch,Soup} from './geom.js';
import {crownCard,leaves} from './vegetation.js';
import {clippedRow} from './pruned.js';
import {bouquet,planting} from '../bridges/grove/planting.js';
import {masonry} from '../bridges/east/frame.js';

// The ground atlas samples the shadow *under* the deck. The upper footway
// faces the sky. Keep the live shadow, roughness, rain ripples and puddles.
function openTiles(){
 return masonry('一号桥 · 小方砖',`
   // The upstream footpath has wider, buff-coloured slabs.
   float path=step(14.,brUV.y);
   vec2 grid=brUV/mix(vec2(.178),vec2(.49,.367),path);
   vec2 df=max(fwidth(grid),vec2(.00001));
   vec2 band=1.-smoothstep(vec2(.008),.021+.53*df,abs(fract(grid+.5)-.5));
   float joint=max(band.x,band.y)*(1.-smoothstep(.19,.53,max(df.x,df.y)));
   vec2 id=fract(floor(grid)*vec2(.1749,.2673));
   float tintTile=fract(dot(id,id.yx+vec2(75.143,138.508)));
   float sand=texture2D(bridgeStoneMap,brUV*.867).g;
   float grit=texture2D(bridgeDustMap,brUV*vec2(-3.3,4.34)).g;
   vec3 stoneBase=mix(vec3(.391,.382,.361),vec3(.429,.376,.30),path);
   vec3 tileColor=stoneBase*(.906+.193*tintTile-(.603-.24*path)*joint)*(.686+.63*sand+1.28*grit);
   diffuseColor.rgb*=tileColor/max(albedo*vec3(2.186,2.178,2.013),vec3(.004));
   bounce.r=max(.851*(1.-path),bounce.r);
   bounce.g=mix(.502,bounce.g,.31+.69*path);
 `);
}

function trough(f){
 const {p,a,L,rail,near,detail,face,steel}=f;
 const m=planting(),r=rng(211238),v=-f.width-.021;
 const q={q:r,sprigs:face(m.sprig,near)},leaf=face(m.leaf,detail),bud=face(m.bud,detail);
 // Continue the existing end boxes. The iron brackets sit below the sill,
 // keeping the foliage outside the vertical bars.
 const start=8.44,end=L-start,n=Math.ceil((end-start)/2.14);
 for(let j=0;j<n;j++){
  const s=start+(end-start)*j/n,t=start+(end-start)*(j+1)/n;
  rail.beam('darkMetal',p(s,v,-.199),p(t,v,-.199),.178,.342,0x706550,false);
  near.beam('ink',p(s,v,-.107),p(t,v,-.107),.027,.308,0xae925d,false);
  near.beam(steel,p(s,v-.172,-.139),p(t,v-.172,-.139),.055,.023,0x89928d,false);
  near.box(steel,...p(t,v,-.216),.055,.204,.395,a,0x959693,false,false);
  near.beam(steel,p(t,v+.258,-.289),p(t,v-.192,-.328),.038,.052,0x777e7a,false);
 }
 function node(o,phi,size,show){
  const c=Math.cos(phi),s=Math.sin(phi),l=size;
  const P=(u,w,h)=>[o[0]+l*(u*c-w*s),o[1]+l*h,o[2]+l*(u*s+w*c)];
  const mid=P(.48,0,.029),tip=P(1,0,-.714+.66*r()),A=P(.38,.31,.027),B=P(.36,-.29,-.057);
  const tone=col([0x526732,0x75803d,0x918f48,0x475528][Math.floor(4*r())]);
  leaf.tri(o,A,mid,tone);leaf.tri(A,tip,mid,tone);
  tone.multiplyScalar(.64);leaf.tri(o,mid,B,tone);leaf.tri(B,mid,tip,tone);
  if(show)for(let j=0;j<3;j++){
   const b=phi+j*TAU/3,cs=Math.cos(b),sn=Math.sin(b),h=.66+r()*.23;
   const R=(x,z,y)=>P(x*cs-z*sn,x*sn+z*cs,y);
   bud.quad(o,R(.26,.221,.29),R(.685,0,h),R(.254,-.23,.316),[0xc63357,0xd94476,0xae204c][j]);
   bud.tri(o,R(.09,0,h),R(.046,.052,h*.81),0xffbe8b);
  }
 }
 const N=Math.ceil((end-start)/.138);
 for(let j=0;j<N;j++){
  const u=start+(j+.23+.47*r())*(end-start)/N,d=v-.091-.051*r();
  const h=.448+.169*r()+.086*Math.sin(1.477*u)+.063*Math.sin(3.53*u);
  bouquet(q,p(u,d,-.106),.253+.076*r(),h+.105,9,.68+.33*r());
  bouquet(q,p(u,d,.152),.208+.062*r(),h*.663,6,.81+.41*r());
  const flower=(u<11.92||u>15.63&&Math.sin(u*1.425)>.11)&&r()<.46;
  const weep=r()<.27,dx=.329*(r()-.5);
  let old=p(u,d,-.094);
  for(let t=1;t<=5;t++){
   const k=t/5,point=p(u+dx*k,d-(weep?.298:.101)*k*k,-.094+(h+.115)*Math.sin(k*1.628)-(weep?.647:0)*k*k*k);
   detail.rod('tint',old,point,.0065,0x685b3a,4,.81,false);old=point;
   if(t>1)for(let i=0;i<3;i++)node(point,u*3.78+1.42*t+2.37*i,.057+.053*r(),flower&&t>3&&i===0)
  }
 }
 // Arcing shoots peep above the clipped line. The longest in 210 climbs
 // towards the cap then curls back down against the water.
 function cane(s,t,a,b,d,h,count){
  let old=p(s,d,a);
  for(let j=1;j<=count;j++){
   const u=j/count;
   const point=p(s+(t-s)*(1-(1-u)**1.498),d-.049*Math.sin(PI*u),a+(b-a)*u+4*h*u*(1-u));
   detail.rod('tint',old,point,.0053,0x514733,4,.81,false);old=point;
   if(j>1){
    node(point,j*2.378,.053+.034*r(),false);
    if(j>3)node(point,j*2.378+2.941,.047+.034*r(),false);
   }
  }
 }
 cane(11.934,12.69,.374,.894,v-.086,.389,15);
 cane(12.349,12.882,.363,.653,v-.147,.238,10);
 cane(12.862,13.422,.434,.608,v-.119,.169,11);
 for(let s=14.33;s<end-.42;s+=.98+r()*1.397)
   cane(s,s+(r()>.43?.473:-.384),.38,.439+r()*.248,v-.063,.129+r()*.223,8);
}

// Slender, open crowns and three tied stakes are visible from both ends.
// Generate them locally so the seeded campus tree population stays fixed.
function youngRow(b,p){
 const r=rng(238210),cards=new Soup(),bark=0x756558;
 const stems=[16.12,22.173,27.46,32.56,36.236,42.32,47.48,52.85,58.62,64.57,70.01,75.58,81.31];
 for(const t of stems){
  const h=4.734+r()*1.15,R=1.622+r()*.741;
  const base=V(...p(t,2.056+(r()-.5)*.104,-.043));
  const at=(x,y,z)=>base.clone().add(V(x,y,z)),end=at(.563*(r()-.5),h*.615,.62*(r()-.5));
  const core=at(0,h*.52,0),knee=base.clone().lerp(end,.527),Y=knee.y;
  const piece=(a,d,radius,q=.66)=>b.rod('tint',a.toArray(),d.toArray(),radius,bark,6,q);
  piece(base,knee,.093,.82);piece(knee,end,.076,.66);
  for(let i=0;i<3;i++){
   const a=TAU*i/3+t*.427,c=Math.cos(a),d=Math.sin(a);
   const A=at(c*.759,-.044,d*.759),B=knee.clone().add(V(.082*c,.084,.082*d));
   b.rod('tint',A.toArray(),B.toArray(),.034,0xa59271,6,.82);
  }
  for(let dh of [-.056,.046])b.disk('tint',knee.x,Y+dh,knee.z,.128,.046,.1,0x554131,12);
  for(let i=0;i<12;i++){
   const u=i/11,a=i*2.39996+.478*r()+t*.912,c=Math.cos(a),d=Math.sin(a);
   const reach=R*(.75+.37*r())*(1-.817*u*u);
   const A=knee.clone().lerp(end,.449+.526*u);
   const C=at(c*reach,h*(.684+.218*u+r()*.074),d*reach);
   const B=A.clone().lerp(C,.43).add(V(.133*(r()-.5),.334*r(),.113*(r()-.5)));
   piece(A,B,.041*(1-.51*u));piece(B,C,.023*(1-.44*u),.45);
   for(let j=0;j<6;j++){
    const origin=B.clone().lerp(C,.05+.88*r()),phi=a+2.39996*j+.532*r();
    const l=.419+.45*r();
    const tip=origin.clone().add(V(Math.cos(phi)*l,.236+.437*r(),Math.sin(phi)*l));
    piece(origin,tip,.012,.45);
    for(let k=0;k<6;k++){
     const rad=phi+k*2.399,t=.501+.481*r();
     const start=origin.clone().lerp(tip,.29+.68*r());
     const point=start.clone().add(V(t*Math.cos(rad),(.131+.598*r())*t,t*Math.sin(rad)));
     const tone=col(i%3?0xe7e7a6:0xd4e9aa).multiplyScalar(.879+.456*r());
     crownCard(cards,start,point,t*(.735+.593*r()),PI*(r()-.5),tone,core);
    }
   }
  }
 }
 b.group.add(cards.toMesh(leaves('ash'),true));
}

function border(f,tile){
 const path=D.g.roads.find(t=>t.k==='1464262514');if(!path)return;
 const [A,B]=path.pts.slice(-2),L=Math.hypot(A[0]-B[0],A[1]-B[1]);
 const c=(A[0]-B[0])/L,s=(A[1]-B[1])/L;
 const p=(t,v,h)=>{const x=B[0]+t*c+v*s,z=B[1]+t*s-v*c;return [x,H(x,z)+h,z]};
 const pathSurface=f.face(tile,f.rail);
 for(let j=0;j<124;j++){
  const a=8.49+j*.662,b=a+.662,w=1.098;
  pathSurface.quad(p(a,-w,.012),p(b,-w,.012),p(b,w,.012),p(a,w,.012),0xffffff,b-a,2*w,a,18.35-w);
 }
 const b=new Batch('一号桥 · 岸上幼树');
 const [x,,z]=p(45,3.83,0);
 f.parent.group.add(b.group);landmarkGroup(b.group,x,z,166);
 function hedge(start,end,v,w,h,color){
  clippedRow(b,(t,d,y)=>p(start+t,v+d,y),end-start,w,
   t=>h*(.983+.036*Math.sin(1.646*t)+.026*Math.cos(t*.637)),23821+Math.round(start*20),color)
 }
 hedge(11.66,84.6,2.051,1.251,.411,0xa8b16d);
 youngRow(b,p);
 // Keep the mapped crossing clear. The white metal roof frames are
 // set in the rear planting, inboard of the existing road and pavement.
 for(const [lo,hi,n] of [[18.09,30.23,5],[33.17,38.84,2]]){
  hedge(lo-.31,hi+.37,6.483,1.263,1.252,0x8b9f3f);
  hedge(lo-.63,hi+.66,5.56,.546,.315,0x96b140);
  for(let j=0;j<=n;j++){
   const t=lo+(hi-lo)*j/n;
   const tip=p(t,6.072,3.141),left=p(t,6.072,2.598),right=p(t,7.391,2.538);
   b.rod('tint',p(t,6.072,0),tip,.051,0xe5e6d8,8);
   b.rod('tint',right,tip,.029,0xc4cac0,8);
   b.beam('tint',left,right,.094,.067,0x8eaaa6);
  }
  for(const v of [6.072,7.384])b.beam('tint',p(lo,v,2.55),p(hi,v,2.55),.113,.097,0x789793);
  b.beam('tint',p(lo,6.726,2.557),p(hi,6.726,2.557),.054,1.346,0x819b90);
 }
 b.flush();
}
export function firstBridge(f){
 const tile=openTiles();
 trough(f);
 border(f,tile);
 return tile;
}
