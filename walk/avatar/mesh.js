// Single draw per skinned object. Bake-time AO, sRGB cloth atlas and the sunny
// and shaded branches share one program, also when switching to first person.
const vertexShader = /* glsl */ `
attribute vec2 octNormal;
attribute vec4 pigment;
attribute vec4 links;
attribute vec4 blend;
#ifdef HANDS
attribute vec3 curl;
attribute vec3 curlNormal;
uniform float gripping;
#endif
uniform mat4 joints[JOINTS];
uniform float viewScale;
varying vec2 st;
varying vec3 nWorld, eye, dye;
varying float item;

void main() {
  vec3 n = vec3(octNormal, 1.0 - dot(abs(octNormal), vec2(1.0)));
  n.xy += (step(vec2(0.), n.xy)*-2.+1.) * max(-n.z, 0.);
  n = normalize(n);
  vec3 p = position;
  // Smooth corneal normals survive the compact eye topology.
  if(abs(pigment.w*255.-7.)<.4){
    vec3 centre=vec3(sign(p.x)*.0312,1.6377,.1301);
    n=normalize(p-centre);
  }
  #ifdef HANDS
    float t = step(.5,dot(curlNormal,curlNormal))*gripping;
    p += curl * t;
    n = mix(n, curlNormal, t);
  #endif
  ivec4 l = ivec4(links);
  mat4 skin = joints[l.x]*blend.x + joints[l.y]*blend.y +
              joints[l.z]*blend.z + joints[l.w]*blend.w;
  mat4 pose = modelMatrix * skin;
  vec4 world = pose*vec4(p,1.);
  nWorld = normalize(mat3(pose)*n);
  eye = cameraPosition - world.xyz;
  st = uv;
  dye = pigment.rgb * (pigment.rgb * (pigment.rgb*.305306011+.682171111)+.012522878);
  item = floor(pigment.w*255.+.5);
  gl_Position = projectionMatrix*viewMatrix*world;
  // A slightly wider lens for the grips and rider on narrow portrait screens.
  // Both meshes use the same optical centre. The campus camera stays unchanged.
  gl_Position.xy *= viewScale;
  gl_Position.y -= gl_Position.w*(1.-viewScale)*.46;
}
`

const fragmentShader = /* glsl */ `
uniform sampler2D textile;
uniform float sunlit;
varying vec2 st;
varying vec3 nWorld, eye, dye;
varying float item;

void main() {
  vec4 swatch = texture2D(textile,st);
  if (swatch.a < .34) discard;
  vec3 V = normalize(eye);
  vec3 N = normalize(nWorld);
  if (!gl_FrontFacing) N = -N;
  #ifdef DETAIL
    // Obtain fabric relief from the already sampled cloth, keeping the same
    // texture and sampler count. Derivatives are in world metres.
    if (abs(item-2.5)<.69 || abs(item-4.)<.35 || abs(item-8.)<.35) {
      vec3 dx=-dFdx(eye), dy=-dFdy(eye);
      vec3 a=cross(dy,N),b=cross(N,dx);
      float area=dot(dx,a), height=dot(swatch.rgb,vec3(.3,.58,.12));
      float amp=abs(item-4.)<.35 ? .0041 : .00178;
      vec3 gradient=(a*dFdx(height)+b*dFdy(height))*amp*sign(area)/max(abs(area),1.e-8);
      N=normalize(N-gradient*inversesqrt(1.+dot(gradient,gradient)*11.));
    }
  #endif
  const vec3 L = vec3(.42005,.80411,.42005);
  vec3 H = normalize(L+V);
  float nl = max(dot(N,L),0.);
  float nv = clamp(dot(N,V),.0,1.);
  float nh = max(dot(N,H),.0);
  float rim = pow(1.-nv,3.);
  vec3 base = swatch.rgb*dye;
  vec3 sky = mix(vec3(.253,.206,.151),vec3(.39,.44,.492),N.y*.5+.5);
  vec3 sun = vec3(.770,.653,.482) * sunlit;
  float gloss = .016, tight = 19., velvet = .018;
  if (item < 1.5) {
    // A broad red lobe under cheekbones, restrained highlights on the skin.
    nl = max(dot(N,L)*.84+.16,0.);
    sky += vec3(.061,.039,.023);
    velvet = .014; gloss = .027; tight = 37.;
  } else if (abs(item - 4.)<.4) {
    gloss = .028; tight = 32.; velvet = .028;
  } else if (abs(item - 7.)<.4) {
    gloss = .42; tight = 106.; velvet = .03;
  } else if (abs(item - 9.)<.4) {
    gloss = .39; tight = 55.; velvet = .084;
  } else if (item > 7.5) {
    velvet = .012; gloss = .010;
  }
  vec3 light = base * (sky + sun*nl);
  if (abs(item-7.)<.4) {
    vec3 cornea=reflect(-V,N);
    float skyBand=smoothstep(.04,.45,cornea.y);
    float gleam=pow(max(0.,dot(N,normalize(V+vec3(.37,.47,-.03)))),474.);
    vec2 point=(st*vec2(2048.,1024.)-vec2(263.5,909.5))/109.;
    vec2 iris=point.y>.5?vec2(.298,.704):vec2(.701,.296);
    vec2 window=point-iris-vec2(-.032,-.029)-.012*cornea.xy;
    float size=max(.021,fwidth(point.x));
    float glint=1.-smoothstep(.006,size,length(window));
    light*=vec3(.835,1.07,1.16);
    light+=base*.156+vec3(.012,.015,.016)*(.42+skyBand);
    light+=vec3(.49,.57,.62)*glint*min(1.,.028/size);
    light+=vec3(.79,.842,.82)*gleam*(.48+.49*sunlit);
  }
  light += (sun*nl*pow(nh,tight)*gloss + sky*rim*velvet) * clamp(dye+.28,0.,1.);
  if (abs(item - 4.)<.4) {
    vec3 curlAxis = vec3(0.,1.,.039);
    vec3 flow = normalize(curlAxis-dot(curlAxis,N)*N+vec3(.0001,0.,0.));
    float h = dot(flow,H);
    float hair = pow(max(.0,1.-h*h),23.);
    light+=sun*hair*.021*nl*(.25+dye);
    light+=sky*clamp(dye,.0,.8)*.009*(.38+pow(1.-nv,2.));
  }else if(abs(item-6.)<.4){
    light=mix(.43*sky*vec3(.9,.54,.35),light*1.41,smoothstep(.28,.93,swatch.a));
  }else if(abs(item-9.)<.4){
    vec3 refl=reflect(-V,N);
    light+=vec3(.055,.066,.075)*smoothstep(.41,.9,refl.y)*(.68+.7*rim);
  }
  gl_FragColor = vec4(light,1.);
  #include <colorspace_fragment>
}
`

async function expand(url) {
  const response = await fetch(url)
  if (!response.ok) throw Error('人物资源加载失败 ' + response.status)
  if (typeof DecompressionStream!=='undefined' && response.body) {
    const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
    return new Response(stream).arrayBuffer()
  }
  const {gunzipSync}=await import('fflate')
  return gunzipSync(new Uint8Array(await response.arrayBuffer())).buffer
}

export async function atlas(T, url, quality) {
  const texture = await new T.TextureLoader().loadAsync(url)
  texture.colorSpace = T.SRGBColorSpace
  texture.flipY = false
  texture.anisotropy = quality ? 2 : 1
  return texture
}

// The delta streams keep the compressed mesh small without a second decoder.
// All memory allocation and normal decoding setup takes place during loading.
export async function model(T, url, textile, detail=false) {
  const raw = await expand(url)
  const [count, size, near, n] = new Uint32Array(raw, 0, 4)
  const bind = new Float32Array(raw, 16, n*3)
  const points = Array.from({length:n}, (_,i)=>new T.Vector3().fromArray(bind,i*3))
  const joints = points.map(()=>new T.Matrix4())
  const positions = new Float32Array(count * 3)
  const normals = new Int8Array(count * 2)
  const uv = new Uint16Array(count * 2)
  const pigment = new Uint8Array(count * 4)
  const links = new Uint8Array(count * 4)
  const blend = new Uint8Array(count * 4)
  const src = new Uint8Array(raw)
  const geom = new T.BufferGeometry()
  const attr = (name, data, stride, normalized=false) =>
    geom.setAttribute(name, new T.BufferAttribute(data,stride,normalized))
  let offset = 16+n*12
  function channel(arr, stride, at, factor=1) {
    let v=0
    for (let i=at; i<arr.length; i+=stride) {
      v=(v+src[offset++])&255
      arr[i]+=v*factor
    }
  }
  for(let i=0; i<3; ++i) {
    channel(positions,3,i)
    channel(positions,3,i,256)
    for(let j=i; j<positions.length; j+=3) positions[j]=(positions[j]<<16>>16)/16000
  }
  channel(normals,2,0)
  channel(normals,2,1)
  for(let i=0; i<2; ++i) {
    channel(uv,2,i)
    channel(uv,2,i,256)
  }
  for(const arr of [pigment,links,blend]) for(let i=0;i<4;++i) channel(arr,4,i)
  attr('position',positions,3)
  attr('octNormal',normals,2,true)
  attr('uv',uv,2,true)
  attr('pigment',pigment,4,true)
  attr('links',links,4)
  attr('blend',blend,4,true)
  const indices = new Uint16Array(size)
  let index=0
  for(let i=0;i<size;++i) {
    let shift = 0, value = 0, b
    do {
      b = src[offset++]
      value |= (b&127)<<shift
      shift+=7
    } while(b&128)
    indices[i] = index += (value>>>1)^-(value&1)
  }
  geom.setIndex(new T.BufferAttribute(indices,1))
  const defines = {JOINTS:n}
  if(detail) defines.DETAIL=1
  if (offset < raw.byteLength) {
    const view = new DataView(raw)
    const entries = view.getUint32(offset,true)
    offset+=4
    const curl = new Float32Array(count*3), curlNormal = new Int8Array(count*3)
    for (let i=0; i<entries; i++) {
      const at = 3*view.getUint16(offset,true)
      offset+=2
      for (let j=0; j<3; j++,offset+=2) curl[at+j]=view.getInt16(offset,true)/16000
      for (let j=0; j<3; j++) curlNormal[at+j]=view.getInt8(offset++)
    }
    attr('curl',curl,3)
    attr('curlNormal',curlNormal,3,true)
    defines.HANDS=1
  }
  const uniforms = {
    textile:{value:textile}, joints:{value:joints},
    sunlit:{value:1}, gripping:{value:0}, viewScale:{value:1}
  }
  const surface = new T.ShaderMaterial({
    vertexShader, fragmentShader, defines, uniforms,
    side:T.DoubleSide
  })
  const mesh = new T.Mesh(geom,surface)
  mesh.frustumCulled=false
  // Suppress the head and bag only for the first-person lens. A camera
  // recording the lake or a pane always sees the full articulated figure.
  let countInView=size, lens=1
  mesh.onBeforeRender=(renderer,scene,camera)=>{
    if (!camera.userData.walkReflection) return
    geom.setDrawRange(0,size)
    uniforms.viewScale.value=1
  }
  mesh.onAfterRender=(renderer,scene,camera)=>{
    if (!camera.userData.walkReflection) return
    geom.setDrawRange(0,countInView)
    uniforms.viewScale.value=lens
  }
  const offset3 = new T.Vector3()
  function transform(i, pos, rot) {
    const j = joints[i]
    j.makeRotationFromQuaternion(rot)
    offset3.copy(points[i]).applyQuaternion(rot)
    j.setPosition(pos.x-offset3.x,pos.y-offset3.y,pos.z-offset3.z)
  }
  function appearance(first, sunlight, grip, viewScale) {
    countInView=first ? near : size
    lens=viewScale
    geom.setDrawRange(0,countInView)
    uniforms.sunlit.value=sunlight
    uniforms.gripping.value=grip
    uniforms.viewScale.value=viewScale
  }
  function dispose() {
    mesh.removeFromParent()
    geom.dispose()
    surface.dispose()
  }
  return {mesh, points, transform, appearance, dispose}
}
