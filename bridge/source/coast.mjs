import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {tau,clamp,patch,smooth} from './parts.mjs';

// The bay is deliberately synthetic. Sky, landscape, clouds, ripples and
// the tyre/asphalt grain share no image assets or network dependencies.
const sea=-4.83;
const keys=[
  {name:'晴日',sun:[-.631,.551,.509],power:4.47,direct:0xffedce,zenith:0x2468ae,horizon:0xb2d7ef,
   tint:0xfff7ea,sky:0xcbdfff,ground:0x918371,hemi:1.17,water:0x185e69,exposure:1.03,dusk:0},
  {name:'夕照',sun:[-.324,.923,.156],power:4.14,direct:0xffbd72,zenith:0x265f93,horizon:0xffcba0,
   tint:0xffbb6f,sky:0x90aff4,ground:0xb87d5a,hemi:1.03,water:0x225765,exposure:1.152,dusk:.45},
  {name:'暮色',sun:[.53,.83,.225],power:1.17,direct:0xffb182,zenith:0x122759,horizon:0xc59b9b,
   tint:0xe4958c,sky:0x87b2fc,ground:0x58516b,hemi:.831,water:0x152f4c,exposure:1.284,dusk:1}
];
export const timeNames=keys.map(a=>a.name);

function randomSource(){
  let state=579;
  return ()=>{
    state=Math.imul(state,1664525)+1013904223|0;
    return (state>>>0)/4294967296;
  };
}
export function grainMap(){
  const random=randomSource(),n=256;
  const a=new Uint8Array(n*n*4);
  for(let i=0;i<a.length;i++)a[i]=Math.floor(256*random());
  const map=new T.DataTexture(a,n,n,T.RGBAFormat);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.anisotropy=4;
  map.needsUpdate=true;
  return map;
}
function uniforms(){
  return {
    uSun:{value:new T.Vector3()},uSunTint:{value:new T.Color()},
    uZenith:{value:new T.Color()},uHorizon:{value:new T.Color()},
    uWater:{value:new T.Color()},uTime:{value:0},uDusk:{value:0},
    uRandom:{value:null}
  };
}

const skyVS=`
varying vec3 toward;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  toward=p.xyz-cameraPosition;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const skyFS=`
varying vec3 toward;
uniform vec3 uSun,uSunTint,uHorizon,uZenith;
uniform float uTime,uDusk;
uniform sampler2D uRandom;
vec2 nav(vec2 p){
  vec2 c=floor(p),f=fract(p);
  return texture2D(uRandom,(c+f*f*(3.-2.*f)+.5)/256.).rg;
}
vec2 cloud(vec2 p){
  mat2 m=mat2(1.72,1.19,-1.19,1.72);
  vec2 a=nav(p)*.483;p=m*p;
  a+=nav(p)*.277;p=m*p;
  a+=nav(p)*.135;p=m*p;
  a+=nav(p)*.068;p=m*p;
  return a+nav(p)*.037;
}
void main(){
  vec3 r=normalize(toward);
  float h=clamp(r.z,0.,1.);
  vec3 ls=mix(uSun,normalize(vec3(uSun.xy,-.11)),smoothstep(.5,1.,uDusk));
  float mu=max(0.,dot(r,ls));
  float hot=1.-smoothstep(.52,1.,uDusk);
  float atm=mix(1.2,.48,smoothstep(.48,1.,uDusk));
  float curve=pow(h,.399);
  vec3 sky=mix(uHorizon*1.17,uZenith,mix(curve,1.-exp(-5.167*h),.53))*atm;
  sky+=uSunTint*(.244*pow(mu,4.)+.274*pow(mu,33.)+1.28*pow(mu,320.))*mix(.29,1.,hot);
  if(r.z>.008){
    vec2 p=r.xy/(r.z+.112)*2.68;
    p.y*=1.27;
    p+=vec2(uTime*.007,5.6+uTime*.002);
    vec2 bank=cloud(p*.66);
    vec2 f=cloud(p*3.07+bank);
    float coverage=smoothstep(.486,.752,mix(bank.r,f.r,.347)+.068*bank.g);
    coverage*=smoothstep(.009,.15,h);
    vec3 shade=mix(uZenith*.9,uHorizon*1.14,.516+f.g*.34);
    vec3 edge=mix(uHorizon,uSunTint*1.36,.52+.45*mu);
    vec3 clouds=mix(shade,edge*1.51,clamp(.382+2.*(bank.g-.5)+.34*mu,.0,1.));
    sky=mix(sky,clouds*atm,coverage*.735);
    float rim=smoothstep(.935,.994,mu);
    sky+=uSunTint*rim*coverage*(1.-coverage)*.88;
  }
  float dist=length(r-ls);
  sky+=uSunTint*hot*(.00242/(dist*dist+.00059)+42.*(1.-smoothstep(.006,.0075,dist)));
  if(r.z<.0)sky=mix(sky,vec3(.064,.083,.108),smoothstep(0.,.36,-r.z));
  gl_FragColor=vec4(sky,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Continuous polar terrain around the bay. Each contour samples a 2D
// height field, so the north meridian and its shading wrap exactly.
function ridges(scene,sky,lean){
  const vs=`
    varying vec3 worldPt,normalAt;
    void main(){
      worldPt=position;
      normalAt=normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`;
  const fs=`
    varying vec3 worldPt,normalAt;
    uniform sampler2D uRandom;
    uniform vec3 uSun,uSunTint,uHorizon,uZenith;
    uniform float uDusk;
    void main(){
      vec3 delta=worldPt-cameraPosition;
      float d=length(delta);
      vec3 view=delta/d;
      vec3 n=normalize(normalAt);
      vec2 xy=worldPt.xy+worldPt.z*vec2(.651,.36);
      vec3 tree=texture2D(uRandom,xy*.00379).rgb-.5;
      vec3 m=texture2D(uRandom,xy*.00029).rgb-.5;
      vec3 stand=texture2D(uRandom,xy*.000071).rgb-.5;
      float age=.46+.38*m.x+.722*stand.x+.167*tree.g;
      float sunlit=clamp(dot(n+tree*.182+m*.115,uSun),0.,1.);
      float light=pow(sunlit,.81)*(.77+.081*tree.b+.15*m.y);
      float shore=smoothstep(-4.46,-.86,worldPt.z+tree.g);
      float flanks=smoothstep(.27,.73,n.z);
      vec3 growth=mix(vec3(.021,.053,.051),vec3(.095,.157,.066),clamp(age,0.,1.));
      vec3 base=mix(vec3(.132,.12,.103),growth,flanks*shore);
      base*=.916+tree.x*.201+.29*m.y+.417*stand.y;
      vec3 land=base*(mix(vec3(.42,.587,.667),vec3(.263,.329,.544),uDusk)+uSunTint*(1.824*light));
      float toward=pow(max(.0,dot(view,normalize(vec3(uSun.xy,.057)))),4.);
      float low=1.-smoothstep(-3.,73.,worldPt.z);
      float twilight=smoothstep(.5,.957,uDusk);
      vec3 mist=mix(uZenith*.771,uHorizon,.534+.143*toward+.08*low);
      mist+=uSunTint*(.279*toward+.062*low)*(.762+.873*uDusk);
      float a=1.-exp(-(d*(.000874+.000145*low+.000064*tree.y)+.055*toward));
      vec3 radiance=mix(land,mist,a*a*(1.594-.571*a));
      radiance*=mix(.932,.329,twilight);
      radiance=mix(radiance,uHorizon*(1.-uDusk*.667),.10*low);
      gl_FragColor=vec4(radiance,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  const random=randomSource(),noise=new Float32Array(16384);
  for(let i=0;i<noise.length;i++)noise[i]=random();
  const n=(x,y)=>noise[(x&127)+(y&127)*128];
  const blend=(a,b,t)=>a+(b-a)*t*t*(3-2*t);
  const field=(x,y)=>{
    const i=Math.floor(x),j=Math.floor(y),f=x-i;
    return blend(blend(n(i,j),n(i+1,j),f),blend(n(i,j+1),n(i+1,j+1),f),y-j);
  };
  const material=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:sky,side:T.DoubleSide});
  for(let i=0;i<3;i++){
    const inner=[444,869,1479][i],outer=[904,1593,2466][i];
    const nx=lean?560:963,ny=lean?14:23;
    const mesh=patch(scene,material,nx,ny,(u,v)=>{
      const a=u*tau,c=Math.cos(a),s=Math.sin(a);
      const shift=field(c*3.91+i*7.1,s*3.91-i*7.7)-.5;
      const r=(inner+(outer-inner)*v)*(1+.202*shift+.034*Math.sin(a*9+i));
      const x=r*s,y=r*c;
      const scale=1/(156+i*67),px=x*scale+47,py=y*scale+36;
      let bx=px,by=py,value=0,w=.446,crease=0;
      for(let j=0;j<6;j++){
        const h=field(bx,by);
        value+=w*h;
        crease+=w*Math.abs(h-.491);
        const t=1.766*bx+1.128*by;
        by=-1.128*bx+1.766*by;
        bx=t;
        w*=.506;
      }
      const valley=.431+.569*smooth(.061,.438,1-Math.cos(a+.332));
      const ridge=Math.pow(Math.max(0,Math.sin(v*Math.PI)),.741);
      const shape=Math.max(.018,value*1.517-.183*crease-.123);
      const canopy=field(x*.71,y*.71)*2.941*ridge;
      const z=r*shape*(.096+.027*i)*ridge*valley+sea-1.991+canopy;
      return [x,y,z];
    });
    mesh.castShadow=mesh.receiveShadow=false;
    const normals=mesh.geometry.attributes.normal;
    for(let v=0;v<=ny;v++){
      const a=v*(nx+1),b=a+nx;
      const joint=new T.Vector3().fromBufferAttribute(normals,a).add(new T.Vector3().fromBufferAttribute(normals,b)).normalize();
      normals.setXYZ(a,joint.x,joint.y,joint.z);
      normals.setXYZ(b,joint.x,joint.y,joint.z);
    }
  }
}

// Opposing scales of directional waves in a pair of periodic slope fields.
// Integer harmonics make the normal map tile without a reflection seam.
function slopes(){
  const size=256,mask=size-1;
  const gen=randomSource(),powers=new Float32Array(4*size*size);
  const tab=new Float32Array(size);
  for(let j=0;j<size;j++)tab[j]=Math.sin(tau*j/size);
  for(let j=0;j<112;j++){
    const set=j%2,offset=set*2;
    const dir=(set?-.294:.498)+(gen()-.5)*1.436;
    const f=2.63*Math.pow(28,gen()),amp=Math.pow(f,-.293);
    const ax=Math.round(f*Math.sin(dir)),ay=Math.round(f*Math.cos(dir));
    const h=Math.hypot(ax,ay)||1;
    const x=amp*ax/h,y=amp*ay/h,start=gen()*size|0;
    for(let v=0,a=0;v<size;v++){
      let phase=start+v*ay;
      for(let u=0;u<size;u++,a+=4,phase+=ax){
        const s=tab[phase&mask];
        powers[a+offset]+=x*s;
        powers[a+offset+1]+=y*s;
      }
    }
  }
  const bytes=new Uint8Array(powers.length);
  for(let j=0;j<bytes.length;j++)bytes[j]=clamp(127.5+powers[j]*22.9,0,255);
  const result=new T.DataTexture(bytes,size,size,T.RGBAFormat);
  result.wrapS=result.wrapT=T.RepeatWrapping;
  result.magFilter=T.LinearFilter;
  result.minFilter=T.LinearMipmapLinearFilter;
  result.generateMipmaps=true;
  result.anisotropy=4;
  result.needsUpdate=true;
  return result;
}

const waterVS=`
uniform mat4 textureMatrix;
varying vec4 projected;
varying vec3 scenePt;
void main(){
  projected=textureMatrix*vec4(position,1.);
  scenePt=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const waterFS=`
uniform sampler2D tDiffuse,uRandom,uWaves;
uniform vec3 uWater,uSun,uSunTint,uZenith,uHorizon;
uniform float uTime,uDusk;
varying vec4 projected;
varying vec3 scenePt;
float boxDistance(vec2 p,vec2 b){
  vec2 q=abs(p)-b;
  return length(max(q,0.))+min(max(q.x,q.y),0.);
}
void main(){
  vec2 p=scenePt.xy;
  vec3 toEye=cameraPosition-scenePt;
  float dist=max(1.,length(toEye));
  toEye/=dist;
  float t=uTime;
  vec2 flow=vec2(.074,.164)*t;
  vec2 curl=texture2D(uWaves,p*.0146+flow*.097).rg-.5;
  vec2 broad=texture2D(uWaves,p*.0469-flow*.336+curl*.009).rg-.5;
  vec2 chop=texture2D(uWaves,p*.0691+vec2(-flow.x,flow.y)*.26).ba-.5;
  vec2 fine=texture2D(uWaves,p*.159+flow*.315+chop*.015).rg-.5;
  vec2 cap=texture2D(uWaves,p*.373-flow*.419).ba-.5;
  vec2 n=curl*.043+broad*.091+chop*.131+fine*.085+cap*.071;
  n*=1.-.372*smoothstep(110.,360.,dist);
  vec3 N=normalize(vec3(n,1.));
  float angle=clamp(dot(toEye,N),0.,1.);
  vec3 reflected=reflect(-toEye,N);
  vec2 uv=projected.xy/projected.w;
  vec2 R=normalize(vec2(toEye.y,-toEye.x)+vec2(.00001));
  vec2 localSlope=vec2(dot(R,n),dot(vec2(-R.y,R.x),n));
  vec2 spread=localSlope*vec2(.351,.607)*(.237+.763*smoothstep(.0,.281,toEye.z));
  spread*=1.-.407*smoothstep(55.,296.,dist);
  vec2 pt=clamp(uv+spread,.002,.998);
  vec3 ripple=texture2D(tDiffuse,pt).rgb;
  float fresnel=.071+.897*pow(1.-angle,4.09);
  vec2 projection=p+uSun.xy*(4.86/uSun.z);
  float shadow=smoothstep(-.34,.48,boxDistance(projection,vec2(10.475,55.8)));
  vec2 m=abs(p);
  float dock=min(boxDistance(m-vec2(.0,31.05),vec2(9.,.72)),
                 boxDistance(m-vec2(.0,53.23),vec2(9.,.72)));
  float shade=1.-smoothstep(-.5,3.26,dock);
  float beneath=1.-smoothstep(-1.5,7.72,boxDistance(p,vec2(10.4,55.8)));
  vec3 deep=uWater*(.412+.871*shadow)*(1.+n.y*3.68+curl.x*.116);
  deep*=1.-.65*shade-.255*beneath;
  vec3 col=mix(deep,ripple,fresnel);
  float envelope=exp(-16.*abs(dock+curl.x*.113));
  col+=vec3(.187,.21,.234)*envelope*shadow*(.84+fine.y);
  float h=max(0.,dot(reflected,uSun));
  float spark=pow(h,187.)*.637+pow(h,1347.)*3.1+pow(h,6832.)*10.;
  col+=spark*shadow*uSunTint*(1.-smoothstep(.5,1.,uDusk));
  col=mix(col,uHorizon*(1.-uDusk*.46),.512*smoothstep(277.,1394.,dist));
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;


export function coast(renderer,scene,grain,lean,hdr){
  const skyU=uniforms();
  skyU.uRandom.value=grain;
  const sky=new T.Mesh(new T.SphereGeometry(3400,32,22),new T.ShaderMaterial({
    uniforms:skyU,side:T.BackSide,vertexShader:skyVS,fragmentShader:skyFS,depthWrite:false
  }));
  sky.renderOrder=100;
  sky.frustumCulled=false;
  scene.add(sky);
  ridges(scene,skyU,lean);
  const reflected=new Reflector(new T.PlaneGeometry(6900,6900),{
    shader:{name:'Bay',uniforms:{...uniforms(),uWaves:{value:null},color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},
            vertexShader:waterVS,fragmentShader:waterFS},
    multisample:0,textureWidth:lean?448:832,textureHeight:lean?270:490,
    clipBias:.000023
  });
  if(!hdr)reflected.getRenderTarget().texture.type=T.UnsignedByteType;
  reflected.position.z=sea;
  reflected.material.uniforms.uRandom.value=grain;
  reflected.material.uniforms.uWaves.value=slopes();
  reflected.renderOrder=95;
  scene.add(reflected);
  const hemi=new T.HemisphereLight();
  hemi.position.set(0,0,1);
  const sun=new T.DirectionalLight();
  sun.castShadow=true;
  const shadow=sun.shadow;
  const mapSize=Math.min(renderer.capabilities.maxTextureSize,lean?1536:3072);
  shadow.mapSize.set(mapSize,mapSize);
  shadow.bias=-.000138;
  shadow.normalBias=.014;
  shadow.radius=1.72;
  shadow.autoUpdate=false;
  shadow.needsUpdate=true;
  scene.add(sun,hemi,sun.target);
  const probe=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType});
  const camera=new T.CubeCamera(.55,4100,probe);
  camera.position.set(0,0,2.9);
  const gen=hdr?new T.PMREMGenerator(renderer):null;
  let previous=null;
  scene.fog=new T.FogExp2(0xbad8eb,.00248);
  // Fit an orthogonal light camera to all eight deck prism corners.
  function fit(){
    const cam=shadow.camera;
    cam.up.set(0,0,1);
    cam.position.copy(sun.position);
    cam.lookAt(0,0,0);
    cam.updateMatrixWorld();
    const bounds=new T.Box3();
    for(const x of [-11,11])for(const y of [-57,57])for(const z of [-6,13]){
      bounds.expandByPoint(new T.Vector3(x,y,z).applyMatrix4(cam.matrixWorldInverse));
    }
    // The renderer may retain a different up axis for shadow projections.
    const u=bounds.max,v=bounds.min;
    Object.assign(cam,{left:v.x-.3,right:u.x+.3,bottom:v.y-.3,top:u.y+.3,
      near:-u.z-.5,far:-v.z+.5});
    cam.updateProjectionMatrix();
    shadow.needsUpdate=true;
  }
  function color(index,exclude){
    const key=keys[index];
    const light=new T.Vector3(...key.sun).normalize();
    const s=key.dusk;
    for(const group of [skyU,reflected.material.uniforms]){
      group.uSun.value.copy(light);
      group.uSunTint.value.set(key.tint);
      group.uZenith.value.set(key.zenith);
      group.uHorizon.value.set(key.horizon);
      group.uWater.value.set(key.water);
      group.uDusk.value=s;
    }
    scene.fog.color.set(key.horizon);
    sun.position.copy(light).multiplyScalar(125);
    sun.color.set(key.direct);
    sun.intensity=key.power;
    hemi.color.set(key.sky);
    hemi.groundColor.set(key.ground);
    hemi.intensity=key.hemi;
    renderer.toneMappingExposure=key.exposure;
    fit();
    if(!hdr){
      hemi.intensity*=1.37;
      return s;
    }
    // Capture pale mountain light and cloud highlights once per sky, keeping
    // the car and bridge out of the fixed sky reflection probe.
    const objects=[reflected,...exclude];
    const old=objects.map(o=>o.visible);
    const sh=renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate=false;
    objects.forEach(o=>o.visible=false);
    camera.update(renderer,scene);
    const target=gen.fromCubemap(probe.texture);
    scene.environment=target.texture;
    previous?.dispose();
    previous=target;
    scene.environmentIntensity=.452;
    objects.forEach((o,i)=>o.visible=old[i]);
    renderer.shadowMap.autoUpdate=sh;
    renderer.shadowMap.needsUpdate=shadow.needsUpdate=true;
    return s;
  }
  return {
    color,reflected,sun,sky,
    update(t,moved){
      skyU.uTime.value=reflected.material.uniforms.uTime.value=t;
      shadow.needsUpdate=shadow.needsUpdate||moved;
    }
  };
}
