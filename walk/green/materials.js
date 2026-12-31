import {silhouette} from './placements.js'
// All shots use one sun. Attenuation along the limbs is baked by grow.js.
// Leaves share the same ambient occlusion in each LOD, in the sky-facing and
// ground-facing directions. The vertex colour adds warm transmission at tips.
export function foliageMaterial(T, texture, clock, type, sun, instanced=false, canopy=null) {
 const leaf = type === 'leaf', card = type === 'card'
 return new T.ShaderMaterial({
  side: T.DoubleSide,
  defines: { [leaf?'SPRIG':card?'GROVE':'BARK']:1, PLANTED:+instanced, SUNSPOTS:+!!canopy },
  uniforms: {
   albedo: {value:texture}, clock, sun: {value:sun}, ...(canopy?{canopy}:{})
  },
  vertexShader:`
   varying float mist;
   ${silhouette}
   uniform float clock;
   uniform vec3 sun;
   attribute vec4 elm;
   #if PLANTED
    attribute vec4 offsetScale;
    attribute vec4 shape;
    attribute vec3 tint;
    varying float coverage;
   #endif
   #if SUNSPOTS
    varying vec3 gap;
   #endif
   varying vec2 uv0;
   varying vec3 light;
   void main(){
    vec3 p=position;
    uv0=elm.xy;
    #if PLANTED
     coverage=shape.w;
     if(abs(coverage)>1.5){
      float u=smoothstep(0.,shape.z<0.?.73:.205,clock-(abs(coverage)-2.));
      coverage=coverage<0.?-max(.0001,u):u;
     }
    #endif
    #ifdef GROVE
     // A far crown tile is drawn only beyond the 3D branch range.
     vec3 origin=offsetScale.xyz;
     vec2 axis=normalize(vec2(cameraPosition.z-origin.z,origin.x-cameraPosition.x));
     p.xz=axis*position.x*offsetScale.w;
     p.y=position.y*shape.x;
     p+=origin;
     uv0=vec2(shape.y,max(shape.z,0.))+uv0*vec2(1./3.,.5);
     light=tint;
    #else
     #if PLANTED
      p=form(p,shape.z);
      p.xz=mat2(shape.x,-shape.y,shape.y,shape.x)*p.xz;
      p.y*=offsetScale.w;
      p+=offsetScale.xyz;
      light=tint;
     #else
      light=vec3(1.);
     #endif
     #ifdef SPRIG
      float sway=sin(dot(p.xz,vec2(.54,.66))+clock*1.68);
      float flutter=sin(clock*3.86+p.z*2.03+p.y*3.15);
      p+=vec3(.019,.008,.011)*elm.w*(sway+.42*flutter);
      float t=elm.z/(1.+.363*max(elm.z-.454,0.));
      float rim=clamp(t-.27,0.,1.);
      vec3 ray=normalize(cameraPosition-(modelMatrix*vec4(p,1.)).xyz);
      float backlit=max(0.,-dot(ray,sun));
      light*=t*mix(vec3(.883,.822,.944),vec3(1.371,1.177,.973),rim);
      light+=vec3(.474,.387,.051)*backlit*backlit*(.17+.69*rim)*t;
     #else
      #if SUNSPOTS
       gap=vec3((position.xz-position.y*sun.xz/sun.y+29.)/48.,shape.z<=0.?elm.w:-1.);
      #endif
      float ankle=1.-smoothstep(.037,1.27,position.y);
      light=vec3(.806,.89,.941)*elm.z*light.g;
      light*=mix(vec3(1.),vec3(.627,.89,.545),ankle);
     #endif
    #endif
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mvPosition;
    float d=length(mvPosition.xyz);
    mist=min(1.,smoothstep(53.,422.,d)*.92+.13*(1.-exp(-d*.010)));
   }`,
  fragmentShader:`
   varying float mist;
   uniform sampler2D albedo;
   #if SUNSPOTS
    uniform sampler2D canopy;
   #endif
   #if PLANTED
    varying float coverage;
   #endif
   #if SUNSPOTS
    varying vec3 gap;
   #endif
   varying vec2 uv0;
   varying vec3 light;
   void main(){
    vec4 texel=texture2D(albedo,uv0);
    #if !defined(BARK)
     float footprint=max(fwidth(uv0.x),fwidth(uv0.y));
     #ifdef SPRIG
      float cutoff=mix(.47,.275,smoothstep(.0017,.011,footprint));
     #else
      float cutoff=mix(.48,.32,smoothstep(.0017,.019,footprint));
     #endif
     if(texel.a<cutoff)discard;
    #endif
    #if PLANTED
     // Complementary screens avoid transparent sorting at a level change.
     if(coverage<.9999){
      vec3 seed=fract(floor(gl_FragCoord.xyx)*.1031);
      seed+=dot(seed,seed.yzx+33.33);
      float threshold=fract((seed.x+seed.y)*seed.z);
      if(coverage>=0. ? threshold>=coverage : threshold< -coverage)discard;
     }
    #endif
    #if defined(BARK)
     vec3 detail=texture2D(albedo,uv0*vec2(2.617,1.728)+vec2(3.764,.428)).rgb;
     float relief=.46+2.138*detail.g;
     texel.rgb*=relief;
    #endif
    vec3 lit=texel.rgb*light;
    #if SUNSPOTS
     // Reproject canopy gaps onto sub-canopy wood along the sun vector.
     // The footprint remains fixed in the world as the viewer walks.
     if(gap.z>=0.){
      vec3 layer=texture2D(canopy,gap.xy).rgb;
      float edge=max(abs(gap.x-.604167),abs(gap.y-.604167));
      float exposure=mix(layer.b*layer.b,1.-layer.r,smoothstep(.211,.245,edge));
      float glow=smoothstep(.031,.583,exposure);
      float direct=(.068+.925*gap.z)*smoothstep(.091,.412,light.g);
      lit+=texel.rgb*vec3(1.294,.969,.702)*glow*direct;
     }
    #endif
    #if PLANTED
     lit=mix(lit,vec3(.546,.687,.784),mist);
    #endif
    gl_FragColor=vec4(lit,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

   }`
 })
}
export function meshGeometry(T, [p,a,i], instances){
 const g=instances?new T.InstancedBufferGeometry():new T.BufferGeometry()
 if(instances){
  g.setAttribute('offsetScale',new T.InterleavedBufferAttribute(instances,4,0))
  g.setAttribute('shape',new T.InterleavedBufferAttribute(instances,4,4))
  g.setAttribute('tint',new T.InterleavedBufferAttribute(instances,3,8))
  g.instanceCount=0
 }
 g.setAttribute('position',new T.BufferAttribute(p,3))
 g.setAttribute('elm',new T.BufferAttribute(a,4))
 g.setIndex(new T.BufferAttribute(i,1))
 if(!instances)g.computeBoundingSphere()
 return g
}
