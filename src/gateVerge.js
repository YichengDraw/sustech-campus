import {T,D,H,TAU,rng,col,clamp,standard,landmarkGroup} from './base.js';
import {Soup,Batch} from './geom.js';

// Narrow service path on the west and lawn on the lower side of the forecourt.
// The projected edges, ties and clumps follow the university's November view.
export function verges(root,loc,a){
 const queue=D.gateShrubs=[],s=new Soup(),g=new Soup(),r=rng(84349),b=new Batch('校名石 · 乔木支撑');
 function enter(u,v,h,w=1,type=5){
   let [x,y,z]=loc(u,v,.015);queue.push([x,z,type,h,w,H(x,z)-.013,false])
 }
 const tufts=[0x938645,0x7f8238,0x998941,0x8d994e,0x6f792e,0x98ac64].map(col)
 function island(x0,x1,z0,z1,height){
  const nx=Math.ceil((x1-x0)/.38),nz=Math.ceil((z1-z0)/.38);
  const path=(u,v,h=0)=>{
    let x=x0+(x1-x0)*u,z=z0+(z1-z0)*v,u0=Math.min(x-x0,x1-x),v0=Math.min(z-z0,z1-z);
    const [X,,Z]=loc(x,z,0);
    let t=clamp(Math.min(u0,v0)*1.97,0,1);
    const hump=t*(2-t)*(height+.026*Math.sin(x*1.83+v*3.04)+.011*Math.sin(x*4.17-z*2.11));
    return [X,H(X,Z)+.016+hump+h,Z]
  };
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    let u=i/nx,w=(i+1)/nx,v=j/nz,q=(j+1)/nz;
    const A=path(u,v),B=path(u,q),C=path(w,q),D=path(w,v);
    s.quad(A,B,C,D,0xf7efcc,.33*(z1-z0)/nz,.33*(x1-x0)/nx,.33*(z1-z0)*v,.33*(x1-x0)*u);
    for(let [valid,l,r] of [[i===0,A,B],[i+1===nx,C,D],[j===0,D,A],[j+1===nz,B,C]])if(valid){
      s.quad(r,l,[l[0],l[1]-.028,l[2]],[r[0],r[1]-.028,r[2]],0x947762,.4,.02)
    }
    for(let m=0;m<5;m++){
      const [X,Y,Z]=path(u+r()/nx,v+r()/nz,-.009),l=.022+r()*.046,c=tufts[Math.floor(r()*tufts.length)];
      for(let t=0;t<7;t++){
       const d=t*2.4+r()*.43,M=Math.cos(d),N=Math.sin(d),x=X+M*.019,z=Z+N*.019,f=l*(.75+.56*r()),w=.0056;
       g.tri([x-w*N,Y,z+w*M],[x+N*w,Y,z-M*w],[x+f*(M*.68+.31),Y+f,z+f*N*.74],c)
      }
    }
  }
 }
 island(-23.55,-15.1,-12.74,2.95,.087);
 island(-10.137,9.216,-7.859,-.12,.049);
 island(9.214,21.14,-7.778,3.147,.083);
 // Clumps are broken at the entrance walkway to the science building.
 for(let q of [[-21.912,1.43,1.16],[-20.03,.956,1.497],[-18.91,1.107,1.203],[-16.1,1.16,1.309],[-18.311,-3.5,1.35],[-21.1,-7.46,1.682],[-19.24,-8,1.198],[-15.86,-3.19,.78],
 [-7.127,-.04,2.562,.695],[-7.395,1.116,2.23,.785],[8.817,-1.189,1.79],[9.57,.1,1.274],[10.084,1.246,1.38],[11.65,-1.8,1.178],[10.414,1.913,.594],[15.24,-.55,.431],[10.393,-1.59,1.248]])enter(...q);
 for(let j=0;j<46;j++)enter(9.71+2.94*r(),-1.46+r()*3.74,.41+r()*.281,1.21);
 const field=standard('校名石 · 短草坪',0xcdde8e,.912,.002,{map:D.tex.meadow,vertexColors:true,side:T.DoubleSide});
 const grass=standard('校名石 · 草穗',0xffffff,.865,.01,{vertexColors:true,side:T.DoubleSide});
 let lawn=s.toMesh(field,false);lawn.geometry.computeVertexNormals();root.add(lawn);
 const blades=g.toMesh(grass,false);root.add(blades);landmarkGroup(blades,-82.1,421.4,47);
 // Fibre wrapping and steel guys of the banyan on the right.
 const ties=standard('树木绑带',0x837244,.951,.02,{map:D.tex.wood});
 const u=10.788,v=-.559;
 for(let [dx,dz,top] of [[-2.113,2.014,3.55],[1.749,1.847,3.67],[.815,-2.37,3.668],[-1.117,-2.248,3.57]]){
   const foot=loc(u+dx,v+dz,.11),d=Math.hypot(dx,dz),p=loc(u+.27*dx/d,v+.27*dz/d,top);
   b.rod('steel',p,foot,.0164,0xb0ac99,8);
   let mid=t=>foot.map((q,i)=>q+(p[i]-q)*t);
   b.rod('tint',mid(-.037),mid(.216),.032,0x537463,8);
   b.rod('aluminium',mid(.246),mid(.319),.033,0xcecabe,8)
 }
 for(let j=0;j<6;j++)b.disk(ties,...loc(u,v,3.481+j*.047),.291+j*.0018,.043,0,0xd1b891,24);
 root.add(b.flush())
}
