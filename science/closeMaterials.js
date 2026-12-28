// Additional material response in the teaching buildings. The three scale
// bands are stopped individually to avoid crawling in a slowly moving shot.
const fabric=/** glsl */`
 vec3 loomPoint=scLocal*vec3(1.,1.,1.);
 vec2 scWeave=vec2(loomPoint.x+loomPoint.z*.31,loomPoint.z+loomPoint.y*.93-.09*loomPoint.x);
 vec2 scWarp=scWeave*vec2(439.,366.);
 vec2 scAA=1.-smoothstep(vec2(.11),vec2(.63),fwidth(scWarp));
 float scEdge=1.-abs(dot(normal,normalize(vViewPosition)));
 float scNap=sin((scWeave.x*315.+scWeave.y*66.)+sin(scLocal.x*91.+scLocal.y*4.));
 float scFibre=dot(sin(scWarp*6.283185),scAA*vec2(.105,.073));
 float scSelvage=1.-smoothstep(.0052,.0241,fwidth(scWeave.x)+fwidth(scWeave.y));
 diffuseColor.rgb*=1.+scFibre+.021*scNap*scSelvage;
 diffuseColor.rgb+=vec3(.003,.004,.0055)*pow(max(0.,scEdge),2.);
 roughnessFactor=clamp(roughnessFactor-.08*scEdge+.046*scFibre,.55,.96);
`;
const acoustics=/** glsl */`
 // A dark throat in the veneer, followed by the narrow highlight on the lip.
 vec2 scWall=vec2(scLocal.x+scLocal.z,scLocal.y);
 vec2 scDrill=scWall*vec2(55.56,55.56);
 vec2 scFoot=fwidth(scDrill);
 float scLod=1.-smoothstep(.078,.579,max(scFoot.x,scFoot.y));
 vec2 scCell=fract(scDrill)-.5;
 float scDist=length(scCell);
 float scHole=1.-smoothstep(.082,.149,scDist);
 float scLip=(1.-smoothstep(.155,.202,scDist))*(1.-scHole);
 float scSeal=scLod*(.476*scHole-.109*scLip)+.017*(1.-scLod);
 float scGrain=sin(scWall.x*223.+4.*sin(scWall.x*13.+scWall.y*.126));
 diffuseColor.rgb*=1.-scSeal+.019*scLod*scGrain;
 roughnessFactor+=scSeal*.16;
`;
const veneer=/** glsl */`
 // The grain runs across stair noses, straight up the backs of chairs.
 vec2 scBoard=vec2(scLocal.x+scLocal.z,scLocal.y);
 float scLong=scBoard.x*332.+sin(scBoard.y*5.+scBoard.x*46.);
 float scFar=1.-smoothstep(.004,.021,fwidth(scBoard.x));
 float scFine=.022*sin(scLong)+.013*cos(scLong*1.68+scBoard.y*7.6);
 diffuseColor.rgb*=1.+scFar*scFine;
 roughnessFactor+=scFar*scFine*1.51;
`;
export function closeMaterials(k){
 for(let [key,code] of [['fabric',fabric],['auburn',acoustics],['honey',veneer]]){
   const mat=k.mat[key],prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey();
   mat.onBeforeCompile=(source,renderer)=>{
     prev.call(mat,source,renderer);
     const hook='#include <normal_fragment_maps>';
     source.fragmentShader=source.fragmentShader.replace(hook,hook+'\n'+code)
   };
   mat.customProgramCacheKey=()=>cache+'_science_norm_3'
 }
}

