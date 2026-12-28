// Visibility, sky access and fixed lamp irradiance on two overlapping grids.
// Keep the moving doors out of the bake and sample them at the current pose.
import {field} from '../center/lightTexture.js';
import {D,signal as U} from '../src/base.js';
const declarations=`
uniform highp sampler3D hutL,hutU;
uniform vec3 hutBase,hutTop,hutLS,hutUS;
uniform float hutNight;
`;
const light=`
 #include <aomap_fragment>
 vec3 hutN=inverseTransformDirection(normal,viewMatrix);
 vec3 hutP=cameraPosition-(vViewPosition*mat3(viewMatrix))+.065*hutN;
 vec3 hutA=(hutP-hutBase)*hutLS;
 vec3 hutB=(hutP-hutTop)*hutUS;
 vec3 hutIrr=vec3(1.,1.,0.);
 if(all(lessThan(abs(hutA-.5),vec3(.5)))){
   vec3 edge=abs(hutA-.5);
   float cover=1.-smoothstep(.469,.497,max(max(edge.x,edge.y),edge.z));
   hutIrr=mix(hutIrr,texture(hutL,hutA).rgb,cover);
 }
 if(all(lessThan(abs(hutB-.5),vec3(.5)))){
   vec3 edge=abs(hutB-.5);
   float cover=1.-smoothstep(.442,.498,max(max(edge.x,edge.y),edge.z));
   hutIrr=mix(hutIrr,texture(hutU,hutB).rgb,cover);
 }
 float hutOcc=.353+.647*smoothstep(.053,.83,hutIrr.x);
 float hutSky=smoothstep(.085,.78,hutIrr.y);
 float hutGlob=hutOcc*(.54+.46*hutSky);
 reflectedLight.indirectDiffuse*=hutGlob;
 reflectedLight.indirectSpecular*=hutGlob;
 reflectedLight.directDiffuse*=.47+.53*hutOcc;
 reflectedLight.directSpecular*=.70+.30*hutOcc;
 vec3 hutTint=mix(vec3(1.,.924,.814),vec3(1.,.714,.444),hutNight);
 float hutBounce=(.057+.058*hutNight+.029*max(-hutN.y,0.))*(1.-hutSky);
 float hutLamp=pow(hutIrr.z,1.23)*(.54+.218*hutN.y)*(.68+.41*hutNight);
 totalEmissiveRadiance+=diffuseColor.rgb*hutTint*hutOcc*(hutBounce+hutLamp);
`;
export function lightVillage(S){
 const raw=D.data['village-light.bin'];if(!raw)return;
 const low=field(raw,0,S.old.y);if(!low)return;
 const upper=field(raw,low.next,S.old.y);if(!upper)return;
 const u={hutL:{value:low.t},hutU:{value:upper.t},hutBase:{value:low.origin},hutTop:{value:upper.origin},hutLS:{value:low.inv},hutUS:{value:upper.inv},hutNight:U.night};
 const chosen=new Set(['斑驳灰墙','三合土窗膛','庭院石','旧木构','小青瓦','旧铁','灰缝与石材','砖缝地面','内壁 · 石灰与土','旧屋 · 砂浆','旧屋黑瓦底']);
 const seen=new Set();
 function paint(m){
  if(!m?.isMeshStandardMaterial||!chosen.has(m.name)||seen.has(m))return;
  seen.add(m);
  if(m.name==='内壁 · 石灰与土')m.color.setRGB(1.97,2.193,2.615);
  const previous=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.customProgramCacheKey=()=>key+'_village1';
  m.onBeforeCompile=function(s,renderer){
   previous.call(this,s,renderer);
   Object.assign(s.uniforms,u);
   s.fragmentShader=declarations+s.fragmentShader.replace('#include <aomap_fragment>',light)
  }
 }
 S.group.traverse(o=>Array.isArray(o.material)?o.material.forEach(paint):paint(o.material));
}
