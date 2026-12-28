// Seminar programme and campus-path exercise are original interactive content.
// Furniture, door order and fittings follow six published room photographs.
import {oriented} from '../../academic/frame.js';
import {schedule} from '../../science/activities.js';
import {section} from '../common.js';
import {Y,room,bounds,circuit,screen,H,R,lectern} from './room.js';
import {shell} from './shell.js';
import {surfaces} from './materials.js';
import {fittings} from './fittings.js';
import {chairs} from './chairs.js';
import {conference} from './table.js';
import {lesson} from './teaching.js';

export {finishCse} from './finish.js';
export function cseRoom(K,notices,actions){
 const k=oriented(K,room),atlas=surfaces(k);
 section(K,'443B 会议室 · 墙面与吊顶',bounds,Y,H+.184,18.73,g=>{
    shell(K,k,notices,actions);fittings(k,g,atlas,actions)
 });
 let ctrl;
 const group=section(K,'443B 会议室 · 讲席与旁听席',bounds,Y,H+.184,13.65,g=>{
    ctrl=lesson(k,g,atlas,actions);
    conference(k,atlas,ctrl);
    chairs(k,g)
 });
 schedule(K,{key:'cse443',id:17,frame:room,scope:group.name,base:Y,formal:true,x0:-R,
    seats:23,hours:[[9.257,10.466],[15.124,16.269],[19.15,20.45]],stage:[lectern.x,Y+.004,lectern.z-.405],
    screen:[screen.x,screen.y,screen.z],desk:lectern.h,aim:1,speaker:2,shirt:0x345977,label:/^443B (会议席|旁听席)$/,
    assign(x,z,serial,s){
       const [row,n]=s.cseSeat,y=s.y-.477;
       if(row<3){
          const empty=row===0&&n===0||row===1&&n>=6||row===2&&n===0;
          return {weight:empty?0:3.83,pose:{floorY:y,kneeY:y+.667,deskY:y+.742,deskEdge:s.cseEdge}}
       }
       return {weight:n===0||row===3&&n>=10||row===4&&n>=6?0:1.61,pose:{floorY:y}}
    }
 },ctrl);
 k.spawn('工学院南楼 · 443B 会议室',[2.172,Y+1.65,9.211],[.146,Y+1.668,.421],
    '从四层客梯经过橙色楼梯，右转到短廊尽头，推开 443B 后门。走到投影幕旁，左侧面板可以演算三座桥之间的最短路径。','教室');
 k.spawn('三座桥的最短路 · 443B',[-.976,Y+1.638,1.241],[-1.644,Y+1.361,.103],
    '用墙上的面板选择起点和终点，试试封闭一座桥，再按自动演示。右侧白板可以翻面查看解题步骤。','教室');
 return circuit
}

