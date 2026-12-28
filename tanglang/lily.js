import * as T from 'three';
import {signal as sky} from '../src/base.js';
import {frame} from '../gym/frame.js';
import {expand,faceFrame,planAngle} from './highrise.js';
import {edgeLoop,at,p3,distance,yaw,positive,PI} from '../center/kit.js';
import {bench} from './arcade.js';
import gardens from './yj-gardens.json';
import links from './yj-links.json';

const N=40.36-22.2;
const cw=r=>positive(r)?r.slice().reverse():r;
// The roof pond has its own short reflection rays. Test the two arms of the
// surrounding towers only for the visible water pixels. The campus sky and
// the same clock drive the specular reflection and the surface capillary waves.
function reflectingPool(city){
 const {k}=city;
 const housings=[169.45,175.45,178.45,163.45,163.45,98.95,98.95].map((h,i)=>{
  const d=city.map.get(String(1089046414+i)),t=planAngle(d.footprint);
  return [new T.Vector4(...d.center,Math.cos(t),Math.sin(t)),new T.Vector2(h+d.ground,[56,56,57,54,54,32,32][i])];
 });
 const m=k.mm.yjWater=new T.MeshStandardMaterial({roughness:.194,metalness:.281,envMapIntensity:.976,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{yjClock:sky.time,yjNight:k.night,yjPose:{value:housings.map(q=>q[0])},yjBlock:{value:housings.map(q=>q[1])}});
  s.vertexShader='varying vec3 yjPt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nyjPt=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`
   varying vec3 yjPt;
   uniform float yjClock,yjNight;
   uniform vec4 yjPose[7];
   uniform vec2 yjBlock[7];
   float yjSlab(vec2 o,vec2 iv,vec2 size){
    vec2 a=(-o-size)*iv,b=(-o+size)*iv;
    vec2 enter=min(a,b),leave=max(a,b);
    float near=max(enter.x,enter.y);
    return near>.01&&near<=min(leave.x,leave.y)?near:3100.;
   }
  `+s.fragmentShader.replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec2 u=yjPt.xz-vec2(1301.,-97.);
   vec2 swell=vec2(
    sin(dot(u,vec2(3.817,1.73))+1.286*yjClock)+
    .6*cos(dot(u,vec2(4.19,-8.61))+1.37*yjClock)+
    .39*sin(dot(u,vec2(31.578,4.191))-.85*yjClock),
    .78*cos(dot(u,vec2(-8.18,6.816))+.944*yjClock)+
    .47*sin(dot(u,vec2(4.158,-9.157))-.61*yjClock)+
    .21*cos(dot(u,vec2(-26.645,6.861))+1.15*yjClock));
   vec3 wNormal=normalize(vec3(.0179*swell.x,1.,.0196*swell.y));
   normal=normalize(mat3(viewMatrix)*wNormal);
   vec3 look=normalize(cameraPosition-yjPt),bounce=reflect(-look,wNormal);
   float front=3100.;vec3 mirrors=vec3(0.);
   for(int t=0;t<7;t++){
    vec4 pose=yjPose[t];
    mat2 axes=mat2(pose.z,pose.w,-pose.w,pose.z);
    vec2 loc=axes*(yjPt.xz-pose.xy),rDir=axes*bounce.xz;
    vec2 inv=(2.*step(vec2(0.),rDir)-1.)/max(vec2(.0001),abs(rDir));
    float depth=min(yjSlab(loc,inv,vec2(20.781,4.384)),yjSlab(loc,inv,vec2(7.669,16.522)));
    float y=yjPt.y+depth*bounce.y;
    if(depth>=front||y>yjBlock[t].x||y<40.55)continue;
    front=depth;
    vec2 hit=loc+rDir*depth;
    vec2 pane=vec2((hit.x+hit.y)*.35,(y-40.55)*yjBlock[t].y/(yjBlock[t].x-40.55));
    vec2 room=floor(pane);
    float occupation=fract(dot(fract(room*vec2(.63,.87)),room*.0117));
    vec2 halfPane=abs(fract(pane)-.5);
    float bar=step(max(halfPane.x,halfPane.y),.416);
    mirrors=mix(vec3(.037,.053,.081),vec3(.094,.163,.209),bar)*(.76+.319*occupation)*(1.-.942*yjNight);
    mirrors+=vec3(.615,.478,.282)*step(.758,occupation)*bar*yjNight;
   }
   float yjF=.31+.69*pow(1.-clamp(dot(wNormal,look),0.,1.),2.3);
   float yjRoof=1.-step(3000.,front);
   vec2 tile=abs(fract(yjPt.xz*3.72+swell*.11)-.5);
   diffuseColor.rgb*=1.-step(.475,max(tile.x,tile.y))*.34;
   diffuseColor.rgb*=.935+.115*dot(swell,vec2(.712,.413));
  `).replace('#include <opaque_fragment>',`
   outgoingLight=mix(outgoingLight,mirrors,yjF*yjRoof);
   #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=> 'yj-water-net-01';
 const pond=cw(gardens.water),outer=expand(pond,.357);
 k.slab(pond,N+.174,0,0x367d8b,'yjWater',[],{cast:false,collision:false});
 city.band(pond,N+.016,N+.229,.414,0xc4bdb1,.353);
 city.band(pond,N+.105,N+.205,.104,0x486e74,-.018);
 edgeLoop(outer,(p,q,i)=>{
  k.barrier(p,q,N,.579,.173);
  if(i%4===0)city.strip(at(p,q,.179),at(p,q,.851),N+.097,N+.155,.099,0xccf8e6,.035,-.924);
 });
}
function bollard(city,g,p,y){
 const f=frame(city.k,p,.263);
 city.box(f,0,y+.364,0,.149,.731,.149,0x45534b,0,g);
 city.box(f,0,y+.699,0,.134,.131,.137,0xffdf9c,-1.94,g);
 city.box(f,0,y+.791,0,.183,.059,.179,0x40484a,0,g);
}
function sit(city,x,z,a,n=3){
 const f=frame(city.k,[x,z],a);
 bench(f,0,0,N+.034,0,n,'在园路边休息');
 f.ctr(0,N+.744,-.321,n*.625,.321,.069,0x945f3e,'wood');
 for(let s of [-1,1])f.ctr(n*.276*s,N+.546,-.311,.054,.703,.054,0x465054,'alum');
}
export function planting(city){
 const {k}=city;
 city.zone('长源 · 水庭',[1317.47,-96.483],523);
 reflectingPool(city);
 const paving=k.mm.yjPath=k.mm.slabs.clone();
 Object.assign(paving,{polygonOffset:true,polygonOffsetFactor:-1.14,polygonOffsetUnits:-1.97});
 for(let [loop,...holes]of gardens.court){
  k.slab(loop,N+.012,0,0xbeaf93,'yjPath',holes,{uv:.297,cast:false,collision:false});
 }
 for(const [x,z,h,kind,w]of gardens.trees){
  k.extraTrees.push([x,z,kind,h,w,N+k.ground-.058,false]);
  if(kind!==5)k.solidBox([x,z],N+h*.157,.035*h,h*.314,.035*h,0);
 }
 const g=city.near('长源院落 · 地灯',[1262,-69],316);
 let phi=0;
 for(const path of [links.north.slice(1,-1),links.south.slice(1)]){
  for(let j=0;j<path.length-1;j++){
   const a=path[j],b=path[j+1],n=Math.max(1,Math.round(distance(a,b)/9.12));
   for(let t=0;t<n;t++){
    const p=at(a,b,(t+.5)/n,phi%2?2.73:-2.73);
    bollard(city,g,p,N);
    if(phi%3===1)k.light(p,N+1.076,3.211,5.71,0xffda96);
    phi++;
   }
  }
 }
 for(const [x,z,a,n]of [[1292.825,-107.254,0.829,3],[1316.968,-85.053,-3.078,3],[1339.897,-109.388,-0.35,4],[1342.008,-90.152,-2.097,4],[1303.921,-83.309,3.108,2],[1190.18,46.563,0.53,3]]){
  sit(city,x,z,a,n);
 }
}
