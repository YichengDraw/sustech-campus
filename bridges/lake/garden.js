// Narrow planting troughs and wetland ground-cover. The larger leaves, tiny
// white flowers and coloured bougainvillea bracts are limited to near views.
import {T,D,V,PI,TAU,rng,col,point,standard,landmarkGroup} from '../../src/base.js';
import {Soup,paintTexture} from '../../src/geom.js';
import {crownCard} from '../../src/vegetation.js';
import {mesh,tint} from './kit.js';
const green=[0x568739,0x62862e,0x648733,0x496e2d,0x468439,0x31531c,0x3a6420];
const bracts=[0xd21187,0xc7098c,0xef1891,0xcb0f82,0xc91674,0xe31983,0xd920a5];
const sin=Math.sin,cos=Math.cos;
function polar(p,u,v,h,a){return [p[0]+u*cos(a)+v*sin(a),p[1]+h,p[2]+v*cos(a)-u*sin(a)]}
export function garden(b,center,seed,far=74,baseRange=200){
  const r=rng(seed),mounds=new Soup(),leaves=new Soup(),shoots=new Soup(),petals=new Soup(),heads=new Soup();
  const pick=array=>array[Math.floor(r()*array.length)];
  function leaf(P,radius,a,up,c){
    const width=radius*(.23+.15*r());
    const A=polar(P,radius*.47,-width,up*.6,a),B=polar(P,radius*.49,width,up*.53,a);
    const T=polar(P,radius,0,up,a);
    leaves.tri(P,B,T,c);leaves.tri(P,T,A,tint(c,.91));
  }
  function flower(P,size,bract){
    let a=r()*TAU;
    for(let n=0;n<3;n++){
      const theta=a+TAU*n/3,w=size*(.86+.46*r());
      const v1=polar(P,0,w*.56,0,theta),v2=polar(P,0,-w*.56,0,theta);
      const h=w*(.79+.47*r());
      const A=polar(P,w,w*.45,h,theta),B=polar(P,w,-w*.45,h,theta);
      petals.quad(v1,A,B,v2,tint(bract,.94+r()*.44));
    }
    const t=size*.117;
    leaves.tri(polar(P,t,t,t*4,a),polar(P,t,-t,t*4,a),polar(P,-t,0,t*7,a),0xffe4be);
  }
  function sprig(base,tip,width,shade,core){
    crownCard(shoots,V(...base),V(...tip),width,r()*PI-.5*PI,shade,V(...core));
  }
  function stem(from,to){
    const q=[to[0]+.004,to[1],to[2]-.002];
    leaves.quad(from,[from[0]+.007,from[1],from[2]-.004],q,to,0x43712e);
  }
  // Small dark inner crowns sit behind sprays of individually textured leaves.
  // Reuse the campus ash atlas. The flower plumes are attached to shoots.
  function mound(P,rx,ry,rz,a,base,leafCount=12,bloom=0,bold=false) {
    const n=6,phase=r()+.1;
    const shade=tint(base,.305+r()*.094);
    const apex=polar(P,rx*.056,0,ry*.26,a);
    const K=[],root=polar(P,0,0,-ry*.89,a);
    for(let j=0;j<n;j++){
      const t=phase+j*TAU/n;
      K.push(polar(P,cos(t)*rx*.447,sin(t)*rz*.447,ry*(r()*.17-.36),a));
    }
    for(let j=0;j<n;j++){
      const A=K[j],B=K[(j+1)%n];
      mounds.tri(A,apex,B,tint(shade,.87+r()*.26));
      mounds.tri(A,B,root,tint(shade,.66));
    }
    const N=bold?14:Math.max(9,leafCount);
    for(let j=0;j<N;j++){
      const q=phase+j*2.4,s=j%4===0?.4:r()*.35+.66;
      const height=ry*((j%4===1?.189:1.24)-s*.78+.58*r());
      const tip=polar(P,cos(q)*rx*s,sin(q)*rz*s,height,a);
      const from=polar(P,cos(q)*rx*.087,sin(q)*rz*.093,-ry*(.44+r()*.37),a);
      const c=col(base);
      c.r=.82+c.r*2.0;c.g=.71+c.g*1.423;c.b=.55+c.b*1.04;
      sprig(from,tip,Math.min(.51,(rx+rz)*.58)*(.77+r()*.45),c.multiplyScalar(.72+r()*.49),root);
    }
    if(bloom>0){
      const bx=(r()-.5)*rx,bz=(r()-.5)*rz;
      const u=polar(P,bx,bz,ry*(.86+.33*r()),a);
      stem(P,u);
      sprig(P,polar(u,.075,.035,.022,a),.215,0xdcf4b5,P);
      for(let j=0;j<5;j++){
        const t=polar(u,r()*.116-.058,r()*.114-.057,r()*.061,a);
        stem(u,t);flower(t,.024+r()*.017,bloom);
      }
    }
  }
  function trough(A,B,side,rich=true){
    const dx=B[0]-A[0],dz=B[2]-A[2],len=Math.hypot(dx,dz),a=Math.atan2(-dz,dx);
    const p=(x,v,h)=>{
      let [X,Z]=point(A[0],A[2],a,x,v*side);
      return [X,A[1]+h+(B[1]-A[1])*x/len,Z];
    };
    const edge=rich?.095:.22,n=Math.max(1,Math.round(len/1.53)),pitch=(len-2*edge)/n;
    for(let j=0;j<n;j++){
      const x=edge+(j+.5)*pitch;
      const c=tint(0x86462f,.75+r()*.46);
      b.box('tint',...p(x,.278,.77),pitch-.045,.434,.30,a,c);
      b.box('tint',...p(x,.278,.967),pitch-.017,.042,.343,a,0x994d30);
      b.box('white',...p(x,.278,.995),pitch-.087,.019,.27,a,0x413220,false,false);
      for(let k of [-1,1]){
        let z=x+pitch*k*.3;
        b.box('steel',...p(z,.24,.538),.044,.042,.403,a,0x8d8a7d);
        b.box('steel',...p(z,.452,.723),.044,.415,.026,a,0x8d8a7d);
        b.box('steel',...p(z,.103,.741),.044,.42,.026,a,0x8d8a7d);
      }
      const count=Math.ceil(pitch/(rich?.185:.23));
      let bloom=rich?pick(bracts):pick([0xd94033,0xd42039,0xf26246,0xb61f57]);
      const burst=rich?.843:.152;
      const top=rich?.134+r()*.178:.115+r()*.105;
      for(let t=0;t<count;t++){
        if(r()<.27)bloom=pick(bracts);
        const pos=p(x+pitch*((t+.5)/count-.5),.277+(r()-.5)*.231,1.045+r()*.104);
        mound(pos,.166+r()*.083,top+r()*.12,.16+r()*.14,a,pick(green),rich?16:11,r()<burst?bloom:0);
        if(rich){
          // Long, irregular inflorescences rise above the handrail.
          // The outer shoots hang towards the water, like the survey.
          for(let u=0,N=r()<.643?1+Math.floor(r()*3):0;u<N;u++){
            const ex=polar(pos,r()*.278-.132,side*(r()*.435-.217),top+.178*r(),a);
            const branch=polar(pos,(r()-.5)*.108,side*.033,top*.59,a);
            stem(pos,branch);stem(branch,ex);
            for(let j=0;j<6;j++){
               const t=.35+.123*j,P=ex.map((v,i)=>v*t+branch[i]*(1-t));
               const F=polar(P,(r()-.5)*.12,side*(r()-.5)*.12,r()*.041,a);
               stem(P,F);flower(F,.027+r()*.019,bloom);
               leaf(P,.045+.04*r(),a+2.39*j,.026,pick(green))
            }
          }
        }
        if(r()<(rich?.636:.22)){
          const front=r()<.41,inner=front?.073:.505;
          const Q=p(x+pitch*((t+.4)/count-.5),inner,1.097+r()*.15);
          const end=polar(Q,.07*r(),side*(front?-.103:.147),-.13-r()*.22,a);
          stem(pos,Q);stem(Q,end);
          sprig(Q,end,.141,0xcfe5a9,Q);
          for(let k=1;k<=3;k++){
            const point=Q.map((v,i)=>v+(end[i]-v)*k/3);
            leaf(point,.031+r()*.027,a+(k%2)*Math.PI,-.02-.056*r(),pick(green));
          }
          if(r()<burst)flower(end,.034,bloom);
        }
      }
    }
  }
  // The tall water-edge foliage behind the two bins (node 543) and
  // immediately upstream of the Lixin bridge plate (node 601).
  function reeds(P,rx,rz,height,count,colour=0x6e853e){
    const phase=r()*PI;
    for(let i=0;i<count;i++){
      const t=2.4*i+phase,q=Math.sqrt((i+.5)/count),a=t+r()*.51;
      const root=polar(P,rx*q*cos(t),rz*q*sin(t),-.04,0);
      const h=height*(1-q*q*.463)*(.839+r()*.328),lean=(.045+q*.13)*h;
      const stem=t=>polar(root,lean*t*t,0,h*t,a);
      const tip=stem(1),cut=t=>polar(stem(t),0,.024-t*.011,0,a);
      const shade=tint(colour,.71+r()*.74);
      leaves.quad(root,cut(0),cut(.51),stem(.51),tint(shade,.539));
      leaves.quad(stem(.51),cut(.51),cut(1),tip,shade);
      for(let j=0;j<8;j++){
        const base=stem(.185+j*.096+r()*.079),ang=a+2.654*j;
        const c=tint(shade,.659+.061*j+r()*.42);
        const len=(.61+r()*.323)*(.91-.29*j/8);
        const w=.023+r()*.021,turn=(r()-.5)*.34;
        const ext=.8+r()*.54,bend=1.07+r()*.55;
        const pt=(t,side)=>polar(base,len*t,(.25+Math.sin(t*3))*side*w+turn*t*t,len*(ext*t-bend*t*t),ang);
        let A=base,B=base;
        for(let k=1;k<4;k++){
          let J=pt(k*.25,-1),K=pt(k*.25,1);
          if(k===1)leaves.tri(A,J,K,tint(c,.77));
          else leaves.quad(A,J,K,B,k===2?c:tint(c,1.19));
          A=J;B=K;
        }
        leaves.tri(A,pt(1,0),B,tint(c,1.26));
      }
      if(q<.56||r()<.23){
        const H=polar(tip,.09+r()*.124,0,.34+r()*.357,a);
        const c=tint(0xdfbd84,.774+r()*.48);
        for(let turn of [0,PI*.5]){
          const w=.067+r()*.048;
          heads.quad(polar(tip,0,-w,-.056,a+turn),polar(tip,0,w,-.056,a+turn),
                     polar(H,0,w,0,a+turn),polar(H,0,-w,0,a+turn),c);
        }
      }
    }
    mound([P[0],P[1]+.27,P[2]],rx,.477,rz,0,tint(colour,.749),14,0,true);
  }
  function finish(){
    const mat=standard('lake-garden',0xffffff,.912,.008,{vertexColors:true,side:T.DoubleSide});
    // The low hull only stands in for fine branches beyond the close view.
    const range=Math.min(145,far+44);
    const base=mesh(b,mounds,mat,'沿岸灌木与簕杜鹃',true);
    if(base)landmarkGroup(base,...center,baseRange,range-17);
    const card=standard('lake-sprigs',0xffffff,.91,0,{map:D.tex.ash,alphaTest:.33,side:T.DoubleSide,vertexColors:true});
    mesh(b,shoots,card,'沿岸枝叶',true,range,center);
    mesh(b,leaves,mat,'枝条与花芯',false,far,center);
    if(heads.i.length){
      const map=paintTexture('lake-plume',128,288,(c,w,h)=>{
        const rand=rng(5431);
        c.strokeStyle='#e2d1a3';c.lineWidth=4;c.beginPath();
        c.moveTo(64,h);c.lineTo(65,44);c.stroke();
        for(let j=0;j<124;j++){
          const y=263-rand()*198,f=rand()-.5;
          c.strokeStyle=j%4?'#f9eed8':'#bb9259';c.lineWidth=1+rand()*2;
          c.beginPath();c.moveTo(64,y);
          c.quadraticCurveTo(64+f*51,y-15,64+f*(45+rand()*81),y-8-rand()*68);c.stroke();
        }
      });
      const plume=standard('lake-plume',0xffffff,.91,0,{map,alphaTest:.318,side:T.DoubleSide,vertexColors:true});
      mesh(b,heads,plume,'桥岸芦穗',false,far,center);
    }
    if(petals.i.length){
      const map=paintTexture('lake-bract',128,128,(c,w,h)=>{
        const grad=c.createLinearGradient(0,0,w,h*.34);
        grad.addColorStop(0,'#a9a1a0');grad.addColorStop(.48,'#faf6f3');grad.addColorStop(1,'#fff');
        c.fillStyle=grad;c.beginPath();c.moveTo(0,67);
        c.bezierCurveTo(32,57,80,-28,124,18);
        c.bezierCurveTo(121,69,92,114,71,114);
        c.quadraticCurveTo(36,125,0,67);c.fill();
        c.strokeStyle='rgba(255,248,224,.57)';c.lineWidth=1.48;c.beginPath();
        c.moveTo(5,67);c.quadraticCurveTo(68,60,121,19);c.stroke();
      });
      const blossom=standard('lake-flower',0xffffff,.82,.012,{map,alphaTest:.32,side:T.DoubleSide,vertexColors:true});
      blossom.onBeforeCompile=s=>{
        s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*.216;');
      };
      mesh(b,petals,blossom,'簕杜鹃花苞',false,Math.min(112,far+23),center);
    }
  }
  return {mound,trough,reeds,finish};
}
