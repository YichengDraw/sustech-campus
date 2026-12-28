// Recover the panel parameters already encoded by the deterministic triangle
// strips in forest/sprig.cpp. No second copy of the 4 MiB plant library.
import {T} from './base.js';
// Position quantisation can collapse the cross section at the two points of
// a tiny pinnate leaf. A zero normal then makes normalize() undefined on the
// GPU. Reconstruct only the two-rail leaflets, following their actual curved
// centreline and the winding of the four measured sections. Use the adjacent
// full-width section at the tips so the highlight continues to the very end.
function leafletFrame(positions,normals,first,rows){
 const p=positions.array, n=normals.array;
 const along=new T.Vector3(),across=new T.Vector3(),face=new T.Vector3();
 const direction=(out,a,b)=>out.set(p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2]);
 for(let j=0;j<=rows;j++){
   const full=(first+2*Math.max(1,Math.min(j,rows-1)))*3;
   direction(across,full,full+3);
   for(let k=0;k<=1;k++){
     const u=(first+2*j+k)*3;
     direction(along,j?u-6:u,j<rows?u+6:u);
     face.crossVectors(along,across).normalize();
     n[u]=Math.round(127*face.x);n[u+1]=Math.round(127*face.y);n[u+2]=Math.round(127*face.z)
   }
 }
}
export function bladeUV(geometry){
 const positions=geometry.attributes.position,index=geometry.index.array;
 const params=new Uint8Array(4*positions.count);
 let i=0;
 while(i<index.length){
   const from=index[i],width=index[i+1]-from-1;
   const leaf=width===2||width===1;
   const rows=width===9?6:width===3?(index[i+18]===from+4?4:1):width===2?6:3;
   if(width===1)leafletFrame(positions,geometry.attributes.normal,from,rows);
   const kind=leaf?1:width===9?3:rows===4?2:0;
   const phase=((Math.imul(from+117,2246822519)>>>9)&255);
   for(let a=0;a<=rows;a++){
     const along=leaf?Math.round(11*a/rows)/11:a/rows;
     for(let b=0;b<=width;b++){
       const v=4*(from+a*(width+1)+b);
       params[v]=Math.round(255*b/width);
       params[v+1]=Math.round(255*along);
       params[v+2]=kind*85;params[v+3]=phase
     }
   }
   i+=6*rows*width
 }
 geometry.setAttribute('leafPanel',new T.Uint8BufferAttribute(params,4,true))
}
const bladeColor=`
  #include <color_fragment>
  float tissueKind=floor(botanicalUV.z*3.+.5);
  vec2 leafST=vec2(botanicalUV.x*2.-1.,botanicalUV.y);
  vec2 stX=dFdx(leafST),stY=dFdy(leafST),warpWidth=abs(stX)+abs(stY);
  vec2 taperGradient=vec2(0.);
  float wetScale=0.;
  if(tissueKind>.5){
    float u=leafST.x,v=leafST.y,r=abs(u),seed=botanicalUV.w;
    float f=1.-smoothstep(.027,.174,warpWidth.x+.94*warpWidth.y);
    if(tissueKind<1.5){
      // Cotyledon-green midrib, tapered secondaries staggered on either side,
      // fine arcuate interveinal relief and a thin sunlit margin.
      float envelope=smoothstep(.002,.066,v)*(1.-smoothstep(.891,1.,v));
      float rim=smoothstep(.796,.988,r);
      float ledge=mix(.043,.014,v);
      float mainWidth=ledge+warpWidth.x*.45;
      float midrib=(1.-smoothstep(0.,mainWidth,r))*envelope;
      float freq=7.61+seed*3.53;
      float t=(v-.122*pow(r+.005,.765)+.016*sin(v*26.+seed*6.))*freq;
      t+=.205*sign(u)+seed*2.49;
      float tc=fract(t+.5)-.5;
      float rb=.055+min(.125,.36*freq*warpWidth.y);
      float side=(1.-smoothstep(.0,rb,abs(tc)))*(1.-r*r)*envelope;
      float waves=.059*sin(27.5*v+8.7*seed-.513*u);
      float raphe=.529+.471*sin(32.*u+18.2*v+2.2*sin(v*13.));
      float reticulum=sin(147.*v+35.8*u+5.*sin(41.*v+u*12.57))*sin(37.*u+36.*v+2.6*tc);
      float grain=.04*reticulum*(1.-smoothstep(.006,.053,warpWidth.x+.54*warpWidth.y))+(.018+.009*raphe)*sin(74.4*v+19.18*u+2.6*sin(t*1.87));
      float miss=length(vec2(u-(seed-.5)*1.711,v-fract(seed*12.37))*vec2(1.,3.78));
      float freckle=(1.-smoothstep(.018,.079,miss))*step(.812,seed);
      vec3 pigment=diffuseColor.rgb;
      pigment*=mix(vec3(1.),vec3(1.116,1.061,.818),.57+.43*seed);
      pigment*=1.+.14*(v-.4)-.07*r+.137*rim+.691*midrib+.389*side+waves+grain;
      pigment+=vec3(.041,.026,.002)*(midrib+.34*side);
      pigment*=mix(vec3(1.),vec3(1.189,.697,.443),freckle);
      diffuseColor.rgb=mix(diffuseColor.rgb,pigment,f);
      // Perturb the leaf normal in its local frame instead of baking diffuse
      // shading into the veins. Grazing light then picks out the ribs.
      taperGradient=f*vec2(sign(u)*midrib*.358+waves+grain*.61,sign(tc)*side*.12+.042*waves);
      wetScale=f*(.086+.13*midrib+.041*side);
    }else if(tissueKind<2.5){
      float iris=sin(u*24.54+v*4.55+seed);
      float rib=pow(max(0.,iris),3.);
      diffuseColor.rgb*=1.+f*(.075*iris+.13*(v-.416));
      taperGradient=vec2(.095*f*rib,0.);
    }else{
      float stipple=sin(u*17.+seed)*sin(v*25.+seed);
      diffuseColor.rgb*=1.+.127*stipple;
      taperGradient=vec2(.11*stipple,.053*sin(v*23.15+u));
    }
  }
`;
const bladeNormal=`
 #include <normal_fragment_maps>
 if(tissueKind>.5){
   vec3 dx=-dFdx(vViewPosition),dy=-dFdy(vViewPosition);
   float signJ=sign(stX.x*stY.y-stX.y*stY.x);
   vec3 tanX=normalize(dx*stY.y-dy*stX.y+vec3(.0000001));
   vec3 tanY=normalize(dy*stX.x-dx*stY.x+vec3(.0000001));
   normal=normalize(normal+signJ*(tanX*taperGradient.x+tanY*taperGradient.y));
 }
`;
export function botanicalDetail(q){
 q.vertexShader='attribute vec4 leafPanel;varying vec4 botanicalUV;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n botanicalUV=leafPanel;');
 q.fragmentShader='varying vec4 botanicalUV;\n'+q.fragmentShader.replace('#include <color_fragment>',bladeColor)
   .replace('#include <normal_fragment_maps>',bladeNormal)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor*=1.-wetScale;')
}
