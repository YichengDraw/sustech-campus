// Shared artwork for the teaching desk and the open student laptops.
// The regular lecture screen is sampled directly, including live changes.
import {machine} from '../furnishings.js';
import {CN} from '../../science/materials.js';

function atlas(k){
 if(k.mat.eseKeys)return;
 const {T}=k,draw=document.createElement('canvas');
 draw.width=768;draw.height=1024;
 const c=draw.getContext('2d');
 const box=(x,y,w,h,col,r=0)=>{
   c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 };
 const text=(x,y,w,col,s)=>{c.fillStyle=col;c.font='500 '+w+'px '+CN;c.fillText(s,x,y)};
 box(0,0,768,1024,'#10191f');
 for(let j=0;j<5;j++){
   const letters=['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./',''][j];
   for(let i=0;i<13;i++){
      const x=24+i*55+(j===2?8:j===3?17:0),y=22+j*53;
      if(j===4&&i>2&&i<9)continue;
      const w=j===4&&i===2?377:47;
      box(x,y,w,43,'#333b41',5);
      if(i&&letters[i-1])text(x+18,y+29,17,'#ecf0f1',letters[i-1])
   }
 }
 box(0,316,768,708,'#344963');
 box(0,358,768,508,'#ebf0f4');
 box(0,358,768,38,'#cbd8e2');box(0,397,768,42,'#194a76');
 for(let i=0;i<3;i++)box(20+i*22,371,11,11,['#ab5c4d','#c78a48','#5c9479'][i],6);
 for(let i=0;i<4;i++)text(32+86*i,426,16,'#f5f7f9',['文件','编辑','查看','插入'][i]);
 for(let i=0;i<5;i++){
    const y=457+i*73;
    box(21,y,106,65,i?'#f9fafc':'#27618e');
    for(let j=0;j<3;j++)box(27,y+13+j*8,79-j*6,4,i?'#93a3b3':'#e9f3ff')
 }
 box(149,453,594,374,'#ffffff');
 text(181,501,24,'#214467','一平方米地面上的降雨记录');
 text(182,538,14,'#5a7589','记录降雨量、留存量和流出水量');
 box(179,556,534,2,'#59969a');
 for(let i=0;i<12;i++){
    const h=53+97*Math.sin(.19+i*.229)**2;
    box(190+i*42,762-h,29,h,'#5091b9');
    box(190+i*42,762-h*.41,29,h*.41,'#79b5a4')
 }
 box(182,762,528,1,'#aab8c0');
 const tex=new T.CanvasTexture(draw);tex.anisotropy=6;tex.colorSpace=T.SRGBColorSpace;
 const keys=k.mat.eseKeys=k.mat.inside.clone();
 keys.name='804 · 笔记本按键';keys.map=tex;
 keys.onBeforeCompile=k.mat.inside.onBeforeCompile;
 keys.customProgramCacheKey=()=>'804-computer';
 k.mat.eseChart=new T.MeshBasicMaterial({name:'804 · 观察记录',color:0xadbacc,map:tex,toneMapped:false});
 const old=k.materials.dispose;
 k.materials.dispose=()=>{old();tex.dispose()}
}

const keypad=[.016,.715,.984,.715,.984,.993,.016,.993];
const notes=[.008,.158,.992,.158,.992,.649,.008,.649];
export function laptop(k,x,y,z,a=0,chart=false){
 atlas(k);machine(k,x,y,z,a);
 const c=Math.cos(a),s=Math.sin(a);
 const p=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 const border=(u,v)=>p(u,.125+v*.96639+.0014,-.1238-v*.25708);
 k.face(chart?'eseChart':'eseScreen',border(-.152,-.1),border(.152,-.1),border(.152,.1),border(-.152,.1),0xffffff,chart?notes:undefined);
 k.face('eseKeys',p(-.149,.0257,.066),p(.149,.0257,.066),p(.149,.0257,-.067),p(-.149,.0257,-.067),0xffffff,keypad);
 k.shape('trim','box',p(-.004,.021,.091),[.097,.002,.038],0x898e93,a);
 for(const sign of [-1,1])k.beam('seatBase',p(.126*sign,.019,-.103),p(.159*sign,.019,-.103),.008,0x34393c);
 k.beam('inside',p(0,.234,-.166),p(0,.234,-.157),.0032,0x080b11);
 k.beam('beacon',p(.014,.234,-.163),p(.014,.234,-.158),.0011,0x71989c)
}
