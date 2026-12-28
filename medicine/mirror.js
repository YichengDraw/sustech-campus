import {reflectionField} from '../science/glazing.js';
import {rooms,columns} from './probes.js';
import {A,W} from './frame.js';
import {wing} from './teaching.js';
import {westHouse} from './housing.js';
import {dining} from './dining.js';

function axes(name,t){
 const [x,z,c,s,r]=[t.x,t.z,Math.cos(t.a),Math.sin(t.a),-Math.sin(t.a)].map(n=>n.toFixed(9));
 return 'vec2 '+name+'(vec3 p){vec2 q=p.xz-vec2('+x+','+z+');return vec2(dot(q,vec2('+c+','+r+')),dot(q,vec2('+s+','+c+')));}'
}
const fragment=`
 uniform sampler2D scProbeImages;
 uniform vec4 scProbeCenter[${rooms.length}];
 uniform vec4 scProbeLow[${rooms.length}];
 uniform vec3 scProbeHigh[${rooms.length}];
 uniform float scImageReady,mdTileY;
 ${axes('mdA',A)}
 ${axes('mdW',W)}
 ${axes('mdU',wing)}
 ${axes('mdG',westHouse)}
 ${axes('mdF',dining)}
 bool mdRect(vec2 q,vec4 r){return all(greaterThan(q,r.xy))&&all(lessThan(q,r.zw));}
 int mdResidence(vec3 p,bool exterior){
    vec2 a=mdG(p),c=mdF(p);
    if(mdRect(c,vec4(-1.92,-1.553,37.96,34.86))){
      if(!exterior&&p.y<16.19)return c.y<17.215?61:62;
      if(c.x<1.1)return 63;
      return c.y>13.3?56:59;
    }
    if(!exterior&&p.y<13.5){
      if(mdRect(a,vec4(-.42,-.241,36.75,18.193)))return 52;
      if(mdRect(a,vec4(47.676,.475,84.88,19.04)))return 53;
      if(mdRect(a,vec4(52.811,-58.17,89.96,-33.744)))return 54;
      if(a.y<-36.121&&a.x<43.64)return 55;
    }
    if(a.x>89.194)return 58;
    if(a.y>18.719)return 60;
    if(a.y< -57.116||a.y< -51.511&&a.x<47.86)return 59;
    return a.x<42.711?56:57;
 }
 int mdOutside(vec3 p){
    if(p.z< -146.238)return mdResidence(p,true);
    if(p.z< -107.56)return 51;
    float radius=length(p.xz);
    if(radius<12.08&&p.y<15.833)return p.y<10.341?0:1;
    vec2 a=mdA(p);
    if(mdRect(a,vec4(10.274,12.173,29.119,36.672)))return 17;
    if(radius<23.4&&p.y<21.448)return 2;
    if(p.z>37.278&&abs(p.x)<11.63)return p.y<16.451?14:(p.z>45.153?49:3);
    if(p.z>2.007&&p.x>6.357){
      if(a.y>48.188)return 32;
      if(a.y<1.137)return 34;
      if(a.x>29.877)return 33;
      return 35;
    }
    if(p.z>1.43&&p.x< -7.175){
      if(p.z>56.441+(-p.x-8.5)*.33)return 36;
      if(p.x< -53.546)return p.y>17.53?37:50;
      if(p.z<5.04)return 38;
      return 39;
    }
    if(p.z< -.553&&p.x>5.223){
      vec2 u=mdU(p);
      if(p.z> -6.316)return 44;
      if(p.x>71.66)return 47;
      if(u.y<1.531)return 46;
      if(p.x>41.351&&p.z< -12.771)return 47;
      return p.y<12.565&&p.z< -41.325?48:45;
    }
    if(p.z< -6.712&&p.x<-6.75){
      vec2 w=mdW(p);
      if(w.y<.78)return p.y<11.213?48:40;
      if(w.x>95.45)return w.y>28.91?43:41;
      if(w.x<65.969)return p.y>22.366?42:50;
      return 38;
    }
    if(p.z< -36.73)return p.y<16.72?48:43;
    return p.y<21.577?2:3;
 }
 int mdInside(vec3 p){
    if(p.z< -141.168)return mdResidence(p,false);
    float radius=length(p.xz);
    vec2 a=mdA(p);
    if(p.y>30.786&&p.y<41.666){
      if(p.z>41.43&&p.z<52.816&&abs(p.x)<10.278)return 15;
      if(mdRect(p.xz,vec4(28.218,-2.551,35.621,11.236)))return 64;
      if(mdRect(p.xz,vec4(-47.31,-11.539,-36.55,3.813)))return 65;
      if(mdRect(p.xz,vec4(-10.658,-52.712,7.529,-45.171)))return 66;
    }
    if(mdRect(a,vec4(-.221,-.228,46.597,49.619))&&a.x+.234*a.y<46.566){
      if(mdRect(a,vec4(10.751,12.839,28.594,36.05)))return 17;
      if(a.y>36.112)return 19;
      if(a.y<12.682)return 20;
      return a.x<19.533?18:21;
    }
    if(p.x<-9.141&&p.z>1.938&&p.x< -28.683+.366*p.z)return p.y<5.29?22:23;
    if(p.z< -6.228&&p.x< -5.654){
       vec2 w=mdW(p);
       if(w.x>=-.251&&w.y>-.275&&w.x<96.234&&(w.y<24.687||w.x>64.965))return w.y<24.492?25:24;
    }
    if(p.x>3.718&&p.z< -1.163){
       if(mdRect(p.xz,vec4(61.511,-26.858,81.378,-5.452)))return 27;
       if(p.x>24.538&&p.z> -29.99)return 26;
       vec2 u=mdU(p);
       if(mdRect(u,vec4(15.514,13.988,31.812,25.596)))return 29;
       if(mdRect(u,vec4(36.846,13.887,55.719,28.653)))return 31;
       if(mdRect(u,vec4(.518,.149,61.014,10.524)))return 30;
       if(mdRect(u,vec4(.073,-.144,61.429,30.939)))return 28;
    }
    if(p.y>15.599)return mdOutside(p);
    if(p.y>10.396){
       if(p.z>36.579)return 67;
       if(p.z>abs(p.x)*.719)return 70;
       if(p.z< -abs(p.x)*.716)return 71;
       return p.x>0.?69:68;
    }
    if(p.y<5.18){
       if(p.z>18.644)return 7;
       if(p.z>abs(p.x)*.77)return 6;
       return p.x>0.?4:5;
    }
    if(p.z>23.745&&p.z<38.542&&abs(p.x)<5.491+(38.5-p.z)*.337)return 16;
    if(p.z>24.126)return 13;
    if(p.z< -23.18)return 12;
    if(p.z>abs(p.x)*.719)return 10;
    if(p.z< -abs(p.x)*.716)return 11;
    return p.x>0.?8:9;
 }
 vec3 mdReflect(int room,vec3 p,vec3 dir,float light,float lod){
    if(room>=64&&mdTileY>.059)room=room<67?15:room==67?13:room==68?9:room==69?8:room==70?10:11;
    vec4 center=scProbeCenter[room],low=scProbeLow[room];
    float c=center.w,s=low.w;
    mat2 toAxes=mat2(c,s,-s,c);
    vec3 r=p-center.xyz;
    r.xz=toAxes*r.xz;
    vec3 ray=dir;
    ray.xz=toAxes*ray.xz;
    vec3 lo=low.xyz,hi=scProbeHigh[room];
    vec3 pos=clamp(r,lo+.037,hi-.037);
    vec3 bound=mix(lo,hi,step(vec3(.0),ray));
    vec3 reach=(bound-pos)/(ray+vec3(.000012));
    float depth=max(.319,min(reach.x,min(reach.y,reach.z)));
    vec3 look=normalize(pos+ray*depth);
    look.xz=mat2(c,-s,s,c)*look.xz;
    return shResolve(vec3(c*pos.x+s*pos.z,pos.y,-s*pos.x+c*pos.z),dir,look,light,vec2(float(room%${columns}),float(room/${columns})),vec2(${1/columns},mdTileY),lod);
 }
`;
const common=`
 if(scImageReady>.5){
   vec3 viewLocal=scLocalOf(cameraPosition-scRoot);
   vec3 eyeDirection=normalize(sciP-viewLocal);
   vec3 surfaceDir=scLocalOf(inverseTransformDirection(normal,viewMatrix));
   vec3 mirrorDir=reflect(eyeDirection,surfaceDir);
   float grazing=1.-abs(dot(eyeDirection,surfaceDir));
   float mdFresnel=grazing*grazing;
`;
const patches={
 glass:`
   int fieldId=mdOutside(sciP);
   vec3 bounce=mirrorDir+.0067*vec3(sin(sciP.y*.655+scId*6.),sin(4.9*scUv.x+.117*sciP.z),cos(3.95*scUv.y-.71*scId));
   vec3 nearby=mdReflect(fieldId,sciP,normalize(bounce),sciNight,.681);
   float kNear=(.1+.244*mdFresnel)*(.57+.43*scBorder);
   outgoingLight*=.618+.274*sciNight;
   outgoingLight+=min(nearby,vec3(2.81))*vec3(.403,.845,.891)*kNear*(1.-.41*sciNight);
 `,
 vision:`
   bool outFace=gl_FrontFacing;
   int fieldId=outFace?mdOutside(sciP):mdInside(sciP);
   float ripple=sin(3.798*dot(sciP.xz,vec2(-surfaceDir.z,surfaceDir.x))+.343);
   vec3 dir=normalize(mirrorDir+vec3(.0022*sin(sciP.y*2.31),.0027*ripple,.0017*cos(sciP.y*1.45)));
   vec3 nearby=mdReflect(fieldId,sciP,dir,sciNight,.528);
   float mixin=outFace?.491+.283*mdFresnel:.331+.278*mdFresnel;
   outgoingLight=mix(outgoingLight,min(vec3(3.06),nearby)*(outFace?vec3(.242,.511,.519):vec3(.831,.921,.918)),mixin);
   // Trace from a planar window in the 44-sided drum. If the ray is
   // high enough, use the exterior camera above the rail for its second
   // segment. The windows run from radius 11.69 to 11.72 m.
   if(abs(length(sciP.xz)-11.70)<.165 && sciP.y>5.285 && sciP.y<14.76){
     float mdCos=abs(dot(eyeDirection,surfaceDir));
     vec3 mdRadial=normalize(vec3(sciP.x,0.,sciP.z));
     if(dot(eyeDirection,mdRadial)>0.){
       float panelArc=atan(sciP.z,sciP.x)*7.002817496;
       float byPanel=floor(panelArc);
       float bend=6.283185307*fract(panelArc)-3.14159265;
       float xyWarp=.011*(sin(1.085*bend-.123*sciP.y)+.39*cos(3.184*sciP.y));
       float yWarp=.019*sin(1.9704*sciP.y+byPanel*.713)+.012*cos(bend+.488*byPanel);
       dir=normalize(dir+vec3(-xyWarp*mdRadial.z,yWarp,xyWarp*mdRadial.x));
       float tTop=(15.808-sciP.y)/max(.018,dir.y);
       vec3 atTop=sciP+dir*tTop;
       float skyMask=(1.-smoothstep(11.32,11.73,length(atTop.xz)))*step(.015,dir.y);
       vec3 mdBounce=nearby;
       if(skyMask>.001){
         vec3 cornea=mdReflect(2,atTop,dir,sciNight,.109);
         float mdDist=(41.35-atTop.y)/max(.01,dir.y);
         float openSky=1.-smoothstep(21.,29.,length(atTop.xz+dir.xz*mdDist));
         #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
           vec3 toWorld=vec3(dir.x*scAxis.x+dir.z*scAxis.y,dir.y,dir.z*scAxis.x-dir.x*scAxis.y);
           vec3 panelSky=textureCubeUV(envMap,envMapRotation*toWorld,.097).rgb;
           cornea=mix(cornea,min(panelSky*envMapIntensity*2.956,vec3(4.2)),openSky*.721);
         #endif

         mdBounce=mix(nearby,cornea,skyMask);
       }
       float oblique=.045+.955*pow(1.-mdCos,5.);
       float sheen=mix(.244,.867,skyMask);
       vec3 backing=vec3(.0037,.024,.027)*(1.-sciNight);
       vec3 silverGlass=min(mdBounce,vec3(3.58))*vec3(.166,.519,.631)*(.278+.565*oblique);
       float darken=smoothstep(-.641,.83,eyeDirection.y);
       outgoingLight=mix(backing,silverGlass,clamp(sheen+oblique*.3,.25,.987));
       diffuseColor.a=min(.969,(.729+.179*darken+.185*oblique)*mix(1.,.384,sciNight));
     }else{
       // From the arcade the courtyard is much brighter than the viewer.
       diffuseColor.a=clamp(.101+mdFresnel*.352,.085,.561);
       outgoingLight*=vec3(.192,.537,.523);
     }
   }
 `,
 window:`
   bool inGarden=length(viewLocal.xz)<11.65&&length(sciP.xz)<12.05;
   int fieldId=inGarden?mdOutside(sciP):mdInside(sciP);
   vec3 nearby=mdReflect(fieldId,sciP,mirrorDir,sciNight,.876);
   outgoingLight=mix(outgoingLight,nearby*vec3(.737,.918,.942),.343+.389*mdFresnel);
   diffuseColor.a=.171+.463*mdFresnel;
 `,
 marble:`
   if(surfaceDir.y>.799){
     int fieldId=mdInside(sciP+vec3(0.,.17,0.));
     vec3 nearby=mdReflect(fieldId,sciP,mirrorDir,sciNight,1.864);
     float glossy=(.061+.195*mdFresnel)*(.917+.083*sin(3.32*sciP.x+2.66*sciP.z));
     outgoingLight=mix(outgoingLight,nearby*vec3(.956,.938,.898),glossy);
   }
 `,
 honey:`
   if(surfaceDir.y>.774){
     vec3 nearby=mdReflect(mdInside(sciP),sciP,mirrorDir,sciNight,2.29);
     outgoingLight=mix(outgoingLight,nearby*vec3(1.,.873,.749),.027+.086*mdFresnel);
   }
 `,
 rail:`
   vec3 nearby=mdReflect(mdInside(sciP),sciP,mirrorDir,sciNight,1.613);
   outgoingLight=mix(outgoingLight,nearby*vec3(.882,.916,.928),.142+.264*mdFresnel);
 `
};
export function reflection(k,bytes){
 if(!bytes?.byteLength)return null;
 const {T}=k;
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));
 const tileY={value:1/16},ready={value:0},map=new T.TextureLoader();
 let resolve;
 k.out.reflectionsReady=new Promise(ok=>resolve=ok);
 function end(q){URL.revokeObjectURL(url);ready.value=q;resolve(q)}
 const texture=map.load(url,t=>{tileY.value=t.image.width/(2*columns*t.image.height);end(1)},undefined,()=>end(0));texture.name='医学院日夜反射';
 texture.colorSpace=T.NoColorSpace;texture.anisotropy=1;texture.minFilter=T.LinearMipmapLinearFilter;
 const centers={value:rooms.map(r=>new T.Vector4(...r[0],r[3]))};
 const lows={value:rooms.map(r=>new T.Vector4(...r[1],r[4]))};
 const highs={value:rooms.map(r=>new T.Vector3(...r[2]))};
 const uniforms={scProbeImages:{value:texture},scProbeCenter:centers,scProbeLow:lows,scProbeHigh:highs,scImageReady:ready,mdTileY:tileY};
 return {uniforms,fragment:reflectionField(k,uniforms,fragment),shader:key=>patches[key]?common+patches[key]+'\n }\n':null,
   dispose(){texture.dispose()}}
}
