// Original asphalt, rubber deposits and maintenance seams for the simulated
// airfield. Allocate this texture only when the pilot selects the runway.
import {rand} from './hardware.js';
export function buildStrip(T){
 const c=document.createElement('canvas'),w=c.width=512,h=c.height=3712;
 const ctx=c.getContext('2d',{alpha:false}),random=rand(971),buf=ctx.createImageData(w,h);
 const bands=Array.from({length:w},(_,i)=>5*Math.sin(i*.2059)+random()*5);
 for(let y=0,i=0;y<h;y++){
  const dx=(y-h*.5)*1454/h;
  const smudge=.2+.8*Math.exp(-(((Math.abs(dx)-415)/173)**2)),shift=Math.sin(y*.0068)*.28;
  const section=((y/139)|0)%3;
  for(let x=0;x<w;x++,i+=4){
   const z=Math.abs((x-w*.5)*(52/w)+shift);
   const shadow=Math.exp(-(((z-1.41)/1.79)**2));
   const line=Math.min(1,Math.max(0,(z-19.891)*.5));
   const grain=10*(random()+random()-1),flake=random()<.011?random()*22:0;
   const tire=(-29+bands[x]*1.8)*shadow*smudge;
   const a=77+section*1.71+grain+flake+tire+6*line+bands[x]*.344;
   buf.data[i]=a;buf.data[i+1]=a+2;buf.data[i+2]=a+3;buf.data[i+3]=255;
  }
 }
 ctx.putImageData(buf,0,0);
 ctx.save();ctx.scale(w/52,h/1454);ctx.translate(26,727);
 for(let j=-8;j<=8;j++){
  ctx.lineWidth=.085+random()*.074;ctx.strokeStyle='rgba(7,9,10,.25)';
  ctx.beginPath();for(let y=-730;y<=732;y+=6.37)ctx.lineTo(j*3.172+random()*.083,y);ctx.stroke();
 }
 for(let i=-16;i<=16;i++){
  ctx.beginPath();for(let x=-26;x<=26;x+=1.372)ctx.lineTo(x,i*43.731+random()*.082);ctx.stroke()
 }
 for(const sign of [-1,1]){
  for(let i=0;i<64;i++){
   const x=(.469+random()*2.31)*(random()<.5?-1:1),y=(212+random()*368)*sign;
   ctx.strokeStyle='rgba(21,22,19,'+(.08+.172*random())+')';ctx.lineWidth=random()*.455+.092;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.48*(random()-.5),y-sign*(7+random()*26));ctx.stroke()
  }
  ctx.save();ctx.translate(0,sign*638);if(sign<0)ctx.rotate(Math.PI);
  ctx.scale(1,2.3);ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle='#eae8db';ctx.font='bold 14px sans-serif';ctx.fillText(sign>0?'36':'18',0,0,17);
  ctx.restore();
 }
 ctx.strokeStyle='#d29b4b';ctx.lineWidth=.238;
 for(let i=-2;i<=2;i++){
  const y=-76+112*i;
  ctx.beginPath();ctx.moveTo(26,y);ctx.quadraticCurveTo(.37,y,.37,y+23);ctx.stroke()
 }
 ctx.restore();
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 const m=new T.MeshLambertMaterial({map:tex});
 const mesh=new T.Mesh(new T.PlaneGeometry(52,1454),m);mesh.rotation.x=-Math.PI/2;mesh.position.y=17.518;
 mesh.name='练习跑道';
 return {mesh,dispose(){mesh.geometry.dispose();m.dispose();tex.dispose()}};
}
