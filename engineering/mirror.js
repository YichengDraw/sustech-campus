import {reflectionField} from '../science/glazing.js';
import {rooms} from './probes.js';
// Day and night HDR probes projected onto each room envelope. Exterior reflections on the
// windows and interior reflections on the surrounding marble use separate probe regions.
const fragment=`
 uniform sampler2D scProbeImages;
 uniform vec3 scProbeCenter[72];
 uniform vec3 scProbeLow[72];
 uniform vec3 scProbeHigh[72];
 uniform float scImageReady;
 int sciFacadeAt(vec3 p,vec3 n){
   if(p.x>43.53&&p.x<124.22&&p.y<6.141&&p.z<20.07){
     if(p.z<1.43)return 51;
     if(p.z>18.71)return p.x<87.68?52:53;
   }
   if(p.x<1.1&&p.z>3.8)return p.z<120.?16:17;
   if(p.z<1.1)return 21;
   if(p.z<104.98){
     if(p.x>110.78)return 22;
     if(p.x<23.11&&p.z<20.1)return 16;
     if(p.x<34.)return 18;
     return p.z<57.3?19:20;
   }
   if(p.z<138.1){
     if(p.x>113.66)return 30;
     if(p.x<23.87)return 31;
     return p.x<67.?23:24;
   }
   if(p.z>282.)return 29;
   if(p.z>196.&&p.x<.811*(p.z-191.49)+3.9)return 28;
   if(p.z>161.&&p.x>116.37+.724*(p.z-155.73))return 30;
   if(p.z>209.)return 27;
   if(p.x<4.61)return 17;
   return p.x<82.?25:26;
 }
 bool sciIndoors(vec3 p){
   if(p.x<.15)return false;
   if(p.y>41.94&&p.y<45.32&&p.z<76.31&&p.z>12.668&&p.x<12.78)return true;
   if(p.x>43.523&&p.x<124.182&&p.y<5.844&&p.z>.019&&p.z<19.787)return true;
   if(p.z>106.3&&p.z<135.49)return p.x>13.36&&p.x<20.29&&p.y>10.33;
   if(p.z<135.49)return p.x<23.799&&p.z>19.87;
   if(p.x<23.38)return p.z<192.91;
   if(p.x<97.99)return p.z>=147.52&&p.z<153.71&&p.y<10.44;
   return p.x<125.14&&p.z<159.92&&p.y<10.82;
 }
 int sciRoomAt(vec3 p){
   if(p.y>15.001&&p.y<18.591&&p.z>179.969&&p.z<186.446&&p.x>.166&&p.x<10.644){
     if(p.x>7.083)return p.z>183.15?67:66;
     if(p.x>3.921)return p.z>183.15?69:68;
     return p.z>183.15?71:70;
   }
   if(p.y>19.482&&p.y<23.474&&p.z>51.753&&p.z<65.932&&p.x>.353&&p.x<10.541){
     if(p.z<55.271)return p.x>5.1?61:60;
     if(p.z<59.822)return p.x>5.1?63:62;
     return p.z<62.652?64:65;
   }
   if(p.y>33.01&&p.y<36.843&&p.z>52.69&&p.z<66.652&&p.x>.438&&p.x<10.415){
     if(p.z<56.411)return p.x<5.812?54:55;
     if(p.z>63.27)return 58;
     if(p.z<59.284&&p.x>5.241)return 59;
     return p.x>5.561?57:56;
   }
   if(p.y>41.94&&p.z<75.5&&p.x<12.98&&p.z>12.32)return p.x<9.53&&p.z<26.464?48:49;
   if(p.x>43.523&&p.x<124.418&&p.z<19.939&&p.y<5.979){
      if(p.x<54.684)return p.z<10.905?50:36;
      if(p.x<86.589)return p.z<14.14?(p.x<70.61?43:44):(p.x<70.61?37:38);
      if(p.x<90.51)return 39;
      if(p.x<105.081)return p.z>15.761?40:(p.z<8.23?45:46);
      if(p.x<109.22)return 41;
      return p.z<10.94?47:42;
   }
   if(p.z<26.56)return 34;
   if(p.z>210.)return 35;
   if(p.z>106.06&&p.z<135.37)return 7;
   if(p.z<106.06){
     if(p.y<5.98){
       if(p.z>73.48)return 0;
       if(p.x<10.12)return 33;
       return p.z<58.67?10:11;
     }
     return p.z<68.29&&p.y<15.36?8:15;
   }
   if(p.x>97.92){
     if(.84623*(p.x-119.71)+.53281*(p.z-143.62)>.064)return 32;
     return p.y<5.85?3:6;
   }
   if(p.x>23.48)return p.y<5.76?4:5;
   if(p.y>30.86){
     if(p.z<154.27&&p.x<17.46)return 12;
     if(p.z<162.094&&p.x<13.791)return 13;
     return 14;
   }
   if(p.z>169.94&&p.y>13.05&&p.y<24.087)return 9;
   if(p.z<150.226&&p.y<5.9)return 2;
   return 1;
 }
 vec3 scReadMirror(int room,vec3 p,vec3 dir,float night,float lod){
   vec3 safeDir=dir+vec3(.000018);
   vec3 lo=scProbeLow[room],hi=scProbeHigh[room];
   vec3 bound=mix(lo,hi,step(vec3(.0),safeDir));
   vec3 pos=clamp(p,lo+.14,hi-.14);
   vec3 reach=(bound-pos)/safeDir;
   float depth=max(.72,min(reach.x,min(reach.y,reach.z)));
   vec3 look=normalize(pos+dir*depth-scProbeCenter[room]);
   return shResolve(pos-scProbeCenter[room],dir,look,night,vec2(float(room%6),float(room/6)),vec2(1./6.,${3/rooms.length}),lod);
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
const enamel=`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.62);
   outgoingLight=mix(outgoingLight,nearby*vec3(.962,.889,.801),.046+.148*scFresnel);
`;
const patches={
 glass:`
   int fieldId=sciFacadeAt(sciP,surfaceDir);
   vec2 bow=sin((scUv+.053*scId)*6.28318)*(.0017+.0023*scId);
   vec3 reflectedDir=normalize(mirrorDir+vec3(bow.x*surfaceDir.z,bow.y,-bow.x*surfaceDir.x));
   vec3 nearby=scReadMirror(fieldId,sciP,reflectedDir,sciNight,.427);
   float coated=smoothstep(9.83,16.54,sciP.y);
   float facing=1.-grazing;
   float glaze=(.061+.132*scFresnel)*(.4+.6*scBorder)*mix(.747,1.,coated);
   float washed=1.-.263*sciNight;
   vec3 steelBlue=mix(vec3(.423,.52,.559),vec3(.366,.428,.466),coated);
   outgoingLight*=mix(steelBlue,vec3(.988),smoothstep(.043,.561,sciNight));
   outgoingLight+=min(nearby,vec3(2.37))*vec3(.764,.835,.862)*glaze*washed;
   // Cool sky return on the upper half of a recessed pane. At an aerial
   // viewing angle the same glass sees the pavement rather than open sky.
   float clearReturn=smoothstep(.045,.48,reflectedDir.y)*smoothstep(.03,.48,scUv.y);
   outgoingLight+=min(nearby,vec3(2.37))*vec3(.009,.042,.083)
      *clearReturn*(1.-sciNight)*(.26+.74*scBorder)*(.61+.39*coated);
   // The top rail shades the opening, leaving the lower pane clear.
   float cove=1.-smoothstep(.282,.628+scPixel*.24,(1.-scUv.y)*scOpening.y);
   outgoingLight*=1.-cove*(.781-.316*sciNight)*(.91+.09*facing);
   float skyShade=1.-(.111+.083*scId)*coated*(1.-sciNight);
   outgoingLight*=mix(skyShade,1.,scFresnel);
 `,
 window:`
   bool covered=sciIndoors(viewLocal);
   int fieldId=covered?sciRoomAt(sciP):sciFacadeAt(sciP,surfaceDir);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.598);
   outgoingLight=mix(outgoingLight,nearby*vec3(.789,.928,.968),.395+.31*scFresnel);
   diffuseColor.a=clamp(.208+.415*scFresnel,.18,.63);
 `,
 coolPane:`
   int fieldId=sciFacadeAt(sciP,surfaceDir);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.731);
   outgoingLight=mix(outgoingLight,nearby*vec3(.709,.886,.973),.564+.212*scFresnel);
   diffuseColor.a=.337+.381*scFresnel;
 `,
 maeResin:`
   vec3 nearby=scReadMirror(47,sciP,mirrorDir,sciNight,.377);
   outgoingLight=mix(outgoingLight,nearby*vec3(.994,.985,.974),.054+.242*scFresnel);
 `,
 maeNavy:`
   vec3 nearby=scReadMirror(47,sciP,mirrorDir,sciNight,.493);
   outgoingLight=mix(outgoingLight,nearby*vec3(.839,.903,.963),.042+.189*scFresnel);
 `,
 maeStone:`
   if(surfaceDir.y>.69){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.36);
     outgoingLight=mix(outgoingLight,nearby*vec3(.996,.982,.965),.061+.157*scFresnel);
   }
 `,
 marble:`
   if(surfaceDir.y>.79){
     int fieldId=sciRoomAt(sciP);
     bool lobby=(fieldId==0||fieldId==1||fieldId==3);
     vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,lobby?1.172:1.727);
     float glossy=lobby?.148+.393*scFresnel:.068+.218*scFresnel;
     outgoingLight=mix(outgoingLight,nearby*vec3(.994,.954,.923),glossy);
   }
 `,
 honey:`
   if(surfaceDir.y>.84&&sciP.x<23.98){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.014);
     outgoingLight=mix(outgoingLight,nearby*vec3(1.,.86,.74),.029+.121*scFresnel);
   }
 `,


 cseMetal:`
    vec3 reflected=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,.746);
    outgoingLight=mix(outgoingLight,reflected*vec3(.928,.951,1.025),.652+.266*scFresnel);
 `,
 cseLeather:`
    vec3 chair=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.424);
    outgoingLight=mix(outgoingLight,chair*vec3(.628,.641,.673),.023+.189*scFresnel);
 `,
 cseOak:`
    vec3 top=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.648);
    outgoingLight=mix(outgoingLight,top*vec3(.984,.915,.828),.046+.226*scFresnel);
 `,
 meeChrome:`
    vec3 member=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,.834);
    outgoingLight=mix(outgoingLight,member*vec3(1.018,1.036,1.045),.472+.267*scFresnel);
 `,
 meeTable:`
    vec3 board=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.511);
    outgoingLight=mix(outgoingLight,board*vec3(.823,.761,.726),.05+.226*scFresnel);
 `,
 crimson:enamel,amber:enamel,
 auburn:`
   if(surfaceDir.y>.86){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.821);
     bool desk=sciP.x<10.42&&sciP.z<66.66&&sciP.z>56.32&&sciP.y>33.56&&sciP.y<34.24;
     outgoingLight=mix(outgoingLight,nearby*vec3(.98,.81,.723),desk?.053+.198*scFresnel:.038+.093*scFresnel);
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
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='工学院日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const coords=index=>({value:rooms.map(r=>new T.Vector3(...r[index]))});
 const uniforms={scProbeImages:{value:texture},scProbeCenter:coords(0),scProbeLow:coords(1),scProbeHigh:coords(2),scImageReady:ready};
 return {uniforms,fragment:reflectionField(k,uniforms,fragment),shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
