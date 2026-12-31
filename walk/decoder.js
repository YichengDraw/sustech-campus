// Keep download, inflate, geometry decoding and spatial indexing off the main thread.
import {ranges} from './ranges.js'
import { loadSurface, unpack } from './paths/unpack.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { gunzipSync } from 'fflate'
const running=new Map()
async function body(r) {
  if(!r.ok) throw Error('地块请求失败 '+r.status)
  if(typeof DecompressionStream!=='undefined'&&r.body){
    return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  }
  return gunzipSync(new Uint8Array(await r.arrayBuffer()))
}

// Each bucket lists candidate triangles for a 4 m square. The shoulder camera
// therefore only tests nearby walls, even in the densest part of campus.
function collision(v,idx) {
  const edge=64, size=edge*edge, offset=32, cell=1024
  const prefix=new Uint32Array(size+1)
  let list
  for(let pass=0;pass<2;pass++){
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i]*8,b=idx[i+1]*8,c=idx[i+2]*8,kind=v[a+3]&31
      if(kind===4||kind===5||kind===6||kind===7||kind===26)continue
      let x0=v[a],x1=v[b],x2=v[c],z0=v[a+2],z1=v[b+2],z2=v[c+2]
      const xL=Math.floor(Math.min(x0,x1,x2)/cell)+offset, xH=Math.floor(Math.max(x0,x1,x2)/cell)+offset
      const zL=Math.floor(Math.min(z0,z1,z2)/cell)+offset, zH=Math.floor(Math.max(z0,z1,z2)/cell)+offset
      for(let z=zL;z<=zH;z++)for(let x=xL;x<=xH;x++){
        const n=x+z*edge
        if(pass)list[--prefix[n]]=i
        else prefix[n]++
      }
    }
    if(!pass){
      let end=0
      for(let i=0;i<=size;i++)prefix[i]=end+=prefix[i]
      list=new Uint32Array(end)
    }
  }
  return [prefix,list]
}
async function tile(m,signal){
  const response=m.seed?new Response(m.seed):await fetch(m.path,{signal,priority:m.priority})
  const wanted=await body(response)
  await MeshoptDecoder.ready
  const head=new DataView(wanted.buffer,wanted.byteOffset)
  if(head.getUint32(0,true)!==0x314b4c57)throw Error('旧地块格式')
  const count=head.getUint32(4,true),num=head.getUint32(8,true),bv=head.getUint32(12,true)
  const v=new Int16Array(count*8),idx=count>65535?new Uint32Array(num):new Uint16Array(num)
  MeshoptDecoder.decodeVertexBuffer(new Uint8Array(v.buffer),count,16,wanted.subarray(20,20+bv))
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(idx.buffer),num,idx.BYTES_PER_ELEMENT,wanted.subarray(20+bv))
  // Opaque walls and transparent panes share the same vertex buffer.
  // Also record the water extents once so the client only renders a reflection
  // if one of the surfaces is actually in the eye frustum.
  const water=[]
  let glassStart=idx.length
  for(let i=0;i<glassStart;){
    let a=8*idx[i],kind=v[a+3]&31
    if(kind===27){
      glassStart-=3
      for(let k=0;k<3;k++){
        const x=idx[i+k];idx[i+k]=idx[glassStart+k];idx[glassStart+k]=x
      }
      continue
    }
    if(kind===4){
      const h=v[a+1]/256+84
      let plane=water.find(e=>Math.abs(e.h-h)<.025)
      if(!plane){plane={h,x0:128,z0:128,x1:-128,z1:-128};water.push(plane)}
      for(let j=0;j<3;j++){
        let n=8*idx[i+j],x=v[n]/256,z=v[n+2]/256
        plane.x0=Math.min(x,plane.x0);plane.x1=Math.max(x,plane.x1)
        plane.z0=Math.min(z,plane.z0);plane.z1=Math.max(z,plane.z1)
      }
    }
    i+=3
  }
  const span=ranges(v,idx,glassStart,m.id.startsWith('library'))
  const [bucket,list]=collision(v,idx)
  if(signal.aborted)return
  self.postMessage({id:m.id,v,idx,span,bucket,list,glassStart,water,size:Number(response.headers.get('Content-Length'))||wanted.byteLength},[v.buffer,idx.buffer,bucket.buffer,list.buffer,span.buffer])
}
self.onmessage=({data:m})=>{
  if(m.navigation&&m.seed){
    body(new Response(m.seed)).then(bytes=>{
      const data=unpack(bytes)
      self.postMessage({navigation:data,part:m.part},[data.strips.buffer,data.cells.buffer,data.packed.buffer])
    }).catch(e=>self.postMessage({pathError:e.message,part:m.part}))
    return
  }
  if(m.navigation){
    loadSurface(m.navigation,m.part).then(({data,transfers})=>self.postMessage({navigation:data,part:m.part},transfers))
      .catch(err=>self.postMessage({pathError:err.message,part:m.part}))
    return
  }
  if(m.abort){running.get(m.id)?.abort();return}
  const ctrl=new AbortController()
  running.set(m.id,ctrl)
  tile(m,ctrl.signal).catch(err=>{
    if(!ctrl.signal.aborted)self.postMessage({id:m.id,error:err.message})
  }).finally(()=>running.delete(m.id))
}
