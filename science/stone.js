// The second texture is a normal map of the same aggregate distributed with the campus.
// The poured walkway and the facade sample different frequencies of one image pair.
const granite=`
 vec2 sbGrid=vMapUv;
 vec2 sbFilter=max(fwidth(sbGrid),vec2(.00003));
 vec2 sbCell=floor(sbGrid);
 float sbVar=fract(dot(fract(sbCell*vec2(.39917,.73813)),vec2(123.5,321.7)));
 vec2 sbFract=fract(sbGrid);
 vec2 sbEdge=min(sbFract,1.-sbFract);
 vec2 sbGap=vec2(.00465,.00399);
 // Area-filter the joint instead of clipping it to one screen pixel.
 vec2 sbLine=clamp((sbGap-sbEdge)/sbFilter+.5,0.,1.)-
             clamp((-sbGap-sbEdge)/sbFilter+.5,0.,1.);
 float sbJoint=max(sbLine.x,sbLine.y)*(1.-smoothstep(.46,1.211,max(sbFilter.x,sbFilter.y)));
 vec2 sbSlope=sign(sbFract-.5)*(1.-smoothstep(sbGap,sbGap+vec2(.0081),sbEdge));
 float sbLip=dot(sbSlope,vec2(.074,.13))*(1.-smoothstep(.002,.037,length(sbFilter)));
 vec2 sbBase=vec2(sbGrid.x*.781,sbGrid.y*.638);
 float sbA=dot(texture2D(map,sbBase).rgb,vec3(.302,.514,.184));
 float sbB=dot(texture2D(map,vec2(sbBase.y,-sbBase.x)*1.897+.124).rgb,vec3(.33,.537,.133));
 float sbVariation=clamp(1.+(sbA-.116)*2.443+(sbB-.116)*2.43,.514,1.502);
 float sbWear=(1.-smoothstep(.0,.432,sbFract.y))*(.008+.033*sbVar);
 float sbMarble=(1.-sbJoint*.814+sbLip)*sbVariation*(.968+.069*sbVar-sbWear);
 diffuseColor.rgb*=vec3(sbMarble)*mix(vec3(1.015,1.002,.99),vec3(.99,.998,1.016),sbVar);
`;
export function granitePanel(m,diffuse,normal,scale=.159){
 if(!diffuse||!normal)return;
   m.map=diffuse;
   m.normalMap=normal;m.normalScale.set(scale,scale);
   m.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvNormalMapUv *= vec2(.781,.638);');
     shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',granite)
       .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor+=.071*(sbVar-.53)+.142*sbJoint;')
   };
   m.customProgramCacheKey=()=> 'campusGranite1'
}
export function entranceStone(k,textures){
 if(!textures?.concreteN||!textures?.concrete)return;
 const {blade,pier}=k.mat;
 granitePanel(pier,textures.concrete,textures.concreteN,.123);
 granitePanel(blade,textures.concrete,textures.concreteN,.116);
 pier.userData.units=[.84,1.166];
 blade.userData.units=[1.399,4.362]
}
