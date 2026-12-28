import {reflectionField} from '../science/glazing.js';
import {rooms} from './probes.js';
import {admin,west,east} from './frame.js';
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
 ${local('scOffice',admin)}
 ${local('scWest',west)}
 ${local('scEast',east)}
 int sciFacadeAt(vec3 p){
    if(p.z < -36.32){
      vec2 a=scOffice(p);
      if(a.y<.72)return 43;
      if(a.x<.8)return 42;
      if(a.x>69.736)return 41;
      if(a.y>45.874)return 40;
      if(a.y<29.31)return a.x>56.18?32:31;
      return a.x<23.55?36:29;
    }
    if(p.x < -3.145){
      vec2 a=scWest(p);
      if(a.y>12.95)return 20;
      return a.y < -18.71?16:10;
    }
    if(p.x > 45.73){
      vec2 a=scEast(p);
      if(a.y>12.95)return 21;
      return a.y < -18.71?17:14;
    }
    if(p.z>13.69)return 19;
    if(p.z < -18.74)return 18;
    return 7;
 }
 bool scRect(vec2 q,vec4 r){
   return all(greaterThan(q,r.xy))&&all(lessThan(q,r.zw));
 }
 bool sciIndoors(vec3 p){
    if(p.z < -36.32){
      vec2 a=scOffice(p);
      return scRect(a,vec4(.06,.14,70.206,18.11))||scRect(a,vec4(.138,18.03,17.846,47.11))||
        scRect(a,vec4(25.793,29.261,69.89,47.125))||scRect(a,vec4(52.351,17.857,58.084,30.998));
    }
    vec2 a=p.x < -3.145?scWest(p):p.x>45.73?scEast(p):p.xz;
    return scRect(a,vec4(0.,.118,40.45,14.17))||scRect(a,vec4(0.,-20.879,40.45,-11.914));
 }
 int sciRoomAt(vec3 p){
    if(p.z < -36.32){
      vec2 a=scOffice(p);
      if(p.y>12.131){
        if(a.y>18.022&&a.x<17.89)return 39;
        if(a.x>17.79&&a.x<26.31&&a.y>10.49)return 28;
        return a.y<11.01?38:39;
      }
      if(p.y>7.708){
        if(scRect(a,vec4(.024,29.016,14.028,41.686)))return 26;
        if(scRect(a,vec4(30.616,.023,44.364,7.741)))return 27;
        if(a.y<10.92)return 38;
        return a.x<26.57?36:37;
      }
      if(scRect(a,vec4(29.989,.07,49.318,13.148)))return a.x>44.784?25:24;
      if(a.y<13.208&&a.x<26.477)return 35;
      if(a.y<18.124)return 33;
      if(a.x<18.163)return 34;
      if(a.y<29.152)return a.x<56.279?31:32;
      if(a.y<35.145)return 30;
      return 29;
    }
    if(p.x < -3.145){
      vec2 a=scWest(p);
      if(a.y < -11.886)return 8;
      if(a.y < -.08)return 10;
      return p.y>10.029&&a.y<6.017?11:9;
    }
    if(p.x > 45.73){
      vec2 a=scEast(p);
      if(a.y < -11.812){
        if(a.x<28.51||p.y>1.7)return 12;
        if(a.y< -18.64)return 46;
        if(a.y> -14.365)return 47;
        return a.x<33.12?44:45;
      }
      if(a.y < -.08)return 14;
      return p.y>6.074&&a.y<6.086?15:13;
    }
    if(p.z < -13.567)return p.x<24.29?(p.x<12.619?5:4):6;
    if(p.z < -.17)return 7;
    if(p.x>40.473)return 22;
    if(p.y>8.048&&p.z>8.699)return 3;
    if(p.y>4.076)return 23;
    if(p.z>6.507)return 2;
    return p.x<24.266?0:1;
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
   return shResolve(vec3(c*pos.x+s*pos.z,pos.y,-s*pos.x+c*pos.z),dir,look,light,vec2(float(room%4),float(room/4)),vec2(.25,${2/rooms.length}),lod);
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
   float coefficient=(.143+.318*scFresnel)*(.61+.39*scBorder);
   outgoingLight*=.704+.198*sciNight;
   outgoingLight+=min(nearby,vec3(2.2))*vec3(.77,.93,.968)*coefficient*(1.-.35*sciNight);
 `,
 window:`
   bool covered=sciIndoors(viewLocal);
   int fieldId=covered?sciRoomAt(sciP):sciFacadeAt(sciP);
   vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,.642);
   if(covered){
      outgoingLight=mix(outgoingLight,nearby*vec3(.854,.929,.979),.424+.353*scFresnel);
      diffuseColor.a=clamp(.19+.468*scFresnel,.17,.676);
   }else{
      outgoingLight=vec3(.003,.009,.012)+nearby*vec3(.669,.826,.932)*(.249+.452*scFresnel);
      diffuseColor.a=mix(.679,.401,sciNight)+.244*scFresnel;
   }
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
     bool lobby=(fieldId==1||fieldId>=29&&fieldId<=38);
     vec3 nearby=scReadMirror(fieldId,sciP,mirrorDir,sciNight,lobby?1.473:1.747);
     float glossy=lobby?.093+.29*scFresnel:.054+.168*scFresnel;
     outgoingLight=mix(outgoingLight,nearby*vec3(.991,.954,.908),glossy);
   }
 `,
 celadon:`
   vec3 nearby=scReadMirror(sciRoomAt(sciP),sciP,mirrorDir,sciNight,.794);
   outgoingLight=mix(outgoingLight,nearby*vec3(.89,.96,.91),.097+.415*scFresnel);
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
     outgoingLight=mix(outgoingLight,nearby*vec3(.973,.841,.767),.042+.118*scFresnel);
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
 const texture=map.load(url,()=>end(1),undefined,()=>end(0));texture.name='人文与办公楼日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const centers={value:rooms.map(r=>new T.Vector4(...r[0],r[3]))};
 const lows={value:rooms.map(r=>new T.Vector4(...r[1],r[4]))};
 const highs={value:rooms.map(r=>new T.Vector3(...r[2]))};
 const uniforms={scProbeImages:{value:texture},scProbeCenter:centers,scProbeLow:lows,scProbeHigh:highs,scImageReady:ready};
 return {uniforms,fragment:reflectionField(k,uniforms,fragment),shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
