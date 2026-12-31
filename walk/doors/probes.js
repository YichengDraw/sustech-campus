// Offline helper for the walk development page. Keep it out of the entry bundle.
// Pause ctx before a batch, then pass it to bakeProbe() for each capture.
// The returned Blob is sRGB WebP. Load it with texture.flipY = false and
// u = .5 + atan(dir.x,dir.z)/(2.*PI), v = .5 - asin(dir.y)/PI.
export const probeSites={
  banyan:{x:-187.14,y:26.18,z:83.52},
  center:{x:-199.02,y:26.84,z:10.57},
  lecture:{x:-247.34,y:26.08,z:137.29},
  lynn:{x:-175.944,y:24.033,z:230.962},
  yidan:{x:-194.50,y:24.854,z:-11.786}
}

const sphere=/*glsl*/`
  varying vec2 point;
  uniform samplerCube env;
  void main(){
    vec2 a=(point-.5)*vec2(6.28318530718,-3.14159265359);
    vec3 d=vec3(sin(a.x)*cos(a.y),sin(a.y),cos(a.x)*cos(a.y));
    vec3 c=clamp(textureCube(env,d).rgb,0.,1.);
    vec3 low=12.92*c, high=1.055*pow(c,vec3(1./2.4))-.055;
    gl_FragColor=vec4(mix(low,high,step(vec3(.0031308),c)),1.);
  }
`

// Drain just the camera neighbourhood. Use the same terrain and foliage
// selection as a visitor, with the rear hemisphere enabled for the cube.
async function gather(ctx,position,yaw) {
  const {region,green,T}=ctx
  const sample={...position,yaw}
  const camera=new T.PerspectiveCamera(115,1,.045,633)
  camera.position.copy(position)
  camera.rotation.set(0,yaw,0)
  camera.updateMatrixWorld()
  let t=ctx.stats?.().elapsed||0
  let steady=0
  const start=performance.now()
  while(steady<5){
    if(performance.now()-start>30000)throw Error('反射机位附近的地形仍在载入')
    t+=.04
    region.update(sample,t,2,true)
    green.update(0,{...sample,quality:2,camera,time:t,panorama:true})
    steady=region.stats().pending?0:steady+1
    await new Promise(resolve=>setTimeout(resolve,25))
  }
  region.relight(sample,camera,t)
}

export async function bakeProbe(ctx,{x,y,z,width=1024,quality=.83,hide=[],
  warm=true,yaw=0,near=.052,far=633,faceSize=Math.ceil(width*.414)}={}) {
  const {T,renderer,scene,l}=ctx
  const position=new T.Vector3(x,y,z)
  const eye=l.weather.eye.value,oldEye=eye.clone()
  const hud=document.getElementById('hud'),oldHud=hud?.hidden
  if(warm)await gather(ctx,position,yaw)
  const previous=renderer.getRenderTarget()
  const mix=l.weather.probeMix, oldMix=mix?.value
  const stored=new Map()
  function mute(o){
    if(o&&o.visible){stored.set(o,true);o.visible=false}
  }
  const target=new T.WebGLCubeRenderTarget(faceSize,{
    type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
    minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false
  })
  const camera=new T.CubeCamera(near,far,target)
  camera.position.copy(position)
  const height=Math.round(width/2)
  const pixels=new T.WebGLRenderTarget(width,height,{depthBuffer:false})
  const unwrap=new T.Scene(),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const material=new T.ShaderMaterial({
    uniforms:{env:{value:target.texture}},depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 point;void main(){point=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:sphere
  })
  const screen=new T.Mesh(new T.PlaneGeometry(2,2),material)
  screen.frustumCulled=false
  unwrap.add(screen)
  const bytes=new Uint8Array(width*height*4)
  try{
    if(hud)hud.hidden=true
    for(const name of ['校园漫步','图书馆感应门',...hide]){
      mute(typeof name==='string'?scene.getObjectByName(name):name)
    }
    for(const child of scene.children){
      if(child.geometry?.attributes?.order && child.renderOrder===6)mute(child)
    }
    if(mix)mix.value=0
    eye.copy(position)
    camera.update(renderer,scene)
    renderer.setRenderTarget(pixels)
    renderer.render(unwrap,flat)
    // WebGL reads rows from the bottom; point.y=0 already denotes the north pole.
    renderer.readRenderTargetPixels(pixels,0,0,width,height,bytes)
  }finally{
    if(mix)mix.value=oldMix
    eye.copy(oldEye)
    for(const [object,visible] of stored)object.visible=visible
    if(hud)hud.hidden=oldHud
    renderer.setRenderTarget(previous)
    screen.geometry.dispose()
    material.dispose()
    target.dispose()
    pixels.dispose()
  }
  const canvas=document.createElement('canvas')
  canvas.width=width;canvas.height=height
  canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(bytes.buffer),width,height),0,0)
  return new Promise((resolve,reject)=>canvas.toBlob(
    blob=>blob?.type==='image/webp'?resolve(blob):reject(Error('全景 WebP 编码失败')),
    'image/webp',quality
  ))
}
