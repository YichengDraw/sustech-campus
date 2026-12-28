import {T,D,PI,point,standard,addBox,rng,col,lightDot} from '../../src/base.js'
import {Soup} from '../../src/geom.js'
import {printQuad} from './markings.js'
import {shadow} from './detail.js'

// A single atlas is used for all painted surfaces, including the traffic signs.
export function board(c,key,u,v,h,w,d,da=0,frame=true){
 const {b,a,G,ink}=c
 let [x,y,z]=G(u,v,h),alpha=a+da
 const p=(i,j)=>{
  const [X,Z]=point(x,z,alpha,i*w/2,frame?.025:0)
  return [X,y+j*d/2,Z]
 }
 if(frame)b.box('aluminium',x,y,z,w+.019,d+.019,.042,alpha,0xd4d4cd,false,false)
 printQuad(ink,key,p(-1,-1),p(1,-1),p(1,1),p(-1,1))
}
export function traffic(c,key,u,v,da=PI){
 const {b,a,G}=c
 b.disk('aluminium',...G(u,v,1.174),.036,2.42,a,0x9c9d9b,9,false)
 b.disk('steel',...G(u,v,.121),.086,.223,a,0xcecbc4,9,false,.72)
 // Attach to the face of the post so the tube cannot slice through the lettering.
 const [su,sv]=point(u,v,da,0,.057)
 const exit=c.n===6&&key==='exit'
 board(c,key,su,sv,2.26,key==='cross'?.562:exit?.631:.536,key==='cross'?.562:exit?.831:.742,da)
 addBox(...G(u,v,1.199),.094,2.38,.094,a)
}
export function cabinet(c,u,v,da=PI){
 const {b,G,a}=c,alpha=a+da
 const [x,y,z]=G(u,v,.034)
 const box=(m,xx,zz,h,w,d,l,t)=>{
  let [X,Z]=point(x,z,alpha,xx,zz);b.box(m,X,y+h,Z,w,l,d,alpha,t,false,false)
 }
 b.box('steel',x,y+.785,z,.918,1.623,.424,alpha,0xded9cd,true)
 box('aluminium',0,0,1.609,1.009,.489,.051,0xd6d3c3)
 for(let s of [-1,1]){
  box('aluminium',.222*s,.225,.788,.437,.039,1.517,0xd6cdb6)
  box('darkMetal',.222*s,.246,.789,.35,.022,1.401,0x454346)
  box('aluminium',.067*s,.279,.841,.026,.043,.183,0xe7e4d5)
  for(let h of [.26,.66,1.1])box('steel',.222*s,.263,h,.321,.015,.01,0xf2f2eb)
 }
 shadow(c,u,v,1.121,.781,.024,da)
}
export function wall(c,left,right,height,tag=false){
 const {G,b,a,n}=c
 const dx=right[0]-left[0],dz=right[1]-left[1],w=Math.hypot(dx,dz),da=Math.atan2(-dz,dx),alpha=a+da
 const [x,y,z]=G((left[0]+right[0])*.5,(left[1]+right[1])*.5,0)
 function place(u,v,h){
  let [X,Z]=point(x,z,alpha,u,v)
  return [X,y+h,Z]
 }
 const warm=standard('西门 · 黄锈石',0xffffff,.85,.03,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.231,.231)})
 b.box('white',...place(0,0,height*.5-.072),w,height+.166,.461,alpha,0x92897c,true)
 const cols=Math.max(1,Math.round(w/.931)),rows=4,r=rng(Math.floor(x*z)),pw=w/cols,ph=height/rows
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  let tint=col(0xf4e6d2).multiplyScalar((j===0?1.27:1.54)+.22*r())
  b.box(warm,...place((i+.5)*pw-w*.5,0,ph*(j+.5)),pw-.009,ph-.009,.486,alpha,tint,false,false)
 }
 b.box('white',...place(0,0,height+.045),w+.052,.091,.558,alpha,0xe0d9c9)
 b.box('steel',...place(0,0,height+.099),w+.065,.026,.566,alpha,0xf5f0e5,false,false)
 b.box('white',...place(0,0,.054),w+.012,.389,.512,alpha,0x8a867e)
 if(tag){
  const m=Math.min(w-.285,1.586)
  let [u,v]=point((left[0]+right[0])*.5,(left[1]+right[1])*.5,da,0,.272)
  board(c,String(n),u,v,height*.59,m,m*.37,da)
  b.box('steel',...place(0,.302,height*.59+m*.21),m+.042,.038,.139,alpha)
  b.box('lamp',...place(0,.331,height*.59+m*.21-.021),m,.024,.061,alpha,0xffffff,false,false)
  lightDot(...place(0,.651,height*.59+.312),1.22,2.86,0xfff0cf)
 }
 shadow(c,(left[0]+right[0])*.5,(left[1]+right[1])*.5,w+.33,1.125,.022,da)
}
// Level pickets on a continuous plinth. Each post stands on the sampled
// triangular terrain. The collider for each bay follows its surveyed azimuth.
export function fence(c,A,B){
 const {G,b,a}=c,stone=c.n===6&&A[0]>0;
 let du=B[0]-A[0],dv=B[1]-A[1],L=Math.hypot(du,dv)
 const at=(t,h)=>G(A[0]+du*t,A[1]+dv*t,h)
 const n=Math.ceil(L/2.47),alpha=a+Math.atan2(-dv,du)
 for(let k=0;k<=n;k++){
  const t=k/n
  b.box('white',...at(t,1.072),.112,2.25,.121,alpha,stone?0x928d7e:0xecf0ed)
  b.box('aluminium',...at(t,2.216),.133,.048,.141,alpha)
  if(k===n)continue
  const q=(k+1)/n
  b.beam('white',at(t,.066),at(q,.066),.395,.271,0x817f78)
  b.beam('white',at(t,.281),at(q,.281),.079,.313,0xc1beb5)
  for(const h of [.488,1.661])b.beam('white',at(t,h),at(q,h),.068,.075,stone?0x857f71:0xd6dbd7)
  addBox(...at((t+q)*.5,1.02),L/n+.007,2.08,.111,alpha)
  const gaps=Math.max(2,Math.round((L/n)/.164))
  for(let j=1;j<gaps;j++){
   const s=t+(q-t)*j/gaps,high=j%2?2.055:1.853
   b.box('white',...at(s,(high+.337)*.5),.053,high-.337,.072,alpha,stone?0x857f71:j%2?0xf2f3ef:0xe7e9e4)
   b.box('aluminium',...at(s,high+.011),.058,.022,.079,alpha,0xffffff,false,false)
  }
 }
}
export function canopy(c,u,v,w,d,pink){
 const {G,b,a,ink}=c
 const [x,y,z]=G(u,v,2.245),roof=new Soup()
 const p=(i,j,h=0)=>{
  const [X,Z]=point(x,z,a,w*i/2,d*j/2);return [X,y+h,Z]
 }
 let color=pink?0xc83c7e:c.n===6?0xa9bee4:0x415f9e
 const corners=[[-1,1],[1,1],[1,-1],[-1,-1]],apex=p(0,0,.739)
 for(let i=0;i<4;i++){
  let [r,s]=corners[i],[t,l]=corners[(i+1)%4]
  let A=p(r,s),B=p(t,l)
  const R=p(.56*r,.56*s,.219),S=p(.56*t,.56*l,.219)
  roof.quad(A,B,S,R,color)
  roof.tri(R,S,apex,i%2?color:pink?0xd3478e:c.n===6?0xadbfe7:0x496eac)
  if(i%2===0)printQuad(ink,pink?'pink':'blue',p(r,s,-.184),p(t,l,-.184),B,A)
  else roof.quad(p(r,s,-.184),p(t,l,-.184),B,A,color)
  b.rod('steel',A,R,.011,0x9d9c9d,6,1,false)
  b.rod('steel',R,apex,.011,0x9d9c9d,6,1,false)
  b.rod('aluminium',p(r,s,-.04),p(t,l,-.04),.021,0xc8c7bd,6,1,false)
  let low=G(u+r*(w/2-.057),v+s*(d/2-.057),.007)
  shadow(c,u+r*(w/2-.057),v+s*(d/2-.057),.335,.335,.075)
  b.rod('aluminium',low,p(r*.96,s*.96,-.037),.023,0xcdccc6,8,1,false)
  b.disk('darkMetal',...low,.086,.085,a,0xffffff,8,false)
  addBox(low[0],low[1]+1.12,low[2],.078,2.24,.078,a)
 }
 b.group.add(roof.toMesh(standard('西门 · 帐篷织物',0xffffff,.91,0,{side:T.DoubleSide,vertexColors:true})))
 // Keep the underside lamp fixed on the existing light map at gate six.
 const fixture=c.n===6?G(u,.606,2.071):p(0,0,-.174)
 const F=c.n===6?[fixture[0],fixture[1]+.118,fixture[2]]:p(0,0,.189)
 b.box('lamp',...F,.73,.047,.097,a,0xffffff,false,false)
 if(c.n===6){
   for(const s of [-1,1])b.rod('aluminium',[F[0]+s*Math.cos(a)*.295,F[1],F[2]-s*Math.sin(a)*.295],p(s*.241,-.925,.022),.009,0xe1e1dc,6,1,false)
 }else b.rod('aluminium',p(0,0,.191),apex,.013,0xe1e1dc,6,1,false)
 lightDot(...fixture,3.86,4.31,0xfff0ce)
 shadow(c,u,v,w+.41,d+.579,.071)
}
