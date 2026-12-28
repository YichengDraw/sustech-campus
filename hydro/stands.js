// West approach, April 2022 street panoramas 912–916. The deck on the
// track side remains at the same height. A separate retaining shell turns
// down towards the road; its two stair cuts are also in the terrain mesh.
import {H,D} from '../src/base.js';
import {at,PI,shift,p3,seedRand,distance,yaw,mix} from '../center/kit.js';
import {westWallIvy} from '../src/ivy.js';
import {plantedSlope,streetHedge,southStairs} from './terrace.js';
export function sunkenRoad(){return !!D.surface&&H(264.83,-477.23)<36.4}
const iron=0x828b8e,white=0xbfc0b8;
const lips=[[-15.30,-9.34],[33.63,39.26]];
const low=(f,x,z)=>H(...f.p(x,z))-f.k.ground;
export function passage(f,xBack,outline,grade){
 const {k}=f;
 for(const [z,Z]of [[-51.17,-15.30],[-9.34,33.63],[39.26,41.41]]){
  k.slab(z>38?f.rect(-3.741,z,0,Z):f.q(outline(z,Z)),grade,.158,0x939294,'slabs',[],{cast:false});
 }
 for(let i=0;i<lips.length;i++){
  const [z,Z]=lips[i],m=(z+Z)*.5,width=Z-z;
  const western=i?-11.54:-11.64,landing=-2.972;
  const y0=low(f,western,m)+.009;
  f.block(landing,z,0,Z,grade-.322,grade,0xa9a4a1,'slabs',true);
  f.stairs(western,m,landing,m,width-.264,y0,grade,{count:i?30:32,stone:0xb4b5ae,side:0x999891,handrails:true});
  for(const [v,d] of [[z,-1],[Z,1]]){
    const X=xBack(v);
    // The section at the street side masks the steep earth face without
    // closing either entrance. Leave headroom into the 1.93 m landings.
    f.wall(western,v,.005,v,y0-.251,.098,.117,0x9c9f9b);
    if(western<X)f.wall(western,v,X,v,.096,3.229,.174,0x90959a);
    const a=western,b=landing,x=(a+b)/2,z0=v-d*.185;
    for(let j=0;j<9;j++){
      let t=(j+.4)/9,h=mix(y0,grade,t),u=mix(a,b,t);
      f.ctr(u,h+.084,z0,.056,.196,.029,0xefde9a,'lamp')
    }
    f.beam(a,y0+.887,z0,b,grade+.887,z0,.025,0x6f7270,'alum','round');
  }
  // Double guardrail above the stone stair cheeks.
  const front=western-.07,rear=Math.max(xBack(z),xBack(Z))+.07;
  if(front<rear){
   f.block(front,z,rear,Z,2.895,3.342,0xc1c2bc,'stone',true);
   if(i){
     // The screen runs across the two floors above the opening.
     // Its underside is 2.52 m above the public entry step.
     const x=front-.041,base=y0+2.524;
     f.wall(x,z,x,Z,base,3.813,.191,0x647479,'stone',true,true);
     for(let h of [base,.417,3.713]){
       f.wall(x-.062,z,x-.062,Z,h,h+.142,.43,0xc1c5c2,'stone',true,false);
       if(h>2)continue;
       f.wall(x-.099,z+.123,x-.099,Z-.1,h+.25,h+2.084,.049,0x405360,'mirror',false,false)
     }
     for(let n=0;n<27;n++){
       if(n%10===8)continue;
       const t=z+.121+.204*n;
       f.ctr(x-.249,(base+3.736)*.5,t,.175,3.736-base,.045,0xb6b7b4,'stone',0,true);
     }
     for(let h of [z+.179,z+.775])f.ctr(x-.14,(y0+base)*.5,h,.24,base-y0,.056,0x858687,'stone',0,true);
   }
   f.wall(front,z,front,Z,3.336,3.422,.113,0xc6c9c8);
   f.rail(front,z,front,Z,3.35,.911);
   for(let v of [z+.427,Z-.427])f.ctr((front+rear)/2,2.862,v,rear-front,.031,.079,0xdfdbce,'lamp');
  }
  for(let j=0;j<=2;j++)f.beam(western+.431,y0-.017+j*.053,z+.186,western+.431,y0-.017+j*.053,Z-.186,.015,0x686764);
 }
}

function westWing(f,xBack,v,V,top,shade,rand){
 const {k}=f;
 const pieces=[v,...[-39.48,-28.40,-20.90,-7.190,.0,6.663,12.846,18.514,24.786,31.48].filter(z=>z>v+.21&&z<V-.21),V];
 const point=(z,off=0)=>f.p(xBack(z)-1.716-off,z);
 for(let i=1;i<pieces.length;i++){
  const l=pieces[i-1],r=pieces[i],A=point(l),B=point(r),L=distance(A,B),rot=yaw(A,B);
  const b=Math.min(H(...A),H(...B))-k.ground-.139;
  const foot=.154+Math.max(H(...A),H(...B))-k.ground;
  const upper=Math.min(top+.137,4.83);
  const span=upper-foot,story=span/3;
  const mid=(l+r)/2;
  k.wall(A,B,b,upper-b,.184,shade,'stone',true,true);
  const slab=[A,B,f.p(xBack(r)+.09,r),f.p(xBack(l)+.09,l)];
  k.slab(slab,top-.048,.32,0xb8bcc0,'stone',[],{cast:true});
  for(let z of [l,r])f.wall(xBack(z)+.07,z,xBack(z)-1.736,z,b,top-.033,.093,0x7e8889,'stone',true);
  const bays=Math.max(1,Math.round(L/2.926));
  for(let j=0;j<3;j++){
    const height=j*story+foot;
    k.wall(A,B,height+.009,.104,.414,0xb3b4b3,'alum',true,false,.112);
    if(j<2)k.wall(A,B,height+story-.058,.068,.411,0x414c52,'alum',true,false,.092);
    for(let n=0;n<bays;n++){
      const P=t=>at(A,B,(n+t)/bays);
      const gap=j===0&&Math.sin((n+1)*112.51+mid)>.116;
      const lintel=height+story*.762,sill=height+(gap?.157:.937);
      const wall=P(.137);
      k.wall(P(.14),P(.91),sill,lintel-sill,.045,gap?0x314047:0x43545d,'mirror',false,false,.103);
      for(let q of [.14,.526,.912]){
        const t=at(A,B,(n+q)/bays,.142);
        k.box(t,(sill+lintel)*.5,.042,lintel-sill,.044,0x858f96,'alum',rot);
      }
      for(let t of [sill,lintel])k.wall(P(.126),P(.92),t-.016,.025,.093,0x737e84,'alum',false,false,.116);
      if(j===1&&rand()<.157){
        const u=at(A,B,(n+.624)/bays,.351);
        k.box(u,sill+.272,.78,.553,.362,0xe1e0d6,'alum',rot,true);
        k.box(at(A,B,(n+.694)/bays,.546),sill+.286,.395,.385,.014,0x626567,'alum',rot);
      }
    }
    const count=Math.round(L/.203);
    for(let j0=0;j0<count;j0++){
      const u=(j0+.5)/count;
      if((j0%14>7&&j===2)||(j0%19>12&&j===0))continue;
      const color=[0x9fa3a0,0x82898b,0xa8a9a5,0xb2b2ae][(j0+2*j)%4];
      k.box(at(A,B,u,.263),height+story*.504,.068,story-.124,.226,color,'stone',rot,true);
    }
  }
  k.wall(A,B,upper-.041,.139,.599,0xd2d2cd,'alum',true,false,.163);
  if(v<-17)westWallIvy(k,A,B,foot,upper,mid);
 }
}
function portico(f,xBack,r){
 const {k}=f;
 const v=39.276,V=52.813,X=-10.161,x=-.327,roof=3.342;
 const base=-5.294;
 f.block(X,v,-4.081,V,roof-.466,roof,0x959c9c,'stone',true);
 f.wall(X,v,X,V,roof-1.422,roof,.238,0xb7b8b4,'stone',true,false);
 f.wall(X,V,x,V,roof-1.422,roof,.243,0xb7b8b4,'stone',true,false);
 f.rail(X,v,X,V,roof,.518);
 f.rail(X,V,-4.376,V,roof,.512);
 f.block(-3.975,v,x,V,base,.215,0x61695e,'stone',true);
 f.block(-4.669,v,-3.953,v+2.176,base,2.65,0x68706d,'stone',true);
 f.block(-3.953,v,x,V,2.126,2.806,0x494e47,'stone',true);
 for(let i=0;i<88;i++)f.ctr(-3.924,1.152,v+.22+i*.15,.151,1.962,.042,0x778579,'alum',0,false);
 for(let y of [.209,2.121])f.ctr(-3.925,y,(v+V)*.5,.193,.076,V-v-.162,0x798379,'alum',0,false);
 for(let j=0;j<4;j++)f.ctr(-3.981,2.213+j*.185,(v+V)*.5,.076,.066,V-v-.436,0x91928b,'stone',0,true);
 f.block(X,v,-3.901,v+.329,base,roof-.436,0x787e7b,'stone',true);
 f.ctr(X-.021,roof-.03,(v+V)*.5,.237,.096,V-v+.099,0xc6c6bb,'stone',0,true);
 f.block(-8.711,v,-3.84,V,base-.13,base+.469,0x686e6c,'stone',false);
 for(let j=0;j<10;j++){
  const x0=-9.621+j*.937;
  f.ctr(x0,roof-1.116,(v+V)*.5,.287,.773,V-v-.107,0x909696,'stone',0,true);
 }
 for(let t of [44.29,52.227]){
   f.block(-9.516,t-.196,-9.004,t+.196,base,2.486,0xd0d2c9,'stone',true);
   f.block(-9.073,t-.168,-7.218,t+.168,base,2.486,0x878e8c,'stone',true);
   f.block(-9.534,t-.174,-1.145,t+.174,1.949,2.863,0x959a98,'stone',true,false);
 }
 // The sign occupies a south-west chamfer. Set each Chinese letter
 // on a separate baseline and run the English line vertically below.
 f.wall(-9.315,52.436,-3.915,52.436,base,-2.181,.261,0xa6987f,'stone',true);
 f.wall(-3.993,52.436,-.131,52.436,base,.471,.226,0x8c948d,'stone',true);
 f.block(-8.895,51.654,-3.93,52.668,base-.165,-2.78,0xa39b84,'stone',true);
 for(let n=0;n<21;n++)f.ctr(-8.76+n*.241,-1.976,51.639,.037,1.63,.096,0x949998,'stone',0,true);
 const A=f.p(-11.889,39.177),B=f.p(-10.827,39.821);
 const side=(t,d)=>at(A,B,t,d);
 const dark=0x75807b;
 f.block(-11.452,v,-1.145,v+.351,base,3.822,dark,'stone',true);
 f.wall(-9.422,39.647,-8.74,39.647,.613,.962,.047,0x292d2b,'rubber',false,false);
 k.wall(A,B,base,9.203,.241,dark,'stone',true,true);
 f.wall(-11.604,39.219,-11.559,38.884,base,3.872,.137,dark,'stone',true);
 for(let j=0;j<5;j++){
  const y=3.095-j*.699;
  k.sign(side(.08,.145),side(.92,.145),y-.034,.822,'松禾体育场'[j],'#0e1617','',51);
  k.sign(side(.085,.178),side(.925,.178),y,.82,'松禾体育场'[j],'#9fa39f','',51);
 }
 const letter=k.atlas.label('GPCP STADIUM','#959d9b','',46);
 if(letter){
  const a=side(.289,.164),b=side(.732,.164);
  k.face([p3(a,-.313),p3(a,-4.393),p3(b,-4.393),p3(b,-.313)],0xffffff,'sign',letter);
 }
 plantedSlope(f);
}
export function westernFace(f,xBack){
 const r=seedRand(94491);
 const bays=[[-51.17,-39.48,2.989],[-39.48,-28.4,3.342],[-28.4,-17.45,3.695],[-7.19,5.6,5.107],[5.6,18.49,5.46],[18.49,31.48,5.107]];
 for(let [a,b,top]of bays)westWing(f,xBack,a,b,top,0x868e8f,r);
 for(let [a,b,top]of [[-17.45,-15.30,3.343],[-9.34,-7.19,3.342],[31.48,33.63,3.633]]){
    // Enclose the backs of the side stairs, from street foot to track slab.
    const x=xBack(a)-1.717,X=xBack(b)-1.717;
    const base=Math.min(low(f,x,a),low(f,X,b))-.189;
    f.wall(x,a,X,b,base,top,.183,0x909b9b,'stone',true);
    for(const [u,v]of [[x,a],[X,b]])f.wall(-11.601,v,u,v,base,top,.143,0x89908d,'stone',true);
    for(let i=0;i<11;i++){
      const h=(i+.5)/11;
      f.ctr(mix(x,X,h)-.181,(top+base)/2,mix(a,b,h),.304,top-base,.048,0xa8b0b2,'stone',0,true)
    }
 }
 portico(f,xBack,r);southStairs(f);streetHedge(f)
}

