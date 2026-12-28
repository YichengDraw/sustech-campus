import {installAtrium,courtHeader,courtSource,courtNames,courtBody} from './atriumLight.js';
import * as T from 'three';
import {field} from '../center/lightTexture.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './town-probes.js';

const header=`
 varying vec3 retailP;
 uniform highp sampler3D retailVol;
 uniform mat4 retailGrid;
 uniform float retailStrength,retailNight;
`;
const fill=`
 #include <aomap_fragment>
 vec3 tgN=inverseTransformDirection(normal,viewMatrix);
 vec4 tgGrid=retailGrid*vec4(retailP+.317*tgN,1.);
 vec3 tgBound=abs(tgGrid.xyz-.5);
 float tgClip=max(tgBound.z,max(tgBound.x,tgBound.y));
 if(tgClip<.5){
   vec3 tgField=texture(retailVol,tgGrid.xyz).rgb;
   float tgOccl=.135+.865*smoothstep(.185,.952,tgField.r);
   float tgSky=smoothstep(.13,.79,tgField.g);
   float tgAir=.126+.764*tgSky;
   float tgEdge=(1.-smoothstep(.455,.5,tgBound.x))*(1.-smoothstep(.475,.5,tgBound.z))*(1.-smoothstep(.491,.5,tgBound.y));
   float tgMix=tgOccl*retailStrength*tgEdge;
   float tgIndirect=.072+.067*(1.-tgSky)+.05*max(-tgN.y,0.);
   float tgLum=pow(tgField.b,1.193)*(.828+.173*tgN.y);
   float tgBase=(tgIndirect+tgLum)*(1.+.114*retailNight);
   reflectedLight.indirectDiffuse*=mix(1.,tgAir*tgOccl,tgEdge);
   reflectedLight.indirectSpecular*=mix(1.,(.18+.713*tgSky)*tgOccl,tgEdge);
   reflectedLight.directDiffuse*=mix(1.,(.419+.439*tgSky)*tgOccl,tgEdge);
   reflectedLight.directSpecular*=mix(1.,.13+tgSky*.87,tgEdge);
   ${courtSource}
 }
`;
const matProfile={
 tileTown0:.945,tileTown1:.876,tileTown2:.897,tileTown3:.917,
 galleryTrim:1.172,galleryFascia:1.213,galleryEdge:1.091,galleryPane:.219,ceilingGrid:1.139,
 signArt:.519,shopArt:.829,posterTown:.726
};
export function townLight(f,raw,assets){
 const {k}=f;
 const mirror=createRoomReflections({THREE:T,assets,layout});
 k.updaters.push((dt,t,camera,night)=>mirror.setNight(k.night.value));
 const src=raw?.['tanglang-light.bin'];
 if(src){
  const a=field(src,0,0),b=a&&field(src,a.next,0),c=b&&field(src,b.next,0);
  if(c){
   k.bakedTextures.push(c.t);
   for(let l of k.lights)if(l.radius===9.232||l.intensity===4.314)l.baked=true;
   const world=new T.Matrix4().makeRotationY(-f.a).multiply(new T.Matrix4().makeTranslation(-f.origin[0],-k.ground,-f.origin[1]));
   const local=new T.Matrix4().makeScale(...c.inv.toArray()).multiply(new T.Matrix4().makeTranslation(-c.origin.x,-c.origin.y,-c.origin.z)).multiply(world);
   const uniform={...installAtrium(k,world),retailVol:{value:c.t},retailGrid:{value:local},retailNight:k.night};
   for(let [name,v] of Object.entries(matProfile)){
    const m=k.mm[name];if(!m)continue;
    const apply=m.onBeforeCompile.bind(m),tag=m.customProgramCacheKey();
    m.onBeforeCompile=(s,r)=>{
     apply(s,r);
     Object.assign(s.uniforms,uniform,{retailStrength:{value:v}});
     s.vertexShader='varying vec3 retailP;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 tp0=vec4(transformed,1.);
      #ifdef USE_INSTANCING
       tp0=instanceMatrix*tp0;
      #endif
      retailP=(modelMatrix*tp0).xyz;
     `);
     s.fragmentShader=header+courtHeader+s.fragmentShader.replace('#include <aomap_fragment>',fill);
     if(name==='signArt')s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',courtNames);
     if(name==='galleryFascia'||name==='ceilingGrid')s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',courtBody);
    };
    m.customProgramCacheKey=()=>tag+'tgLightB2'+name.replace(/[0-3]$/,'');
   }
  }
 }
 for(let j=0;j<4;j++){
  const rooms=layout.boxes.map((q,i)=>[q,i]).filter(([q])=>Math.abs(q.center[1]-k.ground-[9.2,14.3,19.431,24.7][j])<2.42).map(q=>q[1]);
  if(rooms.length)mirror.apply(k.mm['tileTown'+j],{type:'floor',rooms,reach:1.6,distance:41,strength:.182,grazing:.364,blur:1.05});
 }
 if(layout.boxes.length){
  mirror.apply(k.mm['galleryFascia'],{type:'metal',strength:.179,grazing:.24,blur:1.32,distance:32});
  mirror.apply(k.mm['galleryPane'],{type:'glass',strength:.296,grazing:.36,blur:.87,distance:27});
 }
 return mirror;
}
