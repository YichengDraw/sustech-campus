import {D,T,addBox,rng,standard,landmarkGroup} from '../../src/base.js';
import {Batch,Soup} from '../../src/geom.js';
import {youngTree} from '../../src/future.js';
import {local} from '../../src/streets.js';
import {goldLight} from '../../bridges/east/lantern.js';
import {az,cx,cz,xy,uv,floorPt as pt} from './axis.js';
import {verge} from '../west/detail.js';

// Follow the slope between the booths and the existing eastern run of white pickets.
function panel(b,A,B,end=true){
 const du=B[0]-A[0],dv=B[1]-A[1],len=Math.hypot(du,dv),a=az-Math.atan2(dv,du);
 const p=(t,h)=>pt(A[0]+du*t,A[1]+dv*t,h);
 const n=Math.ceil(len/3.05);
 for(let k=0;k<=n;k++){
  let t=k/n,q=(k+1)/n;
  if(k<n||end){
   b.box('white',...p(t,.922),.146,1.898,.165,a,0xc7c5bc);
   b.box('white',...p(t,1.864),.176,.061,.19,a,0xdddbd4)
  }
  if(k===n)continue;
  for(let h of [.218,1.414])b.beam('tint',p(t,h),p(q,h),.048,.047,0xdce2df);
  let count=Math.round((len/n-.17)/.15);
  for(let i=0;i<count;i++){
   const r=t+.076/len+((i+.5)/count)*(q-t-.152/len);
   b.box('white',...p(r,.957),.047,1.727,.066,a,i%3?0xe2e5df:0xd6dedb)
  }
  addBox(...p((t+q)/2,.911),len/n,1.846,.139,a)
 }
}
function rainDrain(b,u,v,delta=0){
 const [X,Y,Z]=pt(u,v,.019),a=az+delta,L=local(a,X,Z,Y);
 b.box('tint',...L(0,0,0),.324,.026,.794,a,0x686f6a,false,false);
 for(let i=-7;i<=7;i++)for(let s of [-1,1])b.box('ink',...L(.064*s,i*.046,.013),.108,.006,.022,a,0x323432,false,false);
 for(let s of [-1,1])for(let j of [-1,1])b.disk('steel',...L(.112*s,.37*j,.018),.011,.008,a,0xe4e4e4,6,false)
}
function ginkgoGrate(b,u,v){
 const a=az-.272,[X,Y,Z]=pt(u,v,.014),L=local(a,X,Z,Y);
 b.box('tint',...L(0,0,-.026),1.433,.072,1.433,a,0x373b37,false,false);
 b.disk('tint',...L(0,0,.011),.376,.015,a,0x53432f,18,false);
 for(let i of [-1,1]){
  b.box('steel',...L(0,.713*i,.009),1.464,.025,.034,a,0xc7bcb0,false,false);
  b.box('steel',...L(.714*i,0,.009),.034,.025,1.456,a,0xd5c9ba,false,false);
  for(let j=-11;j<=11;j++){
   const u=j*.056,h=Math.abs(u)<.384?Math.sqrt(.384**2-u**2):.048;
   b.box('ink',...L(u,i*(.68+h)*.5,.014),.023,.012,.68-h,a,0x686e67,false,false)
  }
 }
}
function edgeTrees(b,fine){
 const r=rng(3721);
 for(let item of D.g.trees){
  if(Math.abs(item[0]-cx)>58||Math.abs(item[1]-cz)>58)continue;
  let [u,v]=uv(item[0],item[1]),d=v-u*.272;
  if(d<27||d>32.88||Math.abs(u)>19.64)continue;
  if(Math.abs(u)<8.78){
   // Keep a clear central approach while preserving the avenue-tree count.
   u=9.22*Math.sign(u||1);v=30.976+u*.272;
   [item[0],item[1]]=xy(u,v)
  }
  if(Math.abs(u)<15.867&&d<31.92)ginkgoGrate(fine,u,v);

 }
 for(let s of [-1,1]){
  for(let [x,z,h,w,k,stake] of [
   [14.15,-10.43,6.53,.644,1,true],[14.663,-19.21,7.29,.669,0,true],
   [20.331,-14.84,7.02,.799,2,false],[20.12,-5.734,8.33,.772,1,true],
   [23.664,-20.42,10.722,.883,3,false],[24.39,-2.71,6.117,.724,2,false],
   [11.652,-37.66,6.117,.696,0,true],[12.168,-46.71,7.772,.739,1,true],
   [13.117,-56.925,8.73,.798,2,false],
   ...(s<0?[[18.124,5.14,7.248,.632,1,true],[18.61,13.28,7.325,.756,0,true],
    [18.771,20.533,7.129,.61,2,true],[23.471,9.37,10.24,.726,3,false],[29.267,14.948,9.285,.855,0,false]]:
    [[21.36,7.139,8.06,.601,2,true],[21.26,19.731,8.116,.682,0,true]])
  ]){
   const u=x*s,v=z+(r()-.5)*.89,[X,Y,Z]=pt(u,v);
   if(D.g.trees.some(([i,j])=>Math.abs(i-X)<3.91&&Math.hypot(i-X,j-Z)<3.91))continue;
   if((D.extraTrees||[]).some(([i,j])=>Math.abs(i-X)<3.4&&Math.hypot(i-X,j-Z)<3.4))continue;
   youngTree(b,X,Z,Y,az+s*.28,h,k,w,stake,false,fine)
  }
 }
}
export function landscape(b){
 const fine=new Batch('主校门 · 绿篱与排水口');
 let c={G:pt,x:cx,z:cz,a:az,b,fine,green:new Soup(),litter:new Soup(),random:rng(280)};
 // The outer row aligns with the public sidewalk. The rows nearer the bridge
 // share the profile, lamp material and holder used on the bridge itself.
 for(let s of [-1,1]){
  for(let [u,v]of [[8.192,-20.142],[11.981,-9.59],[15.667,8.336],[15.667,18.882]]){
   goldLight(b,...pt(s*u,v,.027),az);
   fine.contact(...pt(s*u,v,.017),1.415,1.415,az)
  }
  for(let v of [-19.91,-11.882,-3.531,4.533,12.642,20.71])rainDrain(fine,s*7.349,v);
  verge(c,[13.192*s,-22.77],[13.192*s,-18.818],.425);
  verge(c,[13.264*s,-17.443],[13.264*s,-10.016],.527);
  verge(c,[8.959*s,-38.747],[9.002*s,-54.892],.336)
 }
 panel(b,[-16.427,.378],[-22.79,.524],false);
 panel(b,[-22.79,.524],[-33.179,9.412],false);
 panel(b,[-33.179,9.412],[-49.034,5.073]);
 panel(b,[16.411,.394],[18.627,.413],false);
 panel(b,[18.627,.413],[18.017,27.897],false);
 verge(c,[17.364,.69],[17.364,12.12],.473);
 verge(c,[17.121,16.719],[17.119,26.901],.39,true);
 verge(c,[-17.023,1.454],[-17.196,12.51],.548);
 verge(c,[-16.972,14.622],[-17.077,21.881],.439,true);
 // Groundcover in two uneven rows near the booth corners.
 for(let s of [-1,1])for(let i=0;i<17;i++){
  const u=s*(17.426+.921*c.random()),v=-.711-i*.315;
  let [x,y,z]=pt(u,v);(D.extraTrees??=[]).push([x,z,5,.471+.414*c.random(),1.41,y-.03,false])
 }
 const leaves=standard('主校门 · 沿阶草',0xffffff,.848,.005,{side:T.DoubleSide,vertexColors:true});
 fine.group.add(c.green.toMesh(leaves,false),c.litter.toMesh(leaves,false));
 edgeTrees(b,fine);
 b.group.add(landmarkGroup(fine.flush(),cx,cz,93))
}
