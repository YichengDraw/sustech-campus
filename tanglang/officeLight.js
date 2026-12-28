import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './office-probes.js';
// Neighbouring towers use separate light volumes. Projection happens in
// object space to keep the floor pattern locked to each entrance centreline.
import * as T from 'three';
import {coatFloor} from '../center/polished.js';
import {field} from '../center/lightTexture.js';

function seek(raw,n){
 if(!raw)return;
 const src=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
 let offset=0;
 for(let i=0;i<n;i++){
  if(offset+40>src.byteLength)return;
  offset+=40+3*src.getUint32(offset+4,true)*src.getUint32(offset+8,true)*src.getUint32(offset+12,true);
 }
 return field(raw,offset,0);
}
const header=`
 varying vec3 iWorld;
 uniform float iNight;
 uniform mat4 iFrameA,iFrameB;
 float iH(vec2 q){
  vec3 v=fract(q.xyx*vec3(.1011,.1139,.1087));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z);
 }
 float iNoise(vec2 p){
  vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(iH(a),iH(a+vec2(1.,0.)),f.x),mix(iH(a+vec2(0.,1.)),iH(a+vec2(1.,1.)),f.x),f.y);
 }
`;
const baked=`
 uniform highp sampler3D iLob,iPub;
 uniform vec3 iOriginA,iOriginB,iInvA,iInvB;
`;
const shape=`
 vec3 iNormal=inverseTransformDirection(normal,viewMatrix);
 bool iA3=iWorld.z>425.;
 vec3 ip=((iA3?iFrameA:iFrameB)*vec4(iWorld,1.)).xyz;
 vec3 inorm=mat3(iA3?iFrameA:iFrameB)*iNormal;
 float iU=clamp(1.+ip.z*.079,0.,1.);
 float iW=smoothstep(-6.,-3.,ip.x)*(1.-smoothstep(8.,11.,ip.x));
 float iDay=1.-iNight;
 vec3 iRad=vec3(.557,.274,.541);
`;
const trace=`
 float iDist=iA3?.256:.167;
 vec3 iP=(ip+inorm*iDist-(iA3?iOriginA:iOriginB))*(iA3?iInvA:iInvB);
 iRad=iA3?texture(iLob,iP).rgb:texture(iPub,iP).rgb;
`;
const tile=`
 vec2 iTile=ip.xz/(iA3?1.052:1.195);
 vec2 iT=floor(iTile),iFd=max(fwidth(iTile),vec2(.0001));
 vec2 iEdge=abs(fract(iTile+.5)-.5)/iFd;
 float iLine=1.-smoothstep(.189,1.08,min(iEdge.x,iEdge.y));
 float iSpec=iH(iT)*.087;
 float iFlek=iNoise(iTile*122.);
 float iSand=smoothstep(.47,.98,iFlek)*(1.-smoothstep(.007,.023,max(iFd.x,iFd.y)));
 float iCoarse=iNoise(iTile*8.34)*.043;
 float iWash=.967-iSpec+iCoarse+iSand*.665;
 diffuseColor.rgb*=iWash;
 diffuseColor.rgb=mix(diffuseColor.rgb,iA3?vec3(.428,.413,.389):vec3(.34,.337,.327),iLine*.518);
 roughnessFactor+=iSand*.097+iSpec*.25+iLine*.16;
`;
const marble=`
 vec2 iStoneUV=abs(inorm.z)>.8?ip.xy:ip.zy;
 vec2 iCoord=vec2(iStoneUV.x+.31*iStoneUV.y,iStoneUV.y-.335*iStoneUV.x);
 float iCoal=iNoise(iCoord*2.54)+.26*iNoise(iCoord*7.7)+.16*iNoise(iCoord*35.);
 float iCalcite=abs(fract((iCoord.x+.373*iCoal)*1.97)-.5);
 float iVein=(1.-smoothstep(.003,.017+fwidth(iCalcite),iCalcite))*(1.-smoothstep(.65,1.12,iCoal));
 diffuseColor.rgb*=.584+.68*iCoal;
 diffuseColor.rgb+=vec3(.291,.269,.247)*iVein;
 roughnessFactor+=.068*iCoal;
`;
const lighting=`
 float iOcc=.18+.82*smoothstep(.065,.87,iRad.r);
 float iSky=smoothstep(.11,.83,iRad.g);
 float iClear=clamp(.148+iSky*.784+.167*iU+.121*iW,0.,1.);
 vec3 iTint=iA3?vec3(.997,.973,.92):vec3(1.02,.909,.776);
 float iLamp=pow(iRad.b,1.12)*(iA3?.997:.862)*(.91+.166*inorm.y);
 float iUpper=.33*iDay*(iA3?iW*(.766+.188*clamp(ip.y/31.,0.,1.)):iU);
 float iFiller=.101+.051*max(-inorm.y,0.)+.097*iDay;
 vec3 iBloom=iTint*(iLamp*(1.+.213*iNight)+iFiller)+vec3(.86,.953,1.04)*iUpper;
 if(!iA3){
  // Blue LED stage and warm café cove mix around the front row.
  vec3 iStage=ip-vec3(-18.46,2.31,-5.);
  float iBeam=1.-smoothstep(2.57,10.6,length(iStage*vec3(.83,1.177,1.)));
  iBloom+=iBeam*vec3(.061,.117,.432)*(.533+.467*max(-inorm.x,0.));
  iBloom+=vec3(.19,.11,.044)*(1.-smoothstep(.62,4.,abs(ip.z+9.18)));
 }
 reflectedLight.indirectDiffuse*=iOcc*(.129+.714*iClear);
 reflectedLight.indirectSpecular*=(.178+.579*iClear)*iOcc;
 reflectedLight.directDiffuse*=iOcc*(.219+.714*iClear);
 reflectedLight.directSpecular*=.156+.754*iClear;
 totalEmissiveRadiance+=iBloom*diffuseColor.rgb*iOcc;
`;

export function officeMaterials(k,plans,raw){
 const [a,b]=plans;
 const model=o=>new T.Matrix4().makeRotationY(-o.angle).multiply(new T.Matrix4().makeTranslation(-o.origin[0],-o.y-k.ground,-o.origin[1]));
 const litA=seek(raw?.['tanglang-light.bin'],3),litB=seek(raw?.['tanglang-light.bin'],4);
 const active=!!(litA&&litB);
 const uniforms={iFrameA:{value:model(a)},iFrameB:{value:model(b)},iNight:k.night};
 if(active){
  Object.assign(uniforms,{iLob:{value:litA.t},iPub:{value:litB.t},iOriginA:{value:litA.origin},iOriginB:{value:litB.origin},iInvA:{value:litA.inv},iInvB:{value:litB.inv}});
  (k.bakedTextures??=[]).push(litA.t,litB.t);
 }
 const add=(key,opt,mode='')=>{
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,envMapIntensity:.449,...opt});k.mm[key]=m;
  if(mode==='raw')return;
  const surf=mode==='floor'?tile:mode==='veins'?marble:'';
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms);
   s.vertexShader='varying vec3 iWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 iw=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     iw=instanceMatrix*iw;
    #endif
    iWorld=(modelMatrix*iw).xyz;
   `);
   s.fragmentShader=header+(active?baked:'')+s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+shape+surf).replace('#include <aomap_fragment>','#include <aomap_fragment>'+(active?trace:'')+lighting);
  };
  m.customProgramCacheKey=()=> 'iPark4_'+mode+(active?'_trace':'');
 };
 add('iMetal',{roughness:.246,metalness:.527,envMapIntensity:.737});
 add('iIvory',{roughness:.491,metalness:.058});
 add('iMatte',{roughness:.849,metalness:.018});
 add('iMarble',{roughness:.185,metalness:.092,envMapIntensity:.678},'veins');
 add('iWood',{roughness:.459,metalness:.026,map:k.mm.wood.map,color:k.mm.wood.color});
 add('iFloor',{roughness:.143,metalness:.072,envMapIntensity:.659},'floor');
 add('iPane',{roughness:.089,metalness:.161,transparent:true,depthWrite:false,opacity:.237,forceSinglePass:true,envMapIntensity:.851},'raw');
 add('iGlass',{roughness:.067,metalness:.367,transparent:true,depthWrite:false,opacity:.568,side:T.FrontSide,forceSinglePass:true,envMapIntensity:1.618},'raw');
 add('iWindowView',{roughness:.077,metalness:.201,transparent:true,depthWrite:false,opacity:.267,side:T.BackSide,forceSinglePass:true,envMapIntensity:.687},'raw');
 add('iRoof',{roughness:.113,metalness:.167,transparent:true,depthWrite:false,opacity:.417,forceSinglePass:true,envMapIntensity:1.442},'raw');
 add('iExternal',{roughness:.64,metalness:.026,map:k.mm.slabs.map,color:k.mm.slabs.color},'raw');
 add('iStrip',{roughness:.39,metalness:.038,emissive:0xfffae1,emissiveIntensity:2.483},'raw');
 const mirror=createRoomReflections({THREE:T,assets:k.assets,layout});
 const outside=[0,1,2,3],halls=[4,5,6,7,10,11,12,13],all=[...halls,8,9];
 mirror.apply(k.mm.iGlass,{type:'glass',strength:.804,grazing:.738,blur:.731,distance:72,rooms:outside});
 mirror.apply(k.mm.iWindowView,{type:'glass',strength:.469,grazing:.52,blur:.88,distance:44,rooms:halls});
 mirror.apply(k.mm.iPane,{type:'glass',strength:.304,grazing:.395,blur:.955,distance:28,rooms:all});
 mirror.apply(k.mm.iMarble,{type:'metal',strength:.122,grazing:.195,blur:1.097,distance:24,rooms:halls});
 mirror.apply(k.mm.iMetal,{type:'metal',strength:.249,grazing:.262,blur:1.351,distance:26,rooms:all});
 mirror.apply(k.mm.iFloor,{type:'floor',strength:.139,grazing:.352,blur:.901,distance:48,rooms:halls});
 k.updaters.push(()=>mirror.setNight(k.night.value));
 coatFloor(k.mm.iFloor,'iWorld','iNormal',{f0:.067,sharp:.00056,rough:.00258,contrast:.943});
 return mirror;

}
