import * as T from 'three'
import {PI,cream,timber} from './kit.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const hues=[0xea936d,0xe2bc75,0x92b4a5,0xb5aab8,0x8caec4,0xcacb9f,0xf0c79a]
export function plant(g,x,z,y,H){
 const w=H*.533
 g.cyl(x,z,y+.239*H,w,.475*H,0xe0d5bd,'roof',true)
 g.cyl(x,z,y+.425*H,w*1.095,.088*H,0xbf9b6c,'trim')
 g.cyl(x,z,y+.476*H,w*.92,.045*H,0x514434,'shade')
 g.shadow(x,z,y,w*2.119,w*2.131)
 for(let j=0;j<7;j++){
  const t=j*.897
  g.oval(x+Math.cos(t)*w*.453,z+Math.sin(t)*w*.453,y+H*(.697+Math.sin(j*4.96)*.097),w*.773,w*.349,H*(.415+.23*Math.cos(j*5.63)),[0x76955b,0x487259,0x627e4a][j%3],'plant',false,-t)
 }
 g.oval(x,z,y+.704*H,w*.678,w*.647,H*.81,0x769254,'plant')
}
export function artTable(g,y,tint,index,i,j){
 const u=g.sub(.104,.11)
 for(let t=0;t<5;t++){
  const x=.039*Math.cos(t*1.256),z=.042*Math.sin(t*1.256)
  const top=y+.97+.029*Math.cos(2*t),color=hues[(t+index)%7]
  u.cyl(x,z,top-.109,.021,.222,color,'trim')
  u.point(x,z,top+.017,.021,.034,0xe8c694)
  u.point(x,z,top+.032,.007,.012,color)
 }
 g.shadow(.104,.11,y+.665,.439,.41)
 g.shadow(-.406,-.124,y+.667,.68,.672)
 if(index===0&&i===-1&&j===1)return
 const m=g.sub(.356,-.324,.381*j)
 m.box(0,0,y+.673,.503,.341,.018,0xfffdf5,'roof')
 for(let t=0;t<5;t++)m.cyl(.084*Math.sin(t),.066*Math.cos(t),y+.692,.076,.011,hues[(t+index)%7],'trim')
 m.box(.008,-.014,y+.686,.015,.223,.011,0x839759,'trim')
 m.box(.125,.045,y+.686,.022,.278,.018,0xd99a4a,'trim',false,-.277)
}
function pictures(K){
 if(K.art)return K.art
 const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=512
 const c=canvas.getContext('2d')
 const dot=(x,y,d,col)=>{c.beginPath();c.arc(x,y,d,0,2*PI);c.fillStyle=col;c.fill()}
 function line(coords,col,w){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath()
  coords.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
  c.stroke()
 }
 for(let t=0;t<3;t++){
  c.save();c.translate(t*512,0)
  c.fillStyle=['#f6eddb','#ddebe6','#e8dfcd'][t];c.fillRect(0,0,512,512)
  c.fillStyle=['#dfcfa9','#c1d7cf','#c4cba8'][t];c.fillRect(25,25,462,462)
  c.fillStyle='#fbf4e5';c.fillRect(32,32,448,448)
  dot(353,137,52,'#f4c462')
  for(let n=0;n<7;n++)dot(82+n*57,359+Math.cos(n*2.88)*24,41,'#afc89e')
  if(t===0){
   for(let n=0;n<4;n++){
    const x=111+n*89
    line([[x,354],[x,229+n*8]],'#3c6e53',6)
    for(let j=0;j<6;j++)dot(x+22*Math.cos(j*1.048),229+n*8+22*Math.sin(j*1.048),17,['#d06d55','#e9ac67','#7495a3','#cd715f'][n])
    dot(x,229+n*8,17,'#f8d474')
   }
  }else if(t===1){
   for(let n=0;n<3;n++){
    const x=93+n*110,y=126+Math.cos(n)*34
    line([[x,y],[x+30,y+22],[x+63,y-6]],'#46616a',8)
    const a=124+n*128;line([[a,354],[a,303]],'#966444',11)
    dot(a,267,54,['#7c9961','#559383','#9aba72'][n])
   }
  }else{
   for(let n=0;n<3;n++){
    const x=144+n*111,y=273+Math.cos(n*1.844)*38
    c.fillStyle='#dfa976';c.fillRect(x-46,y,96,360-y)
    c.fillStyle='#6d8e98';c.fillRect(x-24,y+31,32,25)
    c.fillStyle='#bf6453';c.beginPath();c.moveTo(x-58,y+2);c.lineTo(x,y-69);c.lineTo(x+62,y+2);c.fill()
   }
  }
  c.restore()
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 K.art={tex,geos:[]};return K.art
}
export function artWall(K,g,y,index){
 if(typeof document!=='undefined'){
  const {geos}=pictures(K)
  for(let j=0;j<3;j++){
   const p=g.sub(-5.574,-5.65-j*2.241,PI/2),q=new T.PlaneGeometry(1.37,1.392),uv=q.attributes.uv
   for(let i=0;i<4;i++)uv.setX(i,((j+index)%3+.014+.972*uv.getX(i))/3)
   q.rotateY(p.a);q.translate(...p.P(0,.055,y+2.496));geos.push(q)
   p.box(0,.035,y+2.496,1.438,.036,1.46,0xb69268,'trim')
  }
  if(index===8){
   let art=new T.Mesh(mergeGeometries(geos),new T.MeshStandardMaterial({map:K.art.tex}))
   art.name='活动室 · 水彩习作';K.group.add(art)
  }
 }
 const m=g.sub(5.282,-7.336,-PI/2)
 m.box(0,0,y+.683,4.96,.743,1.319,0xc99c69,'ash',true)
 m.box(0,.371,y+.673,4.833,.035,1.148,0x7e5a45,'trim')
 m.shadow(0,.016,y+.05,8.44,1.82)
 for(let j=0;j<3;j++){
  const h=y+.133+.39*j
  m.box(0,.43,h,4.916,.327,.039,0xe7c48d,'ash')
  for(let i=0;i<14;i++){
   const x=(i-6.5)*.34,c=hues[(j*2+index+i)%hues.length]
   m.box(x,.435,h+.167,.291,.106,.314,c,'trim')
   m.box(x,.493,h+.247,.183,.009,.032,0xf2e9d6,'trim')
   m.box(x-.046,.49,h+.134,.126,.012,.087,hues[(j+i+3)%7],'trim')
  }
 }
 m.box(0,.015,y+1.374,5.086,.857,.071,0xd3b47c,'wood')
 for(let j=-2;j<=2;j++){
  const x=j*.641
  m.soft(x,.021,y+1.602,.538,.441,.332,hues[(index+j+7)%7],'trim')
  m.soft(x,.25,y+1.621,.231,.021,.048,cream,'trim')
 }
 for(let s of [-1,1])plant(m,s*2.121,0,y+1.411,.566)
 for(let s of [-1,1]){
  const b=g.sub(s*3.979,-12.733)
  for(let j=0;j<3;j++){
   const x=.432*(j-1)
   b.box(x,.168,y+1.292,.381,.211,.093,0xce926a,'wood')
   b.box(x,.191,y+1.685,.051,.067,.764,0xa7b380,'trim')
   for(let n=0;n<6;n++)b.oval(x+.125*Math.cos(n*PI/3),.194,y+2.06+.125*Math.sin(n*PI/3),.148,.072,.148,hues[(j+index+2)%7],'trim')
   b.oval(x,.232,y+2.06,.126,.079,.126,0xffcb6d,'trim')
  }
 }
}
