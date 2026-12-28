import * as T from 'three';
import {D} from '../../src/base.js';
import {TAU,seedRand} from '../../center/kit.js';

// The two small pruned trees on the edge of the canteen lawn have bare
// trunks to shoulder height and horizontal, spreading crowns. Each fork
// tapers into real limbs and separates the sprays as you pass under them.
export function prunedTree(f,x,z,ground,canopy,w,depth,seed){
 const {k}=f,random=seedRand(seed);
 k.mm.forkBark??=new T.MeshLambertMaterial({map:D.tex.bark||null,side:T.DoubleSide,color:0xc7baad});
 if(!k.mm.forkLeaves){
  const m=k.mm.forkLeaves=new T.MeshLambertMaterial({map:D.tex.oak??D.tex.ash??null,side:T.DoubleSide,alphaTest:.466,color:0xe6e8bd});
  m.color.setRGB(1.31,1.284,1.346);
  m.onBeforeCompile=s=>{
   s.uniforms.forkNight=k.night;
   s.fragmentShader='uniform float forkNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight+=diffuseColor.rgb*(.19-.157*forkNight);\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>'gardens-fork-leaf';
  k.mm.forkBark.color.setRGB(1.06,1.262,1.402);
 }
 const pt=(a,b,c)=>new T.Vector3(...f.pt(x+a,ground+b,z+c));
 const up=new T.Vector3(0,1,0),axis=new T.Vector3(0,0,1);
 const face=(a,b,c,d,col,material,uv)=>{
  k.face([a,b,c,d].map(v=>v.toArray()),col,material,uv,true);
 };
 function taper(a,b,r,R,n=6){
  const dir=b.clone().sub(a).normalize();
  const u=new T.Vector3().crossVectors(dir,Math.abs(dir.y)>.94?axis:up).normalize();
  const v=new T.Vector3().crossVectors(dir,u),length=a.distanceTo(b);
  let p,q;
  for(let j=0;j<=n;j++){
   const t=j/n*TAU,radial=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t));
   const P=a.clone().addScaledVector(radial,r),Q=b.clone().addScaledVector(radial,R);
   if(j){
    const U=(j-1)/n,V=j/n;
    face(p,P,Q,q,0xe1decf,'forkBark',[[U,0],[V,0],[V,length*.63],[U,length*.63]]);
   }
   p=P;q=Q;
  }
 }
 const crown=pt(-.028,canopy,.034);
 const trunk=pt(0,-.082,0),a=pt(.067,.486*canopy,-.032),b=pt(-.037,.817*canopy,.042);
 taper(trunk,a,.116,.089,10);taper(a,b,.089,.075,10);taper(b,crown,.075,.062,9);
 k.solidBox(f.p(x,z),ground+canopy*.5,.193,canopy,.186,f.a);
 for(let i=0;i<4;i++){
  const a=i*TAU/4+.071;
  taper(pt(.017,.287,-.017),pt(.247*Math.cos(a),-.011,.224*Math.sin(a)),.054,.029);
 }
 for(let i=0;i<12;i++){
  const angle=i*2.399+.37*random(),u=i/11;
  const h=canopy+.276+u**1.36*depth+.178*random(),r=w*(1-.668*u*u)*(.669+.391*random());
  const base=b.clone().lerp(crown,Math.min(1,.061+u*.92));
  const bend=pt(.451*r*Math.cos(angle+.19),h*.567+(base.y-ground)*.433,.488*r*Math.sin(angle+.133));
  const end=pt(r*Math.cos(angle),h,r*Math.sin(angle));
  taper(base,bend,.037,.023);taper(bend,end,.024,.009,5);
  for(let j=0;j<6;j++){
   const t=j/6,theta=angle+(.61+random()*.644)*(j%2?1:-1);
   const step=bend.clone().lerp(end,t),run=.116+.139*random();
   const tip=step.clone().add(new T.Vector3(run*Math.cos(theta),.086+.128*random(),run*Math.sin(theta)));
   taper(step,tip,.01,.003,4);
   const size=.392+.254*random();
   for(let n=0;n<4;n++){
    const v=angle+n*2.399+random(),dx=Math.cos(v),dz=Math.sin(v),spread=.383+.633*random();
    const dir=new T.Vector3(dx*spread,.128+.711*random(),dz*spread).normalize();
    const P=step.clone().lerp(tip,.824*random()),Q=P.clone().addScaledVector(dir,size);
    const span=new T.Vector3(-dz,0,dx).applyAxisAngle(dir,(random()-.5)*2.479).multiplyScalar(.531*size);
    const tint=new T.Color(n===2?0xd8ddbc:0xc7cbc6).multiplyScalar(.792+.685*u+.396*random());
    face(P.clone().sub(span),P.clone().add(span),Q.clone().add(span),Q.clone().sub(span),tint,'forkLeaves',[[0,0],[1,0],[1,1],[0,1]]);
   }
  }
 }
}
