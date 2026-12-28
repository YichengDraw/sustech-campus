import {D} from '../src/base.js';
import {turn} from './common.js';
import {local,P} from './frame.js';
const font=' "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
const box=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
function lettering(c,word,x,y,px,color,weight=500){
 c.fillStyle=color;c.font=weight+' '+px+'px'+font;c.fillText(word,x,y)
}
// Original schematic for the simulated M101 seminar. The example is a
// rectangular lattice, not measured data from any individual instrument.
const temPages=[
 ['透射电子显微镜','TRANSMISSION ELECTRON MICROSCOPY'],
 ['物镜与成像','IMAGE AND DIFFRACTION PLANES'],
 ['晶格与衍射','PERIODICITY AND DIFFRACTION']
];
function microscopy(c,n,ink,rust){
 const line=(x,y,X,Y,w=2,col=ink)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()
 };
 const dot=(x,y,r,col)=>{
  c.beginPath();c.arc(x,y,r,0,2*P);c.fillStyle=col;c.fill()
 };
 const text=(s,x,y,size=21,col=ink)=>lettering(c,s,x,y,size,col,540);
 let caption=[
  ['一束电子穿过薄样品。','成像能看到材料的局部结构。','衍射斑点反映结构的周期。'],
  ['平行射线在物镜后焦面会聚。','来自样品同一点的射线','则在像面相交。'],
  ['图中是一个矩形晶格的衍射示意。','竖直方向的斑点间距较小，','对应的晶面间距较大。']
 ][n];
 box(c,53,321,49,6,rust);
 caption.forEach((s,i)=>text(s,53,377+39*i,24));
 text('分析测试中心    /    材料表征',53,526,19,'#587976');
 if(n===0){
  // A regular projected lattice interrupted by an inclined grain boundary.
  box(c,543,120,426,407,'#122d38');c.save();
  c.beginPath();c.rect(543,120,426,407);c.clip();
  for(let t of [-1,1]){
   c.save();c.translate(763,318);c.rotate(t===1?.053:-.306);
   for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++){
    let x=i*27,y=j*26;
    let side=x-.38*y+.043*x*t;
    if((t===1&&side<1)||(t===-1&&x-.754*y>8))continue;
    const glow=c.createRadialGradient(x,y,.75,x,y,14);
    glow.addColorStop(0,'#eeeade');glow.addColorStop(.38,'#8ac3be');glow.addColorStop(1,'#42839200');
    dot(x,y,14,glow)
   }
   c.restore()
  }
  c.restore();box(c,543,484,426,43,'#102f39e8');text('投影示意',561,514,19,'#f3f2ee');
 }else if(n===1){
   const axis=696,object=147,lens=287,image=497;
   const f=(lens-object)*(image-lens)/(image-object);
   c.save();c.setLineDash([6,6]);line(axis,113,axis,529,1.7,'#82968d');c.restore();
   for(let y of [object,lens+f,image])line(508,y,851,y,2,'#9da6a0');
   c.beginPath();c.ellipse(axis,lens,139,17,0,0,2*P);c.fillStyle='#a7cbcd';c.fill();
   for(let h of [-35,35]){
    const end=axis-h*1.5,col=h<0?'#1f6671':rust;
    for(let t of [-.48,0,.48]){
      const x=axis+h+(lens-object)*t;
      line(axis+h,object,x,lens,2.6,col);line(x,lens,end,image,2.6,col)
    }
    dot(axis+h,object,5,col);dot(end,image,6,col)
   }
   text('样品',875,155);text('物镜',875,295);text('后焦面',875,lens+f+7);text('像面',875,505);
 }else{
   box(c,543,120,426,407,'#102733');c.save();
   c.beginPath();c.rect(543,120,426,407);c.clip();
   for(let i=-3;i<=3;i++)for(let j=-5;j<=5;j++){
    const x=753+i*87,y=322+j*53,a=1/(1+(i*i+.43*j*j)*.38);
    const spot=c.createRadialGradient(x,y,1,x,y,21);
    spot.addColorStop(0,'#f4f5e1');spot.addColorStop(.28,'#a4d9d5aa');spot.addColorStop(1,'#83b2c700');
    c.globalAlpha=Math.sqrt(a);dot(x,y,21,spot);dot(x,y,1.45+5*a,'white')
   }
   c.restore();line(753,338,840,338,2,'#fbb887');line(738,322,738,269,2,'#fbb887');
   text('中心束',801,239,19,'#f9ebce');line(802,244,761,311,1.5,'#f9ebce')
 }
}
function slide(c,n,Q,header){
 const w=1024,h=576,dark='#103d42',accent='#cf7343',paper='#f8f6ec';
 box(c,0,0,w,h,paper);box(c,0,0,13,h,dark);
 lettering(c,header,53,61,24,dark,700);lettering(c,'SUSTech     /     0'+(n+1),807,58,21,dark,600);
 box(c,52,83,917,2,'#9da6a0');
 let [title,sub]=Q[n];
 lettering(c,title,52,196,49,dark,700);lettering(c,sub,54,245,20,accent,650);
 if(Q===temPages)return microscopy(c,n,dark,accent);
 if(n===0){
  // Draw this copy of the campus from the packaged map geometry.
  c.save();c.beginPath();c.rect(495,96,520,456);c.clip();
  c.translate(769,369);c.rotate(-.093);c.scale(.419,.419);
  let buildings=D.g?.buildings||[];
  for(let b of buildings){
   c.beginPath();for(let ring of b.rings)for(let j=0;j<ring.length;j++){
    let [x,z]=ring[j];j?c.lineTo(x,z+146):c.moveTo(x,z+146)
   }
   c.closePath();c.fillStyle=['18716485','533170977'].includes(b.k)?accent:['18716462'].includes(b.k)?'#1e686d':'#85a9a3';c.fill('evenodd')
  }
  c.restore();
  box(c,53,369,46,6,accent);lettering(c,'第二教学楼    /    检测中心',53,419,24,dark,660);
  lettering(c,'深圳  ·  西丽大学城',53,462,20,'#49736d')
 }else if(n===1){
  let x=501,z=116,scale=9;
  c.save();c.translate(x,z);c.scale(scale,scale);
  c.beginPath();c.moveTo(0,0);c.lineTo(48.34,0);c.lineTo(41.17,42);c.lineTo(0,42);c.closePath();c.fillStyle='#dcded2';c.fill();
  for(let [X,Z,W,H,C]of [[10,2.9,26,9,dark],[.4,14,7,13,accent],[.4,30,11.6,9,dark],[12,30,24,9,accent],[12,14,24,13,'#76a58a']])box(c,X,Z,W,H,C);
  c.restore();
  lettering(c,'48.34 m',644,109,19,dark);lettering(c,'41.17 m',639,526,19,dark);
  for(let [i,col,t]of [[0,dark,'多功能厅和研讨空间'],[1,accent,'演播室和服务空间'],[2,'#76a58a','下沉庭院']]){box(c,57,345+i*49,21,21,col);lettering(c,t,99,365+i*49,22,dark)}
 }else{
  c.beginPath();c.strokeStyle=dark;c.lineWidth=5;
  for(let [x,y]of [[59,450],[218,450],[218,352],[475,352],[475,451],[638,451],[638,276],[887,276],[887,451],[963,451]])c.lineTo(x,y);
  c.stroke();
  for(let [x,y,a,b] of [[220,310,250,7],[638,231,247,7],[233,423,228,6],[648,359,223,6],[648,312,223,6]])box(c,x,y,a,b,dark);
  for(let [x,y,r]of [[109,407,29],[533,385,40],[604,398,22]]){
   box(c,x-3,y,6,450-y,accent);c.beginPath();c.arc(x,y,r,0,P*2);c.fillStyle='#659c80';c.fill()
  }
  lettering(c,'第二教学楼',289,491,24,dark);lettering(c,'检测中心',718,491,24,dark)
 }
}
export function slides(k,key,name,header,pos,a,size,ctl){
 const {T,mat,materials}=k;
 let n=0,cv=materials.make(key,1024,576,()=>{},false),c=cv.image.getContext('2d');
 const Q=key==='m101Slides'?temPages:[['从山谷到校园','A CAMPUS IN THE VALLEY'],['庭院与连廊','COURTYARD AND GALLERIES'],['剖面里的高差','BUILDING SECTION']];
 mat[key]=new T.MeshBasicMaterial({name:'第二教学楼 · '+key,map:cv,color:0xf0ece7,toneMapped:false});
 const f=turn(k,pos[0],pos[2],a),h=pos[1],half=size*.28125;
 f.box('dark',0,h,0,size+.109,2*half+.096,.069,0x292e32);
 f.side(key,-size*.5,size*.5,h-half,h+half,.039);
 f.box('edge',0,h+half+.093,0,size+.276,.132,.178,0xe1e3db);
 const draw=()=>{slide(c,n,Q,header);cv.needsUpdate=true};draw();
 k.interact(ctl,()=>name+' · 下一页',()=>{n=(n+1)%Q.length;draw();return Q[n][0]+'  ·  '+(n+1)+' / '+Q.length},2.746);
 return f
}
export function displayAtlas(k){
 let key='digital',tex=k.materials.make('实验室显示屏',1024,512,(c,w,h)=>{
  c.fillStyle='#092535';c.fillRect(0,0,w,h);
  for(let i=0;i<4;i++){
   c.save();c.translate(i%2*512,i<2?0:256);
   box(c,1,1,510,254,['#142937','#0e2226','#1b2b3a','#26384a'][i]);
   box(c,1,1,510,32,'#2a4655');lettering(c,['实时预览','谱线','微观结构','工作台'][i],16,22,15,'#e2eeee',600);
   for(let a=0;a<7;a++)box(c,16,51+a*29,480,.68,'#40626e');
   for(let a=0;a<15;a++)box(c,23+a*33,42,.66,191,'#40626e');
   if(i===2){
    for(let l=0;l<20;l++)for(let j=0;j<8;j++){
     const x=l*22.5+29+(j%2)*11.25,y=j*24+59;
     c.fillStyle=(l+j)%5===0?'#64b9b3':'#f2c794';c.beginPath();c.arc(x,y,3.8+2*Math.cos(j+l/4),0,P*2);c.fill()
    }
   }else if(i===3){
    for(let j=0;j<7;j++){
     box(c,35,53+24*j,16,17,'#668b91');box(c,68,57+24*j,90+134*k.rnd(),7,'#d4dcda');
     box(c,339,55+24*j,110,12,'#31536a');box(c,339,55+24*j,38+65*k.rnd(),12,'#75b5a8')
    }
   }else{
    for(let s=0;s<2;s++){
     c.strokeStyle=s?'#72cec3':'#efbc7a';c.lineWidth=2.38;c.beginPath();
     for(let x=18;x<488;x++){
      let d=x/95,y=i===0?112+s*58+Math.sin(1.1*d)*22+Math.sin(24*d)*14*Math.sin(d*5+s*78):209-16*s-142*Math.exp(-Math.pow((x-197-79*s)*.028,2))-53*Math.exp(-Math.pow((x-358+24*s)*.049,2));
      c.lineTo(x,y+k.rnd()*6)
     }c.stroke()
    }
   }
   c.restore()
  }
 },false);
 k.mat[key]=new k.T.MeshBasicMaterial({name:'二教与检测 · 显示屏',map:tex,toneMapped:false,color:0xe2ecee});
 k.screen=(a,u,y,d,w,h,id=0,body=true)=>{
  if(body)a.box('dark',u,y,d,w+.039,h+.04,.044,0x272a2c);
  const x=id%2*.5,z=id<2?.5:0;
  a.side(key,u-w*.5,u+w*.5,y-h*.5,y+h*.5,d+.025,0xffffff,k.uv(.499,.499,x,z))
 };
 k.monitor=(x,z,y,a=0,w=.556,id=0)=>{
  const f=turn(k,x,z,a);
  f.box('edge',0,y+.024,0,w*.529,.027,.196,0x3a4042);
  f.box('edge',0,y+.163,0,.074,.318,.089,0x32373b);
  k.screen(f,0,y+.313,.033,w,w*.5625,id);
  f.box('dark',0,y+.046,.258,w*.71,.021,.132,0x30393d);
  f.box('dark',w*.422,y+.052,.245,.064,.034,.11,0x404d51);
  return f
 }
}

