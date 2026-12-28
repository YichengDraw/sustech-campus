import {glazing} from '../src/glazing.js';
import {folder,boardShade} from './roomItems.js';
import {groundFinishes} from './grounds.js';
import {offices} from './offices.js';
import {applySurfaces} from './radiance.js';
import {finishes} from './finishes.js';
import {reflection} from './mirror.js';
import {fieldCoords,grids} from './irradiance.js';
import {kit} from '../science/kit.js';
import {palette} from '../science/materials.js';
import {circulation} from '../science/circulation.js';
import {lightScene} from '../science/lighting.js';
import {buildings,A,B,C,D,oriented} from './frame.js';
import {research1} from './research1.js';
import {research2} from './research2.js';
import {amenities} from './props.js';
import {landscape} from './site.js';
import {roofscape} from './roofs.js';
import {distant} from './distant.js';

export function buildLabsWest(args){
 const T=args.THREE,ground=args.ground??22.15;
 const K=kit({...args,ground,frame:{name:'第一、第二科研楼 · 生物楼 · 台州楼',x:0,z:0,a:0}},palette(T,true));
 K.Y=(x,z)=>args.H?args.H(x,z)-ground:0;
 const m=K.mat;
 m.letters=m.sign.clone();m.letters.name='镂空楼名';m.letters.alphaTest=.37;
 // SUSTech-2018-425 specifies white LED modules behind dark green film.
 m.nameLight=m.letters.clone();m.nameLight.name='科研楼发光字面板';
 K.roomMotion=[];K.out.lifts=[];K.out.extraTrees=[];K.dynamic=[];K.rooms=[];K.rooftops=[]; finishes(K);offices(K);
 m.pier.color.setRGB(.764,.786,.805);
 // The external stair is open at the top. Give each riser and landing its own
 // bounce-light chart rather than applying the sheltered pavement response.
 m.stepStone=m.pave.clone();m.stepStone.name='楼梯防滑石材';
 m.stepStone.roughness=.735;m.stepStone.userData.cast=true;
 K.doors=circulation(K,{});
 const pieces=[];
 for(let t of buildings){
   let J=oriented(K,t),center=t.p(t.w*.5,t.d*.5),far=new T.Group();
   far.name=t.label+' · 简模';K.far.add(far);J.under(far,()=>distant(J));
   let body=J.zone(t.label,t.w*.5,t.d*.5,350,()=>{
      if(t===A)research1(J);else research2(J);
      roofscape(J)
   });
   pieces.push({body,center,far})
 }
 landscape(K);amenities(K);folder(K);
 const applyRain=groundFinishes(K);
 lightScene(K,args.data?.['west-light.bin'],{origin:[0,ground,0],c:1,s:0,fieldCoords,grids,key:'westLight',enclosed:['terracotta','acoustic','vinyl','stepStone']},reflection(K,args.data?.['west-probes.bin']));
 applyRain();
 const obj=K.finish();
 applySurfaces(K,args.data?.['west-radiance.bin']);
 boardShade(K);
 const dispose=obj.dispose;
 const releaseCoats=glazing([m.window],[
  [A.p(61.201,45.15),A.p(61.201,35.33),ground,ground+5.63,28,.135,.647,.153,.169],
  [B.p(77.935,35.03),B.p(77.935,2.549),ground,ground+4.53,32,.109,.611,.126,.16],
  ...[C,D].map(t=>[t.p(70.311,t.d-4.46),t.p(70.311,4.518),ground,ground+4.51,31,.145,.637,.158,.17])
 ]);
 for(let a of pieces){a.proxy=a.far.clone();a.proxy.visible=false;obj.group.add(a.proxy)}
 obj.dispose=()=>{releaseCoats();for(let t of K.dynamic)t.dispose();dispose()};
 obj.tick=(dt,t,x,y,z,night)=>{
   for(const step of K.roomMotion)step(dt);
   m.nameLight.color.setRGB(1+night*6.81,1+night*6.38,1+night*4.21);
   for(let {frame:F,g,x:l,z:b,u:r,v:e,y:lo,top:hi,northView} of K.rooms){
     let [u,v]=F.q(x,z);
     const seeWindow=northView&&v<b&&v>-44&&u>=l-22&&u<=r+22&&y<hi+14;
     g.visible=g.visible&&(seeWindow||(u>=l&&u<=r&&v>=b&&v<=e&&y>=lo&&y<=hi))
   }
   for(let {g,t} of K.rooftops)g.visible=g.visible&&y>t.levels[5]-2.618;
   for(let a of pieces){
     let near=Math.hypot(a.center[0]-x,a.center[1]-z,Math.max(0,y-25));
     a.body.visible=near<228;
     a.proxy.visible=!a.body.visible
   }
   for(let {pivot:g} of obj.doors){
     let p=g.position;g.visible=Math.abs(y-p.y)<6.18&&Math.hypot(x-p.x,z-p.z)<41.85
   }
 };
 return obj
}
