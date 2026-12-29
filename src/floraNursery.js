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
 const top=V(secondary?.032:.073,5.061,secondary?-.139:.031);
 const trunk=t=>top.clone().multiplyScalar(t).add(V(.086*Math.sin(t*PI),0,.053*Math.sin(2*t*PI)));
 // The old petiole bases wrap round the trunk below the live crown. Keep
 // the upper part of the trunk inside the rosette, even from below.
 for(let j=-1;j<21;j++){
  const t=j/21,p=trunk(t),q=trunk(t+1/21);
  const w=.331+.058*Math.cos(t*4.86)+.051*r();
  taper(bark,p,q,w*.947,w,12,col(j>13?0x879275:0xb89973),j*.123);
  if(j>5){
   const a=j*2.39996;
   const cut=q.clone().add(radial(a,w*(1.51+.36*r()),.154+r()*.09));
   taper(bark,p,cut,.147,.075,5,col(0xbca278));
   taper(bark,cut,mix(p,cut,1.026),.078,.068,5,col(0xe1bd88))
  }
 }
 const n=30,shades=[0x879e92,0x829789,0x92a699,0x97afa6,0x768f83];
 const hub=top.clone().add(V(0,1.219,0));
 taper(bark,top,hub,.391,.117,10,col(0x969867));
 const lighten=(c,w)=>c.clone().multiplyScalar(w);
 for(let j=0;j<n;j++){
   const u=(j+r()*.38)/n,a=j*2.39996+(r()-.5)*.497;
   const el=-.391+u*1.893+(r()-.5)*.209;
   const base=top.clone().add(radial(a,.16-.083*u,1.218*u-.261));
   const girth=1.-.713*Math.abs(u-.45);
   const reach=1.772+.642*r()+.133*girth;
   const neck=base.clone().add(radial(a,reach*Math.cos(el),reach*Math.sin(el)));
   const petiole=lighten(col(0xbcc7a4),.867+.373*u);
   const knuckle=mix(base,neck,.42).add(radial(a+.611,.044,.151*(1-u)));
   taper(bark,base,knuckle,.108,.058,6,petiole);
   taper(bark,knuckle,neck,.059,.034,6,lighten(petiole,1.14));

   // In the west abutment panorama the lower fronds face out, exposing a
   // broad silver fan. The upper ones cup the growing point. Let the fan
   // turn away from the petiole and roll independently around its own axis.
   const tilt=el-.529*(1-smooth(.071,.55,u))+.173+(r()-.5)*.485;
   const axis=radial(a,Math.cos(tilt),Math.sin(tilt));
   const across=radial(a+PI*.5,1,0).applyAxisAngle(axis,(r()-.5)*1.484);
   const up=V().crossVectors(across,axis).normalize();
   const R=(1.612+.48*r()+.321*girth)*(1.-.142*smooth(.84,1,u));
   const ao=.464+.531*u;
   const silk=lighten(col(shades[Math.floor(r()*shades.length)]),ao);
   const sweep=3.448+r()*.738,fold=.054+.028*r(),sag=.062+.095*r();
   const twist=r()*.167-.093,wobble=r()*.226+.083;
   const ribs=50+Math.floor(13*r()),tip=[.885,.953,.738,.946];
   const ridge=mix(neck,neck.clone().addScaledVector(axis,R),.438).addScaledVector(up,.053);
   taper(bark,neck,ridge,.037,.009,5,lighten(petiole,1.24));
   const origin=vec(neck);
   for(let k=0;k<ribs;k++){
     const q=(k+.5)/ribs,age=(1-u)*.41+Math.abs(q-.5);
     const hue=lighten(silk,.921+r()*.168);
     const gap=.117+.587*r(),dist=.892+.131*r();
     const split=.425+.205*r(),droop=.049+.134*r()+age*.144;
     const tear=r()<.188?tip[k%4]:1;
     const worn=age>.591&&r()<.294,irregular=.012*Math.sin(3.79*k+4.8*j)+.01*Math.sin(k*6.149+1.78*j);
     // Half-ribs join exactly until the opening of the natural blade split.
     // Each folds out to a sharp tip of its own length and curvature.
     function point(i,t){
       const segment=(k+i)/ribs;
       const loose=smooth(split,1,t);
       const b=segment+(.5-i)*loose*gap/ribs+.277*loose*irregular;
       const theta=(b-.5)*sweep+.079*Math.sin(7.51*b)*wobble;
       const rr=R*t*(1.-.264*Math.pow(Math.abs(2*b-1),1.83))*
          (1.-loose*(1.-dist*tear)+.033*Math.sin(32.34*b+a)*smooth(.46,1,t));
       const p=neck.clone().addScaledVector(axis,rr*Math.cos(theta)).addScaledVector(across,rr*Math.sin(theta));
       const cup=.242*(1.-Math.cos(1.37*theta))-.071*t+twist*(b-.5)+.027*Math.sin(15*b+a);
       const flute=fold*(i===.5?.66:0.)*(1.-.67*loose)+loose*irregular;
       p.addScaledVector(up,rr*cup+flute*t);
       p.y-=rr*(sag*t*t+droop*loose*loose);
       return vec(p)
     }
     const inner=lighten(hue,.799),outer=lighten(hue,1.017),end=worn?lighten(col(0xc6aa7c),ao*.921):lighten(hue,1.139);
     const mid=point(.5,.417),rim=point(.5,.639),tooth=point(.5,.845),last=point(.5,1.03);
     let P=point(0,.417),Q=point(1,.417),B=point(0,.639),C=point(1,.639),Y=point(0,.845),Z=point(1,.845);
     f.tri(origin,P,mid,inner);f.tri(origin,mid,Q,lighten(inner,1.034));
     f.quad(P,B,rim,mid,outer);f.quad(mid,rim,C,Q,lighten(hue,.952));
     f.quad(B,Y,tooth,rim,hue);f.quad(rim,tooth,Z,C,outer);
     const Y1=point(0,.962),Z1=point(1,.962),endRib=point(.5,.962);
     f.quad(Y,Y1,endRib,tooth,hue);f.quad(tooth,endRib,Z1,Z,outer);
     f.tri(Y1,last,endRib,end);f.tri(endRib,last,Z1,end);
   }
 }
 return {bark:bark.toGeo(),leaves:f.toGeo(),key:null}
}
