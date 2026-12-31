// Reuse the five original potted plants at the Yidan study tables.
// The small leaf blades and pot rims disappear during the street mesh
// reduction. Keep these together in a single draw call by the reading room.
const locations=[[-192.60,-19.94],[-184.169,-23.965],[-182.75,-18.922],
 [-199.25,-14.161],[-176.44,-39.48]]
const base=23.458, height=1.48, tau=2*Math.PI
const {sin,cos,PI}=Math

function roomPlants(T){
 const pos=[],rgb=[],idx=[]
 const footprint=[],wash=[],rings=[]
 const point=(x,y,z,tint,v)=>{
  pos.push(x,base+y,z)
  rgb.push(v*tint.r,v*tint.g,v*tint.b)
 }
 for(const [x,z] of locations){
  // Project a small, soft ambient shadow onto the library carpet.
  const softness=[[.014,.39],[.189,.395],[.217,.28],[.276,.115],[.388,.028],[.49,0]]
  for(let i=0;i<softness.length;i++){
   const [r,alpha]=softness[i]
   for(let j=0;j<=18;j++){
    const k=footprint.length/3,a=tau*j/18
    footprint.push(x+r*sin(a),base+.018,z+r*cos(a))
    wash.push(.014,.013,.009,alpha)
    if(i&&j)rings.push(k-20,k-1,k,k-20,k,k-19)
   }
  }
  let seed=(x*534346+z*937713)|0
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const pot=new T.Color(0xe0d7c7),loam=new T.Color(0x534434),shade=new T.Color(0x635948)
  const profile=[
   [.014,.206,.29,shade],[.021,.208,.42,shade],[.026,.198,.42,pot],
   [.448,.217,.58,pot],[.450,.221,.69,pot],[.468,.221,.58,pot],
   [.472,.211,.79,pot],[.463,.205,.46,pot],[.456,.205,.51,loam],[.471,0,.41,loam]
  ]
  const sides=18
  for(let i=0;i<profile.length;i++){
   const [h,r,v,paint]=profile[i]
   for(let j=0;j<=sides;j++){
    const t=tau*j/sides,k=pos.length/3
    point(x+r*sin(t),h,z+r*cos(t),paint,v*(.70+.277*cos(t-.7)))
    if(i&&j)idx.push(k-sides-2,k-1,k,k-sides-2,k,k-sides-1)
   }
  }
  const blade=new T.Vector3(),rot=new T.Euler()
  for(let j=0;j<29;j++){
   const a=j*2.391,q=j/29,k=.67+.57*random()
   const size=height*(.071+.282*(1-q*.48))*k
   rot.set(.469-.871*q+.32*(random()-.5),a,.21*(random()-.5),'YXZ')
   const tone=new T.Color(j%3?0x426636:0x7d9143)
   const light=(.669+random()*.69)*(.51+.31*q)
   const root=height*(.41+.391*q)
   for(let r=0;r<=5;r++){
    const t=r*.2,w=Math.pow(Math.max(0,sin(PI*t)),.834)*.47+.004
    for(let d=-1;d<=1;d++){
     const i=pos.length/3
     const curve=.274*sin(t*PI*.88)+t*.337-.145*t*t
     blade.set(d*w*.466,curve-(d===0?0:.096*w),t).multiplyScalar(size).applyEuler(rot)
     point(x+blade.x,root+blade.y,z+blade.z,tone,light*(.62+.48*t+(d===0?.214:-.083*d)))
     if(d>-1&&r)idx.push(i-4,i-1,i,i-4,i,i-3)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(idx)
 g.computeBoundingSphere()
 const m=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
 const mesh=new T.Mesh(g,m)
 mesh.name='一丹一层 · 盆栽'
 const contact=new T.BufferGeometry()
 contact.setAttribute('position',new T.Float32BufferAttribute(footprint,3))
 contact.setAttribute('color',new T.Float32BufferAttribute(wash,4))
 contact.setIndex(rings)
 const washMat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false})
 washMat.forceSinglePass=true
 const shadow=new T.Mesh(contact,washMat)
 shadow.name='一丹一层 · 盆边影'
 mesh.add(shadow)
 return mesh
}
export function nearReadingRoom(T,root){
 let mesh=null
 return (x,z)=>{
  const d2=(x+189)**2+(z+23)**2
  if(d2<40*40&&!mesh){
   mesh=roomPlants(T)
   root.add(mesh)
  }else if(d2>72*72&&mesh){
   root.remove(mesh)
   mesh.traverse(o=>{o.geometry.dispose();o.material.dispose()})
   mesh=null
  }
  return mesh?(mesh.geometry.index.count+mesh.children[0].geometry.index.count)/3:0
 }
}
