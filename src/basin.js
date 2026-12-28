import {causticState,readFocus} from './caustic.js';
import {T,D,V,signal as U,standard} from './base.js';

// First order ray-density estimate: refracted rays projected onto a plane
// have Jacobian I + s H(eta), where H is the free-surface Hessian. Keep a
// finite solar footprint at the folds. The short waves are in metres.
export const focusedLight=`
vec3 crestH(vec2 x,vec2 k,float time,float a){
 float kk=length(k);
 float t=dot(x,k)+time*sqrt(9.81*kk+.0000724*kk*kk*kk);
 return -a*cos(t)*vec3(k.x*k.x,k.x*k.y,k.y*k.y);
}
float rayDensity(vec2 x,float h,vec3 sun,float t){
 vec3 r=refract(-sun,vec3(0.,1.,0.),.7502);
 x+=h*r.xz/min(r.y,-.22);
 vec2 w=x+.113*vec2(cos(x.y*2.82+t*1.85),sin(x.x*2.36-t*2.54));
 vec3 b=crestH(x,vec2(6.7,3.35),t,.0068);
 b+=crestH(x,vec2(-3.31,8.7),t,.00486);
 b+=crestH(x,vec2(-8.42,-6.16),t,.00293);
 b+=crestH(w,vec2(-5.6,-13.2),t,.00289);
 b+=crestH(w,vec2(14.6,-4.21),t,.00205);
 b+=crestH(w,vec2(8.4,16.6),t,.00155);
 b+=crestH(w,vec2(26.6,-2.35),t,.00071);
 b*=min(h,1.9)*(.25+.12*dot(r.xz,r.xz));
 float spread=(1.+b.x)*(1.+b.z)-b.y*b.y;
 float v=inversesqrt(.038+spread*spread);
 float l=length(fwidth(x));
 return (min(v,3.43)-1.076)*(1.-smoothstep(.012,.078,l));
}
`;
const ceramic=`
uniform float diveTime,overcast,lateNight;
uniform vec3 hotSun;
varying vec3 poolP;
`+readFocus+focusedLight+`
// Sky entering through the surface and scattered off the blue ceramic
// returns a diffuse component. The edge is shaded by the coping and the
// return path will be attenuated once in the camera's water volume.
vec3 returnedSky(vec3 p){
 float h=clamp(34.64-p.y,.0,1.55);
 vec2 d=halfBasin-abs(poolSpace(p.xz));
 float access=.468+.531*smoothstep(.0,.71,min(d.x,d.y)+.31*h);
 float daylight=(1.-lateNight)*(.877+.211*max(.0,hotSun.y))*(1.-.388*overcast);
 return vec3(.03996,.10508,.13024)*daylight*access*smoothstep(.013,.477,h);
}
vec3 enamel(vec3 p){
 vec2 uv=poolSpace(p.xz);
 float depth=clamp(34.64-p.y,0.,1.55);
 float floorZone=1.-step(33.101,p.y);
 bool endFace=abs(uv.x)>25.21;
 vec2 px=fwidth(mix(vec2(endFace?uv.y:uv.x,depth),uv,floorZone));
 vec3 finish=poolGlaze(uv,depth,floorZone,endFace,px);
 vec3 sun=refract(-hotSun,vec3(0.,1.,0.),.75019);
 float path=depth/max(.3,-sun.y);
 vec2 entry=uv-poolAxes*sun.xz*path;
 float source=ropeIrradiance(entry,depth,max(px.x,px.y));
 float direct=(1.-lateNight)*(1.-.91*overcast)*smoothstep(-.023,.47,hotSun.y);
 float flux=floorZone>.5&&basinValid>.5?solarFocus(uv):1.+.75*rayDensity(p.xz,depth,hotSun,diveTime);
 if(floorZone<.5&&basinWalls>.5){
  float transmission=onWall(uv,endFace,-depth,hotSun)*5.55556;
  source=mix(1.,source,.29);
  flux=.19+.917*transmission;
 }
 // Incident path through water. The return path is accumulated once in
 // the eye pass, including the section traversed inside the Snell window.
 finish*=exp(-vec3(.652,.242,.096)*path);
 return finish*max(.142,1.+.803*direct*(source*flux-1.));
}
`;
export function poolCeramic(k){
 if(k?.k!=='533170987')return standard('smallPoolEnamel',0x679cbb,.39,.025,{side:T.DoubleSide});
 const mat=standard('poolEnamel',0xffffff,.48,.023,{side:T.DoubleSide});
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,causticState,{diveTime:U.time,overcast:U.cloud,lateNight:U.night,hotSun:U.sun});
  s.vertexShader='varying vec3 poolP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n poolP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=ceramic+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=enamel(poolP);')
    .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*(poolFlood(poolSpace(poolP.xz),34.64-poolP.y,lateNight)+returnedSky(poolP));\n#include <opaque_fragment>');
 };
 return mat
}

