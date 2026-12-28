import {installLightMaps} from '../science/charts.js';
import {signal} from '../src/base.js';

// The atlas stores accessibility and three diffuse irradiance terms. Its
// luminaire channels contain reflected radiance after removing the direct
// segment. The central light grid adds direct diffuse/specular during play.
const shade=`
 if(ghUv.x>0.00001){
   vec4 bands=texture2D(ghAtlas,ghUv);
   vec3 energy=bands.gba*bands.gba*vec3(1.215067,1.712329,1.377410);
   float contact=.227+.773*bands.r;
   float ambient=clamp(.212+1.135*sqrt(energy.x),.241,1.119);
   float lights=(.52+ghNight*1.005)*energy.y+(ghNight+.115*ghDusk)*energy.z;
   vec3 indirect=lights*vec3(1.,.682,.432);
   vec3 reflectedSky=reflectedLight.indirectDiffuse*ambient;
   // An oak wall reflects slightly warmer light than the open sky.
   reflectedSky*=mix(vec3(1.138,1.018,.894),vec3(1.),smoothstep(.022,.405,energy.x));
   reflectedLight.indirectDiffuse=(reflectedSky+diffuseColor.rgb*indirect)*contact;
   reflectedLight.indirectSpecular*=contact*(.102+.856*ambient);
 }
`;
function receive(m,atlas,kind){
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=(s,r)=>{
   old.call(m,s,r);
   Object.assign(s.uniforms,{ghAtlas:{value:atlas},ghNight:signal.night,ghDusk:signal.sky});
   s.vertexShader='varying vec2 ghUv; attribute vec2 cfPatch;\n'+s.vertexShader.replace(
      '#include <project_vertex>','#include <project_vertex>\n ghUv=cfPatch;');
   s.fragmentShader='varying vec2 ghUv; uniform sampler2D ghAtlas; uniform float ghNight,ghDusk;\n'+s.fragmentShader.replace(
      '#include <aomap_fragment>','#include <aomap_fragment>\n'+(kind==='web' ? shade.replace('if(ghUv.x>', 'if(inverseTransformDirection(normal,viewMatrix).y<.76 && ghUv.x>') : shade))
 };
 m.customProgramCacheKey=()=>key+'__station_indirect'
}
export function stationLight(k,out,src){
 return src?installLightMaps(k,out,src,{receive}):out
}
