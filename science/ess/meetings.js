import {oriented} from '../../academic/frame.js';
import {schedule} from '../activities.js';
import {wingSection} from './irradiance.js';
import {board,small,Y,grey,metal,ink} from './frame.js';
import {content} from './lessons.js';
import {leaf,ceiling,vent,duct} from './fittings.js';

import {boardRoom} from './board.js';
import {demonstration} from './demonstration.js';
import {PI,TAU,rand} from '../kit.js';
const door=[0,10.994,9.3];
const doors=[0,1.167,1.022];
const ivory=0xe2ccac,frame=0x525354,white=0xffffff;

function drapes(k,group,ctrl,actions){
 const K=k.root,T=K.T,t=k.t,w=t.w*.5;
 const panels=[],randc=rand(308840);
 const openCut=1.419;
 const motor={at:0,goal:0};
 ctrl.e.curtain=0;
 for(let q of [-1,1]){
   const carrier=new T.Group();carrier.name='E3152 会议室 · 窗帘';
   carrier.position.fromArray(t.v(q*(w-.053),Y+.059,.267));carrier.rotation.y=t.a;
   group.add(carrier);panels.push(carrier);
   K.under(carrier,()=>{
     const width=w-.051-openCut,N=146;
     const amp=Array.from({length:15},()=>randc()*.023+.043);
     function point(u,h){
        const i=Math.floor(u*14);
        const sag=.023*Math.sin(u*21*PI)+.016*Math.sin(u*7*PI);
        return [-q*width*u,h*3.064+.017*(1-h)*Math.cos(u*18*PI),
          (amp[i]*Math.cos(24*PI*u+sag*4)+sag)*(.8+.23*h)+.024*Math.sin(PI*h)]
     }
     for(let i=0;i<N;i++)for(let j=0;j<3;j++){
        const p=i/N,r=(i+1)/N,b=j/3,h=(j+1)/3;
        let [a,c]=q<0?[p,r]:[r,p];
        const colour=k.tint(ivory,.923+.074*Math.sin((i+.3)/N*24*PI+.341));
        K.face('essDrape',point(a,b),point(c,b),point(c,h),point(a,h),colour)
     }
     for(let i=0;i<13;i++)K.box('trim',-q*i*width/12,3.065,0,.018,.058,.018,metal)
   })
 }
 // A small linked roller switch next to the north return. The hanging
 // fabric extends only over glass, never across a visitor route.
 const f=k.axis(-w,t.d,-w,0),x=t.d-1.627;
 f.box('inside',x,Y+1.174,.341,.154,.238,.03,0xefeee6);
 for(let i of [-1,1])f.box('trim',x+.033*i,Y+1.177,.372,.056,.136,.041,0xebe6da);
 k.interact([-w+.387,Y+1.174,1.627],()=>motor.goal?'拉开 E3152 窗帘':'合上 E3152 窗帘',()=>{
    motor.goal=1-motor.goal;return motor.goal?'窗帘正在合拢':'窗帘正在拉开'
 },2.014);
 actions.push(dt=>{
   if(motor.at===motor.goal)return;
   const delta=Math.min(Math.abs(motor.at-motor.goal),dt*.471);
   motor.at+=Math.sign(motor.goal-motor.at)*delta;
   const u=motor.at*motor.at*(3-2*motor.at);
   for(let g of panels)g.scale.x=1+u*(openCut+.008)/(w-.051-openCut);
   ctrl.e.curtain=u;K.essCurtain.value=u
 })
}
function blinds(k,f,l,r,y,h,d,slats=56){
 f.side('window',l,r,Y+y,Y+y+h,d,0x79909a);
 f.solid((l+r)*.5,Y+y+h/2,d,r-l,h,.072);
 const pitch=h/slats;
 f.box('trim',(l+r)*.5,Y+y+h-.044,d+.023,r-l,.087,.091,0x717674);
 f.box('trim',(l+r)*.5,Y+y+.031,d+.022,r-l,.062,.089,0x545550);
 for(let i=1;i<slats;i++){
    f.box('essHide',(l+r)*.5,Y+y+i*pitch,d,r-l-.009,pitch*.545,.026,0x4b4a46);
    f.box('trim',(l+r)*.5,Y+y+i*pitch+.012,d+.016,r-l-.009,.006,.016,0xabaa9e)
 }
 for(let t of [.12,.35,.65,.88])f.box('inside',l+(r-l)*t,Y+y+h/2,d+.029,.009,h,.013,0x42403d)
}
function shell(k,atlas,id,group,ctrl,actions){
 const {axis,block,box,floor}=k,t=k.t,w=t.w*.5,D=t.d;
 const compact=id===2,h=compact?3.177:3.169,H=Y+h;
 const side=compact?1:-1,z0=door[id],wide=doors[id],ht=compact?2.284:2.314;
 const start=z0-wide/2,end=z0+wide/2;
 const east=axis(-w,0,w,0);
 const wall=axis(side*w,side>0?0:D,side*w,side>0?D:0);
 const corridor=axis(side*w,side<0?0:D,side*w,side<0?D:0);
 const tone=compact?0xe1e3df:0xf3ede2;
 const centre=side>0?z0:D-z0;
 function innerWall(s,l,r,y=0,col=tone){
    box('plaster',s*(w+.054),Y+(y+h)*.5,(l+r)/2,.119,h-y+.004,r-l,col,0,true);
    if(!y)box('trim',s*(w-.011),Y+.046,(l+r)/2,.016,.092,r-l,0x837f76)
 }
 block('plaster',-w-.118,-.009,w+.114,D+.049,H,H+.219,tone,true);
 box('plaster',0,Y+h/2,D-.011,t.w,h,.064,tone,0,true);
 box('trim',0,Y+.055,D-.056,t.w,.109,.019,0x9c9790);
 block('inside',-w,0,w,D,Y-.009,Y+.005,grey,true);
 floor('essWeave',-w,.012,w,D,Y+.006,compact?0xcdd2cf:0x9f8468,1.989,2.093,0,0);
 innerWall(-side,0,D);
 if(compact){
    innerWall(side,0,1.971);innerWall(side,1.971,start,ht+.104);
    for(let x of [1.97,3.68,5.343,7.148,8.119,start])wall.box('steel',x,Y+ht*.511,-.047,.059,ht+.102,.133,frame);
    wall.box('trim',(start+1.971)/2,Y+ht+.036,-.025,start-1.971,.074,.129,frame);
    const edge=start-.642;
    wall.box('honey',start-.321,Y+ht*.5,-.041,.633,ht,.062,0xe0a474,true);
    blinds(k,wall,1.971,edge,0,ht,-.043,69)
 }else innerWall(side,0,start);
 innerWall(side,end,D);innerWall(side,start,end,ht);
 leaf(k.root,wall,centre,wide,ht,compact?'E3147 会议室':'E3152 会议室',compact?-1:1,1.482,compact?0xdaa273:0xc28553);
 atlas.sign(corridor,D-centre,Y+ht+.306,.139,1.415,(compact?'E3147':'E3152')+' 会议室','MEETING ROOM');
 const step=compact?1.462:1.442,offset=compact?0:-.087;
 const dividers=[-w];
 for(let j=-2;j<=2;j++){
   const left=offset+(j-.5)*step,right=offset+(j+.5)*step;
   if(j===-2&&left> -w+.015)dividers.push(left);
   if(right> -w+.015&&right<w-.015)dividers.push(right)
 }
 dividers.push(w);
 for(let j=1;j<dividers.length;j++)
   k.pane?.(east,dividers[j-1]+w,dividers[j]+w,Y+.091,H-.042,.05,
     {face:-1,stile:.079,bar:.079,bars:[Y+.934,Y+2.402],lip:.231,cover:.813,efficiency:.604});
 east.side('window',0,t.w,Y+.091,H-.042,.05,0xafbfc1);
 east.solid(w,Y+h/2,.053,t.w,h,.069);
 for(let i=-2;i<=2;i++)for(let s of [-1,1]){
    let x=offset+i*step+s*step/2;
    if(x< -w+.015||x>w-.015)continue;
    if(s<0&&i!==-2)continue;
    box('steel',x,Y+h/2,.057,.077,h,.127,frame);
    box('trim',x,Y+h/2,.122,.051,h,.008,0x8e908b)
 }
 for(let x of [-w+.03,w-.031])box('steel',x,Y+h/2,.071,.063,h,.114,frame);
 for(let y of [.057,.934,2.402,h-.032])box('steel',0,Y+y,.061,t.w,.073,.116,frame);
 box('trim',0,Y+1.051,.133,t.w,.029,.044,metal);
 if(!compact){
    for(let x of [-w+1.271,w-1.271])box('trim',x,H-.034,.277,2.538,.061,.067,metal);
    drapes(k,group,ctrl,actions)
 }else{
    for(let x of [-2.019,0,2.019])blinds(k,east,w+x-.991,w+x+.991,1.672,1.461,.212,39);
    for(let s of [-1,1]){
       for(let z of [1.049,3.364,5.679,7.984,10.299])ceiling(k,s*2.431,H,z,.066);
       for(let z of [2.873,8.938])vent(k,s*1.779,H,z,.414,.704);
       box('glow',s*1.038,H-.037,D*.494,.109,.068,D-1.602,0xfff9f3);
       duct(k,s*1.516,H,D*.528,.109,D-1.649)
    }
 }
 // Stop sunlight from leaking past the concrete pier in the wall return.
 for(let s of [-1,1]){
   box('plaster',s*(w-.093),Y+h/2,.269,.187,h,.538,tone,0,true);
   box('trim',s*(w-.087),Y+.042,.55,.174,.078,.029,0x9e9586)
 }
 const buttonZ=compact?end+.331:start-.962;
 return {space:t,name:(compact?'E3147':'E3152')+' 会议室',
     range:[-w,.006,w,D,Y,H+.012],buttons:[[side*(w-.011),Y+1.262,buttonZ,-side*PI/2]],
     display:compact?[.311,Y+1.493,11.321,-1.913,ctrl.key]:[.146,Y+1.872,D-.098,-2.795,ctrl.key]}
}
export function seminarRooms(K,tools,atlas,actions){
 const print=atlas.print,rooms=[];
 const m=K.mat.essDrape=K.mat.fabric.clone();
 m.name='地空系 · 落地帘';m.side=K.T.DoubleSide;m.roughness=.893;
 K.essCurtain={value:0};
 for(let i of [1,2]){
   const compact=i===2,t=compact?small:board,k=oriented(K,t);
   let controls,ctrl;
   const group=wingSection(K,t.label,[100.208,t.z-t.w/2,112.796,t.z+t.w/2],Y,Y+3.259,15.314,g=>{
      ctrl=content(k,i,actions,g);
      controls=shell(k,atlas,i,g,ctrl,actions);
      if(compact)demonstration(k,g,tools,atlas,print,ctrl,actions);
      else boardRoom(k,g,tools,atlas,print,ctrl,actions)
   });
   const settings=compact?{id:15,key:'ess3147',seats:9,hours:[[10.17,11.46],[15.123,16.033]],label:/^E3147 /,stage:[-1.007,Y+.009,11.001],turn:PI-.479,screen:[.311,Y+1.493,11.315],speaker:1,shirt:0x385651,aim:1}:
      {id:14,key:'ess3152',seats:19,hours:[[9.684,10.858],[15.228,16.36]],label:/^E3152 /,stage:[2.418,Y+.009,11.556],screen:[.146,Y+1.934,12.16],speaker:4,shirt:0x72554a,aim:-1};
   schedule(K,{frame:t,scope:group.name,base:Y,formal:!compact,x0:-t.w/2,turn:PI,desk:compact?1.083:1.173,...settings,
      assign(x,z,n,s){return {weight:s.essWeight,pose:s.posture}}},ctrl);
   if(compact)k.spawn('理学院 · E3147 会议室',[2.039,Y+1.655,8.801],[.291,Y+1.458,11.309],
      '地空系小型会议空间。可调演示架上的摆长，对比相同长度的摆在地球和月球上的周期。','教室');
   else k.spawn('理学院 · E3152 会议室',[-2.125,Y+1.655,10.93],[.36,Y+1.393,3.282],
      '地空系长桌会议室。门边可切换纬度和日期，观察正午太阳高度与白昼时长。','教室');
   rooms.push(controls)
 }
 return rooms
}
