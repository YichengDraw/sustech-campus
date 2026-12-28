import {Kit} from '../center/kit.js';
import {Skyline} from '../tanglang/highrise.js';
import {T,datum} from './buildings.js';
import {apartments} from './towers.js';
import {plazas} from './plazas.js';
import {gardens} from './gardens.js';
import {signal} from '../src/base.js';
import {school,neighbours} from './school.js';

// The district sits on a 30 m datum. The shared Tanglang material uses the
// original station elevation when it reconstructs the image in the windows.
function adapt(k,m){
 if(!m)return;
 const compile=m.onBeforeCompile;
 m.onBeforeCompile=(s,r)=>{
  compile.call(m,s,r);
  if(s.uniforms.urbanNight)s.uniforms.urbanNight=signal.night;
  s.fragmentShader=s.fragmentShader.replaceAll('+22.2-', '+'+datum.toFixed(1)+'-').replaceAll('yHit-22.2','yHit-'+datum.toFixed(1));
  // Remove the neighbouring district's opaque infill in the two glass gallery
  // strips. Each has a true overhanging plate and a recessed door wall here.
  s.fragmentShader=s.fragmentShader.replace('float balconyShadow=cEdge(p.y,.132','float balconyShadow=cEdge(p.y,.053');
 };
 m.customProgramCacheKey=()=> 'hanyuan-30a';
}
export function buildChangyuan(args){
 const k=new Kit({...args,ground:datum,denseLabels:true});
 k.group.name='长源 · 汉园茗院、长源小学与公园街口';
 k.H=args.H;k.cloudReflection=args.climate;
 const city=new Skyline(k,args.features);
 gardens(city);apartments(city);school(city);neighbours(city);plazas(city);
 // Shared trees have campus-only collision. These street and podium trunks
 // are beyond that extent and use this district's existing static mesh.
 for(const [x,z,t,h,w,y,solid] of k.extraTrees)if(solid&&t!==5&&x>948){
    const r=Math.min(.236,h*.0181);
    k.solidBox([x,z],y-datum+.179*h,1.779*r,.358*h,1.779*r);
 }
 const begin=k.group.children.length;
 city.finalize();
 const wall=k.group.children[begin],trim=k.group.children[begin+1];
 adapt(k,wall.material);
 const metal=trim.material,base=metal.onBeforeCompile;
 metal.onBeforeCompile=function(s,r){base.call(this,s,r);if(s.uniforms.metroNight)s.uniforms.metroNight=signal.night};
 metal.customProgramCacheKey=()=> 'hanyuan-plate30';
 wall.name='长源 · 窗户、玻璃与饰面';trim.name='长源 · 塔冠、阳台与金属饰条';
 // When the main renderer has no generated city proxy available, preserve
 // the actual crowns and window layouts across the 824 m transition.
 const far=new T.Group();far.name='长源 · 城市天际线';far.position.y=datum;
 for(let mesh of [wall,trim]){
   const o=mesh.clone();o.castShadow=false;o.receiveShadow=false;far.add(o);
 }
 for(const b of k.batches.values()){
   b.scope=b.zone.includes('题字')?620:b.zone.includes('平台')?830:b.zone.includes('小学')?690:293;
   if(b.cast)b.localShadows=true;
 }
 const stage=k.finish();
 return {...stage,far};
}
