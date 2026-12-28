// A continuous clipped hedge, plus leafy shoots on top, shoulders and sides.
// Plant details share the host's branch textures and near-distance layer.
import {V,D,T,PI,TAU,col,rng,lerp,standard} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {crownCard,leaves} from '../../src/vegetation.js';

function beds(g){return g.beds??={body:new Soup(),twig:new Soup(),spray:new Soup(),flowers:new Soup()}}
function branch(s,base,tip,w,k,tint){
 const core=V(...base);core.y-=.231;
 crownCard(s,V(...base),V(...tip),w,k,tint,core)
}

export function hedge(G,l,u,v,w,d,height,seed=610){
 const {body,twig}=beds(G),r=rng(seed),n=Math.ceil(w/.354),m=Math.max(3,Math.ceil(d/.356));
 const near=height<.3,shine=near?0xc4ba84:0xd1c97a;
 const cols=[[-.99,.06],[-1,.42],[-.925,.74]];
 for(let j=0;j<=m;j++)cols.push([-.791+1.582*j/m,1]);
 cols.push([.925,.74],[1,.42],[.99,.06]);
 let prev;
 const f=(x,z)=>height*(.884+.049*Math.sin(4.46*x+2.01*z)+.027*Math.sin(8.82*z-1.342*x)+.037*Math.sin(2.87*x-3.851*z));
 const soil=(x,z,h)=>l.floor(u+x,v+z,h);
 for(let i=0;i<=n;i++){
   const x=w*(i/n-.5),rim=i===0||i===n;
   const row=cols.map(([side,p])=>{
     const z=d*.5*side*(rim?.906:1),y=f(x,z)*p;
     return soil(x,z,y*(rim?.836:1)+.038*(r()-.5)-.033)
   });
   if(prev)for(let j=1;j<row.length;j++){
     let dist=(cols[j][0]-cols[j-1][0])*d*.5+Math.abs(cols[j][1]-cols[j-1][1])*height;
     body.quad(prev[j-1],prev[j],row[j],row[j-1],col(0x81b84a).multiplyScalar(.197+.527*cols[j][1]+.136*r()),dist/.82,w/n/.84,j*.28,x/.84)
   }
   if(rim)for(let k=1;k<row.length;k++)body.tri(row[k-1],row[k],soil(x,0,.026),0x658c47);
   prev=row
 }
 const count=Math.ceil((d*w+(w+d)*height*1.6)*(near?66:39));
 for(let j=0;j<count;j++){
   let x=w*(r()-.5),z=d*(r()-.5),ax=0,az=0;
   if(j%13===0){ax=x>0?1:-1;x=w*.483*ax}
   else if(r()>.59&&height>.22){
      if(r()<w/(w+d)){az=z>0?1:-1;z=d*.46*az}
      else{ax=x>0?1:-1;x=w*.484*ax}
   }
   const L=near?.135+r()*.138:.236+r()*.246;
   let end=f(x,z)+r()*.08;
   if(ax||az)end*=.27+.737*r();
   else if(Math.abs(z)>.407*d||Math.abs(x)>.47*w)end*=.84;
   const q=TAU*r(),xx=x+L*(.324*Math.cos(q)+.32*ax),zz=z+L*(.324*Math.sin(q)+.32*az);
   const a=soil(x,z,end-.56*L),b=soil(xx,zz,end+.435*L);
   const tint=col(shine).multiplyScalar((.68+.648*r())*(ax||az?.675:1));
   branch(twig,a,b,L*(.91+.24*r()),(r()-.5)*PI,tint)
 }
}

function bloom(s,l,u,v,y,r,scale){
 const center=l(u,v-.022,y),phase=r()*TAU;
 const pos=(t,q=1)=>l(u+scale*q*Math.cos(t),v+scale*.18*Math.cos(t*5)*q,y+scale*q*Math.sin(t));
 for(let i=0;i<10;i++){
   let a=phase+i*PI/5,b=phase+(i+1)*PI/5;
   s.tri(center,pos(a,.41),pos(b,.41),0x6c316b);
   s.quad(pos(a,.41),pos(a,i%2?.84:1),pos(b,i%2?1:.84),pos(b,.41),col(0xbc83cb).multiplyScalar(.78+.55*r()))
 }
}
export function creeper(G,l,Y){
 const {body,spray,twig,flowers}=beds(G),r=rng(4477),fix=l.fix(0,0,Y);
 const low=x=>2.103+.103*Math.cos(2.84*x+.62)+.088*Math.sin(5.15*x)+.042*Math.sin(11*x)-.311*Math.pow(Math.abs(x)/2.21,4);
 const high=x=>2.706+.05*Math.sin(3.14*x)+.069*Math.cos(x*4.77)+.033*Math.sin(13.57*x);
 function cluster(left,right,lo,hi,depth,thickness){
   let n=Math.ceil((right-left)/.133),prev;
   for(let i=0;i<=n;i++){
     let x=left+(right-left)*i/n,h=hi(x)+.031*r(),y=lo(x)-.034*r(),v=depth+r()*.075;
     let back=depth-thickness,margin=i===0||i===n?.098:0;
     const rec=[[back+.04,y],[v-.034,y+margin],[v+.037,lerp(h,y,.53)],[v-.017,h-margin],[lerp(v,back,.47),h+.045-margin],[back,h-.042-margin],[back-.029,lerp(h,y,.53)],[back+.04,y]];
     const row=rec.map(([z,t])=>fix(x,z,t));
     if(prev)for(let j=1;j<row.length;j++){
       body.quad(prev[j-1],row[j-1],row[j],prev[j],col(0x58864d).multiplyScalar(.379+.4*r()),.14,.355,x,j*.286)
     }
     if(i===0||i===n)for(let j=1;j<row.length;j++)body.tri(row[j-1],row[j],fix(x,v-.129,.5*(y+h)),0x426639);
     prev=row;
     for(let j=0;j<Math.ceil(9+12*(h-y));j++){
       const k=r(),t=j%6===0?y+.032:j%6===1?h-.086:lerp(y,h,k),q=x+(r()-.5)*.234;
       const tip=t+(t>h-.134?.154:-.146)+.15*(r()-.5);
       let z=t>h-.144?v-r()*thickness:v;
       let tint=col(0x94ae8b).multiplyScalar(.58+.65*r());
       branch(j%3?spray:twig,fix(q,z-.12,t+.015),fix(q+r()*.213-.114,z+.106+r()*.086,tip),.265+r()*.11,(r()-.5)*2.9,tint)
     }
   }
 }
 cluster(-2.213,2.213,low,high,.378,.692);
 for(let s of [-1,1]){
   cluster(2.093*s-.144,2.093*s+.144,()=>.14,()=>2.481,.38,.396);
   cluster(s<0?-3.816:2.203,s<0?-2.18:3.694,x=>1.025+.167*Math.cos(x*4)-.051*Math.sin(x*9),x=>1.494+.086*Math.sin(3*x),.149,.283)
 }
 // Hanging stems bend off the stone independently; leave both inscriptions readable.
 for(let j=0;j<24;j++){
   let x=(r()-.5)*4.23;
   let L=(Math.abs(x)>1.485?.226+.661*r():.097+.173*r());
   if(j===0){x=1.262;L=1.657}
   if(j===1){x=1.731;L=1.045}
   const y=low(x)+.039,phase=r()*TAU,n=Math.ceil(L/.089);
   const P=t=>[x+.071*Math.sin(t*3.66+phase)+.096*t,.49-.172*t+.05*Math.sin(t*7.02+phase),y-L*t];
   for(let i=0;i<n;i++){
     const a=P(i/n),b=P((i+1)/n),p=fix(...a),q=fix(...b);
     G.fine.rod('white',p,q,.0052,0x464932,5,1,false);
     let d=i%2?.082:-.083;
     branch(spray,p,fix(b[0]+d,b[1]+.084,b[2]-.067),.154,.28*Math.sin(i),col(0x97b691).multiplyScalar(.82+.48*r()))
   }
 }
 for(let k=0;k<15;k++){
   let x=(r()-.5)*7.12,side=Math.abs(x)>2.18,y=side?1.17+.35*r():Math.min(2.617,low(x)+.143+.29*r());
   for(let j=0;j<1+Math.floor(3*r());j++)bloom(flowers,fix,x+.224*(r()-.5),side?.394:.672,y+.208*(r()-.5),r,.036+.034*r())
 }
}
export function foliage(G){
 const {body,twig,spray,flowers}=beds(G);
 const mass=standard('东门绿篱内叶',0xffffff,.98,0,{map:D.tex.meadow,vertexColors:true,side:T.DoubleSide});
 mass.color.setRGB(1.26,1.24,.92);
 if(body.i.length)G.b.group.add(body.toMesh(mass));
 if(twig.i.length)G.fine.group.add(twig.toMesh(leaves('oak'),false));
 if(spray.i.length)G.fine.group.add(spray.toMesh(leaves('ash'),false));
 if(flowers.i.length)G.fine.group.add(flowers.toMesh(standard('东门紫花',0xffffff,.69,.01,{side:T.DoubleSide,vertexColors:true}),false))
}
