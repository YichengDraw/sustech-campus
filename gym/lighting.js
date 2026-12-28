import * as T from 'three';
import {roomLight} from '../center/surfaceLight.js';
import {shift} from '../center/kit.js';
import {coatMirrors,coatFloor,polishPlanes} from '../center/polished.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './gym-probes.js';
import {patches} from './gym-floor.js';
import {practiceCenter,runCenter,fieldAngle} from './frame.js';
export function gymLights(k){
 const mm=k.mm;
 mm.lamp.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 diode;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 pad=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    pad=instanceMatrix*pad;
   #endif
   diode=(modelMatrix*pad).xyz;
  `);
  s.fragmentShader='varying vec3 diode;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   if(diode.y>55.26&&diode.x>416.91)totalEmissiveRadiance*=vec3(7.2,9.7,13.8);
   else if(diode.z< -490.0&&diode.x<409.3)totalEmissiveRadiance*=vec3(.26,.29,.33);
   else totalEmissiveRadiance*=vec3(2.15,2.18,2.23);
  `);
 };
 mm.lamp.customProgramCacheKey=()=>'gym-diode';
 mm.skylight.emissive.set(0xdce8f5);
 k.updaters.push((d,t,c,n)=>{mm.skylight.emissiveIntensity=.424*(1.-n)+.021;});
 mm.acoustic.color.setHex(0xb4bdc3);
 // The big ceiling floodlights have broad throw. The martial arts room
 // uses narrow warm spotlights on both sides of the exposed ducts.
 roomLight(k,patches,
  [2.171,1.951,.832,.967,1.649,2.162,3.25,3.25,1.82,3.139,3.06],
  [.336,.126,.411,.172,.61,.61,.265,.265,.336,.345,.339]);
 const mirror=createRoomReflections({THREE:T,assets:k.assets,layout});
 function sample(key,type,rooms,reach,distance,strength,grazing,blur){
  mirror.apply(mm[key],{type,rooms,reach,distance,strength,grazing,blur});
 }
 sample('maple','floor',[0,8],.532,51,.067,.335,1.423);
 sample('paint','floor',[0,8],.421,51,.066,.309,1.628);
 sample('sport','floor',[0,2,3,5,6,7,8,9],.396,42,.033,.137,2.37);
 sample('floor','floor',[0,3,4],.542,35,.057,.286,1.51);
 sample('tile','floor',[1],.939,37,.053,.235,2.05);
 sample('glass','glass',[0,1,2,3,4,5,7,8,11,16,17],.637,33,.278,.371,.825);
 sample('glaze','glass',[0,1,2,3,4,5,7,8,11,16,17],.737,31,.223,.394,1.164);
 sample('mirror','metal',[1,2,3,4,8],1.649,37,.643,.27,.563);
 sample('steel','metal',[2,3,4,9],1.475,23,.217,.21,1.647);
 k.updaters.push(()=>mirror.setNight(k.night.value));
 const xy=(u,v)=>shift(runCenter,fieldAngle,u,v);
 const walls=[];
 for(const h of [.062,3.622])for(const [v,V] of [[-18.681,-3.231],[-1.969,14.113]]){
  walls.push([xy(-21.7955,v),xy(-21.7955,V),h+.101,h+2.708,8.695]);
 }
 walls.push([xy(-36.184,21.717),xy(-36.184,-24.343),12.881,15.605,16.762]);
 const silver=coatMirrors(k,mm.mirror,'vCWorld','cN',walls);
 let dynamic;
 if(k.bakedTextures){
  coatFloor(mm.maple,'vCWorld','cN',{f0:.042,sharp:.00197,rough:.00784,contrast:.774});
  coatFloor(mm.paint,'vCWorld','cN',{f0:.04,sharp:.00224,rough:.00811,contrast:.708});
  coatFloor(mm.sport,'vCWorld','cN',{f0:.033,sharp:.00632,rough:.01074,contrast:.283});
  coatFloor(mm.floor,'vCWorld','cN',{f0:.041,sharp:.00251,rough:.00719,contrast:.617});
  coatFloor(mm.tile,'vCWorld','cN',{f0:.039,sharp:.00239,rough:.00914,contrast:.533});
  dynamic=polishPlanes(k,[
    [...runCenter,fieldAngle,[[-21.14,16.819,-22.075,22.081,.062,4.047],[-30.47,-21.174,-24.82,16.331,.062,3.313],[-30.47,-21.166,-24.83,16.26,3.622,3.458],[-47.845,-30.446,-32.84,35.249,.062,3.5]]],
    [...practiceCenter,0,[[-15.778,26.331,-15.563,8.563,8.981,4.47]]]
  ]);
 }
 return result=>{
  const prior=result.dispose;result.dispose=()=>{silver?.();dynamic?.dispose();mirror.dispose();prior();};
  return result;
 };
}
