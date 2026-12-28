import {underwaterSteps} from './substeel.js';
// Insert the new optics before the existing wildlife and bridge passes.
// Keep the same hook positions for fish depth, feather wakes and pier shadows.
export const vertex=`
uniform float clockTime,datum;
uniform mat4 reflectionView;
varying vec3 vWorld;
varying float basinVault;
varying vec4 reflCoord;
void main(){
 vec2 X=position.xz;
 vWorld=position;
 basinVault=1.;
 if(flatWater<.5&&courtTex.w>0.)basinVault=mix(1.,borrowedSky(position,vec3(0.,1.,0.)),courtyardStrength);
 float dis=distance(position,cameraPosition);
 if(dis<142.){
  vec4 w=hydroCurrent(X,datum,clockTime);
  vec3 f=hydroFetch(X);
  vec3 gain=seaExposure(f,w.w);
  float wave=seaState(X,w.xy,clockTime,gain,max(.001,dis*.00096)).r;
  float near=impactAt(X,datum,clockTime).x;
  vWorld.y+=(near+wave)*(1.-smoothstep(72.,142.,dis));
 }
 reflCoord=reflectionView*vec4(vWorld,1.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(vWorld,1.);
}
`;
const header=`
varying float basinVault;
uniform sampler2D coastColor,coastDepth;
uniform highp sampler2DShadow surfaceLight;
uniform mat4 surfaceSun,reflectionInvView;
uniform highp sampler2D reflectionDepth;
uniform vec2 reflectionTexel;
uniform vec2 coastNearFar,coastTexel,lens,coastShift;
uniform vec3 aquaDeep,aquaSigma;
uniform vec4 portWater;
uniform vec2 rimOrigin;
uniform vec4 rimNodes[32];
vec2 nodeAtRim(int k){
 vec4 q=rimNodes[k/2];
 return (k%2==0)?q.xy:q.zw;
}
vec2 capillaryContact(vec2 x,float waterline,float footprint){
 if(footprint>.037)return vec2(0.);
 vec2 uv=poolSpace(x);
 float lane=clamp(floor(uv.y*.4)+4.,0.,7.);
 float side=uv.y-(lane-3.5)*2.5;
 if(abs(side)>.597)return vec2(0.);
 float k=(uv.x+halfBasin.x)*(109./50.742822)-rimOrigin.x;
 float row=lane-rimOrigin.y;
 if(k<0.||k>14.999||row<0.||row>3.)return vec2(0.);
 int ix=int(row)*16+int(floor(k));
 vec2 state=mix(nodeAtRim(ix),nodeAtRim(ix+1),fract(k));
 float dY=waterline-34.658-state.x;
 float dZ=side-state.y;
 float radius=sqrt(max(0.,.004715-dY*dY));
 float gap=abs(dZ)-radius;
 if(gap>.097||gap<-.023)return vec2(0.);
 float a=abs(fract((uv.x+halfBasin.x)*(217./50.742822))-.5);
 float b=exp(-abs(gap)*266.);
 float seam=1.-smoothstep(.403,.489,a);
 float film=b*seam*(1.-smoothstep(.0021,.011,footprint));
 float swell=sin(gap*103.-clockTime*15.73+uv.x*3.67)*exp(-abs(gap)*33.);
 float lift=.116*film+.0092*swell;
 lift*=smoothstep(.001,.043,radius)*(1.-smoothstep(.019,.036,footprint));
 lift*=1.-smoothstep(5.8,7.44,abs(k-7.5));
 return vec2(.863063,.505096)*sign(dZ)*lift;
}
uniform mat4 reflectionView;
uniform float coastActive,datum,bedDepth,wetFlux,overcast,lightFlash,hydroQ,courtyardPool;
float hsat(float x){return clamp(x,0.,1.);}
vec3 hsh(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 a+=dot(a,a.yxz+33.33);return fract((a.xxy+a.yzz)*a.zyx);
}
float rippleNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hsh(i).x,hsh(i+vec2(1.,0.)).x,f.x),
  mix(hsh(i+vec2(0.,1.)).x,hsh(i+vec2(1.,1.)).x,f.x),f.y);
}
float dryLight(vec3 P){
 vec3 p=(surfaceSun*vec4(P,1.)).xyz;
 float fade=1.-smoothstep(.445,.499,max(abs(p.x-.5),abs(p.y-.5)));
 if(fade<=.0)return 1.;
 vec2 r=1.21/vec2(textureSize(surfaceLight,0));
 float z=p.z-.000089;
 float t=texture(surfaceLight,vec3(p.xy+vec2(r.x,r.y*.311),z));
 t+=texture(surfaceLight,vec3(p.xy+vec2(-r.y*.311,r.x),z));
 t+=texture(surfaceLight,vec3(p.xy-vec2(r.x,r.y*.311),z));
 t+=texture(surfaceLight,vec3(p.xy-vec2(-r.y*.311,r.x),z));
 return mix(1.,t*.25,fade);
}
// Two offset integration windows overlap smoothly at phase wrap, so that
// streaks advect without visibly restarting as the flow texture cycles.
vec2 driftFoam(vec2 x,vec2 q){
 return vec2(rippleNoise(x*5.3),rippleNoise(x*18.59+q*.14));
}
vec2 stirred(vec2 x,vec2 v,vec2 q,float t){
 float a=fract(t*.845)-.5,b=fract(a+1.)-.5;
 return mix(driftFoam(x-v*1.183*a,q),driftFoam(x-v*1.183*b,q),smoothstep(0.,.5,abs(a)));
}
float depthAt(vec2 uv){
 return coastNearFar.x/(1.-texture2D(coastDepth,uv).r*(1.-coastNearFar.x/coastNearFar.y));
}
float rim(vec2 uv){
 vec2 f=min(uv,1.-uv);return smoothstep(.0,.035,min(f.x,f.y));
}
vec2 targetUv(vec3 v){return .5+.5*(lens*v.xy/max(.01,-v.z)-coastShift);}
float depthBelow(vec2 uv,float z,float y){
 vec3 dr=vec3((2.*uv-1.+coastShift)/lens,-1.)*mat3(viewMatrix);
 return y-cameraPosition.y-dr.y*z;
}
float interfaceF(float c,float eta){
 c=clamp(c,.0,1.);
 float v=1.-eta*eta*(1.-c*c);
 if(v<=0.)return 1.;
 float t=sqrt(v);
 vec2 p=vec2(eta*c,eta*t),q=vec2(t,c);
 vec2 fres=(p-q)/(p+q);
 return .5*dot(fres,fres);
}
// Trace refraction from the actual wave crest. Near cut stone the camera
// sees a vertical face before it sees the bed. A monotone bracket in
// eye depth handles both; reject points above the water rather than
// clamping their texture coordinates to an unrelated bank colour.
vec3 transmission(vec3 P,vec3 dir,vec3 sigma,vec3 deep,float lit,vec2 grad,out float shallow){
 float down=max(.33,-dir.y);
 float floorDrop=bedDepth+P.y-datum;
 float path=max(.03,floorDrop)/down;
 shallow=path*down;
 vec3 bottom=vec3(.104,.103,.071)*lit;
 if(coastActive>.5){
  vec2 src=gl_FragCoord.xy*coastTexel;
  vec3 orig=(viewMatrix*vec4(P,1.)).xyz;
  vec3 ray=mat3(viewMatrix)*dir;
  float opaque=depthAt(src);
  float depth0=depthBelow(src,opaque,P.y);
  float zErr=.001+.00000056*orig.z*orig.z;
  if(depth0>=-.025&&opaque+max(.004,zErr)>=-orig.z){
   float h=clamp(depth0,.003,floorDrop+.009);
   float t=h/down;
   float lo=0.,hi=path;
   vec2 useUv=src;
   float valid=0.,best=1e6,tHit=t;
   int count=hydroQ>1.5&&-orig.z<44.?5:2;
   for(int n=0;n<5;n++){
    if(n>=count)break;
    vec3 p=orig+ray*t;
    vec2 uv=targetUv(p);
    float fade=rim(uv);
    if(p.z>=-.01||fade<.0001)break;
    float z=depthAt(uv);
    float wet=depthBelow(uv,z,P.y);
    bool ok=wet>=-.009&&wet<floorDrop+.26;
    float dist=z+p.z;
    float err=abs(dist);
    float tol=zErr+.004+.0038*max(.0,-p.z);
    if(ok&&err<best){
     best=err;
     tHit=clamp(t+dist*.28,.001,path+.012);
     useUv=uv;
     valid=fade*(1.-smoothstep(tol,.072+tol*6.1,err))*smoothstep(-.009,.009,wet);
    }
    if(ok&&err<tol)break;
    if(dist>0.)lo=t;else hi=t;
    if(hi-lo<.002)break;
    float next=wet/down;
    if(n==0&&ok&&next>lo+.0002&&next<=hi+.001) t=clamp(next,lo,hi);
    else t=(lo+hi)*.5;
   }
   vec3 ground=texture2D(coastColor,src).rgb;
   vec3 bent=texture2D(coastColor,useUv).rgb;
   // Disocclusion leaves only the original depth sample. Its ray through
   // water can still approach the real face much earlier than a flat bed.
   bottom=mix(ground,bent,valid);
   path=mix(h/down,tHit,valid);
   shallow=path*down;
  }
 }
 vec3 tr=exp(-max(.001,path)*sigma);
 float stain=.86+.14*smoothstep(.0,.36,shallow);
 return deep*(1.-tr)+bottom*tr*stain;
}
vec3 waterSky(vec3 R){
 vec2 st=vec2((atan(R.z,R.x)-atan(sunDir.z,sunDir.x))*.15915494+.59961,.505+asin(clamp(R.y,-1.,1.))*.31830989);
 vec3 env=mix(texture2D(cloudMap,st).rgb*vec3(1.71,2.15,2.42),texture2D(skyB,st).rgb*vec3(1.1,.79,.56),skyMix);
 env=mix(env,haze*(1.24+max(.0,R.y)*.18),overcast*.87);
 return mix(min(env,vec3(3.7)),vec3(.014,.024,.057),night);
}
// The oblique near plane makes linear z formulas invalid in mirror space.
// Reconstruct the source point and reproject the ray bent by the actual wave.
float mirrorPath(vec2 uv,vec3 from,vec3 dir,float empty){
 float z=texture2D(reflectionDepth,uv).r;
 if(z>.999997)return empty;
 vec4 w=reflectionInvView*vec4(uv*2.-1.,2.*z-1.,1.);
 if(abs(w.w)<.00001)return empty;
 vec3 delta=w.xyz/w.w-from;
 return max(.0,dot(delta,dir));
}
vec2 mirrorUV(vec3 R,float distance){
 vec4 b=reflCoord+reflectionView*vec4(R*distance,0.);
 return .5+.5*b.xy/max(.001,b.w);
}
vec3 mirrorLight(vec3 P,vec3 R,vec2 q,float dis,vec3 reach,float footprint){
 vec3 sky=waterSky(R);
 sky*=.116+.884*basinVault;
 if(useReflection<.01||reflCoord.w<=.0)return sky;
 vec2 flatUV=.5+.5*reflCoord.xy/reflCoord.w;
 vec2 limit=reflectionTexel*1.63;
 bool skimming=portWater.w>.5&&abs(portWater.z)<.23&&abs(portWater.z+cameraPosition.y-datum)<.28;
 if(skimming){
  float y=cameraPosition.y+portWater.z;
  vec4 onPlane=reflectionView*vec4(P.x,y,P.z,1.);
  flatUV=.5+.5*onPlane.xy/max(.0001,onPlane.w);
 }
 flatUV=clamp(flatUV,limit,1.-limit);
 float empty=min(126.,dis*1.84+22.);
 float hit=min(empty,mirrorPath(flatUV,P,R,empty));
 vec2 uv=mirrorUV(R,hit);
 if(hydroQ>1.5&&dis<66.&&rim(uv)>.5){
  float d2=mirrorPath(uv,P,R,empty);
  float trust=1.-smoothstep(.39,1.41,abs(d2-hit)/max(.91,hit));
  uv=mirrorUV(R,mix(hit,d2,trust));
 }
 // Do not let a missing mirror sample replace a dark bank with a sky strip.
 float resolvable=smoothstep(.0005,.012+min(.016,windSea.x*.0011),R.y);
 uv=mix(flatUV,uv,rim(uv)*resolvable);
 // Reflected radiance covers an ellipse. Rotate the major axis in the
 // vertical ray plane, then shorten the perpendicular axis at grazing
 // incidence. A wall touching the water remains sharp because its hit is
 // close, even where the sky behind it is broken into broad strokes.
 vec3 mirror;
 if(hydroQ>1.5){
  float swell=sqrt(clamp(windSea.x*.291,.032,2.17))*(.354+.646*reach.y);
  float rainSigma=.01321*sqrt(clamp(wetFlux*.041,0.,1.26));
  float subBand=smoothstep(.003,.123,footprint);
  float sigma=(.0012+.0126*subBand)*swell*(1.-.746*courtyardPool)+rainSigma;
  sigma*=mix(1.,.643,poolMode);
  vec2 tang=R.xz*inversesqrt(max(.00001,dot(R.xz,R.xz)));
  vec3 rayV=vec3(-R.y*tang.x,length(R.xz),-R.y*tang.y);
  vec3 rayH=vec3(-tang.y,0.,tang.x);
  vec2 c0=mirrorUV(R,hit);
  float shape=clamp(abs(R.y)+.042,.086,1.);
  vec2 blurV=mirrorUV(R+rayV*(2.*sigma),hit)-c0;
  vec2 blurH=mirrorUV(R+rayH*(2.*shape*sigma),hit)-c0;
  float extent=length(blurV/reflectionTexel);
  float minor=length(blurH/reflectionTexel);
  float tension=1.-smoothstep(.007,.026,sigma);
  float lod=max(.0,log2(max(.854,minor*.73+extent*.29))-.24*tension);
  lod=clamp(lod,.0,5.);
  vec2 stepV=blurV*(min(1.,57./max(extent,.1))*.791);
  // Separable five-point quadrature. At low roughness all samples
  // converge to the true planar hit rather than its diagonal neighbours.
  mirror=textureLod(reflectionT,uv,lod).rgb*.346;
  mirror+=(textureLod(reflectionT,uv+stepV,lod).rgb+textureLod(reflectionT,uv-stepV,lod).rgb)*.241;
  mirror+=(textureLod(reflectionT,uv+2.*stepV,lod+.24).rgb+textureLod(reflectionT,uv-2.*stepV,lod+.24).rgb)*.086;
 }else{
  mirror=textureLod(reflectionT,uv,0.).rgb;
 }
 if(skimming&&coastActive>.5&&R.y<.08){
  // At the horizon the oblique near plane can clip even an in-bounds
  // sample. Recover the neighbourhood from the opaque HDR target.
  vec3 hRay=vec3(R.x,max(.004,R.y),R.z);
  vec3 samplePoint=P+hRay*clamp(hit,.12,36.);
  vec2 direct=targetUv((viewMatrix*vec4(samplePoint,1.)).xyz);
  float confidence=1.-smoothstep(.1,.23,abs(portWater.z));
  float missing=smoothstep(.9997,.99999,texture2D(reflectionDepth,uv).r);
  float invalid=max(missing,1.-smoothstep(-.002,.011,R.y));
  if(rim(direct)>.0&&depthAt(direct)<100.)
   mirror=mix(mirror,texture2D(coastColor,direct).rgb,confidence*invalid*rim(direct)*(1.-smoothstep(.02,.08,R.y)));
 }
 vec3 reflected=mix(sky,mirror,useReflection*min(1.,mirrorStrength+.062));
 // The HDR sky also contains its own sun disc; compress only the extreme
 // tail, since the unresolved specular lobe is integrated separately.
 float power=dot(reflected,vec3(.2126,.7152,.0722));
 return reflected/(1.+.253*max(.0,power-1.43));
}
`;
const windField=`
  float time=clockTime;
  vec4 transport=hydroCurrent(x,datum,time);
  vec3 reach=hydroFetch(x);
  vec3 gain=seaExposure(reach,transport.w);
  vec2 dxWater=dFdx(x),dzWater=dFdy(x);
  float footprint=max(.0012,max(length(dxWater),length(dzWater))*.741);
  vec4 sea=seaState(x,transport.xy,time,gain,footprint);
  vec4 collision=impactSurface(x,datum,time);
  // When the long dimension of a slanted pixel dominates its footprint,
  // evaluate two shifted spectra across the long axis. This preserves some
  // across-lane detail instead of turning distant wind into flat glass.
  vec2 major=dot(dxWater,dxWater)>dot(dzWater,dzWater)?dxWater:dzWater;
  float minor=max(.0012,min(length(dxWater),length(dzWater)));
  float aniso=smoothstep(1.6,3.8,footprint/minor);
  if(hydroQ>1.5&&poolMode<.5&&aniso>.02&&footprint>.009&&footprint<2.35){
    vec2 mov=major*.267;
    float lod=max(minor*.834,footprint*.537);
    vec4 a=seaState(x+mov,transport.xy,time,gain,lod);
    vec4 b=seaState(x-mov,transport.xy,time,gain,lod);
    sea=mix(sea,(a+b)*.5,aniso*(1.-smoothstep(1.83,2.31,footprint)));
  }
  vec2 q=-(sea.yz*(1.-.53*courtyardPool)+collision.yz);
  if(poolMode>.5)q+=poolFacets(x,time,footprint,windSea.x)+capillaryContact(x,vWorld.y,footprint);
  if(transport.w>.003){
   q+=transport.w*(stirred(x,transport.xy,q,time)-.5)*.463;
  }
  vec3 beads=rainStrike(vWorld,time,footprint);
  q+=beads.xy;
  // A back-facing slope is masked by a closer crest at grazing incidence.
  if(e.y>.0){
   float back=-dot(q,e.xz);
   if(back>.5*e.y)q*=min(1.,(.62*e.y+.009)/(back+.0001));
  }
`;
const reflectAndTransmit=`
  vec3 N=normalize(vec3(q.x,1.,q.y));
  bool sameMedium=portWater.w>.5&&abs(portWater.z+cameraPosition.y-datum)<.29;
  bool submerged=sameMedium?portWater.z>.0:cameraPosition.y<datum;
  if(submerged)N=-N;
  vec3 R=reflect(-e,N);
  float cosT=clamp(dot(e,N),.001,1.);
  float eta=submerged?1.333:.75018755;
  float f=interfaceF(cosT,eta);
  vec3 bend=refract(-e,N,eta);
  float sunDot=clamp(dot(N,sunDir),0.,1.);
  float access=dryLight(vWorld);
  float sunlight=(1.-night)*(1.-overcast*.935)*access;
  float skyIrr=.525+.463*sqrt(max(.0,sunDir.y));
  // The diffuse source term follows the actual aperture above a shaded
  // bank or footbridge. Reflected objects retain their own scene lighting.
  float openSky=clamp(basinVault,0.,1.);
  skyIrr*=mix(.203+.797*openSky,1.,.52*night);
  float diffuse=(.067+.933*(1.-night))*(skyIrr*(1.-.272*overcast)+.205*sunDot*sunlight);
  float shoreShade=mix(.644,1.,smoothstep(.028,1.61,reach.z));
  diffuse*=mix(1.,.512+.488*access,(1.-overcast*.896)*(1.-night))*shoreShade;
  vec3 deep=aquaDeep*diffuse;
  vec3 sigma=aquaSigma;
  vec3 env;
  vec3 water;
  float depthWater=bedDepth;
  if(submerged){
   env=deep;
   // The post pass integrates eye to interface. Only accumulate the second,
   // reflected water path here, using the same medium as the dive camera.
   if(useReflection>.5&&reflCoord.w>.0001&&f>.001){
    vec2 edge=reflectionTexel*1.65;
    vec2 uv0=clamp(.5+.5*reflCoord.xy/reflCoord.w,edge,1.-edge);
    float hit=mirrorPath(uv0,vWorld,R,36.);
    vec2 uv1=mirrorUV(R,min(36.,hit));
    uv1=clamp(mix(uv0,uv1,rim(uv1)),edge,1.-edge);
    float d=min(60.,mirrorPath(uv1,vWorld,R,36.));
    vec3 trans=exp(-sigma*d*(poolMode>.5?.283:.584));
    vec3 hazeWater=deep*(poolMode>.5?1.97:1.24);
    env=mix(hazeWater,texture2D(reflectionT,uv1).rgb,trans);
   }
   water=dot(bend,bend)>.2?waterSky(bend):deep;
   if(coastActive>.5&&dot(bend,bend)>.2){
    // Reproject opaque points onto the air ray at their actual depth.
    // Keep waterSky for every clear-depth pixel, including off-screen rays.
    vec3 o=(viewMatrix*vec4(vWorld,1.)).xyz,r=mat3(viewMatrix)*bend;
    bool hit=false;
    for(int seed=0;seed<3&&!hit;seed++){
     vec3 probe=seed==0?o:(seed==1?o+r*(.12*dis):o+r*6.3);
     for(int it=0;it<4;it++){
      if(probe.z>=-.01)break;
      vec2 uv=targetUv(probe),edge=min(uv,1.-uv)/coastTexel;
      if(min(edge.x,edge.y)<.5)break;
      float z=depthAt(uv);
      if(z>coastNearFar.y*.92)break;
      vec3 delta=vec3((2.*uv-1.+coastShift)/lens,-1.)*z-o;
      float t=dot(delta,r);
      if(t<-.004||dot(delta,viewMatrix[1].xyz)<-.004)break;
      // Preserve distant opaque silhouettes if reprojection runs past an edge.
      if(seed==2&&it==0&&t>1.)
       water=mix(water,texture2D(coastColor,uv).rgb,smoothstep(.25,2.,min(edge.x,edge.y)));
      probe=o+r*max(t,0.);
      vec2 err=(targetUv(probe)-uv)/coastTexel;
      if(dot(err,err)<1.69){
       water=mix(water,texture2D(coastColor,uv).rgb,smoothstep(.25,2.,min(edge.x,edge.y)));
       hit=true;break;
      }
     }
    }
   }
  }else{
   env=mirrorLight(vWorld,R,q,dis,reach,footprint);
   if(poolMode<.5)water=transmission(vWorld,bend,sigma,deep,diffuse,q,depthWater);
   else water=deep;
  }
  // GGX microfacet response for the part of the slope spectrum smaller
  // than a pixel. The resolved normals carry their own sun glitter.
  vec3 halfSun=normalize(sunDir+e);
  float mu=clamp(dot(N,halfSun),.0,1.);
  // Combine the unresolved spectrum and the pixel footprint. The solar
  // half-angle is 0.266 degrees. Bridge shadows use the same caster pass.
  float shortBand=sqrt(clamp(windSea.x*(.319+.681*reach.y),.004,14.));
  float rough=.00698+.00438*shortBand+.026*smoothstep(.004,.081,footprint)+.043*transport.w;
  rough+=.00914*sqrt(clamp(wetFlux*.046,.0,2.21));
  vec2 nx=dFdx(q),nz=dFdy(q);
  float slopeVar=min(.00136,(dot(nx,nx)+dot(nz,nz))*.072);
  float a2=rough*rough+slopeVar+.0000054;
  float den=(mu*mu)*(a2-1.)+1.;
  float ggx=a2/(3.14159265*den*den+1.33e-10);
  float Fh=interfaceF(max(.0,dot(e,halfSun)),.75018755);
  float mask=e.y>0.?2./(1.+sqrt(1.+a2*(1.-cosT*cosT)/(cosT*cosT))):0.;
  float spec=ggx*Fh*.143*mask/max(.116,cosT);
  spec=spec/(1.+.0471*spec);
  spec*=access*pow(max(.0,1.-overcast*.98),1.24)*smoothstep(.0,.034,sunDot);
`;
const finish=`
  if(submerged)f=interfaceF(cosT,eta);
  float foam=max(transport.z,collision.w);
  float visibilityFoam=0.;
  if(foam>.007){
   float blip=dot(stirred(x,transport.xy,q,time),vec2(.60,.40));
   visibilityFoam=foam*smoothstep(.115,.658,blip+foam*.197);
  }
  vec3 rgb=mix(water,env,f)+vec3(1.,.874,.673)*spec*(1.-night);
  if(!submerged){
   rgb=mix(rgb,vec3(.808,.899,.877)*diffuse,visibilityFoam);
   rgb+=vec3(.231,.256,.248)*beads.z*diffuse;
   rgb+=vec3(.131,.16,.21)*lightFlash*(.3+.7*f);
  }
`;
export function optics(src,glsl,rain){
 const t=src.indexOf('float time=clockTime');
 const n=src.indexOf('vec3 N=normalize(vec3(q.x,1.,q.y));',t);
 const e=src.indexOf('float ecoShadow=',t);
 const p=src.indexOf('if(poolMode>.5)',n);
 const c=src.indexOf('vec3 rgb=mix(water,env,f)',p);
 const after=src.indexOf(';',c)+1;
 if(t<0||n<0||p<0||c<0||after<=0)throw Error('水面着色接口已更改，请同步光学与水体模块');
 const poolAndFish=src.slice(p,c)
  .replace('if(poolMode>.5)','if(poolMode>.5&&!submerged)')
   .replace('  water*=ecoPigment;','')
  .replace('vec3(3.13,2.35,2.08)*depth','aquaSigma*depth*(1./max(.646,-ray.y)+.741/max(.63,sqrt(.438+.562*sunDir.y*sunDir.y)))')
  .replace('dye*=1.+.155*pow','dye*=mix(.659,.941,access)*(1.+.175*pow')
  .replace('max(.0,.5*caustic),4.);','max(.0,.5*caustic),4.));')
  .replace('water*(1.-tint)*.70','water*(1.-tint)');
 const decl=src.indexOf('void main()');
 return '#define RESOLVED_WATER\n'+glsl+src.slice(0,decl)+header+underwaterSteps+rain+src.slice(decl,t)+windField+
   (e>=0?src.slice(e,n):'')+reflectAndTransmit+poolAndFish+finish+src.slice(after)
}
