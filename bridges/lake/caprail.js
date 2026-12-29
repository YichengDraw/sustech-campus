// Enamelled aluminium handrail with a rolled-over edge. The tiny bevels
// carry moving glints, especially where the rail is reflected in the lake.
import {T,D,standard,signal} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {mesh,tint} from './kit.js';

function finish(){
 let mat=D.mats['Yingxin-enamel'];if(mat)return mat;
 mat=standard('Yingxin-enamel',0xffffff,.383,.059,{side:T.DoubleSide,vertexColors:true});
 mat.customProgramCacheKey=()=> 'Yingxin-enamel';
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{enamelGranule:{value:D.tex.pebble},enamelDew:signal.wet});
  s.vertexShader='varying vec2 enamelLayout;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nenamelLayout=uv;');
  s.fragmentShader='varying vec2 enamelLayout;\nuniform sampler2D enamelGranule;uniform float enamelDew;\n'+s.fragmentShader
   .replace('#include <map_fragment>',
    '#include <map_fragment>\n'+
    'float yxCoat=texture2D(enamelGranule,enamelLayout*vec2(.79,2.33)).g;\n'+
    'float yxOxide=texture2D(enamelGranule,enamelLayout*vec2(.212,.115)).r;\n'+
    'float yxRain=min(1.,enamelDew*(.722+.914*yxOxide));\n'+
    'diffuseColor.rgb*=.963+.082*yxCoat+.018*yxOxide-.075*yxRain;\n')
   .replace('#include <roughnessmap_fragment>',
    '#include <roughnessmap_fragment>\n'+
    'roughnessFactor=clamp(roughnessFactor+.126*yxOxide+.063*yxCoat-.208*yxRain,.111,.596);\n');
 };
 return mat
}
export function railCap(b,pathname){
 const s=new Soup();
 function build(A,B,top,w,height,colour){
  const x=B[0]-A[0],z=B[2]-A[2],d=Math.hypot(x,z),ux=x/d,uz=z/d;
  const R=.00417,cw=w*.5-R,ch=height*.5-R;
  const point=(u,v,h)=>[A[0]+u*ux-uz*v,A[1]+top+u*(B[1]-A[1])/d+h,A[2]+u*uz+ux*v];
  const cross=[];
  for(let k=0;k<4;k++){
   const a=k*Math.PI*.5,cy=k<2?ch:-ch,cz=k===0||k===3?cw:-cw;
   for(let j=0;j<4;j++){
     const v=a+j*Math.PI/6;
     cross.push([cz+R*Math.cos(v),cy+R*Math.sin(v),Math.cos(v),Math.sin(v)]);
   }
  }
  let base=0;
  const step=Math.max(1,Math.ceil(d/1.754));
  for(let k=0;k<cross.length;k++){
    const [u,t,p,q]=cross[k],[v,m,f,g]=cross[(k+1)%cross.length],l=Math.hypot(u-v,t-m);
    const c=tint(colour,.842+.082*(g+q));
    for(let j=0;j<step;j++){
     const a=j*d/step,r=(j+1)*d/step;
     s.quad(point(a,u,t),point(r,u,t),point(r,v,m),point(a,v,m),c,r-a,l,a,base);
     let i=s.n.length-12;
     for(let [n,h] of [[p,q],[p,q],[f,g],[f,g]]){s.n[i++]=-uz*n;s.n[i++]=h;s.n[i++]=ux*n}
    }
    base+=l;
  }
 }
 return {build,flush(){mesh(b,s,finish(),pathname==='welcome'?'迎新桥 · 折边扶手':'追光桥 · 折边扶手',true)}};
}
