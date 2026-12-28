import {southernApron} from '../verges.js'
import {D,H,T,rng,point,spawn,landmarkGroup,standard} from '../../src/base.js'
import {Batch,Soup} from '../../src/geom.js'
import {boom,retract,bollard,cone} from '../kit.js'
import {traffic,cabinet,wall,fence,canopy} from './edges.js'
import {ramp,island,tap,wayfinding,laneArrow,crossing,grate,easel} from './passages.js'
import {sheet} from './markings.js'
import {kiosk} from './kiosk.js'
import {clearApproach,shadow,garden} from './detail.js'

// +v points out of campus. Calibration uses each vehicular approach, not the
// normal of the adjacent north-south campus road.
export const westGates=[
 {n:6,a:-2.002,eye:[1.072,11.112,1.664],target:[2.017,1.25,1.482],
  desc:'大学路与卓越路交会处。岗亭外侧的人行道通往南科一路。'},
 {n:7,a:-1.602,eye:[-1.713,7.094,1.672],target:[-2.044,-1.941,1.485],
  desc:'台州楼西侧。沿岗亭北侧步道进校，向前走到大学路。'},
 {n:8,a:-1.432,eye:[.865,9.838,1.65],target:[1.627,-.12,1.381],
  desc:'沿创业路向东走，通往行政楼。伸缩门侧边留有步行通道。'}
]
export function location(g){
 const name='六七八'[g.n-6]+'号门'
 const [x,z]=D.g.poi.find(o=>o.t==='gate'&&o.name===name).p
 const G=(u,v,h=0)=>{const [X,Z]=point(x,z,g.a,u,v);return [X,H(X,Z)+h,Z]}
 return {...g,name,x,z,G}
}
const arm={base:0xb17735,color:0xf2bc47,stripe:0xd69727,height:1.039,maxAngle:1.463}
function six(c){
 const {G,b,a}=c
 southernApron(c)
 kiosk(c,3.927,2.99)
 ramp(c,5.606,4.194,1.755,6.545)
 tap(c,5.595,3.141,1.35)
 wall(c,[6.473,3.832],[8.56,4.607],2.366,true)
 wall(c,[-8.868,-.272],[-5.972,.478],2.382)
 fence(c,[-21.21,-2.679],[-8.868,-.272])
 fence(c,[8.56,4.607],[21.66,10.4])
 cabinet(c,-8.457,-1.117)
 traffic(c,'exit',-6.689,-.396,Math.PI-1.023)
 traffic(c,'cross',-10.319,-1.658)
 ramp(c,-4.639,.652,2.304,4.154)
 tap(c,-4.738,.505,1.774,true)
 canopy(c,-4.608,1.729,2.588,2.579,false)
 for(let s of [-1,1]){
  let x=3.009*s,z=1.845
  boom(b,G(x,z,.012),a,-s,2.977,arm);shadow(c,x,z,.749,.779)
  laneArrow(c,1.395*s,2.059,1)
 }
 for(let z of [1.439,2.629,3.835]){cone(b,G(.014,z),{h:.565});shadow(c,.014,z,.467,.46)}
 easel(c,-3.268,2.932,'slow')
 grate(c,2.791,.529)
 wayfinding(c,1.128,-12.854)
 crossing(c,-330.626,14.111,1.025,7.326)
}
function seven(c){
 const {G,b,a}=c
 island(c,-3.486,-2.444,1.777,3.543)
 // Make the full 64 cm navigation sample centred at z=283.88 clear
 // of the reader and its base. Keep the wall-side reader in place.
 kiosk(c,-3.414,-2.382)
 ramp(c,-5.206,-2.281,1.712,6.341)
 // Continue the paving beneath the booth apron to the red cycle track.
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const x=-4.35+i*.419,z=-.689+j*.455
  const p=(du,dv)=>G(x+du,z+dv,.043)
  c.tiles.quad(p(0,0),p(0,.449),p(.414,.449),p(.414,0),0xbabdb8,.19,.176,z/2.36,x/2.36)
 }
 tap(c,-5.079,-1.835,1.586)
 wall(c,[-8.614,-.337],[-6.108,-.464],2.383,true)
 wall(c,[3.616,-.728],[6.654,-.946],2.347)
 fence(c,[-20.227,.115],[-8.614,-.337])
 fence(c,[6.654,-.946],[20.533,-1.3])
 cabinet(c,3.926,-2.319)
 traffic(c,'entry',3.135,-2.474)
 canopy(c,4.908,-4.068,2.518,2.267,true)
 easel(c,3.19,-3.154,'slow')
 easel(c,3.248,-3.843,'code')
 for(let s of [-1,1]){
  boom(b,G(s*2.337,-1.452,.01),a,-s,2.296,arm);shadow(c,s*2.337,-1.452,.719,.762)
  laneArrow(c,s*1.174,-3.726,-1)
 }
 for(let z of [-1.251,-2.195,-3.179]){cone(b,G(0,z),{h:.534});shadow(c,0,z,.448,.441)}
 grate(c,2.551,-4.628)
 crossing(c,-483.481,294.397,-1.574,6.482)
 for(let v of [-.59,-1.68])bollard(b,G(3.07,v),{r:.104,h:.527,band:0xe4923c})
}
function eight(c){
 const {G,b,a}=c
 island(c,6.719,-2.255,1.75,3.532)
 kiosk(c,6.709,-2.251)
 wall(c,[7.687,-.385],[11.311,-.24],2.24,true)
 wall(c,[-10.29,-.722],[-7.512,-.564],2.14)
 fence(c,[-14.565,-1.151],[-10.29,-.722])
 fence(c,[11.311,-.24],[21.41,.215])
 cabinet(c,8.916,-1.045)
 retract(b,G(-5.631,-.382,.019),a,1,9.367,{height:1.426,parked:1.659,color:0xbbc4c1})
 for(let d of [-1,1])for(let i=0;i<14;i++){
  const u=-5.57+i*.67,v=-.382+d*.216
  b.beam('steel',G(u,v,.014),G(u+.669,v,.014),.016,.048,0xadaea8,false)
 }
 ramp(c,4.776,-.201,1.827,7.885,true)
 shadow(c,-4.796,-.382,1.936,1.149)
 tap(c,4.795,-.884,1.525)
 ramp(c,-6.523,-.69,1.58,3.669,true)
 for(let v of [-1.994,1.111]){
  bollard(b,G(3.822,v),{band:0xd75b2b})
  bollard(b,G(-3.897,v),{band:0xd75b2b})
 }
 grate(c,3.373,-3.085);grate(c,-3.092,3.211)
 // Continuous curb return behind the southern pedestrian access.
 for(let i=0;i<12;i++){
  const u=5.934+i*.537
  b.beam('white',G(u,-4.224,.065),G(u+.53,-4.224,.065),.181,.203,0xbab5ad,false)
 }
}
export function west(parent){
 for(const gate of westGates){
  const c=location(gate)
  const {n,x,z,G,name,eye,target,desc}=c
  const b=new Batch(name+' · 南科一路')
  clearApproach(c)
  Object.assign(c,{b,ink:new Soup(),tiles:new Soup(),paint:new Soup(),fine:new Batch(name+' · 门前绿篱'),
    green:new Soup(),litter:new Soup(),random:rng(n*203)})
  ;({6:six,7:seven,8:eight})[n](c)
  garden(c)
  b.group.add(c.ink.toMesh(sheet(),false))
  const path=standard('西门 · 坡道砖',0xffffff,.863,.023,{vertexColors:true,map:D.tex.slabs,normalMap:D.tex.slabsN,normalScale:new T.Vector2(.27,.27)})
  path.color.setRGB(3.36,3.721,4.242)
  b.group.add(c.tiles.toMesh(path,false))
  if(c.paint.p.length)b.group.add(c.paint.toMesh('white',false))
  parent.add(b.flush());landmarkGroup(b.group,x,z,231)
  spawn(name,...G(...eye),...G(...target),'校门',{desc})
 }
}
