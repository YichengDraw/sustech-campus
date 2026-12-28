import {T,D,H,PI,spawn,landmarkGroup} from './base.js';
import {newFacade,generic} from './facades.js';
import {distantSkin} from './distant.js';
import {modules} from './features.js';
const districts=[
 ['library','buildLibrary',510,'533170974'],
 ['science','buildScience',826,'18716462'],
 ['center','buildCenter',800,'12480428 710848316 710848322 710848317 710848314'],
 ['hanyong','buildHanyong',541,'876065295 695571958 755562230 695571957'],
 ['gym','buildGym',276,'638398880 1425706234 533171008'],
 ['lakeside','buildLakeside',755,'533171021 533171022 533171023 533171024 533171025 533171026 533171027 533171028 533171029 533171030'],
 ['collegeLife','buildCollegeLife',730,'695571949 695571950 695571951 695571952 695571953 695571954 695571955 695571956 919044335'],
 ['hall','buildHall',622,'736809369'],
 ['medicine','buildMedicine',740,'med-a med-b med-c med-d med-link-ab med-link-ab2 med-link-bc med-link-cd med-dorm-n med-dorm-e med-dorm-w med-dorm-s med-dining'],
 ['hui','buildHui',730,'755112934 638544892 638544891 638544888 638544889 638544890 638544887 638544884 638544881 638544900 638544899 638544896 638544897 638544894 638544898 638544893'],
 ['thirdLab','buildThirdLab',877,'1506997102 1506997103 1419316420'],
 ['staffHome','buildStaffHome',831,'teacher-pre teacher-1b teacher-3 teacher-4 teacher-2 teacher-1a teacher-svc'],
 ['annex','buildAnnex',865,'1470235326 1470235327'],
 ['hospital','buildHospital',1172,'1470235328 1470235329 1470235330 1470235331'],
 ['tanglang','buildTanglang',2900,''],
 ['ecology','buildEcology',1e6,''],
 ['grove','buildGrove',1e6,''],
 ['greenway','buildGreenway',1e6,'1427697259 1427697260'],
 ['changyuan','buildChangyuan',824,'1089345931 1089345932 1089345933 1089345934 1089345935 1089345936 1089345937 1089345938 1089345939 1089345940 1089345941'],
 ['oldCampus','buildOldCampus',533,'755562229'],
 ['second','buildSecond',610,'18716485 533170977'],
 ['labsWest','buildLabsWest',736,'533170978 533170979 533170980 533170981'],
 ['gardens','buildGardens',972,'580408293 628933252 628933253 638398293 638398294 638398295 638398296 638398876 638398877 638398878 638398879 663702943 927418784 927418785'],
 ['faculty','buildFaculty',756,'727355596 727355597 727355598 727355599 727355600 727355601 727355602 727355603 727356943 927438471 927438472 927438473 927438474 927438475 927438476'],
 ['academic','buildAcademic',640,'703098288 703098290'],
 ['engineering','buildEngineering',728,'695571961 695571962 927400201 927400198']
];
function params(d){
 return {id:d.id,k:d.k,footprint:d.rings[0],holes:d.rings.slice(1),height:d.h,base:d.base,levels:d.n,name:d.name,aliases:d.aliases||[],ground:d.y+(d.k==='533170974'?.5:0),center:d.c}
}
export function integrate(name,result,where,parent,climate,distance=560){
 const {group,colliders=[],doors=[],spawns=[],seating=[],interact=[]}=result;
 group.name=group.name||name;parent.add(group);group.updateMatrixWorld(true);
 for(let o of colliders)D.colliders.push(o);
 for(let d of doors)D.doors.push(d);
 for(let o of result.kinematics||[])D.kinematics.push(o);
 if(result.loose)parent.add(result.loose);
 D.liftSpecs.push(...(result.lifts||[]));D.basketball.push(...(result.basketball||[]));
 (D.bikeBays??=[]).push(...(result.bikeBays||[]));
 (D.extraTrees??=[]).push(...(result.extraTrees||[]));
 for(let o of result.lights||[])D.lights.push(o);
 for(let o of result.toys||[])D.toys.push(o);
 for(let s of seating)D.seats.push(s);
 for(let s of interact)D.sensors.push(s);
 for(let o of spawns)D.spawns.push({...o,kind:o.kind||'建筑',district:name});
 D.landmarks.push({name,group,result,where});
 if(result.update)D.updates.push((...v)=>{if(group.visible)result.update(...v);else result.updateFar?.(v[3])});
 for(let d of where)D.landmarkIDs.add(d.k);
 if(distance<1e5){
  let [x,z]=where[0].c;
  // Lynn's own skyline keeps every louvre at its actual 3-D angle.
  // Its light through the deep reveals varies with the view direction.
  const shell=(name==='library'&&result.far&&result.updateFar)?result.far:distantSkin(name);
  if(shell){parent.add(shell);landmarkGroup(shell,x,z,1e6,distance);}
  else if(!result.far){
   let far=new T.Group();parent.add(far);
   let g=newFacade(far,climate);
   for(let d of where)generic(far,g,d,{farOnly:true,collision:false});
   g.finish();
   landmarkGroup(far,x,z,1e6,distance);
  }else{parent.add(result.far);landmarkGroup(result.far,x,z,1e6,distance)}
  landmarkGroup(group,x,z,distance);
 }
 if(__DEV__)console.log('landmark',name,'meshes',group.children.length,'shapes',colliders.length,'doors',doors.length,'seats',seating.length,'spots',spawns.length)
}
export async function landmarks(root,climate,stage){
 const phases={
  science:[20,'搭建理学院'],center:[23,'布置一丹图书馆和教学空间'],
  hanyong:[26,'沿山坡展开书院'],gym:[28,'铺设田径场和泳道'],
  collegeLife:[31,'布置餐厅和书院活动室'],medicine:[33,'搭建医学院'],
  thirdLab:[35,'搭建科研楼和连廊'],tanglang:[37,'载入塘朗街区'],
  ecology:[38,'还原河岸浅滩和水鸟'],greenway:[40,'铺设山间步道'],
  second:[42,'布置第二教学楼和检测中心'],labsWest:[44,'布置创新广场和实验空间'],
  gardens:[46,'搭建欣园和荔园'],academic:[48,'布置学术交流空间'],engineering:[50,'搭建工学院']
 };
 for(let [name,fn,distance,ids] of districts){
  if(!modules[name]?.[fn])continue;
  if(stage&&phases[name])await stage(...phases[name]);
  const started=performance.now();
  let keys=name==='tanglang'?modules[name].ids||[]:ids.split(' ');
  let ds=keys.map(k=>D.g.buildings.find(d=>d.k===String(k))).filter(Boolean);
  let features=ds.map(params);
  let result=await modules[name][fn]({...features[0],features,THREE:T,assets:D.assets,textures:D.tex,data:D.data,lightData:D.data['lynn-light.bin'],H,climate,land:D.land});
  integrate(name,result,ds,root,climate,distance);
  if(__DEV__)console.log('built',name,Math.round(performance.now()-started));
 }
}

