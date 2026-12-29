import {valleyPath} from './airlight.js';
import {T,bytes,clamp,smooth} from './base.js';
// Direct sun and the first (directional) scattering event are evaluated
// for this observer. Higher orders come from the spherical transport bake.
const viewLut=`
precision highp float;
uniform sampler2D column;
uniform float altitude,sine,profile,aerosol;
varying vec2 at;
const float R=6371.;
const float PI=3.141592654;
vec3 columnAt(vec2 uv,float mode){
 float k=floor(profile);
 vec2 p=vec2(uv.x,(uv.y+k+mode)/6.);
 vec3 x=texture2D(column,p).rgb;
 return mix(x,texture2D(column,p+vec2(.0,1./6.)).rgb,fract(profile));
}
float groundShadow(float h){return -sqrt(max(h*(2.*R+h),.0))/(R+h);}
vec2 address(float y,float mu){
 float u=clamp((.537+sign(mu)*sqrt(abs(mu)))/1.537,0.,1.);
 return (clamp(vec2(u,sqrt(y*.01)),0.,1.)*vec2(159.,71.)+.5)/vec2(160.,72.);
}
void main(){
 vec2 st=clamp((at*vec2(256.,112.)-.5)/vec2(255.,111.),0.,1.);
 float h0=altitude;
 float mu=sin(st.y*st.y*PI*.5);
 float nu=mu*sine+sqrt(max(0.,(1.-mu*mu)*(1.-sine*sine)))*cos(PI*st.x);
 float z=mu*(R+h0);
 float end=sqrt(z*z+(100.-h0)*(100.+2.*R+h0))-z;
 float rayP=.059683104*(1.+nu*nu);
 const float g=.788;
 float mieP=.119366207*(1.-g*g)*(1.+nu*nu)/((2.+g*g)*pow(max(.001,1.+g*g-2.*g*nu),1.5));
 vec3 T=vec3(1.),L=vec3(0.);
 const int N=64;
 for(int j=0;j<N;j++){
   float u=(float(j)+.5)/float(N),d=u*u*end;
   float ds=2.*u*end/float(N);
   float q=d*(d+2.*z);
   float y=h0+q/(sqrt((R+h0)*(R+h0)+q)+R+h0);
   float mus=((R+h0)*sine+d*nu)/(R+y);
   vec3 ray=vec3(.005802,.013558,.033100)*exp(-.125*y);
   vec3 dust=aerosol*vec3(.842,1.,1.186)*(.0265*exp(-y/1.2)+.077*exp(-y/.264));
   vec3 mie=.933*dust;
   vec3 sigma=ray+dust+vec3(.000650,.001881,.000085)*max(0.,1.-abs(y-25.)/15.);
   float edge=groundShadow(y);
   vec3 sun=columnAt(address(y,max(edge+.003,mus)),0.)*smoothstep(-.00465,.00465,mus-edge);
   vec3 multi=columnAt(address(y,mus),3.);
   vec3 tau=exp(-sigma*ds);
   vec3 J=sun*(ray*rayP+mie*mieP)+(ray+mie)*multi;
   L+=T*J*((1.-tau)/max(vec3(1e-12),sigma));
   T*=tau;
 }
 gl_FragColor=vec4(L*vec3(7.8,10.9,15.4),1.);
#ifndef AIR_PATH
 // Keep the photographic white reference coherent as the low-altitude
 // atmosphere passes into Earth's shadow. Retain the directionally resolved
 // high air and twilight belt. The near-horizon aerosol lobe is not amplified.
 float twilight=1.-smoothstep(-.012,.171,sine);
 float fall=smoothstep(-.157,.012,sine);
 float zen=smoothstep(.046,.878,mu);
 float blue=smoothstep(-.012,.087,-sine);
 float belt=exp(-pow(abs(mu-.162)*8.1,2.))*smoothstep(.13,.69,-nu);
 vec3 horizon=mix(vec3(.435,.538,.789),vec3(.209,.324,.664),blue);
 vec3 high=mix(vec3(.122,.254,.553),vec3(.039,.116,.372),blue);
 vec3 response=mix(horizon,high,zen);
 response+=belt*vec3(.283,.118,.077);
 float east=smoothstep(.402,.993,nu)*exp(-3.28*mu);
 response=mix(response,vec3(.655,.291,.129),east*(1.-.27*blue));
 vec3 floorSky=response*(.094+.906*fall);
 vec3 radiance=gl_FragColor.rgb;
 float intensity=dot(radiance,vec3(.213,.715,.072));
 float deficiency=1.-smoothstep(.024,.445,intensity);
 gl_FragColor.rgb+=twilight*deficiency*floorSky;
 // Direct sky, its image in the water and curtain walls share one radiance
 // table. Keep a neutral solar aureole and preserve haze close to the horizon.
 float lateral=1.-smoothstep(.185,.968,abs(nu));
 float zenith=smoothstep(.042,.89,mu);
 float polar=zenith*(.416+.584*lateral)*smoothstep(.185,.697,sine)*(1.-smoothstep(.31,.993,profile));
 gl_FragColor.rgb*=mix(vec3(1.),vec3(.47,.809,1.141),polar);
 gl_FragColor.rgb+=vec3(.012,.063,.117)*(.52+.48*lateral)*smoothstep(.197,.551,sine)*(1.-smoothstep(.40,.936,profile))*(1.-zenith);
#endif
}`;
export const readSky=`
uniform sampler2D airLUT;
uniform vec3 solarRay,solarIrradiance;
uniform float airMix;
vec3 molecularSky(vec3 d){
 vec2 ref=normalize(solarRay.xz+vec2(.000001,0.));
 float az=acos(clamp(dot(normalize(d.xz+vec2(0.,.000001)),ref),-1.,1.))*.31830989;
 float el=sqrt(max(0.,asin(clamp(d.y,0.,1.))*.63661977));
 vec2 uv=(vec2(az,el)*vec2(255.,111.)+.5)/vec2(256.,112.);
 return texture2D(airLUT,uv).rgb;
}
`;
export function dome(r){
 const values=new Uint16Array(bytes('air.bin')),columns=new T.DataTexture(values,160,72*6,T.RGBAFormat,T.HalfFloatType);
 columns.minFilter=columns.magFilter=T.LinearFilter;columns.needsUpdate=true;
 const table=new T.WebGLRenderTarget(256,112,{depthBuffer:false,stencilBuffer:false,type:T.HalfFloatType});
 const aerial=new T.WebGLRenderTarget(80,48*32,{depthBuffer:false,stencilBuffer:false,type:T.HalfFloatType});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const v=value=>({value}),u={sine:v(2),altitude:v(-5),profile:v(-2),aerosol:v(1),column:v(columns)};
 const mat=new T.ShaderMaterial({uniforms:u,vertexShader:`varying vec2 at; void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:viewLut,depthWrite:false,depthTest:false,blending:T.NoBlending});
 const path=mat.clone();path.uniforms=u;path.fragmentShader=valleyPath(viewLut);
 const tile=new T.Mesh(new T.PlaneGeometry(2,2),mat);
 tile.frustumCulled=false;scene.add(tile);
 const solarRay=v(new T.Vector3()),solarIrradiance=v(new T.Vector3()),airMix=v(1);
 function irradiance(altitude,mu,profile){
   let horizon=-Math.sqrt(altitude*(12742+altitude))/(6371+altitude);
   const y=71*Math.sqrt(altitude*.01),j=Math.min(70,Math.floor(y));
   let cos=Math.max(horizon+.004,mu),x=159*clamp((.537+Math.sign(cos)*Math.sqrt(Math.abs(cos)))/1.537,0,1);
   let i=Math.min(158,Math.floor(x)),k=Math.floor(profile);
   const at=(n,f)=>T.DataUtils.fromHalfFloat(values[n+f]);
   for(let f=0;f<3;f++){
    const val=(l,s)=>{let a=(160*(72*l+j+s)+i)*4;return at(a,f)*(1-x+i)+at(a+4,f)*(x-i)};
    const level=l=>(1-y+j)*val(l,0)+(y-j)*val(l,1);
    let z=(1-profile+k)*level(k)+(profile-k)*level(k+1);
    solarIrradiance.value.setComponent(f,z*smooth(-.00465,.00465,mu-horizon));
   }
 }
 return {path:aerial.texture,uniforms:{solarIrradiance,solarRay,airLUT:v(table.texture),airMix},update(sx,sy,sz,altitude,cloud){
    const h=clamp(altitude*.001,.001,9.);
    const p=clamp(.147+cloud*.96+1.045*smooth(.25,.89,cloud),0,1.9999);
    solarRay.value.set(sx,sy,sz).normalize();
    if(Math.abs(u.sine.value-sy)<.00015&&Math.abs(u.profile.value-p)<.003&&Math.abs(u.altitude.value-h)<.004)return;
    u.sine.value=sy;u.altitude.value=h;u.profile.value=p;
    u.aerosol.value=p<1?.454+.546*p:1.+1.42*(p-1);
    irradiance(h,sy,p);
    let dst=r.getRenderTarget();
    r.setRenderTarget(table);r.render(scene,camera);
    tile.material=path;r.setRenderTarget(aerial);r.render(scene,camera);tile.material=mat;r.setRenderTarget(dst);
 }}
}

