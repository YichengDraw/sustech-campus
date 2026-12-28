// The trees themselves come from the campus tree renderer. Only the shallow
// bed, fallen leaves and bamboo guy poles are needed in the western courts.
import {rand,TAU} from '../science/kit.js';
import {A,C} from './frame.js';

function stain(K,x,z,y,r,tint){
 const v=(a,b)=>[x+a,K.Y(x+a,z+b)+y,z+b];
 K.face('shadow',v(-r,r),v(r,r),v(r,-r),v(-r,-r),tint)
}
export function treeFoot(K,x,z,h,planted=false,bank=false){
 const y0=bank?.128:0,seed=Math.floor((x+1123.4)*937+(z+472.9)*83);
 const r=rand(seed),y=K.Y(x,z)+y0;
 const at=(a,s,t)=>[x+s*Math.cos(a),y+t,z+s*Math.sin(a)];
 stain(K,x,z,y0+.023,planted?1.256:1.744,0x302218);
 // Uneven exposed soil, flush with the interpolated terrain beneath the roots.
 const n=13,edge=[];
 for(let i=0;i<n;i++){
   const a=i*TAU/n,p=at(a,.39+.207*r(),.006);
   p[1]=K.Y(p[0],p[2])+y0+.009+r()*.01;
   edge.push(p)
 }
 for(let i=0;i<n;i++){
   const a=i*TAU/n,b=(i+1)*TAU/n;
   const p=at(a,.038,.066),s=at(b,.038,.066);
   K.face('soil',edge[i],p,s,edge[(i+1)%n],K.tint(0x64513b,.681+.43*r()))
 }
 for(let i=0;i<(planted?30:14);i++){
   const a=r()*TAU,d=.193+1.181*r()**1.6,b=r()*TAU;
   const [X,_,Z]=at(a,d,0),dy=K.Y(X,Z)+y0+.019+Math.max(0,.594-d)*.086;
   const L=.038+.039*r(),w=L*(.26+.217*r()),c=Math.cos(b),s=Math.sin(b);
   const p=(u,v,m)=>[X+u*c-v*s,dy+m,Z+u*s+v*c];
   const tint=K.tint([0x945931,0xb3813d,0x86632c,0x8b8236,0x876343][Math.floor(r()*5)],.773+r()*.384);
   K.face('soil',p(-L,0,.006),p(-.18*L,w,0),p(L,0,.008),p(.34*L,-w,0),tint)
 }
 if(!planted)return;
 const tie=1.726+.439*r(),rot=r()*TAU;
 for(let i=0;i<3;i++){
   const a=TAU*i/3+rot+r()*.129,k=.839+.161*r();
   const low=at(a,k,0),high=at(a,.094,tie+.113),foot=at(a,k-.025,.166);
   low[1]=K.Y(low[0],low[2])+y0-.063;
   K.beam('bark',low,high,.044,0x997e5d,.721,7);
   K.beam('bark',low,foot,.052,0x5e4a37,.915,7);
   stain(K,low[0],low[2],y0+.011,.196,0x2c2119)
 }
 for(let a of [tie-.087,tie-.026,tie+.026])K.beam('trim',[x,y+a,z],[x,y+a+.028,z],h*.018+.031,0x3b3830,1,9);
}
export function hydrants(K){
 // 169 has a hydrant in each lawn. The smaller group at 177 is on the garden edge.
 for(const [frame,u,v] of [[A,65.981,33.272],[A,66.305,31.748],[A,66.274,30.331],[A,65.91,50.851],[C,71.525,-2.54],[C,71.544,-3.178],[C,71.537,-3.777]]){
   const [x,z]=frame.p(u,v),y=K.Y(x,z)+(frame===A?.127:.034);
   const p=(h,d=0)=>[x+d*Math.cos(frame.a),y+h,z-d*Math.sin(frame.a)];
   const cyl=(a,b,r,col=0xac291b,m=1)=>K.beam('trim',p(a),p(b),r,col,m,12);
   stain(K,x,z,.142,.526,0x382619);
   cyl(-.05,.089,.127,0x514b41);cyl(.069,.746,.066);cyl(.732,.782,.107);
   cyl(.78,.897,.101,0xc4301f,.326);
   for(const d of [-1,1]){
     const a=frame.a,point=(r,h)=>[x+Math.sin(a)*r*d,y+h,z+Math.cos(a)*r*d];
     K.beam('trim',point(.055,.697),point(.135,.697),.038,0xaf2115,1,8);
     K.beam('rail',point(.129,.697),point(.144,.697),.047,0x947a5f,1,8)
   }
   cyl(.893,.925,.028,0xab8a59);
   cyl(.41,.44,.075);cyl(.613,.703,.069,0xe3ca8c);
   K.beam('trim',p(.681,.033),p(.681,.171),.064,0xac261a,1,12);
   K.beam('rail',p(.681,.164),p(.681,.191),.073,0xbca987,1,9);
   K.collision(x,y+.414,z,.191,.842,.19)
 }
}
export function stoneSeatShadow(J,x,z,y){
 J.floor('shadow',x-.701,z-1.903,x+.701,z+1.903,y+.017,0x423424,1.402,3.806,0,0)
}
