import {roomGrid} from './actorField.js';
// Local irradiance volume computed from the built geometry, including the ceiling luminaires.
// The 16-bit lattice stores short-range visibility, open-sky access and diffuse lamp energy.
export function irradiance(T,src){
 if(!src?.byteLength)return null;
 const v=new DataView(src.buffer,src.byteOffset,src.byteLength);
 if(v.getUint32(0,true)!==0x31504c4c)return null;
 const dim=[4,8,12].map(i=>v.getUint32(i,true)),[w,h,d]=dim,n=w*h*d;
 if(src.byteLength!==40+2*n)return null;
 const rgb=new Uint8Array(4*n);
 for(let i=0;i<n;i++){
   const v0=v.getUint16(40+i*2,true),j=i*4;
   rgb[j]=((v0&63)*255+31)/63;
   rgb[j+1]=(((v0>>6)&31)*255+15)/31;
   rgb[j+2]=((v0>>>11)*255+15)/31;rgb[j+3]=255
 }
 const map=new T.Data3DTexture(rgb,w,h,d);
 map.name='建筑环境光照';map.format=T.RGBAFormat;map.minFilter=map.magFilter=T.LinearFilter;
 map.wrapS=map.wrapT=map.wrapR=T.ClampToEdgeWrapping;map.unpackAlignment=1;map.needsUpdate=true;
 const low=new T.Vector3(...[16,20,24].map(i=>v.getFloat32(i,true)));
 const inverse=new T.Vector3(...[28,32,36].map((i,j)=>1/(v.getFloat32(i,true)*dim[j])));
 return {map,low,inverse}
}
const coord=`
 uniform vec3 scRoot;
 uniform vec2 scAxis;
 varying vec3 sciP;
 vec3 scLocalOf(vec3 d){return vec3(d.x*scAxis.x-d.z*scAxis.y,d.y,d.x*scAxis.y+d.z*scAxis.x);}
`;
const toCoord=`
 #include <project_vertex>
 vec4 qsc=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  qsc=instanceMatrix*qsc;
 #endif
 sciP=scLocalOf((modelMatrix*qsc).xyz-scRoot);
`;
const field=`
 uniform highp sampler3D scGI;
 uniform vec3 scBase;
 uniform vec3 scInv;
 uniform float scEnclosed;
 uniform float ipLampResponse;
`;
const applyGI=`
 #include <aomap_fragment>
 vec3 scN=scLocalOf(inverseTransformDirection(normal,viewMatrix));
 vec3 scUVW=(sciP+scN*.233+vec3(0.,.064*(1.-abs(scN.y)),0.)-scBase)*scInv;
 vec3 ipLight=texture(scGI,clamp(scUVW,vec3(.002),vec3(.998))).rgb;
 float scTop=smoothstep(.837,1.095,scUVW.y);
 float scFar=smoothstep(.48,.506,max(abs(scUVW.x-.5),abs(scUVW.z-.5)));
 float scLocalWeight=(1.-scTop)*(1.-scFar);
 float scAccess=.29+.735*smoothstep(.077,.897,ipLight.x);
 float scSky=smoothstep(.064,.843,ipLight.y);
 float scIndirect=.351+.704*scSky;
 float scInside=(1.-smoothstep(.19,.62,ipLight.y));
 float ipLamp=ipLampResponse*(.47+.173*scN.y)*ipLight.z;
 float ipBounce=.131*scEnclosed*(.67+.476*scInside+.22*max(-scN.y,0.));
 vec3 scCCT=mix(vec3(1.,.932,.823),vec3(1.,.818,.59),sciNight);
 reflectedLight.indirectDiffuse*=mix(1.,scAccess*scIndirect,scLocalWeight);
 reflectedLight.directDiffuse*=mix(1.,.364+.636*scAccess,scLocalWeight);
 reflectedLight.indirectSpecular*=mix(1.,(.19+.799*scAccess)*(.499+.52*scSky),scLocalWeight);
 reflectedLight.directSpecular*=mix(1.,.614+.386*scAccess,scLocalWeight);
 totalEmissiveRadiance*=scPower*mix(1.,scAccess*mix(1.,.344,scEnclosed),scLocalWeight);
 totalEmissiveRadiance+=diffuseColor.rgb*scCCT*(ipLamp+ipBounce)*scPower*scAccess*scLocalWeight;
 /*end-light-volume*/
`;
export function lightScene(k,source,frame,mirror=null){
 const {T,mat,materials}=k,volume=irradiance(T,source);
 if(!volume&&!mirror)return;
 if(volume)k.out.actorField={
    warp:roomGrid(frame.key,frame.grids),circuit:k.circuit,source:()=>source,
    origin:frame.origin,angle:Math.atan2(frame.s,frame.c)
 };
 const shared={
   scRoot:{value:new T.Vector3(...frame.origin)},scAxis:{value:new T.Vector2(frame.c,frame.s)},
   sciNight:materials.night,
   ...k.circuit?.uniforms,
   ...(volume?{scGI:{value:volume.map},scBase:{value:volume.low},scInv:{value:volume.inverse}}:{})
 };
 const enclosed=new Set(['interiorPlant','marble','plaster','inside','fabric','seatBase','honey','panel','auburn','hall','carpet']);
 if(frame.enclosed)for(const key of frame.enclosed)enclosed.add(key);
 const lighting=frame.fieldCoords?applyGI.replace(/ vec3 scUVW=[\s\S]*?\.rgb;/,frame.fieldCoords):applyGI;
 const tag=frame.key||'scProbe';
 const noProbe=new Set(['glow','strip','beacon','roof','lock','leaf','green','bloom','screen']);
 for(const [key,m] of Object.entries(mat)){
   const reflection=mirror?.shader(key);
   const illuminated=volume&&!noProbe.has(key);
   const hardware=k.circuit&&(key==='glow'||key==='strip');
   if(!m.isMeshStandardMaterial||(!reflection&&!illuminated&&!hardware))continue;
   const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
   m.onBeforeCompile=(s,r)=>{
     old.call(m,s,r);
     const power=key==='glass'?.09:key==='window'?.19:key==='fabric'?.58:key==='honey'?.74:key==='marble'?.847:.92;
     Object.assign(s.uniforms,shared,{scEnclosed:{value:enclosed.has(key)?1:0},ipLampResponse:{value:power}});
     s.vertexShader=coord+s.vertexShader.replace('#include <project_vertex>',toCoord);
     s.fragmentShader=coord+'uniform float sciNight;\n'+s.fragmentShader;
     if(illuminated)s.fragmentShader=field+s.fragmentShader.replace('#include <aomap_fragment>',lighting);
     const lamp=k.circuit?'scPowerAt(sciP,scLocalOf(inverseTransformDirection(normal,viewMatrix)),'+(hardware?'1.':'0.')+',scProjector)':'1.';
     const head='#include <aomap_fragment>';
     const dimmer='vec3 scProjector=vec3(0.); float scPower='+lamp+';\n'+head+'\n'+(hardware?'totalEmissiveRadiance*=scPower;':'');
     s.fragmentShader=(k.circuit?.code??'')+s.fragmentShader.replace(head,dimmer);
     if(reflection){
       Object.assign(s.uniforms,mirror.uniforms);
       const gloss=k.circuit&&key!=='window'&&key!=='glass'?
          '{ vec3 originalLight=outgoingLight;'+reflection+'\n outgoingLight=mix(originalLight,outgoingLight,mix(mix(.37,.031,sciNight),1.,scPower)); }':reflection;
       s.fragmentShader=mirror.fragment+s.fragmentShader.replace('#include <opaque_fragment>',gloss+'\n#include <opaque_fragment>')
     }
     if(k.circuit&&illuminated)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight+=scProjector*diffuseColor.rgb;\n#include <opaque_fragment>');
   };
   m.customProgramCacheKey=()=>cache+'__'+tag+'__sw'+(k.out.lightingGroups?.length||0)+'_'+(illuminated?1:0)+'_'+(reflection?key:'')
 }
 const dispose=materials.dispose;
 materials.dispose=()=>{dispose();volume?.map.dispose();mirror?.dispose()}
}
