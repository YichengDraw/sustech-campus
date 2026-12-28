import {directionVertex,directionFragment} from './floraAtlas.js';
import {T,D,V,bytes,signal as U,smooth} from './base.js';
import {terrainSun} from './valley.js';
// A sun-facing depth atlas gives the whole campus a shared shadow field.
// The dynamic near cascade remains responsible for moving subjects and hands.
const common=`
uniform highp sampler2DShadow campusDepth;
uniform mat4 campusSun;
uniform vec4 cascade;
float farSun(vec3 world,vec3 N){
 vec3 uv=(campusSun*vec4(world+N*cascade.w,1.)).xyz;
 vec2 border=min(uv.xy,1.-uv.xy);
 float f=smoothstep(.001,.034,min(border.x,border.y));
 if(f<.0001)return 1.;
 uv.z-=.0000095;
 vec3 dx=vec3(.627*cascade.x,.318*cascade.y,0.);
 vec3 dy=vec3(-.318*cascade.x,.627*cascade.y,0.);
 float a=texture(campusDepth,uv+dx)+texture(campusDepth,uv-dx)+texture(campusDepth,uv+dy)+texture(campusDepth,uv-dy);
 return mix(1.,a*.25,f);
}
`;
const visibility=`
#if defined(RE_Direct) && defined(STANDARD)
 if(cascade.z>0.){
    vec3 toEye=vViewPosition*mat3(viewMatrix);
    float range=length(toEye);
    float strength=cascade.z*smoothstep(35.,61.,range);
    if(strength>.0001){
      vec3 xyz=cameraPosition-toEye;
      float occlusion=farSun(xyz,geometryNormal*mat3(viewMatrix));
      float sunlight=mix(1.,occlusion,strength);
      reflectedLight.directDiffuse*=sunlight;
      reflectedLight.directSpecular*=sunlight;
    }
 }
#endif
`;
const shadowAtlas=directionVertex+`
 varying float canopyBias;
 attribute vec4 crown,scale;
 uniform vec3 right,up;
 uniform float worldSpan;
 varying vec2 sampleUV;
 #ifdef FOLIAGE
 uniform vec2 phaseCard[TREE_CLASSES];
 #endif
 void main(){
   vec3 p=crown.xyz+vec3(0.,5.*crown.w,0.);

   vec2 coord=vec2(scale.z>.51?uv.x:1.-uv.x,uv.y);
   float row=up.y<.64?3.:up.y<.94?2.:floor(scale.z*2.);
   #ifdef FOLIAGE
    vec2 phase=phaseCard[int(scale.x+.5)];
    float t=fract(scale.z*827.134+scale.y*11.435)<phase.y?phase.x:scale.x;
    vec3 dir=cross(right,up);
    vec2 plate=orientCrown(dir,position.xy,t,scale);
    p+=(right*position.x*plate.x+up*position.y*plate.y)*worldSpan*crown.w;
    canopyBias=projectionMatrix[2][2]*worldSpan*crown.w*.5;
   #else
    p+=(right*position.x*scale.w+up*position.y)*worldSpan*crown.w;
    sampleUV=(coord*.992+.004+vec2(scale.x,row))/vec2(6.,4.);
   #endif
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`;
function trees(scene,x,y){
 const g=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry();
 g.setAttribute('position',quad.attributes.position);g.setAttribute('uv',quad.attributes.uv);g.setIndex(quad.index);
 const data=[],params=[];
 for(let t of D.forestBand||D.trees)if(t.t!==5&&t.s>.14){
   data.push(t.x,t.y,t.z,t.s);params.push(t.t,t.value,t.variation,t.scaleX)
 }
 g.setAttribute('crown',new T.InstancedBufferAttribute(new Float32Array(data),4));
 g.setAttribute('scale',new T.InstancedBufferAttribute(new Float32Array(params),4));
 g.instanceCount=data.length/4;
 let m=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,defines:D.atlas.columns?{FOLIAGE:1}:{},uniforms:{right:{value:x},up:{value:y},worldSpan:{value:D.atlas.columns?15.8:13.5},phaseCard:D.atlas.sunUniforms?.phaseCard||{value:[]},silhouette:{value:D.atlas.texture},leafRange:{value:D.atlas.textures[1]||D.atlas.texture}},
 vertexShader:shadowAtlas,fragmentShader:directionFragment+`
  uniform sampler2D leafRange;
  varying float canopyBias;
  uniform sampler2D silhouette;
  varying vec2 sampleUV;
  void main(){
    #ifdef FOLIAGE
     float a=colorAt(silhouette).a;
     if(a<.346)discard;
     float front=clamp(colorAt(leafRange).w/a,.031,.969)-.5;
     gl_FragDepth=clamp(gl_FragCoord.z+canopyBias*front,0.,1.);
    #else
     float a=texture2D(silhouette,sampleUV).a;
     if(a<.363)discard;
    #endif
    gl_FragColor=vec4(1.);
  }
 `});
 const tree=new T.Mesh(g,m);tree.frustumCulled=false;scene.add(tree)
}
export function solarCoverage(r,climate){
 if(!r||!D.data['sunshape.bin']||__DEV__&&location.search.includes('noFarSun'))return;
 const scene=new T.Scene(),sun=new T.OrthographicCamera(-1,1,1,-1,.6,17200);
 let g=new T.BufferGeometry();
 const pos=new Int16Array(bytes('sunshape.bin'));delete D.data['sunshape.bin'];
 g.setAttribute('position',new T.BufferAttribute(pos,3));
 const caster=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide}),city=new T.Mesh(g,caster);
 city.scale.set(.04,.00625,.04);city.position.set(180,60,-355);city.frustumCulled=false;scene.add(city);
 let h=new T.BufferGeometry();
 h.setAttribute('position',D.land.terrain.geometry.attributes.position);
 h.setIndex(new T.BufferAttribute(D.land.indices,1));const land=new T.Mesh(h,caster);land.frustumCulled=false;scene.add(land);
 const cp=V(185,63,-319),right=V(),up=V(),dir=V();
 trees(scene,right,up);D.forestBand=null;
 for(const src of [D.hills,D.district])if(src){
  const mesh=new T.Mesh(src,caster);mesh.frustumCulled=false;scene.add(mesh)
 }
 let target,size=0,ratio=new T.Vector4(0,0,0,.16),toLight=new T.Matrix4(),t0=0;
 const projection=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
 const outside=terrainSun(r,scene,climate,sun,projection,cp,right,up);
 const uniforms={cascade:{value:ratio},campusSun:{value:toLight},campusDepth:{value:null}};
 const record={renders:0,samples:pos.length/9,uniforms,enabled:true};
 D.sunCoverage=record;D.atlas?.shadow?.(common,uniforms);
 D.updates.push((dt,t,cam)=>{
  let q=climate.quality,n=Math.min(r.capabilities.maxTextureSize,[1536,3584,5376,7168][q]||3584);
  let changed=n!==size;
  if(changed){
   size=n;target?.dispose();
   let shadow=new T.DepthTexture(n,n,T.UnsignedIntType);
   shadow.minFilter=shadow.magFilter=T.LinearFilter;shadow.compareFunction=T.LessEqualCompare;
   target=new T.WebGLRenderTarget(n,n,{format:T.RedFormat,depthBuffer:true,depthTexture:shadow,generateMipmaps:false});
   uniforms.campusDepth.value=shadow;
   ratio.set(1/n,1/n,0,610/n)
  }
  const ray=U.sun.value;
  ratio.z=record.enabled?smooth(.021,.19,climate.sun.intensity)*(1.-smooth(.68,.976,U.night.value)):0;
  if(!changed&&(!ratio.z||dir.dot(ray)>(q>2?.9999996:.999993)))return;
  dir.copy(ray);
  right.crossVectors(sun.up,dir).normalize();up.crossVectors(dir,right).normalize();
  sun.position.copy(cp).addScaledVector(dir,8990);
  sun.lookAt(cp);sun.updateMatrixWorld();
  let s0=0,s1=0;
  for(let x of [-708,1124])for(let z of [-1430,796])for(let y of [-5,219]){
   const p=V(x,y,z).sub(cp);
   s0=Math.max(s0,Math.abs(p.dot(right)));
   s1=Math.max(s1,Math.abs(p.dot(up)))
  }
  sun.left=-(sun.right=s0+22);sun.bottom=-(sun.top=s1+22);sun.updateProjectionMatrix();
  toLight.copy(projection).multiply(sun.projectionMatrix).multiply(sun.matrixWorldInverse);
  let prev=r.getRenderTarget(),auto=r.shadowMap.autoUpdate;
  r.shadowMap.autoUpdate=false;r.setRenderTarget(target);r.render(scene,sun);outside(true);r.setRenderTarget(prev);r.shadowMap.autoUpdate=auto;
  record.renders++;record.size=n
 });
 return {uniforms,common,visibility}
}
