// Painted two-wheeler bays in the foreground of the campus panorama at node 174.
import {serviceCart} from './serviceCart.js';
import {B} from './frame.js';
export function parking(K){
 serviceCart(K);
 const f=(x,z,y=0)=>{
   let [X,Z]=B.p(x,z);
   return [X,K.Y(X,Z)+.123+y,Z]
 };
 // Tessellate the marking so it follows the same ground as the existing brick strip.
 const line=(a,b,width,tint=0xd5af58,height=.003)=>{
   let dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),n=Math.ceil(l/.48);
   let point=(s,t)=>f(a[0]+s*dx/n-dz*t/l,a[1]+s*dz/n+dx*t/l,height);
   for(let j=0;j<n;j++)K.face('groundLine',point(j,width/2),point(j+1,width/2),point(j+1,-width/2),point(j,-width/2),K.tint(tint,.894+.11*K.rnd()))
 };
 const bicycle=(x,z,scale=1)=>{
   const s=(u,v)=>[x+v*scale,z+u*scale];
   const stripe=(p,q)=>line(s(...p),s(...q),.055,0xe4dfca,.007);
   for(let c of [-.381,.381])for(let n=0;n<16;n++){
     let v=i=>[c+.214*Math.cos(i*.392699),.105+.214*Math.sin(i*.392699)];
     stripe(v(n),v(n+1))
   }
   for(let [l,r] of [[[-.381,.105],[-.152,-.231]],[[-.152,-.231],[.195,-.231]],[[.195,-.231],[.381,.105]],[[-.381,.105],[.042,.105]],[[.042,.105],[.195,-.231]],[[.042,.105],[-.186,-.297]],[[-.267,-.297],[-.116,-.297]],[[.194,-.231],[.169,-.321]],[[.169,-.321],[.297,-.321]]])stripe(l,r)
 };
 for(let x of [82.849,85.163,87.486])line([x,7.941],[x,22.637],.092);
 for(let z of [7.941,22.637])line([82.849,z],[87.486,z],.102);
 for(let x of [84.021,86.348]){
   bicycle(x,18.187,1.25);
   for(let z of [10.561,20.841]){
      let d=x<85?-1:1;
      line([x+.488*d,z],[x-.536*d,z],.079,0xf0ecde);
      for(let k of [-1,1])line([x+.496*d,z],[x+.174*d,z+k*.17],.079,0xf0ecde)
   }
 }
}
