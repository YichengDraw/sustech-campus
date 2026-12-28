import {installCloseups,roofWorks} from './installation.js';
import {yard,roof,paths} from './works.js';
import {shop} from './shop.js';
import {fitout,details} from './fitout.js';
import {buildPlan} from './plan.js';
import {shell,silhouette} from './envelope.js';
import {stairs,bridge} from './circulate.js';
export function buildHospital(args){
 const T=args.THREE;
 let out={loose:new T.Group(),group:new T.Group(),colliders:[],interact:[],doors:[],spawns:[],seating:[],lights:[],lifts:[],toys:[],lod:[]};
 out.group.name='南方科技大学附属医院（校本部）· 在建';
 const {region,palette}=shop(args,out);
 let plans=[buildPlan(args.features.slice(0,2),true),buildPlan(args.features.slice(2),false)];
 for(let b of plans){
  const site=region(b,b.name+' · 室外施工');yard(site);paths(site,args.H);site.finish();
  const top=region(b,b.name+' · 屋面',b.west?460:360);roof(top);roofWorks(top);top.finish();
  const cut=b.west?342:264;
  const main=region(b,b.name+' · 主体结构',cut);shell(main);main.finish();
  const low=region(b,b.name+' · 远处轮廓');silhouette(low);low.finish();out.lod.push([low.group,b.origin,cut,true]);
  const rooms=region(b,b.name+' · 内装',b.west?195:152);fitout(rooms);details(rooms);rooms.finish();
  installCloseups(region,b);
  const detail=region(b,b.name+' · 楼梯',b.west?488:452);stairs(detail);detail.finish();
  const entry=b.entrances[0],p=entry.p(b.west?1.32:-1.25,b.west?-9.38:-10.8),d=entry.p(0,2);
  let [x,z]=b.world(...p),[u,v]=b.world(...d);
  out.spawns.push({name:'附属医院 · '+b.name+'入口',pos:[x,args.H(x,z)+1.65,z],target:[u,b.ground+3.42,v]});
 }
 const link=region(plans[0],'二楼连廊');bridge(link,plans[1]);link.finish();
 out.update=(dt,t,camera,night)=>{
  palette.light.emissiveIntensity=.65+night*1.2;
  palette.occupied.visible=palette.spill.visible=night>.01;
  palette.occupied.opacity=.91*night;
  palette.spill.opacity=.175*night;
  palette.pulse.color.setRGB(1.3+.9*Math.sin(t*4),.035,.001);
  for(let [o,[x,z],len,far=false,height=34] of out.lod){
   let near=(camera.position.x-x)**2+(camera.position.z-z)**2+(camera.position.y-height)**2<len*len;
   o.visible=far?!near:near
  }
 };
 return out
}
