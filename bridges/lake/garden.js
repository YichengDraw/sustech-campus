// Narrow planting troughs and wetland ground-cover. The larger leaves, tiny
// white flowers and coloured bougainvillea bracts are limited to near views.
import {T,D,V,PI,TAU,rng,col,point,standard,landmarkGroup} from '../../src/base.js';
import {Soup,paintTexture} from '../../src/geom.js';
import {crownCard} from '../../src/vegetation.js';
import {finishPlant,patch,windMaterial,blade} from './bankLeaf.js';
import {troughVines} from './bougainvillea.js';
import {mesh,tint} from './kit.js';
const sin=Math.sin,cos=Math.cos;
function polar(p,u,v,h,a){return [p[0]+u*cos(a)+v*sin(a),p[1]+h,p[2]+v*cos(a)-u*sin(a)]}
export function garden(b,center,seed,far=74,baseRange=200){
  const r=rng(seed),mounds=new Soup(),leaves=new Soup(),shoots=new Soup(),petals=new Soup(),heads=new Soup();
  const island=new Soup();
  const vines=troughVines(b,center,seed,far);
  function flower(P,size,bract){
    let a=r()*TAU;
    for(let n=0;n<3;n++){
      const theta=a+TAU*n/3,w=size*(1.078+.327*r());
      blade(petals,P,w,.692*w,theta,.382+.75*r(),.451-.938*r(),12+Math.floor(4*r()),tint(bract,.862+.293*r()));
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
    if(seed===118561&&P[1]>34.41&&P[0]<-106){
      // The two young trees are open between the ties and lateral branches.
      // The low clipped bushes on their islands remain a continuous mass.
      rx*=.723;ry*=.418;rz*=.683;
      for(let j=0;j<6;j++){
       const theta=phase+2.399*j,tip=polar(P,rx*cos(theta),rz*sin(theta),ry*(.76+r()),a);
       patch(island,P,tip,.227+r()*.217,(r()-.5)*2.54,4+Math.floor(3*r()),tint(base,.787+.67*r()));
      }
      return;
    }
    if(seed===118561&&P[0]>-105)return;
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
      vines.shrub(p,a,x,pitch,side,rich);
    }
  }
  // The tall water-edge foliage behind the two bins (node 543) and
  // immediately upstream of the Lixin bridge plate (node 601).
  function reeds(P,rx,rz,height,count,colour=0x6e853e){
    const phase=r()*PI;
    const north=seed===212652;
    // Node 600 looks through a gap between the two reed clumps. Anchor
    // the tips to the observed horizon, even over the elevated apron.
    if(north)height=Math.min(height*.831,37.197-P[1]);
    for(let i=0;i<count;i++){
      const t=2.4*i+phase,q=Math.sqrt((i+.5)/count),a=t+r()*.51;
      const root=polar(P,rx*q*cos(t),rz*q*sin(t),-.04,0);
      const h=height*(1-q*q*.415)*(.808+r()*.316),lean=(.077+q*.182)*h;
      const stem=t=>polar(root,lean*t*t,0,h*t,a);
      const tip=stem(1),cut=t=>polar(stem(t),0,.024-t*.011,0,a);
      const shade=tint(i%6===2?0x9b8857:colour,.631+r()*.67);
      leaves.quad(root,cut(0),cut(.51),stem(.51),tint(shade,.539));
      leaves.quad(stem(.51),cut(.51),cut(1),tip,shade);
      for(let j=0;j<8;j++){
        const base=stem(.185+j*.096+r()*.079),ang=a+2.654*j;
        const c=tint(j<2&&r()<.54?0x9e8756:shade,.518+.054*j+r()*.412);
        const len=(.527+r()*.386)*(.973-.416*j/8);
        const w=.013+r()*.019,turn=(r()-.5)*.341;
        const ext=.731+r()*.723,bend=.725+r()*.839;
        const pt=(t,side)=>polar(base,len*t,(.25+Math.sin(t*3))*side*w+turn*t*t,len*(ext*t-bend*t*t*(.84+.17*t)),ang);
        let A=base,B=base;
        for(let k=1;k<4;k++){
          let J=pt(k*.25,-1),K=pt(k*.25,1);
          if(k===1)leaves.tri(A,J,K,tint(c,.77));
          else leaves.quad(A,J,K,B,k===2?c:tint(c,1.19));
          A=J;B=K;
        }
        leaves.tri(A,pt(1,0),B,tint(c,1.26));
      }
      if(q<.293||r()<.096){
        const H=polar(tip,.117+r()*.178,0,.21+r()*.251,a);
        const c=tint(0xdac28a,.686+r()*.416);
        for(let turn of [0,PI*.5]){
          const w=.049+r()*.035;
          heads.quad(polar(tip,0,-w,-.056,a+turn),polar(tip,0,w,-.056,a+turn),
                     polar(H,0,w,0,a+turn),polar(H,0,-w,0,a+turn),c);
        }
      }
    }
    mound([P[0],P[1]+.27,P[2]],rx,.477,rz,0,tint(colour,.749),14,0,true);
  }
  function finish(){
    vines.finish();
    finishPlant(b,island,'跌水花园 · 枝梢',center,baseRange-41);
    const mat=standard('lake-garden',0xffffff,.912,.008,{vertexColors:true,side:T.DoubleSide});
    // The low hull only stands in for fine branches beyond the close view.
    const range=Math.min(145,far+44);
    const base=mesh(b,mounds,mat,'沿岸灌木与簕杜鹃',true);
    if(base)landmarkGroup(base,...center,baseRange,range-17);
    const card=standard('lake-sprigs',0xffffff,.91,0,{map:D.tex.ash,alphaTest:.33,side:T.DoubleSide,vertexColors:true});
    mesh(b,shoots,card,'沿岸枝叶',true,range,center);
    if(leaves.i.length){
      const reeds=windMaterial(standard('lake-emergent',0xffffff,.726,0,{vertexColors:true,side:T.DoubleSide}),false);
      mesh(b,leaves,reeds,'近岸细芦',false,far,center);
    }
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
      mesh(b,heads,windMaterial(plume,false),'桥岸芦穗',false,far,center);
    }
    finishPlant(b,petals,'岸边簕杜鹃花苞',center,Math.min(112,far+23));
  }
  return {mound,trough,reeds,finish};
}
