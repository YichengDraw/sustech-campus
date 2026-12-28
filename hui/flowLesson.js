// Potential flow around a circular cylinder, in the free-stream frame.
// Advect the dye with the analytic velocity; no movie frames or fixed paths.
import {seedRand,clamp} from '../center/kit.js';

export function flowLesson(q){
 const {k}=q;
 let last=-1,stamp=0,pulse=0;
 const rd=seedRand(91637);
 const W=537,H=254,ox=196,oy=145;
 let front=null,back=null,ctx=null,painter=null;
 const drops=new Float32Array(172*2);
 for(let i=0;i<drops.length;i+=2){
  drops[i]=rd()*W;drops[i+1]=H*.04+rd()*.92*H;
 }
 const moves=[
  {U:.44,R:37,angle:0,what:'低速来流'},
  {U:1.24,R:37,angle:0,what:'加快来流'},
  {U:1.24,R:57,angle:0,what:'加粗圆柱'},
  {U:1.24,R:48,angle:-.243,what:'改变风向'}
 ];
 let A=0,B=0,U=0,R=0,vx=0,vy=0;
 function velocity(x,y){
  const a=x-W*.5,b=y-H*.5,rr=a*a+b*b;
  const r=R*R/Math.max(rr,R*R),d=1/Math.max(rr,R*R);
  const p=r*d*(a*a-b*b),s=2*r*d*a*b;
  vx=(1-p)*A-s*B;
  vy=(1+p)*B-s*A;
  return rr<R*R;
 }
 function build(i){
  const m=moves[i];U=m.U;R=m.R;
  A=Math.cos(m.angle);B=Math.sin(m.angle);
  const c=back;
  const label=(text,x,y,n,color='#173f48',weight=530)=>{
   c.font=weight+' '+n+'px "PingFang SC","Noto Sans CJK SC",sans-serif';
   c.fillStyle=color;c.fillText(text,x,y);
  };
  c.textBaseline='middle';
  c.fillStyle='#f6f6f2';c.fillRect(0,0,768,432);
  c.fillStyle='#b44531';c.fillRect(0,0,8,432);
  label('力学与航空航天工程系',32,32,16,'#1f7977',650);label('SUSTech',624,32,22,'#c25d23',690);
  label('圆柱绕流实验',31,81,34,'#28374b',660);label('理想流体在圆柱两侧加速，前后两端形成驻点。',32,119,17,'#516979');
  label('0'+(i+1)+'    /    04',37,173,17,'#8b9da1');label(m.what,36,214,24,'#af4725',620);
  label('速度',36,271,15,'#677c83');label(U.toFixed(2)+' m/s',36,301,22);
  label('直径',36,351,15,'#677c83');label((2*R/92).toFixed(2)+' m',36,381,22);
  const g=c.createImageData(W,H),t=g.data;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const o=4*(j*W+i),wall=velocity(i+.5,j+.5),v=Math.hypot(vx,vy)*U;
   const band=clamp(v/1.339,0,1),hot=clamp((v-1.31)/.91,0,1);
   t[o]=wall?219:13+band*22+hot*198;
   t[o+1]=wall?222:44+band*117-hot*49;
   t[o+2]=wall?226:87+band*75-hot*77;
   t[o+3]=255;
  }
  c.putImageData(g,ox,oy);
  c.save();c.translate(ox+W/2,oy+H/2);c.rotate(m.angle);
  c.beginPath();c.strokeStyle='rgba(241,249,245,.46)';c.lineWidth=.84;
  for(let j=-8;j<=8;j++)if(j){
   const psi=j*14.1;
   for(let i=-306;i<305;i+=3){
    let lo=Math.max(Math.abs(psi),Math.sqrt(Math.max(0,R*R-i*i))),hi=Math.abs(psi)+R;
    for(let n=0;n<14;n++){
     const y=(lo+hi)/2;
     if(y*(1-R*R/(i*i+y*y))<Math.abs(psi))lo=y;else hi=y;
    }
    const Y=Math.sign(psi)*(lo+hi)/2;
    const x=i*A-Y*B,y=i*B+Y*A;
    if(i===-306||Math.abs(x)>W*.5-2||Math.abs(y)>H*.5-1)c.moveTo(i,Y);
    else c.lineTo(i,Y);
   }
  }
  c.stroke();
  c.beginPath();c.arc(0,0,R,0,Math.PI*2);
  c.lineWidth=1.66;c.strokeStyle='#f6f6f2';c.fillStyle='#cfd7d5';c.fill();c.stroke();c.restore();
  label('色带表示流速    低',197,416,13,'#546e7a');label('高',431,416,13,'#546e7a');
  for(let k=0;k<90;k++){
   const v=2.4*k/90,p=Math.min(1,v/1.34),r=clamp((v-1.31)/.91,0,1);
   c.fillStyle='rgb('+(13+p*22+r*198)+','+(44+p*117-r*49)+','+(87+p*75-r*77)+')';c.fillRect(322+k*1.1,412,2,8);
  }
  label('无黏、不可压缩、无环量',565,416,13,'#526975');
 }
 function expose(dt){
  ctx.drawImage(front,0,0);ctx.fillStyle='#fffadb';ctx.save();ctx.translate(ox,oy);
  ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
  const n=Math.max(1,Math.ceil(dt*80)),step=dt*U*92/n;
  for(let i=0;i<drops.length;i+=2){
   let x=drops[i],y=drops[i+1];
   for(let j=0;j<n;j++){
    if(velocity(x,y)||x>W+2||y<0||y>H){x=rd()*4;y=rd()*H;velocity(x,y);}
    velocity(x+step*vx*.5,y+step*vy*.5);
    x+=step*vx;y+=step*vy;
   }
   ctx.beginPath();ctx.arc(x,y,1.254,0,Math.PI*2);ctx.fill();
   drops[i]=x;drops[i+1]=y;
  }
  ctx.restore();if(painter)painter.needsUpdate=true;
 }
 function draw(c,i){
  if(!front){front=document.createElement('canvas');front.width=768;front.height=432;back=front.getContext('2d');}
  ctx=c;
  if(last!==i){build(i);last=i;}
  expose(0);
 }
 k.updaters.push((dt,t,camera)=>{
  if(!camera||!painter||!ctx||!k.zones.spaceflow?.visible||k.presenters.flow.power()<.37)return;
  if((stamp+=dt)<1/28)return;
  const u=q.uv([camera.position.x,camera.position.z]);
  if(Math.abs(u[0])<q.w+.187&&u[1]>0&&u[1]<q.L+.122&&Math.abs(camera.position.y-q.B-k.ground-1.58)<2.17){
   expose(Math.min(.125,stamp));pulse++;
  }
  stamp=0;
 });
 return {draw,bind(texture){painter=texture;},state:()=>({index:last,U,R,pulse})};
}
