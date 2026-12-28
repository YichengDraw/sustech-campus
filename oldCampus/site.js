import {T,D,point,rng,col,landmarkGroup,PI,signal as U} from '../src/base.js';
import {Batch,Soup} from '../src/geom.js';

export const y0=1.36,step=2.42,wallH=10.52,az=-.01484,rr=PI/2;
export const frame=(x,z,a,y)=>{
 const xy=(u,v)=>point(x,z,a,u,v);
 const at=(u,v,h=0)=>{let [e,n]=xy(u,v);return [e,y+h,n]};
 return {x,z,y,a,xy,at,move(u,v,h=0,yaw=0){return frame(...xy(u,v),a+yaw,y+h)}}
};
export const mat=(name,color,options={})=>new T.MeshStandardMaterial({name,color,roughness:.89,...options});
export const rect=(lo,hi,n0,n1)=>[[lo,n0],[hi,n0],[hi,n1],[lo,n1]];
export function makeSite({ground,center,H}){
 const loose=new T.Group(),group=new T.Group(),extra=new T.Group(),inside=new T.Group(),far=new T.Group(),spawns=[],colliders=[],doors=[],lights=[],seating=[],interact=[],extraTrees=[],kinematics=[],updates=[];
 const b=new Batch('福光村 · 碉楼与台地',group),n=new Batch('碉楼 · 近景',extra),i=new Batch('碉楼 · 楼内与木梯',inside),low=new Batch('福光村 · 远眺',far);
 const old=frame(...center,az,ground+y0),west=frame(-48.861,124.45,-.67,ground),P=(u,v,h=0)=>west.at(u,-v,h);
 const rand=rng(726193);
 group.add(extra,inside);
 landmarkGroup(extra,...center,104);landmarkGroup(inside,...center,48);
 const materials={
  lime:mat('斑驳灰墙',0xffffff,{vertexColors:true,map:D.tex.oldLime||D.tex.plaster,normalMap:D.tex.oldLimeN||D.tex.plasterN,normalScale:new T.Vector2(.74,.74)}),
  reveals:mat('三合土窗膛',0xe2d6c5,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.38,.38)}),
  floor:mat('庭院石',0xffffff,{vertexColors:true,map:D.tex.stone,side:T.DoubleSide,normalMap:D.tex.stoneN,normalScale:new T.Vector2(.26,.26)}),
  bamboo:mat('旧木构',0xffffff,{map:D.tex.wood,roughness:.77}),
  tile:mat('小青瓦',0xffffff,{map:D.tex.plaster,normalMap:D.tex.plasterN,normalScale:new T.Vector2(.29,.29),roughness:.76}),
  rust:mat('旧铁',0xffffff,{map:D.tex.plaster,roughness:.64,metalness:.42}),
  gray:mat('灰缝与石材',0xffffff,{map:D.tex.concrete,roughness:.87}),
  grass:mat('台地草坡',0xffffff,{vertexColors:true,map:D.tex.meadow,side:T.DoubleSide}),
  light:mat('步道灯罩',0xffebc8,{emissive:0xffda9b,emissiveIntensity:0}),
  soil:mat('砖缝地面',0xffffff,{map:D.tex.slabs,normalMap:D.tex.slabsN,normalScale:new T.Vector2(.22,.22),roughness:.86})
 };
 // Use the existing linear-light texture calibration. Geometry is kept in world metres.
 materials.bamboo.color.setRGB(9.631,28.327,61.93);
 materials.gray.color.setRGB(4.14,5.67,8.01);
 materials.floor.color.setRGB(2.85,3.03,3.07);
 materials.reveals.color.setRGB(1.31,1.41,1.555);
 materials.soil.color.setRGB(4.191,5.016,6.437);
 materials.lime.onBeforeCompile=s=>{
   s.uniforms.wetLime=U.wet;s.uniforms.limeNight=U.night;
   s.uniforms.fineDetail={value:D.tex.concrete};
   s.fragmentShader='uniform float wetLime; uniform float limeNight; uniform sampler2D fineDetail;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float pores=texture2D(fineDetail,vMapUv * vec2(16.34,10.52)).g;
    diffuseColor.rgb*=vec3(.995,1.021,1.113)*clamp(.815+pores*1.92,.77,1.28)*(1.-.214*wetLime);
    float xTower=fract(vMapUv.x*4.)-.5,hTower=vMapUv.y*10.52;
    float exposed=1.-smoothstep(.49,1.23,floor(4.*vMapUv.x));
    float patchWidth=.177+.025*hTower;
    float lampPool=exp(-xTower*xTower/(patchWidth*patchWidth));
    float fadeUp=smoothstep(2.55,3.823,hTower)*(1.-smoothstep(5.481,11.973,hTower));
   `).replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*limeNight*(vec3(.023,.028,.041)+vec3(.391,.248,.117)*exposed*fadeUp*(.233+.836*lampPool));
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor-=wetLime*.197;');
 };
 materials.lime.customProgramCacheKey=()=> 'old-lime2';
 const solid=(fr,u,v,h,w,d,t,config={})=>{if(w<=0||d<=0||t<=0)return;colliders.push({center:fr.at(u,v,h),size:[w,t,d],yaw:fr.a,...config})};
 // Local convention (u,v) on the ground and h relative to the selected datum.
 const box=(bat,fr,material,u,v,h,w,d,t,c=0xffffff,block=false,shadow=true)=>{
  if(w<.0004||d<.0004||t<.0004)return;
  const m=materials[material]||material;
  bat.box(m,...fr.at(u,v,h),w,t,d,fr.a,c,false,shadow);
  if(block)solid(fr,u,v,h,w,d,t);
 };
 const slope=(fr,u,v0,v1,w,h0,h1)=>{
   const surface=new Soup();
   const p=fr.at;
   surface.quad(p(u-w/2,v0,h0),p(u+w/2,v0,h0),p(u+w/2,v1,h1),p(u-w/2,v1,h1));
   if(v1>v0)surface.i.reverse();
   colliders.push({mesh:new T.Mesh(surface.toGeo(),materials.floor)});
 };
 const barrier=(fr,l,r,v,h,top=1.11,d=.071)=>solid(fr,(l+r)*.5,v,h+top*.5,r-l,d,top);
 const spawn=(name,pos,target,desc,kind='地标',fly=false)=>spawns.push({name,pos,target,desc,kind,fly});
 const addLight=(pos,intensity=5.8,radius=6.1,c=0xffdea6,live=false)=>{
  const [x,y,z]=pos,obj={x,y,z,intensity,radius,c,live};lights.push(obj);return obj
 };
 function finish(){
   for(let a of [b,n,i,low])a.flush();
   return {group,loose,far,colliders,doors,lights,seating,spawns,extraTrees,interact,kinematics,
    update(dt,t,camera,night){
     materials.light.emissiveIntensity=.018+4.7*night;
     for(let f of updates)f(dt,t,camera,night)
    }};
 }
 return {group,loose,extra,inside,far,b,n,i,low,old,west,P,H,center,ground,box,solid,slope,barrier,materials,colliders,doors,lights,addLight,seating,spawn,spawns,extraTrees,interact,kinematics,updates,rand,finish}
}

// A moving wooden leaf has its own brass catch, strap hinges and a kinematic collider.
export function makeDoor(S,F,cx,v,h,w,ht,swing,label,options={}){
 const {group,materials,doors}=S,side=options.side||1;
 const parent=new T.Group();parent.position.fromArray(F.at(cx-side*w/2,v,h));parent.rotation.y=F.a;group.add(parent);
 const pivot=new T.Group();parent.add(pivot);
 const g=new Batch(label,pivot);
 const u=w*.5*side,oak=options.color||0x67462e;
 let count=Math.ceil(w/.126);
 for(let j=0;j<count;j++)g.box(materials.bamboo,side*(j+.5)*w/count,ht*.5,0,w/count-.003,ht-.029,.058,0,col(oak).multiplyScalar(.7+.23*S.rand()),false,true);
 for(let j of [.16,.82]){
   g.box(materials.bamboo,u,j*ht,-.052,w-.081,.113,.048,0,oak);
   g.box(materials.rust,side*w*.284,j*ht,.037,w*.56,.057,.009,0,0x644834);
   for(let z of [.055,.29,.507])g.disk(materials.rust,side*w*z,j*ht,.044,.011,.017,[rr,0,0],0xc59a66,6,false)
  }
 for(let a of [-1,1]){
  const ax=side*(w-.164);
  g.box(materials.rust,ax,ht*.484,.035*a,.093,.136,.023,0,0x604735,false,false);
  g.disk('bronze',ax,ht*.484,.063*a,.019,.054,[rr,0,0],0xc19876,8,false);
  for(let m=0;m<13;m++){
    let k=2*PI*m/13,l=2*PI*(m+1)/13;
    g.rod('bronze',[ax+Math.cos(k)*.056,ht*.461+Math.sin(k)*.06,.078*a],[ax+Math.cos(l)*.056,ht*.461+Math.sin(l)*.06,.078*a],.007,0xb59a87,5,1,false)
  }
 }
 for(let y of [.159,.822])g.disk('darkMetal',0,ht*y,.041,.019,.145,0,0xb09873,8,false);
 g.flush();
 const door={pivot,angle:swing*side,size:[w,ht,.082],offset:[u,ht*.5,0],label};
 doors.push(door);return door
}
