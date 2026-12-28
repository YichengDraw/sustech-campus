import {CN,Song} from './materials.js';
import {PI,TAU,rand} from './kit.js';
import {identity} from './graphics.js';
const sans='Arial, sans-serif';
const serif='Georgia, "Times New Roman", serif';
const white='#f4f2e9';
function text(c,s,x,y,size,color=white,align='left',face=CN,weight=500,w=1800){
 c.fillStyle=color;c.font=weight+' '+size+'px '+face;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,w)
}
function line(c,color,width=1){
 c.strokeStyle=color;c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.stroke()
}
function image(k,id,title,w,h,sign=false){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const c=canvas.getContext('2d');
 const T=k.T,map=new T.CanvasTexture(canvas);
 map.name=title;map.anisotropy=6;map.colorSpace=T.SRGBColorSpace;
 k.mat[id]=sign?new T.MeshBasicMaterial({map,name:title,toneMapped:false,vertexColors:true}):
   new T.MeshStandardMaterial({map,name:title,metalness:.023,roughness:.746,vertexColors:true});
 const dispose=k.materials.dispose;k.materials.dispose=()=>{dispose();map.dispose()};
 return {c,map}
}
function tile(c,w,h,x,y,u,v,draw){
 c.save();c.translate(x,y);c.beginPath();c.rect(0,0,u,v);c.clip();draw(c,u,v);c.restore();
 const a=(x+.75)/w,b=1-(y+v-.75)/h,r=(x+u-.75)/w,t=1-(y+.75)/h;
 return [a,b,r,b,r,t,a,t]
}
const lectures={
 P1078:[
  ['驻波与谐振','Standing waves','fₙ = n v / (2L)','两端固定的弦',0],
  ['两列波的叠加','Superposition','y = y₁ + y₂','振幅与相位',1],
  ['行波与波长','Travelling waves','v = f λ','相速度',2]],
 C1038:[
  ['晶体的对称性','Crystal symmetry','C₆     360° / 6 = 60°','六重旋转轴',3],
  ['晶格的周期','Periodic patterns','R = m a + n b','二维点阵',4],
  ['空间与排列','Molecular geometry','cos θ = −1 / 3','正四面体',5]],
 M1001:[
  ['从圆到正弦曲线','The unit circle','x² + y² = 1','单位圆与角度',6],
  ['正多边形的面积','Regular polygons','Aₙ = n sin(2π/n) / 2','单位圆的内接图形',7],
  ['参数曲线','Parametric curves','x = sin 3t     y = sin 2t','利萨如图形',8]]
};
function graphic(c,id,accent='#1e7974',third='#bc8a42'){
 c.save();
 const dot=(x,y,r,col=accent)=>{
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
 };
 const curve=(count,start,end,fn,col,w=2)=>{
   c.beginPath();
   for(let j=0;j<=count;j++){let a=start+(end-start)*j/count;c.lineTo(...fn(a))}
   line(c,col,w)
 };
 if(id<3){
   const stroke=(cy,k,a,phase,col,weight=3)=>{
     curve(2,-178,178,x=>[x,cy],'#a5b1ae',1.2);
     curve(148,-178,178,x=>[x,cy-Math.sin(k*PI*(x+178)/356+phase)*a],col,weight)
   };
   for(let j=-1;j<2;j++){
     const cy=j*101;
     if(!id){
       stroke(cy,j+2,36,0,accent,4);stroke(cy,j+2,-36,0,third,1.7);
       for(let i=0;i<=j+2;i++)dot(-178+i*356/(j+2),cy,4.7,'#465566')
     }else if(id===1){
       if(j===-1)stroke(cy,3,26,0,accent);
       if(!j)stroke(cy,3,19,PI/3,third);
       if(j===1)curve(152,0,1,t=>[356*t-178,101-26*Math.sin(3*PI*t)-19*Math.sin(3*PI*t+PI/3)],'#224975',4)
     }else stroke(cy,3,31,-(j+1)*.87,j?accent:third,3.6)
   }
 }else if(id===3){
   for(let j=0;j<6;j++){
     c.rotate(TAU/6);curve(3,0,1,t=>[t*142,0],third,1.9);
     curve(7,0,1,t=>[142-71*t,t*122.976],accent,4.7);
     dot(142,0,14);dot(70,0,7,third)
   }dot(0,0,20,third)
 }else if(id===4){
   for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
     const x=i*53+j*17,y=j*52;
     if(i<2)curve(2,0,1,t=>[x+t*53,y],'#789b9c',1.6);
     if(j<2)curve(2,0,1,t=>[x+t*17,y+t*52],'#789b9c',1.6);
     dot(x,y,8);dot(x+15,y+18,5,third)
   }
 }else if(id===5){
   const pts=[[0,-142],[-139,92],[128,102],[27,2]];
   for(let i=0;i<4;i++){
     const [x,y]=pts[i];for(let j=i+1;j<4;j++){
       const [u,v]=pts[j];curve(2,0,1,t=>[x+(u-x)*t,y+(v-y)*t],j===3?third:accent,j===3?2.8:4.4)
     }
   }
   for(let p of pts)dot(...p,17,accent)
 }else if(id===6){
   const a=1.197,r=67;
   curve(120,0,TAU,t=>[-116+r*Math.cos(t),-r*Math.sin(t)],accent,2.8);
   curve(2,-187,181,t=>[t,0],'#758481',1.2);
   curve(2,-76,76,t=>[-116,t],'#758481',1.2);
   curve(2,0,1,t=>[-116+t*r*Math.cos(a),-t*r*Math.sin(a)],third,3);
   curve(132,0,TAU,t=>[-32+t*33,-r*Math.sin(t)],accent,3.5);
   c.setLineDash([4,3]);curve(2,-116+r*Math.cos(a),-32+a*33,t=>[t,-r*Math.sin(a)],third,1.7);
   dot(-116+r*Math.cos(a),-r*Math.sin(a),5,third);dot(-32+a*33,-r*Math.sin(a),5,third)
 }else if(id===7){
   curve(124,0,TAU,t=>[144*Math.cos(t),144*Math.sin(t)],accent,3);
   curve(8,0,TAU,t=>[144*Math.cos(t),144*Math.sin(t)],third,3.4);
   for(let i=0;i<8;i++){
     const a=TAU*i/8;
     curve(2,0,1,t=>[t*144*Math.cos(a),t*144*Math.sin(a)],'#9ea9a8',1.35);
     dot(144*Math.cos(a),144*Math.sin(a),4.5)
   }
 }else{
   curve(330,0,TAU,t=>[160*Math.sin(3*t),-114*Math.sin(2*t)],accent,4.35);
   for(let i=1;i<30;i++){
      const a=i*TAU/30;dot(160*Math.sin(3*a),-114*Math.sin(2*a),3.6,third)
   }
 }
 c.restore()
}
function deck(k,code,subject,bg,tint){
 const id='lecture'+code;
 const {c,map}=image(k,id,code+' 投影画面',1024,576,true);
 let n=0;const all=lectures[code];
 function page(){
   const [title,en,formula,sub,diagram]=all[n];
   const base=c.createLinearGradient(0,0,1024,564);
   base.addColorStop(0,'#edf1ed');base.addColorStop(1,bg);
   c.fillStyle=base;c.fillRect(0,0,1024,576);
   identity(c,'emblem',68,55,47,tint);
   text(c,'南方科技大学    '+subject,109,55,21,tint,'left',CN,550);
   text(c,code,968,55,19,tint,'right',sans,600);
   text(c,title,62,221,46,'#1b3342','left',Song,650,494);
   text(c,en,62,285,28,tint,'left',serif,520,488);
   text(c,formula,63,371,29,'#173245','left',serif,450,451);
   c.fillStyle=tint;c.fillRect(61,474,901,2);
   text(c,sub,62,521,17,tint);
   text(c,'0'+(n+1)+' / 03',962,521,19,tint,'right',sans,600);
   c.save();c.translate(774,277);graphic(c,diagram,tint,'#bd7c35');c.restore();
   map.needsUpdate=true;
   return title
 }
 page();
 return {id,change:()=>{n=(n+1)%all.length;return '正在放映《'+page()+'》'}}
}

export function lectureInk(k){
 const {c}=image(k,'hallSign','报告厅门牌与楼层指引',2048,1024);
 const signs=new Map();
 const available=(key,draw)=>{
   if(!signs.has(key)){
     const i=signs.size;
     if(i>=32)throw Error('Doorplate capacity at '+key);
     signs.set(key,tile(c,2048,1024,4+(i%4)*512,4+(i>>2)*128,504,120,draw))
   }
   return signs.get(key)
 };
 function sign(f,x,y,d,w,main,sub='',style=0){
   const h=w*120/504,col=['#233b44','#f6f2e7','#334f40','#985334'][style],ink=style===1?'#294147':white;
   const uv=available(main+'-'+sub+'-'+style,(g,W,H)=>{
     g.fillStyle=col;g.fillRect(0,0,W,H);
     g.fillStyle=style===1?'#b75e39':'#d8b274';g.fillRect(17,18,5,84);
     text(g,main,43,sub?44:60,sub?40:43,ink,'left',CN,610,425);
     if(sub)text(g,sub,44,90,18,ink,'left',sans,520,426);
   });
   f.box('trim',x,y,d,w+.023,h+.025,.047,style===1?0xb8af9e:0x314349);
   f.side('hallSign',x-w*.5,x+w*.5,y-h*.5,y+h*.5,d+.025,0xffffff,uv)
 }
 const badge=available('emblem',(g,W,H)=>{
   g.fillStyle='#d99854';g.fillRect(0,0,W,H);identity(g,'emblem',W/2,H/2,111,'#bd321e',1.111)
 });
 const emblem=(f,x,y,d,w)=>{
   const u0=(4+192)/2048,u1=(4+312)/2048;
   f.side('hallSign',x-w*.5,x+w*.5,y-w*.5,y+w*.5,d,0xffffff,[u0,badge[1],u1,badge[1],u1,badge[5],u0,badge[5]])
 };
 const {c:p}=image(k,'conference','学科展廊 · 插图与公式',2048,1024);
 const panels=[];
 for(let i=0;i<8;i++)panels.push(tile(p,2048,1024,5+i*256,5,246,492,(g,w,h)=>{
   const [title,en,formula,sub,dg]=Object.values(lectures).flat()[i];
   const tint=['#176772','#70426b','#1d7688','#b36230'][i%4];
   g.fillStyle='#f2f2e9';g.fillRect(0,0,w,h);
   g.fillStyle=tint;g.fillRect(0,0,w,74);
   text(g,'0'+(i+1),17,24,16,white,'left',sans,650);
   text(g,title,17,52,19,white,'left',CN,600,210);
   text(g,en,18,99,15,tint,'left',serif,500,207);
   g.save();g.translate(122,219);g.scale(.542,.542);graphic(g,dg,tint,'#bb9354');g.restore();
   text(g,formula,17,348,17,tint,'left',serif,530,209);
   g.fillStyle=tint;g.fillRect(18,383,209,1.7);
   text(g,sub,17,411,13,'#374c46');
   identity(g,'emblem',31,457,25,tint);
   text(g,'南方科技大学  理学院',54,457,11,tint)
 }));
 const menu=tile(p,2048,1024,4,515,678,487,(g,w,h)=>{
   g.fillStyle='#182e49';g.fillRect(0,0,w,h);
   text(g,'咖啡与茶饮',43,63,38,white,'left',Song,600);
   text(g,'COFFEE   /   TEA',625,65,22,white,'right',sans,600);
   g.fillStyle='#b1995f';g.fillRect(43,111,585,2);
   for(let [i,drink]of ['美式咖啡','拿铁咖啡','卡布奇诺','冷萃咖啡','茉莉花茶','茉莉奶绿'].entries()){
     const x=43+305*Math.floor(i/3),y=164+i%3*114;
     text(g,drink,x,y,28);
     text(g,['Americano','Caffè latte','Cappuccino','Cold brew','Jasmine tea','Jasmine milk tea'][i],x,y+36,18,'#d0b981','left',serif)
   }
 });
 const pattern=tile(p,2048,1024,711,515,423,487,(g,w,h)=>{
   g.fillStyle='#213c73';g.fillRect(0,0,w,h);
   for(let j=0;j<2;j++){
     g.strokeStyle='#f2efe7';g.lineWidth=12;
     g.beginPath();g.arc(211,174,102+j*22,0,TAU);g.stroke()
   }
   g.save();g.translate(211,174);g.scale(.491,.491);graphic(g,8,white,'#bcd3e6');g.restore();
   text(g,'咖  啡  区',211,354,47,white,'center',Song,600);
   text(g,'C O F F E E',211,415,29,white,'center',sans,500)
 });
 const routes=tile(p,2048,1024,1174,515,859,487,(g,w,h)=>{
   g.fillStyle='#e9e8dc';g.fillRect(0,0,w,h);
   text(g,'一层导览',42,57,34,'#184852','left',Song,600);
   text(g,'01    /    FLOOR PLAN',809,57,21,'#34525a','right',sans,500);
   const zones=[[91,120,126,130,'P1078'],[91,305,126,128,'C1038'],[217,220,131,82,'咖啡区'],[348,220,243,82,'展厅'],[591,220,167,82,'1142'],[591,302,73,131,'展廊'],[664,302,94,68,'M1001']];
   for(let [x,y,w,h,label]of zones){
     g.fillStyle=/展/.test(label)?'#76867e':/咖/.test(label)?'#906c4a':'#275165';g.fillRect(x+2,y+2,w-4,h-4);
     text(g,label,x+w/2,y+h/2,22,white,'center',CN,550,w-18)
   }
   text(g,'↑  B1  主入口',451,343,21,'#92492c','center',CN,600);
   text(g,'西',53,273,20,'#34525a','center');
   text(g,'南侧塔楼',755,417,18,'#34525a','right')
 });
 return {sign,emblem,menu,pattern,routes,panels,
   P1078:deck(k,'P1078','物理系','#dce7ec','#23586a'),
   C1038:deck(k,'C1038','化学系','#eee5cf','#836136'),
   M1001:deck(k,'M1001','数学系','#d3e2dc','#216958')}
}
