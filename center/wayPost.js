// The orange wayfinder in 202204 nodes 628 and 141. The two lower left
// destinations are legible; the faint short labels are inferred from nearby
// places. Projection of the cap and six faces determines the orientation.
import * as T from 'three';
import glyph from '../src/letters.json';
import {p3,shift,PI} from './kit.js';

function wayGraphics(k){
 if(!k.mm.eastDirections){
  const c=document.createElement('canvas'),w=768,h=1200; c.width=w;c.height=h;
  const ctx=c.getContext('2d');
  const g=ctx.createLinearGradient(0,0,0,162);
  g.addColorStop(0,'#283733');g.addColorStop(.87,'#233231');g.addColorStop(1,'#1c2727');
  const labels=[['一丹图书馆','YIDAN LIBRARY'],['南科大中心','SUSTECH UNIVERSITY CENTER'],['学生餐厅','CANTEEN'],['图书馆','LIBRARY'],['生活区','RESIDENCES']];
  const cn=' "Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
  for(const [i,[title,sub]]of labels.entries()){
   const direction=i>2?1:-1;
   ctx.save();ctx.translate(0,166*i);
   ctx.fillStyle=g;ctx.fillRect(0,0,768,162);
   ctx.fillStyle='#eef0e6';ctx.textAlign=direction>0?'left':'right';ctx.textBaseline='middle';
   const tx=direction>0?56:712;
   ctx.font='500 60px'+cn;ctx.fillText(title,tx,52,568);
   ctx.font='500 32px Arial, sans-serif';ctx.fillText(sub,tx,119,568);
   ctx.translate(direction>0?686:82,81);ctx.scale(direction,1);
   ctx.beginPath();ctx.arc(0,0,68,0,2*PI);ctx.fill();
   ctx.beginPath();ctx.moveTo(-43,0);ctx.lineTo(39,0);
   ctx.moveTo(5,-36);ctx.lineTo(39,0);ctx.lineTo(5,36);
   ctx.strokeStyle='#202b2a';ctx.lineWidth=11;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.restore()
  }
  for(const s of [-1,1]){
   const x=s<0?180:564,y=1017;
   ctx.save();ctx.fillStyle=s<0?'#bf572c':'#c15a2f';ctx.fillRect(x-179,y-179,358,358);ctx.translate(x,y+109);ctx.scale(218,-218);
   ctx.fillStyle='#edeee4';
   for(const set of glyph.emblem.shapes){
    ctx.beginPath();
    for(const ring of set){
      ring.forEach(([u,v],j)=>j?ctx.lineTo(u,v):ctx.moveTo(u,v));ctx.closePath()
    }
    ctx.fill('evenodd')
   }
   ctx.restore()
  }
  const t=new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
  k.mm.eastDirections=new T.MeshStandardMaterial({color:0xffffff,map:t,roughness:.437,metalness:.159});
 }
}
export function eastPost(k){
 const base=[-147.003,36.836],center=27.303-k.ground,cap=.346,a=.827;
 const P=(angle,u,z)=>shift(base,angle,u,z);
 const place=(angle,offset,width,depth,y,h,lo,hi,from,to)=>{
   const uv=[[from/768,1-hi/1200],[to/768,1-hi/1200],[to/768,1-lo/1200],[from/768,1-lo/1200]];
   const l=P(angle,offset-width*.5,depth),r=P(angle,offset+width*.5,depth);
   k.face([p3(l,y-h/2),p3(r,y-h/2),p3(r,y+h/2),p3(l,y+h/2)],0xffffff,'eastDirections',uv)
 };
 wayGraphics(k);
 const grey=0x939796,graf=0x273332,tangerine=0xb95023;
 k.cyl(base,center*.5-.13,.062,center-.173,grey,'alum',true,true);
 k.shadow(base,.014,.584,.574,a);
 k.cyl(base,.018,.152,.036,0x636765,'steel',true);
 k.cyl(base,.042,.084,.019,0x83847e,'alum');
 for(let n=0;n<5;n++)k.cyl(P(n*2*PI/5,.112,0),.048,.014,.027,0x90938f,'steel');
 k.box(base,center,cap,cap,cap,tangerine,'alum',a,true);
 for(let i=0;i<4;i++){
   const turn=a+i*PI/2;
   place(turn,0,cap-.003,cap*.5+.0009,center,cap-.003,841,1192,4,355);
   for(const sign of [-1,1]){
     k.box(P(turn,sign*(cap*.5-.006),cap*.5+.0006),center,.007,cap-.004,.005,0x964421,'alum',turn)
   }
 }
 for(let i=0;i<3;i++){
   const y=center-.298-.214*i;
   k.box(base,y,.156,.195,.156,tangerine,'alum',a,true);
   k.cyl(base,y-.103,.094,.017,0x393c37,'steel');
   for(let n=0;n<4;n++){
     const angle=a+n*PI/2;
     k.box(P(angle,.048,.079),y,.009,.19,.006,0xdc7b4e,'alum',angle);
     for(let v of [-.068,.068])k.cyl(P(angle,-.047,.081),y+v,.005,.007,0x666762,'steel');
   }
 }
 const arms=[
  [0,-1,-.443,.881,.286],[1,-1,.074,1.017,.512],[2,-1,.074,1.017,.726],
  [3,1,1.551,1.023,.512],[4,1,1.551,1.023,.726]
 ];
 for(let [id,dir,angle,end,dy] of arms){
   const width=end-.097,offset=dir*(end+.097)*.5,y=center-dy,h=.197;
   const centerP=P(angle,offset,0);
   k.box(centerP,y,width,h,.052,graf,'alum',angle,true);
   k.box(centerP,y+h*.5,width-.001,.008,.05,0x424843,'alum',angle);
   k.box(centerP,y-h*.5,width-.002,.007,.051,0x202623,'alum',angle);
   place(angle,offset,width-.003,.027,y,h-.005,166*id+2,166*id+159,2,766);
   for(let i of [-1,1])k.box(P(angle,dir*.13,-.031),y+i*.056,.172,.013,.054,grey,'alum',angle);
 }
}

