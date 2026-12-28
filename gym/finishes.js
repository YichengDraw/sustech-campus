import * as T from 'three';
import {seedRand,PI,TAU} from '../center/kit.js';
import {texture} from './frame.js';

function ground(c,w,h){
 const r=seedRand(6207),pixels=c.createImageData(w,h);
 const row=Array.from({length:3},()=>Array.from({length:2},()=>r()*9-4));
 for(let v=0;v<h;v++)for(let u=0;u<w;u++){
  const y=v*3/h,x=u*2/w;
  const edgeX=Math.abs(x-Math.round(x))*w/2,edgeY=Math.abs(y-Math.round(y))*h/3,d=Math.min(edgeX,edgeY);
  const chip=243+row[Math.floor(y)][Math.floor(x)]+r()*12-8;
  const stain=1.5*Math.sin(x*TAU+Math.cos(y*TAU))+Math.sin(y*TAU*.33+Math.cos(x*TAU*5))*2.73;
  const k=chip+stain-(d<.64?51:d<1.564?19:d<2.322?-5:0);
  const i=4*(u+v*w);pixels.data[i]=k;pixels.data[i+1]=k;pixels.data[i+2]=k-.8;pixels.data[i+3]=255;
 }
 c.putImageData(pixels,0,0);
 for(let i=0;i<9100;i++){
  const rr=r();
  c.fillStyle='rgba(81,78,75,'+(.057+.263*r())+')';
  c.fillRect(r()*w,r()*h,.22+1.08*rr,.38+1.17*rr);
 }
}
// Fine foliage at the lip of a planter. At distance each clump is a few
// alpha-tested planes rather than dozens of individually animated petals.
function foliage(c,w,h,flowers){
 const r=seedRand(32311);
 const leaf=(x,y,a,radius,tint,slim)=>{
  c.save();c.translate(x,y);c.rotate(a);
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-radius*slim,-radius*.31,-radius*slim*.54,-radius*.78,0,-radius);
  c.bezierCurveTo(radius*slim*.59,-radius*.65,radius*slim,-radius*.367,0,0);
  c.fillStyle=tint;c.fill();
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-radius*.864);c.strokeStyle='rgba(248,245,176,.14)';c.lineWidth=.917;c.stroke();
  c.restore();
 };
 for(let j=0;j<900;j++){
  const u=r()*.95+.025,t=Math.min(1,r()+.526*(u-.5)**2);
  const lit=1-t,col=Math.round(42+r()*51+lit*42);
  leaf(w*u,44+t*(h-22),r()*3.63-1.815,12+r()*39,'rgb('+(col*.709)+','+col+','+col*.412+')',.28+r()*.326);
 }
 if(flowers)for(let j=0;j<76;j++){
  const u=.063+.874*r(),v=.135+r()**1.75*.669+.18*(u-.5)**2;
  for(let i=0;i<4;i++){
   const x=u*w+r()*14-7,y=v*h+r()*17-8;
   const t=r(),a=r()*6,hue=r()>.5?'185,42,84':'229,80,109';
   for(let q=0;q<3;q++)leaf(x,y,a+q*2.094,9+t*12,'rgba('+hue+',.96)',.86);
   c.fillStyle='#fdca83';c.fillRect(x-1,y-1,2.35,2.22);
  }
 }
}
export function finishes(k){
 k.mm.slabs.color.setHex(0xffffff);
 k.mm.slabs.map=texture(768,768,ground,true,8);k.mm.slabs.normalMap=null;
 for(const [name,bloom]of [['hedge',false],['roses',true]]){
  k.mm[name]=new T.MeshStandardMaterial({map:texture(512,512,(c,w,h)=>foliage(c,w,h,bloom)),roughness:.923,metalness:.01,side:T.DoubleSide,alphaTest:.32});
 }
 k.geos.brush=new T.PlaneGeometry(1,1);
}
