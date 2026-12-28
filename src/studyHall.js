import {stamp} from './gardenFront.js'
import {letters} from './entrance.js'
import {D,T,PI,standard,col,addBox} from './base.js'
import {Batch,place,sign} from './geom.js'
// Colour, inset digital locks, metal joints and soffits drawn from the school's
// 2022 photo set. The individual locker pitch and number per bay are inferred.
export function passage(room,shell,openings){
 const {code,door,access:{l,a,w},mode}=room
 const B=new Batch(room.tag+' · 储物柜');
 const finish=standard('教学楼 · 烤漆钢板',0xffffff,.265,.146,{envMapIntensity:1.19})
 const j=Number(code.slice(0,1))
 const accent=j===3?0x76b6bd:j===4?0x4e91ae:0xf9ca14
 const frost=0xfbfaf5
 const box=(x,left,y,dx,dy,dz,c,metal=finish,solid=false)=>B.box(metal,...l(x,-left,y),dx,dy,dz,a,c,solid,false)
 const frame=(x,y,dx,dy,c,e=.091)=>box(x,e,y,dx,dy,.023,c)
 const free=[],edge=w/2
 let start=-edge+.1
 for(const [x,z,s] of openings){
   const lo=x-(s<0?.92:.163),hi=z+(s>0?.92:.163)
   if(lo-start>1.71)free.push([start,lo])
   start=hi
   // Wrap the paint around the reveals. Electronic class sign remains proud of this face.
   frame(x-.069,1.249,.147,2.318,accent)
   frame(z+.069,1.249,.147,2.318,accent)
   frame((x+z)/2,2.54,z-x+.284,.27,accent)
   frame((x+z)/2,2.686,z-x+.289,.017,0xa5acaa,.094)
   frame(s>0?z+.471:x-.471,1.249,.673,2.318,accent,.0835)
   box(s>0?z+.462:x-.462,.114,1.157,.102,.148,.038,0x566369,'tint')
   box(s>0?z+.462:x-.462,.135,1.177,.078,.048,.006,0x89e8bc,'luminaire')
 }
 if(edge-.13-start>1.71)free.push([start,edge-.13])
 free.sort((a,b)=>b[1]-b[0]-(a[1]-a[0]))
 if(!free.length)return
 let [lo,hi]=free[0]
 const tall=5,rh=.387,base=.08,top=base+tall*rh,deep=.373
 const nx=Math.min(9,Math.floor((hi-lo-.093)/.387))
 if(nx<4)return
 const pitch=.381,W=nx*pitch,X=(lo+hi-W)/2
 const mid=Math.floor(nx/2),x0=X+mid*pitch,y0=base+3*rh
 const depth=deep-.099
 // Four solid runs leave a single real pocket at shoulder level. A separate
 // hinged front and shelf carry the door contact, including small objects.
 const mass=(x0,x1,h0,h1)=>addBox(...l((x0+x1)*.5,-(deep+.081)*.5,(h0+h1)*.5),x1-x0,h1-h0,deep-.081,a)
 mass(X,x0+.009,base,top);mass(x0+pitch-.009,X+W,base,top)
 mass(x0+.009,x0+pitch-.009,base,y0+.011);mass(x0+.009,x0+pitch-.009,y0+rh-.011,top)
 box(X+W/2,.103,1.051,W,2.034,.039,0x5a6366,'tint')
 box(X+W/2,.216,.052,W-.031,.094,.247,0x8f908e,'satin')
 for(let i=0;i<=nx;i++)box(X+i*pitch,.228,(top+base)*.5,.014,top-base,depth,0xe5e4df)
 for(let k=0;k<=tall;k++)box(X+W/2,.226,base+rh*k,W,.014,depth,0xcecfcd)
 for(let i=0;i<nx;i++)for(let r=0;r<tall;r++){
  if(i===mid&&r===3)continue
  const xc=X+(i+.5)*pitch,yc=base+rh*(r+.5)
  box(xc,deep,yc,pitch-.0049,rh-.0058,.022,(i+r)%2?accent:frost)
 }
 // Reader recessed into the neighbouring panel and status pilot above the handle.
 let ctl=x0-.5*pitch
 box(ctl,deep+.014,y0+rh*.5,.136,.253,.026,0x4a5155,'satin')
 box(ctl,deep+.03,y0+rh*.5,.119,.235,.011,0x172324,'tint')
 B.label(sign('临时柜','LOCKER  16',{ratio:1.154,color:'#c1f0eb',bg:'#174647',illuminated:true,pixels:160}),...l(ctl,-deep-.038,y0+.248),.105,.091,a+PI)
 box(ctl,deep+.039,y0+.121,.026,.006,.003,0x8bffe2,'luminaire')
 box(X+W/2,.228,top+.048,W+.019,.095,deep-.061,frost)
 box(X+W/2,.105,top+.291,W,.39,.05,accent)
 for(let x of [X-.032,X+W+.032]){
  box(x,.221,1.264,.051,2.373,deep-.051,accent)
  box(x,.215,.055,.05,.109,.258,0xa6a5a0,'aluminium')
 }
 box(X+W/2,.215,top+.48,W+.108,.043,deep-.046,accent)
 shell.group.add(B.flush())
 const pivot=place(new T.Group(),a,...l(x0+.004,-deep,y0+rh*.5))
 door.add(pivot)
 const g=new Batch(code+' · 16 号临时柜',pivot)
 g.box(finish,pitch*.5-.004,0,0,pitch-.006,rh-.005,.022,0,(mid+3)%2?accent:frost,false,false)
 g.box('aluminium',pitch-.038,0,-.013,.031,.077,.009,0,0xbcc0c2,false,false)
 g.box('tint',pitch-.038,0,-.02,.014,.055,.006,0,0x464e52,false,false)
 g.label(sign('16','',{ratio:1.61,pixels:96,color:'#464e52'}),pitch-.057,.149,-.0127,.044,.028,PI)
 for(const s of [-1,1])g.disk('aluminium',0,s*.131,.007,.005,.042,0,0xcccac5,8,false)
 g.flush()
 D.doors.push({pivot,angle:PI*.549,size:[pitch-.006,rh-.006,.022],offset:[pitch*.5-.004,0,0],label:code+' 教室旁的 16 号临时柜',locker:true})
}
// Perforated aluminium ceiling strips and narrow reveal. The original fluorescent
// panels are kept below the ceiling so both direct and reflected light read.
export function hallJoinery(kit){
 const {F,a,box,P,para,k,trim}=kit,inside=new Batch('教学楼 · 通廊天花')
 const strip=(x,v,w,d,low,high,c,mat='satin',yaw=a,b=inside)=>box(mat,P(x,v),w,d,low,high,c,yaw,false,b,false)
 function slats(x,z,w,d,y){
  const n=Math.floor(d/.188)
  for(let i=0;i<n;i++){
    let v=z-d*.5+(i+.5)*d/n
    strip(x,v,w,.016,y-.079,y-.036,0xcfd1cb)
    strip(x,v+.013,w,.007,y-.063,y-.045,0x949995,'tint')
  }
  for(let dx of [-w/2+.026,w/2-.026])strip(x+dx,z,.042,d,y-.107,y-.049,0x787e7f)
  for(let t=z-d/2+.842;t<z+d/2;t+=3.2){
    strip(x+.111,t,.828,.095,y-.092,y-.053,0x8c9194)
    strip(x+.111,t,.802,.055,y-.095,y-.086,0x687074,'tint')
    strip(x+.111,t-.002,.772,.013,y-.098,y-.091,0xadb4b3)
  }
 }
 for(let j=0;j<5;j++){
  const y=F[j+1]-.238
  slats(42.912,46.249,2.066,55.31,y)
  if(j<2)slats(16.288,43.592,3.831,51.264,y)
  if(j>=2)slats(27.31,16.303,27.82,3.619,y)
 }
 // The aqua brise-soleil wraps from the back wall across the soffit.
 const metal=standard('浅青色铝合金格栅',0xffffff,.42,.18)
 const ink=standard('门厅 · 藏蓝凸字',0x162e4d,.29,.16)
 const y=F[1]-.302,h=y-F[0],left=18.83,right=25.741,v=17.706
 for(let i=0;i<46;i++){
  const x=left+(right-left)*(i+.5)/46
  strip(x,v,.052,.19,F[0]+.062,y,0x97cfcc,metal)
  strip(x,(v+11.872)/2,.052,v-11.872,y-.133,y,0x96c9c7,metal)
 }
 for(let j of [.08,1.39,2.725,4.143])strip((left+right)/2,v+.111,right-left,.04,j+.023,j+.08,0x79928e)
 for(let j of [12.07,13.96,15.89,17.43])strip((left+right)/2,j,right-left,.073,y-.022,y+.024,0x516568)
 addBox(...para((left+right)/2,v, F[0]+h/2),right-left,h,.204,a)
 const raised=(str,u,e,w,h,d=.032)=>{
  const o=place(new T.Mesh(stamp(str,w,h,d),ink),a,...para(u,v-.167,e))
  o.castShadow=o.receiveShadow=true;inside.group.add(o)
 }
 raised('SUSTech',21.69,2.614,2.73,.541)
 raised('Southern University',24.047,2.821,1.726,.16,.021)
 raised('of Science and',23.829,2.612,1.29,.153,.021)
 raised('Technology',23.676,2.404,.982,.155,.021)
 inside.group.add(letters('emblem',.681,...para(19.882,v-.17,2.62),a,standard('橘色烤漆校徽',0xf16428,.348,.166),.034))
 kit.inside.group.add(inside.flush())
}

