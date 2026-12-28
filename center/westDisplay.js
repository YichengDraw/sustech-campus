// Original teaching diagram for the rolling display. Compare local
// apparent solar noon for three declinations at the campus latitude.
import * as T from 'three';
import {PI} from './kit.js';
import {texture} from '../gym/frame.js';
const ink=0x202226,black=0x131519;
const titles=['冬至','春分','夏至'];
function paint(c,i){
 const font='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
 const text=(str,x,y,fs,color='#224044',weight=500)=>{
  c.font=weight+' '+fs+'px '+font;
  c.fillStyle=color;c.fillText(str,x,y);
 };
 const stroke=(x,y,X,Y,col,w=2)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);
  c.lineWidth=w;c.strokeStyle=col;c.stroke();
 };
 c.fillStyle='#f7f6f1';c.fillRect(0,0,1280,720);
 const h=90-Math.abs(22.6-[-23.44,0,23.44][i]),alpha=h*PI/180;
 c.fillStyle='#0e5260';c.fillRect(0,0,1280,85);
 text('南方科技大学',44,55,36,'#f5f9f4',650);
 text('本科教学交流',1041,53,26,'#e2eded');
 text('一束日光怎样照进教室',46,182,55,'#193e4a',680);
 text('深圳  ·  北纬 22.6°     /     当地太阳正午',50,243,27,'#284950');
 c.fillStyle='#dbe9ed';c.fillRect(47,281,734,376);
 for(let k=0;k<6;k++)stroke(82,361+47*k,749,361+47*k,'#cedee1',1);
 for(let k=0;k<8;k++)stroke(112+85*k,320,112+85*k,595,'#cedee1',1);
 const ox=430,oy=594,sgn=i===2?-1:1;
 const X=ox+sgn*249*Math.cos(alpha),Y=oy-249*Math.sin(alpha);
 const glow=c.createRadialGradient(X,Y,4,X,Y,66);
 glow.addColorStop(0,'#ffb846');glow.addColorStop(.36,'#fac863ad');glow.addColorStop(1,'#ffdc8800');
 c.fillStyle=glow;c.fillRect(X-69,Y-69,138,138);
 c.beginPath();c.arc(X,Y,21,0,PI*2);c.fillStyle='#ed9c36';c.fill();
 stroke(ox,oy,X,Y,'#e49434',4);
 stroke(73,oy,755,oy,'#47757e',3);
 stroke(ox,oy,ox,318,'#96b8c2',2);
 const reach=157/Math.tan(alpha);
 stroke(ox,oy-157,ox-sgn*reach,oy,'#d88827',2);
 stroke(ox,oy,ox-sgn*reach,oy,'#2f535f',11);
 stroke(ox,oy,ox,oy-157,'#396c76',8);
 c.beginPath();c.arc(ox,oy,75,i===2?PI:TAU-alpha,i===2?PI+alpha:TAU,false);
 c.strokeStyle='#ca7e35';c.lineWidth=3;c.stroke();
 text('北',88,636,23,'#32616f');text('南',705,636,23,'#32616f');
 text(titles[i],842,337,42,'#123e46',680);
 text('正午太阳高度角',842,403,30,'#476c72');
 text(h.toFixed(2)+'°',837,503,84,'#b86620',680);
 text('一米竖杆的影长约 '+(1/Math.tan(alpha)).toFixed(2)+' 米',842,581,26,'#46646a');
 for(let j=0;j<3;j++){
  c.fillStyle=j===i?'#407785':'#d0dedd';
  c.fillRect(843+119*j,637,105,8);
 }
}
const TAU=PI*2;
export function display(k,r,state){
 const u=-3.072,v=.779,b=10.016,h=b+1.454;
 const {ctr,p,beam,pt}=r;
 const W=2.279,H=1.298;
 ctr(u,h,v,W,H,.088,black,'read');
 ctr(u,h,v-.099,1.672,.694,.143,ink,'rubber');
 ctr(u,h-.684,v-.052,1.489,.081,.29,black,'rubber');
 for(const s of [-1,1]){
  const a=u+s*.727;
  for(const t of [-1,1]){
   const x=a+s*.143,z=v+t*.411-.088;
   beam(a,h-.349,v-.152,x,b+.107,z,.0262,ink,'alum');
   k.cyl(p(x,z),b+.087,.02,.054,0x606467,'steel');
   beam(x-.02,b+.036,z,x+.023,b+.036,z,.037,black,'rubber');
   k.shadow(p(x,z),b-.005,.222,.165,r.a);
  }
  ctr(a,h-.182,v-.164,.076,.926,.074,ink,'alum');
  beam(a+s*.117,b+.252,v-.437,a+s*.11,b+.25,v+.258,.018,iron);
  for(let j=0;j<20;j++)ctr(u+s*(.628+.012*j),h-.632,v+.045,.004,.011,.002,0x55565b,'alum');
 }
 // Rear crossbrace, power lead and visible low outlet.
 beam(u-.743,h-.352,v-.193,u+.742,h-.352,v-.193,.025,ink);
 for(const j of [-1,1]){
  const a=u+j*.591;
  beam(a,h-.346,v-.183,a+j*.123,b+.144,v-.437,.011,0x313634);
  beam(a+j*.123,b+.144,v-.437,a+j*.16,b+.034,.043,.009,0x313634);
  ctr(a+j*.16,b+.084,.017,.116,.157,.054,0xdeddd9,'read');
 }
 ctr(u,h+H*.5+.018,v,.236,.035,.098,black,'rubber');
 k.cyl(p(u,v-.009),h+H*.5+.082,.045,.124,ink,'rubber');
 beam(u,h+.771,v-.045,u,h+.771,v+.066,.047,black);
 beam(u,h+.771,v+.063,u,h+.771,v+.074,.033,0x6c7988,'mirror');
 beam(u,h+.771,v+.074,u,h+.771,v+.081,.022,0x17263e,'mirror');
 ctr(u+.983,h-.632,v+.047,.014,.005,.002,0xb1e2d7,'line');
 k.solidBox(p(u,v-.035),b+1.075,W,2.211,.868,r.a);
 k.shadow(p(u,v),b-.001,2.556,1.532,r.a);
 if(k.rawBake)return;
 const map=texture(1280,720,c=>paint(c,0));
 if(map)map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 k.mm.lectureView=new T.MeshBasicMaterial({map,toneMapped:true,color:new T.Color().setRGB(1.045,1.064,1.104)});
 const d=2.207,e=d*9/16,point=(s,t)=>pt(u+s*d*.5,h+t*e*.5,v+.046);
 k.face([point(-1,-1),point(1,-1),point(1,1),point(-1,1)],0xffffff,'lectureView',[[0,0],[1,0],[1,1],[0,1]]);
 const next=(auto=false)=>{
  if(auto!==true&&state.speaker){const a=state.speaker;a.manualUntil=(a.time||0)+92;a.next=a.manualUntil;a.pressed=false;}
  state.lesson=(state.lesson+1)%3;
  if(map){paint(map.image.getContext('2d'),state.lesson);map.needsUpdate=true;}
  return '教学演示 · '+titles[state.lesson]+'正午的日照';
 };
 k.action(p(u,v+.168),h,'切换 302 日照课件',next,3.01);
 k.action(p(-3.068,8.896),b+.949,'遥控 302 会议屏',next,2.869);
 state.next=next;
}
const iron=0x343436;

