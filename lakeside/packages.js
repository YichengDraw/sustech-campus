// Packet silhouettes and original room-scale printed labels.
import * as T from 'three';
import {TAU,PI,seedRand} from '../center/kit.js';
const labels=['鲜牛奶','茉莉茶','低脂酸奶','燕麦片','柠檬茶','鲜橙汁','每日坚果','曲奇'];
const copy=['FRESH MILK','JASMINE','YOGURT','ROLLED OATS','LEMON TEA','ORANGE','NUT MIX','BUTTER COOKIE'];
const colors=['#4489b6','#27725b','#b5373c','#cf8931','#b79e2b','#df6b26','#693d27','#65476e'];
export function groceries(c,w,h){
 const r=seedRand(5911);
 const ellipse=(x,y,a,b,theta,col)=>{c.beginPath();c.ellipse(x,y,a,b,theta,0,TAU);c.fillStyle=col;c.fill();};
 for(let i=0;i<8;i++){
  const x=i%4*256,y=Math.floor(i/4)*512;
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,256,512);c.clip();
  const primary=colors[i],paper=['#e4f3f3','#fcf4ce','#ffede0','#fff1bd','#edecee','#fbe693','#f8dfbe','#f6dec8'][i];
  const g=c.createLinearGradient(0,0,0,512);
  g.addColorStop(0,primary);g.addColorStop(1,i===3?'#8c4b17':primary);
  c.fillStyle=g;c.fillRect(0,0,256,512);
  c.fillStyle=paper;
  if(!i||i===2||i===6){
   c.beginPath();c.moveTo(-10,46);c.lineTo(258,46);c.lineTo(258,276);c.quadraticCurveTo(79,i===6?510:380,-7,219);c.fill();
  }else if(i===1){
   for(let j=0;j<126;j++){
    const u=256*r(),v=512*r(),s=5+r()*11;
    ellipse(u,v,s,3+r()*5,PI*r(),'#8dcb8833');
   }
   c.fillStyle=paper;c.fillRect(92,41,72,319);
  }else if(i===3||i===7){
   c.fillRect(0,85,256,103);
   c.fillRect(0,196,256,13);
   c.strokeStyle=paper;c.lineWidth=6;c.strokeRect(17,31,222,427);
  }else{
   c.beginPath();c.moveTo(0,205);c.lineTo(256,92);c.lineTo(256,319);c.lineTo(0,436);c.fill();
  }
  c.fillStyle=i===4||i===5?paper:primary;
  c.font='bold 45px "Noto Sans CJK SC",sans-serif';c.textAlign='center';
  if(i===1){
   for(let j=0;j<3;j++)c.fillText(labels[i][j],128,116+j*64);
  }else c.fillText(labels[i],128,i===4||i===5?93:144,207);
  c.font='bold 18px sans-serif';
  c.fillText(copy[i],128,i===1?318:i===4||i===5?119:171,190);
  const ink=i===7?'#ab693b':i===3?'#eca645':i===1?'#638b46':i===0?'#457994':i===2?'#b5362d':i===4?'#eac03e':'#df8427';
  const y0=i===1?381:326;
  if(i===1){
   for(let j=0;j<5;j++)ellipse(128+24*Math.cos(j*TAU/5),y0+24*Math.sin(j*TAU/5),28,18,j*TAU/5,'#f7efe0');
   ellipse(128,y0,9,9,0,'#e7ae41');
  }else if(i===3||i===6){
   for(let j=0;j<19;j++){
    const a=j*2.398,rad=Math.sqrt(j)*16;
    ellipse(126+rad*Math.cos(a),y0+rad*Math.sin(a),14,9,a,i===3?(j%2?'#ffe091':'#e3c48d'):(j%2?'#b88451':'#dfb987'));
   }
  }else if(i===0){
   ellipse(120,357,164,66,-.063,'#f6fbfc');ellipse(147,367,178,58,.046,'#78b8d2');
   ellipse(65,300,8,14,-.46,'#e5f4f8');ellipse(187,291,6,12,.46,'#e5f4f8');
  }else{
   ellipse(124,y0,68,78,.313,'#fff0c5');ellipse(124,y0,56,67,.313,ink);
   if(i===4||i===5)for(let j=0;j<8;j++){
    const a=TAU*j/8;c.strokeStyle='#ffe8a7';c.lineWidth=2.7;c.beginPath();c.moveTo(124,y0);c.lineTo(124+57*Math.cos(a),y0+63*Math.sin(a));c.stroke();
   }
   if(i===7||i===2)for(let j=0;j<19;j++){
    const a=j*2.398,rad=Math.sqrt(j)*11;ellipse(124+rad*Math.cos(a),y0+rad*Math.sin(a),3,5,a,i===7?'#562b1d':'#ffd19e');
   }
   if(i!==7)ellipse(151,y0-66,31,14,-.667,'#669159');
  }
  c.fillStyle=paper;c.fillRect(41,432,174,3);
  c.font='bold 17px sans-serif';c.fillText(i===3||i>=6?'125 g':'250 mL',122,459);
  for(let x=0;x<256;x+=3.5){c.fillStyle='#341e161e';c.fillRect(x,474,1.8,36);c.fillRect(x,0,1.8,31);}
  if(i===6||i===3){
   const gr=c.createLinearGradient(0,0,256,0);
   gr.addColorStop(0,'#46200f44');gr.addColorStop(.225,'#fff7db35');gr.addColorStop(.613,'#fdf5dc06');gr.addColorStop(1,'#240f073f');
   c.fillStyle=gr;c.fillRect(0,0,256,512);
  }
  c.restore();
 }
}
export function carton(i){
 const foil=i===3||i===6;
 const milk=i===0||i===2;
 const rings=foil?[[0,.439,.11],[.11,.468,.44],[.73,.491,.451],[.92,.47,.069],[1,.46,.039]]:milk?[[0,.446,.443],[.82,.446,.443],[.958,.446,.031],[1,.446,.017]]:[[0,.452,.423],[.069,.481,.493],[.931,.481,.493],[1,.452,.423]];
 const p=[],uv=[],ids=[];
 const add=(x,y,z,u,v)=>{p.push(x,y-.5,z);uv.push(((i%4)+.01+.98*u)*.25,(1-Math.floor(i/4)+.008+.984*v)*.5);};
 for(let j=0;j<rings.length;j++){
  const [h,x,z]=rings[j],t=p.length/3;
  add(-x,h,z,0,h);add(x,h,z,1,h);add(x,h,-z,.041,h);add(-x,h,-z,.932,h);add(-x,h,z,.013,h);
  if(j)for(let e=t;e<t+4;e++)ids.push(e-5,e-4,e,e-4,e+1,e);
 }
 const end=p.length/3-5;ids.push(end,end+1,end+2,end,end+2,end+3,0,2,1,0,3,2);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);
 g.computeVertexNormals();return g;
}
