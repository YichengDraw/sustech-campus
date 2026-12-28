import {T,D,TAU,standard,rng} from './base.js';
import {paintTexture} from './geom.js';
// Vertical sliced veneer and the matching horizontal grain on the stage.
// The same sample density is used for wall bays, worktops and the lectern.
export function timber(){
 if(D.mats.veneer)return;
 const r=rng(1089),map=paintTexture('樱桃木饰面',1024,512,(ctx,W,H)=>{
   const im=ctx.createImageData(W,H),a=im.data,noise=new Float32Array(W);
   for(let i=0;i<W;i++)noise[i]=(r()-.5)*23;
   for(let j=0,o=0;j<H;j++){
    let B=j*TAU/H,b1=Math.sin(B),b2=Math.cos(B*2.0),b3=Math.sin(B*3),b4=Math.cos(B*6);
    for(let i=0;i<W;i++,o+=4){
     let A=i*TAU/W,p=i+2.862*b1+.616*b2+.172*b3+Math.sin(A*11+b3*.316)*1.622;
     let k=p|0,f=p-k;
     let d=noise[k&1023]*(1-f)+noise[(k+1)&1023]*f;
     let knot=Math.sin(A*31.0+.77*Math.sin(A*15+b2*.27)+Math.sin(B*2+A*8)*.84+.202*b4+.617*b1);
     let v=231+d*.661+5.914*knot+3.59*Math.sin(A*6+b1*.78)+7.16*(r()-.5);
     if(knot<-.975)v-=8;
     a[o]=v+3;a[o+1]=v;a[o+2]=v-4;a[o+3]=255
    }
   }
   ctx.putImageData(im,0,0)
 });
 map.wrapS=map.wrapT=T.RepeatWrapping;
 let m=standard('veneer',0xffffff,.492,.036,{map});
 m.color.setRGB(1.34,1.318,1.28);
 m.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#if defined(USE_MAP) && defined(USE_INSTANCING)\nvec3 dims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\nvec2 span=abs(normal.y)>.55?dims.xz:(abs(normal.x)>.55?dims.zy:dims.xy);\nvMapUv=vec2((uv.x-.5)*span.x/1.884,(uv.y-.5)*span.y/2.316)+vec2(fract(.137*instanceMatrix[3].x),fract(instanceMatrix[3].z*.417));\n#endif')
 };
 m.customProgramCacheKey=()=> 'sawn-standard-01'
}
