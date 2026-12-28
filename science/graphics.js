import campusSigns from '../src/letters.json';
import {CN,Song} from './materials.js';
import {rand,TAU} from './kit.js';
const latin='"Avenir Next",Helvetica,Arial,sans-serif';
function print(c,s,x,y,size,color,align='center',font=CN,weight=500){
 c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
}
function stroke(ctx,color,w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()}
function orbit(c,x,y,r,col){
 c.save();c.translate(x,y);
 for(let i=0;i<3;i++){
   c.beginPath();c.ellipse(0,0,r,r*.39,i*Math.PI/3,0,TAU);stroke(c,col,r*.057)
 }
 c.beginPath();c.arc(0,0,r*.13,0,TAU);c.fillStyle=col;c.fill();
 c.beginPath();c.arc(0,0,r*1.18,0,TAU);stroke(c,col,r*.03);
 c.restore()
}
// Trace the same Illustrator paths used by the bronze lettering at Gate 1.
// The origin of letters.json is the bottom of the artwork, in units of width.
export function identity(c,kind,x,y,width,colour,sy=1){
 const glyph=campusSigns[kind];
 c.save();c.translate(x,y+width*sy*glyph.h*.5);c.scale(width,-width*sy);c.fillStyle=colour;
 for(const contours of glyph.shapes){
   c.beginPath();
   for(const ring of contours){
     for(let i=0;i<ring.length;i++){
       const [a,b]=ring[i];if(i)c.lineTo(a,b);else c.moveTo(a,b)
     }
     c.closePath();
   }
   c.fill('evenodd');
 }
 c.restore();
}
export function graphics(k){
 const {sticker,screen,projector}=k.materials;
 function tag(main,sub='',mode=0){
   return sticker(main+'_'+sub+mode,384,106,(c,w,h)=>{
     c.fillStyle=['#253d43','#f2efe2','#215646','#70462c'][mode];c.fillRect(0,0,w,h);
     let col=mode===1?'#162f36':'#fffceb';
     c.fillStyle=mode===1?'#a02d1f':'#d6a354';c.fillRect(14,13,4,h-26);
     print(c,main,37,sub?38:h/2,main.length<8?35:29,col,'left',CN,600);
     if(sub)print(c,sub,39,79,16,col,'left',latin,400)
   })
 }
 const banners=[
   ['数学系','#00896b'],['物理系','#21bdc2'],['化学系','#b4ce2e'],['地球与空间科学系','#dcac44'],
   ['统计与数据科学系','#e17f36'],['理学院','#c9433c'],['量子科学与工程研究院','#ae8752'],
   ['深圳格拉布斯研究院','#ad9877'],['杰曼诺夫数学中心','#2574b4'],['先进光源科学中心','#234784'],
   ['明德求是','#403671'],['日新自强','#155388']
 ];
 const bannersUV=banners.map(([label,base],i)=>sticker('织旗'+i,i===5?144:94,408,(c,w,h)=>{
   c.fillStyle=base;c.fillRect(0,0,w,h);
   const fold=c.createLinearGradient(0,0,w,0);
   for(const [a,alpha] of [[0,.2],[.06,.015],[.18,.065],[.36,.01],[.52,.083],[.8,0],[1,.13]])
     fold.addColorStop(a,'rgba(28,12,15,'+alpha+')');
   c.fillStyle=fold;c.fillRect(0,0,w,h);
   for(let j=0;j<6;j++){
     c.beginPath();c.moveTo(-8,h*(.4+j*.08));c.bezierCurveTo(w*.52,h*(.62+j*.085),w*.85,h*(.153+j*.098),w*1.18,h*(.441+j*.085));stroke(c,'rgba(255,255,255,.079)',1.3)
   }
   // Fine vertical weave and shallow ripples in the dyed fabric.
   const weave=rand(5472+i);
   for(let t=0;t<w;t+=1.67){
     c.fillStyle='rgba(251,246,227,'+(.012+.032*weave())+')';c.fillRect(t,0,.714,h)
   }
   for(let t=1;t<h;t+=3.61){
     c.fillStyle='rgba(73,38,23,'+(.009+.023*weave())+')';c.fillRect(0,t,w,.697)
   }
   const sz=i===5?42:label.length<6?31:Math.min(30,300/label.length);
   const start=i===5?79:label.length<5?122:68;
   for(let j=0;j<label.length;j++)print(c,label[j],w*.5,start+j*sz*1.163,sz,'#fff8e1','center',Song,700);
   if(i===5)identity(c,'emblem',w*.5,288,84,'#fffbea',1.214)
 }));
 const welcome=sticker('门面',768,144,(c,w,h)=>{
   c.fillStyle='#254147';c.fillRect(0,0,w,h);
   identity(c,'emblem',76,72,99,'#ffdb9a');
   print(c,'理 学 院',157,68,59,'#f9f6ef','left',Song,700);
   c.fillStyle='#d2a569';c.fillRect(412,28,1.8,87);
   print(c,'COLLEGE OF SCIENCE',445,57,25,'#f9f6ef','left',latin,600);
   print(c,'S U S T E C H',447,94,18,'#e6d4af','left',latin,500)
 });
 const panorama=sticker('学科展墙',1152,408,(c,w,h)=>{
   const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#f4edda');grad.addColorStop(.63,'#e5cfa3');grad.addColorStop(1,'#b47042');
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   for(let i=0;i<41;i++){
     c.beginPath();c.moveTo(-22,h-14);
     for(let x=0;x<w+6;x+=6)c.lineTo(x,h-9-Math.pow(x/w,1.2)*(121+174*Math.sin(x*.0058+i*.029+3.63)+i*.96));
     stroke(c,'rgba(255,252,223,.38)',1.75)
   }
   for(let i=0;i<25;i++){
     c.beginPath();c.ellipse(939,174,258-i*4,95+i*.65,-.93+i*.037,0,TAU);stroke(c,'rgba(255,249,209,.46)',1)
   }
   identity(c,'emblem',54,46,47,'#b35c38');
   identity(c,'name',145,40,117,'#654537');
   print(c,'SUSTECH     COLLEGE OF SCIENCE',88,63,8,'#624942','left',latin,650);
   print(c,'明德求是　日新自强',1108,43,17,'#933523','right',Song,600);
   identity(c,'name',w*.5,108,217,'#ad402d');
   print(c,'理学院办学成果展',w*.5,193,71,'#962726','center',Song,700);
   print(c,'College of Science   ·   Exhibition of Academic Achievements',w*.5,254,21,'#683730','center',latin,500);
   c.fillStyle='#b78154';c.fillRect(297,301,558,1.3);
   print(c,'数学     物理     化学     地球与空间科学     统计与数据科学',w*.5,335,20,'#773a29','center',CN,500);
 });
 const catalogue=[['数学','Mathematics'],['物理','Physics'],['化学','Chemistry'],['地球与空间','Earth and Space'],['统计与数据','Statistics and Data']];
 const panels=catalogue.map(([name,sub],j)=>sticker(name,180,268,(c,w,h)=>{
   const rnd=rand(96+j);
   c.fillStyle=['#125c58','#106978','#8b7660','#244765','#4f4353'][j];c.fillRect(0,0,w,h);
   c.save();c.translate(w*.5,h*.42);
   for(let i=0;i<65;i++){
     const a=i/65;
     c.beginPath();
     if(j===0)c.ellipse(0,0,60,18,a*Math.PI,0,TAU);
     if(j===1){for(let k=0;k<38;k++){let x=k/37*134-67,y=33*Math.sin(x*.08+a*5)*Math.cos(x*.028);c.lineTo(x,y)}}
     if(j===2){let x=(rnd()-.5)*139,y=(rnd()-.5)*107;c.arc(x,y,rnd()*6.3+1.72,0,TAU);c.lineTo(x+rnd()*13,y+rnd()*9)}
     if(j===3){c.ellipse(0,0,55,55*Math.cos(a*1.57),-.56,0,TAU)}
     if(j===4){const x=128*a-64;c.moveTo(x,36);c.lineTo(x,35-Math.exp(-x*x*.00086)*77-rnd()*6)}
     stroke(c,'rgba(255,255,231,.42)',.71)
   }
   c.restore();
   print(c,'0'+(j+1),17,21,14,'#eee8d2','left',latin,600);
   print(c,name,16,h-52,22,'#fff9e8','left',Song,700);
   print(c,sub,16,h-24,12,'#fff9e8','left',latin)
 }));
 let slide=0;
 function redraw(){
   const c=screen,w=1280,h=720,rnd=rand(612);
   const bg=['#072e40','#082e2b','#2e2643'][slide];
   const primary=['#61edda','#c3ec66','#ebaf72'][slide];
   const accent=['#66a0cb','#54ccac','#d05886'][slide];
   const title=['波动与干涉','曲线与空间','抽样与概率'][slide];
   const formula=['I = 2 I₀ (1 + cos Δφ)','r(θ) = 1 + cos θ','μ = E[X]'][slide];
   const sub=['Wave Interference','Curves in Space','Sampling and Probability'][slide];
   const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,bg);grad.addColorStop(.8,'#0a1823');grad.addColorStop(1,'#050f18');
   c.fillStyle=grad;c.fillRect(0,0,w,h);
   c.save();c.globalCompositeOperation='lighter';
   for(let i=0;i<700;i++){c.fillStyle='rgba(232,254,241,'+(.05+rnd()*.3)+')';c.fillRect(rnd()*w,rnd()*h,1.8,1.8)}
   c.translate(916,352);
   if(slide===0){
     for(let i=0;i<192;i++){
       c.beginPath();const a=i/192;
       for(let j=0;j<115;j++){
         let x=j*6-359,y=99*Math.sin(x*.011+a*7.5)*Math.cos(x*.022-a*9)+(a-.5)*326;
         c.lineTo(x,y)
       }
       c.globalAlpha=.33;stroke(c,a<.5?primary:accent,1.24)
     }
   }else if(slide===1){
     for(let k=0;k<120;k++){
       let a=k/120;c.beginPath();
       c.ellipse(Math.cos(a*TAU)*26,Math.sin(a*TAU)*65,268-a*85,101,-.1-a*TAU,0,TAU);
       c.globalAlpha=.34;stroke(c,k%3?accent:primary,1.53)
     }
   }else{
     for(let i=0;i<16500;i++){
       let x=0;for(let k=0;k<6;k++)x+=rnd()-.5;x*=147;
       const y=168-342*Math.exp(-x*x*.000044)*rnd();
       c.globalAlpha=.47;c.fillStyle=y<-50?accent:primary;c.fillRect(x,y,2,2)
     }
   }
   c.restore();
   const left=c.createLinearGradient(0,0,825,0);left.addColorStop(0,bg);left.addColorStop(.61,bg+'c9');left.addColorStop(1,bg+'00');
   c.fillStyle=left;c.fillRect(0,0,w,h);
   orbit(c,95,86,31,'#f6ebca');
   print(c,'南方科技大学  理学院',150,78,23,'#efe8d5','left',CN,550);
   print(c,'SUSTECH  •  COLLEGE OF SCIENCE',150,108,14,'#d2e6e3','left',latin,500);
   print(c,title,74,285,86,'#fffce9','left',Song,650);
   print(c,sub,79,372,35,primary,'left',latin,400);
   print(c,formula,80,469,28,'#c6d2d1','left','Georgia,serif',500);
   c.fillStyle=accent;c.fillRect(79,601,1080,1);
   print(c,'基础科学讲座     /     1142 报告厅',80,653,21,'#f4eacf','left',CN,450);
   print(c,'0'+(slide+1)+'   /   03',1161,654,23,'#f1f3e9','right',latin);
   projector.needsUpdate=true;
   return title
 }
 redraw();
 function change(){slide=(slide+1)%3;return '投影已切换至《'+redraw()+'》'}
 return {tag,welcome,banners,bannersUV,panorama,panels,change}
}
