import {schedule} from '../science/activities.js';
import {FL} from './frame.js';
import {auditorium,seatsStart,rowPitch} from './hall.js';
import {lecture} from './teaching.js';
export function medicalDay(k,controls){
 const h=FL+.227;
 for(const panel of k.out.interact)
    if(panel.action===controls[1].next&&panel.label==='切换报告厅演示')panel.label='切换阶梯教室课件';
 schedule(k,{
    id:1,key:'medAuditorium',hours:[[9.5,10.66],[14.5,15.9],[18.83,20.1]],scope:'医学院 · 报告厅和报告厅门厅',
    frame:auditorium,x0:-auditorium.w/2,base:FL,stage:[2.182,h+.008,1.649],screen:[0,FL+2.46,.23],
    label:/^(坐下听报告|讲台座位)$/,furniture:k.hallFurniture,seats:52,speaker:2,shirt:0x435664,aim:-1,
    assign(x,z,i,s){
       if(z<2){
          const y=s.y-.481;
          return {weight:0,pose:{floorY:y,kneeY:y+.6695,deskY:y+.7665,deskEdge:.3645}}
       }
       const r=Math.round((z-seatsStart)/rowPitch),u=Math.abs(x);
       const reserved=r===9||u>2.4&&u<5.04||r===0&&u>1.8;
       const weight=(u<2.5?1.4:.489)*(r===0?.34:1-.079*Math.abs(r-5));
       return {weight:reserved?0:weight,pose:{floorY:s.y-.49}}
    }
 },controls[0]);
 schedule(k,{
    id:2,key:'medLecture',hours:[[8.25,9.75],[10.34,11.87],[14.35,15.62],[16.1,17.67]],scope:'医学院 · 北翼阶梯教室',
    frame:lecture,x0:-lecture.w/2,base:FL,stage:[2.185,FL+.222,1.403],screen:[0,FL+2.365,.26],
    label:/^阶梯教室$/,seats:47,speaker:6,shirt:0xa6bcc8,aim:-1,
    assign(x,z,i,s){
       const y=s.y-.49;
       const r=Math.round((z-4.956)/1.203),col=Math.round((x-Math.sign(x)*2.679)/.577)+3;
       const reserved=r===10||col===6||col===0||r===0&&x>0;
       const notes=!(r%4===0&&col===3)&&!(r%5===1&&col===1)&&!(r===0&&col>4);
       return {weight:reserved?0:1-.087*Math.abs(r-5),notes:notes?.501:0,
         pose:{floorY:y,kneeY:y+.702,deskY:y+.76,deskEdge:.3105}}
    }
 },controls[1])
}
