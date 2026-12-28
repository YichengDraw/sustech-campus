// Procedural book jackets and spine rows. The covers are original graphic
// designs made for this walkthrough, not reproductions of real publications.
import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {shift} from '../center/kit.js';
const pi=Math.PI;
export function rng(s=8102){
 return ()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296;
}
const paper=['#f8f1de','#e8dcca','#f3ece5','#f8e9d6','#e1e5e6','#f5f1ef','#ded9d1','#e3eddb','#eee8fc','#fffaf1'];
const pigments=['#2e6651','#293963','#679081','#bfb092','#db7f4f','#a94039','#cfbc65','#a7cfd0','#9e596a','#104957','#e0b4af','#784734','#d2be85','#849dc3','#579da2','#88b3c3','#cf794f','#c05a33','#7b658a','#d49392','#345b94','#246a58','#7190bd','#f0ca63','#5e6678','#332f37'];
const titles=['云层手记','望远','风的尺度','风物小记','理想之城','城市与海','临窗读雨','自然纪年','繁星','乡野','星云图志','落日图集','海边纪事','古道与新街','天文随笔','生活书简','留白','星辰轨迹','无穷远处','山川','水韵','慢行南方','白昼','北方的冬','晴川','草木有声','光的形状','向山而行','半岛来信','轨道','四季如歌','村落故事','艺术与人','读懂建筑','大地来信','行迹','图像笔记','群星之间','岛屿笔记','时间标本'];
function atlas(c,w,h,spines){
 const r=rng(881328),pick=a=>a[Math.floor(r()*a.length)];
 const cols=spines?6:14,rows=spines?6:12;
 const dx=w/cols,dy=h/rows;
 for(let i=0;i<cols*rows;i++){
  c.save();c.translate(Math.floor(i%cols)*dx,Math.floor(i/cols)*dy);
  c.scale(dx/132,dy/176);
  c.beginPath();c.rect(0,0,132,176);c.clip();
  const ink=pick(pigments),plain=pick(paper),title=pick(titles);
  const dark=r()<.304;
  const base=dark?ink:plain,text=dark?plain:'#272420';
  if(spines){
   c.clearRect(0,0,132,176);
   let x=0;
   while(x<132){
    const dx=Math.min(6+r()*6,132-x),h=121+Math.floor(51*r()),sgn=r()<.473;
    const pt=pick(pigments),bg=pick(paper),dark=sgn?bg:pt;
    c.fillStyle=sgn?pt:bg;c.fillRect(x,176-h,dx,h);
    c.fillStyle=dark;c.fillRect(x,181-h,dx,1.7);
    c.fillRect(x,184-h,dx,1.0);c.fillRect(x+dx*.28,171,dx*.44,2.3);
    c.fillStyle=dark;c.textAlign='center';c.font='500 9px sans-serif';
    const name=pick(titles);
    for(let j=0;j<name.length;j++)c.fillText(name[j],x+dx*.5,201-h+j*10,dx*.82);
    c.fillStyle='#ffffff39';c.fillRect(x+.52,176-h,1.4,h);
    c.fillStyle='#100b063b';c.fillRect(x+dx-1.14,176-h,1.144,h);
    if(r()>.54){
     c.fillStyle='#f5eddd';c.fillRect(x+.4,137,dx-.8,19);
     c.fillStyle=pt;c.fillRect(x+.41,137,dx-.82,3);c.fillRect(x+.41,152,dx-.82,2);
    }
    x+=dx;
   }
  }else{
   c.fillStyle=base;c.fillRect(0,0,132,176);
   c.fillStyle=dark?pick(paper):ink;
   c.save();c.translate(67,101);
   switch(i%7){
    case 0:{
     c.beginPath();c.arc(0,0,r()*19+17,0,2*pi);c.fill();
     c.fillStyle=base;c.beginPath();c.arc(7,-9,16,0,2*pi);c.fill();
     c.strokeStyle=text;c.lineWidth=.55;
     for(let l=0;l<3;l++){c.beginPath();c.ellipse(0,0,50+l*5,7+l*2,-.5,0,pi*2);c.stroke();}
     break;
    }
    case 1:case 2:{
     c.globalAlpha=.74;
     c.beginPath();c.arc(19,-19,13+r()*8,0,pi*2);c.fill();
     for(let j=0;j<4;j++){
      c.fillStyle=j%2===0?pick(pigments):ink;c.beginPath();c.moveTo(-67,78);
      for(let p=-70;p<96;p+=14)c.lineTo(p,r()*22+14*j-24);
      c.lineTo(82,78);c.closePath();c.fill();
     }
     break;
    }
    case 3:{
     c.strokeStyle=dark?plain:ink;c.lineWidth=1.47;
     for(let j=0;j<22;j++){
      const x=j*4.2-42;c.beginPath();c.moveTo(x,39);c.quadraticCurveTo(38,-8,-x,-36);c.stroke();
     }
     break;
    }
    case 4:{
     for(let j=0;j<14;j++){
      c.fillStyle=pick(pigments);const x=-44+30*(j%3),y=-38+j*5;
      c.fillRect(x,y,15+r()*18,8+r()*25);
     }break;
    }
    case 5:{
     c.rotate(.21);c.fillRect(-22,-45,44,82);c.rotate(-1.14);c.fillStyle=pick(pigments);c.fillRect(-41,-8,87,17);
     break;
    }
    default:{
     for(let j=0;j<74;j++){c.fillStyle=pick(pigments);c.beginPath();c.arc(r()*84-42,r()*61-31,r()*4+.75,0,2*pi);c.fill();}
    }
   }
   c.restore();
   c.textAlign='center';c.fillStyle=text;c.font=(i%3===0?'500 ':'600 ')+'21px serif';c.fillText(title,67,39,111);
   c.fillStyle=dark?plain:ink;c.font='600 6.3px sans-serif';c.fillText('Nº  '+(i+101)+'     ·     '+['NATURE','LETTERS','COAST','FORM','FIELD NOTES','CITY','STORIES'][i%7],66,54,116);
   c.font='500 6px sans-serif';c.fillText('山  海  文  库',67,166);
   c.fillStyle='#2b1c1037';c.fillRect(0,0,4.7,176);
   c.fillStyle='#ffffff73';c.fillRect(4,0,.9,176);
   c.fillStyle='#2d221c21';c.fillRect(5.2,0,.9,176);
  }
  c.restore();
 }
}
export function jacketMaterials(k){
 const jacket=texture(1792,2048,(...a)=>atlas(...a,false));
 const backs=texture(1536,768,(...a)=>atlas(...a,true));
 for(const [key,map]of [['tyCover',jacket],['tyBooks',backs]]){
  const m=k.mm[key]=new T.MeshStandardMaterial({map,roughness:.486,emissiveMap:map,emissive:0xffecc7,emissiveIntensity:.229,side:T.DoubleSide,alphaTest:key==='tyBooks'?.43:0});
 }
}
function uv(index,c,r){
 const x=(index%c)/c,y=1-Math.floor(index/c)/r,w=1/c,h=1/r;
 const dx=w*.011,dy=h*.009;
 return [[x+dx,y-h+dy],[x+w-dx,y-h+dy],[x+w-dx,y-dy],[x+dx,y-dy]];
}
export function cover(f,x,y,z,w,h,choice,v=.037){
 const a=x-w/2,b=x+w/2;
 f.k.face([f.pt(a,y,z),f.pt(b,y,z),f.pt(b,y+h,z-v),f.pt(a,y+h,z-v)],0xffffff,'tyCover',uv(choice,14,12));
}
export function bookRow(f,r,w,y,face=0,z=.106,art=false){
 const k=f.k,tilt=.046;
 const n=Math.max(3,Math.round(w/.172));
 let x=-w*.5;
 for(let i=0;i<n;){
  const spine=!art&&r()>face;
  const group=spine?Math.min(n-i,2+Math.floor(2*r())):1;
  const W=group*w/n;
  if(spine){
   const h=.289+r()*.031;
   k.face([f.pt(x,y,z),f.pt(x+W,y,z),f.pt(x+W,y+h,z),f.pt(x,y+h,z)],0xffffff,'tyBooks',uv(Math.floor(r()*36),6,6));
   // A shallow block in the shadow of the spines adds depth from the side.
   f.ctr(x+W*.5,y+.116,z-.097,W-.005,.235,.172,0x97775a,'tyWood');
  }else{
   const h=.217+r()*(art?.058:.068),b=W*(.824+r()*.127);
   const d=tilt*(.72+r()*.37),v=z+.029*r()-.01,c=x+W*.5;
   const choice=Math.floor(r()*168);
   cover(f,c,y,v,b,h,choice,d);
   if(face>.84||art){
    // Page edges and the back rim of every face-out book remain visible
    // from the stair and from seats along the gallery.
    const L=c-b/2,R=c+b/2,t=v-.016;
    for(const l of [L,R])k.face([f.pt(l,y,v),f.pt(l,y+h,v-d),f.pt(l,y+h,t-d),f.pt(l,y,t)],0xcab899,'tyMatte');
    k.face([f.pt(L,y+h,v-d),f.pt(R,y+h,v-d),f.pt(R,y+h,t-d),f.pt(L,y+h,t-d)],0xe2d9c1,'tyMatte');
   }
  }
  i+=group;x+=W;
 }
}
const walnut=0x67432c,bronze=0x85613b,deep=0x382622;
export function bay(f,r,y,width,rows,front=.5,{step=.375,back=true,hit=true,lit=false,side=true,color=walnut,art=false}={}){
 const k=f.k,H=rows*step+.153;
 if(back)f.ctr(0,y+H*.5,-.141,width,H,.031,deep,'tyWood',0,true);
 f.ctr(0,y+.073,0,width,.14,.361,color,'tyWood');
 if(side)f.ctr(width*.5-.021,y+H*.5,.002,.046,H,.388,color,'tyWood');
 f.ctr(-width*.5+.019,y+H*.5,.002,.042,H,.384,color,'tyWood');
 if(hit)k.solidBox(f.origin,y+H*.5,width,H,.365,f.a);
 const w=width-.084;
 for(let j=0;j<rows;j++){
  const h=y+.142+j*step;
  f.ctr(0,h+step-.016,0,width-.039,.032,.36,color,'tyWood');
  if(lit){
   f.ctr(0,h+step-.017,.181,w,.021,.013,bronze,'tyMetal');
   if(j%2===0)f.ctr(0,h+step-.035,.119,w,.005,.031,0xffdba4,'tyLamp');
  }
  bookRow(f,r,w-.006,h,typeof front==='function'?front(j):front,.137,art);
 }
 return H;
}
export function wall(t){
 const {f,k,level,zone,route,lamp}=t,[,,y,Y,top]=level;
 zone('弧形书墙',111);
 const x=-4.983,z=-5.521,R=13.715,a0=-1.563,a1=.277,n=24;
 const r=rng(9308),step=(a1-a0)/n,w=2*R*Math.tan(step*.5);
 const point=(a,v=0)=>[x+(R-v)*Math.sin(a),z-(R-v)*Math.cos(a)];
 const tall=8.166;
 for(let i=0;i<n;i++){
  const a=a0+step*(i+.5),ctr=point(a);
  const g=frame(k,f.p(...ctr),f.a-a);
  bay(g,r,y,w+.004,21,j=>j===0?.18:j<6?.88:j>16?.71:.41,{lit:true,step:.381,side:i===n-1});
  g.ctr(0,y+tall+.076,.069,w+.017,.215,.544,0xc39b67,'tyWood',0,true);
  g.ctr(0,y+tall+.16,.313,w+.013,.058,.077,0xf2d5a6,'tyLamp');
  g.ctr(0,y+tall+.179,.899,w-.011,.077,.134,0x34322f,'tyMetal');
  // Shelf edge lighting and raking spots aimed at the curved face.
  if(i%2===0){
   const [u,v]=point(a,.579);
   for(let j=0;j<5;j++)lamp(u,y+1.213+j*1.558,v,.369);
   g.beam(0,y+tall+.131,.889,0,y+tall-.099,.721,.071,0x302d2b,'tyMetal','round');
   g.beam(0,y+tall-.098,.721,0,y+tall-.115,.699,.061,0xffefd1,'tyLamp','round');
   lamp(point(a,1.121)[0],y+tall-.31,point(a,1.121)[1],.727);
  }
  if(i%6===2)k.action(g.p(0,.209),y+1.242,'读一段书墙上的文字',()=>[
   '沿山路向上，树叶间漏下的光，像一张会移动的地图。',
   '傍晚的城市先亮起几扇窗，路灯才沿街追了上来。',
   '海岸线留给潮水的空白，一天会被写上两次。',
   '合上书的时候，窗外那一片云已经翻过了山。'
  ][(i-2)/6],2.11);
 }
 // Dark bronze closure panels at both ends of the book wall.
 for(let a of [a0,a1]){
  const g=frame(k,f.p(...point(a)),f.a-a);
  g.ctr(0,y+tall*.5,0,.071,tall,.389,bronze,'tyMetal',0,true);
 }
 route('书墙中段',-8.197,-7.378,y,[point(-.47,1.644),point(-.52,1.261),point(-.803,1.471),point(-1.155,1.363)]);
 route('弧面全景',...point(-1.376,1.451),y,[point(-.95,1.727),point(-.51,1.626),point(-.04,1.519),point(.257,1.576),[9.979,-14.261]]);
 f.spawn('桃源之光书馆 · 弧形书墙',-9.217,-9.577,y,...point(-.76),y+3.913);
}
