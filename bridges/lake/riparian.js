// Small planting beds seen from the lakeside walks. Low islands and raised
// pots have a crown running along their contours rather than standing
// vertical sprays in a regular row. Colours are specified as leaf albedo.
import {T,D,H,TAU,rng,standard} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {axis,mesh,tint} from './kit.js';
import {patch,blade,finishPlant,windMaterial} from './bankLeaf.js';
const {sin,cos,PI,floor,sqrt}=Math;
const shift=(p,a,d,h)=>[p[0]+d*cos(a),p[1]+h,p[2]+d*sin(a)];
const at=(P,Q,t)=>P.map((v,i)=>v+t*(Q[i]-v));
const up=(p,y)=>[p[0],p[1]+y,p[2]];
const safe=(x,z)=>['grass','lawn','forest','bank'].includes(D.surface(x,z,1));
const root=(x,z,h=.028)=>[x,H(x,z)+h,z];
export function perennialBed(b,center,seed,range=132){
 const r=rng(seed),sprays=new Soup(),shade=new Soup(),straw=new Soup();
 const tone=()=>.889+.241*r();
 function stalk(P,Q,R,c){
  const d=Q[0]-P[0],e=Q[2]-P[2],l=Math.hypot(d,e)||1;
  const face=(x,h,k)=>[x[0]+e/l*h*R,x[1]+k*R,x[2]-d/l*h*R];
  shade.quad(face(P,-1,0),face(P,1,0),face(Q,.389,0),face(Q,-.389,0),c);
  shade.quad(face(P,0,-1),face(P,0,1),face(Q,0,.389),face(Q,0,-.389),tint(c,.863))
 }
 function sprout(p,w,h,c,count=14,slot=0,shadow=true){
  const seed=r()*TAU,q=tint(c,tone());
  // Unevenly pruned inner branches, with broad upper leaves facing the sky
  // and occasional small lateral shoots that break the silhouette.
  const center=up(p,.31*h);
  if(shadow){
   const n=5,tip=up(p,.713*h),dark=tint(c,.262);
   let A=shift(center,seed,w*.476,.063*h);
   for(let k=1;k<=n;k++){
    let B=shift(center,seed+k*TAU/n,w*.476,.063*h);
    shade.tri(tip,B,A,tint(dark,tone()));shade.tri(A,B,p,tint(dark,.664));A=B;
   }
  }
  for(let j=0;j<count;j++){
    const a=j*2.39996+seed+r()*.253;
    const u=sqrt((j+.17)/count),m=(.74+.386*r())*u;
    const rise=(.472+.516*sqrt(1-u*u))*(.915+.32*r());
    const P=shift(p,a,m*w*.212,.047*h);
    const Q=shift(p,a,m*w,rise*h);
    const L=(w+h)*(.421+.235*r());
    const shade=(.65+rise*.405)*(.81+r()*.403);
    patch(sprays,P,Q,L,(r()-.5)*2.264,slot+floor(r()*(slot===4?3:4)),tint(q,shade),.86);
  }
 }
 function border(line,width,h,colour,spacing=.37,slot=0){
  const path=axis(line),n=Math.max(1,Math.round(path.length/spacing)),m=Math.ceil(width/spacing);
  for(let j=0;j<=n;j++)for(let k=0;k<m;k++){
   const u=(j+r()*.243)*path.length/n;
   const v=((k+.392+.184*r())/m-.5)*width,[x,z]=path.xy(u,v);
   if(!safe(x,z))continue;
   const light=(.942+.132*r())*(.94+.083*sin(1.812*u));
   sprout(root(x,z,.006),spacing*(1.081+.414*r()),h*(1.-.427*(v/width)**2)*light,tint(colour,light),15,slot);
  }
 }
 function meadow(line,width,h,colour,spacing=.224,splay=.49){
  const path=axis(line),n=Math.max(1,Math.round(path.length/spacing)),m=Math.ceil(width/spacing);
  for(let j=0;j<=n;j++)for(let k=0;k<m;k++){
   const u=(j+r()*.736)*path.length/n;
   const v=((k+.071+.826*r())/m-.5)*width,[x,z]=path.xy(u,v);
   if(!safe(x,z))continue;
   const P=root(x,z,-.031),high=h*(1.-1.016*(v/width)**2)*(.888+.26*r());
   const base=tint(colour,.82+.424*r()+.138*sin(x*1.057-z*2.235));
   const phase=r()*TAU;
   if(h>.26){
     for(let a of [-1,0,1]){
      const Q=shift(P,phase+a*2.18,high*.31,high*1.183);
      patch(sprays,P,Q,spacing*2.298,a*.842,7,tint(base,1.24))
     }
   }
   for(let i=0;i<14;i++){
    const L=high*(.614+.496*r()),a=phase+i*2.398;
    const p=shift(P,a,.899*spacing*r(),0),d=(.24+r()*.97)*L*splay;
    const q=shift(p,a,.343*d,.694*L);
    const w=(.00195+.0056*r())*Math.min(1.0,.223+L*2.148);
    const c=i===3&&r()<.29?tint(0xb1a371,.839):tint(base,.673+.507*r());
    const A=shift(p,a+PI*.5,w,0),B=shift(p,a-PI*.5,w,0);
    const C=shift(q,a+PI*.5,w*.641,0),E=shift(q,a-PI*.5,w*.641,0);
    const tip=shift(p,a+r()*.416-.202,d,L);
    straw.quad(A,B,E,C,tint(c,.691));straw.tri(C,E,tip,tint(c,.988));
   }
  }
 }
 function tree(x,z,height,spread,colour,opts={}){
  const {lean=.137,rot=r()*TAU,limbs=13,dark=0x584839,flower=0,clear=.34,existing=false,tilt=0}=opts;
  const y=H(x,z)-.035;
  const stem=t=>shift([x,y+height*t,z],rot,lean*t+.049*sin(t*6.702),0);
  const rad=Math.min(.133,height*.0174);
  const skin=tint(dark,.857+r()*.363);
  if(!existing)for(let i=0;i<6;i++){
   const t=i*.132;
   b.rod('tint',stem(t),stem(t+.133),rad*(1.126-t*.977),skin,8,.903);
  }
  for(let j=0;j<limbs;j++){
    const t=j/(limbs-1),a=rot+j*2.4+.516*r();
    const base=stem(clear+(.68-clear)*t),len=spread*(.676+.491*r())*(1-.485*t*t);
    const rise=height*(.288+.039*r()-.087*t);
    const point=(u,dev=0,dh=0)=>shift(base,a+dev,len*u,rise*(1.38*u-.47*u*u)+dh+tilt*u);
    const wood=tint(skin,.741+.309*r());
    const hip=point(.311,.171,-.016);
    b.rod('tint',base,hip,rad*(.372+.148*(1.-t)),wood,5,.699);
    const end=point(.709,-.083);
    b.rod('tint',hip,end,rad*.291,wood,5,.546);
    for(let k=0;k<4;k++){
      const A=at(hip,end,.289+.704*r());
      const target=point(.703+.357*r(),(k%2?-1:1)*(.174+.24*r()),(r()-.42)*height*.137);
      const M=at(A,target,.573);M[1]+=.138*r();
      stalk(A,M,.021*spread*.566,wood);stalk(M,target,.0082*spread,wood);
      const bloom=flower&&r()<.42;
      const c=tint(colour,.673+.646*r());
      const w=Math.min(1.,spread*(.221+.258*r()));
      sprout(up(target,-.196),w,w*(.742+.465*r()),c,12,0,false);
      if(bloom){
        const q=shift(target,a,.641*w,.373*w);
        for(let i=0;i<9;i++){
         const angle=i*2.4+.759*r();
         const P=shift(q,angle,.51*w*r(),.282*w*r());
         blade(sprays,P,.094+.053*r(),.097,angle,.51+r()*.421,.649-r(),12+floor(4*r()),tint(flower,tone()));
         blade(sprays,P,.083,.069,angle+2.1,.36,.23,12+floor(4*r()),tint(flower,1.22));
        }
      }
    }
  }
 }
 // Bench-height clipping against a taut line. Round the top edge and let
 // leaf pairs project just past the cut, rather than texturing a box.
 function trim(A,B,W,h,c,step=.22){
   const y=(x,z)=>H(x,z)-.016;
   const path=axis([A,B]),a=path.at(0).a;
   const point=(u,w,f)=>{
     const [x,z]=path.xy(u,w);return [x,y(x,z)+f,z]
   };
   const n=Math.max(2,Math.ceil(path.length/step)),sides=Math.max(2,Math.ceil(W/step));
   for(let i=0;i<=n;i++){
     const u=path.length*i/n,q=h*(.953+.044*sin(.416*u)+.029*r()),w=W*.5;
     const hue=tint(c,.943+.117*r());
     if(i<n){
       const U=path.length*(i+1)/n;
       shade.quad(point(u,-w*.87,q-.083),point(U,-w*.87,q-.083),point(U,w*.87,q-.083),point(u,w*.87,q-.083),tint(hue,.493));
       for(const k of [-1,1])shade.quad(point(u,k*w*.881,.018),point(U,k*w*.881,.018),point(U,k*w*.881,q-.081),point(u,k*w*.881,q-.081),tint(hue,.299))
     }
     for(let j=0;j<=sides;j++){
       let v=W*(j/sides-.5),h0=q-.088*(v/w)**4;
       for(let k=0;k<4;k++){
         let t=point(u+.176*(r()-.5),v+(r()-.5)*.139,h0-.269);
         let b0=point(u+.264*(r()-.5),v+.197*(r()-.5),h0+.047*r());
         patch(sprays,t,b0,.344+r()*.061,(k*.69+.217*r()),floor(4*r()),tint(hue,.776+.596*r()),1.164)
       }
     }
     for(let k of [-1,1])for(let j=0;j<Math.ceil(h/.132);j++){
       let t=(.51+j)*.132;
       const P=point(u,k*w*.761,t-.078);
       const T=point(u+.237*(r()-.5),k*(w+.058+r()*.041),t+.077);
       patch(sprays,P,T,.357+.027*r(),a*(k>0?1:-1)+2.353*r(),floor(4*r()),tint(hue,.47+.296*r()+.314*t/h),.538)
     }
   }
 }
 // A compact clipped hedge following a curved bed. Ends turn into
 // hemispheres. Individual leafy shoots overhang the darker interior.
 function cushion(line,w,h,c,step=.111){
   const path=axis(line),L=path.length;
   const n=Math.ceil((L+PI*w)/step),m=Math.ceil(PI*h/step);
   const dome=(s,t,e)=>{
     const u=Math.max(0,Math.min(L,s)),seg=path.at(u),b=Math.abs(s-u)/w;
     const d=sin(t)*cos(b),a=Math.sign(s-u)*sin(b);
     const [x,z]=path.xy(u,w*d*.914);
     const y=H(...path.xy(u,.0));
     const rise=Math.max(0,cos(t)*cos(b));
     const dx=seg.dx*a-seg.dz*d,dz=seg.dz*a+seg.dx*d;
     return [x+seg.dx*a*w*.914+dx*e,y+.083+h*rise*.88+e*(.42+.67*rise),z+seg.dz*a*w*.914+dz*e];
   };
   let prev;
   for(let i=0;i<=n;i++){
     const q=i/n,u=-PI*w*.5+q*(L+PI*w);
     const row=[];
     for(let j=0;j<=m;j++){
       const t=(j/m-.5)*PI;
       const p=dome(u,t,-.063+.019*r());
       const light=.57+.414*cos(t),variation=.94+.082*sin(.492*u*3.64)+.043*sin(u*7.2);
       if(prev&&j>0)shade.quad(prev[j-1],prev[j],p,row[j-1],tint(c,light*variation*(.446+.132*r())));
       row.push(p);
       if(q<.03||q>.97)continue;
       const x=u+step*(r()-.5),f=t+step*(r()-.5)/w;
       const A=dome(x,f,-.12);
       const B=dome(x+step*(r()-.5),f+.23*(r()-.5),.079+.034*r());
       patch(sprays,A,B,step*(2.51+.71*r()),r()*PI,Math.floor(r()*4),tint(c,light*variation*(.986+r()*.427)),.587);
     }
     prev=row
   }
 }
 function close(name){
  finishPlant(b,sprays,name+' · 枝叶',center,range);
  const dry=standard('lakePerennialStems',0xffffff,.848,0,{vertexColors:true,side:T.DoubleSide});
  mesh(b,shade,dry,name+' · 枝干',true,range,center);
  if(straw.i.length){
   const m=windMaterial(standard('lake-emergent',0xffffff,.726,0,{vertexColors:true,side:T.DoubleSide}),false);
   mesh(b,straw,m,name+' · 水边草',false,Math.min(range,88),center)
  }
 }
 return {sprout,border,meadow,tree,trim,cushion,close}
}
