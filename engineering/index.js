import {universityRoad} from './universityRoad.js';
import {collectWindows} from '../science/droplets.js';
import {rooms as wetRooms} from './probes.js';
import {cseRoom,finishCse} from './cse/main.js';
import {mechRoom,finishTable} from './m529/main.js';
import {diffuseCove} from './e804/shell.js';
import {environmentRoom} from './e804/main.js';
import {lectures} from './courseLife.js';
import {courseNotice} from './courseArt.js';
import {northForum,stagePlate} from './northForum.js';
import {buildMae} from './mae/index.js';
import {northLabs} from './maeWing.js';
import {switches} from '../science/switches.js';
import {recordCeilings,fitReflections,engineeringFloors} from '../science/specular.js';
import {installLightMaps} from '../science/charts.js';
import {drumGarden} from './drum.js';
import {panels} from './panels.js';
import {workplace} from './workday.js';
import {closedRooms} from '../science/rooms.js';
import {reflection} from './mirror.js';
import {lightScene} from '../science/lighting.js';
import {fieldCoords} from './irradiance.js';
import {fixtures} from './fixtures.js';
import {garden} from './garden.js';
import {objects} from './props.js';
import {coffee} from './coffee.js';
import {collaboration} from './collaboration.js';
import {meeting} from './meeting.js';
import {textiles} from './furnishings.js';
import {auditorium} from './auditorium.js';
import {kit,PI} from '../science/kit.js';
import {palette} from '../science/materials.js';
import {frame,X,Z,C,S} from './frame.js';
import {circulation} from '../science/circulation.js';
import {signs} from './wayfinding.js';
import {connect} from './connect.js';
import {floors} from './floors.js';
import {facade} from './facade.js';

export function buildEngineering(args) {
 const k=kit({...args,frame},palette(args.THREE,true));
 const glassAtlas=reflection(k,args.data?.['engineering-probes.bin']);
 const weather=collectWindows(k,glassAtlas?.uniforms?.scProbeImages?.value,wetRooms,6,'工学院');
 recordCeilings(k);
 k.roofDetail=[];
 k.internal=[];
 const {mat,T}=k;
 mat.pier.side=T.DoubleSide;
 mat.glow.emissive.setHex(0xfff9e9);mat.glow.emissiveIntensity=4.17;
 for(const id of ['amber','crimson']){
   const coating=mat[id]=mat.inside.clone();
   coating.name=id==='amber'?'橙色烤漆':'酒红烤漆';
   coating.roughness=id==='amber'?.381:.213;
   coating.metalness=id==='amber'?.067:.19;
   coating.envMapIntensity=1.043;
   coating.onBeforeCompile=mat.inside.onBeforeCompile;
   coating.customProgramCacheKey=()=> 'engr_stair_enamel'
 }
 mat.coolPane=mat.window.clone();mat.coolPane.name='外窗镀膜';mat.coolPane.opacity=.366;
 mat.coolPane.side=T.FrontSide;mat.coolPane.envMapIntensity=.724;mat.coolPane.userData.order=2;
 mat.glass.color.setHex(0xe5ecee);
 closedRooms(k,{tint:[.855,.974,1.067],sky:.714,transmission:1.147,occupied:.938});
 workplace(k);
 const art=signs(k),doors=circulation(k,art);
 facade(k);
 connect(k,art,doors);
 floors(k,art,doors);
 textiles(k);auditorium(k,art,doors);meeting(k,art,doors);collaboration(k,art,doors);
 const P=objects(k);
 coffee(k,art,doors,P);
 garden(k,args,art);panels(k);fixtures(k,art,doors);drumGarden(k);
 P.book(2.865,33.851,157.983,.128,'工程设计讨论','#385c72','会议材料');
 P.book(8.084,.871,65.902,-.216,'结构与材料','#2b716e','研讨提纲');
 P.book(18.872,33.841,171.259,PI*.43,'梁的挠度','#624841','讲座笔记');
 const actions=[];
 const notices=courseNotice(k);
 northLabs(k,notices,doors,P);
 buildMae(k,art,doors,P,actions);
 const forum=northForum(k,notices,doors,P);
 lectures(k,forum);
 const room804=environmentRoom(k,notices,actions);
 k.out.tick=(dt,t,x,y,z,night)=>{
   k.spanUpdate?.(night);
   for(let fn of actions)fn(dt,t,x,y,z,night);
   const upper=x>.17&&x<23.39&&((z>40.36&&z<105.713)||(z>137.2&&z<192.063))&&y>8.2&&y<42.1;
   const inGallery=x>24.12&&x<97.49&&z>147.787&&z<153.549&&y>0&&y<10.55;
   for(const {pivot} of k.out.doors){
     const p=pivot.position;
     if(p.y>20&&Math.abs(y-p.y)>7.64||upper&&p.y<5.6||inGallery&&(p.z>157.852||p.z<108.01))pivot.visible=false
   }
   for(let g of k.roofDetail)g.visible=g.visible&&y>24&&!upper;
   for(let {g,test} of k.internal)g.visible=g.visible&&test(x,y,z)
 };
 const room529=mechRoom(k,notices,actions);
 const cse=cseRoom(k,notices,actions);
 switches(k,[stagePlate,room804,room529,cse,{name:'813 报告厅',range:[.53,137.101,17.36,153.826,33.068,37.147],
   display:[8.966,35.003,137.448,4.439],buttons:[[15.591,34.593,137.363,0],[17.139,35.273,149.695,-Math.PI*.5]]},
   {name:'812 会议室',space:{p:(u,v)=>[v,-u],a:Math.PI/2},range:[-162.108,.539,-153.943,13.748,33.084,37.011],
    display:[-157.981,35.01,.881,3.63,'meeting'],beam:36.261,buttons:[[-157.432,34.497,13.643,Math.PI]]}]);
 lightScene(k,args.data?.['engineering-light.bin'],{
   origin:[X,k.elevation,Z],c:C,s:S,fieldCoords,key:'engProbe',enclosed:['crimson','amber','acoustic','maeStone','maeResin','maeNavy','maeShell','forumNet','displayCells','boardGrid','meeTable','meeChrome','meeCloth','cseCarpet','cseOak','cseMetal','cseLeather']
 },glassAtlas);
 fitReflections(k,[
   ...engineeringFloors,[43.644,10.928,124.035,19.839,.078,3.859,.204],
   [86.497,.252,90.533,11.2,.078,3.859,.161],
   [105.073,.281,109.249,11.29,.078,3.859,.161],
   [9.432,12.611,12.711,77.962,42.078,45.197,.195],
   [.289,12.689,9.453,26.337,42.091,45.182,.147]
 ],23.5,{retain:true});
 fitReflections(k,[
    [.551,51.989,9.773,65.553,19.592,22.931,.215],
    [.514,52.489,10.401,66.631,33.092,36.441,.133],
    [43.736,.344,54.651,10.809,.098,3.746,.113],
    [54.791,.33,86.514,14.06,.098,3.803,.163],
    [109.284,.326,123.866,10.87,.098,3.803,.163]
 ],25.25,{id:'maeStone',scatter:1.36,gain:.367,retain:true});
 diffuseCove(k);
 fitReflections(k,[[.553,51.989,9.793,65.545,20.331,22.944,.216]],37.21,
    {id:'meeTable',gain:.598,scatter:.716,retain:true});
 finishTable(k);
 fitReflections(k,[[.319,180.044,10.418,186.228,15.769,18.4,.123]],32.79,
    {id:'cseOak',gain:.551,scatter:.891,retain:true});
 finishCse(k);
 fitReflections(k,[[.54,59.04,10.345,65.491,33.841,36.49,.126]],23.7,
    {id:'auburn',gain:.391,scatter:.74});
 universityRoad(k);
 return weather(installLightMaps(k,k.finish(),args.data?.['engineering-surface.bin'],{fixture:[1,.956,.883]}))
}
