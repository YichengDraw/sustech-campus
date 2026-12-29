import {D} from './base.js';
import {CN} from './geom.js';

let alphabet=null;
const delta={'ₓ':'x','ᵧ':'y','₀':'0','₁':'1','₂':'2','₃':'3','²':'2','³':'3'};
function inkFont(c,random,ink){
 if(!alphabet){
   const {em,alphabet:abc}=D.data['handwriting.json']?JSON.parse(new TextDecoder().decode(D.data['handwriting.json'])):{em:1000,alphabet:{}};
   alphabet={};
   for(const [k,[advance,d]] of Object.entries(abc))alphabet[k]={advance:advance/em,path:new Path2D(d),em};
   delete D.data['handwriting.json'];
 }
 return (txt,x,y,size=18.6,color=ink)=>{
  c.save();c.translate(x,y);c.rotate((random()-.56)*.018);
  c.fillStyle=color;c.strokeStyle=color;
  let i=0;
  for(let char of txt){
   if(char===' '){i+=size*.304;continue}
   const base=delta[char],k=base||char,sub=base&&(char==='²'||char==='³'?-.403:.189),s=size*(base?.719:1);
   const v=alphabet[k];
   c.save();
   c.translate(i,size*((sub||0)+(random()-.5)*.053));
   c.transform(.979+random()*.062,0,-.058-random()*.076,.976+random()*.047,0,0);
   c.globalAlpha=.864+random()*.128;
   c.rotate((random()-.5)*.095);
   if(v){
    c.scale(s/v.em,-s/v.em);
    c.fill(v.path);
    const l=(size>21?.0053:.0021)*v.em;
    c.lineWidth=l;c.lineJoin='round';c.stroke(v.path);
    i+=s*(v.advance-.006+.027*random());
   }else{
    c.font='italic '+s+'px '+CN;c.fillText(char,0,0);i+=c.measureText(char).width
   }
   c.restore()
  }
  c.restore();return i
 }
}
const topics=[
 ['阻尼振动','弹簧振子受到与速度反向的阻力。','阻力与速度成正比，设系数为 b。','m x″ + b x′ + k x = 0',
 '无外力，机械能逐渐减小。','γ = b / (2m) ，  ω₀² = k / m','弱阻尼时，  ω² = ω₀² − γ²',
 'x = A exp(−γ t) sin(ω t + φ)','每个周期损失的机械能','ΔE = ∫ F dx = −∫ b v² dt','相邻波峰越来越低。','对照无阻尼的结果，周期变长。',
 '振幅的包络线','初始位置取平衡点，速度为正。','x = A exp(−γ t) sin(ω t)','T = 2π / ω ，  x(0) = 0','经过一个周期，振幅乘上 exp(−γ T)。','x','t','看波峰，比较相邻两个周期的振幅。'],
 ['斜抛运动','设抛出点为原点，竖直向上为正。','忽略空气阻力，只考虑重力。','aₓ = 0 ，    aᵧ = −g',
 '分解初速度','vₓ = v₀ cos θ','vᵧ = v₀ sin θ − g t',
 'y = v₀ t sin θ − g t² / 2','最高点的竖直速度为零','t₁ = v₀ sin θ / g','上升和下降时间相等（等高）。','总时间  T = 2 v₀ sin θ / g',
 '消去时间 t，得到轨迹方程','x = v₀ t cos θ ，   t = x / (v₀ cos θ)','y = x tan θ − g x² / (2 v₀² cos² θ)','等高落地时，令 y = 0','射程  R = v₀² sin(2θ) / g','y','x','30° 和 60° 的射程相同，45° 时最远。'],
 ['周期与相位','从平衡位置起算位移。','一个周期内，相位增加 2π。','x = A sin(ω t + φ)',
 '相差四分之一个周期','v = ω A cos(ω t + φ)','a = −ω² A sin(ω t + φ)',
 'T = 2π / ω ，    f = 1 / T','相位差与时间差','Δφ = ω Δt','向左平移，初相位增大。','向右平移，初相位减小。',
 '从图中读初相位','起始时位移小于零，速度为正。','x = A sin(ω t + φ)','x(0) = A sin φ','v(0) = A ω cos φ','x','t','再看向上过零点时，速度有多大。'],
 ['简谐运动','取水平弹簧的平衡位置为原点。','弹簧在弹性限度内伸缩。','F = −k x ，  m a = −k x',
 '角频率由质量和劲度决定','ω² = k / m','x = A cos(ω t + φ)',
 'a = −ω² x','机械能守恒','E = m v² / 2 + k x² / 2','平衡点速度最大，势能最小。','位移最大时，速度为零。',
 '拉到左端，静止释放','初始位移 −A ，初速度为零。','x = −A cos(ω t)','速度相对位移超前四分之一周期。','T = 2π / ω','x','t','一个周期后回到最初的位置。']
];
// Fixed camera 106 shows a small cluster of calculations on the lower
// board. Use the demonstration topic from the site's projection and draw
// it on the editable board layer, so the felt eraser removes it normally.
export function chalk106(canvas,rand){
 const c=canvas.getContext('2d');
 c.save();
 const w=inkFont(c,rand,'#f2f1cce6');
 c.scale(canvas.width/1592,canvas.width/1592);
 c.translate(384,581);c.rotate(-.032);
 w('vₓ = v₀ cos θ',3,24,28);
 w('vᵧ = v₀ sin θ − g t',14,63,27);
 w('vᵧ = 0',206,18,25,'#ffeebed5');
 w('t₁ = v₀ sin θ / g',224,64,29);
 w('T = 2 t₁',250,106,32);
 c.lineCap='round';c.lineJoin='round';
 c.strokeStyle='#f2f0dac1';c.lineWidth=2.4;
 c.beginPath();c.moveTo(267,115);c.lineTo(303,116);c.lineTo(335,113);c.stroke();
 // Uneven chalk dust is retained when this layer is edited or cleared.
 c.globalCompositeOperation='destination-out';
 for(let j=0;j<2961;j++){
  c.globalAlpha=.15+.59*rand();c.fillRect(rand()*440,-11+rand()*142,.36+rand()*1.8,.48+rand()*1.286)
 }
 c.restore()
}
export function takeNotes(c,r,style,color){
 let ink=['#28374b','#273542','#29333b','#262634'][style];
 const w=inkFont(c,r,ink),b=topics[style];
 function path(col,width,pts){
   c.strokeStyle=col;c.lineWidth=width;c.lineJoin=c.lineCap='round';c.beginPath();
   pts.forEach(([x,y],i)=>{if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.stroke()
 }
 const underline=(x,y,len)=>path('#f4d36375',17,[[x+8,y-6],[x+.66*len,y-7.6],[x+len-4,y-6]]);
 w('大学物理     '+b[0],37,64,24,color);
 w('SUSTech    Physics',272,36,13,ink);
 path(color+'8c',1.4,[[33,72],[211,70.7],[245,71.9]]);
 w(b[1],43,113);w(b[2],44,140);w(b[3],66,185,22);
 w(b[4],44,234,19.3,color);w(b[5],68,268,21);w(b[6],69,305,21);
 underline(59,363,style===0?284:236);w(b[7],68,364,22.3);
 w(b[8],46,414,20.5,color);w(b[9],70,456,21);
 w(b[10],48,508);w(b[11],49,545,19.5);
 w('02    '+b[0],488,64,22,color);
 w(b[12],493,111,19.5);w(b[13],511,152,19.8);
 let len=w(b[14],508,203,21.8);
 path(color+'ad',1.25,[[508,210],[500+len*.72,209.21],[508+len,210]]);
 w(b[15],493,244,18.7);w(b[16],505,280,20.3);
 const x0=450+(.079-.0455)*900/.302;
 const y=330+(.027+(style===1?.0139:0))*660/.221;
 const right=850;
 path(ink,1.48,[[x0,style===1?474:505],[x0-.33,397],[x0,318.9],[x0-4.2,329.3]]);
 path(ink,1.58,[[x0,318.9],[x0+4.2,329.3]]);
 path(ink,1.51,[[533,y+.1],[708,y-.12],[right,y],[right-9,y-4.8]]);
 path(ink,1.47,[[right,y],[right-10,y+4.5]]);
 w('O',530,y+18,15);w(b[17],526,328,18);w(b[18],850,y+17,18);
 if(style===1){
   let mid=450+.079*900/.302,top=y-.0278*660/.221;
   c.save();c.setLineDash([5.72,4.47]);
   path(ink+'b5',1.12,[[x0,top],[mid+.06,top-.36],[mid,y]]);c.restore();
   w('H',526,top+6,16);w('R',816,y+21,17);w('R/2',mid-14,y+22,16);
   w('H = v₀² sin² θ / (2g)',509,524,21,color);
 }
 w(b[19],489,573,18.8);
 path(color,1.29,[[481,555],[476,555],[476.8,581],[481,581]]);
}
