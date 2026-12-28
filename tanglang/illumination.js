import {joints,railSurface,hallSheet,platformSheet,glassFinish} from './railOptics.js';
import * as T from 'three';
import {field} from '../center/lightTexture.js';
import {stations,baseY} from './line.js';
const header=`
 varying vec3 vMetro;
 uniform highp sampler3D rail0,rail1;
 uniform mat4 railSpace0,railSpace1;
 uniform float railNight,railDiffuse;
`;
const indirect=`
 #include <aomap_fragment>
 vec3 nMetro=inverseTransformDirection(normal,viewMatrix);
 vec4 pMetro=vec4(vMetro+nMetro*.262+vec3(0.,.036*(1.-abs(nMetro.y)),0.),1.);
 bool eastMetro=vMetro.z>200.;
 vec3 railUVW=eastMetro?(railSpace0*pMetro).xyz:(railSpace1*pMetro).xyz;
 vec3 railD=abs(railUVW-vec3(.5));
 float railBoundary=max(railD.x,max(railD.y,railD.z));
 if(railBoundary<.5){
  vec3 sampleLight=eastMetro?texture(rail0,railUVW).rgb:texture(rail1,railUVW).rgb;
  float maskRail=1.-smoothstep(.457,.5,railBoundary);
  float occRail=.249+.751*smoothstep(.039,.879,sampleLight.r);
  float hemRail=smoothstep(.087,.77,sampleLight.g);
  float roomLight=pow(sampleLight.b,1.065)*(1.+.136*nMetro.y)*(1.055+.431*railNight);
  float skyLight=.367+.664*hemRail;
  float bounceRail=(1.-hemRail)*(.178+.058*max(0.,-nMetro.y));
  reflectedLight.indirectDiffuse*=mix(1.,occRail*skyLight,maskRail);
  reflectedLight.indirectSpecular*=mix(1.,(.21+.79*occRail)*(.397+.603*hemRail),maskRail);
  reflectedLight.directDiffuse*=mix(1.,(.54+.46*occRail)*(.77+.23*hemRail),maskRail);
  reflectedLight.directSpecular*=mix(1.,(.74+.26*occRail),maskRail);
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(.963,.999,1.026)*occRail*railDiffuse*(roomLight+bounceRail)*maskRail;
  ${railSurface}
 }
`;
export function illumination(k,data){
 const src=data?.['tanglang-light.bin'];
 if(!src?.length)return;
 const a=field(src,0,0),b=a&&field(src,a.next,0);
 if(!a||!b)return;
 const m={railNight:k.night};
 k.bakedTextures=[a.t,b.t];
 for(const [i,f] of [a,b].entries()){
  const s=stations[i];
  const local=new T.Matrix4().makeRotationY(-s.angle).multiply(new T.Matrix4().makeTranslation(-s.origin[0],-baseY-s.base,-s.origin[1]));
  m['rail'+i]={value:f.t};
  m['railSpace'+i]={value:new T.Matrix4().makeScale(...f.inv.toArray()).multiply(new T.Matrix4().makeTranslation(-f.origin.x,-f.origin.y,-f.origin.z)).multiply(local)};
 }
 for(let l of k.lights){
  if(!stations.some(s=>Math.hypot(s.origin[0]-l.x,s.origin[1]-l.z)<78))continue;
  if(l.intensity>12&&l.intensity!==15.72)l.baked=true;
 }
 for(const [name,v]of Object.entries({shaft:1.014,alum:.673,steel:.775,solid:1,stone:.93,stationDeck:1.127,concourse:.986,read:1.106,smoke:.181,azure:.144,glass:.14})){
  const material=k.mm[name];
  const kind=name==='concourse'?'gloss':material.transparent?'glass':'plain';
  const response={value:v};
  material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,m,{railDiffuse:response});
   shader.vertexShader='varying vec3 vMetro;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 vMetroP=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     vMetroP=instanceMatrix*vMetroP;
    #endif
    vMetro=(modelMatrix*vMetroP).xyz;
   `);
   if(name==='stationDeck'||name==='concourse'){
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
     #include <map_fragment>
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.591,.554,.551),.446);
    `);
   }
   shader.fragmentShader=header+shader.fragmentShader.replace('#include <aomap_fragment>',indirect+(kind==='gloss'?hallSheet+joints:name==='stationDeck'?platformSheet+joints:''));
   if(kind==='glass')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',glassFinish);
  };
  material.customProgramCacheKey=()=> 'rail-B3-'+kind+(name==='stationDeck'?'deck':'');
 }
}
