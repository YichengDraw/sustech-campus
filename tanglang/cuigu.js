// Public park in the municipal photograph set 10808617 (智园翠谷). The
// loop, tower silhouettes and the visible row of posts are fitted together
// in tools/cuiPose.py. Height is the site's working datum, not a survey.
import * as T from 'three';
import {parkWays} from './whiteSteps.js';
import {westPark} from './westPark.js';
import {frame,texture} from '../gym/frame.js';
import {at,distance,seedRand,mix,edgeLoop,p3,yaw} from '../center/kit.js';
import site from './cuiSite.json';
import hillside from './cuiPlant.json';
import {shade} from './mesh.js';
import {bench} from './arcade.js';
const pi=Math.PI,tau=2*pi;
const steel=0x505c59,stone=0xb2afa8,gold=0xe2c594,lime=0x849665,off=0xe5e5df;
const cap=0x765746,trim=0x9b9b96,concrete=0x9e9e93;
function fieldstone(c,w,h){
 // Jittered, clipped Voronoi stones. Neighbouring cells at the texture
 // border share the same sites, so the irregular joints are seamless.
 const random=seedRand(8951),M=13,s=w/M;
 const points=Array.from({length:M*M},()=>[random()*1.024,random()*1.024,random()]);
 const point=(x,z)=>{
  const [a,b,d]=points[((z+M)%M)*M+(x+M)%M];return [x+a,z+b,d];
 };
 function clip(p,x,z,X,Z){
  const u=X-x,v=Z-z,k=.5*(X*X+Z*Z-x*x-z*z),out=[];
  for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length],r=u*a[0]+v*a[1]-k,d=u*b[0]+v*b[1]-k;
   if(r<0)out.push(a);
   if(r*d<0)out.push([mix(a[0],b[0],r/(r-d)),mix(a[1],b[1],r/(r-d))]);
  }
  return out;
 }
 c.fillStyle='#514d42';c.fillRect(0,0,w,h);c.lineJoin='round';
 for(let j=-1;j<=M;j++)for(let i=-1;i<=M;i++){
  const [x,z,t]=point(i,j);
  let shape=[[x-2,z-2],[x+2,z-2],[x+2,z+2],[x-2,z+2]];
  for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){
   if(u||v)shape=clip(shape,x,z,...point(i+u,j+v));
  }
  c.beginPath();shape.forEach(([a,b],n)=>n?c.lineTo(a*s,b*s):c.moveTo(a*s,b*s));c.closePath();
  const grad=c.createLinearGradient((x-.57)*s,(z-.46)*s,(x+.51)*s,(z+.54)*s);
  grad.addColorStop(0,'hsl('+(24+t*11)+',21%,'+(62+t*11)+'%)');
  grad.addColorStop(1,'hsl('+(26+t*7)+',21%,'+(55+t*13)+'%)');
  c.fillStyle=grad;c.fill();
  c.lineWidth=3.31;c.strokeStyle='#594f4591';c.stroke();
  c.lineWidth=1.532;c.strokeStyle='#594d3c';c.stroke();
  c.save();c.clip();
  for(let n=0;n<4;n++){
   const v=random(),a=z+.45-random();
   c.strokeStyle=v<.7?'#eee3db30':'#382e2a29';c.lineWidth=.805+random()*1.82;
   c.beginPath();c.moveTo((x-.62)*s,a*s);
   c.bezierCurveTo(x*s,(a+.24)*s,(x+.16)*s,(a-.31)*s,(x+.66)*s,(a+.31)*s);c.stroke();
  }
  c.restore();
 }
 const im=c.getImageData(0,0,w,h),a=im.data;
 const pat=(n,r)=>Float32Array.from({length:n},(_,i)=>Math.sin(i*2*pi*r/n));
 const ax=pat(w,13),ay=pat(h,8),sx=pat(w,51),sy=pat(h,38),rx=pat(w,82),ry=pat(h,117);
 const src=new Uint8ClampedArray(a);
 for(let i=0;i<a.length;i+=4){
  const pixel=i>>>2,x=pixel%w,y=(pixel/w)|0;
  // Seamless abrasion on the paving and softened corners. Low-amplitude
  // channels of the rock are shared across joints for a weathered finish.
  const a0=ax[x],b0=ay[y];
  const dx=Math.round(2.733*a0*b0+1.758*sy[y]+.722*rx[x]+.61*ry[y]*sx[x]);
  const dy=Math.round(2.617*b0+1.391*sx[x]+.701*rx[x]*ry[y]);
  const j=(((x+w+dx)%w)+w*((y+h+dy)%h))*4;
  const d=(random()+random()-1)*50+5*a0*b0;
  a[i]=src[j]+d;a[i+1]=src[j+1]+d;a[i+2]=src[j+2]+d;
 }
 c.putImageData(im,0,0);
}
function stoneFinish(k){
 if(k.mm.cvStone)return;
 const tex=texture(1024,1024,fieldstone,true,8);
 k.mm.cvStone=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.013,roughness:.822,metalness:.018,side:T.DoubleSide});
 k.mm.cvPane=new T.MeshStandardMaterial({color:0x269c83,transparent:true,opacity:.81,roughness:.23,metalness:.031,depthWrite:false,envMapIntensity:.167,side:T.DoubleSide,forceSinglePass:true});
}
function tuft(style){
 const colors=[[0x577136,0x759246,0x526932,0x3c592f],[0x842938,0x6f2534,0x993e45,0x9f4251],[0x547643,0x345939,0x4a7131,0x8aa752],[0x335c37,0x366031,0x466832,0x2d502f]][style];
 return g=>{
  const rnd=seedRand(4882+16*style),n=style===1?27:38;
  if(style>1){
   // A deep shrub border under the shade trees. Each shoot divides into
   // paired blades with a folded midrib instead of a camera-facing cutout.
   for(let j=0;j<10;j++){
    const a=j*2.399963,s=Math.sin(a),c=Math.cos(a),d=.237+.287*rnd(),h=.669+.338*rnd()-.246*d;
    const t=[s*d,h,c*d],b=[s*d*.71,-.014,c*d*.71];
    g.bar(b,t,.011,0x5a5542,3);
    for(let l=0;l<8;l++){
     const u=.208+l*.109,r=a+l*2.381+.4*rnd(),v=Math.sin(r),w=Math.cos(r);
     const P=[mix(b[0],t[0],u),mix(b[1],t[1],u),mix(b[2],t[2],u)];
     const width=.053+.03*rnd(),r0=.133+.139*rnd(),up=.106*rnd()+u*.116;
     const point=(l,h,z)=>[P[0]+l*v+z*w,P[1]+h,P[2]+l*w-z*v];
     const M=point(r0*.48,up*.819,0),L=point(r0*.427,up*.458,width),R=point(r0*.421,up*.461,-width);
     const Q=point(r0,up*.684,0),col=shade(colors[(3*j+l)%4],.7+rnd()*.658);
     const dark=shade(col,.29),mid=shade(col,.572),light=shade(col,1.176);
     g.face([P,L,Q,M],[dark,mid,col,light]);
     g.face([P,M,Q,R],[dark,light,light,col]);
    }
   }
   return;
  }
  for(let i=0;i<n;i++){
   const a=2.39996*i+style,p=Math.sqrt((i+.3)/n)*.334;
   const s=Math.sin(a),c=Math.cos(a);
   const m=(style===1?.8:.724)+.239*rnd()-p*.56,w=(style===1?.034:.067)+.047*rnd(),d=.136+.27*rnd();
   const rgb=colors[i%4],light=shade(rgb,1.116),mid=shade(rgb,.666),dark=shade(rgb,.276);
   const root=[p*s*.781,.019,p*c*.781],t=[s*(p+d),m*(.792+rnd()*.31),c*(p+d)],u=[s*(p+d*.453),m*.769,c*(p+d*.453)];
   const l=[u[0]+w*c,m*.641,u[2]-w*s],r=[u[0]-w*c,m*.661,u[2]+w*s];
   g.face([root,r,t,u],[dark,mid,rgb,rgb]);
   g.face([root,u,t,l],[dark,rgb,light,rgb]);
  }
 };
}
const plants=[0,1,2,3].map(tuft);
function border(city,f,x,z,X,Z,y,style=0,w=.64,height=.628,seed=721){
 const r=seedRand(seed),dx=X-x,dz=Z-z,d=Math.hypot(dx,dz)||.01,rows=Math.max(1,Math.round(w/.579)),n=Math.max(1,Math.round(d/.53));
 for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
  const p=(i+.273+.531*r())/n,a=((j+.28+.44*r())/rows-.5)*w;
  const u=mix(x,X,p)+a*dz/d,v=mix(z,Z,p)-a*dx/d;
  const s=.67+r()*.353,b=typeof y==='function'?y(u,v):y;
  city.instance('翠谷植物'+style,plants[style],f,u,b,v,s,height*(.862+.282*r()),s,71.233);
 }
}
function tree(f,x,z,n,h,w=.93,hit=true){
 const {k}=f,p=f.p(x,z),b=k.H(...p);
 k.extraTrees.push([...p,n,h,w,b,hit]);
}
function simpleLamp(city,g,f,x,z,y,r=2.91){
 const {k}=f,trim=0x353f3f,a=f.p(x,z);
 k.cyl(a,y+r*.5,.049,r,trim,'alum',true,true);
 k.cyl(a,y+.127,.091,.254,trim,'alum');
 const t=y+r-.084;
 for(let i=0;i<8;i++){
  const s=i*pi*.25,S=s+pi*.25,p=(ang,R,H)=>f.pt(x+R*Math.sin(ang),t+H,z+R*Math.cos(ang));
  g.face([p(s,.056,0),p(S,.056,0),p(S,.169,.202),p(s,.169,.202)],0xffe9c8,-1.086);
  g.face([p(s,.179,.203),p(S,.179,.203),p(S,.089,.292),p(s,.089,.292)],trim);
  g.bar(p(s,.052,0),p(s,.176,.199),.006,trim,4);
 }
 k.cyl(a,t+.319,.047,.143,trim,'alum');
 k.cyl(a,t+.217,.186,.037,trim,'alum');
 k.light(a,t+.027,6.39,7.113,0xfad7ad);
}
function deckStroke(f,x,z,X,Z,w,y,col=0x757a78){
 const {k}=f,l=Math.hypot(X-x,Z-z);
 if(l<.001)return;
 const a=(Z-z)*w/(2*l),b=-(X-x)*w/(2*l);
 const q=[[x+a,z+b],[x-a,z-b],[X-a,Z-b],[X+a,Z+b]];
 k.face(q.map(([x,z])=>f.pt(x,y,z)),col,'slabs',q.map(([x,z])=>[x*.32,z*.32]));
}
function trailShade(city,f,Y,g){
 const {k}=f,W=2.079,L=4.6615,roof=Y+2.672,foot=Y+.109;
 // The pattern is broken at the granite edge of the dais. The three
 // fretwork panels on each end are made of separate horizontal fins.
 const b=(x,y,z,w,h,d,c,e=0)=>city.box(f,x,y,z,w,h,d,c,e,g);
 const a=frame(k,f.p(L,0),f.a+pi/2);
 const p=frame(k,f.p(-L,0),f.a-pi/2);
 f.deck(-L-.31,-W-.339,L+.31,W+.339,foot,0xa2a59e,'slabs',.178,[],{side:'stone',cast:true});
 for(let s of [-1,1]){
  b(0,foot+.001,s*(W+.207),2*L+.592,.016,.261,0x797e75);
  for(let i=-6;i<=6;i++){
   b(.766*i,foot-.071,s*(W+.341),.76,.121,.041,i%2?0x656560:0x777771);
   b(s*(L+.322),foot-.071,.37*i,.037,.123,.364,i%2?0x66645d:0x777672);
  }
  b(s*(L+.178),foot+.001,0,.255,.016,2*W+.157,0x777b76);
 }
 for(let i=0;i<4;i++){
  const x=mix(-L,L,i/3);
  for(let s of [-1,1]){
   const z=s*W;
   f.ctr(x,(foot+roof)/2,z,.147,roof-foot,.147,steel,'alum',0,true,true);
   b(x,foot+.051,z,.191,.093,.182,0x454c49);
   b(x,roof-.113,z,.193,.068,.19,0x687373);
   k.shadow(f.p(x,z),foot+.013,.712,.645,f.a);
  }
  f.ctr(x,roof+.046,0,.172,.173,2*W+.175,steel,'alum',0,true);
 }
 for(const h of [a,p]){
  for(let i=-1;i<=1;i++){
   const x=i*1.191+.042;
   for(const v of [foot+.041,roof-.063])h.ctr(x,v,.006,.962,.047,.077,0x555f5d,'alum');
   for(const s of [-1,1])h.ctr(x+.453*s,(foot+roof)/2,.012,.057,roof-foot,.071,0x566260,'alum');
   for(let j=0;j<31;j++){
    const v=mix(foot+.118,roof-.124,j/30);
    city.box(h,x,v,.011,.873,.027,.064,j%3?0x9f8056:0xa9845b,0,g);
    city.box(h,x,v+.013,.047,.873,.005,.01,0xc4ab8c,0,g);
   }
   h.ctr(x,(foot+roof)/2,.031,.958,roof-foot,.066,0x768274,'glass',0,false,true);
  }
  k.barrier(h.p(-W,-.01),h.p(W,-.01),foot,roof-foot,.098);
 }
 const n=139;
 for(let j=0;j<n;j++){
  const x=mix(-L+.125,L-.125,j/(n-1));
  b(x,roof+.044,0,.043,.066,W*2-.094,j%2?0xb29466:0xbba57b);
 }
 for(const s of [-1,1]){
  b(0,roof+.061,s*W,2*L+.17,.176,.176,steel);
  b(0,roof+.152,s*W,2*L+.192,.018,.171,0x757e7a);
 }
 // Green laminated canopy and its recessed steel fasteners.
 for(let j=0;j<6;j++)for(let s of [-1,1]){
  const x=mix(-L-.284,L+.284,j/6),X=mix(-L-.284,L+.284,(j+1)/6),z=.009*s,Z=(W+.265)*s;
  const pts=[[x,z],[x,Z],[X-.015,Z],[X-.015,z]];
  k.face(pts.map(([u,v])=>f.pt(u,roof+.266,v)),0x7fead1,'cvPane',pts);
  const c=shade(0x245f50,.857+.083*j);
  b((x+X)/2,roof+.262,Z-.01*s,X-x-.015,.026,.017,c);
  b((x+X)/2,roof+.262,Z,X-x-.015,.023,.019,0x457e72);
  b(x,roof+.262,(z+Z)/2,.017,.018,2.319,0x557974);
 }
 for(let j=0;j<7;j++){
  const x=mix(-L-.144,L+.144,j/6);
  for(const z of [-W,0,W]){
   const a=f.pt(x,roof+.102,z),b=f.pt(x,roof+.263,z);
   g.bar(a,b,.011,0x6f7370,5);g.bar(f.pt(x-.093,roof+.244,z),f.pt(x+.093,roof+.244,z),.013,steel,4);
   k.cyl(f.p(x,z),roof+.277,.033,.019,0x454c4d,'alum');
  }
 }
 // Transverse and longitudinal slatted seats. Side approaches stay open.
 for(const s of [-1,1]){
  bench(f,s*3.479,.217,foot,-s*pi/2,3,'智园翠谷 · 观景座');
  bench(f,s*.815,-1.496,foot,0,2,'智园翠谷 · 观景座');
 }
 for(let j=-4;j<=4;j++)if(j!==0){
  const x=j*1.062;
  deckStroke(f,x,-W+.132,x,W-.132,.011,foot+.006,0x747b76);
 }
 k.shadow(f.p(0,0),Y,11.68,6.876,f.a);
}
function summit(city){
 const {k}=city,[x,z,a,H]=site.shelter,f=frame(k,[x,z],a);
 const g=city.near('智园翠谷 · 山顶木格亭',f.origin,187);
 city.zone('智园翠谷 · 山顶广场',f.origin,207);
 const Y=H-k.ground+.072;
 const outline=[[-10.021,-3.441],[-7.175,-5.351],[8.01,-5.532],[11.874,-3.544],[11.957,3.817],[9.835,5.312],[-3.041,5.504],[-9.742,4.623],[-10.263,.32]];
 k.slab(f.q(outline),Y , .441,0xd8ccbe,'cvStone',[],{uv:.255,side:'stone',cast:false});
 // Pale grey granite bands. Endpoints and round returns were measured by
 // intersecting ground rays in the municipal photograph with this plane.
 const band=pts=>{
  const Q=[];
  for(let i=0;i<pts.length;i++){
   const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1]||pts[i];
   const X=c[0]-a[0],Z=c[1]-a[1],d=.127/Math.hypot(X,Z);
   Q.push([[b[0]+d*Z,b[1]-d*X],[b[0]-d*Z,b[1]+d*X]]);
   if(i){
    const quad=[Q[i-1][0],Q[i-1][1],Q[i][1],Q[i][0]];
    k.face(quad.map(([x,z])=>f.pt(x,Y+.007,z)),0x86857c,'stone',quad.map(([x,z])=>[x*.411,z*.411]));
   }
  }
 };
 function arc(x,z,r,start,end,n=10){
  return Array.from({length:n+1},(_,i)=>{const a=mix(start,end,i/n);return [x+r*Math.cos(a),z+r*Math.sin(a)];});
 }
 band([[-9.351,-2.581],[11.704,-2.581]]);
 band([[-9.175,-.643],[6.998,-.683],...arc(6.998,.001,.684,-pi*.5,.196).slice(1),[6.681,4.471],...arc(6.1,4.363,.59,.196,pi*.5).slice(1),[1.871,4.953]]);
 band([[-9.471,.914],[5.354,.906],...arc(5.354,1.374,.468,-pi*.5,.204).slice(1),[5.122,4.841],...arc(4.582,4.722,.551,.204,pi*.5).slice(1),[1.06,5.273]]);
 band([[1.06,5.273],[-7.575,4.583],...arc(-7.481,3.746,.846,pi*.536,pi).slice(1),[-8.327,-3.526]]);
 for(const x of [-4.879,4.882])deckStroke(f,x,-4.413,x,4.812,.219,Y+.009,0x898d89);
 trailShade(city,f,Y,g);
 // Breaks in planting at the three connecting trails.
 for(const [i,z]of [[-7.473,-5.561],[8.317,5.792],[-3.023,8.246],[5.337,-5.878]])simpleLamp(city,g,f,i,z,k.H(...f.p(i,z))-k.ground,2.873);
 for(const [x,z,X,Z]of [[-10.482,-3.27,-10.476,3.469],[-9.666,-4.102,-4.343,-5.846],[-1.5,-5.91,7.577,-5.94],[-2.596,5.831,8.487,5.833],[-9.637,5.128,-5.107,5.711],[-10.311,4.593,-8.677,5.224]]){
  const y=(u,v)=>k.H(...f.p(u,v))-k.ground;
  border(city,f,x,z,X,Z,y,3,1.311,1.016,121);
  border(city,f,x,z,X,Z,y,2,1.331,.75,541);
 }
 for(const p of [[-1.474,9.568,3,2.474,1.031],[1.231,9.126,3,2.931,.968],[-2.485,-7.671,3,4.998,1.151],[-10.916,-3.982,2,3.696,1.113],[-11.11,-1.1,0,4.227,.984],[-7.862,7.019,1,3.157,1.17],[6.417,7.408,1,6.393,.98],[11.431,3.783,0,8.733,1.05],[7.871,-6.821,2,5.743,.921],[-12.235,4.022,1,3.961,1.342],[-8.505,-6.769,1,8.224,1.096],[-4.196,12.573,1,6.834,1.068]])tree(f,...p);
 const notice=frame(k,f.p(5.811,5.052),f.a+pi);
 notice.ctr(0,Y+.491,0,.068,.874,.053,steel,'alum');
 notice.ctr(0,Y+.886,0,.438,.226,.058,0xa13938,'solid');
 notice.sign(-.191,.032,.191,.032,Y+.886,.086,'爱护花木','#fff4e2');
 const bins=frame(k,f.p(-7.634,-2.213),a+pi/2);
 for(let i of [-1,1]){
  const u=i*.214;
  bins.ctr(u,Y+.419,0,.418,.821,.442,0x99775a,'wood',0,true,true);
  bins.ctr(u,Y+.842,0,.428,.079,.467,steel,'alum');
  bins.ctr(u,Y+.697,.223,.272,.107,.033,0x343739,'alum');
  bins.ctr(u,Y+.537,.227,.142,.107,.013,i<0?0x2c638b:0x777b73,'alum');
 }
 const yaw=230.6065*pi/180;
 k.spawn('智园翠谷 · 观景亭',[268.3404,432.7604],Y,[268.3404+15*Math.sin(yaw),432.7604-15*Math.cos(yaw)],Y+.814);
 k.visits.push(['智园翠谷 · 木格亭',[...f.p(8.33,2.641),Y],[f.p(6.763,2.963),f.p(-.477,3.282),f.p(-.452,.34)],Y+.109]);
}
export function cuigu(city){
 const {k}=city;
 for(const p of hillside)k.extraTrees.push([...p,k.H(p[0],p[1]),true]);
 stoneFinish(k);
 summit(city);westPark(city,{border,simpleLamp,tree});parkWays(city);
}
