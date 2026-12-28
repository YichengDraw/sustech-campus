import {stripPattern} from './hallInteriors.js';
import {D,T,V,PI,clamp,signal as U} from './base.js';

// The lighting circuit for each room is registered with the same dimensions
// as the shell and its luminaires. The direct term uses actual panel pitch,
// projected area and the angular distribution of a diffuse recessed emitter.
const teaching=new WeakMap(),panels=[],conference=[];
const val=value=>({value});
function layout({x,z,y,w,d,h,a,school,ref,back,sourceWindow,mode},type){
 const long=school==='index'&&+ref>=120&&+ref!==303&&+ref!==302;
 const m=Math.max(2,Math.round(w/2.6)),n=Math.max(2,Math.round(d/2.81));
 const angle=sourceWindow?.a??a,sideAxis=Math.round(Math.cos(angle-a));
 const dir=sourceWindow&&sideAxis===0?Math.round(Math.sin(angle-a)):0;
 let width=.264,length=1.218,watts=1;
 let grid=[long?m*2:m,long?1:n];
 if(long){width=.048;length=d-.633;watts=.52}
 const slots=stripPattern(school,mode,ref,w,d);
 if(slots){let [a,b,x,y,v]=slots;grid=[a,b];width=x;length=y;watts=v}
 if(type===2){width=.144;length=.144;grid=[2,7];watts=1}
 if(type===3){width=.144;length=.144;grid=[2,8];watts=.935}
 const daylight=type===1?(back==='inside'?0:back==='window'?.668:.823):type===2?.41:.506;
 const data={type,origin:new T.Vector4(x,y,z,h),room:new T.Vector4(Math.cos(a),Math.sin(a),w*.5,d*.5),
  grid:new T.Vector4(grid[0],grid[1],width,length),level:new T.Vector4(1,daylight,dir,watts),
  gain:1,self:0,dimmer:1,light:1};
 panels.push(data);return data
}
export function registerRoom(q){
 q.sourceWindow=q.access;
 const panel=q.circuit=layout(q,1);
 for(const g of [q.shell,q.furnishing,q.detail,q.door])g.traverse(m=>{if(m.isMesh)teaching.set(m,panel)});
 panel.owner=q;
 q.toggleLight=()=>{let i=panel.dimmer;panel.dimmer=i>.87?.35:i>0?0:1;return panel.dimmer===1?'教室照明已打开':panel.dimmer>0?'照明调至演示亮度':'顶灯已关闭'};
}
export function registerBoard({a,l,w,d,h,high},b,k){
 const [x,y,z]=l(0,d/2,0),cir=layout({x,y,z,w,d,h,a},high?2:3);
 cir.board=true;conference.push(cir);
 const key=l(-w*.5+.126,d-1.15,1.282);
 b.box('white',...key,.052,.127,.091,a,0xedeae5,false,false);
 b.box('tint',...l(-w*.5+.158,d-1.15,1.283),.019,.081,.054,a,0xcbced0,false,false);
 const label=()=>cir.dimmer>.8?'调低会议室灯光':cir.dimmer>0?'关闭会议室顶灯':'打开会议室顶灯';
 D.sensors.push({pos:key,label,reach:1.66,action:()=>{
  cir.dimmer=cir.dimmer>.8?.32:cir.dimmer>0?0:1;
  return cir.dimmer===1?'会议室灯光已打开':cir.dimmer?'演示照明':'顶灯关闭'
 }});
 return cir
}
export function circuits(){
 D.practicals={panels,conference,teaching};
 D.updates.push((dt)=>{
  const f=1-Math.exp(-19*dt);
  for(let panel of panels){
   const assigned=panel.owner?.on?Math.min(.665,panel.dimmer):panel.dimmer;
   if(Math.abs(assigned-panel.gain)<.0003){panel.gain=assigned;panel.level.x=assigned;continue}
   panel.gain+=(assigned-panel.gain)*f;
   panel.level.x=panel.gain
  }
 })
}
const decl=`
uniform vec4 litOrigin,litDimensions,litGrid,litLevel;
uniform vec3 litSun;
uniform float litNight,litCloud;
// Finite emitter solid angle. Integrate a Lambertian spherical polygon over
// the receiver hemisphere using the oriented normals of its four edges.
vec3 areaEdge(vec3 a,vec3 b){
 float q=clamp(dot(a,b),-.99999,.99999);
 float ax=abs(q);
 float p=(.8543985+(.4965155+.0145206*ax)*ax)/(3.417594+4.1616724*ax+ax*ax);
 float m=q>0.?p:.5*inversesqrt(max(1.-q*q,1.e-6))-p;
 return cross(a,b)*m;
}
float rectFlux(vec3 d,vec3 n,vec2 extent){
 vec3 e=vec3(extent.x,0.,0.),f=vec3(0.,0.,extent.y);
 vec3 a=normalize(d-e-f),b=normalize(d+e-f),c=normalize(d+e+f),l=normalize(d-e+f);
 vec3 solid=areaEdge(b,a)+areaEdge(c,b)+areaEdge(l,c)+areaEdge(a,l);
 return max(0.,dot(n,solid));
}
vec3 lampField(vec3 p,vec3 n,vec3 v,vec4 room,vec4 grid,float rough,int type){
 vec2 hw=room.zw;
 vec2 dims=2.*hw/grid.xy;
 vec2 halfSize=grid.zw*.5;
 vec2 g0=clamp(floor((p.xz+hw)/dims-.5),vec2(0.),max(grid.xy-2.,vec2(0.)));
 float beam=0.,sheen=0.,rim=0.;
 vec3 ref=reflect(-v,n);
 float rr=max(.0065,rough*rough*rough*rough);
 for(int j=0;j<4;j++){
  vec2 cell=g0+vec2(float(j%2),float(j/2));
  if(cell.y>=grid.y||cell.x>=grid.x)continue;
  vec2 origin=(cell+.5)*dims-hw;
  if(type>1){
   float r=type==2?1.325:1.561;
   origin=vec2((cell.x*2.-1.)*(type==2?1.688:3.09),-hw.y+r+cell.y*(2.*hw.y-2.*r)/(grid.y-1.));
  }
  vec3 d=vec3(origin.x-p.x,-p.y-.179,origin.y-p.z);
  if(d.y<.025)continue;
  vec3 dir=normalize(d);
  float flux=rectFlux(d,n,halfSize);
  float lobe=type==1?1.:mix(.19,1.,dir.y*dir.y);
  beam+=flux*lobe;
  vec3 vRef=d-ref*max(dot(d,ref),0.);
  vRef.xz-=clamp(vRef.xz,-halfSize,halfSize);
  float r2=max(1.e-4,dot(vRef,vRef)/dot(d,d));
  sheen+=.14*flux*rr/max(.0001,(rr+.25*r2)*(rr+.25*r2));
 }
 if(type==3){
  for(int k=0;k<4;k++){
   vec3 d=vec3(-p.x,-p.y-.05,-hw.y+1.561+2.*float(k)*(2.*hw.y-3.122)/7.-p.z);
   if(d.y>.03)rim+=rectFlux(d,n,vec2(2.318,.126));
  }
 }
 // Relative surface radiance, separate for flat panels, spot optics and slots.
 float power=(type==2?126.:type==3?59.:grid.y==1.?5.55:3.66);
 return vec3(beam*power+rim*1.43,min(.79,sheen*power),0.);
}
`;
// All operating modes share this function: sun and skylight change colour,
// electric fixtures retain their own colour temperature.
const core=`
 vec3 litQ=zmEye-litOrigin.xyz;
 vec4 lRoom=litDimensions;
 vec4 lGrid=litGrid;
 vec4 lLv=litLevel;
 float ceilingH=litOrigin.w;
 int lType=1;
 #ifdef BOARD_ZONES
  lType=2;
  vec2 relativeA=mat2(lRoom.x,lRoom.y,-lRoom.y,lRoom.x)*litQ.xz;
  if(abs(litQ.y-.5*ceilingH)>.5*ceilingH+.185 || any(greaterThan(abs(relativeA),lRoom.zw+vec2(.185)))){
   litQ=zmEye-litOriginB.xyz;
   lRoom=litDimensionsB;lGrid=litGridB;lLv=litLevelB;ceilingH=litOriginB.w;lType=3;
  }
 #endif
 mat2 lSpin=mat2(lRoom.x,lRoom.y,-lRoom.y,lRoom.x);
 litQ.xz=lSpin*litQ.xz;
 float reachP=max(max(abs(litQ.x)-lRoom.z,abs(litQ.z)-lRoom.w),max(-litQ.y,litQ.y-ceilingH));
 if(reachP<.166){
  float inZone=1.-smoothstep(.036,.166,reachP);
  vec3 wN=zmN;
  wN.xz=lSpin*wN.xz;
  vec3 wV=normalize(cameraPosition-zmEye);
  wV.xz=lSpin*wV.xz;
  vec3 s=litSun;s.xz=lSpin*s.xz;
  float top=ceilingH-litQ.y;
  float xA=litQ.x, zA=litQ.z;
  float isBoard=step(1.5,float(lType));
  vec3 wp=vec3(litQ.x,-top,litQ.z);
  vec3 key=lampField(wp,wN,wV,lRoom,lGrid,roughnessFactor,lType);
  float albedoV=1.-metalnessFactor;
  vec3 diffuseV=diffuseColor.rgb*albedoV;
  vec3 led=mix(vec3(.941,.973,1.),vec3(1.,.913,.787),.363+.39*isBoard);
  // The wall opposite a window sees more luminous sky than the wall below it.
  vec3 win=(lLv.z==0.)?vec3(0.,0.,1.):vec3(lLv.z,0.,0.);
  if(lType==2)win=vec3(sign(litQ.x),0.,0.);
  if(lType==3)win=vec3(1.,0.,0.);
  float gap=abs(dot(abs(win),vec3(lRoom.z,0.,lRoom.w))-dot(win,litQ));
  float openAngle=1./(1.+pow(gap/(ceilingH*.79),1.53));
  float sunElevation=max(.0,s.y);
  float keySolar=clamp(dot(s,win),0.,1.);
  float tint=clamp(.721+sunElevation*.26+.19*keySolar-litCloud*.218,0.,1.3);
  float amount=(.057+.592*openAngle)*(.32+.76*max(.0,dot(wN,win))+.33*max(.0,wN.y));
  float transmission=lLv.y*mix(.51,1.,clamp(2.23*zmE.r,.0,1.));
  float day=transmission*amount*tint*(1.-litNight);
  vec3 skyColor=mix(vec3(.78,.938,1.096),vec3(1.15,.864,.681),keySolar*(1.-litCloud)*.51);
  vec3 dayFill=day*skyColor*diffuseV;
  vec3 relay=(.36+.20*max(.0,-wN.y))*zmLamp*zmOcc*zmBleed;
  float uplight=.039+.094*max(.0,-wN.y)+.035*max(.0,1.-abs(wN.y));
  vec3 indirect=(relay+vec3(uplight*zmOcc))*diffuseV;
  float level=lLv.x*lLv.w;
  vec3 electric=led*level*(indirect+diffuseV*key.x*zmOcc);
  // Replace just the baked lamp contribution. Preserve occlusion, sun shadows
  // and all other sky/environment samples already in the material.
  vec3 baked=(zmLamp+zmBounce)*zmWarm*diffuseV*zmWindow*zmOcc*zmBleed;
  reflectedLight.indirectDiffuse=max(vec3(0.),reflectedLight.indirectDiffuse-baked*inZone);
  reflectedLight.indirectDiffuse+=(electric+dayFill)*zmWindow*inZone;
  reflectedLight.indirectSpecular*=mix(1.,.441+.54*level+.097*day,inZone);
  reflectedLight.directSpecular+=inZone*level*key.y*led*(.034+metalnessFactor*.106)*zmOcc;
 }
`;
function uniforms(x,suffix=''){
 let q={};
 for(let [name,val] of [['Origin',x.origin],['Dimensions',x.room],['Grid',x.grid],['Level',x.level]])q['lit'+name+suffix]={value:val};
 return q
}
export function planFor(o,key){
 return teaching.get(o)||(key==='admin'&&conference.length>=2?conference:null)
}
export function illuminate(plan,s,m){
 const combined=Array.isArray(plan);
 Object.assign(s.uniforms,uniforms(combined?plan[0]:plan),{litNight:U.night,litSun:U.sun,litCloud:U.cloud});
 let extra='';
 if(combined){
  extra='#define BOARD_ZONES 1\nuniform vec4 litOriginB,litDimensionsB,litGridB,litLevelB;\n';
  Object.assign(s.uniforms,uniforms(plan[1],'B'))
 }
 s.fragmentShader=extra+decl+s.fragmentShader.replace('reflectedLight.directDiffuse*=mix(.674,1.,zmOcc);','reflectedLight.directDiffuse*=mix(.674,1.,zmOcc);\n'+core);
}
export function lampMaterial(m,plan){
 const c=m.clone();
 c.emissive.set(0xfff8e9);
 c.emissiveIntensity=2.663;
 if(Array.isArray(plan)){
  c.customProgramCacheKey=()=>'/boardroom-lamps2';
  c.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{circuitA:val(plan[0].origin),circuitB:val(plan[1].origin),powerA:val(plan[0].level),powerB:val(plan[1].level)});
   s.fragmentShader='uniform vec4 circuitA,circuitB,powerA,powerB;\n'+s.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;',`
    vec3 wpLight=cameraPosition-(vViewPosition*mat3(viewMatrix));
    float roomSwitch=1.;
    if(length(wpLight.xz-circuitA.xz)<6.8&&abs(wpLight.y-circuitA.y-circuitA.w)<.36)roomSwitch=powerA.x;
    if(length(wpLight.xz-circuitB.xz)<8.8&&abs(wpLight.y-circuitB.y-circuitB.w)<.225)roomSwitch=powerB.x;
    vec3 totalEmissiveRadiance=emissive*roomSwitch;
   `)
  }
 }else{
  c.color.set(0xc3c5bf);
  c.customProgramCacheKey=()=>'/ceiling-pitch2';
  c.onBeforeCompile=s=>{
   s.uniforms.panelGain=val(plan.level);
   s.fragmentShader='uniform vec4 panelGain;\n'+s.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = emissive * panelGain.x;')
  }
 }
 return c
}

