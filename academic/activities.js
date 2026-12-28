import {conferenceDetail} from './conferenceDetail.js';
import {schedule} from '../science/activities.js';
import {B101} from './b101.js';
import {G} from './frame.js';
import {R101,R201,R209,Y1,Y2} from './officeData.js';

// The centre aisles and the remote controls are kept open. A visitor who
// takes a seat before a meeting retains the seat for the whole session.
export function academicDay(k,controls){
 conferenceDetail(k,controls);
 schedule(k,{
    id:3,key:'humanities',hours:[[9.25,10.5],[15,16.32],[19.13,20.42]],
    frame:B101,scope:'B101 · 96 席',podium:'B101 · 屏幕和讲台',base:G,
    stage:[1.097,G+.016,.948],desk:1.034,screen:[3.51,G+1.784,.21],
    label:/^(报告厅前排|坐下听讲|讲者座位)$/,seats:52,speaker:1,shirt:0x726675,
    assign(x,z,i,s){
       if(z<2){
          const y=s.y-.516;
          return {weight:1e6,focus:[3.57,G+1.24,8.57],pose:{floorY:y,kneeY:y+.6965,deskY:y+.752,deskEdge:.428}}
       }
       const y=s.y-.483;
       if(z<4){
          return {weight:Math.abs(x-B101.w/2)>1.5?0:6,pose:{floorY:y,kneeY:y+.6965,deskY:y+.752,deskEdge:.331}}
       }
       const r=Math.round((z-5.294)/1.1),v=Math.abs(x-B101.w/2);
       return {weight:v<.92||r===8?0:1-.13*Math.abs(3.76-r),pose:{floorY:y}}
    }
 },controls[0]);
 const rooms=[
   [R101,Y1,'office101',4.867,2.237,2.634,10,[[9.1,10.4],[14.85,16.04]],3,0x354453],
   [R201,Y2,'office201',5.413,2.856,1.697,12,[[10.48,11.75],[13.833,15.18]],8,0xc3d2d1],
   [R209,Y2,'office209',3.736,1.984,null,14,[[8.53,9.87],[15.17,16.76],[18.367,19.53]],5,0x758998]
 ];
 for(const [i,[f,y,key,width,head,z,seats,hours,speaker,shirt]] of rooms.entries()){
    const stage=z?[f.w/2-width/2-1.137,y+.017,z-.57]:[1.161,y+.018,.873];
    for(const panel of k.out.interact){
       if(panel.action!==controls[i+1].next)continue;
       if(panel.label==='切换报告厅演示')panel.label='切换讲台投影';
       else panel.label=panel.label.replace(/(\d)演示/,'$1 演示')
    }
    const banks=[{depth:.53},{depth:.53},{depth:.53}];
    schedule(k,{
      id:4+i,key,hours,frame:f,scope:f.label+' · 会场',base:y,formal:true,
      stage,screen:[f.w/2,y+head,.36],label:/^(会议席|主持席)$/,seats,speaker,shirt,
      assign(x,v,j,s){
         const row=[11,8,10][i],side=j<row*2,q=j%row;
         const edge=side?.357:i===0?.327:.369;
         s.rowBank=banks[Math.floor(j/row)];s.rowIndex=q;
         // Leave the seats at the short ends empty, as in the room photos.
         const focus=j%3===1?[f.w/2+.737,y+1.247,f.d*.63]:null;
         const reserved=!side||q===2&&j>=row||q===row-3&&j<row||
                     i!==1&&(q===0||q===row-1)||
                     i===0&&Math.abs(v-8.847)<.4||i===1&&Math.abs(v-7.756)<.39;
         const floor=s.y-.487;
         return {weight:reserved?0:1,
            pose:{floorY:floor,kneeY:floor+.658,deskY:floor+.777,deskEdge:edge},focus}
      }
    },controls[i+1]);
 }
}
