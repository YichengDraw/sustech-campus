// Flux through a seven-leaf iris. The aperture image is integrated on the
// resolved HDR buffer, so even a narrow gap in the canopy can light the lens.
// Use the measured disc and not the nominal direction alone. Drifts behind
// buildings and inside the covered pool become dark at the point of occlusion.
import {T,signal as U} from './base.js'
const irradiance=`
uniform sampler2D imageLinear;
uniform vec2 frustum,shift;
uniform vec3 solar;
void main(){
 vec3 total=vec3(0.);
 float aperture=0.;
 vec2 lens=(solar.xy-.5+.5*shift)*frustum*2.;
 float path=sqrt(1.+dot(lens,lens));
 // Project a solar disc of angular radius 16' through the gnomonic lens.
 mat2 J=mat2(1.,0.,0.,1.)+mat2(lens*lens.x,lens*lens.y)/(1.+path);
 for(int i=0;i<48;i++){
    float t=float(i)+.5;
    vec2 q=vec2(cos(t*2.39996323),sin(t*2.39996323))*sqrt(t/48.);
    vec2 uv=solar.xy+.002327*path*(J*q)/frustum;
    if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;
    vec3 a=textureLod(imageLinear,uv,0.).rgb;
    float v=dot(a,vec3(.2126,.7152,.0722));
    float w=smoothstep(2.65,11.,v);
    aperture+=w;
    total+=min(a,vec3(170.))*w;
 }
 gl_FragColor=vec4(total/48.,aperture/48.);
}`
export function aperture({pass,screen,u,sun}){
 const texture=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 texture.texture.name='光圈 · 可见日轮';
 const source={value:null},energy={value:1};
 const sample=pass(irradiance,{imageLinear:source,solar:{value:sun},frustum:u.frustum,shift:u.principalShift});
 return {uniforms:{irisTexture:{value:texture.texture},irisGain:energy},energy,texture,
  update(main){
   if(sun.z<.02||U.cloud.value>.929||U.night.value>.89||u.quality.value<1.5||energy.value<.001)return;
   source.value=main.texture;
   screen(sample,texture)
  }}
}
export const diffract=`
uniform sampler2D irisTexture;
uniform float irisGain;
vec3 lensTransmission(vec2 uv){
 if(sunUV.z<.02||cloud>.929||night>.89||quality<1.5||irisGain<.001)return vec3(0.);
 vec4 sunT=texelFetch(irisTexture,ivec2(0),0);
 if(sunT.a<.001)return vec3(0.);
 vec2 lens=(sunUV.xy-.5+.5*principalShift)*2.*frustum;
 vec2 q=(uv-sunUV.xy)*2.*frustum;
 vec2 offs=q+lens;
 float w=sqrt(1.+dot(lens,lens));
 vec2 angular=(q-lens*dot(lens,q)/(w*(1.+w)))/w;
 float d=max(.00012,length(angular));
 vec3 e=min(vec3(1.52),sunT.rgb*.018)*vec3(1.,.993,.957)*irisGain;
 float grazing=1./(1.+.44*dot(lens,lens));
 // Forward scatter in the polished glass and the shoulder of the central
 // diffraction lobe overlap the sun. The shoulder is wider in red light.
 vec3 x=d/vec3(.0139,.013,.0122);
 vec3 soft=vec3(.677)/(1.+x*x)+.056*exp(-8.2*d)+vec3(.012,.011,.009)*exp(-2.2*d);
 if(d<.328){
  // Fourteen opposed spikes from the seven aperture edges. A finite solar
  // disc suppresses narrow fringes that a point source would produce.
  float spoke=atan(angular.y,angular.x)+.232769;
  float offset=sin(mod(spoke+.22439947,.44879895)-.22439947)*d;
  float spread=.00193+d*.0117;
  float beam=exp(-.939*offset*offset/(spread*spread));
  float fade=exp(-23.*d)/(1.+42.*d);
  soft+=beam*fade*vec3(.636,.577,.497)*(1.-smoothstep(.19,.32,d));
 }
 // A residual multi-coated double reflection, defocused, on the axis.
 vec2 ec=offs+.426*lens;
 vec3 z=vec3(length(ec+.004*lens),length(ec),length(ec-.004*lens));
 soft+=vec3(.0018,.0038,.0032)*(1.-smoothstep(vec3(.056),vec3(.075),z));
 return soft*e*grazing*sunUV.z*(1.-smoothstep(.71,.93,cloud))*(1.-smoothstep(.37,.88,night));
}`;
