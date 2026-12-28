// Lixing Rd, the mouth of the lane between Lychee and Chuangyuan.
// April 2022 campus panoramas at 899. Distances are fit to the curb,
// not to a live road sign. Keep the entire crossing clear of trunks.
import {H,standard,D,point,rng} from './base.js';
import {paintTexture} from './geom.js';
export function northCorner(b,p){
 const a=-.238,yaw=-.238,ax=36.389,az=-745.064,r=rng(4029);
 const to=(x,z,h=0)=>{let [u,v]=point(ax,az,a,x,z);return [u,H(u,v)+h,v]};
 const pos=(x,z,h)=>{let [u,v]=point(ax,az,a,x,z);return [u,h,v]};
 function panel(key,draw){
  const map=paintTexture(key,320,320,c=>draw(c));
  return standard(key,0xf7f9fc,.391,.123,{map,alphaTest:.46})
 }
 const up=panel('立行路 · 直行',c=>{
  c.fillStyle='#edeee9';c.fillRect(0,0,320,320);
  c.fillStyle='#165197';c.fillRect(7,7,306,306);
  c.fillStyle='#f1f4ef';c.beginPath();
  for(const [x,y]of [[160,35],[254,151],[179,119],[179,276],[141,276],[141,119],[66,151]])c.lineTo(x,y);
  c.closePath();c.fill()
 });
 const stop=panel('立行路 · 禁停',c=>{
  for(const [R,color]of [[158,'#faf5e7'],[152,'#bd3626'],[132,'#165197']]){
   c.fillStyle=color;c.beginPath();c.arc(160,160,R,0,Math.PI*2);c.fill()
  }
  c.translate(160,160);c.rotate(-.785);c.fillStyle='#c73329';c.fillRect(-12,-139,24,278);
  c.fillRect(-139,-12,278,24)
 });
 const floor=to(0,0)[1]
 b.disk('steel',...pos(0,0,floor+1.777),.042,3.557,0,0xcacbc2,10,true,.854);
 b.disk('steel',...pos(0,0,floor+.135),.077,.29,0,0xa2a6a3,12);
 D.colliders.push({center:pos(0,0,floor+1.77),cylinder:[3.59,.058],group:'sign'});
 b.box('white',...pos(0,.044,floor+3.304),.629,.642,.029,yaw,0xb7b8aa);
 p.label(up,...pos(0,.061,floor+3.304),.627,.639,yaw);
 p.label(stop,...pos(0,.063,floor+2.69),.57,.57,yaw);
 for(const h of [3.476,3.127,2.861,2.509]){
  b.box('steel',...pos(0,.014,floor+h),.398,.044,.048,yaw,0xbac0c3);
  b.disk('steel',...pos(0,0,floor+h),.053,.056,0,0xb4b7ac,9)
 }
 // Granite curb and a clipped hedge. Measure each slab on the local slope.
 const tones=[0x868a5f,0x718041,0x69733c,0x939d4b,0x71864d];
 for(let j=0;j<10;j++){
  let z=-j*.762+.326,base=to(1.04,z)[1];
  b.box('inStone',...pos(1.04,z,base+.264),1.213,.606,.76,a,j%2?0xb6aa91:0xc0b198,false,true)
  b.box('inStone',...pos(1.04,z,base+.59),1.289,.071,.766,a,0xd0c2a6,false,true);
  D.colliders.push({center:pos(1.04,z,base+.4),size:[1.245,.816,.751],yaw:a,group:'planter'});
  for(let m=0;m<10;m++){
   const wh=.187+.089*r(),u=.633+(m%3)*.404+r()*.083;
   b.oval('leaf',...pos(u,z+(Math.floor(m/3)-1.45)*.222,base+.711+r()*.063),wh*1.18,wh,.274,a+r(),tones[Math.floor(r()*5)],7,true)
  }
 }
}
