import {rooms} from './probes.js';
import {reflectionField} from './glazing.js';
// Parallax correction for the forty local day/night environment captures.
const fragment=`
 uniform sampler2D scProbeImages;
 uniform vec3 scProbeCenter[40];
 uniform vec3 scProbeLow[40];
 uniform vec3 scProbeHigh[40];
 uniform float scImageReady;
 uniform vec3 scLightDirection;
 uniform float scOvercast;
 int sciFacadeAt(vec3 p,vec3 n){
   if(textureSize(scProbeImages,0).x>textureSize(scProbeImages,0).y){
     if(p.z<4.)return p.x<36.?23:12;
     if(p.x>109.&&p.z<29.8)return 22;
     if(p.y>22.9&&p.x>87.3){
       if(n.z>.62)return 16;
       if(n.z<-.62)return 19;
       if(n.x>.5)return p.z<115.3?18:17;
       if(n.x<-.5)return p.z<115.3?20:21;
     }
   }
   if(p.z<4.)return 12;
   if(p.z>190.)return 14;
   if(p.x>109.)return p.z>88.?10:11;
   if(p.z>141.&&p.x>76.)return p.x>94.?8:9;
   if(p.x<30.)return p.z<105.?13:15;
   if(p.z>29.&&p.x>53.&&p.x<90.5)return p.z<91.?6:7;
   return p.x<51.?13:11;
 }
 int sciRoomAt(vec3 p){
   if(p.x>89.641&&p.y>7.936&&p.z>58.556&&p.z<141.183){
     if(p.z>104.121)return 32;
     if(p.z>84.39)return p.x<96.03?33:p.z<92.68?35:36;
     if(p.z>78.18||p.x<99.862)return 34;
     return p.z<69.062?39:(p.x<106.341?37:38);
   }
   if(p.z<84.26&&p.x>89.98)return p.y>4.?5:4;
   if(p.x>94.52&&p.z>84.314&&p.z<101.438)return 3;
   if(p.z>101.426&&p.x>90.26){
     if(p.z>132.947)return 27;
     if(p.z<111.686&&p.x>97.597)return 30;
     return 26;
   }
   if(p.x>55.099&&p.y>3.992){return p.x<59.66&&p.z>88.41?2:5;}
   if(p.x>59.52)return p.x>82.6?25:24;
   if(p.x>45.431){
     if(p.z<81.642)return 28;
     if(p.z>104.968)return 29;
     if(p.z>88.411)return 1;
     return 2;
   }
   return p.z>92.395&&p.z<100.387?0:31;
 }
 vec3 scReadMirror(int room,vec3 p,vec3 dir,float night,float lod){
   vec3 safeDir=dir+vec3(.000018);
   vec3 bound=mix(scProbeLow[room],scProbeHigh[room],step(vec3(.0),safeDir));
   vec3 reach=(bound-p)/safeDir;
   float depth=max(1.6,min(reach.x,min(reach.y,reach.z)));
   vec3 look=normalize(p+dir*depth-scProbeCenter[room]);
   int cols=textureSize(scProbeImages,0).x>textureSize(scProbeImages,0).y?8:4;
   return shResolve(p-scProbeCenter[room],dir,look,night,vec2(float(room%cols),float(room/cols)),vec2(1./float(cols),.1),lod);
 }
`;
const common=`
 if(scImageReady>.5){
   vec3 viewLocal=scLocalOf(cameraPosition-scRoot);
   vec3 eyeDirection=normalize(sciP-viewLocal);
   vec3 surfaceDir=scLocalOf(inverseTransformDirection(normal,viewMatrix));
   vec3 mirrorDir=reflect(eyeDirection,surfaceDir);
   float grazing=1.-abs(dot(eyeDirection,surfaceDir));
   float scFresnel=grazing*grazing;
`;
const patches={
 glass:`
   int fieldId=sciFacadeAt(sciP,surfaceDir);
   vec2 panes=vec2(max(1.,floor(scOpening.x/1.40+.5)),1.);
   vec2 panelUv=fract(scUv*panes);
   vec2 curved=panelUv*2.-1.;
   vec2 bow=curved*(1.-.39*curved.yx*curved.yx)*(.0047+.0097*scId);
   bow+=sin((panelUv+.048*scId)*6.283185)*.0055;
   bow+=.0043*sin(vec2(scId*98.3,scId*73.2)+floor(scUv*panes).x*4.795);
   vec3 reflectedDir=normalize(mirrorDir+vec3(bow.x*surfaceDir.z,bow.y,-bow.x*surfaceDir.x));
   vec3 nearby=scReadMirror(fieldId,sciP,reflectedDir,sciNight,.318);
   float sunIncidence=max(0.,dot(surfaceDir,scLocalOf(scLightDirection)));
   float gain=smoothstep(.02,.512,sunIncidence)*(1.-scOvercast*.78)*(1.-sciNight);
   float coefficient=(.184+.379*scFresnel)*(.523+.477*scBorder);
   float band=(1.-smoothstep(.767,.827,scUv.y))*smoothstep(.063,.111,scUv.y);
   vec3 filterColor=mix(vec3(.751,.895,.902),vec3(.954,.987,1.),gain);
   outgoingLight*=mix(vec3(.481,.665,.704),vec3(.964),sciNight)*(.655+.345*band);
   float upper=smoothstep(8.1,10.4,sciP.y);
   float panelVariation=.894+.146*scId+.034*sin(63.28*scId+floor(scUv*panes).x);
   float plate=smoothstep(.17,.33,abs(surfaceDir.z));
   float rail=smoothstep(20.976,21.231,sciP.y);
   float bridgeTint=(1.-smoothstep(15.382,16.019,sciP.y))*smoothstep(142.,145.,sciP.z);
   float frontage=smoothstep(-1.836,.013,sciP.z)*(1.-smoothstep(1.67,4.084,sciP.z))*plate;
   float shelter=smoothstep(7.732,8.397,sciP.y)*(1.-smoothstep(21.278,21.524,sciP.y));
   float reveal=smoothstep(.12,.77,scUv.y);
   float roofSlice=1.-smoothstep(.67,.89,scUv.y);
   float stiff=clamp(.732+.347*roofSlice,.67,1.103);
   float under=.591+.407*upper;
   float roomPanes=(.26+.116*scId+reveal*.171)*shelter+.27;
   float surfaceDensity=(.869+.077*scId)*stiff*(1.-.281*bridgeTint);
   float middle=frontage*smoothstep(12.62,12.736,sciP.y)*(1.-smoothstep(16.716,16.933,sciP.y));
   surfaceDensity*=1.-middle*.064;
   vec3 plateTint=mix(vec3(.811,.833,.818),vec3(.811,.816,.738),frontage);
   // The real low-e units darken at the transoms. Separate the subdued
   // transmission of the occupied room from a sharper outdoor reflection.
   outgoingLight*=mix(plateTint*(.44+.37*roomPanes)*under,vec3(.948),sciNight);
   float highScreens=smoothstep(82.7,88.39,sciP.x)*smoothstep(89.,91.3,sciP.z)*(1.-smoothstep(144.5,148.37,sciP.z))*upper;
   // Iron-tinted bronze glazing behind the dense sandy fins, neutral low-e
   // glazing on the north face and light passing the clear parapet strip.
   float highShelf=smoothstep(21.58,22.2,sciP.y)*frontage;
   outgoingLight*=mix(vec3(1.),vec3(.48,.396,.279),highScreens*(1.-sciNight));
   filterColor=mix(filterColor,vec3(.625,.527,.413),highScreens);
   outgoingLight+=vec3(.054,.047,.033)*frontage*upper*(1.-sciNight)*stiff;
   outgoingLight+=vec3(.273,.311,.327)*highShelf*(1.-sciNight);
   float intensity=(.718+.192*upper+.404*gain-.305*sciNight)*surfaceDensity;
   intensity*=mix((.826+rail*.212)*(1.-.449*highScreens),1.,sciNight);
   outgoingLight+=min(nearby,vec3(5.17))*filterColor*coefficient*intensity*panelVariation;
   outgoingLight+=vec3(.052,.057,.047)*gain*(.49+.77*scId)*(.43+.57*band);

   // The cobalt insulated glass facing the university stone is distinct from
   // the bronze return to the north court. Sun on the fins leaves the glazing
   // cool. The field direction is in the local axes of each pane.
   float southGlass=smoothstep(167.,171.4,sciP.z);
   float colonnade=smoothstep(140.9,144.4,sciP.z)*(1.-smoothstep(94.4,96.4,sciP.x))*smoothstep(76.,78.,sciP.x);
   float rear=highScreens*smoothstep(119.4,121.,sciP.z);
   float field=max(max(colonnade,southGlass),rear);
   if(field>.002){
     float skyView=smoothstep(.05,.32,reflectedDir.y);
     float facing=clamp(dot(surfaceDir,-eyeDirection),0.,1.);
     float grazing2=pow(1.-facing,5.);
     float panelT=.918+.124*scId+.066*sin(floor(scUv.x*panes.x)*42.33+scId*193.2);
     float clearSky=(1.-scOvercast);
     vec3 tBlue=mix(vec3(.376,.61,.694),vec3(.58,.817,.937),rear);
     vec3 tLow=mix(vec3(.19,.383,.493),vec3(.04,.074,.105),gain*.21);
     float lightShelf=mix(.319,1.,band);
     vec3 room=outgoingLight*tLow*(.24+.47*lightShelf);
     vec3 bounce=min(vec3(4.741),nearby)*tBlue;
     float reflectedFlux=(.14+.53*grazing2)*(.65+.35*scBorder);
     // Two panes, offset by the small slope difference of the second face.
     float courtyard=1.-smoothstep(.215,.739,reflectedDir.y);
     vec3 returnRay=normalize(reflectedDir+vec3(.0031*surfaceDir.z,-.0042,-.0031*surfaceDir.x));
     if(courtyard>.25)bounce=mix(bounce,min(vec3(4.23),scReadMirror(fieldId,sciP,returnRay,sciNight,.726))*tBlue,.123*courtyard);
     vec3 reflected=bounce*reflectedFlux*panelT*(.797+.21*lightShelf);
     vec3 interior=vec3(.012,.021,.029)*(.63+.4*scId)*lightShelf*(.38+.62*clearSky);
     vec3 insulating=room+reflected+interior;
     // More sky is visible in the southern tower where the incident sun is oblique.
     insulating+=rear*clearSky*vec3(.068,.166,.266)*(.53+.7*skyView)*lightShelf;
     outgoingLight=mix(outgoingLight,insulating,field*(1.-sciNight)*(.954-.117*scOvercast));
   }

 `,
 window:`
   bool covered=viewLocal.y<8.49&&((viewLocal.x>35.86&&viewLocal.x<55.153&&viewLocal.z>63.45&&viewLocal.z<130.61)
       ||(viewLocal.x>90.379&&viewLocal.x<112.75&&viewLocal.z>69.524&&viewLocal.z<141.97)
       ||(viewLocal.x>55.145&&viewLocal.x<90.431&&viewLocal.z>84.211&&viewLocal.z<101.519));
   covered=covered||(viewLocal.y>7.929&&viewLocal.y<16.129&&viewLocal.x>89.141&&viewLocal.x<113.5&&viewLocal.z>57.6&&viewLocal.z<141.404);
   int fieldId=covered?sciRoomAt(sciP):sciFacadeAt(sciP,surfaceDir);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.454);
   outgoingLight=mix(outgoingLight,nearby*vec3(.79,.921,.964),.44+.24*scFresnel);
   diffuseColor.a=clamp(.194+.416*scFresnel,.16,.64);
 `,
 marble:`
   if(abs(surfaceDir.y)>.76){
     int fieldId=sciRoomAt(sciP);
     vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,1.52);
     float glossy=.089+.34*scFresnel;
     outgoingLight=mix(outgoingLight,nearby*vec3(.994,.966,.91),glossy);
   }
 `,
 essWalnut:`
   if(surfaceDir.y>.419){
      vec3 ref=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.82);
      outgoingLight=mix(outgoingLight,ref*vec3(1.,.886,.811),.057+.221*scFresnel);
   }
 `,
 essChrome:`
   if(sciP.y>8.264){
      vec3 ref=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,.966);
      outgoingLight=mix(outgoingLight,ref*vec3(.996,.975,.963),.31+.251*scFresnel);
   }
 `,
 essLacquer:`
   if(surfaceDir.y>.63&&sciP.y>8.512){
      vec3 ref=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.658);
      outgoingLight=mix(outgoingLight,ref*vec3(1.,.936,.896),.048+.241*scFresnel);
   }
 `,
 essTile:`
   if(surfaceDir.y>.93){
      vec3 ref=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.97);
      outgoingLight=mix(outgoingLight,ref*vec3(.95,.98,.99),.062+.244*scFresnel);
   }
 `,
 honey:`
   if(surfaceDir.y>.84&&sciP.y<2.04&&sciP.x>45.37&&sciP.z>68.44&&sciP.z<141.91){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.16);
     outgoingLight=mix(outgoingLight,nearby*vec3(1.,.86,.74),.034+.147*scFresnel);
   }
 `
};
export function reflection(k,bytes){
 if(!bytes?.byteLength)return null;
 const {T}=k;
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
 const ready={value:0},map=new T.TextureLoader();
 let resolve;
 k.out.reflectionsReady=new Promise(ok=>resolve=ok);
 function end(q){URL.revokeObjectURL(url);ready.value=q;resolve(q)}
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='理学院日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const coords=index=>({value:rooms.map(r=>new T.Vector3(...r[index]))});
 const sky=k.climate?.sky?.material?.uniforms;
 const uniforms={scLightDirection:sky?.solarRay??{value:new T.Vector3(.1,.9,.38)},scOvercast:sky?.cloudy??{value:.05},scProbeImages:{value:texture},scProbeCenter:coords(0),scProbeLow:coords(1),scProbeHigh:coords(2),scImageReady:ready};
 return {uniforms,fragment:reflectionField(k,uniforms,fragment),shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
