import {reflectionField} from '../science/glazing.js';
import {rooms} from './probes.js';
// Day and night HDR probes projected onto each room envelope. Exterior reflections on the
// windows and interior reflections on the surrounding materials use separate probe regions.
const fragment=`
 uniform sampler2D scProbeImages;
 uniform vec3 scProbeCenter[24];
 uniform vec3 scProbeLow[24];
 uniform vec3 scProbeHigh[24];
 uniform float scImageReady;

 int sciFacadeAt(vec3 p,vec3 n){
   if(p.z<-4.73){
     if(p.x>18.16&&p.x<26.27&&p.z<-20.21&&p.z>-27.6)return 2;
     if(p.z<-37.1||p.z<-32.1&&n.z<-.49)return 9;
     if(p.x<8.69||n.x<-.53)return 7;
     if(p.x>35.4||n.x>.53)return 8;
     return 6;
   }
   if(p.x<6.08)return p.z<41.?16:17;
   if(p.z<.821)return 22;
   if(p.z>79.61)return 18;
   if(p.x>29.31)return p.z<40.?21:19;
   if(p.z<14.11)return 23;
   if(p.z<32.1)return 21;
   if(p.z>62.)return 19;
   return 20;
 }
 bool sciIndoors(vec3 p){
   if(p.z<0.)return p.z<-8.41&&p.z>-39.43&&p.x>7.38&&p.x<37.29&&p.y<10.545;
   if(p.x<5.39||p.z>80.48||p.y>9.4)return false;
   return p.x<15.21||p.x<30.002&&(p.z>61.62||p.z>13.69&&p.z<32.61);
 }
 int sciRoomAt(vec3 p){
   if(p.z<-4.736){
     if(p.y>5.44){
       if(p.x>29.58&&p.z>-31.13&&p.z<-18.33)return 4;
       return p.z<-26.26?5:3;
     }
     if(p.x>18.43&&p.x<25.91&&p.z<-20.41&&p.z>-27.21)return 2;
     return p.z<-20.72?1:0;
   }
   if(p.z>71.98&&p.x>11.07)return p.y>6.111?14:p.y>3.121?13:12;
   if(p.z<21.902&&p.x>11.233&&p.y<3.218)return 10;
   return p.z>29.51?11:15;
 }
 vec3 scReadMirror(int room,vec3 p,vec3 dir,float night,float lod){
   vec3 safeDir=dir+vec3(.000018);
   vec3 lo=scProbeLow[room],hi=scProbeHigh[room];
   vec3 bound=mix(lo,hi,step(vec3(.0),safeDir));
   vec3 pos=clamp(p,lo+.14,hi-.14);
   vec3 reach=(bound-pos)/safeDir;
   float depth=max(.72,min(reach.x,min(reach.y,reach.z)));
   vec3 look=normalize(pos+dir*depth-scProbeCenter[room]);
   return shResolve(pos-scProbeCenter[room],dir,look,night,vec2(float(room%4),float(room/4)),vec2(.25,${2/rooms.length}),lod);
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
   vec2 bow=sin((scUv+.044*scId)*6.28318)*(.0014+.0026*scId);
   vec3 reflectedDir=normalize(mirrorDir+vec3(bow.x*surfaceDir.z,bow.y,-bow.x*surfaceDir.x));
   vec3 nearby=scReadMirror(fieldId,sciP,reflectedDir,sciNight,.454);
   float coef=(.221+.328*scFresnel)*(.27+.73*scBorder)*mix(1.,.76,sciNight);
   outgoingLight*=mix(vec3(.527,.688,.748),vec3(.922,.972,1.),sciNight);
   outgoingLight+=min(nearby,vec3(2.18))*vec3(.589,.818,.938)*coef;
  `,
  window:`
   bool covered=sciIndoors(viewLocal);
   bool ward=sciP.z<0.;
   int id=covered?sciRoomAt(sciP):sciFacadeAt(sciP,surfaceDir);
   vec3 nearby=scReadMirror(id,sciP,mirrorDir,sciNight,.487);
   float base=covered?.334:ward?.629:.566;
   float density=covered?.157:ward?.354:.321;
   outgoingLight=mix(outgoingLight,nearby*vec3(.758,.902,.973),base+.269*scFresnel);
   diffuseColor.a=clamp(density+.421*scFresnel-.053*sciNight,.113,.784);
  `,
  marble:`
   if(surfaceDir.y>.871){
     vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.313);
     outgoingLight=mix(outgoingLight,nearby*vec3(.983,.942,.907),.111+.268*scFresnel);
   }
  `,
  topping:`
    if(surfaceDir.y>.731&&sciP.z<-8.643&&sciP.y>.31){
      vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,2.372);
      outgoingLight=mix(outgoingLight,nearby*vec3(.961,.907,.852),.023+.093*scFresnel);
    }
  `,
  woodBoard:`
    if(surfaceDir.y>.85&&sciP.y>.727&&sciIndoors(sciP)){
      vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,1.874);
      outgoingLight=mix(outgoingLight,nearby*vec3(.93,.824,.699),.043+.107*scFresnel);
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
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='二号门与医院附楼 · 昼夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const coords=index=>({value:rooms.map(r=>new T.Vector3(...r[index]))});
 const uniforms={scProbeImages:{value:texture},scProbeCenter:coords(0),scProbeLow:coords(1),scProbeHigh:coords(2),scImageReady:ready};
 return {uniforms,fragment:reflectionField(k,uniforms,fragment),shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
