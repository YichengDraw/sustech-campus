// Rooms on the eighth floor beyond this public meeting area keep their
// corridor façades. Direction and bay location are reconstructed estimates.
import {PI} from '../../science/kit.js';
import {schedule} from '../../science/activities.js';
import {oriented} from '../../academic/frame.js';
import {section} from '../common.js';
import {laptop} from './computer.js';
import {Y,H,X,Z,W,alcove,contact,room,stageExtent,frame,steel,deskY} from './space.js';
import {entries} from './doors.js';
import {corridor} from './corridor.js';
import {shell} from './shell.js';
import {seating,printPad} from './desks.js';
import {rain} from './rain.js';
import {board} from './castors.js';

function boardFace(k){
 const angle=0,p=(x,y,d)=>[x,y,d];
 const pencil=(x,y,X,H,r=.0028)=>k.beam('inside',p(x,y,.036),p(X,H,.036),r,0x52656e,1,5);
 const bar=(x,y,d,w,h,b,color=frame)=>k.shape('inside','box',p(x,y,d),[w,h,b],color,angle);
 for(let i of [-1,1]){
    let v=.598*i;
    k.beam('seatBase',p(v,.03,-.321),p(v,1.93,-.007),.017,frame);
    k.beam('seatBase',p(v,.03,.23),p(v,1.93,-.007),.018,frame);
    k.beam('seatBase',p(v,.63,-.212),p(v,.63,.153),.012,frame);
    bar(v,.036,-.041,.047,.056,.666);
    for(let d of [-.322,.23])k.beam('seatBase',p(v-.021,.034,d),p(v+.021,.034,d),.034,0x2e3338);
    bar(v,1.457,.002,.034,.947,.04)
 }
 bar(0,1.45,0,1.163,.898,.051,0xf6f6f1);
 for(const h of [.992,1.913])bar(0,h,.004,1.229,.028,.053);
 bar(0,.971,.045,1.111,.026,.141,steel);
 for(let [x,h]of [[.117,1.677],[.304,1.731],[.33,1.619],[.427,1.628],[.268,1.57],[.192,1.572]])
    k.beam('inside',p(x,h,.026),p(x,h,.041),.014,0xe3b120,1,10);
 // Hand-drawn collecting trays on the whiteboard match the demonstration.
 for(let i=0;i<2;i++){
    const x=-.458+i*.272;
    pencil(x,1.341,x,1.107);pencil(x,1.107,x+.206,1.108);pencil(x+.206,1.108,x+.206,1.333);
    pencil(x+.014,1.211+i*.068,x+.192,1.213+i*.065,.0032);
    for(let j=0;j<4;j++)pencil(x+.032+j*.044,1.427-j*.004,x+.021+j*.044,1.377-j*.007)
 }
 for(let j=0;j<2;j++)k.beam('inside',p(-.394+j*.194,.999,.081),p(-.248+j*.194,.996,.088),.008,j?0x405a81:0x373d40);
 // The moving rail, tray and feet are registered independently.
}
function podium(k,control,uv){
 const x=7.731,z=1.318,wood=0x542e20,lip=0x522a1c;
 k.box('panel',x,Y+.049,z,.859,.098,.548,lip);
 k.box('panel',x,Y+.517,z,.663,.854,.408,wood);
 k.box('panel',x,Y+.996,z,.896,.146,.528,0x52271b);
 for(let sign of [-1,1]){
    const a=[x+sign*.329,Y+.914,z-.206],b=[x+sign*.329,Y+.914,z+.206];
    const c=[x+sign*.448,Y+.979,z+.264],d=[x+sign*.448,Y+.979,z-.264];
    if(sign===1)k.face('panel',d,c,b,a,wood);
    else k.face('panel',a,b,c,d,wood)
 }
 for(let sign of [-1,1]){
    const u=x-.329*sign,v=x+.329*sign;
    k.face('panel',[u,Y+.914,z+.206*sign],[v,Y+.914,z+.206*sign],
       [x+.448*sign,Y+.983,z+.264*sign],[x-.448*sign,Y+.983,z+.264*sign],wood)
 }
 k.box('panel',x,Y+1.097,z,.946,.067,.565,wood);
 k.box('auburn',x,Y+1.129,z,.901,.016,.512,0x623426);
 k.box('panel',x,Y+1.175,z+.256,.942,.125,.051,lip);
 for(let s of [-1,1]){
    k.shape('panel','box',[x+.449*s,Y+1.151,z],[.043,.106,.54],wood,0,-.123);
    k.box('trim',x+s*.426,Y+1.144,z-.213,.016,.027,.02,steel)
 }
 k.collision(x,Y+.448,z,.683,.899,.428);
 k.collision(x,Y+1.045,z,.934,.278,.556);
 printPad(k,x+.251,Y+1.141,z-.025,uv.paper,PI-.036);
 laptop(k,x-.069,Y+1.141,z-.013,PI);
 const a=x-.292;
 k.box('seatBase',a,Y+1.16,z+.136,.132,.046,.095,0x393838);
 k.beam('seatBase',[a,Y+1.172,z+.151],[a,Y+1.284,z+.151],.034,0x262930,1,12);
 k.beam('inside',[a-.063,Y+1.262,z+.151],[a+.063,Y+1.262,z+.151],.058,0x383a40,1,14);
 k.beam('seatBase',[a,Y+1.263,z+.176],[a,Y+1.263,z+.224],.039,0x141d29,1,16);
 k.beam('inside',[a,Y+1.263,z+.221],[a,Y+1.263,z+.23],.028,0x223852,1,16);
 k.box('beacon',a+.039,Y+1.274,z+.199,.009,.007,.006,0x5ec8a0);
 const cable=[[a,Y+1.188,z+.14],[a-.093,Y+1.163,z+.062],[x-.377,Y+1.152,z-.194],[x-.356,Y+1.104,z-.289],[x-.336,Y+.574,z-.326],[x-.422,Y+.025,z-.331],[7.19,Y+.012,.398],[7.169,Y+.288,.074]];
 for(let i=1;i<cable.length;i++)k.beam('seatBase',cable[i-1],cable[i],.0043,0x37383d,1,6);
 k.interact([x-.088,Y+1.265,z+.018],'切换 804 课堂投影',control.next,2.318);
 const remote=k.out.interact.at(-1);
 const dial=(u,v,label,cmd)=>{
    k.box('seatBase',u,Y+1.176,v,.064,.033,.085,0x232933);
    k.beam('inside',[u,Y+1.191,v],[u,Y+1.216,v],.023,cmd==='rain'?0x427aa7:0x3d887f,1,12);
    return ()=>remote.action(cmd)
 };
 const rain=dial(x-.31,z-.166,'降雨量','rain'),hold=dial(x+.32,z-.198,'留存量','hold');
 // The labelled room controls mounted away from the teacher can be reached
 // without entering the podium. The lecturer yields to local input.
 const side=k.axis(5.274,0,W,0);
 side.box('trim',.473,Y+1.283,.057,.263,.378,.088,0xc9c3b9);
 side.box('inside',.473,Y+1.283,.105,.236,.348,.014,0x252a30);
 for(let i=0;i<2;i++){
    const h=Y+(i?1.215:1.355);
    side.box('inside',.473,h,.119,.193,.108,.019,i?0x438c87:0x47779a);
    for(let j=0;j<3;j++)side.box('inside',.422+.051*j,h,.131,.022,.024+.018*j,.003,0xe5e7d9);
    k.interact([5.747,h,.137],i?'调整地面留存量':'调整降雨量',i?hold:rain,1.942)
 }
}
export function environmentRoom(K,notice,actions){
 const k=oriented(K,room);corridor(K,notice);
 let links;
 section(K,'804 会议室 · 隔墙与照明',stageExtent,Y,H+.223,13.34,()=>{
   shell(k,notice);links=entries(K,k,notice,actions)
 });
 let control;
 const group=section(K,'804 会议室 · 桌椅和讲台',stageExtent,Y,H+.223,10.623,g=>{
    control=rain(k,actions);
    const uv=seating(k);podium(k,control,uv);board(k,g,actions,boardFace);
 });
 actions.push((dt,t,x,y,z)=>{links.visible=y>Y-.169&&y<H+.611&&x<26.614&&x>-5.19&&z>39.57&&z<82.14});
 schedule(K,{
    key:'ese804',id:8,scope:group.name,base:Y,frame:room,seats:23,
    hours:[[9.5,10.75],[14.833,16.167]],stage:[7.745,Y+.006,.745],desk:1.134,screen:[7.59,Y+2.192,.061],
    label:/^804 会议室座位$/,speaker:5,shirt:0x533c36,aim:-1,
    assign(x,v,i,s){
       const [j,dir,col]=s.survey804,reserved=j===0||j===1&&dir===1&&col===0||j===4&&dir===-1&&col===0;
       const y=s.y-.476,edge=s.deskDist-.2625;
       return {weight:reserved?0:j===4?.692:1,notes:(j*4+col+dir)%6!==0?.532:0,
          pose:{floorY:y,kneeY:y+.707,deskY:y+.749,deskEdge:edge}}
    }
 },control);
 k.spawn('工学院北楼 · 804 会议室',[5.194,Y+1.651,8.897],[7.545,Y+2.027,.032],
    '环境科学与工程学院。讲台电脑可以翻页，把白板推到墙边后，用幕布右边的拉绳收放幕布。左边的壁控用来调节降雨量与地面留存量。','教室');
 k.spawn('北楼 804 · 演示台',[6.27,Y+1.538,1.988],[7.749,Y+1.264,1.239],
    '九点半和下午三点可听模拟课堂。按蓝键改变降雨量，按绿键改变地面留存量。','教室');
 return contact
}
