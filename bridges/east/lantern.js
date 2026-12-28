// Main gate and Second Bridge share this fitting. The four concave branch
// reflectors are swept surfaces. The opal panels emit only in the evening.
import {D,T,PI,TAU,standard,addBox,lightDot} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
let unit;
function lantern(){
 if(unit)return unit;
 let metal=new Soup(),opal=new Soup(),dark=0x80745c,rim=0xf4e4c1,tone=0xe0c79c;
 const pi=PI,spoke=(r,ang,y)=>[r*Math.cos(ang),y,r*Math.sin(ang)];
 // Each profile ring is [height, radius, colour of the strip above it].
 let shells=[
  [-.035,.241,dark],[.047,.241,0xa18e72],[.079,.208,0xc8b389],[.107,.161,rim],
  [.164,.149,0xccc3b2],[.199,.134,0xd5d3c9],[1.17,.118,0xb6ad9a],
  [1.235,.121,rim],[1.279,.099,dark],[1.312,.099,tone],[4.65,.069,tone],
  [4.689,.079,0xdecead],[5.268,.079,0xb4a589],[5.31,.101,rim],
  [5.408,.082,tone],[5.653,.04,0xe9d9b7],[5.722,.003,0]
 ];
 for(let i=1;i<shells.length;i++){
  let [lo,w,c]=shells[i-1],[hi,u]=shells[i];
  for(let j=0;j<8;j++){
    const a=(j+.5)*pi/4,b=a+pi/4;
    metal.quad(spoke(w,a,lo),spoke(u,a,hi),spoke(u,b,hi),spoke(w,b,lo),c)
  }
 }
 for(let j=0;j<4;j++){
   let angle=TAU*j/4,C=Math.cos(angle),S=Math.sin(angle);
   let P=(r,h,v=0)=>[C*r-S*v,h,C*v+S*r];
   // Leading edge, lower gold lip, recessed diffuser and dark gasket.
   let p=(t,u=0,y=0)=>{
     let w=.036+.119*Math.sin(pi*.656*t);
     let r=.034+.914*Math.pow(t,1.355);
     let h=5.124+.782*(1-Math.pow(1-t,1.938));
     return P(r,h+.043*u*u+y,w*u)
   };
   for(let i=0;i<9;i++){
    let t=i/9,u=(i+1)/9;
    for(let k of [-1,1]){
     metal.quad(p(t,0),p(t,k),p(u,k),p(u,0),tone);
     metal.quad(p(t,k),p(t,k,-.071),p(u,k,-.071),p(u,k),rim);
     metal.quad(p(t,k,-.071),p(t,.677*k,-.071),p(u,.677*k,-.071),p(u,k,-.071),0xb39c79);
     let mat=i>3&&i<8?opal:metal;
     mat.quad(p(t,0,-.071),p(u,0,-.071),p(u,.679*k,-.071),p(t,.679*k,-.071),mat===opal?0xffffff:dark)
    }
   }
   metal.quad(p(1,-1),p(1,-1,-.071),p(1,1,-.071),p(1,1),rim);
   // Open return strut and a short bridge occupying the centre of each fork.
   for(let i=0;i<6;i++){
    let q=i/6,u=(i+1)/6;
    let g=(t,v=.019,y=0)=>P(.062+.549*t,5.418+.428*t*t+y,v);
    for(let k of [-1,1])metal.quad(g(q,.019*k),g(u,.019*k),g(u,.019*k,-.032),g(q,.019*k,-.032),tone);
    metal.quad(g(q),g(q,-.019),g(u,-.019),g(u),rim)
   }
   for(let i=0;i<9;i++){
    let y=.231+i*.098;
    let top=P(.141-i*.0017,y+.021),base=P(.142-i*.0017,y-.018);
    for(let k of [-1,1])metal.tri(top,base,P(.14-i*.0017,y,.019*k),0x958f79)
   }
 }
 const finish=standard('二号桥 · 香槟色铝',0xffffff,.38,.424,{side:T.DoubleSide,vertexColors:true,envMapIntensity:.981});
 return unit={finish,metal:metal.toGeo(),opal:opal.toGeo()}
}
export function goldLight(b,x,y,z,az=0){
 let g=lantern();
 b.put(g.metal,g.finish,x,y,z,1,1,1,az);
 b.put(g.opal,'lamp',x,y,z,1,1,1,az,0xfff4da,false);
 addBox(x,y+.641,z,.271,1.284,.271,az,{group:'lamp'});
 addBox(x,y+3.336,z,.167,4.272,.167,az,{group:'lamp'});
 lightDot(x,y+5.33,z,19.82,10.8,0xffe6b9)
}
