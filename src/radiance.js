import {P as floorPlate} from './roadWater.js';
import {porcelain,bounce} from './promenade.js';
import {getSurfaceMaps} from './surfaceLight.js';
import {addRoomField} from './characterLight.js';
import {D,T,V,signal as U} from './base.js';
import {circuits,planFor,illuminate,lampMaterial} from './practicals.js';
import {initMirrors} from './mirrors.js';
import areas from '../light/areas.json';

function volume(raw,basis){
 const h=new DataView(raw.buffer,raw.byteOffset,40);
 if(h.getUint32(0,true)!==0x3249475a)throw Error('室内照明文件版本不匹配');
 const u=j=>h.getUint32(j,true),f=j=>h.getFloat32(j,true);
 const w=u(4),height=u(8),d=u(12),n=w*height*d;
 const src=new Uint16Array(raw.buffer,raw.byteOffset+40,n),rgba=new Uint8Array(4*n);
 for(let i=0,p=0;i<n;i++){
  let bits=src[i];
  rgba[p++]=(bits&31)*255/31+.5;
  rgba[p++]=((bits>>5)&31)*255/31+.5;
  rgba[p++]=(bits>>10)*255/63+.5;
  rgba[p++]=((raw[40+2*n+(i>>1)]>>((i&1)*4))&15)*18;
 }
 const tex=new T.Data3DTexture(rgba,w,height,d);
 tex.type=T.UnsignedByteType;tex.format=T.RGBAFormat;
 tex.minFilter=tex.magFilter=T.LinearFilter;
 tex.wrapR=tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
 tex.unpackAlignment=1;tex.needsUpdate=true;
 const [x,y,z,a]=basis,c=Math.cos(a),s=Math.sin(a);
 const rot=new T.Matrix3().set(c,0,-s,0,1,0,s,0,c);
 const min=V(x,y,z).applyMatrix3(rot).add(V(f(16),f(20),f(24)));
 const stride=V(1/(f(28)*w),1/(f(32)*height),1/(f(36)*d));
 return {zmField:{value:tex},zmMin:{value:min},zmInv:{value:stride},zmRot:{value:rot},zmScale:{value:f(28)},zmNight:U.night}
}

const declarations=`
uniform highp sampler3D zmField;
uniform vec3 zmMin,zmInv;
uniform mat3 zmRot;
uniform float zmScale,zmNight,zmRoomGain,zmGlowGain,zmWindow;
`;
const sample=`
 #include <aomap_fragment>
 vec3 zmEye=cameraPosition-(vViewPosition*mat3(viewMatrix));
 vec3 zmN=inverseTransformDirection(normal,viewMatrix);
 vec3 zmP=zmRot*zmEye-zmMin;
 vec3 zmD=zmRot*zmN;
 vec3 zmT=(zmP+zmD*zmScale*.605)*zmInv;
 vec4 zmE=texture(zmField,zmT);
 vec4 zmF=texture(zmField,zmT+zmD*zmInv*zmScale*.78);
 float zmBounds=max(max(abs(zmT.x-.5),abs(zmT.y-.5)),abs(zmT.z-.5));
 float zmAmount=1.-smoothstep(.474,.497,zmBounds);
 zmE=mix(zmE,zmF,.219);
 zmE=mix(vec4(1.,1.,0.,.4941),zmE,zmAmount);
 float zmOcc=.402+.598*smoothstep(.11,.875,zmE.r);
 float zmSky=smoothstep(.091,.85,zmE.g);
 float zmInside=1.-smoothstep(.42,.796,zmE.g);
 float zmLamp=zmE.b*(.79+.275*zmN.y)*zmGlowGain;
 float zmBounce=zmRoomGain*(.055+.046*zmNight+.037*max(0.,-zmN.y))*zmInside;
 vec3 zmWarm=mix(vec3(1.0,.963,.878),vec3(1.,.865,.736),zmNight);
 float zmTemp=(zmE.a-.4941);
 vec3 zmBleed=vec3(1.+.47*zmTemp,1.-.057*zmTemp,1.-.575*zmTemp);
 float zmFill=.242+.758*zmSky;
 reflectedLight.indirectDiffuse=(reflectedLight.indirectDiffuse*zmFill
    +(zmLamp+zmBounce)*zmWarm*diffuseColor.rgb*(1.-metalnessFactor)*zmWindow)*zmOcc*zmBleed;
 reflectedLight.indirectSpecular*=((.198+.802*zmSky)*zmOcc+.133*zmE.b);
 reflectedLight.directDiffuse*=mix(.674,1.,zmOcc);
`;
function lightMaterials(row,cfg,key,raw,mirrors){
 const zone=key,mapping=getSurfaceMaps(key);row.group.updateWorldMatrix(true,true,true);
 const uniforms=volume(raw,cfg.basis),clones=new Map();
 const fill=key==='gym'?1.74:key==='admin'?1.44:1.05;
 const glow=key==='gym'?1.36:key==='admin'?1.25:1;
 function shade(m,o){
  const plan=planFor(o,zone);
  if(m.name==='luminaire'&&plan)return lampMaterial(m,plan);
  if(!m.isMeshStandardMaterial||m.userData.reactive||m===D.mats.lamp||m.name==='luminaire'||m.name==='lightUp')return m;
  const mode=mapping?.attach(o)??0;
  const ri=mirrors.id(o,m),baseKey=plan&&!Array.isArray(plan)?plan.owner.tag+'#'+m.id:ri<0?m:ri+'/'+m.id;
  const ck=mode?mode+'|'+(typeof baseKey==='object'?m.id:baseKey):baseKey;
  if(clones.has(ck))return clones.get(ck);
  const c=m.clone(),key=m.customProgramCacheKey();
  const glass=m.transparent||m.name==='smoked';
  const tile=zone==='zhi'&&m.name==='indoorFloor',wall=zone==='zhi'&&['white','whiteWall','教学楼 · 烤漆钢板','浅青色铝合金格栅','通廊烤漆'].includes(m.name);
  c.customProgramCacheKey=()=>key+':campus_bounce_3'+(tile?'marble':wall?'spill':'')+mode+(plan?Array.isArray(plan)?':board':':room':'');
  c.onBeforeCompile=function(shader,r){
   m.onBeforeCompile.call(c,shader,r);
   Object.assign(shader.uniforms,uniforms,{zmRoomGain:{value:fill},zmGlowGain:{value:glow},zmWindow:{value:glass?.39:1}});
   shader.fragmentShader=declarations+shader.fragmentShader.replace('#include <aomap_fragment>',sample);
   if(plan)illuminate(plan,shader,c);
   if(mode)mapping.extend(shader,mode);
   if(tile)porcelain(shader,floorPlate);else if(wall)bounce(shader);
  };
  mirrors.apply(zone,ri,c);
  clones.set(ck,c);return c
 }
 row.group.traverse(o=>{
  if(o.isMesh&&o.material)o.material=Array.isArray(o.material)?o.material.map(m=>shade(m,o)):shade(o.material,o)
 });
 row.probes=uniforms;return clones.size
}
export function radiance(){
 D.baked=new Set();circuits();
 if(__DEV__&&location.search.includes('gi=0'))return;
 const mirrors=initMirrors();
 for(let [key,cfg] of Object.entries(areas)){
  let name='campus-'+key+'.bin',data=D.data[name];
  if(!data)continue;
  for(let row of D.landmarks)if(row.where.some(b=>b.k===cfg.id)){
   addRoomField(key,cfg.basis,data);lightMaterials(row,cfg,key,data,mirrors);D.baked.add(row.name);
  }
  delete D.data[name]
 }
 if(__DEV__&&D.wallLight)console.log('ready DATA radiance',JSON.stringify(D.wallLight.stats))
}

