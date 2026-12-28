import {screenMotor} from './projection.js';
import {D} from '../src/base.js';
import * as T from 'three';
import {TAU,PI,seedRand} from '../center/kit.js';
import {texture,frame} from '../gym/frame.js';
import {sheet} from './finishes.js';
import plans from './plans.json';
// Small, original lecture demonstrations. Each slide is recomputed from the
// parameter shown on it so changes on the lectern are reflected in the room.
const demos={
 flow:['圆柱绕流实验','观察来流与直径对速度分布的影响','力学与航空航天工程系','改变圆柱绕流条件'],
 prism:['加色混合','三束光怎样变出白色','光与色彩','切换三原色光强'],
 forum:['从创园出发','沿着校园中巷散步','城市与公共空间','切换街区步行路线'],
 fit:['相关与散点','线性相关系数的直观含义','统计与数据科学','切换样本形状'],
 tree:['二叉树的遍历','相同的树，不同的访问顺序','计算机科学与工程','切换遍历顺序'],
 design:['结构与形态','折板曲面的设计研究','曲面设计','切换曲面参数'],
 multipurpose:['空间与路径','从创园走到慧园','校园组团','切换观察区域'],
 stat:['样本均值的分布','从均匀分布开始的模拟','统计与数据科学','改变样本容量'],
 robot:['光飞行时间与距离','脉冲的往返测距','机器人研究院','改变回波时间'],
 orbit:['卫星在天空中的位置','从地面仰望可见的卫星','地球与空间科学','改变观测时刻'],
 marine:['不同周期的波','两个简谐波的叠加','海洋科学与工程','改变波的相位'],
 air:['风与街区','不同来流方向下的建筑布局','环境科学与工程','改变来流方向'],
 life:['叶序的几何','向日葵花盘的螺旋','生命科学','改变排列角度'],
 mee:['曲柄滑块机构','转动如何变成直线运动','机械与能源工程','转动曲柄']
};
const deep='#163c4a',green='#11847d',orange='#df663a',gray='#72888a';
function draw(c,w,h,type,i){
 const [title,sub,course]=demos[type];
 const label=(text,x,y,size,col=deep,weight=560)=>{
  c.fillStyle=col;c.font=weight+' '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif';c.fillText(text,x,y);
 };
 const path=(pts,colour,line=2,fill=null)=>{
  c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
  if(fill){c.fillStyle=fill;c.fill();}
  if(line>0){c.strokeStyle=colour;c.lineWidth=line;c.stroke();}
 };
 const dot=(x,y,r,col=green)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();};
 c.save();c.scale(w/768,h/432);c.fillStyle='#f5f6f1';c.fillRect(0,0,768,432);
 c.fillStyle=orange;c.fillRect(0,0,9,432);c.fillRect(41,39,32,4);
 c.textBaseline='middle';c.textAlign='left';label(course,87,42,18,green);label('SUSTech',625,42,24,deep,770);
 label(title,40,104,35,deep,720);label(sub,40,146,19,gray);
 path([[41,382],[729,382]],'#ccd9d6',1);label('课堂演示',41,406,13,gray);label(String(i+1).padStart(2,'0')+' / 04',671,406,13,gray);
 const tag=(v,desc,t=252)=>{label(v,43,t,27,orange,700);label(desc,43,t+42,18,deep,535);};
 const grid=(start=309,end=721)=>{
  for(let j=0;j<6;j++){const y=171+36*j;path([[start,y],[end,y]],'#dee6e4',1);}
  for(let j=0;j<=8;j++){const x=start+(end-start)*j/8;path([[x,171],[x,352]],'#e0e8e6',1);}
 };
 if(type==='prism'){
  const values=[[1,1,1],[1,.39,.12],[.23,.96,.55],[.58,.14,.88]][i];
  const p=values.map(v=>Math.round(v*255));tag('RGB','强度 '+p.join('  /  '));
  c.fillStyle='#091416';c.fillRect(326,146,384,224);
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<3;j++){
   let a=TAU*j/3-PI/2;
   dot(518+Math.cos(a)*42,262+Math.sin(a)*42,66,'rgb('+p.map((v,n)=>j===n?v:0).join(',')+')');
  }
  c.restore();
 }else if(type==='fit'){
  let pts=[];const rng=seedRand(707),n=188;
  for(let j=0;j<n;j++){
   const x=rng()*2-1,y=[.873*x+.233*(rng()-.5),-.641*x+.631*(rng()-.5),.897-1.65*x*x+.19*(rng()-.5),rng()*2-1][i];
   pts.push([x,y]);
  }
  const sum=fn=>pts.reduce((a,[x,y])=>a+fn(x,y),0);
  const u=sum(x=>x)/n,v=sum((x,y)=>y)/n,ss=sum(x=>(x-u)**2),sy=sum((x,y)=>(y-v)**2),cov=sum((x,y)=>(x-u)*(y-v));
  grid();
  for(let [x,y] of pts)dot(515+x*203,261-y*86.1,2.56,'#11847dbd');
  const line=x=>[515+x*203,261-86.1*(v+(x-u)*cov/ss)];
  path([line(-1),line(1)],orange,2.25);
  tag('r = '+(cov/Math.sqrt(ss*sy)).toFixed(3),'样本量 '+n+' · 最小二乘直线');
 }else if(type==='tree'){
  const order=[[0,1,3,4,2,5,6],[3,1,4,0,5,2,6],[3,4,1,5,6,2,0],[0,1,2,3,4,5,6]][i];
  const nodes=[[512,178],[412,249],[612,249],[362,319],[462,319],[562,319],[662,319]];
  const letter=x=>'ABCDEFG'[x];
  for(let j=1;j<nodes.length;j++)path([nodes[j],nodes[(j-1)>>1]],'#719c9a',3.74);
  for(let [j,[x,y]]of nodes.entries()){
   dot(x,y,22,order[0]===j?orange:green);
   label(letter(j),x-7,y+1,19,'#faf6e8');
   label(String(order.indexOf(j)+1),x+26,y-11,17,orange);
  }
  tag(['前序','中序','后序','层序'][i],order.map(letter).join('   '));
 }else if(type==='stat'){
  const n=[1,3,8,32][i],rng=seedRand(1337+n),samples=15000;
  const bins=new Array(36).fill(0);
  for(let j=0;j<samples;j++){
   let x=0;for(let u=0;u<n;u++)x+=rng();bins[Math.min(35,Math.floor(36*x/n))]++;
  }
  grid();tag('n = '+n,'模拟 15 000 组样本');
  const peak=Math.max(...bins);
  for(let j=0;j<36;j++){
   const b=bins[j]/peak*163;c.fillStyle=j===18?orange:green;
   c.fillRect(310+j*11.4,350-b,10.147,b);
  }
  for(let x of [0,.25,.5,.75,1])label(String(x),303+x*408,364,12,gray);
 }else if(type==='mee'){
  const a=[.3,1.57,2.41,4.224][i],x=389+75*Math.cos(a),y=251-75*Math.sin(a),r=226;
  const X=x+Math.sqrt(r*r-(251-y)**2);
  tag(Math.round(180*a/PI)+'°','曲柄转角');
  for(let y of [221,281])path([[509,y],[733,y]],'#97aaa8',4);
  c.strokeStyle='#a5bdb8';c.lineWidth=1.4;c.beginPath();c.arc(389,251,75,0,TAU);c.stroke();
  c.fillStyle=green;c.fillRect(X-31,225,62,52);
  path([[389,251],[x,y]],orange,19);path([[x,y],[X,251]],deep,12);
  for(let p of [[389,251],[x,y],[X,251]]){dot(...p,9,deep);dot(...p,5,'#edf4f1');}
 }else if(type==='orbit'){
  const a=[0,2,5,8][i],n=12,points=[];
  const x=531,y=252,d=91;
  for(let r of [d,d*.6667,d*.3333]){c.beginPath();c.arc(x,y,r,0,TAU);c.lineWidth=1.2;c.strokeStyle='#aecccd';c.stroke();}
  for(let j=0;j<8;j++){let ph=j*PI/4;path([[x,y],[x+Math.cos(ph)*d,y+Math.sin(ph)*d]],'#c1d5cd',1);}
  label('北',524,148,14,green);label('东',636,252,14,green);label('南',524,359,14,green);label('西',414,252,14,green);
  let count=0;
  for(let j=0;j<n;j++){
   let az=j*2.119+.168*a,alt=.291+.676*Math.sin(j*3.727-.293*a);
   if(alt<=0)continue;
   const u=x+Math.sin(az)*(1-alt)*d,v=y-Math.cos(az)*(1-alt)*d;
   dot(u,v,4.93,j%3?green:orange);label(j+1,u+6,v+5,11,deep);
   count++;
  }
  tag(a+' 小时后',count+' 颗位于地平线以上');
  label('示意轨道',44,333,15,gray);
 }else if(type==='marine'){
  grid();const a=i*PI/2;tag('φ = '+(90*i)+'°','合成波与两列波');
  const wave=(j)=>Array.from({length:243},(_,n)=>{
   const v=n/242;return [309+v*413,261-(j!==1?42*Math.cos(v*4*PI):0)-(j!==0?31*Math.cos(v*3.12*PI+a):0)];
  });
  path(wave(0),'#92bab2',1.77);path(wave(1),'#ce9878',1.77);path(wave(2),deep,3.77);
 }else if(type==='robot'){
  const t=[6,12,18,24][i],x=359+11*t;
  tag((.149896*t).toFixed(2)+' m','往返时间 '+t+' ns');
  c.fillStyle=deep;c.fillRect(317,232,46,63);c.fillStyle=orange;c.fillRect(x+28,184,12,159);
  path([[363,246],[x+28,246]],green,3);path([[x+28,277],[363,277]],orange,3);
  path([[x+4,236],[x+21,246],[x+4,256]],green,3);path([[383,266],[367,277],[383,287]],orange,3);
  label('d = c Δt / 2',440,315,22,deep);
 }else if(type==='life'){
  const angle=[137.508,135,144,140][i];tag(angle+'°','相邻小花的方位差');
  for(let j=0;j<557;j++){
   const r=Math.sqrt(j)*4.439,a=j*angle*PI/180;dot(525+r*Math.cos(a),255+r*Math.sin(a),3.12,j%13===0?orange:green);
  }
 }else if(type==='design'){
  tag('k = '+(i+2),'连续曲面的折线分割');
  const project=(x,z)=>[515+x*12.818+z*8.945,244+z*6.617-x*2.513-39*Math.cos(.223*(i+2)*x+.095*z)-7*Math.sin(z*.542)];
  for(let j=-8;j<8;j++){
   for(let x=-9;x<9;x++){
    const pts=[project(x,j),project(x+1,j),project(x+1,j+1),project(x,j+1)];
    path(pts,deep,.813,['#84c6b8','#61b1a3','#b3ddd0','#ebc3a4'][(x*3+j+88)%4]);
   }
  }
 }else{
  const air=type==='air',walk=type==='forum',angle=i*PI/2-.54;
  if(!walk)tag(air?['西南风','西北风','东北风','东南风'][i]:['全区','创园','慧园','交流空间'][i],air?'箭头表示风向':'两组相邻建筑');
  const r=air?1.016:1.004;
  for(const p of plans){
   const points=p.outline.map(([x,z])=>[316+r*(p.center[0]-12+x*Math.cos(p.a)+z*Math.sin(p.a)),154+r*(p.center[1]+899-x*Math.sin(p.a)+z*Math.cos(p.a))*.843]);
   const hot=['H3','H5','C1','C7','C9'].includes(p.key);
   const on=i===0||i===1&&p.key.startsWith('C')||i===2&&p.key.startsWith('H')||i===3&&hot;
   path(points,'#46776b',.922,air?green:on?i===3?orange:green:'#dae2de');
  }
  if(walk){
   const points=[[-16.1,12.91],[-16.1,18.61],[-31.37,17.6],...[[[-31.4,-16.11],[-16.161,-16.38],[-16.16,-18.97]],[[-31.4,-52.16],[-16.168,-52.16],[-16.16,-56.479]],[[-45.756,18.013],[-45.756,12.03]],[[-31.4,-52.16],[-45.5,-52.16],[-45.5,-56.372]]][i]];
   const len=points.reduce((a,[x,z],j)=>a+(j?Math.hypot(x-points[j-1][0],z-points[j-1][1]):0),0);
   const f=plans.find(p=>p.key==='C5'),a=f.a,loc=points.map(([x,z])=>[316+r*(f.center[0]-12+x*Math.cos(a)+z*Math.sin(a)),154+r*(f.center[1]+899-x*Math.sin(a)+z*Math.cos(a))*.843]);
   path(loc,orange,3.124);dot(...loc[0],4.1,orange);dot(...loc.at(-1),5.21,green);
   tag(Math.round(len)+' m','5 栋到 '+[6,7,8,10][i]+' 栋 · 估算距离');
  }
  if(air)for(let j=-1;j<2;j++){
   let x=546+Math.sin(angle)*34*j,y=254+Math.cos(angle)*34*j;
   const f=(u,v)=>[x+Math.cos(angle)*u+Math.sin(angle)*v,y+Math.sin(angle)*u-Math.cos(angle)*v];
   path([f(-57,0),f(57,0)],orange,3.13);path([f(43,-7),f(57,0),f(43,7)],orange,3.13);
  }
 }
 c.restore();
}
export function demo(q,type,z,y,w,h,{fixed=false,monitor=false,lesson=null}={}){
 const {k}=q,id='demo_'+type,mat=new T.MeshBasicMaterial({toneMapped:false});
 let ix=0,show=true,fraction=1,fold=1;
 const motor=screenMotor();
 (k.presenters??={})[type]={w,h,edge:z,top:y,power:()=>show?fraction:0};
 let canvas=null;
 if(!k.rawBake)mat.map=texture(768,432,(c,W,H)=>{canvas=c;if(lesson)lesson.draw(c,0);else draw(c,W,H,type,0);});
 if(lesson&&canvas)lesson.bind(mat.map);
 k.mm[id]=mat;
 const p=new T.Group();p.position.fromArray(q.pt(0,y,z));k.getZone().add(p);
 const board=k.bind(p,()=>{
  q.ctr(0,y-h*.5,z,w+.055,h+.036,.052,0x202726,'trim');
  sheet(q,0,y-h*.5,z+.029,w-.043,h-.042,id);
 });
 const ledge=new T.Group();ledge.position.fromArray(q.pt(0,y-h,z));k.getZone().add(ledge);
 const foot=k.bind(ledge,()=>q.ctr(0,y-h,z+.018,w+.109,.047,.056,0xbcc0be,'trim'));
 q.ctr(0,y+.082,z,w+.169,.144,.149,0xc8cbc6,'trim');
 if(monitor){
  const u=Math.min(w*.407,1.836);
  q.ctr(0,y-h-.372,z+.241,u+.067,.924,.107,0x222d2a,'trim');
  sheet(q,0,y-h-.372,z+.304,u,u*.526,id);
 }
 const [title,sub,course,command]=demos[type];
 function next(){
  D.sound?.projector?.(true);
  ix=(ix+1)%4;
  if(canvas){if(lesson)lesson.draw(canvas,ix);else draw(canvas,768,432,type,ix);mat.map.needsUpdate=true;}
  if(fixed){show=true;mat.color.setHex(0xffffff);}else if(fold!==1){fold=1;motor(1-fraction,true);}
  return title+' · '+(ix+1)+' / 4';
 }
 function toggle(){
  if(fixed){D.sound?.projector?.(!show);show=!show;mat.color.setHex(show?0xffffff:0x141718);return show?'已打开屏幕':'已关闭屏幕';}
  fold=fold>.5?0:1;motor(Math.abs(fold-fraction),fold);return fold?'正在降下投影幕':'正在收起投影幕';
 }
 if(!fixed)k.updaters.push(dt=>{
  if(fraction===fold)return;
  fraction+=Math.sign(fold-fraction)*Math.min(dt*.559,Math.abs(fold-fraction));
  const t=fraction*fraction*(3-2*fraction);
  p.scale.y=.012+.988*t;
  ledge.position.y=y-h*(.012+.988*t);board.dirty=foot.dirty=true;
 });
 k.action(q.p(.018,z+.742),y-h*.707,command,next,3.75);
 k.action(q.p(w*.5+.306,z+.409),y-h*.692,()=>fixed?(show?'关闭屏幕':'打开屏幕'):(fold?'收起投影幕':'降下投影幕'),toggle,2.34);
 return {next,toggle,mat,id,command};
}
