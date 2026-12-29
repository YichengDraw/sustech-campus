import {southBank} from './lynnInlet.js';
import {northBank} from './lynnWaterline.js';
import {groundCover} from './floraFloor.js';
import {waterSight} from './waterSight.js';
import {urbanAtlas,feather} from './skyline.js';
import {roadway} from './roadWater.js';
import {causticState,readFocus} from './caustic.js';
import {poolCeramic} from './basin.js';
import {pagedSurface} from './drawList.js';
import {rainSource,precip,rings} from './shelter.js';
import {T,V,D,H,ground,PI,TAU,col,vec,bytes,rng,clamp,lerp,smooth,standard,signal as U,inside,bounds,edges,textured,flatMesh,nearestEdge,point} from './base.js';
import {Soup,Batch} from './geom.js';
import {lynnApron} from '../library/paving.js';
import {plazaStone,collegeStone,conventionWalk,gateApron} from './plazaStone.js';
const spec={
 grass:['meadow',3.1,0x9ac378,.91,.31],lawn:['meadow',3.6,0xa0d579,.89,.18],forest:['grass',3.4,0x75835c,.97,0],
 bricks:['slabs',2.4,0xdfd3c9,.79,.32],pave:['slabs',3.2,0xf7f0e3,.74,.38],path:['concrete',2.4,0xddd0b2,.77,.3],terrace:['slabs',2.54,0xd29078,.81,.42],
 asphalt:['asphalt',3.55,0x918f89,.83,.51],parking:['asphalt',4.1,0xc4bdb2,.8,.52],cycle:['asphalt',3.2,0xad755c,.84,.35],
 bank:['tiles',2.1,0xd4cbba,.71,.35],court:['concrete',4.05,0x389280,.78,.13],tennis:['concrete',4.6,0x367097,.79,.12],basecourt:['concrete',3.85,0x539983,.8,.22],
 track:['concrete',3.9,0xc45642,.84,.19],turf:['meadow',3.08,0x79b970,.9,.15]
};
function terrainMat(k){
 const [x0,z0,n,m,s]=D.g.grid;
 if(!D.tex.skyCover){
  let tex=new T.DataTexture(D.data['visibility.bin'],(n-1)*s,(m-1)*s,T.RGFormat);
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;D.tex.skyCover=tex
 }
 if(!D.tex.groundBounce){
  const real=D.data['skyground.bin'];
  const n=3072*3776*4,full=real?.length===2*n;
  if(full){
   // Delta coding keeps the four fine visibility samples around their local
   // mean. Unsigned byte wrapping also preserves isolated high-contrast cells.
   for(let i=0,j=n;i<n;i+=4,j+=4){
    const a=real[i];real[j]+=a;real[j+1]+=a;real[j+2]+=a;real[j+3]+=a
   }
  }
  const tex=real?new T.DataTexture(real,3072,full?7552:3776):new T.DataTexture(new Uint8Array([255,128,0,0]),1,1);
  tex.userData.quarter=full;
  tex.minFilter=tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
  D.tex.groundBounce=tex;
  D.groundLight={value:real?1:0};delete D.data['skyground.bin']
 }
 const [t,rep,c,rough,normal]=spec[k],vegetation=['lawn','grass','forest','turf'].includes(k);
 const nrm=normal?textured(t+'N',1/rep,false):null;
 let mat=new T.MeshStandardMaterial({name:'地表 / '+k,vertexColors:true,map:textured(t,1/rep),color:c,roughness:rough,metalness:.004,normalMap:nrm,normalScale:new T.Vector2(normal,normal),roughnessMap:textured(t+'R',1/rep,false)});
 const gain={bricks:[2.15,2.25,2.35],forest:[1.55,2.78,1.69],grass:[.83,.84,.69],lawn:[.99,1,.86],pave:[2.35,2.5,2.62],path:[1.72,1.81,1.88],terrace:[2.74,2.37,2.22],court:[2.3,2.04,2.61],tennis:[2.53,2.5,2.47],basecourt:[1.92,2.31,2.41],track:[2.15,2.1,2.14],turf:[1.02,1.12,1.07],bank:[1.28,1.3,1.4]}[k]||[1,1,1];
 mat.color.multiply(new T.Color(...gain));
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{...precip,wetness:U.wet,clockTime:U.time,lightDir:U.sun,occlusionMap:{value:D.tex.skyCover},groundTransfer:{value:D.tex.groundBounce},groundEnabled:D.groundLight,groundDusk:U.sky,dayShade:U.cloud,nightFactor:U.night});
  s.vertexShader='varying vec3 worldP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n worldP=position;');
  s.fragmentShader=rainSource+rings+'uniform float wetness,clockTime,dayShade,nightFactor; uniform sampler2D occlusionMap,groundTransfer; uniform float groundEnabled,groundDusk; uniform vec3 lightDir; varying vec3 worldP;\n'+s.fragmentShader;
  if(D.tex.groundBounce.userData.quarter)s.fragmentShader=s.fragmentShader.replace('void main() {',`
    float skyAt(ivec2 pt) {
      int lane=(pt.x&1)+2*(pt.y&1);
      return texelFetch(groundTransfer,(pt/2)+ivec2(0,3776),0)[lane];
    }
    float nearSky(vec2 st) {
      vec2 p=st*vec2(6144.,7552.)-.5;
      ivec2 ij=ivec2(floor(p));vec2 w=fract(p);
      return mix(mix(skyAt(ij),skyAt(ij+ivec2(1,0)),w.x),
                 mix(skyAt(ij+ivec2(0,1)),skyAt(ij+ivec2(1)),w.x),w.y);
    }
    void main() {`);
  let patch=`
    vec2 miss=vec2(worldP.x*.16+worldP.z*.19,worldP.z*.24-worldP.x*.09);
    float groundNoise=sin(miss.x+.53*sin(miss.y*.62)+1.55*cos(worldP.z*.039))*cos(miss.y+1.4*sin(miss.x)+sin(worldP.x*.057));
    float dry=clamp(.55+.9*groundNoise+.34*sin(worldP.x*.58+worldP.z*.3),0.,1.);
    float wetHere=wetness*(.63+.37*dry);
    if(wetHere>.002)wetHere*=rainAt(worldP);
    vec4 detailTex=texture2D(map,vMapUv);
    vec4 macroT=texture2D(map,mat2(.83,.56,-.56,.83)*vMapUv*.221);
    vec3 albedo=mix(detailTex.rgb,macroT.rgb,MACRO);
    vec2 terrainUV=(worldP.xz-vec2(-1108.,-1748.))/vec2(2696.,2808.);
    float ao=texture2D(occlusionMap,terrainUV).r;
    vec2 walkUV=(worldP.xz-vec2(-551.,-1308.))/vec2(1536.,1888.);
    vec4 bounce=texture2D(groundTransfer,${D.tex.groundBounce.userData.quarter?'vec2(walkUV.x,min(.49993,walkUV.y*.5))':'walkUV'});
    vec2 edgeUV=min(walkUV,vec2(1.)-walkUV);
    float hasTrace=smoothstep(.001,.012,min(edgeUV.x,edgeUV.y))*groundEnabled;
    float blocker=0.;
    float distToCamera=length(cameraPosition-worldP);
    float lod=smoothstep(34.,71.,distToCamera);
    ${D.tex.groundBounce.userData.quarter?'if(hasTrace>.01&&distToCamera<64.)bounce.r=mix(nearSky(walkUV),bounce.r,smoothstep(30.,64.,distToCamera));':''}
    if(lod>.001 && dayShade<.93 && hasTrace<.95){
      float d=2.1;
      for(int i=0;i<13;i++){
        vec2 coord=terrainUV+lightDir.xz*d/vec2(2696.,2808.);
        float hh=texture2D(occlusionMap,coord).g*164.516;
        float delta=hh-worldP.y-lightDir.y*d;
        blocker=max(blocker,smoothstep(.46,1.26+.039*d,delta)*(1.-.007*d));
        d=d*1.32+.66;
      }
    }
    diffuseColor.rgb*=albedo*(1.-wetHere*.29)*mix(.32+.68*ao*ao,1.,hasTrace)*(1.-blocker*lod*.48*(1.-dayShade)*(1.-nightFactor));
    
    PLANTS
  `;
  patch=patch.replace('MACRO',vegetation?'.33':k==='asphalt'||k==='parking'?'.17':'.045').replace('PLANTS', vegetation?
   'diffuseColor.rgb*=mix(vec3(.86,.96,.88),vec3(1.08,1.06,1.04),dry);':
   'diffuseColor.rgb*=.977+.04*dry;');
  if(k==='grass'||k==='lawn'||k==='forest')patch+=groundCover(k);
  if(k==='pave'){
   s.uniforms.sandStone={value:D.tex.concrete};
   s.fragmentShader='uniform sampler2D sandStone;\n'+s.fragmentShader;
   patch='float ppSurface=0.;\n'+patch+plazaStone+lynnApron+collegeStone+conventionWalk+gateApron;
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>', 'vec3 upstreamNormal=normal;\n#include <normal_fragment_maps>\nnormal=normalize(mix(normal,upstreamNormal,ppSurface*.895));')
  }
  if(k==='bricks'){
   patch=patch.replace('vec4 detailTex=texture2D(map,vMapUv);',`
    vec2 u=mat2(0.961,.277,-.277,0.961)*worldP.xz;
    float d=abs(mod(u.y+.73,1.46)-.73);
    float s=1.-smoothstep(.233,.25+fwidth(u.y)*.65,d);
    vec4 detailTex=texture2D(map,u/vec2(2.42,2.92));
    diffuseColor.rgb*=mix(vec3(.58,.66,.72),vec3(.982,.371,.315),s);`)
  }
  if(k==='terrace'){
   patch=patch.replace('vec4 detailTex=texture2D(map,vMapUv);',`
    vec2 axis=mat2(.9110,.41232,-.41232,.9110)*(worldP.xz-vec2(-82.1,421.4));
    float stripeDistance=abs(mod(axis.x+3.47,6.94)-3.47);
    float strips=(1.-smoothstep(1.24,1.24+max(.017,fwidth(axis.x)),stripeDistance));
    vec4 detailTex=texture2D(map,axis/vec2(2.15,3.38));
    vec3 pale=texture2D(map,axis/vec2(5.,5.1)).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(3.48,3.22,2.99),strips);
    detailTex.rgb=mix(detailTex.rgb,.55*pale+vec3(.072),strips);
    // From the lip of the flowerbed to the gutter the washed pavers are
    // noticeably paler than the red brick behind the trees.
    float apron=(1.-smoothstep(14.23,14.51,abs(axis.x)))*smoothstep(.82,.97,axis.y);
    float edgeFW=max(.006,fwidth(axis.y));
    float gutter=(1.-smoothstep(.041,.056+edgeFW,abs(axis.y-7.106)));
    float flanking=smoothstep(7.12,7.18+edgeFW,axis.y);
    vec2 tile=axis/vec2(.31,.153);
    tile.x+=.5*mod(floor(tile.y),2.);
    float sillTint=fract(dot(floor(tile),vec2(.18648,.65593)));
    vec2 fw=max(vec2(.018),fwidth(tile));
    vec2 rim=smoothstep(vec2(.014)-fw*.52,vec2(.017)+fw*.52,.5-abs(fract(tile)-.5));
    float join=(1.-rim.x*rim.y)*(1.-smoothstep(.12,.82,max(fw.x,fw.y)));
    vec3 blockTone=mix(vec3(.956,.686,.667),vec3(.937,.962,.991),strips);
    vec3 paverTone=blockTone*(.769+.191*sillTint)*(1.-join*.399);
    paverTone=mix(paverTone,vec3(.273,.296,.331),flanking);
    vec3 variance=texture2D(map,axis*.74).rgb;
    detailTex.rgb=mix(detailTex.rgb,paverTone*(.82+variance*.82)*(.98-.64*gutter),apron);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.449,.455,.476),apron);
   `)
  }
  if(!vegetation){
   roadway(s);
   patch+=`
    // Compute derivatives across the whole fragment quad, including dry
    // edges. A sliver under the curb can have identically zero pixel area.
    vec3 dpX=dFdx(vViewPosition),dpY=dFdy(vViewPosition);
    vec3 areaN=cross(dpX,dpY);
    float areaN2=dot(areaN,areaN);
    vec3 unitPlane=areaN*inversesqrt(max(1.e-22,areaN2));
    float pools=0.;
    if(wetHere>.24){
     float patchy=texture2D(map,worldP.xz*.0413).g*.52+texture2D(map,worldP.zx*.0961).g*.14;
     float grain=texture2D(map,worldP.xz*.377).r;
     float puddle=clamp(.471+.317*groundNoise+patchy+.146*dry+.114*grain+.069*cos(worldP.x*1.75-worldP.z*1.07),0.,1.);
     float flatness=smoothstep(.989,.9995,abs((unitPlane*mat3(viewMatrix)).y));
     pools=smoothstep(.284,.715,wetHere)*smoothstep(.528,.81,puddle)*flatness;
     diffuseColor.rgb*=1.-pools*.29;
    }
   `;
   s.fragmentShader=s.fragmentShader.replace('#include <clearcoat_normal_fragment_begin>',`
    if(wetHere>.23){
     vec3 baseN=areaN2<1.e-21?nonPerturbedNormal:unitPlane;
     vec2 dk=vec2(0.);
     if(fall>.02&&distToCamera<19.)dk=dropsAt(worldP.xz,clockTime)*.162*fall*(1.-smoothstep(5.,19.,distToCamera));
     vec3 slipN=normalize(baseN+(viewMatrix*vec4(dk.x,0.,dk.y,0.)).xyz);
     normal=normalize(mix(normal,slipN,pools*.92));
     roughnessFactor=mix(roughnessFactor,.071,pools);
    }
    #include <clearcoat_normal_fragment_begin>`)
  }
  s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    // Only the hemisphere sees the sky mask. Lamps and the sun test their own visibility.
    float tint=(bounce.g-128./255.)*.53125;
    vec3 skyIrradiance=vec3(bounce.r)+tint*vec3(.74,-.053,-.26);
    reflectedLight.indirectDiffuse*=mix(vec3(1.),max(vec3(.065),skyIrradiance),hasTrace);
    reflectedLight.indirectSpecular*=mix(1.,.33+.67*bounce.r,hasTrace);
    vec3 nightScatter=vec3(bounce.b,mix(bounce.b,bounce.a,.52),bounce.a);
    reflectedLight.indirectDiffuse+=BRDF_Lambert(material.diffuseColor)*nightScatter*nightScatter*(2.*hasTrace*(nightFactor+.115*groundDusk));
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',patch).replace('#include <roughnessmap_fragment>',
   '#include <roughnessmap_fragment>\n roughnessFactor=mix(max(roughnessFactor,.59),.147,wetHere*'+(vegetation?'.25':'1.')+');');
  if(k==='pave')s.fragmentShader=s.fragmentShader.replace('#include <clearcoat_normal_fragment_begin>', `
   float gritRough=.004+.061*courtCut+.084*(courtSeed-.45)+.081*(courtMineral-.46);
   roughnessFactor=clamp(roughnessFactor+gritRough*ppSurface*(1.-.765*pools),.059,.974);
   #include <clearcoat_normal_fragment_begin>`);
  if(k==='lawn')s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
     // Occlusion by blades suppresses the grazing sky reflection on cut turf.
     outgoingLight-=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*(.816-.28*wetHere);
     outgoingLight=max(outgoingLight,vec3(0.));
     #include <opaque_fragment>`);
  feather(s,false,vegetation);
 };
 mat.customProgramCacheKey=()=>k==='lawn'?'lawnPasses':k==='pave'?'axialPaving':k==='bricks'?'banyanLane':k==='terrace'?'stoneCourt':k==='asphalt'||k==='parking'?'streets':vegetation?'soil':'surface';
 return mat
}
export function buildGround(parent){
 urbanAtlas();
 const {count,faces,groups}=D.g.terrain,pack=bytes('surface.bin');
 const p=new Float32Array(pack,0,count*3),ao=new Uint8Array(pack,count*12,count);
 northBank(D.g,p);southBank(D.g,p);
 let indices=new Uint32Array(pack,((count*13+3)>>2)*4,faces*3);
 let geo=new T.BufferGeometry(),pos=new T.BufferAttribute(p,3);
 geo.setAttribute('position',pos);
 const uv=new Float32Array(count*2),color=new Float32Array(count*3);
 for(let i=0;i<count;i++){
  uv[2*i]=p[i*3];uv[2*i+1]=-p[i*3+2];
  color.fill(ao[i]/180,i*3,i*3+3)
 }
 geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setAttribute('color',new T.BufferAttribute(color,3));
 let mats=[],start=0;
 for(let [k,n] of Object.entries(groups)){
  if(k==='void'||!n)continue;
  geo.addGroup(start,n*3,mats.length);start+=n*3;mats.push(terrainMat(k))
 }
 let solidIdx=indices.subarray(0,start);geo.setIndex(new T.BufferAttribute(solidIdx,1));geo.computeVertexNormals();
 let land=new T.Mesh(geo,mats);land.name='校园地形和步道';land.receiveShadow=true;parent.add(pagedSurface(land,97,3860));
 D.surface=surfaceIndex(p,indices,groups);D.land={verts:p,indices:solidIdx,terrain:land};delete D.data['surface.bin'];
 // A second, much coarser terrain ring preserves the distant ridgelines.
 let ridge=new Int16Array(bytes(D.data['terrainCity.bin']?'terrainCity.bin':'ridge.bin')),sr=321,farGeo=new T.BufferGeometry(),fv=[],fc=[],fi=[],fuv=[];
 let [x0,z0,n,m,s]=D.g.grid,x1=x0+(n-1)*s,z1=z0+(m-1)*s;
 const rnd=rng(3);
 for(let j=0;j<sr;j++)for(let i=0;i<sr;i++){
  let l=i+j*sr,x=(i-160)*64,z=(j-160)*64,y=ridge[l]/10,ds=Math.max(x0-x,z0-z,x-x1,z-z1);
  if(ds<128)y=lerp(ground(x,z)-2,y,smooth(-64,128,ds));
  fv.push(x,y-.7,z);fuv.push(x*.015,-z*.015);
  let b=.64+.33*rnd()+.08*Math.cos(x/90)*Math.sin(z/170);
  fc.push(b*.25,b*.39,b*.20);
  if(i&&j&&ds>-64)fi.push(l-sr-1,l-1,l,l,l-sr,l-sr-1)
 }
 farGeo.setAttribute('position',new T.Float32BufferAttribute(fv,3));farGeo.setAttribute('color',new T.Float32BufferAttribute(fc,3));farGeo.setAttribute('uv',new T.Float32BufferAttribute(fuv,2));farGeo.setIndex(fi);farGeo.computeVertexNormals();
 D.hills=farGeo;let mountain=new T.Mesh(farGeo,new T.MeshLambertMaterial({name:'远山',vertexColors:true,map:D.tex.meadow}));
 mountain.material.onBeforeCompile=s=>feather(s,true,false);
 mountain.name='羊台山与城市背景地形';parent.add(pagedSurface(mountain,512,8450));
 return land
}
function surfaceIndex(pos,idx,groups){
 // The game, curbs, vehicles and the pathfinder share the rendered triangles.
 const [x0,z0,n,m,s]=D.g.grid,cell=16,sizeX=Math.ceil(n*s/cell),sizeZ=Math.ceil(m*s/cell),cells=new Array(sizeX*sizeZ);
 const limit=idx.length-groups.void*3;
 for(let i=0;i<idx.length;i+=3){
  let a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
  let ax=pos[a],bx=pos[b],cx=pos[c],az=pos[a+2],bz=pos[b+2],cz=pos[c+2];
  let i0=Math.floor((Math.min(ax,bx,cx)-x0)/cell),i1=Math.floor((Math.max(ax,bx,cx)-x0)/cell);
  let j0=Math.floor((Math.min(az,bz,cz)-z0)/cell),j1=Math.floor((Math.max(az,bz,cz)-z0)/cell);
  for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){
   let id=j*sizeX+k;(cells[id]||(cells[id]=[])).push(i)
  }
 }
 let names=[],bounds=[],sum=0;
 for(let [k,g] of Object.entries(groups)){names.push(k);bounds.push(sum+=3*g)}
 function query(x,z,mode=0){
  let cx=Math.floor((x-x0)/cell),cz=Math.floor((z-z0)/cell),list=cells[cz*sizeX+cx];
  if(mode===3)return list;
  if(list)for(let i of list){
   let a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
   let ux=pos[b]-pos[a],uz=pos[b+2]-pos[a+2],vx=pos[c]-pos[a],vz=pos[c+2]-pos[a+2],dx=x-pos[a],dz=z-pos[a+2];
   let den=ux*vz-uz*vx;if(Math.abs(den)<1e-10)continue;
   let u=(dx*vz-dz*vx)/den;if(u<-.0001||u>1.0001)continue;
   let v=(ux*dz-uz*dx)/den;if(v<-.0001||u+v>1.0001)continue;
   if(mode===1)return names[bounds.findIndex(hi=>hi>i)];
   if(mode===2)return i>=limit;
   return pos[a+1]*(1-u-v)+u*pos[b+1]+v*pos[c+1]
  }
  if(mode===1)return 'grass';if(mode===2)return false;
  return ground(x,z)
 }
 return query
}
const waterCell=(x,z)=>Math.floor(x/64)+Math.floor(z/64)*16384;
function indexWater(){
 const cells=new Map();
 for(const k of D.g.water){
  const b=k.b||bounds(k.rings[0]);
  for(let i=Math.floor(b.minx/64);i<=Math.floor(b.maxx/64);i++)
  for(let j=Math.floor(b.minz/64);j<=Math.floor(b.maxz/64);j++){
   const cell=i+j*16384;
   if(!cells.has(cell))cells.set(cell,[]);
   cells.get(cell).push(k)
  }
 }
 D.waterIndex=cells
}
export function waterAt(x,z,deck=true){
 if(deck&&D.surface&&!D.surface(x,z,2))return null;
 const candidates=D.waterIndex?D.waterIndex.get(waterCell(x,z)):D.g.water;
 if(!candidates)return null;
 for(let k of candidates){
  let b=k.b||(k.b=bounds(k.rings[0]));if(x<b.minx||x>b.maxx||z<b.minz||z>b.maxz)continue;
  if(inside(x,z,k.rings[0])&&!k.rings.slice(1).some(r=>inside(x,z,r)))return k
 }
 return null
}
import {poolFragment} from './pool.js';
const vshader=`
 varying vec3 vWorld;
 uniform mat4 reflectionView;
 varying vec4 reflCoord;
 void main(){
  vWorld=position;reflCoord=reflectionView*vec4(position,1.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fshader=readFocus+rainSource+rings+`
 uniform sampler2D cloudMap,skyB,reflectionT,waveA;
 uniform float poolMode,clockTime,night,skyMix,wetness,useReflection,mirrorStrength,windSpeed,clarity,under,farFog;
 uniform vec3 baseColor,haze,sunDir;
 uniform vec4 ripple[4];
 varying vec3 vWorld;
 varying vec4 reflCoord;
 void main(){
  vec2 x=vWorld.xz;
  vec3 e=cameraPosition-vWorld;
  float dis=length(e);e=normalize(e);
  float time=clockTime*(.7+.3*windSpeed);
  vec2 dir=vec2(.82,.54);
  vec3 a=texture2D(waveA,x*.047+vec2(-.013,-.009)*time).xyz*2.-1.;
  vec3 b=texture2D(waveA,mat2(.8,.6,-.6,.8)*x*.13+vec2(.012,-.009)*time).xyz*2.-1.;
  vec2 q=(a.xy+b.xy*.66)*.18;
  q.x+=cos(dot(dir,x)*3.-time*1.35)*.006;
  q.y+=sin(x.x*2.+x.y*2.45+time*1.66)*.007;
  for(int j=0;j<4;j++){
   vec2 p=x-ripple[j].xy;float r=length(p),delta=clockTime-ripple[j].z;
   float w=sin((r-delta*1.72)*18.)*exp(-abs(r-delta*1.72)*3.-delta*.82)*ripple[j].w;
   q+=normalize(p+1e-4)*w*.24;
  }
  q*=mix(1.,1.39,wetness);
  if(fall>.02&&dis<34.)q+=dropsAt(vWorld.xz,clockTime)*.185*fall*rainAt(vWorld)*(1.-smoothstep(9.,34.,dis));
  vec3 N=normalize(vec3(q.x,1.,q.y));
  vec3 R=reflect(-e,N);
  float cosT=max(.0,dot(N,e));
  float f=.18+.77*pow(1.-cosT,3.45);
  vec2 st=vec2((atan(R.z,R.x)-atan(sunDir.z,sunDir.x))*.15915494+.59961,.505+asin(clamp(R.y,-1.,1.))*.31830989);
  vec3 env=mix(texture2D(cloudMap,st).rgb*vec3(1.71,2.15,2.42),texture2D(skyB,st).rgb*vec3(1.1,.79,.56),skyMix);
  env=mix(min(env,vec3(3.5)),vec3(.02,.05,.105),night);
  vec2 uv=reflCoord.xy/reflCoord.w*.5+.5;
  uv+=q.xy*(.38/(1.+dis*.045));
  vec2 d=smoothstep(vec2(0.),vec2(.035),uv)*smoothstep(vec2(0.),vec2(.035),1.-uv);
  float amount=d.x*d.y*step(0.,reflCoord.w)*useReflection*mirrorStrength;
  vec3 reflected=texture2D(reflectionT,clamp(uv,.001,.999)).rgb;
  env=mix(env,reflected,amount);
  float spec=pow(max(.0,dot(R,sunDir)),795.)*3.6+pow(max(.0,dot(R,sunDir)),95.)*.25;
  vec3 water=baseColor*(.88+.12*sin(x.x*.32+x.y*.26)+dot(N,sunDir)*.28);
  water*=1.-night*.83-skyMix*.08;
  ${poolFragment}
  vec3 rgb=mix(water,env,f)+vec3(1.,.91,.71)*spec*(1.-night)*(1.-wetness);
  float fog=1.-exp(-dis*dis*farFog*farFog);
  rgb=mix(rgb,haze,fog);
  gl_FragColor=vec4(rgb,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
export function buildWater(parent,scene,renderer,camera,climate){
 let group=new T.Group();parent.add(group);group.name='大沙河和校园水系';
 D.waterGroup=group;
 D.waterFrame={portWater:{value:new T.Vector4(0,0,-9,0)},coastColor:{value:null},coastDepth:{value:null},coastNearFar:{value:new T.Vector2(camera.near,camera.far)},coastTexel:{value:new T.Vector2(1,1)},coastActive:{value:0}};
 const refl=new T.WebGLRenderTarget(896,512,{type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,depthBuffer:true});
 refl.depthTexture=new T.DepthTexture(refl.width,refl.height,T.UnsignedIntType);
 const inverseMirror=new T.Matrix4(), mirrorTexel=new T.Vector2(1/refl.width,1/refl.height);
 const mirrorCamera=new T.PerspectiveCamera(),VP=new T.Matrix4(),invVP=new T.Matrix4();
 const mats=[],sides=new Soup(),ripple=Array.from({length:4},()=>new T.Vector4(0,0,-120,0));
 for(let k of D.g.water){
  const material=new T.ShaderMaterial({
   uniforms:{...precip,...causticState,poolMode:{value:k.k==='533170987'?1:0},cloudMap:{value:climate.sunTex},skyB:{value:climate.evening},skyMix:U.sky,wetness:U.wet,windSpeed:U.wind,clockTime:U.time,night:U.night,haze:U.haze,sunDir:U.sun,waveA:{value:D.tex.concreteN},baseColor:{value:col(k.type==='pool'?0x25999f:k.type==='river'?0x355f5b:0x2b635a)},useReflection:{value:0},reflectionView:{value:VP},reflectionInvView:{value:inverseMirror},reflectionDepth:{value:refl.depthTexture},reflectionTexel:{value:mirrorTexel},reflectionT:{value:refl.texture},mirrorStrength:{value:.93},ripple:{value:ripple},farFog:{value:.0011}},
   vertexShader:vshader,fragmentShader:fshader,side:T.DoubleSide
  });
  let geo=flatMesh(k.rings,k.y),surface=new T.Mesh(geo,material);
  surface.name=k.name||'水面';group.add(surface);
  let depth=k.type==='pool'?1.55:k.type==='river'?1.94:1.45;
  k.depth=depth;k.b=bounds(k.rings[0]);mats.push({k,material,surface});
  let wallTop=(x,z)=>{
   if(k.k.startsWith('955206099:'))return k.y+.036;
   if(k.k==='7659064'){
     let p=point(0,0,.918,x-1.655,z+378.3);
     if(Math.abs(p[0]+5.648)<.021&&Math.abs(p[1]-9.502)<.021)return 34.655;
     if(Math.abs(p[0])<6.04&&Math.abs(p[1]-12.8)<.046)return k.y+.293
   }
   return Math.max(k.y+.056,H(x,z)+.005)
  };
  // A river can span several map polygons. Suppress interior partitions on both sides.
  let joint=null;
  if(k.type!=='pool'){
   let adjoining=D.g.water.filter(v=>v.type!=='pool'&&v!==k&&Math.abs(v.y-k.y)<.01).map(v=>v.rings[0]);
   const onEdge=([x,z],r)=>{
     for(let i=0,j=r.length-1;i<r.length;j=i++){
      let x0=r[j][0],z0=r[j][1],dx=r[i][0]-x0,dz=r[i][1]-z0;
      let t=Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/(dx*dx+dz*dz+1e-13)));
      if((x-x0-dx*t)**2+(z-z0-dz*t)**2<.00012)return true
     }
     return false
   };
   const terraceEnd=(p,q)=>k.k==='921139427'&&(Math.abs(p[1]-3.664)<.004&&Math.abs(q[1]-3.664)<.004||p[1]<-61.25&&q[1]<-61.25);
   joint=(p,q)=>terraceEnd(p,q)||adjoining.some(r=>onEdge(p,r)&&onEdge(q,r)&&onEdge([(p[0]+q[0])*.5,(p[1]+q[1])*.5],r))
  }
  let basin=k.type==='pool',wallsHere=basin?new Soup():sides;
  for(let r of k.rings)wallsHere.wall(r,k.y-depth-.08,wallTop,0x918e7f,2.8,joint);
  if(basin){
   const shell=new T.Mesh(wallsHere.toGeo(),poolCeramic(k));shell.name='游泳池 · 瓷砖池壁';
   shell.receiveShadow=true;parent.add(shell);D.colliders.push({mesh:shell,group:'bank'})
  }
  let bed=flatMesh(k.rings,k.y-depth,2.2);
  let bedmesh=new T.Mesh(bed,basin?poolCeramic(k):standard('lakeBed',0x6e7362,.95,0,{map:D.tex.pebble}));bedmesh.receiveShadow=true;parent.add(bedmesh);
  D.colliders.push({mesh:bedmesh,group:'bed'});
 }
 const edgeMat=standard('waterwall',0xf1ece2,.79,0,{vertexColors:true,map:D.tex.tiles,side:T.DoubleSide});
 let walls=sides.toMesh(edgeMat,false);parent.add(walls);D.colliders.push({mesh:walls,group:'bank'});
 let ri=0;D.splash=(x,z,w=1)=>ripple[ri++%4].set(x,z,U.time.value,w);
 let last=-1,planeY=null,mirrorQ=-1;
 const mirrorEye=V(1e9,0,0),mirrorRot=new T.Quaternion();
 let lastFov=-100,lastBelow=false;
 D.waterMats=mats;indexWater();
 const seen=waterSight(renderer,camera,group,mats);
 // In a high view there are three independent basins, separated vertically
 // by up to 30 metres. Reprojecting a single plane moves the shorelines.
 const primary={view:VP,inv:inverseMirror,texel:mirrorTexel,rt:refl};
 const levels=[{y:18.5},{y:33.98},{y:48.5}];
 function use(m,a){
   const u=m.material.uniforms;
   u.reflectionView.value=a.view;u.reflectionInvView.value=a.inv;
   u.reflectionTexel.value=a.texel;u.reflectionT.value=a.rt.texture;
   u.reflectionDepth.value=a.rt.depthTexture
 }
 function basinAtlas(film,win,frustum,t,allow){
  const p=camera.position;
  if(!(allow&&p.y>104&&climate.quality>=2))return;
  const w=film?1296:576,h=film?648:324;
  for(let a of levels){
   if(win&&Math.abs(a.y-win.y)<.52)continue;
   let draw=false;
   for(const m of mats){
    if(Math.abs(m.k.y-a.y)>.52||!frustum.intersectsObject(m.surface))continue;
    if(!draw){
     draw=true;
     if(!a.rt){
      a.view=new T.Matrix4();a.inv=new T.Matrix4();a.texel=new T.Vector2();
      a.rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:true,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
      a.rt.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);
      a.p=V();a.q=new T.Quaternion()
     }
     if(a.rt.width!==w){a.rt.setSize(w,h);a.last=null}
     if(film||a.last==null||t<a.last||t-a.last>.197||p.distanceToSquared(a.p)>.9||Math.abs(camera.quaternion.dot(a.q))<.99997||a.fov!==camera.fov){
      a.texel.set(1/w,1/h);a.p.copy(p);a.q.copy(camera.quaternion);a.fov=camera.fov;a.last=t;
      captureBasin(a.y,false,p,a.rt,a.view,a.inv);
      D.waterSight.extra=(D.waterSight.extra||0)+1
     }
    }
    m.material.uniforms.useReflection.value=smooth(104,film?109:146,p.y);
    use(m,a)
   }
  }
 }
 // At a road over a stepped stream, the surface immediately below
 // the camera can be entirely hidden. Use the visible part of the
 // channel to choose the water height for the existing planar pass.
 const samples=[];
 for(let h of [-.914,-.736,-.53,-.357,-.202,-.087,.049])for(let w of [-.5,-.225,0,.225,.5])
   samples.push({x:w,y:h,dir:V(),weight:w===0?1.54:Math.abs(w)<.3?1:.63});
 function coverage(p,k,b){
   let sum=0;
   for(let s of samples){
     if(s.dir.y>-.009)continue;
     const t=(k.y-p.y)/s.dir.y;
     if(t<.05||t>155.)continue;
     const x=p.x+t*s.dir.x,z=p.z+t*s.dir.z;
     if(x<b.minx||x>b.maxx||z<b.minz||z>b.maxz||!inside(x,z,k.rings[0]))continue;
     if(D.surface&&!D.surface(x,z,2))continue;
     sum+=s.weight
   }
   return Math.min(28,sum*3.983)
 }
 return function updateReflection(t,allow=true){
  const p=camera.position;
  let win=null,min=Infinity;
  D.waterSight.begin?.();
  const rill=p.y<48&&p.x>-175&&p.x<-95&&p.z>-203&&p.z<34;
  if(rill)for(let s of samples)
   s.dir.set(s.x,s.y,.4).applyMatrix4(camera.projectionMatrixInverse).transformDirection(camera.matrixWorld);
  let range=climate.quality>=2?267:136;
  let frustum=new T.Frustum().setFromProjectionMatrix(invVP.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  for(let m of mats){
   let {k,surface,material}=m,b=k.b;material.uniforms.farFog.value=scene.fog.density;
   let dist=Math.hypot(Math.max(0,b.minx-p.x,p.x-b.maxx),Math.max(0,b.minz-p.z,p.z-b.maxz),Math.abs(p.y-k.y)*.7);
   if(dist<range+14&&p.y>k.y+.11&&frustum.intersectsObject(surface)&&seen(m,dist)){
    let a=inside(p.x,p.z,k.rings[0])?0:nearestEdge(p.x,p.z,k.rings[0]).d;
    let score=a+Math.abs(p.y-k.y)*.4;
    if(rill&&dist<36){
      score-=coverage(p,k,b);
      if(!D.filmTake&&k.k===D.waterSight.last)score-=1.127
    }
    if(score<min){min=score;win=k}
   }
  }
  let here=waterAt(p.x,p.z,false);
  // One displaced interface for the reflection, surface and eye media.
  const localSheet=here&&p.y<here.y+.48&&p.y>here.y-here.depth-.04;
  const port=D.waterFrame.portWater.value;
  if(localSheet){
   const wave=D.hydro?.sample(p.x,p.z,here,t);
   const depth=(wave?.y??here.y)-p.y,ny=Math.max(.45,wave?.ny??1);
   port.set((wave?.nx??0)/ny,(wave?.nz??0)/ny,depth,1);
  }else port.set(0,0,-9,0);
  const below=localSheet&&port.z>0;
  if(here&&p.y>here.y-here.depth-.04&&p.y<=here.y+.13){min=0;win=here}
  if(D.filmTake&&D.filmReflect&&!localSheet){
    const focus=mats.find(m=>m.k.k===D.filmReflect);
    if(focus&&frustum.intersectsObject(focus.surface)){win=focus.k;min=0}
  }
  D.nearWater=allow&&climate.quality>0&&!!(win||here);
  if(!allow||climate.quality===0||min>range)win=null;
  for(let m of mats){
    let matched=win&&Math.abs(m.k.y-win.y)<.52;
    m.material.uniforms.useReflection.value=matched?1:0;
    if(matched)use(m,primary)
  }
  basinAtlas(D.filmTake,win,frustum,t,allow);
  D.waterSight.last=win?.k||'';
  if(!win)return;
  let y=win.y;
  if(localSheet&&win===here){
   // At centimetric offsets an oblique plane in front of the virtual
   // camera must stay strictly on the opposite side of the interface.
   const local=p.y+(below?1:-1)*Math.max(.002,Math.abs(port.z));
   y=lerp(local,y,smooth(.043,.21,Math.abs(port.z)))
  }
  const ql=climate.quality;
  if(mirrorQ!==ql){
    mirrorQ=ql;
    const w=ql>=3?2048:ql>=2?1408:896,h=Math.round(w*9/16);
    refl.setSize(w,h);mirrorTexel.set(1/w,1/h);last=-1
  }
  if(!(D.filmTake)&&t>=last&&t-last<(ql>=2?.015:.065)&&planeY===y&&below===lastBelow&&lastFov===camera.fov&&
     mirrorEye.distanceToSquared(p)<.028**2&&Math.abs(mirrorRot.dot(camera.quaternion))>.99997)return;
  D.waterSight.rendered++;
  mirrorEye.copy(p);mirrorRot.copy(camera.quaternion);lastFov=camera.fov;
  last=t;planeY=y;lastBelow=below;
  captureBasin(y,below,p,refl,VP,inverseMirror)
 };
 function captureBasin(y,below,p,refl,VP,inverseMirror){
  let mc=mirrorCamera;mc.copy(camera,false);mc.position.y=2*y-p.y;
  let dir=camera.getWorldDirection(V());dir.y*=-1;
  let up=V(0,1,0).applyQuaternion(camera.quaternion);up.y*=-1;
  mc.up.copy(up);mc.lookAt(mc.position.clone().add(dir));mc.updateMatrixWorld();mc.updateProjectionMatrix();
  // Reserve a guard band for wave normals that sample beyond the direct view.
  mc.projectionMatrix.elements[0]*=.865;mc.projectionMatrix.elements[5]*=.865;
  // Oblique near-plane clipping rejects the underwater world in the reflection.
  const sign=below?-1:1;
  let plane=new T.Plane(V(0,sign,0),-sign*y+Math.min(.017,.25*Math.abs(y-p.y))).applyMatrix4(mc.matrixWorldInverse);
  let C=new T.Vector4(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant),e=mc.projectionMatrix.elements;
  let q=new T.Vector4((Math.sign(C.x)+e[8])/e[0],(Math.sign(C.y)+e[9])/e[5],-1,(1+e[10])/e[14]);
  C.multiplyScalar(2/C.dot(q));e[2]=C.x;e[6]=C.y;e[10]=C.z+1-.0001;e[14]=C.w;
  VP.multiplyMatrices(mc.projectionMatrix,mc.matrixWorldInverse);
  mc.projectionMatrixInverse.copy(mc.projectionMatrix).invert();
  inverseMirror.copy(VP).invert();
  let rt=renderer.getRenderTarget(),u=renderer.shadowMap.autoUpdate;
  group.visible=false;renderer.shadowMap.autoUpdate=false;
  renderer.setRenderTarget(refl);renderer.clear();renderer.render(scene,mc);renderer.setRenderTarget(rt);
  group.visible=true;renderer.shadowMap.autoUpdate=u
 }
}

