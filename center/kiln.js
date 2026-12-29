// Matt fired terracotta. Dimensions in metres, so shelves of different
// widths share the same clay texture scale instead of stretched UVs.
import {signal as U} from '../src/base.js';
const textureIn=`
#if defined(USE_MAP)
 varying vec4 ydFiredUV;
 varying vec3 ydFiredAxis;
 varying vec2 ydFiredSeed;
#endif
`;
const construct=`
 #if defined(USE_INSTANCING) && defined(USE_MAP)
  mat4 sectionBasis=modelMatrix*instanceMatrix;
  vec3 d=sectionBasis[0].xyz;
  ydFiredUV=vec4(position.xy, length(d),length(sectionBasis[1].xyz));
  ydFiredAxis=d/max(.0001,ydFiredUV.z);
  vec3 e=sectionBasis[3].xyz;
  ydFiredSeed=fract(vec2(dot(e,vec3(.18432,.74886,.26374)),dot(e,vec3(.86194,.13978,.50395))));
 #elif defined(USE_MAP)
  ydFiredUV=vec4(.0);ydFiredAxis=vec3(1.,0.,0.);ydFiredSeed=vec2(.0);
 #endif
`;
const temper=`
 #if defined(USE_MAP)
 if(ydFiredUV.z>.001){
  vec2 loc=ydFiredUV.xy*ydFiredUV.zw;
  vec2 extent=ydFiredUV.zw*.5;
  vec2 distToEdge=extent-abs(loc);
  vec3 surf=inverseTransformDirection(normal,viewMatrix);
  float field=smoothstep(.058,.186,extent.y)*smoothstep(.023,.089,extent.x);
  float planar=(1.-smoothstep(.03,.18,abs(surf.y)))*(1.-smoothstep(.043,.265,abs(dot(surf,ydFiredAxis))));
  float body=field*planar;
  vec2 s=ydFiredSeed;
  vec2 g=vec2(dot(vCWorld,ydFiredAxis),vCWorld.y-bayLevel);
  vec2 mm=max(vec2(.000047),fwidth(loc));
  // Pressed ridges are visible only within a few steps of the ceramic
  // rail. At distance their average contributes only to the roughness.
  vec2 lineUV=loc*vec2(.646,.826)+s;
  float fibre=texture2D(map,lineUV).r-.858;
  float erode=texture2D(map,loc*vec2(2.832,2.383)+s).r-.858;
  float runoff=texture2D(map,g.yx*vec2(.131,.693)).r-.858;
  float band=sin((loc.y+.0017*cos(loc.x*.846+s.x))*1434.46+13.*s.y);
  band*=1.-smoothstep(.0006,.003,mm.y);
  // Firing changes the iron content subtly from tile to tile. Baked
  // oxide is richest at the extruded nose and fades on the flat.
  vec2 margin=1.-smoothstep(vec2(.003),vec2(.077,.024)+mm,distToEdge);
  float ox=clamp(.179+margin.x*.481+margin.y*.681-.304*erode,.0,1.);
  float mottling=.994+.884*fibre+.631*erode+.147*(s.y-.5)+.049*band;
  float dripping=clamp(.565+1.812*runoff+.541*fibre,.013,.983);
  float damp=ydSkinWet*clamp(.566*dripping+.311*margin.x+.18*margin.y,.0,1.);
  vec3 dye=mix(vec3(1.058,.991,.826),vec3(.883,.771,.632),ox);
  diffuseColor.rgb*=mix(vec3(1.),dye*mottling*(1.-.332*damp),body);
  vec2 rounding=(1.-smoothstep(vec2(.0001),vec2(.0046)+mm,distToEdge))*sign(loc);
  vec2 quality=1.-smoothstep(vec2(.001),vec2(.016),mm);
  vec2 curve=rounding*.458*quality;
  curve.y+=.076*band+.177*(fibre-erode);
  curve.x+=.082*runoff;
  vec3 facet=normalize(surf+body*(ydFiredAxis*curve.x+vec3(0.,curve.y,0.)));
  normal=normalize((viewMatrix*vec4(facet,0.)).xyz);
  roughnessFactor=mix(roughnessFactor,clamp(.716+.26*erode-.048*ox-.372*damp,.196,.81),body);
  metalnessFactor=mix(metalnessFactor,.009,body);
 }
 #endif
`;
export function fireClay(s){
 s.uniforms.ydSkinWet=U.wet;
 s.vertexShader=textureIn+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+construct);
 s.fragmentShader='uniform float ydSkinWet;\n'+textureIn+s.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+temper);
}
