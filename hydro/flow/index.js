import {floodbank} from './bank.js'
import {unzlibSync} from 'fflate'
import {packed} from './current.js'
import ports from './ports.json' with {type:'json'}
import obstacles from './piers.json' with {type:'json'}
import {spillways} from './spill.js'

const WIDTH=1728,HEIGHT=1024
// Each entry is [centre of pixel (0,0) in world metres, grid step, atlas pixels,
// metres to pixels along X and Z]. Long tributaries are transposed.
const maps=[
 null,
 [-1122,-110,1.2,0,0,1728,540],
 [-188,-207,.2,0,544,480,1190],
 [-291,48,.54,1200,544,387,496]
]
function which(k){
 const id=typeof k==='string'?k:k?.k
 if(k?.type==='river'||id==='916169200'||id==='916377055'||id==='916377056')return 1
 if(id?.startsWith?.('955206099:')||id==='921139427')return 2
 if(id==='536044864')return 3
 return 0
}
const clamp=t=>Math.max(0,Math.min(1,t))
function smooth(a,b,x){
 const u=clamp((x-a)/(b-a));return u*u*(3-2*u)
}
function index(j,x,z){
 const q=maps[j]
 return 4*((q[4]+(j===1?z:x))*WIDTH+q[3]+(j===1?x:z))
}
// Local, aerated surface jets are sharper than the solved depth mean. Work in the
// sill's tangent/normal frame; smooth splash zones are broken up in the optical pass.
function jets(pixels){
 function region(j,x,z,radius,fn){
  const [X,Z,d,ox,oy,n,m]=maps[j]
  let xs=Math.max(0,Math.floor((x-X-radius)/d)),xe=Math.min(n,1+Math.ceil((x-X+radius)/d))
  let zs=Math.max(0,Math.floor((z-Z-radius)/d)),ze=Math.min(m,1+Math.ceil((z-Z+radius)/d))
  for(let a=xs;a<xe;a++)for(let b=zs;b<ze;b++)
   fn(index(j,a,b),X+d*a-x,Z+d*b-z)
 }
 function add(i,vx,vz,foam,rapid){
  pixels[i]=Math.min(255,Math.max(1,Math.round(pixels[i]+vx*95)))
  pixels[i+1]=Math.min(255,Math.max(1,Math.round(pixels[i+1]+vz*95)))
  pixels[i+2]=Math.max(pixels[i+2],Math.min(255,Math.round(255*foam)))
  pixels[i+3]=Math.max(pixels[i+3],Math.min(255,Math.round(255*rapid)))
 }
 for(const [x,z,nx,nz,w,h,base,kind]of ports){
  const river=kind===2,stream=river?1:2,span=w*.5
  const reach=river?14:1.82,speed=Math.sqrt(2*9.81*(h-base))
  region(stream,x,z,span+reach+5,(i,dx,dz)=>{
   const u=dx*nz-dz*nx,v=dx*nx+dz*nz
   const d=v-(river?4.032:kind===1?.391:.27)
   if(d<-(river?10:1.51)||d>2.1*reach)return
   const across=Math.abs(u+.071*Math.max(0,d)*Math.sin(u*2.2+d*.33))
   const width=span+.12*Math.max(0,d)
   const gate=1-smooth(width*.83,width+(river?.51:.153),across)
   if(gate<.0001)return
   const down=Math.max(0,d),pulse=.829+.099*Math.cos(u*3.9)+.072*Math.sin(u*1.324+d*.852)
   const bore=gate*pulse*Math.exp(-down*3.67/reach)*smooth(river?-1.48:-.211,0,d)
   const wash=gate*(river?.20:.31)*smooth(river?-5.85:-1.1,0,v)*(1-smooth(0,river?.74:.168,v))
   const rapid=Math.max(wash,bore*1.29),f=.92*bore+.188*wash
   const speedup=Math.min(.821,speed*.187)*bore+.52*wash
   add(i,nx*speedup,nz*speedup,f,rapid)
  })
 }
 // Use the *built* pier positions so low-level eddies line up with the wet edge.
 for(const c of obstacles){
  const [x,,z]=c.center,r=c.cylinder[1]*1.34
  const i=index(1,Math.round((x+1122)/1.2),Math.round((z+110)/1.2))
  let dx=pixels[i]-128,dz=pixels[i+1]-128
  if(Math.hypot(dx,dz)<3){
   const j=index(1,Math.round((x+1122)/1.2)+2,Math.round((z+110)/1.2))
   dx=pixels[j]-128;dz=pixels[j+1]-128
  }
  const m=Math.hypot(dx,dz);if(m<3)continue
  const nx=dx/m,nz=dz/m
  region(1,x,z,13.5,(j,a,b)=>{
   const s=nx*a+nz*b,t=nz*a-nx*b,dist=Math.hypot(a,b),wake=Math.max(0,s)
   const slip=.45*r*r/Math.max(r*r,dist*dist),scour=Math.exp(-((dist-r)**2)/.67)
   const wakeR=r+.187*wake
   const lee=Math.exp(-Math.abs(t-.255*Math.sin(s*1.68))/wakeR-wake*.267)*smooth(-.43,.71,s)
   const drag=-.31*lee+.083*slip*(t*t-s*s)/Math.max(.07,dist*dist)
   const cross=.155*lee*Math.sin(s*1.59)-.28*slip*s*t/Math.max(.07,dist*dist)
   add(j,nx*drag+nz*cross,nz*drag-nx*cross,.22*scour+.138*lee,.613*scour+.485*lee)
  })
 }
}
// Keep the same interpolation, flow scale and phase in the CPU and shader paths.
const glsl=`
uniform highp sampler2D hfTransport;
uniform vec4 hfFrame;
uniform vec4 hfPixel;
uniform float hfRelease;
vec4 hydroCurrent(vec2 x,float y,float t){
 if(hfFrame.z==0.)return vec4(0.);
 vec2 g=(x-hfFrame.xy)*hfFrame.z;
 if(any(lessThan(g,vec2(0.)))||any(greaterThanEqual(g,hfPixel.zw)))return vec4(0.);
 if(hfFrame.w>.5)g=g.yx;
 vec4 q=texture2D(hfTransport,(hfPixel.xy+g+.5)/vec2(1728.,1024.));
 float phase=.5+.5*sin(.847*t+dot(x,vec2(.781,.481)));
 float a=hfRelease;
 float strength=1.+a*.47;
 float extra=q.a*(phase-.5);
 return vec4((q.xy*255.-128.)*(strength*(1.+.19*extra)/95.),
  min(1.,q.b*(1.+.712*a+.214*extra)),min(1.,q.a*(1.+.37*a)));
}`
export function makeFlow({THREE:T,D,U,scene,climate,camera}){
 const src=atob(packed),bytes=new Uint8Array(src.length)
 for(let i=0;i<src.length;i++)bytes[i]=src.charCodeAt(i)
 const pixels=unzlibSync(bytes)
 jets(pixels)
 const tex=new T.DataTexture(pixels,WIDTH,HEIGHT,T.RGBAFormat,T.UnsignedByteType)
 tex.generateMipmaps=false;tex.magFilter=tex.minFilter=T.LinearFilter
 tex.name='大沙河 · 深度平均流速与溢流带';tex.needsUpdate=true
 const release={value:0}
 const sets=maps.map((m,j)=>{
  const [x,z,step,u,v]=m||[0,0,0,0,0]
  return {hfTransport:{value:tex},hfFrame:{value:new T.Vector4(x,z,step?1/step:0,j>1?1:0)},hfPixel:{value:new T.Vector4(u,v,m?m[5]-1:0,m?m[6]-1:0)},hfRelease:release}
 })
 function sample(x,z,k,t=U.time.value){
  const j=which(k)
  if(!j)return {vx:0,vz:0,foam:0,rapid:0}
  const [X,Z,d,ox,oy,n,m]=maps[j]
  const u=(x-X)/d,v=(z-Z)/d
  if(u<0||u>=n-1||v<0||v>=m-1)return {vx:0,vz:0,foam:0,rapid:0}
  const i=u|0,r=v|0,h=index(j,i,r),di=j===1?4:WIDTH*4,dr=j===1?WIDTH*4:4,f=u-i,g=v-r
  const channel=b=>(1-g)*((1-f)*pixels[b]+f*pixels[b+di])+g*((1-f)*pixels[b+dr]+f*pixels[b+dr+di])
  const foam=channel(h+2)/255,rapid=channel(h+3)/255
  const a=release.value,extra=rapid*.5*Math.sin(.847*t+.781*x+.481*z)
  const q=(1+.47*a)*(1+.19*extra)/95
  return {vx:(channel(h)-128)*q,vz:(channel(h+1)-128)*q,foam:clamp(foam*(1+.712*a+.214*extra)),rapid:clamp(rapid*(1+.37*a))}
 }
 let spill=null,bank=null
 let runoff=0
 function route(rain,dt,inlet,outlet){
  const u=Math.expm1(-dt/inlet),v=Math.expm1(-dt/outlet)
  release.value+=(release.value-rain)*v+(runoff-rain)*(u-v)*inlet/(inlet-outlet)
  runoff+=(runoff-rain)*u
 }
 function update(dt,t){
  // Two linear storage reservoirs. Integrate the cascade in closed form, so a
  // long step and several short steps give the same response to steady rain.
  const rain=clamp(U.rainRate?U.rainRate.value/66:climate?.rain??U.wet?.value??0)
  const delta=Math.max(0,dt)
  const inlet=rain>runoff?5.8:14
  const difference=release.value-runoff
  const rising=difference===0?rain>runoff:difference<0
  const outlet=rising?8.2:32
  if(difference*(runoff-rain)<0){
   const k=inlet/(inlet-outlet)
   const crossing=Math.log1p(difference/((1-k)*(runoff-rain)))/(1/outlet-1/inlet)
   if(crossing>0&&crossing<delta){
    route(rain,crossing,inlet,outlet)
    route(rain,delta-crossing,inlet,rising?32:8.2)
   }else route(rain,delta,inlet,outlet)
  }else route(rain,delta,inlet,outlet)
  if(!spill&&scene?.getObjectByName)spill=spillways(T,scene,D,U,release,ports,camera)
  if(!bank&&scene?.getObjectByName)bank=floodbank(T,scene,camera,climate,U,D,release)
  bank?.()
  spill?.(dt,t)
 }
 return {bind:k=>sets[which(k)],sample,glsl,update}
}
