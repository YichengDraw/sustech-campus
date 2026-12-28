// Add near-field waves to the existing lake normals, before Fresnel/reflection.
// The player's original splash uniforms and swimming-pool surface stay independent.
import {T,D,clamp} from '../src/base.js';

const uniformsGLSL=`
uniform vec4 ecoVessel[4], ecoTravel[4], ecoDrop[4];
uniform int ecoBoatCount, ecoDropCount;
uniform vec4 ecoLens;
uniform sampler2D ecoImage;
uniform vec3 ecoPigment;
`;
const wakeGLSL=`
  float ecoShadow=0.;
  float ecoGlint=0.;
  if(dis<54. && e.y>0.){
    float ecoLod=1.-smoothstep(25.,54.,dis);
    for(int ai=0;ai<4;++ai) {
      if(ai>=ecoBoatCount)break;
      vec4 boat=ecoVessel[ai], gait=ecoTravel[ai];
      vec2 d=(x-boat.xy)/gait.y;
      float r2=dot(d,d);
      if(r2>27.)continue;
      vec2 across=vec2(-boat.w,boat.z);
      float aft=-dot(d,boat.zw),side=dot(d,across);
      float flank=abs(side);
      float underBird=exp(-6.0*aft*aft-32.*side*side);
      ecoShadow=max(ecoShadow,underBird*gait.w);
      float move=sqrt(max(.0,gait.x));
      // Bow, shoulder wave and the smaller capillary ripples along the wake.
      float spread=.168+max(0.,aft)*(.253+.105*move);
      float edge=flank-spread;
      float pass=smoothstep(-.17,.28,aft)*(1.-smoothstep(1.1,4.6,aft));
      float diverge=exp(-abs(edge)*(10.9-1.21*max(aft,0.)))*pass;
      float crest=(edge+.012*sin(5.*aft-3.1*clockTime))*37.+.32*sin(aft*4.+gait.z);
      float bow=length(vec2(aft*.52,side))-.201;
      float hull=exp(-abs(bow)*21.)*(1.-smoothstep(.1,.85,aft));
      vec2 grad=normalize(across*sign(side)+boat.zw*.32);
      vec2 radial=normalize(d+vec2(.0001));
      float stroke=sin(15.*aft+side*side*4.8-gait.z*1.73);
      float middle=exp(-10.*flank*flank/(.25+max(aft,0.)))*pass;
      q+=ecoLod*(hull*radial*(.027+.082*move)*sin(48.*bow-clockTime*2.5)
        +grad*(.155*cos(crest)+.035*sin(1.76*crest))*diverge*move
        +boat.zw*(middle*stroke*.042*move));
      ecoGlint+=ecoLod*move*(.134*diverge*pow(max(0.,cos(crest)),4.)+.073*hull);
    }
    for(int ai=0;ai<4;++ai){
      if(ai>=ecoDropCount)break;
      vec4 drop=ecoDrop[ai];
      vec2 d=x-drop.xy;
      float age=clockTime-drop.z;
      float r=length(d);
      float delta=r-age*.49-.052;
      float power=drop.w*ecoLod*exp(-abs(delta)*16.-age*1.62);
      q+=normalize(d+vec2(.0001))*sin(delta*54.)*power*.19;
      ecoGlint+=.022*power;
    }
  }
`;
const fishGLSL=`
  // Local sediment and green reflections stay visible even looking straight down.
  water*=ecoPigment;
  if(ecoLens.w>.001 && e.y>.033 && dis<45.){
    // The capture already includes flat-water refraction from each vertex.
    // Only the differential from the moving surface normal is needed here.
    vec2 uv0=(x-ecoLens.xy)*vec2(1.,-1.)*ecoLens.z+.5;
    if(max(abs(uv0.x-.5),abs(uv0.y-.5))<.535){
      vec3 ray=refract(-e,N,.75019);
      vec3 flatRay=refract(-e,vec3(0.,1.,0.),.75019);
      vec2 rayStep=vec2(1.,-1.)*(ray.xz/max(.40,-ray.y)-flatRay.xz/max(.40,-flatRay.y))*ecoLens.z;
      vec2 uv1=uv0+rayStep*.16;
      vec4 fish=texture2D(ecoImage,uv1);
      vec2 shadeUv=uv1+vec2(.045,.054)*ecoLens.z;
      float shadow=texture2D(ecoImage,shadeUv).a*.09;
      shadow+=texture2D(ecoImage,shadeUv+vec2(.018,.027)*ecoLens.z).a*.055;
      shadow+=texture2D(ecoImage,shadeUv-vec2(.037,.014)*ecoLens.z).a*.065;
      water*=1.-shadow*ecoLens.w*(1.-night);
      if(fish.a>.09){
        float depth=max(0.,1.01-fish.a);
        float k=1.-smoothstep(.424,.499,max(abs(uv1.x-.5),abs(uv1.y-.5)));
        float fade=k*ecoLens.w*(1.-smoothstep(19.,43.,dis));
        vec3 tint=exp(-vec3(3.13,2.35,2.08)*depth);
        vec3 dye=pow(clamp(fish.rgb,0.,1.),vec3(2.))*tint;
        float caustic=sin(x.x*11.4+q.x*6.+clockTime*.75)+cos(x.y*8.76+q.y*7.1-clockTime);
        dye*=1.+.155*pow(max(.0,.5*caustic),4.);
        water=mix(water,dye*(1.-night*.958-skyMix*.031)+water*(1.-tint)*.70,fade*smoothstep(.095,.39,fish.a));
      }
    }
  }
  water*=1.-.69*ecoShadow;
  env*=1.-.36*ecoShadow;
  water+=vec3(.90,.96,.88)*ecoGlint*(1.-night*.962);
`;
export function attachRipples({wakes=[],schools=[],events=[]}={}){
 const mats=D.waterMats||[];
 const points=()=>Array.from({length:4},()=>new T.Vector4());
 const sheets=[],shells=new Set([...wakes,...schools,...events].map(o=>o.waterKey));
 const incl=(e,key)=>e.waterKey===key;
 // No renderer or scene mutation while drawing. Save the renderer for the next
 // frame's small orthographic fish pass as soon as water is first drawn.
 let renderer;
 const travel=new WeakMap();
 const visible=new T.Frustum(),vp=new T.Matrix4(),bounds=new T.Sphere();
 const riverDye=new T.Color().setRGB(1.44,1.04,.90);
 for(const {k,material,surface} of mats){
   // Both ends of the river consist of several contiguous map polygons.
   // Give every span the same albedo, including the ones without animals.
   const dasha=k.type==='river'&&['916169200','916377055','916377056'].includes(k.k);
   if(dasha)material.uniforms.baseColor.value.multiply(riverDye);
   if(!shells.has(k.k)||k.type==='pool')continue;
   const u=material.uniforms;
   const shader=material.fragmentShader;
   const clip='vec3 N=normalize(vec3(q.x,1.,q.y));',shade='vec3 rgb=mix(water,env,f)';
   if(!shader.includes(clip)||!shader.includes(shade))continue;
   const record={k,material,vessel:points(),stride:points(),rings:points(),lens:new T.Vector4(0,0,1,0),
     wakes:wakes.filter(x=>incl(x,k.k)),schools:schools.filter(x=>incl(x,k.k))};
   // This pass runs only for the campus lakes/river already hosting wildlife.
   const pigment=dasha?[1,1,1]:k.k==='642817497'?[2.34,1.09,.58]:[1.49,1.06,.79];
   Object.assign(u,{ecoVessel:{value:record.vessel},ecoTravel:{value:record.stride},ecoDrop:{value:record.rings},
    ecoBoatCount:{value:0},ecoDropCount:{value:0},ecoImage:{value:null},ecoLens:{value:record.lens},
    ecoPigment:{value:new T.Vector3(...pigment)}});
   material.fragmentShader=uniformsGLSL+shader.replace(clip,wakeGLSL+clip).replace(shade,fishGLSL+shade);
   material.needsUpdate=true;
   if(record.schools.length){
     let prev=surface.onBeforeRender;
     surface.onBeforeRender=function(r,...args){
       renderer=r;
       this.onBeforeRender=prev;
       return prev?.call(this,r,...args);
     };
   }
   sheets.push(record);
 }
 function update(dt,t,camera,night){
   let p=camera.position;
   visible.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
   let nearest=null,dist=42;
   for(let s of sheets){
     const u=s.material.uniforms,y=s.k.y;
     s.lens.w=0;
     let n=0,m=0;
     for(let w of s.wakes){
       let d=Math.hypot(w.x-p.x,y-p.y,w.z-p.z);
       if(d>59||n>=4||!Number.isFinite(d))continue;
       let mag=Math.hypot(w.dx,w.dz);
       if(mag<.5||!(w.scale>0)) continue;
       const speed=clamp(w.speed/.78,0,1.32),last=travel.get(w)||{s:speed,phase:0};
       last.s+=(speed-last.s)*(1-Math.exp(-2.78*dt));
       last.phase+=dt*(2.3+5.7*speed);
       travel.set(w,last);
       s.vessel[n].set(w.x,w.z,w.dx/mag,w.dz/mag);
       s.stride[n].set(last.s,w.scale,last.phase,w.coverage??1);
       n++;
     }
     for(let e of events){
       if(m>=4||e.waterKey!==s.k.k||!e.power||e.start>t||t-e.start>2.22)continue;
       if((p.x-e.x)**2+(p.z-e.z)**2>56*56)continue;
       s.rings[m++].set(e.x,e.z,e.start,e.power);
     }
     u.ecoBoatCount.value=n;u.ecoDropCount.value=m;
     if(!renderer||p.y<y+.016||night>.987)continue;
     for(let school of s.schools){
       let d=Math.hypot(school.x-p.x,school.z-p.z,y-p.y);
       if(d>=dist||!school.visible)continue;
       bounds.center.set(school.x,y,school.z);bounds.radius=.557*school.span;
       if(!visible.intersectsSphere(bounds))continue;
       nearest={sheet:s,school};dist=d
     }
   }
   if(nearest){
     let {sheet,school}=nearest;
     const tex=school.capture(renderer,dt,t,dist,p);
     if(tex){
       sheet.material.uniforms.ecoImage.value=tex;
       sheet.lens.set(school.x,school.z,1/school.span,clamp((42-dist)/17,0,1)*clamp((.986-night)*5,0,1))
     }
   }
 }
 return {sheets,update}
}

