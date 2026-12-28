import {PI,TAU,rand} from '../science/kit.js';

// Original botanical drawings. Several folded cards share the same small cutout sheet.
export function leafAtlas(T){
 const N=256,c=document.createElement('canvas');c.width=4*N;c.height=N*2;
 const ctx=c.getContext('2d'),rng=rand(9752);
 const texture=new T.CanvasTexture(c);texture.name='白雀山林下植物';texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
 const uv=(i,x0=0,x1=1,y0=0,y1=1)=>{
   const u=.25*(i%4)+.001,v=(i<4?.5:0)+.002;
   let a=u+.248*x0,b=u+.248*x1,h=v+.496*y0,t=v+.496*y1;return [a,h,b,h,b,t,a,t]
 };
 function draw(fn){
   ctx.beginPath();fn(ctx)
 }
 function stroke(w,c){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.lineCap='round';ctx.stroke()}
 function gradient(points,colors){
   const g=ctx.createLinearGradient(...points);for(let i=0;i<colors.length;i++)g.addColorStop(i/(colors.length-1),colors[i]);return g
 }
 function petal(x,y,theta,length,width,colors,shine,veins=8){
   ctx.save();ctx.translate(x,y);ctx.rotate(theta);let w=width*.5,h=length;
   draw(p=>{p.moveTo(0,0);p.bezierCurveTo(-w*.74,-h*.126,-w*1.72,-h*.49,0,-h);p.bezierCurveTo(w*1.55,-h*.44,w*.83,-h*.151,0,0)});
   ctx.fillStyle=gradient([-w,-h*.28,w,-h*.64],colors);ctx.fill();ctx.clip();
   draw(p=>{p.moveTo(0,.5);p.quadraticCurveTo(-w*.051,-h*.45,0,-h*.95)});stroke(Math.max(.65,w*.058),shine);
   for(let side of [-1,1])for(let j=0;j<veins;j++){
     let y=-(j+1)*h/(veins+2);
     draw(p=>{p.moveTo(0,y);p.quadraticCurveTo(side*w*.71,y-h*.078,side*w*.96,y-h*.21)});stroke(.55,'#f2ffd452')
   }ctx.restore()
 }
 function blade(){
   draw(p=>{p.moveTo(126,250);p.quadraticCurveTo(137,139,126,37)});stroke(3.48,'#697845');
   for(let j=0;j<7;j++){
     const side=j%2?1:-1;
     petal(127+Math.sin(j*.6)*4,226-j*23,side*(1.108-j*.058),92+rng()*27,33+rng()*10,
       ['#335835','#6f9146','#366035','#24533a'],'#b0b766')
   }
   petal(128,76,.034,69,36,['#486b36','#93ad4d','#57842d','#365732'],'#bdc869')
 }
 function taro(){
   ctx.save();
   draw(p=>{
     p.moveTo(128,216);p.bezierCurveTo(65,304,-28,169,33,104);
     p.bezierCurveTo(60,63,107,37,128,5);p.bezierCurveTo(143,38,223,83,235,123);
     p.bezierCurveTo(274,229,172,284,128,216)
   });
   ctx.fillStyle=gradient([11,185,242,113],['#254e2a','#508334','#74a440','#376632','#467236','#1b4329']);ctx.fill();
   ctx.clip();
   for(let side of [-1,1])for(let j=0;j<9;j++){
      let b=207-j*19,a=side*(127-j*7);
      draw(p=>{p.moveTo(128,b);p.quadraticCurveTo(128+a*.731,b+37-j*9,128+a,b+52-j*17)});stroke(2.4-j*.16,'#b7d774a3')
   }
   draw(p=>{p.moveTo(128,220);p.lineTo(128,13)});stroke(3,'#a5bd60');ctx.restore()
 }
 function flower(x,y,r,count,gold,small=false){
   ctx.save();ctx.translate(x,y);
   const rows=small?1:3;
   for(let ring=0;ring<rows;ring++)for(let h=0;h<count;h++){
     const theta=TAU*(h/count+ring*.113);
     ctx.save();ctx.rotate(theta);
     const w=r*(1-.273*ring);
     draw(p=>{p.moveTo(0,0);p.bezierCurveTo(-w*.82,-w*.56,-w*.38,-w*1.11,0,-w*.94);
        p.bezierCurveTo(w*.28,-w*1.16,w*.76,-w*.47,0,0)});
     const col=gold?['#a86218','#efaf15','#fce36b']:small?['#9b1f13','#f34223','#ff6c45']:['#6a131a','#db2341','#f77483'];
     ctx.fillStyle=gradient([0,0,w*.15,-w],col);ctx.fill();ctx.restore()
   }
   for(let i=0;i<(small?3:44);i++){
     let t=TAU*rng(),d=r*rng()*.17;
     draw(p=>p.arc(Math.cos(t)*d,Math.sin(t)*d,Math.max(.71,r*.034),0,TAU));ctx.fillStyle=i%2?'#ffcf5d':'#ca7e25';ctx.fill()
   }
   ctx.restore()
 }
 function rosette(idx){
   for(let j=0;j<13;j++){
     const a=j*2.3999;
     petal(128+Math.sin(a)*11,128-Math.cos(a)*11,a,68+rng()*49,idx===2?65:49,['#233e23','#527835','#446a30','#18391f'],'#8aa34f')
   }
   if(idx===2){flower(100,163,53,9,false);flower(179,104,31,7,false)}
   else if(idx===3)for(let i=0;i<13;i++){
      let t=i*2.4,r=22+Math.sqrt(rng())*53;flower(128+Math.cos(t)*r,125+Math.sin(t)*r,24,5,true,true)
   }else for(let i=0;i<67;i++){
      let t=i*2.4,r=Math.sqrt(rng())*78;flower(128+Math.cos(t)*r,125+Math.sin(t)*r,7+rng()*8,4,false,true)
   }
 }
 function dry(){
   petal(128,246,-.014,226,138,['#663e20','#a36d35','#b88741','#81572d','#543318'],'#d69c5c',13);
   for(let j=0;j<68;j++){
     let a=TAU*rng(),d=rng();
     draw(p=>p.arc(126+Math.cos(a)*d*50,137+Math.sin(a)*d*84,rng()*6,0,TAU));ctx.fillStyle='#4a240b44';ctx.fill()
   }
 }
 function grass(){
   for(let j=0;j<64;j++){
     let x=71+112*rng(),y=249-25*rng(),h=62+147*rng(),dx=(rng()-.5)*140;
     draw(p=>{p.moveTo(x,y);p.quadraticCurveTo(x+dx*.3,y-h*.55,x+dx,y-h);p.quadraticCurveTo(x+dx*.3+9,y-h*.6,x+5,y)});
     ctx.fillStyle=gradient([0,y,0,y-h],[j%2?'#273917':'#5a5427',j%3?'#779143':'#626f32','#a0aa56']);ctx.fill()
   }
 }
 function fern(){
   draw(p=>{p.moveTo(128,247);p.quadraticCurveTo(137,153,128,5)});stroke(4,'#7a8a46');
   for(let j=0;j<18;j++)for(let sign of [-1,1]){
     let h=99*Math.pow(1-j/18,.51)+10;
     petal(128+4*Math.sin(PI*j/18),236-j*12.17,sign*(1.23-.026*j),h,14,['#304628','#729e45','#58873e','#3e6529'],'#95b956',3)
   }
 }
 for(let j=0;j<8;j++){
   ctx.save();ctx.translate(N*(j%4),j<4?0:N);ctx.beginPath();ctx.rect(0,0,N,N);ctx.clip();
   [blade,taro,()=>rosette(2),()=>rosette(3),dry,grass,()=>rosette(6),fern][j]();ctx.restore()
 }
 return {texture,uv}
}
