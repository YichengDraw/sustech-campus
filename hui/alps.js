// A generated layered mountain panorama, using independent noise at every
// scale to suggest fissures, pasture, and progressively hazier distant ridges.
import * as T from 'three';
import {PI,seedRand} from '../center/kit.js';
import {texture} from '../gym/frame.js';
function alpine(c,w,h){
 const rng=seedRand(21735);
 let sky=c.createLinearGradient(0,0,0,h*.51);
 sky.addColorStop(0,'#72b2c8');sky.addColorStop(1,'#eaf0e9');
 c.fillStyle=sky;c.fillRect(0,0,w,h);
 for(let i=0;i<100;i++){
  let x=w*rng(),y=h*.288*rng(),r=(.028+.132*rng())*w;
  let g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba(255,250,244,.36)');g.addColorStop(1,'rgba(252,251,247,0)');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
 }
 const noise=(x,a)=>Math.sin(x*135+a*3.51)*.007+Math.cos(x*62+a*.9)*.013+Math.sin(x*551+a*.43)*.004+(rng()-.5)*.009;
 const curves=[];
 for(let j=0;j<6;j++){
  const pts=[];
  for(let x=0;x<=w;x++){
   const t=x/w,v=noise(t,j);
   let y=.256+j*.063+.06*Math.cos(17*t+5*j)+.051*Math.sin(8.2*t-2.22*j)+v;
   if(j===3)y=.496-.395*Math.exp(-Math.pow((t-.412)/.167,2))+.028*Math.sin(t*55)+3*v;
   if(j===4)y=.634-.31*Math.exp(-Math.pow((t-.341)/.252,2))+.026*Math.cos(24*t)+v*.62;
   if(j===5)y=.733-.238*Math.exp(-Math.pow((t-.826)/.161,2))+.037*Math.cos(t*19)+v*.6;
   pts.push(y*h);
  }
  curves.push(pts);
 }
 for(let j=0;j<6;j++){
  const pal=[['#a1c4ca','#d1ded7'],['#7eaaaf','#c0d2cb'],['#649193','#afc7b9'],['#455f68','#86a399'],['#7fa549','#415e42'],['#4d7451','#1f4142']];
  const a=curves[j];let g=c.createLinearGradient(0,Math.min(...a),0,h);
  g.addColorStop(0,pal[j][0]);g.addColorStop(1,pal[j][1]);
  c.beginPath();c.moveTo(0,h);
  for(let i=0;i<=w;i++)c.lineTo(i,a[i]);
  c.lineTo(w,h);c.closePath();c.fillStyle=g;c.fill();c.save();c.clip();
  for(let i=0;i<w;i++){
   const v=i/w,dir=v<.39?1:-1;
   const xx=i+dir*(58+rng()*57);
   const grad=dir*(a[i]-a[Math.max(0,i-8)])*.045;
   c.fillStyle=grad>.02?'rgba(33,51,56,.14)':'rgba(237,248,212,.07)';
   c.beginPath();c.moveTo(i,a[i]);c.lineTo(xx,h*.785);c.lineTo(i+2,a[i+1]);c.closePath();c.fill();
   if(j===3&&a[i]<h*.168&&rng()>.33){
    c.strokeStyle='#dae5d7a1';c.beginPath();c.moveTo(i,a[i]);
    c.lineTo(i+(rng()-.62)*13,a[i]+rng()*18.2);c.stroke();
   }
  }
  if(j===4){
   c.fillStyle='#a3bb4cbb';c.beginPath();c.moveTo(.339*w,.205*h);c.lineTo(.813*w,.732*h);c.lineTo(.337*w,.511*h);c.closePath();c.fill();
   for(let i=0;i<2200;i++){
    const x=rng()*w,y=rng()*h,s=1+rng()*1.71;
    c.fillStyle=rng()<.48?'#2e52543d':'#f4dfa53d';c.fillRect(x,y,s,s*.7);
   }
  }
  c.restore();
 }
 c.fillStyle='#254853';c.font='700 26px sans-serif';c.fillText('SUSTech',29,54);c.font='600 18px sans-serif';c.fillText('地球与空间科学系',31,82);
}
export function mountain(k){
 k.mm.alpine=new T.MeshStandardMaterial({roughness:.82,map:texture(1024,512,alpine)});
}
