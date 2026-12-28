import {PI,TAU,rand} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {A,oriented,Athole,floor,FL,H,platform,court,teal,metal,ash,post} from './frame.js';
import {path,slab,rect,circ,fillet,surface,around} from './geometry.js';
import {plane,white,pearl,mid,slats,wall,glassBay,cutwall,grille,group,column} from '../academic/fabric.js';
import {clock} from '../academic/av.js';
import {tree,edgeBench,tufts,lamp,localLight} from '../academic/landscape.js';
import {machine,pad,bottle,indoorBromeliads} from '../engineering/furnishings.js';
import {counter,study,table,pot,loungeSeat,ringCeiling,lampRail} from './furniture.js';
import {tuftField} from './south.js';

const steel=0xacb2b1,sliver=0xb1b4b2,maple=0xb68b5c,metallic=0x657072;
export function bindings(k,art){
 const random=rand(26641);
 const map=art.tex('书架书脊',1536,1024,(c,w,h)=>{
   const colors=['#b7b9af','#8a9688','#847568','#783f3c','#b27640','#a89d87','#376455','#76563c','#657c8b','#967c46','#eff0e6','#e9d2b4','#c9d1c1','#b07766','#5c7887','#8a5452','#3a6872','#d0bf91','#47608a','#9d9a85'];
   const titles=['医学史','人体解剖学','运动与健康','工学与设计','南科大文集','现代医学','神经科学','光与影','医学与社会','公共卫生','医学人文','新视野','数学','生命科学','运动生理学','科学史','医学英语','医学图谱','细胞生物学','科技前沿','健康与社会','人体的结构','医学物理','公共空间','自然科学','生命之美'];
   const pick=a=>a[Math.floor(random()*a.length)];
   for(let j=0;j<8;j++){
     let x=0;
     const y=128*j+126;
     while(x<w-6){
       let count=random()<.17?Math.floor(random()*5)+2:1;
       const thick=Math.floor(8+random()*13),height=Math.floor(82+random()*36),col=pick(colors),text=pick(titles);
       let ink=['#eff0e6','#e9d2b4','#c9d1c1','#d0bf91','#b7b9af','#a89d87'].includes(col)?'#4c4744':'#f4e6c9';
       for(let i=0;i<count&&x<w;i++){
         const hh=height-Math.floor(3*random()),z=y-hh;
         c.fillStyle=col;c.fillRect(x,z,thick,hh);
         const g=c.createLinearGradient(x,0,x+thick,0);
         for(let [pos,color]of [[0,'rgba(20,15,10,.42)'],[.09,'rgba(30,20,18,.097)'],[.24,'rgba(255,255,255,.19)'],[.67,'rgba(255,255,255,.032)'],[1,'rgba(22,16,13,.517)']])g.addColorStop(pos,color);
         c.fillStyle=g;c.fillRect(x,z,thick,hh);
         c.fillStyle=ink;
         if(i%2===0)c.fillRect(x+2,z+3,thick-4,1.36);
         c.font='650 9px '+CN;c.textBaseline='top';c.textAlign='center';
         for(let u=0;u<text.length&&u<6;u++)c.fillText(text[u],x+thick*.5,z+9+u*9.55,thick-.9);
         if(count>1)c.fillText(i+1,x+thick*.5,y-29,thick);
         c.fillStyle='#dfdacf';c.fillRect(x+.738,y-16.7,thick-1.476,12.15);
         c.fillStyle='#413c37';c.fillRect(x+.989,y-14.94,thick-2.095,1.2);
         c.font='500 5px Arial';c.fillText(String(Math.floor(160+random()*751)),x+thick*.5,y-12.74,thick-.94);
         c.fillStyle='rgba(41,25,16,.237)';c.fillRect(x,y-3,thick,3);
         x+=thick+.812+random()*.883
       }
       if(random()<.072)x+=random()*24
     }
   }
 });
 const m=art.standard('spines','图书和期刊书脊',.62,.029,false,{map,alphaTest:.206,side:k.T.DoubleSide});
 return m
}
export function bookcase(k,x,y,z,w,n=5,dir=0,up=false){
 const l=up?-.293:-.313,r=up?.293:.313;
 const c=Math.cos(dir),s=Math.sin(dir),g=w*.5,h=n*.347+.193;
 const f=k.axis(x-g*c,z-g*s,x+g*c,z+g*s);
 f.box('honey',g,y+.069,0,w-.12,.129,.551,0x835d3c,true);
 f.box('honey',g,y+h-.034,0,w+.054,.071,.651,0xd0a77c);
 f.box('panel',g,y+h*.5,0,w,h-.088,.063,0x5f4635);
 f.solid(g,y+h*.5,0,w,h-.013,.618);
 let q=Math.max(1,Math.round(w/.959));
 for(let j=0;j<=q;j++){
   const u=j*w/q;
   f.box('honey',u,y+h*.5,0,.052,h-.027,.619,maple);
   if(!j||j===q)f.box('honey',u,y+.922,0,.072,1.614,.588,0xc6a47c)
 }
 for(let i=0;i<n;i++){
   const b=y+.137+i*.347;
   f.box('honey',g,b,0,w,.031,.599,0xdbbc92);
   for(let j=0;j<q;j++)for(let d of [-1,1]){
     const u=j*w/q+.032,v=(j+1)*w/q-.029;
     const zz=d*(.247+.033*k.rnd()),row=Math.floor(k.rnd()*8);
     const uv=k.uv((v-u)/3.796,.1241,k.rnd(),.125*row+.0003);
     f.side('spines',u,v,b+.013,b+.357,zz,k.tint(0xffffff,.806+.194*k.rnd()),uv);
     for(let t of [u+.032,v-.033])f.box('honey',t,b+.124,d*.162,.009,.201,.158,0xb0855d)
   }
 }
 k.floor('shadow',x-.395-Math.abs(g*c),z-.382-Math.abs(g*s),x+.395+Math.abs(g*c),z+.382+Math.abs(g*s),y+.003,0x393126,Math.abs(w*c)+.79,Math.abs(w*s)+.764,0,0)
}
function courtyard(k,art){
 const y=FL-.015,r=path(Athole,3.2,11),x=19.674,z=24.193;
 slab(k,r.at(.008),y,[],{id:'gardenStone',h:.421,tint:0xe3e3dc,size:4.8});
 const w=s=>circ(s,52,x,z);
 for(let [l,r,c]of [[3.079,3.289,0xa3a7a7],[4.515,4.641,0xb1b6b5],[6.39,6.431,0x9c9f9f]]){
   surface(k,'steel',w(r),y+.009,c,[w(l)])
 }
 const bed=path([[16.217,21.243],[20.876,20.665],[23.591,24.643],[21.724,27.934],[17.255,27.516],[15.891,24.668]],1.431,8);
 slab(k,bed.at(0),y+.304,[],{h:.312,id:'shrub',tint:0x5c8d3b,wall:'plaster',wallTint:0xe1dfd7});
 fillet(k,bed,[[.082,y+.296,0xb9beba],[.082,y+.405,0xc7c9c3],[-.096,y+.405,0xeeebe6],[-.096,y+.314,0xc9ccc5]],'backing');
 for(let [u,v,h,t]of [[19.03,24.37,8.619,1],[21.41,23.865,4.775,2]]){
   tree(k,u,v,h,t,.914,y+.247,true,true);
 }
 for(let j=0;j<13;j++){
   const a=j*TAU/13,u=x+Math.cos(a)*2.429,v=z+Math.sin(a)*2.616;
   tuftField(k,u,v,y+.314,1.1,1.27);
   tufts(k,u,y+.29,v,1.034,.531+.321*k.rnd(),1.621,k.pick([0x85a446,0x48783c,0x667d47]),3)
 }
 for(let [u,v,w]of [[14.129,16.959,6.311],[20.362,31.818,5.583],[22.331,17.261,3.616],[14.99,31.544,3.742]])edgeBench(k,u,v,w,y);
 for(let [u,v]of [[14.143,19.441],[26.277,18.226],[26.249,30.419],[14.58,29.276]])lamp(k,u,v,y,.528);
 for(let [u,v]of [[13.59,15.884],[26.419,15.866],[13.324,32.873],[26.617,32.995]])pot(k,u,y,v,.374);
 k.spawn('医学院 · 阅览中庭',[13.114,y+1.65,26.871],[20.665,y+5.779,19.956],'行政楼内的小庭院。西侧的双扇玻璃门通向医学院阅览区。','庭院')
}
function stacks(k,art,y,movables){
 const stackRows=[39.14,41.249,43.322,45.406];
 for(let z of stackRows){
    let x=12.039,w=6.152;
    bookcase(k,x,y,z,w,5);
    bookcase(k,20.396,y,z,6.091,5);
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)bookcase(k,12.567+i*5.661,y,4.16+j*2.338,3.906,4);
 for(let i=0;i<2;i++)bookcase(k,35.676+i*2.116,y,7.86,7.96,5,PI*.5);
 for(let i=0;i<2;i++)bookcase(k,2.389+i*1.899,y,35.47,5.327,4,PI*.5);
 const f=k.axis(7.522,36.967,25.766,36.967);
 for(let [u,label] of [[4.348,'医学人文'],[12.88,'基础医学']]){
   const sign=k.axis(25.766,37.367,7.522,37.367);
   art.plate(sign,sign.L-u,y+2.799,0,1.457,.384,label,'COLLECTIONS',true,257,72);
   art.plate(k.axis(7.522,37.367,25.766,37.367),u,y+2.799,.038,1.457,.384,label,'COLLECTIONS',true,257,72);
   for(let i of [-1,1])sign.box('rail',sign.L-u+i*.526,y+3.923,0,.014,1.991,.014,steel)
 }
 const tx=k.axis(29.402,12.42,42.93,12.421);
 art.plate(tx,5.986,y+2.69,.021,1.411,.337,'期刊','PERIODICALS',true,182,61);
 for(let u of [5.52,6.45])tx.box('rail',u,y+3.847,0,.014,2.029,.014,steel);
 for(let [x,z,n]of [[29.51,41.416,3],[29.51,44.956,3],[32.54,37.74,3],[33.056,32.32,3],[33.673,27.915,3],[34.142,23.793,3],[34.638,19.784,3],[35.321,15.752,3]]){
   study(k,x,y,z,n,{style:2,pitch:1.154,label:'图书馆阅览位'})
 }
 for(let [x,z,n]of [[27.926,5.391,3],[27.926,9.93,3],[4.653,14.317,3],[4.653,18.869,3],[4.653,42.278,3],[4.653,45.568,3]]){
   study(k,x,y,z,n,{style:1,label:'医学院自习位'})
 }
 for(let i=0;i<3;i++){
   const x=11.237+i*5.663;
   study(k,x+1.377,y,10.046,3,{style:0,label:'中庭阅览位',details:false})
 }
 const extra=table(k,19.747,y,47.649,14.802,.71,{frame:0xb2b6b7});
 for(let j=0;j<11;j++){
   const u=13.213+j*1.296;
   loungeSeat(k,u,y,47.007,PI,{label:'南窗座位',color:0x82604d});
   if(j===3||j===4||j===9)pad(k,u,extra,47.572);
   if(j===7)machine(k,u,extra,47.621,PI)
 }
 table(k,39.737,y,7.182,1.443,3.019,{col:0xccccbf});
 const yh=y+.762;
 for(let s of [-1,1])for(let j=0;j<2;j++)loungeSeat(k,39.737+s*1.048,y,6.469+j*1.409,-s*PI*.5,{color:0x597675,label:'检索位'});
 movables.book(k,13.79,yh,9.624,-.117,'医学史','#2f595c','南方科技大学医学院');
 movables.book(k,13.206,extra,47.531,.336,'人体解剖学','#8d5536','南方科技大学医学院');
 movables.tumbler(k,14.461,extra,47.587,0xb89a76);
 movables.tumbler(k,18.324,yh,10.342,0x769da0);
 movables.book(k,23.962,yh,10.425,-.16,'医学人文','#793843','南方科技大学医学院')
}
function lobby(k,art,y,movables){
 counter(k,4.573,y,24.666,5.313,{returnDesk:true,col:0xb98c60});
 loungeSeat(k,5.583,y,23.793,PI,{soft:false,color:0x485258,label:'阅览区座位'});
 const f=k.axis(1.716,22.465,7.424,22.465);
 f.box('plaster',f.L*.5,y+2.451,0,f.L,4.888,.161,0xeae5dd,true);
 for(let j=0;j<39;j++){
   const x=.08+j*.146;
   if(x>1.013&&x<4.839)continue;
   f.box('honey',x,y+2.475,.102,.079,4.892,.104,0xbb8c60)
 }
 art.text(f,f.L*.5,y+2.686,.125,3.576,.473,'医学院图书馆',teal,{n:451,m:67,depth:.04});
 art.text(f,f.L*.5,y+2.235,.132,2.752,.178,'MEDICAL LIBRARY',0x4a575a,{n:296,m:33,depth:.029});
 f.box('glow',f.L*.5,y+3.362,.152,3.986,.027,.093,0xfff5d7);
 art.plate(k.axis(2.38,25.142,6.63,25.142),1.083,y+.686,.024,1.236,.23,'图书归还','RETURNS',true,252,58);
 movables.book(k,4.647,y+1.211,25.053,-.156,'自然与人文','#31506c','南方科技大学医学院');
 const e=k.axis(8.981,20.1,8.981,28.554);
 for(let x of [2.48,3.627,4.774]){
   const r=26.657;
   k.box('steel',x,y+.46,r,.112,.913,.617,sliver,0,true);
   k.box('trim',x,y+.928,r,.136,.052,.682,0x454b4b);
   k.box('strip',x,y+.848,r+.309,.072,.056,.018,0x61c983);
   k.box('window',x,y+1.193,r,.031,.566,.527,0xa9c6ca)
 }
 pot(k,1.343,y,26.828);pot(k,7.682,y,22.397);
 clock(k,k.axis(7.56,22.439,1.25,22.439),3.134,y+2.724,.644,.143);
 localLight(k,4.349,y+4.239,27.095,9.269,22.43,0xffe9ce).baked=true;
 k.spawn('医学院 · 阅览大厅',[5.324,y+1.65,31.302],[5.611,y+1.992,21.388],'首层阅览区绕中庭布置。服务台旁可拿取书册。书架、家具和小物件按公开方案布置示意。','图书馆');
 k.spawn('医学院 · 南窗书架',[7.327,y+1.65,40.217],[20.77,y+1.63,40.612],'沿书架向南走到窗边，可在阅读座位坐下。','图书馆')
}
export function reading(K,art,movables){
 const k=oriented(K,A),y=FL;
 group(k,'医学院 · 阅览中庭',[10.55,12.65,28.8,36.3],y,y+13,91,()=>courtyard(k,art),38);
 group(k,'医学院 · 图书馆',[.4,.4,44.51,48.78],y,y+H,44,()=>{
  stacks(k,art,y,movables);
  lobby(k,art,y,movables);
  const top=platform-.47;
  for(let z of [2.191,5.362,9.437,38.376,41.716,45.582,47.473]){
    lampRail(k,z>38?1.779:10.44,z,z>38?32.391:39.47,z,top,{w:.126,l:2.14})
  }
  for(let x of [2.748,5.78,8.752,30.111,33.67,36.822]){
    lampRail(k,x,11.212,x,36.065,top,{w:.112,bar:true})
  }
  for(let [x,z]of [[2.14,40.374],[8.064,45.443],[30.543,14.516],[39.248,20.386],[1.809,20.747]])pot(k,x,y,z,.331);
  for(let [x,z]of [[9.571,12.114],[9.571,36.841],[29.765,12.114],[29.765,36.841]])column(k,x,z,y,platform-.334,.277,0xd8d8cc);
  indoorBromeliads(k,31.23,y,47.501,3.969,.612,false)
 },2.963)
}
