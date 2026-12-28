import {TAU,seeded} from './frame.js';
// Small leaf sprays and petals. Only near garden cells use the cutout sprays.
export function plantPart(T,key){
 const P=[],C=[],U=[],I=[];
 function v(x,y,z,u,t,l,r=1,g=1,b=1){
   P.push(x,y,z);C.push(l*r,l*g,l*b);U.push(u,t);return P.length/3-1
 }
 function point(a,r,y,b,u,t,l){
   return v(Math.sin(a)*r+Math.cos(a)*b,y,Math.cos(a)*r-Math.sin(a)*b,u,t,l)
 }
 function link(i,k=2){I.push(i-k-1,i-k,i,i-k-1,i,i-1)}
 if(key==='sprig'){
   // Three arched cards share the school's original broadleaf texture.
   for(let j=0;j<3;j++){
    const a=j*TAU/3,angle=.22+j*.041;
    for(let i=0;i<=2;i++){
      const t=.5*i,arm=.12*t+angle*t*t,y=-.47+t+.016*j-.089*t*t;
      point(a,arm,y,-.448,0,t,.391+.737*t);
      let k=point(a,arm,y,.448,1,t,.492+.702*t);
      if(i)link(k)
    }
   }
 }else if(key==='fig'){
   for(let j=0;j<=9;j++){
     const t=j/9,w=Math.pow(Math.max(.001,Math.sin(t*Math.PI)),.541)*(.443+.078*Math.sin(7.134*t+1.461)+.109*t);
     for(let i=0;i<5;i++){
       let k=(i-2)/2,n=v(w*k,t-.5,.143*Math.sin(t*3.697)+.051*k*k+.047*k*Math.sin(t*12),.5*k+.5,t,
           (.704+.207*t)*(i===2?1.347:1)+.16*Math.sin(7*t-i*.521));
       if(i&&j)link(n,5)
     }
   }
 }else if(key==='petals'){
   const R=seeded(1861);
   for(let j=0;j<6;j++){
     let a=j*TAU/6,r=R()*.096;
     for(let k=0;k<3;k++)for(let i=-1;i<=1;i++){
      let mid=k===1,tip=k===2;
      let idx=point(a,[.012,.341,.459][k]-Math.abs(i)*(tip?.073:0),[-.296,-.095,.13+r][k]+i*i*.099,
         i*(mid?.206:tip?.178:.068),i*.5+.5,k*.5,[.456,1,1.294][k]);
      if(k&&i>-1)link(idx,3)
     }
   }
 }else if(key==='clump'){
   // An evergreen crown with a dark underside and irregular outline.
   const geo=new T.IcosahedronGeometry(.5,3),p=geo.attributes.position,colors=[];
   for(let j=0;j<p.count;j++){
     let x=p.getX(j),y=p.getY(j),z=p.getZ(j),q=.97+.049*Math.sin(37.472*x+74.983*z+17*y)+.027*Math.sin(18*x+35*y+17*z);
     p.setXYZ(j,x*q,y*q,z*q);let c=.597+.768*y+.113*Math.sin(92*x+118*y-21*z);
     colors.push(c,c,c)
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();return geo
 }
 const g=new T.BufferGeometry();
 for(let [k,b,d]of[['position',P,3],['color',C,3],['uv',U,2]])g.setAttribute(k,new T.Float32BufferAttribute(b,d));
 g.setIndex(I);g.computeVertexNormals();return g
}

