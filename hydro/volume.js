// Estimate in-water shaft brightness from the two measured caustic patches.
// The opposite side of the same sloping facet is seen in the floor shader.
// For each sample, project back to the surface for occlusion by floating lines,
// walls and buildings. Project forward for the local ray density on the floor.
import {focusLookup} from '../src/caustic.js';
import {glaze} from './racing.js';
export const prism=glaze+focusLookup+`
uniform highp sampler2DShadow poolShadowMap;
uniform mat4 poolShadowVP;
uniform float poolShadowOn;
float entrySun(vec2 origin){
 if(poolShadowOn<.5)return 1.;
 vec3 coord=(poolShadowVP*vec4(origin.x,34.65,origin.y,1.)).xyz;
 float fade=1.-smoothstep(.449,.497,max(abs(coord.x-.5),abs(coord.y-.5)));
 if(fade<.002)return 1.;
 float sampleDepth=coord.z-.000091;
 vec2 delta=.677/vec2(textureSize(poolShadowMap,0));
 float sun=texture(poolShadowMap,vec3(coord.xy+delta,sampleDepth));
 sun+=texture(poolShadowMap,vec3(coord.xy-delta,sampleDepth));
 return mix(1.,sun*.5,fade);
}
// Use explicit, metre-sized footprints inside the march. Fragment derivatives
// are discontinuous on the near clipping plane at the instant of surfacing.
float focusedBeam(vec2 x,float metres){
 if(basinValid<.5)return 1.;
 vec2 uv=clamp(x/(2.*halfBasin),vec2(-.493),vec2(.493));
 vec2 z=(x-basinPatch.xy)*basinPatch.zw;
 float blend=step(.0001,basinPatch.z)*(1.-smoothstep(.332,.463,max(abs(z.x),abs(z.y))));
 float d=float(textureSize(basinMap,0).x);
 float footprint=.023+.0041*metres;
 float lv=log2(max(1.,footprint*d*.01998));
 float lo=textureLod(basinMap,vec2(.5+uv.x,.75+.5*uv.y),lv).r;
 if(blend>.003){
  float level=log2(max(1.,footprint*d*.0833));
  float hi=textureLod(basinMap,vec2(.5+z.x,.25+.5*z.y),level).r;
  lo=mix(lo,hi,blend);
 }
 return clamp(6.*lo,.046,4.613);
}
vec3 poolRays(vec3 ray,vec3 axis,float path,float phase,float sun,float dither){
 float range=min(15.,path);
 float dz=1./max(-axis.y,.47);
 vec2 shear=axis.xz*dz;
 float stepLength=range*.125;
 vec3 settle=vec3(0.);
 float spar=0.;
 // One stratified sample per slice. The small sub-slice offset removes
 // banding without producing a sheet of scintillating noise on the lens.
 for(int i=0;i<8;i++){
  float j=float(i)+.327+.343*fract(dither+.618034*float(i));
  float t=j*stepLength;
  vec3 p=airEye+ray*t;
  float h=clamp(34.64-p.y,.0,1.55);
  vec2 entry=p.xz-h*shear;
  vec2 field=poolSpace(p.xz+(1.55-h)*shear);
  float focus=focusedBeam(field,t);
  float solid=entrySun(entry)*ropeIrradiance(poolSpace(entry),h,.006+.002*t);
  float rayFlux=solid*mix(1.,focus,smoothstep(.018,1.575,h));
  float dx=t+h*dz;
  vec3 trans=exp(-beamExtinction*dx);
  vec2 turb=textureLod(metCloud,p*.259+vec3(.0061,-.0062,.0043)*clockDive,.66).rg;
  float fleck=smoothstep(.75,.943,turb.r*.79+.34*turb.g);
  float scatter=(.895+.204*turb.g)*rayFlux;
  settle+=scatter*trans;
  spar+=scatter*fleck*exp(-.86*t);
 }
 vec3 scale=vec3(.0059,.0249,.0298);
 vec3 haze=settle*scale*stepLength*sun*(.212+.658*phase);
 vec3 particles=vec3(.064,.113,.131)*spar*stepLength*sun*.096;
 return haze+particles;
}
`;

