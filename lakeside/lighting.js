// Daylight and electric light in the lakeside shops, pavilions and sample suites.
// All coordinates are drawn in metres in the dormitory and pavilion frames.
import * as T from 'three';
import {shift} from '../center/kit.js';
import {roomLight} from '../center/surfaceLight.js';
import {coatMirrors,coatFloor,polishPlanes} from '../center/polished.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './lakeside-probes.js';
import {patches} from './lakeside-floor.js';
const num=x=>Number(x).toFixed(6);
// The three sample dormitories have independent lighting switches. The switch
// affects the emitter, the direct component of the baked field and the warm
// bounce, leaving transmission through the balcony opening and real sun.
function switches(k){
 const zones=k.localLamps;
 if(!zones?.length)return;
 const dims={value:new T.Vector3(1,1,1)};
 k.updaters.push((dt)=>{
  for(let i=0;i<3;i++){
   const prev=dims.value.getComponent(i),target=zones[i].on?1:0;
   if(prev!==target)dims.value.setComponent(i,Math.abs(prev-target)<.002?target:prev+(target-prev)*(1-Math.exp(-dt*21.4)));
  }
 });
 const prefix='uniform vec3 lakePower;\n';
 const code=`
 vec2 suiteRoom=vec2(1.,-9.);
 if(vLakePos.y>${num(k.ground+4.499)}&&vLakePos.y<${num(k.ground+7.576)}){
 ${zones.map((z,i)=>{
   const c=num(Math.cos(z.a)),s=num(Math.sin(z.a));
   return `{
    vec2 local=mat2(${c},${s},-(${s}),${c})*(vLakePos.xz-vec2(${num(z.o[0])},${num(z.o[1])}));
    if(abs(local.x)<1.751&&local.y>-.071&&local.y<${num(z.L+.049)})suiteRoom=vec2(lakePower[${i}],local.y-${num(z.L)});
   }`;
  }).join('\n')}
 }`;
 const lamp=k.mm.lamp;
 lamp.onBeforeCompile=s=>{
  s.uniforms.lakePower=dims;
  s.vertexShader='varying vec3 vLakePos;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 lakeLamp=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    lakeLamp=instanceMatrix*lakeLamp;
   #endif
   vLakePos=(modelMatrix*lakeLamp).xyz;
  `);
  s.fragmentShader=prefix+'varying vec3 vLakePos;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   ${code}
   totalEmissiveRadiance*=vec3(2.377,2.786,3.528)*suiteRoom.x;
   diffuseColor.rgb*=.117+.883*suiteRoom.x;
  `);
 };
 lamp.customProgramCacheKey=()=>'lake-toggle-led';
 if(!k.bakedTextures)return;
 const response=code+`
  if(suiteRoom.y> -7.){
   float daylight=(1.-lakeNight)*exp(.411*suiteRoom.y);
   vec3 sunTint=vec3(.83,.921,1.)*daylight*(.197+.192*max(0.,nWorld.y));
   float electrical=.013+.987*suiteRoom.x;
   totalEmissiveRadiance=totalEmissiveRadiance*electrical+diffuseColor.rgb*sunTint*visibility;
   reflectedLight.indirectDiffuse*=mix(vec3(.446,.492,.559),vec3(1.),suiteRoom.x);
   reflectedLight.indirectSpecular*=.264+.736*suiteRoom.x;
  }`;
 for(const key of ['porcelain','alum','desk','solid','read','textile','wood','bedding','seat','cloth','mirror','steel','stucco','brushed','rubber','glass','books','floor','frame']){
  const m=k.mm[key];if(!m?.isMeshStandardMaterial)continue;
  const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('float lamp=pow('))return;
   s.uniforms.lakePower=dims;
   s.fragmentShader=prefix+s.fragmentShader.replace('vec3 totalDiffuse =',response+'\nvec3 totalDiffuse =');
  };
  m.customProgramCacheKey=()=>cache+'-suite-led2';
 }
}
export function lakeLight(k){
 const mm=k.mm;
 mm.tile.map?.repeat.set(1,1);
 mm.tile.color.multiplyScalar(.816);
 roomLight(k,patches,
  [2.119,2.172,2.861,2.338,2.416,2.444,2.361,2.394,3.641,2.355,1.916,2.252,2.327,2.489,2.719,2.413,2.366,2.416,2.483,2.381,2.507,1.387,1.348],
  [.374,.352,.292,.304,.31,.26,.268,.26,.234,.292,.272,.311,.296,.308,.337,.26,.28,.34,.337,.335,.362,.273,.317]);
 switches(k);
 const mirror=createRoomReflections({THREE:T,assets:k.assets,layout});
 const list=(n,t=0)=>Array.from({length:n},(_,i)=>i+t);
 const club=list(11),study=[11,12,13,14,15,16,17],shops=list(12,18);
 function sample(key,type,rooms,reach,distance,strength,grazing,blur){
  mirror.apply(mm[key],{type,rooms,reach,distance,strength,grazing,blur});
 }
 sample('mirror','metal',[6,7,12,14,16],1.29,21,.702,.206,.37);
 sample('brushed','metal',study,.714,11,.405,.133,1.805);
 sample('glass','glass',[...study,...club,...shops],.65,29,.301,.422,.864);
 sample('glaze','glass',[...club,...study,...shops],.76,28,.281,.353,1.124);
 sample('wood','wood',[0,1,3,4,8,9,10,11,13,15,17,19,24],.464,17,.072,.181,2.137);
 sample('veneer','floor',[6],.3,28,.081,.294,1.612);
 sample('tile','floor',club,.377,33,.078,.262,1.914);
 sample('porcelain','floor',[...study,...shops],.52,21,.088,.295,1.589);
 sample('steel','metal',[0,6,7,...study,19,20,22,24],.643,12,.175,.27,1.442);
 const mixed=[];
 if(k.bakedTextures){
  coatFloor(mm.veneer,'vLakePos','nWorld',{f0:.039,sharp:.0029,rough:.0083,contrast:.651});
  coatFloor(mm.tile,'vLakePos','nWorld',{f0:.034,sharp:.00374,rough:.0094,contrast:.534});
  coatFloor(mm.porcelain,'vLakePos','nWorld',{f0:.04,sharp:.00196,rough:.0065,contrast:.719});
  for(const [i,q]of layout.boxes.entries()){
   if(i===7||i===17)continue;
   const [x,,z]=q.center,a=q.yaw,[w,,d]=q.size.map(v=>v*.5);
   const level=i===6?.1:i<11?.077:i<17?4.555:.079;
   mixed.push([x,z,a,[[-w,w,-d,d,level,i>=11&&i<17?2.91:3.963]]]);
  }
 }
 const card=polishPlanes(k,mixed);
 const room=layout.boxes[6],point=(u,v)=>shift([-120.235,-313.489],room.yaw,u,v);
 const silver=coatMirrors(k,mm.mirror,'vLakePos','nWorld',[
  [point(.703,12.3515),point(.703,.6545),.189,3.369,14.916],
  [point(22.5035,.5165),point(28.4265,.5165),.1765,2.9675,12.05]]);
 k.updaters.push(()=>mirror.setNight(k.night.value));
 return result=>{
  const old=result.dispose;
  result.dispose=()=>{silver?.();card.dispose();mirror.dispose();old();};
  return result;
 };
}
