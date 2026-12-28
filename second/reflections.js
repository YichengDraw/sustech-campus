import {rooms} from './probes.js';
// Log HDR capture and the two-time atlas layout are shared with the academic district.
// The parallax boxes here follow the two different light wells and the three lab levels.
// Evaluate the window and its diagonal brace in metres, projected into a
// slightly rough floor. The box probe supplies all other room directions.
const craftLobe=`
 float scRect(vec2 uv,vec2 halfSize,float feather){
   vec2 m=abs(uv)-halfSize;
   return 1.-smoothstep(-feather,feather,max(m.x,m.y));
 }
 float scCraftVisibility(vec3 p,vec3 d){
   float t=(38.835-p.z)/max(.008,d.z);
   vec3 win=p+d*t;
   float blur=.048+.032*t;
   float hit=scRect(win.xy-vec2(38.747,7.986),vec2(2.306,1.592),blur)*smoothstep(.014,.21,d.z);
   float mullion=abs(fract((win.x-36.42)/1.164+.5)-.5)*1.164;
   float brace=abs(dot(win.xy-vec2(39.167,7.963),vec2(-.64193,.76676)));
   hit*=smoothstep(.311-blur,.311+blur,brace)*(.622+.378*smoothstep(.008,blur,mullion));
   // Part of the view from a tile to the glass is hidden by the benches.
   vec2 foot=p.xz+d.xz*((6.968-p.y)/max(.015,d.y));
   float blocked=max(
     max(scRect(foot-vec2(37.741,34.408),vec2(.964,.572),.13),scRect(foot-vec2(39.794,32.921),vec2(1.032,.572),.13)),
     max(scRect(foot-vec2(37.903,37.204),vec2(.919,.572),.13),scRect(foot-vec2(40.318,36.711),vec2(.934,.572),.13))
   );
   return hit*(1.-.94*blocked);
 }
`;
const fragment=`${craftLobe}
 uniform sampler2D secViews;
 uniform vec3 secCenter[${rooms.length}];
 uniform vec3 secLow[${rooms.length}];
 uniform vec3 secHigh[${rooms.length}];
 uniform float secReady;
 int secRoom(vec3 p){
   if(p.z>-.49){
    if(p.x>36.&&p.y<6.1)return 9;
    if(p.z<12.02)return p.y<6.1?0:(p.x>35.98?23:2);
    if(p.z>29.82){
     if(p.y>6.19)return p.x>35.92?7:6;
     if(p.x<12.05)return 3;
     return p.x<26.57?4:5;
    }
    return p.y>6.129?27:1;
   }
   if(p.z>-15.89)return 10;
   if(p.x<10.838&&p.y<9.06)return 18;
   if(p.x>47.716)return p.y<9.79?17:16;
   if(p.x<18.619&&p.z>-45.872&&p.z<-33.225)return 24;
   if(p.z<-45.868)return p.y<2.97&&p.x<18.68?12:19;
   if(p.z>-33.244)return p.y<9.95?26:25;
   if(p.x>39.025)return p.y<9.72?14:16;
   return p.y>9.87?15:p.y>2.94?13:26;
 }
 int secExterior(vec3 p,vec3 viewP){
   if(p.z>-.93){
    if(p.z>41.206&&viewP.z>41.23)return 8;
    if(p.x<1.08&&viewP.x<.27)return 11;
    if(p.z<3.44&&viewP.z<2.948)return 10;
    if(p.x>35. && viewP.x>36.4 && viewP.z>11.6 && p.z>27.)return 9;
    if(p.z>11.38&&p.z<30.42&&viewP.z>11.853&&viewP.z<30.)return viewP.y>6.?27:1;
   }else{
    if(p.z>-19.76&&viewP.z>-18.17)return 20;
    if(p.z< -59.26&&viewP.z< -61.36)return 22;
    if(p.y>9.875&&p.x>51.777&&viewP.x>p.x)return 21;
    if(p.x>47.415&&viewP.x>47.72&&p.y<9.764)return 17;
    if(p.z> -45.97&&p.z< -33.168&&p.x>23.9&&p.x<39.471)return p.y>9.861?15:13;
   }
   return secRoom(p);
 }
 vec3 secView(int id,vec3 p,vec3 dir,float dusk,float mip){
   vec3 low=secLow[id],high=secHigh[id],eye=clamp(p-secCenter[id],low+.052,high-.052);
   vec3 edge=mix(low,high,step(vec3(0.),dir));
   vec3 distanceToWall=(edge-eye)/(dir+vec3(.000013));
   float depth=max(.16,min(distanceToWall.x,min(distanceToWall.y,distanceToWall.z)));
   vec3 look=normalize(eye+dir*depth);
   vec2 angles=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
   angles=clamp(angles,vec2(.012,.024),vec2(.988,.976));
   vec2 uv=(vec2(float(id%4),float(id/4))+angles)*vec2(.25,${2/rooms.length});
   vec3 c0=textureLod(secViews,uv,mip).rgb,c1=textureLod(secViews,uv+vec2(0.,.5),mip).rgb;
   return (exp2(mix(c0,c1,dusk)*4.)-1.)*.33333333;
 }
`;
const setup=`
 if(secReady>.5){
   vec3 viewP=scLocalOf(cameraPosition-scRoot);
   vec3 eyeD=normalize(sciP-viewP);
   vec3 surfaceD=scLocalOf(inverseTransformDirection(normal,viewMatrix));
   vec3 bounceD=reflect(eyeD,surfaceD);
   float f=1.-abs(dot(eyeD,surfaceD));float rim=f*f;
`;
const patch={
 glass:`
  int id=secExterior(sciP,viewP);vec3 q=secView(id,sciP,bounceD,sciNight,.723);
  outgoingLight=mix(outgoingLight,min(q,vec3(2.67))*vec3(.79,.924,1.),.531+.347*rim);
  diffuseColor.a=clamp(.323+.417*rim,.31,.751);`,
 clear:`
  int id=secExterior(sciP,viewP);vec3 q=secView(id,sciP,bounceD,sciNight,.761);
  outgoingLight=mix(outgoingLight,min(q,vec3(2.09)),.387+.361*rim);
  diffuseColor.a=.187+.368*rim;
  if(viewP.z<38.831&&viewP.z>29.9&&viewP.x>35.97&&viewP.y>6.18&&viewP.y<9.82&&sciP.z>38.815&&sciP.z<39.029&&sciP.x>36.28){
   float sky=smoothstep(-.174,.393,eyeD.y);
   outgoingLight+=vec3(.643,.806,.862)*(.75+1.51*sky)*(1.-sciNight);
   diffuseColor.a=.265+.349*rim;
  }`,
 tile:`
  if(surfaceD.y>.89&&sciP.y>.082){
   vec3 q=secView(secRoom(sciP),sciP,bounceD,sciNight,1.974);
   outgoingLight=mix(outgoingLight,q*vec3(1.,.978,.948),.068+.197*rim);
   if(sciP.y>6.184&&sciP.y<6.303&&sciP.x>35.97&&sciP.z>29.993&&sciP.z<38.917){
    float windowHit=scCraftVisibility(sciP,bounceD);
    float schlick=.041+.959*rim*rim*f;
    outgoingLight+=vec3(.815,.942,1.)*(1.-sciNight)*windowHit*(1.82*schlick+.123);
   }
  }`,
 honey:`
  if(surfaceD.y>.78){
   vec3 q=secView(secRoom(sciP),sciP,bounceD,sciNight,2.13);
   outgoingLight=mix(outgoingLight,q*vec3(.978,.898,.753),.046+.103*rim);
  }`,
 metal:`
  if(sciP.y<10.3){
   vec3 q=secView(secRoom(sciP),sciP,bounceD,sciNight,1.547);
   outgoingLight=mix(outgoingLight,q*vec3(.921,.961,.957),.057+.106*rim);
  }`
};
export function reflections(k,bytes){
 if(!bytes?.byteLength)return null;
 const {T}=k;
 const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'})),ready={value:0};
 let resolve;k.out.reflectionsReady=new Promise(ok=>{resolve=ok});
 const finish=value=>{ready.value=value;URL.revokeObjectURL(url);resolve(!!value)};
 const texture=new T.TextureLoader().load(url,()=>finish(1),undefined,()=>finish(0));
 texture.name='二教与检测中心 · 日夜反射';texture.colorSpace=T.NoColorSpace;texture.minFilter=T.LinearMipmapLinearFilter;
 const vecs=i=>({value:rooms.map(r=>new T.Vector3(...r[i]))});
 return {uniforms:{secReady:ready,secViews:{value:texture},secCenter:vecs(0),secLow:vecs(1),secHigh:vecs(2)},
  fragment,shader:key=>patch[key]?setup+patch[key]+'\n }\n':null,dispose(){texture.dispose()}}
}

