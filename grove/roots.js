import bases from './bases.json';
import {rand,TAU,PI} from '../science/kit.js';
import {spray} from './orchard.js';

// A dappled contact shadow with a soft, irregular perimeter. The same mask serves
// the base of a tree and the small contact patches beneath benches.
export function contactMap(T){
 const n=128,buf=new Uint8Array(n*n*4);
 const rng=rand(477);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    let x=(i-n*.5)/n*2,z=(j-n*.5)/n*2,k=4*(j*n+i),r=Math.hypot(x,z);
    const soil=.91+.045*Math.sin(x*14+z*5.5)+.08*Math.sin(x*7-z*9.3)+.081*(rng()-.5);
    const alpha=Math.min(1,Math.max(0,(.987-r*soil)*1.57));
    buf[k]=buf[k+1]=buf[k+2]=Math.round(255*alpha*alpha*(3-2*alpha));buf[k+3]=255
 }
 const tex=new T.DataTexture(buf,n,n);tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
function patch(k,x,z,r,a,c){
 const f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
 function point(i,j){
   const [u,,v]=f.at(i*r,0,j*r);
   return [u,k.H(u,v)+.017,v]
 }
 const pts=[-1,0,1].map(j=>[-1,0,1].map(i=>point(i,j)));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    k.face('soil',pts[j+1][i],pts[j+1][i+1],pts[j][i+1],pts[j][i],c,k.uv(.5,.5,.5*i,.5-.5*j))
 }
}
function fork(k,x,y,z,h,a,rng){
 const f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
 const b=(t,u,v)=>f.at(t*h,y+u*h,v*h);
 const limb=[b(.004,-.014,.0),b(.092,.063,.005),b(.147,.145,.011),b(.238,.216,.067),b(.28,.316,.044)];
 const shade=0xbcb5a5;
 for(let j=0;j<4;j++)k.beam('branch',limb[j],limb[j+1],h*[.019,.016,.014,.011][j],shade,.79);
 for(let side of [-1,1]){
    let q=b(.28+rng()*.12,.39+rng()*.065,.167*side);
    let t=b(.207+rng()*.097,.53+rng()*.099,.176*side);
    k.beam('branch',limb[4],q,h*.0081,shade,.62,6);
    k.beam('branch',q,t,h*.0054,shade,.62,6);
    for(let j=0;j<9;j++){
       let p=j>4?t:q;
       let a=TAU*rng(),w=h*(.123+.063*rng()),height=(rng()-.168)*w;
       let v=[p[0]+w*Math.cos(a),p[1]+height,p[2]+w*Math.sin(a)];
       spray(k,p,v,w*.898,0,k.tint(0x98ba72,.64+rng()*.39),TAU*rng(),.116)
    }
 }
}
export function forestFloor(k){
 const rng=rand(73021);
 for(let [x,z,h,a,d] of bases){
   k.nearby(x,z,()=>{
     const r=.473+h*.048+rng()*.257,y=k.H(x,z);
     const tint=k.tint(0xba9e72,.709+rng()*.417);
     patch(k,x,z,r,a+rng(),tint);
     if(d>3.18&&rng()<.32)fork(k,x,y,z,Math.min(h,7.86),a+(rng()<.5?1:-1)*(.47+rng()*1.12),rng);
     for(let j=0;j<6;j++){
        let t=rng()*TAU,b=.381+rng()*.615,s=.069+.122*rng(),u=x+b*Math.cos(t),v=z+b*Math.sin(t);
        let f=k.axis(u,v,u+Math.cos(t*3.028),v+Math.sin(t*3.028)),H=k.H(u,v);
        if(j%2){
          f.side('botany',-s*.61,s*.61,H-.019,H+s*.87,0,k.tint(0xc8bb73,.75+rng()*.41),k.materials.leafUV(5));
          continue
        }
        let p=[];
        for(let [a,b] of [[-.34,.615],[.34,.615],[.34,-.615],[-.34,-.615]]){
          let [x,,z]=f.at(a*s,0,b*s);p.push([x,k.H(x,z)+.018,z])
        }
        k.face('mulch',...p,k.tint(0xbba76a,.743+rng()*.71),k.materials.leafUV(4))
     }
   },2)
 }
}
