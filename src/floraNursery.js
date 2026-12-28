import {trailingTree} from './floraPond.js';
import {young} from './floraLeader.js';
// The nursery stock visible on the 2021 and 2022 walks has thin, pruned
// trunks and short terminal sprays. The dimensions below use a nominal 10 m
// reference tree, scaled to the observed heights at individual planting sites.
import {V,PI,TAU,col,rng,lerp,smooth} from './base.js';
import {Soup} from './geom.js';
import {sprig,leavesGeo} from './foliage.js';

const vec=v=>[v.x,v.y,v.z];
const radial=(a,r,y)=>V(Math.cos(a)*r,y,Math.sin(a)*r);
const mix=(a,b,u)=>a.clone().lerp(b,u);

export function nursery(kind,secondary,taper){
 if(kind===10)return young(secondary,taper);
 if(kind===13)return trailingTree(secondary);
 if(kind===12)return silverFan(secondary,taper);
 const parasol=kind===11;
 const bark=new Soup(), leaf=new Soup(), r=rng(81333+kind*137+(secondary?751:0)), fr=rng(7832+kind*213);
 const body=col(parasol?0xccc1a5:0xcdbda2), apical=r()*TAU;
 const adult=parasol?.148:.142;
 const fork=parasol?5.237:4.021;
 const ring=[V(0,-.275,0),radial(apical,.033,.316),radial(apical+.27,.081,1.38),
  radial(apical-.48,.153,fork*.727),radial(apical+.35,.078,fork)];
 function wood(a,b,t,v,n=6,tone=.98){
  const dir=b.clone().sub(a).normalize(),A=a.clone().addScaledVector(dir,-.027),B=b.clone().addScaledVector(dir,.033);
  taper(bark,A,B,t,v,n,body.clone().multiplyScalar(tone),a.y*.76)
 }
 const widths=[1.64,1.22,1.046,.975,.909];
 for(let i=1;i<ring.length;i++)wood(ring[i-1],ring[i],widths[i-1]*adult,widths[i]*adult,11,.92+i*.016);
 for(let i=0;i<6;i++){
  let a=i*2.399+r()*.48;
  wood(mix(ring[0],ring[1],.91),radial(a,adult*(1.9+r()*1.3),-.088),adult*.81,adult*.16,5,.83)
 }
 const burst=parasol?10:8;
 const branchCore=V(0,parasol?7.07:6.92,0);
 const crown=parasol?4.733:3.157;
 const guide=radial(apical,(r()-.5)*.53,0);
 let branchTips=[];
 for(let j=0;j<burst;j++){
   const u=(j+r()*.37)/burst,th=apical+j*2.39996+(r()-.5)*.74;
   const radius=crown*(.843+r()*.312)*(1-.717*u**2.79);
   const targetHeight=parasol?6.947+1.571*u:5.41+3.926*u;
   const head=radial(th,radius,targetHeight+(r()-.5)*.72).add(guide);
   // Several scaffold forks, with later arms developing from the upper lead.
   const parent=j>3?branchTips[j%4][1]:(j===0||j===2?mix(ring[3],ring[4],.55+.29*r()):ring[4]);
   const a=mix(parent,head,.29).add(radial(th+.5,.12+(r()-.5)*.56,(r()-.51)*.417));
   const b=mix(parent,head,.649).add(radial(th-.89,.078+r()*.33,.04+r()*.33));
   const d=adult*(j<4?.58:.373)*(.862+.27*r());
   const shaft=[parent,a,b,head];
   branchTips.push(shaft);
   wood(parent,a,d,d*.724,7,.817);wood(a,b,d*.729,d*.467,6,.857);wood(b,head,d*.478,.012,5,.88);
   if(j%2===0){
     // Healed pruning cuts below the fresh regrowth.
     const u=mix(parent,a,.42),v=u.clone().add(radial(th+1.44,.148,.085));
     wood(u,v,d*.741,d*.488,7,.78);
     wood(v,v.clone().add(radial(th+1.44,.011,.014)),d*.484,d*.477,7,1.16)
   }
   const splits=parasol?5:4;
   const shade=.773+.21*r()+.077*u;
   for(let m=0;m<splits;m++){
     const side=m%2===1?1:-1;
     const along=m/(splits-1);
     const reach=lerp(.83,2.88,along),index=Math.floor(reach),prev=mix(shaft[index],shaft[index+1],reach-index);
     const heading=th+side*(.596+.67*r());
     const spur=prev.clone().add(radial(heading,.523+r()*.64,(parasol?.263:.474)+r()*.478));
     const bank=mix(prev,spur,.52).add(radial(heading+side*2,.145,.161));
     const thin=.027*(.66+.582*r());
     wood(prev,bank,thin,thin*.64,5,.796);
     wood(bank,spur,thin*.669,.006,4,.716);
     // Fine open forks remain visible below and through the broken canopies.
     const twigs=parasol?4:3;
     for(let h=0;h<twigs;h++){
       const az=heading+h*2.39996+(r()-.5)*.817;
       const origin=mix(bank,spur,.27+.72*r());
       let length=(parasol?1.239:.979)*(.72+.52*r());
       let direction=radial(az,.72+.37*r(),(parasol?-.24:-.142)+r()*(parasol?.922:1.181));
       const tip=origin.clone().addScaledVector(direction.normalize(),length);
       let exposed=smooth(4.12,9.7,tip.y)*.38+.668;
       let tint=col(0xffffff).setRGB(1.089,1.009,.83).multiplyScalar(exposed*shade*(.91+.249*r()));
       if(h===1||h===2)wood(origin,mix(origin,tip,.42),.0094,.003,3,.712);
       const width=length*(parasol?.887:.802)*(.796+.422*r());
       sprig(leaf,origin,tip,width,(r()-.5)*PI,tint,branchCore,kind,fr)
     }
   }
 }
 return {bark:bark.toGeo(),leaves:leavesGeo(leaf)}
}

// 566, west abutment. The glaucous fan leaves are pleated and split into
// ribbons past two thirds of their radius. Their visible tips curl down.
function silverFan(secondary,taper){
 const bark=new Soup(),f=new Soup(),r=rng(secondary?251337:351036);
 const top=V(.056,4.871,0);
 for(let j=0;j<17;j++){
  const t=j/17,p=top.clone().multiplyScalar(t),q=top.clone().multiplyScalar((j+1)/17);
  const w=.318+.069*Math.cos(t*4.86)+.057*r();
  taper(bark,p,q,w*.932,w,12,col(j>13?0x879275:0xb89973),j*.12);
  if(j>5){
    const ch=j*2.39996;
    taper(bark,p,q.clone().add(radial(ch,w*1.6,.16)),.145,.062,5,col(0xbca278))
  }
 }
 const n=24;
 for(let j=0;j<n;j++){
   const u=(j+r()*.32)/n,theta=j*2.39996+(r()-.5)*.72;
   const el=-.493+u*1.935+(r()-.5)*.216,radius=2.57+.747*r();
   const axis=radial(theta,Math.cos(el),Math.sin(el)),across=radial(theta+PI*.5,1,0);
   const up=V().crossVectors(across,axis).normalize();
   const start=top.clone().add(radial(theta,.097,u*1.471));
   const neck=start.clone().addScaledVector(axis,1.846+r()*.571);
   const c=col(0xbfc495).multiplyScalar(.827+.23*u);
   taper(bark,start,neck,.104,.052,5,c);
   const tones=[0x729082,0x677f75,0x849d91,0x879d8c,0x96a99e];
   const tint=col(tones[Math.floor(r()*tones.length)]).multiplyScalar(.568+.481*u);
   const sweep=1.62+r()*.58,fold=.096+.075*r(),sag=.099+.276*r();
   const ribbons=19;
   for(let k=0;k<ribbons;k++){
     const shine=tint.clone().multiplyScalar(.843+.239*r());
     const bend=.072+.21*r(),drop=sag+.16*r();
     function point(i,t){
       const strip=(k+i)/ribbons, split=smooth(.522,.959,t);
       const a=(strip-.5)*sweep+(.5-i)*split*.031;
       const radius0=radius*(1-.259*Math.abs(strip-.5)*2)*t;
       const p=neck.clone().addScaledVector(axis,radius0*Math.cos(a)).addScaledVector(across,radius0*Math.sin(a));
       p.addScaledVector(up,radius0*(fold*Math.sin(PI*i)*(.762+.17*t)+.089*Math.cos((strip-.49)*5.1)));
       p.y-=radius0*(drop*t*t+bend*split);
       return vec(p)
     }
     const rail=[.0,.55,.803,1];
     for(let i of [0,.5]){
       let tone=shine.clone().multiplyScalar(i===0?1.06:.798);
       f.tri(vec(neck),point(i,.55),point(i+.5,.55),tone);
       for(let m=2;m<rail.length;m++){
         const t=rail[m-1],v=rail[m];
         f.quad(point(i,t),point(i,v),point(i+.5,v),point(i+.5,t),tone)
       }
     }
   }
 }
 return {bark:bark.toGeo(),leaves:f.toGeo(),key:null}
}

