import {signal} from '../src/base.js';
import {rooms} from './probes.js';
// Same logarithmic HDR format as the campus academic complex. Selection uses
// world coordinates, then parallax correction in each of the 24 local frames.
const fragment=`
 uniform sampler2D scProbeImages;
 uniform float sciDusk;
 uniform vec4 scProbeCenter[${rooms.length}];
 uniform vec4 scProbeLow[${rooms.length}];
 uniform vec3 scProbeHigh[${rooms.length}];
 uniform float scImageReady;
 vec2 scDistrict(vec3 p){
   return mat2(.9563048,.2923717,-.2923717,.9563048)*(p.xz-vec2(279.43,-335.01));
 }
 int sciFacadeAt(vec3 p){
   vec2 v=scDistrict(p);
   if(v.x>9.031)return v.y>85.?23:18;
   if(v.y<34.)return v.x < -52.?16:17;
   if(v.y<100.)return v.x < -58.?19:20;
   if(v.y>169.)return 22;
   return v.x > 1.7?23:21;
 }
 int sciRoomAt(vec3 p){
   vec2 v=scDistrict(p);
   if(v.y<33.) {
     if(v.x < -31.)return 8;
     if(v.y < -5.03&&v.x < -5.28)return 3;
     return v.y < 2.84?0:v.y < 13.9?1:2;
   }
   if(v.y < 83.){
     if(v.x < -45.53)return 6;
     if(v.x > -20.77)return 7;
     return v.y>46.61?4:5;
   }
   if(v.y<133.)return v.x < -33.?9:10;
   if(v.x < -33.)return v.x < -66.05?12:11;
   return v.x < -4.342?15:v.y < 157.622?13:14;
 }
 bool sciIndoors(vec3 p){
   int id=sciRoomAt(p);
   vec4 cen=scProbeCenter[id],low=scProbeLow[id];
   vec3 r=p-cen.xyz;r.xz=mat2(cen.w,low.w,-low.w,cen.w)*r.xz;
   return all(greaterThan(r,low.xyz)) && all(lessThan(r,scProbeHigh[id]));
 }
 vec3 scReadMirror(int room,vec3 p,vec3 dir,float light,float lod){
   vec4 center=scProbeCenter[room],low=scProbeLow[room];
   float c=center.w,s=low.w;
   mat2 toAxes=mat2(c,s,-s,c);
   vec3 r=p-center.xyz;
   r.xz=toAxes*r.xz;
   vec3 ray=dir;
   ray.xz=toAxes*ray.xz;
   vec3 lo=low.xyz,hi=scProbeHigh[room];
   vec3 pos=clamp(r,lo+.041,hi-.041);
   vec3 bound=mix(lo,hi,step(vec3(.0),ray));
   vec3 reach=(bound-pos)/(ray+vec3(.000019));
   float depth=max(.26,min(reach.x,min(reach.y,reach.z)));
   vec3 look=normalize(pos+ray*depth);
   look.xz=mat2(c,-s,s,c)*look.xz;
   vec2 angles=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
   angles=clamp(angles,vec2(.009,.018),vec2(.991,.982));
   vec2 uv=(vec2(float(room%4),float(room/4))+angles)*vec2(.25,${2/rooms.length});
   vec3 a=textureLod(scProbeImages,uv,lod).rgb;
   vec3 b=textureLod(scProbeImages,uv+vec2(0.,.5),lod).rgb;
   return (exp2(4.*mix(a,b,light))-1.)*.33333333;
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
 pane:`
   vec3 nearby=scReadMirror(sciFacadeAt(sciP),sciP,mirrorDir,sciNight,1.015);
   float coefficient=(.145+.337*scFresnel)*(1.-rim*.91);
   outgoingLight*=.75+.251*sciNight;
   outgoingLight+=min(nearby,vec3(2.16))*vec3(.796,.924,.996)*coefficient*(1.-.65*sciNight);
 `,
 window:`
   bool covered=sciIndoors(viewLocal);
   int fieldId=covered?sciRoomAt(sciP):sciFacadeAt(sciP);
   // Only the outside of the west-facing T3 entry and its shop window.
   // Use the existing planted-approach cubemap and preserve the view out.
   vec2 lobby=mat2(-.019895,-.999802,.999802,-.019895)*(sciP.xz-vec2(226.6095,-263.5383));
   bool porch=abs(lobby.x)<2.84 && abs(lobby.y)<1.06;
   bool bay=lobby.x>5.02 && lobby.x<8.60 && abs(lobby.y-1.532)<.142;
   float d=dot(viewLocal.xz-sciP.xz,vec2(-.999802,-.019895));
   bool outward=(porch||bay)&&sciP.y>32.8&&sciP.y<36.49&&d>.025;
   vec3 samplePoint=sciP,ray=mirrorDir;
   if(outward){
    // Use the adjoining courtyard canopy as a proxy for the street trees.
    // Shift the projected reflection along the narrow walk. Near-ground
    // rays otherwise hit the bottom of the distant probe behind the eye.
    fieldId=16;
    vec3 hedge=scProbeCenter[16].xyz;
    samplePoint=hedge+vec3(0.,(sciP.y-34.4)*1.57,(lobby.x-2.92)*1.89);
    ray.xz=mat2(.90258,.43052,-.43052,.90258)*ray.xz;
    ray.y=max(-.097,1.553*ray.y);
   }
   vec3 nearby=scReadMirror(fieldId,samplePoint,ray,sciNight,outward?.115:.537);
   outgoingLight=mix(outgoingLight,nearby*vec3(.851,.951,.99),.581+.348*scFresnel);
   diffuseColor.a=clamp(.161+.534*scFresnel+(covered?.082*sciNight:.061*(1.-sciNight)),.149,.729);
   if(sciRoomAt(sciP)==3)diffuseColor.a*=.623;
   if(covered&&sciRoomAt(sciP)!=3){
    float light=(1.-sciNight)*(1.-.811*sciDusk)*smoothstep(.581,1.539,length(sciP-viewLocal));
    float high=smoothstep(-.42,.21,eyeDirection.y);
    outgoingLight+=vec3(.871,.957,1.)*(.118+.291*high)*light;
    diffuseColor.a=mix(diffuseColor.a,.414,sciNight*.53);
   }
   if(outward){
    float facing=smoothstep(.025,.72,d)*(1.-.874*sciNight);
    float hood=smoothstep(34.45,35.81,sciP.y);
    vec3 trees=min(nearby,vec3(.88));
    float green=dot(trees,vec3(.213,.715,.072));
    vec3 garden=mix(trees,vec3(green),.343)*vec3(.552,.493,.462);
    outgoingLight=mix(outgoingLight,garden*(porch?.395+.765*hood:.976),facing*.968);
    diffuseColor.a=mix(diffuseColor.a,min(.994,(porch?.971:.924)+.046*hood+.061*scFresnel),facing);
   }
 `,
 tile:`
   if(surfaceDir.y>.77){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.821);
     outgoingLight=mix(outgoingLight,nearby*vec3(.987,.947,.908),.1+.305*scFresnel);
   }
 `,
 parquet:`
   if(surfaceDir.y>.77){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.713);
     outgoingLight=mix(outgoingLight,nearby*vec3(.99,.951,.921),.114+.34*scFresnel);
   }
 `,
 timber:`
   if(surfaceDir.y>.78){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.363);
     outgoingLight=mix(outgoingLight,nearby*vec3(.996,.884,.783),.059+.213*scFresnel);
   }
 `,
 steel:`
   int fieldId=sciIndoors(viewLocal)?sciRoomAt(sciP):sciFacadeAt(sciP);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,1.351);
   outgoingLight=mix(outgoingLight,nearby*vec3(.88,.912,.959),.203+.34*scFresnel);
 `,
 lacquer:`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.808);
   float polish=(.071+.21*scFresnel)*(.433+.567*abs(surfaceDir.y));
   outgoingLight=mix(outgoingLight,nearby*vec3(.978,.912,.821),polish);
   // Extend fine ceiling highlights beyond the angular sampling of the probes.
   if(surfaceDir.y>.92&&mirrorDir.y>.076&&sciRoomAt(sciP)<=2){
     float h=37.974-sciP.y;
     vec2 d=scDistrict(sciP+mirrorDir*(h/mirrorDir.y));
     vec2 site=mat2(.999941,.010822,-.010822,.999941)*d;
     vec2 cell=vec2(20.942/5.,34.167/8.);
     vec2 xy=site-vec2(-.016,5.604)+cell*vec2(2.5,4.);
     vec2 delta=abs(mod(xy,cell)-cell*.5)-vec2(.89,.99);
     float dist=length(sciP-viewLocal);
     float r=.123+.024*dist;
     float spec=exp(-dot(delta,delta)/(r*r));
     vec2 direction=mat2(.95308,.30270,-.30270,.95308)*mirrorDir.xz;
     vec2 dxy=delta*sign(mod(xy,cell)-cell*.5);
     float parallel=dot(dxy,direction);
     float room=1.-smoothstep(.965,1.002,max(abs(site.x+.016)/10.471,abs(site.y-5.604)/17.083));
     float sweep=exp(-(dot(dxy,dxy)-.934*parallel*parallel)/(r*r*1.44));
     float coating=mix(.837,1.083,fract(flSeed*11.93));
     outgoingLight+=vec3(.975,.692,.396)*room*(spec+.527*sweep)*coating*(.388+.279*scFresnel)/(1.+dist*.153);
     if(direction.x>.018){
       float span=(10.531-site.x)/direction.x;
       float reach=span+h/mirrorDir.y;
       float elevation=mirrorDir.y*reach+sciP.y-34.642;
       float z=site.y+span*direction.y;
       float pane=smoothstep(.076,1.32,elevation)*(1.-smoothstep(2.361,3.691,elevation));
       float day=(1.-sciNight)*(1.-.81*sciDusk);
       float edge=1.-smoothstep(14.984,18.,abs(z-5.651));
       float shade=.61+.39*smoothstep(.0,.148,abs(fract((z+4.803)/1.736)-.5));
       outgoingLight+=vec3(.981,.928,.717)*day*edge*shade*pane*(.088+.194*scFresnel);
     }
   }
 `,
 counter:`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.917);
   outgoingLight=mix(outgoingLight,nearby*vec3(.969,.946,.919),.053+.225*scFresnel);
 `,
 fitting:`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.363);
   outgoingLight=mix(outgoingLight,nearby*vec3(.977,.913,.861),.072+.217*scFresnel);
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
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='教职工生活区 · 日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const centers={value:rooms.map(r=>new T.Vector4(...r[0],r[3]))};
 const lows={value:rooms.map(r=>new T.Vector4(...r[1],r[4]))};
 const highs={value:rooms.map(r=>new T.Vector3(...r[2]))};
 return {uniforms:{sciDusk:signal.sky,scProbeImages:{value:texture},scProbeCenter:centers,scProbeLow:lows,scProbeHigh:highs,scImageReady:ready},
   fragment,shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
