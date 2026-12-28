// Mobile equipment is installed after the static floor and the stands. Read the
// same lamp and visibility volumes, then integrate the two actual ceiling arrays
// over the moving curved surface. Each entry holds a source and its beam power.
import * as T from 'three';
const hdr=`
uniform highp sampler3D courtA,courtB;
uniform vec3 sportsCornerA,sportsCornerB,sportsIndexA,sportsIndexB;
uniform float sportsNight;
uniform vec4 sportsLamp[104];
`;
const sample=`
#if defined(RE_Direct) && defined(STANDARD)
{
 vec3 sportsAt=cameraPosition-vViewPosition*mat3(viewMatrix);
 bool arena=sportsAt.z< -489.;
 vec3 slab=sportsAt-vec3(439.65,39.25,-520.55);
 vec2 court=mat2(.9996825,.025197,-.025197,.9996825)*slab.xz;
 vec3 off=arena?vec3(court.x,slab.y-8.61,court.y):sportsAt-vec3(428.8,52.39,-452.33);
 vec3 extent=arena?vec3(18.88,8.672,22.06):vec3(20.84,4.42,16.89);
 if(!arena)off.xz+=vec2(-5.132,2.903);
 vec3 edges=extent-abs(off);
 float blend=smoothstep(.0,.73,min(min(edges.x,edges.z),edges.y*6.8));
 if(blend>.0){
   vec3 wn=inverseTransformDirection(normal,viewMatrix);
   vec3 lookupAt=sportsAt+vec3(0.,.046,0.)+.126*wn;
   vec3 q=arena?texture(courtA,(lookupAt-sportsCornerA)*sportsIndexA).rgb:
                texture(courtB,(lookupAt-sportsCornerB)*sportsIndexB).rgb;
   float locality=smoothstep(.024,.962,q.r);
   float electrical=(.959+.117*sportsNight)*blend;
   float g=clamp(pow(q.b,1.31)*1.81,.0,1.345)*(.483+.517*locality)*electrical;
   // The bounced component is warm under the maple floor, even in daylight.
   vec3 paint=mix(vec3(1.0,.718,.475),vec3(.835,.912,1.),smoothstep(-.801,.627,wn.y));
   vec3 spill=paint*(.21-.089*wn.y)*g;
   reflectedLight.indirectDiffuse+=material.diffuseColor*spill;
   int startSports=arena?0:56;
   int sources=arena?56:48;
   for(int i=0;i<56;i++){
     if(i>=sources)break;
     vec4 source=sportsLamp[i+startSports];
     vec3 arm=source.xyz-sportsAt;
     float rr=dot(arm,arm)+.058;
     vec3 dir=arm*inversesqrt(rr);
     if(dot(wn,dir)<=0.||dir.y<.02)continue;
     float beam=dir.y*smoothstep(.177,.719,dir.y);
     IncidentLight courtLight;
     courtLight.color=vec3(.9,.953,1.)*(source.w*g*beam/rr);
     courtLight.direction=mat3(viewMatrix)*dir;
     courtLight.visible=true;
     RE_Direct(courtLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
   }
 }
}
#endif`;
export function courtFlux(k,low,high) {
 const list=[];
 for(const [set,intensity] of [[k.arenaBanks,31.74],[k.trainingBanks,21.3]]){
  if(!set)return;
  for(const [x,y,z] of set)list.push(new T.Vector4(x,k.ground+y,z,intensity))
 }
 if(list.length!==104)return;
 const u={courtA:{value:high.t},courtB:{value:low.t},sportsCornerA:{value:high.origin},sportsCornerB:{value:low.origin},
   sportsNight:k.night,sportsIndexA:{value:high.inv},sportsIndexB:{value:low.inv},sportsLamp:{value:list}};
 const local=new Map();
 function coat(m,clone=false) {
   if(!m?.isMeshStandardMaterial)return m;
   if(local.has(m))return local.get(m);
   const old=m.onBeforeCompile,ck=m.customProgramCacheKey(),mat=clone?m.clone():m;
   mat.customProgramCacheKey=()=>ck+'-arena-motion-1';
   mat.onBeforeCompile=function(s,r){
     old.call(this,s,r);
     if(s.uniforms.sportsLamp)return;
     Object.assign(s.uniforms,u);
     s.fragmentShader=hdr+s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+sample)
   };
   mat.needsUpdate=true;local.set(m,mat);local.set(mat,mat);
   return mat;
 }
 for(const spec of k.basketball)spec.applyVenueLight=group=>group.traverse(o=>{
   if(o.material)o.material=Array.isArray(o.material)?o.material.map(m=>coat(m,true)):coat(o.material,true);
 });
 k.lightPlayingBall=m=>coat(m);
}
