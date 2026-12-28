import {collectWindows} from '../science/droplets.js';
import {rooms as wetRooms} from './probes.js';
import {medicalDay} from './activities.js';
import {switches} from '../science/switches.js';
import {recordCeilings,fitReflections} from '../science/specular.js';
import {floors} from './floor-reflections.js';
import {installLightMaps} from '../science/charts.js';
import {reflection} from './mirror.js';
import {partition,visibility} from './visibility.js';
import {doorPanels} from './doors.js';
import {fieldCoords,grids} from './irradiance.js';
import {lightScene} from '../science/lighting.js';
import {approach} from "./approach.js";
import {quadrangle} from "./quadrangle.js";
import {canteen} from "./dining.js";
import {residence} from "./housing.js";
import {upper} from "./upper.js";
import {museum} from "./museum.js";
import {teaching,lecture} from "./teaching.js";
import {publicLobby} from "./lobby.js";
import {bindings,reading} from "./library.js";
import {hall,auditorium} from "./hall.js";
import {objects} from "../academic/objects.js";
import {sessions} from "./sessions.js";
import {entrance,tileMix} from './south.js';
import {corridors} from './links.js';
import {podium} from './podium.js';
import {kit} from '../science/kit.js';
import {palette} from '../science/materials.js';
import {circulation} from '../science/circulation.js';
import {dials} from '../academic/av.js';
import {frame,X,Z,C,S,project,A,B,W,D,FL,H,core,bodies,oriented,WORLD,floor} from './frame.js';
import {finishesMed} from './surfaces.js';
import {envelope} from './envelope.js';
import {smooth} from './geometry.js';
export function buildMedicine(args){
 const k=kit({...args,ground:WORLD,frame},palette(args.THREE,true));
 const glassAtlas=reflection(k,args.data?.['medicine-probes.bin']);
 const weather=collectWindows(k,glassAtlas?.uniforms?.scProbeImages?.value,wetRooms,8,'医学院');
 recordCeilings(k);
 k.Y=(x,z)=>args.H?args.H(...project(x,z))-WORLD:0;k.internal=[];k.tickHooks=[];
 const art=finishesMed(k,args),doors=circulation(k,art);
 dials(k,args.climate);tileMix(art);
 const {area,ranges}=partition(k);
 area('教学区',[-101,-106,85,75],228,()=>{
   k.zone('医学院 · 教学楼和圆庭',0,-11,931,()=>{
     for(let b of bodies)envelope(k,b,doors,art);
     corridors(k,art);podium(k,art,doors)
   });
   k.under(k.far,()=>{
     for(let b of bodies)envelope(k,b,doors,art,true);
     corridors(k,art,true);podium(k,art,doors,true)
   })
 });
 area('南门',[-58,43,58,111],91,()=>{
   k.zone('医学院 · 南广场',0,63,345,()=>entrance(k,art));
   k.under(k.far,()=>entrance(k,art,true))
 });
 const controls=sessions(k,art),movables=objects(k,art);k.out.loose.name="医学院 · 书籍与用品";
 hall(k,art,doors,controls[0]);
 bindings(k,art);reading(k,art,movables);
 publicLobby(k,art,movables);
 teaching(k,art,doors,controls,movables);
 museum(k,art,doors,controls[2]);
 upper(k,art,movables);
 area('生活区',[-89,-291,43,-145],99,()=>{
   residence(k,art,doors,movables);
   canteen(k,art,doors,movables)
 });
 area('宿舍庭院',[-82,-261,39,-149],81,()=>quadrangle(k,art));
 area('林荫道',[-51,-161,68,-50],89,()=>approach(k,art));
 for(let lift of k.out.lifts)if(Math.abs(lift.levels[0]-WORLD-floor(0))<.01)lift.floorNames=lift.levels.map((_,i)=>i?i+"F":"B1");
 medicalDay(k,controls);
 switches(k,[
   {name:'医学院报告厅',space:auditorium,range:[-5.222,0,5.222,14.588,FL-.024,FL+H-.432],slope:.341,
     display:[0,FL+2.463,.239,5.816,controls[0].id],buttons:[[-3.808,FL+1.608,.112]]},
   {name:'阶梯教室',space:lecture,range:[-7.289,0,7.289,18.436,FL-.018,FL+H-.287],beam:FL+2.476,
     display:[0,FL+2.36,.263,6.025,controls[1].id],buttons:[[-5.547,FL+1.376,.103]]}
 ]);
 lightScene(k,args.data?.['medicine-light.bin'],{
   origin:[X,WORLD,Z],c:C,s:S,fieldCoords,grids,key:'medicineProbe',enclosed:['acoustic','eve']
 },glassAtlas);
 fitReflections(k,floors,13.5);
 const out=installLightMaps(k,k.finish(),args.data?.['medicine-surface.bin']);
 smooth(k);
 const updateDoors=doorPanels(k),visible=visibility(k,ranges);
 out.tick=(dt,time,x,y,z)=>{
   k.clockTime.value=time;
   k.advanceClock();
   for(let fn of k.tickHooks)fn(dt);
   updateDoors();
   visible(x,y,z)
 };
 return weather(out)
}
