import {D,H,PI,point,addBox,rng,col,T,standard} from '../../src/base.js'
import {Batch,place} from '../../src/geom.js'
import {stripe} from '../../src/streets.js'
import {printQuad} from './markings.js'
import {board} from './edges.js'
import {reader} from '../kit.js'
import {shadow,shadePlinth} from './detail.js'

// Thin pavers follow the existing walkable triangles. The extra lip height
// tapers to the pavement over the first and last row.
export function ramp(c,u,v,w,l,tactile=false){
 const {a,G,b,tiles}=c
 const nx=Math.ceil(w/.474),nz=Math.ceil(l/.49),r=rng(265)
 let du=w/nx,dv=l/nz
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  let x=u-w/2+i*du,z=v-l/2+j*dv
  const at=(i,j)=>G(x+i*du,z+j*dv,.042+.018*Math.min(1,(l/2-Math.abs(z+j*dv-v))/.81))
  const base=i===0||i===nx-1?0x979a98:0xc2c3bf
  tiles.quad(at(.009,.009),at(.009,.991),at(.991,.991),at(.991,.009),col(base).multiplyScalar(.92+.15*r()),dv/2.36,du/2.36,z/2.36,x/2.36)
 }
 if(tactile&&u>0){
  // Keep the inherited yellow guidance strip continuous through the resurfaced apron.
  const centre=z=>4.582+(z<0?-.045:.089)*z
  for(let j=0;j<nz;j++){
   const z=v-l/2+j*dv
   let f=(x,z)=>G(centre(z)+x,z,.066)
   c.paint.quad(f(-.113,z),f(-.113,z+dv),f(.113,z+dv),f(.113,z),0xe0b762)
  }
 }
 for(let k of [-1,1]){
  if(tactile&&k*u<0)continue
  let x=u+k*(w/2-.076)
  for(let j=0;j<nz;j++){
   let z=v-l/2+j*dv
   b.beam('white',G(x,z,.044),G(x,z+dv-.003,.044),.071,.145,0xaeaaa0,false)
  }
 }
}
export function island(c,u,v,w,l){
 const {a,G,b}=c,g=G(u,v,.008)
 shadePlinth(c,u,v,w,l)
 b.box('white',...g,w,.198,l,a,0xb5aea0)
 b.box('white',...G(u,v,-.074),w-.009,.24,l-.016,a,0x787468)
 for(let s of [-1,1]){
  const z=v+s*(l/2+.004)
  b.box('white',g[0]+Math.sin(a)*(z-v),g[1]-.004,g[2]+Math.cos(a)*(z-v),w,.189,.016,a,0xd8ae4f)
  for(let i=0;i<3;i++)b.box('white',...G(u+(i-1)*w*.329,z+s*.009,.037),w*.115,.118,.024,a,0x373533,false,false)
 }
}
export function tap(c,u,v,w=1.59,swings=false){
 const {a,b,G}=c
 const pair=swings?flaps(c,u,v,w):null
 const scanner=pair?{
  label:()=>pair[0].open?'合上人行闸':'刷卡开启人行闸',
  action(p){
   const open=pair[0].open
   p.world.toggle(pair[0])
   return open?'人行闸正在合上':'人行闸正在打开'
  }
 }:{}
 for(let s of [-1,1]){
  let x=u+s*w/2,begin=D.colliders.length
  shadow(c,x,v,.683,1.514,.056)
  if(s===1)reader(b,G(x,v+.284,.059),a,scanner)
  else reader(b,G(x,v-.284,.059),a+PI,scanner)
  b.box('aluminium',...G(x,v,.488),.185,.917,1.082,a,0xc5cfcb,true)
  b.box('darkMetal',...G(x,v,.965),.194,.064,1.045,a,0xb4bfc2,false,false)
  b.box('steel',...G(x,v,.105),.239,.113,1.146,a)
  b.box('glass2',...G(x-s*.108,v,.574),.014,.656,.694,a,0x81adab,false,false)
  // At narrow readers the 64 cm grid only has one useful sample across.
  let pad=c.n===5&&s*u<0?.42:c.n===6&&u<0?.37:0
  if(pad)for(let i=begin;i<D.colliders.length;i++)D.colliders[i].clearance=pad
 }
}
export function wayfinding(c,u,v){
 const {a,b,G}=c
 b.box('darkMetal',...G(u,v,1.91),.109,3.98,.147,a,0xffffff,true)
 b.box('white',...G(u,v,.91),.214,1.826,.215,a,0xc57849)
 b.box('darkMetal',...G(u-1.078,v,3.281),2.119,1.049,.089,a)
 board(c,'direction',u-1.078,v+.049,3.286,2.082,1.023,0,false)
 D.sensors.push({pos:G(u,v,1.37),label:'查看路牌',action:()=> '沿大学路向北到工学院，沿卓越路向东到南科大中心。'})
}
export function laneArrow(c,u,v,dir){
 const {G,paint}=c
 // dir=1 points out towards the public street.
 const f=(x,z)=>G(u+x*dir,v+z*dir,.029)
 paint.quad(f(-.122,-1.41),f(-.122,.236),f(.122,.236),f(.122,-1.41),0xe3e1d8)
 paint.tri(f(-.429,.216),f(0,1.319),f(.429,.216),0xe3e1d8)
}
export function crossing(c,x,z,a,w){
 const {paint,ink,b}=c
 const f=(u,v,h=.033)=>{let [X,Z]=point(x,z,a,u,v);return [X,H(X,Z)+h,Z]}
 const n=Math.round((w-.631)/.785),pitch=(w-.631)/n
 for(let i=0;i<n;i++){
  let [X,,Z]=f(0,(.5+i)*pitch-(w-.631)*.5)
  stripe(paint,X,Z,a,2.471,pitch*.56,0xdcdcd5,.031)
 }
 for(let s of [-1,1]){
  const p=(u,v)=>f(u*s,(w*.5+.049+v)*s,.04)
  printQuad(ink,'look',p(-1.24,.135),p(1.24,.135),p(1.24,-.135),p(-1.24,-.135))
 }
}
// Small road drainage grate with twin end bolts.
export function grate(c,u,v,da=0){
 const {G,b,a}=c
 b.box('steel',...G(u,v,.016),.275,.029,.747,a+da,0x8b897e,false,false)
 for(let i=-6;i<=6;i++){
  let t=point(u,v,da,0,.05*i)
  b.box('ink',...G(...t,.031),.191,.012,.024,a+da,0x989c97,false,false)
 }
 for(let i of [-1,1]){
  let t=point(u,v,da,0,.343*i)
  b.disk('aluminium',...G(...t,.036),.012,.009,a,0xdecfa9,6,false)
 }
}
export function easel(c,u,v,key){
 const {G,b,a}=c
 board(c,key,u,v,.473,.53,.631)
 board(c,key,u,v-.025,.473,.53,.631,PI,false)
 shadow(c,u,v-.14,.835,.689)
 for(let s of [-1,1]){
  b.rod('darkMetal',G(u+s*.272,v,.019),G(u+s*.272,v,.821),.015)
  b.rod('darkMetal',G(u+s*.272,v-.368,.019),G(u+s*.272,v,.813),.015)
  b.rod('steel',G(u+s*.272,v-.251,.217),G(u+s*.272,v,.217),.01)
 }
 addBox(...G(u,v-.114,.414),.564,.81,.296,a)
}

// The blue awning at gate six covers a second, narrower pedestrian entrance.
// Both tempered-glass leaves share the campus door controller and colliders.
function flaps(c,u,v,w){
 const {b,G,a}=c
 const frame=place(new T.Group(),a,...G(u,v,.058))
 frame.name=(c.name||('一二三四五六七八'[c.n-1]+'号门'))+' · 人行摆闸'
 b.group.add(frame)
 const wings=[],offset=w/2-.137,L=offset-.021
 const tint=standard('西门 · 摆闸玻璃',0x679991,.192,.276,{transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 for(const s of [-1,1]){
  const pivot=new T.Group()
  frame.add(pivot);pivot.position.set(s*offset,0,0)
  const wing=new Batch('人行闸 · 玻璃翼',pivot)
  const center=-s*L*.5
  wing.disk('steel',0,.551,0,.034,.778,0,0xeff5ed,10)
  wing.box(tint,center,.55,0,L,.637,.021,0,0xffffff,false,false)
  wing.box('aluminium',center,.876,0,L,.024,.036)
  wing.box('steel',center,.239,0,L,.022,.034)
  wing.box('darkMetal',-s*L,.551,0,.022,.662,.033)
  wing.box('white',center,.676,0,L,.082,.026,0x227469,false,false)
  wing.box('white',center,.609,0,L,.019,.026,0xf9fbef,false,false)
  wing.flush()
  const leaf={pivot,angle:-s*1.529,offset:[center,.551,0],size:[L,.682,.044],label:'人行闸'}
  D.doors.push(leaf);wings.push(leaf)
 }
 wings[0].mate=wings[1];wings[1].mate=wings[0]
 return wings
}
