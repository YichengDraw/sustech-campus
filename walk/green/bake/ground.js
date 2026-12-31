import * as T from '/node_modules/three/build/three.module.js'
import { grow } from '/walk/green/grow.js'
import { meshGeometry } from '/walk/green/materials.js'
import { plants,habit,silhouette } from '/walk/green/placements.js'
async function stands(){
 const rows=[]
 await Promise.all(Array.from({length:16},async(_,n)=>{
  const a=(n%4)-1,b=(n>>2)-2
  const data=await (await fetch('/docs/walk/green/stands/'+a+'_'+b+'.bin')).arrayBuffer()
  plants(data,(x,y,z,k,sx,sy,ang)=>rows.push([x,z,k,sx,sy,ang]))
 }))
 return rows
}
export async function draw(){
 const t=performance.now(),rows=await stands()
 const {meshes}=grow(1)
 const renderer=new T.WebGLRenderer({alpha:false,preserveDrawingBuffer:true})
 renderer.setClearColor(0,1)
 const tile=128, span=tile*4, scale=8
 renderer.setSize(span*scale,span*scale,false)
 const sprig=await new T.TextureLoader().loadAsync('/docs/walk/green/sprig.webp')
 const corner={value:new T.Vector2(0,0)}
 function ink(leaf){
  return new T.ShaderMaterial({
   side:T.DoubleSide,depthWrite:false,depthTest:false,
   uniforms:{ albedo:{value:sprig},corner },
   vertexShader:silhouette+'attribute vec4 elm;varying vec2 uv0;uniform vec2 corner;void main(){uv0=elm.xy;vec3 p=(instanceMatrix*vec4(form(position,instanceMatrix[3].y),1.)).xyz;p.y-=instanceMatrix[3].y;vec2 st=(p.xz-p.y*(.42/.804)-corner)/512.;gl_Position=vec4(st.x*2.-1.,1.-st.y*2.,0.,1.);}',
   fragmentShader:'uniform sampler2D albedo;varying vec2 uv0;void main(){'+(leaf?'if(texture2D(albedo,uv0).a<.343)discard;':'')+'gl_FragColor=vec4(1.);}'
  })
 }
 const stage=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,20)
 const wood=ink(false),key=ink(true)
 const bucket=[],mat=new T.Matrix4(),scale3=new T.Vector3()
 for(let k=0;k<5;k++){
  const a=new T.InstancedMesh(meshGeometry(T,meshes[k*4+2]),wood,rows.length)
  const b=new T.InstancedMesh(meshGeometry(T,meshes[k*4+3]),key,rows.length)
  a.frustumCulled=b.frustumCulled=false
  b.instanceMatrix=a.instanceMatrix
  stage.add(a,b)
  bucket.push([a,b])
 }
 for(let i=-6;i<=9;i+=4)for(let j=-12;j<=6;j+=4){
  const x0=i*tile,z0=j*tile
  corner.value.set(x0,z0)
  for(const [a] of bucket)a.count=0
  for(const [x,z,k,sx,sy,ang] of rows)if(x>=x0-53&&x<x0+span+53&&z>=z0-53&&z<z0+span+53){
   const a=bucket[k][0]
   mat.makeRotationY(ang).scale(scale3.set(sx,sy,sx)).setPosition(x,habit(k,ang),z)
   a.setMatrixAt(a.count++,mat)
  }
  for(const [a,b] of bucket){
   b.count=a.count
   a.instanceMatrix.needsUpdate=true
  }
  renderer.render(stage,camera)
  const error=renderer.getContext().getError()
  if(error||renderer.getContext().isContextLost())throw Error('GL '+error)
  const uri='/project'+i+'_'+j+'.png'
  const blob=await new Promise(resolve=>renderer.domElement.toBlob(resolve,'image/png'))
  await fetch(uri,{method:'POST',body:blob})
  console.log(uri,blob.size,Math.round(performance.now()-t))
 }
 renderer.dispose()
 return {trees:rows.length,ms:performance.now()-t}
}
