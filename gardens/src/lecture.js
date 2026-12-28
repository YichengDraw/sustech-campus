import * as T from 'three';
import {PI} from '../../center/kit.js';
import {texture} from '../../gym/frame.js';
import {chair,smallItems} from '../../center/furniture.js';
import {child,group,ivory,ash,iron,steel,ink,jade,windowWall,route,spot} from './model.js';

const chalk=0x21443d,sand=0xd7ad74,desk=0xce8740;
function projector(f,x,y,z,id){
 const {k}=f;
 const canvas=texture(1024,576,(c,w,h)=>{
  c.fillStyle='#e6eff0';c.fillRect(0,0,w,h);
  c.fillStyle='#236e68';c.fillRect(0,0,22,h);c.fillRect(51,103,w-129,3);
  c.font='bold 24px "Noto Sans CJK SC",sans-serif';c.fillText('SUSTech    南方科技大学',56,76);
  c.fillText('荔园 '+id+' 栋   /   101',782,77);
  c.font='bold 52px "Noto Sans CJK SC",sans-serif';c.fillStyle='#203546';
  c.fillText(id===1?'数据与概率':'函数与变化率',58,196);
  c.font='24px sans-serif';c.fillStyle='#286b6a';
  c.fillText(id===1?'Probability  ·  Normal distribution':'Calculus  ·  The derivative',60,245);
  c.strokeStyle='#a2babb';c.lineWidth=2;c.beginPath();c.moveTo(78,486);c.lineTo(943,486);c.stroke();
  if(id===1){
   for(let i=0;i<41;i++){
    const t=(i-20)/6,v=(.9+Math.sin(i*4.9)*.086)*Math.exp(-.5*t*t)*199;
    c.fillStyle=Math.abs(t)<1?'#5ca49c':'#b7ceca';c.fillRect(81+i*21,484-v,17,v);
   }
  }
  c.beginPath();c.lineWidth=5;c.strokeStyle='#d27738';
  for(let i=0;i<=350;i++){
   const u=i/350,t=(u-.5)*6.8,v=id===1?Math.exp(-.5*t*t)*206:122+Math.sin(t+1.14)*76;
   c.lineTo(80+u*857,484-v);
  }
  c.stroke();
  if(id===2){
   c.beginPath();c.strokeStyle='#237469';c.moveTo(563,252);c.lineTo(917,470);c.stroke();
   c.fillStyle='#286667';c.arc(739,362,11,0,PI*2);c.fill();
  }
 });
 const mat=new T.MeshBasicMaterial({map:canvas,color:0xc6e2ee,toneMapped:false});
 const screen=new T.Mesh(new T.PlaneGeometry(4.217,2.357),mat);
 screen.name='荔园'+id+'栋投影';screen.position.fromArray(f.pt(x,y,z));screen.rotation.y=f.a;k.getZone().add(screen);
 const glow=k.light(f.p(x,z+.638),y,3.509,3.84,0x92caea);
 const caption='荔园'+id+'栋 101';
 k.action(f.p(-1.738,-.068+1.8),y-.916,'切换投影',()=>{
  screen.visible=!screen.visible;glow.intensity=screen.visible?3.509:0;
  return caption+(screen.visible?' · 已开启投影':' · 已关闭投影');
 },2.359);
}
function front(f,b,h,id){
 const {k}=f;
 const y=b+2.194;
 f.ctr(0,(h+b)*.5,-.014,16.389,h-b,.244,sand,'veneer',0,true,true);
 f.ctr(0,y,.136,7.931,2.628,.159,0x424a45,'alum');
 for(let s of [-1,1])f.ctr(0,y+s*.633,.229,7.791,1.205,.088,chalk,'read');
 f.ctr(0,y-.027,.309,7.941,.063,.089,0xc3c4bf,'alum');
 f.ctr(0,y-1.316,.324,7.956,.063,.188,steel,'alum');
 f.ctr(1.613,y,.387,4.467,2.556,.083,0x202226,'read');
 f.ctr(1.613,y,.431,4.331,2.477,.008,0xd9d9d3,'read');
 f.ctr(1.613,y+1.314,.416,4.614,.118,.121,ink,'alum');
 projector(f,1.613,y,.443,id);
 f.ctr(-5.889,y+.023,.172,2.857,1.572,.142,ink,'read');
 f.ctr(-5.889,y+.023,.257,2.749,1.461,.048,0x294754,'read');
 f.sign(-7.198,.298,-4.616,.298,y+.231,.286,'南方科技大学');
 f.sign(-7.198,.298,-4.616,.298,y-.274,.241,'荔园'+id+'栋   101');
 const podium=child(f,-1.722,1.782);
 podium.ctr(0,b+.546,0,1.319,1.051,.657,0x5b5c60,'alum',0,false,true);
 podium.ctr(0,b+1.047,.019,1.477,.173,.898,0xb26230,'wood');
 for(let s of [-1,1])podium.ctr(.608*s,b+.922,.016,.258,.492,.98,0xc5c5be,'alum');
 podium.ctr(0,b+1.172,.04,.535,.109,.259,ink,'read');
 podium.beam(-.363,b+1.103,.212,-.433,b+1.43,-.075,.012,iron);
 podium.beam(-.433,b+1.43,-.075,-.435,b+1.448,-.142,.029,ink,'rubber');
 f.ctr(1.163,b+.801,1.764,2.313,.077,.613,0xd7d3c4,'desk',0,false,true);
 for(let s of [-1,1])f.ctr(1.163+s*.998,b+.392,1.764,.08,.79,.506,steel,'alum');
 f.ctr(1.163,b+.595,1.764,2.235,.322,.057,iron,'read');
 smallItems(k,f.p(1.048,1.763),b+.842,f.a,2);
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)f.ctr(7.7*s,h-.392-.22*j,.646,.571,.199,.543,0xddd8c9,'read');
  f.ctr(7.7*s,h-.097,.638,.149,.221,.165,iron,'alum');
 }
 f.ctr(0,h-.418,5.699,.713,.238,.532,0xe8e4dd,'read');
 f.ctr(0,h-.202,5.699,.059,.41,.07,0x838380,'alum');
 f.ctr(.185,h-.429,5.395,.185,.137,.078,0xbdd7e2,'line');
}
function benchRow(f,x,z,b,n,label){
 const {k}=f,step=.649,w=n*step;
 f.ctr(x,b+.765,z,w,.063,.435,desk,'wood');
 f.ctr(x,b+.618,z,w-.045,.028,.419,0xc78342,'wood');
 f.ctr(x,b+.508,z-.173,w-.027,.468,.061,0xbd7c3e,'wood');
 k.solidBox(f.p(x,z),b+.387,w,.774,.424,f.a);
 for(let i=0;i<=n;i++){
  const u=x+step*(i-n/2);
  f.ctr(u,b+.324,z,.038,.625,.094,ink,'alum');
  f.ctr(u,b+.053,z+.182,.053,.091,.758,ink,'alum');
  f.ctr(u,b+.371,z+.496,.035,.712,.093,iron,'alum');
  if(i===n)continue;
  const v=u+step*.5;
  f.ctr(v,b+.451,z+.45,.539,.053,.391,0xc68244,'wood');
  f.ctr(v,b+.692,z+.671,.531,.373,.039,0xcb8a4d,'wood');
  f.ctr(v,b+.584,z+.685,.582,.038,.061,ink,'alum');
  k.seat(f.p(v,z+.435),b,-f.a,label,.481);
  if(k.rand()<.094)smallItems(k,f.p(v,z+.011),b+.798,f.a);
 }
 k.solidBox(f.p(x,z+.521),b+.433,w,.866,.284,f.a);
 k.shadow(f.p(x,z+.159),b,w+.109,1.366,f.a);
}
export function lecture(f,id,b,h,d){
 const {k}=f;
 const name='荔园'+id+'栋 · 101 教室';
 group(k,'LClass'+id,()=>{
  front(f,b,h,id);
  const end=id===1?9:11;
  for(let j=0;j<end;j++){
   const z=3.507+j*1.023;
   benchRow(f,-4.655,z,b,5,name);
   benchRow(f,0,z,b,6,name);
   benchRow(f,4.655,z,b,5,name);
  }
  f.ctr(0,h-.139,d/2,16.625,.255,d,0x2b3037,'solid',0,true,false);
  for(let i=-9;i<=9;i++)f.ctr(.856*i,h-.274,d/2,.026,.04,d,0x6c7377,'alum');
  for(let j=0;j<Math.floor(d/.84);j++)f.ctr(0,h-.272,.846*j,16.571,.036,.029,0x5f696d,'alum');
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
   const x=-6.426+i*3.424,z=1.244+Math.floor(d/.846/5)*.846*j;
   f.ctr(x,h-.29,z,.795,.048,.794,0xfff5d7,'lamp');
   if((i+j)%2===0)k.light(f.p(x,z),h-.478,18.416,6.787,0xfff3d7);
   if(i%2===1)f.ctr(x+.853,h-.296,z,.241,.038,.748,0x556164,'alum');
  }
  for(let s of [-1,1]){
   f.ctr(s*8.246,b+.637,d/2,.103,1.279,d,0xdec191,'wood');
   f.ctr(s*8.239,b+1.294,d/2,.133,.031,d,steel,'alum');
   for(let t of [3.618,8.588,d-2.821]){
    f.ctr(s*8.157,b+1.91,t,.217,3.639,.613,sand,'veneer');
    f.ctr(s*8.067,h-.784,t,.319,.519,.364,0xf2f0e8,'read');
   }
  }
  spot(f,name,2.537,d-1.27,b,-1.803,1.539,b+1.499,'学习','讲台可以开关投影。');
  route(f,name+' · 后门至讲台',[2.475,d+1.871,b],[[2.489,d-1.333],[2.476,2.481],[-1.35,2.496]],b);
 });
}
