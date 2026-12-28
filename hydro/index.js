
import {skyGLSL} from '../src/skylight.js';
import {focusedSun} from '../src/caustic.js';
import {installLittoral} from './littoral/index.js';
import {installFauna} from './fauna/index.js';
import {makeRain} from './rain/index.js';
import {spectrum} from './sea/index.js';
import {makeMesh} from './mesh/index.js';
import {makeFlow} from './flow/index.js';
import {makeFetch} from './fetch/index.js';
import {makeImpacts} from './impact/index.js';
import {optics,vertex} from './optics.js';
import {waterAt} from '../src/terrain.js';

// Extinction is in inverse metres. These are colour/visibility fits for the
// campus photographs, not laboratory observations of dissolved constituents.
function basin(k){
 // The 2019 overhead plan and OSA volleyball photograph agree on
 // a turquoise body outside specular reflections. Values are effective
 // attenuation over the ceramic/clear water path, not water chemistry.
 if(k.type==='pool')return [[1.63,.268,.206],[.0012,.061,.121]];
 // The enclosed courts have a black liner. Direct views of the surface
 // show little green cast. Reflections carry most of the visible light.
 if(k.k==='921132972')return [[4.18,4.05,4.13],[.0048,.0074,.0047]];
 if(k.k==='978381341')return [[3.46,3.27,3.25],[.013,.022,.021]];
 if(k.type==='river')return [[3.20,2.45,2.39],[.027,.039,.026]];
 if(k.k==='7659064')return [[3.02,2.15,3.04],[.037,.073,.015]];
 if(k.k==='921139427'||k.k.startsWith('955206099:')&&+k.k.slice(-4)>=12)return [[2.924,2.68,3.92],[.117,.108,.043]];
 if(k.k.startsWith('955206099:'))return [[2.72,2.21,2.96],[.071,.088,.046]];
 if(k.k==='642817497')return [[2.8,2.2,3.17],[.077,.102,.038]];
 if(k.k==='536044864')return [[2.8,1.79,2.39],[.051,.115,.061]];
 return [[2.57,1.69,1.87],[.038,.097,.073]]
}
export function installWater(args){
 const {THREE:T,D,U,camera,climate}=args;
 const waves=spectrum(args),mesh=makeMesh(args),fetch=makeFetch(args);
 const impact=makeImpacts(args),flow=makeFlow(args),lookup=new Map(),media=new Map();
 const lens={value:new T.Vector2()},coastShift={value:new T.Vector2()},quality={value:climate.quality};
 const rain=makeRain(args),fauna=installFauna(args),lanes=D.pool?.ropes;
 const shade={value:null},matrix={value:climate.shadow.matrix};
 // The daylight atlas is installed just after buildScene. Reuse it on the
 // first draw instead of allocating a second copy or a new texture layer.
 const sky={courtyardSky:{value:null},courtTex:{value:new T.Vector4(0,0,0,0)},courtyardStrength:{value:0}};
 const glsl=waves.glsl+flow.glsl+fetch.glsl+impact.glsl;
 const shore=installLittoral({...args,hydroGLSL:glsl});
 const cache=new Map();
 for(const {surface,material:m,k} of D.waterMats){
  const [a,b]=basin(k);
  const medium={a,b,sigma:a.slice(),deep:b.slice()};
  media.set(k,medium);lookup.set(k.k,k);
  Object.assign(m.uniforms,sky,waves.uniforms,rain.uniforms,impact.uniforms,flow.bind(k),fetch.bind(k),D.waterFrame,lanes?.uniforms||{rimOrigin:{value:new T.Vector2(-40,-4)},rimNodes:{value:new Float32Array(128)}},{
   lens,coastShift,surfaceLight:shade,surfaceSun:matrix,hydroQ:quality,flatWater:{value:k.type==='pool'?1:0},datum:{value:k.y},bedDepth:{value:k.depth},
   courtyardPool:{value:k.k==='921132972'?1:k.k==='978381341'?.82:0},
   aquaDeep:{value:medium.deep},aquaSigma:{value:medium.sigma},
   wetFlux:U.rainRate,overcast:U.cloud,lightFlash:U.lightning
  });
  const src=m.fragmentShader;
  if(!cache.has(src))cache.set(src,optics(src,glsl,rain.glsl));
  m.vertexShader=glsl+skyGLSL+vertex;
  m.fragmentShader=cache.get(src);
  m.name='水面 · 有限水深风浪与介质透射';
  m.onBeforeRender=()=>{
   shade.value=climate.shadow.map?.depthTexture;
   const u=D.courtyard?.uniforms;
   if(u){
    sky.courtyardSky.value=u.courtyardSky.value;
    sky.courtTex.value=u.courtTex.value;
    sky.courtyardStrength.value=u.courtyardStrength.value
   }
  };
  m.needsUpdate=true
 }
 const sheet=k=>typeof k==='string'?lookup.get(k):k;
 const caustics=focusedSun(args,glsl);
 function orbit(x,z,k,depth,radius,t=U.time.value){
  const plane=sheet(k)||waterAt(x,z,false);if(!plane)return null;
  const f=flow.sample(x,z,plane,t),ex=fetch.sample(x,z,plane,t);
  return waves.sample(x,z,plane,t,f,ex,Math.max(0,depth),Math.max(0,radius||0))
 }
 function sample(x,z,k,t=U.time.value){
  const plane=sheet(k)||waterAt(x,z,false);if(!plane)return null;
  const f=flow.sample(x,z,plane,t),ex=fetch.sample(x,z,plane,t);
  const w=waves.sample(x,z,plane,t,f,ex),im=impact.sample(x,z,plane,t);
  const dx=w.dx+im.dx,dz=w.dz+im.dz,ny=1/Math.sqrt(1+dx*dx+dz*dz);
  return {y:plane.y+w.h+im.h,nx:-dx*ny,ny,nz:-dz*ny,vx:f.vx,vy:w.vy+im.vy,vz:f.vz,contactVy:im.vy,
   foam:Math.max(im.foam||0,f.foam),rapid:f.rapid}
 }
 let mixing=0;
 function update(dt,t){
  const p=camera.position,M=camera.projectionMatrix.elements;
  lens.value.set(M[0],M[5]);coastShift.value.set(M[8],M[9]);quality.value=climate.quality;
  // Suspend the expensive fine-scale work when no water is in view or
  // close enough to be interacted with. Keep phase locked to simulation time.
  let visible=false;
  for(const {k} of D.waterMats){
   const a=k.b;
   if(p.y<k.y+179&&p.x>a.minx-142&&p.x<a.maxx+142&&p.z>a.minz-142&&p.z<a.maxz+142){visible=true;break}
  }
  waves.advance(t,visible);
  mesh.update(dt,t);fetch.update(dt,t);flow.update(dt,t);impact.update(dt,t);fauna.update(dt,t);lanes?.update(dt,t,camera);rain.update(dt,t);caustics(dt,t);shore?.update?.(dt,t);
  const rainRate=Math.min(1,U.rainRate.value/65);
  mixing+=(rainRate-mixing)*(1-Math.exp(-dt/(rainRate>mixing?12:65)));
  if(mixing>1e-6||D.filmTake)for(let [k,u] of media){
   if(k.type==='pool')continue;
   const m=mixing*(k.type==='river'?1:.414);
   u.sigma[0]=u.a[0]*(1+.431*m);u.sigma[1]=u.a[1]*(1+.517*m);u.sigma[2]=u.a[2]*(1+.688*m);
   u.deep[0]=u.b[0]*(1+.64*m);u.deep[1]=u.b[1]*(1+.125*m);u.deep[2]=u.b[2]*(1-.094*m)
  }
 }
 D.hydro={sample,orbit,photoWave(t,m){waves.cue(t);mixing=m},get turbidity(){return mixing},wind:waves.wind,setWind:waves.setWind,medium:k=>media.get(sheet(k)),fetch:fetch.sample};
 if(__DEV__)Object.assign(D.hydro,{setMixing:q=>{mixing=q},flow,impact,waves,mesh,update,glsl,T,fauna,lanes,rain,fetchField:fetch});
 D.updates.push(update);
 return D.hydro
}
