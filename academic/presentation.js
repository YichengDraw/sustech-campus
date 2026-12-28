import {coverPage} from './covers.js';
import {PI} from '../science/kit.js';
import {CN,Song} from '../science/materials.js';
import {screen} from './fabric.js';
const library=[
 {name:'人文讲堂',title:'人文南科',subtitle:'南方科技大学人文社会科学学院',ink:'#137fa7',
 topics:[
 ['岭南院落里的光与影','从一片屋檐读懂南方的建筑','通风','行走','共享'],
 ['月洞门里的景色','圆形开口与视线的变化','近景','框景','远景'],
 ['楼与楼的连接','走过两米高差和三座庭院','落差','台阶','连桥']
 ]},
 {name:'办公楼 101',title:'交流与讨论',subtitle:'南方科技大学  /  会议室 101',ink:'#267271',
 topics:[['校园公共空间','教学楼、图书馆和共享空间','教学','阅读','交流'],['到达与通行','校园里的步行路线','步道','过桥','入楼'],['休憩场地','让不同地方适合不同的人','日照','绿荫','座椅']]},
 {name:'办公楼 201',title:'校园研讨会',subtitle:'南方科技大学  /  会议室 201',ink:'#a33432',
 topics:[['山水之间的校园','校园布局与环境','山体','水系','建筑'],['慢行体验','人行空间的尺度','街道','步道','挑檐'],['南方的雨季','公共建筑的遮阳和排水','檐沟','连廊','庭院']]},
 {name:'办公楼 209',title:'教学交流',subtitle:'南方科技大学  /  会议室 209',ink:'#2c5b84',
 topics:[['课堂空间与学习方式','围绕真实场景展开讨论','讲授','协作','研讨'],['桌椅怎样摆放','从座位朝向理解视线','分组','并排','围坐'],['空间与尺度','以人的活动为起点','起身','交谈','走动']]}
];
function graphic(c,w,h,theme,idx){
 const data=library[theme],{ink,title,subtitle}=data,topic=data.topics[idx];
 if(idx===0)return coverPage(c,w,h,theme,data);
 const print=(s,x,y,font,size,col='#20353f',b=600,max=w*.747,align='left')=>{
   c.font=b+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y,max)
 };
 c.fillStyle='#faf9f6';c.fillRect(0,0,w,h);
 c.fillStyle=ink;c.fillRect(0,0,w,.014*h);
 print('SUSTech',.042*w,.072*h,'sans-serif',.061*h,'#282a2e',775);
 print(title,.232*w,.074*h,CN,.041*h,ink,725);
 print('0'+(idx+1)+'    /    03',w*.956,h*.076,CN,h*.032,ink,535,w*.176,'right');
 c.fillStyle=ink;c.fillRect(0,h*.142,w*.876,h*.213);
 print(topic[0],.043*w,.25*h,Song,.115*h,'#ffffff',715,w*.788);
 print(topic[1],.044*w,.424*h,CN,.048*h,ink,595);
 c.lineWidth=.004*h;c.lineCap='square';
 for(let j=0;j<3;j++){
   const x=(.131+j*.282)*w,y=.666*h,r=.073*h;
   c.save();c.translate(x,y);
   c.strokeStyle=ink;c.fillStyle=ink;c.beginPath();
   if((idx+j+theme)%3===0){
     c.moveTo(-1.266*r,-.636*r);c.lineTo(1.332*r,-1.32*r);
     c.moveTo(-1.045*r,-.612*r);c.lineTo(-1.045*r,.902*r);c.lineTo(1.049*r,.902*r);c.lineTo(1.049*r,-1.186*r);
     for(let n=-3;n<=3;n++){c.moveTo(n*r*.249,-.499*r);c.lineTo(n*r*.249,.896*r)}
   }else if((idx+j+theme)%3===1){
     c.moveTo(-1.457*r,.822*r);c.lineTo(1.44*r,.822*r);
     c.moveTo(-1.232*r,.815*r);c.lineTo(-1.232*r,-1.235*r);c.lineTo(1.232*r,-1.235*r);c.lineTo(1.232*r,.815*r);
     c.moveTo(.917*r,-.045*r);c.arc(0,-.045*r,.917*r,0,Math.PI*2);
   }else{
     for(let n=0;n<4;n++){c.moveTo(-1.33*r,(.699-n*.364)*r);c.lineTo(-.772*r,(.699-n*.364)*r);c.lineTo(.546*r,(-.163-n*.364)*r);c.lineTo(1.386*r,(-.163-n*.364)*r)}
   }
   c.stroke();c.restore();
   print(topic[2+j],x+1.77*r,y,CN,h*.046,'#36424a',580,w*.146)
 }
 c.fillStyle='#cab595';c.fillRect(w*.046,h*.854,w*.907,h*.0028);
 print(subtitle,w*.047,h*.921,CN,h*.034,'#495d65',485,w*.69);
 print('校园漫游  ·  演示',w*.955,h*.921,CN,h*.029,'#717e7e',480,w*.287,'right')
}
export function sessions(k){
 const {T,mat}=k;
 const maps=[];
 const controllers=library.map((theme,i)=>{
   const canvas=document.createElement('canvas');
   canvas.width=i===0?1280:960;canvas.height=canvas.width*9/16;
   const context=canvas.getContext('2d');
   const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;
   maps.push(tex);
   const id='scholars'+i;
   mat[id]=new T.MeshBasicMaterial({map:tex,toneMapped:false,name:theme.name+'屏幕'});
   let step=-1;
   function next(){
     step=(step+1)%theme.topics.length;
     graphic(context,canvas.width,canvas.height,i,step);tex.needsUpdate=true;
     return theme.name+' · '+theme.topics[step][0]
   }
   function monitor(f,x,y,w,d=.174){
     screen(k,f,x,y,w,w*9/16,d,id);
     f.box('inside',x-w*.462,y-w*.281-.044,d+.099,.0135,.0135,.007,0xe5e3da);
     f.box('beacon',x+w*.48,y-w*.281-.045,d+.099,.017,.006,.006,0x6d8537)
   }
   function attach(f,x,y,d=.173){
     f.box('trim',x,y,d,.133,.207,.062,0xb3bbc1);
     f.box('inside',x,y,d+.046,.126,.199,.031,0x232729);
     for(let j=0;j<3;j++)f.box(j===0?'strip':'inside',x,y+(1-j)*.047,d+.068,.063,.015,.012,j===0?0x91bfc0:0x898d91);
     k.interact(f.at(x,y,d+.102),'切换'+theme.name+'演示',next,2.37)
   }
   next();return {id,next,monitor,attach}
 });
 const old=k.materials.dispose;
 k.materials.dispose=()=>{old();maps.forEach(t=>t.dispose())};
 return controllers
}
