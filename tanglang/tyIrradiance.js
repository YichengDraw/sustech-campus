import * as T from 'three';
import {field} from '../center/lightTexture.js';
import {coatFloor,polishPlanes} from '../center/polished.js';
function volume(raw){
 const input=raw?.['tanglang-light.bin'];
 if(!input)return;
 const data=new DataView(input.buffer,input.byteOffset,input.byteLength);
 let offset=0;
 for(let i=0;i<5;i++){
  if(offset+40>data.byteLength)return;
  offset+=40+3*data.getUint32(offset+4,true)*data.getUint32(offset+8,true)*data.getUint32(offset+12,true);
 }
 return field(input,offset,0);
}
const header=`
 varying vec3 tyWorld;
 uniform float tyNight;
 uniform mat4 tyRoom;
 uniform highp sampler3D tyVolume;
 uniform vec3 tyStart,tySize;
 float thash(vec2 p){
  vec3 v=fract(p.xyy*vec3(.1099,.1093,.1371));
  v+=dot(v,v.zxy+22.32);
  return fract((v.x+v.y)*v.z);
 }
 float tnoise(vec2 u){
  vec2 a=floor(u),p=fract(u);p=p*p*(3.-2.*p);
  return mix(mix(thash(a),thash(a+vec2(1.,0.)),p.x),mix(thash(a+vec2(0.,1.)),thash(a+1.),p.x),p.y);
 }
`;
const normal=`
 vec3 tyN=inverseTransformDirection(normal,viewMatrix);
 vec3 tn=mat3(tyRoom)*tyN;
 vec3 tp=(tyRoom*vec4(tyWorld,1.)).xyz;
`;
// Board layout is evaluated in building coordinates. Grain follows each
// individual timber strip and is antialiased according to its footprint.
const wood=`
 vec2 tgUV=vec2(tp.x/.158,tp.z/1.228);
 vec2 tgQ=vec2(tgUV.x,tgUV.y+2.*thash(vec2(floor(tgUV.x),1.71)));
 vec2 tgCell=floor(tgQ),tgF=fract(tgQ);
 float tgRand=thash(tgCell);
 vec2 tgDx=fwidth(tgUV);
 vec2 tgGap=min(tgF,1.-tgF);
 vec2 tgCut=1.-smoothstep(vec2(.005,.0008)-.45*tgDx,vec2(.005,.0008)+.82*tgDx,tgGap);
 float tgLine=max(tgCut.x,tgCut.y)*(1.-smoothstep(.19,.89,tgDx.x));
 vec2 tg=vec2(tgF.x*6.84+tgRand*106.,tgF.y*2.53+tgRand*12.);
 float tgWash=tnoise(tg);
 float tgRip=sin(28.*tg.x+8.37*tgWash+6.*tnoise(tg*2.))+sin(39.*tg.x+15.*tgWash);
 float tgTint=.478+.341*tgRand+.226*(tgWash-.57);
 tgTint+=.043*tgRip*(1.-smoothstep(.003,.027,tgDx.x));
 tgTint+=.12*(tnoise(tg*vec2(13.3,3.13))-.5)*(1.-smoothstep(.003,.032,tgDx.x));
 vec3 tgTimber=mix(vec3(1.014,.907,.80),vec3(.863,.704,.643),thash(tgCell+57.4));
 diffuseColor.rgb*=tgTint*tgTimber*(1.-.41*tgLine);
 roughnessFactor+=.087*tgRand+.123*tgLine;
`;
const stone=`
 vec2 st=abs(tn.y)>.65?tp.xz:(abs(tn.x)>.68?tp.zy:tp.xy);
 vec2 uvT=st/.864,uvF=fract(uvT);
 vec2 lines=min(uvF,1.-uvF)/max(fwidth(uvT),vec2(.00001));
 float seam=1.-smoothstep(.2,1.02,min(lines.x,lines.y));
 float wash=tnoise(st*6.2)*.18+.87;
 float sand=tnoise(st*176.);
 diffuseColor.rgb*=wash*(.89+.12*thash(floor(uvT))+.133*(sand-.5))*(1.-.297*seam);
 roughnessFactor+=.071*seam+.095*sand;
`;
const lighting=`
 vec3 tAt=(tp+tn*.213-tyStart)*tySize;
 vec3 rad=texture(tyVolume,tAt).rgb;
 bool tTop=tn.y<-.73;
 float occ=.139+.861*smoothstep(.04,.94,rad.r);
 float tSky=smoothstep(.137,.838,rad.g);
 float nearWin=max(smoothstep(4.,11.,tp.z),1.-smoothstep(-24.,-16.,tp.z));
 float floorZone=smoothstep(.12,.87,tp.y);
 float fDay=1.-tyNight;
 float trans=clamp(.132+tSky*.889+.262*nearWin,.0,1.);
 float warm=pow(rad.b,.924)*(.874+.322*tyNight)*(.856+.209*tn.y);
 vec3 tLamp=vec3(1.,.798,.546)*warm;
 
 float soffit=tTop?.099+.156*rad.r:.0;
 vec3 other=vec3(.879,.932,1.014)*fDay*(.139+.337*tSky+.16*nearWin);
 vec3 bounce=vec3(.989,.803,.638)*(.058+.054*fDay+soffit);
 float localBloom=1.-smoothstep(1.413,6.411,length((tp-vec3(3.287,13.768,-2.053))*vec3(.747,1.,1.281)));
 other+=vec3(.167,.161,.145)*localBloom;
 // At the open doors the same finish receives the actual street lighting.
 float inner=floorZone*(1.-smoothstep(11.32,12.51,tp.z));
 reflectedLight.indirectDiffuse*=mix(1.,(.207+.636*trans)*occ,inner);
 reflectedLight.indirectSpecular*=mix(1.,(.253+.607*trans)*occ,inner);
 reflectedLight.directDiffuse*=mix(1.,(.319+.709*trans)*occ,inner);
 reflectedLight.directSpecular*=mix(1.,(.273+.636*trans)*occ,inner);
 totalEmissiveRadiance+=inner*diffuseColor.rgb*(tLamp+other+bounce)*occ;
`;
export function irradiance(t,raw){
 const {k,f,level}=t;
 const v=volume(raw);
 if(!v)return;
 (k.bakedTextures??=[]).push(v.t);
 const frame=new T.Matrix4().makeRotationY(-f.a).multiply(new T.Matrix4().makeTranslation(-f.origin[0],-k.ground,-f.origin[1]));
 const uniforms={tyNight:k.night,tyRoom:{value:frame},tyVolume:{value:v.t},tyStart:{value:v.origin},tySize:{value:v.inv}};
 const finish=(m,mode='')=>{
  if(!m)return;
  const surf=mode==='board'?wood:mode==='tile'?stone:'';
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms);
   s.vertexShader='varying vec3 tyWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 tpWorld=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     tpWorld=instanceMatrix*tpWorld;
    #endif
    tyWorld=(modelMatrix*tpWorld).xyz;
   `);
   s.fragmentShader=header+s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+normal+surf).replace('#include <aomap_fragment>','#include <aomap_fragment>'+lighting);
  };
  m.customProgramCacheKey=()=> 'tyShade3_'+mode;
 };
 for(const mat of ['tyWood','tyMetal','tyMatte','tyLeaf','tyCloth','tyBooks','tyCover'])finish(k.mm[mat]);
 finish(k.mm.tyBoards,'board');finish(k.mm.tyTile,'tile');
 coatFloor(k.mm.tyBoards,'tyWorld','tyN',{f0:.042,sharp:.00283,rough:.0057,contrast:.307});
 coatFloor(k.mm.tyTile,'tyWorld','tyN',{f0:.059,sharp:.00118,rough:.0038,contrast:.775});
 const [a,b,y,Y]=level;
 const select=polishPlanes(k,[[f.origin[0],f.origin[1],f.a,[
  [10.674,29.249,-2.407,11.71,a,4.697],
  [10.674,29.249,-2.407,11.71,b,4.008],
  [-21.311,35.594,-23.451,11.158,y,4.02],
  [-21.311,35.594,-23.451,11.158,Y,4.127],
 ]]]);
 return select;
}
