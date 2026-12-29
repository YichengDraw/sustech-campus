import {windowPattern,wallDistance} from './openings.js';
// Daylight through the acoustic lining, glazed returns and roof lantern.
// Window masks use the same surveyed bays as the actual folded facade.
import * as T from 'three';
import {west,east} from './windowRows.js';
export function windowMask(k){
 const A=8,B=4,W=A*128,H=B*40,buf=new Uint8Array(W*H);
 for(const [list,offset]of [[west,0],[east,64]]){
  list.forEach((code,i)=>{
   for(let j=0;j<40;j++){
    const open=j>0&&code.includes((j-1).toString(36).toUpperCase());
    for(let x=0;x<A;x++){
     const t=offset+i;
     const weight=offset===64&&x<2?x===0?167:191:x===0?151:x===1?53:open?212:0;
     for(let y=0;y<B;y++)buf[(j*B+y)*W+t*A+x]=Math.round(weight*(y===0?.87:1))
    }
   }
  })
 }
 const tex=new T.DataTexture(wallDistance(buf,W,H),W,H,T.RGFormat);
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;
 tex.needsUpdate=true;k.bakedTextures.push(tex);
 return tex
}
export const apertures=`
 ${windowPattern}

 // Signed distance to a single daylit bay including its mullions.
 vec3 ydGlaze(vec3 p,vec2 a,vec2 b,float start,float count){
  float L=length(b-a);
  vec2 u=(b-a)/L, n=vec2(-u.y,u.x);
  float cosine=dot(ydSun.xz,n);
  float t=dot(a-p.xz,n)/max(.02,cosine);
  if(cosine<.022||t<.01||t>23.)return vec3(0.);
  vec3 q=p+t*ydSun;
  float s=dot(q.xz-a,u);
  float maxH=27.42+.112*(q.z-1.95);
  if(s<0.||s>L||q.y>maxH||q.y<14.83)return vec3(0.);
  float column=count*s/L;
  // The east return is a glazed 24.6% of each bay. Intersect the
  // two physical planes before testing the window mask. The oblique sun
  // shifts both the row and the width of the projected stripe.
  if(start>63.5){
   float pitch=L/count,slot=fract(column)*pitch;
   float along=dot(ydSun.xz,u)/cosine;
   float rise=.568;
   float left=slot*rise/max(.0001,pitch*.246-rise*along);
   float right=(pitch-slot)*rise/max(.0001,pitch*.754+rise*along);
   float depth=min(left,right);
   q+=ydSun*(depth/cosine);
   column+=depth*along/pitch;
   if(q.y>27.42+.112*(q.z-1.95))return vec3(0.);
  }
  float row=(q.y-10.)*2.;
  float halfWidth=.022+.009*t;
  float panel=1.;
  if(start>=0.){
   vec2 uv=vec2(column+start,row)/vec2(128.,40.);
   panel=textureLod(ydCutouts,uv,.375+log2(1.+t*.184)).r;
   panel*=.853+smoothstep(.035,.361,abs(fract(column)-(start>63.5?.246:.156)))*.147;
  }else{
   float mullion=abs(fract(column)-.5);
   float bar=abs(fract(q.y)-.5);
   panel=.95*smoothstep(.011,.048+halfWidth,.5-max(mullion,bar));
  }
  if(q.y>19.056){
   // Slotted veneer rises above the transparent eye-level band.
   float openCell=1.;
   if(q.x< -172.31&&q.z> -14.82)openCell=ydAcoustic(q,0,vec2(-183.83,-14.315),vec2(-172.189,1.019),halfWidth);
   else if(q.z>1.269)openCell=ydAcoustic(q,1,vec2(-172.189,1.019),vec2(-162.265,1.681),halfWidth);
   else if(q.x> -163.&&q.z> -15.32)openCell=ydAcoustic(q,2,vec2(-162.265,1.681),vec2(-162.511,-14.946),halfWidth);
   panel=mix(panel,panel*(.018+.982*openCell),smoothstep(19.056,19.132,q.y));
  }
  float fade=smoothstep(.0,.237,min(min(s,L-s),maxH-q.y));
  float tint=fract(floor(column)*.621+floor(row)*.349);
  return mix(vec3(.869,.933,1.),vec3(1.,.982,.899),tint)*fade*panel*(.31+.69*cosine);
 }
 vec3 ydApertures(vec3 p,vec3 normal){
  float incident=max(0.,dot(normal,ydSun));
  if(incident<.065||ydSun.y<.082)return vec3(0.);
  vec3 e=ydGlaze(p,vec2(-172.3,1.26),vec2(-161.96,1.95),-1.,7.);
  if(ydSun.x>.01)e+=ydGlaze(p,vec2(-161.96,1.95),vec2(-162.95,-63.5),64.,44.);
  if(ydSun.x<.211){
   e+=ydGlaze(p,vec2(-194.22,-26.71),vec2(-177.04,-4.78),34.,19.);
   e+=ydGlaze(p,vec2(-177.04,-4.78),vec2(-172.3,1.26),53.,5.);
  }
  return e*(incident*1.259);
 }
 float ydLantern(vec3 p,vec3 normal){
  // The raised roof has a solid cap. Its side glazing is 1.05 m high,
  // with solid end walls. Projection follows the 11.2% roof slope.
  float t=((ydSun.x>0.?-183.12:-192.32)-p.x)/(sign(ydSun.x)*max(.018,abs(ydSun.x))+.0001);
  if(t<=.0||t>36.||abs(ydSun.x)<.078)return 0.;
  vec3 q=p+t*ydSun;
  float h=q.y-(27.900+.112*(q.z-1.95));
  float gap=abs(h-.755)-.525;
  float d=.063+.011*t;
  float wall=smoothstep(-37.59,-37.19,q.z)*(1.-smoothstep(-23.71,-23.36,q.z));
  float mullion=.63+.37*smoothstep(.0,.044+d,abs(fract((q.z+39.)/1.433+.5)-.5));
  float incident=smoothstep(.0,.71,dot(ydSun,normal));
  float bridge=smoothstep(.0,1.12,p.y-14.91);
  if(p.y<15.01){
   vec2 ray=p.xz+ydSun.xz*((15.015-p.y)/ydSun.y);
   bridge=1.-smoothstep(.0,.371,ray.x+183.34);
   bridge*=1.-smoothstep(.0,.371,abs(ray.y+30.6)-9.4);
  }
  return wall*mullion*bridge*incident*(1.-smoothstep(-d,d,gap));
 }
`;
