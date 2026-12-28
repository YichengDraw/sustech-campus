// Reflection field for the campus. A linear HDR capture is paired with radial
// distance in the alpha channel. Sky rays sample the live atmosphere and cloud
// shadow map at the direction of the reflected ray, including the panel warp.
import {readSky} from '../src/dome.js';
import {skylineRay} from '../src/airlight.js';
import {cloudLook} from '../src/clouds.js';

const bridge=readSky+'\nuniform vec2 metFlow; uniform float metStorm,metQ;\n'+cloudLook+'\n'+skylineRay+`
uniform vec4 mn;
uniform vec3 mnLight,haze;
uniform float cloudy;
uniform vec2 shRootAxes;
vec3 projectedSky(vec3 dir,float night){
 vec3 w=dir;
 w.xz=mat2(shRootAxes.x,-shRootAxes.y,shRootAxes.y,shRootAxes.x)*w.xz;
 float mu=max(0.,dot(w,solarRay));
 float wash=smoothstep(.21,.997,cloudy);
 vec3 a=molecularSky(w);
 a=mix(a,vec3(.358,.446,.511)*(.854+.251*min(1.,a.y)),wash*.887);
 float r=length(w-solarRay);
 float disc=1.-smoothstep(.0035,.009,r);
 a+=solarIrradiance*vec3(1.,.943,.863)*(disc*16.+pow(mu,869.)*1.36)*(1.-wash);
 float t=smoothstep(.0,.53,w.y);
 vec3 twilight=mix(vec3(.053,.082,.146),vec3(.003,.006,.019),t);
 twilight+=vec3(.026,.015,.009)*(.5+.442*w.x)*(1.-t);
 a=mix(a,twilight,smoothstep(.13,.943,night));
 float phase=max(.0,1.-dot(mnLight,mn.xyz))*.5;
 float orb=1.-smoothstep(mn.w*.65,mn.w*1.54,length(w-mn.xyz));
 a+=vec3(.71,.765,.881)*orb*phase*(1.-wash)*smoothstep(-.045,.085,mn.y);
 a=weatherDeck(a,w,mu);
 return mix(horizonColour(w,haze,solarRay,night,cloudy),a,smoothstep(.004,.132,w.y));
}
`;
// Keep the atmosphere uniforms separate from all material and district globals.
const uniforms=['mn','mnLight','haze','cloudy','metQ','metFlow','metStorm','cloudRadiance','skyScale','skyAnchor','airLUT','airMix','solarRay','solarIrradiance'];
const prefix=name=>'shEnv'+name[0].toUpperCase()+name.slice(1);
const scoped=bridge.replace(new RegExp('\\b('+uniforms.join('|')+'|molecularSky|weatherDeck|horizonColour)\\b','g'),prefix);

const lookup=`
vec2 shSkyPosition(vec3 d,vec2 tile,vec2 cell) {
  vec2 uv=.5+vec2(atan(d.z,d.x)*.1591549431,asin(clamp(d.y,-1.,1.))*.318309886);
  return cell*(tile+clamp(uv,vec2(.0038,.0076),vec2(.9962,.9924)));
}
// Match a ray to an approximate local envelope. Distant objects show less
// parallax than a nearby mullion, balcony or tree.
vec3 shResolve(vec3 shift,vec3 dir,vec3 look,float night,vec2 tile,vec2 cell,float lod){
  vec2 uv=shSkyPosition(look,tile,cell);
  vec4 day=textureLod(scProbeImages,uv,lod);
  float away=day.a;
  if(away<.835&&dot(shift,shift)>.731&&lod<1.31){
    float radial=exp2(min(11.8,(1.-away)*16.66667))-1.;
    float proj=dot(shift,dir);
    float delta=radial*radial-dot(shift,shift)+proj*proj;
    float hit=sqrt(max(delta,.001))-proj;
    float amount=.751*smoothstep(.55,3.89,hit)*smoothstep(.02,.2,delta/(1.+radial*radial));
    vec3 more=normalize(shift+dir*max(1.4,hit)+.000061);
    look=normalize(mix(look,more,amount));
    uv=shSkyPosition(look,tile,cell);
    day=textureLod(scProbeImages,uv,lod);
  }
  vec4 dark=textureLod(scProbeImages,uv+vec2(0.,.5),lod);
  vec3 bounce=(exp2(4.*mix(day.rgb,dark.rgb,night))-1.)*.33333333;
  float sky=(1.-smoothstep(.255,.328,day.a))*smoothstep(.004,.079,dir.y);
  bounce*=mix(vec3(1.),vec3(.667,.719,.782),shEnvCloudy*(1.-night)*smoothstep(.38,.186+1.,1.-day.a));
  if(sky>.006)bounce=mix(bounce,projectedSky(dir,night),sky);
  return bounce;
}
`;
export function reflectionField(k,params,fragment){
 const u=k.climate?.sky?.material?.uniforms;
 const live=!!u&&uniforms.every(i=>u[i]);
 if(live){
   for(let i of uniforms)params[prefix(i)]=u[i];
   params.shRootAxes={value:new k.T.Vector2(Math.cos(k.group.rotation.y),Math.sin(k.group.rotation.y))};
 }
 const code=live?scoped+lookup:`
vec3 shResolve(vec3 shift,vec3 dir,vec3 d,float night,vec2 tile,vec2 cell,float lod){
  vec2 coord=.5+vec2(atan(d.z,d.x)*.1591549431,asin(clamp(d.y,-1.,1.))*.318309886);
  vec2 uv=(tile+clamp(coord,vec2(.004,.008),vec2(.996,.992)))*cell;
  vec3 a=textureLod(scProbeImages,uv,lod).rgb,b=textureLod(scProbeImages,uv+vec2(0.,.5),lod).rgb;
  return (exp2(4.*mix(a,b,night))-1.)*.33333333;
}`;
 k.out.reflectionField={live,missing:uniforms.filter(i=>!u?.[i])};
 return fragment.replace('uniform sampler2D scProbeImages;','uniform sampler2D scProbeImages;\n'+code+'\n');
}
