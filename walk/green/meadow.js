import {banyanX as X,banyanZ as Z} from './placements.js'

// Small opaque blades and folded fallen leaves only where the actual walking
// surface is grass. A 4 m patch contributes once, then sleeps until it leaves
// the small moving window around the visitor.
const side=4, range=[7.5,10.5,13], samples=[36,49,64]
function randomAt(i,j){
 let v=Math.imul(i-31,0x7ac919c9)^Math.imul(j+145,0x72db2af3)
 return ()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296
}
function scatter(T,root,clock,visitor,reach,dead){
 const p=[],t=[],ind=[]
 const point=(x,y,z,luminance)=>{p.push(x,y,z);t.push(luminance)}
 const grass=randomAt(8,18)
 if(dead){
  // Tapered two-sided leaf with a creased midrib and a curling edge.
  point(-.074,.003,0,.61)
  point(-.016,.005,.034,.97)
  point(-.017,.011,0,.84)
  point(-.015,.004,-.03,.68)
  point(.038,.003,.028,.82)
  point(.029,.012,0,.97)
  point(.034,.004,-.024,.58)
  point(.082,.015,.002,.92)
  // Contact strip under the edges, sharing the leaf draw call.
  point(-.086,.000,-.003,.24)
  point(-.008,.000,.035,.29)
  point(-.011,.000,-.033,.23)
  point(.079,.000,-.004,.24)
  ind.push(8,9,10,9,11,10)
  ind.push(0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6)
 }else{
  for(let i=0;i<11;i++){
   const a=i*2.39996,r=.048+.15*grass(),c=Math.cos(a),s=Math.sin(a)
   const x=r*c,z=r*s,h=.048+.083*grass(),w=.004+.0059*grass(),l=.016+.049*grass()
   const k=p.length/3
   point(x+s*w,-.013,z-c*w,.46)
   point(x-s*w,-.013,z+c*w,.49)
   point(x+l*c,h,z+l*s,.95+.22*grass())
   ind.push(k,k+1,k+2)
  }
 }
 const capacity=dead?860:4300
 const g=new T.InstancedBufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('level',new T.Float32BufferAttribute(t,1))
 g.setIndex(ind)
 const buf=new T.InstancedInterleavedBuffer(new Float32Array(capacity*8),8)
 buf.setUsage(T.DynamicDrawUsage)
 g.setAttribute('origin',new T.InterleavedBufferAttribute(buf,4,0))
 g.setAttribute('turn',new T.InterleavedBufferAttribute(buf,4,4))
 g.instanceCount=0
 const m=new T.ShaderMaterial({
  side:T.DoubleSide,uniforms:{clock,visitor,reach},defines:{LITTER:+dead},
  vertexShader:`
   uniform vec3 visitor;
   uniform float reach, clock;
   attribute vec4 origin, turn;
   attribute float level;
   varying vec3 tint;
   void main(){
    vec3 d=origin.xyz-visitor;
    float d2=dot(d.xz,d.xz);
    float fade=1.-smoothstep(reach*.64,reach,sqrt(d2));
    vec3 p=position;
    p.xz=mat2(turn.x,-turn.y,turn.y,turn.x)*p.xz;
    #if LITTER
     tint=mix(vec3(.119,.046,.012),vec3(.529,.276,.049),turn.z);
     tint=mix(tint,vec3(.164,.226,.027),smoothstep(.774,.978,turn.z));
    #else
     float pressure=(1.-smoothstep(.02,.21,dot(d,d)))*max(p.y,0.);
     p.xz+=pressure*d.xz*1.7;
     p.y-=pressure*.59;
     p.x+=p.y*.116*sin(clock*2.56+origin.x*.98-origin.z*1.54);
     tint=mix(vec3(.035,.075,.016),vec3(.214,.295,.076),turn.z);
    #endif
    tint*=level*mix(vec3(1.),vec3(.34,.42,.53),turn.w);
    p*=origin.w*fade;
    gl_Position=projectionMatrix*viewMatrix*vec4(origin.xyz+p,1.);
   }`,
  fragmentShader:`
   varying vec3 tint;
   void main(){
    gl_FragColor=vec4(tint,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const o=new T.Mesh(g,m)
 o.renderOrder=6
 o.frustumCulled=false
 o.name=dead?'榕树草坪 · 落叶':'草丝'
 o.visible=false
 root.add(o)
 return {
  fill(rows,x,z,dx,dz,cut,range){
   let n=0
   for(const row of rows){
    const part=dead?row.leaves:row.blades
    if(!part||part.length===0)continue
    const data=buf.array
    for(let i=0;i<part.length;i+=8){
     const a=part[i]-x,b=part[i+2]-z,d2=a*a+b*b
     if(d2>range*range||d2>8&&a*dx+b*dz<cut*Math.sqrt(d2)-.94)continue
     if(n>=data.length)break
     for(let j=0;j<8;j++)data[n++]=part[i+j]
    if(dead||d2>29||n+8>data.length)continue
    // Fill the nearest tufts from the same ground sample. Lower this
    // second ring to keep roots buried on sloped lawns.
    const c=part[i+4],s=part[i+5]
    data[n++]=part[i]+.101*c
    data[n++]=part[i+1]-.016
    data[n++]=part[i+2]+.101*s
    data[n++]=part[i+3]*.79
    data[n++]=-s
    data[n++]=c
    data[n++]=1-part[i+6]
    data[n++]=part[i+7]
    }
   }
   g.instanceCount=n/8
   o.visible=!!n
   if(n){
    buf.clearUpdateRanges()
    buf.addUpdateRange(0,n)
    buf.needsUpdate=true
   }
   return ind.length/3*g.instanceCount
  }
 }
}
export function meadow(T,group,clock,ground,shade){
 if(!ground)return
 const visitor={value:new T.Vector3()},reach={value:0}
 const grass=scatter(T,group,clock,visitor,reach,false),dried=scatter(T,group,clock,visitor,reach,true)
 const active=new Map(),queue=[]
 let eyeX=1e6,eyeZ=1e6,facingX=0,facingZ=0
 let ix=1e6,iz=1e6,last=-1,at=0,dirty=false,drawn=0,recheck=Infinity
 function list(x,z,q){
  const i=Math.floor(x/side),j=Math.floor(z/side)
  if(i===ix&&j===iz&&q===last)return
  if(last!==q)active.clear()
  ix=i;iz=j;last=q
  const radius=range[q]+side*Math.SQRT2,n=Math.ceil(radius/side)
  queue.length=0
  for(const [key,p] of active)if((p.i-i)**2+(p.j-j)**2>n*n)active.delete(key)
  for(let u=-n;u<=n;u++)for(let v=-n;v<=n;v++){
   if(side*side*(u*u+v*v)>radius*radius)continue
   const a=i+u,b=j+v,key=a*65536+b
   let patch=active.get(key)
   if(!patch){
    patch={i:a,j:b,when:0}
    active.set(key,patch)
   }
   patch.order=u*u+v*v
   queue.push(patch)
  }
  queue.sort((a,b)=>a.order-b.order)
  at=0;recheck=Infinity;dirty=true
 }
 function sample(p,q,time){
  const r=randomAt(p.i,p.j),n=samples[q],cells=Math.sqrt(n)
  const grassData=[],leaves=[]
  let missing=0
  for(let i=0;i<n;i++){
   const x=(p.i+(i%cells+r())/cells)*side,z=(p.j+(Math.floor(i/cells)+r())/cells)*side
   const a=r()*6.283185,c=Math.cos(a),s=Math.sin(a),size=.55+.69*r(),hue=r(),seed=r()
   const point=ground(x,z)
   if(!point){missing++;continue}
   if(point.kind<8||point.kind>10)continue
   const delta=(x-X)**2+(z-Z)**2
   const occlusion=shade?.(x,z)||0
   const h=point.kind===10?.75:point.kind===9?1.22:1
   if(delta>3.61)grassData.push(x,point.y,z,size*h,c,s,hue,occlusion)
   if(seed<(delta<45?.63:delta<137?.32:point.kind===9?.157:.029))
    leaves.push(x,point.y+.003,z,.53+.41*hue,c,s,hue,occlusion)
  }
  p.blades=new Float32Array(grassData)
  p.leaves=new Float32Array(leaves)
  // A terrain tile that streamed in late gets another chance. A second read
  // also picks up projected shadows which often finish just after the floor.
  p.pass=(p.pass||0)+1
  p.when=missing>0?time+Math.min(15,1.3**p.pass):p.pass>1?Infinity:time+.86
 }
 function update(x,y,z,q,time,dx,dz,camera,cone,panorama,resize){
  if(resize)dirty=true
  visitor.value.set(x,y,z)
  reach.value=range[q]
  list(x,z,q)
  const px=camera?.position.x??x,pz=camera?.position.z??z
  if((px-eyeX)**2+(pz-eyeZ)**2>1.44||facingX*dx+facingZ*dz<.968)dirty=true
  if(at===queue.length&&time<recheck&&!dirty)return drawn
  if(at===queue.length&&time>=recheck){at=0;recheck=Infinity}
  const begin=performance.now()
  let used=0
  while(at<queue.length){
   const p=queue[at++]
   if(time>=p.when){
    sample(p,q,time)
    used+=samples[q];dirty=true
   }
   recheck=Math.min(recheck,p.when)
   if(used>=196||used>0&&performance.now()-begin>1.24)break
  }
  if(dirty){
   const cut=panorama?-1:Math.cos(Math.min(Math.PI,cone+.55))
   const span=range[q]+1.24+Math.hypot(px-x,pz-z)
   drawn=grass.fill(queue,px,pz,dx,dz,cut,span)+dried.fill(queue,px,pz,dx,dz,cut,span)
   eyeX=px;eyeZ=pz;facingX=dx;facingZ=dz
   dirty=false
  }
  return drawn
 }
 return {update}
}
