// Small foreground planting islands on the west side of Yingxin Bridge.
// The centres, individual coping lines and water level use the geometry in
// 955206099:01.0, fitted to station 564 in the April 2022 tour.
import {H,D,rng,TAU} from '../src/base.js';
import {axis,tint} from '../bridges/lake/kit.js';
import {garden} from '../bridges/lake/garden.js';
function root(x,z){return [x,H(x,z),z]}
function tied(b,origin,point,legs=3,w=.86,phase=0){
 const [x,y,z]=origin;
 for(let i=0;i<legs;i++){
  const a=phase+TAU*i/legs;
  const base=root(x+w*Math.cos(a),z+w*Math.sin(a));
  if(y-base[1]>.347)continue;
  const tip=[point[0]+.067*Math.cos(a),point[1],point[2]+.067*Math.sin(a)];
  b.beam('tint',base,tip,.043,.046,i%2?0x52442c:0x4b4231,false);
  const knot=base.map((v,j)=>v*.067+tip[j]*.933);
  b.beam('tint',knot,tip,.053,.06,0x2f493d,false)
 }
 b.disk('tint',point[0],point[1]-.068,point[2],.111,.106,0,0x2f6051,9,false);
 b.disk('tint',point[0],y+.985,point[2],.104,.062,0,0x325749,9,false)
}
function sapling(b,g,r,x,z,h,dx,dz,base){
 const [u,y,v]=root(x,z);
 const p=t=>[x+t*dx+.063*Math.sin(t*8.2),y+t*h,z+t*dz+.044*Math.sin(t*14)];
 for(let q=0;q<6;q++){
  const w=.097-.012*q;
  b.beam('tint',p(q/6),p((q+1)/6),w,w,q<2?0x65563e:0x74674a,false)
 }
 tied(b,[x,y,z],p(.395),3,.729,.911);
 for(let j=0;j<19;j++){
  const t=.362+.034*j,A=p(t),a=2.398*j;
  const l=.354+.646*r()*(1.-Math.abs(.66-t)*1.41);
  const stem=u=>[A[0]+u*l*Math.cos(a),A[1]+l*(u*.211+u*u*.483),A[2]+u*l*Math.sin(a)];
  b.beam('tint',A,stem(.59),.029,.033,0x62533c,false);
  b.beam('tint',stem(.59),stem(1.),.019,.016,0x6e6147,false);
  for(let s=0;s<3;s++){
   const P=stem(.56+s*.212);
   P[0]+=r()*.311-.156;P[2]+=r()*.311-.156;
   g.mound(P,.276+r()*.225,.364+r()*.301,.358+r()*.162,a,tint(base,.79+r()*.52),13,0,true)
  }
 }
}
export function pocketIslands(b){
 const g=garden(b,[-108,-171],118561,76,207),r=rng(195714);
 let cell=D.g.water.find(w=>w.k==='955206099:01.0');
 if(cell?.rings?.length>2){
  for(const [i,line]of [
    [[-106.925,-168.232],[-107.092,-169.328],[-107.501,-170.492],[-107.651,-171.922],[-107.462,-173.134]],
    [[-110.41,-172.66],[-110.784,-173.584],[-111.117,-174.488],[-110.927,-175.027]]].entries()){
    const path=axis(line),color=i?0x899e38:0x95a83a;
    for(let u=-.266;u<path.length+.31;u+=.277){
     const a=path.at(u).a;
     for(let d=-.355;d<.479;d+=.358){
       let [x,z]=path.xy(u,d+r()*.023);
       const y=H(x,z);
       const w=.361+.163*r();
       g.mound([x,y+.084,z],w,.266+.075*r()+(d===0?.04:0),w,a,tint(color,.847+.417*r()),16,0,true)
     }
    }
    sapling(b,g,r,...path.xy(path.length*.47,0.),i?4.842:3.497,i?-.229:.051,i?.367:.372,i?0x598343:0x91a357)
  }
 }
 const [x,y,z]=root(-103.87,-170.87);
 tied(b,[x,y,z],[x,y+2.155,z],4,1.327,.756);
 // Fine grass around the large tripod. The near bank fades into the
 // lowered inlet and the small wedge of path beside the bridge marker.
 for(let j=0;j<65;j++){
   const u=x+(r()-.228)*2.516,v=z+(r()-.5)*6.428;
   if(D.surface(u,v,2)||D.surface(u,v,1)==='pave')continue;
   const e=H(u,v);
   if(e<34.017)continue;
   const h=.16+r()*.266;
   g.mound([u,e+.071,v],.426,h,.375,.8,tint(0x648c29,.828+.296*r()),10,0,true);
 }
 g.finish();
}
