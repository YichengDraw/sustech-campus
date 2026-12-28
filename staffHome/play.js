import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// All four blocks share one atlas. A quarter turn reveals either a letter,
// a number or its corresponding dot pattern. The round toy has stitched panels.
function blocks(){
 const c=document.createElement('canvas');c.width=768;c.height=1024
 const ctx=c.getContext('2d'),palette=['#d86247','#f5bc45','#438cac','#629581']
 let s=0x20526
 const random=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){
  ctx.save();ctx.translate(256*i,256*j)
  const col=palette[j]
  ctx.fillStyle=col;ctx.fillRect(0,0,256,256)
  function rim(t,r,fill){
   ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(t,t,256-2*t,256-2*t,r);ctx.fill()
  }
  rim(19,28,'#fff2ce');rim(24,24,col)
  ctx.shadowColor='#5d432d99';ctx.shadowOffsetY=3;ctx.shadowBlur=4
  ctx.fillStyle='#fff3db'
  if(!i||i===1){
   ctx.font='bold 150px "Arial", "Noto Sans",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
   ctx.fillText(i?'ABCD'[j]:String(j+1),128,137)
  }else{
   for(let k=0;k<=j;k++){
    const x=(j===0||j===2&&k===2)?128:128+((k%2)*2-1)*39
    const y=(j===0||j===2&&k===2)?128:j===3?128+((k>1)*2-1)*39:x
    ctx.beginPath();ctx.arc(x,y,j===2?20:26,0,2*Math.PI);ctx.fill()
   }
  }
  ctx.shadowColor='transparent'
  for(let n=0;n<480;n++){
   const y=random()*256,x=random()*256,d=random()*28
   ctx.fillStyle=n%2?'#fffbc716':'#7643220e';ctx.fillRect(x,y,Math.min(256-x,d),1)
  }
  ctx.restore()
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 return tex
}
function ball(){
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const ctx=c.getContext('2d')
 for(let j=0;j<8;j++){
  ctx.fillStyle=['#dfa258','#ffd080','#e78552','#569596'][j%4]
  ctx.fillRect(j*128,0,128,512)
  ctx.fillStyle='#f7ebc9';ctx.fillRect(j*128,0,4,512)
  ctx.fillStyle='#735440';ctx.fillRect(j*128+1,0,2,512)
 }
 ctx.fillStyle='#fff3d5';ctx.fillRect(0,250,1024,12)
 ctx.fillStyle='#945337';ctx.fillRect(0,254,1024,3)
 ctx.fillStyle='#5a352830'
 for(let j=0;j<512;j+=6)for(let i=0;i<1024;i+=6)ctx.fillRect(i+j%4,j,2,2)
 for(let y of [0,473]){
  ctx.fillStyle='#fff4d9';ctx.fillRect(0,y,1024,39)
  ctx.fillStyle='#73998a';ctx.fillRect(0,y?y+5:y,1024,34)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.wrapS=T.RepeatWrapping
 return tex
}
export function playMesh(bank,size,color,index){
 const geom=size?new RoundedBoxGeometry(size,size,size,3,.019):new T.SphereGeometry(.154,48,28)
 if(typeof document==='undefined')return new T.Mesh(geom,new T.MeshStandardMaterial({color}))
 if(!size){
  const tex=ball()
  return new T.Mesh(geom,new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.24,roughness:.68}))
 }
 const t=bank.play??=blocks(),uv=geom.attributes.uv
 for(let j=0;j<uv.count;j++){
  const side=Math.floor(j*6/uv.count),k=[0,0,2,2,1,1][side]
  uv.setXY(j,(k+.013+.974*uv.getX(j))/3,1-(index+.987-.974*uv.getY(j))/4)
 }
 return new T.Mesh(geom,new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.11,roughness:.46}))
}

// Small flag court visible in the architectural rendering. Grid coordinates
// describe the front, with the hoist on the left and stars mirrored on the back.
export function flagCourt(k,g){
 const p=g.sub(12.889,5.226,.213),h=9.851
 p.box(0,0,.19,3.299,1.715,.17,0xe2d9c7,'stone',true)
 p.box(0,0,.349,2.963,1.417,.153,0xe3dccc,'roof',true)
 p.cyl(0,0,.543,.389,.239,0x6c716d,'metal',true)
 p.cyl(0,0,h/2,.108,h,0xb9bcbc,'metal',true)
 p.oval(0,0,h,.187,.184,.183,0xe1d2af,'metal')
 p.cyl(.063,0,h-.744,.03,1.355,0xf2efe5,'trim')
 p.light(.022,.237,.535,2.3,4.7,false)
 p.shadow(0,0,.417,.881,.623)
 for(let s of [-1,1]){
  p.box(s*1.03,0,.487,.949,.92,.155,0x574531,'shade')
  for(let z of [-.28,.22])p.tree(s*1.036,z,.687,5,1.126,.483,false)
 }
 if(typeof document==='undefined')return
 const canvas=document.createElement('canvas');canvas.width=480;canvas.height=320
 const ctx=canvas.getContext('2d');ctx.scale(16,16)
 ctx.fillStyle='#d6202a';ctx.fillRect(0,0,30,20);ctx.fillStyle='#ffdc38'
 for(let [x,y]of [[5,5],[10,2],[12,4],[12,7],[10,9]]){
  ctx.beginPath()
  const r=x===5?3:1,a=x===5?-Math.PI*.5:Math.atan2(5-y,5-x)
  for(let i=0;i<10;i++){
   let t=a+Math.PI*.2*i,d=r*(i%2?.381966:1)
   ctx.lineTo(x+Math.cos(t)*d,y+Math.sin(t)*d)
  }
  ctx.closePath();ctx.fill()
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6
 const geo=new T.PlaneGeometry(1,1,24,12)
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.DoubleSide,map:tex,roughness:.91}))
 mesh.name='幼儿园 · 升旗台';mesh.rotation.y=p.a;mesh.position.set(...p.P(.067,.02,h-.086))
 mesh.castShadow=true;mesh.receiveShadow=true;k.group.add(mesh)
 const pos=geo.attributes.position,uv=geo.attributes.uv
 pos.setUsage(T.DynamicDrawUsage)
 function wind(t){
  for(let i=0;i<pos.count;i++){
   const u=uv.getX(i),v=1-uv.getY(i),b=10*u+.62*v-3.7*t
   const z=(.113*Math.sin(b)+.041*Math.sin(17*u+1.83*v-4.46*t))*(1.328-.44*v)*u
   pos.setXYZ(i,1.842*u-.023*u*Math.cos(b),-1.28*v-.087*u*u+.058*u*Math.sin(b*.811),z)
  }
  pos.needsUpdate=true;geo.computeVertexNormals()
 }
 wind(0)
 k.tasks.push((dt,t,cam)=>{if(cam.position.distanceToSquared(mesh.position)<180*180)wind(t)})
}
