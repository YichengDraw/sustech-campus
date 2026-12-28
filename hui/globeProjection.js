// Spherical projection exhibit. Campus weather and the screen use the same
// daylight direction. Relief channels are generated in tools/exhibit/relief.py.
import * as T from 'three';
import {D,rad,TAU,X,Z} from '../src/base.js';
import {solarPosition} from '../src/weather.js';
import {texture} from '../gym/frame.js';

const surface=`
 varying vec3 polar;
 varying vec3 vNormalES, toEye;
 void main(){
  polar=normal;
  vNormalES=normalMatrix*normal;
  vec4 p=modelViewMatrix*vec4(position,1.);
  toEye=-p.xyz;
  gl_Position=projectionMatrix*p;
 }`;
const shader=`
 uniform sampler2D earth;
 uniform float yaw, theme, grid, fade, pulse;
 uniform vec3 sunGlobe, sz;
 varying vec3 polar;
 varying vec3 vNormalES, toEye;
 float stripe(float t,float h){
  float g=fwidth(t);
  return (1.-smoothstep(h,h+g,abs(fract(t-.5)-.5)))*(1.-smoothstep(.14,.52,g));
 }
 void main(){
  vec3 point=normalize(polar);
  float e=point.x,n=point.y*.91431+point.z*.40502,b=point.z*.91431-point.y*.40502;
  float lat=asin(clamp(n,-1.,1.)),lon=atan(e,b)+yaw;
  vec2 q=vec2(lon*.159154943,lat*.318309886)+.5;
  // Longitude wraps. Omit the discontinuity at the projection's back meridian.
  vec2 dx=dFdx(q),dy=dFdy(q);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  vec3 relief=textureGrad(earth,q,dx,dy).rgb;
  float r=(relief.r-.5)*2.,land=smoothstep(.22,.76,relief.b);
  float z=r*abs(r);
  float shade=1.+(relief.g-.5)*.67;
  float depth=clamp(-z,0.,1.);
  float coast=smoothstep(.0,.052,depth);
  vec3 sea=mix(vec3(.089,.347,.383),vec3(.188,.093,.24),coast);
  sea=mix(sea,vec3(.113,.059,.184),smoothstep(.29,.75,depth));
  vec3 dry=mix(vec3(.124,.393,.266),vec3(.268,.494,.218),smoothstep(.01,.1,z));
  dry=mix(dry,vec3(.409,.421,.213),smoothstep(.094,.278,z));
  dry=mix(dry,vec3(.461,.467,.419),smoothstep(.32,.71,z));
  float polarCap=smoothstep(1.206,1.465,abs(lat));
  dry=mix(dry,vec3(.564,.655,.676),polarCap);
  vec3 tint=mix(sea,dry,land)*shade;
  vec3 v=vec3(cos(lon)*cos(lat),sin(lat),sin(lon)*cos(lat));
  if(theme==1.){
   float c=dot(v,sunGlobe);
   vec3 normalDay=mix(mix(vec3(.027,.185,.344),vec3(.018,.054,.204),coast),dry,land);
   vec3 twilight=vec3(.358,.198,.084)*exp(-abs(c)*17.);
   tint=mix(vec3(.015,.022,.039)*(.7+land),normalDay*(.638+.803*max(c,0.)),smoothstep(-.078,.141,c))*shade+twilight;
  }else if(theme==2.){
   vec3 deep=mix(vec3(.214,.631,.644),vec3(.014,.182,.381),smoothstep(.018,.49,depth));
   deep=mix(deep,vec3(.049,.029,.119),smoothstep(.49,.94,depth));
   vec3 continents=mix(vec3(.408,.428,.389),vec3(.768,.682,.512),smoothstep(.0,.422,z));
   float contour=stripe(z*8.2,.013);
   tint=mix(deep,continents,land)*shade*(1.-contour*.343);
  }
  if(grid>.5){
   float parallels=max(stripe(q.x*24.,.0034),stripe(q.y*12.,.0034));
   tint=mix(tint,vec3(.919,.947,.973),parallels*.44);
   tint=mix(tint,vec3(1.,.757,.163),(1.-smoothstep(.003,.009,abs(lat)))*.896);
  }
  if(grid>.5||pulse>.01){
   float d=length(v-sz);
   float pin=(1.-smoothstep(.008,.013,d))+(1.-smoothstep(.002,.006,abs(d-.027-.018*pulse)));
   tint=mix(tint,vec3(1.17,.317,.066),clamp(pin,0.,1.));
  }
  float fresnel=1.-clamp(dot(normalize(vNormalES),normalize(toEye)),0.,1.);
  vec3 glow=vec3(.137,.254,.232)*pow(fresnel,2.37);
  float cap=pow(max(0.,dot(point,normalize(vec3(-.31,.62,.422)))),16.);
  vec3 outRGB=tint*(.719+.274*point.y+.557*cap)+glow*.46+vec3(.013,.032,.041);
  gl_FragColor=vec4(outRGB*fade,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
const C=Math.cos,S=Math.sin;
export function solarDirection(hr,day,out=new T.Vector3()){
 const {sx,sy,sz}=solarPosition(hr,day);
 const lat=Z*rad,lon=X*rad,c=sy*C(lat)+sz*S(lat);
 return out.set(c*C(lon)-sx*S(lon),sy*S(lat)-sz*C(lat),c*S(lon)+sx*C(lon));
}
const themeNames=['海陆地貌','地球的昼与夜','海底地形'];
const timeString=t=>{
 const m=Math.floor((t*60+1440)%1440);
 return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
};
function display(k,q,x,y,z,ui){
 const tex=texture(768,192,()=>{}),c=tex?.image.getContext('2d');
 const m=new T.MeshBasicMaterial({map:tex,toneMapped:false});
 const screen=new T.Mesh(new T.PlaneGeometry(.692,.173),m);
 screen.position.fromArray(q.pt(x,y,z));screen.rotation.order='YXZ';screen.rotation.y=q.a;screen.rotation.x=-.365;
 k.getZone().add(screen);
 let previous='';
 return (hour)=>{
  if(!c)return;
  const labels=[themeNames[ui.theme],ui.axes?'经纬网':'',ui.demo?'加速演示':'校园时间',timeString(hour),ui.spin?'旋转中':'暂停'];
  const key=labels.join(' ');
  if(key===previous)return;previous=key;
  c.fillStyle='#0e202b';c.fillRect(0,0,768,192);
  c.fillStyle='#164155';c.fillRect(0,125,768,67);
  c.textBaseline='middle';c.textAlign='left';
  const draw=(s,x,y,F,color)=>{c.font='500 '+F+'px "PingFang SC","Noto Sans CJK SC", sans-serif';c.fillStyle=color;c.fillText(s,x,y);};
  draw('地球与空间科学系   /   SPHERICAL DISPLAY',28,26,22,'#a6cfcf');
  draw(labels[0],26,79,41,'#f7f3e8');draw(labels[1],314,79,27,'#e5bb74');
  draw(labels[2]+'   '+labels[3],480,78,29,'#f7f3e8');
  for(let [j,t] of ['图层',ui.spin?'暂停':'自转','经纬网',ui.demo?'同步':'昼夜','深圳'].entries())draw(t,47+145*j,157,26,'#d6f1ee');
  tex.needsUpdate=true;
 };
}
export function projection(k,q,x,y,z){
 const relief=D.tex['hui-globe']||(k.assets['hui-globe.webp']?new T.TextureLoader().load(k.assets['hui-globe.webp']):null);
 if(relief){
  relief.colorSpace=T.NoColorSpace;relief.wrapS=T.RepeatWrapping;relief.wrapT=T.ClampToEdgeWrapping;
  relief.anisotropy=4;relief.needsUpdate=true;
 }
 const site=new T.Vector3(C(X*rad)*C(Z*rad),S(Z*rad),S(X*rad)*C(Z*rad));
 const uniforms={
  earth:{value:relief},yaw:{value:77*rad},grid:{value:0},theme:{value:0},
  fade:{value:1},pulse:{value:0},sunGlobe:{value:new T.Vector3()},sz:{value:site}
 };
 const orb=new T.Mesh(new T.SphereGeometry(.81,96,64),new T.ShaderMaterial({uniforms,vertexShader:surface,fragmentShader:shader}));
 orb.name='创园 9 栋 · 地球科学球幕';
 orb.rotation.y=q.a;orb.position.fromArray(q.pt(x,y,z));k.getZone().add(orb);
 const ui={theme:0,spin:false,axes:false,demo:false,hour:0,target:77*rad,rate:0};
 const clock=()=>k.climate??D.schoolClock;
 const hour=()=>clock()?.hour??14.15;
 const feedback=s=>{D.sound?.projector?.(true);return s;};
 function mode(){
  ui.theme=(ui.theme+1)%3;ui.demo=false;
  return feedback(['浅绿表示低地，青灰和白色表示高山与冰原','太阳方向随校园的日期和时钟变化','深蓝表示深海。等高线间距约 1 千米'][ui.theme]);
 }
 function rotate(){
  ui.spin=!ui.spin;
  return feedback(ui.spin?'从西向东自转 · 60 秒一周':'球幕已暂停');
 }
 function grid(){
  ui.axes=!ui.axes;
  return feedback(ui.axes?'经纬线每隔 15°，黄色为赤道，橙点为深圳':'经纬网已隐藏');
 }
 function time(){
  if(!ui.demo){ui.hour=hour();ui.theme=1;}
  ui.demo=!ui.demo;
  return feedback(ui.demo?'昼夜演示 · 每秒推进一小时':'已同步校园时间 '+timeString(hour()));
 }
 function reset(){
  ui.spin=false;ui.rate=0;ui.axes=true;
  const a=uniforms.yaw.value;
  ui.target=a+Math.atan2(S(X*rad-a),C(X*rad-a));uniforms.pulse.value=1;
  return feedback('深圳 · 北纬 22.6°  东经 114.0°');
 }
 const barY=y-.872,station=z+1.129;
 const upright=new T.Quaternion().setFromEuler(new T.Euler(-.365,q.a,0,'YXZ'));
 for(const sx of [-1,1]){
  q.ctr(x+sx*.272,barY-.433,station-.018,.038,.858,.045,0x777f85,'brushed');
  q.ctr(x+sx*.272,barY-.869,station-.018,.135,.038,.205,0x5e6769,'brushed');
 }
 k.box(q.p(x,station),barY+.143,.756,.216,.074,0x23282a,'brushed',upright);
 q.ctr(x,barY-.005,station+.093,.748,.087,.173,0x2e333a,'brushed');
 k.solidBox(q.p(x,station+.028),barY-.34,.741,1.121,.268,q.a);
 const refresh=display(k,q,x,barY+.161,station+.043,ui);
 const controls=[
  ['切换地貌、昼夜和水深图',mode],[()=>ui.spin?'停止自转':'启动自转',rotate],
  [()=>ui.axes?'隐藏经纬网':'显示经纬网',grid],[()=>ui.demo?'同步校园时间':'演示昼夜交替',time],['定位深圳',reset]
 ];
 for(let [j,[label,fn]]of controls.entries()){
  const u=x+(j-2)*.132,t=station+.102;
  k.cyl(q.p(u,t),barY+.036,.031,.018,0x868883,'brushed');
  k.cyl(q.p(u,t),barY+.049,.024,.011,[0x4eb4a0,0xe3ad5b,0x74ada5,0x5c88b1,0xc57146][j],'line');
  k.action(q.p(u,t),barY+.059,label,fn,1.637);
 }
 k.action(q.p(x,z+.791),y+.019,'切换球幕图层',mode,2.66);
 function paint(dt){
  const degrees=uniforms.yaw;
  ui.rate+=(Number(ui.spin)-ui.rate)*(1-Math.exp(-dt*6.298));
  ui.target-=ui.rate*TAU/60*dt;
  degrees.value+=(ui.target-degrees.value)*(1-Math.exp(-dt*7.103));
  if(ui.demo)ui.hour=(ui.hour+dt)%24;
  const hr=ui.demo?ui.hour:hour(),day=clock()?.day??273;
  if(hr!==ui.prev||day!==ui.prevDay){
   solarDirection(hr,day,uniforms.sunGlobe.value);
   ui.prev=hr;ui.prevDay=day;
  }
  uniforms.theme.value=ui.theme;uniforms.grid.value=Number(ui.axes);
  uniforms.pulse.value=Math.max(0,uniforms.pulse.value-.54*dt);
  refresh(hr);
 }
 paint(0);
 return {ui,orb,paint,mode,grid,rotate,time,reset};
}
