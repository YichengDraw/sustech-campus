import {academicDay} from './activities.js';
import {atriumDaylight} from './details.js';
import {switches} from '../science/switches.js';
import {R101,R201,R209,Y1,Y2} from './officeData.js';
import {recordCeilings,fitReflections} from '../science/specular.js';
import {floors} from './floor-reflections.js';
import {installLightMaps} from '../science/charts.js';
import {visibility} from './visibility.js';
import {reflection} from './mirror.js';
import {lightScene} from '../science/lighting.js';
import {fieldCoords,grids} from './irradiance.js';
import {dials} from "./av.js";
import {office} from "./office.js";
import {salons} from "./salons.js";
import {sessions} from "./presentation.js";
import {objects} from "./objects.js";
import {hall101,B101} from "./b101.js";
import {entrance} from "./entrance.js";
import {courts} from './courts.js';
import {transplant} from './landscape.js';
import {pavilions} from './pavilions.js';
import {kit} from '../science/kit.js';
import {palette} from '../science/materials.js';
import {circulation} from '../science/circulation.js';
import {frame,X,Z,C,S,project,G} from './frame.js';
import {finishes} from './finishes.js';
import {wings} from './wings.js';

export function buildAcademic(args){
 const named=args.features?.find(b=>String(b.id??b.k).endsWith('703098288'));
 const ground=named?.ground??args.ground;
 const k=kit({...args,ground,frame},palette(args.THREE,true));
 recordCeilings(k);
 k.Y=(x,z)=>args.H?args.H(...project(x,z))-ground:0;k.internal=[];
 const art=finishes(k),doors=circulation(k,art);
 k.registry=doors;
 transplant(k,args);
 dials(k,args.climate);
 const human=k.zone('人文 · 双坡屋面及三院',20,0,848,()=>{
   wings(k,art,doors);
   pavilions(k,art,doors);
   courts(k);entrance(k,art)
 });
 const controls=sessions(k),items=objects(k,art);
 hall101(k,art,controls,items);
 salons(k,art,items);
 const o=office(k,art,doors,controls,items);
 const lower=new k.T.Group();lower.name='人文 · 远景';
 k.far.add(lower);
 k.under(lower,()=>{wings(k,art,doors,true);pavilions(k,art,doors,true)});
 academicDay(k,controls);
 switches(k,[
   {name:'B101 报告厅',space:B101,range:[0,0,B101.w,B101.d,G-.015,G+3.561],
     display:[3.51,G+1.784,.217,3.166,controls[0].id],buttons:[[.691,G+1.338,.174]]},
   {name:'101 会议室',space:R101,range:[0,0,R101.w,R101.d,Y1-.019,Y1+4.161],
     display:[R101.w/2,Y1+2.237,.355,4.867,controls[1].id],buttons:[[1.031,Y1+1.296,.262]]},
   {name:'201 会议室',space:R201,range:[0,0,R201.w,R201.d,Y2-.018,Y2+5.168],
     display:[R201.w/2,Y2+2.856,.355,5.413,controls[2].id],buttons:[[2.801,Y2+1.298,.263]]},
   {name:'209 会议室',space:R209,range:[0,0,R209.w,R209.d,Y2-.017,Y2+3.808],
     display:[R209.w/2,Y2+1.984,.355,3.736,controls[3].id],buttons:[[.574,Y2+1.285,.264]]}
 ]);
 atriumDaylight(k);
 lightScene(k,args.data?.['academic-light.bin'],{
   origin:[X,k.elevation,Z],c:C,s:S,fieldCoords,grids,key:'acadProbe',enclosed:['acoustic','eve']
 },reflection(k,args.data?.['academic-probes.bin']));
 const tables=[[R101,Y1,4.146],[R201,Y2,5.151],[R209,Y2,3.797]].map(([f,y,h])=>
    [.04,.128,f.w-.043,f.d-.127,y+.777,y+h-.33,.184,f.x,f.z,f.a]);
 fitReflections(k,tables,34.75,{id:'auburn',gain:.246,scatter:1.56,retain:true});
 fitReflections(k,floors,16.5);
 const out=installLightMaps(k,k.finish(),args.data?.['academic-surface.bin']);
 const show=visibility(k,[{body:human,reduced:lower,x:20,z:0},o]);
 out.tick=(dt,time,x,y,z)=>{
   k.clockTime.value=time;
   k.advanceClock();
   out.galleryTick?.(dt,x,y,z);
   show(x,y,z)
 };
 return out
}
