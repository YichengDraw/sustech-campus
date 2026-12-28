// Local surface illumination for the two concrete atria. Match each immutable quad
// by its four local corners, independent of traversal order and campus elevation.
const stems=new Set('lime tile paint granite deck stone panel inside honey carpet lawn fabric'.split(' '));
const prefix='二教与检测中心 · ';
export function staticSurfaces(group,fn){
 group.traverse(m=>{
  if(!m.isMesh||m.isInstancedMesh||!m.name.startsWith(prefix)||!stems.has(m.name.slice(prefix.length)))return;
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
const exposure=`
 vec4 scRad=texture2D(secDiffuseMap,vSecUV);
 float surfaceMix=secStrength*step(.000001,vSecUV.x);
 vec3 diffuseDay=scRad.rgb*scRad.rgb;
 float nearSky=clamp((scRad.a-.258824)*1.349207,0.,1.);
 nearSky*=nearSky;
 float sundown=sciNight;
 float darkening=mix(1.,.121+.879*nearSky,surfaceMix);
 // Skylight and reflected sunlight together illuminate recesses. Compress
 // near the exterior to avoid double-counting the real-time direct sun.
 vec3 indirect=vec3(.128*nearSky)+1.529*diffuseDay+.477*scRad.rgb+vec3(.243*sqrt(max(.0,scSky))*nearSky);
 vec3 skyColor=mix(vec3(scAccess*scIndirect),min(vec3(1.071),indirect),surfaceMix);
 reflectedLight.indirectDiffuse*=mix(vec3(1.),skyColor,scLocalWeight);
 reflectedLight.directDiffuse*=mix(1.,(.791+.209*scAccess)*(.929+.071*darkening),scLocalWeight);
 vec3 ambientGloss=mix(vec3((.19+.799*scAccess)*(.499+.52*scSky)),vec3(.24*nearSky)+.737*skyColor,surfaceMix);
 reflectedLight.indirectSpecular*=mix(vec3(1.),ambientGloss,scLocalWeight);
 reflectedLight.directSpecular*=mix(1.,.614+.386*scAccess,scLocalWeight);
 totalEmissiveRadiance*=scPower*mix(1.,scAccess*mix(1.,.344,scEnclosed),scLocalWeight);
 float covered=step(11.84,sciP.z)*step(sciP.z,30.035)*step(sciP.y,6.17)*step(-.46,sciP.x)*step(sciP.x,39.5);
 float lumen=mix(1.,mix(.42,.901,sundown),surfaceMix*covered);
 float lantern=ipLamp*lumen;
 float diffuseRoom=ipBounce*mix(1.,mix(.691,.862,sundown),surfaceMix)*mix(1.,.694,covered*surfaceMix);
 totalEmissiveRadiance+=scPower*diffuseColor.rgb*scCCT*(lantern+diffuseRoom)*mix(scAccess,.122+.91*nearSky,surfaceMix)*scLocalWeight;
`;
// RSC3 encodes square-root irradiance. RGB stores daylight including
// the pair of M101 glazed openings, A stores artificial light. Geometry
// without a surface chart shares the movable room-volume irradiance.
const areas=`
 float bakedWeight=secStrength*step(.000001,vSecUV.x);
 vec4 scRad=texture2D(secDiffuseMap,vSecUV);
 float scFlux=clamp((scRad.a-.258824)*1.349207,0.,1.);
 float field=2.*scFlux*scFlux;
 vec3 sunlight=scRad.rgb*scRad.rgb;
 float daylightReach=sqrt(max(.0,scSky));
 vec3 bounce=min(vec3(1.18),1.31*sunlight+.632*scRad.rgb+vec3(.061*daylightReach));
 // High illuminance of the two glazed rooms follows the external sky.
 float inMeeting=step(7.2,sciP.x)*step(sciP.x,15.67)*step(-62.46,sciP.z)*step(sciP.z,-46.03)*step(sciP.y,2.96);
 // Refer to the inner side of the canted facade, not the workshop AABB.
 float wallEast=48.339-(7.165/42.)*sciP.z;
 float inCraft=smoothstep(35.935,36.058,sciP.x)*smoothstep(.256,.316,wallEast-sciP.x)*smoothstep(29.857,30.04,sciP.z)*(1.-smoothstep(38.813,38.916,sciP.z))*smoothstep(6.182,6.236,sciP.y)*(1.-smoothstep(9.791,9.846,sciP.y));
 vec3 skyWell=(.31*scRad.rgb+1.59*sunlight)*(1.-sciNight)*(inMeeting*1.184+inCraft*1.385);
 vec3 skyColor=mix(vec3(scAccess*scIndirect),bounce+skyWell,bakedWeight);
 float occlusion=mix(scAccess,.31+.69*scAccess,bakedWeight);
 reflectedLight.indirectDiffuse*=mix(vec3(1.),skyColor,scLocalWeight);
 reflectedLight.directDiffuse*=mix(1.,.36+.64*occlusion,scLocalWeight);
 vec3 gloss=mix(vec3((.19+.799*scAccess)*(.499+.52*scSky)),vec3(.066*occlusion)+.866*skyColor,bakedWeight);
 reflectedLight.indirectSpecular*=mix(vec3(1.),gloss,scLocalWeight);
 reflectedLight.directSpecular*=mix(1.,.614+.386*scAccess,scLocalWeight);
 totalEmissiveRadiance*=scPower*mix(1.,scAccess*mix(1.,.344,scEnclosed),scLocalWeight);
 float meeting=inMeeting;
 float studio=step(11.73,sciP.x)*step(sciP.x,26.94)*step(30.,sciP.z)*step(sciP.z,38.93)*step(sciP.y,5.22);
 float craft=inCraft;
 float outer=step(11.84,sciP.z)*step(sciP.z,30.035)*step(sciP.y,6.17)*step(-.46,sciP.x)*step(sciP.x,39.5);
 vec3 scWhite=mix(mix(vec3(1.,.951,.882),vec3(1.,.913,.784),sciNight),vec3(.921,.963,1.),meeting);
 scWhite=mix(scWhite,vec3(1.,.976,.946),studio+craft);
 float gain=1.285+.895*meeting+.294*craft-.225*studio;
 float dyn=(ipLamp*(1.04+.72*meeting+.227*craft)+ipBounce)*scAccess;
 float lux=field*gain+.332*ipBounce*scAccess;
 float lumen=mix(1.,mix(.212,.944,sciNight),outer);
 totalEmissiveRadiance+=scPower*diffuseColor.rgb*scWhite*mix(dyn,lux,bakedWeight)*lumen*scLocalWeight;
`;
export function applySurfaces(k,bytes){
 if(!bytes||bytes.length<80)return;
 const io=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const version=io.getUint32(0,true),lamps=version===0x52534333;
 if(!lamps&&version!==0x52534332)return;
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
    found+=valid;mesh.geometry.setAttribute('secUV',new T.Uint16BufferAttribute(uv,2,true));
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
 texture.name='二教和检测中心 · 漫反射照明';
 const glow={value:texture};
 if(lamps){
  const exclude=new Set('glass clear glow strip soffitLamp streetLamp signal diffuser print leaf green bloom roof screen'.split(' '));
  for(let [name,m] of Object.entries(k.mat))if(m?.isMeshStandardMaterial&&!exclude.has(name))active.add(m)
 }
 for(let m of active){
  const old=m.onBeforeCompile,cache=m.customProgramCacheKey();
  m.defaultAttributeValues={...m.defaultAttributeValues,secUV:[0,0]};
  m.onBeforeCompile=(s,r)=>{
   old.call(m,s,r);
   if(!s.fragmentShader.includes('float scAccess='))return;
   const anchor=/ reflectedLight\.indirectDiffuse\*=mix\(1\.,scAccess[\s\S]*?\/\*end-light-volume\*\//;
   if(!anchor.test(s.fragmentShader)){if(out.atlas)out.atlas.missing++;return}
   if(out.atlas)out.atlas.compiled++;
   Object.assign(s.uniforms,{secDiffuseMap:glow,secStrength:strength});
   s.vertexShader='attribute vec2 secUV;varying vec2 vSecUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSecUV=secUV;');
   s.fragmentShader='varying vec2 vSecUV;uniform sampler2D secDiffuseMap;uniform float secStrength;\n'+
    s.fragmentShader.replace(anchor,lamps?areas:exposure)
  };
  m.customProgramCacheKey=()=>cache+(lamps?':sec-light4':':sec-diffuse')
 }
 const dispose=out.dispose;
 out.dispose=()=>{texture.dispose();dispose()};
 const previous=out.reflectionsReady||Promise.resolve(true);
 out.reflectionsReady=Promise.all([previous,task]).then(r=>r.every(Boolean));
 out.atlas={width,height,total:n,found,strength,lamps,compiled:0,missing:0}
}
