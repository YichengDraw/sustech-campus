import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {atlas} from './print.js'

// Four cut panels alternate tall/low joints to support the next face.
// Adjacent faces interleave their teeth along the tall corner and the short leg.
const H=1.846,W=1.356,base=5.008
const stations=[[-188.077,-14.424,-2.887],[-183.657,-14.424,-2.987],[-179.237,-14.424,-2.84]]
function face(sign){
 const a=-W/2,b=W/2,y0=.066,lo=.91
 const pts=[[a,y0],[a+.625,y0],[b,lo]]
 function edge(x,y,dir,n){
  const delta=dir*.092
  for(let j=0;j<n;j++){
   const v=y+delta*j
   if(j%2===0){pts.push([x,v],[x+.079*Math.sign(x),v],[x+.079*Math.sign(x),v+delta],[x,v+delta])}
  }
 }
 edge(b,lo+(sign===1?.024:.116),1,sign===1?9:8)
 pts.push([b,H],[a+.497,H],[a,lo])
 edge(a,lo-(sign===1?.095:.005),-1,sign===1?8:9)
 return new T.Shape(pts.map(([x,y])=>new T.Vector2(sign*x,y)))
}
const notes=[
 ['看前言','这是 2025 年 9 月在一丹图书馆开幕的《鄉土》展，展期一个月。','2008 年，福光村整体搬迁。大榕树和碉楼留在了南科大的校园里。'],
 ['读陶瓷图版','沿着弧线观察一块陶片。口沿、器腹和圈足的弯曲方向各不相同。','釉面和胎体的颜色可以不同。观察陶片边缘，能看出两层的厚薄。'],
 ['读村落图版','2025 年重阳节，二十位福光村长者回到旧址，重访大榕树与碉楼。','在今天的智华教学楼西庭，仍可以望见避世楼。']
]
export function cases(k,root){
 const shape=[face(1),face(-1)],sides=[],printed=[],feet=[]
 const map=atlas(),stock=k.mm.fgPaper=new T.MeshStandardMaterial({color:0xe4d8c9,roughness:.93})
 const printedFace=k.mm.fgInk=new T.MeshStandardMaterial({color:0xffffff,roughness:.74,map})
 const soleShape=new T.Shape([[-.178,0],[.178,0],[.094,.136],[-.088,.136]].map(q=>new T.Vector2(...q)))
 stations.forEach(([x,z,a],n)=>{
  const p=[x,z]
  k.shadow(p,base,2.938,2.897,a)
  for(let j=0;j<4;j++){
   const t=a+j*Math.PI/2,c=Math.cos(t),s=Math.sin(t),u=j%2?-1:1
   const at=(dx,dz=0)=>[x+(W/2+dz)*s+dx*c,z+(W/2+dz)*c-dx*s]
   const place=(g,off=0)=>{
    const [X,Z]=at(0,off)
    return g.rotateY(t).translate(X,base,Z)
   }
   const outline=shape[j%2]
   sides.push(place(new T.ExtrudeGeometry(outline,{depth:.014,bevelEnabled:false}),-.007))
   const paper=new T.ShapeGeometry(outline),pos=paper.attributes.position,uv=paper.attributes.uv
   for(let v=0;v<pos.count;v++){
    let px=(pos.getX(v)+.8)/1.6,py=pos.getY(v)/H
    uv.setXY(v,(j+px)/4,1-(n+.992-py*.984)/3)
   }
   printed.push(place(paper,.0082))
   k.solidBox(at(0),base+.932,W,1.792,.051,t)
   const footEdge=u>0?-1:1
   for(let f of [.113,.514]){
    const q=at(footEdge*(W*.5-f))
    let plate=new T.ExtrudeGeometry(soleShape,{depth:.022,bevelEnabled:false})
    feet.push(plate.translate(0,0,-.011).rotateY(t+Math.PI/2).translate(q[0],base,q[1]))
    k.shadow(q,base,.28,.533,t)
   }
   const target=at(.03,0)
   let cta=notes[n],clicks=0
   k.action(target,base+1.207,cta[0],()=>cta[1+(clicks++%2)],1.882)
  }
 })
 function sheet(name,source,material){
  const m=new T.Mesh(mergeGeometries(source),material)
  m.name='鄉土 · '+name
  m.castShadow=material===stock;m.receiveShadow=true;root.add(m)
 }
 // One small matted print on the opaque terracotta bay facing the window
 // aisle. Use the same river illustration as the 3rd plate, without copying
 // any pixels from the original framed work visible in the press photograph.
 const X=-187.3905,z=-12.14
 const spacer=(h,w,d,thick,off,color,mat)=>k.box([X,z-off],base+h,w,d,thick,color,mat)
 spacer(1.522,1.397,2.914,.018,.091,0x89614a,'wood')
 spacer(1.621,1.116,.829,.049,.128,0x382820,'wood')
 spacer(1.621,1.069,.781,.016,.156,0xcdc2a8,'desk')
 const art=new T.PlaneGeometry(.895,.645),uv=art.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,(3+(111+236*uv.getX(i))/736)/4,1-(318+166*(1-uv.getY(i)))/3024)
 printed.push(art.rotateY(Math.PI).translate(X,base+1.621,z-.165))
 spacer(1.067,.259,.115,.008,.108,0xe8e0c8,'read')
 k.sign([X+.116,z-.114],[X-.116,z-.114],base+1.067,.069,'大沙河畔','#362c28','#e8e0c8')
 sheet('白色插接展板',sides,stock)
 sheet('三角支脚',feet,stock)
 sheet('图文',printed,printedFace)
}
