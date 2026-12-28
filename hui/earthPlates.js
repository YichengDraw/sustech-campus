// Original diagrams for the educational corridor. The source photograph does
// not resolve the poster text, so they explain the exhibits in our reconstruction.
import * as T from 'three';
import {texture} from '../gym/frame.js';
const TAU=2*Math.PI;
const series=[
 ['地球的剖面','FROM CRUST TO CORE','从表面往下，我们脚下的岩层只是很薄的一层。地幔一直延伸到约 2900 千米深处。再往下，液态外核包着固态内核。','地壳 · 地幔 · 外核 · 内核','转一转展柜里的剖面，比较每层厚度。'],
 ['海面以下','BATHYMETRY','从大陆向海洋走，海底先缓缓向下，随后坡度加大，通向深海盆地。等深线靠得最密的地方，海底最陡。','陆架 · 陆坡 · 海盆 · 海岭','在球幕上切换到海底地形，寻找大西洋中脊。'],
 ['如何记录地震','RECORDING MOTION','弹簧悬挂着重物。仪架随地面振动，重物因为惯性而滞后。把两者的高度差记录下来，就得到一条随时间变化的曲线。','底座运动与相对位移','改变驱动频率，观察接近固有频率时的振幅。'],
 ['昼夜交界','DAY AND NIGHT','阳光照亮半个地球。地球从西向东自转，同一个地点每天都会沿纬线移动。它经过晨昏线时，太阳正靠近地平线。','由黑夜到白天的边界是晨线','选择深圳，打开经纬网，观察橙色标记。'],
 ['磁场的方向','MAGNETIC FIELD','小磁针自由转动，静止时它的两端沿着局部磁场方向。绘出不同位置的磁针指向，就可以画出磁感线。','理想偶极子的磁感线','沿着一条弧线，从磁铁的一端找到另一端。'],
 ['断层的运动','FAULT MOVEMENT','两块岩石沿断裂面发生相对移动，就形成了断层。沿着一条被断开的岩层追踪，可以看出两边的移动方向。','正断层与逆断层','看同一种颜色的地层，比较断面两侧的高度。']
];
function poster(c,index){
 const [title,tag,description,caption,tip]=series[index];
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
 const label=(s,x,y,F,C='#132b44',weight=500)=>{
  c.font=weight+' '+F+'px "PingFang SC","Noto Sans CJK SC",sans-serif';c.fillStyle=C;c.fillText(s,x,y);
 };
 const paragraph=(s,y,n=23)=>{
  for(let i=0;i<s.length;i+=n)label(s.slice(i,i+n),45,y+42*Math.floor(i/n),27);
 };
 const line=(points,col,w=2,dash=[])=>{
  c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.beginPath();
  for(let [i,[x,y]]of points.entries())if(!i)c.moveTo(x,y);else c.lineTo(x,y);
  c.stroke();c.setLineDash([]);
 };
 const disk=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();};
 const poly=(pts,col)=>{c.fillStyle=col;c.beginPath();for(const v of pts)c.lineTo(...v);c.closePath();c.fill();};
 fill(0,0,720,988,'#ecedeb');fill(16,16,688,956,'#fafbf9');
 fill(16,16,354,59,'#bf4928');label('南方科技大学    ·    地球与空间科学系',32,55,18,'#fffef7',600);
 label('EARTH    +    SPACE    /    0'+(index+1),451,57,19,'#5b7584',600);
 label(title,43,155,53,'#192e42',700);label(tag,45,203,25,'#417982',700);
 fill(44,224,623,3,'#b4c7ca');paragraph(description,278);
 fill(44,395,628,358,'#eaf1f4');
 const navy='#245270',teal='#207f8e',tangerine='#d4673c',greys='#8199a9';
 switch(index){
 case 0:
  for(let [r,color] of [[157,'#367d99'],[149,'#c47350'],[87,'#eca84e'],[31,'#fff5ac']])disk(273,571,r,color);
  for(let [j,l]of ['地壳','地幔','外核','内核'].entries()){
   const y=451+84*j;
   line([[273+[98,107,59,2][j],571+[-117,-44,13,24][j]],[448,y],[487,y]],navy,2.1);
   label(l,506,y+6,25);
  }
  break;
 case 1:{
  const pts=[[64,465],[132,465],[141,488],[242,498],[304,658],[386,683],[456,676],[514,608],[556,606],[633,677],[651,680]];
  fill(68,478,580,223,'#4591af');
  poly([...pts,[651,713],[64,713]],'#b18c66');line(pts,'#926a3f',3);
  for(let [x,y,text]of [[154,448,'陆架'],[321,539,'陆坡'],[349,636,'海盆'],[512,572,'海岭']])label(text,x,y,24,y<478?navy:'#fffbea');
  break;
 }
 case 2:
  for(let i=0;i<=16;i++)line([[76+i*35,431],[76+i*35,721]],'#c7dde4',1.7);
  for(let j=0;j<2;j++){
   const color=[teal,tangerine][j],cy=522+146*j;
   line([[74,cy],[652,cy]],greys);
   label(['底座','相对'][j],80,cy-56,21,color);
   line(Array.from({length:576},(_,i)=>[76+i,cy-(i<46?0:Math.sin(i*.065-j*1.56)*Math.exp(-(i-46)*.0028)*(j?73:36))]),color,3.7);
  }
  break;
 case 3:
  disk(477,570,139,navy);
  c.beginPath();c.arc(477,570,139,Math.PI*.61,Math.PI*1.61);c.fillStyle='#63b8c0';c.fill();
  for(let i=0;i<7;i++){
   const y=456+i*38;
   line([[89,y],[284,y]],'#dda042',4);poly([[285,y],[268,y-8],[268,y+8]],'#dda042');
  }
  line([[416,731],[538,408]],'#fbec9b',3);
  line([[348,528],[603,615]],'#b0d3de',2,[7,6]);label('日',393,569,29,'#fffaf0');label('夜',533,587,29,'#fffaf0');
  break;
 case 4:
  for(let s of [-1,1])for(let j=0;j<5;j++){
   const p=74+j*45;
   c.beginPath();c.moveTo(360,516);
   c.bezierCurveTo(360+s*p*.73,357-j*4,360+s*p*1.91,488-j*17,360+s*p,576);
   c.bezierCurveTo(360+s*p*.59,660+j*9,360+s*23,752,361,637);
   c.strokeStyle=j%2?teal:navy;c.lineWidth=2.3;c.stroke();
  }
  fill(321,475,78,101,tangerine);fill(321,576,78,101,navy);
  label('N',349,533,28,'#ffffff');label('S',349,636,28,'#ffffff');
  break;
 case 5:
  for(let j=0;j<2;j++){
   const X=64+j*303;
   fill(X,447,277,211,'#b2a895');
   for(let s of [-1,1])for(let i=0;i<5;i++){
    const y=477+i*27+(j?1:-1)*s*22,edge=y=>X+142+(y-558)*.46;
    const out=X+(s<0?0:277);
    poly([[out,y],[edge(y),y],[edge(y+27),y+27],[out,y+27]],['#bb7158','#e4c699','#66a3ac','#b8815c','#e1bc8c'][i]);
   }
   line([[X+90,447],[X+189,656]],'#5a4a45',3);label(j?'逆断层':'正断层',X+95,705,25,navy);
  }
 }
 label(caption+'   /   示意图',44,794,22,'#39618b');
 fill(44,837,4,83,'#c65332');label('动手试试',61,862,23,'#ad4424',700);
 label(tip,61,907,23,'#2b4b5a');
}
export function earthPlates(k){
 const map=texture(2160,1976,c=>{
  for(let i=0;i<6;i++){
   c.save();c.translate(i%3*720,Math.floor(i/3)*988);poster(c,i);c.restore();
  }
 },true,5);
 k.mm.geoplate=new T.MeshBasicMaterial({map,color:0xe5e7e6,toneMapped:false});
 return (q,i,x,y,z,w=1.116)=>{
  const h=w*988/720;
  q.ctr(x,y,z+.019,w+.044,h+.049,.039,0x8d989d,'brushed');
  const u=i%3*720,v=Math.floor(i/3)*988;
  const uv=[[3,985],[717,985],[717,3],[3,3]].map(([a,b])=>[(u+a)/2160,1-(v+b)/1976]);
  k.face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>q.pt(x+w*a*.5,y+h*b*.5,z+.043)),0xffffff,'geoplate',uv);
  q.ctr(x,y,z+.051,w+.016,h+.015,.009,0xeff6fd,'cabinetGlass');
  for(let a of [-1,1])for(let b of [-1,1]){
   q.beam(x+a*(w*.5-.029),y+b*(h*.5-.029),z+.05,x+a*(w*.5-.029),y+b*(h*.5-.029),z+.063,.013,0xd9d8d6,'alum','round');
  }
 };
}
