import {PI,Q,rect,cream,chalk,bronze,ink,pine,steel,timber} from './kit.js'

export function bench(g,x,z,h,a=0,w=2.27){
 const p=g.sub(x,z,a)
 for(let s of [-1,1])p.box(s*w*.35,0,h+.187,.09,.49,.366,ink,'trim')
 for(let j=-2;j<=2;j++)p.box(0,j*.115,h+.408,w,.103,.078,0xbf875c,'wood')
 for(let j=0;j<3;j++)p.box(0,-.234,h+.55+j*.113,w,.066,.093,0xc18c64,'wood')
 for(let s of [-1,1])p.box(s*w*.35,-.278,h+.58,.064,.058,.55,ink,'trim')
 p.box(0,0,h+.19,w-.24,.37,.32,0x54534a,'shade',true)
 p.shadow(0,0,h,1.65*w,1.29)
 p.seat(-w*.218,0,h+.46,0,'坐在木椅上');p.seat(w*.218,0,h+.46,0,'坐在木椅上')
}
export function planter(g,x,z,h,w,d,ht=5.66,clr=cream){
 let p=g.sub(x,z)
 p.box(0,0,h+.182,w-.12,d-.12,.364,0x74746a,'shade')
 p.box(0,0,h+.29,w,d,.35,clr,'wall',true)
 p.box(0,0,h+.496,w+.07,d+.07,.078,0xe5d9c8,'stone')
 p.box(0,0,h+.538,w-.23,d-.23,.024,0x574531,'shade')
 p.shadow(0,0,h,w*1.923,d*1.953)
 if(ht)p.tree(-w*.06,0,ht,ht>6?2:1,.89,h+.51)
 for(let j=0;j<Math.ceil(w/.86);j++)p.tree(-w*.43+j*.81,.28*Math.sin(3.81*j),.69+.18*Math.cos(.37*j+x),5,1.37,h+.51,false)
}
// Entrance axes from the five residential arrows in AW-S-0201. The final
// value is a camera setback from the lobby centre on a walkable landing.
const cores={'1a':[.283,5.402,0,11.123],'1b':[.14,11.876,PI/2,9.186],
 '2':[-10.832,-.974,-PI/2,5.849],'3':[9.51,-.827,PI/2,5.691],'4':[9.51,-1.457,PI/2,6.455]}
export function houses(k){
 const {features,frame,rand}=k
 for(let f of features.slice(1,6)){
  const root=frame(...f.center,-Q,'塔楼'),poly=f.footprint.map(root.inv),id=f.k.split('-')[1],h=f.height,n=f.levels-1
  const top=h-3.9,base=5.88,rate=(top-base)/n
  const forward=poly.reduce((s,[x,z],j)=>s+x*poly[(j+1)%poly.length][1]-z*poly[(j+1)%poly.length][0],0)<0
  const shades=[0x577285,0x96a7b1,0x526878,0x668394,0x7090a5,0x61788d,0x475965]
  root.slab(poly,base,.38,0xefece4,'roof')
  root.slab(poly,top+.11,.26,0xefece5,'roof')
  root.slab(poly,base-.34,.105,0x9c9891,'roof',false)
  // Each convex and concave edge follows the roof contour on the planning sheet.
  root.edges(poly,(F,width,idx)=>{
   let g=forward?F:F.sub(0,0,PI),w=width
   const tall=(id==='1b'&&idx===26)||(id==='1a'&&idx===19)
   const balcony=tall||w>10.8||(w>5.35&&w<9.8&&idx%3!==1)
   const plain=w<2.25||((idx+1)%4===0&&w<5.2)||(!id.startsWith('1')&&idx%5===2&&w<7)
   const layer=(col,d)=>g.box(0,-d/2,(top+base)/2,w+.017,d,top-base,col,'wall')
   layer(plain?0xeeeae0:0x676e73,.22)
   g.box(0,-.067,top+.41,w+.075,.175,.65,0xd9d8d4,'roof')
   if(w<2.25)return
   if(w>4.4){
    // Columns are inset from the drip line so the ground floor remains open.
    let N=w>12.5?Math.round(w/5.5):1
    for(let j=0;j<N;j++){
     let x=w*((j+.5)/N-.5)
     const [U,V]=root.sub(...cores[id].slice(0,3)).inv(g.XZ(x,-.781))
     if(Math.abs(U)<3.52&&Math.abs(V)<3.69||Math.abs(U)<1.71&&V>0&&V<14)continue
     g.box(x,-.781,(base-.43)/2,.709,.748,base-.41,cream,'wall',true)
     g.shadow(x,-.78,.149,2.14,2.34)
     g.box(x,-.781,.262,.771,.8,.35,0x756c61,'shade')
     if(j%2===0)g.box(x,-1.445,base-.467,.296,.296,.062,chalk,'lite')
    }
   }
   if(plain&&w<4.8)return
   const count=plain?1:Math.max(1,Math.round(w/4.63)),pitch=w/count
   for(let i=0;i<count;i++){
    const G=g.sub((i+.5)*pitch-w/2,0)
    const bal=tall&&id==='1b'||!plain&&balcony&&(count<3||((i>0&&i<count-1)&&(id!=='1a'||i===1||i===count-2)))
    let bw=plain?Math.min(1.36,w*.38):pitch-.136
    if(!plain)G.box(-pitch*.5,.126,(top+base)/2,.115,.27,top-base,0xebe9e3,'trim')
    if(!plain&&!bal)G.box(0,.018,(top+base)/2,pitch-.09,.041,top-base,0x393f43,'shade')
    for(let j=0;j<n;j++){
     const y=base+j*rate,windowHeight=rate-(bal?.52:.91)
     G.box(0,.082,y+rate*.52,bw,.109,windowHeight,shades[Math.floor(rand()*shades.length)],'window')
     if(plain)continue
     G.box(0,.208,y+rate-.093,pitch+.005,.44,.186,bal?0xeae8df:0xb2b6bc,'trim')
     if(bal){
      G.box(0,.73,y+.023,pitch+.027,1.53,.214,0xe5dfd2,'roof')
      G.box(0,1.441,y+.213,pitch+.015,.128,.329,chalk,'trim')
      G.box(0,1.437,y+.742,pitch-.029,.047,.8,0x90aabb,'bal')
      G.box(0,1.45,y+1.174,pitch+.014,.069,.057,0x59606a,'metal')
      G.box(-pitch*.5,1.452,y+.706,.072,.082,.984,0x5c6568,'metal')
      G.box(0,1.452,y+.706,.036,.034,.984,0x878e8f,'trim')
      for(let s of [-1,1])if((s===-1&&i===0)||(s===1&&i===count-1)||count>2)
       G.box(s*(pitch*.5-.035),.78,y+.65,.054,1.32,1.084,0x838f95,'bal')
     }else{
      G.box(0,.16,y+.296,pitch-.074,.312,.177,0x555d62,'trim')
      if(j<4)for(let s of [-1,1])G.box(s*bw/6,.151,y+rate*.52,.038,.072,windowHeight,ink,'trim')
     }
    }
   }
   if(w>9.98||tall){
    if(tall&&id==='1b')w=25.166
    for(let s of [-1,1])g.box((w/2-.103)*s,-2.06,top+1.9,.226,4.247,3.81,0xeeeae3,'wall')
    g.box(0,-2.08,top+3.761,w+.15,4.321,.278,chalk,'roof')
    g.box(0,-2.096,top+3.591,w-.23,4.043,.094,0xb9b5ad,'roof')
    for(let j=0;j<Math.floor(w/1.1);j++)g.box((j+.5)*1.1-w/2,-2.08,top+3.906,1.02,3.91,.026,0xbec3c1,'trim')
   }
  })
  root.box(0,0,top+1.51,5.23,4.15,2.89,0xd8d5cf,'roof')
  for(let j=0;j<6;j++)root.box(0,-2.1,top+1.4+j*.15,3.7,.11,.085,0x667073,'metal')
  foyer(root,f,id)
 }
}

function foyer(root,f,id){
 // Approach from the fire lane. All lobby coordinates are relative to the tower.
 const [x,z,b,approach]=cores[id]
 const g=root.sub(x,z,b,'门厅'),F=.148
 root.slab(f.footprint.map(root.inv),F,.44,0xd3c8b4,'honed')
 g.box(0,0,F-.093,6.03,6.49,.2,cream,'tile',true)
 g.box(0,0,4.17,6.14,6.67,2.633,0xe5e3de,'wall',true)
 g.box(0,0,2.807,6.043,6.608,.09,0xeee9dd,'roof')
 g.box(0,-3.13,1.52,6.021,.28,2.747,0xb0a494,'wall',true)
 for(let s of [-1,1]){
  g.glass(s*2.947,.071,F,6.265,2.72,PI/2)
  g.glass(s*1.84,3.193,F,2.302,2.72)
  g.box(s*2.974,3.186,1.517,.157,.291,2.74,steel,'metal')
  g.box(s*2.967,4.2,2.951,.113,2.3,.137,ink,'trim')
  // Lift facings at the rear of the lobby.
  for(let j of [-1,1])g.box(s*1.314+j*.399,-2.97,1.278,.791,.118,2.22,0x929494,'metal')
  g.box(s*1.314,-2.892,2.573,.406,.069,.189,ink,'trim')
  g.box(s*1.314,-2.843,2.573,.04,.023,.134,0xf1dfa3,'lite')
  g.box(s*1.516,.014,2.754,.081,5.95,.036,chalk,'lite')
 }
 g.hinge(0,3.184,F,'门厅玻璃门')
 g.box(0,4.003,3.112,6.187,2.681,.215,0x565552,'trim')
 for(let j=-8;j<=8;j++)g.box(j*.348,4.082,2.981,.239,2.51,.077,0xaf8866,'wood')
 g.box(0,5.332,3.477,6.035,.127,.771,pine,'trim')
 g.tag(0,5.414,3.477,4.55,.702,f.name,'#294b4a','#e6d8bc',0,'SUSTECH    •    RESIDENCES    '+id.toUpperCase())
 g.light(0,.35,2.391,13,6.8);g.light(0,4.3,2.8,11,5.5,false)
 g.box(-2.58,-.12,1.036,.563,3.381,1.742,0x87674d,'wood',true)
 for(let j=-4;j<=4;j++)for(let i=0;i<5;i++){
  const t=g.sub(-2.265,j*.363,PI/2)
  t.box(0,0,.469+i*.303,.344,.062,.289,0xbb9b75,'trim')
  t.box(.04,.037,.536+i*.303,.174,.028,.028,0x403b35,'trim')
  t.box(-.092,.037,.429+i*.303,.045,.046,.045,0xeae4d3,'metal')
 }
 g.act(-2.2,0,1.29,'查看信报箱',()=>f.name+' · '+(f.levels-1)+' 层住房，首层是架空花园。')
 bench(g,2.24,0,F,-PI/2)
 const L=approach-2.336
 g.box(0,3.069+L/2,F-.129,5.86,L,.25,0xebe1d3,'porcelain',true)
 for(let s of [-1,1])g.box(s*2.17,3.069+L/2,F+.001,.125,L,.019,0x7c786d,'shade')
 // Face the tower from its corresponding garden landing.
 const landing={'2':[10.955,.984],'3':[11.007,.984],'4':[11.596,1.076]}[id]
 const [distance,height]=landing||[approach,.156]
 g.spot(f.name,[0,distance,height+1.65],[0,3.25,landing?2.16:2.333],'穿过架空花园，在门口按 E 进入门厅。住宅复原至公共区域。')
}
