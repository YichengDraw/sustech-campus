// The corridor and lobby floors use pale, polished slabs. Positions use
// the same local east / up / depth axes as the lecture-hall plans.
const common=`
vec3 jhLocal(vec3 world) {
 vec3 d=world-vec3(-48.861,22.15,124.45);
 return vec3(dot(d.xz,vec2(.78382166588,.62098598704)),d.y,dot(d.xz,vec2(.62098598704,-.78382166588)));
}
float jhLevel(float h){
 return h<4.89?.061:h<9.478?4.921:h<13.9?9.508:h<18.3?13.941:18.331;
}
float jhRect(vec2 p,vec4 r){
 vec2 w=min(p-r.xy,r.zw-p);
 return smoothstep(-.08,.023,min(w.x,w.y));
}
vec3 jhHall(vec3 p) {
 float n=1.-step(9.47,p.y);
 float nearDoor=jhRect(p.xz,vec4(11.68,5.53,43.89,16.431))*n;
 float shortWing=jhRect(p.xz,vec4(14.312,16.394,18.37,72.1))*n;
 float eastWing=jhRect(p.xz,vec4(41.842,17.612,44.15,76.78));
 float top=jhRect(p.xz,vec4(12.13,14.284,42.62,18.49))*(1.-n);
 return vec3(nearDoor,shortWing,eastWing+top);
}
`
const marble=`
float jhHash(vec2 p) {
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float jhRand(vec2 p){
 vec2 v=fract(p),base=floor(p);
 v=v*v*(3.-2.*v);
 return mix(mix(jhHash(base),jhHash(base+vec2(1.,0.)),v.x),mix(jhHash(base+vec2(0.,1.)),jhHash(base+1.),v.x),v.y);
}
vec3 jhStone(vec2 x,inout float joints){
 vec2 st=x/vec2(1.18,.79);
 vec2 r=st+vec2(.41,.123);
 vec2 av=abs(fract(r+.5)-.5)*vec2(1.18,.79),dx=fwidth(x);
 vec2 seam=1.-smoothstep(vec2(.0007),vec2(.0018)+dx*.75,av);
 seam*=.0015/max(vec2(.0015),dx*.66);
 joints=max(seam.x,seam.y);
 float tag=jhHash(floor(r));
 vec2 p=x+vec2(2.11,1.127)*tag;
 vec2 v=vec2(p.x-.61*p.y,p.y+.22*p.x)*1.24;
 float f=jhRand(v*.826+.19)+.211*jhRand(v*3.12)+.084*jhRand(v*7.8)+.032*jhRand(v*29.3);
 float a=abs(fract(v.x*.684+f*.932-.552*jhRand(v*2.21)+jhRand(v*26.16)*.026)-.5);
 float veins=(1.-smoothstep(.001,.022+dx.x,a))*.082+(1.-smoothstep(.011,.105,a))*.049;
 float l=.558+.056*tag+.085*f-veins*1.17;
 return (vec3(.998,.993,.987)*l-vec3(.013,.002,-.006)*veins)*(1.-.58*joints);
}
`
const mapped=`
 vec3 jp=jhLocal(cameraPosition-vViewPosition*mat3(viewMatrix));
 vec3 jzone=jhHall(jp);
 float jF=clamp(max(jzone.x,max(jzone.y,jzone.z)),0.,1.);
 // The top floor of the third-storey terrace shares coordinates with indoor slabs.
 jF*=1.-step(22.7,jp.y);
 float jgrout=0.;
 vec3 albedo=jhStone(jp.xz,jgrout);
 diffuseColor.rgb=mix(diffuseColor.rgb,albedo,.981*jF);
`
const reflected=`
 if(jF>.01&&jhWarm>.0&&abs(zmEye.y-jhHeight)<.025){
   vec3 lineOfSight=normalize(cameraPosition-zmEye);
   float face=clamp(dot(lineOfSight,zmN),.001,1.);
   vec2 wav=(zmN.xz+.006*vec2(sin(jp.z*3.74),sin(jp.x*2.91)));
   vec4 proj=jhVP*vec4(zmEye+vec3(wav.x,0.,wav.y)*clamp(length(vViewPosition)*.113,.02,1.5),1.);
   vec2 st=proj.xy*(.5/max(proj.w,.001))+.5;
   vec2 edge=smoothstep(vec2(.008),vec2(.07),min(st,1.-st));
   float amount=edge.x*edge.y*step(.01,proj.w)*jF*jhWarm*(1.-jgrout*.875);
   float dist=length(vViewPosition);
   float radius=clamp(.00039*dist+.00052,.00072,.0073);
   float blur=log2(max(1.,radius*jhWidth*.84));
   vec3 reflected=textureLod(jhReflection,st,blur).rgb;
   reflected+=textureLod(jhReflection,st+vec2(radius*.882,0.),blur).rgb;
   reflected+=textureLod(jhReflection,st-vec2(radius*.882,0.),blur).rgb;
   reflected*=.333333;
   float fres=.046+.954*pow(1.-face,5.);
   float r=fres*mix(.86,.976,face);
   reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,reflected*r,amount);
   totalDiffuse*=1.-amount*r;
 }
`
const ceilingSpill=`
 // Soft illumination between the individually baked 4.45 m fixture centres.
 {
  vec3 pt=jhLocal(zmEye);
  vec3 zones=jhHall(pt);
  float jn=clamp(max(zones.x,max(zones.y,zones.z)),0.,1.)*(1.-step(22.74,pt.y));
  float edge=abs(fract((pt.z-19.)/4.45+.5)-.5)*4.45;
  float y=pt.y-jhLevel(pt.y);
  float distanceToStrip=mix(abs(10.68-pt.z),edge,max(zones.y,zones.z));
  float h=max(.31,4.34-y);
  float contribution=(.073+.185*h/(h*h+distanceToStrip*distanceToStrip+.89));
  vec3 fill=vec3(1.,.981,.923)*(contribution+.056*zmSky);
  reflectedLight.indirectDiffuse+=fill*diffuseColor.rgb*jn*zmOcc*clamp(1.+zmN.y*.27,.5,1.3);
 }
`
export function porcelain(s,P){
 Object.assign(s.uniforms,{jhReflection:P.rwImage,jhWidth:P.rwSize,jhWarm:P.terrazzo,jhHeight:P.floorY,jhVP:P.rwVP})
 s.fragmentShader=common+marble+`
 uniform highp sampler2D jhReflection;
 uniform float jhWidth,jhWarm,jhHeight;
 uniform mat4 jhVP;
 `+s.fragmentShader
 .replace('#include <map_fragment>','#include <map_fragment>\n'+mapped)
 .replace('vec3 totalDiffuse =',ceilingSpill+'\nvec3 totalDiffuse =')
 .replace('vec3 totalSpecular =',reflected+'\nvec3 totalSpecular =');
}
export function bounce(s){
 s.fragmentShader=common+s.fragmentShader.replace('vec3 totalDiffuse =',ceilingSpill+'\nvec3 totalDiffuse =')
}
export function lobbyPlane(p){
 if(p.x< -50||p.x>42||p.z<64||p.z>159||p.y<22.42||p.y>44.77)return
 const X=p.x+48.861,Z=p.z-124.45,u=X*.783821666+Z*.620985987,v=X*.620985987-Z*.783821666
 const y=p.y-22.15
 const h=y<4.98?.061:y<9.56?4.921:y<14.1?9.508:y<18.4?13.941:18.331
 const a=y-h
 if(a<.19||a>4.05)return
 let d=Math.min(u-41.773,44.219-u,v-17.6,76.894-v)
 if(y<9.51)d=Math.max(d,Math.min(u-11.71,43.95-u,v-5.506,16.46-v),Math.min(u-14.197,18.49-u,v-15.2,72.26-v))
 else d=Math.max(d,Math.min(u-12.04,42.67-u,v-14.21,18.685-v))
 if(d<=-1.5)return
 const factor=Math.min(1,(d+1.5)/1.55)
 return {y:22.15+h,strength:factor*factor*(3-2*factor)}
}

