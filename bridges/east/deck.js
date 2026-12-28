// Crossfall, edge girders, trimmer beams and walkable raised verges.
import {D,T,clamp,addBox,standard,col} from '../../src/base.js';
import {pavingStone} from './frame.js';

export function slab(f,style='vehicular'){
 const {p,a,body,rail,near,detail,steel,concrete,face,L,width:half}=f;
 const bw=style==='bow',pier=style==='vehicle',light=style==='plaza';
 const depth=bw?1.29:light?1.14:1.21;
 const sub=face(concrete),n=Math.ceil(L/1.78);
 const pt=(s,v,h)=>p(s,v,h);
 // Shape the soffit continuously instead of joining beams through the deck.
 for(let i=0;i<n;i++){
  const u=L*i/n,v=L*(i+1)/n;
  let e=Math.min(i,n-i-1),d0=.49+.13*Math.cos(Math.PI*u*2/L),d1=.49+.13*Math.cos(Math.PI*v*2/L);
  const t=bw?.497:.16;
  for(let k of [-1,1]){
   let w=half*k,side=(half-t)*k,inner=(half-1.89)*k;
   let color=light?0xbbbabe:0xa8a8a2;
   sub.quad(pt(u,w,-.018),pt(v,w,-.018),pt(v,w,-d1),pt(u,w,-d0),color,(v-u)/1.6,.30);
   sub.quad(pt(u,w,-d0),pt(v,w,-d1),pt(v,inner,-d1-.188),pt(u,inner,-d0-.188),0x82837f,(v-u)/1.22,1.8);
   sub.quad(pt(u,inner,-d0-.188),pt(v,inner,-d1-.188),pt(v,inner,-depth),pt(u,inner,-depth),0x787974,(v-u)/1.4,.52);
   body.beam('tint',pt(u,side,-.131),pt(v,side,-.131),.152,.077,0xb8b8b2,false);
   if(bw){
    rail.rod(steel,pt(u,w,-.292),pt(v,w,-.292),.248,0xe2e4df,10,1,true);
   }else{
    rail.beam('tint',pt(u,w,-d0+.022),pt(v,w,-d1+.022),.054,.105,0x96948e,false);
    rail.beam('tint',pt(u,w,-.051),pt(v,w,-.051),.083,.138,light?0xe2ddce:0xbbbcb8);
   }
   if((i%4)===1){
    let mid=(u+v)*.5;
    near.rod(steel,pt(mid,side,-.20),pt(mid,side,-.772),.058,0x66665c,8,1,false);
    near.rod(steel,pt(mid,side,-.713),pt(mid,w+k*.11,-.801),.06,0x626570,8,1,false)
   }
  }
  const w=half-1.89;
  sub.quad(pt(u,-w,-depth),pt(v,-w,-depth),pt(v,w,-depth),pt(u,w,-depth),0x85837a,(v-u)/2,w);
  for(let q=-w+1;q<w;q+=1.84)rail.beam('tint',pt(u,q,-depth-.064),pt(v,q,-depth-.064),.15,.23,0x666867,false);
 }
 // Wing walls taper back to each abutment. Their landward faces stay buried.
 for(let side of [-1,1]){
   let s=side===1?L-2.25:2.25,h=p(s,0)[1];
   let hold=half-1.45;
   body.box('cement',...p(s,0,-2.86),1.44,5.612,2*hold,a,0xb9b9b2);
   body.box('cement',...p(s,0,-1.531),2.01,.526,2*hold+.64,a,0xc7c7c0);
   for(let q=-hold+.56;q<hold;q+=2.14){
     near.box('ink',...p(s-side*.599,q,-1.238),.611,.15,.5,a,0x777775,false,false)
   }
 }
 if(pier){
  for(let s of [L*.323,L*.677]){
   const floor=18.33,h=p(s)[1]-floor-depth;
   if(h<.78)continue;
   body.box('cement',...p(s,0,-depth-.268),1.07,.536,2*half-3.81,a,0x989891);
   for(let v of [(half-2.85)*.81,(2.85-half)*.81]){
    let c=p(s,v,-depth-h*.5);
    body.disk('cement',...c,.546,h+.31,a,0xb7b8b2,14);
    body.disk('cement',...p(s,v,-depth-.683),.537,.80,a,0xb5b4ad,14,true,1.69);
    D.colliders.push({center:c,cylinder:[h+.31,.55],group:'bridgePier'})
   }
  }
 }
}

// The three-dimensional curb is also the collision surface. The first and last
// metres give the two ramps an unbroken connection to the existing terrain.
export function verge(f,v0,v1,h=.176,start=.15,end=f.L-.15,style='small'){
 const {p,body,rail,near,L,solids,a,face}=f;
 const floor=face(style?.isMaterial?style:pavingStone(style==='small')), edge=face('white',rail);
 const n=Math.ceil((end-start)/.7), lo=Math.min(v0,v1), hi=Math.max(v0,v1);
 const y=s=>.014+(h-.014)*clamp(Math.min(s-start,end-s)/1.5,0,1);
 const pos=(s,v)=>p(s,v,y(s));
 for(let i=0;i<n;i++){
   let s=start+(end-start)*i/n,t=start+(end-start)*(i+1)/n;
   let A=pos(s,hi),B=pos(t,hi),C=pos(t,lo),E=pos(s,lo);
   floor.quad(A,B,C,E,0xffffff,t-s,lo-hi,s,hi);
   solids.quad(A,B,C,E);
   for(let [P,Q,v] of [[A,B,hi],[C,E,lo]]){
    let H=[P[0],P[1]-y(P===A?s:t)-.051,P[2]],K=[Q[0],Q[1]-y(P===A?t:s)-.051,Q[2]];
    floor.quad(Q,P,H,K,0xaaa69e,s-t,-.248,t,0);
    solids.quad(Q,P,H,K);
    if(v===v0){
     let d=Math.sign(v1-v0);
     edge.quad(pos(s,v0),pos(s,v0+d*.023),pos(t,v0+d*.023),pos(t,v0),0xaaa79b);
     let c=p(s,v0-.076*d,.013),v=p(t,v0-.076*d,.013);
     near.beam('tint',c,v,.014,.123,0x4f4e45,false)
    }
   }
 }
 for(let i=2.56;i<end-1;i+=7.92){
   const dir=Math.sign(v0),v=v0-dir*.164;
   near.box('darkMetal',...p(i,v,.023),.527,.023,.219,a,0x6d7573,false,false);
   for(let j=-5;j<=5;j++)f.detail.box('ink',...p(i+j*.043,v,.036),.022,.007,.154,a,0x7b7469,false,false)
 }
 return y
}

export function graniteAxis(f){
 const {p,face,L,width,xy,ct,st}=f;
 const top=face(pavingStone(false));
 // South edge has a small change of bearing where the bridge joins the driveway.
 const offset=v=>-.051+.0138*v;
 // The service-road stub on the old plan is part of the tiled path today.
 const end=v=>L+9.11+(v<0?.072:.025)*v;
 let runs=[];
 for(let run of D.g.kerbs){
   let current=[];
   for(let i=1;i<run.length;i++){
    let A=run[i-1],B=run[i],u=(A[0]+B[0])*.5-110.664,b=(A[1]+B[1])*.5-306.977;
    let s=ct*u+st*b,v=ct*b-st*u;
    if(s>=-.22&&s<=end(v)+.167&&Math.abs(v)<width+.124){
     if(current.length>1)runs.push(current);
     current=[];continue;
    }
    if(!current.length)current.push(A);current.push(B);
   }
   if(current.length>1)runs.push(current)
 }
 D.g.kerbs=runs;
 let n=Math.ceil((L+9.11)/.84),m=20;
 for(let j=0;j<m;j++){
  let lo=width*(j*2/m-1),hi=width*((j+1)*2/m-1);
  let pos=(i,v)=>p(offset(v)+(end(v)-offset(v))*i/n,v,.018);
  for(let i=0;i<n;i++)top.quad(pos(i,hi),pos(i+1,hi),pos(i+1,lo),pos(i,lo),0xffffff,(L+9.11)/n,lo-hi,61.8+i*(L+9.11)/n,hi);
 }
 // The surface looks and sounds like stone. Preserve the exact height, walking
 // test and water mask of the generated terrain underneath.
 let g=D.surface,O=xy(0,0);
 D.surface=(x,z,mode=0)=>{
  if(mode===1&&x>66&&x<122&&z>270&&z<317){
    let s=(x-O[0])*ct+(z-O[1])*st,v=(z-O[1])*ct-(x-O[0])*st;
    if(s>=offset(v)&&s<=end(v)&&Math.abs(v)<width)return 'pave'
  }
  return g(x,z,mode)
 };
 for(let side of [-1,1])for(let j=0;j<4;j++){
  let s=(j+.5)*L/4;
  f.near.box('tint',...p(s,side*7.785,.032),.64,.027,.216,f.a,0x74736c,false,false);
  for(let k=-6;k<=6;k++)f.detail.box('ink',...p(s+k*.045,side*7.785,.049),.022,.008,.164,f.a,0xc4c2b4,false,false)
 }
}
