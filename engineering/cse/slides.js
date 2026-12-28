import {CN} from '../../science/materials.js';
import {points,edges,labels} from './paths.js';
import {crossings,crossingNames,examples,letter,journey,describe} from './pathsSolver.js';
import {Y,screen} from './room.js';
import {TAU} from '../../science/kit.js';

const navy='#18384e',teal='#086d71',wet='#749aa7',soft='#eef4f4',ink='#283d46',orange='#c35a2a',white='#ffffff',ash='#517484';
function slide(p,s){
 const {trip,step}=s,{snapshots,a,b,closure}=trip;
 const {distance,via,fixed,path,q,changes}=snapshots[step];
 const locked=path.length>0;
 const rect=(x,y,w,h,c,r=0)=>{p.fillStyle=c;p.beginPath();p.roundRect(x,y,w,h,r);p.fill()};
 const text=(str,x,y,size,c=ink,weight='500',limit=1320,align='left')=>{
    p.textAlign=align;p.font=weight+' '+size+'px '+CN;p.fillStyle=c;p.fillText(str,x,y,limit)
 };
 const stroke=(pts,c,w,dash=[])=>{
    p.beginPath();p.lineWidth=w;p.strokeStyle=c;p.lineJoin='round';p.lineCap='round';p.setLineDash(dash);
    pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.stroke();p.setLineDash([])
 };
 const circle=(x,y,r,c)=>{p.fillStyle=c;p.beginPath();p.arc(x,y,r,0,TAU);p.fill()};
 const inside=(i,j)=>path.some((val,d)=>d>0&&(val===i&&path[d-1]===j||val===j&&path[d-1]===i));
 const locate=([x,z])=>[135+(x+273)*6.634,273+(z-145.5)*5.294];
 rect(0,0,1440,1080,'#f8faf9');
 rect(0,0,1440,95,navy);
 text('南方科技大学     计算机科学与工程系',57,61,33,white,'600');
 text('算法设计     /     443B',1386,61,28,'#b4dcdf','500',428,'right');
 text('三座桥之间，哪条路最短？',51,184,61,navy,'700');
 text('课堂演示     /     '+crossingNames[closure],1384,171,27,closure?orange:teal,'600',421,'right');
 rect(52,223,716,695,soft,8);
 // Coordinates are scaled from actual campus road centre lines. No live traffic data.
 const stream=[[329,226],[346,295],[335,336],[307,389],[279,444],[230,514],[199,581],[215,662],[201,721],[200,832],[186,916]];
 stroke(stream,'#cee4ea',51);
 stroke(stream,'#bad9e4',2);
 text('北',697,300,23,ash,'600',100,'center');
 stroke([[697,345],[697,312],[686,329],[697,312],[708,329]],ash,3.5);
 for(let i=0;i<edges.length;i++){
   const [u,v,,poly]=edges[i],inactive=i===crossings[closure],hot=changes.some(d=>d.edge===i);
   const pts=poly.map(locate),solution=inside(u,v);
   const color=inactive?'#b44d3a':solution?teal:hot?orange:via[u]===v||via[v]===u?'#418189':'#9fb4be';
   stroke(pts,white,solution?23:13);
   stroke(pts,color,solution?14:hot?9:6,inactive?[9,9]:[])
 }
 for(let i=0;i<edges.length;i++){
   const [u,v,w]=edges[i],inactive=i===crossings[closure];
   const [a,c]=locate(points[u]),[b,d]=locate(points[v]);
   const x=(a+b)/2,y=(c+d)/2;
   const delta=[0,0,0,0,0,0,0,3,-7,0,0,0][i];
   rect(x-25+delta,y-16,50,32,white,6);
   text(inactive?'×':String(w),x+delta,y+9,24,inactive?orange:ink,'600',44,'center')
 }
 for(let i=0;i<points.length;i++){
   const [x,y]=locate(points[i]);
   const selected=a===i||b===i;
   const color=locked&&path.includes(i)?teal:i===q?orange:fixed[i]?teal:selected?navy:white;
   circle(x,y,31,white);circle(x,y,27,selected?navy:fixed[i]?teal:wet);circle(x,y,23,color);
   text(letter(i),x,y+10,30,color===white?ink:white,'700',44,'center');
   if(selected){
      const l=i%3===0?12:i%3===2?-14:0;
      const h=y>805?y+52:y-42;
      rect(x-48+l,h-21,96,32,navy,5);
      text(i===a?'起点':'终点',x+l,h+3,22,white,'600',85,'center')
   }
 }
 for(let j=0;j<3;j++){
   const [x,y]=locate(points[1+j*3]);
   text(['博观桥','博学桥','博雅桥'][j],x-119,y+(j===0?47:j===1?18:5),20,closure===j+1?orange:'#385f78','700',81,'center')
 }
 text(describe(trip),817,270,37,navy,'700',558);
 text('节点',828,338,25,ash,'600');text('距离（米）',1007,338,25,ash,'600');
 text('前驱',1206,338,25,ash,'600');text('状态',1302,338,25,ash,'600');
 stroke([[818,357],[1381,357]],'#91afb4',2);
 for(let i=0;i<points.length;i++){
    const y=396+54*i,change=changes.find(j=>j.v===i);
    const row=q===i||change?'#fbecd9':locked&&path.includes(i)?'#d4eee8':i%2?'#eaf2f1':'#f8faf9';
    rect(817,y-33,565,51,row);
    const d=distance[i];
    text(letter(i)+'   '+labels[i],828,y+1,24,navy,'500',163);
    text(Number.isFinite(d)?String(d):'∞',1058,y+1,27,change?orange:ink,'600',111,'center');
    text(via[i]<0?'—':letter(via[i]),1230,y+1,25,ink,'500',65,'center');
    text(fixed[i]?'确定':Number.isFinite(d)?'暂定':'未知',1327,y+1,23,fixed[i]?teal:ash,'500',74,'center')
 }
 const note=locked?path.map(letter).join('  →  ')+'     '+trip.result+' 米':!step?'从 '+letter(a)+' 出发，把起点的距离设为 0。':
   changes.length?'由 '+letter(q)+' 到 '+letter(changes[0].v)+'，更新距离为 '+distance[q]+' + '+changes[0].w+' = '+changes[0].d+' 米。':
   '确定 '+letter(q)+' 的距离，其他节点保持原值。';
 rect(817,866,565,53,locked?teal:navy,4);
 text(note,839,902,25,white,'600',524);
 text('边长取自校园步道，按米取整。图中只选取了部分路段。',52,983,25,ash,'500',852);
 text('第 '+step+' 步     /     共 '+(snapshots.length-1)+' 步',1379,983,26,navy,'600',449,'right');
 rect(52,1019,1328,9,'#cadbdc',4);if(step)rect(52,1019,1328*step/(snapshots.length-1),9,teal,4);
}
export function teachingScreen(k,actions){
 const p=document.createElement('canvas');p.width=1440;p.height=1080;
 const ctx=p.getContext('2d'),T=k.T,texture=new T.CanvasTexture(p);
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
 const key='cseScreen';
 const m=k.mat[key]=new T.MeshBasicMaterial({name:'443B · 课堂投影',map:texture,toneMapped:false,color:0xf1f3fb});
 const old=k.materials.dispose;
 k.materials.dispose=()=>{old();texture.dispose()};
 const state=k.out.cseDemo={trip:journey(0,0),step:0,play:false,t:0};
 const refresh=()=>{slide(ctx,state);texture.needsUpdate=true};
 function next(command){
    let {trip,step,play}=state;
    const final=trip.snapshots.length-1;
    if(command==='play'){
       if(step===final)state.step=0;
       state.play=!play;state.t=0;
       refresh();return state.play?'开始逐步演示':'暂停演示'
    }
    if(command!==undefined&&command!=='auto')state.play=false;
    if(command==='pair'||command==='bridge'||command==='reset'){
       const ex=command==='pair'?(trip.example+1)%examples.length:command==='bridge'?trip.example:0;
       const cl=command==='bridge'?(trip.closure+1)%crossings.length:command==='pair'?trip.closure:0;
       state.trip=journey(ex,cl);state.step=0;state.t=0;refresh();
       return describe(state.trip)+' · '+crossingNames[cl]
    }
    if(step>=final){
       state.step=0;state.t=0;
       if(command!=='step')state.trip=journey((trip.example+1)%examples.length,trip.closure)
    }else state.step=step+1;
    if(state.step===final)state.play=false;
    refresh();
    const snap=state.trip.snapshots[state.step];
    return snap.path.length?snap.path.map(letter).join(' → ')+' · '+state.trip.result+' 米':state.step?'确定 '+letter(snap.q)+' 的最短距离':describe(state.trip)
 }
 actions.push(dt=>{
    if(!state.play)return;
    state.t+=dt;
    if(state.t>1.098){state.t-=1.098;next('auto')}
 });
 refresh();
 const {x,y,z,w,h}=screen;
 k.box('inside',x,y,z-.021,w,h,.04,0x171b20);
 k.face(key,[x-w/2+.029,y-h/2+.034,z],[x+w/2-.029,y-h/2+.034,z],[x+w/2-.029,y+h/2-.032,z],[x-w/2+.029,y+h/2-.032,z],0xffffff);
 k.box('trim',x,y+h/2+.04,z-.023,w+.15,.083,.101,0xdddcd3);
 k.box('inside',x,y+h/2+.006,z+.014,w+.091,.023,.034,0x1a1b1e);
 k.beam('seatBase',[x-w/2-.024,y-h/2,z+.004],[x+w/2+.024,y-h/2,z+.004],.018,0x1c1d1e,1,18);
 k.collision(x,y,z-.06,w,h,.127);
 return {state,next,refresh,id:key}
}

