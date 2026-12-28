// Visitor signs and a switchable noticeboard. The diagram and wording are authored
// for the interactive scene. They contain no copied notices or personal information.
import {A,B,C,D,G,tiers,oriented} from './frame.js';
const cn='"Noto Sans CJK SC","PingFang SC",sans-serif',ivory='#f9f5e9';
function lettering(c,text,x,y,pt,col=ivory,weight=600,align='left',max=2000){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
 c.font=weight+' '+pt+'px '+cn;c.fillText(text,x,y,max)
}
function mapPlane(K,id,w,h){
 const T=K.T,cv=document.createElement('canvas');cv.width=w;cv.height=h;
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;
 K.mat[id]=new T.MeshBasicMaterial({name:'科研组团导视 · '+id,toneMapped:false,map:tex});
 K.dynamic.push(tex);return [cv.getContext('2d'),tex]
}
function uv(x,y,w,h){
 let l=(x+.5)/1536,r=(x+w-.5)/1536,t=1-(y+.5)/1024,b=1-(y+h-.5)/1024;
 return [l,b,r,b,r,t,l,t]
}
function campusMap(c,x,y,w,h,back=false){
 c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
 let far=back?'#164e57':'#b0382d',near=back?'#1f6b70':'#8b241e';
 let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,far);g.addColorStop(1,near);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='#ffbb73';c.fillRect(41,48,7,55);
 lettering(c,'南方科技大学',66,60,35,ivory,700);
 lettering(c,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',65,95,11,ivory,500,'left',320);
 lettering(c,back?'一教与科研楼':'创新广场',39,213,52,ivory,640);
 lettering(c,back?'LECTURE HALL 1  &  RESEARCH BUILDINGS':'INNOVATION PLAZA',42,267,15,'#ffd696',620);
 lettering(c,'校园导览   /   CAMPUS MAP',42,h-49,17,ivory,570);
 let points=[[0,'第一科研楼','Research Building 1'],[1,'第二科研楼','Research Building 2'],[2,'生物楼','Biology Building'],[3,'台州楼','Taizhou Hall']];
 for(let [i,title,en] of points){
   let t=49+i*81;
   if(i<3){c.fillStyle='#edc796';c.fillRect(444,t+17,3,90)}
   c.fillStyle=ivory;c.beginPath();c.arc(445,t+18,12,0,Math.PI*2);c.fill();
   if(i===0){c.fillStyle='#f1ae52';c.beginPath();c.arc(445,t+18,8,0,Math.PI*2);c.fill()}
   lettering(c,title,474,t+13,26,ivory,680);lettering(c,en,475,t+43,15,'#e9d3bc',440)
 }
 c.strokeStyle='#f5dcaa99';c.lineWidth=2;
 for(let j=0;j<11;j++){
    c.beginPath();c.moveTo(305+j*12,432);c.bezierCurveTo(388+j*7,335,331+j*9,87,528+j*9,-37);c.stroke()
 }
 c.restore()
}
export function directory(K,f){
 const [c,tex]=mapPlane(K,'westSigns',1536,1024);
 campusMap(c,0,0,762,396);campusMap(c,768,0,762,396,true);
 for(let s of [1,-1]){
   const l=s>0?.162:f.L-.162,r=f.L-l,p=uv(s>0?0:768,0,762,396);
   f.side('westSigns',l,r,.897,2.266,s*.104,0xffffff,p);
   f.box('strip',f.L*.5,2.413,s*.213,f.L-.418,.034,.048,0xffecd3)
 }
 K.interact(f.at(f.L*.5,1.55,.171),'阅读校园导览',()=> '从一科南侧穿过白廊到二科。二层的花廊通往生物楼和台州楼。',2.946);
 let list=[
   [B,1,76.638,'生物楼','BIOLOGY BUILDING'],[C,-1,74.426,'第二科研楼','RESEARCH BUILDING 2'],
   [C,1,74.426,'台州楼','TAIZHOU HALL'],[D,-1,74.426,'生物楼','BIOLOGY BUILDING']
 ];
 function sign(x,y,name,en,bg='#143e49'){
   c.fillStyle=bg;c.fillRect(x,y,500,116);
   c.fillStyle='#ea9f60';c.fillRect(x+18,y+19,67,78);
   lettering(c,'2F',x+51,y+56,36,'#143842',780,'center');
   lettering(c,name,x+113,y+37,36,ivory,680,'left',364);
   lettering(c,en,x+113,y+84,17,'#cfdfdf',560);
   return uv(x,y,500,116)
 }
 for(let [i,[t,s,u,other,eng]] of list.entries()){
   let v=s===1?t.d:0,p=oriented(K,t),y=tiers[1]+3.291;
   const q=p.axis(u-s*2.027,v,u+s*2.027,v);
   q.box('trim',2.027,y,0,2.388,.535,.143,0x334349);
   q.side('westSigns',.871,3.183,y-.254,y+.254,.077,0xffffff,sign(0,403+i*123,t.label,t.en));
   q.side('westSigns',3.183,.871,y-.254,y+.254,-.077,0xffffff,sign(512,403+i*123,other,eng,'#245b52'));
   for(let d of [-1,1])q.box('strip',2.027,y+.298,d*.08,1.967,.028,.061,0xfff0dc)
 }
 const station=(x,y,cn,en,bg)=>{
    c.fillStyle=bg;c.fillRect(x,y,210,243);
    lettering(c,cn,x+105,y+148,35,ivory,670,'center');
    lettering(c,en,x+105,y+193,16,ivory,500,'center');
    c.strokeStyle=ivory;c.lineWidth=7;c.beginPath();c.arc(x+105,y+66,27,0,Math.PI*1.84);c.stroke();
    return uv(x,y,210,243)
 };
 let blue=station(1027,411,'可回收物','RECYCLABLES','#1e6793'),grey=station(1243,411,'其他垃圾','OTHER WASTE','#74645b');
 for(let [t,x,z] of [[A,73.995,58.764],[B,77.871,36.118],[C,80.728,11.443],[D,80.728,11.441]]){
   let J=oriented(K,t),y=t===A||t===B?J.Y(x,z)+.114:G;
   if(t===C||t===D){x=79.977;z=35.543}
   let q=J.axis(x,z+.41,x,z-.41);
   q.box('trim',.41,y+.439,0,.82,.873,.415,0x868c8a,true);
   q.box('steel',.41,y+.963,0,.878,.082,.536,0x687679);
   for(let i=0;i<2;i++){
     let k=.209+i*.402;
     q.box('trim',k,y+.359,.211,.38,.598,.024,i?0x635550:0x1d6291);
     q.side('westSigns',k-.179,k+.179,y+.149,y+.576,.226,0xffffff,i?grey:blue);
     q.box('inside',k,y+.756,.218,.321,.134,.022,0x212724)
   }
 }
 tex.needsUpdate=true
}
// The wide atrium screen is dark in the tour. Extra program pages are opt-in.
export function notice(J,f,level){
 const [c,texture]=mapPlane(J,'notice',1536,340);
 let view=0;
 function draw(){
   c.fillStyle=view===0?'#172123':view===1?'#0f3a3c':'#ede9df';c.fillRect(0,0,1536,340);
   if(view===1){
     lettering(c,'第一科研楼',69,101,69,ivory,760);
     lettering(c,'RESEARCH BUILDING 1',73,179,21,'#a8cfcc',580);
     lettering(c,'南方科技大学   /   SUSTech',73,275,26,'#faad6d',600);
     for(let [i,n,m] of [[0,'1F    一层报告厅','AUDITORIUM'],[1,'2F    中庭交流平台','ATRIUM LOUNGE'],[2,'3F    西廊','WEST GALLERY']]){
       lettering(c,n,664,61+i*104,37,ivory,680);
       lettering(c,m,757,104+i*104,16,'#bcdcd6',560)
     }
     for(let i=0;i<32;i++){
       c.strokeStyle='rgba(248,187,117,.62)';c.lineWidth=1.7;
       c.beginPath();c.arc(1329,170,47+i*4.92,.5+i*.06,6+i*.076);c.stroke()
     }
   }
   if(view===2){
     lettering(c,'光与结构',67,128,53,'#1a5559',760);
     lettering(c,'LIGHT AND STRUCTURE',71,201,22,'#a15137',560);
     for(let j=0;j<39;j++){
       c.beginPath();c.strokeStyle=j===19?'#cf6433':'rgba(11,86,91,.46)';c.lineWidth=j===19?4:1.6;
       for(let i=0;i<426;i++)c.lineTo(467+2.45*i,177+116*Math.sin(i*.0364+j*.079)*Math.cos(i*.013+j*.075));
       c.stroke()
     }
   }
   c.fillStyle='rgba(0,0,0,.13)';
   for(let i=0;i<1536;i+=4)c.fillRect(i,0,.85,340);
   for(let j=0;j<340;j+=4)c.fillRect(0,j,1536,.85);
   texture.needsUpdate=true
 }
 draw();
 f.side('notice',.211,f.L-.211,level+.612,level+2.815,.25);
 f.box('trim',1.25,level+.414,.227,.224,.228,.158,0x394443);
 f.box('beacon',1.25,level+.414,.314,.086,.084,.019,0xbde77f);
 J.root.interact(f.at(1.25,level+.727,.37),()=>['点亮中庭屏幕','切换中庭展页','关闭中庭屏幕'][view],()=>{
   view=(view+1)%3;draw();return ['中庭屏幕已关闭','第一科研楼楼层导览','光与结构'][view]
 },3.219)
}
