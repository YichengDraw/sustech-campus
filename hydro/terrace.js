import {clippedRow} from '../src/pruned.js';
// Recessed southern entrance and planted retaining walls in surveys
// 915 and 916. All contact surfaces use the 39.25 m track datum.
import * as T from 'three';
import {H,D,standard} from '../src/base.js';
import {Soup} from '../src/geom.js';
import {mesh} from '../bridges/lake/kit.js';
import {at,p3,yaw,seedRand,distance,mix} from '../center/kit.js';
import {rail,steps} from '../center/parts.js';
import {garden} from '../bridges/lake/garden.js';
const light=0xb9b4a8,stone=0xb1a693;
const tint=(c,x)=>new T.Color(c).multiplyScalar(x);
const clip=x=>Math.max(0,Math.min(1,x));
const line=[[-555.699,273.376],[-521.599,268.986],[-473.866,264.042],[-440.741,267.239],[-411.359,272.677],[-403.23,274.928],[-393.329,280.757]];
function road(z){
 let i=1;
 while(i<line.length-1&&line[i][0]<z)i++;
 const [a,x]=line[i-1],[b,X]=line[i];
 return mix(x,X,(z-a)/(b-a))
}
function roadside(k,d,z,dh=0){
 const x=road(z)+d;
 return [x,H(x,z)-k.ground+dh,z]
}
function southwest(f,w,v){
 const z=f.p(-9,v)[1];
 return f.uv([road(z)+w,z])[0]
}
const ST=(u,v=0)=>[274.928+Math.cos(.067245)*u+Math.sin(.067245)*v,-403.23-Math.sin(.067245)*u+Math.cos(.067245)*v];
export function southStairs(f){
 const {k}=f;
 const y=35.72-k.ground,m=y+1.716,t=39.159-k.ground;
 const slab=(x,X,h)=>k.slab([ST(x,-5.628),ST(x,5.628),ST(X,5.628),ST(X,-5.628)],h,.232,0xb8b6b0,'slabs');
 slab(7.316,9.467,y);slab(13.027,14.395,m);slab(17.964,19.398,t);
 const opts={count:10,stone:0xb8b7b1,side:0xb0aca5,handrails:false,depth:.337};
 for(const [u,U,y0,y1] of [[9.45,13.042,y,m],[14.382,17.98,m,t]]){
   steps(k,ST(u),ST(U),11.20,y0,y1-y0,opts);
   for(let i=0;i<10;i++){
    let a=u+(U-u)*i/10,b=u+(U-u)*(i+1)/10,h=mix(y0,y1,(i+1)/10);
    for(let j=-4;j<=4;j++)if(j!==0){
      const p=ST((a+b)*.5,j*1.169+(i%2?.442:0));
      k.box(p,h+.001,.307,.0035,.009,0x8f8f89,'stone',.067245)
    }
   }
 }
 for(const d of [-1,1]){
   const q=5.67*d;
   for(const [u,U,y0,y1] of [[9.45,13.042,y,m],[13.042,14.382,m,m],[14.382,17.98,m,t]]){
    const A=ST(u,q),B=ST(U,q);
    k.panel(A,B,y0-.671,y1-.674,y0+.11,y1+.11,0xb8afa2,'stone',true);
    rail(k,A,B,y0+.116,{dy:y1-y0,height:.788,color:0x767e7b,dense:false});
   }
   for(let w=0;w<4;w++){
      const a=ST(8.947+.061*w,5.617),b=ST(8.947+.061*w,-5.617);
      k.wall(a,b,y+.002,.008,.037,0xada182,'stone',false,false);
   }
 }
}
function blocks(k,A,B,y0,y1,h0,h1,r){
 const L=distance(A,B),W=(y1-y0),out=(x,y,d)=>p3(at(A,B,x/L,d),y0+W*x/L+y);
 const h=Math.max(h0-y0,h1-y1);
 // Small stones laid freehand on a rising plinth, panorama 915. The core
 // is load-bearing and the facing stones are sunk into the mortar bed.
 k.panel(A,B,y0-.076,y1-.076,h0+.005,h1+.005,0xc8bda5,'stone',true);
 k.hit.collision([p3(A,y0),p3(B,y1),p3(B,h1),p3(A,h0)],[0,1,2,0,2,3]);
 if(h<.096||L<.101)return;
 // Clip a lightly jittered triangular lattice to this sloping wall, then
 // round the cell corners and chip the outer edges of its smaller face.
 const dx=.365,dy=.265,cloud=[];
 for(let row=0;row<Math.ceil(h/dy);row++){
   for(let n=0;n<Math.ceil(L/dx);n++){
    const u=(n+(row%2?.76:.28)+.61*(r()-.5))*dx;
    const v=(row+.48+.71*(r()-.5))*dy;
    if(v>mix(h0-y0,h1-y1,u/L)+.067)continue;
    cloud.push([u,v]);
   }
 }
 for(const [X,Y] of cloud){
  let cell=[[0,0],[L,0],[L,h1-y1],[0,h0-y0]];
  for(const [x,y]of cloud){
   if(Math.abs(x-X)>.866||Math.abs(y-Y)>.714)continue;
   let a=x-X,b=(y-Y)*1.39;
   if(a*a+b*b<1e-8)continue;
   const level=.5*((x+X)*a+(y+Y)*b);
   const next=[];
   for(let i=0;i<cell.length;i++){
    const [u,v]=cell[i],[s,t]=cell[(i+1)%cell.length];
    const p=u*a+v*b-level,q=s*a+t*b-level;
    if(p<=0)next.push([u,v]);
    if(p*q<0)next.push([mix(u,s,p/(p-q)),mix(v,t,p/(p-q))]);
   }
   cell=next;
   if(cell.length<3)break;
  }
  const n=cell.length;
  if(n<3)continue;
  let cx=0,cy=0;
  for(const p of cell){cx+=p[0]/n;cy+=p[1]/n}
  if(Math.max(...cell.map(([x])=>Math.abs(x-cx)))<.039)continue;
  const edge=[],front=[];
  const c=tint([0x9f8a74,0xb8a388,0xb09f84,0xaaa08d,0xb1a083,0x8f8173,0xb6a58d][Math.floor(r()*7)],.716+r()*.627);
  const height=.012+.014*r();
  for(let i=0;i<n;i++){
    const p=cell[i],q=cell[(i+1)%n],w=distance(p,q);
    if(w<.025)continue;
    for(const t of w<.14?[.5]:[.142,.833]){
      const x=mix(p[0],q[0],t)-cx,y=mix(p[1],q[1],t)-cy;
      const inset=.906-.095*r(),shave=inset*(.598+.3*r());
      edge.push(out(cx+x*inset,cy+y*inset,.001));
      front.push(out(cx+x*shave,cy+y*shave,height*(.62+.24*r())));
    }
  }
  if(edge.length<3)continue;
  const apex=out(cx,cy,height);
  for(let i=0,j=edge.length-1;i<edge.length;j=i++){
   const P=edge[j],Q=edge[i],U=front[j],V=front[i];
   k.face([P,Q,V,U],tint(c,.734+r()*.351),'stone');
   k.face([U,V,apex],tint(c,.871+r()*.242),'stone');
  }
 }
}
function clippedHedge(g,f,x,z,y,w,h,c,r){
 const u=x+(r()-.5)*w*.111,v=z+(r()-.5)*w*.153;
 g.mound(f.pt(u,y+.418*h,v),.611*w,h*.562,.533*w,f.a,c,13,0,true);
}
export function plantedSlope(f){
 const {k}=f,r=seedRand(495716);
 const g=garden(k,[277,-423],91751,67,248);
 for(let j=0;j<19;j++){
   let z=40.15+.565*j,x=-8.141+.095*(z-40),t=H(...f.p(x,z))-k.ground;
   const h=1.571+.907*r(),leaf=tint(0x6f9336,.861+.684*r());
   f.beam(x,t+.17,z,x-.238,t+h*.882,z+.031,.041,0x64533c,'stone');
   for(let n=0;n<6;n++){
    const a=n*2.396+r()*.718,u=x+Math.cos(a)*.632,b=z+Math.sin(a)*.624;
    const y=t+h*(.331+.117*n);
    f.beam(x,t+h*.38,z,u,y,b,.018,0x695437,'stone');
    g.mound(f.pt(u,y,b),.462+r()*.22,.429+r()*.296,.608,f.a,leaf,19,r()<.17?0xe6debb:0)
   }
   for(let j=0;j<3;j++){
    const u=x-1.576-j*.541;
    clippedHedge(g,f,u,z,t+.418,.787,.316+.128*(3-j)+r()*.162,j===0?0x809833:0x99ad42,r);
   }
 }
 // Three lifts of the planted slope. Their toes parallel Mingde Road
 // as far as the stair. Top edges stay clear of the platform handrails.
 const shore=(z,d)=>f.p(southwest(f,d,z),z);
 const border=(z,d)=>H(...shore(z,5.42))-k.ground;
 const heights=[.655,1.84,3.361];
 const offsets=[5.775,7.512,9.581,13.486];
 const begin=[44.684,47.479,51.741];
 const end=[75.95,76.05,75.98];
 function rise(z,i){
   if(i<0)return -.121;
   return heights[i]*clip((z-begin[i]+.136)/(i===2?5.376:3.672))
 }
 for(let level=0;level<3;level++){
   let d=offsets[level],D=offsets[level+1],start=begin[level],stop=end[level],N=Math.ceil((stop-start)/2.7);
   for(let i=0;i<N;i++){
     const a=mix(start,stop,i/N),b=mix(start,stop,(i+1)/N),A=shore(a,d),B=shore(b,d);
     let y0=border(a),y1=border(b);
     const lo=rise(a,level),hi=rise(b,level);
     const top0=y0+lo,top1=y1+hi;
     if(Math.max(lo,hi)>.09)blocks(k,A,B,y0+Math.min(lo-.051,rise(a,level-1)-.03),y1+Math.min(hi-.051,rise(b,level-1)-.03),top0,top1,r);
     const top=(x,z)=>mix(top0,top1,clip((f.uv([x,z])[1]-a)/(b-a)));
     k.slab([A,B,shore(b,D+.056),shore(a,D+.056)],top,.222,0x687535,'leaf',[],{cast:false,side:'stone',edge:0x958e79});
     for(let j=0;j<5;j++){
       const z=mix(a,b,(j+.5)/5),x=southwest(f,d+.39,z);
       const h=top(...f.p(x,z));
       for(let l=0;l<(level===0?2:3);l++){
         const color=level===2?0x91a542:level===1?0x57952a:0x729931;
         clippedHedge(g,f,x+l*.548,z,h,.822,.448+level*.081+r()*.11,tint(color,.76+r()*.44),r)
       }
       if(level===2&&j%2===0)g.mound(f.pt(x+1.47,h+.355,z),.557,.493,.685,f.a,0x48602a,14,r()<.55?0xc44937:0);
     }
   }
   const X=shore(stop,d),Y=shore(stop,D+.063),h=border(stop)+rise(stop,level);
   blocks(k,Y,X,border(stop)-.247,border(stop)-.247,h,h,r);
 }
 // A narrow maintenance ramp separates the clipped yellow-green lawn
 // from the stepped hedge. Thin galvanised balusters follow its rake.
 const x0=-12.128,x1=-11.069,z0=44.483,z1=48.144;
 const A=f.p(x0,z0),B=f.p(x1,z1),y0=H(...A)-k.ground+.066,y1=y0+.643;
 const C=f.p(-9.957,z1),corner=f.p(-11.048,z0);
 const ramp=(x,z)=>mix(y0,y1,clip((f.uv([x,z])[1]-z0)/(z1-z0)));
 k.slab([A,B,C,corner],ramp,.143,0xb1a48e,'stone',[],{cast:true});
 blocks(k,A,B,y0-.142,y0+.031,y0-.017,y1-.107,r);
 const railTop=.785;
 k.rod(p3(A,y0+railTop),p3(B,y1+railTop),.014,0x888882,'alum');
 for(let i=0;i<=23;i++){
   const t=i/23,x=mix(x0,x1,t),z=mix(z0,z1,t),y=mix(y0,y1,t);
   f.beam(x,y-.054,z,x,y+railTop,z,.0096,0x938e7f,'alum','round')
 }
 // Tap and coiled garden hose at the public side of the planting bed.
 f.ctr(-11.647,y0+1.017,45.832,.181,.352,.171,0x2f704e,'stone',0,true);
 f.ctr(-11.724,y0+1.177,45.833,.054,.037,.198,0xc2d285,'stone');
 f.beam(-11.667,y0+.155,45.845,-11.667,y0+1.112,45.845,.017,0x375540);
 const tube=(u,v,y=.023)=>[u,low(u,v)+y,v];
 function low(u,v){return H(...f.p(u,v))-k.ground}
 const route=[[-11.739,y0+1.034,45.851],[-11.772,y0+.877,45.633],[-11.96,y0+.347,45.134],
  tube(-12.076,44.67),tube(-12.514,44.301),tube(-13.087,43.955),tube(-13.554,43.774)];
 for(let i=0;i<=32;i++){
   const a=i*.25+.262;
   route.push(tube(-13.993+.534*Math.cos(a),43.722+.896*Math.sin(a),.03+i*.00052))
 }
 for(let i=0;i<=21;i++)route.push(tube(southwest(f,4.064,44.752+.627*i),44.752+.627*i));
 for(let i=1;i<route.length;i++)f.beam(...route[i-1],...route[i],.014,0xdc862d,'rubber','round');
 // Slope up under the two white piers, meeting the clipped hedges.
 const draw=(x,z)=>f.p(southwest(f,x,z),z);
 k.slab([draw(5.747,39.691),draw(5.747,44.619),draw(8.04,45.524),draw(8.04,39.799)],
  (x,z)=>H(road(z)+5.52,z)-k.ground+.091+clip((x-road(z)-5.748)/2.295)*.724,.098,0x8d9b53,'leaf',[],{cast:false});
 const grass=new Soup();
 const grassNode=(u,v)=>{
   const z=mix(39.799,mix(44.619,45.524,u),v),d=5.747+2.293*u;
   const [x,t]=draw(d,z),h=H(road(t)+5.52,t)-k.ground+.103+u*.724;
   return [x,h,t]
 };
 for(let i=0;i<4;i++)for(let j=0;j<9;j++){
    const at=(x,v)=>grassNode((i+x)/4,(j+v)/9);
    grass.quad(at(0,0),at(0,1),at(1,1),at(1,0),tint(0xb6c785,.907+r()*.167),.159,.129,.159*j,.129*i);
 }
 const material=standard('westStandSward',0xffffff,.908,.008,{map:D.tex.meadow,vertexColors:true});
 mesh(k,grass,material,'松禾 · 门前草坪',false,97,f.p(-11,44));
 for(let j=0;j<13;j++)for(let i=0;i<2;i++){
   const v=39.983+.405*j,x=southwest(f,7.617+.437*i,v);
   const h=H(...f.p(x,v))-k.ground+.674;
   clippedHedge(g,f,x,v,h,.747,.602,0x9eb434,r)
 }
 for(let j=0;j<5;j++)for(let w=0;w<3;w++)clippedHedge(g,f,-8.007+w*.882,51.236+j*.397,-2.863,.939,1.024,0x688731,r);
 g.finish();
}
export function streetHedge(f){
 const {k}=f;
 const line=(u,d,h)=>{
    const z=-522.651+u,cp=road(z)-5.974;
    return [cp+d,H(cp,z)-k.ground+.022+h,z]
 };
 clippedRow(k,line,85.627,.907,u=>.716+.041*Math.sin(u*.593)+.019*Math.sin(u*2.094),98871,0x95b147);
 for(const z of [-471.99]){
   const [x,h]=roadside(k,-4.96,z),p=[x,z],mint=0x686f72;
   k.cyl(p,h+.141,.137,.286,0x616b70,'alum',true,true);
   k.cyl(p,h+3.513,.084,7.03,mint,'alum',true,true);
   k.cyl(p,h+5.784,.106,.147,0x777e82,'alum');
   for(const dz of [-.062,.062]){
    k.rod(p3([x,z+dz],h+6.324),[x+1.816,h+6.891,z+dz],.03,mint,'alum');
    k.rod(p3([x,z+dz],h+6.803),[x+2.092,h+6.969,z+dz],.042,mint,'alum')
   }
   k.box([x+2.095,z],h+6.977,.824,.143,.286,0x464e55,'alum',0,true);
   k.box([x+2.173,z],h+6.901,.627,.029,.232,0xf4dca6,'lamp',0,false);
 }
}

