import {A} from './frame.js';
// Static west-campus daylight and fixture lighting. Reuse the quad layout used by
// the neighbouring second teaching building, with the science kit's material names.
const stems=new Set('白色乳胶漆 室内细部 竖向微孔吸音板 报告厅吊顶 吸音板 大厅浅色石材 楼梯防滑石材 灰色拼接条毯 一科中庭哑光卷材 中庭橘红颗粒涂层 浅色实木饰面 浅米色挂板 砂岩遮阳翼 深钛金吊顶 座椅织物 窗帘布'.split(' '));
export function staticSurfaces(group,fn){
 group.traverse(m=>{
  if(!m.isMesh||m.isInstancedMesh||!stems.has(m.material?.name))return;
  for(let o=m;o&&o!==group;o=o.parent){
    if(o.position.lengthSq()>1e-8||Math.abs(o.quaternion.w)<.999999||o.name.includes('远景'))return
  }
  const p=m.geometry.attributes.position;if(!p||p.count%4)return;
  const w=new Uint32Array(p.array.buffer,p.array.byteOffset,p.array.length);
  fn(m,p.array,i=>{
   let h=91,k=13;
   for(let a=i;a<i+12;++a){h=Math.imul(h^w[a],1619);k=Math.imul(k+w[a],709)}
   return (k&1048575)*4294967296+(h>>>0)
  })
 })
}
// Replace only the broad, static hemispherical component. The moving sun,
// lights, specular environment, door physics and reflections stay live.
const exposure=stair=>`
// Sky and wall interreflection are stored separately from fixture irradiance.
// The alpha channel contains a compressed cosine-weighted sum of visible luminaires.
 vec4 radAc=texture2D(westMap,vWestUV);
 float mixAc=westStrength*step(.000001,vWestUV.x);
 vec3 bounceAc=radAc.rgb*radAc.rgb;
 float lumAc=clamp((radAc.a-.258824)*1.349207,0.,1.);
 lumAc=lumAc*lumAc;
 float skyMeanAc=dot(bounceAc,vec3(.28,.57,.15));
 vec3 scaleAc=min(vec3(1.062),bounceAc*1.164+.364*radAc.rgb);
 float artificialAc=lumAc*(1.481+.067*sciNight);
 float occAc=clamp((.195+.89*scAccess)*(.31+1.379*max(skyMeanAc,lumAc)),.161,1.);
 // VR21 has a white daylight shaft and darker gallery ceilings. Let the
 // diffuse roof fill the open deck; attenuate it behind each recessed jamb.
 float edgeAc=min(min(site.z-23.663,42.806-site.z),min(57.62-site.x,site.x-23.276+.343*(site.z-23.815)));
 // The 6.60 m terrace is opaque over the auditorium. Only the eastern
 // stair opening carries daylight below the slab into the entrance lobby.
 float deckAc=max(smoothstep(6.40,6.806,site.y),smoothstep(44.86,45.64,site.x));
 float atriumAc=firstAc?deckAc*smoothstep(1.62,8.63,site.y)*smoothstep(-.16,.112,edgeAc):0.;
 float apronAc=firstAc?smoothstep(7.776,8.13,site.y)*(1.-smoothstep(-.222,.12,edgeAc))*smoothstep(-3.63,-2.208,edgeAc):0.;
 float openAc=atriumAc*(1.-sciNight);
 vec3 roofAc=vec3(.813,1.,.993);
 scaleAc+=openAc*roofAc*(.091+.28*radAc.g);
 scaleAc*=1.-.677*apronAc*(1.-.82*sciNight);
 scaleAc=mix(scaleAc,min(scaleAc,vec3(.797))+.092,openAc*.463);
 scaleAc*=1.-.177*openAc*(1.-abs(scN.y));
 // Under the stairs the arcade already attenuates the sky. Preserve the open
 // side's diffuse fill on granite after the second, measured occlusion pass.
 float stairAc=${stair?'1.':'0.'}*arcadeAc;
 vec3 dayAc=mix(vec3(scAccess*scIndirect),scaleAc,mixAc);
 dayAc*=1.+stairAc*1.75;
 reflectedLight.indirectDiffuse*=mix(vec3(1.),dayAc,scLocalWeight);
 reflectedLight.directDiffuse*=mix(1.,mix(.364+.636*scAccess,.74+.26*scAccess,mixAc),scLocalWeight);
 vec3 specAc=mix(vec3((.19+.799*scAccess)*(.499+.52*scSky)),vec3(.082*occAc)+.793*scaleAc,mixAc);
 reflectedLight.indirectSpecular*=mix(vec3(1.),specAc,scLocalWeight);
 reflectedLight.directSpecular*=mix(1.,.614+.386*scAccess,scLocalWeight);
 float inAc=mix(1.,scAccess*mix(1.,.344,scEnclosed),scLocalWeight);
 totalEmissiveRadiance*=inAc*mix(1.,.55+.26*occAc,mixAc);
 vec3 cctAc=mix(vec3(.968,.987,1.),vec3(1.,.917,.813),sciNight);
 vec3 roomAc=cctAc*(artificialAc+.252*ipLamp*scAccess+.68*ipBounce*occAc);
 roomAc+=roofAc*(.044+.078*scAccess)*openAc;
 roomAc+=vec3(.984,.956,.901)*(.035+.051*max(0.,scN.y))*stairAc;
 // The shaded recess receives light from the upper part of each opening.
 float overlookAc=1.-smoothstep(0.,1.75,abs(site.y-10.013));
 roomAc+=vec3(.026,.035,.035)*apronAc*overlookAc*(1.-sciNight);
 float lobbyAc=firstAc?smoothstep(44.8,46.1,site.x)*(1.-smoothstep(56.8,59.7,site.x))*(1.-smoothstep(1.62,5.43,site.y))*smoothstep(11.9,19.2,site.z)*(1.-smoothstep(43.12,47.44,site.z)):0.;
 float shadowAc=(1.-.709*apronAc*(1.-.981*sciNight))*(1.-lobbyAc*.657);
 reflectedLight.indirectDiffuse*=1.-.588*lobbyAc;
 // Daylight drops off inside the open lower storey. The porch lamps
 // use the main scene's night mask and stay independent from this term.
 shadowAc*=1.-.412*arcadeAc;
 roomAc*=shadowAc;
 // Light scattered near the three active screens and at the acoustic
 // returns. Keep it inside the auditorium and fade it beyond the apron.
 if(firstAc&&westBeam>0.&&site.x>18.55&&site.x<32.5&&site.y>.03&&site.y<6.4&&abs(site.z-31.1245)<12.27){
   vec3 panelAc=site-vec3(18.916,2.99,31.1245);
   float sideAc=abs(panelAc.z);
   float spillAc=westBeam*(1.-smoothstep(8.,13.57,panelAc.x))/(1.+.127*panelAc.x*panelAc.x+.081*panelAc.y*panelAc.y);
   float endAc=smoothstep(4.77,7.56,sideAc);
   // Cooler spill reaches the honey-coloured side wall. The neighbouring
   // front plaster and ceiling have a different normal and remain neutral.
   vec2 sideAxisAc=vec2(${Math.sin(A.a).toFixed(8)},${Math.cos(A.a).toFixed(8)});
   float woodAc=smoothstep(11.19,12.,sideAc)*smoothstep(.68,.96,abs(dot(scN.xz,sideAxisAc)));
   vec3 fillAc=mix(vec3(.257,.235,.282),vec3(.101,.417,.987),woodAc);
   roomAc+=fillAc*spillAc*(.166+.834*endAc)*(.57+.43*occAc);
 }
 totalEmissiveRadiance*=shadowAc;
 reflectedLight.directDiffuse*=shadowAc;
 totalEmissiveRadiance+=diffuseColor.rgb*mix(scCCT*(ipLamp+ipBounce)*scAccess,roomAc,mixAc)*scLocalWeight;
`;
export function applySurfaces(k,bytes){
 if(!bytes||bytes.length<80)return;
 const io=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(io.getUint32(0,true)!==0x57455354)return;
 const width=io.getUint32(4,true),height=io.getUint32(8,true),n=io.getUint32(12,true);
 const rows=new Map(),headers=16+n*16;
 for(let i=16;i<headers;i+=16){
  const id=io.getUint32(i,true)+(io.getUint32(i+4,true)&1048575)*4294967296;
  rows.set(id,i);
 }
 const {T,out,group}=k,active=new Set();
 let found=0;
 staticSurfaces(group,(mesh,p,hash)=>{
   const uv=new Uint16Array(p.length/3*2);
   let valid=0;
   for(let i=0;i<p.length;i+=12){
     const offset=rows.get(hash(i));if(offset===undefined)continue;
     const flags=io.getUint32(offset+4,true)>>>20,rotate=(flags&1)>0,tri=flags>>1;
     const x=io.getUint16(offset+8,true)+.5,y=io.getUint16(offset+10,true)+.5;
     const w=io.getUint16(offset+12,true)-1,h=io.getUint16(offset+14,true)-1;
     const put=(j,s,t)=>{
       const a=i/3*2+j*2;
       uv[a]=Math.round((x+w*(rotate?t:s))/width*65535);
       uv[a+1]=Math.round((y+h*(rotate?s:t))/height*65535);
     };
     if(tri){
       const a=tri-1,b=tri%3,c=(tri+1)%3;
       let ab=0,ac=0;
       for(let j=0;j<3;j++){
         const u=p[i+3*b+j]-p[i+3*a+j];
         ab+=u*u;ac+=u*(p[i+3*c+j]-p[i+3*a+j])
       }
       put(a,0,0);put(b,1,0);put(c,Math.min(1,Math.max(0,ac/ab)),1);
       uv[i/3*2+6]=uv[i/3*2+4];uv[i/3*2+7]=uv[i/3*2+5];
     }else{put(0,0,0);put(1,1,0);put(2,1,1);put(3,0,1)}
     valid++
   }
   if(valid){
    found+=valid;mesh.geometry.setAttribute('westUV',new T.Uint16BufferAttribute(uv,2,true));
    active.add(mesh.material)
   }
 });
 if(!found)return;
 const uri=URL.createObjectURL(new Blob([bytes.subarray(headers)],{type:'image/webp'}));
 const strength={value:0};let complete;
 const task=new Promise(resolve=>{complete=resolve});
 const done=ok=>{strength.value=ok?1:0;URL.revokeObjectURL(uri);complete(ok)};
 const texture=new T.TextureLoader().load(uri,()=>done(true),undefined,()=>done(false));
 texture.flipY=false;texture.generateMipmaps=false;
 texture.colorSpace=T.NoColorSpace;texture.minFilter=texture.magFilter=T.LinearFilter;
 texture.name='西区科研楼 · 天光与灯具';
 const glow={value:texture},beam=k.projectorPower||{value:0};
 const atlas=out.atlas={width,height,total:n,found,strength,compiled:0};
 for(let m of active){
  const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
  m.defaultAttributeValues={...m.defaultAttributeValues,westUV:[0,0]};
  m.onBeforeCompile=(s,r)=>{
   old.call(m,s,r);
   if(!s.fragmentShader.includes('float scAccess='))return;
   Object.assign(s.uniforms,{westMap:glow,westStrength:strength,westBeam:beam});
   s.vertexShader='attribute vec2 westUV;varying vec2 vWestUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWestUV=westUV;');
   // science/lighting.js now inserts the circuit gain before scAccess.
   // Use its explicit marker so changing that expression cannot drop the map.
   const a=s.fragmentShader.indexOf(' reflectedLight.indirectDiffuse*=mix(1.,scAccess');
   const b=s.fragmentShader.indexOf('/*end-light-volume*/',a);
   if(a<0||b<a)return;
   s.fragmentShader='varying vec2 vWestUV;uniform sampler2D westMap;uniform float westStrength,westBeam;\n'+
    s.fragmentShader.slice(0,a)+exposure(m.name==='楼梯防滑石材')+s.fragmentShader.slice(b);
   atlas.compiled++
  };
  m.customProgramCacheKey=()=>cache+(m.name==='楼梯防滑石材'?':west-stair':':west-diffuse')
 }
 const dispose=out.dispose;
 out.dispose=()=>{texture.dispose();dispose()};
 const previous=out.reflectionsReady||Promise.resolve(true);
 out.reflectionsReady=Promise.all([previous,task]).then(r=>r.every(Boolean));
}
