// The two planted faces are asymmetric in the April 2022 panoramas, most
// clearly at the north end of Yingxin (567) and the east rail of Lixin (600).
import {T,TAU,rng,standard} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {mesh,tint} from './kit.js';
import {patch,blade,finishPlant,windMaterial} from './bankLeaf.js';
const {sin,cos,exp,floor}=Math;
const offset=(p,d,e,h)=>[p[0]+d,p[1]+h,p[2]+e];
const between=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const paper=[0xab165e,0xb30f6d,0xcc1481,0xd42387,0xc32172,0xb71476,0xd52a8f,0xc91e97];
const calyx=[0xc92935,0xbd3330,0xc72d62,0xca3452,0xd52d57];
const green=[0x779333,0x66842e,0x678c35,0x618022,0x618439,0x7b9137,0x678036];
function intensity(x,z,side,rich){
 if(!rich)return .26+.19*sin(x*1.436-z*.712);
 const t=(-x-99.332)*.366+(-z-176.45)*.931;
 const bulge=(q,w)=>exp(-((t-q)**2)/(2*w*w));
 return side<0?.082+.72*bulge(1.13,.474)+.48*bulge(6.617,.729)+.717*bulge(13.04,.745)+
   .193*bulge(15.332,.435)+.421*bulge(18.87,.461)+1.05*bulge(21.305,.821)+.422*bulge(23.519,.403)
   :.083+.73*bulge(1.924,.683)+.52*bulge(7.346,.539)+.723*bulge(10.46,.682)+
   .534*bulge(13.63,.516)+.841*bulge(17.03,.461)+.503*bulge(19.521,.747)+.705*bulge(22.171,.349)+.737*bulge(23.512,.564);
}
export function troughVines(b,center,seed,far){
 const leaves=new Soup(),stems=new Soup(),r=rng(17391+seed*189);
 const pick=a=>a[floor(r()*a.length)];
 function stick(A,B,w,c){
  const X=offset(A,w,0,0),Y=offset(B,w*.606,0,0);
  stems.quad(A,X,Y,B,c);
  if(w>.005){
   const U=offset(A,w*.38,-w*.54,0),V=offset(A,w*.38,w*.54,0);
   stems.quad(U,V,offset(B,w*.35,w*.39,0),offset(B,w*.35,-w*.39,0),tint(c,.832));
  }
 }
 function bracts(P,v,c){
   const a=r()*TAU;
   for(let n=0;n<3;n++){
     const angle=a+n*2.094395+r()*.309;
     const L=v*(.83+r()*.34);
     blade(leaves,P,L,L*(.65+.233*r()),angle,.348+.754*r(),(r()-.5)*1.28,
       12+floor(r()*4),tint(c,.776+.482*r()),.12+.153*r());
   }
   // The small cream flowers sit inside a rosette of three papery leaves.
   const Y=offset(P,v*.115,-.021*v,v*.711),d=v*.087;
   stick(P,Y,d*.81,0xda9d69);
   for(let i=0;i<5;i++){
    const m=a+i*TAU/5,da=cos(m)*d,db=sin(m)*d;
    const A=offset(Y,da*.777-db*.67,db*.777+da*.67,-.33*d);
    const B=offset(Y,da*1.42,db*1.42,d*.31);
    const C=offset(Y,da*.777+db*.64,db*.777-da*.64,-.33*d);
    stems.tri(Y,A,B,0xffeabe);stems.tri(Y,B,C,0xfff6e1);
   }
 }
 function shrub(p,a,x,pitch,side,rich){
   const n=Math.ceil(pitch/(rich?.148:.173));
   let base=pick(green),colour=pick(rich?paper:calyx);
   for(let i=0;i<n;i++){
     const d=x+pitch*((i+r()*.533+.21)/n-.5);
     const start=p(d,.283,1.004);
     const density=intensity(start[0],start[2],side,rich);
     const height=(rich?.166:.181)+.081*r()+(rich?.224:.121)*density+.027*sin(4*start[0]+5*start[2]);
     const span=.244+r()*.155;
     if(r()<.259)base=pick(green);
     if(r()<.126)colour=pick(rich?paper:calyx);
     const mat=tint(base,1.143+.342*r());
     // Soft inner body, an outer fringe on the lake side and occasional
     // long stems through the rails. A single packet covers all planter boxes.
     for(let j=0,N=rich?9:7;j<N;j++){
       const q=r()*1.185+j*2.4;
       const u=d+cos(q)*span*(.618+r()*.455),v=.288+sin(q)*span*(.731+r()*.465);
       const P=p(d+.04*cos(q),.278+.024*sin(q),1.01);
       const Q=p(u,v,1.042+height*(j%4===1?.326:.729+.514*r()));
       if(!rich){
        patch(leaves,P,Q,.245+.14*r(),(r()-.5)*2.641,floor(4*r()),tint(mat,.885+.514*r()),.581);
        continue
       }
       // The photographed blooms sit on a loose arch of branching stems.
       // Real leaflets near the handrail show alternate phyllotaxis up close.
       const M=between(P,Q,.546);M[1]+=.033+.036*r();
       const stain=tint(0x735f29,.774+r()*.267);
       stick(P,M,.00513,stain);stick(M,Q,.00351,stain);
       const start=q+1.684*r();
       for(let m=0;m<8;m++){
        const t=.193+.112*m,base=t<.546?between(P,M,t/.546):between(M,Q,(t-.546)/.454);
        const roll=-.71+1.29*r(),angle=start+2.39996*m-.46+r()*.57;
        const lift=.137+1.03*r()-.725*t+.167*sin(2.4*m+q);
        const L=.043+.055*r(),w=L*(.483+.288*r());
        const green=tint(mat,(.472+.554*t)*(.725+r()*.849));
        blade(leaves,base,L,w,angle,lift,roll,8+floor(r()*4),green,.093+.075*r());
       }
       if(j%2===1)patch(leaves,P,M,.186+.074*r(),(r()-.5)*2.341,4+floor(3*r()),tint(mat,.762),.632);
     }
     for(let j=0;j<2;j++){
       const q=.134+j*.256,inner=j?.32*r():-.267;
       const K=p(d+.13*(r()-.5),q,1.01+.366*height);
       const E=p(d+.229*(r()-.5),q+inner*.257,1.012+height*(.885+.26*r()));
       stick(start,K,.0061,0x73573e); stick(K,E,.0049,0x69732c);
       for(let t=0,N=rich?5:3;t<N;t++){
         const P=between(K,E,.107+.863*t/N);
         const L=.047+.054*r();
         blade(leaves,P,L,L*(.499+.322*r()),a+t*2.38+.735*r(),-.505+1.143*r(),-.721+1.24*r(),
           8+floor(r()*4),tint(mat,.811+.387*r()),.147+.09*r());
       }
       if(r()<(rich?1.04:.219)*density){
        const ex=p(d+(r()-.5)*.109,q+(r()-.44)*.145,1.038+height*(1.058+.398*r()));
        stick(E,ex,.0033,0x684d35);
        for(let h=0,N=3+floor(r()*4);h<N;h++){
         const Q=offset(ex,(r()-.53)*.103,(r()-.51)*.083,.033*r());
         const T=between(E,ex,.566+r()*.435);
         stick(T,Q,.00267,0x5b652a);
         if(h===1||h===3)blade(leaves,T,.069,.05,a+2.4*h,.382,-.246,8+floor(r()*4),mat);
         bracts(Q,.039+.026*r(),h===0?pick(paper):colour)
        }
       }
     }
     if(r()<(rich?.79:.563)){
       const front=r()<.372,dip=front?.067:.511;
       const P=p(d+.073*(r()-.5),dip,1.047+height*.328);
       const Q=p(d+(r()-.5)*.416,dip+(front?-.115:.152),.746+.36*r());
       stick(start,P,.0056,0x704b38);stick(P,Q,.0043,0x62602b);
       patch(leaves,P,Q,.191+r()*.128,a*.72+r()*.845,floor(r()*4),mat,.238);
       for(let k=0;k<4;k++)blade(leaves,between(P,Q,(k+.9)/4),.081,.053,a+2.4*k,-.32-r()*.97,.51-r(),8+floor(r()*4),mat);
       if(r()<density*.421)bracts(Q,.044,colour)
     }
   }
 }
 function finish(){
   if(!leaves.i.length)return;
   finishPlant(b,leaves,'簕杜鹃 · 迎新桥与立心路',center,Math.max(112,far+32));
   const m=windMaterial(standard('lake-emergent',0xffffff,.726,0,{vertexColors:true,side:T.DoubleSide}),false);
   mesh(b,stems,m,'花苞里的小花与藤茎',false,far,center)
 }
 return {shrub,finish};
}
