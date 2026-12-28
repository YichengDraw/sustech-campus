import {PI,TAU} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {screen} from '../academic/fabric.js';

const programs=[
 ['医学讲堂','MEDICAL FORUM','#155763',[
   ['人体与运动','Human movement','骨骼','关节','肌肉',0],
   ['心跳的节奏','The rhythm of a heartbeat','节律','时序','周期',1],
   ['眼睛里的光','Light and vision','光线','瞳孔','视网膜',2]]],
 ['阶梯教室','LECTURE HALL','#7a342e',[
   ['从光到视觉','From light to vision','折射','成像','视觉',2],
   ['读懂关节','An introduction to joints','旋转','屈伸','支撑',0],
   ['循环与节律','Circulation and rhythm','心脏','血管','脉搏',1]]],
 ['人体博物馆','HUMAN ANATOMY','#244067',[
   ['生命的节奏','Life in rhythm','心脏','搏动','声音',1],
   ['虹膜的纹理','The texture of the iris','颜色','形态','细节',2],
   ['走路的奥秘','The mechanics of walking','迈步','支撑','平衡',0]]],
 ['小组研讨','SEMINAR','#265254',[
   ['运动与平衡','Motion and balance','姿势','重心','步态',0],
   ['观看的角度','Viewpoints','距离','视野','方向',2],
   ['自然的节律','Patterns in nature','间隔','重复','变化',1]]]
];
function diagram(c,j,color){
 c.save();c.lineJoin='round';c.lineCap='round';
 const line=(a,w=3,col=color)=>{
   c.beginPath();c.strokeStyle=col;c.lineWidth=w;
   for(let p of a)c.lineTo(...p);c.stroke()
 };
 const oval=(x,y,r,q,w,t,ang=0)=>{
  c.beginPath();c.ellipse(x,y,r,q,ang,0,TAU);
  if(w){c.lineWidth=w;c.strokeStyle=t;c.stroke()}else{c.fillStyle=t;c.fill()}
 };
 for(let i=0;i<5;i++)oval(0,0,152-i*31,152-i*31,1.27,color+'33');
 if(j===0){
   const body=[[-21,-104],[-31,-31],[-36,14]],leg=[[16,26],[54,95],[108,133],[126,123]];
   for(let s=0;s<5;s++){
     c.save();c.translate(-36,14);c.rotate(s*.353);c.translate(36,-14);
     line([body[2],[27,67],[67,132],[88,126]],6,color+(s===0?'ff':'31'));c.restore()
   }
   line([[-36,14],[-99,75],[-129,104],[-122,121]],9,color);
   line(body,12);line([[-26,-84],[-79,-46],[-116,-23]],8);line([[-26,-84],[13,-43],[61,-67]],8);
   oval(-11,-132,17,20,6,color,.24);
   for(let p of [[-36,14],[27,67],[-99,75],[-26,-84]])oval(...p,9,9,5,'#c28147');
 }else if(j===1){
   for(let i=-8;i<9;i++){
    line([[i*20,-140],[i*20,140]],.8,color+'33');
    line([[-160,i*16],[160,i*16]],.8,color+'33')
   }
   const wave=[[-152,7],[-127,7],[-110,-7],[-94,7],[-74,7],[-67,19],[-52,-121],[-37,69],[-24,0],[-17,8],[13,8],[36,-13],[55,-18],[73,-1],[84,7],[132,7],[149,-3],[160,7]];
   line(wave,12,color+'22');line(wave,4,color);
   oval(-52,-121,8,8,0,'#c28147');oval(55,-18,6,6,0,'#c28147')
 }else{
   for(let i=0;i<173;i++){
     const a=i*TAU/173,t=84+10*Math.sin(29*a)+3*Math.sin(17*a),r=38+6*Math.cos(19*a);
     line([[r*Math.cos(a),r*Math.sin(a)],[t*Math.cos(a),t*Math.sin(a)]],1+i%4/2.5,i%11===0?'#c28147':color+(i%3===0?'ba':'60'))
   }
   oval(0,0,33,33,0,color);oval(-13,-15,6,6,0,'#ffffff');
   oval(0,0,99,99,4,color);
   c.beginPath();c.moveTo(-183,0);c.quadraticCurveTo(-1,-218,183,0);c.quadraticCurveTo(-1,218,-183,0);c.strokeStyle=color;c.lineWidth=3;c.stroke();
 }
 c.restore()
}
function paint(ctx,program,index){
 const [name,en,col,topics]=program,[title,sub,a,b,c,art]=topics[index],p=ctx;
 const txt=(s,x,y,h,font=CN,color=col,max=661,w=610)=>{
   p.font=w+' '+h+'px '+font;p.textAlign='left';p.textBaseline='middle';p.fillStyle=color;p.fillText(s,x,y,max)
 };
 p.fillStyle='#f5f5ef';p.fillRect(0,0,1280,720);
 p.fillStyle=col;p.fillRect(0,0,1280,11);
 txt('SUSTech',59,69,42,'Arial, sans-serif',col,201,790);
 txt('医学院',283,69,32,CN,col,144,680);
 txt(name+'   /   '+en,829,70,24,CN,col,400,510);
 p.fillStyle=col+'50';p.fillRect(60,117,1160,2);p.fillRect(60,608,1160,2);
 p.fillStyle='#c28147';p.fillRect(63,202,77,9);
 txt(title,60,288,84,Song,'#1b3f48',649,735);
 txt(sub,63,377,39,'Georgia, serif',col,654,515);
 [a,b,c].forEach((s,i)=>{
   const x=61+i*186;
   txt('0'+(i+1),x,497,22,'Arial, sans-serif','#bf8044',47,635);
   txt(s,x+43,493,27,CN,col,119,615)
 });
 p.save();p.translate(967,363);p.scale(1.219,1.219);diagram(p,art,col);p.restore();
 txt('南方科技大学医学院   ·   校园漫游演示',60,659,24,CN,'#526366',530,450);
 txt('0'+(index+1)+'   /   03',1094,659,26,CN,col,133,640)
}
export function sessions(k,art){
 const {T,mat}=k;
 return programs.map((data,i)=>{
   const name=data[0],id='medScreen'+i;
   let p;
   const map=art.tex(name,1280,720,(ctx)=>{p=ctx;paint(ctx,data,0)},false);
   mat[id]=new T.MeshBasicMaterial({map,name:name+'课件',toneMapped:false});
   let idx=0;
   function next(){
      idx=(idx+1)%3;paint(p,data,idx);map.needsUpdate=true;return name+' · '+data[3][idx][0]
   }
   function monitor(f,u,y,w,d=.198){
      screen(k,f,u,y,w,w*9/16,d,id);
      f.box('beacon',u+w*.48,y-w*.281-.041,d+.101,.026,.009,.006,0x6aa596)
   }
   function attach(f,u,y,d=.21){
      f.box('rail',u,y,d,.129,.211,.049,0x9ba2a2);
      f.box('inside',u,y,d+.035,.115,.194,.028,0x262c2e);
      for(let z=-1;z<=1;z++)f.box(z?'trim':'strip',u,y+.048*z,d+.052,.076,.019,.013,z?0x929598:0x8eaeae);
      k.interact(f.at(u,y,d+.099),'切换'+name+'内容',next,2.556)
   }
   return {id,name,next,monitor,attach}
 })
}
