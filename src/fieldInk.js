// Songhe Stadium. A 51 mm lane line at the opposite end of the oval
// may cover only 0.01 of a pixel. Integrate each stripe in metres before
// shading the stone/rubber mix. Sun, floodlights, shadow and rain act on
// the same surface as the ink, with no offset polygons to shimmer.
import {D} from './base.js';
const helpers=`
varying vec2 ftP;
float ftD(float v){
 return max(.00019,length(vec2(dFdx(v),dFdy(v))));
}
float ftLine(float p,float w){
 float dx=ftD(p),a=max(p-.5*dx,-.5*w),b=min(p+.5*dx,.5*w);
 return clamp((b-a)/dx,0.,1.);
}
float ftLess(float p){ return clamp(.5-p/ftD(p),0.,1.); }
float ftDisk(float p){ return ftLess(p); }
float ftHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
float ftNoise(vec2 p){
 vec2 d=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(ftHash(d),ftHash(d+vec2(1.,0.)),u.x),
            mix(ftHash(d+vec2(0.,1.)),ftHash(d+1.),u.x),u.y)-.5;
}
`;
const finish=`
// Use a second, rotated physical scale for scuffing. Fade irregularities
// smaller than the pixel footprint to the mean instead of aliasing them.
float ftSize=max(ftD(ftP.x),ftD(ftP.y));
vec2 ftR=mat2(.8,.6,-.6,.8)*ftP;
float ftAbrasion=ftNoise(ftR*2.628)*(1.-smoothstep(.052,.29,ftSize));
float ftGrit=ftNoise(ftR*133.)*(1.-smoothstep(.0017,.0091,ftSize));
float ftScuff=ftNoise(ftR*23.816)*(1.-smoothstep(.009,.045,ftSize));
float ftWear=clamp(.878+.093*ftAbrasion+.202*ftScuff+.48*ftGrit,.47,.987);
diffuseColor.rgb*=1.+.064*ftAbrasion+.153*ftScuff+.306*ftGrit;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.733,.564,.182),ftWear*ftOchre);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.832,.831,.752),ftWear*ftChalk);
`;
function rubber({A,R,laneW,lanes}){
 return `
 const float ftA=${A.toFixed(6)},ftR0=${R.toFixed(7)},ftGap=${laneW.toFixed(4)};
 // Exact antiderivative of the nine equal, bounded, parallel paint lines.
 float ftBand(float x,float w){
   float p=x+.5*w;
   float k=floor(p/ftGap);
   return clamp(k*w+clamp(p-k*ftGap,0.,w),0.,w*${lanes+1}.);
 }
 float ftStroke(float r,float w){
   float d=ftD(r);
   return (ftBand(r+.5*d,w)-ftBand(r-.5*d,w))/d;
 }
 vec2 ftRubber(){
   float u=abs(ftP.x),v=ftP.y;
   float r=length(vec2(max(u-ftA,0.),v))-ftR0;
   float chalk=max(ftStroke(r,.051),ftLine(r,.081));
   float curb=ftLine(r+.172,.18);
   float sprint=ftStroke(v-ftR0,.041)*ftLess(max(-60.955-ftP.x,ftP.x-45.826));
   float cross=max(ftLine(ftP.x+57.836,.085),ftLine(ftP.x-42.165,.085))*ftLess(abs(v-ftR0-4.88)-4.88);
   return vec2(max(max(chalk,.836*curb),max(sprint,cross)),0.);
 }`;
}
const football=`
vec2 ftLawn(){
 vec2 p=abs(ftP);
 float x=p.x,y=p.y,u=52.5,v=34.,w=.111;
 float endX=ftLess(x-u),endY=ftLess(y-v);
 float outer=max(ftLine(x-u,w)*endY,ftLine(y-v,w)*endX);
 float penalty=max(ftLine(x-36.,w)*ftLess(y-20.16),ftLine(y-20.16,w)*ftLess(36.-x)*endX);
 float smallBox=max(ftLine(x-47.,w)*ftLess(y-9.16),ftLine(y-9.16,w)*ftLess(47.-x)*endX);
 float ds=length(p-vec2(41.5,0.));
 float arc=max(ftLine(ds-9.15,w)*ftLess(x-36.),ftDisk(ds-.162));
 float corner=ftLine(length(p-vec2(u,v))-1.,w)*endX*endY;
 float mid=max(ftLine(ftP.x,w)*endY,ftLine(length(p)-9.15,w));
 mid=max(mid,ftDisk(length(p)-.1985));
 float paint=max(max(max(outer,penalty),max(arc,corner)),max(smallBox,mid));
 float practice=max(ftLine(x-36.202,.064)*endY,ftLine(y-19.044,.054)*ftLess(x-38.82));
 return vec2(paint,practice);
}
`;
export function fieldPaint(base,spec,style){
 const key=style==='football'?'松禾 · 人造草坪白线':'松禾 · 塑胶道线';
 if(D.mats[key])return D.mats[key];
 const mat=base.clone(), prior=base.onBeforeCompile,cache=base.customProgramCacheKey();
 const {x,z,yaw:a}=spec;
 const sn=Math.sin(a).toFixed(10),cs=Math.cos(a).toFixed(10),grass=style==='football';
 mat.name=key;
 mat.onBeforeCompile=function(s,...args){
   prior.call(this,s,...args);
   s.vertexShader='varying vec2 ftP;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     vec2 ftPos=(modelMatrix*vec4(transformed,1.)).xz-vec2(${x.toFixed(6)},${z.toFixed(6)});
     ftP=vec2(dot(ftPos,vec2(${cs},-(${sn}))),dot(ftPos,vec2(${sn},${cs})));
   `);
   s.fragmentShader=helpers+(grass?football:rubber(style))+'\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 ftMix=${grass?'ftLawn':'ftRubber'}();
    float ftChalk=ftMix.x,ftOchre=ftMix.y;
    ${finish}`);
 };
 mat.customProgramCacheKey=()=>cache+'|field-v1|'+key;
 D.mats[key]=mat;
 return mat
}
