// Original painted dish illustrations. The GAO handbook, university asset
// notices and the May 2026 exchange-week photos fix the vendor names and
// red, yellow and blue strips. Pricing changes, so the signs list dishes.
import * as T from 'three';
import {PI,TAU,seedRand} from './kit.js';
import {texture} from '../gym/frame.js';

export const windows=[
 ['大众餐','番茄鸡蛋饭','TOMATO & EGG',2,'#ed9750'],
 ['风味面档','牛肉面','BEEF NOODLES',4,'#d4612f'],
 ['川湘小炒','家常茄子饭','EGGPLANT RICE',10,'#d05c36'],
 ['粤式小炒','腊味煲仔饭','CLAY POT RICE',7,'#cd6232'],
 ['南潮周味','卤肉饭','BRAISED PORK',1,'#ea8241'],
 ['面点王','手工水饺','DUMPLINGS',6,'#de722f'],
 ['肯德基','鸡柳薯条套餐','TENDERS & FRIES',14,'#b61f26']
];
const px=2048;
const font='"Noto Sans CJK SC","Microsoft YaHei","PingFang SC",sans-serif';
function draw(c,w,h){
 const rnd=seedRand(51),pick=arr=>arr[Math.floor(rnd()*arr.length)];
 function words(s,x,y,n,col,weight=600,align='center',max=1150,typo=font){
  c.fillStyle=col;c.font=weight+' '+n+'px '+typo;
  c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y,max);
 }
 function card(x,y,a,b,ink,fn){
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,a,b);c.clip();
  c.fillStyle=ink;c.fillRect(0,0,a,b);fn(a,b);c.restore();
 }
 function ellipse(x,y,r,t,h,col){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,t,h,0,TAU);c.fill();
 }
 function plate(x,y,r,id){
  c.save();c.translate(x,y);c.scale(r/100,r/100);c.rotate(.081);
  ellipse(5,6,102,100,0,'rgba(62,30,14,.28)');
  ellipse(0,0,100,100,0,'#fcf9ed');ellipse(0,0,91,91,0,'#d7cfbd');
  ellipse(0,0,88,88,0,'#fffdf9');ellipse(0,0,79,79,0,id===1?'#c57234':'#e6d8b6');
  if(id===1){
   c.strokeStyle='#eed6a3';c.lineWidth=3.5;
   for(let i=0;i<17;i++){
    c.beginPath();c.arc(0,-2,36+rnd()*37,.074+rnd()*3,TAU+rnd()*2);c.stroke();
   }
  }
  if(id===6){
   for(let i=0;i<16;i++){
    const a=(i-8)*4;
    c.save();c.translate(16+a,rnd()*21+12);c.rotate(rnd()*1.1-.51);
    c.fillStyle=pick(['#c37916','#f6b932','#efac2b']);
    c.fillRect(-3,-23-rnd()*19,8,65);c.fillStyle='#ffdc71';c.fillRect(-2,-18-rnd()*19,3,57);
    c.restore();
   }
  }
  for(let i=0;i<66;i++){
   const a=rnd()*TAU,d=69*Math.sqrt(rnd()),x=Math.cos(a)*d,y=Math.sin(a)*d;
   if(id===5){
    if(i>=9)continue;
    const t=i*TAU/9,x=52*Math.cos(t),y=52*Math.sin(t);
    ellipse(x,y,17,23,t,'#b6966e');ellipse(x-1,y-2,17,22,t,'#f7e4bd');
    ellipse(x+3*Math.cos(t),y+3*Math.sin(t),11,16,t,'#fff2de');
    for(let j=-3;j<=3;j++)ellipse(x+17*Math.cos(t+j*.313),y+17*Math.sin(t+j*.313),5,2,t+j*.3,'#e8cca3');
    continue;
   }
   if(id===6){
    if(x<-8){
     ellipse(x,y,10,13,a,'#95410d');ellipse(x-2,y-4,10,12,a,pick(['#f6a831','#e2871b','#c85b19']));
    }
    continue;
   }
   const green=['#4b7226','#779d41','#9aac35','#476129'];
   const hot=['#9f220c','#e45620','#ee9825','#f3c348'];
   const col=id===0?hot:id===2?['#673829','#804020','#743445','#a04d23']:id===3?['#84301b','#b94320','#f8e799','#dd7626']:['#6c260c','#8b3b21','#a4471f','#bd5e31'];
   if(x+y< -41)ellipse(x,y,9,13,a,pick(green));
   else if(id!==1||y<5){
    ellipse(x,y,13,9,a,'rgba(59,28,9,.27)');
    ellipse(x-2,y-3,12,9,a,pick(col));
    ellipse(x-3,y-6,5,2,a,'rgba(255,223,146,.62)');
   }
  }
  if(id===4||id===3){
   ellipse(27,29,30,22,.512,'#f2ddbf');ellipse(25,25,28,21,.512,'#fff6dd');
   ellipse(26,25,15,14,0,'#d77815');ellipse(23,21,7,4,-.38,'#ffc12d');
  }
  for(let i=0;i<39;i++){
   const a=rnd()*TAU,d=rnd()*72;
   ellipse(Math.sin(a)*d,Math.cos(a)*d,2,3,a,i%3===1?'#69832d':'#edd896');
  }
  c.restore();
 }
 for(let i=0;i<6;i++){
  const [label,order,en,id,ink]=windows[i];
  card((i%2)*1024,164*(i>>1),1024,164,ink,(W,H)=>{
   const g=c.createLinearGradient(0,0,W,H);
   g.addColorStop(0,'rgba(255,200,20,.33)');g.addColorStop(.55,'rgba(255,219,115,.07)');g.addColorStop(1,'rgba(148,37,5,.45)');
   c.fillStyle=g;c.fillRect(0,0,W,H);
   for(let p=0;p<50;p++){
    const t=rnd()*W;
    ellipse(t,rnd()*H,1+rnd()*33,2+rnd()*11,t,'rgba(255,224,113,.091)');
   }
   c.strokeStyle='#ffbd59';c.lineWidth=3;c.strokeRect(7,7,W-14,H-14);
   plate(114,76,101,(i+2)%6);plate(891,115,122,i);
   ellipse(764,134,32,15,-.659,'#82a036');ellipse(785,101,16,30,.18,'#b3c745');
   words(label,504,65,79,'#7b2a1b',900);words(label,505,61,79,'#fff9e8',900);
   words('0'+(i+1)+'    ·    '+en,506,130,26,'#fff0c1',700);
  });
  card(238*i,492,238,336,'#fffdf7',(W,H)=>{
   c.fillStyle='#44648b';c.fillRect(0,0,W,45);
   words('中心餐厅 · 0'+(i+1),W/2,23,20,'#fff',700);
   words(label,W/2,77,28,'#232e32',700);
   words(en,W/2,108,15,'#b93d1e');
   plate(W/2,193,64,i);
   words(order,W/2,287,23,'#20343c',600);
   words('取 餐 处     PICK UP',W/2,319,14,'#855a39',600);
  });
 }
 card(1428,492,620,336,'#222227',()=>{
  for(let j=0;j<=8;j++)for(let i=0;i<=14;i++){
   c.fillStyle=(i+j)%5?'#252529':'#28272a';c.fillRect(i*44,j*44,42,42);
  }
  words('K',134,167,202,'#b81c25',900,'center',151,'Arial, sans-serif');
  words('COFFEE',336,229,55,'#fff6eb',700);
  words('现磨咖啡',445,99,49,'#faf7ee',600);
 });
 for(let j=0;j<4;j++)card(j*512,828,512,305,'#fcf7e9',(W,H)=>{
  const n=['酥炸鸡柳','香脆薯条','鲜制小食','番茄酱配餐'][j];
  const e=['CHICKEN TENDERS','CRISPY FRIES','SNACKS','DIPPING SAUCE'][j];
  c.fillStyle='#b81928';c.fillRect(0,0,10,H);c.fillRect(0,0,149,27);
  words('K   ·   MENU',76,14,14,'#fff5ea',800);
  words(n,239,63,50,'#ad1830',850);
  words(e,91,191,17,'#393330',600,'center',150);
  plate(352,198,109,6);if(j>0)plate(211,246,50,j+1);
 });
 for(let j=0;j<3;j++)card(j*682,1133,682,259,['#b7432e','#e69548','#e16b27'][j],(W,H)=>{
  c.fillStyle='rgba(247,192,41,.5)';c.beginPath();c.moveTo(0,H);c.lineTo(W,169);c.lineTo(W,H);c.fill();
  plate(95,164,127,j*2);plate(578,81,104,j*2+1);
  words(['珍惜粮食','光盘行动','按需取餐'][j],336,106,49,'#fff4dd',900);
  words('SUSTech   ·   中心餐厅',336,159,19,'#ffe3a8');
 });
 card(0,1392,321,651,'#22232a',(W,H)=>{
  for(let j=0;j<22;j++)for(let i=0;i<11;i++){
   c.fillStyle=i%3===1?'#28272d':'#23232b';c.fillRect(i*32,j*32,30,30);
  }
  for(let j=0;j<4;j++){
   const x=j%2?186:36,y=113+109*j;
   c.fillStyle='#f1e3be';c.fillRect(x,y,101,35);
   words(['LATTE','MOCHA','ESPRESSO','COFFEE'][j],x+51,y+19,16,'#422813',700);
  }
  c.fillStyle='#f7eee3';c.beginPath();c.moveTo(110,259);c.lineTo(208,259);c.lineTo(193,413);c.lineTo(122,413);c.fill();
  c.fillStyle='#ce312d';c.fillRect(112,299,90,69);
  words('K',159,333,52,'#fff8eb',900);c.fillStyle='#2e282a';c.fillRect(105,244,109,18);
  words('现磨咖啡',157,553,36,'#ead5ba',700);
  words('K  COFFEE',157,603,30,'#fff5e3',700);
 });
 // Backlit panel printed using a regular letter K. The decorative roundel
 // does not include a portrait, trade-dress drawing, or source photograph.
 card(323,1392,512,512,'#a71824',()=>{
  ellipse(256,256,248,248,0,'#fff9f3');ellipse(256,256,237,237,0,'#c12028');
  words('K',254,189,257,'#fff',900,'center',214,'Arial, sans-serif');
  words('肯德基',256,359,76,'#fff',800);
 });
 card(837,1392,1128,414,'#e9ded0',(W,H)=>{
  for(let j=0;j<9;j++)for(let i=0;i<=18;i++){
   let dx=i*72-(j%2)*35,dy=j*52;
   c.fillStyle=j%2?'#eee9dd':'#ebe4d9';c.fillRect(dx,dy,70,50);
  }
  words('请沿白线排队取餐',W/2,159,94,'#ad4b21',700);
  words('Please queue here',W/2,278,61,'#404549',500);
 });
}
export function art(k){
 if(k.mm.maindish)return;
 const map=texture(px,px,draw,true,8);
 k.mm.maindish=new T.MeshStandardMaterial({map,roughness:.42,metalness:.019,side:T.DoubleSide});
 k.mm.hotdish=k.mm.maindish.clone();
 Object.assign(k.mm.hotdish,{emissiveMap:map,emissive:new T.Color(0xffffff),emissiveIntensity:.543});
}
function inkFrame(name,j){
 if(name==='dish')return [1024*(j%2),(j>>1)*164,1024,164];
 if(name==='sheet')return [j*238,492,238,336];
 if(name==='coffee')return [1428,492,620,336];
 if(name==='menu')return [j*512,828,512,305];
 if(name==='band')return [j*682,1133,682,259];
 if(name==='drinks')return [0,1392,321,651];
 if(name==='disk')return [323,1392,512,512];
 return [837,1392,1128,414];
}
function page(name,j){
 const [x,y,w,h]=inkFrame(name,j),u0=(x+2)/px,u1=(x+w-2)/px,v0=1-(y+h-2)/px,v1=1-(y+2)/px;
 return (u,v)=>[u0+(u1-u0)*u,v0+(v1-v0)*v];
}
export function card(F,x,y,z,w,h,name,j,lit=true,a=0){
 const {k,pt}=F,ink=lit?'hotdish':'maindish',uv=page(name,j);
 const q=(u,v)=>pt(x+u*w*Math.cos(a),y+v*h,z-u*w*Math.sin(a));
 if(name==='disk'){
  k.face(Array.from({length:48},(_,i)=>q(.5*Math.cos(i*TAU/48),.5*Math.sin(i*TAU/48))),0xffffff,ink,
   Array.from({length:48},(_,i)=>uv(.5+.5*Math.cos(i*TAU/48),.5+.5*Math.sin(i*TAU/48))));
 }else k.face([q(-.5,-.5),q(.5,-.5),q(.5,.5),q(-.5,.5)],0xffffff,ink,[uv(0,0),uv(1,0),uv(1,1),uv(0,1)]);
}
export function wrap(k,[x,z],y,i,r=.351,h=.779){
 const n=24,uv=page('band',i%3),P=(j,d)=>[x+r*Math.sin(TAU*j/n),y+d*h,z+r*Math.cos(TAU*j/n)];
 for(let j=0;j<n;j++){
  const a=j/n,b=(j+1)/n;
  k.face([P(j,-.5),P(j+1,-.5),P(j+1,.5),P(j,.5)],0xffffff,'maindish',[uv(a,0),uv(b,0),uv(b,1),uv(a,1)]);
 }
}

