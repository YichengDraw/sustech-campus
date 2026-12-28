import {B,ringB,wing,ink,teal,white} from './frame.js';
import {PI} from '../science/kit.js';
// A physical model in the site gallery. Its outline comes directly from the
// two walkable building shells. This teaching display is interpretation.
export function siteModel(k){
 const {T,mat,materials,art,box,beam,shape,axis}=k;
 const x=21.343,z=75.782,y=B[0]+.856,s=.02049;
 const p=(u,h,v)=>[x+(v-19.1)*s,y+h*s,z+(u-14.7)*s];
 function block(id,u,h,v,w,th,d,col){
    box(id,...p(u,h,v),d*s,th*s,w*s,col)
 }
 function band(x,z,X,Z,h,d,col,th=.8,m='inside'){
   const a=p(x,0,z),b=p(X,0,Z),f=axis(a[0],a[2],b[0],b[2]);
   f.box(m,f.L/2,y+h*s,0,f.L+.0017,th*s,d*s,col)
 }
 const edge=(r,fn)=>r.forEach(([u,v],i)=>fn(u,v,...r[(i+1)%r.length]));
 box('inside',x,y-.599,z,3.183,.504,1.561,0x243a42,0,true);
 box('woodBoard',x,y-.385,z,3.384,.758,1.671,0xb1936d,0,true);
 box('trim',x,y-.049,z,3.502,.078,1.803,0x4c595b,0,true);
 box('inside',x,y-.008,z,3.417,.016,1.762,0xddd6c6,0,true);
 block('inside',18,.314,19.86,68.26,.598,143.22,0xa7b294);
 block('inside',-1.872,.694,19.21,8.483,.168,140,0x6a7675);
 block('inside',18.939,.713,-24.7,35.86,.31,42.91,0xd9d6ca);
 block('inside',19.463,.662,41.77,31.04,.396,87.53,0xdcd6cb);
 block('inside',49.263,.656,20.11,5.17,.189,138.19,0x8ca7bb);
 for(let z=-48;z<90;z+=5.69){
   block('inside',-2,1,z,.373,.122,2.46,0xeee5bb);
   for(let u of [-7,40.8]){
      const v=z+(k.rnd()-.5)*2.4;
      beam('inside',p(u,.63,v),p(u,3.152,v),.003,0x8e8d71);
      let h=.047+k.rnd()*.043;
      shape('green','shrub',p(u,3.86,v),[h,.091,h],k.pick([0x527760,0x7d9653,0x6c8752]));
   }
 }
 const artBoard=k.axis(29.582,73.22,29.582,79.388),u=artBoard.L/2;
 artBoard.box('woodBoard',u,B[0]+1.521,0,5.755,2.681,.119,0x8d6c4e,true);
 for(let i=0;i<59;i++)artBoard.box('woodBoard',u+(i-29)*.0973,B[0]+1.521,.095,.077,2.67,.071,0xc49a6d);
 artBoard.box('inside',u,B[0]+1.593,.156,3.803,2.167,.123,0x222f32);
 artBoard.side('projector',u-1.839,u+1.839,B[0]+.558,B[0]+2.628,.223,0xffffff);
 artBoard.box('beacon',u-.018,B[0]+.526,.227,.012,.009,.007,0x76e398);
 const edgePlate=k.axis(x+1.66,z-.847,x-1.66,z-.847);
 art.place(edgePlate,1.64,y-.197,1.289,.243,'施工阶段模型','CONSTRUCTION MODEL',1,.036);
 const stages=[];
 function layer(name,fn){
   const q=new T.Group();q.name=name;k.group.add(q);stages.push(q);k.under(q,fn)
 }
 const outline=wing(0,4);
 layer('结构模型 · 楼板与柱',()=>{
   for(let r of [outline,ringB])edge(r,(x,z,X,Z)=>{
     const ht=r===outline?10.226:9.681;
     band(x,z,X,Z,1.217,1.17,0xefede6,.577);
     band(x,z,X,Z,ht,1.19,0xdad8ce,.629);
     let n=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/5.313));
     for(let i=0;i<n;i++)block('inside',x+(X-x)*i/n,ht*.536,z+(Z-z)*i/n,.488,ht,.486,0xe4e1dc)
   });
   for(let [u,v,w,d] of [[22.261,-14.474,29.37,12.103],[13.095,-28.555,10.61,19.431],
       [30.596,-26.348,10.018,13.625],[22.117,-32.671,17.338,10.388]])block('inside',u,5.924,v,w,.562,d,0xd6d2c6)
 });
 layer('结构模型 · 幕墙',()=>{
   edge(outline,(x,z,X,Z)=>{
     for(let h of [3.648,8.568]){
       band(x,z,X,Z,h,1.122,0x7495a8,3.771);
       band(x,z,X,Z,h+1.991,2.549,0xffffff,1.222)
     }
   });
   edge(ringB,(x,z,X,Z)=>{
     band(x,z,X,Z,5.601,1.119,0xe8e6e0,8.662);
     for(let i=0;i<=3;i++)band(x,z,X,Z,1.169+i*3.074,1.563,0x387380,.547)
   })
 });
 layer('结构模型 · 屋面',()=>{
   for(let [u,v,w,d] of [[10.463,41.888,9.881,79.865],[21.561,22.968,16.31,18.41],[21.561,70.899,16.31,18.41],
         [22.261,-14.474,26.11,11.771],[13.095,-28.555,10.61,18.463],[30.596,-26.348,10.018,13.625],
         [22.117,-32.671,17.338,10.388]])block('inside',u,v<0?11.064:10.693,v,w,.596,d,0xc3d2d2)
   edge(outline,(x,z,X,Z)=>band(x,z,X,Z,11.426,1.128,0xe9e7e1,1.027))
 });
 let phase=2,motion=2;
 const labels=['主体结构','围护幕墙','整体外形'];
 const c=materials.screen;
 const text=(s,x,y,size,col,w)=>art.text(c,s,x,y,size,col,w,600);
 function update(){
   c.fillStyle='#e2e5de';c.fillRect(0,0,1280,720);
   c.fillStyle='#154550';c.fillRect(0,0,1280,155);
   c.fillStyle='#df9d49';c.fillRect(50,39,8,79);
   text('二号门北侧建设展示',84,72,51,'#faf7ed',804);
   text('NORTH OF GATE 2    /    SITE STUDY',85,119,21,'#b0d5d3',776);
   text('0'+(phase+1)+'   '+labels[phase],888,82,36,'#f5cf87',353);
   c.lineWidth=1;c.strokeStyle='#c8d4cd';
   for(let i=1;i<34;i++){c.beginPath();c.moveTo(40+i*21.8,190);c.lineTo(40+i*21.8,627);c.stroke()}
   for(let i=0;i<21;i++){c.beginPath();c.moveTo(66,190+i*21.8);c.lineTo(784,190+i*21.8);c.stroke()}
   function draw(r){
     c.beginPath();r.forEach(([u,v],i)=>{const x=337+v*4.883,y=291+u*4.893;if(!i)c.moveTo(x,y);else c.lineTo(x,y)});
     c.closePath();c.fillStyle=phase===0?'#b2c2be':phase===1?'#5c8b94':'#2e686a';c.fill();
     c.lineWidth=3;c.strokeStyle='#2a5761';c.stroke()
   }
   draw(outline);draw(ringB);
   c.fillStyle='#d7e5d7';c.fillRect(204,382,34,32);
   for(let [x,txt] of [[129,'附属医院西侧附楼'],[395,'二号门北侧临建']])text(txt,x,504,25,'#294f51',265);
   c.fillStyle='#85948d';c.fillRect(71,248,707,21);
   text('创业路',265,220,21,'#4a6466',137);
   text('两层',842,251,52,'#185660',310);
   text('楼面面积 1,698 平方米',843,312,29,'#4d6467',402);
   text('校本部医院的独立附楼',844,362,26,'#4d6467',407);
   text(['楼板、梁柱和楼梯','细看窗间立柱和水平线脚','白色屋顶内留出采光庭院'][phase],845,466,27,'#185660',401);
   text('右侧临建为推测外形',845,523,23,'#607572',382);
   c.fillStyle='#c5d1c8';c.fillRect(54,635,1173,2);
   text('模型依据校方总图与专项债文件绘制    ·    展示室布局为模拟',61,677,21,'#496665',1169);
   materials.projector.needsUpdate=true;
 }
 update();
 k.models=(dt,t,u,h,v)=>{
   motion+=Math.sign(phase-motion)*Math.min(dt*2.043,Math.abs(phase-motion));
   stages.forEach((g,i)=>{
      const q=Math.min(1,Math.max(0,motion-i+1));
      g.visible=q>.003&&h<5.74&&Math.hypot(u-x,v-z)<26;g.position.y=(1-q)*.334;
      g.scale.y=.12+.88*q;g.position.y+=y*(1-g.scale.y)
   })
 };
 const toggle=()=>{phase=(phase+1)%3;update();return '模型已切换至'+labels[phase]};
 for(let point of [[x,y+.199,z-.54],[x,y+.119,z+.653],artBoard.at(u,B[0]+1.442,.241)])k.interact(point,'切换施工阶段模型',toggle,2.612);
}
