import {padShade} from './padshade.js';
// Forward-project sunlight through the same height, slope and impact fields
// used to shade the visible lake. Reuse the pool integrator's flux convention,
// but select the local water body and trace in a camera-local, metric footprint.
const trace=`
uniform float clockTime,datum,bedDepth;
uniform vec3 sunDir;
uniform vec2 rayCentre;
uniform float rayStep;
varying vec2 lakeRay;
varying float entering;
void main(){
  vec2 src=position.xy*10.;
  vec3 flatRay=refract(-sunDir,vec3(0.,1.,0.),.75018755);
  vec2 offset=flatRay.xz*(bedDepth/max(.37,-flatRay.y));
  vec2 pos=rayCentre+src-offset;
  vec4 current=hydroCurrent(pos,datum,clockTime);
  vec3 shore=hydroFetch(pos);
  vec3 bands=seaExposure(shore,current.w);
  vec3 surface=seaState(pos,current.xy,clockTime,bands,rayStep).xyz;
  surface+=impactAt(pos,datum,clockTime);
  vec3 normal=normalize(vec3(-surface.y,1.,-surface.z));
  vec3 ray=refract(-sunDir,normal,.75018755);
  float path=(bedDepth+surface.x)/max(.31,-ray.y);
  vec2 dst=src-offset+ray.xz*path;
  float cosine=clamp(dot(normal,sunDir),0.,1.);
  float fresnel=.02037+.97963*pow(1.-cosine,5.);
  entering=(1.-fresnel)*clamp(cosine/max(.08,normal.y*sunDir.y),0.,2.5);
  entering*=smoothstep(.005,.095,shore.z);
  lakeRay=src;
  gl_Position=vec4(dst*.25,0.,1.);
}
`;
const deposit=`
uniform float rayDensity,leafCover;
uniform sampler2D leafShade;
varying vec2 lakeRay;
varying float entering;
void main(){
  vec2 a=dFdx(lakeRay),b=dFdy(lakeRay);
  float compression=abs(a.x*b.y-a.y*b.x)*rayDensity;
  vec3 through=vec3(1.);
  if(leafCover>.5)through-=texture2D(leafShade,lakeRay*.1+.5).rgb;
  gl_FragColor=vec4(through*(min(48.,compression*entering)/6.),1.);
}
`;
const receiver=`
uniform sampler2D bedFluxMap;
uniform vec4 bedFluxCentre;
uniform vec4 bedFluxRay;
uniform vec3 bedLightTravel;
vec3 throughLake(vec3 pos){
 if(bedFluxCentre.w<.001)return vec3(1.);
 float h=pos.y-bedFluxCentre.z;
 vec2 x=pos.xz+bedFluxRay.xy*h-bedFluxCentre.xy;
 float weight=(1.-smoothstep(3.,3.96,max(abs(x.x),abs(x.y))))*(1.-smoothstep(.30,.63,abs(h)));
 if(weight<.0001)return vec3(1.);
 vec2 st=x*.125+.5;
 // Integrate the solar disc and merge sub-pixel folds before reading energy.
 vec3 a=texture2D(bedFluxMap,st,.42).rgb;
 vec3 b=texture2D(bedFluxMap,st,1.97).rgb;
 vec3 focus=clamp(6.*mix(a,b,.25),.0,6.8);
 float path=max(0.,(bedFluxRay.z-h)*bedFluxRay.w);
 // Attenuate the modulated, ballistic part. Diffuse skylight is applied separately.
 vec3 trans=exp(-bedLightTravel*path*.584);
 // Direct light is ballistic; a part scattered in the column remains diffuse.
 // The optical coefficients are fitted to shoreline colours, not in situ data.
 vec3 diffuse=vec3(.33,.42,.37)*(vec3(1.)-trans);
 return mix(vec3(1.),diffuse+focus*trans,weight*bedFluxCentre.w);
}
`;

export function createSunbeams(args,shore){
 const {THREE:T,U,D,camera,renderer:r,climate,hydroGLSL}=args;
 const sheets=D.waterMats.filter(s=>s.k.type!=='pool');
 const planeData={value:new T.Vector4()},ray={value:new T.Vector4()},sigma={value:new T.Vector3()};
 const centre={value:new T.Vector2()},flux={value:null};
 const state={bedFluxMap:flux,bedFluxCentre:planeData,bedFluxRay:ray,bedLightTravel:sigma};
 const board=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
 board.background=new T.Color(0);
 const cover=padShade(T,D,U);
 const beam=hydroGLSL&&new T.ShaderMaterial({uniforms:{...cover.properties,rayCentre:centre,rayStep:{value:0},rayDensity:{value:0}},
   vertexShader:hydroGLSL+trace,fragmentShader:deposit,side:T.DoubleSide,depthWrite:false,depthTest:false,
   transparent:true,toneMapped:false,blending:T.AdditiveBlending});
 if(beam)beam.forceSinglePass=true;
 let plane,atlas,level=-1,active=null,last=-22,currentX=NaN,currentZ=NaN;
 const stats={k:null,pixels:0,triangles:0,passes:0};
 function allocate(q){
   if(plane){board.remove(plane);plane.geometry.dispose();atlas.dispose()}
   const n=q>=3?512:q===2?352:192;
   const size=q>=3?480:q===2?320:160;
   plane=new T.Mesh(new T.PlaneGeometry(1,1,size,size),beam);
   plane.frustumCulled=false;board.add(plane);
   atlas=new T.WebGLRenderTarget(n,n,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});
   atlas.texture.name='自然水体 · 太阳折射辐照度';
   flux.value=atlas.texture;level=q;
   beam.uniforms.rayDensity.value=(n/8)**2;beam.uniforms.rayStep.value=10/size;
   stats.pixels=n;stats.triangles=2*size*size;
 }
 function patch(s,kind,world='gravelPoint'){
   Object.assign(s.uniforms,state);
   const a=s.fragmentShader.indexOf('vec2 sunUV=oblique');
   const token='diffuseColor.rgb*=caustic;',b=s.fragmentShader.indexOf(token);
   const plain=a>=0&&b>a?s.fragmentShader.slice(0,a)+s.fragmentShader.slice(b+token.length):s.fragmentShader;
   s.fragmentShader=receiver+plain.replace('#include <lights_fragment_end>',`
    #include <lights_fragment_end>
    reflectedLight.directDiffuse*=throughLake(${world});
   `)
 }
 function select(x,y,z){
   let selected=null,best=1e9;
   for(const s of sheets){
    const k=s.k,b=k.b;
    if(y>k.y+1.95||y<k.y-k.depth-.42||x<b.minx-1.55||x>b.maxx+1.55||z<b.minz-1.55||z>b.maxz+1.55)continue;
    const v=shore.sample(k,x,z);
    if(v){
     const error=Math.abs(k.y-.23-y);
     if(error<best){selected=s;best=error}
    }
   }
   return selected
 }
 const gaze=new T.Vector3();
 function update(dt,t){
   const p=camera.position,q=climate.quality,sun=U.sun.value;
   const stop=()=>{planeData.value.w=0;stats.k=null};
   if(!beam||!r||!q||sun.y<.084||U.night.value>.97||U.cloud.value>.922)return stop();
   let s=select(p.x,p.y,p.z);
   if(!s){
     camera.getWorldDirection(gaze);
     s=select(p.x+1.17*gaze.x,p.y,p.z+1.17*gaze.z);
   }
   if(!s)return stop();
   const {k}=s;
   const changed=s!==active||level!==q;
   if(level!==q)allocate(q);
   if(active!==s){
      // The water uniforms are populated by installWater after module construction.
      Object.assign(beam.uniforms,s.material.uniforms);beam.uniformsNeedUpdate=true;active=s
   }
   const cx=Math.round(p.x),cz=Math.round(p.z);
   const fade=Math.min(1,Math.max(0,(1.95+k.y-p.y)/.88));
   const strength=fade*(1-U.night.value)*(1-U.cloud.value)**1.52*Math.min(1,(sun.y-.084)/.24);
   if(!changed&&cx===currentX&&cz===currentZ&&planeData.value.w>0&&t>=last&&t-last<(q>=3?.008:q===2?.015:.041))return;
   currentX=cx;currentZ=cz;last=t;
   const eta=1/1.333,inv=1/Math.sqrt(1-eta*eta*(1-sun.y*sun.y));
   centre.value.set(cx,cz);planeData.value.set(cx,cz,k.y-k.depth,strength);
   ray.value.set(-sun.x*eta*inv,-sun.z*eta*inv,k.depth,inv);
   const m=D.hydro.medium(k);sigma.value.fromArray(m.sigma);
   const rt=r.getRenderTarget(),auto=r.autoClear,shadow=r.shadowMap.autoUpdate;
   try{
      r.shadowMap.autoUpdate=false;r.autoClear=true;
      cover.paint(r,k,cx,cz,ray.value.x,ray.value.y,q);
      r.setRenderTarget(atlas);r.render(board,eye)
   }finally{r.setRenderTarget(rt);r.shadowMap.autoUpdate=shadow;r.autoClear=auto}
   stats.passes++;stats.k=k.k
 }
 const api={patch,update};
 if(__DEV__)Object.assign(api,{cover,stats,plane:planeData,getTarget:()=>atlas});
 return api
}

