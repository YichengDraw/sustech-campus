import {T,D,V,smooth,signal as U} from './base.js';
import {waterAt} from './terrain.js';
import {causticState} from './caustic.js';
import {prism} from '../hydro/volume.js';

// Distance is the path in the water, including the ray up to a refracting
// interface. A first-order single scattering integral has the closed form
// below for a locally homogeneous medium. Residual shafts are sampled along
// the path, not projected onto the screen.
export const diveShader=`
uniform vec3 beamExtinction,scatterColor;
uniform float diveDepth,clockDive,poolWater,airFilm;
uniform vec4 portWater;
${prism}
vec3 liquid(vec3 src,vec3 p){
 float dist=length(p);
 vec3 v=p/max(.0001,dist);
 float path=min(dist,v.y>.002?(max(.01,diveDepth)+.008)/v.y:70.);
 vec3 absorb=exp(-path*beamExtinction);
 vec3 axis=refract(-airSun,vec3(0.,1.,0.),.75019);
 float direct=(1.-night)*(1.-cloud*.92)*max(0.,airSun.y);
 float cosA=dot(v,-axis);
 float g=.64;
 float phase=(1.-g*g)/pow(max(.01,1.+g*g-2.*g*cosA),1.5);
 float horizon=smoothstep(-.855,.78,v.y);
 float loss=max(.0,diveDepth-.44*v.y*path);
 vec3 ambient=scatterColor*(.071+.929*(1.-night))*(.76+.26*horizon);
 ambient*=exp(-loss*beamExtinction*.34);
 if(poolWater>.5){
   float basinSky=.17316*(1.-night)*(1.-.653*cloud);
   vec3 base=ambient*vec3(.861,1.09,.963)*(.435+.413*cloud+.057*night+.117*(1.-direct)+basinSky);
   vec3 shafts=vec3(0.);
   if(direct>.0015&&path>.007){
    shafts=poolRays(v,axis,path,min(phase,9.),direct,noise(gl_FragCoord.xy));
   }
   if(night>.014){
    vec2 hit=poolSpace(airEye.xz+v.xz*(path*.38));
    base+=poolFlood(hit,max(.0,diveDepth),night)*vec3(.046,.156,.243);
   }
   return src*absorb+base*(1.-absorb)+shafts;
 }
 float limit=min(3.3,path);
 float f=noise(gl_FragCoord.xy),b=0.,small=0.;
 for(int i=0;i<5;i++){
   float t=(float(i)+f)*.2*limit;
   vec3 a=airEye+v*t;
   float height=max(0.,diveDepth-v.y*t);
   vec2 h=a.xz+height*axis.xz/min(axis.y,-.01);
   vec2 waves=texture(metCloud,vec3(h*.053,clockDive*.026)).rg;
   float sheet=smoothstep(.36,.88,waves.x*.64+waves.y*.64);
   b+=sheet*exp(-.36*t*beamExtinction.g-.42*height);
   vec2 fleck=texture(metCloud,a*.255+vec3(.0037,-.007,.009)*clockDive).rg;
   small+=smoothstep(.747,.91,fleck.r*.79+.34*fleck.g)*exp(-.7*t);
 }
 ambient*=1.+.48*direct*(b*.2-.25);
 ambient+=vec3(.060,.124,.128)*direct*phase*b*.037;
 vec3 lit=src*absorb+ambient*(1.-absorb);
 lit+=direct*vec3(.062,.11,.135)*small*.047;
 return lit;
}
// Near the waterline the camera cut plane is treated as a flat protective
// port. Distances below are metres at that plane, not fixed screen offsets.
vec3 portNormal(){
 return normalize(vec3(portWater.x,1.,portWater.y));
}
float portHead(vec2 uv){
 vec3 p=airBasis*at(uv,nf.x);
 vec3 n=portNormal();
 return portWater.z*n.y-dot(p,n);
}
vec2 wetGradient(){
 vec3 n=portNormal();
 return -2.*nf.x*frustum*vec2(dot(airBasis[0],n),dot(airBasis[1],n));
}
vec2 filmOffset(vec2 uv){
 float d=portHead(uv);
 if(abs(d)>.0118)return vec2(0.);
 vec2 slope=wetGradient();
 float k=dot(slope,slope);if(k<.00014)return vec2(0.);
 // Local capillary excursions are below 2.5 mm. They travel across
 // the viewport with the short waves on the front of the housing.
 vec3 pupil=airBasis*at(uv,nf.x);
 float x=dot(pupil.xz,normalize(airBasis[0].xz+vec2(1.e-6,0.)));
 float t=clockDive;
 float gloss=.00094*sin(44.7*x+3.83*t)+.00077*cos(119.6*x-5.20*t)+.00038*sin(234.1*x+9.03*t);
 gloss+=.00013*sin(423.4*x-15.324*t);
 float draw=.00112*exp(-abs(d)/.0047);
 float h=(gloss+draw)*(1.-smoothstep(.0031,.0118,abs(d)));
 h-=.468*d*exp(-abs(d)*331.);
 // The thin water film on the pool camera housing displaces
 // transmitted rays less than the free surface itself.
 return slope*(h/k)*mix(1.,.275,poolWater);
}
vec3 meniscus(vec2 st,vec3 lit){
 float h=portHead(st);
 if(abs(h)>.00386)return lit;
 vec2 g=wetGradient();
 float len=dot(g,g);
 if(len<.00008)return lit;
 vec2 dh=g/len;
 vec2 du=vec2(-dh.y,dh.x)*vec2(frustum.y/frustum.x,frustum.x/frustum.y);
 // Rays in the meniscus still move with their image point. Sampling a
 // single fixed-height strip stretches the sky into straight streaks.
 vec2 top=st-dh*(.00213+.623*h),bottom=st+dh*(.00222-.582*h);
 vec2 ax=.00083*du+.00031*dh;
 vec3 rimAir=texture2D(screenTex,clamp(top,.0006,.9994)).rgb*.46;
 rimAir+=.27*(texture2D(screenTex,clamp(top+ax,.0006,.9994)).rgb+
              texture2D(screenTex,clamp(top-ax,.0006,.9994)).rgb);
 vec3 rimWater=texture2D(screenTex,clamp(bottom,.0006,.9994)).rgb;
 float cover=1.-smoothstep(.00009,.00383,abs(h));
 float pencil=1.-smoothstep(.0,.00052,abs(h+.00039));
 float roll=smoothstep(-.00103,.00118,h);
 vec3 mouth=mix(rimAir,rimWater*vec3(.498,.692,.841),roll);
 vec3 stripe=min(vec3(2.64),rimAir+rimWater*.23);
 return mix(lit,mouth,.546*cover)+pencil*.264*stripe;
}
vec2 surfaceFilm(vec2 uv){
 if(portWater.w>.5&&abs(portWater.z)<.23){
  uv=clamp(uv+filmOffset(uv),.00013,.99987);
  if(airFilm<.003)return uv;
 }
 vec2 xy=vec2(uv.x*px.y/px.x,uv.y)*8.45;
 vec2 q=floor(xy),m=fract(xy)-.5;
 vec2 seed=fract(sin(vec2(dot(q,vec2(11.93,91.47)),dot(q,vec2(51.,13.82))))*1642.733);
 float r=.029+seed.y*.137;
 vec2 p=m-.504*(seed-.5);
 float d=length(p)/r;
 float a=(1.-smoothstep(.48,1.,d))*smoothstep(.634,.843,seed.x)*airFilm;
 return clamp(uv+a*p*vec2(.055,.089),.001,.999);
}
`;
const value=value=>({value});
export function submerged(){
 const u={...causticState,poolShadowOn:value(0),poolShadowMap:value(null),poolShadowVP:value(new T.Matrix4()),portWater:value(new T.Vector4(0,0,-9,0)),beamExtinction:value(V()),scatterColor:value(V()),diveDepth:value(-8),poolWater:value(0),airFilm:value(0),clockDive:U.time};
 let surfacing=-45,was=false,old=V(0,-50,0);
 return {u,read(camera){
  const p=camera.position;
  const k=waterAt(p.x,p.z,false);
  const near=k&&p.y<k.y+.48&&p.y>k.y-k.depth-.024;
  const port=D.waterFrame?.portWater?.value;
  const y=near?(port?.w?port.z+p.y:(D.hydro?.sample(p.x,p.z,k,U.time.value)?.y??k.y)):-1e5;
  const wet=y>p.y;
  const jump=old.distanceToSquared(p)>2.7**2;
  if(jump)surfacing=-45;
  if(!jump&&was&&!wet)surfacing=U.time.value;
  old.copy(p);was=wet;
  u.airFilm.value=wet?0:(1-smooth(.13,2.28,U.time.value-surfacing))*smooth(.016,.09,p.y-y);
  D.submerged=wet;
  u.diveDepth.value=wet?y-p.y:(near?0:-8);
  if(port){
   u.portWater.value.copy(port);
   if(port.w>.5&&Math.abs(port.z)<.23)u.airFilm.value=Math.max(.002,u.airFilm.value)
  }
  if(!wet&&!(near&&y>p.y-.23))return;
  const media=D.hydro?.medium(k),pool=k.type==='pool';
  u.poolWater.value=pool?1:0;
  const shadow=pool?D.waterMats[0]?.material.uniforms:null;
  u.poolShadowOn.value=shadow?.surfaceLight.value?1:0;
  if(u.poolShadowOn.value){
   u.poolShadowMap.value=shadow.surfaceLight.value;
   u.poolShadowVP.value=shadow.surfaceSun.value
  }
  u.beamExtinction.value.fromArray(media?.sigma||[2.52,1.79,2.05]).multiplyScalar(pool?.283:.584);
  u.scatterColor.value.fromArray(media?.deep||[.04,.09,.08]).multiplyScalar(pool?1.97:1.24)
 }}
}

