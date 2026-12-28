import {PI,TAU} from '../science/kit.js';
import {court,FL,H,platform,teal} from './frame.js';
import {group,plane,wall,cutwall,glassBay,slats} from '../academic/fabric.js';
import {portal} from '../academic/corridors.js';
import {edgeBench,localLight} from '../academic/landscape.js';
import {clock} from '../academic/av.js';
import {pot,loungeSeat,ringCeiling,lampRail} from './furniture.js';
import {human,knee,eye} from './specimens.js';
import {sound,acoustic} from '../engineering/furnishings.js';

const graphite=0x293944,bone=0xe4dcc3,cream=0xf1f0e6,bronze=0xad865e;
function display(k,art,x,z,index,name,english,builder,scale,base=.616){
 const y=FL,top=y+base,r=1.037;
 const cylinder=(id,b,h,r,col)=>k.beam(id,[x,b,z],[x,h,z],r,col,1,36);
 cylinder('inside',y,y+.077,r-.099,0x32393d);
 cylinder('glow',y+.077,y+.114,r-.057,0xffeca1);
 cylinder('sealBay',y+.106,top-.132,r,graphite);
 cylinder('goldRib',top-.14,top-.112,r+.01,bronze);
 cylinder('marble',top-.114,top-.041,r,cream);
 cylinder('inside',top-.041,top,r-.263,0x273335);
 k.out.colliders.push({center:k.world(x,y+.38,z),cylinder:[.782,r]});
 const f=k.axis(x-.762,z+r,x+.762,z+r);
 f.box('inside',.762,top-.248,-.102,.713,.234,.282,0x344450);
 art.plate(f,.762,top-.247,.068,.617,.188,name,english,true,212,63);
 const t=k.zone('医学展品 · '+name,x,z,63,()=>builder(k));
 t.position.set(x,top+.012,z);t.scale.setScalar(scale);
 let next=index===2?-.25:index===1?-.72:0,steps=0;t.rotation.y=next;
 k.tickHooks.push(dt=>{t.rotation.y+=(next-t.rotation.y)*(1-Math.exp(-Math.min(dt,.11)*8.6))});
 k.interact([x,top+.653,z+.329],'转动'+name,()=>{
   next+=PI*.5;steps=(steps+1)%4;
   return name+'  ·  '+['正面','左侧','背面','右侧'][steps]+'示意'
 },3.188);
 for(let i=0;i<16;i++){
   const a=TAU*i/16;
   k.box('rail',x+r*.942*Math.cos(a),top-.219,z+r*.942*Math.sin(a),.018,.126,.137,0xbc9e68,PI*.5-a)
 }
 ringCeiling(k,x,y+4.074,z,1.054);
 for(let a of [0,PI*.667,PI*1.334]){
   const u=x+1.036*Math.cos(a),v=z+1.036*Math.sin(a);
   k.box('rail',u,y+4.497,v,.016,.719,.016,0x9e9e98)
 }
 localLight(k,x,y+3.669,z,5.033,9.951,0xffedcc,index===0).baked=true;
}
function entry(k,art,doors){
 const x=61.761,z=-26.653,u=81.17,v=-5.707;
 const y=FL,h=H-.314,gate=-9.143,wide=2.879;
 const f=k.axis(x,z,x,v),e=k.axis(x,v,u,v),north=k.axis(x,z,u,z);
 const j=gate-z;
 const top=doors.pair(f,j,wide,'人体博物馆',false,y,-1);
 for(let [a,b]of [[0,j-.5*wide],[j+.5*wide,f.L]])f.box('backing',.5*(a+b),y+h*.5,0,b-a,h,.241,0x38555b,true);
 glassBay(k,f,j-wide*.5,j+wide*.5,top,y+h-top,{transom:-1});
 art.text(f,j,y+3.323,.138,3.128,.573,'人体博物馆',0xf1d8ac,{n:344,m:68,depth:.047});
 art.text(f,j,y+2.892,.158,3.719,.183,'HUMAN ANATOMY MUSEUM',0xf8f4ea,{n:312,m:32,depth:.025});
 f.box('glow',j,y+3.985,.171,3.92,.018,.11,0xffe5bd);
 for(let i=0;i<31;i++){
    let q=.467+i*.424;
    f.box('honey',q,y+2.465,.142,.116,4.793,.134,i%3===0?0x9d6748:0xbb8a64)
 }
 glassBay(k,e,0,e.L,y,h,{tint:0x73969e,bar:0x384456});
 glassBay(k,k.axis(u,v,u,z),0,v-z,y,h,{tint:0x6a8086,bar:0x505b5a});
 north.box('plaster',north.L*.5,y+h*.5,0,north.L,h,.232,0xe8e1cf,true);
 plane(k,x,z,u,v,y+.003,y+.016,0xb2bab7,'marble',false);
 plane(k,x,z,u,v,y+h-.314,y+h-.057,0x343e43,'inside',false);
 for(let z of [-7.411,-11.437,-19.529,-23.617])lampRail(k,x+.067,z,u-.07,z,y+h-.411,{bar:true,w:.066,pitch:2.928,l:1.141});
 for(let x of [63.175,68.89,74.516,80.222])lampRail(k,x,-25.436,x,-7.091,y+h-.483,{bar:true,w:.046,pitch:3.057,l:1.426});
 for(let x of [63.129,79.881])for(let z of [-19.229,-10.086])pot(k,x,y,z);
 const face=k.axis(x,v,x,z);
 art.text(face,8.181,y+2.667,.166,3.027,.566,'人体博物馆',0xe5b678,{n:344,m:68,depth:.05});
 art.text(face,8.112,y+2.161,.166,3.729,.197,'HUMAN ANATOMY MUSEUM',0xe1e1df,{n:312,m:32,depth:.034});
 return north
}
export function museum(k,art,doors,ctrl){
 art.standard('model','解剖教具 · 哑光树脂',.463,.098,true,{side:k.T.DoubleSide});
 group(k,'医学院 · 人体博物馆',[61.761,-26.653,81.17,-5.707],FL,platform,24,()=>{
   const f=entry(k,art,doors),y=FL;
   display(k,art,65.873,-15.164,0,'人体骨架','SKELETON',human,1.38,.513);
   display(k,art,71.457,-15.164,1,'膝关节','KNEE JOINT',knee,1.311,.693);
   display(k,art,77.173,-15.164,2,'眼球','HUMAN EYE',eye,1.218,.657);
   for(let x of [65.711,70.447,75.192]){
      for(let j=0;j<4;j++)loungeSeat(k,x+.755*j,y,-19.371,0,{soft:true,label:'展厅座位',color:j%3===0?0x648289:0x3e5761})
   }
   for(let x of [67.061,72.002]){
      for(let j=0;j<4;j++)loungeSeat(k,x+j*.758,y,-21.403,0,{soft:true,label:'展厅座位',color:0x956754})
   }
   const u=f.L*.5;
   acoustic(k,f,.107,u-3.509,y,4.591,.143,0xc29762);
   acoustic(k,f,u+3.509,f.L-.112,y,4.591,.143,0xc29762);
   ctrl.monitor(f,u,y+2.301,6.26,.226);
   ctrl.attach(f,u+3.991,y+1.199,.201);
   for(let a of [u-5.451,u+5.451])sound(k,f,a,y+3.217,.347,.656,.865);
   clock(k,f,u-7.352,y+2.638,.582,.336);
   localLight(k,71.97,y+3.841,-23.351,8.641,22.176,0xffebda).baked=true;
   k.spawn('医学院 · 人体博物馆',[65.827,y+1.65,-7.489],[71.288,y+1.608,-15.474],'教学楼首层的示意展厅。设计方列明人体博物馆，展品为原创教学模型，靠近展台可旋转观察。','展厅')
 },2.31)
}
