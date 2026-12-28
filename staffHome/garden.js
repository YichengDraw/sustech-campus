import * as T from 'three'
import {terraces} from './paths.js'
import {PI,Q,rect,cream,chalk,bronze,ink,pine,steel,timber} from './kit.js'
import {bench,planter} from './residence.js'

function lamp(g,x,z,y){
 g.box(x,z,y+.408,.208,.207,.804,0x4d524f,'trim',true)
 g.box(x,z,y+.78,.242,.241,.181,0xffe7ba,'lite')
 g.box(x,z,y+.914,.268,.267,.092,0x4d524f,'metal')
 g.light(x,z,y+.737,5.97,4.56,false)
 g.shadow(x,z,y,.884,.885)
}
function terrace(g,x,z,h,sides){
 const t=g.sub(x,z)
 t.box(0,.359,h*.498,16.776,21.34,h,0xbcb7a8,'stone',true)
 t.box(0,.36,h-.045,16.852,21.441,.091,0xe0d5bf,'wall')
 t.flight(0,-12.69,.086,4.281,2.375,h-.086,6)
 t.flight(0,13.349,.08,4.281,2.332,h-.08,6,PI)
 for(let s of [-1,1]){
  const side=sides.find(v=>v[0]===s),v=side?.[1]-z
  if(side){
   for(let [a,b] of [[-10.217,v-1.504],[v+1.504,10.831]])
     t.rail([s*8.291,a],[s*8.291,b],h,1.102,steel,1.451,true)
   t.flight(s*10.644,v,.088,2.982,2.31,h-.088,6,-s*PI/2)
  }else t.rail([s*8.291,-10.217],[s*8.291,10.831],h,1.102,steel,1.451,true)
  for(let v of [-10.231,10.841])t.rail([s*2.151,v],[s*8.295,v],h,1.106,steel,1.551,true)
  for(let j=0;j<3;j++)if(!side||j!==1)planter(t,s*6.516,j*7.18-6.642,h,2.776,5.225,5.966+.694*Math.sin(x+j+s))
  bench(t,s*4.273,-4.11,h,-s*PI/2);bench(t,s*4.273,3.19,h,-s*PI/2)
  for(let v of [-7.847,9.556])lamp(t,s*2.846,v,h)
 }
 // Open shade pavilion and timber trellis.
 for(let x0 of [-4.589,4.589])for(let z0 of [-6.179,2.014,5.927])t.box(x0,z0,h+1.729,.223,.207,3.451,0x434a45,'trim',true)
 for(let s of [-1,1])t.box(s*4.589,0,h+3.477,.243,13.732,.3,steel,'trim')
 for(let j=0;j<33;j++)t.box(0,-6.716+j*.419,h+3.726,10.09,.123,.236,0xe0b888,'wood')
 t.box(0,0,h+3.869,9.85,13.685,.037,0xa8c1be,'pane',true)
 t.box(0,0,h+3.513,.087,13.423,.083,0xffedbc,'lite')
 for(let v of [-4.62,4.62])t.light(0,v,h+3.172,15,8,false)
 return t
}
function gate(g,x,z,y,w,cn,en,a=0){
 const q=g.sub(x,z,a)
 for(let s of [-1,1]){
  q.box(s*(w/2-.62),0,y+1.932,.814,1.341,4.026,cream,'wall',true)
  q.box(s*(w/2-.62),.707,y+1.877,.651,.094,3.661,0x7a6553,'wood')
  q.box(s*(w/2-.62),.77,y+1.899,.082,.087,3.574,0xffe3b8,'lite')
  q.box(s*(w/2-.62),0,y+.113,1.06,1.638,.221,steel,'trim')
  q.light(s*(w/2-1.431),.26,y+2.923,13,6,false)
 }
 q.box(0,0,y+3.915,w+.64,2.817,.768,cream,'roof')
 q.box(0,0,y+3.591,w+.873,3.006,.157,steel,'trim')
 q.box(0,0,y+4.338,w+.941,3.081,.103,0x9b978e,'trim')
 q.tag(0,1.418,y+3.969,w*.613,.637,cn,'#dfd8c8','#24413d',0,en)
 for(let j=-12;j<=12;j++)q.box(j*w*.039,0,y+3.475,w*.0191,2.847,.091,0xae9074,'wood')
}
function easternGate(K,site){
 // The inner road connects at the western end. Use the existing road deck, including its grade.
 const H=(x,z)=>K.H?K.H(...site.XZ(x,z))-K.ground:0
 const y=H(51.26,33.759)
 gate(site,51.26,33.759,y,10.39,'南方科技大学教师宿舍','SUSTECH     •     RESIDENCES',PI)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   if(s===-1&&i>=3)continue
   const z=13.69+i*4.016,x=51.855+s*4.752-.104*(z-24.18)
   site.tree(x,z,5.834+Math.cos(i*s+.801),i%3,.74,H(x,z)-.059)
  }
 }
 site.spot('教师宿舍',[52.464,19.175,H(52.464,19.175)+1.655],[51.236,34.334,y+3.233],'穿过门楼到达教师宿舍。沿环路可去五座门厅，经过花园到社区大堂。','地标',{aliases:['教师保障房','周转公寓','教师宿舍项目']})
 site.spot('教师宿舍 · 鸟瞰',[103.551,-174.12,129.2],[102.706,54.775,40.033],'五座高层住宅、附属幼儿园和配套楼按公布的设计方案复原。','航拍',{fly:true})
}
function gardenGate(K){
 const g=K.frame(...K.features[0].center,.305,'庭院')
 gate(g,20.18,26.41,.102,7.151,'南方科技大学附属幼儿园','SUSTECH     •     KINDERGARTEN',.439)
 const fence=[[26.77,-12.67],[32.722,-11.667],[33.086,8.136],[30.41,18.98],[23.291,25.016]]
 for(let l of [fence,[[17.333,27.78],[13.281,30.12],[7.964,33.68],[-3.677,34.21],[-14.45,30.639]]])
 g.edges(l,(q,w)=>{
  q.box(0,0,.13,w,.37,.426,cream,'wall',true)
  q.rail([-w/2,0],[w/2,0],.348,1.307,0xedece6,.166)
  for(let i=0;i<Math.ceil(w/2.651);i++)q.box(w*(i/Math.ceil(w/2.651)-.5),0,.929,.153,.14,1.681,0x918777,'trim')
 },false)
 const d=g.sub(20.18,26.41,.439)
 d.box(0,-3.197,-.026,6.874,9.703,.216,0xe0d5c3,'stone',true)
 for(let s of [-1,1])lamp(d,s*2.233,-1.768,.094)
 g.spot('附属幼儿园 · 园门',[23.518,32.799,1.726],[19.041,22.337,3.051],'进园后沿彩色活动场走，左侧连廊通往电梯。')
}
function arcade(K,g,u0,u1,V,sign){
 // Two-storey skin shown in the developer's east view. The basement height
 // varies with the bank. At the top, the gallery opens to the common garden.
 const U=(u0+u1)/2,W=u1-u0,N=Math.round(W/4.05),bay=W/N
 const q=g.sub(U,V),D=17.47-V,H=.128
 q.box(0,D/2,-4.614,W,D,8.557,0x968d7b,'stone',true)
 q.box(0,D/2-.055,H-.396,W+.199,D+.313,.792,0xe7e1d4,'wall',true)
 q.box(0,-.252,-.691,W+.234,.474,.076,0x4b524d,'trim')
 q.box(0,-.304,-.741,W+.205,.215,.045,chalk,'lite')
 q.box(0,-.182,-4.27,W+.135,.576,.847,0xc9bda3,'wall')
 q.box(0,-.239,-4.723,W+.116,.321,.062,steel,'trim')
 for(let s of [-1,1]){
  q.box(s*(W/2-.065),D/2,-4.344,.264,D+.364,8.619,0xdad5c7,'wall')
  q.box(s*(W/2-.062),D/2,H+.286,.24,D+.11,.644,0xdfd5c4,'stone',true)
 }
 q.box(0,D/2,4.134,W+.564,D+.789,.953,0xede9dd,'roof',true)
 q.box(0,D/2,4.608,W+.627,D+.855,.105,0xd9d5c9,'trim')
 q.box(0,D/2,3.617,W+.327,D+.543,.121,0x635f59,'trim')
 q.box(0,D*.14,3.539,W-.132,.101,.062,chalk,'lite')
 q.box(0,D*.88,3.539,W-.132,.101,.062,chalk,'lite')
 for(let j=0;j<=N;j++){
  const u=j*bay-W/2
  if(j<N){
   const p=q.sub(u+bay/2,0)
   for(let t of [-2.294,-6.368]){
    p.box(0,-.111,t,bay-.14,.066,3.074,0x5e6567,'window',false,PI)
    p.box(0,-.121,t-.893,bay-.14,.087,.052,ink,'metal')
    p.box(0,-.109,t+1.208,bay-.14,.113,.078,ink,'metal')
   }
   p.box(0,-.244,4.162,.021,.332,.911,0xb1ad9f,'trim')
   p.box(0,-.187,.401,bay+.002,.26,.581,cream,'wall',true)
   p.box(0,-.166,.684,bay+.03,.324,.083,0xd7c9b5,'stone')
   p.glass(0,.022,H,bay,3.43,PI,2.03,.116)
   if((j+sign+1)%3===1){
    bench(p,0,.829,H,0,bay*.681)
    p.light(0,1.522,3.184,9.667,6,false)
   }
   for(let m=0;m<7;m++)p.box((m-3)*bay/7,1.902,3.491,.084,4.123,.126,0xcbb496,'wood')
   if((j+1)%3===0)planter(p,0,.797,H,bay-.449,.907,0)
   if(u+U>94)for(let dx of [-.98,.966]){
    const z=-.865-Math.abs(dx)*.125,y=K.H?K.H(...p.XZ(dx,z))-K.ground:-4
    p.tree(dx,z,1.037+.143*Math.sin(21.16*j+dx),5,1.887,y-.169,false)
   }
   if(j%3===0){
    const h=(K.H?K.H(...p.XZ(0,-.567))-K.ground:-4)
    if(h<-3)p.light(0,-.685,-1.089,12,5,false)
   }
  }
  q.box(u,-.184,-4.21,.239,.341,8.422,0x918779,'trim')
  q.box(u,.024,1.872,.337,.628,3.601,0xddcfbd,'stone',true)
  q.box(u,D-.413,1.857,.354,.45,3.617,0xe7dfcf,'wall',true)
  q.box(u,D-.19,1.961,.086,.071,3.11,0xb2926f,'metal')
  q.box(u,-.309,4.107,.011,.253,.963,0xa9a296,'trim')
 }
 const p=q.sub(-sign*(W/2-bay*.5),0,PI)
 p.box(0,.431,4.069,bay*1.417,.081,.761,0x4d625c,'trim')
 p.tag(0,.479,4.067,bay*1.38,.738,sign>0?'教 师 宿 舍':'社 区 大 堂','#435850','#fff4d9',0,sign>0?'SUSTECH     /     RESIDENCES':'COMMUNITY     HALL')
}

function streetFront(K,g){
 const H=(x,z)=>K.H?K.H(...g.XZ(x,z))-K.ground:-4
 // Two raised shoulders meet the sloping road. Respect the shared sidewalk/road geometry.
 const z=21.993,x=123.819
 g.box(x,z-1.822,-.916,23.654,5.69,2.061,0xc7c1b6,'stone',true)
 for(let s of [-1,1]){
  planter(g,x+s*7.266,z-3.674,.108,8.266,1.472,4.538)
  lamp(g,x+s*2.617,z-2.196,.131)
 }
 // Start behind the curb at the local slope break. Keep the carriageway clear.
 const deck=.114,Z0=9.145,w=3.473,low=H(x,Z0)+.106,L=(deck-low)/1.029
 const steps=Math.ceil((deck-low)/.18),d=L/steps,h=(deck-low)/steps
 g.flight(x,Z0,low,w,L,deck-low,steps,0,2)
 const l=17.428-Z0-L
 g.box(x,17.428-l/2,deck-.332,w+.203,l+.06,.664,0xe0d9cd,'stone',true)
 for(let s of [-1,1]){
  const base=x+s*(w/2+.161)
  g.rail([x+s*w/2,Z0+L],[x+s*w/2,17.472],deck,1.08,steel,.158)
  for(let t=2;t<steps;t++){
   const v=Z0+d*(t+.5),e=low+(t+1)*h
   g.box(base,v,e-.478,.358,d+.012,1.652,0xe2d4c0,'wall')
   g.box(base,v,e+.371,.385,d+.027,.077,0xa5947f,'metal')
   if(t%4===1){
    g.box(base-s*.19,v,e+.183,.032,.156,.097,0x57534d,'metal')
    g.box(base-s*.213,v,e+.18,.019,.125,.047,0xffdd91,'lite')
    if(t%12===1)g.light(base-s*.497,v,e+.452,2.251,2.316,false,0xffdda5)
   }
  }
  const p=g.sub(base+s*.481,Z0+1.041,PI)
  p.box(0,0,low+.383,.724,.948,2.667,0xded5c8,'stone',true)
  p.box(0,.433,low+.648,.639,.122,1.876,0x364740,'trim')
  p.box(0,.517,low+1.487,.554,.057,.063,chalk,'lite')
  p.tag(0,.5,low+1.129,.619,.317,s>0?'教师宿舍':'社区大堂','#364740','#ffeed6')
  p.tag(0,.5,low+.581,.559,.341,'↑','#364740','#ffeed6')
 }
 arcade(K,g,81.843,121.623,12.443,-1)
 arcade(K,g,126.015,167.139,12.754,1)
 // Join the garden at grade, even over the steep southeast return.
 for(let [u,W] of [[103.251,20.043],[151.425,32.114]]){
  g.box(u,19.65,-1.449,W,4.562,3.104,0xe1d8c9,'wall',true)
  g.box(u,19.652,.092,W+.024,4.578,.044,0xded5c6,'porcelain')
 }
 // Low glazed galleries flanking the civic entrance.
 for(let [u,v,W]of [[101.837,24.929,13.336],[141.889,26.869,7.751]]){
  const p=g.sub(u,v)
  p.box(0,0,.017,W,5.013,.231,0xd2c8b5,'stone',true)
  p.box(0,0,4.15,W+.692,5.451,.459,cream,'roof',true)
  p.box(0,0,4.436,W+.713,5.473,.184,0xaaa9a1,'trim')
  for(let s of [-1,1]){
   p.box(s*(W*.5-.541),0,1.98,.421,4.73,3.923,cream,'wall',true)
   p.box(s*(W*.5-.539),0,.506,.649,4.794,.937,0x817e74,'stone')
  }
  p.glass(0,-2.236,.133,W-.862,3.81,PI)
  p.box(0,1.71,1.89,W-.793,.33,3.67,0x796e5b,'trim',true)
  for(let j=0;j<W*3;j++)p.box(j*.326-W*.46,1.441,2.001,.072,.174,3.728,0xcfa575,'wood')
  for(let j=0;j<W*.26;j++){
   p.box(j*3.32-W*.313,0,3.797,2.78,.118,.091,chalk,'lite')
   p.light(j*3.32-W*.313,0,3.461,16,6,false)
  }
  planter(p,0,-1.716,4.538,W-.77,1.113,0)
 }
}

export function garden(K){
 const g=K.frame(599,-652,-Q,'庭院')
 // Distinct plaza slabs terminate at the fire lane. Its asphalt and curbs belong to the main terrain.
 const pads=[[115.421,52.61,120.737,3.914],[124.047,46.463,30.652,10.266],[85.61,46.635,41.68,8.714],[156.907,49.418,34.673,5.845],[87.821,64.55,101.765,2.89],[157.99,66.189,36.48,2.62],[103.777,96.406,127.416,2.701]]
 pads.forEach(([x,z,w,d],i)=>{
  g.box(x,z,-.054+i*.002,w,d,.232,0xd9d6c9,'stone',true)
  for(let s of [-1,1])g.box(x,z+s*(d*.5-.218),.089,w-.04,.139,.016,0x989988,'trim')
 })
 for(let [x,z,w,d]of [[53.914,68.737,6.222,8.518],[108.815,69.972,7.351,9.021],[159.574,70.158,7.239,9.84],[61.762,46.76,8.244,9.021],[79.754,47.12,6.145,8.728],[80.069,80.124,21.617,30.589],[133.374,80.542,22.851,32.347]]){
  g.box(x,z,-.048,w,d,.226,0xe5dac5,'stone',true)
 }
 terrace(g,...terraces[0])
 const quiet=terrace(g,...terraces[1])
 quiet.spot('教师宿舍 · 架空花园',[0,-8.622,2.665],[-.913,7.272,2.653],'拾级上到花园，在树荫下坐下。')
 for(let x of [59.62,69.228,91.253,99.6,114.037,132.585,142.288,168.133]){
  planter(g,x,47.666,.081,5.09,3.22,6.347+1.813*K.rand())
  bench(g,x,50.067,.077)
  lamp(g,x+2.258,49.872,.074)
 }
 for(let x of [42.269,60.127,96.554,113.56,150.185,168.774]){
  const v=x>135?66.125:65.431
  planter(g,x,v,.091,3.711,2.492,4.848,0xd4c5a9)
  lamp(g,x+2.514,v-.56,.1)
 }
 for(let x of [45.242,60.471,96.516,114.371,151.921,169.03]){
  g.tree(x,95.82,5.72+1.606*K.rand(),Math.floor(K.rand()*3),.84,.068)
  for(let i=0;i<5;i++)g.tree(x+.82*(i-2),95.101,.96+.347*K.rand(),5,1.67,.067,false)
  lamp(g,x+2.058,96.301,.091)
 }
 for(let [x,z]of [[97.821,35.655],[101.6,31.31],[105.665,39.074],[142.311,36.534],[141.365,44.373],[57.923,40.694],[63.653,39.771],[36.483,83.317],[37.11,70.741],[94.375,76.853],[149.194,88.762],[159.902,24.448],[151.553,24.792],[168.631,26.005]]){
  g.tree(x,z,6.155+K.rand()*3.15,Math.floor(K.rand()*3),.856,.02)
  for(let i=0;i<6;i++)g.tree(x+1.211*Math.cos(i*1.047),z+.983*Math.sin(i*1.047),.79+K.rand()*.54,5,1.191,0,false)
 }
 for(let x of [158.172]){
  const p=g.sub(x+8.961,78.102,PI/2)
  bench(p,0,0,.154)
 }
 gardenGate(K)
 easternGate(K,g)
 streetFront(K,g)
}
