// Small controllable objects shared by the clubrooms and public floors.
import * as T from 'three';
import {cupSurface} from '../hydro/littoral/drinking.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {PI,TAU,shift,at,seedRand,p3} from '../center/kit.js';
import {texture,frame} from '../gym/frame.js';
const chrome=0xa1acac,black=0x262c2d,dark=0x202424,slate=0x424c51,cream=0xf6eed6;
function loose(q,x,z,y,parts,spec){
 const {k}=q;
 const geom=parts.map(([geo,c])=>{
  const p=geo.attributes.position,t=new T.Color(c),colors=new Float32Array(p.count*3);
  for(let j=0;j<p.count;j++)t.toArray(colors,j*3);
  geo.setAttribute('color',new T.BufferAttribute(colors,3));return geo;
 });
 const mesh=new T.Mesh(mergeGeometries(geom),k.mm.looseItem);
 geom.forEach(g=>g.dispose());
 mesh.name=spec.label;mesh.position.fromArray(q.pt(x,k.ground+y,z));mesh.rotation.y=q.a;
 mesh.castShadow=mesh.receiveShadow=true;k.loose.add(mesh);
 k.toys.push({mesh,pos:mesh.position.toArray(),yaw:q.a,bounce:.132,friction:.723,drag:.183,...spec});
 return mesh;
}
export function cup(q,x,z,top){
 // Hollow porcelain cup, rolled rim, foot and glazed handle.
 const profile=[new T.Vector2(0,-.059),new T.Vector2(.043,-.059),new T.Vector2(.06,.052),new T.Vector2(.061,.058),new T.Vector2(.055,.059),new T.Vector2(.04,-.048),new T.Vector2(0,-.048)];
 const c=0xe5edda;
 const parts=[[new T.LatheGeometry(profile,28),c],
 [new T.TorusGeometry(.036,.0065,8,24,3.35).rotateZ(-1.81).translate(.054,.001,0),c],
 [new T.CylinderGeometry(.056,.054,.014,28,1,true).translate(0,.011,0),0x35675c]];
 const vessel={fill:0},cup=loose(q,x,z,top+.061,parts,{vessel,mass:.288,cylinder:[.121,.06],label:'拿起陶瓷杯'});
 if(!q.k.rawBake)cupSurface(T,q.k,cup,vessel);
 return cup;
}
export function book(q,x,z,top,c=0x247870){
 const parts=[[new T.BoxGeometry(.196,.029,.262),0xe3dece],[new T.BoxGeometry(.009,.039,.269).translate(-.098,0,0),c],
  [new T.BoxGeometry(.202,.005,.27).translate(0,-.017,0),c],[new T.BoxGeometry(.202,.005,.27).translate(0,.017,0),c],
  [new T.BoxGeometry(.102,.002,.021).translate(.006,.021,-.052),0xf6eece],[new T.BoxGeometry(.091,.002,.006).translate(.008,.021,-.019),0xf1dba6]];
 return loose(q,x,z,top+.026,parts,{mass:.524,size:[.204,.04,.271],label:'拿起书本'});
}
export function espresso(q,x,z,y,interactive=false){
 const {k}=q;
 q.ctr(x,y+.064,z,.747,.129,.49,0xa3acac,'steel');
 q.ctr(x,y+.305,z-.167,.722,.45,.151,slate,'alum');
 q.ctr(x,y+.478,z,.758,.196,.466,chrome,'steel');
 q.ctr(x,y+.485,z+.237,.624,.101,.027,black,'alum');
 q.ctr(x,y+.473,z+.253,.109,.042,.015,0xa7d5d6,'line');
 for(let i=0;i<8;i++)q.ctr(x,y+.134,z+.031*i-.031,.71,.007,.011,0x586162,'steel');
 for(const t of [-1,1]){
  const u=x+.16*t;
  q.posts(u,z+.089,y+.332,y+.402,.048,0x879391,false);
  q.beam(u,y+.363,z+.106,u+.084*t,y+.349,z+.257,.02,dark,'alum','round');
  q.beam(u,y+.321,z+.088,u,y+.35,z+.088,.015,chrome,'steel','round');
  for(let j=0;j<3;j++)q.beam(u+.036*(j-1),y+.484,z+.248,u+.036*(j-1),y+.484,z+.266,.012,j===1?0xc68341:0xb8c1c4);
 }
 q.beam(x-.31,y+.391,z+.178,x-.34,y+.178,z+.298,.011,chrome,'steel');
 q.posts(x-.316,z+.17,y+.334,y+.396,.024,0x202625,false);
 const u=x+.16,v=z+.089;
 q.posts(u,v,y+.142,y+.237,.051,cream,false);
 q.posts(u,v,y+.236,y+.243,.044,0x874922,false);
 if(!interactive)return;
 const group=k.getZone();
 const stream=new T.Mesh(new T.CylinderGeometry(.0046,.0033,1,8),new T.MeshStandardMaterial({color:0x5c2b11,roughness:.3}));
 const drip=new T.Mesh(new T.CylinderGeometry(.043,.043,.003,24),new T.MeshStandardMaterial({color:0xd1904d,roughness:.51}));
 stream.position.fromArray(q.pt(u,y+.279,v));drip.position.fromArray(q.pt(u,y+.244,v));drip.visible=stream.visible=false;
 group.add(stream,drip);
 let time=-1,count=0;
 k.action(q.p(x-.169,z+.306),y+.489,()=>time>=0?'查看萃取进度':'萃取浓缩咖啡',()=>{
  if(time>=0)return Math.min(100,Math.round(time/4.41*100))+'% · 正在萃取';
  time=0;count++;return '第 '+count+' 杯 · 开始研磨与萃取';
 },2.16);
 k.updaters.push(dt=>{
  if(time<0)return;time+=dt;
  const t=Math.max(0,Math.min(1,(time-.61)/3.8));
  stream.visible=t>0&&t<1;drip.visible=t>.052;
  const h=.077*Math.min(1,t*21,(1-t)*13);
  stream.scale.y=Math.max(.001,h);stream.position.y=y+.321-h/2;
  drip.scale.x=drip.scale.z=Math.sqrt(t);
  if(time>4.41){time=-1;stream.visible=false;}
 });
}
export function podium(q,x,z,y,w=3.26,title='书院课堂',interactive=false){
 const {k}=q,h=w*.5625;
 q.ctr(x,y,z,w+.16,h+.16,.097,0x313638,'solid',0,false,true);
 q.ctr(x,y,z+.053,w,h,.019,interactive?0x314e4b:0x243634,'alum');
 q.sign(x-w*.344,z+.066,x+w*.344,z+.066,y+.079,h*.25,title,'#fff1da');
 q.sign(x-w*.242,z+.066,x+w*.242,z+.066,y-h*.161,h*.079,'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY','#eadbbc');
 if(!interactive)return;
 const tex=texture(1024,576,(c,W,H)=>{
  const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#1d5248');g.addColorStop(1,'#123238');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='#83b9a6';c.lineWidth=1.1;
  for(let j=0;j<23;j++){
   c.beginPath();c.moveTo(0,246+j*12);c.bezierCurveTo(510,337+j*8,780,-43+j*22,1120,120+j*15);c.stroke();
  }
  c.fillStyle='#123a3ccc';c.fillRect(42,64,603,335);
  c.fillStyle='#f5ead2';c.font='600 33px sans-serif';c.fillText('SUSTech',78,123);
  c.font='600 64px "Noto Sans CJK SC",sans-serif';c.fillText('南方科技大学',78,235);
  c.font='400 28px "Noto Sans CJK SC",sans-serif';c.fillText('从大沙河走向阅湖',80,301);
  c.fillStyle='#e1eaba';c.fillRect(80,332,172,3);
  c.font='400 19px "Noto Sans CJK SC",sans-serif';c.fillText('湖畔周末讲堂',81,491);
 });
 const slide=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,toneMapped:false}));
 k.getZone().add(slide);slide.position.fromArray(q.pt(x,y,z+.083));slide.rotation.y=q.a;slide.visible=false;
 q.ctr(x,y+h*.59,z+2.962,.368,.189,.287,0xb8b8b1,'read');
 q.beam(x,y+h*.526,z+2.966,x,4.146,z+2.966,.033,0x606461,'alum');
 k.action(q.p(x-w*.4,z+.107),y-.534,()=>slide.visible?'关闭投影':'开启投影',()=>{slide.visible=!slide.visible;return slide.visible?'湖畔周末讲堂 · 南方科技大学':'已关闭投影';},3.426);
}
export function drone(q,x,z,y,color=0x353c40){
 q.ctr(x,y+.059,z,.169,.095,.247,color,'alum');
 q.ctr(x,y+.106,z,.149,.04,.213,0x747b7b,'alum');
 q.ctr(x,y+.047,z+.132,.049,.048,.047,0x162323,'alum');
 for(const i of [-1,1])for(const j of [-1,1]){
  const u=x+.19*i,v=z+.168*j;
  q.beam(x+.05*i,y+.081,z+.072*j,u,y+.087,v,.015,color,'alum');
  q.posts(u,v,y+.07,y+.133,.024,0x969e9e,false);
  q.ctr(u,y+.141,v,.229,.006,.018,color,'alum',.721*i*j);
  q.ctr(u,y+.139,v,.038,.009,.021,0xb95028,'solid');
 }
}
export function printer(q,x,z,y,enabled=false){
 const {k}=q;
 const shell=0x344143,hot=0xe67d28;
 q.ctr(x,y+.058,z,.624,.118,.613,shell,'alum');
 q.ctr(x,y+.137,z,.528,.035,.445,0x394f67,'alum');
 q.ctr(x,y+.058,z+.321,.289,.086,.058,0x23262a,'alum');
 q.ctr(x-.066,y+.062,z+.353,.092,.038,.008,0x8dc8d2,'line');
 q.posts(x+.097,z+.359,y+.05,y+.075,.018,0xd5c89c,false);
 for(const d of [-1,1]){
  q.ctr(x+d*.276,y+.484,z,.049,.752,.063,shell,'alum');
  q.ctr(x+d*.232,y+.456,z-.004,.011,.696,.024,chrome,'steel');
 }
 q.ctr(x,y+.847,z,.616,.053,.061,shell,'alum');
 q.beam(x+.063,y+.907,z-.127,x+.063,y+.907,z+.131,.124,shell,'alum','round');
 q.beam(x+.063,y+.907,z-.087,x+.063,y+.907,z+.084,.129,hot,'rubber','round');
 if(!enabled){q.ctr(x,y+.548,z,.564,.049,.063,shell,'alum');q.ctr(x-.159,y+.497,z+.072,.09,.117,.083,hot,'alum');return;}
 const rail=new T.Group(),head=new T.Group();k.getZone().add(rail,head);
 const tool=k.bind(head,()=>{
  q.ctr(x,y+.242,z+.081,.122,.108,.119,hot,'alum');
  q.ctr(x,y+.247,z+.144,.08,.072,.017,black,'alum');
  q.posts(x,z+.088,y+.168,y+.198,.016,0xd1a954,false);
 });
 const arm=k.bind(rail,()=>{q.ctr(x,y+.25,z,.557,.041,.064,shell,'alum');});
 const body=new T.Mesh(new T.CylinderGeometry(.125,.092,1,6,8,true),new T.MeshStandardMaterial({color:0xdd8029,roughness:.49,side:T.DoubleSide}));
 body.position.fromArray(q.pt(x,y+.161,z+.041));body.visible=false;body.rotation.y=q.a;k.getZone().add(body);
 let t=-1;
 k.action(q.p(x,z+.366),y+.244,()=>t<0?'打印六角笔筒':'查看打印进度',()=>{
  if(t>=0)return '分层打印 '+Math.round(100*t/11.8)+'%';
  t=0;return '开始打印 · 加速演示';
 },2.46);
 k.updaters.push(dt=>{
  if(t<0)return;t=Math.min(11.8,t+dt);
  const a=t/11.8,h=.296*a,ang=a*TAU*17,r=.092+.033*a;
  body.visible=true;body.scale.y=Math.max(.001,h);body.position.y=y+.158+h*.5;
  const radius=r*Math.cos(PI/6)/Math.cos(ang%(PI/3)-PI/6);
  const pos=q.pt(x+radius*Math.sin(ang),h,z+radius*Math.cos(ang)+.041),orig=q.pt(x,0,z+.088);
  head.position.set(pos[0]-orig[0],h,pos[2]-orig[2]);rail.position.set(0,h,pos[2]-orig[2]);arm.dirty=tool.dirty=true;
  if(t===11.8)t=-1;
 });
}
export function waterBottle(q,x,z,b){
 const body=[[new T.CylinderGeometry(.031,.033,.165,16).translate(0,-.032,0),0x9cbfc6],
  [new T.CylinderGeometry(.015,.031,.041,16).translate(0,.071,0),0xbad8dc],
  [new T.CylinderGeometry(.016,.016,.022,16).translate(0,.101,0),0x345762],
  [new T.CylinderGeometry(.034,.034,.07,16).translate(0,-.012,0),0x2f7c8a],
  [new T.CylinderGeometry(.0345,.0345,.009,16).translate(0,-.024,0),0xede8cf]];
 loose(q,x,z,b+.12,body,{mass:.497,cylinder:[.231,.033],bounce:.117,label:'拿起饮用水'});
}
export function packageBox(q,x,z,b){
 const parcel=[[new T.BoxGeometry(.539,.284,.382),0xc09562],
  [new T.BoxGeometry(.064,.288,.39),0xc7b07e],
  [new T.BoxGeometry(.537,.003,.042).translate(0,.143,0),0xc7b07e],
  [new T.BoxGeometry(.166,.003,.131).translate(.137,.146,.039),0xf3e7cf]];
 for(let i=0;i<12;i++)parcel.push([new T.BoxGeometry(.002+.004*(i%2),.002,.037).translate(.079+i*.009,.149,.018),0x413f35]);
 loose(q,x,z,b+.152,parcel,{mass:1.09,size:[.539,.284,.382],bounce:.074,label:'拿起演示包裹'});
}
