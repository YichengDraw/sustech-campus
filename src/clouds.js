// Project a moving, self-shadowed cumulus layer onto a directional cache.
// Each viewpoint reprojects the volume from its last anchor, including the
// reflected camera below a water surface. No precomputed sky video.
import {T,D,signal as U,smooth,clamp} from './base.js';
const mie=`
float cpHG(float mu,float g){
 float x=max(.0003,1.+g*g-2.*mu*g);
 return (1.-g*g)/(x*sqrt(x));
}
`;
export const field=`
float cloudBase(float cloud,float rain){
 return 914.+152.*(1.-smoothstep(.11,.86,cloud))-493.*rain;
}
float cloudSpan(float cloud,float rain){return 1430.+623.*cloud-238.*rain;}
vec2 cloudDensity(vec3 q,float h,float cover,float strength){
 vec2 mass=texture(metCloud,q).rg;
 vec2 cell=texture(metCloud,q*2.973+vec3(.337,.145,.37)).rg;
 float front=texture(metCloud,q.zxy*vec3(.43,.43,.35)+vec3(.627,.44,.32)).r;
 float base=.634*mass.x+.173*cell.x+.193*front+.077*(mass.y-.48)+.063*(cell.y-.48);
 // Flattened condensation level, buoyant cores and eroded upper edges.
 float height=(.206+.079*strength)*(1.-smoothstep(.006,.124,h))+.22*h*h+.093*h+.14*smoothstep(.774,1.,h);
 // An optically thick sheet still has shallow cellular holes and ragged
 // lower fragments. Larger updraft cells brighten thin regions by reducing
 // their projected optical depth, including in the reflected sky.
 float sheet=smoothstep(.58,.92,cover)*(1.-.78*strength);
 float scallops=(mass.x-.47)*.188+(cell.x-.47)*.401+(cell.y-.505)*.173;
 float raw=base-.524+.205*cover-height+sheet*(scallops-.069);
 return vec2(raw,cell.g);
}
vec3 toCells(vec3 p,float t){
 return p*vec3(.000088,.000106,.000088)+vec3(.186,.22+t*.000326,.23);
}
`;
const march=mie+field+`
float attenuator(vec3 p,vec3 toSun,float h,float dsun,float cover,float rain,float distance){
   float z=h+distance*dsun;
   if(z>=1.||z<=0.)return 0.;
   return smoothstep(-.033,.16,cloudDensity(p+distance*toSun,z,cover,rain).x);
}
vec4 layer(vec3 view,vec3 sun){
 float mu=dot(view,sun);
 float rain=1.-exp(-rainRate*.069);
 float bottom=cloudBase(cover,rain),thickness=cloudSpan(cover,rain);
 float lo=max(0.,(bottom-origin.y)/view.y),hi=min(24600.,(bottom+thickness-origin.y)/view.y);
 if(hi<=lo||view.y<.016)return vec4(0.);
 float lengthRay=hi-lo;
 float phase=.198*cpHG(mu,.68)+.58*cpHG(mu,-.147)+.11*cpHG(mu,.178);
 float fade=smoothstep(.018,.095,view.y)*(1.-smoothstep(16200.,23500.,lo));
 float dry=1.-smoothstep(.31,.947,cover);
 float sheet=smoothstep(.58,.92,cover)*(1.-.78*rain);
 float depth=mix(.0097,.0218,dry)+.005*rain;
 depth*=1.-sheet*.294;
 float t1=max(0.,sun.y);
 float day=1.-night;
 vec3 direct=mix(vec3(1.,.94,.885),vec3(1.,.43,.19),dusk);
 direct*=day*(.65+.52*dry)*(.686+.447*sqrt(t1))*(1.-rain*.66)*smoothstep(-.119,.041,sun.y);
 vec3 ambient=mix(vec3(.331,.503,.755),vec3(.305,.274,.527),dusk);
 ambient=mix(ambient,vec3(.218,.313,.554),1.-smoothstep(-.052,.057,sun.y));
 ambient=mix(ambient,vec3(.037,.040,.071)*(1.-.532*view.y),night)*(1.-rain*.51);
 vec3 earth=mix(ambient*vec3(.88,.88,.76),vec3(.017,.019,.035),night);
 float n=min(293.,ceil(lengthRay/mix(86.,205.,smoothstep(.021,.264,view.y)))+mix(27.,116.,fidelity));
 int count=int(n);
 float width=lengthRay/n;
 vec3 dir=toCells(sun,0.)-toCells(vec3(0.),0.);
 float dSun=sun.y/thickness;
 float T=1.;
 vec3 E=vec3(0.);
 float rotation=texelFetch(cloudRanks,ivec2(gl_FragCoord.xy)&ivec2(127),0).r;
 float jitter=(rotation-.5)*.524;
 for(int j=0;j<294;++j){
   if(j>=count||T<.004)break;
   float dist=lo+width*(float(j)+.5+jitter);
   vec3 p=origin+dist*view;
   float h=clamp((p.y-bottom)/thickness,0.,1.);
   vec3 q=toCells(p,seconds);
   vec2 pair=cloudDensity(q,h,cover,rain);
   if(pair.r<-.064)continue;
   vec2 micro=texture(metCloud,q*8.274+vec3(.343,.04,.762)).rg;
   float core=pair.r+.156*(micro.g-.504)+.088*(micro.r-.432);
   float edge=texture(metCloud,q*20.371).g;
   core+=.064*(edge-.491);
   float rho=smoothstep(-.023,.141,core);
   if(rho<.001)continue;
   float opt=36.*rho;
   opt+=attenuator(q,dir,h,dSun,cover,rain,76.)*84.;
   opt+=attenuator(q,dir,h,dSun,cover,rain,181.)*158.;
   opt+=attenuator(q,dir,h,dSun,cover,rain,403.)*285.;
   opt+=attenuator(q,dir,h,dSun,cover,rain,742.)*418.;
   opt+=attenuator(q,dir,h,dSun,cover,rain,1258.)*489.;
   float z=opt*depth;
   float trans=exp(-z);
   float powder=1.-exp(-2.16*z);
   float scatter=trans*phase+.48*exp(-.341*z)*(.63+.37*phase)+.279*exp(-.087*z);
   float op=1.-exp(-rho*depth*width);
   vec3 L=ambient*(.473+.61*h+.285*trans)+earth*.122;
   L+=direct*scatter*(.748+.519*powder);
   L+=night*moonColor*(.154+trans)*.027*cpHG(dot(view,moonDir),.55);
   // Use the vertical gradient of optical thickness to shade hanging
   // masses even when the sun path never reaches a clear part of the dome.
   if(sheet>.01){
     float bright=exp(-.171*z);
     float thick=smoothstep(-.04,.24,pair.r);
     vec3 grey=mix(vec3(1.03,.99,.965),vec3(.91,.975,1.086),thick);
     vec3 underside=vec3(dot(ambient,vec3(.25,.65,.10)))*(.115+.213*h+.128*(1.-thick));
     vec3 bounced=direct*bright*(.865+.51*max(.0,mu));
     vec3 diffused=grey*(underside+bounced+ambient*.041);
     L=mix(L,diffused,sheet*(.87-.28*night));
   }
   float distance=exp(-dist*(.000029+.000009*cover));
   vec3 fog=mix(ambient,haze,.627);
   E+=mix(fog,L,distance)*op*T;
   T*=1.-op;
 }
 return vec4(E,1.-T)*fade;
}
`;
const shader=`
uniform highp sampler3D metCloud;
uniform sampler2D cloudRanks;
uniform float seconds,cover,rainRate,night,dusk,fidelity;
uniform vec3 origin,solar,moonColor,moonDir,haze;
varying vec2 at;
`+march+`
void main(){
 float azimuth=(at.x-.5)*6.28318531;
 float h=1.57079633*(.65*at.y+.35*at.y*at.y);
 vec3 ray=vec3(sin(azimuth)*cos(h),sin(h),cos(azimuth)*cos(h));
 gl_FragColor=layer(ray,solar);
}
`;
export const cloudLook=`
uniform sampler2D cloudRadiance;
uniform vec3 skyAnchor;
uniform float skyScale;
vec3 weatherDeck(vec3 clear,vec3 view,float sunCosine){
 if(view.y<=.008||metQ<.5)return clear;
 vec3 p=cameraPosition-vec3(metFlow.x*1.83,0.,metFlow.y*1.83);
 vec3 ray=normalize(view+(p-skyAnchor)*view.y/max(323.,skyScale-p.y));
 float az=atan(ray.x,ray.z)*.1591549431+.5;
 float h=max(0.,asin(clamp(ray.y,0.,1.))*.636619772);
 float el=(sqrt(.4225+1.4*h)-.65)/.7;
 vec2 uv=vec2(az,el);
 vec2 cell=vec2(.609,.564)/vec2(textureSize(cloudRadiance,0));
 // A separable reconstruction over the four nearest bilinear taps prevents
 // long stretched streaks when the lens projects one angular cell to several pixels.
 vec4 deck=(texture2D(cloudRadiance,uv+cell)+texture2D(cloudRadiance,uv-cell)+
            texture2D(cloudRadiance,uv+cell*vec2(-1.,1.))+texture2D(cloudRadiance,uv+cell*vec2(1.,-1.)))*.25;
 vec3 charge=vec3(.648,.804,1.)*metStorm*(1.+2.33*exp(-18.*(1.-dot(view,normalize(vec3(-.58,.45,-.38))))));
 return clear*(1.-deck.a)+deck.rgb+charge*deck.a;
}
`;
export function clouds(renderer,uniforms){
 const val=value=>({value}),vec=()=>val(new T.Vector3());
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const ranks=new T.DataTexture(D.data['skyRanks.bin']||new Uint8Array(16384).fill(127),128,128,T.RedFormat,T.UnsignedByteType);
 ranks.needsUpdate=true;
 const u={cloudRanks:val(ranks),metCloud:uniforms.metCloud,seconds:val(0),cover:val(0),rainRate:val(0),night:val(0),dusk:val(0),origin:vec(),solar:vec(),moonDir:vec(),moonColor:vec(),haze:val(new T.Color()),fidelity:val(1)};
 const tube=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthWrite:false,depthTest:false,blending:T.NoBlending,vertexShader:`varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:shader}));
 tube.frustumCulled=false;scene.add(tube);
 const opt={depthBuffer:false,stencilBuffer:false,type:T.HalfFloatType,wrapS:T.RepeatWrapping};
 let sky=new T.WebGLRenderTarget(1,1,opt),bank=sky.clone(),at=0,last=-110,level=-1,amount=-2;
 const extra={cloudRadiance:val(sky.texture),skyAnchor:vec(),skyScale:val(1300)};
 Object.assign(uniforms,extra);
 const cur=new T.Vector3(),saved=new T.Vector3();
 function finish(){
   [sky,bank]=[bank,sky];extra.cloudRadiance.value=sky.texture;
   extra.skyAnchor.value.copy(u.origin.value);last=u.seconds.value;
   saved.copy(u.solar.value);amount=u.cover.value;
   extra.skyScale.value=1066-152*smooth(.11,.86,amount)-493*(1-Math.exp(-u.rainRate.value*.069))+.301*(1430+623*amount);
   at=0;
 }
 function render(start,end){
   let dst=renderer.getRenderTarget();
   bank.scissor.set(start,0,end-start,bank.height);bank.scissorTest=true;
   renderer.setRenderTarget(bank);renderer.render(scene,cam);renderer.setRenderTarget(dst);
 }
 return {refresh(camera,t,quality,forced){
   if(quality<.5){level=0;return}
   const flow=U.windFlow.value,dir=uniforms.solarRay.value;
   cur.copy(camera.position);cur.x-=1.83*flow.x;cur.z-=1.83*flow.y;
   let reset=level!==quality||Math.abs(amount-U.cloud.value)>.064||Math.abs(t-last)>22;
   if(level!==quality){
    const width=quality>2.5?4608:quality>1.5?3072:2048;
    sky.setSize(width,width/4);bank.setSize(width,width/4);level=quality;
   }
   const d=cur.distanceToSquared(extra.skyAnchor.value);
   const angular=saved.distanceToSquared(dir);
   reset=reset||d>152*152||angular>.084*.084||Math.abs(u.night.value-U.night.value)>.089;
   if(!reset&&at===0&&d<23*23&&Math.abs(t-last)<5.7&&angular<.00029&&Math.abs(u.night.value-U.night.value)<.012)return;
   if(reset||at===0){
     u.origin.value.copy(cur);u.seconds.value=t;u.cover.value=U.cloud.value;u.rainRate.value=U.rainRate.value;
     u.night.value=U.night.value;u.dusk.value=U.sky.value;
     u.solar.value.copy(dir);u.haze.value.copy(U.haze.value);
     const m=uniforms.mn.value;
     u.moonDir.value.set(m.x,m.y,m.z);u.moonColor.value.set(.59,.78,1.).multiplyScalar(smooth(-.04,.31,m.y));
     u.fidelity.value=[0,.21,.59,1][quality];
   }
   const end=reset?bank.width:Math.min(bank.width,at+(forced?512:128));
   if(reset)at=0;
   render(at,end);at=end;
   if(at===bank.width)finish()
 }}
}

