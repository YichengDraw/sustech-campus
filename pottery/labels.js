import {CN,Song} from '../science/materials.js'
import {rand} from '../science/kit.js'

// Original diagram plates and register labels. The four headings follow the
// catalogue of the SUSTech library, ids 93, 95, 96 and 97.
const text=(g,t,x,y,px,c='#322f27',font=Song,weight=500,align='left',limit=940)=>{
 g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font=weight+' '+px+'px '+font;g.fillText(t,x,y,limit)
}
const ox='#943623'
const lib=[
 ['文','从纹饰看陶片','PATTERNS','红山文化','绳纹与刻划纹','器表留下的压印和刻线，记录了成形与装饰的手法。','把一块陶片转向斜光，凹凸纹理就会显现。'],
 ['冶','泥土怎样变成陶器','MAKING','成形与修坯','从胎质辨材料','沿口、腹壁和器底的厚度，随成形方法而变化。','断面能看见黏土、砂粒与烧成留下的气孔。'],
 ['怡','从器物读日常','DAILY LIFE','瓦当的图案','食器与储藏器','筒瓦的末端常见圆形瓦当，挡住屋檐前的瓦口。','盘、碗、罐、壶各有用途，也有各自的轮廓。'],
 ['醉','远方的陶片','EXCHANGE','跨越地域','比较器形','来自不同地区的陶片，在这里按来源分开保存。','排列口沿与器底的轮廓，可以比较形状的异同。']
]
export function paper(k){
 const {T}=k,wood='#a46a3b',r=rand(937117)
 const canvas=document.createElement('canvas')
 canvas.width=2048;canvas.height=2048
 const g=canvas.getContext('2d')
 const atlas=new T.CanvasTexture(canvas);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8
 k.mat.folio=new T.MeshStandardMaterial({name:'陶说 · 纸本与图版',map:atlas,roughness:.74,metalness:.015,vertexColors:true,emissiveMap:atlas,emissive:0xffecd1,emissiveIntensity:.064})
 const label=(x,y,w,h)=>[(x+1)/2048,1-(y+h-1)/2048,(x+w-1)/2048,1-(y+h-1)/2048,(x+w-1)/2048,1-(y+1)/2048,(x+1)/2048,1-(y+1)/2048]
 const row=(y,rr,ca,a)=>{
  for(let i=0;i<6;i++){
   const x=rr+i*94,s=30+r()*5;g.save()
   g.translate(x,y);g.scale(s,s)
   g.strokeStyle=ca;g.lineWidth=.029
   if(a===2){
    g.beginPath();g.arc(0,0,1,0,6.284);g.stroke()
    g.fillStyle='#b498837a';g.fill()
    g.beginPath();g.arc(0,0,.83,0,6.284);g.stroke()
    for(let j=0;j<4+i;j++){
     g.rotate(Math.PI*2/(4+i));g.beginPath()
     g.moveTo(.12,0);g.bezierCurveTo(.36,.42,.91,.16,.79,0);g.quadraticCurveTo(.56,-.32,.12,0);g.stroke()
    }
   }else{
    const profile=i%3==0?[[.33,-.82],[.28,-.71],[.34,-.46],[.71,-.25],[.78,.12],[.34,.87],[.375,.93]]:i%3==1?[[.98,-.57],[.823,-.323],[.695,.143],[.318,.443],[.37,.546]]:[[.782,-.847],[.685,-.736],[.738,-.23],[.657,.533],[.314,.857]]
    g.beginPath()
    g.moveTo(...profile[0])
    for(const p of profile.slice(1))g.lineTo(...p)
    for(const p of profile.reverse())g.lineTo(-p[0],p[1])
    g.closePath();g.stroke()
    g.beginPath();g.moveTo(0,-1);g.lineTo(0,1);g.stroke()
    g.save();g.beginPath()
    for(let j=0;j<profile.length;j++){const p=profile[j];j?g.lineTo(-p[0],p[1]):g.moveTo(-p[0],p[1])}
    for(const p of profile.reverse())g.lineTo(-p[0]*.83,p[1]*.966)
    g.fillStyle=ca;g.fill();g.restore()
    const u=i%3===1?.11:.24
    for(let j=0;j<4;j++){g.beginPath();g.moveTo(.08,u-j*.121);g.lineTo(.5+.124*r(),u-j*.121-.09*r());g.stroke()}
   }
   g.restore()
  }
 }
 const plates=lib.map(([glyph,title,en,t1,t2,s1,s2],i)=>{
  const x=i%2*1024,y=Math.floor(i/2)*570
  g.save();g.translate(x,y)
  g.fillStyle='#f8f4e9';g.fillRect(0,0,1024,570)
  g.fillStyle='#d9ccb9';g.fillRect(0,0,228,570)
  g.fillStyle='#e0d8cb';g.fillRect(32,0,177,570)
  text(g,'陶',42,173,78,'#fff8e9',Song,600)
  text(g,glyph,84,273,123,ox,Song,700)
  text(g,'0'+(i+1),60,485,27,wood,CN,500);text(g,en,60,523,18,'#624f43',CN,600)
  text(g,title,291,70,40,'#38251d',Song,680)
  text(g,t1,293,152,25,ox,Song,640);text(g,s1,294,197,21,'#433934',CN,460)
  row(277,341,'#64483e',i)
  text(g,t2,293,369,25,ox,Song,640);text(g,s2,294,414,21,'#433934',CN,460)
  row(489,341,'#51463d',1)
  g.restore()
  return label(x,y,1024,570)
 })
 g.fillStyle='#202327';g.fillRect(0,1140,2048,516)
 const title='陶说'
 for(let i=0;i<2;i++){
   const metallic=g.createLinearGradient(0,1190,0,1587)
   for(const [v,c]of [[0,'#927358'],[.26,'#f6e7cf'],[.36,'#958877'],[.49,'#fbf2e1'],[.6,'#c6ae92'],[.84,'#e2d5bc'],[1,'#b88865']])metallic.addColorStop(v,c)
   text(g,title[i],265+i*425,1398,391,metallic,Song,710,'center')
 }
 text(g,'南方科技大学',1048,1245,51,'#f3ead6',Song,610)
 text(g,'考古陶瓷标本数据库陈列馆',1042,1356,76,'#fff5de',Song,640,'left',945)
 text(g,'ARCHAEOLOGICAL  CERAMICS',1048,1451,27,'#e7bb85',CN,520)
 text(g,'人文社会科学学院     ·     C 1 1 0',1048,1558,35,'#efe7d9',CN,470)
 const welcome=label(0,1140,2048,516)
 const names=['绳纹陶片','夹砂陶片','轮制陶片','灰陶口沿','红陶残片','瓦当残片','彩绘陶片','器底残片','钵','高足杯','罐','盘','壶','瓶','碗','器物拼合']
 const cards=names.map((name,i)=>{
  const x=i%4*512,h=1658+Math.floor(i/4)*97
  g.fillStyle='#f8f5e9';g.fillRect(x,h,512,97);g.fillStyle=ox;g.fillRect(x+8,h+11,6,75)
  text(g,name,x+34,h+37,36,'#382821',Song,680)
  text(g,'形态示意     /     陶说',x+34,h+74,19,'#655950',CN)
  text(g,'C  ·  '+String(i+1).padStart(2,'0'),x+470,h+52,25,ox,CN,580,'right')
  return label(x,h,512,97)
 })
 return {welcome,plates,cards}
}
