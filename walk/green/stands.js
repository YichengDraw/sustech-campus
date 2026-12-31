import {banyanX,banyanZ,cellSize,plants,stride,habit} from './placements.js'

// A patch contains only tree centres in one 32 m square. It can be rejected
// as a whole outside the viewing cone. Values are expanded just once when
// the host 832 m cell arrives. Updates reuse the typed arrays.
const green=[
 [1.022,.970,.795],[.945,.984,.945],[1.015,1.032,1.024],[1.28,1.04,.674],
 [.927,.963,.836],[1.08,1.06,.845],[1.292,1.114,.727],[1.114,.97,.91],
 [1.174,.95,.841],[1.092,.9,1.1],[1.018,1.032,.874],[1.158,1.044,.819],
 [.99,1.02,1.04],[1.115,1.02,.901],[1.,1.035,.845]
]
export function decode(bytes) {
 const data=new Float32Array(bytes.byteLength/stride*16),patches=[]
 let patch,offset=0
 plants(bytes,(x,y,z,k,sx,sy,a,value,sp)=>{
  const px=Math.floor(x/32)*32+16,pz=Math.floor(z/32)*32+16
  if(!patch||px!==patch.x||pz!==patch.z){
   patch={x:px,z:pz,start:offset,end:offset,data,range:0}
   patches.push(patch)
  }
  const rgb=green[sp],t=value*(.924+.081*Math.sin(27*a))
  data[offset++]=x
  data[offset++]=y
  data[offset++]=z
  data[offset++]=k
  data[offset++]=sy
  data[offset++]=sx
  data[offset++]=sx*Math.cos(a)
  data[offset++]=sx*Math.sin(a)
  data[offset++]=rgb[0]*t
  data[offset++]=rgb[1]*value
  data[offset++]=rgb[2]*(2*value-t)
  data[offset++]=.85+.154*Math.cos(10*a)+.142*Math.min(1.7,sy)
  data[offset++]=habit(k,a)
  offset+=3 // last LOD, outgoing LOD and a short transition timestamp
  patch.end=offset
 })
 return patches
}
export async function woodland(base, invalidate){
 const regions=new Map()
 let disposed=false
 async function acquire(x,z){
  const key=x+'_'+z
  const area={cx:banyanX+x*cellSize,cz:banyanZ+z*cellSize,controller:new AbortController()}
  regions.set(key,area)
  try{
   const r=await fetch(base+'stands/'+key+'.bin',{signal:area.controller.signal})
   if(!r.ok)throw Error('Green stand '+key+': '+r.status)
   const bytes=await r.arrayBuffer()
   if(!disposed&&regions.get(key)===area){
    area.patches=decode(bytes)
    invalidate()
   }
  }catch(error){
   if(error.name==='AbortError')return
   area.unavailable=true
   if(x===0&&z===0)throw error
   console.warn(error)
  }
 }
 const active=[]
 function scan(x,z,dx,dz,cosine,radius){
  active.length=0
  for(let i=-1;i<=2;i++)for(let j=-2;j<=1;j++){
   const key=i+'_'+j,area=regions.get(key)
   const ax=Math.max(0,Math.abs(x-banyanX-i*cellSize)-cellSize*.5)
   const az=Math.max(0,Math.abs(z-banyanZ-j*cellSize)-cellSize*.5)
   const d2=ax*ax+az*az
   if(!area){
    if(d2<(radius+29)**2)acquire(i,j).catch(error=>console.warn(error))
   }else if(d2>(radius+125)**2){
    area.controller.abort()
    regions.delete(key)
   }else if(area.patches){
    for(const p of area.patches){
     const u=p.x-x,v=p.z-z,q=u*u+v*v
     if(q>(radius+24)**2)continue
     const d=Math.sqrt(q)
     if(d>54&&dx*u+dz*v<d*cosine-37)continue
     p.range=q
     active.push(p)
    }
   }
  }
  active.sort((a,b)=>a.range-b.range)
  return active
 }
 await acquire(0,0)
 return {
  scan,regions,
  dispose(){
   disposed=true
   for(const area of regions.values())area.controller.abort()
   regions.clear()
   active.length=0
  }
 }
}
