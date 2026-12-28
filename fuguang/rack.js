import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const stations=[-188.872,-182.817,-178.609],z=-17.182,Y=5.008
const hues=['#bbb022','#db5916','#20739b','#1d9883','#54ae48','#dfb039','#963879','#256599','#db794d','#5bb388','#8b54aa','#cd9844']
const captions=['粤深鄂赣','闽浙苏皖','豫鲁川陕']
function script(){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=768
 const g=canvas.getContext('2d')
 g.textAlign='center';g.textBaseline='middle'
 for(let i=0;i<12;i++){
  g.fillStyle=i%4===1?'#f46c22':'#f9f5de'
  g.font='900 205px "Noto Sans CJK SC","PingFang SC",sans-serif'
  g.fillText(captions[Math.floor(i/4)][i%4],128+i%4*256,122+Math.floor(i/4)*256,232)
 }
 const t=new T.CanvasTexture(canvas);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace
 return new T.MeshStandardMaterial({map:t,side:T.DoubleSide,alphaTest:.4,roughness:.4,emissive:0x332315})
}
// A clear film has a fixed centre roll and tiny creases directed into its
// eyelets. The lower hem sits below the film, with clearance for a small swing.
function sheet(i,mat,print){
 const piece=new T.Group(),w=.544,h=1.39
 const geo=new T.PlaneGeometry(w,h,29,61),pos=geo.attributes.position
 let tint=new T.Color(hues[i])
 for(let j=0;j<pos.count;j++){
  let x=pos.getX(j),v=.5-pos.getY(j)/h,u=x/w
  let ripple=.0025*Math.sin(41*u+7*v+5*i)*Math.sin(v*8)
  const d=Math.hypot(.43-Math.abs(u),1.9*v)
  const fold=.007*Math.sin(52*d+i)*Math.exp(-d*3.24)+.003*Math.cos(70*u+4*i+24*v)
  pos.setXYZ(j,x+.002*Math.sin(13*v+i)*Math.abs(u),-h*v-.023*(.25-u*u)*Math.exp(-4*v),ripple+fold+.0019*Math.sin(190*v+15*u+6*Math.sin(22*u+12*v))*(.3+Math.exp(-v*4.2)))
 }
 geo.computeVertexNormals()
 const colors=new Float32Array(pos.count*3)
 for(let j=0;j<pos.count;j++)tint.toArray(colors,j*3)
 geo.setAttribute('color',new T.BufferAttribute(colors,3))
 const m=new T.Mesh(geo,mat)
 m.renderOrder=4;piece.add(m)
 const type=new T.PlaneGeometry(.455,.455),uv=type.attributes.uv
 for(let j=0;j<uv.count;j++){
  uv.setXY(j,(i%4+uv.getX(j))/4,1-(Math.floor(i/4)+1-uv.getY(j))/3)
 }
 const letter=new T.Mesh(type,print)
 letter.position.set(0,-.814,.011);letter.renderOrder=5;piece.add(letter)
 const rods=[]
 for(let s of [-1,1])for(let t of [-1,1]){
  const ring=new T.TorusGeometry(.009,.0031,5,10)
  rods.push(ring.rotateX(t===1?0:Math.PI).translate(s*.246,t===1?-.016:-h+.017,.003))
 }
 rods.push(new T.BoxGeometry(w+.009,.008,.009).translate(0,-h+.002,0))
 piece.add(new T.Mesh(mergeGeometries(rods),mat.hardware))
 return piece
}
export function banners(k,root){
 const paint=script(),hardware=k.mm.steel
 const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.622,
  roughness:.146,metalness:.347,envMapIntensity:1.62,depthWrite:false,forceSinglePass:true})
 // The reflective film catches the narrow linear lights on the ceiling,
 // projected via the local normals of the folds onto the second floor grid.
 mat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 incident=-normalize(vViewPosition);
   vec3 reflection=inverseTransformDirection(reflect(incident,normal),viewMatrix);
   vec3 fromWorld=cameraPosition+inverseTransformDirection(incident,viewMatrix)*length(vViewPosition);
   float travel=(32.648-fromWorld.y)/max(.01,reflection.y);
   vec2 hit=fromWorld.xz+reflection.xz*travel;
   vec2 phase=abs(fract((hit+vec2(217.84,75.26))/vec2(2.52,2.28)+vec2(0.,.5))-.5);
   float glow=1.-smoothstep(.012,.052,phase.y);
   glow*=1.-smoothstep(.36,.423,phase.x);
   glow*=smoothstep(.127,.437,reflection.y)*(1.-smoothstep(-14.,-12.15,hit.y));
   outgoingLight+=glow*vec3(.81,.8,.656);
   #include <opaque_fragment>
  `)
 }
 mat.hardware=hardware
 let sheets=[],motion=[],time=0
 for(let n=0;n<3;n++){
  const x=stations[n],zig=.3625,pitch=.654,top=Y+2.111
  let a
  // The leading run turns back towards the computer room. The yellow
  // sheet faces the doors and the blue one is visible just to its left.
  const positions=n===0?[[-189.986,-16.688],[-189.748,-17.633],[-188.78,-17.488],[-188.542,-18.433],[-187.574,-18.288]]:Array.from({length:5},(_,i)=>[x+(i-2)*pitch,z+(i%2?zig:-zig)])
  for(let j=0;j<5;j++){
   const p=positions[j]
   k.box(p,Y+1.067,.031,2.062,.031,0x252423,'alum')
   k.box(p,Y+.041,.053,.047,.052,0x737371,'steel')
   k.box(p,Y+.017,.034,.037,.058,0x201f1c,'rubber',.78)
   k.shadow(p,Y,.219,.203)
   k.shadow(p,Y,.472,.413)
   if(!j){a=p;continue}
   const dx=p[0]-a[0],dz=p[1]-a[1],theta=-Math.atan2(dz,dx)+(n===0&&j%2===1?Math.PI:0)
   const P=(u,v=0)=>[(p[0]+a[0])/2+u*Math.cos(theta)+v*Math.sin(theta),(p[1]+a[1])/2-u*Math.sin(theta)+v*Math.cos(theta)]
   for(let h of [.077,2.078])k.box(P(0),Y+h,.998,.031,.031,0x212021,'alum',theta)
   k.solidBox(P(0),Y+1.069,.99,2.089,.041,theta)
   for(let s of [-1,1]){
    const t=P(s*.337),b=P(s*.246)
    k.rod([t[0],top-.056,t[1]],[b[0],top-.31,b[1]],.0017,0xaea9a1,'steel')
    k.cyl(t,top-.061,.006,.031,0x5e5954,'steel')
   }
   const q=sheet(4*n+j-1,mat,paint),[u,v]=P(0)
   q.name='透明挂片 · '+captions[n][j-1]
   q.position.set(u,top-.295,v)
   q.rotation.order='YXZ';q.rotation.y=theta
   root.add(q);sheets.push(q);motion.push({r:0,v:0})
   a=p
  }
  for(const dx of [-.747,.747])k.action(n===0?[x+dx-.197,z-(dx<0?-.181:.758)]:[x+dx,z+.18],Y+1.27,'轻拨彩色挂片',()=>{
   for(let j=0;j<4;j++)motion[n*4+j].v+=(.883-.083*j)*(j%2?1:-1)
   return ['粤，广东。每片彩膜上都印着一个地名的简称。','各地的陶瓷器标本，也记录着来到深圳的人对故乡的记忆。','展览取材于南科大社会科学中心的考古陶瓷标本数据库。'][n]
  },2.024)
 }
 k.updaters.push((dt,t,camera)=>{
  if(!root.visible)return
  const step=Math.max(0,Math.min(dt,.046))
  time+=step
  sheets.forEach((s,j)=>{
   const m=motion[j]
   m.v-=step*(13.7*m.r+2.166*m.v)
   m.r=T.MathUtils.clamp(m.r+step*m.v,-.164,.164)
   s.rotation.x=m.r+.0051*Math.cos(.84*time+j)
  })
 })
}
