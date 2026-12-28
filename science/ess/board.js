import {palm} from './palm.js';
// E3152 in the official 2022–2024 meeting and orientation images.
import {PI,TAU,rand} from '../kit.js';
import {Y,metal,ink,grey,board} from './frame.js';
import {horn,ceiling,vent,duct,clock,cameraHead} from './fittings.js';
import {swivel,notebook,paper,lead,triCard,loose,microphone} from './desks.js';
const ox=-.075,front=2.685,rear=9.309,T=Y+.744,tw=1.901,pitch=.799;
const w=board.w/2,D=board.d,top=Y+3.169,wood=0xa1643d,dark=0x4a3127;
const white=0xffffff,edge=0xbfbab3;
function tableTop(k){
 const {box,block,collision,face}=k;
 const center=(front+rear)*.5;
 // Continuous moulding around the curved corners, with independent grain
 // for the top, the edge band and the long darker central strip.
 const ring=(w,d,r)=>{
   const path=[];
   for(let i=0;i<4;i++)for(let j=0;j<=9;j++){
      let a=i*PI/2+j*PI/18;
      path.push([ox+(i===0||i===3?1:-1)*(w/2-r)+Math.cos(a)*r,
                 center+(i<2?1:-1)*(d/2-r)+Math.sin(a)*r])
   }
   return path
 };
 const span=rear-front,h=.063;
 const ledges=[[.009,.018,.188,T-h],[.002,.005,.192,T-h+.007],[.003,.003,.192,T-.005],[.009,.011,.188,T]];
 let prior;
 for(let [dx,dz,r,y] of ledges){
    const path=ring(tw-dx,span-dz,r).map(([x,z])=>[x,y,z]);
    if(prior)for(let i=0;i<path.length;i++){
      const j=(i+1)%path.length;
      face('essWalnut',path[i],path[j],prior[j],prior[i],y===T?0xc88241:0xa8542d)
    }
    prior=path
 }
 const point=(x,y,z)=>[(x-ox)/1.444,(rear-z)/2.708];
 function topFace(a,b,c,d){face('essWalnut',a,b,c,d,wood,[a,b,c,d].flatMap(v=>point(...v)))}
 topFace(prior[19],prior[0],prior[39],prior[20]);
 const R=.188,L=ox-(tw-.009)*.5,U=ox+(tw-.009)*.5,F=front+.0055,B=rear-.0055;
 k.floor('essWalnut',L+R,F,U-R,F+R,T,wood,1.444,2.708,-(tw-.009)*.5+R,F-rear);
 k.floor('essWalnut',L+R,B-R,U-R,B,T,wood,1.444,2.708,-(tw-.009)*.5+R,-R);
 for(let i=0;i<4;i++){
    let x=i===0||i===3?U-R:L+R,z=i<2?B-R:F+R;
    for(let j=0;j<9;j++){
       let a=prior[i*10+j],b=prior[i*10+j+1];
       const center=[x,T,z];
       topFace(b,a,center,center)
    }
 }
 box('honey',ox,T-h-.002,center,tw-.089,.014,span-.123,0x803e26);
 collision(ox,T-h/2,center,tw-.021,h,span-.098);
 box('essHide',ox,T+.001,center,.519,.004,span-1.139,0x746354);
 for(let s of [-1,1])box('trim',ox+s*.259,T+.003,center,.005,.002,span-1.142,edge);
 for(let i=1;i<4;i++)box('inside',ox,T+.002,front+span*.25*i,tw-.013,.002,.0028,0x553121);
 // Pedestals recessed beyond visitors' knees. Service hatch below each end.
 for(let s of [-1,1]){
    const z=center+s*(span*.5-.468);
    box('inside',ox,Y+.341,z,1.336,.676,.233,0x473d36,0,true);
    box('trim',ox,Y+.043,z,1.274,.08,.231,0x6e645a);
    for(let i of [-1,1])box('seatBase',ox+i*.212,Y+.387,z+s*.119,.005,.481,.007,0x292522);
    box('seatBase',ox,Y+.147,z+s*.119,.423,.005,.007,0x302d29)
 }
 box('seatBase',ox,Y+.356,center,.387,.651,span-.861,0x302b2a,0,true);
 for(let j of [0,1,2,3]){
    const z=front+.883+1.565*j;
    box('seatBase',ox,T+.009,z,.227,.017,.104,0x201e1c);
    box('trim',ox,T+.015,z,.222,.012,.095,0x7c7773);
    box('seatBase',ox,T+.023,z,.151,.007,.051,0x272725);
    for(let t of [-1,1])box('inside',ox+t*.058,T+.024,z,.033,.004,.019,0xdbd8cf)
 }
}
function tree(k,tools,x,z,h){palm(k,x,z,h,x<0?9:14,1.059)}
function mottoWall(k,print){
 const {box}=k;
 const f=k.axis(w,0,w,D),entrance=2.412;
 const offset=.067;
 f.box('trim',6.659,Y+1.973,.013,7.695,1.327,.025,edge);
 f.box('plaster',6.659,Y+1.973,.029,7.683,1.312,.018,0xebe7df);
 f.box('seatBase',6.702,Y+2.786,.064,8.445,.543,.128,0x393536);
 for(let i=0;i<5;i++)f.side('essPrint',2.509+1.677*i,2.509+1.677*(i+1),Y+2.542,Y+3.032,.13,white,print.wifi);
 const colours=[0xe9e6d5,0x989a92,0x666862,0x9a9890];
 for(let [x,y,width,th,m]of [[3.852,1.95,.672,.058,2],[4.541,1.541,.675,.071,2],[5.254,1.942,.687,.063,2],
      [4.53,1.946,.687,.121,0],[5.846,2.309,2.217,.085,1],[7.972,1.858,2.308,.097,3],
      [7.114,1.449,.607,.063,2],[9.197,1.552,.558,.143,0],[5.716,1.517,1.682,.127,0]]){
    f.box('plaster',x,Y+y,.037+th/2,width,.446,th,colours[m])
 }
 f.side('essPrint',4.879,6.728,Y+2.105,Y+2.538,.143,white,print.motto[0]);
 f.side('essPrint',7.078,8.961,Y+1.648,Y+2.092,.141,white,print.motto[1])
}
export function boardRoom(k,group,tools,atlas,print,ctrl,actions){
 const {axis,box,beam,shape}=k;
 // Posts at the two ends of the glazed wall match the clock and speaker mounts.
 const east=axis(-w,0,w,0);
 for(let s of [-1,1]){
    const wall=axis(s*w,s>0?0:D,s*w,s>0?D:0);
    box('plaster',s*(w-.164),Y+1.5845,1.606,.327,3.169,.546,0xebe7df,0,true);
    horn(k,wall,s>0?2.029:D-2.029,Y+3.017,.163,.333,.216);
    if(s>0)clock(k,wall,1.665,Y+2.637,.331,actions,.18);
    tree(k,tools,s*2.668,1.076,1.753);
    for(let j=0;j<4;j++)ceiling(k,s*(w-.869),top,1.199+2.953*j,.074);
    duct(k,s*(w-1.485),top,D*.495,.123,D-1.539);
    for(let z of [2.418,8.93])vent(k,s*(w-1.8),top,z,.452,.649)
 }
 mottoWall(k,print);
 // Rectangular pendant with an open centre, projector and its ceiling plate.
 for(let s of [-1,1]){
    box('trim',s*1.204,top-.101,D*.5,.135,.069,D-1.113,0xf1f1ee);
    box('glow',s*1.204,top-.137,D*.5,.128,.018,D-1.171,0xfffcf3);
    const z=s<0?.538:D-.538;
    box('trim',0,top-.101,z,2.544,.069,.131,0xe9e8e4);
    box('glow',0,top-.137,z,2.497,.018,.128,0xfff6ed);
    for(let q of [1.052,4.127,7.841,10.988])beam('trim',[s*1.203,top-.096,q],[s*1.203,top,q],.006,edge,1,6)
 }
 const p=Y+2.808,pz=4.783;
 box('trim',.04,top-.021,pz,.275,.037,.202,0x908982);
 beam('trim',[.04,top,pz],[.04,p+.093,pz],.025,0x665c52,1,12);
 shape('seatBase','cushion',[.04,p,pz],[.375,.159,.308],0x333537);
 for(let i=-6;i<=6;i++)box('trim',.04+i*.023,p,pz-.154,.013,.099,.008,0x22252a);
 beam('trim',[.117,p,pz+.138],[.117,p,pz+.186],.051,0x3b4143,1,12);
 beam('beacon',[.117,p,pz+.183],[.117,p,pz+.194],.031,0x8f9fae,1,12);
 const facing=axis(w,D,-w,D);
 const center=w-.146;
 facing.box('honey',center,Y+1.581,.057,3.554,3.142,.041,0xcb946c);
 facing.box('seatBase',center,Y+1.92,.083,2.829,2.119,.031,0x242829);
 facing.box('inside',center,Y+1.90,.107,2.715,1.97,.017,0xe9e6d9);
 facing.side(ctrl.key,center-1.356,center+1.356,Y+.981,Y+2.762,.118,white);
 facing.box('trim',center,Y+.862,.121,2.95,.032,.046,metal);
 facing.box('trim',center,Y+3.016,.113,3.062,.084,.129,metal);
 cameraHead(k,facing,center-1.657,Y+2.322,.142);
 const x=2.418,z=11.038;
 box('essLacquer',x,Y+.041,z,.764,.071,.542,dark,0,true);
 box('essLacquer',x,Y+.569,z,.571,1.065,.364,dark,0,true);
 for(let h of [.874,.922,1.13])box('essLacquer',x,Y+h,z,.683,.042,.474,0x563125);
 box('essLacquer',x,Y+1.072,z,.795,.183,.528,0x592f24,0,true);
 facing.side('essBadge',w-x-.258,w-x+.258,Y+.983,Y+1.137,D-z+.265,white,atlas.emblem);
 box('beacon',x-.27,Y+1.168,z+.117,.054,.016,.079,0x86ccb0);
 k.interact([x-.27,Y+1.183,z+.118],'E3152 讲台翻页',ctrl.next,2.118);
 tableTop(k);
 const indicators=[];
 for(let s of [-1,1]){
    const primary={id:'E3152 会议席',depth:.501},second={id:'E3152 旁听席'};
    for(let i=0;i<8;i++){
       const v=front+(i+.5)*pitch,w2=ox+s*(tw/2+.339),a=s*PI/2;
       swivel(k,print,w2,v,-a,false,i,primary,true,i===7&&s<0?0:2.71);
       // The writer brings a notebook. Keep this animated sheet off
       // positions that already have handouts or a bottle.
       k.out.seating.at(-1).essStationery=(i+(s>0?1:0))%3!==1;
       swivel(k,print,s*(w-.462),v,-a,false,i,second,false,i===0||i===7?0:1.03);
       microphone(k,group,ox+s*.51,v-.265,a,indicators.length+1,ctrl,indicators);
       if(i===7&&s<0)continue;
       if((i+(s>0?1:0))%3===0)paper(k,ox+s*.729,T+.004,v+.121,a+.021,print.sheets[0]);
       if((i+(s>0?1:0))%3===1)triCard(k,ox+s*.468,T+.004,v+.089,a,print.cards[(i+2)%6]);
       if((i+(s>0?1:0))%3===2)loose(k,print,ox+s*.78,T,v-.052,a)
    }
 }
 // A passive head seat at the window, leaving the projector sightline clear.
 for(let i of [0,1])swivel(k,print,ox+(i===0?-.368:.368),front-.339,PI,false,i,{id:'窗侧'},true,1.87);
 notebook(k,print,ox-.661,T+.003,8.77,-PI/2+.045,ctrl);
 const points=[
   t=>[ox-.541+.578*t,T+.018+.008*Math.sin(t*TAU),8.605-.306*Math.sin(PI*t)+.015*t],
   t=>[ox+.761-.781*t,T+.019,8.348+.451*t+.069*Math.sin(9.887*t)],
   t=>[ox+.21*Math.cos(4*PI*t)-.089*t,T+.015+.004*Math.sin(5*PI*t),8.761+.111*Math.sin(4*PI*t)]
 ];
 for(let p of points)lead(k,p,.0032,0x212628,39);
 box('seatBase',ox-.359,T+.024,8.951,.16,.047,.081,0x202428);
 shape('seatBase','sphere',[ox-.732,T+.021,9.144],[.088,.038,.062],0x2c3132);
 shape('inside','cushion',[ox-.451,T+.014,9.18],[.149,.027,.054],0xdfd9c7,.067);
 loose(k,print,ox+.413,T,9.076,.054,true);
 // Keys on the rearward side of the entry jamb, reachable with the door shut.
 const wall=axis(-w,D,-w,0);
 const Z=D-9.991;
 wall.box('seatBase',Z,Y+1.436,.041,.549,.711,.066,0x2b373c);
 for(let i of [0,1]){
    const y=Y+(i?1.303:1.569);
    wall.box('inside',Z,y,.081,.496,.223,.022,i?0x365762:0x30574b);
    wall.side('essBadge',Z-.242,Z+.242,y-.067,y+.067,.094,white,atlas.tag(i?'切换纬度':'切换季节'));
    k.interact([-w+.127,y,9.991],i?'切换纬度':'切换季节',()=>ctrl.press(i?'latitude':'season'),2.029)
 }
}

