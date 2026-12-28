// Original type and line art for the public stage. Switch themes at the
// lectern or the console, without importing portraits or embedded music.
import * as T from 'three';
import {texture} from '../gym/frame.js';

const faces='"Noto Sans CJK SC","PingFang SC",sans-serif';
const topics=[
 ['“三区”融合发展微论坛','社区   ·   园区   ·   校区',0x192676,0x3132c1,'NANSHAN    I PARK    /    FORUM'],
 ['图书室 · 咖吧','读书会    /    从书架走到城市',0x003b3f,0x108676,'READING    /    IPARK'],
 ['塘朗山脚下','学苑大道沿线建筑小展',0x212338,0x575277,'CITY    /    ARCHITECTURE'],
 ['青年创客沙龙','材料    ·    光学    ·    设计',0x5a231a,0xcc462c,'MAKERS    /    COMMUNITY']
];
const rgb=v=>'#'+v.toString(16).padStart(6,'0');
function wave(c,w,h,i,shift=0){
 c.lineWidth=1.14;
 for(let j=0;j<59;j++){
  c.beginPath();
  for(let u=0;u<181;u++){
   const x=u/180;
   const t=x*7.917+j*.013+shift;
   const y=h*(.821+j*.00276+(.111+.066*Math.cos(t*.53))*Math.sin(t+i*.914)-.054*Math.sin(2.247*t));
   if(!u)c.moveTo(w*x,y);else c.lineTo(w*x,y);
  }
  c.strokeStyle='rgba(209,251,255,'+(.184+.093*Math.cos(j*.427))+')';c.stroke();
 }
}
function drawing(c,w,h,i){
 const [title,sub,from,to,tag]=topics[i];
 const g=c.createLinearGradient(0,h,w,0);
 g.addColorStop(0,rgb(from));g.addColorStop(.634,rgb(to));g.addColorStop(1,rgb(from));
 c.fillStyle=g;c.fillRect(0,0,w,h);
 wave(c,w,h,i);
 c.save();c.globalAlpha=.187;c.strokeStyle='#b5ddfa';c.lineWidth=.926;
 for(let j=0;j<28;j++){
  const l=w*j*.0367;c.beginPath();c.moveTo(l,h*.053);c.lineTo(l,h*.12);c.stroke();
 }
 c.restore();
 c.textAlign='center';c.fillStyle='#f4f7ff';
 c.font='700 '+Math.floor(h*.132)+'px '+faces;c.fillText(title,w*.5,.403*h,w*.853);
 c.font='500 '+Math.floor(h*.058)+'px '+faces;c.fillText(sub,w*.5,h*.545,w*.839);
 c.font='400 '+Math.floor(h*.034)+'px '+faces;c.fillStyle='#bad0eb';c.fillText(tag,w*.5,h*.658,w*.792);
 c.fillStyle='#11171a22';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1);
}

export function panel(o,x,y,z,width,height){
 const {f}=o,{k,pt}=f;
 let slide=0;
 const tex=texture(1536,768,(c,w,h)=>drawing(c,w,h,0));
 if(tex)tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
 const m=k.mm.iForum=new T.MeshBasicMaterial({map:tex,toneMapped:false,side:T.DoubleSide});
 k.face([[x,y-height/2,z+width/2],[x,y-height/2,z-width/2],[x,y+height/2,z-width/2],[x,y+height/2,z+width/2]].map(p=>pt(...p)),0xffffff,'iForum',[[0,0],[1,0],[1,1],[0,1]]);
 const change=()=>{
  slide=(slide+1)%topics.length;
  if(tex){drawing(tex.image.getContext('2d'),tex.image.width,tex.image.height,slide);tex.needsUpdate=true;}
  return '论坛屏幕 · '+topics[slide][0];
 };
 k.action(f.p(-15.588,-7.714),o.y+1.243,'切换 · 演讲主题',change,2.77);
 k.action(f.p(-1.829,-7.502),o.y+1.223,'切换 · 投影内容',change,2.674);
 return m;
}

export function covers(k){
 if(k.mm.iLibrary)return;
 const tex=texture(1536,768,(c,w,h)=>{
  let seed=51889;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const board=['#263e54','#544639','#7e3027','#dbddd5','#c6c1a3','#968259','#334e4e','#9baaba','#bc7649','#c57565','#e8e1c8','#203140','#8d723d','#506878'];
  c.fillStyle='#523f2c';c.fillRect(0,0,w,h);
  for(let j=0;j<6;j++){
   const base=(j+1)*128;
   let l=0;
   while(l<w-2){
    const b=Math.min(w-l,6+Math.round(rand()**2*22)),h1=72+Math.floor(48*rand()),t=base-h1;
    const tone=board[Math.floor(rand()*board.length)];
    c.fillStyle=tone;c.fillRect(l,t,b,h1);
    c.fillStyle='#fffdf141';c.fillRect(l+1,t+2,1,h1-4);
    c.fillStyle='#15181655';c.fillRect(l+b-2,t,2,h1);
    c.fillStyle=rand()>.4?'#eceddcaa':'#1f273393';
    if(rand()>.25)c.fillRect(l+1,t+4,b-2,2);
    for(let a=0,j=1+Math.floor(rand()*5);a<j;a++)c.fillRect(l+b*.292,t+11+6*a,b*.412,3+rand());
    if(b>11&&rand()>.28){
     c.font='700 6px '+faces;c.textAlign='center';c.fillText(String(192+Math.floor(rand()*654)),l+b*.5,base-26,b-2);
    }
    c.fillStyle='#ebe9d7';c.fillRect(l+1,base-16,b-2,10);
    c.fillStyle=rand()<.31?'#bf3f34':'#49737e';
    c.fillRect(l+1,base-11,b-2,2);
    c.fillStyle='#25292c8a';c.fillRect(l+1,base-14,b-2,1);
    l+=b+1;
    if(rand()<.014)l+=3+Math.floor(rand()*26);
   }
  }
 });
 const m=k.mm.iLibrary=k.mm.iMatte.clone();
 m.map=tex;m.onBeforeCompile=k.mm.iMatte.onBeforeCompile;m.customProgramCacheKey=k.mm.iMatte.customProgramCacheKey;
}
