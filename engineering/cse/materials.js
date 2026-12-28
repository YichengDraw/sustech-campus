import {rand,TAU} from '../../science/kit.js';
import {CN} from '../../science/materials.js';
import {labels} from './paths.js';

function paper(w,h){
 const element=document.createElement('canvas');
 element.width=w;element.height=h;
 return element.getContext('2d')
}
export function surfaces(k){
 const {T,mat}=k,generated=[],rng=rand(3884373);
 function create(id,title,source,props){
    const a=mat[source],m=mat[id]=a.clone();m.name='443B · '+title;
    m.onBeforeCompile=a.onBeforeCompile;m.customProgramCacheKey=()=>id;
    Object.assign(m,props);return m
 }
 function map(p,tile=true,grey=false){
    const t=new T.CanvasTexture(p.canvas);
    t.anisotropy=8;
    if(!grey)t.colorSpace=T.SRGBColorSpace;
    if(tile)t.wrapS=t.wrapT=T.RepeatWrapping;
    generated.push(t);return t
 }
 function weave(w,h,formula){
    const p=paper(w,h),im=p.createImageData(w,h),data=im.data;
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++){
       const a=formula(x,y);
       data[i++]=a;data[i++]=a;data[i++]=a;data[i++]=255
    }
    p.putImageData(im,0,0);return p
 }
 const band=Array.from({length:512},()=>rng()*5-2.5);
 const wood=weave(512,512,(x,y)=>{
    const u=x/512,v=y/512;
    const grain=(u+.0053*Math.sin(v*TAU+.2*Math.cos(TAU*u))+.0027*Math.sin(v*3*TAU+u*TAU))*TAU;
    return 239+1.14*band[x]+4*Math.sin(grain*43)+6*Math.sin(grain*9)+4.21*Math.cos(grain*4)+12*(rng()-.5)
 });
 const timber=create('cseOak','枫木长桌','auburn',{map:map(wood),roughness:.318,metalness:.021});
 timber.userData.units=[.731,1.355];
 const carpet=weave(512,512,(x,y)=>{
    const a=x>>8,b=y>>8,u=x%256,v=y%256;
    const along=(a+b)%2?u:v;
    const across=(a+b)%2?v:u;
    const fiber=9*Math.sin(TAU*across/4)+7.5*Math.sin(TAU*across/13)+13.5*Math.sin(TAU*across/31)+7*Math.sin(TAU*along/5);
    return 217+a*5+b*3+fiber*.633+44*(rng()-.5)-(u<1||v<1?27:0)
 });
 const tile=create('cseCarpet','方块地毯','carpet',{map:map(carpet),roughness:.934,metalness:0,bumpMap:map(carpet,true,true),bumpScale:.009});
 tile.userData.units=[1.023,1.023];
 const hide=weave(256,256,(x,y)=>{
    const curl=1.6*Math.sin(y*.097)+1.2*Math.sin(x*.109);
    return 229+24*(rng()-.5)+6*Math.sin((x+curl)*2.39)+4*Math.cos((y-curl)*3.14)
 });
 create('cseLeather','压纹软包','seatBase',{map:map(hide),roughness:.423,metalness:.026,bumpMap:map(hide,true,true),bumpScale:.0045});
 create('cseMetal','抛光钢管','trim',{roughness:.129,metalness:.883,envMapIntensity:.82});
 create('cseBlind','卷帘透光纱','meeCloth',{opacity:.925,transparent:true,side:T.DoubleSide,depthWrite:false,roughness:.944,metalness:0});
 mat.cseBlind.userData.order=6;
 const p=paper(2048,1536);
 const rect=(x,y,w,h,t,r=0)=>{p.fillStyle=t;p.beginPath();p.roundRect(x,y,w,h,r);p.fill()};
 const text=(s,x,y,h,t='#153340',b=500,end=1200,font=CN)=>{p.fillStyle=t;p.font=b+' '+h+'px '+font;p.fillText(s,x,y,end)};
 const line=(x,y,u,v,t,w)=>{p.strokeStyle=t;p.lineWidth=w;p.beginPath();p.moveTo(x,y);p.lineTo(u,v);p.stroke()};
 const disk=(x,y,r,t)=>{p.fillStyle=t;p.beginPath();p.arc(x,y,r,0,TAU);p.fill()};
 const uv=(x,y,w,h)=>[x/2048,1-(y+h)/1536,(x+w)/2048,1-(y+h)/1536,(x+w)/2048,1-y/1536,x/2048,1-y/1536];
 // Identical wall clocks at the measured offsets, with individually animated hands.
 const cx=243,cy=243;
 disk(cx,cy,232,'#edede9');disk(cx,cy,227,'#d6d8d3');disk(cx,cy,224,'#faf9f6');
 for(let i=0;i<60;i++){
    const a=i*TAU/60,u=Math.sin(a),v=-Math.cos(a),l=i%5?198:187;
    line(cx+u*l,cy+v*l,cx+u*214,cy+v*214,'#474643',i%5?2:5)
 }
 p.textAlign='center';
 for(let j=1;j<=12;j++)text(''+j,cx+155*Math.sin(j*TAU/12),cy-155*Math.cos(j*TAU/12)+18,57,'#303332',400,81,'Arial');
 text('QUARTZ',cx,cy+83,14,'#777772',600);
 p.textAlign='left';
 // The teaching whiteboard and handout use a campus route exercise.
 rect(496,4,1040,701,'#f9f9f4');
 p.save();p.translate(536,87);p.rotate(-.016);
 text('走到对岸还要多远？',0,0,45,'#2b3c45',600);
 line(0,17,413,18,'#4587a9',3);
 text('1   设起点距离为 0，其他点为 ∞',0,96,34);
 text('2   找出距离最短的未访问节点 u',0,167,34);
 text('3   对每个相邻节点 v 更新距离',0,238,34);
 text('d[v] = min( d[v],  d[u] + w )',28,319,34,'#184974',600,536,'monospace');
 text('确定终点距离后，沿前驱回溯。',0,487,33,'#204d52');
 const uvw=[[697,115],[872,115],[872,404],[697,404]],ink='#235a81';
 for(const [[x,y],[u,v],w] of [[uvw[0],uvw[1],19],[uvw[1],uvw[2],65],[uvw[2],uvw[3],21],[uvw[3],uvw[0],55]]){
    line(x,y,u,v,ink,4);
    const i=(x+u)/2,j=(y+v)/2;
    rect(i-29,j-23,57,41,'#f9f9f4');text(''+w,i-20,j+10,33,'#bd5545',600)
 }
 for(const [j,[x,y]] of uvw.entries()){disk(x,y,31,ink);disk(x,y,27,'#f4f7f1');text('ABED'[j],x-11,y+10,31,ink,600)}
 p.restore();
 rect(1550,4,483,688,'#f3f2ee');
 rect(1550,4,483,164,'#15435b');
 text('计算机科学与工程系',1583,61,28,'#f5f6f3',600);
 text('走过三座桥',1582,129,44,'#f5f9fa',700);
 text('带权图与最短路径',1583,218,27,'#2e515c',500);
 text('01    定义点和边',1584,283,23,'#19635a',600);
 text('02    给每段步道标上长度',1584,328,23,'#19635a',600);
 text('03    哪条路最短？',1584,373,23,'#19635a',600);
 for(const [d,i] of labels.entries()){
    const u=1591+d%3*142,v=485+Math.floor(d/3)*61;
    text(String.fromCharCode(65+d)+'  '+i,u,v,18,'#273f52',500,141)
 }
 text('SUSTech     /     CSE    443B',1584,665,19,'#496173',600);
 rect(8,500,453,649,'#fafaf6');
 text('课堂练习       路径的代价',33,550,28,'#202832',600);
 line(32,579,434,579,'#2e565b',2);
 text('从 A 出发，先到达 B，还是 D？',32,625,22);
 text('再选择一个中间点，写下剩余距离。',32,670,20);
 text('节点        距离         前驱          备注',32,732,21,'#2d7571');
 for(let i=0;i<8;i++){
    const v=747+i*43;
    line(31,v,431,v,'#b6c5c6',1.1);
    text(String.fromCharCode(65+i),47,v+32,19)
 }
 rect(4,1167,486,355,'#174157');
 for(const [i,name] of ['切换起终点','模拟封桥','下一步','自动演示','回到起点','翻页'].entries()){
    const x=17+236*(i%2),y=1180+114*Math.floor(i/2);
    rect(x,y,223,100,i===3?'#12837a':'#295970',9);
    p.textAlign='center';text(name,x+111,y+61,32,'#ffffff',600,212)
 }
 p.textAlign='left';
 rect(505,723,478,189,'#365f9c');
 text('南科大',529,814,59,'#ffffff',700);text('饮用水',783,816,27,'#ffffff',500);
 text('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',525,873,16,'#ebf2f9',500);
 rect(996,731,526,269,'#11161c');
 for(let i=0;i<12;i++)for(let j=0;j<5;j++){
   if(j===4&&i>2&&i<9)continue;
   const x=1001+43*i,y=736+51*j;
   rect(x,y,j===4&&i===2?299:37,42,'#2e3439',4);
   if(j<4)text(['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./'][j][i]||'',x+10,y+28,15,'#eeeeed')
 }
 for(let i=0;i<8;i++){
   const x=496+(i%2)*502,y=1014+Math.floor(i/2)*110;
   rect(x,y,486,98,'#fbfaf7');
   rect(x+7,y+7,6,85,'#1b6662');
   text(['第一组','第二组','第三组','第四组','第五组','第六组','第七组','第八组'][i],x+122,y+68,51,'#202a34',600)
 }
 rect(1552,712,477,316,'#eff3f4');
 rect(1552,712,477,62,'#18526d');text('三座桥的最短路',1573,754,28,'#ffffff',600);
 for(let i=0;i<5;i++)text(['function shortest(graph, A) {','   let dist = [0, ...other];','   let marked = new Set();','   while (marked.size < n) {','      let u = nearest(dist);'][i],1573,829+i*40,21,i===1?'#2f6a73':'#262f33',500,441,'monospace');
 for(let i=0;i<3;i++){
    const y=1048+i*127;
    rect(1551,y,482,111,'#f4f5ef');
    text(['卷帘 · 左','卷帘 · 中','卷帘 · 右'][i],1576,y+69,35,'#25373d',600);
    text('升  /  降',1836,y+68,30,'#256875',500)
 }
 create('csePrint','时钟、演算与桌牌','inside',{map:map(p,false),alphaTest:.261,side:T.DoubleSide,roughness:.56,metalness:.012});
 const old=k.materials.dispose;k.materials.dispose=()=>{old();for(const t of generated)t.dispose()};
 return {time:uv(12,12,462,462),board:uv(498,6,1036,698),cover:uv(1552,6,479,684),water:uv(506,724,476,187),
   buttons:uv(5,1168,484,352),name:i=>uv(497+(i%2)*502,1015+Math.floor(i/2)*110,484,96),
   note:uv(10,502,449,645),keys:uv(997,732,524,267),laptop:uv(1554,714,473,312),shade:i=>uv(1553,1050+i*127,478,108)}
}

