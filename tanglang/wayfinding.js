// Original interpretation panels. All blocks, paths, and elevations are drawn
// from the same geometry used by the walk, including the route to the station.
import * as T from 'three';
import {texture} from '../gym/frame.js';
import {seedRand} from '../center/kit.js';
import plan from './yujing.json';
import links from './yj-links.json';

const entries=[
 ['长源街区','CHANGYUAN','留仙大道东侧　·　三处街区共用空中步道'],
 ['三座塔楼','ELEVATION','北侧立面以深色窗框分出四组玻璃窗'],
 ['层叠庭院','COURTYARD','园路绕过水庭，连到南边的长源二街'],
 ['书院与群山','RIDGELINES','向西北望去，可以看见山脚下的南科大校园'],
 ['长岭陂站','CHANGLINGPI','从地铁站搭乘 5 号线，下一站便是塘朗'],
 ['天空的颜色','REFLECTIONS','晴天，蓝色的天光落在玻璃和水面上'],
 ['留仙大道','LIUXIAN AVENUE','过街天桥连接地铁站与长源街区'],
 ['架空层','GROUND FLOOR','抬高的楼体，把荫凉和风留在了庭院里']
];
const notes=[
 '这里依据长源三个地块的公示总图和设计方步道图估建。店铺、展板和座椅采用场景设计。',
 '御景峯大厦的三座塔楼从西南往东北依次为 3 座、2 座、1 座。最北侧的 1 座共 48 层。',
 '设计图里的步道在长源一街上方跨过车行道路，穿过庭院后向南通往长源二街。',
 '校园林冠桥可见长源片区。向东北望去，高架轨道通向深圳北站。',
 '长岭陂站位于地铁 5 号线上，向赤湾方向乘车可到塘朗站。',
 '四组主竖框之间还有细密的横梁和竖框。倾斜的通风窗映出的天光会更暗。',
 '长岭陂站的过街连廊在留仙大道上方。沿西北方向回到站厅可以乘车。',
 '住宅底部的架空部分把长源一街一侧的步道与庭院连接起来。'
];
export function illustrations(city){
 const {k}=city;
 const map=texture(1536,768,(ctx,w,h)=>{
  const stroke=(points,col,width,fill=false)=>{
   if(!points.length)return;
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(const q of points.slice(1))ctx.lineTo(...q);
   if(fill){ctx.closePath();ctx.fillStyle=col;ctx.fill()}
   else{ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()}
  };
  for(let i=0;i<8;i++){
   const [title,sub,body]=entries[i],rng=seedRand(100+i),night=[1,2,5].includes(i);
   const fill=night?'#233a45':'#e1d5bd',dark=night?'#cfceb6':'#3f5d60',text=night?'#f2e4c2':'#364c4c',accent=night?'#dfaa6a':'#a65937';
   const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
   const label=(x,y,size,s,c=text,style='500')=>{
    ctx.font=style+' '+size+'px "Noto Sans CJK SC",sans-serif';
    ctx.fillStyle=c;ctx.fillText(s,x,y);
   };
   ctx.save();ctx.translate((i%4)*384,Math.floor(i/4)*384);
   ctx.beginPath();ctx.rect(0,0,384,384);ctx.clip();
   rect(0,0,384,384,fill);
   label(23,35,10,'南山  /  长源',dark,'700');
   label(301,35,10,'0'+(i+1)+'    —    08',dark,'700');
   rect(22,47,340,1,dark);
   label(22,96,31,title,text,'600');
   label(23,118,11,sub,accent,'700');
   ctx.save();ctx.beginPath();ctx.rect(23,134,338,181);ctx.clip();
   if(i===0||i===2){
    const m=([x,z])=>i===0?[184+(x-1284)*.491,222+(z+46)*.45]:[186+(x-1323)*1.15,219+(z+93)*1.05];
    for(const n of ['office','north','south']){
     const l=plan[n].map(m);
     stroke(l,i?'#375552':'#b9bd9c',1,true);stroke(l.concat([l[0]]),dark,1.1)
    }
    for(const [j,u]of city.map){
     if(!j.startsWith('108904')&&j!=='1089345930')continue;
     const l=u.footprint.map(m);
     stroke(l,dark,1,true);
    }
    stroke(plan.pool.map(m),i?'#689fa8':'#708f91',0,true);
    const walk=[...links.entry,...links.corridor,...links.skywalk].map(q=>q.p).concat(links.north,links.southwalk.map(q=>q.p),links.south);
    stroke(walk.map(m),accent,2.3);
    label(41,165,12,'↑ N');
   }else if(i===1){
    for(let b=0;b<3;b++){
     const x=58+b*96,y=b===2?148:167;
     rect(x,y,66,307-y,'#142c3a');rect(x+27,y-4,11,5,accent);
     for(let j=0;j<4;j++)for(let z=y+3;z<305;z+=5)rect(x+3+j*15.75,z,13.61,4.3,rng()>.913?'#d6bea1':'#6c96a6');
     for(let z=y+8;z<305;z+=13)rect(x,z,66,1.93,'#18303c');
    }
    rect(34,295,311,21,dark);rect(34,299,311,3,accent);
   }else if(i===3||i===6){
    if(i===3){ctx.beginPath();ctx.arc(282,185,28,0,2*Math.PI);ctx.fillStyle='#b56b49';ctx.fill()}
    for(let j=0;j<5;j++){
     let points=[[-4,351]];
     for(let x=0;x<=397;x+=5){
      const z=183+31*j-Math.sin(x*.022+.79*j)*21-Math.sin(x*.049-.15*j)*8-2.8*rng();
      points.push([x,z]);
     }
     points.push([400,340]);
     stroke(points,['#abbdaf','#91aba0','#6d9591','#4d7775','#315755'][j],1,true);
    }
    if(i===6){
     for(let s=0;s<8;s++)rect(40+s*46,215,6,112,text);
     rect(18,213,351,8,text);rect(18,207,351,5,accent);
     rect(81,183,217,24,'#f8eedd');
     for(let t=0;t<15;t++)rect(93+t*13,188,10,10,dark);
     rect(83,200,214,3,'#8b6484');
    }
   }else if(i===4){
    const h=223;
    rect(33,h,312,6,'#925886');
    for(let j=0;j<4;j++){
     const x=54+j*91;
     ctx.beginPath();ctx.arc(x,h+3,7,0,Math.PI*2);ctx.fillStyle=text;ctx.fill();
     ctx.beginPath();ctx.arc(x,h+3,4,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
     const name=['大学城','塘朗','长岭陂','深圳北站'][j];
     label(x-name.length*6.5,h+(j%2?-18:34),13,name);
    }
    label(38,169,15,'5 号线',accent,'700');
   }else if(i===5){
    for(let x=23;x<371;x+=13)for(let y=134;y<318;y+=17){
     rect(x,y,11.8,15.5,['#557783','#7097a4','#85b3c0','#96b5be','#7ea1b6'][Math.floor(4*rng()+Math.min(1,y/240))]);
     if((x+y)%17===1)rect(x,y+6,11.8,9.5,'#324655');
    }
   }else{
    for(let j=0;j<8;j++){
     rect(21+j*49,132,43,106,dark);
     rect(21+j*49,239,43,4,accent);
     rect(23+j*49,246,5,63,dark);
     for(let x=25+j*49;x<62+j*49;x+=9)for(let y=132;y<231;y+=13)rect(x,y,7,11,'#98aa9c');
    }
    for(let j=0;j<11;j++){
     ctx.beginPath();ctx.arc(21+j*34,299,14+rng()*13,0,Math.PI*2);ctx.fillStyle='#7a8a6b';ctx.fill();
    }
   }
   ctx.restore();
   label(23,346,13,body,text,'500');
   rect(23,359,337,1,dark);
   ctx.restore();
  }
 },true,5);
 const m=k.mm.yjPrint=new T.MeshStandardMaterial({map,roughness:.627,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.44});
}
export function panel(city,f,x,y,w,h,id){
 const {k}=city;
 const u=(id%4+.014)*.25,v=1-(Math.floor(id/4)+.982)*.5,U=u+.241,V=v+.481;
 k.face([f.pt(x-w*.5,y-h*.5,.103),f.pt(x+w*.5,y-h*.5,.103),f.pt(x+w*.5,y+h*.5,.103),f.pt(x-w*.5,y+h*.5,.103)],0xffffff,'yjPrint',[[u,v],[U,v],[U,V],[u,V]]);
 const p=f.p(x,.195);
 k.interact.push({pos:[p[0],k.ground+y,p[1]],label:'阅读 · '+entries[id][0],action:()=>notes[id]});
}
