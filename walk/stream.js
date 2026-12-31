// All large scene resources have a geographic owner. Pages are decoded off-thread,
// added to the scene in small batches and evicted with a distance hysteresis.
import * as T from 'three'
import {clamp,json,paint,path,canSaveData,prime,variant} from './shared.js'
import {tagged} from './version.mjs'
import {sun} from './daylight.js'
import {reflections} from './reflection.js'
import {visibleRanges} from './frustum.js'

const key=(x,z)=>x+'_'+z
const toCell=(x,z)=>key(Math.floor(x/128),Math.floor(z/128))
const squareDistance=(dx,dz,r)=>Math.hypot(Math.max(0,Math.abs(dx)-r),Math.max(0,Math.abs(dz)-r))
const lookupCanvas=document.createElement('canvas')
const sampler=lookupCanvas.getContext('2d',{willReadFrequently:true})
function lookup(texture,n){
  lookupCanvas.width=lookupCanvas.height=n
  sampler.drawImage(texture.image,0,0,n,n)
  const data=sampler.getImageData(0,0,n,n).data
  const table=new Uint8Array(n*n)
  for(let i=0;i<table.length;i++)table[i]=data[i*4]
  return (u,v)=>u<0||v<0||u>=1||v>=1?0:table[(v*n|0)*n+(u*n|0)]/255
}
function createLayer(scene,light,page,{v,idx,span,bucket,list,glassStart,water}){
  const buf=new T.InterleavedBuffer(v,8)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0))
  geo.setAttribute('style',new T.InterleavedBufferAttribute(buf,1,3))
  geo.setAttribute('detailData',new T.InterleavedBufferAttribute(buf,4,4))
  geo.setIndex(new T.BufferAttribute(idx,1))
  geo.boundingBox=new T.Box3(new T.Vector3().fromArray(span),new T.Vector3().fromArray(span,3))
  geo.boundingSphere=geo.boundingBox.getBoundingSphere(new T.Sphere())
  for(let i=0;i<span.length;i+=8){
    for(let j=i;j<i+6;j+=3){
      span[j]+=page.x*256;span[j+1]+=84*256;span[j+2]+=page.z*256
    }
  }
  const mat=light.material()
  mat.uniforms.shelf.value.set(Math.floor(page.x/128)*128,Math.floor(page.z/128)*128)
  let thin
  if(glassStart<idx.length){
    thin=light.material()
    thin.name='通透门窗'
    thin.transparent=true
    thin.forceSinglePass=true
    thin.depthWrite=false
    thin.uniforms=mat.uniforms
    geo.addGroup(0,glassStart,0)
    geo.addGroup(glassStart,idx.length-glassStart,1)
  }
  for(const e of water){
    e.box=new T.Box3(new T.Vector3(page.x+e.x0,e.h-.04,page.z+e.z0),
      new T.Vector3(page.x+e.x1,e.h+.04,page.z+e.z1))
  }
  if(!thin)geo.addGroup(0,idx.length,0)
  const mesh=new T.Mesh(geo,thin?[mat,thin]:[mat])
  mesh.position.set(page.x,84,page.z)
  mesh.scale.setScalar(1/256)
  mesh.name=page.name
  if(!page.room)mesh.layers.enable(1)
  mesh.matrixAutoUpdate=false
  mesh.updateMatrix()
  mesh.updateMatrixWorld()
  mesh.renderOrder=page.level
  scene.add(mesh)
  return {v,idx,bucket,list,mesh,mat,water,span,glassStart,pool:[],visible:[],all:geo.groups,bytes:span.byteLength+v.byteLength+idx.byteLength+bucket.byteLength+list.byteLength,
    dispose(){mesh.removeFromParent();geo.dispose();mat.dispose();thin?.dispose()}}
}
export async function createStream({scene,renderer,light,quality,origin,onError,worker}){

  const ioLimit=canSaveData()?2:quality===0?4:6
  const [manifest,available]=await Promise.all([
    json('world/world.json'),json('green/shade/index.json').catch(()=>[])
  ])
  const shaded=new Set(available)
  let time=0,lastScan=0,epoch=0,rev=0,bytes=0,arrivals=0
  const pages=new Map(),shelves=new Map(),resident=new Set(),loading=new Set()
  const queue=[],incoming=[]
  const visited=new Set(),hist={requested:0,success:0,errors:0,evicted:0,cancelled:0,received:0}
  const central=new Set()
  const anchor=toCell(origin.x,origin.z)
  const rootShadow=light.ready.then(()=>light.weather.banyan.value!==light.black?
    lookup(light.weather.banyan.value,384):null)
  let hero=null
  rootShadow.then(f=>{hero=f})
  for(const [level,i,j,size,tris,decals] of manifest){
    const step=level?64:128,x=(i+.5)*step,z=(j+.5)*step
    const name=level+'_'+key(i,j),cell=toCell(x,z)
    const page={level,i,j,name,cell,size,tris,decals,x,z,half:step/2,ticket:0,failures:0}
    pages.set(name,page)
    const d=squareDistance(x-origin.x,z-origin.z,step/2)
    if((level===0&&d<19)||(level===1&&d<13)||(level===2&&d<5))central.add(page)
  }
  const halls=[[1,-64,-194.5,-12.14],[2,192,-175.59,230.962]]
  for(const [room,z,gx,gz] of halls)for(let i=0;i<=1;i++){
    const cell='library'+room,name=cell+'_'+i
    pages.set(name,{name,room,cell,level:i+3,x:-192,z,half:64,gx,gz,decals:true,ticket:0,failures:0})
  }
  function shelf(id){
    let block=shelves.get(id)
    if(!block){
      block={id,owners:new Set()}
      shelves.set(id,block)
    }
    return block
  }
  function apply(page,block){
    const u=page.data.mat.uniforms
    u.treeShade.value=block.shade||light.black
    u.signs.value=block.atlas||light.white
    u.usesSigns.value=block.atlas?1:0
  }
  function addPaint(block,which,uri,sign){
    const prop=which+'Task'
    if(block[prop])return
    const image=variant(uri,quality)
    block[prop]=paint(sign?tagged(image):image,sign).then(t=>{
      if(block.closed){t.dispose();return}
      const cap=[640,1024,1536][quality]
      if(sign&&Math.max(t.image.width,t.image.height)>cap){
        const canvas=document.createElement('canvas')
        const d=cap/Math.max(t.image.width,t.image.height)
        canvas.width=Math.round(t.image.width*d)
        canvas.height=Math.round(t.image.height*d)
        canvas.getContext('2d').drawImage(t.image,0,0,canvas.width,canvas.height)
        t.image=canvas
      }
      if(which==='shade')block.sample=lookup(t,192)
      block[which]=t
      for(const page of block.owners)apply(page,block)
      arrivals++
    }).catch(()=>{block[prop]=null;block.retry=time+8})
  }
  function enrich(page,d){
    let region=page.region
    if(!region){
      region=page.region=shelf(page.cell)
      region.owners.add(page)
      apply(page,region)
    }
    if(region.retry>time)return
    if(page.room){
      if(page.level===4||d<31){
        addPaint(region,'atlas','world/'+page.cell+'.webp',true)
        addPaint(region,'lum','world/floor'+page.room+'.webp',false)
        addPaint(region,'weave','world/weave.webp',false)
      }
      return
    }
    if(d<99&&shaded.has(region.id))addPaint(region,'shade','green/shade/'+region.id+'.webp',false)
    if(d<[31,56,75][quality]&&page.decals)addPaint(region,'atlas','world/s'+region.id+'.webp',true)
  }
  function remove(page){
    if(page.region){
      const r=page.region
      r.owners.delete(page)
      if(!r.owners.size){
        r.closed=true
        r.shade?.dispose()
        r.atlas?.dispose()
        r.lum?.dispose()
        r.weave?.dispose()
        shelves.delete(r.id)
      }
      page.region=null
    }
    bytes-=page.data.bytes
    resident.delete(page)
    page.data.dispose()
    page.data=null
    hist.evicted++
    rev++
  }
  function pump(){
    while(queue.length&&loading.size<ioLimit&&incoming.length<ioLimit){
      const page=queue.shift()
      if(page.data||loading.has(page)||page.waiting||page.seen!==epoch||page.retry>time)continue
      page.ticket++
      loading.add(page)
      hist.requested++
      const file='world/'+page.name+'.bin',ticket=page.ticket
      const post=seed=>{
        if(page.ticket!==ticket)return
        worker.postMessage({id:page.name+'@'+ticket,path:path(tagged(file)),seed,
          priority:central.has(page)?'high':page.level===2?'low':'auto'},seed?[seed]:[])
      }
      if(central.has(page))prime(file).then(post)
      else post()
    }
  }
  worker.onmessage=({data})=>{
    if(!data.id)return
    const [name,ticket]=data.id.split('@'),page=pages.get(name)
    if(page.ticket!==Number(ticket))return
    loading.delete(page)
    if(data.error){
      hist.errors++
      page.failures++
      page.retry=time+Math.min(.6*2**page.failures,12)
      if(!page.data&&central.has(page)&&page.failures>=3)onError('大榕树附近有地块未能加载，请检查网络。')
      else lastScan=-1
    }else{
      hist.success++
      page.size??=data.size;page.tris??=data.idx.length/3;hist.received+=page.size
      page.waiting=true
      incoming.push([page,data])
    }
    pump()
  }
  worker.onerror=()=>onError('浏览器无法解码校园模型，请刷新页面。')
  const pos={x:origin.x,y:origin.y,z:origin.z,yaw:origin.yaw}
  let lastX=Infinity,lastZ=0,lastYaw=0
  function scan(){
    lastX=pos.x;lastZ=pos.z;lastYaw=pos.yaw;lastScan=time
    epoch++
    const radius=quality===2?[237,107,47]:quality===1?[192,85,34]:[135,62,21]
    const fx=-Math.sin(pos.yaw),fz=-Math.cos(pos.yaw)
    queue.length=0
    for(const page of pages.values()){
      const {level,x,z,half}=page,dx=x-pos.x,dz=z-pos.z
      if(!ready&&!central.has(page))continue
      if(page.room){
        const front=Math.hypot(pos.x-page.gx,pos.z-page.gz)
        const side=page.room===1?Math.hypot(pos.x+214.04,pos.z+26.23):Infinity
        const d=Math.min(front,side)
        const inside=page.room===1?pos.x>=-218&&pos.x<=-168&&pos.z>=-39&&pos.z<-12:
          pos.x>=-176&&pos.x<=-149&&pos.z>=204&&pos.z<=246
        if(!inside&&d>(level===3?[34,47,56][quality]:[16,23,28][quality])+(page.data||loading.has(page)?14:0))continue
        page.seen=epoch;page.distance=inside?0:d
        if(page.data)enrich(page,page.distance)
        else if(!page.waiting&&!loading.has(page)){
          page.rank=page.distance*1.4-(level===3?45:12)
          queue.push(page)
        }
        continue
      }
      const r=radius[level],spare=page.data?half*.52+10:12
      if(Math.max(Math.abs(dx),Math.abs(dz))>r+half+spare)continue
      const d=squareDistance(dx,dz,half)
      const dot=(fx*dx+fz*dz)/Math.max(.5,Math.hypot(dx,dz))
      const range=r*(dot<-.1?.59:dot<.24?.79:1)
      const bootstrap=!ready&&central.has(page)
      const edge=d-range
      if(!bootstrap&&edge>(page.data||loading.has(page)?spare:0))continue
      page.seen=epoch
      page.distance=d
      if(page.data){
        enrich(page,d)
        continue
      }
      if(page.waiting||loading.has(page))continue
      page.rank=(bootstrap?-400:0)+(d*(1+level*.62))-Math.max(-1,dot)*14+level*5
      queue.push(page)
    }
    for(const page of resident)if(page.seen!==epoch)remove(page)
    for(const page of loading)if(page.seen!==epoch){
      worker.postMessage({abort:true,id:page.name+'@'+page.ticket})
      loading.delete(page);page.ticket++;hist.cancelled++
    }
    for(const r of shelves.values()){
      if(!r.atlas)continue
      let nearest=Infinity
      for(const a of r.owners)if(a.decals)nearest=Math.min(nearest,a.distance)
      if(nearest>[58,84,112][quality]){
        r.atlas.dispose()
        r.atlas=r.atlasTask=null
        for(const a of r.owners)apply(a,r)
      }
    }
    queue.sort((a,b)=>a.rank-b.rank)
    pump()
  }
  let ready=false,shadeClock=0,shadowRevision=-1
  const shadow=contactSun(scene,renderer,light),water=reflections(scene,renderer,light,resident)
  function update(p,t,q,initial=false){
    time=t
    const change=q!==quality
    quality=q
    Object.assign(pos,p)
    if(change||lastScan<0||Math.abs(p.x-lastX)+Math.abs(p.z-lastZ)>3.1||
      Math.abs(lastYaw-p.yaw)>.48&&time-lastScan>.22||time-lastScan>1.15)scan()
    const deadline=performance.now()+(initial?5:1.4)
    let count=0
    while(incoming.length){
      const [page,data]=incoming.shift()
      page.waiting=false
      if(page.seen!==epoch)continue
      page.data=createLayer(scene,light,page,data)
      bytes+=page.data.bytes
      visited.add(page)
      enrich(page,page.distance)
      rev++
      resident.add(page)
      if(performance.now()>=deadline||++count>=(initial?8:3))break
    }
    if(count)pump()
    if(!ready&&[...central].every(a=>a.data)){ready=true;lastScan=-1}
    return ready
  }
  function relight(p,cam,t){
    const u=light.weather
    u.eye.value.copy(cam.position)
    u.clock.value=t
    u.library.value.set(pages.get('library1_0').data?1:0,pages.get('library2_0').data?1:0)
    u.detail.value=quality
    const floor=shelves.get(p.z<114?'library1':'library2')
    u.reading.value=floor?.lum&&floor.weave?(p.z<114?1:-1):0
    u.floorLamp.value=floor?.lum||light.black
    u.floorWoven.value=floor?.weave||light.black
    const dirty=shadowRevision!==rev
    if((dirty&&t-shadeClock>.19)||shadow.needs(p,quality)){
      shadow.refresh(p,quality)
      shadowRevision=rev
      shadeClock=t
    }
    water.update(p,cam,t,quality,rev)
  }
  const ground=(x,z)=>surface(pages,x,z)
  function shade(x,z){
    const a=Math.floor(x/128),b=Math.floor(z/128),map=shelves.get(key(a,b))?.sample
    return Math.max(hero?.((x+211.62)/48,(z-46.31)/48)||0,map?.(x/128-a,z/128-b)||0)
  }
  function stats(){
    let faces=0,texels=0
    for(const p of resident)faces+=p.tris
    for(const b of shelves.values())for(const tex of [b.shade,b.atlas,b.weave,b.lum])if(tex)texels+=tex.image.width*tex.image.height
    return {...hist,water:water.stats(),total:pages.size,unique:visited.size,live:resident.size,faces,bytes,texels,
      pending:queue.length+loading.size+incoming.length,core:central.size,left:[...central].filter(p=>!p.data).length,
      ready,arrivals,revision:rev,anchor}
  }
  function dispose(){worker.terminate();shadow.dispose();water.dispose();for(const p of resident)remove(p)}
  scan()
  return {ready:()=>ready,stats,update,shade,ground,relight,shore:water.shore,
    draw:camera=>visibleRanges(renderer,scene,camera,resident),
    obstruction:(from,to)=>obstruction(resident,from,to),dispose,scenePages:pages}
}


function surface(pages,x,z){
  const i=Math.floor(x/128),j=Math.floor(z/128)
  const d=pages.get('0_'+key(i,j))
  if(!d?.data)return null
  let best=null
  function find(p){
    if(!p?.data)return
    const {v,idx,bucket,list}=p.data
    const px=(x-p.x)*256,pz=(z-p.z)*256
    const cell=Math.floor(px/1024)+32+64*(Math.floor(pz/1024)+32)
    for(let k=bucket[cell];k<bucket[cell+1];k++){
      const id=list[k],a=idx[id]*8,b=idx[id+1]*8,c=idx[id+2]*8
      const type=v[a+3]&31
      if(type<8||type>23)continue
      const ex=v[b]-v[a],ez=v[b+2]-v[a+2],fx=v[c]-v[a],fz=v[c+2]-v[a+2]
      const det=ex*fz-ez*fx
      if(Math.abs(det)<.001)continue
      const u=((px-v[a])*fz-(pz-v[a+2])*fx)/det
      const w=((pz-v[a+2])*ex-(px-v[a])*ez)/det
      if(u<-.0001||w<-.0001||u+w>1.0001)continue
      const y=(v[a+1]*(1-u-w)+v[b+1]*u+v[c+1]*w)/256+84
      if(!best||y>best.y)best={kind:type,y}
    }
  }
  find(d)
  if(!best){
    const dx=x-d.x>0?1:-1,dz=z-d.z>0?1:-1
    find(pages.get('0_'+key(i+dx,j)))
    find(pages.get('0_'+key(i,j+dz)))
    find(pages.get('0_'+key(i+dx,j+dz)))
  }
  return best
}
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),hit=new T.Vector3(),ray=new T.Ray()
function obstruction(pages,from,to){
  const max=from.distanceTo(to)
  let distance=max
  ray.direction.subVectors(to,from).normalize()
  for(const page of pages){
    const {idx,v,list,bucket,mesh}=page.data
    const ox=page.x,oz=page.z
    if(Math.abs(ox-from.x)>mesh.geometry.boundingSphere.radius/256+page.half+9||
       Math.abs(oz-from.z)>mesh.geometry.boundingSphere.radius/256+page.half+9)continue
    const xL=clamp(Math.floor((Math.min(from.x,to.x)-ox)/4)+32,0,63)
    const xH=clamp(Math.floor((Math.max(from.x,to.x)-ox)/4)+32,0,63)
    const zL=clamp(Math.floor((Math.min(from.z,to.z)-oz)/4)+32,0,63)
    const zH=clamp(Math.floor((Math.max(from.z,to.z)-oz)/4)+32,0,63)
    const low=256*(Math.min(from.y,to.y)-84),high=256*(Math.max(from.y,to.y)-84)
    ray.origin.set((from.x-ox)*256,(from.y-84)*256,(from.z-oz)*256)
    for(let j=zL;j<=zH;j++){
      const end=bucket[j*64+xH+1]
      for(let k=bucket[j*64+xL];k<end;k++){
        const r=list[k],i=idx[r]*8,l=idx[r+1]*8,m=idx[r+2]*8
        if((v[i+1]<low&&v[l+1]<low&&v[m+1]<low)||(v[i+1]>high&&v[l+1]>high&&v[m+1]>high))continue
        a.fromArray(v,i);b.fromArray(v,l);c.fromArray(v,m)
        if(ray.intersectTriangle(a,b,c,false,hit))distance=Math.min(distance,hit.distanceTo(ray.origin)/256)
      }
    }
  }
  return distance
}
function contactSun(scene,renderer,light){
  // Freeze the local shadow map until a new surface arrives or the player
  // approaches its border. A stationary observer pays no second render pass.
  const eye=new T.OrthographicCamera(-44,44,44,-44,1,254)
  eye.layers.set(1)
  const depth=new T.ShaderMaterial({
    side:T.DoubleSide, colorWrite:false,
    vertexShader:'attribute float style;flat varying int id;void main(){id=int(style)&31;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'flat varying int id;void main(){if(id==4||id==5||id==6||id==7||id==27)discard;gl_FragColor=vec4(1.);}'
  })
  const u=light.weather
  let target=null,x=0,z=0,current=-1
  function needs(p,q){return current!==q||Math.abs(p.x-x)>14||Math.abs(p.z-z)>14}
  function refresh(p,q){
    current=q;x=p.x;z=p.z
    const size=[768,1280,2048][q]
    if(!target||target.width!==size){
      target?.dispose()
      target=new T.WebGLRenderTarget(size,size,{
        depthTexture:new T.DepthTexture(size,size,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter
      })
    }
    eye.position.set(x,p.y,z).addScaledVector(sun,148)
    eye.lookAt(x,p.y,z)
    eye.updateMatrixWorld()
    const original=scene.overrideMaterial,rt=renderer.getRenderTarget()
    scene.overrideMaterial=depth
    renderer.setRenderTarget(target)
    renderer.render(scene,eye)
    renderer.setRenderTarget(rt)
    scene.overrideMaterial=original
    u.shadowMatrix.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
    u.shadowSize.value=size
    u.occlusion.value=target.depthTexture
  }
  return {refresh,needs,dispose(){target?.dispose();depth.dispose()}}
}
