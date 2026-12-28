// Pool gallery. The broad wall and upper beam belong to the documented
// sports-day scene. Column finish, drip edges and cover joints are estimates.
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {D,standard,signal as U,addBox} from '../src/base.js';
import {laneCoords,capillary} from './racing.js';

const sgraffito=laneCoords+capillary+`
varying vec3 plasterP;
uniform float pierClock,pierNight,pierCloud,pierRain,pierWind;
uniform vec3 pierSun;
uniform sampler2D pierSand;
// Low diffuse return from the wet paving and water. A sunbeam can land
// on the outer wall only when the reflected ray intersects the open pool.
vec3 poolReturn(vec3 p,vec3 N){
 vec2 q=poolSpace(p.xz);
 float h=p.y-34.64;
 vec2 m=q-clamp(q,-halfBasin,halfBasin);
 float distanceToEdge=max(.01,length(m));
 vec3 back=vec3(transpose(poolAxes)*(-m),.71-h).xzy;
 float front=max(.0,dot(normalize(back),N));
 float sky=(1.-pierNight)*(.85+.15*pierSun.y)*(1.-.493*pierCloud);
 float wall=.35+.65*smoothstep(-.2,1.4,h);
 float solid=front*wall/(1.+distanceToEdge*.134+abs(h)*.164);
 vec3 received=vec3(.029,.071,.093)*sky*solid;
 vec3 up=pierSun*vec3(1.,-1.,1.);
 float oblique=max(.06,pierSun.y);
 float incidence=max(0.,dot(up,N));
 vec2 start=q+poolAxes*up.xz*(h/oblique);
 vec2 margin=halfBasin-abs(start);
 float width=length(fwidth(start));
 float scatter=.07*.5*h/oblique;
 float patchPier=smoothstep(-.5*scatter,.12+scatter,min(margin.x,margin.y));
 float mask=incidence*patchPier*smoothstep(.102,.26,oblique)*sky*(1.-pierCloud);
 if(mask>.0021){
  float r=.02037+.97963*pow(1.-clamp(oblique,0.,1.),5.);
  vec2 tilt=poolFacets(poolWorld(start),pierClock,width,pierWind);
  float shear=dot(tilt,pierSun.xz)*24.;
  float fold=inversesqrt(.103+min(1.06,(shear-.103)*(shear-.103)*7.5));
  float brightness=mix(1.,.684*fold,.558*(1.-smoothstep(.026,.196,width)));
  received+=vec3(1.,.954,.835)*(mask*r*1.744*brightness);
 }
 return received;
}
`;
function finish(coated){
 const id=coated?'poolEdgeCover':'poolPier';
 if(D.mats[id])return D.mats[id];
 const mat=standard(id,0xffffff,coated?.414:.781,coated?.397:.01);
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{pierClock:U.time,pierNight:U.night,pierCloud:U.cloud,
    pierSun:U.sun,pierRain:U.wet,pierWind:U.wind10,pierSand:{value:D.tex.concrete}});
  s.vertexShader='varying vec3 plasterP;\n'+s.vertexShader.replace('#include <project_vertex>',`
   vec4 pierPoint=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    pierPoint=instanceMatrix*pierPoint;
   #endif
   plasterP=(modelMatrix*pierPoint).xyz;
   #include <project_vertex>`);
  s.fragmentShader=sgraffito+s.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec2 axes=poolSpace(plasterP.xz);
    vec2 plaster=vec2(axes.x+axes.y,plasterP.y-34.883);
    float bloomPier=texture2D(pierSand,mat2(.613,.186,-.186,.613)*plaster).g-.142;
    float washPier=texture2D(pierSand,plaster*vec2(1.83,.067)).b-.142;
    float wetPier=1.-smoothstep(.016,.11+.197*pierRain+.392*washPier,plaster.y-.117*bloomPier);
    float basePier=1.-smoothstep(.0,.12,plaster.y);
    float above=1.-smoothstep(.0,.82,abs(plaster.y-5.612));
    float patina=(.326*bloomPier+.217*washPier)*${coated?'.438':'1.'};
    diffuseColor.rgb*=1.+patina-.187*wetPier-.275*basePier-.164*above;
   `)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor*=1.-(.21+.134*pierRain)*wetPier;')
   .replace('#include <opaque_fragment>',`
    vec3 intoPool=inverseTransformDirection(normal,viewMatrix);
    vec3 returnColour=poolReturn(plasterP,intoPool);
    outgoingLight+=returnColour*(diffuseColor.rgb+${coated?'vec3(.103,.159,.177)':'vec3(.019)'});
    #include <opaque_fragment>`);
 };
 mat.customProgramCacheKey=()=>id;
 return mat;
}

export function galleryTrim(){return finish(false)}
export function pierRun({p,k,a,plinth}){
 const top=5.782,h=top-plinth,y=(top+plinth)*.5;
 const pier=new RoundedBoxGeometry(.412,h,.483,2,.014);
 const strip=new RoundedBoxGeometry(.056,h,.532,2,.008);
 const base=new RoundedBoxGeometry(.426,.164,.5,2,.009);
 const stone=finish(false),cover=finish(true);
 return v=>{
  const C=p(-8.585,v,y);
  k.b.put(pier,stone,...C,1,1,1,a,0xe0d8cb,true);
  addBox(...C,.412,h,.483,a);
  k.b.put(strip,cover,...p(-8.372,v,y),1,1,1,a,0x46535b,false);
  k.trim.put(base,stone,...p(-8.585,v,plinth+.081),1,1,1,a,0xaca699,false);
  // Cover joints are under a centimetre deep. Retain the collision
  // envelope and all movement clearances of the original stanchion.
  for(let s of [-1,1]){
   k.trim.box('tint',...p(-8.342,v+s*.248,y),.006,h,.009,a,0x7d8588,false,false);
   for(let r of [.221,2.768,5.471]){
    k.trim.disk('steel',...p(-8.338,v+s*.202,r),.007,.008,[0,a,Math.PI*.5],0x9c9691,7,false)
   }
  }
  for(let m of [.176,2.854,5.622])k.trim.box('tint',...p(-8.343,v,m),.006,.009,.511,a,0x263135,false,false);
 }
}

