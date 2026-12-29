import {aperture,diffract} from './iris.js';
import {writing,raysEnabled,reflectSource} from './gloss.js';
import {travelGlass,throughGlass} from './windscreen.js';
import {sectorSampling,filterTransfer,resolveTransfer} from './contactLight.js';
import {exposure} from './meter.js';
import {submerged,diveShader} from './underwater.js';
import {shafts} from './shafts.js';
import {lowMist} from './stratus.js';
import {D,T,PI,V,clamp,signal as U} from './base.js';
// Linear HDR compositing, paired with a depth-aware ambient visibility pass.
const vertex=`varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const reconstruct=`
varying vec2 vUv;
uniform sampler2D depthTex;
uniform vec2 px,aoPx,frustum,principalShift;
uniform vec2 nf;
uniform float quality;
float viewDepth(vec2 p){return nf.x / (1.0-texture2D(depthTex,p).r*(1.-nf.x/nf.y));}
vec3 at(vec2 uv,float depth){return vec3((uv*2.-1.+principalShift)*frustum,-1.)*depth;}
vec3 vp(vec2 p){return at(p,viewDepth(p));}
float noise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float luma(vec3 x){return dot(x,vec3(.2126,.7152,.0722));}
`;
const aoShader=reconstruct+sectorSampling+`
void main(){
 vec2 uv=(floor(vUv/px)+.5)*px;
 float z=viewDepth(uv);
 if(z>236.){gl_FragColor=vec4(1.,0.,0.,0.);return;}
 vec3 p=at(uv,z);
 vec3 l=p-vp(uv-vec2(px.x,0.)),r=vp(uv+vec2(px.x,0.))-p;
 vec3 b=p-vp(uv-vec2(0.,px.y)),t=vp(uv+vec2(0.,px.y))-p;
 vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
 float facing=dot(n,-normalize(p));
 if(!(facing>.006)){gl_FragColor=vec4(1.,0.,0.,0.);return;}
 float seed=noise(gl_FragCoord.xy);
 if(projectedLight>.5){gl_FragColor=gatherLocal(uv,z,p,n,seed);return;}
 float a=6.283185307*seed;
 vec2 v=vec2(cos(a),sin(a));
 const mat2 golden=mat2(-.737368878,.675490294,-.675490294,-.737368878);
 int cnt=quality>2.5?42:quality>1.5?28:18;
 float w=0.,occlusion=0.;
 float radius=mix(1.42,6.45,smoothstep(4.,65.,z));
 float mpp=z*px.y*frustum.y*2.;
 float rmax=clamp(radius/mpp,5.,min(234.,.26/px.y));
 float bias=mix(.022,.07,smoothstep(3.,95.,z));
 for(int i=0;i<42;i++){
    if(i>=cnt)break;
    v=golden*v;
    float f=(float(i)+.38+seed*.6)/float(cnt);
    float rr=1.03+f*f*rmax;
    vec2 q=uv+floor(v*rr+.5)*px;
    vec3 d=vp(q)-p;
    float dd=dot(d,d),len=sqrt(max(.0000001,dd));
    float expected=rr*mpp,vertical=abs(d.z)/(expected+.0001);
    float cosA=max(0.,dot(n,d)/(len+.00015)-bias);
    float falloff=(1.-smoothstep(.11,radius*radius,dd));
    float vanish=1.-smoothstep(3.1,19.,vertical);
    float k=1.-.41*f;
    occlusion+=cosA*falloff*vanish*k;w+=k;
 }
 float ao=exp(-3.75*occlusion/max(w,.01));
 ao=mix(max(.295,ao),1.,smoothstep(94.,221.,z));
 gl_FragColor=vec4(ao,0.,0.,0.);
}`;
const blurAO=reconstruct+filterTransfer;
const glowFrag=`
varying vec2 vUv;
uniform vec2 stepV;
uniform sampler2D source;
uniform float extractLight;
vec3 readAt(vec2 uv){
 vec3 a=texture2D(source,uv).rgb;
 float m=max(max(a.r,a.g),a.b);
 if(extractLight>.5)return min(a,vec3(20.))*smoothstep(.52,1.76,m);
 return a;
}
void main(){
 vec3 g=readAt(vUv)*.222;
 g+=.296*(readAt(vUv-stepV*1.377)+readAt(vUv+stepV*1.377));
 g+=.087*(readAt(vUv-stepV*3.25)+readAt(vUv+stepV*3.25));
 g+=.006*(readAt(vUv-stepV*5.15)+readAt(vUv+stepV*5.15));
 gl_FragColor=vec4(g,1.);
}`;
const composite=reconstruct+`
uniform sampler2D screenTex,shadeTex,bloomTex,glareMap;
uniform vec3 sunUV;
uniform sampler2D eyeMeter;
uniform float occlusion,gain,night,rain,cloud,skyBlend,exposureV;
uniform vec2 luminanceScale;
uniform float effects;
${lowMist}
${diveShader}
${resolveTransfer}
${throughGlass}
${reflectSource}
${diffract}
vec3 sunHalo(vec2 uv){
 if(sunUV.z<.01||cloud>.95)return vec3(0.);
 vec2 d=sunUV.xy-uv;
 float l=length(d*vec2(frustum.x/frustum.y,1.));
 if(l>.802)return vec3(0.);
 float seed=noise(gl_FragCoord.xy);
 float f=0.;
 for(int j=0;j<13;j++){
  float t=(float(j)+seed+.5)/13.;
  vec2 q=uv+d*t;
  float h=texture2D(depthTex,q).r;
  f+=smoothstep(.999938,.999985,h)*(.39+.61*t);
 }
 f/=10.;
 return vec3(1.,.89-.22*skyBlend,.68-.36*skyBlend)*(.042+.043*skyBlend)*sunUV.z*(1.-cloud)*(1.-night)*f*exp(-4.2*l)*(1.-smoothstep(.46,.80,l));
}
void main(){
 vec2 st=airFilm>.001?surfaceFilm(vUv):vUv;
 float z=viewDepth(st);
 vec4 local=nearLight(st,z);
 float ao=local.x;
 vec4 opaqueSample=textureLod(screenTex,st,.0);
 vec3 color=glint(st,z,max(opaqueSample.rgb,vec3(.0)),opaqueSample.a);
 if(wcPane.w>.5)color=windshield(st,z,color);
 float y=luma(color);
 float aoMix=(1.-smoothstep(.29,1.55,y)*.67)*occlusion;
 color*=mix(vec3(1.),vec3(ao*.94+.06,ao*.987+.013,ao),aoMix);
 vec3 bounce=local.yzw;
 vec3 rho=clamp(color/(.127+max(y,.021)),vec3(.017),vec3(.981));
 color+=bounce*(.133+.626*rho)*aoMix;
 // Low radius bloom smooths high luminance sources without blurring the scene.
 color+=texture2D(bloomTex,st).rgb*(.052+night*.057)*gain;
 // The wide part of the point-spread function has a faint red shoulder
 // and scales with sensor height, independent of image resolution.
 vec3 glare=texture2D(glareMap,st).rgb;
 color=color*.984+glare*vec3(.0265,.0199,.0162)*gain;
 // A flat front port starts each ray at the hardware near plane. As a
 // wave crosses the lens, only the part below it is underwater.
 if(portWater.w>.5&&abs(portWater.z)<.23){
  vec3 eye=airBasis*at(st,z);
  vec3 port=eye*(nf.x/max(nf.x,z));
  float h=portWater.z-dot(portWater.xy,port.xz)-port.y;
  // If the water surface passed through the near clipping plane,
  // geometry below the sheet is reached through water. Use the depth
  // of the visible sample to keep foreground vegetation in its medium.
  float gap=portWater.z-eye.y;
  float test=smoothstep(.009,.036,abs(gap));
  h=mix(h,gap,test);
  float edge=max(.00028,fwidth(h)*.78);
  float wet=smoothstep(-edge,edge,h);
  vec3 water=liquid(color,eye);
  vec3 air=atmospherePath(color,eye,z)+sunHalo(st);
  color=mix(air,water,wet);
  color=meniscus(st,color);
 }else if(diveDepth>0.)color=liquid(color,airBasis*at(st,z));
 else{
  color=atmospherePath(color,airBasis*at(st,z),z);
  color+=sunHalo(st);
 }
 color+=lensTransmission(st);
 vec2 d=st*2.-1.;
 float vignette=1.-.162*smoothstep(.064,2.03,dot(d,d));
 color*=vignette*exposureV*exp2(texture2D(eyeMeter,vec2(.5)).r);
 color=max(color,vec3(0.));
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 vec3 graded=gl_FragColor.rgb;
 float lum=luma(graded);
 // Clear daylight and wet evenings have different shoulder and shadow response.
 // Anchor the neutral axis through the curve to retain the tint of the source.
 float dayDensity=(1.-night)*(1.-.78*cloud)*(1.-.55*skyBlend);
 float chroma=max(max(graded.r,graded.g),graded.b)-min(min(graded.r,graded.g),graded.b);
 float fidelity=1.-smoothstep(.32,.97,chroma);
 graded=mix(vec3(lum),graded,1.001+(.041+dayDensity*.086)*fidelity-.047*rain);
 graded=graded*mix(vec3(1.019,1.003,.98),vec3(.982,1.005,1.058),dayDensity)+vec3(.00047,.00079,.00118)*(1.-smoothstep(.0,.15,lum));
 float printD=mix(.853,.717,dayDensity);
 float raised=mix(1.031,1.068,dayDensity);
 graded*=mix(printD,raised,smoothstep(.0,.339,lum));
 graded=mix(graded,vec3(lum),.18*smoothstep(.738,1.,lum));
 gl_FragColor=vec4(clamp(graded,0.,1.),1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(noise(gl_FragCoord.yx*1.11)-.5)*.0043;
}`;
function pass(fragment,uniforms,final=false){
 return new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms,toneMapped:final,depthTest:false,depthWrite:false})
}
const val=value=>({value});
export function optics(r,scene,camera,climate){
 const uv=()=>new T.Vector2(),sz=uv(),sun=V();
 const enabled=r.extensions.has('EXT_color_buffer_float')||r.extensions.has('EXT_color_buffer_half_float');
 const group=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2),geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
 const plane=new T.Mesh(geo);plane.frustumCulled=false;group.add(plane);
 const u={px:val(uv()),aoPx:val(uv()),frustum:val(uv()),principalShift:val(uv()),nf:val(new T.Vector2(camera.near,camera.far)),depthTex:val(null),quality:val(1)};
 const shade=pass(aoShader,{...u,projectedLight:val(1),sceneFlux:val(null)}),blur=pass(blurAO,{...u,source:val(null)}),glow=pass(glowFrag,{stepV:val(uv()),source:val(null),extractLight:val(1)});
 const airBasis=new T.Matrix3();
 const air={airPath:val(climate.air.path),airSeconds:U.time,airStar:climate.air.uniforms.solarRay,airBasis:val(airBasis),airEye:val(camera.position),airHeight:val(D.tex.skyCover),airColor:U.haze,airSun:U.sun,metCloud:val(D.tex.vapor),metFlow:U.windFlow,metRain:U.rainRate,metVis:U.airVis,metStorm:U.lightning};
 const diving=submerged(),glass=travelGlass();
 const meter=exposure({r,pass,screen,reconstruct,u,camera});
 const volume=shafts({r,camera,climate,screen,u,reconstruct,pass,air});
 const iris=aperture({pass,screen,u,sun});D.iris=iris;
 const fuse=pass(composite,{...u,...iris.uniforms,reflectionLobe:raysEnabled,solidAngle:val(2),...glass.uniforms,...volume.controls,eyeMeter:meter.lens,...air,...diving.u,screenTex:val(null),shadeTex:val(null),bloomTex:val(null),glareMap:val(null),sunUV:val(sun),occlusion:val(1.041),gain:val(1),night:U.night,rain:U.wet,skyBlend:U.sky,cloud:U.cloud,exposureV:val(1.015)},true);
 let coast,beauty,raw,ao,light,light1,hot1,hot2,config='',quality=1;
 function setup(w,h,q){
  for(let t of [coast,beauty,raw,ao,light,light1,hot1,hot2])t?.dispose();
  coast=null;
  if(D.waterFrame){D.waterFrame.coastColor.value=D.waterFrame.coastDepth.value=null}
  quality=q;volume.setup(w,h,q);
  let opt={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false};
  let samples=q>1?4:2;
  let d=new T.DepthTexture(w,h,T.UnsignedIntType);
  beauty=new T.WebGLRenderTarget(w,h,{...opt,depthBuffer:true,depthTexture:d,samples});
  if(q>1){beauty.texture.minFilter=T.LinearMipmapLinearFilter;beauty.texture.generateMipmaps=true}
  let factor=q>=3?1:q===2?.76:.55;
  let aw=Math.floor(w*factor),ah=Math.floor(h*factor);
  raw=new T.WebGLRenderTarget(aw,ah,{...opt,minFilter:T.NearestFilter,magFilter:T.NearestFilter});ao=raw.clone();
  light=new T.WebGLRenderTarget(Math.round(w*.25),Math.round(h*.25),opt);light1=light.clone();
  hot1=new T.WebGLRenderTarget(Math.max(1,Math.round(w*.092)),Math.max(1,Math.round(h*.092)),opt);
  hot2=hot1.clone();
  fuse.uniforms.glareMap.value=hot2.texture;
  u.px.value.set(1/w,1/h);u.aoPx.value.set(1/aw,1/ah);u.depthTex.value=d;u.quality.value=q;
  blur.uniforms.source.value=raw.texture;shade.uniforms.sceneFlux.value=beauty.texture;
  fuse.uniforms.screenTex.value=beauty.texture;fuse.uniforms.shadeTex.value=ao.texture;fuse.uniforms.bloomTex.value=light1.texture;
 }
 function screen(mat,target){
  plane.material=mat;r.setRenderTarget(target);r.render(group,eye)
 }
 // Resolve opaque HDR and its depth once. A second pass draws just the
 // displaced interface against that depth, retaining the original MSAA buffer.
 function sceneWithCoast(){
  const w=D.waterFrame,water=D.waterGroup;
  w.coastActive.value=0;
  if(!D.nearWater||!D.hydro&&!D.forceCoast){r.render(scene,camera);return}
  water.visible=false;
  r.render(scene,camera);
  water.visible=true;
  if(!coast){
   coast=new T.WebGLRenderTarget(sz.x,sz.y,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(sz.x,sz.y,T.UnsignedIntType),depthBuffer:true});
   r.initRenderTarget(coast);
   w.coastColor.value=coast.texture;w.coastDepth.value=coast.depthTexture;
   w.coastTexel.value.set(1/sz.x,1/sz.y)
  }
  w.coastNearFar.value.set(camera.near,camera.far);
  r.copyTextureToTexture(beauty.texture,coast.texture);
  r.copyTextureToTexture(beauty.depthTexture,coast.depthTexture);
  w.coastActive.value=1;
  let auto=r.autoClear,refresh=r.shadowMap.autoUpdate;
  r.setRenderTarget(beauty);
  r.autoClear=false;r.shadowMap.autoUpdate=false;
  r.render(water,camera);r.autoClear=auto;r.shadowMap.autoUpdate=refresh
 }
 // Read one point on the resolved depth buffer. The focal plane is
 // measured along the optical axis, including for off-centre taps.
 let picker,pixel;const rgba=new Uint8Array(4);
 function depthAt(x,y){
  if(!beauty||!enabled)return Infinity;
  if(!picker){
   pixel=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
   picker=pass(`uniform sampler2D imageZ;uniform vec2 pt,clipDepth;
void main(){
 float d=texture2D(imageZ,pt).x;
 float z=clipDepth.x*clipDepth.y/mix(clipDepth.y,clipDepth.x,d);
 float q=floor(clamp(z*1000.,0.,16777214.)+.5);
 gl_FragColor=vec4(floor(q/65536.),mod(floor(q/256.),256.),mod(q,256.),255.)/255.;
}`,{imageZ:val(null),pt:val(uv()),clipDepth:u.nf})
  }
  picker.uniforms.imageZ.value=beauty.depthTexture;
  picker.uniforms.pt.value.set(x,y);
  const prev=r.getRenderTarget();
  screen(picker,pixel);r.readRenderTargetPixels(pixel,0,0,1,1,rgba);r.setRenderTarget(prev);
  return (rgba[0]*65536+rgba[1]*256+rgba[2])*.001
 }
 const active={enabled,depthAt,gather:shade.uniforms.projectedLight,settings:fuse.uniforms,draw(dt=.016){
  diving.read(camera);
  let q=climate.quality;
  if(!this.enabled||!q){if(D.waterFrame)D.waterFrame.coastActive.value=0;r.render(scene,camera);return}
  r.getDrawingBufferSize(sz);let key=sz.x+'x'+sz.y+'x'+q;
  if(key!==config){setup(sz.x,sz.y,q);config=key}
  airBasis.setFromMatrix4(camera.matrixWorld);
  let pe=camera.projectionMatrix.elements;
  u.frustum.value.set(1/pe[0],1/pe[5]);u.principalShift.value.set(pe[8],pe[9]);u.nf.value.set(camera.near,camera.far);
  let f=U.sun.value.dot(camera.getWorldDirection(V()));
  if(f>.33){
    sun.copy(camera.position).addScaledVector(U.sun.value,333).project(camera).multiplyScalar(.5).addScalar(.5);
    sun.z=clamp((f-.33)*3.7,0,1)*clamp((.76-Math.max(Math.abs(sun.x-.5),Math.abs(sun.y-.5)))*4,0,1)
  }else sun.set(0,0,-1);
  r.setRenderTarget(beauty);writing.value=+(q>1&&raysEnabled.value>.01);sceneWithCoast();writing.value=0;
  iris.update(beauty);meter.step(beauty,dt);volume.render();glass.collect(camera,dt);
  screen(shade,raw);screen(blur,ao);
  let b=glow.uniforms;b.extractLight.value=1;b.source.value=beauty.texture;b.stepV.value.set(1.21/light.width,0);screen(glow,light);
  b.extractLight.value=0;b.source.value=light.texture;b.stepV.value.set(0,1.21/light.height);screen(glow,light1);
  b.source.value=light1.texture;b.stepV.value.set(.0121*hot1.height/hot1.width,0);screen(glow,hot1);
  b.source.value=hot1.texture;b.stepV.value.set(0,.0121);screen(glow,hot2);
  if(this.studio)this.studio(fuse,screen,beauty);else screen(fuse,null);
 }};
 return active
}

