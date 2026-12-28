// A coarse three-dimensional volume supplies bounce and sky colour in every
// direction. On principal floors and walls, replace the direct fixture term
// with finite area samples projected through the actual room geometry.
import * as T from 'three';
import {D} from '../src/base.js';
const num=n=>Number(n).toFixed(7);
const vec=v=>'vec'+v.length+'('+v.map(num).join(',')+')';
function shader(src,ids,power,ambient){
 const {width:w,height:h}=src;
 return ids.map(i=>{
  const q=src.patches[i],dotNormal='dot(srfNormal,'+vec(q.n)+')';
  const amp=power[i]??power.default??1;
  return `
  if(${dotNormal}>.87){
   vec3 rp=srfWorld-${vec(q.p)};
   if(abs(dot(rp,${vec(q.n)}))<${num(q.edge)}){
    vec2 st=vec2(dot(rp,${vec(q.u)}),dot(rp,${vec(q.v)}))*${vec([1/q.w,1/q.h])};
    if(all(greaterThanEqual(st,vec2(0.)))&&all(lessThanEqual(st,vec2(1.)))){
      vec2 uv=${vec([q.x/w,q.y/h])}+st*${vec([q.W/w,q.H/h])};
      vec3 radiance=textureLod(srfMap,uv,clamp(log2(.067*length(vViewPosition)),0.,2.6)).xyz;
      float contact=.13+.87*smoothstep(.045,.99,radiance.x);
      vec2 e=radiance.yz*radiance.yz*2.;
      vec3 stationary=vec3(1.,.636,.328)*e.x+vec3(.83,.924,1.)*e.y;
      float night=1.026+.15*srfNight;
      srfFixture=srfFixture*${num(ambient[i]??ambient.default??.33)}+stationary*${num(amp)}*night;
      srfFixture*=.47+.53*contact;
      reflectedLight.indirectDiffuse*=contact;
      reflectedLight.directDiffuse*=contact;
      reflectedLight.indirectSpecular*=.521+.479*contact;
    }
   }
  }`;
 }).join('\n');
}
const slots={
 center:['vCWorld','cN','cNight','cEmission','lit','vis','cTint'],
 gym:['vCWorld','cN','cNight','cEmission','lit','vis','cTint'],
 hui:['vHuiPos','nWorld','huiNight','huiMat','lamp','visibility','tint'],
 lakeside:['vLakePos','nWorld','lakeNight','lakeMat','lamp','visibility','tint']
};
export function roomLight(k,src,power={},ambient={}){
 if(!k.bakedTextures)return;
 const name=src.name+'-irradiance',url=k.assets[name+'.webp'];
 if(!url)return;
 const map=D.tex[name]??new T.TextureLoader().load(url);
 map.colorSpace=T.NoColorSpace;map.flipY=false;map.minFilter=T.LinearMipmapLinearFilter;
 map.wrapT=map.wrapS=T.ClampToEdgeWrapping;map.anisotropy=1;map.needsUpdate=true;
 if(!D.tex[name])k.bakedTextures.push(map);
 const [p,n,night,mat,lit,vis,tint]=slots[src.name];
 const mark='totalEmissiveRadiance+=diffuseColor.rgb*'+tint+'*'+vis+'*'+mat+'*('+lit+'+bounce);';
 for(const [key,m]of Object.entries(k.mm)){
  const ids=src.patches.map((q,i)=>q.materials.includes(key)?i:-1).filter(i=>i>=0);
  if(!ids.length||!m.isMeshStandardMaterial)continue;
  const prior=m.onBeforeCompile,cache=m.customProgramCacheKey(),program=shader(src,ids,power,ambient);
  m.onBeforeCompile=function(s,r){
   prior.call(this,s,r);
   if(!s.fragmentShader.includes(mark))return;
   s.uniforms.srfMap={value:map};
   s.fragmentShader='uniform highp sampler2D srfMap;\n'+s.fragmentShader.replace(mark,`
    vec3 srfWorld=${p}-vec3(0.,${num(k.ground)},0.);
    vec3 srfNormal=${n};
    float srfNight=${night};
    vec3 srfFixture=${tint}*${lit};
    ${program}
    totalEmissiveRadiance+=diffuseColor.rgb*${vis}*${mat}*(srfFixture+${tint}*bounce);
   `);
  };
  m.customProgramCacheKey=()=>cache+'-nearplane-'+ids.join('.');
 }
}
