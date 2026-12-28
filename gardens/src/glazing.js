// Ground and storey windows contain a drawn pleated curtain, a dark rail,
// a deep sill and an unlit strip behind the opening sash. One repeat per bay.
import {texture} from '../../gym/frame.js';
import {seedRand} from '../../center/kit.js';
function blinds(c,w,h){
 const rand=seedRand(19785);
 const g=c.createLinearGradient(0,0,0,h);
 for(const [x,col] of [[0,'#606465'],[.094,'#b3b9b8'],[.24,'#dee2de'],[.73,'#cacdcb'],[.92,'#abafa9'],[1,'#686e69']])g.addColorStop(x,col);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let x=0;x<w;x++){
  const s=x/w;
  let wave=Math.sin(129*s+.34*Math.sin(38*s)+.067*rand());
  let a=.12+.145*wave+.062*Math.sin(256*s)+.023*rand();
  if(s>.29&&s<.607)a=.431+.028*Math.sin(31*s)+rand()*.049;
  c.fillStyle=a<0?'rgba(249,250,242,'+(-2*a)+')':'rgba(26,37,49,'+a+')';
  c.fillRect(x,0,1,h);
 }
 for(const [x,t]of [[.29,.009],[.602,.007],[.023,.007],[.988,.005]]){
  c.fillStyle='rgba(31,42,52,.36)';c.fillRect(x*w,0,w*t,h);
 }
 for(let i=0;i<6;i++){
  const x=(.306+rand()*.245)*w,y=(.55+rand()*.312)*h;
  c.fillStyle='rgba(49,57,64,.12)';c.fillRect(x,y,(.025+rand()*.041)*w,.77*h);
 }
 c.fillStyle='rgba(55,65,64,.37)';c.fillRect(0,0,w,h*.058);c.fillRect(0,h*.947,w,h*.029);
 c.fillStyle='rgba(252,253,244,.21)';c.fillRect(.083*w,.086*h,.148*w,.017*h);
 c.fillRect(.28*w,.096*h,.164*w,.021*h);
}
export function glazing(k){
 const t=texture(384,256,blinds);t.anisotropy=4;
 for(const name of ['sash','duskSash']){
  const m=k.mm[name];m.map=t;m.color.setRGB(1.61,1.605,1.57);
  if(name==='duskSash')m.emissiveMap=t;
 }
}

