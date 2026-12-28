import {rooms} from './probes.js';
import {A,B,C,D} from './frame.js';
function local(name,f){
 const a=[f.x,f.z,Math.cos(f.a),Math.sin(f.a)].map(v=>v.toFixed(9));
 return 'vec2 '+name+'(vec3 p){vec2 r=p.xz-vec2('+a[0]+','+a[1]+');return vec2(dot(r,vec2('+a[2]+','+(-a[3]).toFixed(9)+')),dot(r,vec2('+a[3]+','+a[2]+')));}'
}
const fragment=`
 uniform sampler2D scProbeImages;
 uniform vec4 scProbeCenter[${rooms.length}];
 uniform vec4 scProbeLow[${rooms.length}];
 uniform vec3 scProbeHigh[${rooms.length}];
 uniform float scImageReady;

 ${local('lwA',A)}
 ${local('lwB',B)}
 ${local('lwC',C)}
 ${local('lwD',D)}
 int wingsAt(vec3 p){
    if(p.z > 236.61+.072*(p.x+464.))return 24;
    if(p.z > 164.56+.238*(p.x+449.))return 16;
    if(p.z > 105.36+.521*(p.x+392.))return 8;
    return 0;
 }
 vec2 grid(int wing,vec3 p){
    return wing==0?lwA(p):wing==8?lwB(p):wing==16?lwC(p):lwD(p);
 }
 bool scRect(vec2 q,vec4 r){
   return all(greaterThan(q,r.xy))&&all(lessThan(q,r.zw));
 }
 int sciFacadeAt(vec3 p){
    int n=wingsAt(p);
    vec2 q=grid(n,p);
    if(n==0){
       if(q.x>61.01)return 0;
       if(q.y<1.44)return 1;
       if(q.y>64.9)return 2;
       if(q.x<18.12)return 3;
       return p.y>6.42?4:5;
    }
    if(q.x>(p.y>4.972?80.5:69.05))return n;
    if(q.y<4.7)return n+1;
    if(q.y>32.74)return n+2;
    if(q.x<4.4)return n+3;
    return n+5;
 }
 bool sciIndoors(vec3 p){
    int n=wingsAt(p);
    vec2 q=grid(n,p);
    if(n==0)return scRect(q,vec4(.21,.095,p.y<5.74?61.05:65.15,66.27))&&q.x>max(.24,min(17.74,25.846-.39*q.y));
    return scRect(q,vec4(.21,p.y<4.7?4.46:.197,p.y<4.7?(n==8?77.841:70.19):81.959,p.y<4.7?33.:37.59));
 }
 int sciRoomAt(vec3 p){
    int n=wingsAt(p);
    vec2 q=grid(n,p);
    if(n==0){
       if(p.y<6.492)return scRect(q,vec4(18.596,18.778,44.704,43.381))?6:5;
       if(p.y<11.271&&scRect(q,vec4(26.56,23.856,32.896,29.884)))return 7;
       return 4;
    }
    if(n==8){
      if(p.y>9.408&&q.y<7.457&&q.x>41.02&&q.x<56.643)return p.y>13.695?15:14;
      return q.x>57.236?12:13;
    }
    if(q.y<14.357&&q.x>28.66&&q.x<44.23){
      if(n==16)return p.y>12.83?23:22;
      return p.y>17.95?31:30;
    }
    return n+(q.x>57.242?4:5);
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
 glass:`
   int fieldId=sciFacadeAt(sciP);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.669);
   float coefficient=(.117+.303*scFresnel)*(.49+.51*scBorder);
   // Deeply recessed slot windows of Research Building 2 have shaded jambs.
   if(fieldId==8)coefficient*=.396+.59*scFresnel;
   outgoingLight*=.704+.198*sciNight;
   outgoingLight+=min(nearby,vec3(2.2))*vec3(.77,.93,.968)*coefficient*(1.-.35*sciNight);
 `,
 window:`
   bool covered=sciIndoors(viewLocal);
   int fieldId=covered?sciRoomAt(sciP):sciFacadeAt(sciP);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.642);
   outgoingLight=mix(outgoingLight,nearby*vec3(.854,.929,.979),.424+.353*scFresnel);
   float porch=covered?0.:1.-smoothstep(4.44,6.07,sciP.y);
   float tint=porch*(1.-.874*sciNight);
   float recessed=fieldId>=8&&grid(wingsAt(sciP),sciP).x>67.45?tint:0.;
   outgoingLight*=mix(vec3(1.),vec3(.142,.184,.181),tint)*(1.-.54*recessed);
   diffuseColor.a=clamp((covered?.218:.416)+.38*tint+.035*recessed+.345*scFresnel,.193,.88);
 `,
 pool:`
   int fieldId=sciRoomAt(sciP);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.832);
   outgoingLight=mix(outgoingLight,nearby*vec3(.736,.914,.963),.286+.655*scFresnel);
   diffuseColor.a=.643+.32*scFresnel;
 `,
 marble:`
   if(surfaceDir.y>.79){
     int fieldId=sciRoomAt(sciP);
     bool lobby=(fieldId==4||fieldId==5||fieldId%8==4||fieldId%8==5);
     vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,lobby?1.473:1.747);
     float glossy=lobby?.093+.29*scFresnel:.054+.168*scFresnel;
     outgoingLight=mix(outgoingLight,nearby*vec3(.991,.954,.908),glossy);
   }
 `,
 honey:`
   if(surfaceDir.y>.84){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.061);
     outgoingLight=mix(outgoingLight,nearby*vec3(1.,.888,.77),.035+.116*scFresnel);
   }
 `,
 rail:`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.225);
   outgoingLight=mix(outgoingLight,nearby*vec3(.862,.88,.906),.122+.313*scFresnel);
 `,
 auburn:`
   if(surfaceDir.y>.86){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,3.19);
     outgoingLight=mix(outgoingLight,nearby*vec3(.973,.841,.767),.052+.136*scFresnel);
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
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='西区科研楼日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const centers={value:rooms.map(r=>new T.Vector4(...r[0],r[3]))};
 const lows={value:rooms.map(r=>new T.Vector4(...r[1],r[4]))};
 const highs={value:rooms.map(r=>new T.Vector3(...r[2]))};
 return {uniforms:{scProbeImages:{value:texture},scProbeCenter:centers,scProbeLow:lows,scProbeHigh:highs,scImageReady:ready},
   fragment,shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
