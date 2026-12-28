// Hourly controls use Shenzhen standard time. Vector coefficients are
// airless topocentric samples at 30 min spacing; the lunar axes include
// libration. All directions are directions in the campus coordinate frame.
import {D,T,V,clamp,smooth,bytes,rad} from './base.js';
export function lunarCalendar(){
 const center=V(),pole=V(),prime=V(),solar=V(),state=new T.Vector4(),track=new Int16Array(bytes('moon2026.bin'));
 delete D.data['moon2026.bin'];
 const uniforms={mnAxis:{value:pole},mnPrime:{value:prime},mnLight:{value:solar},mn:{value:state},mnMap:{value:D.tex.moonAlbedo}};
 let i=0,t=0;
 function value(j){
  const b=track[i+j],a=track[i+j-13],c=track[i+j+13],d=track[i+j+26];
  return (b+t*.5*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))/32767
 }
 function vec(o,j){return o.set(value(j),value(j+1),value(j+2)).normalize()}
 const out={
  center,pole,prime,solar,uniforms,
  update(day,hour){
   const k=clamp((day-1)*48+hour*2,0,17520);
   i=13*(2+Math.floor(k));t=k-Math.floor(k);
   vec(center,0);vec(prime,4);vec(pole,7);vec(solar,10);
   out.radius=value(3)*.01;out.phase=clamp(.5-.5*center.dot(solar),0,1);
   out.alt=Math.asin(center.y)/rad;out.az=(Math.atan2(center.x,-center.z)/rad+360)%360;
   out.lux=smooth(-.004,.10,center.y)*Math.sqrt(Math.max(0,center.y))*Math.pow(out.phase,2.6);
   state.set(center.x,center.y,center.z,out.radius);
   return out
  }
 };
 return D.lunar=out
}
export const lunarSky=`
uniform vec3 mnAxis,mnPrime,mnLight;
uniform vec4 mn;
uniform sampler2D mnMap;
vec3 diskLight(vec3 d,float light){
 vec3 ch=d-mn.xyz;
 float angle=length(ch);
 float b=mn.w;
 float glow=max(0.,1.-dot(mnLight,mn.xyz))*.5;
 float alpha=.65*max(.000002,length(fwidth(d)));
 float texel=clamp(alpha/b,0.,2.);
 if(angle>.33||mn.y<-.008)return vec3(0.);
 vec3 tint=mix(vec3(1.,.485,.239),vec3(.94,.958,1.),smoothstep(.0,.3,mn.y));
 vec3 air=vec3(.081,.087,.109)*(exp(-angle*29.)+.287*exp(-angle*11.4))*pow(glow,3.);
 if(angle>b+alpha)return air*light;
 vec3 dp=(d-dot(d,mn.xyz)*mn.xyz)/b;
 vec3 n=normalize(dp-mn.xyz*sqrt(max(.00001,1.-dot(dp,dp))));
 // +X centre of the near side, +Y selenographic east, +Z lunar north.
 float lon=atan(dot(n,cross(mnAxis,mnPrime)),dot(n,mnPrime));
 float lat=asin(clamp(dot(n,mnAxis),-1.,1.));
 vec2 uv=vec2(.5+lon*.159154943,.5+lat*.318309886);
 vec3 rock=textureLod(mnMap,uv,clamp(log2(max(.001,texel*252.)),0.,9.)).rgb;
 float cosi=max(0.,dot(n,mnLight)),cose=max(0.,-dot(n,d));
 float disc=1.-smoothstep(b-alpha,b+alpha,angle);
 float diffuse=cosi/(cosi+cose+.008);
 vec3 sphere=tint*(.009+(8.15*diffuse+cosi*1.018)*smoothstep(0.,.115,cosi))*rock;
 return (air+disc*sphere)*light*smoothstep(-.007,.029,mn.y);
}
`;
