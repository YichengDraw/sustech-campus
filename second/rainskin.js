// Keep finished pavements under the same rain ceiling and reflection camera
// as the terrain. Each zone chooses whether distant tiles are under a roof.
import {signal as U} from '../src/base.js';
import {precip,rainSource,rings} from '../src/shelter.js';
import {roadway} from '../src/roadWater.js';

// Dry-to-wet albedo loss, saturated roughness, water retention and drainage.
const surfaces={
 slab:    [.282,.243,.83,.032],
 brick:   [.339,.291,.72,.068],
 granite: [.233,.191,.96,.008],
 asphalt: [.337,.251,.99,.024],
 wood:    [.295,.215,.47,.111]
};
const position=`
 #include <project_vertex>
 vec4 scFlPt=vec4(transformed,1.);
 #ifdef USE_BATCHING
  scFlPt=batchingMatrix*scFlPt;
 #endif
 #ifdef USE_INSTANCING
  scFlPt=instanceMatrix*scFlPt;
 #endif
 scFlWorld=(modelMatrix*scFlPt).xyz;
`;
const declarations=`
 varying vec3 scFlWorld;
 uniform float scFlWet,scFlTime;
 float scFlHash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float scFlNoise(vec2 p){
   vec2 i=floor(p),a=fract(p);
   a=a*a*(3.-2.*a);
   return mix(mix(scFlHash(i),scFlHash(i+vec2(1.,0.)),a.x),
              mix(scFlHash(i+vec2(0.,1.)),scFlHash(i+1.),a.x),a.y);
 }
 // Feather sub-texel cover changes across rainTop's 15.625 cm grid.
 float scFlAccess(vec3 p){
   vec2 tc=(p.xz-rainMin)*6.4-.5;
   vec2 b=fract(tc),lo=rainMin+(floor(tc)+.5)*.15625;
   vec3 q=vec3(lo.x,p.y,lo.y);
   vec2 stepXZ=vec2(.15625,0.);
   return mix(mix(rainAt(q),rainAt(q+stepXZ.xyy),b.x),
              mix(rainAt(q+stepXZ.yyx),rainAt(q+stepXZ.xyx),b.x),b.y);
 }
`;
function absorption(kind,roof){
 const [loss,rough,retention,runoff]=surfaces[kind];
 return `
 #include <roughnessmap_fragment>
 vec3 scFlArea=cross(dFdx(scFlWorld),dFdy(scFlWorld));
 vec3 scFlGeom=scFlArea*inversesqrt(max(1.e-22,dot(scFlArea,scFlArea)));
 float scFlDistance=length(cameraPosition-scFlWorld);
 float scFlWater=0.,scFlPools=0.;
 if(scFlWet>.002&&scFlGeom.y>.86){
   vec2 scFlUV=scFlWorld.xz;
   vec2 scFlOffset=abs(scFlUV-rainMin-25.);
   float scFlRegion=1.-smoothstep(21.,24.75,max(scFlOffset.x,scFlOffset.y));
   float scFlAccessHere=${roof?'0.':'1.'};
   if(scFlRegion>0.)scFlAccessHere=mix(scFlAccessHere,scFlAccess(scFlWorld),scFlRegion);
   float scFlFacing=smoothstep(.86,.995,scFlGeom.y);
   scFlWater=scFlWet*scFlFacing*scFlAccessHere;
   if(scFlWater>.002){
     // Nested hollows drain continuously with the road grade. The final
     // scale roughens their perimeter without crawling as the camera moves.
     mat2 scFlRot=mat2(.8,.6,-.6,.8);
     vec2 scFlBase=scFlRot*scFlUV;
     float scFlLocal=scFlNoise(scFlBase*.39+8.91);
     float scFlSilt=scFlNoise(scFlUV*1.29-.54);
     float scFlEdge=mix(scFlNoise(scFlBase*5.8),.5,smoothstep(9.,38.,scFlDistance));
     scFlWater*=.823+.177*scFlSilt;
     float scFlGrade=smoothstep(.993,.99982,scFlGeom.y);
     float scFlBed=.53*scFlLocal+.323*scFlSilt+.147*scFlEdge;
     float scFlSpill=.85+${runoff.toFixed(3)}-.423*scFlWater;
     scFlPools=${retention.toFixed(3)}*scFlGrade*smoothstep(.218,.687,scFlWater)
             *smoothstep(scFlSpill-.058,scFlSpill+.087,scFlBed);
     diffuseColor.rgb*=(1.-${loss.toFixed(3)}*scFlWater)*(1.-.193*scFlPools);
     roughnessFactor=mix(roughnessFactor,min(roughnessFactor,${rough.toFixed(3)}),scFlWater);
   }
 }
 `
}
const film=`
 #include <clearcoat_normal_fragment_begin>
 if(scFlPools>.005){
    vec2 scFlRipple=vec2(0.);
    if(fall>.02&&scFlDistance<19.)
     scFlRipple=dropsAt(scFlWorld.xz,scFlTime)*.162*fall*(1.-smoothstep(5.,19.,scFlDistance));
    vec3 scFlN=normalize(mat3(viewMatrix)*(scFlGeom+vec3(scFlRipple.x,0.,scFlRipple.y)));
    normal=normalize(mix(normal,scFlN,scFlPools*.94));
    roughnessFactor=mix(roughnessFactor,.069,scFlPools);
 }
`;
export function rainFinish(material,{kind='slab',shelter=1}={}){
 const prior=material.onBeforeCompile,key=material.customProgramCacheKey();
 const absorb=absorption(kind,shelter);
 material.customProgramCacheKey=()=>key+':rain-paving2:'+kind+':'+(+shelter);
 material.onBeforeCompile=function(s,renderer){
   prior.call(this,s,renderer);
   Object.assign(s.uniforms,precip,{scFlWet:U.wet,scFlTime:U.time});
   s.vertexShader='varying vec3 scFlWorld;\n'+s.vertexShader.replace('#include <project_vertex>',position);
   s.fragmentShader=rainSource+rings+declarations+s.fragmentShader
    .replace('#include <roughnessmap_fragment>',absorb)
    .replace('#include <clearcoat_normal_fragment_begin>',film)
    .replace('vec3 totalDiffuse =',`{
      vec3 worldP=scFlWorld;
      float wetHere=scFlWater,pools=scFlPools,distToCamera=scFlDistance;
      vec3 totalDiffuse =`);
   roadway(s);
   s.fragmentShader=s.fragmentShader.replace('vec3 totalDiffuse =','}\nvec3 totalDiffuse =');
 };
 material.needsUpdate=true;
 return material
}

