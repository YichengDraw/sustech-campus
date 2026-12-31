import {beds} from './bedsData.js'

// Measured lobes of the riverside banyan and two taller Fuguang trees.
// Their trunks are part of the architectural stream. The crown silhouette
// stays in the same batch as the distant grove until its live leaves arrive.
const lobes=[
 [-143.82,31.45,4.45,8.04,7.20],[-153.61,32.37,4.44,-6.49,7.44],
 [-151.40,32.60,.52,7.93,9.28],[-149.22,34.64,3.78,-8.06,10.03],
 [-150.62,32.04,5.18,5.47,7.54],[-146.45,30.77,-3.45,-10.82,8.27],
 [-146.58,32.38,1.03,7.74,9.04],[-142.82,30.77,.01,-7.95,8.04],
 [-147.51,32.32,6.07,6.15,10.36],[-39.97,29.07,65.66,-7.35,9.54],
 [-37.31,29.70,63.37,7.68,8.66],[-36.46,29.25,66.85,-7.85,8.03],
 [-26.56,36.01,62.12,6.78,5.68]
]
export function oldTrees(pool,x,z,dx,dz,cosine){
 for(const [a,y,b,w,h] of lobes){
  const u=a-x,v=b-z,d2=u*u+v*v
  if(d2>165*165||d2<17*17||u*dx+v*dz<Math.sqrt(d2)*cosine-10)continue
  const exposure=.794+.051*(y-30)
  // Nest the distant lobe inside the live leaves over the final approach.
  const t=Math.min(1,(d2-289)/1520)
  const scale=.19+.81*t*t*(3-2*t)
  pool.add(a,y,b,w*scale,h*scale,1/3,0,1,.851*exposure,exposure,1.012*exposure)
 }
}
// The planters already have locations and orientations in the full campus.
// Each record holds a centre (5–6 mm horizontal, 4 mm vertical), two branch
// axes, an atlas index and colour. Keep it packed all the way to the GPU.
export function bedsAlongPath(T,root,base,sprig,clock){
 const capacity=[3350,6100,9400]
 const radius=[27,41,57],crowns=[49,64,75]
 const areas=[]
 for(let i=0;i<beds.length;i+=7)areas.push({id:beds[i]+'_'+beds[i+1]+(beds[i+2]?'a':''),crown:beds[i+2],i,epoch:0})
 const visible=[]
 const data=new T.InstancedInterleavedBuffer(new Uint16Array(capacity[2]*8),8)
 data.setUsage(T.DynamicDrawUsage)
 const g=new T.InstancedBufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([
  -.5,-.5,0,.5,-.5,0,-.5,0,.086,.5,0,.151,-.5,.5,.064,.5,.5,-.028
 ],3))
 g.setAttribute('parcel',new T.InterleavedBufferAttribute(data,4,0))
 g.setAttribute('axes',new T.InterleavedBufferAttribute(data,4,4))
 g.setIndex([0,1,3,0,3,2,2,3,5,2,5,4])
 g.instanceCount=0
 const m=new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{sprig:{value:sprig},clock},
  vertexShader:`
   uniform float clock;
   attribute vec4 parcel,axes;
   varying vec2 uvLeaf;
   varying vec3 light;
   void main(){
    vec3 o=vec3((parcel.x+65536.*floor(parcel.z/16384.))*.006-640.,
                 mod(parcel.z,16384.)*.004+8.,
                 (parcel.y+65536.*floor(parcel.w/8192.))*.005-1280.);
    float extent=mod(parcel.w,2048.)*(1./(640.*127.));
    float slot=mod(floor(parcel.w/2048.),4.);
    vec4 lo=mod(axes,256.),hi=floor(axes/256.);
    vec3 x=(vec3(lo.x,hi.x,lo.y)-127.)*extent;
    vec3 y=(vec3(hi.y,lo.z,hi.z)-127.)*extent;
    float f=position.y+.5;
    vec3 p=o+x*position.x+y*position.y;
    p+=cross(x,y)*(position.z*inversesqrt(.0001+dot(x,x)));
    p+=vec3(.006,.003,.002)*f*sin(1.937*clock+o.x*1.8+o.z);
    float growth=.57+.46*f;
    float warm=hi.w*.00392;
    vec3 leaf=mix(vec3(.647,.92,.872),vec3(1.296,.991,.741),warm);
    light=leaf*(.29+lo.w*.0045)*growth;
    uvLeaf=vec2(mod(slot,2.),1.-floor(slot*.5))*.5+(position.xy+.5)*.491+.0045;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 uvLeaf;
   varying vec3 light;
   uniform sampler2D sprig;
   void main(){
    vec4 texel=texture2D(sprig,uvLeaf);
    float edge=max(fwidth(uvLeaf.x),fwidth(uvLeaf.y));
    if(texel.a<mix(.45,.246,smoothstep(.002,.019,edge)))discard;
    gl_FragColor=vec4(texel.rgb*light,1.);
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(g,m)
 mesh.name='一丹与溪桥 · 花箱、绿篱及沿水植栽'
 mesh.renderOrder=6
 mesh.frustumCulled=mesh.visible=false
 root.add(mesh)
 let dirty=false,lx=1e6,lz=1e6,headingX=0,headingZ=1,level=-1,next=0
 async function acquire(a){
  const id=++a.epoch
  a.controller=new AbortController()
  try{
   const response=await fetch(base+'beds/'+a.id+'.bin',{signal:a.controller.signal,priority:'low'})
   if(!response.ok)throw Error('Planter '+a.id+': '+response.status)
   const w=new Uint16Array(await response.arrayBuffer())
   if(a.epoch!==id)return
   const chunks=[]
   let offset=1+2*w[0]
   for(let i=0;i<w[0];i++){
    const k=w[2*i+1],n=w[2*i+2]
    const x=beds[a.i]*64+(k&7)*8+4,z=beds[a.i+1]*64+(k>>3)*8+4
    chunks.push({x,z,start:offset,count:n,packed:w,want:0})
    offset+=n*8
   }
   a.born=null
   a.chunks=chunks
   dirty=true
  }catch(e){if(e.name!=='AbortError')console.warn(e)}
 }
 function release(a){
  a.epoch++
  a.controller?.abort()
  a.controller=a.chunks=null
 }
 function update(x,z,dx,dz,cosine,q,time,resize){
  const wide=cosine===-1
  if(resize)dirty=true
  if(!dirty&&q===level&&time<next&&(lx-x)**2+(lz-z)**2<.405&&dx*headingX+dz*headingZ>.967)return g.instanceCount
  lx=x;lz=z;headingX=dx;headingZ=dz;level=q;dirty=false
  next=Infinity

  let total=0
  visible.length=0
  for(const a of areas){
   const i=a.i+1,reach=a.crown?crowns[q]:radius[q]
   const ax=Math.max(0,beds[i+2]-x,x-beds[i+4]),az=Math.max(0,beds[i+3]-z,z-beds[i+5])
   const d2=ax*ax+az*az
   if(!a.controller){
    if(d2<(reach+8)**2){
     const viewX=dx>0?beds[i+4]-x:beds[i+2]-x
     const viewZ=dz>0?beds[i+5]-z:beds[i+3]-z
     if(wide||d2<26*26||viewX*dx+viewZ*dz>8){
      const defer=a.crown?2.23:1.42
      if(wide||time>defer||d2<29*29)acquire(a)
      else next=Math.min(next,defer+.01)
     }
    }
   }else if(d2>(reach+26)**2)release(a)
   else if(a.chunks){
    // A late network response can contain several hundred sprigs.
    // Grow its envelope across frames, even with a stationary camera.
    if(wide)a.born=time-1
    else if(a.born==null)a.born=time
    const t=Math.min(1,Math.max(0,(time-a.born)/.74))
    const ready=t*t*(3-2*t)
    if(t<1)next=Math.min(next,time+.025)
    for(const p of a.chunks){
     const u=p.x-x,v=p.z-z,d=Math.sqrt(u*u+v*v)
     if(d<reach+5.7&&u*dx+v*dz>d*cosine-10){
      const fade=Math.min(1,Math.max(0,(reach+5.7-d)*.067))
      const arrivals=fade*fade*(3-2*fade)
      p.want=p.count*ready*arrivals/(1+Math.max(0,d-13)*(a.crown?.025:.041))
      total+=p.want
      visible.push(p)
     }
    }
   }
  }
  // Share the budget proportionally. Neighbouring clusters can trade
  // distance order in one step without dropping a whole piece of a hedge.
  const ratio=Math.min(1,capacity[q]/Math.max(1,total))
  let n=0
  for(const p of visible){
   const amount=Math.min(capacity[q]-n,Math.floor(p.want*ratio))
   if(amount<1)continue
   data.array.set(p.packed.subarray(p.start,p.start+8*amount),n*8)
   n+=amount
  }
  if(n){
   data.clearUpdateRanges()
   data.addUpdateRange(0,n*8)
   data.needsUpdate=true
  }
  g.instanceCount=n
  mesh.visible=n!==0
  return n
 }
 return {update,dispose(){for(const a of areas)release(a);visible.length=0}}
}
