// Meeting room 529. Scene geometry follows the three engineering department
// views in qa/m529. Position on the fifth floor and teaching programme are estimates.
import {oriented} from '../../academic/frame.js';
import {schedule} from '../../science/activities.js';
import {section} from '../common.js';
import {room,Y,U,H,L,R,D,screen,circuit,bounds,podium} from './room.js';
import {finishes} from './material.js';
import {fittings} from './fixtures.js';
import {envelope} from './shell.js';
import {chairs} from './seats.js';
import {conferenceTable} from './conference.js';
import {lecture} from './lesson.js';

export {finishTable} from './material.js';
export function mechRoom(K,notices,actions){
 const k=oriented(K,room),atlas=finishes(k);
 section(K,'529 会议室 · 灯槽与墙面',bounds,Y,U+.167,14.614,g=>{
   envelope(K,k,notices);fittings(k,g,atlas,actions)
 });
 let ctrl;
 const group=section(K,'529 会议室 · 长桌和讲台',bounds,Y,U+.167,12.061,g=>{
   ctrl=lecture(k,atlas,actions);
   conferenceTable(k,g,atlas,ctrl);
   chairs(k)
 });
 schedule(K,{key:'mee529',id:12,frame:room,scope:group.name,base:Y,formal:true,x0:-L,
    seats:21,hours:[[10.134,11.428],[15.183,16.391],[18.616,19.834]],stage:[podium.x,Y+.004,podium.z-.491],
    screen:[0,screen.y,screen.z],desk:1.182,aim:1,speaker:4,shirt:0x48515d,label:/^529 (会议席|旁听席)$/,
    assign(x,z,serial,s){
       const [row,n]=s.seat529;
       if(row<4){
          const y=s.y-.483,open=row>1||row===1&&n<=1||row===0&&n>=6;
          return {weight:open?0:3.71,pose:{floorY:y,kneeY:y+.668,deskY:y+.739,deskEdge:s.edge529}}
       }
       return {weight:row===4||n>7||n===0?0:1,pose:{floorY:s.y-.474}}
    }
 },ctrl);
 k.spawn('工学院北楼 · 529 会议室',[2.682,Y+1.659,8.939],[.027,Y+1.539,.373],
    '机械与能源工程系的会议室。沿桌边走近话筒，可切换发言指示灯。按讲台电脑切换演示，屏幕右侧壁控能调节两段机械臂。','教室');
 k.spawn('北楼 529 · 机械臂演示',[3.492,Y+1.634,1.478],[3.264,Y+1.353,.07],
    '按蓝色面板两端的加减号，每次调整关节 15°。移动手爪碰到黄圈，手爪就会变成绿色。','教室');
 return circuit
}
