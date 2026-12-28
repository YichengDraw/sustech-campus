// The red channel of the refraction map already receives the floor.
// Green and blue integrate outgoing flux on the two illuminated walls.
// Both reflected and transmitted rays use the actual simulation normals.
import {T} from '../src/base.js';
import {laneCoords,capillary} from './racing.js';

const projection=laneCoords+capillary+`
uniform vec3 sunDir;
uniform float clockTime,datum;
uniform vec4 basinPatch;
uniform highp sampler2DShadow surfaceLight;
uniform mat4 surfaceSun;
uniform float wallShadow;
varying vec2 arrival,waterXY;
varying float carried,coverage;
flat varying vec4 panel;
void main(){
 int id=gl_InstanceID;
 bool face=(id&2)!=0;
 bool air=(id&1)!=0;
 bool detail=id>=4;
 vec2 beam=poolAxes*sunDir.xz;
 vec2 radius=face?halfBasin.yx:halfBasin;
 float signSide=sign(face?beam.x:beam.y);
 float across=abs(face?beam.x:beam.y),along=face?beam.y:beam.x;
 float span=detail?12. : 2.*radius.x;
 float centre=detail?(face?basinPatch.y:basinPatch.x):0.;
 float width=air?min(2.91,.081+.472*across/max(.103,sunDir.y)):
                .123+1.99*across/sqrt(1.-.5628*dot(beam,beam));
 float edge=(position.y+.5)*width;
 float t=position.x*(span+.974)+centre+edge*along/max(.094,across);
 vec2 loc=vec2(t,(edge-radius.y)*signSide);
 waterXY=face?loc.yx:loc;
 vec2 x=poolWorld(waterXY);
 vec3 exposure=seaExposure(hydroFetch(x),0.);
 vec3 sea=seaState(x,vec2(0.),clockTime,exposure,detail?.011:.026).xyz;
 vec3 z=impactAt(x,datum,clockTime);
 vec2 facets=poolFacets(x,clockTime,.009,windSea.x);
 vec3 n=normalize(vec3(-sea.y-z.y+facets.x,1.,-sea.z-z.z+facets.y));
 // Unpolarised dielectric Fresnel and the projected collecting area.
 float ci=clamp(dot(n,sunDir),.0001,1.);
 const float eta=.75018755;
 float ct=sqrt(1.-eta*eta*(1.-ci*ci));
 float s=(eta*ci-ct)/(eta*ci+ct),p=(ci-eta*ct)/(ci+eta*ct);
 float F=.5*(s*s+p*p);
 vec3 ray=air?reflect(-sunDir,n):refract(-sunDir,n,eta);
 vec2 r=poolAxes*ray.xz;
 if(face)r=r.yx;
 float sine=-r.y*signSide;
 float distanceToWall=edge/max(.054,sine);
 float level=sea.x+z.x;
 float y=level+ray.y*distanceToWall;
 float u=t+r.x*distanceToWall;
 float unblocked=1.;
 if(wallShadow>.5){
  vec3 at=(surfaceSun*vec4(x.x,datum+level+.019,x.y,1.)).xyz;
  float live=1.-smoothstep(.449,.496,max(abs(at.x-.5),abs(at.y-.5)));
  if(live>.001)unblocked=mix(1.,texture(surfaceLight,vec3(at.xy,at.z-.000108)),live);
 }
 carried=ci/max(.76,n.y)*(air?F:1.-F)*unblocked;
 carried*=smoothstep(.05,.133,sine)*smoothstep(.00,.14,across);
 coverage=abs(u)-radius.x;
 arrival=vec2((u-centre)/span,y);
 panel=vec4(span,face?1.:0.,detail?1.:0.,air?1.:0.);
 float band=(y+1.6)/2.117;
 gl_Position=vec4(2.*arrival.x,band+panel.y-1.,0.,1.);
}`;
const landing=`
uniform float pixels;
varying vec2 arrival,waterXY;
varying float carried,coverage;
flat varying vec4 panel;
void main(){
 vec2 dx=dFdx(waterXY),dy=dFdy(waterXY);
 float density=abs(dx.x*dy.y-dx.y*dy.x)*pixels/(panel.x*2.117);
 float y=arrival.y;
 if(coverage>.009||y< -1.585||y>.488||abs(waterXY.x)>25.372||abs(waterXY.y)>12.053)discard;
 if((panel.w>.5&&y<-.023)||(panel.w<.5&&y>.023))discard;
 // Air and underwater receivers share an origin but are disjoint apart
 // from the few millimetres swept by the moving contact line.
 float scale=panel.w>.5?1.:.18;
 float g=min(1.,density*carried*scale);
 gl_FragColor=vec4(0.,g*(1.-panel.z),g*panel.z,1.);
}`;

export function sideBoard(glsl,uniforms){
 const material=new T.ShaderMaterial({uniforms:{...uniforms,wallShadow:{value:0}},
  vertexShader:glsl+projection,fragmentShader:landing,transparent:true,
  depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false});
 material.forceSinglePass=true;
 return quality=>{
  const n=quality>=3?964:(quality>=2?574:288);
  const m=quality>=3?76:(quality>=2?49:27);
  const walls=new T.InstancedMesh(new T.PlaneGeometry(1,1,n,m),material,8);
  walls.name='泳池 · 反射与折射光束';
  walls.frustumCulled=false;
  return walls
 }
}

export const sideLookup=`
uniform float basinWalls;
// Incident light per unit area of wall, relative to a surface normal to
// the sun. The near field spans twelve metres and follows the swimmer.
float onWall(vec2 uv,bool endFace,float height,vec3 L){
 if(basinWalls<.5||basinValid<.5)return 0.;
 vec2 direction=poolAxes*L.xz;
 float axis=endFace?uv.x:uv.y;
 float transverse=endFace?direction.x:direction.y;
 if(axis*transverse>=0.)return 0.;
 float t=endFace?uv.y:uv.x;
 float span=endFace?24.104846:50.742822;
 float rect=endFace?1.:0.;
 float band=.5*(rect+clamp((height+1.6)/2.117,.006,.978));
 float fine=(t-(endFace?basinPatch.y:basinPatch.x))/12.;
 float blend=step(1.5,basinWalls)*(1.-smoothstep(.365,.479,abs(fine)));
 vec2 c=vec2(clamp(t/span+.5,.002,.998),band);
 vec2 q=vec2(clamp(fine+.5,.002,.998),band);
 float g=texture2D(basinMap,c,.73).g;
 float b=texture2D(basinMap,q,.96).b;
 return mix(g,b,blend);
}
`;

