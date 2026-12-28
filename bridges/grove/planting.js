import {D,T,H,V,PI,TAU,standard,col,signal as U} from '../../src/base.js';

import {crownCard,leaves as branchMaterial} from '../../src/vegetation.js';
function leaves(){
 const m=standard('groveLeaves',0xffffff,.81,.015,{side:T.DoubleSide,vertexColors:true});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{foliageTime:U.time,foliageWind:U.wind,groveRain:U.wet});
  s.vertexShader='uniform float foliageTime,foliageWind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float advect=position.x*.918+position.z*.85+sin(position.y*12.+position.x*3.1);
    float gust=foliageWind*(.0051*sin(advect+foliageTime*1.36)+.0026*sin(3.03*advect+foliageTime*2.11));
    transformed.x+=gust; transformed.y+=gust*.61; transformed.z+=gust*.55;
  `);
  s.fragmentShader='uniform float groveRain;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.31,groveRain);')
    .replace('#include <opaque_fragment>',`
     outgoingLight+=diffuseColor.rgb*(.175+max(0.,normal.y)*.077)*(1.-.67*groveRain);
     #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=> 'GroveLeaves1';
 return m
}
export function bouquet(k,o,width,height,n=9,dark=1){
 const {q,sprigs}=k,root=V(...o);
 const core=root.clone().add(V(0,-.12,0));
 for(let j=0;j<n;j++){
   const a=j*2.4+.294*q(),r=.17+.65*Math.sqrt(q()),dir=V(Math.cos(a),0,Math.sin(a));
   const base=root.clone().addScaledVector(dir,.153*width*r);
   const tip=root.clone().addScaledVector(dir,width*r*(.81+.59*q()));
   tip.y+=height*(1.13-.617*r)*(.724+.652*q());
   let hue=col(j%2?0xb9d993:0xcbd686).multiplyScalar(dark*(.792+.626*q()));
   crownCard(sprigs,base,tip,width*(.604+.628*q()),(q()-.5)*PI,hue,core)
 }
}
export function planting(){
 const sprig=D.mats.groveSprig??=branchMaterial('ash');
 if(D.mats.groveLeaves)return {sprig,leaf:D.mats.groveLeaves,bud:D.mats.groveBloom};
 return {sprig,leaf:leaves(),bud:standard('groveBloom',0xffffff,.72,0,{vertexColors:true,side:T.DoubleSide})}
}

// Leaves fold about a raised central vein. The tips turn away from the light.
// Face colours vary between the shaded underside and the growing points.
function blade(k,o,a,l,w,rise,droop,light,shade){
 const cs=Math.cos(a),sn=Math.sin(a),s=k.leaf;
 const x=o[0],y=o[1],z=o[2],Q=(u,h,v)=>[x+cs*u-sn*v,y+h,z+sn*u+cs*v];
 let tip=Q(l,rise-droop,0),A=Q(l*.38,rise*.49,-w),B=Q(l*.4,rise*.51,w),fold=Q(l*.48,rise*.62+.13*w,0);
 s.tri(o,A,fold,shade);s.tri(A,tip,fold,light);s.tri(o,fold,B,shade);s.tri(B,fold,tip,light)
}
function floret(k,C,a,scale=1,soft=false) {
 // Five pointed sepals wrap a protruding corolla. No photograph is sampled.
 const {bud,q}=k,cs=Math.cos(a),sn=Math.sin(a),R=scale*(.016+.009*q());
 const open=q(),base=soft?0x8c86d5:0x9e1142,petal=soft?(open<.54?0x99a7fa:0xd5cafa):(open<.53?0xff3c1f:0xf31320);
 const p=(x,h,u)=>[C[0]+R*(x*cs-u*sn),C[1]+R*h,C[2]+R*(x*sn+u*cs)];
 const center=p(0,.41,0),mouth=p(.64,1.11,0);
 for(let i=0;i<5;i++){
  let t=TAU*i/5,ct=Math.cos(t),st=Math.sin(t);
  if(!soft)bud.tri(center,p(.51*ct,.63,.51*st),p(.848*Math.cos(t+.565),.965,.848*Math.sin(t+.565)),base);
  if(open>.18||soft){
   let L=soft?.89:.72;
   bud.tri(mouth,p(.64+L*ct,1.47-.45*ct,L*st),p(.64+L*Math.cos(t+1.17),1.47-.45*Math.cos(t+1.17),L*Math.sin(t+1.17)),petal)
  }
 }
 bud.tri(p(.55,1.12,-.08),p(.69,1.13,.07),p(.74,1.81,.104),soft?0xfffae0:0xfdb2ae)
}
const greens=[0x8cb44b,0x688b39,0x9fbe54,0xb6c952,0x71883a,0x87a346];
const hedge=[0x789340,0x567b33,0x536f2e,0x809636,0x5e7935,0x506229];
export function tuft(k,x,y,z,dx,dz,h=0.3,flowers=false){
 const {q}=k,n=6+Math.ceil((dx+dz)*9.5);
 for(let i=0;i<n;i++){
   let a=i*2.399963,r=Math.sqrt(q()),u=dx*Math.cos(a)*r,v=dz*Math.sin(a)*r;
   let l=.067+q()*.055,b=.524+.366*q();
   const light=col(hedge[Math.floor(hedge.length*q())]).multiplyScalar(b+.47*(1-r));
   const shade=light.clone().multiplyScalar(.46);
   const o=[x+u,y+h*(1-.47*r*r)*(.63+.42*q()),z+v];
   k.leaf.tri([x+u*.51,y-.018,z+v*.51],[o[0]-.004,o[1],o[2]-.003],[o[0]+.004,o[1],o[2]+.003],0x68723d);
   blade(k,o,a+.39*(q()-.5),l,l*.337,l*(.261+.7*q()),l*.22,light,shade);
   blade(k,o,a+1.86,l*.974,l*.37,l*.615,l*.284,light,shade);
   if(flowers&&i%5===2)floret(k,[o[0],o[1]+.048,o[2]],a,1.1+q()*.528,true)
 }
}

// The 2021 survey shows long trailing shoots, while the 2022 survey shows
// recently pruned troughs. Use a mixed, partially flowering state.
export function creepers(k,a,c,v,side,florid=true){
 const {q,p,trim}=k;
 let n=Math.ceil((c-a)/.207),f=TAU*q();
 for(let j=0;j<n;j++){
   let u=a+(j+.4+q()*.25)*(c-a)/n;
   let rise=.146+.102*q()+.055*Math.sin(1.54*u+f),width=.103+.101*q();
   let p0=p(u,v,1.078);
   let dist=.173*q();
   // Chord-like shoots droop on the water side, away from the walking path.
   let down=q()<.22,L=down?.19+.31*q():rise*.894;
   let prev=p0;
   const angle=-k.angle(u)+side*PI*.5;
   for(let i=0;i<4;i++){
     let t=(i+1)*.25,run=down?.228*Math.sqrt(t):width*.47*t;
     let O=p(u+dist*Math.sin(1.03*t),v+side*run,1.048+rise*Math.sin(t*1.45)-(down?(L+rise)*t*t:0));
     if(j%2===1||down)trim.rod('tint',prev,O,.0046,0x697039,4,.82,false);
     let base=col(greens[Math.floor(greens.length*q())]).multiplyScalar(.59+.43*t+.19*q());
     let shade=base.clone().multiplyScalar(.49);
     for(let e of [-1,1]){
      let l=.075+.078*q(),a=angle+e*(.57+1.51*q())+(i%2)*.873;
      blade(k,O,a,l,l*(.32+.094*q()),l*.66*(q()+.23),l*(down?.78:.355),base,shade);
     }
     prev=O
   }
   // Several flower heads on the same inflorescence; otherwise just leaves.
   if(florid&&q()<.318){
     const r=.046+.024*q();
     for(let m=0;m<5;m++){
       let beta=m*2.4,reach=r*Math.sqrt(m/5);
       let C=[prev[0]+reach*Math.cos(beta),prev[1]+.062+.082*q(),prev[2]+reach*Math.sin(beta)];
       k.leaf.tri(prev,[C[0]-.002,C[1]+.017,C[2]-.001],[C[0]+.002,C[1]+.018,C[2]+.002],0x576b3d);
       floret(k,C,angle+beta,.96+q()*.865)
     }
   }
   bouquet(k,p(u-.053,v+side*.037,1.066),.225,.126+rise*.67,7,.947);
   if(j%4===1)bouquet(k,p(u+.082,v,1.061),.309,.235+rise*.63,5,1.08);
 }
}

export function shoreFlowers(k,x,z,r,h,color=0xd54747,count=7){
 const y=H(x,z),{q,trim}=k;
 for(let j=0;j<count;j++){
  let a=j*2.4,width=r*(.27+.24*q()),dist=r*(.35+.29*q());
  let X=x+Math.cos(a)*dist,Z=z+Math.sin(a)*dist,Y=y+h*(.66+.36*q());
  bouquet(k,[X,Y-h*.247,Z],width*1.28,h*.63,32,.951);
  bouquet(k,[X,Y-.116*h,Z],width*1.39,h*.48,24,1.18);
  trim.rod('tint',[x,y-.02,z],[X,Y,Z],.017,0x745743,5,.411,false);
  tuft(k,X,Y,Z,width*.83,width*.84,h*.264,false);
  for(let m=0;m<7;m++){
    let ang=a+2.39996*m,outer=width*(.785+.72*q()),C=[X+outer*Math.cos(ang),Y+h*(.214+.247*q()),Z+outer*Math.sin(ang)];
    let p=[X,Y,Z];
    trim.rod('tint',p,C,.0046,0x53732f,4,.52,false);
    bouquet(k,[C[0],C[1]-.128,C[2]],.178,.171,4,.9);
    for(let i=0;i<5;i++){
     let A=i*TAU/5,B=A+1.073,L=.052+q()*.047;
     k.bud.tri(C,[C[0]+L*Math.cos(A),C[1]+.033,C[2]+L*Math.sin(A)],[C[0]+L*Math.cos(B),C[1]+.062,C[2]+L*Math.sin(B)],color)
    }
  }
 }
}
