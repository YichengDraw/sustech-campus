import {D} from '../src/base.js';
import {paperSite} from '../src/writer.js';
import {PI,rand,clamp} from '../science/kit.js';
import {level,inverse,G} from './frame.js';

// Simulated teaching sessions. Time slots and attendance are illustrative.
// Every occupied seat belongs to the same map used by the visitor and is
// released by the campus audience manager at the end of the session.
const unused=()=>false;
const profiles=[
 {key:'coe1019',hours:[[10,11.25],[15,16.25],[19.333,20.25]],target:[4.917,44.021,26.05],
  podium:[1.962,42.102,25.291],heading:PI,look:-.376,control:'切换 1019 投影',type:4,shirt:0x273844},
 {key:'coe813',hours:[[8.833,10.167],[14.25,15.8],[18.5,19.5]],target:[8.966,35.076,137.543],
  podium:[5.094,33.219,138.237],heading:0,look:.305,control:'切换报告厅演示',type:3,shirt:0xe0dfdb},
 {key:'coe812',hours:[[9.583,10.916],[16.25,17.584]],target:[1.157,35.101,157.981]},
 {key:'coeVisual',hours:[[8.166,10.051],[10.333,11.833],[14.183,16.916],[19,20.583]]},
 {key:'coePanorama',hours:[[9.75,11.41],[14.9,16.25],[17.833,18.517]],target:[97.671,1.909,15.466]}
];
function listener(o){
 const {a,x,y,z,serial,phase,theatre,target}=o;
 const r=rand(69613+phase*45673+serial*769),yaw=PI-a;
 const angle=Math.atan2(target[0]-x,target[2]-z)-yaw;
 const off=Math.atan2(Math.sin(angle),Math.cos(angle));
 const pitch=Math.atan2(y+.712-target[1],Math.hypot(target[0]-x,target[2]-z));
 const actor={
    x,y,z,place:o,yaw,key:92300+phase*301+serial,seed:r(),active:r(),id:-1,
    audience:theatre,type:Math.min(9,Math.floor(r()*10)),activity:'sit',standing:false,reading:false,
    scale:.873+.061*r(),width:.94+.104*r(),
    neutralYaw:clamp(off,-.86,.86)*.731+(r()-.5)*.091,neutralPitch:clamp(pitch*.75,-.416,.42)+r()*.039
 };
 const tint=[0x4b545e,0xd1d6db,0xbebeac,0x30485c,0x4f6f87,0xbb8f70,0xdad2ca,0x5c6d60,0xe1d8c3,0x83808a,0x244661,0xc6d3df,0x43454b];
 if(r()<.76)actor.top=tint[Math.floor(r()*tint.length)];
 if(o.desktop&&D.data?.['scribe.bin'])paperSite(actor,true);
 return actor
}
function presenter(k,session,scope,idx){
 const {key,hours,type,shirt,control,heading,podium,look}=session;
 const [x,y,z]=k.world(...podium);
 const button=k.out.interact.find(o=>o.label===control);
 (D.lectureStages??=[]).push(({add,actors,talks})=>{
   const a=add(actors,{x,y,z,role:'lecturer',room:key,top:shirt,type,yaw:k.worldYaw(heading),
      activity:'serve',scale:.982,width:.984,head:.012,nod:0,serve:.53,desk:idx?1.105:1.052,pants:0x282f37});
   Object.assign(a,{key:94221+idx,scope,live:false,next:0,manualUntil:-50,
     present(a,t){
       const s=t*.587+idx*1.113;
       const press=a.press||0;
       const note=Math.max(0,Math.cos(1.79*s))**5;
       const hand=Math.max(0,.743*Math.sin(1.229*s)+.136);
       a.head=(1-press)*(look+.353*Math.sin(s*.697)+.119*Math.cos(s*1.39))*(1-.87*note)-.31*press;
       a.nod=(1-press)*(-.052+.056*Math.sin(s*2.16)+.428*note)+.436*press;
       a.gesture=(1-press)*hand*(.91-.53*note);
       a.clench=.062+.145*a.gesture;
       a.posture=.032+.065*note+.016*Math.cos(s*.93)
     }
   });
   if(button?.action){
     const page=button.action;
     a.button=button.pos;
     a.page=()=>{a.changes=(a.changes??0)+1;return page.call(button)};
     button.action=function(...args){
       a.manualUntil=(a.time||0)+90;a.next=a.manualUntil;a.pressed=false;
       return page.apply(this,args)
     }
   }
   talks.set(key,a)
 })
}
export function lectures(k,forum){
 const all=k.out.seating,scheduled=[];
 const scopeAt=fragment=>k.internal.find(s=>s.g.name.startsWith(fragment))?.g??k.group;
 const book=(seat,scope,idx,i,chosen,aim)=>{
    const p=profiles[idx];
    seat.scope=scope;
    if(!chosen){seat.hallCrowd=unused;return}
    Object.assign(seat,{theatre:p.key,hallCrowd:listener,target:k.world(...(aim||p.target)),serial:i,phase:idx});
 };
 // Two unobstructed rows and side places let the visitor pass around the
 // table ends or shift along a bank without crossing an occupied chair.
 const guestList=[[1,2,4],[1,2],[0,1,3,4],[0,2,3],[1,3],[],[0,3,5],[1,4,6]];
 for(const [i,s]of forum.seats.entries()){
    const [row,n]=s.station;
    book(s,forum.scope,0,i,guestList[row].includes(n))
 }
 const tiers=all.filter(s=>/^报告厅第\d+排座位$/.test(s.label));
 const lecture=scopeAt('813 课桌'),drawing=[],seatChoice=rand(718411);
 for(const [i,s]of tiers.entries()){
    const [x,z]=inverse(s.x,s.z),r=Number(s.label.match(/\d+/)[0])-1;
    const deskZ=140.524+r*1.137-((x<5.3||x>12.61)?.032:0);
    const base=s.y-.487;
    s.posture={floorY:base,kneeY:base+.548,deskY:base+.767,deskEdge:z-deskZ-.247};
    const chance=seatChoice()*(r===0?1.37:1)*(x>5.3&&x<12.61?.763:1);
    if(r!==9&&!(x<6.52&&x>4.25)&&!(x>10.99&&x<13.821)&&x>1.966&&x<15.611)drawing.push({i,chance})
 }
 const selected=new Set(drawing.sort((a,b)=>a.chance-b.chance).slice(0,42).map(e=>e.i));
 for(const [i,s]of tiers.entries())book(s,lecture,1,i,selected.has(i));
 const table=scopeAt('812 座椅'),boardList=new Set([0,2,4,7,10,13,15,17,20,22]);
 let at=0;
 for(const s of all)if(s.label==='会议桌座位'||s.label==='侧排旁听席'){
    const base=s.y-.487;s.posture={floorY:base};
    if(s.label==='会议桌座位')Object.assign(s.posture,{deskY:base+.757,kneeY:base+.609,deskEdge:at<20?.33:.321});
    book(s,table,2,at,boardList.has(at));at++
 }
 const station=scopeAt('可视化平台 · 教学设备');
 const sim=scopeAt('VR 教学实验室 · 教学设备');
 const active=[1,5,7,8,14,16,21];
 for(const [i,s]of all.filter(s=>s.label==='可视化工作站').entries()){
   const [x,z]=inverse(s.x,s.z),u=[94.369,97.807,101.245][Math.floor(i/8)];
   const base=s.y-.487;
   s.posture={floorY:base,kneeY:base+.699,deskY:base+.745,deskEdge:Math.abs(x-u)-.656};
   book(s,station,3,i,active.includes(i),[u+Math.sign(x-u)*.129,1.128,z])
 }
 for(const [i,s]of all.filter(s=>s.label==='弧幕观影席').entries()){
   s.posture={floorY:s.y-.455};book(s,sim,4,i,i===1||i===7)
 }
 for(const s of all)if(/飞行模拟|力学实验|实验台|操作凳|图形工作台|飞行控制台|采集工作站/.test(s.label||''))s.hallCrowd=unused;
 for(const [idx,config]of profiles.entries()){
   const {key,hours,podium,target}=config;
   scheduled.push({key,hours,registration:all.filter(s=>s.theatre===key).length,
      here:podium?k.world(...podium):null,target:target?k.world(...target):null});
   if(k.climate){
     (D.programmes??={})[key]=hours;
     if(podium)presenter(k,config,idx===0?forum.stageMesh:scopeAt('813 吸音'),idx)
   }
 }
 k.out.classes=scheduled
}
