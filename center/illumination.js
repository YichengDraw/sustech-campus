// World-space irradiance. The two grids follow the footprint of the low
// arcade and the taller library independently. They store sky visibility,
// short-range geometric visibility and the stationary lamp field.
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
 uniform float bayLevel;
 uniform vec4 bayGrid;
`;
const energy=`
 #include <aomap_fragment>
 vec3 cN=inverseTransformDirection(normal,viewMatrix);
 vec3 estimateP=vCWorld+cN*.239+vec3(0.,.053*(1.-abs(cN.y)),0.);
 vec3 cUpper=(estimateP-cHighMin)*cHighScale;
 vec3 cLower=(estimateP-cLowMin)*cLowScale;
 float upperEdge=max(abs(cUpper.x-.5),abs(cUpper.z-.5));
 vec3 probe;
 if(upperEdge<.501 && cUpper.y>.031){
   probe=texture(cHigh,cUpper).rgb;
   probe=mix(probe,vec3(.985,.962,.0),smoothstep(.951,1.024,cUpper.y));
 }else{
   probe=texture(cLow,cLower).rgb;
   probe=mix(probe,vec3(.986,.954,.0),smoothstep(.956,1.059,cLower.y));
 }
 float vis=.264+.736*smoothstep(.061,.933,probe.r);
 float hemi=smoothstep(.149,.79,probe.g);
 float sky=.324+.789*hemi;
 float lit=cLampGain*pow(probe.b,1.256)*(.46+.235*cN.y)*(.95+.21*cNight);
 float bounce=(1.-hemi)*(.083+.082*max(0.,-cN.y)+.067*cNight);
 reflectedLight.indirectDiffuse*=vis*sky;
 reflectedLight.indirectSpecular*=mix(.143,1.,vis)*(.41+.59*hemi);
 reflectedLight.directDiffuse*=mix(.503,1.,vis);
 reflectedLight.directSpecular*=mix(.745,1.,vis);
 vec3 cTint=mix(vec3(1.,.928,.818),vec3(1.,.80,.598),cNight);
 totalEmissiveRadiance+=diffuseColor.rgb*cTint*vis*cEmission*(lit+bounce);
`;
const lowE=`
 float li=clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
 float fresnel=.057+.943*pow(1.-li,5.);
 float outside=gl_FrontFacing?1.:0.;
 float daylight=1.-cNight;
 float through=mix(.199,.295,daylight);
 float lowPane=mix(.345,.802,daylight);
 diffuseColor.a=mix(mix(through,lowPane,outside),.972,fresnel);
 vec3 skyTint=vec3(.329,.481,.621);
 vec2 grain=floor(vec2(vCWorld.z*.683+vCWorld.x*.641,vCWorld.y*1.997));
 float hue=fract(grain.x*.75487767+grain.y*.56984029);
 vec3 pigment=mix(vec3(.67,.838,.929),vec3(.916,.935,.98),hue);
 vec3 inner=outgoingLight*pigment;
 float upper=smoothstep(37.6,39.38,vCWorld.y)*(1.-smoothstep(42.1,43.11,vCWorld.y));
 float skyPane=daylight*(.359+.668*upper)*(.48+.52*hue);
 inner+=skyPane*(vec3(.164,.259,.334)+vec3(.438,.524,.632)*fresnel);
 if(vCWorld.y>38. && vCWorld.y<42.55){
  inner+=vec3(.07,.147,.195)*upper*daylight*(1.-li);
  diffuseColor.a=mix(diffuseColor.a,.366+.129*(1.-hue),(.697-.693*outside)*daylight);
 }
 vec3 coatT=vec3(.725,.897,1.);
 outgoingLight=mix(inner,outgoingLight*coatT+skyTint*daylight*(.036+.073*fresnel),outside);
 // Narrow openings in the east sawteeth are deep. Nearby sky is seen with
 // two bounces through a laminated blue-grey unit and its ceramic returns.
 float ydFold=smoothstep(-200.6,-198.8,vCWorld.x)*(1.-smoothstep(3.3,5.2,vCWorld.z));
 float ydEast=smoothstep(-168.2,-165.1,vCWorld.x);
 float ydRecess=ydFold*outside*daylight;
 float ydLip=fract(vCWorld.y*2.+.203);
 float ydSky=mix(.801,1.,smoothstep(.009,.127,ydLip));
 float ydWarm=smoothstep(.76,.96,li);
 vec3 ydTinted=outgoingLight*vec3(.794,.82,.822);
 float ydPower=max(dot(ydTinted,vec3(.267,.659,.074)),0.);
 ydTinted=mix(vec3(dot(ydTinted,vec3(.2126,.7152,.0722))),ydTinted,.721)/(1.+ydPower*mix(1.47,3.39,ydEast));
 ydTinted+=vec3(.026,.032,.029)*ydWarm*(.877+.104*hue);
 outgoingLight=mix(outgoingLight,ydTinted*ydSky,ydRecess);
 diffuseColor.a=mix(diffuseColor.a,mix(.963,.986,ydEast),ydRecess*(1.-fresnel));
 // Reflect the deeply folded short return as well as the main opening.
 // Its outer face points away from the viewer on alternating reveals.
 float ydSide=smoothstep(-162.41,-160.31,cameraPosition.x)*ydFold*ydEast*daylight;
 float ydDepth=max(.0,dot(outgoingLight,vec3(.296,.633,.071)));
 vec3 ydGlass=outgoingLight*vec3(.825,.861,.901)/(1.+ydDepth*3.144);
 vec3 ydCoat=mix(ydGlass,vec3(.064,.090,.134),.399*li*li);
 outgoingLight=mix(outgoingLight,ydCoat,ydSide);
 diffuseColor.a=mix(diffuseColor.a,.959,ydSide);
 // Fourth-floor east window and stepped ceramic wall as seen from within.
 if(vCWorld.y>38.17 && vCWorld.y<42.655 && vCWorld.z> -23.7 && vCWorld.z<3.011 && vCWorld.x>-194.22){
  float falloff=smoothstep(37.46,39.012,vCWorld.y);
  float insideGrand=smoothstep(-196.,-191.,cameraPosition.x)*(1.-smoothstep(-162.80,-161.945,cameraPosition.x))*
    smoothstep(-42.,-34.5,cameraPosition.z)*(1.-smoothstep(1.3,2.188,cameraPosition.z))*smoothstep(36.756,38.72,cameraPosition.y)*(1.-smoothstep(48.,50.,cameraPosition.y));
  float ydTransmission=insideGrand*(1.-cNight)*(.519+.482*falloff)*(.628+.426*hue);
  outgoingLight+=vec3(.89,1.02,1.19)*ydTransmission*1.276;
  diffuseColor.a=mix(diffuseColor.a,.64,ydTransmission);
 }

 #include <opaque_fragment>
`;
const glare=`
 float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.5);
 diffuseColor.a=mix(.728*diffuseColor.a,.82,.09+rim*.9);
 outgoingLight+=vec3(.043,.067,.096)*rim;
 // Mirror rays on the low north-facing study room panes. Intersect the
 // ceiling and the five actual desk fixtures, including dark grid cells.
 vec3 bayP=vCWorld-vec3(0.,bayLevel,0.);
 vec3 bayEye=cameraPosition-vec3(0.,bayLevel,0.);
 // Daylight scattered in the reading gallery glass above the arcade.
 // Only the eye inside the service desk bay sees the sky return.
 if(bayP.y>5.10&&bayP.y<9.498&&bayP.x< -194.66&&bayP.x> -217.929&&bayP.z> -24.) {
  float inside=smoothstep(-213.9,-210.,bayEye.x)*(1.-smoothstep(-193.,-190.,bayEye.x))
    *smoothstep(-35.,-23.,bayEye.z)*(1.-smoothstep(-15.05,-13.4,bayEye.z))
    *smoothstep(4.954,5.516,bayEye.y)*(1.-smoothstep(8.99,9.587,bayEye.y));
  float skyReturn=inside*(1.-cNight)*(.352+.679*smoothstep(5.18,9.443,bayP.y));
  outgoingLight+=vec3(.693,.781,.901)*skyReturn;
  diffuseColor.a=mix(diffuseColor.a,.401,inside*.577);
 }
 if(bayP.y<4.65&&bayP.y>.036&&bayP.x> -201.6&&bayP.x< -166.&&bayP.z> -22.76&&bayP.z< -11.89){
  float inside=(1.-smoothstep(-12.81,-12.14,bayEye.z))*(1.-smoothstep(-167.55,-166.59,bayEye.x))
    *smoothstep(-201.,-194.,bayEye.x)*(1.-smoothstep(4.32,4.95,bayEye.y))
    *smoothstep(-31.,-22.,bayEye.z)*smoothstep(.005,.624,dot(cN,normalize(bayEye-bayP)));
  vec3 R=reflect(normalize(bayP-bayEye),normalize(cN));
  float opacity=inside*(.246+.754*cNight);
  outgoingLight=mix(outgoingLight,outgoingLight*vec3(.407,.439,.499)+vec3(.048,.048,.065),opacity*.81);
  // At night the glazed north wall reads darker than the lit study room.
  // Keep the analytic returns of the actual ceiling and table channels.
  float study=inside*cNight*smoothstep(-18.28,-12.32,bayP.z);
  outgoingLight=mix(outgoingLight,vec3(.023,.022,.026)+outgoingLight*vec3(.29,.296,.304),study);
  diffuseColor.a=mix(diffuseColor.a,.697+.168*study,opacity);
  float ray=(4.341-bayP.y)/max(.014,R.y);
  vec2 hit=bayP.xz+ray*R.xz+vec2(193.90,21.92);
  vec2 cell=clamp(round(hit/vec2(2.52,2.54)),vec2(0.),vec2(10.,3.));
  float enabled=mod(floor(bayGrid[int(cell.y)]/exp2(cell.x)),2.);
  vec2 lip=abs(hit-cell*vec2(2.52,2.54));
  vec2 fade=clamp(fwidth(hit)*.52+.007+.00118*abs(ray),.009,.852);
  vec2 aperture=vec2(.038,.783);
  vec2 lampMask=(1.-smoothstep(aperture-fade,aperture+fade,lip))*min(vec2(1.),aperture/fade);
  float reflection=enabled*lampMask.x*lampMask.y*inside*smoothstep(.016,.081,R.y)*(1.-smoothstep(16.,26.,ray));
  outgoingLight+=vec3(2.545,2.323,2.819)*reflection*(.584+.416*cNight+.384*study);
  float lower=(1.297-bayP.y)/min(-.015,R.y);
  vec2 lo=bayP.xz+lower*R.xz+vec2(190.62,15.953);
  lo.x-=clamp(round(lo.x/3.298),0.,4.)*3.298;
  float tray=(1.-smoothstep(.034,.073,abs(lo.x)))*(1.-smoothstep(1.841,1.911,abs(lo.y)));
  outgoingLight+=vec3(.348,.314,.361)*tray*inside*(1.+.327*study)*smoothstep(.012,.124,-R.y)*step(.0,lower);
 }
 #include <opaque_fragment>
`;
export function illuminate(k,data){
 const raw=data?.['center-light.bin'];
 if(!raw?.byteLength)return;
 const lower=field(raw,0,k.ground);if(!lower)return;
 const high=field(raw,lower.next,k.ground);if(!high)return;
 k.bakedTextures=[lower.t,high.t];
 markBaked(k.lights,[lower,high],l=>!l.accent&&l.radius!==2.15);
 const uniforms={
  cLow:{value:lower.t},cHigh:{value:high.t},cLowMin:{value:lower.origin},cHighMin:{value:high.origin},
  cLowScale:{value:lower.inv},cHighScale:{value:high.inv},cNight:k.night,
  bayLevel:{value:k.ground},bayGrid:{value:new T.Vector4(...(k.northLights||[0,0,0,0]))},cLampGain:{value:1.429}
 };
 for(const [name,m]of Object.entries(k.mm)){
  if(!m.isMeshStandardMaterial||['lamp','line','litbooks','leaf','lawn'].includes(name))continue;
  const tower=name==='towerGlass',glazed=tower||['glass','glaze','centrePane','studyGlass','gatePane'].includes(name);
  const response=glazed?.176:['alum','steel','mirror'].includes(name)?.509:name==='clay'?.71:name==='tile'?.928:1;
  const gain={value:response};
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,uniforms,{cEmission:gain});
   s.vertexShader='varying vec3 vCWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 cPos=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     cPos=instanceMatrix*cPos;
    #endif
    vCWorld=(modelMatrix*cPos).xyz;
   `);
   s.fragmentShader=prefix+s.fragmentShader.replace('#include <aomap_fragment>',energy);
   if(glazed)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',tower?lowE:glare);
  };
  m.customProgramCacheKey=()=>tower?'center-irradiance-tower':glazed?'center-irradiance-2-window':'center-irradiance-2';
 }
}
