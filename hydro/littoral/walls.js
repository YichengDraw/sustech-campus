// Mortared granite at the three central lakes and Jingxi. Keep the island
// facing separate and the covered toe of the grass slope below the sod.
import {runup,surfaceWetness} from './runup.js';
const courtIDs=new Set(['921132972','978381341','921139427','1317620001']);
const lakeIDs=new Set(['7659064','642817497','536044864',...courtIDs]);
function courses(shore,slopes) {
 const starts=new Map(),island=[],loops=[];
 for(const k of shore.basins)if(lakeIDs.has(k.k)){
  for(const ring of k.rings){
   const inner=k.k==='7659064'&&ring===k.rings[1];
   let area=0;
   for(let i=0;i<ring.length;i++){
     const a=ring[i],b=ring[(i+1)%ring.length];
     area+=a[0]*b[1]-a[1]*b[0]
   }
   const side=(area>=0?1:-1)*(inner?-1:1);
   const path={k,uid:loops.length*4+(courtIDs.has(k.k)?3:inner?2:1),list:[],length:0};
   loops.push(path);let u=0;
   for(let i=0;i<ring.length;i++){
    const a=ring[i],b=ring[(i+1)%ring.length],dx=b[0]-a[0],dz=b[1]-a[1];
    const length=Math.hypot(dx,dz);
    if(length<.002)continue;
    const covered=ring===k.rings[0]&&slopes.some(q=>q.id===k.k&&i>=q.start&&i<q.end);
    const segment={a,b,u,length,y:k.y,inner,path,covered,nx:-side*dz/length,nz:side*dx/length,
      tx:dx/length,tz:dz/length};
    path.list.push(segment);
    starts.set(Math.fround(a[0])+','+Math.fround(a[1]),segment);
    if(inner)island.push(segment);
    u+=length;path.length=u;
   }
  }
 }
 return {starts,island,loops};
}
function address(T,g,layout,isFacing){
 const p=g.attributes.position,buffer=new Float32Array(p.count*4);
 let count=0;
 for(let i=0;i<p.count;i+=4){
  const x=p.getX(i),z=p.getZ(i),u=p.getX(i+1),v=p.getZ(i+1);
  // jiuhua.js walks the same rim in reverse, offset a few cm towards the lake.
  const e=isFacing?layout.island.find(({a,b})=>Math.hypot(x-b[0],z-b[1])<.065&&Math.hypot(u-a[0],v-a[1])<.065)
    :layout.starts.get(x+','+z);
  if(!e||(!isFacing&&Math.hypot(u-e.b[0],v-e.b[1])>.002))continue;
  // A straight wall interpolated only at the two ends protrudes through
  // low sections on the 40 m bend. The grass strip has its own continuous
  // walkable slope sampled at 42 cm. Bury the structure below its crest.
  if(e.covered&&!isFacing){
   for(let a of [2,3])p.setY(i+a,Math.min(p.getY(i+a),e.y+.017));
  }
  const s1=isFacing?e.u+e.length:e.u,s2=isFacing?e.u:e.u+e.length;
  // The island has a facing offset from its structural wall. Keep both
  // heights so a projectile can cross above the cap without hitting anything.
  const offset=(x-(isFacing?e.b[0]:e.a[0]))*e.nx+(z-(isFacing?e.b[1]:e.a[1]))*e.nz;
  const lo=p.getY(i+(isFacing?1:0)),hi=p.getY(i+(isFacing?2:3));
  const side={offset,lo,hi,loB:p.getY(i+(isFacing?0:1)),hiB:p.getY(i+(isFacing?3:2))};
  (e.surfaces??=[]).push(side);
  e.outer=Math.max(e.outer??0,offset);
  for(let a=0;a<4;a++){
   const left=a===0||a===3,h=p.getY(i+a),cap=p.getY(i+(left?3:2));
   const n=(i+a)*4;
   buffer[n]=left?s1:s2;
   buffer[n+1]=h-e.y;
   buffer[n+2]=e.path.uid;
   buffer[n+3]=cap-h;
  }
  count++;
 }
 if(count)g.setAttribute('stoneCourse',new T.BufferAttribute(buffer,4));
 return count;
}

// A single small, filtered data texture provides independent noise octaves.
// Its mip chain limits glitter at grazing angles and in the water reflection.
function noiseMap(T){
 const data=new Uint8Array(256*256*4);
 let state=503817;
 for(let i=0;i<data.length;i++){
  state^=state<<13;state^=state>>>17;state^=state<<5;data[i]=state>>>24;
 }
 const tex=new T.DataTexture(data,256,256,T.RGBAFormat);
 tex.name='驳岸 · 矿物颗粒';
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.generateMipmaps=true;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.needsUpdate=true;
 return tex;
}
const functions=`
 varying vec4 vCourse;
 uniform sampler2D cutNoise;
 uniform sampler2D cutGranite;
 uniform float stoneRain;

 vec4 aggregate(vec2 p){return texture2D(cutNoise,p*(1./256.))-.5;}
 vec3 blockTone(vec2 uv){
  vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.xxy+p.yzz)*p.zyx)-.5;
 }

 // Metric long courses, sawn beds and chipped vertical joints. Water level
 // is local to each basin. Cap distance follows the existing sloped edge.
 void granite(out vec3 colour,out float rough,out float relief){
  vec2 p=vCourse.xy;
  float y=p.y,cap=vCourse.w;
  mat2 turn=mat2(.814,.581,-.581,.814);
  vec2 q=turn*p;
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  float fade=1.-smoothstep(.045,.24,footprint);
  vec4 veil=aggregate(q*1.38);
  vec4 run=aggregate(vec2(.959*p.x,.16*y)+.26*veil.xy);
  vec4 streak=aggregate(vec2(p.x*5.93,y*.925)+.37*veil.xy);
  vec4 chips=aggregate(p*8.3+.59*veil.zy);
  vec4 split=aggregate(q*31.4+.65*chips.xz);
  vec4 grit=aggregate(p*103.+split.xw*.63);
  vec4 mica=aggregate(q*326.);
  vec4 stria=aggregate(vec2(q.x*9.1,q.y*68.)+.41*chips.yw+.54*streak.wz);
  vec2 wobble=.010*chips.xy+.016*split.xy+.008*grit.zw;
  bool court=mod(vCourse.z+.20,4.)>2.65;
  float h=court?.241:mod(vCourse.z+.20,4.)>1.5?.382:.314;
  float course=(y+.126+.021*sin(5.73*y)+wobble.y)/h;
  float row=floor(course);
  float u=(p.x+wobble.x)/(.763+.138*blockTone(vec2(row,42.)).x)
    +.5*mod(row,2.)+.265*blockTone(vec2(6.,row)).z;
  float edge=floor(u+.5);
  float x=u+.34*blockTone(vec2(edge,row+72.)).y*(1.-abs(u-edge)*2.);
  vec3 stone=blockTone(vec2(floor(x),row));
  vec2 sep=(.5-abs(fract(vec2(x,course))-.5))*vec2(.761,h);
  float joint=min(sep.x,sep.y)-.003-abs(split.w)*.009;
  joint-=.012*(1.-smoothstep(.0,.049,max(sep.x,sep.y)));
  float aa=.0009+min(.11,footprint*.41);
  float bed=(1.-smoothstep(-aa,.003+aa,joint))*fade;
  float bevel=(1.-smoothstep(-aa,.020+aa,joint))*fade;
  float side=sign(.5-fract(course))*(1.-smoothstep(.0,.03+aa,sep.y));
  float mineral=.16*chips.z+.20*split.z+.28*grit.x+.39*mica.w+.18*stria.z;
  float grain=.38*grit.w+.21*split.y+.61*mica.y;
  float veins=1.-smoothstep(.009,.049,abs(.63*chips.y+.71*streak.y+.33*grit.x+stria.x*.38));
  // Read only the intact stone faces in the site's CC0 Granite Wall map.
  // UV derivatives stay continuous across independently cropped blocks.
  float strip=floor((stone.z+.5)*5.);
  float start=strip<.5?555.:(strip<1.5?381.:(strip<2.5?193.:(strip<3.5?339.:345.)));
  float base=start+(stone.y+.5)*(683.-start);
  vec2 tile=fract(vec2(x,course));
  tile.x=mix(tile.x,1.-tile.x,step(.0,stone.z));
  vec2 uv=(vec2(base,925.-strip*203.)+tile*vec2(236.,89.))*(1./1024.);
  vec3 rock=textureGrad(cutGranite,uv,dFdx(p)*.27,dFdy(p)*.27).rgb;
  vec3 inclusions=rock*vec3(5.25,8.32,14.38);
  float crystal=dot(inclusions,vec3(.36,.43,.21))-1.;
  float shade=.958+stone.x*.43*fade+.10*veil.b+.14*streak.z
    +min(.54,mineral)*.72+.23*grain+.049*veins;
  colour=vec3(.205,.193,.168)*max(.28,shade)
    +vec3(.041,.016,-.036)*stone.y*fade+vec3(.018,.005,-.016)*chips.a;
  colour*=clamp(1.+.31*crystal+.102*(inclusions-1.),.61,1.51);
  colour*=1.-bevel*.26-.13*side*fade;
  colour=mix(colour,vec3(.055,.047,.033)*(1.+.58*grain),.79*bed);

  // Splash and capillary band, rain washed streaks, and shaded, damp joints.
  float grow=.41*streak.x+.57*veil.r+.34*chips.w+.21*split.w+.19*grit.y;
  float tide=y-.086-.068*chips.z-.029*split.z-.014*grit.w-.19*veil.r;
  float water=1.-smoothstep(-.033,.024,tide);
  float wicking=1.-smoothstep(-.04,.406,tide-.161*grow-.128*bevel);
  float column=.85*run.r+.37*streak.r+.34*veil.x+.25*chips.x+.15*split.z;
  float drip=smoothstep(-.012,.391,column+.09*bevel)*(1.-smoothstep(.084,2.77,cap+.41*veil.b));
  float seep=smoothstep(.11,.32,grow+.44*run.g+.29*bevel);
  float damp=max(.89*water,.62*wicking);
  damp=max(damp,.82*drip+.21*seep);
  float salt=1.-smoothstep(.003,.035+aa,abs(tide-.103-.061*grow));
  float lichen=smoothstep(.097,.464,grow+.167*bevel+.16*grain+.24*run.r)
     *min(1.,.07+.89*wicking+.83*drip+.58*bevel+.17*seep);
  vec2 tangent=sep.x<sep.y?vec2(0.,1.):vec2(1.,0.);
  vec2 wash=stoneWash(vCourse.z,p,grain,bevel,1.22*grit.zy+split.yz+.64*mica.xy,tangent);
  float wet=clamp(max(damp,wash.r)+stoneRain*(.47+.21*grow),0.,1.);
  colour*=mix(vec3(1.),vec3(.267,.315,.295),wet);
  colour*=1.-.24*seep-.12*drip;
  colour+=vec3(.035,.033,.021)*salt*(.61+.38*grow);
  colour=mix(colour,vec3(.051,.068,.018)*(.96+grain*.52+split.w*.66+veil.g*.36),.85*lichen);
  colour*=.63+.37*smoothstep(.013,.16,cap);
  colour*=1.-.135*(1.-smoothstep(-.38,.028,y));
  rough=clamp(.873-.47*wet+.11*lichen+.06*stone.y+.082*grain,.451,.97);
  rough=mix(rough,.238+.13*bevel,wash.g);
  colour*=1.-.077*wash.g;
  if(court){
   vec3 cladding=vec3(.064,.069,.072)*(.89+.117*grain+.038*mica.y+.093*stone.y);
   float retained=clamp(wet+.158*wicking,0.,1.);
   float seam=1.-smoothstep(.003,.005+aa*.47,min(sep.x,sep.y));
   colour=cladding*(1.-.617*retained)*(1.-.588*seam*fade);
   colour+=vec3(.042,.038,.027)*salt*(.793+.313*grit.y);
   rough=mix(.618,.217,retained)+.184*seam;
  }
  relief=(court?.437:1.)*fade*(.0053*chips.x+.0035*split.y+.00165*grit.z+.00071*mica.y+.00106*stria.x+.0012*crystal
    +.0067*stone.z-.0095*bevel-.0041*bed+.0029*lichen);
 }
`;
const normalPatch=`
 if(vCourse.z>.5){
  vec3 du=dFdx(-vViewPosition),dv=dFdy(-vViewPosition);
  vec3 a=cross(dv,normal),b=cross(normal,du);
  float area=dot(du,a);
  vec3 slope=dFdx(cutHeight)*a+dFdy(cutHeight)*b;
  slope*=sign(area)/max(abs(area),1.e-12);
  normal=normalize(normal-slope*inversesqrt(1.+1.83*dot(slope,slope)));
 }
`;
function finish(source,noise,wet,granite,lap){
 const m=source.clone();
 const cache=source.customProgramCacheKey();
 m.customProgramCacheKey=()=>cache+'/shore-stone-6';
 m.onBeforeCompile=function(shader,r){
  source.onBeforeCompile.call(this,shader,r);
  shader.uniforms.cutNoise={value:noise};
  shader.uniforms.cutGranite={value:granite};
  shader.uniforms.stoneRain=wet;
  Object.assign(shader.uniforms,lap.uniforms);
  shader.vertexShader='attribute vec4 stoneCourse;varying vec4 vCourse;\n'+shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvCourse=stoneCourse;');
  shader.fragmentShader=surfaceWetness+functions+shader.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>
      float cutHeight=0.,cutRough=roughness;
      if(vCourse.z>.5)granite(diffuseColor.rgb,cutRough,cutHeight);`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(vCourse.z>.5)roughnessFactor=cutRough;')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normalPatch);
 };
 return m;
}
export function installWalls({THREE:T,D,scene,U,camera},shore,slopes=[]){
 const layout=courses(shore,slopes),meshList=[];
 const bank=D.colliders.find(c=>c.group==='bank'&&c.mesh?.material===D.mats.waterwall);
 if(bank)meshList.push(bank.mesh);
 const facing=scene.getObjectByProperty('material',D.mats['粗凿石']);
 if(facing?.isMesh)meshList.push(facing);
 const patches=[],counts={},lap=runup(T,D,camera,layout.loops);
 let noise;
 for(const mesh of meshList){
  const before=mesh.material;
  const count=address(T,mesh.geometry,layout,mesh===facing);
  if(!count)continue;
  counts[before.name]=count;
  const after=finish(before,noise??=noiseMap(T),U.wet,D.tex.granite,lap);
  if(mesh===facing&&count*4===mesh.geometry.attributes.position.count)after.bumpMap=null;
  patches.push({mesh,before,after});
  mesh.material=after;
 }
 return {counts,lap,enabled(on){for(const p of patches)p.mesh.material=on?p.after:p.before}};
}
