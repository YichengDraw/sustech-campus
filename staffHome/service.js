import * as T from 'three'
import {PI,Q,rect,cream,chalk,bronze,ink,pine,steel,timber} from './kit.js'
import {bench,planter} from './residence.js'
import {stairs} from './nursery.js'

function rounded(x,z,w,d,r=1.44){
 const out=[]
 for(let j=0;j<4;j++){
  let a=(j-1)*PI/2
  for(let i=0;i<=6;i++){
   let b=a+i*PI/12
   out.push([x+(j<2?1:-1)*(w*.5-r)+Math.cos(b)*r,z+(j===1||j===2?1:-1)*(d*.5-r)+Math.sin(b)*r])
  }
 }
 return out
}
function lounge(K,g,y){
 const m=g.sub(0,0,0,'配套近景')
 for(let j=-4;j<=4;j++){
  const x=j*1.76,mid=(j+4)%3
  m.box(x,-7.604,y+1.495,1.742,.487,2.919,0x805c42,'wood',true)
  for(let k=0;k<7;k++){
   const h=y+.346+k*.372
   m.box(x,-7.291,h-.175,1.75,.61,.053,0xbb946e,'wood')
   for(let i=0;i<8;i++){
    const c=[0x6c806e,0x8b6754,0xc9bca6,0xc19971,0x41515b,0xbca08c,0x858b85][Math.floor(K.rand()*7)]
    let height=.227+.081*K.rand()
    m.box(x+.205*(i-3.5),-7.283,h-.152+height/2,.183,.315,height,c,'trim')
    if(i===mid||i===7)m.box(x+.205*(i-3.5),-7.121,h+.041,.129,.023,.022,0xded5bf,'trim')
   }
  }
 }
 for(let j=0;j<3;j++){
  const x=5.587*(j-1)
  for(let s of [-1,1]){
   m.box(x+s*1.384,-3.875,y+.351,.102,1.28,.694,ink,'trim')
   bench(m,x,-3.877+s*1.22,y,s===-1?0:PI,3.412)
  }
  m.box(x,-3.875,y+.753,3.632,1.401,.155,0xcaa475,'wood',true)
  for(let i=0;i<3;i++)m.box(x-1.2+i*1.143,-3.826,y+.872,.367,.25,.078,i===1?pine:0xd7ad79,'trim',false,.423*i)
  for(let s of [-1,1])m.cyl(x+s*1.21,-3.842,y+2.971,.022,1.921,ink,'metal')
  m.box(x,-3.842,y+1.996,3.279,.11,.121,0x8e6b4c,'metal')
  m.box(x,-3.842,y+1.928,3.257,.084,.022,chalk,'lite')
  m.light(x,-3.85,y+1.87,7.32,4.74)
 }
 m.act(0,-3.77,y+.952,'翻阅住区图册',()=> '总图记载，教师宿舍共有 1057 户，其中 945 户套内面积小于 90 平方米。')
}
function lecture(K,g,y){
 let m=g.sub(0,0,0,'配套近景')
 m.box(0,-6.998,y+.105,12.93,2.819,.21,0xd3b38c,'wood',true)
 m.box(0,-8.19,y+2.094,15.334,.39,3.65,pine,'trim',true)
 for(let i of [-1,1]){
  for(let j=0;j<23;j++)m.box(i*(3.81+j*.172),-7.924,y+2.04,.092,.331,3.801,0xa88355,'wood')
  m.box(i*5.23,-7.363,y+1.727,.471,.376,2.264,ink,'trim',true)
  for(let j of [1.17,2.042])m.box(i*5.23,-7.158,y+j,.332,.05,.442,0x282b2d,'trim')
 }
 m.box(0,-7.845,y+2.084,7.342,.119,3.43,ink,'trim')
 const slide=new T.Group();slide.name='社区大堂 · 放映幕';K.group.add(slide)
 const canvas=typeof document==='undefined'?null:document.createElement('canvas')
 if(canvas){
  canvas.width=1280;canvas.height=640
  const c=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  let page=0
  function show(){
   c.fillStyle=['#1d4645','#352f3b','#e5d3ae'][page];c.fillRect(0,0,1280,640)
   c.fillStyle=['#e5d3ae','#a3c9c3','#225651'][page];c.textAlign='left'
   c.font='500 28px sans-serif';c.fillText('SUSTECH     /     '+String(page+1).padStart(2,'0')+'    •    03',77,89)
   c.font='600 76px "PingFang SC","Noto Sans CJK SC",sans-serif'
   c.fillText(['山居南科','架空花园','云朵下的幼儿园'][page],74,247)
   c.font='400 36px "PingFang SC","Noto Sans CJK SC",sans-serif'
   c.fillText(['五栋住宅，围绕两层花园展开。','沿首层柱廊漫步，走到楼间的树荫下。','沿着起伏的外廊，走过九间活动室。'][page],76,325)
   for(let n=0;n<4;n++){
    c.beginPath();c.moveTo(0,640)
    for(let i=0;i<1300;i+=5)c.lineTo(i,517+n*32+Math.cos((n*24+i)/68)*23+Math.sin(i/142-n*1.33)*41)
    c.lineTo(1280,640);c.closePath();c.fillStyle=['#98b1a7','#748c84','#49695c','#2a4843'][n];c.fill()
   }
   c.fillStyle='#f5c888';c.beginPath();c.arc(1056,176,73,0,2*PI);c.fill()
   tex.needsUpdate=true
  }
  show()
  const mesh=new T.Mesh(new T.PlaneGeometry(7.141,3.226),new T.MeshBasicMaterial({map:tex}))
  mesh.rotation.y=g.a;mesh.position.set(...g.P(0,-7.767,y+2.083));slide.add(mesh)
  m.act(-3.491,-6.536,y+1.377,'切换投影画面',()=>{page=(page+1)%3;show();return ['山居南科','架空花园','云朵下的幼儿园'][page]})
 }
 m.box(-3.491,-6.536,y+.831,.648,.494,1.192,0x957553,'wood',true)
 m.box(-3.491,-6.536,y+1.431,.863,.714,.074,0xc59365,'wood')
 m.box(-3.452,-6.206,y+1.485,.172,.137,.064,0x6ca783,'lite')
 for(let r=0;r<4;r++){
  for(let j of [-1,1]){
   let p=m.sub(3.128*j,-4.23+r*1.516,PI)
   p.box(0,0,y+.209,4.6,.418,.411,ink,'trim',true)
   p.box(0,-.31,y+.609,4.586,.153,.535,0x5a5144,'trim',true)
   for(let i=0;i<6;i++){
    const x=(i-2.5)*.767
    p.box(x,0,y+.45,.736,.668,.141,0x8d6151,'trim')
    p.box(x,-.284,y+.718,.734,.11,.563,0x754e45,'trim')
    p.seat(x,.035,y+.528,0,'在社区大堂就座')
   }
  }
 }
 for(let i of [-1,1])m.light(i*3.36,-4.911,y+3.122,26,9)
 g.spot('教师宿舍 · 社区大堂',[0,1.49,y+1.685],[0,-7.707,y+1.947],'从中间过道走到讲台，按 E 切换投影画面。','室内')
}
function reception(K,g,y){
 let m=g.sub(0,0,0,'配套近景')
 m.box(0,-5.477,y+1.979,12.672,.411,3.853,0xb99875,'wood',true)
 for(let j=-37;j<=37;j++)m.box(j*.168,-5.198,y+1.93,.078,.16,3.85,0xccab87,'wood')
 m.box(0,-5.019,y+2.28,6.302,.239,1.412,pine,'trim')
 m.tag(0,-4.887,y+2.28,6.084,1.265,'教师宿舍服务台','#274942','#f8ddae',0,'SUSTECH    •    RESIDENT SERVICES')
 m.box(0,-3.218,y+.564,7.281,1.38,1.048,0xc0ab92,'stone',true)
 m.box(0,-3.178,y+1.103,7.356,1.486,.11,0xf3efe2,'roof')
 m.box(0,-2.476,y+.128,7.26,.069,.079,chalk,'lite')
 for(let s of [-1,1]){
  m.box(s*1.99,-3.178,y+1.289,.067,.11,.32,steel,'metal')
  m.box(s*1.99,-3.174,y+1.564,.893,.104,.513,ink,'trim')
  m.box(s*1.99,-3.135,y+1.144,.429,.32,.066,steel,'metal')
  m.cyl(s*3.181,-2.857,y+1.35,.432,.45,chalk,'roof')
  m.oval(s*3.18,-2.856,y+1.73,.589,.434,.536,0x73916d,'plant')
  m.light(s*2.291,-2.342,y+3.609,23,8)
  bench(m,s*7.371,-2.294,y,-s*PI/2)
 }
 m.act(0,-2.251,y+1.115,'查看楼层指南',()=> '从右侧楼梯或左侧电梯上楼。楼上有社区大堂、阅览区和露台。')
 g.spot('教师宿舍 · 服务台',[0,.513,y+1.692],[0,-4.671,y+1.767],'走到服务台前按 E 查看楼层指南。','室内')
}
export function service(K){
 const f=K.features[6],g=K.frame(...f.center,-Q,'配套楼'),levels=[.176,4.778,9.382,13.986]
 const lift=g.lift(-10.394,-5.746,2.612,2.629,levels,'教师宿舍配套楼',0,['接待','大堂','阅览','露台'])
 const stair=stairs(g,10.783,-6.94,levels,3.65,4.531)
 for(let j=0;j<4;j++){
  const y=levels[j],top=j===3
  const plan=rounded(.12,-3.394,30.14-(top?1:0),18.042,1.402)
  g.slab(plan,y,.552,cream,'roof',true,j?[lift,stair]:[])
  if(j){
   g.edges(plan,(p,w)=>p.rail([-w/2,0],[w/2,0],y,1.16,steel,1.213,true))
   for(let v of [-11.413,5.093]){
    for(let s of [-1,1])planter(g,s*(j===1?5.93:6.44),v,y,6.398,.99,0)
   }
  }
  if(!top){
   for(let u of [-12.906,-8.624,-4.111,4.11,8.624,12.906])for(let v of [3.481,-9.839])
    g.box(u,v,y+2.071,.571,.572,4.162,cream,'roof',true)
   for(let s of [-1,1]){
    g.glass(s*13.218,-3.418,y,13.612,4.121,PI/2)
    g.glass(s*7.062,3.409,y,12.259,4.121,0,1.531)
   }
   if(j===0){
    g.hinge(0,3.416,y,'配套楼玻璃门',1.711,2.707)
    g.hinge(0,-10.221,y,'临街玻璃门',1.711,2.707,PI)
    for(let s of [-1,1])g.glass(s*7.062,-10.221,y,12.259,4.121,PI)
    for(let v of [3.415,-10.221])g.box(0,v,y+3.387,1.97,.186,1.359,cream,'roof',true)
   }else g.glass(0,-10.221,y,26.41,4.121,PI)
   for(let v of [-11.613,5.052])g.box(0,v,y+4.012,25.489,.068,.054,0xffe8bf,'lite')
   g.box(0,3.59,y+3.529,6.18,.221,.843,pine,'trim')
   g.tag(0,3.718,y+3.517,5.897,.802,['教师宿舍配套楼','社区大堂','阅览区'][j],'#254246','#eee3c8',0,['RESIDENT SERVICES','COMMUNITY HALL','READING LOUNGE'][j])
   g.box(0,-3.37,y+3.935,16.636,13.505,.169,0xf4efe5,'roof')
   for(let n=-8;n<=8;n++)g.box(n*.968,-3.298,y+3.826,.109,13.149,.109,0xd5b593,'wood')
   for(let n of [-2,2])g.box(0,-3.17+n*1.89,y+3.757,16.343,.124,.078,0xfff1dc,'lite')
   g.box(0,-3.429,y+.02,26.428,13.658,.044,0xe3d8c6,j===0?'stone':'wood')
   g.light(-9.816,-.881,y+3.003,16,7);g.light(10.941,-8.311,y+3.021,16,7)
   ;[reception,lecture,lounge][j](K,g,y+.042)
  }
 }
 const y=levels.at(-1),roof=f.footprint.map(g.inv)
 g.slab(roof,19.1,.729,chalk,'roof')
 for(let u of [-7.605,7.889])for(let v of [3.847,-3.367])g.box(u,v,y+2.183,.427,.496,4.423,cream,'roof',true)
 for(let j=-8;j<=8;j++)g.box(j*.853,.948,18.261,.127,5.725,.214,0xcbad8d,'wood')
 g.box(.162,-3.047,16.101,15.844,.382,4.364,0xb8a286,'stone',true)
 for(let s of [-1,1]){
  bench(g,s*3.893,-1.736,y,0,4.103)
  bench(g,s*3.914,-5.516,y,PI,4.103)
  g.light(s*4.01,.27,y+3.56,17,7,false)
  g.tree(s*9.68,2.34,3.791,1,.773,y+.011)
 }
 g.tag(.275,-2.829,16.839,5.161,1.048,'南方科技大学','#b8a286','#253a33',0,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY')
 g.spot('教师宿舍配套楼',[0,14.35,1.749],[0,1.66,5.114],'穿过玻璃门到达服务台。左侧电梯和右侧楼梯可达屋顶。')
 g.spot('教师宿舍 · 阅览区',[-6.053,1.557,11.132],[.733,-5.681,10.473],'可入座阅读，在中桌按 E 翻阅图册。','室内')
 g.spot('教师宿舍 · 屋顶花园',[-.366,-6.348,15.688],[.773,-32.961,13.667],'沿栏杆眺望东侧山林。')
}
