// Coping stones and a wet tide mark on the garden sills. Local t is
// height above the lower pool, including in rain. The hydraulic ports,
// spill mesh, shoreline triangles and body dimensions stay in stream.js.
import {D,T,point,signal,standard,addBox,rng,configureTexture} from '../../src/base.js';
import {Soup,paintTexture} from '../../src/geom.js';
import {mesh,tint} from './kit.js';

function quarry(){
 const tag='Yuehu-sill';
 let m=D.mats[tag];if(m)return m;
 const map=configureTexture(paintTexture(tag,768,384,(ctx,w,h)=>{
   const r=rng(919116),im=ctx.createImageData(w,h),px=im.data;
   // Aggregate, limestone streaks and dark wet stone just above the lower water.
   const film=new Float32Array(w),tide=new Float32Array(w);
   for(let i=0;i<w;i++){
     let x=i*6.283185/w;
     film[i]=.57+.133*Math.sin(5*x)+.146*Math.sin(23*x)+.062*Math.sin(17*x)+.101*r();
     tide[i]=.252+.012*Math.sin(6*x)+.005*Math.sin(41*x)+.006*r();
   }
   for(let j=0,p=0;j<h;j++)for(let i=0;i<w;i++,p+=4){
     const t=1-j/(h-1),s=i*6.283185/w;
     const y=t-tide[i],shore=Math.max(0,Math.min(1,.671-11.6*y+.169*(r()-.5)));
     const salt=Math.exp(-698*(y-.054)**2)*(.044+.105*r());
     const run=film[i]**3*Math.max(.149,1.-1.44*t);
     let grain=r()<.029?-.206*r():(r()+r()-1)*.122;
     let base=.932+grain-.273*run+.027*Math.cos(s*3.0+t*5)+.011*Math.cos(127*t+s*7)+salt;
     px[p]=252*base*(1.-.287*shore);
     px[p+1]=246*base*(1.-.244*shore);
     px[p+2]=238*base*(1.-.325*shore);
     px[p+3]=255;
   }
   ctx.putImageData(im,0,0)
 }),true);
 m=standard(tag,0xffffff,.739,.013,{map,normalMap:D.tex.concreteN,normalScale:new T.Vector2(.196,.153),vertexColors:true,side:T.DoubleSide});
 D.updates.push(()=>{m.color.setScalar(1.-.213*signal.wet.value);m.roughness=.738-.314*signal.wet.value});
 return m
}
export function crestStone(b){
 const face=new Soup(),r=rng(693263);
 function unit(e,rim,h){
   const pos=(u,v,t)=>{const [x,z]=point(...e.p,e.a,u,v);return [x,e.base+t,z]};
   const high=e.y+rim-e.base;
   addBox(e.x,e.y+rim-h*.5,e.z,e.l+.037,h,.205,e.a);
   const N=Math.ceil(e.l/.97),chamfer=.0067;
   for(let i=0;i<N;i++){
     const start=i*e.l/N-(i===0?.014:0),end=(i+1)*e.l/N+(i===N-1?.014:0);
     const u0=start+.001,u1=end-.001;
     const raw=tint(0xb5b1a2,.838+.162*r()),cap=tint(0xdbd8c8,.872+.136*r());
     const phase=r(),length=(u1-u0)*.762;
     // Keep the transition at t = 0 irrespective of the fall height.
     for(let d of [-1,1]){
       let u=d>0?u0:u1,v=d>0?u1:u0;
       const q=(x,w,t)=>pos(x,d*w,t);
       face.quad(q(u,.1025,-.178),q(v,.1025,-.178),q(v,.1025,high-.019),q(u,.1025,high-.019),
         raw,length,.188+Math.min(.503,high*.625),phase,.117);
       face.quad(q(u,.111,high-.019),q(v,.111,high-.019),q(v,.111,high+.011),q(u,.111,high+.011),tint(cap,.887),length,.059,phase,.714);
       face.quad(q(u,.111,high+.011),q(v,.111,high+.011),q(v,.111-chamfer,high+.017),q(u,.111-chamfer,high+.017),cap,length,.019,phase,.838);
       const W=d>0?u0:u1,t=high+.017;
       face.quad(q(W,-.111,-.178),q(W,.111,-.178),q(W,.111,t),q(W,-.111,t),tint(cap,.445),.151,.452,.313,.17);
       face.quad(q(u,.112,high-.019),q(v,.112,high-.019),q(v,.101,high-.019),q(u,.101,high-.019),tint(raw,.646),length,.015,phase,.564)
     }
     face.quad(pos(u0,.1045,high+.017),pos(u1,.1045,high+.017),pos(u1,-.1045,high+.017),pos(u0,-.1045,high+.017),cap,length,.224,phase,.637);
     if(i)b.box('darkMetal',...pos(start,0,high*.5-.077),.006,high+.17,.204,e.a,0x494936,false,false)
   }
 }
 return {unit,finish(){mesh(b,face,quarry(),'跌水花园 · 石堰',true)}}
}
