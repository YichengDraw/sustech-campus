// Original demonstrations of the topics seen at the two ESS graduate forums.
import {PI,TAU} from '../kit.js';
import {Y,metal} from './frame.js';
import {stamp,sheet} from './fittings.js';
const topics=[
 ['波速与到时','SEISMIC ARRIVALS','相隔 120 千米的台站，哪一列波先到？','若纵波与横波波速分别为 6 和 3.5 千米每秒，','沿同一路径，纵波抵达约需 20 秒，横波约 34 秒。','传播距离  /  KM','时间  /  S','t = r / v','240',80,x=>x*.5,x=>x*6/7],
 ['地轴倾角与白昼','DAY LENGTH','北纬 22.6° 的一年','把太阳看作一个点，忽略地形和大气折射。','按地轴倾角 23.44° 估算，夏至白昼约 13.4 小时。','春分后的时间  /  DAY','白昼  /  H','D = 24 H₀ / π','365',24,x=>Math.acos(-Math.tan(.3944)*Math.tan(.4091*Math.sin(TAU*x)))/PI,x=>Math.acos(-Math.tan(-.3944)*Math.tan(.4091*Math.sin(TAU*x)))/PI],
 ['摆长与周期','PENDULUM PERIOD','相同摆长，在地球和月球哪一个更慢？','小角度范围内，周期随摆长的平方根增加。','月球表面重力加速度约为地球的六分之一。','摆长  /  M','周期  /  S','T = 2π √(L/g)','2',8,x=>TAU*Math.sqrt(2*x/9.81)/8,x=>TAU*Math.sqrt(2*x/1.62)/8],
 ['卫星与高度','ORBITAL VELOCITY','卫星越高，圆轨道速度越低','固定中心天体质量，轨道半径越大，','维持圆周运动所需的速度越低。','离地高度  /  KM','速度  /  KM S⁻¹','v = √(μ/r)','40000',12,x=>Math.sqrt(398600/(6371+40000*x))/12,x=>Math.sqrt(797200/(6371+40000*x))/12],
 ['简谐波的叠加','INTERFERENCE','同向传播的两列波怎样相互干涉？','振幅相同、初相相反时，合成波为零。','相位相同时，合成波的振幅加倍。','时间  /  S','归一振幅','u = A sin (ωt + φ)','4',2,x=>.5+.45*Math.sin(4*TAU*x),x=>.5-.45*Math.sin(4*TAU*x)],
 ['光照与季节','SOLAR INCIDENCE','晴天正午的地表直射光','迎光面法线与太阳方向的夹角越大，','相同能量分散到的地表面积越大。','入射角  /  DEG','相对通量','I = I₀ cos θ','90',1,x=>Math.cos(x*PI/2),x=>Math.cos(x*PI/2)*.73]
];
const notes=[
 ['P 波','S 波','台站记录的是波形随时间的变化。','对照两种到时，可以估算震源距离。'],
 ['北半球','南半球','冬至与夏至，南北半球的昼长相反。','两条曲线在春分、秋分处相交。'],
 ['地球','月球','令 L = 1 米，比较两条曲线的读数。','同样摆一次，月球上约需 4.94 秒。'],
 ['圆轨道','逃逸速度','从地心计量轨道半径。','逃逸速度是圆轨道速度的 √2 倍。'],
 ['原信号','反相信号','图中两波相消。纵轴平移了一个单位。','观察波峰、波谷出现的相对时刻。'],
 ['直接入射','透过率 73%','曲线忽略散射和周围反射。','当入射角为 60°，相对通量减半。']
];
function draw(c,w,h,j){
 const [title,en,question,a,b,xx,yy,formula,x1,y1,p,q]=topics[j];
 const [lab0,lab1,note0,note1]=notes[j];
 const paper='#f7f8f3',blue='#19739a',orange='#cb7940',dark='#164063';
 c.fillStyle=paper;c.fillRect(0,0,w,h);
 const bg=c.createLinearGradient(0,0,w,100);
 bg.addColorStop(0,'#5baed5');bg.addColorStop(.85,'#c0e1ee');bg.addColorStop(1,'#2996c0');
 c.fillStyle=bg;c.fillRect(0,0,w,93);
 stamp(c,'地球与空间科学系',23,28,19,'#fff','left',620);
 stamp(c,'研究生学术论坛',23,61,27,'#fff','left',670);
 stamp(c,'0'+(j+1),w-27,50,37,'#fff','right',550);
 stamp(c,title,24,137,34,dark,'left',680);stamp(c,en,26,171,17,blue,'left',570);
 stamp(c,question,24,221,20,dark,'left',660,w-43);
 for(let i=0;i<2;i++)stamp(c,i?b:a,24,258+28*i,17,'#303f43','left',430,w-42);
 c.fillStyle='#e6eff3';c.fillRect(24,324,w-48,265);
 const L=73,R=w-46,T=374,B=540;
 c.lineWidth=1.1;c.strokeStyle='#acbec3';c.beginPath();
 for(let i=0;i<5;i++){
   c.moveTo(L+(R-L)*i/4,T);c.lineTo(L+(R-L)*i/4,B);
   c.moveTo(L,B-(B-T)*i/4);c.lineTo(R,B-(B-T)*i/4)
 }
 c.stroke();
 stamp(c,yy,28,350,15,dark);stamp(c,xx,(L+R)/2,569,15,dark,'center');
 stamp(c,'0',59,550,14,dark);stamp(c,''+y1,59,375,14,dark,'right');stamp(c,x1,R,558,14,dark,'right');
 for(let i of [1,0]){
   const fn=i?q:p,col=i?orange:blue;
   c.lineWidth=3.1;c.strokeStyle=col;c.beginPath();
   for(let n=0;n<=190;n++){
      const x=n/190,y=fn(x);
      c.lineTo(L+(R-L)*x,B-y*(B-T))
   }
   c.stroke();stamp(c,i?lab1:lab0,234+114*i,350,14,col,'left',680)
 }
 stamp(c,formula,w/2,635,31,dark,'center',540);
 stamp(c,note0,24,692,17,dark,'left',480,w-42);stamp(c,note1,24,722,17,dark,'left',480,w-42);
 c.fillStyle=blue;c.fillRect(24,777,w-48,3);
 stamp(c,'南方科技大学    理学院',26,812,17,dark,'left',540);
 stamp(c,'演示海报',w-23,812,14,blue,'right',580)
}
export function exhibition(K){
 const a=sheet(K,'essPoster','地空系论坛 · 走廊墙报',1536,1792);
 const layout=topics.map((_,i)=>a.tile(6+(i%3)*512,7+(i/3|0)*896,500,869,(c,w,h)=>draw(c,w,h,i)));
 function plinth(x,z,X,Z,indices){
   const f=K.axis(x,z,X,Z),pitch=f.L/indices.length;
   for(let j=0;j<=indices.length;j++){
      const p=j*pitch;
      f.box('trim',p,Y+1.043,0,.039,2.085,.054,metal);
      f.box('trim',p,Y+.024,0,.07,.046,.474,0xa3a8a8);
      for(let y of [.332,1.986])f.box('seatBase',p,Y+y,.034,.025,.024,.011,0x34383d)
   }
   f.solid(f.L/2,Y+1.037,0,f.L+.016,2.071,.105);
   indices.forEach((i,n)=>{
      const p=(n+.5)*pitch;
      f.box('plaster',p,Y+1.158,0,pitch-.033,1.778,.027,0xeeeae1);
      for(let y of [.259,2.06])f.box('trim',p,Y+y,0,pitch,.044,.061,0xcdd0cd);
      for(let b of [-1,1]){
         const g=b===1?f:K.axis(X,Z,x,z),u=b===1?p:f.L-p;
         g.side('essPoster',u-pitch/2+.049,u+pitch/2-.049,Y+.353,Y+2.012,.017,0xffffff,layout[i])
      }
      const hit=f.at(p,Y+1.282,.041);
      K.interact(hit,'阅读墙报 · '+topics[i][0],()=>notes[i].slice(2).join(''),1.682)
   })
 }
 plinth(93.575,84.734,93.575,87.866,[0,1,2]);
 plinth(93.575,88.16,93.575,91.292,[3,4,5])
}
