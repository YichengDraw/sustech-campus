// Static irradiance for Runyang above the northern sports field, and the
// practice centre across the bridge. Sky, short-intersection visibility
// and light transport are sampled independently in both buildings.
import {courtFlux} from './courtFlux.js';
import * as T from 'three';
import {field,markBaked} from '../center/lightTexture.js';
const prefix=`
 varying vec3 vCWorld;
 uniform highp sampler3D cLow;
 uniform highp sampler3D cHigh;
 uniform vec3 cLowMin;
 uniform vec3 cHighMin;
 uniform vec3 cLowScale;
 uniform vec3 cHighScale;
 uniform float cNight;
 uniform float cEmission;
 uniform float cLampGain;
 uniform float cFinish;
 uniform float cDatum;
`;
const energy=`
 #include <aomap_fragment>
 vec3 cN=inverseTransformDirection(normal,viewMatrix);
 vec3 estimateP=vCWorld+cN*.239+vec3(0.,.053*(1.-abs(cN.y)),0.);
 vec3 cUpper=(estimateP-cHighMin)*cHighScale;
 vec3 cLower=(estimateP-cLowMin)*cLowScale;
 float upperEdge=max(abs(cUpper.x-.5),abs(cUpper.z-.5));
 float lowerEdge=max(abs(cLower.x-.5),abs(cLower.z-.5));
 vec3 probe=vec3(.986,.964,0.);
 if(upperEdge<.501){
   probe=texture(cHigh,cUpper).rgb;
   probe=mix(probe,vec3(.985,.962,.0),smoothstep(.954,1.024,cUpper.y));
 }else if(lowerEdge<.501){
   probe=texture(cLow,cLower).rgb;
   probe=mix(probe,vec3(.986,.954,.0),smoothstep(.957,1.053,cLower.y));
 }
 float vis=.263+.737*smoothstep(.056,.919,probe.r);
 float hemi=smoothstep(.159,.79,probe.g);
 float sky=.284+.829*hemi;
 float lit=cLampGain*pow(probe.b,1.27)*(.535+.234*cN.y)*(.956+.196*cNight);
 float bounce=(1.-hemi)*(.085+.071*max(0.,-cN.y)+.037*cNight);
 reflectedLight.indirectDiffuse*=vis*sky;
 reflectedLight.indirectSpecular*=mix(.177,1.,vis)*(.34+.66*hemi);
 reflectedLight.directDiffuse*=mix(.526,1.,vis);
 reflectedLight.directSpecular*=mix(.789,1.,vis);
 float localY=vCWorld.y-cDatum;
 float warm=1.-smoothstep(410.,422.,vCWorld.x);
 vec3 cTint=mix(vec3(.937,.968,1.),vec3(1.,.847,.655),.24*cNight+.81*warm);
 totalEmissiveRadiance+=diffuseColor.rgb*cTint*vis*cEmission*(lit+bounce);
 // Reflected sports fixtures on maple and lightly polished rubber. Project
 // the view-reflection direction onto the measured pitch of each grid.
 if(cFinish>.002&&cN.y>.895){
  vec3 air=reflect(normalize(vCWorld-cameraPosition),cN);
  bool big=vCWorld.z< -492.;
  vec2 centre=big?vec2(439.65,-520.55):vec2(428.8,-452.33);
  mat2 basis=big?mat2(.99968,.025197,-.025197,.99968):mat2(1.);
  vec2 at=basis*(vCWorld.xz-centre),way=basis*air.xz;
  float slope=big?.0956:0.;
  float t0=(big?18.924:17.694)+slope*at.x-localY;
  float rayY=air.y-slope*way.x;
  float t=t0/max(.04,rayY);
  vec2 hit=at+way*t;
  vec2 interval=big?vec2(6.701,6.29):vec2(6.071,5.977);
  vec2 origin=big?vec2(-20.783,-18.87):vec2(-14.483,-17.107);
  vec2 grid=clamp(floor((hit-origin)/interval+.5),vec2(0.),big?vec2(7.,6.):vec2(7.,5.));
  vec2 delta=hit-(grid*interval+origin);
  float spread=clamp(.0118*t+.076,.142,.651);
  float r2=dot(delta,delta)/max(.018,spread*spread);
  float shimmer=exp(-.747*r2)+.117*exp(-r2*.068);
  float floorMask=big?1.-smoothstep(.094,.196,abs(localY-.076)):1.-smoothstep(.041,.181,abs(localY-8.98));
  totalEmissiveRadiance+=vec3(.866,.923,1.)*cFinish*shimmer*vis*floorMask*(.196+1.01*probe.b);
 }
`;
const glare=`
 float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.5);
 diffuseColor.a=mix(.728*diffuseColor.a,.82,.09+rim*.9);
 outgoingLight+=vec3(.043,.067,.096)*rim;
 #include <opaque_fragment>
`;
const westGlass=`
// The glass faces a playing field, a distant stand and the neighbouring
// hall. Two day/night hemisphere pairs face west, the last one faces north.
float faceWest=step(.82,-cN.x)*step(cameraPosition.x,vCWorld.x);
bool practice=faceWest>.5 && abs(vCWorld.x-395.82)<.48 && vCWorld.z>-474.56 && vCWorld.z< -427.08;
bool arena=faceWest>.5 && vCWorld.x>407. && vCWorld.x<414. && vCWorld.z< -484.12 && vCWorld.z> -553.63;
bool sideHall=cN.z<-.82 && cameraPosition.z<vCWorld.z && abs(vCWorld.z+474.07)<.51 && vCWorld.x>395.46 && vCWorld.x<461.96;
if(practice || arena || sideHall){
 vec3 d=normalize(vCWorld-cameraPosition);
 vec3 probe=sideHall?vec3(409.396,46.8,-476.934):arena?vec3(386.633,47.622,-507.645):vec3(386.633,46.795,-452.718);
 float tile=sideHall?4.:arena?2.:0.;
 vec2 cell=vec2(sideHall?vCWorld.x:-vCWorld.z,vCWorld.y);
 cell=floor(cell*vec2(.558,.357));
 vec2 warp=fract(sin(vec2(dot(cell,vec2(28.49,137.3)),dot(cell,vec2(73.48,31.99))))*426.281)-.5;
 vec3 n=normalize(cN+vec3(warp.x*.0014,warp.y*.0011,warp.x*.0014));
 vec3 outDir=reflect(d,n);
 float reach=sideHall?(vCWorld.z+512.)/max(.075,-outDir.z):(vCWorld.x-283.8)/max(.075,-outDir.x);
 float plane=(vCWorld.y-39.26)/max(.001,-outDir.y);
 vec3 boxDir=normalize(vCWorld+min(reach,plane)*outDir-probe);
 float distant=sideHall?.17:smoothstep(-.22,.025,outDir.y)*.936;
 vec3 ray=normalize(mix(boxDir,outDir,distant));
 float yaw=sideHall?atan(ray.x,-ray.z):atan(-ray.z,-ray.x);
 vec2 uv=clamp(vec2(.5+yaw*.318309886,.5-asin(ray.y)*.63661977),vec2(.005,.016),vec2(.995,.984));
 vec3 day=texture2D(gymReflection,vec2(uv.x,1.-(tile+uv.y)/6.),.59).rgb;
 vec3 evening=texture2D(gymReflection,vec2(uv.x,1.-(tile+1.+uv.y)/6.),.64).rgb;
 vec3 reflected=mix(day,evening,cNight);
 float area=arena?.57:1.;
 float coat=clamp(.745+rim*.232,0.,.974);
 vec3 filterColor=sideHall||arena?vec3(.35,.51,.57):vec3(.186,.543,.897);
 vec3 lowIron=reflected*filterColor*mix(.61,1.,area)*mix(.94,.62,cNight);
 vec3 sky=vec3(.006,.027,.051)*(.33+.67*area)*(1.-cNight);
 outgoingLight=lowIron*coat+outgoingLight*vec3(.042,.063,.089)+sky;
 // Rays above the overhanging canopy's lower edge see the dark
 // soffit. The floor-to-ceiling west windows remain more transparent
 // at night as indoor lighting rises.
 float density=mix(.886,.936,area);
 if(arena){
  float depth=clamp(vCWorld.x-401.26,2.,15.);
  float edge=mix(49.24,50.64,smoothstep(-544.,-485.,vCWorld.z));
  float covered=smoothstep(edge-1.87,edge+.39,vCWorld.y+depth*outDir.y/max(.06,-outDir.x));
  float ground=smoothstep(42.,46.,vCWorld.y);
  vec3 under=mix(vec3(.42,.67,.746),vec3(.089,.265,.373),max(covered,.944*ground));
  outgoingLight*=mix(under,vec3(.884,.936,.964),cNight);
  density=mix(.916,.975,ground);
 }
 diffuseColor.a=mix(density,.531,cNight)+.023*rim;
}

`;
export function illuminate(k,data){
 const raw=data?.['gym-light.bin'];
 if(!raw?.byteLength)return;
 // The hinged panes and the adjacent fixed panes see the same reflections.
 for(const door of k.doors){
  if(!['训练馆入口','主场馆玻璃门','体育俱乐部'].includes(door.label))continue;
  for(const mesh of door.pivot.children)if(mesh.material?.transparent){
   mesh.material=k.mm.glass;
  }
 }
 const lower=field(raw,0,k.ground);if(!lower)return;
 const high=field(raw,lower.next,k.ground);if(!high)return;
 k.bakedTextures=[lower.t,high.t];courtFlux(k,lower,high);
 markBaked(k.lights,[lower,high],l=>l.x>380);
 const uniforms={
  cLow:{value:lower.t},cHigh:{value:high.t},cLowMin:{value:lower.origin},cHighMin:{value:high.origin},
  cLowScale:{value:lower.inv},cHighScale:{value:high.inv},cNight:k.night,
  cLampGain:{value:1.465},cDatum:{value:k.ground}
 };
 const image=k.assets?.['practice-west.webp'];
 let mirror=null;
 if(image&&typeof document!=='undefined'){
  mirror=new T.TextureLoader().load(image);mirror.colorSpace=T.SRGBColorSpace;
  mirror.minFilter=T.LinearMipmapLinearFilter;mirror.magFilter=T.LinearFilter;mirror.anisotropy=4;
 }
 for(const [name,m]of Object.entries(k.mm)){
  if(!m.isMeshStandardMaterial||['lamp','line','leaf','lawn','hedge','roses','outline','cladding','trackside','bridge','precast','runoff','ventStrip','gutter','twining'].includes(name))continue;
  const glazed=['glass','glaze'].includes(name);
  const response=glazed?.176:['alum','steel','mirror'].includes(name)?.509:name==='clay'?.71:name==='tile'?.928:1;
  const gain={value:response};
  const finish={value:name==='maple'?.324:name==='sport'?.147:0};
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms,{cEmission:gain,cFinish:finish});
   s.vertexShader='varying vec3 vCWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 cPos=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     cPos=instanceMatrix*cPos;
    #endif
    vCWorld=(modelMatrix*cPos).xyz;
   `);
   s.fragmentShader=prefix+s.fragmentShader.replace('#include <aomap_fragment>',energy);
   if(glazed){
    const opaque='#include <opaque_fragment>';
    if(mirror){
     s.uniforms.gymReflection={value:mirror};
     s.fragmentShader='uniform sampler2D gymReflection;\n'+s.fragmentShader.replace(opaque,glare.replace(opaque,westGlass+opaque));
    }else s.fragmentShader=s.fragmentShader.replace(opaque,glare);
   }
  };
  m.customProgramCacheKey=()=>glazed?(mirror?'gym-light-3-west':'gym-light-1-window'):'gym-light-1';
 }
}
