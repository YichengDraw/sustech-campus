// Original hand-drawn labels. The coffee corner is an interpretation of the
// former student service desk described in the university's club history.
import * as T from 'three';
import {TAU,PI,seedRand} from '../center/kit.js';
import {texture,frame} from '../gym/frame.js';
const wood=0x936542,metal=0xc2c3ba,ivory=0xece5d6,dark=0x35423c;
function wallArt(c,W,H) {
 const rng=seedRand(8701);
 const dot=(x,y,rx,ry,theta,fill)=>{
  c.beginPath();c.ellipse(x,y,rx,ry,theta,0,TAU);c.fillStyle=fill;c.fill();
 };
 const text=(x,y,txt,col,size,family='sans-serif',weight=600)=>{
  c.fillStyle=col;c.font=weight+' '+size+'px '+family;c.fillText(txt,x,y);
 };
 for(let j=0;j<3;j++){
  c.save();c.translate(j*336+8,8);c.beginPath();c.rect(0,0,332,489);c.clip();
  const bg=['#efe4ca','#265449','#b95131'][j],light=['#254b40','#edd8b4','#f3d8aa'][j];
  c.fillStyle=bg;c.fillRect(0,0,332,489);
  c.strokeStyle=light;c.lineWidth=1.3;c.strokeRect(14,14,304,460);
  c.textAlign='center';
  text(166,51,'Z H I R E N    C O F F E E',light,13);
  text(166,123,['果实','烘焙','萃取'][j],light,41,'"Noto Sans CJK SC",sans-serif');
  text(166,149,['COFFEE CHERRY','ROASTING','EXTRACTION'][j],light,15);
  if(j===0){
   c.beginPath();c.moveTo(76,403);c.bezierCurveTo(98,341,172,307,242,195);c.strokeStyle='#476349';c.lineWidth=5;c.stroke();
   for(let i=0;i<3;i++){
    const x=111+i*43,y=345-i*49;
    for(let s of [-1,1]){
     const rot=s===-1?-2.026:-.079;
     c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=i%2===0?'#467b57':'#638867';
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(26,-28,62,-35,86,0);c.bezierCurveTo(51,17,40,22,0,0);c.fill();
     c.strokeStyle='#ced0a0';c.lineWidth=1.65;c.beginPath();c.moveTo(0,0);c.lineTo(80,-1.7);c.stroke();c.restore();
    }
    for(const [dx,dy]of [[-8,-9],[7,-1],[1,13]]){
     dot(x+dx,y+dy,10,12,.24,rng()<.5?'#b93726':'#cb5028');dot(x+dx-4,y+dy-4,3,4,.04,'#ffd29c');
    }
   }
  }else if(j===1){
   for(let i=0;i<5;i++){
    const a=i*TAU/5-.941;
    c.save();c.translate(166+76*Math.cos(a),288+79*Math.sin(a));c.rotate(a);
    dot(0,0,43,29,.01,['#dbae79','#cd8551','#a95a32','#7b412d','#4c3228'][i]);
    c.strokeStyle='#eed6a2';c.lineWidth=2.6;c.beginPath();c.moveTo(-40,1);c.bezierCurveTo(-16,-16,22,15,40,-4);c.stroke();c.restore();
   }
   dot(166,288,12,12,0,'#eac793');
  }else{
   c.strokeStyle=light;c.lineWidth=4;
   c.beginPath();c.moveTo(96,215);c.lineTo(236,215);c.lineTo(185,296);c.lineTo(147,296);c.closePath();c.stroke();
   for(let i=0;i<6;i++){
    c.beginPath();c.moveTo(110+22*i,224);c.lineTo(147+5*i,288);c.stroke();
   }
   c.fillStyle=light;c.fillRect(85,296,162,8);c.fillRect(114,341,104,8);
   c.beginPath();c.arc(165,345,49,0,PI);c.stroke();c.beginPath();c.arc(219,356,15,-PI*.47,.69*PI);c.stroke();
   dot(163,322,4,7,0,'#54291e');
  }
  c.fillStyle=light;c.fillRect(40,421,252,1.6);
  text(166,454,'致 仁 书 院    ·    咖 啡',light,14,'"Noto Sans CJK SC",sans-serif');
  for(let i=0;i<1307;i++){
   c.fillStyle=rng()<.5?'#fff7c622':'#26060118';c.fillRect(rng()*332,rng()*489,.5+rng(),.5+rng()*2);
  }
  c.restore();
 }
}
function wallDisplay(q){
 const {k}=q;
 k.mm.beanCard=new T.MeshStandardMaterial({map:texture(1024,512,wallArt),roughness:.61});
 const f=frame(k,q.p(.137,-3.873),q.a+PI/2);
 for(let n=0;n<3;n++){
  const x=(n-1)*1.134,w=.871,h=1.288,y=1.985;
  f.ctr(x,y,0,w+.089,h+.091,.072,wood,'wood');
  f.ctr(x,y,.037,w+.044,h+.047,.007,ivory,'read');
  const u=(8+336*n)/1024,v=u+332/1024;
  k.face([f.pt(x-w/2,y-h/2,.042),f.pt(x+w/2,y-h/2,.042),f.pt(x+w/2,y+h/2,.042),f.pt(x-w/2,y+h/2,.042)],0xffffff,'beanCard',[[u,.031],[v,.031],[v,.984],[u,.984]]);
 }
}
export function coffeeTools(q){
 const {k,b}=q,y=b+1.068,z=-5.163;
 wallDisplay(q);
 const hopper=new T.LatheGeometry([[.001,0],[.18,0],[.41,.261],[.498,.955],[.486,.994],[.452,.984],[.389,.278],[.126,.03],[0,.03]].map(p=>new T.Vector2(...p)),17);
 k.geos.hopper=hopper;
 // A grinder with transparent hopper, burr collar, dosing chute and fork.
 const x=2.388;
 q.ctr(x,y+.028,z,.235,.054,.318,dark,'alum');
 q.posts(x,z-.064,y+.033,y+.308,.083,metal,false);
 q.posts(x,z-.064,y+.293,y+.347,.097,dark,false);
 q.posts(x,z-.064,y+.348,y+.39,.094,0xaeae9f,false);
 k.primitive('hopper',q.p(x,z-.064),y+.386,.197,.203,.198,0x88a9ab,'glass',q.a);
 k.primitive('hopper',q.p(x,z-.064),y+.391,.173,.11,.173,0x583423,'wood',q.a);
 q.posts(x,z-.064,y+.586,y+.603,.105,dark,false);
 for(let i=0;i<16;i++){
  const a=i*2.39,r=.019+.048*(i%4)*.333;
  k.primitive('globe',q.p(x+r*Math.cos(a),z-.064+r*Math.sin(a)),y+.501,.029,.014,.019,i%2?0x68391d:0x4c2816,'read',a);
 }
 q.beam(x,y+.313,z+.019,x,y+.242,z+.078,.019,metal,'steel');
 q.posts(x,z+.087,y+.199,y+.244,.026,dark,false);
 q.ctr(x,y+.115,z+.053,.112,.025,.085,metal,'steel');
 q.ctr(x,y+.242,z+.036,.087,.041,.017,0x2f3331,'alum');
 q.ctr(x,y+.24,z+.046,.063,.028,.006,0xc7d6c5,'line');
 for(let i=0;i<3;i++){
  const u=5.665+i*.169;
  k.primitive('hopper',q.p(u,z-.031),y+.011,.134,.105,.133,ivory,'read');
  for(let h=0;h<=5-i;h++)q.posts(u,z-.031,y+.108+h*.013,y+.117+h*.013,.066,h%2?ivory:0xdbc6a2,false);
 }
 // Carafes and low paper packets on the rear ledge.
 for(let i=0;i<11;i++){
  const u=1.417+i*.482,w=.168,z0=-7.102,Y=b+.957;
  if(i<4){
   q.posts(u,z0,Y,Y+.351,.107,i%2?metal:dark,false);
   q.posts(u,z0,Y+.347,Y+.381,.081,0x252b29,false);
   q.ctr(u+.122,Y+.224,z0,.054,.151,.037,0x313939,'alum');
  }else{
   q.ctr(u,Y+.144,z0,w,.284,.113,i%3?0xcbab76:0x476150,'read');
   q.ctr(u,Y+.298,z0,w+.002,.032,.094,0xa48757,'read');
   q.ctr(u,Y+.145,z0+.058,w*.731,.101,.007,0xede0b9,'read');
   q.ctr(u,Y+.156,z0+.063,w*.48,.013,.004,0x735b48,'read');
  }
 }
}
