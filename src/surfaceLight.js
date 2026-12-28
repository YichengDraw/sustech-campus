import {D,T} from './base.js';
import {chartKey} from './chartIndex.js';

// Three-band diffuse daylight response and artificial area light response.
// Direct sunlight, glossy reflections and the room switches stay live.
const gain={value:1};
const precision=`
uniform highp sampler2D rcTransport;
uniform float rcBlend;
varying vec2 rcCoord;
`;
const flat=`
attribute vec2 rcPatch;
varying vec2 rcCoord;
`;
const cuboid=`
attribute float rcBase;
uniform highp sampler2D rcSheets;
uniform vec2 rcPitch;
varying vec2 rcCoord;
vec2 rcBoxUV(vec2 q){
 int id=int(rcBase+.5)+gl_VertexID/4;
 vec4 key=texelFetch(rcSheets,ivec2(id&1023,id>>10),0);
 if(key.x==0.)return vec2(0.);
 if(key.x>32767.5){key.x-=32768.;q=q.yx;}
 return (key.xy+.5+key.zw*q)*rcPitch;
}
`;
const patch=`
   vec4 rcEncoded=texture2D(rcTransport,rcCoord);
   float rcActive=rcBlend*step(.000012,rcCoord.x);
   vec3 rcLight=rcEncoded.rrr+vec3(rcEncoded.g-128./255.,0.,rcEncoded.b-128./255.);
   rcLight=clamp(rcLight,vec3(0.),vec3(1.));
   vec3 rcSky=rcLight*rcLight;
   float rcLamp=rcEncoded.a*rcEncoded.a*1.428571;
   vec3 rcDayFilter=min(vec3(1.),vec3(.016)+rcLight*.293+rcSky*1.147);
   float rcIndirect=max(.0,rcLamp*2.07+sqrt(rcLamp)*.131);
   float rcFloor=.064+.119*zmSky+.038*max(0.,-zmN.y);
   float rcRoom=zmInside*zmRoomGain;
   zmLamp=mix(zmLamp,rcIndirect*zmGlowGain+min(zmLamp*.385,rcFloor)*.728,rcActive);
   zmBounce=mix(zmBounce,rcRoom*(.013+.024*zmNight+.033*max(0.,-zmN.y)),rcActive);
   vec3 rcDiffuse=mix(vec3(zmFill*zmOcc),rcDayFilter*(.63+.37*zmOcc),rcActive);
   reflectedLight.indirectDiffuse=(reflectedLight.indirectDiffuse*rcDiffuse
     +(zmLamp+zmBounce)*zmWarm*diffuseColor.rgb*(1.-metalnessFactor)*zmWindow*zmOcc)*zmBleed;
   float rcV=dot(rcDiffuse,vec3(.282,.643,.075));
   reflectedLight.indirectSpecular*=mix((.198+.802*zmSky)*zmOcc+.133*zmE.b,
       clamp(rcV*.766+.104+min(.39,zmLamp*.683),.079,1.),rcActive);
`;
const electric=`
    vec3 rcLED=led*level*diffuseV*(zmLamp+.042+.061*max(.0,-wN.y))*zmOcc;
    electric=mix(electric,rcLED,rcActive*.536);
    dayFill*=mix(1.,.56+.19*zmSky,rcActive);
`;


export function getSurfaceMaps(key){
 const name='arc-'+key+'.bin',data=D.data[name];
 if(!data)return;
 const v=new DataView(data.buffer,data.byteOffset,data.length);
 if(v.getUint32(0,true)!==0x32544843)return;
 const u=p=>v.getUint32(p,true);
 const w=u(4),h=u(8),n=u(12),nslots=u(16),count=u(20),skip=32+u(24);
 if(skip+4*w*h!==data.length)return;
 const ny=Math.max(1,Math.ceil(nslots/1024)),rows=new Float32Array(1024*ny*4);
 const entries=new Map();
 let i=32;
 for(let j=0;j<n;j++){
    const hash=u(i)+4294967296*u(i+4),len=u(i+8),type=u(i+12),base=u(i+16),size=u(i+20);
    i+=24;
    if(type===1){
      for(let k=0;k<size;k++,i+=12){
        let slot=(base+u(i))*4;
        for(let l=0;l<4;l++)rows[slot+l]=v.getUint16(i+4+2*l,true)
      }
      entries.set(hash,{base,count:size,len,type})
    }else{
      const attr=new Uint16Array(data.buffer,data.byteOffset+i,2*size);
      i+=4*size;
      entries.set(hash,{len,type,attr,count:0})
    }
 }
 if(i!==skip)throw Error('建筑光照数据长度与网格不符');
 const tex=new T.DataTexture(data.subarray(skip),w,h);
 tex.minFilter=tex.magFilter=T.LinearFilter;
 tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;tex.generateMipmaps=false;tex.needsUpdate=true;
 const table=new T.DataTexture(rows,1024,ny,T.RGBAFormat,T.FloatType);table.needsUpdate=true;
 const unpack=[{value:tex},{value:table},{value:new T.Vector2(1/w,1/h)}];
 D.wallLight??={gain,stats:{}};
 const stats=D.wallLight.stats[key]={w,h,meshes:n,count,attached:0,faces:0};
 delete D.data[name];
 function attach(o){
   const hash=chartKey(o);if(!hash)return 0;
   const entry=entries.get(hash);if(!entry)return 0;
   const g=o.geometry.clone();
   if(entry.type){
     if(!o.isInstancedMesh||o.count!==entry.len)return 0;
     const slots=new Float32Array(entry.len);
     for(let k=0;k<slots.length;k++)slots[k]=entry.base+k*6;
     g.setAttribute('rcBase',new T.InstancedBufferAttribute(slots,1));
     stats.faces+=entry.count;
   }else{
     if(g.attributes.position.count!==entry.len)return 0;
     g.setAttribute('rcPatch',new T.BufferAttribute(entry.attr,2,true))
   }
   o.geometry=g;stats.attached++;
   return 1+entry.type
 }
 function extend(s,kind){
  s.uniforms.rcTransport=unpack[0];s.uniforms.rcBlend=gain;
  if(kind===2){s.uniforms.rcSheets=unpack[1];s.uniforms.rcPitch=unpack[2]}
  s.vertexShader=(kind===2?cuboid:flat)+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rcCoord='+(kind===2?'rcBoxUV(uv);':'rcPatch;'));
  s.fragmentShader=precision+s.fragmentShader
   .replace(/reflectedLight.indirectDiffuse=\(reflectedLight.indirectDiffuse\*zmFill[\s\S]*?\.133\*zmE\.b\);/,patch)
   .replace('vec3 baked=(zmLamp+zmBounce)',electric+'vec3 baked=(zmLamp+zmBounce)');
 }
 return {attach,extend}
}

