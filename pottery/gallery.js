import {paper} from './labels.js'
import {stock} from './clay.js'
import {rand,clamp} from '../science/kit.js'
// SUSTech library exhibition 94, 93, 95–97. The display bay in AS 2Ca is inferred.
// Front elevation and glass archive cabinet based on the May 2023 walkthrough.
const oak=0xc79056,birch=0xdfb679,al=0x565453,bronze=0xbd9062,ink=0x3d3430
const white=0xf1eee4,cream=0xfff8e7,bottle=0x86b0a9
const descriptions=[
 ['陶文','观察绳纹和刻线在口沿附近的走向。'],
 ['陶冶','把断面转向亮处，可以分辨胎土中的砂粒。'],
 ['陶怡','碗、罐和高足杯的口沿、腹壁与器足各有不同。'],
 ['陶醉','试着比较不同器物口沿的厚度和曲率。']
]
export function eastGallery(k,art,y){
 const {T,root:K,out}=k,random=rand(39712),bank=stock(k),page=paper(k),whitePaper=0xffffff
 const runs=new Set(),catalogue=[]
 const block=(id,x,z,u,w,b,h,col,has=false)=>k.block(id,x,z,u,w,b+y,h+y,col,has)
 const signal=(p,l,act,reach=2.35)=>{
  K.interact(p,l,act,reach)
  return out.interact[out.interact.length-1]
 }
 const host=(parent,name,at,a)=>{
  const g=new T.Group();g.name=name;g.position.fromArray(at);g.rotation.y=a;parent.add(g);return g
 }
 function info(f,x,h,d,w,tx,ar=5.27){
  f.box('inside',x,y+h,d-.0043,w+.009,w/ar+.009,.008,0xd1caba)
  f.side('folio',x-w*.5,x+w*.5,y+h-.5*w/ar,y+h+.5*w/ar,d+.0003,whitePaper,tx)
 }
 // The outer doors serve the entire seminar room. The archive has its own inner doors.
 const entry=k.axis(28.486,-20.778,28.486,-12.19)
 for(const [l,r,b]of [[0,5.44,0],[7.44,8.69,0],[5.44,7.44,2.692]]){
  entry.box('plaster',(l+r)/2,y+(3.319+b)/2,0,r-l,3.319-b,.16,white,true)
  entry.box('honey',(l+r)/2,y+(3.319+b)/2,-.091,r-l,3.319-b,.022,0xc29567)
  if(!b)for(const s of [-1,1])entry.box('steel',(l+r)/2,y+.077,.107*s,r-l,.15,.036,al)
 }
 k.registry.pair(entry,6.44,2,'陶说展厅',false,y,-1)
 info(entry,2.433,1.747,.134,3.69,page.welcome,3.97)
 art.plate(entry,4.896,1.624+y,.11,.709,.252,'C110','陶说',true)
 for(const u of [1.383,2.493,3.58]){
  entry.box('steel',u,y+3.152,.569,.128,.156,.146,ink)
  entry.box('glow',u,y+3.066,.569,.108,.018,.117,0xffe6b6)
 }
 // A closed back keeps the sun off the collection. The street side stays glazed.
 block('plaster',28.56,-20.814,38.04,-20.686,0,3.307,white,true)
 block('plaster',37.994,-20.698,38.118,-12.12,0,3.307,white,true)
 block('plaster',28.554,-12.377,38.111,-12.204,0,3.31,white,true)
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){
  let x=30.119+i*3.036,z=-19.14+j*2.57
  k.box('trim',x,y+3.23,z,1.119,.058,.303,0xb8b3a5)
  k.box('glow',x,y+3.196,z,1.04,.015,.255,0xffedd1)
 }
 const back=k.axis(28.64,-20.662,37.964,-20.662),right=k.axis(37.966,-20.509,37.966,-12.436)
 const rear=k.axis(37.937,-12.396,28.639,-12.396)
 // Drawer slides are driven by a finite travel. The body moves with the front,
 // and the hit location follows its brass handle as it comes towards the visitor.
 function slidingTray(g,f,x,w,sel,h){
  const {0:heading,1:description}=descriptions[sel]
  const label=heading+'标本抽屉'
  let a=0,desired=0,visitor=null
  const tray=host(g,label,f.at(x,y+h,.311),f.a)
  const hinge={pivot:tray,offset:[0,0,.007],size:[w,.11,.533],parkWhenClosed:true,active:false}
  ;(out.kinematics??=[]).push(hinge)
  K.under(tray,()=>{
   K.box('honey',0,-.039,0,w,.018,.498,oak)
   K.box('inside',0,-.028,0,w-.028,.006,.475,0xe2d7bc)
   K.box('honey',0,.003,.254,w,.084,.028,birch)
   K.box('honey',0,-.007,-.244,w,.064,.013,oak)
   for(const s of [-1,1]){
    K.box('honey',s*(w/2-.011),0,0,.022,.067,.48,birch)
    K.box('steel',.073*s,.001,.291,.011,.014,.051,bronze)
   }
   K.box('steel',0,.001,.32,.179,.016,.014,bronze)
   K.box('trim',0,-.006,0,w-.056,.041,.005,0xd9c6a4)
   for(let j=-2;j<3;j++)K.box('trim',j*(w-.044)/6,-.006,0,.006,.041,.467,0xd9c6a4)
   K.axis(-w/2,0,w/2,0).side('folio',.047,.31,-.023,.027,.2688,whitePaper,page.cards[sel*2])
  })
  const goods=bank(tray,27185+catalogue.length)
  for(let j=0;j<6;j++)for(let i=0;i<2;i++){
   const u=(j-2.5)*(w-.044)/6,v=(i-.5)*.224
   goods.shard(u,-.024,v,.053+random()*.024,null,.014+.005*random())
  }
  goods.finish('分格标本盒')
  const center=t=>f.at(x,y+h,.641+t*.391)
  const point=t=>K.world(...center(t))
  const loaded=point(1),home=point(0)
  function clear(px,pz,t){
   const dx=loaded[0]-home[0],dz=loaded[2]-home[2],cx=px-home[0],cz=pz-home[2]
   return Math.abs(dz*cx-dx*cz)/.391>w*.5+.31||(cx*dx+cz*dz)/.391>.321+t*.391
  }
  const touch=signal(center(0),()=>desired?'推回'+label:'拉开'+label,p=>{
   if(!desired&&!clear(p.feet.x,p.feet.z,1))return '向后退一步，给抽屉留出空间'
   visitor=p;desired=1-desired
   runs.add(step)
   return desired?heading+' · '+description:'标本抽屉推回原处'
  },2.09)
  function step(dt){
   const px=visitor.feet.x,pz=visitor.feet.z
   const deltaTime=clamp(dt,0,.1)*1.83
   a=clamp(a+(desired?deltaTime:-deltaTime),0,1)
   const e=a*a*(3-2*a)
   if(desired&&!clear(px,pz,e)){desired=0;return}
   tray.position.fromArray(f.at(x,y+h,.311+.391*e))
   touch.pos=point(e)
   hinge.active=true
   if(a===desired){visitor=null;runs.delete(step)}
  }
  catalogue.push({touch,hinge,mark:point(1),desk:K.world(...f.at(x,y+1.65,1.892))})
 }
 function archive(g,f,lo,hi,num,sel,withBins=true){
  const pitch=(hi-lo)/num,mid=(lo+hi)*.5,len=hi-lo
  f.box('inside',mid,y+.446,.169,len,.823,.305,0x694b35)
  f.box('steel',mid,y+.059,.28,len-.047,.11,.459,al)
  f.box('honey',mid,y+.951,.319,len+.011,.052,.643,birch)
  f.solid(mid,y+.483,.295,len,.962,.584)
  f.box('honey',mid,y+1.312,.02,len,.718,.038,oak)
  f.box('inside',mid,y+1.352,.052,len-.054,.666,.035,0xf1dfbf)
  if(withBins){
   f.box('inside',mid,y+2.374,.019,len,1.478,.031,0x9e7e5f)
   f.solid(mid,y+2.381,.252,len,1.536,.501)
   for(let j=0;j<4;j++)f.box('honey',mid,y+1.727+.474*j,.234,len,.035,.452,oak)
   f.box('steel',mid,y+3.213,.208,len,.146,.463,al)
   f.box('steel',mid,y+1.711,.241,len,.054,.49,al)
   f.box('glow',mid,y+1.673,.389,len-.097,.022,.032,0xffe7bf)
  }
  for(let j=0;j<=num;j++){
   const x=lo+pitch*j
   f.box('honey',x,y+.506,.291,.036,.86,.534,oak)
   if(withBins)f.box('steel',x,y+2.43,.45,.038,1.475,.052,al)
  }
  for(let j=0;j<num;j++){
   const x=lo+pitch*(j+.5),w=pitch-.057
   for(let r=0;r<7;r++){
    const h=.163+.115*r
    if(r===6&&j===Math.floor(num/2)){
     slidingTray(g,f,x,w,sel,h)
     continue
    }
    f.box('honey',x,y+h,.552,w,.081,.05,r%2?oak:birch)
    f.box('trim',x,y+h+.005,.58,.16,.024,.01,0x826244)
    f.box('steel',x,y+h+.007,.607,.138,.012,.039,bronze)
    if(r===5||r===3||r===6)info(f,x-.297,h,.584,.223,page.cards[(r+sel*2+j)%8])
   }
   if(!withBins)continue
   if(j===0&&num>2){
    f.box('panel',x,y+2.438,.466,pitch-.034,1.414,.047,0xd4ad77)
    f.box('steel',x+w*.41,y+2.174,.496,.013,.283,.036,al)
    continue
   }
   f.box('window',x,y+2.429,.458,pitch-.031,1.347,.011,0xc2dada)
   for(let r=0;r<3;r++)for(let i=-1;i<=1;i++){
     const u=x+i*(pitch-.04)/3,v=1.749+r*.474
     const wid=(pitch-.117)/3,t=.183+.127*random(),c=[0xb4916c,0x857265,0xb98b64,0x937963][Math.floor(random()*4)]
     f.box('screen',u,y+v+.177,.239,wid,.351,.365,0xd9ddce)
     f.box('inside',u,y+v+t*.5,.239,wid-.036,t,.291,c)
     f.box('trim',u,y+v+.363,.239,wid+.005,.027,.371,0xdddccf)
     info(f,u,v+.219,.424,.18,page.cards[(i+3*j+r+1+sel*2)%8])
   }
  }
  info(f,mid,1.315,.101,1.028,page.plates[sel],1.81)
 }

 // A second, exploded pose uses the same mesh topology, including the fractures.
 // Move each lump of clay as a rigid piece along its own radius.
 function repair(parent,x,z,b,glass){
  const at=host(parent,'陶说 · 缀合演示',k.t.v(x,b,z),k.t.a)
  const poses=[]
  for(let s of [0,.08]){
   const p=bank(at,76381)
   p.vessel(2,0,.006,0,1.31,0xb87450,true,s)
   const m=p.finish('罐 · 缀合')
   if(s){at.remove(m);m.geometry.dispose()}
   poses.push(m)
  }
  const mesh=poses[0],p=mesh.geometry.attributes.position
  const close=p.array.slice(),delta=poses[1].geometry.attributes.position.array
  for(let j=0;j<close.length;j++)delta[j]-=close[j]
  mesh.geometry.boundingSphere=poses[1].geometry.boundingSphere.clone()
  mesh.geometry.boundingBox=poses[1].geometry.boundingBox.clone()
  let open=0,a=0
  at.rotation.y+=Math.PI*1.78
  const led=new T.Mesh(new T.CylinderGeometry(.018,.018,.011,24),new T.MeshStandardMaterial({color:0xc3a668,emissive:0x43220a,roughness:.36,metalness:.42}))
  led.position.fromArray(k.t.v(x,b-.037,z+.637));led.rotation.x=.5*Math.PI
  led.quaternion.setFromEuler(new T.Euler(Math.PI*.5,k.t.a,0,'YXZ'));parent.add(led)
  const touch=signal(k.t.v(x,b+.23,z+.59),()=>open?'拼合陶罐':'展开陶罐的断面',()=>{
   open=1-open;runs.add(step)
   return open?'断面上的转折，能帮助判断陶片原来的位置。':'从器底向上对齐，最后合拢口沿。'
  },2.9)
  function step(dt){
   a=clamp(a+(open?1:-1)*Math.min(.1,dt)*.646,0,1)
   const u=a*a*(3-2*a)
   for(let i=0;i<close.length;i++)p.array[i]=close[i]+u*delta[i]
   p.needsUpdate=true
   at.rotation.y=k.t.a+(1-u)*Math.PI*1.78
   led.material.emissive.setHex(a===open?0x43220a:0xff9a33)
   if(a===open)runs.delete(step)
  }
  out.ceramicJoin={touch,mesh,closed:()=>a===0,open:()=>a===1,desk:k.world(x,y+1.65,z+1.791)}
 }
 function vitrine(g,x,z,join){
  const b=y+.854,w=2.561,d=1.261,h=.637
  k.box('steel',x,y+.082,z,w-.183,.164,d-.197,al)
  k.box('honey',x,y+.462,z,w-.056,.689,d-.057,oak)
  k.box('steel',x,y+.765,z,w-.044,.041,d-.058,al)
  k.box('honey',x,y+.802,z,w,.078,d,birch)
  k.box('inside',x,y+.842,z,w-.064,.024,d-.072,0xe2d4b9)
  k.collision(x,y+.753,z,w,1.499,d)
  for(const s of [-1,1]){
   for(let i of [-.825,0,.825])k.box('panel',x+i,y+.433,z+s*.61,.818,.566,.025,0xc29562)
   k.box('window',x,b+.5*h,z+s*(d/2-.008),w-.032,h,.01,0xd4e7de)
   k.box('window',x+s*(w/2-.008),b+.5*h,z,.01,h,d,0xc1ddd8)
   k.box('trim',x,b+h,z+s*(d/2-.008),w,.009,.006,bottle)
   k.box('trim',x+s*(w/2-.008),b+h,z,.008,.009,d,bottle)
   for(let t of [-1,1]){
    k.box('trim',x+s*(w/2-.009),b+.5*h,z+t*(d/2-.009),.009,h,.009,bottle)
    k.box('steel',x+s*(w/2-.028),b+.004,z+t*(d/2-.029),.061,.043,.061,al)
   }
  }
  k.box('window',x,b+h,z,w,.012,d,0xc3dcd5)
  const base=host(g,'陶说 · '+(join?'陶器修复':'日用器形'),k.t.v(x,b,z),k.t.a)
  const dry=bank(base,6655),glaze=bank(base,72603,true)
  function card(i,x,z,w=.247){
   K.under(base,()=>{
    const d=w/5.27,sl=.3*d
    K.box('inside',x,.012,z,w+.011,.022,d+.014,white)
    K.face('folio',[x-w/2,.024,z+.5*d],[x+w/2,.024,z+.5*d],[x+w/2,.024+sl,z-.5*d],[x-w/2,.024+sl,z-.5*d],whitePaper,page.cards[i])
   })
  }
  if(join){
   k.shape('trim','cyl1',[x,b+.005,z],[.344,.009,.344],0xfff8e3)
   repair(g,x,z,b+.005)
   card(15,0,.441,.398)
   dry.vessel(2,-.801,0,-.054,1.27,0xad6742);card(10,-.803,.424)
   for(let i=0;i<3;i++)for(let j=0;j<4;j++)dry.shard(.543+.271*i,.002,(j-1.82)*.218,.102+random()*.036,0xc88958,.022)
   card(4,.827,.433)
  }else{
   const vessels=[[-.937,-.123,5,.991,0x529388],[-.438,-.187,1,1.264,0xd0b180],[.095,-.105,4,1.342,0xb67a50],[.799,-.21,0,1.32,0xcf8761],
     [-.975,.278,3,1.25,0xd7cab4],[-.331,.282,0,1.073,0x895236],[.284,.271,6,1.166,0x6b9383],[.921,.271,1,.801,0x663c2f]]
   for(let i=0;i<vessels.length;i++){
    const [u,v,no,s,c]=vessels[i]
    const dy=i<4?.103:0
    if(dy)k.box('inside',x+u,b+dy*.5,z+v,.399,dy,.399,0xece1cf)
    ;([0,4,6].includes(i)?glaze:dry).vessel(no,u,dy+.001,v,s,c)
    card(8+no,u,v+(dy?.246:.225),.23)
   }
   signal(k.t.v(x,b+.286,z+.62),'查看器形说明',()=> '陶怡 · 留意这几只器物的底部，平底、圈足和高足改变了它们放置的方式。')
  }
  dry.finish();glaze.finish()
 }
 k.zone('陶说 · 标本与展柜',33.38,-16.46,44,g=>{
  archive(g,back,.097,4.306,3,0)
  archive(g,back,4.357,8.615,3,1)
  archive(g,right,.317,3.915,3,2)
  archive(g,right,3.964,7.424,3,3)
  // Four illustrated plates face the archive wall from over a low bench.
  for(let i=0;i<4;i++){
   const x=1.713+1.976*i
   info(rear,x,1.704,.068,1.776,page.plates[3-i],1.81)
   rear.box('steel',x,y+2.558,.2,1.389,.054,.157,al)
   rear.box('glow',x,y+2.518,.193,1.251,.017,.109,0xffecd3)
   rear.box('honey',x,y+.438,.33,1.663,.077,.46,oak)
   for(const s of [-1,1])rear.box('steel',x+.711*s,y+.213,.33,.057,.426,.402,al)
   rear.solid(x,y+.223,.336,1.66,.442,.45)
   for(const s of [-1,0,1])k.seat(37.937-x-.555*s,y+.482,-12.827,0,'在陶说展厅坐下')
  }
  vitrine(g,31.26,-16.811,false)
  vitrine(g,34.996,-16.811,true)
 })
 k.spawn('人文社科 · 陶说 C110',[29.453,y+1.639,-14.083],[33.445,y+1.49,-17.809],
  '玻璃展柜里可演示陶罐拼合。靠墙的木柜能拉开查看陶片。主题及陈设参照校方展览资料，具体展位和器物为示意。','展览')
 k.spawn('陶说 · 陶器缀合',[35.369,y+1.605,-15.121],[34.948,y+1.119,-16.783],
  '对准陶罐按 E，观察断面和拼合过程。','展览')
 out.ceramicDrawers=catalogue
 out.galleryTick=dt=>{for(let step of runs)step(dt)}
}
