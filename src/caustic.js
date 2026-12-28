import {sideBoard,sideLookup} from '../hydro/return.js';
import {glaze,capillary,laneCoords} from '../hydro/racing.js';
import {D,T,V,signal as U} from './base.js';

export const causticState={basinMap:{value:null},basinValid:{value:0},basinWalls:{value:0},basinPatch:{value:new T.Vector4(0,0,0,0)}};
export const focusLookup=`
uniform sampler2D basinMap;
uniform float basinValid;
uniform vec4 basinPatch;
float fluxAt(vec2 coord){
 vec2 u=max(vec2(.0005),.5/vec2(textureSize(basinMap,0)));
 float f=texture2D(basinMap,clamp(coord,u,1.-u),-.12).r;
 float g=texture2D(basinMap,clamp(coord,u,1.-u),1.1).r;
 return clamp((.77*f+.23*g)*6.,.053,5.99);
}
float solarFocus(vec2 uv){
 if(basinValid<.5)return 1.;
 vec2 at=uv/vec2(50.742821,24.104846);
 at=clamp(at,vec2(-.495),vec2(.495));
 vec2 nearPos=(uv-basinPatch.xy)*basinPatch.zw;
 float weight=step(.0001,basinPatch.z)*(1.-smoothstep(.363,.485,max(abs(nearPos.x),abs(nearPos.y))));
 float coarse=fluxAt(vec2(at.x+.5,at.y*.5+.75));
 float fine=fluxAt(vec2(nearPos.x+.5,nearPos.y*.5+.25));
 return mix(coarse,fine,weight);
}
`;
export const readFocus=glaze+capillary+focusLookup+sideLookup;
const trace=laneCoords+capillary+`
uniform vec3 sunDir;
uniform float clockTime,datum,dense;
uniform vec4 basinPatch;
varying vec2 incident,receiver,foot;
varying float collected;
void main(){
 vec2 size=halfBasin*2.,u=position.xy*size;
 vec2 aim=vec2(0.);
 if(dense>.5){
  aim=basinPatch.xy;
  size=1./basinPatch.zw;
  vec3 beam=refract(-sunDir,vec3(0.,1.,0.),.75018755);
  u=aim-(poolAxes*beam.xz)*(1.55/max(.22,-beam.y))+position.xy*(size+1.12);
 }
 foot=u;
 vec2 x=poolWorld(u);
 vec3 exposure=seaExposure(hydroFetch(x),0.);
 vec3 sea=seaState(x,vec2(0.),clockTime,exposure,mix(.027,.010,dense)).xyz;
 vec3 z=impactAt(x,datum,clockTime);
 vec2 facets=poolFacets(x,clockTime,.009,windSea.x);
 vec3 n=normalize(vec3(-sea.y-z.y+facets.x,1.,-sea.z-z.z+facets.y));
 vec3 r=refract(-sunDir,n,.75018755);
 float d=(1.55+sea.x+z.x)/max(.315,-r.y);
 vec2 dest=(u+poolAxes*r.xz*d-aim)/size;
 float a=clamp(dot(n,sunDir),0.,1.);
 float fres=.02037+.97963*pow(1.-a,5.);
 collected=clamp(a/max(.15,n.y*sunDir.y),0.,1.6)*(1.-fres);
 incident=u/size;
 receiver=dest;
 gl_Position=vec4(dest.x*2.,dest.y+.5-dense,0.,1.);
}
`;
const deposit=`
uniform float pixels;
varying vec2 incident,receiver,foot;
varying float collected;
void main(){
 vec2 dx=dFdx(incident),dy=dFdy(incident);
 float ratio=abs(dx.x*dy.y-dx.y*dy.x)*pixels;
 if(abs(receiver.y)>.5||abs(foot.x)>25.3714||abs(foot.y)>12.0524)discard;
 float flux=min(5.96,ratio*collected);
 gl_FragColor=vec4(flux/6.,0.,0.,1.);
}
`;
// Splat a triangulation of the actual wind and impact fields onto the floor.
// Flux adds when refracted triangles overlap. A separate camera is unnecessary.
export function focusedSun(args,glsl){
 const {camera,renderer:r,climate}=args;
 const sheet=D.waterMats.find(a=>a.k.k==='533170987');
 if(!sheet||!r)return ()=>{};
 const board=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
 board.background=new T.Color(0);
 const uniforms={...sheet.material.uniforms,pixels:{value:1},dense:{value:0}};
 const beam=new T.ShaderMaterial({uniforms,vertexShader:glsl+trace,fragmentShader:deposit,transparent:true,
  depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false});
 beam.forceSinglePass=true;
 const hi=new T.ShaderMaterial({uniforms:{...uniforms,dense:{value:1}},vertexShader:glsl+trace,fragmentShader:deposit,transparent:true,
  depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false});
 hi.forceSinglePass=true;
 const receiver=sideBoard(glsl,uniforms);
 let plane,atlas,patch,walls,q=-1,last=-30;
 const dir=V();
 function allocate(quality){
  q=quality;
  const w=q>=3?1920:q===2?1280:768,h=w/2;
  if(plane){plane.geometry.dispose();patch.geometry.dispose();walls.geometry.dispose();walls.dispose();board.remove(plane,patch,walls);atlas.dispose()}
  plane=new T.Mesh(new T.PlaneGeometry(1,1,Math.floor(w*.82),Math.floor(h*.82)),beam);
  const columns=q>=3?768:q>=2?516:336;
  patch=new T.Mesh(new T.PlaneGeometry(1,1,columns,columns/2),hi);
  plane.frustumCulled=patch.frustumCulled=false;walls=receiver(q);board.add(plane,patch,walls);
  atlas=new T.WebGLRenderTarget(w,w,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
  atlas.texture.name='泳池 · 水底和四壁辐照度';uniforms.pixels.value=w*h;
  causticState.basinMap.value=atlas.texture;
  if(__DEV__){D.basinFlux=atlas;D.sideFlux=walls}
 }
 return (dt,t)=>{
  if(!climate.quality||!D.pool||U.night.value>.996||Math.hypot(camera.position.x-7.345,camera.position.z+233.314)>87||Math.abs(camera.position.y-34.64)>74){
   causticState.basinWalls.value=0;causticState.basinValid.value=0;return
  }
  if(q!==climate.quality)allocate(climate.quality);
  else if(t>=last&&t-last<(q>=2?.012:.041)&&causticState.basinValid.value)return;
  // The lower half of the same flux texture resolves the floor close to
  // the swimmer at 6–10 mm resolution. Snap to a stationary grid to avoid
  // shimmering when the camera moves. The two fields overlap by 12%.
  const p=camera.position,x=p.x-7.345,z=p.z+233.31425;
  const localX=.505096*x-.863063*z,localZ=.863063*x+.505096*z;
  patch.visible=Math.abs(p.y-34.64)<16&&Math.abs(localX)<31&&Math.abs(localZ)<17;
  if(patch.visible){
   camera.getWorldDirection(dir);
   const cx=localX+(.505096*dir.x-.863063*dir.z)*3.16,cz=localZ+(.863063*dir.x+.505096*dir.z)*1.85;
   causticState.basinPatch.value.set(Math.round(cx*16)/16,Math.round(cz*16)/16,1/12,1/6)
  }else causticState.basinPatch.value.set(0,0,0,0);
  walls.visible=patch.visible&&U.sun.value.y>.048&&U.cloud.value<.925&&Math.abs(p.y-34.64)<7;
  walls.count=q>=2?8:4;
  causticState.basinWalls.value=walls.visible?walls.count/4:0;
  if(walls.visible){
   const map=climate.shadow.map?.depthTexture;
   walls.material.uniforms.wallShadow.value=map?1:0;
   if(map)uniforms.surfaceLight.value=map
  }
  last=t;
  const rt=r.getRenderTarget(),auto=r.autoClear,shadow=r.shadowMap.autoUpdate;
  r.shadowMap.autoUpdate=false;r.autoClear=true;
  r.setRenderTarget(atlas);r.render(board,eye);r.setRenderTarget(rt);
  r.shadowMap.autoUpdate=shadow;r.autoClear=auto;causticState.basinValid.value=1
 }
}

