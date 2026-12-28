import * as T from 'three';
import {D} from '../src/base.js';
import {roomLight} from '../center/surfaceLight.js';
import {coatFloor,polishPlanes} from '../center/polished.js';
import {createRoomReflections} from '../library/reflection-kit/material.js';
import {layout} from './hui-probes.js';
import {patches} from './hui-floor.js';

// Three scene settings, wired to the push-buttons alongside each room door.
export function switchboard(q){
 const {k,w,L,B:y}=q,xx=w-.124,z=L-.497;
 q.mode=0;q.intensity=1;q.back=1;
 q.ctr(xx,y+1.232,z,.056,.186,.269,0x737879,'trim');
 for(let i=0;i<3;i++){
  q.ctr(xx-.036,y+1.225,z+(i-1)*.078,.024,.132,.071,i===0?0xeff1eb:0xdcdad1,'read');
  q.ctr(xx-.05,y+1.251,z+(i-1)*.078,.004,.006,.038,0x649a87,'line');
 }
 const print=q.type==='print';
 const labels=print?['关闭灯光','打开灯光']:['切换投影照明','关闭灯光','打开灯光'];
 k.action(q.p(xx-.061,z),y+1.231,()=>labels[q.mode]+' · '+q.banner,()=>{
  q.mode=(q.mode+1)%labels.length;
  D.sound?.projector?.(q.mode===0);
  return q.mode===0?'室内照明已开':q.mode===1&&!print?'已调暗幕布前的灯，后排保留书写照明':'室内照明已关';
 },1.514);
}
const sampleRoom=`
 // roomA = centre and half-width ; roomB = local yaw and size.
 // roomC = lamps in the front/rear, glazing and projector strength.
 uniform vec4 roomA[4],roomB[4],roomC[4];
 uniform int roomsOpen;
 vec4 readRoom(vec3 p){
  vec4 T=vec4(1.,0.,0.,0.);
  for(int i=0;i<roomsOpen;i++){
   vec3 r=p-roomA[i].xyz;
   vec4 b=roomB[i];
   if(r.y<-.039||r.y>b.w+.089)continue;
   vec2 v=mat2(b.x,b.y,-b.y,b.x)*r.xz;
   float w=abs(roomA[i].w);
   if(abs(v.x)>w+.029||v.y<.026||v.y>b.z-.039)continue;
   float front=smoothstep(.247,.599,v.y/b.z);
   vec4 state=roomC[i];
   T.x=mix(state.x,state.y,front);
   float depth=max(0.,(roomA[i].w<0.?-v.x:v.x)+w);
   float distanceToWindow=depth+.56*max(0.,.748-r.y);
   float daylight=exp(-.274*distanceToWindow);
   T.y=(daylight+(state.z<0.?exp(-.339*(b.z-v.y))*.636:0.))*abs(state.z);
   float screen=exp(-.332*max(v.y-.49,0.))*state.w;
   T.z=screen*exp(-.182*max(abs(v.x)-1.464,0.)-.192*abs(r.y-1.627));
   T.w=state.z<0.?2.:1.;
   return T;
  }
  return T;
 }`;
const litRoom=`
 vec4 nearRoom=readRoom(vHuiPos);
 if(nearRoom.w>.5){
  float lum=nearRoom.x;
  float keyLight=(1.-huiNight)*nearRoom.y*(.599+.33*nWorld.y);
  float bounceScale=visibility*huiMat;
  vec3 backWash=vec3(.699,.802,1.)*keyLight;
  vec3 screenWash=vec3(.849,.929,1.)*nearRoom.z*.283;
  float dimmer=.004+.996*lum;
  float upward=smoothstep(.73,1.,-nWorld.y)*lum;
  totalEmissiveRadiance=totalEmissiveRadiance*mix(vec3(1.),vec3(1.01,1.087,1.223),upward)*dimmer;
  totalEmissiveRadiance+=diffuseColor.rgb*bounceScale*(backWash+screenWash);
  if(nearRoom.w>1.5){
   vec3 power=vec3(.997,1.,1.037)*(.25+.12*huiNight)*lum;
   power+=vec3(1.,.986,.947)*keyLight*.877;
   totalEmissiveRadiance+=diffuseColor.rgb*power*(.683+.317*visibility);
  }
  reflectedLight.indirectDiffuse*=mix(mix(vec3(.16,.187,.26),vec3(.911),clamp(keyLight,0.,1.)),vec3(1.),lum);
  reflectedLight.indirectSpecular*=.107+.893*lum;
 }`;
function areaLight(k){
 const uniforms={roomsOpen:{value:0}};
 for(const key of ['roomA','roomB','roomC'])uniforms[key]={value:Array.from({length:4},()=>new T.Vector4())};
 const units=k.publicUnits.map(q=>{
  const mirrored=q.frontOpposite, a=q.a+(mirrored?Math.PI:0);const [x,z]=q.p(0,mirrored?q.L:0);
  const day=({stat:.024,tree:.062,design:.633,mee:.751,print:.512,forum:.382})[q.type]??1;
  return {q,day,base:new T.Vector4(x,k.ground+q.B,z,mirrored?-q.w:q.w),rect:new T.Vector4(Math.cos(a),Math.sin(a),q.L,q.Y-q.B)};
 });
 k.updaters.push((dt,t,camera)=>{
  let n=0;
  for(const {q,base,rect,day}of units){
   const bright=q.mode===0,dim=q.mode===1&&q.type!=='print',mix=1-Math.exp(-dt*11.31);
   q.intensity+=mix*((bright?1:dim?.015:0)-q.intensity);
   q.back+=mix*((bright?1:dim?.431:0)-q.back);
   if(!k.zones['space'+q.type]?.visible||n>=4)continue;
   uniforms.roomA.value[n].copy(base);
   uniforms.roomB.value[n].copy(rect);
   uniforms.roomC.value[n].set(q.intensity,q.back,q.daylight?-q.daylight:day,k.presenters?.[q.type]?.power()??0);
   n++;
  }
  uniforms.roomsOpen.value=n;
 });
 const lamp=k.mm.lamp;
 lamp.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms);
  s.vertexShader='varying vec3 hubLamp; varying float hubSize;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 a=vec4(transformed,1.);
   hubSize=1.;
   #ifdef USE_INSTANCING
    a=instanceMatrix*a;
    hubSize=length(instanceMatrix[0].xyz);
   #endif
   hubLamp=(modelMatrix*a).xyz;
  `);
  s.fragmentShader='varying vec3 hubLamp; varying float hubSize;\n'+sampleRoom+'\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec4 station=readRoom(hubLamp);
   float outputPower=station.x;
   if(hubSize<.109&&station.w>.5)outputPower=12.*min(1.,station.z*4.);
   totalEmissiveRadiance*=vec3(2.117,2.598,3.27)*outputPower;
   diffuseColor.rgb*=.097+.903*outputPower;
  `);
 };
 lamp.customProgramCacheKey=()=>'hui-dimmers-2';
 if(!k.bakedTextures)return;
 for(const key of ['wood','read','render','cleanTile','veneer','textile','seat','alum','trim','desk','pane','lining','fibre','percale','solid','pole','ceiling','rib','carpet','silver','rubber','books','officeChair','glass','whiteboard','meshSeat','blinds']){
  const m=k.mm[key];if(!m?.isMeshStandardMaterial)continue;
  const prev=m.onBeforeCompile,key0=m.customProgramCacheKey();
  m.onBeforeCompile=function(s,r){
   prev.call(this,s,r);if(!s.fragmentShader.includes('float lamp=pow'))return;
   Object.assign(s.uniforms,uniforms);
   s.fragmentShader=sampleRoom+'\n'+s.fragmentShader.replace('vec3 totalDiffuse =',litRoom+'\nvec3 totalDiffuse =');
  };
  m.customProgramCacheKey=()=>key0+'-dimming-3';
 }
}
// The line lights at 2.19 m and 2.22 m run along the width of each
// service bay. Integrate the two diffuse strips along their local x axis.
function serviceLights(k){
 if(!k.kitchen||!k.bakedTextures)return;
 const f=k.kitchen;
 const o=f.p(0,0);
 const room={value:new T.Vector3(o[0],k.ground+f.b,o[1])};
 const depth={value:new T.Vector2(Math.sin(f.a),Math.cos(f.a))};
 for(const key of ['hatch','food']){
  const mat=k.mm[key],prev=mat.onBeforeCompile,cache=mat.customProgramCacheKey();
  mat.onBeforeCompile=function(s,r){
   prev.call(this,s,r);
   s.uniforms.kitchenO=room;s.uniforms.kitchenZ=depth;
   s.fragmentShader='uniform vec3 kitchenO;uniform vec2 kitchenZ;\n'+s.fragmentShader.replace('vec3 totalDiffuse =',`
    vec3 wallP=vHuiPos-kitchenO;
    vec2 plate=vec2(dot(kitchenZ,wallP.xz),wallP.y);
    vec2 localN=vec2(dot(kitchenZ,nWorld.xz),nWorld.y);
    vec3 gain=vec3(.173,.21,.249);
    for(int j=0;j<2;j++){
     vec2 toLight=(j==0?vec2(-4.578,2.189):vec2(-6.171,2.222))-plate;
     float dd=dot(toLight,toLight);
     float up=max(.0,toLight.y*inversesqrt(dd+.019));
     float softSpot=(up*up+.11)*max(.0,dot(localN,toLight)*inversesqrt(dd+.03));
     gain+=mix(vec3(1.922,1.733,1.501),vec3(1.17,1.27,1.43),float(j))*softSpot/(.694+dd);
    }
    float board=smoothstep(2.294,2.389,plate.y)*smoothstep(-4.363,-4.268,plate.x);
    gain+=vec3(1.021,.916,.899)*board;
    totalEmissiveRadiance+=diffuseColor.rgb*gain;
   `+'\nvec3 totalDiffuse =');
  };
  mat.customProgramCacheKey=()=>cache+'-kitchen';
 }
}
export function lightRooms(k){
 const mm=k.mm;
 roomLight(k,patches,
  [1.874,1.977,1.736,1.825,1.957,1.829,1.812,1.817,1.939,2.355,1.965,1.773,1.876,2.262,2.789,1.37,3.63,1.156,1.277,1.162,1.149,1.254,1.148,1.236,2.201,2.303,2.375,2.242,2.372,2.331,2.353,2.38],
  {default:.293,11:.336,14:.271,16:.31});
 areaLight(k);serviceLights(k);
 const mirror=createRoomReflections({THREE:T,assets:k.assets,layout});
 const list=(a,b=0)=>Array.from({length:a},(_,i)=>i+b);
 const board=[0,1,3,4,5,7,8,9,17],tile=[3,4,5,6,7,8,9,10,11,14,16,17,...list(10,19)];
 const use=(key,type,rooms,reach,distance,strength,grazing,blur)=>mirror.apply(mm[key],{type,rooms,reach,distance,strength,grazing,blur});
 use('wood','wood',board,.45,18,.081,.258,1.963);
 use('desk','wood',list(18),.471,18,.068,.212,2.04);
 use('cleanTile','floor',tile,.364,28,.091,.337,1.331);
 use('veneer','floor',[0,1,2,15],.489,27,.086,.296,1.723);
 use('glass','glass',list(18),.582,26,.292,.363,.819);
 use('glaze','glass',[...board,16,18,...list(10,19)],.592,26,.336,.384,.88);
 use('alum','metal',list(18),.47,17,.143,.256,1.927);
 use('hatch','metal',[16,17],.38,14,.105,.286,1.824);
 const planes=[];
 if(k.bakedTextures){
  coatFloor(mm.veneer,'vHuiPos','nWorld',{f0:.047,sharp:.0026,rough:.00746,contrast:.68});
  coatFloor(mm.cleanTile,'vHuiPos','nWorld',{f0:.042,sharp:.00197,rough:.00612,contrast:.745});
  for(const [i,room]of layout.boxes.entries()){
   if(i===12||i===13||i===18)continue;
   const [x,y,z]=room.center,[w,h,d]=room.size.map(t=>t*.5);
   planes.push([x,z,room.yaw,[[-w,w,-d,d,y-h+.0415-k.ground,2*h-.14]]]);
  }
 }
 if(k.lecture412){
  const {q}=k.lecture412;
  planes.push([...q.origin,q.a,[[-q.w,q.w,.132,q.L-.135,q.B,q.Y-q.B]]]);
 }
 if(k.gallery304){
  const {q,B}=k.gallery304;
  planes.push([...q.origin,q.a,[[-5.93,5.93,-3.489,4.723,B,3.17],[-6.08,14.121,4.708,7.801,B,3.17]]]);
 }
 const live=polishPlanes(k,planes);
 k.updaters.push(()=>mirror.setNight(k.night.value));
 return result=>{const old=result.dispose;result.dispose=()=>{live.dispose();mirror.dispose();old();};return result;};
}
