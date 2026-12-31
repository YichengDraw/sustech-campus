import {plantView,measure} from './clip.js'
import {nearReadingRoom} from './reading.js'
import {bedsAlongPath,oldTrees} from './beds.js'
import {meadow} from './meadow.js'
import {grow} from './grow.js'
import {foliageMaterial,meshGeometry} from './materials.js'
import {woodland} from './stands.js'
import {banyanX as X,banyanZ as Z} from './placements.js'

const ranges=[
 // Near crown, simplified branches, backdrop, triangle allowance for foliage
 [18,43,253,49000],
 [32,71,312,113000],
 [49,99,367,228000]
]
const quad=[new Float32Array([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0]),
 new Float32Array([0,0,1,0,1,0,1,0,0,1,1,0,1,1,1,0]),new Uint16Array([0,1,2,2,1,3])]
const cos=Math.cos,sqrt=Math.sqrt,min=Math.min,max=Math.max
const ramp=t=>max(0,min(t,1))
const clampQuality=q=>min(2,max(0,q|0))

// Static light was traced from the same branch and leaf meshes, including
// cutouts. Four vertex factors fit in three bytes. Squared encoding keeps
// more precision in the deep shadows where the buttress roots overlap.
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
function followGround(positions,height,y0){
 const side=17,field=new Float32Array(side*side)
 for(let i=0;i<side*side;i++){
  const x=(i%side)*.875-7,z=Math.floor(i/side)*.875-7
  field[i]=Math.max(-.55,Math.min(.55,height(X+x,Z+z)-y0))
 }
 for(let i=0;i<positions.length;i+=3){
  const y=positions[i+1]
  if(y>1.4)continue
  const x=positions[i]/.875+8,z=positions[i+2]/.875+8
  if(x<=0||z<=0||x>=16||z>=16)continue
  const u=Math.floor(x),v=Math.floor(z),k=v*side+u,dx=x-u,dz=z-v
  const h=(field[k]*(1-dx)+field[k+1]*dx)*(1-dz)+(field[k+side]*(1-dx)+field[k+side+1]*dx)*dz
  positions[i+1]+=h*ramp(1.4-y)-.028*ramp(1-y)
 }
}
// Start production of the branches together with the texture requests.
// All ownership of the output arrays is transferred to the main thread.
async function branches(level){
 if(typeof Worker!=='undefined'){
  let job,url
  try{
   const source='self.onmessage=e=>{const t=('+grow.toString()+')(e.data);('+measure.toString()+')(t);postMessage(t.meshes,t.buffers)}'
   url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
   job=new Worker(url)
   return await new Promise((resolve,reject)=>{
    job.onmessage=e=>resolve(e.data)
    job.onerror=e=>{e.preventDefault();reject(e)}
    job.postMessage(level)
   })
  }catch{ /* Some embedded browsers prohibit blob workers. */ }
  finally{job?.terminate();if(url)URL.revokeObjectURL(url)}
 }
 const result=grow(level)
 measure(result)
 return result.meshes
}

function pool(T,group,count,entries,name){
 // Both bark and foliage consume the same 44-byte record, one upload per batch.
 const buffer=new T.InstancedInterleavedBuffer(new Float32Array(count*11),11,1)
 buffer.setUsage(T.DynamicDrawUsage)
 let cost=0
 const objects=entries.map(([mesh,material])=>{
  cost+=mesh[2].length/3
  const g=meshGeometry(T,mesh,buffer)
  g.userData.plant=mesh[3]
  const obj=new T.Mesh(g,material)
  obj.name=name
  obj.renderOrder=material.defines.BARK?4:material.defines.SPRIG?5:7
  obj.frustumCulled=false
  group.add(obj)
  return obj
 })
 return {
  n:0,count,cost,
  releaseBuffers(){
   // THREE uploads the retained arrays only if these meshes are drawn again.
   // Returning directly to the spawn point never waits for a new worker.
   for(const o of objects)o.geometry.dispose()
  },
  replace(meshes){
   this.cost=0
   for(let i=0;i<objects.length;i++){
    const o=objects[i]
    o.geometry.dispose()
    o.geometry=meshGeometry(T,meshes[i],buffer)
    o.geometry.userData.plant=meshes[i][3]
    this.cost+=meshes[i][2].length/3
   }
  },
  add(x,y,z,scale,a,b,c,cover,r,g,blue){
   if(this.n>=count)return false
   let i=this.n++*11
   const v=buffer.array
   v[i++]=x;v[i++]=y;v[i++]=z;v[i++]=scale
   v[i++]=a;v[i++]=b;v[i++]=c;v[i++]=cover
   v[i++]=r;v[i++]=g;v[i]=blue
   return true
  },
  flush(){
   if(this.n){
    buffer.clearUpdateRanges()
    buffer.addUpdateRange(0,this.n*11)
    buffer.needsUpdate=true
   }
   for(const o of objects){
    o.geometry.instanceCount=this.n
    o.visible=this.n>0
   }
  }
 }
}

// Optional contact layer for hosts without a terrain shadow material.
function decal(T,group,height,roots) {
 const g=new T.PlaneGeometry(48,48,32,32)
 g.rotateX(-Math.PI/2)
 const pos=g.attributes.position
 for(let i=0;i<pos.count;i++)pos.setY(i,height(X-5+pos.getX(i),Z-5+pos.getZ(i))+.008)
 const m=new T.ShaderMaterial({
  uniforms:{roots:{value:roots}},transparent:true,
  blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,
  depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
   uniform sampler2D roots;
   varying vec2 vUv;
   void main(){
    vec2 m=texture2D(roots,vUv).rg;
    vec3 t=mix(vec3(1.),vec3(.38,.45,.55),m.r);
    t*=mix(vec3(1.),vec3(.46,.45,.41),m.g);
    gl_FragColor=vec4(t,1.);
    #include <colorspace_fragment>
   }`
 })
 const o=new T.Mesh(g,m)
 o.name='榕树 · 冠影'
 o.position.set(X-5,0,Z-5)
 group.add(o)
 return o
}

export async function createGreen({THREE:T,root,url,quality=1,height,ground,shade,renderer,sun,canopy,bakedRoot=false}){
 const base=String(url).replace(/\/?$/,'/')
 const q0=clampQuality(quality),loader=new T.TextureLoader(),clock={value:0}
 const light=sun||new T.Vector3(.42,.804,.42).normalize()
 const textures=[]
 let dirty=true,disposed=false
 async function texture(name){
  const reduced=q0<2&&(name==='sprig'||name==='bark')
  const t=await loader.loadAsync(base+name+(reduced?'-q'+q0:'')+'.webp')
  if(disposed){t.dispose();return t}
  textures.push(t)
  if(name!=='roots')t.colorSpace=T.SRGBColorSpace
  if(name==='bark'){
   t.wrapS=t.wrapT=T.RepeatWrapping
   t.anisotropy=min(q0===0?1:4,renderer?.capabilities.getMaxAnisotropy()||1)
  }
  return t
 }
 const group=new T.Group()
 group.name='中心大榕树与校园植被'
 let stands,beds,changing
 const materials=new Set()
 function dispose(){
  disposed=true
  changing?.abort()
  stands?.dispose()
  beds?.dispose()
  group.removeFromParent()
  group.traverse(o=>{o.geometry?.dispose();if(o.material)materials.add(o.material)})
  for(const m of materials)m.dispose()
  for(const t of textures)t.dispose()
  materials.clear()
  textures.length=0
  group.clear()
 }
 const ready=woodland(base,()=>{dirty=true}).then(w=>{
  if(disposed)w.dispose()
  return stands=w
 })
 const [models,bark,sprig,grove,roots,attenuation]=await Promise.all([
  branches(q0===0?0:1),texture('bark'),texture('sprig'),texture('grove'),
  bakedRoot?null:texture('roots'),
  fetch(base+'canopy'+(q0===0?0:1)+'.bin').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null),ready
 ]).catch(error=>{dispose();throw error})
 sunlight(models,attenuation)
 const y0=height(X,Z)
 followGround(models[0][0],height,y0)
 const wood=foliageMaterial(T,bark,clock,'wood',light,true,canopy)
 const leaf=foliageMaterial(T,sprig,clock,'leaf',light,true)
 const card=foliageMaterial(T,grove,clock,'card',light,true)
 const pairs=i=>[[models[i],wood],[models[i+1],leaf]]
 const byName=['荔枝','榕树','乔木','棕榈','灌木']
 const crown=pool(T,group,1,pairs(0),'南科大中心 · 大榕树')
 const tiers=[]
 for(let i=0;i<10;i++)tiers.push(pool(T,group,i%2?518:137,pairs(2+i*2),byName[i>>1]))
 const distant=pool(T,group,5600,[[quad,card]],'林缘')
 const sets=[crown,...tiers,distant]
 const shadow=roots?decal(T,group,height,roots):null
 root.add(group)
 const sward=meadow(T,group,clock,ground,shade)
 beds=bedsAlongPath(T,group,base,sprig,clock)
 const indoor=nearReadingRoom(T,group)
 const stats={planters:0,sprigs:0,grass:0,branches:0,backdrop:0,triangles:0,cells:0,batches:0}
 // A slower device can drop to the small canopy after startup. Wait for
 // the mode to settle, then generate its replacement away from the main
 // thread. Keep the existing tree in the frame until both inputs arrive.
 let goal=q0>0?1:0,actual=goal,stable=0
 const bakedLevels=[]
 bakedLevels[actual]=attenuation
 function choose(q,x,z){
  const pick=q===0?0:1
  if(goal!==pick){goal=pick;stable=clock.value+.72}
  if(actual===pick||changing||clock.value<stable||(x-X)**2+(z-Z)**2>117*117)return
  changing=new AbortController()
  const url=base+'canopy'+pick+'.bin'
  Promise.all([branches(pick),bakedLevels[pick]||fetch(url,{signal:changing.signal,priority:'low'})
   .then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)]).then(([models,light])=>{
    if(disposed)return
    if(light)bakedLevels[pick]=light
    if(goal!==pick)return
    sunlight(models,light)
    followGround(models[0][0],height,y0)
    crown.replace(models)
    dirty=true
    actual=pick
   }).finally(()=>{changing=null})
 }
 let detailed=true,crossing=0,parked=false
 let lastCone=Infinity,lx=1e5,lz=1e5,fx=0,fz=0,level=-1,nextRetire=Infinity
 function submit(k,v,i,detail,coverage){
  if(detail===0){
   const bush=k===4,h=bush?2.16:15.2
   distant.add(v[i],v[i+1]+(bush?.49:5.1)*v[i+4],v[i+2],h*(v[i+7]>0?v[i+5]:-v[i+5]),
     h*v[i+4],(k%3)/3,k<3?.5:0,coverage,v[i+8],v[i+9],v[i+10])
  }else{
   const batch=tiers[k*2+2-detail]
   batch.add(v[i],v[i+1],v[i+2],v[i+4],v[i+6],v[i+7],v[i+12],coverage,v[i+8],v[i+9],v[i+10])
  }
 }
 const view=new T.Vector3()
 function update(dt,state){
  if(disposed)return
  const {x,z,camera}=state
  const q=clampQuality(state.quality??q0)
  clock.value=state.time??(clock.value+dt)
  choose(q,x,z)
  const [near,mid,far,limit]=ranges[q]
  const yaw=state.yaw||0
  let dx=-Math.sin(yaw),dz=-cos(yaw)
  if(camera){
   view.set(0,0,-1).applyQuaternion(camera.quaternion)
   const norm=Math.hypot(view.x,view.z)
   if(norm>.05){dx=view.x/norm;dz=view.z/norm}
  }
  const panorama=!!state.panorama

  const cone=camera?Math.atan(Math.tan(camera.fov*.008726646)*camera.aspect):1.42
  const cosine=panorama?-1:cos(min(Math.PI,cone+.47))
  // Rotation from portrait to landscape can reveal a stand in a single
  // frame, even when the player and camera yaw both remain still.
  const resize=Math.abs(lastCone-cosine)>.015
  if(resize){lastCone=cosine;dirty=true}
  const groundTris=sward?.update(x,state.y??y0,z,q,clock.value,dx,dz,camera,cone,panorama,resize)||0
  stats.triangles+=groundTris-stats.grass
  stats.grass=groundTris
  const planters=indoor(x,z)
  stats.triangles+=planters-stats.planters
  stats.planters=planters
  const handles=beds.update(x,z,dx,dz,cosine,q,clock.value,resize)
  stats.triangles+=(handles-stats.sprigs)*4
  stats.sprigs=handles
  const shift=(x-lx)*(x-lx)+(z-lz)*(z-lz)
  if(!dirty&&q===level&&shift<.75&&fx*dx+fz*dz>.982&&clock.value<nextRetire)return
  const hard=shift>16||q!==level||dx*fx+dz*fz<.647
  nextRetire=Infinity
  lx=x;lz=z;fx=dx;fz=dz;level=q;dirty=false
  const patches=stands.scan(x,z,dx,dz,cosine,far)
  for(const b of sets)b.n=0
  let used=0
  const origin=Math.hypot(x-X,z-Z)
  const within=origin<31||(X-x)*dx+(Z-z)*dz>=origin*cosine-26
  const close=origin<mid*.94+(detailed?21:18)
  if(hard||close!==detailed){
   crossing=hard||!within||panorama?0:clock.value+2
   detailed=close
  }
  // Reserve negative shape keys for a slower transition on the large
  // canopy. Both meshes settle to a solid image even if the viewer stops.
  const fading=crossing>1&&clock.value<crossing-2+.73
  if(fading)nextRetire=min(nextRetire,crossing-2+.732)
  if(within&&(detailed||fading)){
   parked=false
   crown.add(X,y0,Z,1,1,0,-1,fading?(detailed?crossing:-crossing):1,1,1,1)
  }else if(!parked&&origin>193){
   crown.releaseBuffers()
   parked=true
  }
  if(within&&(!detailed||fading)&&origin<far+46){
   // Match apparent area and brightness measured around the live crown.
   const span=q===0?45.48:44.41,tone=q===0?.764:q===1?.718:.65
   distant.add(X,y0+(q===0?8.87:8.62),Z,span,span,2/3,-1,
    fading?(detailed?-crossing:crossing):1,tone,tone,tone)
  }
  oldTrees(distant,x,z,dx,dz,cosine)
  if(shadow)shadow.visible=origin<95
  for(const patch of patches){
   const v=patch.data
   for(let i=patch.start;i<patch.end;i+=16){
    const x0=v[i],z0=v[i+2],k=v[i+3],tx=x0-x,tz=z0-z
    const bush=k===4
    const reach=bush?near*1.93+32:far
    const range2=tx*tx+tz*tz
    if(range2>reach*reach)continue
    const d=sqrt(range2)
    if(d>27&&tx*dx+tz*dz<d*cosine-13)continue
    const j=k*2,first=tiers[j],second=tiers[j+1]
    const scale=v[i+11]*(bush?.474:1)
    const prev=v[i+13]-1
    let detail=0
    if(d<near*scale+(prev===2?1.3:0)&&first.n<first.count&&(used+first.cost<=limit||d<=10)){
     detail=2;used+=first.cost
    }else if(d<mid*scale+(prev===1?2:0)&&second.n<second.count&&(used+second.cost<=limit||d<=15)){
     detail=1;used+=second.cost
    }
    // Hysteresis filters walking bob. Only an actual crossing gets a brief
    // dissolve, so stopping at any distance leaves a solid canopy.
    if(hard||prev<0||prev!==detail){
     v[i+13]=detail+1
     v[i+14]=prev
     v[i+15]=!hard&&prev>=0&&d<mid*scale+9?clock.value+2:0
    }
    const marker=v[i+15]
    if(marker>1.5&&clock.value<marker-2+.205){
     submit(k,v,i,detail,marker)
     submit(k,v,i,v[i+14],-marker)
     nextRetire=min(nextRetire,marker-2+.207)
    }else submit(k,v,i,detail,detail?1:ramp((reach-d)/(bush?9:32)))
   }
  }
  stats.branches=stats.batches=0
  stats.triangles=stats.planters+stats.grass+4*stats.sprigs
  for(const s of sets){
   s.flush()
   if(s.n){
    stats.triangles+=s.n*s.cost
    if(s!==distant){stats.branches+=s.n;stats.batches+=2}
    else stats.batches++
   }
  }
  stats.backdrop=distant.n
  stats.cells=stands.regions.size
 }
 update(0,{x:X,y:y0,z:Z,yaw:0,quality:q0})
 return {update,dispose,stats,shade,...plantView(T,group)}
}
