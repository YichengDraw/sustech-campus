// One low-E unit seen through the two differently inclined openings of
// the terracotta screen. The reflection sees the same air and advected
// cloud textures as the sky dome, with a short ray test for the next fin.
import {signal as U} from '../src/base.js';
import {readSky} from '../src/dome.js';
import {cloudLook} from '../src/clouds.js';

// The solar/atmospheric uniforms are also used by common material patches.
// Keep the local names disjoint to allow those patches in either order.
const intern=(s)=>s.replace(/\b(airLUT|solarRay|solarIrradiance|airMix|molecularSky|cloudRadiance|skyAnchor|skyScale|metQ|metFlow|metStorm|weatherDeck)\b/g,'ydWindow_$1');
const decoder=intern(`
 uniform vec2 metFlow;
 uniform float metQ,metStorm;
 ${readSky}
 ${cloudLook}
 vec3 ydWindowSky(vec3 ray){
  vec3 air=molecularSky(ray);
  float weather=smoothstep(.21,.997,cOvercast);
  air=mix(air,vec3(.394,.478,.574),weather*.899);
  float sun=clamp(dot(ray,solarRay),0.,1.);
  vec3 sky=weatherDeck(air,ray,sun);
  vec3 glint=solarIrradiance*vec3(1.,.925,.79)*pow(sun,1574.)*(1.-weather);
  return mix(sky,cAerial*.72,.53*(1.-smoothstep(.012,.2,ray.y)))+glint*.86;
 }
`);
export function applySky(s,climate){
 const air=climate?.sky?.material?.uniforms;
 const dynamic=air?.cloudRadiance&&air?.airLUT;
 if(dynamic)for(const key of ['solarRay','solarIrradiance','airLUT','airMix','cloudRadiance','skyAnchor','skyScale','metQ','metStorm','metFlow'])s.uniforms['ydWindow_'+key]=air[key];
 Object.assign(s.uniforms,{cOvercast:U.cloud,cDusk:U.sky,cAerial:U.haze,cWetGlass:U.wet});
 s.vertexShader='varying vec2 bayPane;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nbayPane=uv;');
 s.fragmentShader=`
 varying vec2 bayPane;
 uniform float cOvercast,cDusk,cWetGlass;
 uniform vec3 cAerial;
 ${dynamic?decoder:'vec3 ydWindowSky(vec3 ray){return cAerial*mix(.9,.64,ray.y);}'}
 `+s.fragmentShader;
}
export const exterior=`
 // Panel basis and long-wave deflection in the annealed sheets. Use the
 // same deflection on both sides of a transom. No screen-space jitter.
 if(outside>.5 && bayPane.x>1.5){
  vec3 n=normalize(cN),t=vec3(n.z,0.,-n.x);
  vec3 view=normalize(cameraPosition-vCWorld);
  float shortLeaf=1.-step(3.5,bayPane.x);
  float endPane=step(5.5,bayPane.x);
  float pitch=bayPane.y;
  float east=step(-164.,vCWorld.x)*(1.-step(2.65,vCWorld.z));
  float service=1.-step(-212.,vCWorld.x);
  float run=mix(.012,.246,east*(1.-service));
  float rise=mix(.568,.462,service);
  float u=clamp(bayPane.x-(shortLeaf>.5?2.:(endPane>.5?6.:4.)),0.,1.);
  float width=max(.001,pitch*mix(1.-run,run,shortLeaf));
  vec2 slope=normalize(vec2(width,mix(-rise,rise,shortLeaf)));
  vec3 baseN=mix(t*slope.y+n*slope.x,n,endPane);
  vec3 baseT=vec3(baseN.z,0.,-baseN.x);

  float y=vCWorld.y-bayLevel;
  float v=fract(y);
  float tint=fract(diffuseColor.g*171.73);
  float paneShift=fract(floor(y)*.754877+tint*.6629)-.5;
  vec2 bow=(vec2(u,v)-.5)*vec2(.011,.007)+vec2(tint-.5,paneShift)*.006;
  vec3 normalPane=normalize(n+t*bow.x+vec3(0.,bow.y,0.));
  vec3 ray=reflect(-view,normalPane);
  // A ray must rise past the first crest it meets. Its gap in the
  // horizontal section is the cross product of both normalised vectors.
  float a=dot(ray,baseT),b=dot(ray,baseN);
  float crest=pitch*mix(1.-u*(1.-run),1.-run+u*run,shortLeaf);
  float ridge=rise*mix(u,1.-u,shortLeaf);
  float opening=(b*crest-abs(a)*ridge)*inversesqrt(max(.014,crest*crest+ridge*ridge));
  float escapes=mix(smoothstep(-.07,.102,opening),1.,endPane);
  float highSky=smoothstep(.058,.262,ray.y);
  float skyPath=escapes*highSky;
  float face=clamp(dot(normalPane,view),.001,1.);
  float baseR=mix(mix(.196,.308,shortLeaf),.399,endPane);
  float f=baseR+(1.-baseR)*pow(1.-face,5.);
  vec3 lowTint=mix(vec3(.622,.823,.958),vec3(.795,.962,.997),.21+.62*tint);
  vec3 air=ydWindowSky(ray);
  vec3 skyReturn=air*lowTint*f*(1.082+.129*paneShift+.04*cWetGlass);
  // Keep local trees, soffits, furniture and lights in the box probe.
  // Above roofline the real low-angle air path replaces the distant sky.
  vec3 local=outgoingLight*lowTint;
  float power=dot(local,vec3(.219,.702,.079));
  local=local/(1.+1.425*max(.0,power));
  vec3 reflected=mix(local*.787,skyReturn,.812*skyPath);
  // The reverse face of the next earthen panel screens glancing rays.
  vec3 shade=local*.393+vec3(.014,.02,.025)*daylight;
  reflected=mix(shade,reflected,escapes);
  float gasket=1.-smoothstep(.0,.029+min(.06,fwidth(u)),min(u,1.-u));
  float edge=1.-smoothstep(.0,.037+min(.055,fwidth(y)),min(v,1.-v));
  float daylightPower=(1.-cNight)*(1.-.297*cDusk);
  // Slightly warmer absorption for the horizontal slit panes across the
  // red bays. The adjacent short faces see more of the blue sky.
  float stripSilver=1.-max(endPane,shortLeaf);
  reflected*=mix(vec3(1.),vec3(1.026,.941,.869),stripSilver);
  reflected+=vec3(.0018,.004,.0057)*endPane;
  reflected*=1.-.184*gasket-.072*edge;
  outgoingLight=mix(outgoingLight,reflected,daylightPower);
  diffuseColor.a=mix(diffuseColor.a,.966+.025*f,daylight);
 }
`;
