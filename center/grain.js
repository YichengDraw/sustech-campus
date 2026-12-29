// Yidan material sample. Use probe lighting for the whole room, then add the
// finite area returned by the two heads on each of the beech tables.
import * as T from 'three';
import {grainStock,edgeSpecular} from '../library/surface-grain.js';
const entry=`
 uniform highp sampler2D ydFinish;
 uniform float ydSubstrate;
`+edgeSpecular;
const surface=`
 // All dimensions and material frequencies below refer to the actual room,
 // in metres. This keeps the grain aligned across separate batched shapes.
 vec3 ysPos=vCWorld-vec3(.0,ydDatum,.0);
 vec3 ysN=inverseTransformDirection(normal,viewMatrix);
 vec2 ysXZ=ysPos.xz;
 float ysY=ysPos.y;
 int ysMode=int(ydSubstrate+.5);
 bool ysSouth=ysXZ.x> -204.6&&ysXZ.x< -161.5&&ysXZ.y> -76.4&&ysXZ.y<2.4;
 bool ysGrand=ysSouth&&ysXZ.y> -17.16&&ysY>14.979&&ysY<27.967;
 float ysShine=.0;
 if(ysSouth){
  bool ysLid=abs(ysN.y)>.666;
  vec2 ysPlane=ysLid?ysXZ:abs(ysN.x)>abs(ysN.z)?ysPos.zy:ysPos.xy;
  bool ysRiser=ysMode==1&&ysXZ.x< -178.022&&ysXZ.x> -185.38&&ysXZ.y< -24.39&&ysXZ.y> -34.52&&ysY<1.587;
  vec2 ysCoord=ysLid||ysRiser?ysPlane.yx:ysPlane;
  vec4 ysA=texture2D(ydFinish,ysPlane*vec2(1.27,1.116))-.5;
  vec4 ysB=texture2D(ydFinish,ysCoord*vec2(1.81,.358))-.5;
  vec4 ysC=texture2D(ydFinish,ysPlane*vec2(.432,.389))-.5;
  float ysGrain=.608*ysB.b+.298*ysB.a+.247*ysA.r;
  float ysRough=.061*ysA.r+.106*ysA.g+.044*ysC.g;
  vec3 ysDx=dFdx(ysPos),ysDy=dFdy(ysPos);
  vec2 ysDxP=dFdx(ysPlane),ysDyP=dFdy(ysPlane);
  float ysSide=sign(ysDxP.x*ysDyP.y-ysDxP.y*ysDyP.x);
  vec3 ysTx=ysSide*(ysDx*ysDyP.y-ysDy*ysDxP.y),ysTy=ysSide*(ysDy*ysDxP.x-ysDx*ysDyP.x);
  ysTx*=inversesqrt(max(1.e-20,dot(ysTx,ysTx)));
  ysTy*=inversesqrt(max(1.e-20,dot(ysTy,ysTy)));
  vec2 ysBump=vec2(ysA.r,ysB.a);
  float ysGain=.026;
  if(ysMode==1){
   // Birch veneer, satin finish at the table, matt at the acoustic baffle.
   bool panel=ysGrand&&ysY>18.888;
   bool board=ysGrand&&ysY>15.709&&ysY<15.789;
   vec3 stain=board?vec3(.876,.774,.683):panel?vec3(.683,.731,.775):vec3(.852,.867,.937);
   if(ysGrand&&ysY<15.705)stain=vec3(.763,.601,.507);
   vec3 section=panel?mix(diffuseColor.rgb,vec3(.284,.156,.093),.51):diffuseColor.rgb;
   if(ysSouth&&ysY>9.9&&ysY<14.415&&ysXZ.y< -49.2&&ysXZ.x> -175.2)stain*=vec3(.867,.987,1.031);
   diffuseColor.rgb=section*stain*(1.+ysGrain*.676+ysC.g*.243+ysA.g*.156);
   roughnessFactor=(board?.297:(panel?.489:.44))+ysRough+.083*ysB.b;
   bool ysCabinet=ysXZ.x< -177.9&&ysXZ.x> -185.38&&ysXZ.y< -23.992&&ysXZ.y> -34.52&&ysY<4.91;
   if(ysCabinet){
    roughnessFactor=max(roughnessFactor,.607+.047*ysB.g);
    diffuseColor.rgb*=vec3(.854,.954,1.036);
    if(ysRiser&&!ysLid){
     float tread=(ysY-.058)/.166;
     float lip=1.-smoothstep(.015,.13,abs(fract(tread+.056)-.5-.45));
     diffuseColor.rgb*=vec3(.768,.846,.882)*(1.-.305*lip);
     roughnessFactor=.472+.073*ysA.a;
    }
   }
   metalnessFactor=.012;
   ysShine=board?1.:.59;
   ysBump+=vec2(ysB.b,ysB.a)*.819;
   ysGain=.033;
  }else if(ysMode==2){
   // Low-pile seamless carpet in the reading hall, individual textile tiles
   // elsewhere. Give the fibre tips a fine, irregular return at grazing angles.
   vec3 yarn=vec3(.236,.226,.219)*(1.+ysA.r*.367+ysA.g*.074+ysC.g*.092);
   float grand=smoothstep(-18.3,-16.7,ysXZ.y)*smoothstep(14.36,15.,ysY);
   float apron=.77+.11*ysC.g;
   diffuseColor.rgb=mix(diffuseColor.rgb*apron,yarn,grand);
   metalnessFactor=.004;roughnessFactor=.906+.57*ysRough;
   ysGain=.173;
  }else if(ysMode==3){
   // Brushed metal, including the reading-lamp pivots and the curved puttees
   // on the white steel columns. Keep the white sleeves diffuse at close range.
   bool column=ysGrand&&distance(ysXZ,vec2(-171.349,-7.738))<.533;
   if(column){
    float r=abs(fract((ysY-15.31)*.301+.5)-.5);
    float pen=max(.0003,fwidth(r));
    float joint=grLobe(r,pen+.00061)*.00052/pen;
    diffuseColor.rgb=vec3(.842,.832,.78)*(1.-.35*min(joint,1.)+.047*ysA.g);
    vec3 radial=normalize(vec3(ysPos.x+171.349,.0001,ysPos.z+7.738));
    ysN=normalize(mix(ysN,radial,step(abs(ysN.y),.33)*.835));
    roughnessFactor=.32+ysRough;
    metalnessFactor=.068;
   }else{
    diffuseColor.rgb*=1.+ysGrain*.163+.052*ysA.g;
    roughnessFactor=.242+ysRough+ysB.a*.074;
    metalnessFactor=.452+.193*ysB.g;
    if(ysY>9.496&&ysY<10.217&&ysXZ.x> -184.223&&ysXZ.y<1.944){
     // Powder-coated fascia under the sawtooth. The exposed trim and
     // skylight stops are protected from a grazing mirror highlight.
     float f=smoothstep(.168,.541,dot(diffuseColor.rgb,vec3(.21,.72,.07)));
     roughnessFactor=mix(roughnessFactor,.614+.18*ysA.r,f);
     metalnessFactor=mix(metalnessFactor,.071,f);
     diffuseColor.rgb*=1.-f*.342;
    }
    if(ysGrand&&ysY>15.763&&ysY<16.276){
     metalnessFactor=.631+.128*ysB.g;
     roughnessFactor=.21+ysRough+.052*ysB.a+.068*ysA.g;
     ysBump+=vec2(ysA.r,ysC.a)*.242;
    }
   }
   ysGain=.015;ysShine=1.;
  }else if(ysMode==4){
   // Warm grey injection-moulded seat shell.
   diffuseColor.rgb*=1.002+ysA.r*.121+ysC.g*.064;
   metalnessFactor=.018;
   roughnessFactor=.363+ysRough;
   ysShine=.527;ysGain=.06;
  }else if(ysMode==5){
   diffuseColor.rgb*=1.+ysA.r*.093+.061*ysC.g;
   metalnessFactor=.022;roughnessFactor=.348+ysRough;
   ysShine=.817;ysGain=.021;
  }else{
   diffuseColor.rgb*=1.+ysA.r*.137+ysC.g*.087;
   roughnessFactor=clamp(roughnessFactor+ysRough,.214,.968);
   ysGain=.039;
  }
  if(ysMode==1||ysMode==3||ysMode==5){
   // The housing and chairs are moulded geometry. These extra highlights
   // affect only flat planes; the bevel width is specified in metres.
   #if defined(YD_SOFT_BOX)
    vec2 ym=max(vec2(.00001),ysEdge.zw),uv=ysEdge.xy;
    float radius=min(.00186,.214*min(ym.x,ym.y));
    vec2 AA=max(vec2(radius),ym*fwidth(uv)*.583);
    vec2 fringe=1.-smoothstep(vec2(.0),AA,min(uv,1.-uv)*ym);
    vec2 scale=sign(uv-.5)*fringe*min(vec2(.784),radius/AA);
    ysN=normalize(ysN+scale.x*ysTx+scale.y*ysTy);
   #endif
  }
  normal=normalize(mat3(viewMatrix)*normalize(ysN+ysGain*(ysBump.x*ysTx+ysBump.y*ysTy)));
 }
`;
const glint=`
 if(ysSouth){
  float ysFacing=clamp(dot(normalize(vViewPosition),normal),.001,1.);
  float ysFres=.037+.94*pow(1.-ysFacing,5.);
  vec3 ysRay=reflect(normalize(vCWorld-cameraPosition),cN);
  if(ysMode==2){
   // Soft, achromatic carpet sheen. Highlights stay behind chair legs.
   totalEmissiveRadiance+=diffuseColor.rgb*pow(1.-ysFacing,2.41)*vec3(.133,.127,.113)*vis;
  }
  if(ysGrand){
   float deskLamp=.0;
   if(ysShine>.001&&ysY>15.119&&ysY<16.242&&ysRay.y>.052){
    float path=(16.235-ysY)/ysRay.y;
    vec2 samplePos=ysXZ+path*ysRay.xz;
    float row=clamp(round((samplePos.y+12.182)/2.948),.0,4.);
    float n=14.-2.*row;
    float col=clamp(floor((-164.712-samplePos.x)/.984),.0,n-1.);
    vec2 centre=vec2(-164.712-.984*(col+.5),-12.182+row*2.948);
    float spread=.0067+roughnessFactor*roughnessFactor*(.028+.45*path);
    vec2 soft=spread*(1.+abs(ysRay.xz)*(.959/max(.257,ysRay.y)-.81));
    for(int i=0;i<2;i++){
     float side=float(2*i-1);
     vec2 hit=samplePos-centre-side*vec2(.118,.243);
     float strip=grStrip(hit.x,.133,soft.x)*grStrip(hit.y,.037,soft.y);
     if(col>12.5&&row<.5)strip*=ydTask;
     deskLamp+=strip;
    }
    deskLamp*=1.-smoothstep(1.18,3.52,path);
    float head=mix(ysFres,.329,metalnessFactor);
    totalEmissiveRadiance+=vec3(1.12,.912,.723)*head*ysShine*deskLamp*vis*4.38;
   }
   if(ysY<15.708){
    // Floor contact and the unlit side of each desk divider. Width and row
    // position correspond to the actual variable-length reading tables.
    float row=clamp(round((ysXZ.y+12.182)/2.948),.0,4.);
    float wd=(14.-row*2.)*.984;
    vec2 d=vec2(abs(ysXZ.x+164.712+.5*wd)-.5*wd,abs(ysXZ.y+12.182-2.948*row));
    float du=exp(-3.02*max(d.x+.03,.0));
    float dz=1.-smoothstep(.228,1.247,d.y);
    float foot=1.-smoothstep(.003,.242,ysY-15.);
    float side=1.-smoothstep(.092,.777,d.y);
    float shade=1.-du*(.357*dz+.292*side*foot);
    reflectedLight.indirectDiffuse*=shade;
    reflectedLight.directDiffuse*=.5+.5*shade;
    totalEmissiveRadiance*=shade;
   }
   if(ysY>18.957&&ysMode==1){
    // Small amount of daylight returned by the satin ceiling louvres.
    float sky=grLobe(ysXZ.x+166.52,2.02)*grLobe(ysXZ.y+.39,2.91);
    float windowRay=pow(max(.0,ysRay.x*.522+ysRay.z*.852),6.);
    float upper=smoothstep(24.659,26.847,ysY-.112*ysXZ.y);
    totalEmissiveRadiance+=vec3(.656,.777,.884)*sky*upper*ydDay*(.089+.281*windowRay)*(.57+.43*vis);
    float highSide=grLobe(ysXZ.x+163.742,1.66)*smoothstep(-15.,-8.,ysXZ.y);
    totalEmissiveRadiance+=vec3(.78,.855,.893)*highSide*upper*ydDay*(.069+.237*windowRay)*(.66+.34*vis);
    float shaft=grLobe(ysXZ.x+169.96,.635)*grLobe(ysY-25.17,1.816);
    shaft+=grLobe(ysXZ.x+165.172,.644)*grLobe(ysY-23.997,2.27);
    totalEmissiveRadiance+=diffuseColor.rgb*shaft*smoothstep(-1.,1.,ysXZ.y)*(.528+.418*ydDay)*vec3(1.07,.843,.611);
   }
  }
 }
`;
const classification={
 wood:1,veneer:1,carpet:2,alum:3,seat:4,desk:5,read:6,solid:6,acoustic:6,textile:6,filmLeather:6
};
const blockHead=`
 #if defined(YD_SOFT_BOX)
  varying vec4 ysEdge;
 #endif
`;
const blockVertex=`
 #if defined(YD_SOFT_BOX)
  vec3 ym=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
  vec2 dimensions=abs(normal.x)>.5?ym.zy:abs(normal.y)>.5?ym.xz:ym.xy;
  ysEdge=vec4(uv,dimensions);
 #endif
`;
export function sampleFinishes(k){
 if(!k.bakedTextures||k.rawBake)return;
 const finish=grainStock(T);
 k.bakedTextures.push(finish);
 for(const [id,mode]of Object.entries(classification)){
  const m=k.mm[id];if(!m?.isMeshStandardMaterial)continue;
  const old=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   old.call(this,s,r);
   if(!s.fragmentShader.includes('vec3 ydPos='))return;
   Object.assign(s.uniforms,{ydFinish:{value:finish},ydSubstrate:{value:mode}});
   if(id==='veneer')s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    #ifdef USE_MAP
     vec3 veneerP=vCWorld-vec3(-184.966,ydDatum+.058,-34.326);
     bool treadVeneer=all(lessThan(veneerP,vec3(6.81,1.583,9.67)))&&all(greaterThan(veneerP,vec3(-.133,-.045,-.169)));
     vec2 veneerUV=vec2(veneerP.y*1.173,dot(veneerP.xz,vec2(.519,-.537)));
     diffuseColor*=texture2D(map,treadVeneer?veneerUV:vMapUv);
    #endif
   `);
   s.vertexShader=blockHead+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+blockVertex);
   s.fragmentShader=entry+blockHead+s.fragmentShader
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+surface)
   .replace('vec3 totalDiffuse =',glint+'\nvec3 totalDiffuse =');
  };
  m.customProgramCacheKey=()=>key+'-veneer2';
 }
 return finish;
}
export function cabinetEdges(k,result){
 const byType=new Map();
 result.group.traverse(o=>{
  if(!o.isInstancedMesh||o.geometry!==k.geos.block||!o.material?.isMeshStandardMaterial)return;
  if(!/-(?:wood|veneer|desk|alum)-[01]$/.test(o.name))return;
  let m=o.material;
  if(!byType.has(m)){
   const box=m.clone();
   box.defines={...box.defines,YD_SOFT_BOX:1};
   box.onBeforeCompile=m.onBeforeCompile;
   const key=m.customProgramCacheKey();box.customProgramCacheKey=()=>key+'-edge';
   byType.set(m,box);
  }
  o.material=byType.get(m);
 });

}

