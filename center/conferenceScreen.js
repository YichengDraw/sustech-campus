// A short, original visual introduction to the campus center. The graphics use
// the same registered floor outlines as the model and are drawn only while visible.
import * as T from 'three';
import {lower,upper,cover} from './plan.js';
import plates from './plates.json';
import {PI,shift,p3,at} from './kit.js';
const fmt='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif';
const pages=['四座建筑，共用一个屋檐','来往于两层之间','沿着连廊去看书','阳光穿过屋顶'];
const rooms=Object.values(lower);
const labels=[['一丹图书馆',-181,-22],['北座',-227,-61],['西座',-263,5],['中心餐厅',-223,42]];
const ink=['#ffc97d','#9cdacc','#9ed2f7','#e49d77'];
function display(ctx){
 const q=ctx,w=1536,h=480;
 const text=(s,x,y,b,c='#ecf7ff',v=520,align='left')=>{
  q.font=v+' '+b+'px '+fmt;q.textAlign=align;q.fillStyle=c;q.textBaseline='middle';q.fillText(s,x,y);
 };
 function backdrop(t){
  const g=q.createLinearGradient(0,-80,w,h);
  g.addColorStop(0,'#063872');g.addColorStop(.45,'#0459a3');g.addColorStop(.8,'#0b96c5');g.addColorStop(1,'#0e71a4');
  q.fillStyle=g;q.fillRect(0,0,w,h);
  q.save();
  for(let i=0;i<19;i++){
   q.beginPath();q.strokeStyle='rgba(190,236,246,.154)';q.lineWidth=1.24;
   for(let x=0;x<=w;x+=5)q.lineTo(x,411+i*3-34*Math.sin(x*.0031+t*.383+i*.023)-55*Math.cos(.005007*x+.143*t+i*.057));
   q.stroke();
  }
  q.restore();
 }
 function path(points,fn){
  for(let p of points)q.lineTo(...fn(p));
  q.closePath();
 }
 function group(g,fn,c,a=1){
  q.beginPath();
  for(let p of g){q.moveTo(...fn(p[0]));path(p,fn);}
  q.globalAlpha=a;q.fillStyle=c;q.fill('evenodd');q.globalAlpha=1;
  q.strokeStyle='rgba(232,252,255,.89)';q.lineWidth=1.48;q.stroke();
 }
 function map(floor,t,heights=[0,1,2]){
  let theta=.792+.123*Math.sin(.157*t),s=Math.sin(theta),c=Math.cos(theta);
  const proj=(b=0)=>([X,Z])=>{
   const x=X+221.36,z=Z+13.76;
   return [1157+3.357*(c*x+s*z),305+1.485*(c*z-s*x)-b];
  };
  const footprint=proj(heights[0]*63);
  group([cover],footprint,'#043967',.618);
  for(let i=0;i<4;i++)group([rooms[i]],footprint,ink[i],.77);
  if(floor>=1)for(let g of plates.mid)group(g,proj(heights[1]*63),'#52a6d6',.823);
  if(floor>=2){
   for(let g of plates.canopy)group(g,proj(heights[2]*63),'#b9eafa',.693);
   for(let p of [upper.west,upper.yidan])group([p],proj(heights[2]*63+13),'#f6b183',.721);
  }
 }
 function diagram(){
  const proj=([x,z])=>[932+2.363*(x+281.4),240+2.337*(z+13.58)];
  for(let i=0;i<rooms.length;i++)group([rooms[i]],proj,ink[i],.847);
  q.strokeStyle='rgba(224,247,255,.45)';q.lineWidth=1.27;q.beginPath();path(cover,proj);q.stroke();
  for(const [i,[s,x,z]] of labels.entries()){
   const [X,Z]=proj([x,z]),right=i===0||i===3,tx=right?1289:851;
   q.strokeStyle='#c2f8fc';q.lineWidth=1.71;q.beginPath();q.moveTo(X,Z);q.lineTo(tx,Z);q.stroke();
   q.beginPath();q.arc(X,Z,4.72,0,2*PI);q.fillStyle='#fdf9ef';q.fill();
   text(s,tx+(right?12:-12),Z,25,'#f3f5dd',500,right?'left':'right');
  }
 }
 function draw(page,t){
  backdrop(t);
  text('南方科技大学',81,56,31,'#e9f5f5',600);
  text('建筑漫谈',352,56,26,'#a6e0eb');
  if(page<0){
   text('屋檐下的校园',81,219,72,'#fffdf0',720);
   text('走进南科大中心',86,305,33,'#c4ebf5');
   text('北座   /   201 多功能厅',86,418,23,'#d6f2f2');
   map(2,t);
  }else{
   text(pages[page],84,197,51,'#fffdee',650);
   const caption=[
    ['阅览、讲座、展览和用餐', '四个去处围着一座庭院。'],
    ['首层步道绕过花园，','二层连桥横穿庭院。'],
    ['从北座朝东走，穿过连廊，','就到了一丹图书馆的服务台。'],
    ['薄薄的屋面在大树上方留出开口，','树冠在庭院里投下移动的影子。']
   ][page];
   for(let i=0;i<caption.length;i++)text(caption[i],86,263+i*46,29,'#d3f4f4');
   text('0'+(page+1)+'    /    04',87,423,24,'#f9daa7');
   if(page===0)diagram();
   else if(page===1)map(1,t,[0,1.967+.577*Math.sin(.719*t),2.7]);
   else if(page===2){
    const fn=([x,z])=>[923+2.5*(x+286)+1.01*(z+42),235+2.04*(z+22)];
    for(const g of plates.mid)group(g,fn,'#0a4281',.719);
    for(const p of [lower.yidan,lower.north])group([p],fn,'#58b5cb',.646);
    const pts=[[-240,-40.7],[-234,-35.56],[-228.91,-36.92],[-220.976,-30.17],[-213.244,-23.57],[-207,-21.6]];
    q.strokeStyle='#e3eee3';q.lineWidth=3.4;q.beginPath();for(let p of pts)q.lineTo(...fn(p));q.stroke();
    const s=t*.601%(pts.length-1),id=Math.floor(s);
    const [X,Z]=fn(at(pts[id],pts[id+1],s-id));
    q.beginPath();q.arc(X,Z,8.76,0,PI*2);q.fillStyle='#ffcb73';q.fill();
    text('北座',875,130,26);text('一丹图书馆',1287,289,26);
   }else map(2,t,[0,1.089,2.258+.567*Math.sin(.567*t)]);
  }
 }
 return draw;
}
export function campusLecture(k,f,n){
 const state=n.program={page:-1,t:0,frame:-1,run:false};
 let map,paint;
 if(typeof document!=='undefined'){
  const el=document.createElement('canvas');el.width=1536;el.height=480;
  const q=el.getContext('2d');paint=display(q);paint(-1,0);
  map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.minFilter=T.LinearFilter;map.generateMipmaps=false;
 }
 const mat=k.mm.hallScreen=new T.MeshBasicMaterial({map,toneMapped:false,color:0xffffff});
 const plane=(a,b,y,h)=>{
  const u=f.p(...a),v=f.p(...b);
  k.face([p3(u,y),p3(v,y),p3(v,y+h),p3(u,y+h)],0xffffff,'hallScreen',[[0,0],[1,0],[1,1],[0,1]]);
 };
 plane([5.369,17.683],[15.727,17.683],5.684,3.237);
 for(let z of [24.989,36.258]){
  f.ctr(3.249,8.033,z,.191,1.233,3.657,0x19232b,'desk');
  plane([3.347,z+1.773],[3.347,z-1.773],7.479,1.108);
 }
 const change=()=>{state.run=!state.run;state.t=0;state.frame=-1;state.page=state.run?0:-1;return state.run?'《屋檐下的校园》开始。每 12 秒换一页。':'放映结束。';};
 const next=()=>{state.run=true;state.t=0;state.frame=-1;state.page=(state.page+1)%4;return pages[state.page];};
 Object.assign(state,{next,change});
 const button=fn=>()=>{state.manualUntil=(state.clock||0)+93;return fn();};
 for(let [u,v,h]of [[7.11,18.76,6.566],[9.456,45.552,6.015]]){
  k.action(f.p(u-.184,v),h,()=>state.run?'结束建筑漫谈':'开始建筑漫谈《屋檐下的校园》',button(change),1.738);
  k.action(f.p(u+.213,v+.031),h,'切换建筑漫谈画面',button(next),1.349);
 }
 k.updaters.push((dt,t,camera)=>{
  state.clock=t;
  if(!paint||!camera||!k.zones.forum?.visible)return;
  const eye=camera.position;
  if(eye.y<k.ground+4.65||eye.y>k.ground+12.06)return;
  const [u,v]=f.uv([eye.x,eye.z]);
  if(u<-5||u>31.3||v<9||v>54.08)return;
  state.t+=dt;
  if(state.run&&(!state.staff||t<state.manualUntil)&&state.t>=12){state.t-=12;state.page=(state.page+1)%4;state.frame=-1;}
  const x=state.run?Math.floor(state.t*(v<33?12:6)):0;
  if(x===state.frame)return;
  state.frame=x;paint(state.page,state.t);map.needsUpdate=true;
 });
}
