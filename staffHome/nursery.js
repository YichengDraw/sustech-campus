import {flagCourt} from './play.js'
import * as T from 'three'
import {PI,Q,rect,cream,chalk,bronze,ink,pine,steel,timber} from './kit.js'
import {artWall,artTable,plant} from './studio.js'
import {bench,planter} from './residence.js'
const palette=[0x9ab6ac,0xdeb478,0xd38367,0x8eacb9,0xc7c686,0xc9a8a6],white=0xfaf9f5
const ring=(u,v,r,steps=24)=>Array.from({length:steps},(_,j)=>[u+r*Math.cos(2*PI*j/steps),v+r*Math.sin(2*PI*j/steps)])
const cloud=(points,n)=>new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal')
 .getSpacedPoints(n).slice(0,n).map(p=>[p.x,p.z])
const soften=(points,s=.49)=>points.flatMap(([x,z],i)=>{
 const from=points[(i-1+points.length)%points.length],to=points[(i+1)%points.length]
 return [from,to].map(([u,v])=>{let t=Math.min(.3,s/Math.hypot(x-u,z-v));return [x+(u-x)*t,z+(v-z)*t]})
})
export function stairs(g,u,v,levels,width=3.38,run=4.49){
 // Landing at z=v. First flight starts here, the second returns beside it.
 const a=g.sub(u,v),w=width/2-.083
 for(let j=0;j<levels.length-1;j++){
  let y=levels[j],rise=(levels[j+1]-y)/2,n=Math.ceil(rise/.178)
  a.flight(-width/4,0,y,w,run,rise,n);a.flight(width/4,run,y+rise,w,run,rise,n,PI)
  a.box(0,run+.804,y+rise-.096,width,1.646,.192,cream,'stone',true)
  a.rail([-width/2,run+1.571],[width/2,run+1.571],y+rise,1.1,steel,.137)
 }
 for(let j=1;j<levels.length;j++){
  a.rail([-width/2,0],[-width/2,run+1.65],levels[j],1.147,steel,.137)
  a.rail([width/2,0],[width/2,run+1.65],levels[j],1.147,steel,.137)
  a.rail([-width/2,run+1.65],[width/2,run+1.65],levels[j],1.147,steel,.137)
 }
 a.rail([-width/2,-.036],[0,-.036],levels.at(-1),1.14,steel,.137)
 return rect(u,v+(run+1.65)/2,width,run+1.65)
}
function frontFrame(g,y,w){
 const r=.86
 for(const s of [-1,1]){
  const x=s*(w*.5+.045)
  g.box(x,0,y+1.028,.128,.19,2.056,0xd4b287,'trim')
  g.box(x+s*.195,0,y+1.915,.28,.32,3.83,white,'roof')
  let curve=[]
  for(let j=0;j<=10;j++)curve.push([x-s*r+s*r*Math.cos(j*PI/20),2.056+r*Math.sin(j*PI/20)])
  // Arched eyebrow under the continuous white fascia, built in vertical section.
  const points=curve.concat([[x-s*r,3.41],[x+s*.08,3.41],[x+s*.08,2.056]])
  const geo=new T.ExtrudeGeometry(new T.Shape(points.map(p=>new T.Vector2(...p))),{depth:.146,bevelEnabled:false})
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:white}))
  o.position.set(...g.P(0,0,y));o.rotation.y=g.a
  // The frame shares the static curved trim batch for the entire school.
  g.arch.push(o)
  const path=new T.CatmullRomCurve3(curve.map(([x,y])=>new T.Vector3(x,y,.159)))
  const rim=new T.Mesh(new T.TubeGeometry(path,10,.061,7,false),new T.MeshStandardMaterial({color:0xd4b287}))
  rim.position.copy(o.position);rim.rotation.y=g.a;g.lip.push(rim)
 }
 g.box(0,.128,y+2.916,w-2*r+.14,.137,.127,0xd4b287,'trim')
 g.box(0,0,y+3.145,w-2*r+.15,.236,.398,white,'roof')
}
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
function classroom(K,g,y,index,arch,lip){
 const tint=palette[index%palette.length],title=['小','中','大'][Math.floor(index/3)]+['一','二','三'][index%3]+'班'
 const room=g.sub(0,0,0,'幼儿园近景')
 room.box(0,-7.72,y+.025,11.59,10.74,.05,0xe9ceac,'ash')
 room.box(0,-12.901,y+1.944,11.6,.21,3.84,cream,'roof',true)
 room.box(0,-12.754,y+.71,11.47,.095,1.407,tint,'trim')
 room.box(0,-12.606,y+1.694,5.71,.179,2.09,0xd0a777,'ash')
 room.box(0,-12.485,y+1.701,5.51,.091,1.887,pine,'shade')
 room.tag(0,-12.42,y+1.706,5.37,1.64,['一、二、三，数星星','一起画彩虹','小小音乐家','树叶的颜色','小鸟的家','一起来种花','我们的校园','认识太阳系','小小建筑师'][index],'#355951','#f6f0d5',0,['1           2           3           4           5','RED     ORANGE     YELLOW     GREEN','DO     RE     MI     FA     SOL'][index%3])
 room.box(0,-12.339,y+.803,5.66,.197,.079,0xd6b985,'wood')
 for(let j=0;j<3;j++)room.box(1.7+j*.188,-12.281,y+.855,.139,.022,.025,palette[j],'trim')
 room.box(0,-2.39,y+3.586,11.77,.31,.708,white,'roof',true)
 room.box(-4.399,-2.36,y+1.696,2.48,.252,3.316,white,'roof',true)
 room.glass(-2.428,-2.39,y,1.482,3.293,0,1.28)
 room.hinge(-1.005,-2.391,y,title+'玻璃门',1.369,2.62)
 room.box(-1.005,-2.391,y+2.966,1.368,.139,.699,steel,'trim',true)
 room.tag(-1.005,-2.305,y+2.964,1.323,.413,title,'#51665e')
 room.glass(2.433,-2.39,y,5.52,3.293,0,1.269)
 room.box(5.497,-2.385,y+1.671,.615,.324,3.349,white,'roof',true)
 const gate=g.sub(1.044,-2.187);gate.arch=arch;gate.lip=lip;frontFrame(gate,y,8.422)
 // The narrow window in each solid spandrel is recessed.
 room.box(-4.355,-2.195,y+1.75,1.765,.12,1.525,bronze,'trim')
 room.box(-4.355,-2.108,y+1.75,1.569,.076,1.337,0x496178,'shade')
 room.box(-4.355,-2.057,y+1.75,.064,.061,1.346,ink,'trim')
 for(let j=0;j<7;j++)room.box(-4.355,-2.19,y+2.78+.088*j,2.09,.21,.042,0xbfc2bd,'metal')
 room.box(-5.698,-7.625,y+1.933,.181,10.686,3.841,cream,'roof',true)
 if(index%3===2)room.glass(5.742,-7.625,y,10.773,3.836,PI/2)
 const shelf=room.sub(-5.331,-7.971,PI/2)
 shelf.box(0,0,y+.699,6,.508,1.297,0xc99868,'ash',true)
 for(let j=0;j<8;j++)for(let l=0;l<3;l++){
  let x=(j-3.5)*.737,h=y+.306+.399*l
  shelf.box(x,.258,h,.671,.051,.337,0x8d6747,'shade')
  shelf.box(x,.317,h-.059,.546,.236,.196,palette[(l+j)%6],'trim')
  shelf.box(x,.439,h-.023,.122,.01,.034,cream,'trim')
 }
 for(let i of [-1,1])for(let j of [-1,1]){
  const p=room.sub(i*2.483,-7.763+j*1.989)
  p.shadow(0,0,y+.051,2.947,2.951)
  p.disk(0,0,y+.618,1.688,.089,0xffe9c8,'ash',true)
  p.disk(0,0,y+.565,1.652,.039,0xb7895c,'trim')
  p.cyl(0,0,y+.084,.712,.071,0xd3ad80,'trim')
  p.cyl(0,0,y+.301,.327,.607,0xe5ccb2,'trim',true)
  for(let m=0;m<4;m++){
   const a=m*PI/2+PI/4,ch=p.sub(Math.sin(a)*1.137,Math.cos(a)*1.137,a)
   ch.soft(0,0,y+.337,.486,.476,.091,tint,'trim')
   ch.shadow(0,0,y+.052,.93,.907)
   for(let s of [-1,1])for(let t of [-1,1])ch.box(s*.177,t*.172,y+.18,.045,.048,.262,0xca9d63,'ash')
   K.colliders.push({center:ch.P(0,0,y+.19),size:[.41,.326,.398],yaw:ch.a})
   ch.soft(0,.207,y+.583,.479,.067,.276,tint,'trim')
   for(let s of [-1,1])ch.box(s*.177,.19,y+.397,.045,.047,.169,0xb89462,'ash')
   if(m===0||m===3)ch.seat(0,0,y+.388,PI,'坐小木椅')
  }
  artTable(p,y,tint,index,i,j)
  p.cyl(.104,.11,y+.75,.185,.174,tint,'trim')
  p.cyl(.104,.11,y+.838,.195,.018,0xf1dbb3,'trim')
  p.cyl(.104,.11,y+.848,.168,.005,0x504431,'shade')
  p.box(-.406,-.124,y+.7,.328,.28,.064,white,'trim',false,.36)
  p.box(-.406,-.124,y+.74,.337,.286,.033,palette[(index+1)%6],'trim',false,.36)
  p.cyl(0,0,y+3.781,.754,.105,white,'lite')
  p.light(0,0,y+3.413,8.94,6.398,true,0xffedd7)
 }
 room.light(0,-7.25,y+3.41,8.4,7.5)
 room.box(0,-12.686,y+.123,11.494,.094,.141,0xd3a77e,'ash')
 room.box(-5.593,-7.68,y+.123,.093,10.148,.141,0xd3a77e,'ash')
 room.box(5.612,-7.68,y+.123,.093,10.148,.141,0xd3a77e,'ash')
 artWall(K,room,y,index)
 plant(room,4.908,-3.152,y+.055,.736)
 if(index%3!==2)plant(room,4.893,-10.838,y+.055,.914)
 if(index===0){
  room.toy(-2.042,-6.066,y+.794,'珊瑚色积木',0xe88661,.259)
  room.toy(-2.053,-6.05,y+1.046,'黄色积木',0xffcc54,.238)
  room.toy(-2.313,-5.305,y+.785,'海蓝色积木',0x599cb1,.241)
  room.toy(-2.641,-5.291,y+.785,'绿色积木',0x679283,.24)
  room.spot('附属幼儿园 · 小一班',[.08,-3.97,y+1.725],[0,-11.8,y+1.041],'可拿起桌上的彩色积木，也可以在小木椅上坐下。','室内')
 }
}
// Cut the opening exactly at the bridge handrails, where each side intersects
// the curved fascia. Whole-segment removal used to leave a shoulder-width gap.
function balcony(g,ring,y,h,pitch,opening,mainWing,joins){
 const left=-13.481,right=-9.953
 g.edges(ring,(p,w,i)=>{
  const a=ring[i],b=ring[(i+1)%ring.length],x=a[0],X=b[0],v=(a[1]+b[1])*.5
  function section(a,b){
   if(Math.hypot(a[0]-b[0],a[1]-b[1])>.018)g.rail(a,b,y,h,white,pitch)
  }
  if(!opening||v<1||v>14||mainWing&&v>8||Math.max(x,X)<left||Math.min(x,X)>right){
   section(a,b);return
  }
  for(let bound of [left,right]){
   if((x-bound)*(X-bound)>0)continue
   const stop=[bound,a[1]+(b[1]-a[1])*(bound-x)/(X-x)]
   joins[bound][mainWing?0:1]=stop
   const outside=bound===left?x<X:x>X
   section(outside?a:b,stop)
  }
 })
}
export function nursery(k){
 const joins={[-13.481]:[],[-9.953]:[]}
 const f=k.features[0],g=k.frame(...f.center,.305,'幼儿园'),ring0=f.footprint.map(g.inv)
 const arch=[],lip=[],levels=[.162,4.607,9.054,13.5]
 const main=cloud([ring0[0],...ring0.slice(1,4),...ring0.slice(18)],108)
 const wing=cloud(ring0.slice(5,18),66)
 const stair=stairs(g,-14.27,-11.225,levels,3.45,4.493)
 const shaft=g.lift(-11.106,-7.695,2.517,2.685,levels,'附属幼儿园')
 for(let n=0;n<4;n++){
  const y=levels[n],crown=n===3
  g.slab(main,y,n?.517:.479,white,'roof',true,n?[stair,shaft]:[])
  g.slab(main,y+.011,.014,0xf8f7f1,'porcelain',false,n?[stair,shaft]:[])
  if(n)balcony(g,main,y,1.194,.127,n===1,true,joins)
  for(let u of [-16.683,-9.73,1.879,13.541,24.827]){
   if(crown)continue
   for(let v of [-15.773,-2.963])g.cyl(u,v,y+1.989,.429,4.152,white,'roof',true)
  }
  if(!crown){
   g.glass(4.36,-16.64,y,40.965,3.953,PI,1.68,.329)
   g.box(3.887,-16.669,y+.342,40.37,.136,.686,0xd9dad1,'roof',true)
   for(let j=0;j<3;j++)classroom(k,g.sub(-3.687+j*11.684,0),y,n*3+j,arch,lip)
   g.box(7.956,-7.83,y+3.871,34.949,10.548,.114,0xf6f4ee,'roof')
   g.box(-17.19,-10.145,y+1.944,.196,12.751,3.948,white,'roof',true)
   g.box(-14.343,-3.592,y+1.74,2.77,.163,3.432,palette[n],'roof',true)
   g.tag(-14.343,-3.482,y+2.225,2.23,.736,'附属幼儿园','#476d68','#fffae4',0,(n+1)+'F    •    KINDERGARTEN')
   g.light(-11.774,-3.161,y+3.2,13,6)
   for(let j=0;j<6;j++){
    g.cyl(-8+j*5.885,-.514,y+3.875,.434,.129,chalk,'lite')
    g.light(-8+j*5.885,-.514,y+3.41,7.2,5.5,false)
   }
  }
 }
 for(let [set,col]of [[arch,white],[lip,0xd4b287]]){
  const geo=mergeGeometries(set.map(o=>{o.updateMatrix();return o.geometry.applyMatrix4(o.matrix)}))
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:col}));m.receiveShadow=true;k.group.add(m)
 }
 const Y=levels[3]
 g.slab(soften(rect(4.327,-11.168,30.122,11.756)),18.20,.43,white,'roof')
 g.glass(4.477,-16.628,Y,29.12,4.221,PI)
 for(let u of [-10.139,19.116])g.glass(u,-11.191,Y,10.897,4.27,PI/2)
 g.glass(7.088,-5.763,Y,24.04,4.234)
 g.glass(-8.46,-5.763,Y,3.343,4.234)
 g.box(-5.88,-5.758,Y+3.46,1.882,.17,1.544,white,'roof')
 g.box(4.55,-11.149,Y+.021,28.97,10.564,.042,0xe8c897,'wood')
 for(let u of [-4,5.16,14.2]){
  g.light(u,-11,Y+3.375,19,8.8)
  g.box(u,-11,Y+4.078,3.823,.521,.098,white,'lite')
  bench(g,u,-15.194,Y+.048)
 }
 g.tag(3.887,-5.652,Y+3.175,3.516,.536,'多功能活动室','#476d68')
 // Offset circular roof openings in the cloud-like shade canopy.
 const awning=cloud([[-5.59,-4.68],[.02,-6.58],[5.03,-5.646],[13.41,-6.488],[17.551,-4.1],[17.416,1.856],[12.05,3.133],[7.081,2.55],[2.11,3.45],[-4.185,2.511],[-6.041,-.58]],74)
 let holes=[]
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)holes.push(ring(-3.68+i*3.686+j*.554,j?-.014:-3.189,1.091+Math.sin(i*2.418+j)*.313))
 g.slab(awning,17.416,.617,white,'roof',true,holes)
 for(let x of [-4.822,4.457,14.603])g.cyl(x,1.106,Y+1.676,.366,3.359,white,'roof',true)
 g.spot('附属幼儿园 · 云廊',[-11.63,.58,Y+1.686],[6.19,-1.186,Y+2.41],'透过圆形天窗看光落在露台上。电梯和楼梯都能回到一楼。')
 g.spot('附属幼儿园 · 连廊',[-11.636,.023,6.282],[8.955,-1.462,6.415],'沿白色曲面外廊可以走到各班活动室。')
 // Western activities wing: two levels joined to the nursery by the elevated covered passage.
 for(let i=0;i<3;i++){
  const y=[.162,4.607,9.75][i]
  g.slab(wing,y,.494,white,'roof')
  g.slab(wing,y+.011,.014,0xf8f7f1,'porcelain',false)
  if(i)balcony(g,wing,y,1.194,.131,i===1,false,joins)
  if(i<2)for(let u of [-18.473,-9.271,-2.49])for(let v of [14.38,25.463])g.cyl(u,v,y+2.371,.561,4.81,white,'roof',true)
 }
 const y=levels[1]
 g.box(-11.711,7.81,y-.194,3.66,10.48,.37,white,'roof',true)
 g.box(-11.711,7.81,y+.001,3.66,10.48,.015,0xf5f4eb,'porcelain')
 g.box(-11.711,7.81,y+4.3,3.87,10.48,.313,white,'roof')
 for(let i of [-1,1]){
  const u=-11.717+i*1.764
  const [from,to]=joins[u.toFixed(3)]
  g.rail(from,to,y,1.194,white,.13)
  for(let t of [from[1],to[1]])g.cyl(u,t,y+.601,.071,1.195,0xdbdcd5,'trim')
  g.box(u-i*.109,8.054,y+.013,.035,to[1]-from[1],.024,0xb39d7f,'trim')
  g.cyl(u,7.829,y+2.069,.17,4.186,white,'roof',true)
 }
 g.glass(-15.739,15.597,y,5.405,4.657)
 g.glass(-6.328,15.597,y,7.644,4.657)
 g.glass(-18.451,20.795,y,10.399,4.657,PI/2)
 g.glass(-2.487,20.795,y,10.399,4.657,PI/2)
 g.glass(-10.463,25.947,y,15.976,4.657,PI)
 g.box(-10.47,20.708,y+.023,15.731,10.008,.046,0xefcb99,'wood')
 for(let u of [-14.61,-6.91]){
  g.box(u,20.752,y+4.476,4.381,.338,.129,white,'lite')
  g.light(u,20.752,y+3.926,17,8.6)
  for(let j=0;j<4;j++)g.box(u-2.435+1.654*j,20.845,y+.113,1.019,3.683,.154,palette[j],'trim',true)
 }
 g.spot('附属幼儿园 · 活动楼',[-11.611,18.05,6.337],[-11.73,2.366,6.281],'走过空中连廊，右侧有电梯通往四层露台。')
 bench(g,-15.238,19.4,.162,PI/2);bench(g,-15.238,22.524,.162,PI/2)
 playground(g)
 flagCourt(k,g)
}
function playground(g){
 g.slab([[ -17,2.9],[21,1.5],[31,1.5],[31,10],[22,22.1],[6.952,30],[-6.88,25.5],[-17,20]],.096,.314,0xe6dacc,'stone')
 const court=cloud([[3.46,6.166],[9.18,4.372],[15.067,5.518],[22.972,3.993],[26.431,8.751],[22.452,16.636],[14.413,19.813],[11.169,23.361],[5.183,22.774],[1.947,17.451]],62)
 g.slab(court,.119,.032,0x819f99,'shade',false)
 g.slab(ring(14.958,12.576,5.04,42),.13,.017,0xe8b68d,'shade',false)
 g.slab(ring(14.958,12.576,4.814,42),.141,.018,0xd4815f,'shade',false)
 for(let i=0;i<9;i++){
  const a=i*PI/4.5
  g.cyl(14.958+Math.sin(a)*3.645,12.576+Math.cos(a)*3.645,.162,.42,.042,0xe8dbae,'trim')
 }
 for(let i=0;i<6;i++){
  g.cyl(5.94+Math.sin(i*1.631)*.371,8.335+i*2.113,.275+i*.012,1.176,.274+i*.026,palette[i],'trim',true)
 }
 g.toy(15.1,12.32,.299,'彩色皮球',0xf1b14f)
 for(let i=0;i<4;i++)g.box(-6.591+i*1.226,12.4,.114,.1,15.574,.026,0xeae4db,'trim')
 for(let i=0;i<3;i++)g.box(-4.756,5.318+i*6.855,.124,3.717,.095,.027,0xeae4db,'trim')
 planter(g,9.455,26.498,.096,4.7,1.71,5.2)
 bench(g,9.318,24.798,.096,PI)
 for(let j=0;j<4;j++)g.tree(27.45+j*.47,7.122+j*3.461,4.83+j*.45,j%3,.842,.069)
 g.spot('附属幼儿园',[11.432,21.491,1.802],[4.425,-3.879,7.549],'沿起伏的外廊走进活动室。可在庭院里捡球、投球。','建筑',{aliases:['幼儿园','教师宿舍幼儿园']})
 g.spot('附属幼儿园 · 活动场',[14.969,14.345,1.855],[15.021,11.83,.54],'按 E 拿起皮球，朝向空地再按 E 抛出。','运动')
}
