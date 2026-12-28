// A coated vision panel in a deep arcade. The shared oblique camera is used
// only from the public side of the glass. Back faces and open door leaves
// retain the original room probe and the through-view.
import {T,signal as U} from '../src/base.js';
import {planar,polishedWall} from '../src/lacquer.js';

const prelude=`
uniform mat4 arcadeClip;
uniform vec4 arcadeMirror,arcadeFace,arcadeSize,arcadeCoat;
uniform float arcadeNight,arcadePx;
uniform highp sampler2D arcadeMap;
`;
const layer=`
 {
  vec3 fp=cameraPosition-vViewPosition*mat3(viewMatrix);
  vec3 fn=inverseTransformDirection(normal,viewMatrix);
  vec2 tangent=vec2(arcadeFace.w,-arcadeFace.z);
  vec2 rel=fp.xz-arcadeFace.xy;
  float faceDepth=dot(rel,arcadeFace.zw);
  float offset=dot(rel,tangent);
  float cameraSide=dot(cameraPosition.xz-arcadeFace.xy,arcadeFace.zw);
  float altitude=fp.y-arcadeSize.x;
  float inside=smoothstep(.012,.219,cameraSide);
  if(abs(offset)<arcadeSize.z+.146&&abs(faceDepth)<.109&&altitude>-.021&&altitude<arcadeSize.y+.052&&inside>.001&&abs(dot(fn.xz,arcadeFace.zw))>.966){
    vec3 look=normalize(cameraPosition-fp);
    float mu=clamp(dot(look.xz,arcadeFace.zw),.0,1.);
    float f=pow(1.-mu,5.);
    vec2 metre=vec2(offset,altitude);
    vec4 p=arcadeClip*vec4(fp,1.);
    vec2 st=p.xy/max(.0001,p.w)*.5+.5;
    vec2 crop=smoothstep(vec2(.005),vec2(.041),min(st,1.-st));
    float usable=step(.978,dot(arcadeMirror.xz,arcadeFace.zw))*step(.01,p.w)*step(abs(dot(arcadeMirror,vec4(fp,1.))),.131);
    usable*=crop.x*crop.y*(1.-smoothstep(arcadeSize.w*.748,arcadeSize.w,cameraSide));
    // Sealed units deviate slightly from a perfect plane under wind pressure.
    // Average displacement approximately .6 px on the 1280-wide return.
    vec2 cycle=vec2(metre.x*5.47,metre.y*2.62);
    vec2 bow=vec2(sin(cycle.x+.28*sin(cycle.y)),cos(cycle.y+.094*cycle.x));
    vec2 ref=st+.00046*bow;
    vec3 env=reflectedLight.indirectSpecular*.535+vec3(.0042,.0082,.0111)*(1.-arcadeNight);
    if(usable>.00001){
     float lod=clamp(log2(max(1.,arcadePx)*(.00087+.000296*mu)),.117,1.084);
     vec3 image=textureLod(arcadeMap,clamp(ref,vec2(.001),vec2(.999)),lod).rgb;
     env=mix(env,image,usable);
    }
    float through=mix(arcadeCoat.x,arcadeCoat.y,arcadeNight)*(1.-f*.938);
    float R=mix(arcadeCoat.z,.834,f);
    float base=1.-smoothstep(.073,.782,altitude);
    float grit=.0048*base*(.468+.305*sin(metre.x*91.)+.173*cos(23.*altitude-metre.x*146.));
    vec3 coat=env*vec3(.819,1.015,.995)*R+vec3(.53,.819,.91)*(.00255+grit);
    coat+=min(vec3(.234),reflectedLight.directSpecular)*.113;
    float a=1.-through;
    outgoingLight=mix(outgoingLight,coat/max(.024,a),inside*arcadeCoat.w);
    diffuseColor.a=mix(diffuseColor.a,a,inside);
  }
 }
`;
export function arcadeGlass(materials,a,b,base,top,{reach=15,day=.113,night=.673,power=.149,coating=1}={}){
 const vx=b[0]-a[0],vz=b[1]-a[1],L=Math.hypot(vx,vz);
 const uniforms={
   arcadeClip:planar.view,arcadeMirror:planar.wall,arcadeMap:planar.tex,arcadeNight:U.night,arcadePx:planar.diam,
   arcadeFace:{value:new T.Vector4((a[0]+b[0])*.5,(a[1]+b[1])*.5,-vz/L,vx/L)},
   arcadeSize:{value:new T.Vector4(base,top-base,L*.5,reach)},arcadeCoat:{value:new T.Vector4(day,night,power,coating)}
 };
 for(const m of new Set(materials)){
  if(!m?.isMeshStandardMaterial||!m.transparent)continue;
  const old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
    old.call(this,s,r);
    Object.assign(s.uniforms,uniforms);
    s.fragmentShader=prelude+s.fragmentShader.replace('#include <opaque_fragment>',layer+'\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>key+'-coated-front1';
 }
 return polishedWall(a,b,base,top,reach)
}
