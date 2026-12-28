// Perspective transport for the valley. The clear-air path is solved in
// kilometres with the same vertical profiles as the sky. Fog below the cloud
// base is a separate, drifting, local excess over that optical depth.
export function valleyPath(sky) {
 return '#define AIR_PATH 1\n'+sky.replace('void main(){',`
void main(){
 float slice=floor(gl_FragCoord.y/48.);
 float height=(mod(gl_FragCoord.y,48.)-.5)/47.;
 float direction=height*2.-1.;
 float lengthKm=8.36*slice*slice/(31.*31.);
 vec2 st=vec2((gl_FragCoord.x-.5)/79.,0.);
`).replace(/ vec2 st=clamp[^;]+;/,'')
 .replace('float mu=sin(st.y*st.y*PI*.5);','float mu=direction*abs(direction);')
 .replace('const int N=64;','const int N=18; float scatter=0.; end=lengthKm;')
 .replace('float y=h0+q/(sqrt((R+h0)*(R+h0)+q)+R+h0);','float y=max(.001,h0+q/(sqrt((R+h0)*(R+h0)+q)+R+h0));')
 .replace('vec3 mie=.933*dust;','vec3 mie=.933*dust;scatter+=dust.y*ds;')
 .replace('15.4),1.);','15.4),scatter);')
}
export const skylineRay=`
vec3 horizonColour(vec3 d,vec3 colour,vec3 solar,float ng,float cover){
 vec3 u=normalize(vec3(d.x,.054,d.z));
 vec3 v=normalize(vec3(solar.x,.006,solar.z));
 float f=max(0.,dot(u,v));
 float amber=(1.-smoothstep(.03,.4,solar.y))*smoothstep(-.167,.022,solar.y)*(1.-cover*.953);
 vec3 glow=vec3(1.24,.592,.221)*pow(f,5.6)+vec3(.286,.194,.185)*pow(f,1.4);
 return colour+glow*amber*(1.-ng);
}
`;
export const valleyRead=`
uniform sampler2D airPath;
uniform vec3 airStar;
uniform float airSeconds;
vec4 pathSample(float s, vec2 st){
  return texture2D(airPath,(st+vec2(0.,s*48.))/vec2(80.,1536.));
}
vec4 opticalIntegral(vec3 d,float dist){
  vec2 l=normalize(airStar.xz+vec2(.000001,0.));
  float a=acos(clamp(dot(normalize(d.xz+vec2(0.,.000001)),l),-1.,1.))*.31830989;
  float h=sign(d.y)*sqrt(abs(d.y))*.5+.5;
  float s=sqrt(clamp(dist/8360.,0.,1.))*31.;
  vec2 st=vec2(a*79.,h*47.)+.5;
  return mix(pathSample(floor(s),st),pathSample(min(31.,floor(s)+1.),st),fract(s));
}
vec3 travelAir(vec3 raw,vec3 dir,float dis,vec3 eye,vec3 source,float cloudCoverage,float nightFactor,float sunlight){
   if(dis<1.5)return raw;
   vec4 od=opticalIntegral(dir,dis);
   float d=.001*dis,u=max(0.,eye.y*.001),v=max(.001,u+dir.y*d);
   float k=(v-u)*.125;
   float lengthRay=d*exp(-u*.125)*(abs(k)<.003?1.-k*.5:(1.-exp(-k))/k);
   vec3 tau=vec3(.005802,.013558,.03310)*lengthRay+vec3(.842,1.,1.186)*od.a;
   vec3 trans=exp(-tau);
   vec3 diffuse=source*(1.-trans);
   float lowerSun=1.-smoothstep(.0,.18,airStar.y);
   float shade=1.-(.76-.28*lowerSun)*(1.-sunlight);
   vec3 molecular=mix(od.rgb*shade,diffuse,.14+.47*lowerSun);
   vec3 scatter=mix(molecular,diffuse,max(nightFactor,.91*cloudCoverage));
   return raw*trans+scatter;
}
`;

