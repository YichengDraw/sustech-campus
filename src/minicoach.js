// The short, cream-coloured coach in the 2021 south yard. Local -Z is the cab.
// The passenger door is split in two and sits *ahead* of the rear axle.
import {T,PI,standard,addBox,point,landmarkGroup} from './base.js'
import {solid,rings} from './parts.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const pearl=0xf1eee2,champagne=0xbeb29c,seal=0x242828,trim=0x727573,chrome=0xcacdcc,red=0xa83a28
function round(b,x,y,z,w,h,d,r,c,a=0){
 b.put(new RoundedBoxGeometry(w,h,d,3,r),'white',x,y,z,1,1,1,a,c)
}
function body(b){
 const box=(x,y,z,w,h,d,c,a=0)=>b.box('white',x,y,z,w,h,d,a,c)
 const rod=(p,q,r,c,n=12,top=1)=>b.rod('white',p,q,r,c,n,top)
 round(b,0,.858,.021,2.021,1.032,6.864,.131,pearl)
 round(b,0,1.018,.053,2.033,.649,6.816,.118,champagne)
 round(b,0,2.326,.131,1.991,.387,6.539,.182,pearl)
 round(b,0,2.513,.047,1.496,.122,3.343,.059,pearl)
 round(b,0,2.166,.117,2.017,.05,6.612,.023,pearl)
 round(b,0,.455,.018,2.039,.237,6.897,.095,0xd7d6cd)
 round(b,0,1.654,3.213,2.006,1.319,.456,.138,pearl)
 round(b,0,1.633,3.39,1.775,.856,.132,.063,seal)
 // Raked windshield and A pillars, in front of the driver's console.
 round(b,0,.981,-3.363,1.978,.714,.201,.089,champagne)
 round(b,0,1.313,-3.345,1.949,.145,.157,.064,seal)
 box(0,1.068,-3.469,.927,.232,.017,seal)
 for(let i=0;i<5;i++)box(0,.979+i*.044,-3.481,.936,.009,.012,trim)
 for(let s of [-1,1]){
  rod([.961*s,1.279,-3.402],[.943*s,2.219,-3.079],.057,pearl,12)
  box(s*.949,1.757,-1.894,.123,.882,.159,pearl)
  box(s*.969,1.764,2.94,.102,1.004,.151,pearl)
  box(s*.759,.956,-3.435,.433,.158,.056,0xf2f2e8)
  box(s*.94,1.054,-3.411,.082,.174,.076,0xd58437)
  box(s*.746,.571,-3.411,.341,.079,.084,seal)
  box(s*.822,.535,3.419,.241,.132,.049,red)
  box(s*.884,1.116,3.435,.171,.297,.047,red)
  // Mirror arms, housings, door jambs and the narrow rain lip.
  rod([.967*s,1.432,-3.274],[1.199*s,1.58,-3.601],.016,seal)
  rod([1.199*s,1.58,-3.601],[1.199*s,1.794,-3.558],.018,seal)
  round(b,1.189*s,1.745,-3.546,.188,.325,.099,.045,seal,[0,-s*.21,0])
  box(1.189*s,1.75,-3.489,.163,.281,.01,chrome,[0,-s*.21,0])
  box(.976*s,2.124,-.037,.055,.068,6.054,seal)
  box(.978*s,1.323,.208,.057,.063,5.764,seal)
  box(1.015*s,.713,.012,.011,.038,6.604,pearl)
  box(1.015*s,.674,.012,.013,.016,6.558,trim)
  for(let z of [-2.679,-1.157,1.233,2.921])box(1.018*s,.601,z,.015,.052,.128,0xf29b3a)
  for(let z of [-.729,.232,1.102,1.984,2.948]){
   box(s*.968,1.74,z,.074,.805,.052,seal)
   box(s*.922,1.718,z,.092,.848,.061,0x938e7d)
  }
  // Five seat rows and window sills are visible through both sides.
  for(let z of [-.379,.452,1.289,2.065,2.856]){
   round(b,.626*s,1.447,z,.558,.46,.128,.051,0x444949)
   box(.641*s,1.643,z,.493,.119,.131,0xd3ccc0)
   rod([.448*s,1.634,z],[.448*s,1.71,z],.014,trim)
   rod([.448*s,1.71,z],[.743*s,1.71,z],.014,trim)
   rod([.743*s,1.71,z],[.743*s,1.634,z],.014,trim)
  }
  for(let z of [-2.005,1.917]){
   const disc=(r,c,x,X,n=32)=>rod([s*x,.363,z],[s*X,.363,z],r,c,n)
   disc(.423,seal,1.003,1.022,40)
   rings(b,[1.026*s,.363,z],.404,.02,pearl,[0,PI*.5,0],5,38,PI)
   disc(.348,0x1b1b1c,.858,1.041,42)
   rings(b,[.992*s,.363,z],.313,.048,0x232324,[0,PI*.5,0],7,40)
   disc(.236,chrome,1.036,1.064)
   disc(.161,trim,1.058,1.073)
   disc(.102,chrome,1.061,1.089)
   for(let j=0;j<8;j++){
    let u=.19*Math.cos(PI*j/4),v=.19*Math.sin(PI*j/4)
    rod([s*1.061,.363+u,z+v],[s*1.069,.363+u,z+v],.022,seal,9)
   }
  }
  box(s*1.018,1.179,-1.692,.014,.089,.231,0xb75129)
 }
 // Rear folding door with rubber seals and two inset windows.
 for(let i of [-1,1]){
  let z=-.215+i*.228
  box(1.021,1.22,z,.058,1.773,.446,champagne)
  box(1.056,1.778,z,.021,.637,.303,seal)
  box(1.057,.983,z,.023,.044,.092,seal)
  for(let v of [-.223,.223])box(1.054,1.22,z+v,.016,1.763,.015,seal)
 }
 box(1.043,.351,-.215,.148,.073,1.022,trim)
 box(.993,1.12,-.833,.036,.042,.207,seal)
 for(let z of [-2.676,-1.874])box(-1.03,1.143,z,.037,.075,.227,seal)
 for(let z of [-.156,.4,.925,1.473,2.524]){box(-1.018,.517,z,.008,.272,.009,trim)}
 for(let u of [-.37,.37]){
  rod([u-.181,1.322,-3.437],[u+.058,1.568,-3.353],.012,seal)
  rod([u-.244,1.50,-3.382],[u+.387,1.555,-3.366],.014,seal)
 }
 for(let z of [-3.453,3.468]){
  box(0,.533,z,.438,.14,.027,0xc79326)
  box(0,.569,z,.317,.026,.029,seal)
 }
}
function windows(b){
 b.box('white',0,1.742,-3.244,1.865,.865,.038,[.333,0,0],0x95b9bf)
 for(let s of [-1,1]){
  b.box('white',.98*s,1.74,.551,.011,.779,4.87,0,0x87a5a7)
  const points=[[-3.33,1.324],[-3.057,2.104],[-1.978,2.104],[-1.978,1.324]]
  // The triangular driver's window stops at the sloped A pillar.
  let v=new T.BufferGeometry()
  v.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(([z,y])=>[0,y,z]),3))
  v.setIndex([0,1,2,0,2,3]);v.computeVertexNormals()
  b.put(v,'white',.951*s,0,0,1,1,1,0,0x95b9bf)
 }
}
export function smallCoach(parent,ground,x,y,z,a){
 const root=new T.Group();root.name='慧园南院 · 米白中巴';root.position.set(x,y,z);root.rotation.y=a;parent.add(root)
 const paint=standard('yardPearl',0xffffff,.317,.224,{vertexColors:true,envMapIntensity:.862})
 const glass=standard('yardGlass',0xffffff,.13,.29,{vertexColors:true,envMapIntensity:1.4,side:T.DoubleSide,transparent:true,opacity:.512,depthWrite:false})
 const shell=solid('米白中巴 · 外壳',body,paint),pane=solid('米白中巴 · 茶色玻璃',windows,glass)
 pane.castShadow=false;pane.renderOrder=1
 root.add(shell,pane);landmarkGroup(root,x,z,216)
 ground.contact(x,y,z,3.481,8.426,a)
 ground.contact(x,y+.004,z,2.813,7.793,a)
 addBox(x,y+1.421,z,2.028,2.174,6.771,a,{group:'停放中巴'})
 for(let s of [-2.005,1.917]){
  const [u,v]=point(x,z,a,0,s)
  addBox(u,y+.367,v,2.128,.706,.712,a,{group:'中巴轮组'})
 }
}
