import {DataTexture,RGBAFormat,UnsignedByteType,TextureLoader,SRGBColorSpace} from 'three'
import {tagged} from './version.mjs'
import sizes from '../docs/walk/world/sizes.json'
export const $=id=>document.getElementById(id)
export const base=new URL('./walk/',document.baseURI)
export const path=p=>new URL(p,base).href
export const variant=(name,quality=2)=>(sizes[name]&(1<<quality))?name.slice(0,-5)+'-q'+quality+'.webp':name
const opening=fetch(path(tagged('banyan.pack')),{priority:'high'}).then(async r=>{
  if(!r.ok)return null
  const data=await r.arrayBuffer(),bytes=new Uint8Array(data),end=bytes.indexOf(10)
  const entries=JSON.parse(new TextDecoder().decode(bytes.subarray(0,end)))
  const slices=new Map()
  let p=end+1
  for(const [key,n] of entries){slices.set(key,[p,p+n]);p+=n}
  if(p!==data.byteLength)return null
  return key=>{const span=slices.get(key);return span&&data.slice(...span)}
}).catch(()=>null)
export async function prime(key){
  return (await opening)?.(key)
}
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
export const ease=(a,b,r,dt)=>a+(b-a)*(1-Math.exp(-r*dt))
export const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const face=(p,t)=>Math.atan2(p.x-t.x,p.z-t.z)
export const dist=(p,q)=>Math.hypot(q.x-p.x,q.z-p.z)
export function pixel(v) {
  const t=new DataTexture(new Uint8Array([v,v,v,255]),1,1,RGBAFormat,UnsignedByteType)
  t.needsUpdate=true
  return t
}
const loader=new TextureLoader()
export async function paint(src,srgb=false) {
  const t=await loader.loadAsync(path(src))
  t.flipY=false
  if(srgb)t.colorSpace=SRGBColorSpace
  return t
}
export async function inflated(name) {
  const chunk=await prime(name)
  const res=chunk?new Response(chunk):await fetch(path(tagged(name)))
  if(!res.ok)throw Error('校区数据未送达 '+res.status)
  if(typeof DecompressionStream!=='undefined'&&res.body){
    return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  }
  const {gunzipSync}=await import('fflate')
  return gunzipSync(new Uint8Array(await res.arrayBuffer())).buffer
}
export async function json(name){
  if((await opening)?.(name))return JSON.parse(new TextDecoder().decode(await inflated(name)))
  const res=await fetch(path(tagged(name)))
  if(!res.ok)throw Error('缺少地图 '+res.status)
  return res.json()
}
export function canSaveData(){
  return !!navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'')
}
export async function getPlan(){
  return JSON.parse(new TextDecoder().decode(await inflated('world/plan.bin')))
}
export function inside(x,z,ring){
  let on=false
  for(let i=0,j=ring.length-2;i<ring.length;j=i,i+=2){
    const a=ring[i+1]/4,b=ring[j+1]/4
    if((a>z)!==(b>z)&&x<(ring[j]-ring[i])*(z-a)/(b-a)/4+ring[i]/4)on=!on
  }
  return on
}
export function distanceLabel(d){
  return d<1e3?Math.max(1,Math.round(d))+' 米':(d/1e3).toFixed(1)+' 公里'
}
