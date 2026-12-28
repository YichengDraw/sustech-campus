import * as T from 'three'
import banyan from './figures/fg-banyan.jpg'
import roots from './figures/fg-root.jpg'
import tower from './figures/fg-tower.jpg'
import court from './figures/fg-court.jpg'
import river from './figures/fg-river2.jpg'
import campus from './figures/fg-aerial.jpg'
import bridge from './figures/fg-gate.jpg'
import stair from './figures/fg-wood.jpg'

// Original game renders are reproduced here as illustrations. No images from
// the reference photograph, nor its unreadable body copy, are pasted in.
const subjects=[
 null,
 ['落地生根的大榕树','福光村的记忆从一棵树说起。老榕树的枝条垂下气根，树下长出一片荫凉。','大榕树','树冠之下，垂落的气根又扎进土里。沿着校园里的小径，仍能走到树旁。',banyan,roots],
 ['福光村旧址','2008 年，福光村整体搬迁。留在校园里的碉楼与大榕树，让人们还能认出旧村的位置。','旧址','现在，碉楼立在智华教学楼西侧。从庭院望过去，楼身上可以看到窄小的窗洞。',tower,court],
 ['沿着大沙河','一条河把村落与今天的大学联系在一起。展览从福光村讲起，也回望大沙河畔的生活。','河岸','河水从桥下流过。树荫、步道和教学楼组成了沿河的新风景。',river,bridge],
 ['从一片陶瓷看起','南科大社会科学中心收藏了来自二十个省的陶瓷器标本。这次展览从馆藏标本中寻找乡土的线索。','陶瓷','先观察器物的轮廓。开口、器腹、圈足，在一条弧线上留下了不同的转折。',0,1],
 ['口沿与器足','把目光从碗口移到碗底。向外舒展的是口沿，托起器身的一圈矮足叫作圈足。','器形','只留下一小截弧线时，可以沿着它想象完整的器物。这里画的是器形示意。',1,2],
 ['釉色与胎体','器物表面有一层釉。光落上去，反射出细窄的亮边。看一看没有上釉的足底，比较两处的质感。','釉色','釉面和胎体的颜色常有差别。侧光下看去，能辨出表面颜色的深浅。',2,3],
 ['故乡的日常','一只碗、一件罐、一把壶。日常用过的东西，也能勾起离乡以后对故土的记忆。','故乡','透过各地的陶瓷器标本，可以想见许多不同的家乡，也能看到深圳多样的来处。',3,0],
 ['回到旧村','2025 年重阳节，二十位福光村长者重返故地。他们看了大榕树和碉楼，谈起往日的生活。','重逢','这次回访发生在九月展览之后。沿着智华教学楼西庭的台阶，今天也可以走到旧屋门前。',stair,tower],
 ['屋旁的小路','从智华教学楼的西庭往前，经过石阶和铁栏杆，旧屋的屋檐与碉楼出现在眼前。','西庭','从庭院走到高台，回头望一望。旧村的房屋与大学的教学楼如今隔庭相望。',court,stair],
 ['从河畔到校园','大沙河沿着校园流过，几座桥把河两岸连在一起。从桥上望去，沿河校道顺着水流转弯。','河流','从四号桥看河道，沿岸有草坡和树木。再走向校园，远处的建筑渐渐清晰起来。',bridge,river],
 ['河流和家园','今天，来自不同地方的人在这里学习和生活。重访老树与旧屋，也是在重新认识脚下的土地。','家园','从河畔到校园，从陶瓷器到村落，一件件看得见的东西把往日与今天连在一起。',campus,banyan]
]
const W=736,H=1008,red='#ab4429',ink='#2c231f',ivory='#f8f6f0',family='"Noto Sans CJK SC","PingFang SC",sans-serif'
function pottery(c,id,x,y,w,h){
 const r=id%4,path=[
 'M -55 -71 Q -58 -61 -50 -55 L -49 -43 C -116 2 -72 41 -40 69 L -39 78 Q 0 83 39 78 L 40 69 C 72 41 116 2 49 -43 L 50 -55 Q 58 -61 55 -71Z',
 'M -97 -46 C -91 -2 -49 23 -31 34 L -33 48 Q 0 53 33 48 L 31 34 C 49 23 91 -2 97 -46Z',
 'M -35 -92 Q -23 -57 -33 -30 C -39 -15 -71 19 -51 54 Q -47 63 -32 77 L -32 86 Q 0 91 32 86 L 32 77 Q 47 63 51 54 C 71 19 39 -15 33 -30 Q 23 -57 35 -92Z',
 'M -68 -65 L -61 -52 C -102 -35 -84 18 -51 58 L -48 70 L 48 70 L 51 58 C 84 18 102 -35 61 -52 L 68 -65Z'
 ][r]
 const palette=[['#281b13','#d89358','#986337','#532e17'],['#686d63','#f6f2d7','#d6d3b7','#777e71'],['#28291f','#a8b48b','#798968','#2c392e'],['#241912','#936241','#66402d','#39231a']][r]
 const lip=[55,97,35,68][r],top=[-71,-46,-92,-65][r],bottom=[78,48,86,70][r]
 c.save();c.translate(x+w/2,y+h/2);c.scale(w/210,h/210)
 function ellipse(x,y,a,b,color){
  c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 c.shadowColor='#291a1444';c.shadowBlur=7
 ellipse(9,bottom+4,lip*.57+12,6,'#33130023')
 const gradient=c.createLinearGradient(-lip*1.1,0,lip*1.1,4)
 for(let i=0;i<4;i++)gradient.addColorStop([0,.29,.51,1][i],palette[i])
 const shape=new Path2D(path);c.fillStyle=gradient;c.fill(shape);c.shadowBlur=0
 c.save();c.clip(shape)
 for(let j=0;j<49;j++){
  c.beginPath();c.ellipse(0,top+3+j*3.92,99,8,0,0,Math.PI)
  c.strokeStyle=j%6?'#3613051d':'#fff4ce64';c.lineWidth=j%6?.68:1.93;c.stroke()
 }
 for(let j=0;j<600;j++){
  c.fillStyle=j%2?'#1d110934':'#efe1ac45';c.fillRect(Math.cos(j*75.23)*92,Math.sin(j*13.349)*97,1.29,1.34)
 }
 c.restore()
 ellipse(0,top,lip+1,lip*.155,palette[1]);ellipse(0,top,lip-3,lip*.129,palette[3])
 ellipse(1,top+1.6,lip-6,lip*.091,palette[2]);ellipse(-lip*.27,top+18,lip*.063,9,'#ffffed80')
 c.restore()
}
export function atlas(){
 const c=document.createElement('canvas');c.width=W*4;c.height=H*3
 const g=c.getContext('2d'),tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const images=new Map()
 const loaded=Array.from(new Set(subjects.slice(1).flatMap(d=>d.slice(-2)).filter(x=>typeof x==='string'))).map(src=>new Promise(resolve=>{
  const img=new Image();img.onload=()=>{images.set(src,img);resolve()};img.onerror=resolve;img.src=src
 }))
 function text(str,x,y,sz,weight=500,color=ink,width=640,anchor='left'){
  g.font=weight+' '+sz+'px '+family;g.fillStyle=color;g.textAlign=anchor;g.textBaseline='middle'
  g.fillText(str,x,y,width)
 }
 function rows(str,x,y,w,size,dy=1.52,color=ink){
  const m=Math.floor(w/size)
  let j=0;while(str.length){let n=m;if('，。、。'.includes(str.charAt(m)))n++
   text(str.slice(0,n),x,y+j*size*dy,size,430,color,w);j++;str=str.slice(n)
  }
 }
 function disc(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function photo(key,x,y,w,h){
  let im=images.get(key)
  if(im){
   let q=Math.max(w/im.width,h/im.height),a=w/q,b=h/q
   g.drawImage(im,(im.width-a)/2,(im.height-b)/2,a,b,x,y,w,h)
  }else if(typeof key==='number')pottery(g,key,x,y,w,h)
 }
 function headline(){
  for(let j=0;j<2;j++)text('鄉土'[j],449,145+j*191,189,900,'#221a18',211,'center')
  Array.from('千年乡情，落土成思').forEach((ch,i)=>text(ch,583,198+34*i,31,660,ink,34,'center'))
  Array.from('中华优秀传统文化进社区系列展 Ⅰ').forEach((ch,i)=>text(ch,625,235+17*i,15,480,ink,17,'center'))
  text('2025  /  09',107,517,19,700,red)
  text('一丹图书馆',107,555,26,650)
  text('南方科技大学',107,590,19,430)
  rows('从福光村出发，沿大沙河走进校园。陶瓷器上的一抹釉色，也牵着一个人的故乡。',107,649,284,18,1.52)
  text('校史展览回顾',107,837,16,600,red)
  text('2025 年 9 月 8 日开展',107,867,15)
  text('本次图版为复原插图',107,897,15)
 }
 function print(i){
  const [name,desc,key,follow,pic,extra]=subjects[i],right=i%2===1
  const x=right?111:292,tx=right?107:210,ix=right?108:352,cx=right?463:271,bx=right?245:491
  text(i===1?'前言':'鄉土    /    '+String(i).padStart(2,'0'),x,85,20,600,red)
  text(name,x,138,34,760,ink,316)
  rows(desc,tx,207,right?421:419,18.6,1.47)
  photo(pic,ix,315,242,173)
  disc(cx,404,83,red);disc(cx,404,77,ivory)
  g.save();g.beginPath();g.arc(cx,404,74,0,Math.PI*2);g.clip()
  if(i===1||i===4){pottery(g,0,cx-70,cy(-54),73,79);pottery(g,1,cx-51,cy(12),72,68);pottery(g,2,cx+4,cy(-40),71,96)}
  else photo(extra,cx-74,330,148,148)
  function cy(d){return 404+d}
  g.restore()
  disc(bx,599,71,red)
  text(key,bx,595,24,610,'#fff9ea',113,'center')
  text('•',bx,631,15,500,'#eed2bc',10,'center')
  const lx=right?398:107
  rows(follow,lx,548,228,17.2,1.52)
  if(typeof pic==='number'){
   pottery(g,extra,right?386:103,710,131,146);pottery(g,pic,right?520:233,710,114,138)
  }else photo(extra,right?419:103,714,207,138)
  text(typeof pic==='number'?'陶瓷器形示意':'南方科技大学  ·  校园复原图',right?426:104,885,14,520,'#7a5041',197)
 }
 function draw(){
  g.fillStyle=ivory;g.fillRect(0,0,c.width,c.height)
  for(let t=0;t<12;t++){
   g.save();g.translate(W*(t%4),H*Math.floor(t/4));g.scale(W/736,H/1008)
   if(t===0)headline();else print(t)
   g.restore()
  }
  tex.needsUpdate=true
 }
 draw();Promise.all(loaded).then(draw)
 return tex
}
