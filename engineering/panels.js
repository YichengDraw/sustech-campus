import {granitePanel} from '../science/stone.js';
export function panels(k){
 const {mat}=k;
 const m=mat.blockStone=mat.pier.clone();
 m.name='细面花岗岩';
 m.userData.cast=true;
 m.roughness=.713;m.metalness=.018;
 granitePanel(m,mat.sand.map,mat.sand.normalMap);
 const hardware=mat.anodized=mat.trim.clone();
 hardware.name='铝合金断桥窗';
 hardware.roughness=.264;hardware.metalness=.317;
 hardware.envMapIntensity=1.346;
 // Anisotropic finish and dark glazing gaskets run along the long edge.
 hardware.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 aluUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\naluUV=uv;');
   s.fragmentShader='varying vec2 aluUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float aluBand=abs(aluUV.x-.5);
     float aluPx=max(.003,fwidth(aluUV.x));
     float aluSeal=smoothstep(.431-aluPx*.46,.439+aluPx*.46,aluBand);
     float aluLip=1.-smoothstep(.011,.032+aluPx*.47,abs(aluBand-.39));
     float aluGap=1.-smoothstep(.003,.011+aluPx*.44,aluBand);
     float aluClose=1.-smoothstep(.021,.312,aluPx);
     diffuseColor.rgb*=1.+aluClose*(.147*aluLip-.716*aluGap-.79*aluSeal);
   `)
 };
 hardware.customProgramCacheKey=()=> 'engAluminium1'
}
