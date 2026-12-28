import {T,V,D,H,yAxis,$,PI,TAU,rad,signal as U,clamp,smooth,lerp,col,vec,rng,bytes} from './base.js';
import {sourcePoint} from './solarDisc.js';
import {daylight} from './daylight.js';
import {lunarCalendar,lunarSky} from './moon.js';
import {skylineRay} from './airlight.js';
import {clouds} from './clouds.js';
import {dome,readSky} from './dome.js';
import {skyField,cloudMarch} from './stratus.js';
import {solarPosition,installWeather} from './weather.js';
import {rainSource,precip} from './shelter.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
function hdr(name){
 let raw=new HDRLoader().setDataType(T.HalfFloatType).parse(bytes(name));
 // The solar disk is an analytic light. Exclude its extreme peak from the half-float PMREM.
 for(let i=0,m=T.DataUtils.toHalfFloat(12);i<raw.data.length;i++)if(raw.data[i]>m)raw.data[i]=m;
 let tex=new T.DataTexture(raw.data,raw.width,raw.height,T.RGBAFormat,T.HalfFloatType);
 tex.flipY=true;tex.minFilter=tex.magFilter=T.LinearFilter;tex.wrapS=T.RepeatWrapping;
 tex.colorSpace=T.LinearSRGBColorSpace;tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;delete D.data[name];return tex
}
const skyVert=`
varying vec3 v;
void main(){
 v=position;
 vec4 q=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
 gl_Position=q.xyww;
}`;
const skyFrag=`
uniform sampler2D clearClouds,evening;
uniform vec3 sunDir,haze;
uniform float skyMix,night,cloudy,clockTime;
varying vec3 v;
${lunarSky}
${cloudMarch}
${readSky}
${skylineRay}
float hash(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453123);}
void main(){
 vec3 d=normalize(v);
 float u=(atan(d.z,d.x)-atan(sunDir.z,sunDir.x))*.15915494+.59961;
 float h=asin(clamp(d.y,-1.,1.))*.318309886;
 float sy=asin(clamp(sunDir.y,-1.,1.))*.318309886;
 float c=dot(d,sunDir);
 float v1=min(.998,.5+max(0.,h)+(.2109375-sy)*smoothstep(0.,max(.03,sy),h)*smoothstep(.1,.99,c));
 float v2=min(.998,.50+max(0.,h)+(.0342-sy)*smoothstep(0.,max(.02,sy),h)*smoothstep(.1,.99,c));
 vec3 a=texture2D(clearClouds,vec2(u,v1)).rgb*vec3(2.15,2.45,2.72);
 vec3 b=texture2D(evening,vec2(u,v2)).rgb*vec3(1.12,.84,.68);
 float up=smoothstep(.0,.36,d.y);
 vec3 clear=molecularSky(d);
 float low=smoothstep(-.179,.22,solarRay.y);
 float wash=smoothstep(.21,.997,cloudy);
 float sunRadius=length(d-solarRay);
 float disk=1.-smoothstep(.0038,.00552,sunRadius);
 vec3 filmic=mix(a,b,skyMix);
 float streak=smoothstep(.4,1.69,a.r*.95+a.b*.22);
 vec3 rgb=mix(filmic,clear,airMix);
 rgb+=streak*vec3(.135,.146,.17)*low*(1.-wash)*smoothstep(.14,.58,d.y);
 rgb=mix(rgb,vec3(.325,.412,.507)*(.80+.43*min(1.,a.r)),wash*.913);
 rgb+=solarIrradiance*vec3(1.,.941,.858)*(disk*49.+pow(max(dot(d,solarRay),0.),2458.)*2.37)*(1.-wash);
 vec3 dusk=mix(vec3(.067,.097,.174),vec3(.0013,.004,.022),smoothstep(.0,.52,d.y));
 vec2 starCoord=vec2(atan(d.z,d.x),asin(d.y))*480.;
 float stars=step(.9993,hash(floor(starCoord)))*exp(-dot(fract(starCoord)-.5,fract(starCoord)-.5)*24.)*2.;
 dusk+=stars*up*vec3(.69,.79,1.)*(1.-cloudy);
 // Urban skyglow diffused by high cirrus and suspended moisture.
 float urban=1.-smoothstep(.021,.52,max(.0,d.y));
 vec3 skyHue=vec3(.024,.013,.018)+vec3(.009,.004,.002)*d.x;
 float veil=smoothstep(.29,.9,texture(metCloud,vec3(d.xz*(.37/(.46+abs(d.y)))-metFlow*.000017,.523)).g);
 dusk+=skyHue*urban*(.44+1.48*veil)+vec3(.0068,.0046,.0049)*veil;
 rgb=mix(rgb,dusk,smoothstep(.196,.985,night));
 rgb+=diskLight(d,mix(.153,1.,night)*(1.-.46*cloudy));
 rgb=weatherDeck(rgb,d,c);
 vec3 base=horizonColour(d,haze,solarRay,night,cloudy);
 rgb=mix(base,rgb,smoothstep(.005,.138,d.y));
 rgb+=solarIrradiance*vec3(1.,.94,.86)*49.*disk*(1.-smoothstep(.005,.138,d.y))*(1.-wash);
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
export function createSky(scene,renderer,camera){
 const sunTex=hdr('sun.hdr'),evening=hdr('dusk.hdr');
 const pm=new T.PMREMGenerator(renderer);pm.compileEquirectangularShader();
 const env=pm.fromEquirectangular(sunTex);scene.environment=env.texture;
 const lunar=lunarCalendar(),air=dome(renderer);
 const sky=new T.Mesh(new T.SphereGeometry(160,44,28),new T.ShaderMaterial({
 uniforms:{...air.uniforms,...skyField(),...lunar.uniforms,clearClouds:{value:sunTex},evening:{value:evening},sunDir:U.sun,skyMix:U.sky,night:U.night,cloudy:U.cloud,haze:U.haze,clockTime:U.time},vertexShader:skyVert,fragmentShader:skyFrag,side:T.BackSide,depthWrite:false,depthTest:true,fog:false}));
 const deck=clouds(renderer,sky.material.uniforms);
 sky.name='天穹';sky.renderOrder=1000;sky.frustumCulled=false;scene.add(sky);
 const sun=new T.DirectionalLight(0xfff3d6,2.6);sun.name='日光';scene.add(sun,sun.target);
 sun.castShadow=true;
 let shadow=sun.shadow;shadow.mapSize.set(3072,3072);shadow.normalBias=.027;shadow.bias=-.00018;shadow.radius=2;
 let cb=shadow.camera;cb.near=1;cb.far=670;
 let ambient=new T.HemisphereLight(0xe0eeff,0xb5aa92,1.47);scene.add(ambient);
 const skyLamp=daylight(scene,sun,ambient);
 scene.fog=new T.FogExp2(0xbacdd7,.00114);
 const locals=[];for(let i=0;i<(__DEV__&&location.search.includes('streetLights=0')?5:0);i++){let m=new T.PointLight(0xffd099,0,13,2);locals.push(m);scene.add(m)}
 let weather={hour:15.4,rain:0,wet:0,auto:false,season:.34,quality:1,cloud:.025,
 skyLamp,sunTex,evening,ambient,sun,sky,locals,scene,shadow,air,
 setTime(t){this.hour=(t+24)%24;this.update(0,0,true)},
 setQuality(v){
  this.quality=v;sky.material.uniforms.metQ.value=v;let n=[1536,3072,4096,6144][v]||3072;
  if(shadow.mapSize.x!==n){shadow.mapSize.set(n,n);shadow.map?.dispose();shadow.map=null}
  renderer.shadowMap.enabled=true;shadow.needsUpdate=true
 },
 update(dt,t,force=false){
 if(this.auto){this.hour+=dt/22;if(this.hour>=24){this.hour-=24;this.day=this.day%365+1}}
 this.climateStep(dt,t);
 let {sx,sy,sz}=solarPosition(this.hour,this.day);
 let dusk=1-smooth(.03,.51,sy),ng=1-smooth(-.152,.032,sy),rain=this.rain;
 this.wet=lerp(this.wet,rain,1-Math.exp(-dt*(rain>.3?.43:.068)));
 let cloud=this.cloud+(1-this.cloud)*rain*.97;
 air.update(sx,sy,sz,camera.position.y,cloud);
 U.sky.value=dusk;U.night.value=ng;U.wet.value=this.wet;U.cloud.value=cloud;
 U.sun.value.set(sx,Math.max(.06,sy),sz).normalize();
 const moon=ng>.925,orb=lunar.update(this.day,this.hour);
 let lightPos=moon&&orb.center.y>.033?orb.center:U.sun.value;
 if(__DEV__&&this.legacyLight){
 sun.color.copy(col(0xfff2d9).lerp(col(0xff9959),dusk)).lerp(col(0xb2cfff),ng);
 sun.intensity=(.33+2.62*Math.sqrt(Math.max(0,sy)))*(1-.9*cloud)*smooth(-.007,.026,sy)+(moon&&orb.center.y>.033?.089*orb.lux*(1.-.91*cloud):0);
 }
 let haze=col(0xa1c2db).lerp(col(0xd5bac2),dusk*.52).lerp(col(0xabb9bd),cloud*.69);
 haze.lerp(col(0x8899b6),1.-smooth(-.079,.068,sy));haze.lerp(col(0x293952),ng);
 U.haze.value.copy(haze);scene.fog.color.copy(haze);
 deck.refresh(camera,t,this.quality,force);
 let alt=Math.max(0,camera.position.y-76);scene.fog.density=(.000050+.000022*ng+.000027*cloud+(this.quality?.18:1.04)/U.airVis.value)/(1+Math.min(.46,alt/985));
 if(__DEV__&&this.legacyLight){
 skyLamp.edge.intensity=0;
 ambient.color.copy(col(0xd0e8ff).lerp(col(0xffe5ce),dusk*.53)).lerp(col(0x94b6ec),1-smooth(-.055,.046,sy)).lerp(col(0xb4c8e7),ng);
 ambient.groundColor.copy(col(0xb7a987).lerp(col(0x5d6782),ng));
 ambient.intensity=(1.45+.22*cloud-.308*rain)*(1-ng)+ng*.34+this.flash*1.63;
 scene.environmentIntensity=(.32+cloud*.045)*(1-ng)+ng*.029;
 }else skyLamp.evaluate(sx,sy,sz,cloud,ng,rain,this.flash,moon&&orb.center.y>.033?.089*orb.lux*(1.-.91*cloud):0);
 scene.environmentRotation.y=Math.atan2(U.sun.value.z,U.sun.value.x)-.62586;
 renderer.toneMappingExposure=1.1+.09*cloud+.19*ng;
 if(D.mats.lamp)D.mats.lamp.emissiveIntensity=.05+(ng+.14*dusk)*5.7;
 let p=camera.position,ext=clamp(66+alt*1.21,66,435);
 if(this.quality===0)ext*=.77;
 let front=camera.getWorldDirection(V());front.y=0;front.normalize();
 let look=p.clone().addScaledVector(front,Math.min(ext*.31,53));
 look.y=Math.min(p.y,H(p.x,p.z)+Math.min(25,Math.max(0,alt*.06)+14));
 let step=ext*2/shadow.mapSize.width;
 // Snap to the orthographic light grid to avoid shimmering during long walks.
 let right=V().crossVectors(yAxis,lightPos).normalize(),up=V().crossVectors(lightPos,right).normalize();
 for(let ax of [right,up])look.addScaledVector(ax,Math.round(look.dot(ax)/step)*step-look.dot(ax));

 if(Math.abs(cb.right-ext)>.11){cb.left=cb.bottom=-ext;cb.top=cb.right=ext;cb.updateProjectionMatrix()}
 shadow.normalBias=.013+ext*.00024;shadow.bias=-.000018-ext*.00000033;
 let incident=sourcePoint(this,lightPos,look,right,up,step);
 sun.position.copy(look).addScaledVector(incident,329);sun.target.position.copy(look);
 if(locals.length&&(force||!this.nextLamp||t>this.nextLamp)){
  this.nextLamp=t+.29;
  let room=D.classAt?.(p.x,p.y,p.z);
  if(room?.circuit||D.baked?.has(room?.school))room=null;
  const custom=D.practicals?.conference.some(({origin:b,room:r})=>{
   const x=p.x-b.x,z=p.z-b.z;
   return p.y>b.y-.11&&p.y<b.y+b.w&&Math.abs(x*r.x-z*r.y)<r.z&&Math.abs(x*r.y+z*r.x)<r.w
  });
  const active=custom?[]:room?[-.225,.225].flatMap(x=>[-.203,.203].map(z=>{let [u,y,v]=room.l(x*room.w,room.d*(.5+z),room.h-.918);return [{x:u,y,z:v,intensity:12.68,radius:Math.min(8.7,Math.max(5.75,room.w*.67)),c:0xfff4eb,live:true},0]})):D.lights.filter(q=>q.live||ng>.04||dusk>.38).map(q=>[q,(q.x-p.x)**2+(q.y-p.y)**2+(q.z-p.z)**2]).filter(v=>v[1]<1100).sort((a,b)=>a[1]-b[1]);
  for(let i=0;i<locals.length;i++){
   const a=active[i],m=locals[i];
   if(a){let [q,d]=a;m.position.set(q.x,q.y,q.z);m.color.set(q.c);m.intensity=q.intensity*(q.live?.513+ng*1.09:ng+.11*dusk)*smooth(1100,400,d);m.distance=q.radius}
   else m.intensity=0
  }
 }
 }};
 installWeather(weather);return weather
}
export function rainField(scene){
 const N=9250,r=rng(157),v=[],q=[];
 for(let i=0;i<N;i++){
  const x=r()*33-16.5,z=r()*33-16.5,y=r()*20;
  let k=r();v.push(x,y,z,x,y,z);q.push(k,0,k,1)
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('phase',new T.Float32BufferAttribute(q,2));
 let mat=new T.ShaderMaterial({uniforms:{...precip,clockTime:U.time,wet:U.wet,night:U.night,drift:U.windFlow,airDir:U.windDir,windMS:U.wind10,intensityMM:U.rainRate},transparent:true,depthWrite:false,vertexShader:`
 ${rainSource}
 attribute vec2 phase;uniform float clockTime,windMS,intensityMM;uniform vec2 drift,airDir;varying float alpha;
 void main(){
 vec3 w=position-cameraPosition;
 float size=fract(phase.x*239.3);
 float speed=4.023+4.954*size;
 float coupling=.76-.31*size;
 w.y=mod(w.y-clockTime*speed,20.)-6.;
 w.xz=mod(w.xz+drift*coupling+16.5,33.)-16.5;
 float roof=roofAt(w.xz+cameraPosition.xz);
 float vis=smoothstep(-.04,.065,w.y+cameraPosition.y-roof);
 float k=phase.y*(.0123+.011*phase.x);
 w.y+=k*speed;w.xz-=airDir*(k*windMS*coupling);
 float away=length(w);
 alpha=(1.-smoothstep(6.,16.,away))*smoothstep(.21,1.23,away)*(.48+.48*phase.y)*vis*(.44+.56*size)*(.834+.399*smoothstep(4.,75.,intensityMM));
 gl_Position=projectionMatrix*viewMatrix*vec4(w+cameraPosition,1.);
 }`,fragmentShader:`
 uniform float wet,night,fall;varying float alpha;
 void main(){gl_FragColor=vec4(mix(vec3(.82,.92,1.),vec3(.38,.56,.76),night),alpha*fall*.395);
 #include <colorspace_fragment>
 }`});
 let o=new T.LineSegments(geo,mat);o.frustumCulled=false;o.visible=false;o.renderOrder=15;scene.add(o);
 let count=1881,marks=[],dots=new T.BufferGeometry();
 for(let i=0;i<count;i++)marks.push(r()*23,r(),r()*23);
 dots.setAttribute('position',new T.Float32BufferAttribute(marks,3));
 let flecks=new T.ShaderMaterial({uniforms:{...precip,clockTime:U.time,night:U.night},transparent:true,depthWrite:false,vertexShader:rainSource+`
 uniform float clockTime,night;varying float alpha;
 void main(){
  vec2 xz=mod(position.xz-cameraPosition.xz+11.5,23.)-11.5+cameraPosition.xz;
  float t=fract(clockTime*(.3+.955*position.y)+position.y*17.37)*7.4;
  float h=roofAt(xz)+.026+.082*max(0.,4.*t*(1.-t));
  vec3 world=vec3(xz.x,h,xz.y);
  float d=length(cameraPosition-world);
  alpha=smoothstep(0.,.085,t)*(1.-smoothstep(.19,.91,t))*.327*fall*(1.-night*.294)*(1.-smoothstep(4.,11.5,d));
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  gl_PointSize=clamp(13.5/(d+.2),1.,6.);
 }`,fragmentShader:`
 varying float alpha;
 void main(){
  vec2 uv=gl_PointCoord-.5;
  gl_FragColor=vec4(.887,.938,1.,alpha*(1.-smoothstep(.21,.5,length(uv))));
  #include <colorspace_fragment>
 }`});
 let spray=new T.Points(dots,flecks);spray.frustumCulled=false;spray.renderOrder=16;o.add(spray);
 return o
}
