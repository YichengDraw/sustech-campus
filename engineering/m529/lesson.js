import {TAU,PI} from '../../science/kit.js';
import {CN} from '../../science/materials.js';
import {Y,screen,room,podium,palette as c} from './room.js';
import {machine} from '../furnishings.js';

const rad=PI/180,targets=[[45,60],[105,-90],[15,120],[150,-135]];
export function endpoint(a,b){
 return [43*Math.cos(a*rad)+31*Math.cos((a+b)*rad),43*Math.sin(a*rad)+31*Math.sin((a+b)*rad)]
}
function graphic(p,e){
 const text=(s,x,y,n,col='#f5f8fd',w=500)=>{
   p.fillStyle=col;p.font=w+' '+n+'px '+CN;p.fillText(s,x,y)
 };
 const line=(x,y,u,v,f,t)=>{
   p.strokeStyle=f;p.lineWidth=t;
   p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke()
 };
 const circle=(x,y,r,f,wide=0)=>{
   p.beginPath();p.arc(x,y,r,0,TAU);if(wide){p.strokeStyle=f;p.lineWidth=wide;p.stroke()}
   else{p.fillStyle=f;p.fill()}
 };
 const bg=p.createLinearGradient(0,0,1376,795);
 bg.addColorStop(0,'#0351a9');bg.addColorStop(.48,'#035fc5');bg.addColorStop(1,'#0a327c');
 p.fillStyle=bg;p.fillRect(0,0,1376,795);
 for(let i=0;i<18;i++)line(950+i*17,0,1490+i*19,795,'#4c9ada30',1.12);
 p.lineCap='round';
 text('南方科技大学    机械与能源工程系',63,66,26,'#d8f2ff',600);
 text('529     /     机械原理',1086,66,25);
 line(67,95,1308,95,'#8bd7ff87',1.4);
 const a=e.a,b=e.b,xy=endpoint(a,b),goal=endpoint(...targets[e.target]);
 e.error=Math.hypot(xy[0]-goal[0],xy[1]-goal[1]);e.tip=xy;
 const solved=e.error<.5;
 if(e.page===0){
   text('机械臂怎样够到目标？',70,299,71,'#f6faff',700);
   text('两个转动关节，决定手爪的位置。',74,392,35,'#cbebff');
   text('平面运动与可达范围',74,572,33,'#fff5ce');
   text('机械与能源工程系  /  教学演示',74,631,25,'#c8e8ff');
   for(let i=0;i<15;i++)circle(1064,427,125+i*10.4,'#d2e9f72b',1.45);
   const arm=[[898,558],[1037,276],[1229,434]];
   for(let j=0;j<2;j++){
      const [x,y]=arm[j],[u,v]=arm[j+1];
      line(x,y,u,v,'#112f79',53);line(x,y,u,v,j?'#e5bb72':'#e0f2ff',41);
      circle(x,y,43,'#badaf8');circle(x,y,29,'#2364b6');circle(x,y,15,'#b2d7ff')
   }
   circle(...arm[2],27,'#fff5c6');circle(...arm[2],13,'#235691');
 }else{
   const x=923,y=438,r=4.017;
   const plot=([u,v])=>[x+u*r,y-v*r];
   const mark=plot(goal),hand=plot(xy),joint=plot([43*Math.cos(rad*a),43*Math.sin(rad*a)]);
   for(let i=-7;i<=7;i++){
      line(x+i*10*r,y-70*r,x+i*10*r,y+70*r,'#d9f2ff21',1);
      line(x-70*r,y+i*10*r,x+70*r,y+i*10*r,'#d9f2ff21',1)
   }
   line(x-333,y,x+336,y,'#94d6f568',2);line(x,y-314,x,y+312,'#94d6f568',2);
   text('x',x+337,y+8,20);text('y',x-19,y-300,20);
   circle(x,y,74*r,'#a6deff95',2.3);circle(x,y,12*r,'#a6deff83',2.3);
   if(e.page===2)for(const q of e.path)circle(...plot(q),2.5,'#f9d290');
   circle(...mark,22,'#ffd872',4);circle(...mark,13,'#ffcd40',1.7);
   const points=[[x,y],joint,hand];
   for(let i=0;i<2;i++){
      line(...points[i],...points[i+1],'#0e3563',25);
      line(...points[i],...points[i+1],i?'#f3cb7f':'#c2ebff',16);
      circle(...points[i],18,'#ecf6ff');circle(...points[i],10,'#075aab')
   }
   circle(...hand,12,solved?'#6cf2c3':'#f0f9ff');
   text(e.page===1?'关节和末端位置':'找到目标点',62,209,53,'#f5faff',700);
   text('第一段长 43 厘米，第二段长 31 厘米',64,271,25,'#c8eaff');
   const fmt=i=>Math.abs(i)<.05?'0.0':i.toFixed(1);
   text('关节一',66,362,24);text(fmt(a)+'°',208,361,32,'#fff5dc',600);
   text('关节二',66,424,24);text(fmt(b)+'°',208,423,32,'#fff5dc',600);
   text('末端坐标    ('+fmt(xy[0])+', '+fmt(xy[1])+') 厘米',65,513,27);
   text(solved?'到达目标':'还差  '+fmt(e.error)+'  厘米',65,594,37,solved?'#8bf4ca':'#ffe6a1',700);
   text('操作屏幕右侧的控制器，每次转动 15°。',65,704,23,'#d1ecff')
 }
 if(e.active!==null){
   p.fillStyle='#093161';p.beginPath();p.roundRect(1125,699,194,61,13);p.fill();
   circle(1155,729,8,'#ff9184');text('话筒 '+e.active+' 已开',1179,737,19)
 }
}
function panel(k,actions){
 const {T}=k,canvas=document.createElement('canvas');canvas.width=1376;canvas.height=795;
 const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
 k.mat.meeScreen=new T.MeshBasicMaterial({name:'529 · 机械臂教学屏',map:texture,toneMapped:false});
 const old=k.materials.dispose;
 k.materials.dispose=()=>{old();texture.dispose()};
 const s=k.out.meeState={page:0,a:15,b:30,A:15,B:30,error:0,tip:[],target:0,path:[],active:null};
 const refresh=()=>{graphic(ctx,s);texture.needsUpdate=true};
 refresh();
 let wait=0;
 const next=command=>{
    if(typeof command!=='string'){
       s.page=(s.page+1)%3;refresh();
       return ['机械臂怎样够到目标？','关节和末端位置','找到目标点'][s.page]
    }
    s.page=2;
    if(command==='target')s.target=(s.target+1)%targets.length;
    else if(command==='reset'){s.A=15;s.B=30;s.target=0;s.path=[]}
    else{
       const key=command[0],angle=s[key]+(command.endsWith('+')?15:-15);
       if(angle<(key==='A'?-60:-150)||angle>(key==='A'?165:150))return '这个方向已到关节限位';
       s[key]=angle;
    }
    refresh();return '关节一 '+s.A+'°   关节二 '+s.B+'°'
 };
 const animate=(x,q,d)=>x+Math.sign(q-x)*Math.min(Math.abs(q-x),d*81);
 actions.push(dt=>{
    if(s.a===s.A&&s.b===s.B)return;
    s.a=animate(s.a,s.A,dt);s.b=animate(s.b,s.B,dt);
    wait+=dt;
    if(wait>=.041||s.a===s.A&&s.b===s.B){
       wait=0;
       s.path.push(endpoint(s.a,s.b));if(s.path.length>104)s.path.shift();
       refresh()
    }
 });
 const {x,y,z,w,h}=screen;
 k.box('inside',x,y,z-.037,w,h,.068,0x141619);
 k.face('meeScreen',[x-w/2+.032,y-h/2+.032,z],[x+w/2-.032,y-h/2+.032,z],
    [x+w/2-.032,y+h/2-.032,z],[x-w/2+.032,y+h/2-.032,z],0xffffff);
 k.box('trim',x,y-h*.5-.004,z-.013,w,.014,.022,0x34343b);
 return {state:s,next,refresh,id:'meeScreen'}
}
function controls(k,remote,atlas){
 const x=3.30,z=.122;
 k.box('trim',x,Y+1.337,.066,.408,.607,.096,0x9b9e9b);
 k.box('inside',x,Y+1.337,.112,.388,.581,.016,0x152538);
 const order=[['A-','A+'],['B-','B+'],['target'],['reset']];
 const names=[['关节一减 15°','关节一加 15°'],['关节二减 15°','关节二加 15°'],['切换目标点'],['机械臂回到起点']];
 for(let j=0;j<4;j++){
    const h=Y+1.544-j*.139;
    k.face('meePrint',[x-.176,h-.05,z],[x+.176,h-.05,z],[x+.176,h+.05,z],[x-.176,h+.05,z],0xffffff,atlas.dial(j));
    for(let i=0;i<order[j].length;i++){
       const u=x+(j<2?(i?1:-1)*.131:0);
       k.interact([u,h,z+.009],names[j][i],()=>remote.action(order[j][i]),1.836)
    }
 }
}
function lectern(k,control,atlas){
 const {x,z,w,h}=podium;
 const wood=0x52282a,detail=0x3a2224;
 k.box('meeTable',x,Y+.049,z,.779,.098,.53,detail);
 k.box('panel',x,Y+.529,z,.703,.914,.451,wood);
 k.box('meeTable',x,Y+.986,z,.798,.064,.524,detail);
 k.box('meeTable',x,Y+1.063,z,w-.042,.145,.594,wood);
 k.box('meeTable',x,Y+h-.037,z,w,.073,.632,0x64362c);
 for(const sign of [-1,1]){
    k.shape('panel','box',[x+sign*(w*.5-.021),Y+h+.001,z],[.044,.109,.624],wood,0,-.112);
    k.box('meeTable',x+sign*.349,Y+.528,z,.041,.883,.458,detail)
 }
 k.collision(x,Y+.519,z,.747,1.038,.469);
 k.collision(x,Y+1.098,z,w,.217,.632);
 const u=x-.067,v=z-.04;
 machine(k,u,Y+h,v,PI);
 const screen=(dx,d)=>[u-dx,Y+h+.126+d*.96639,v+.1238+d*.25708];
 k.face(control.id,screen(-.152,-.1),screen(.152,-.1),screen(.152,.1),screen(-.152,.1),0xffffff);
 k.face('meePrint',[u+.149,Y+h+.0257,v-.066],[u-.149,Y+h+.0257,v-.066],[u-.149,Y+h+.0257,v+.067],[u+.149,Y+h+.0257,v+.067],0xffffff,atlas.keys);
 k.box('inside',x+.254,Y+h+.017,z+.009,.229,.033,.267,0xedeae6);
 k.interact([u,Y+h+.152,v+.071],'切换 529 机械臂演示',control.next,2.232);
 return k.out.interact.at(-1)
}
export function lecture(k,atlas,actions){
 const control=panel(k,actions),remote=lectern(k,control,atlas);
 controls(k,remote,atlas);return control
}
