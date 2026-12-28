// Illustrated header above the book-lined reading alcove.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {rng} from './tyShelf.js';
export function alcove(g,h){
 const {k}=g;
 const header=texture(1024,248,(c,w,H)=>{
  const r=rng(367382);
  c.fillStyle='#213831';c.fillRect(0,0,w,H);
  const colors=['#4a6e56','#446143','#465547','#63834f','#2b583b','#375b53','#988751'];
  for(let j=0;j<452;j++){
   const x=w*r(),y=H*r(),a=r()*Math.PI;
   c.fillStyle=colors[(r()*colors.length)|0];
   c.globalAlpha=.217+.561*r();c.beginPath();c.ellipse(x,y,11+r()*42,r()*16,a,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=.929;
  for(let i=0;i<23;i++){
   const x=w*r(),y=H*r();
   c.fillStyle='#923d2d';c.beginPath();c.arc(x,y,6+r()*8,0,Math.PI*2);c.fill();
  }
  c.fillStyle='#231f1c55';c.fillRect(0,0,w,H);
  c.save();c.translate(446,119);c.rotate(-.233);
  for(const s of [-1,1]){
   c.fillStyle=s<0?'#ede3c7':'#c3c0b5';
   c.beginPath();c.moveTo(0,-67);c.quadraticCurveTo(68*s,-98,143*s,-78);c.lineTo(143*s,65);c.quadraticCurveTo(71*s,46,0,78);c.closePath();c.fill();
   c.strokeStyle='#807d74';c.lineWidth=.66;
   for(let i=0;i<19;i++){
    const h=i*5.7;
    c.beginPath();c.moveTo(16*s,h-45);c.quadraticCurveTo(64*s,-65+h,128*s,h-55);c.stroke();
   }
  }
  c.restore();
  c.fillStyle='#fff5de';c.font='500 27px serif';c.fillText('窗边，慢慢读一本书',31,148);
  c.font='600 59px serif';c.fillText('简 阅',774,117);
  c.font='600 19px sans-serif';c.fillText('E A S Y R E A D',778,155);
  c.font='400 14px sans-serif';c.fillText('B O O K S',812,185);
 });
 k.mm.tyAlcove=new T.MeshBasicMaterial({map:header,toneMapped:false});
 const v=.246;
 k.face([g.pt(-2.306,h-.553,v),g.pt(2.306,h-.553,v),g.pt(2.306,h+.553,v),g.pt(-2.306,h+.553,v)],0xffffff,'tyAlcove',[[0,0],[1,0],[1,1],[0,1]]);
}
