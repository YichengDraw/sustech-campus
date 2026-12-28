import * as T from 'three';
import {seedRand,p3,at,distance} from './kit.js';
// Procedural ink and paper. A single original landscape is shown on both
// sides of the guest room, with individual compositions cropped from its ends.
function wash(){
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas'),w=1280,h=512;
 c.width=w;c.height=h;
 const q=c.getContext('2d'),rand=seedRand(6182817);
 const paper=q.createLinearGradient(0,0,0,h);
 for(const [v,t]of [[0,'#b4c1bb'],[.345,'#eadecb'],[.62,'#f4ead3'],[1,'#c8c7af']])paper.addColorStop(v,t);
 q.fillStyle=paper;q.fillRect(0,0,w,h);
 q.fillStyle='#c26a40';q.beginPath();q.arc(791,111,28,0,Math.PI*2);q.fill();
 q.lineWidth=1.1;
 const spine=[];
 for(let j=1;j<9;j++){
  const ridge=q.createLinearGradient(0,66+j*25,0,208+j*26);
  const x=17*j;
  ridge.addColorStop(0,j<5?'rgba(75,100,106,.397)':'rgba(39,79,85,.75)');
  ridge.addColorStop(1,'rgba(132,153,148,.035)');
  q.fillStyle=ridge;q.beginPath();q.moveTo(0,h);
  const line=[];
  for(let i=0;i<w;i++){
   let a=0;
   for(let k=1;k<=6;k++)a+=(41/(k*k)+13/k)*Math.sin(i*.0047*Math.pow(2.19,k)+x*k+j*.945);
   const y0=148+(j-1)*26+a*.851+rand()*3-64*Math.pow(Math.abs(i-649)/690,2.19);
   q.lineTo(i,y0);line.push(y0);
  }
  q.lineTo(w,h);q.closePath();q.fill();
  for(let e=0;e<986;e++){
   const i=rand()*w|0,y=line[i]+rand()*17,depth=rand()*29;
   q.strokeStyle='rgba(42,69,70,'+rand()*.119+')';q.beginPath();q.moveTo(i,y);q.lineTo(i+depth*.292,y+depth);q.stroke();
  }
 }
 for(let j=0;j<1447;j++){
  const x=rand()*w,y=341+rand()*167;
  q.strokeStyle='rgba(255,255,236,'+rand()*.246+')';q.beginPath();q.moveTo(x,y);q.lineTo(x+rand()*65,y);q.stroke();
 }
 function pine(x,y,k){
  q.save();q.translate(x,y);q.scale(k,k);
  q.strokeStyle='#1f4545';q.fillStyle='#2b4e4e';q.lineWidth=3;
  q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(-3,-55,6,-88);q.stroke();
  for(let i=0;i<8;i++){
   const s=i%2?-1:1,t=13+i*9,d=s*(12+rand()*15);
   q.beginPath();q.moveTo(3,-t);q.lineTo(d,-t-9);q.stroke();
   for(let r=0;r<27;r++){q.beginPath();q.ellipse(d+rand()*28-14,-t-13+rand()*7,rand()*7,2,0,0,Math.PI*2);q.fill();}
  }
  q.restore();
 }
 for(const edge of [-1,1]){
  const base=edge<0?0:w;
  q.fillStyle='#294e50';q.beginPath();q.moveTo(base,h);q.lineTo(base,336);
  for(let i=1;i<=292;i++)q.lineTo(base-edge*i,338+134*Math.sin(i*.0053)+rand()*9);
  q.lineTo(base-332*edge,h);q.fill();
  for(let i=0;i<22;i++){
   const t=38+rand()*163;pine(base-edge*t,364+125*Math.sin(t*.0053),.24+rand()*.997);
  }
 }
 q.lineWidth=2;q.strokeStyle='#596767';
 for(let j=0;j<9;j++){
  const x=371+rand()*189,y=118+rand()*54;
  q.beginPath();q.moveTo(x-10,y-6);q.lineTo(x,y);q.lineTo(x+9,y-6);q.stroke();
 }
 const bytes=q.getImageData(0,0,w,h);
 for(let i=0;i<bytes.data.length;i+=4){
  const noise=(rand()-.5)*13;
  for(let t=0;t<3;t++)bytes.data[i+t]+=noise;
 }
 q.putImageData(bytes,0,0);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 return tex;
}
export function landscape(k,a,b,y,h,d){
 if(!k.mm.ink)k.mm.ink=new T.MeshStandardMaterial({map:wash(),roughness:.874,metalness:0,side:T.DoubleSide});
 const x0=d<0?.11:.046,x1=d<0?.987:.914;
 k.face([p3(a,y),p3(b,y),p3(b,y+h),p3(a,y+h)],0xffffff,'ink',[[x0,0],[x1,0],[x1,1],[x0,1]]);
}
