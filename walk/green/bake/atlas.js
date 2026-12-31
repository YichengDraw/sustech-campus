import * as T from '/node_modules/three/build/three.module.js'
import { grow } from '/walk/green/grow.js'
import { foliageMaterial,meshGeometry } from '/walk/green/materials.js'
const sun=new T.Vector3(.42,.804,.42).normalize()
const load=async name=>{
 const x=await new T.TextureLoader().loadAsync('/docs/walk/green/'+name+'.webp')
 x.colorSpace=T.SRGBColorSpace
 x.wrapS=x.wrapT=T.RepeatWrapping
 return x
}
function sunlight(models,bytes){
 let count=0
 for(const mesh of models)count+=mesh[0].length/3
 if(!bytes||bytes.byteLength!==Math.ceil(count/4)*3)return
 const raw=new Uint8Array(bytes)
 let i=0
 for(const [,data] of models)for(let j=2;j<data.length;j+=4){
  const k=(i>>2)*3,s=i++&3
  const q=s!==3?raw[k+s]&63:(raw[k]>>6)|((raw[k+1]>>6)<<2)|((raw[k+2]>>6)<<4)
  data[j]*=2.34*(q/63)**2
 }
}
export async function draw() {
 const t=performance.now(),{meshes}=grow(1)
 sunlight(meshes,await (await fetch('/docs/walk/green/canopy1.bin')).arrayBuffer())
 const stage=new T.Scene(),r=new T.WebGLRenderer({alpha:true,preserveDrawingBuffer:true})
 const c=new T.OrthographicCamera(-7,7,7,-7,.1,240)
 c.position.set(0,0,74)
 const [sprig,bark]=await Promise.all(['sprig','bark'].map(load))
 const wood=foliageMaterial(T,bark,{value:0},'wood',sun)
 const leaf=foliageMaterial(T,sprig,{value:0},'leaf',sun)
 const extent={value:new T.Vector2(48,29)}
 const density=(leaves)=>new T.ShaderMaterial({
   side:T.DoubleSide, depthWrite:false,depthTest:false,
   uniforms:{ albedo:{value:sprig}, extent },
   vertexShader:'attribute vec4 elm;varying vec2 uv0;uniform vec2 extent;void main(){uv0=elm.xy;vec2 st=(position.xz-position.y*(.42/.804)+extent.y)/extent.x;gl_Position=vec4(st.x*2.-1.,1.-st.y*2.,0.,1.);}',
   fragmentShader:'uniform sampler2D albedo;varying vec2 uv0;void main(){'+(leaves?'if(texture2D(albedo,uv0).a<.382)discard;':'')+'gl_FragColor=vec4(1.);}'
 })
 const shadowA=density(false),shadowB=density(true)
 async function capture(target,res){
  r.setSize(res,res,false)
  r.render(stage,c)
  if(r.getContext().isContextLost()||r.getContext().getError())throw Error('Lost webgl context: '+target)
  const blob=await new Promise(resolve=>r.domElement.toBlob(resolve,'image/png'))
  await fetch('/'+target+'.png',{method:'POST',body:blob})
 }
 for(let k=0;k<6;k++){
  const large=k===5,small=k===4
  const j=large?0:2+k*4
  const a=new T.Mesh(meshGeometry(T,meshes[j]),shadowA)
  const b=new T.Mesh(meshGeometry(T,meshes[j+1]),shadowB)
  a.frustumCulled=b.frustumCulled=false
  stage.add(a,b)
  extent.value.set(large?48:small?2.4:20,large?29:small?1.45:12.45)
  r.setClearColor(0,1)
  if(large)await capture('roots-hi',3072)
  a.material=wood;b.material=leaf
  const half=large?22:small?1.08:7.6
  c.top=half;c.bottom=-half;c.left=-half;c.right=half
  c.position.y=large?8.4:small?.49:5.1
  c.updateProjectionMatrix()
  r.setClearColor(0,0)
  await capture('species'+k,large?1024:640)
  stage.remove(a,b)
  a.geometry.dispose();b.geometry.dispose()
 }
 const error=r.getContext().getError()
 r.dispose()
 return {ms: performance.now()-t,error}
}
