import {PI,TAU,rand} from '../kit.js';
import {sheet,stamp} from './fittings.js';
import {Y,ink,metal,grey} from './frame.js';

const white=0xffffff,chrome=0xd3d0cd,rim=0xc6b8a9,ocean=0x285867;
export function badges(k){
 const {T}=k;
 function surface(id,base,name,roughness,metalness){
    const m=k.mat[id]=k.mat[base].clone();m.name=name;m.roughness=roughness;m.metalness=metalness;return m
 }
 surface('essHide','seatBase','地空系会议室 · 深色软包',.508,.047);
 surface('essChrome','trim','地空系会议室 · 镀铬件',.264,.615);
 surface('essWalnut','honey','E3152 · 红橡木会议长桌',.347,.041);
 const {c,map,tile}=sheet(k,'essPrint','地空系 · 席位桌牌与教学讲义',2048,1536);
 k.mat.essPrint.alphaTest=.251;k.mat.essPrint.side=T.DoubleSide;
 const motto=[];
 for(let [i,q]of ['仰望星空','脚踏实地'].entries())motto.push(tile(i*1016+1,3,1014,249,(g,w,h)=>{
    for(let depth=9;depth>=0;depth--){
       const grade=g.createLinearGradient(0,30,0,232);
       grade.addColorStop(0,'#fff4c2');grade.addColorStop(.57,'#f5cf77');grade.addColorStop(1,'#c3913a');
       const fill=depth>0?depth>6?'#5e441e':'#b7813e':grade;
       for(let i=0;i<q.length;i++)stamp(g,q[i],117+i*247-depth,118+depth,205,fill,'center',760,229)
    }
 }));
 const keyboard=tile(4,257,696,382,(g,w,h)=>{
   g.fillStyle='#48525c';g.fillRect(0,0,w,h);
   const r=['1234567890-=','QWERTYUIOP[]','ASDFGHJKL;','ZXCVBNM,./'];
   for(let j=0;j<5;j++)for(let i=0;i<12;i++){
      let x=11+i*56.5,y=11+j*53;
      g.fillStyle='#25272b';g.fillRect(x,y,51,47);
      stamp(g,(r[j]||'')[i]||'',x+26,y+24,20,'#ebe9e5','center',610)
   }
   g.strokeStyle='#222e33';g.lineWidth=2.5;g.strokeRect(241,289,225,85)
 });
 const wifi=tile(708,266,1054,375,(g,w,h)=>{
    g.fillStyle='#263139';g.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=9)for(let x=0;x<w;x+=9){
       g.fillStyle='#3f4143';g.fillRect(x+1,y+1,6,6)
    }
 });
 const water=tile(1768,261,276,359,(g,w,h)=>{
   g.fillStyle='#ac3c36';g.fillRect(0,0,w,h);
   stamp(g,'饮用水',w/2,88,41,'#f2f0ec','center',670,249);
   stamp(g,'350 mL',w/2,134,24,'#f4e5ce','center',570,249);
   g.fillStyle='#f4f2df';g.fillRect(0,203,w,160);
   for(let j=0;j<19;j++){
      g.fillStyle='#373838';g.fillRect(66+j*8,237,1+(j*3)%5,71)
   }
 });
 const sheets=[];
 for(let i of [0,1,2]){
    sheets.push(tile(2+i*467,649,464,657,(g,w,h)=>{
       g.fillStyle=i===2?'#163348':'#f3f3ed';g.fillRect(0,0,w,h);
       g.fillStyle='#1c6072';g.fillRect(0,0,w,42);
       stamp(g,'南方科技大学    地球与空间科学系',25,21,18,'#f0efee','left',580);
       stamp(g,['季节与日照','单摆的运动','地球物理课堂手册'][i],27,106,43,i===2?'#f3e5bb':'#26546f','left',710);
       stamp(g,['白昼时长记录','两种重力下的周期比较','波、季节与引力'][i],27,162,23,i===2?'#eee8d3':'#355f61');
       if(i===2){
         const rnd=rand(381);
         g.strokeStyle='#87afa8';g.lineWidth=1.25;
         for(let y=261;y<546;y+=31){
           g.beginPath();for(let x=16;x<444;x+=2)g.lineTo(x,y+(rnd()-.5)*46*Math.exp(-Math.abs(x-173)*.013));g.stroke()
         }
         stamp(g,'EARTH    /    SPACE    /    SCIENCES',26,598,16,'#efd6a8','left',630);return
       }
       g.strokeStyle='#86a4a8';g.lineWidth=1.43;g.strokeRect(28,229,399,161);
       for(let j=1;j<4;j++){g.beginPath();g.moveTo(27,229+j*40);g.lineTo(428,229+j*40);g.stroke()}
       for(let j=1;j<7;j++){g.beginPath();g.moveTo(27+57*j,228);g.lineTo(27+57*j,390);g.stroke()}
       for(let j=0;j<2;j++){
         g.strokeStyle=j?'#bc6a47':'#275477';g.lineWidth=2.7;g.beginPath();
         for(let x=28;x<427;x++)g.lineTo(x,309+61*Math.sin((x-28)*(j?.021:.04)*(i?1:.56)));
         g.stroke()
       }
       stamp(g,'测量结果',27,451,20,'#294c5d');
       g.lineWidth=1;g.strokeStyle='#869698';
       for(let j=0;j<4;j++){g.beginPath();g.moveTo(28,482+j*36);g.lineTo(430,482+j*36);g.stroke()}
       stamp(g,'ESS   /   '+(i?'E3147':'E3152'),424,633,16,'#376a68','right',630)
    }))
 }
 const cards=['地球物理','空间科学','行星科学','讨论席','报告人','提问席'].map((q,i)=>tile(1410,649+i*139,602,134,(g,w,h)=>{
   g.fillStyle='#f4f5ee';g.fillRect(0,0,w,h);
   g.fillStyle='#287095';g.fillRect(0,0,w,37);stamp(g,'EARTH AND SPACE SCIENCES',300,20,20,'#f5f5f1','center',560);
   stamp(g,q,300,85,49,'#263a44','center',590)
 }));
 const label=tile(5,1320,458,152,(g,w,h)=>{
   g.fillStyle='#d9d4c2';g.fillRect(0,0,w,h);
   stamp(g,'座椅    /    E3152',28,40,31,'#333a3e','left',590);
   for(let j=0;j<51;j++){g.fillStyle='#45433e';g.fillRect(33+j*7.5,78,1+(j*3)%5,48)}
 });
 const eq=tile(471,1320,791,158,(g,w,h)=>{
   g.fillStyle='#25495a';g.fillRect(0,0,w,h);stamp(g,'T  =  2π√( L / g )',w/2,h*.52,72,'#f4f1e4','center',580)
 });
 const sheen=tile(1276,1320,116,153,(g,w,h)=>{
   g.fillStyle='#302f30';g.fillRect(0,0,w,h);
   for(let i=0;i<h;i+=5)for(let j=0;j<w;j+=4){
     g.fillStyle=i%2?'#5e5e5e':'#585958';g.fillRect(j,i,2,4);
     g.clearRect(j+2,i+2,2,3)
   }
 });
 return {keyboard,motto,wifi,water,sheets,cards,label,eq,sheen}
}
export function paper(k,x,y,z,a,uv){
 const ca=Math.cos(a),sa=Math.sin(a);
 const p=(u,v,h)=>[x+u*ca+v*sa,y+h,z-u*sa+v*ca];
 k.shape('inside','box',p(0,0,.002),[.209,.004,.297],0xf2eee6,a);
 k.face('essPrint',p(-.104,.148,.0046),p(.104,.148,.0046),p(.104,-.148,.0046),p(-.104,-.148,.0046),0xffffff,uv);
 k.beam('seatBase',p(.074,.047,.009),p(.081,-.072,.009),.0053,0x273842,1,7);
 k.beam('essChrome',p(.074,.047,.009),p(.074,.068,.009),.005,chrome,.21,9)
}
export function triCard(k,x,y,z,a,uv){
 const c=Math.cos(a),s=Math.sin(a),p=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 for(let side of [-1,1])k.face('essPrint',p(-side*.111,.001,side*.037),p(side*.111,.001,side*.037),p(side*.111,.076,0),p(-side*.111,.076,0),white,uv);
 k.beam('trim',p(-.113,.076,0),p(.113,.076,0),.0025,rim)
}
export function lead(k,curve,r=.0034,colour=0x26262a,n=27){
 let a=curve(0);
 for(let j=0;j<n;j++){
   let b=curve((j+1)/n);k.beam('seatBase',a,b,r,colour,1,6);a=b
 }
}
export function notebook(k,print,x,y,z,a,ctrl){
 const c=Math.cos(a),s=Math.sin(a),p=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 const silver=0x7e8284;
 k.shape('trim','cushion',p(0,.013,0),[.371,.022,.257],silver,a);
 k.face('essPrint',p(-.173,.0242,.111),p(.173,.0242,.111),p(.173,.0242,-.111),p(-.173,.0242,-.111),white,print.keyboard);
 k.shape('seatBase','cushion',p(0,.137,-.145),[.364,.014,.238],0x34383b,a,-PI*.5-.208);
 k.face(ctrl.key,p(-.169,.038,-.114),p(.169,.038,-.114),p(.169,.235,-.155),p(-.169,.235,-.155),white);
 k.beam('trim',p(-.168,.028,-.121),p(.168,.028,-.121),.007,silver,1,10);
 k.collision(...p(0,.127,-.146),.36,.217,.029,a);
 k.interact(p(0,.128,-.119),'切换投影讲义',ctrl.next,2.106)
}
function plasticBottle(k,print,x,y,z){
 const pale=0xc5d7da;
 for(let [lo,hi,r,ratio] of [[0,.02,.027,1.1815],[.02,.118,.032,1],[.118,.143,.032,.51],[.143,.159,.016,1]])
    k.beam('window',[x,y+lo,z],[x,y+hi,z],r,pale,ratio,14);
 k.beam('inside',[x,y+.152,z],[x,y+.167,z],.017,0x9f3e36,1,14);
 const uv=print.water;
 for(let j=0;j<18;j++){
    const p=(i,h)=>[x+.03275*Math.sin(i*PI/9),y+h,z+.03275*Math.cos(i*PI/9)];
    const u=i=>uv[0]+(uv[2]-uv[0])*i/18,l=uv[1],v=uv[5];
    k.face('essPrint',p(j,.04),p(j+1,.04),p(j+1,.109),p(j,.109),white,[u(j),l,u(j+1),l,u(j+1),v,u(j),v])
 }
 for(let h of [.018,.027,.111,.119])k.beam('window',[x,y+h,z],[x,y+h+.003,z],.03275,pale,1,14)
}
export function loose(k,print,x,y,z,a,book=false){
 const K=k.root,T=K.T,h=book?.022:.167,mesh=new T.Group();
 const pos=k.world(x,y+h*.5+.006,z),yaw=k.worldYaw(a);
 mesh.position.fromArray(pos);mesh.rotation.y=yaw;
 mesh.name=book?'地球物理课堂手册':'会议饮用水';
 (K.out.loose??=new T.Group()).add(mesh);
 const o={mesh,pos,yaw,name:mesh.name,label:'拿起'+mesh.name,friction:.552,bounce:.094,drag:.193};
 if(book){
   Object.assign(o,{mass:.308,radius:.133,size:[.207,h,.276]});
   K.under(mesh,()=>{
      K.box('inside',0,0,0,.202,h-.003,.272,0xfff7ee);
      for(let s of [-1,1])K.box('seatBase',0,s*(h*.5-.001),0,.207,.002,.276,0x1a4f5a);
      K.box('inside',-.1024,0,0,.0025,h,.275,0x223e41);
      K.face('essPrint',[-.103,.0113,.138],[.103,.0113,.138],[.103,.0113,-.138],[-.103,.0113,-.138],white,print.sheets[2])
   })
 }else{
   const hull=[];
   for(let [h,r] of [[-.0835,.027],[-.062,.032],[.035,.032],[.059,.016],[.0835,.017]])for(let i=0;i<14;i++)hull.push(r*Math.cos(TAU*i/14),h,r*Math.sin(TAU*i/14));
   Object.assign(o,{mass:.364,radius:.033,cylinder:[.167,.032],hull:new Float32Array(hull)});
   K.under(mesh,()=>plasticBottle(K,print,0,-.0835,0))
 }
 (K.out.toys??=[]).push(o)
}

export function swivel(k,print,x,z,angle,small,i,bank,desk,weight){
 const a=-angle,c=Math.cos(a),s=Math.sin(a),leather=0x272827,material=small?'seatBase':'essHide';
 const y=Y+.006;
 const p=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 const shape=(id,kind,u,h,v,w,H,d,col,pitch=0)=>k.shape(id,kind,p(u,h,v),[w,H,d],col,a,pitch);
 const bar=(id,a,b,r,color,t=1,n=8)=>k.beam(id,p(...a),p(...b),r,color,t,n);
 const metalKey=small?'seatBase':'essChrome',colour=small?ink:chrome;
 shape('seatBase','cube',0,.337,.026,.284,.052,.202,leather);
 bar('seatBase',[0,.12,0],[0,.341,0],.041,leather,1,12);
 bar(metalKey,[0,.074,0],[0,.137,0],.026,colour,1,12);
 bar('seatBase',[0,.084,0],[0,.129,0],.06,ink,1,12);
 for(let j=0;j<5;j++){
    const b=j*TAU/5+.12,pt=(d,h,t=0)=>[d*Math.sin(b)+t*Math.cos(b),h,d*Math.cos(b)-t*Math.sin(b)];
    bar(metalKey,pt(.042,.116),pt(.292,.076),.027,colour,.693);
    bar(metalKey,pt(.292,.081),pt(.292,.041),.015,colour);
    bar('seatBase',pt(.288,.033,-.022),pt(.288,.033,.022),.032,0x22272a,1,10);
    bar('inside',pt(.288,.033,.022),pt(.288,.033,.0235),.016,small?0x475461:0x326e77,1,7)
 }
 const back=small?.214:.237;
 shape('seatBase','cushion',0,.374,0,.473,.071,.429,leather);
 shape(material,'cushion',0,.431,-.021,.484,.114,.474,small?0x33363b:leather);
 const arm=small?0xe4e0d7:chrome;
 for(let q of [-1,1]){
    bar(metalKey,[q*.18,.36,.105],[q*.267,.446,.151],.017,arm);
    bar(metalKey,[q*.267,.446,.151],[q*.27,.632,-.114],.018,arm);
    if(small)bar(metalKey,[q*.258,.397,.114],[q*.267,.633,.091],.019,arm);
    shape(metalKey,'cushion',q*.267,.631,-.043,.071,.025,.292,arm);
    shape(material,'cushion',q*.267,.653,-.048,.069,.036,.294,small?0xe9e0c6:leather);
    bar('seatBase',[q*.151,.34,.132],[q*.149,.574,back+.014],.028,0x242628);
 }
 if(small){
    const r=(u,h)=>p(u,h,.202+.098*(h-.429)-.173*u*u);
    // Two stitched mesh panels and a pale lumbar yoke, as in art45.
    for(let s of [-1,1]){
       k.beam('seatBase',r(s*.212,.435),r(s*.229,.904),.014,0x262c30,1,8);
       k.face('essPrint',r(s*.211,.44),r(0,.44),r(0,.905),r(s*.227,.905),0xb9bdbf,print.sheen)
    }
    k.beam('seatBase',r(-.229,.904),r(.229,.904),.015,0x23292c);
    k.beam('seatBase',r(-.212,.472),r(.212,.472),.018,0x383c41);
    shape('seatBase','cushion',0,.609,.249,.367,.071,.032,0x292f33,.09)
 }else{
    shape('essHide','cushion',0,.783,.226,.49,.116,.753,leather,PI/2+.149);
    shape('essHide','cushion',0,1.104,.26,.493,.131,.132,0x2c2c2a,PI/2+.149);
    shape('essHide','cushion',0,.734,.171,.45,.069,.557,0x282a29,PI/2+.146);
    for(let u of [-.22,.22])bar('essHide',[u,.474,.119],[u,1.087,.21],.0026,0x444440,1,5);
    for(let h of [.616,.755,.899,1.033]){
       const v=.13+(h-.732)*.149;
       bar('essHide',[-.204,h,v],[.204,h,v],.0033,0x3b3a39,1,6)
    }
    const r=(u,h)=>p(u,h,.287+.15*(h-.783));
    k.face('essPrint',r(-.046,.839),r(.046,.839),r(.046,.877),r(-.046,.877),white,print.label)
 }
 k.collision(...p(0,.282,0),.524,.52,.456,a);
 k.collision(...p(0,small?.694:.798,back),.484,small?.444:.74,small?.067:.132,a);
 k.seat(x,y+.482,z,angle,(small?'E3147':'E3152')+(desk?' 会议席':' 旁听席')+' '+(i+1));
 const seat=k.out.seating.at(-1),floorY=k.elevation+y;
 seat.posture={floorY};seat.rowBank=bank;seat.rowIndex=i;
 if(desk){
    const ht=small?.742:.744,edge=small?.346:.339;
    Object.assign(seat.posture,{kneeY:k.elevation+Y+(small?.695:.681),deskY:k.elevation+Y+ht,deskEdge:edge});
    seat.desktop={top:ht-.488,reach:edge+.162};
 }
 seat.essWeight=weight;
 k.floor('shadow',x-.452,z-.451,x+.452,z+.451,Y+.010,0x1c1715,.904,.902,0,0)
}
export function microphone(k,root,x,z,a,index,ctrl,all){
 const y=Y+.744;
 const c=Math.cos(a),s=Math.sin(a);
 const p=(u,h,v)=>[x+c*u+s*v,y+h,z-s*u+c*v];
 k.shape('seatBase','cushion',p(0,.017,0),[.174,.033,.117],0x1d2021,a);
 k.shape('essHide','cushion',p(0,.036,-.008),[.15,.021,.092],0x222526,a);
 k.shape('trim','box',p(0,.046,.018),[.107,.007,.036],0x777673,a);
 k.shape('seatBase','box',p(0,.05,.022),[.057,.007,.021],0x282825,a);
 k.collision(...p(0,.029,0),.165,.052,.114,a);
 const path=t=>p(0,.041+.161*Math.sin(t*1.58),-.014+.338*t*t);
 lead(k,path,.0056,0x222628,11);
 k.beam('seatBase',p(0,.198,.295),p(0,.202,.348),.0165,0x1e2225,1,11);
 k.beam('seatBase',p(0,.201,.343),p(0,.203,.357),.016,0x242628,.44,11);
 k.beam('seatBase',p(0,.038,-.014),p(0,.079,-.014),.011,0x2b2c30);
 lead(k,t=>p(-t*.177,.006+.017*Math.exp(-t*10),-.042-.185*Math.sin(t*PI*.61)),.0033,0x25272a,12);
 k.beam('trim',p(-.177,0,-.216),p(-.177,.005,-.216),.014,0x615958,1,9);
 const K=k.root,g=new K.T.Group();root.add(g);g.visible=false;g.name='E3152 '+index+' 号话筒';
 K.under(g,()=>{
   k.beam('beacon',p(0,.198,.283),p(0,.199,.292),.011,0xe94e39,1,10);
   k.shape('beacon','box',p(0,.054,.022),[.029,.003,.01],0xe06e52,a)
 });
 all.push(g);
 k.interact(p(0,.202,.315),()=>ctrl.e.microphone===index?'关闭 '+index+' 号话筒':'打开 '+index+' 号话筒',()=>{
   const n=ctrl.e.microphone===index?0:index;
   ctrl.e.microphone=n;all.forEach((g,i)=>g.visible=n===i+1);
   ctrl.press('microphone');
   return n?'E3152 · '+n+' 号话筒指示灯亮起':'E3152 · 话筒已静音'
 },2.168)
}

