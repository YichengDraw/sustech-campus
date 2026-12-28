import * as T from 'three';
import {D} from '../../src/base.js';
import {texture} from '../../gym/frame.js';
import {PI} from '../../center/kit.js';
import {plant} from '../../center/furniture.js';
import {child,group,ivory,steel,iron,ink,deck,pane,windowWall,spot,route} from './model.js';
import {bench,bulletin,ceilingGrid} from './street.js';

// A small, in-world campus plan. All outlines come from the same offline
// campus data as the visitor map, so future footprint changes carry over.
function campusSheet(c,w,h,joy){
 c.fillStyle='#faf9f4';c.fillRect(0,0,w,h);
 c.fillStyle='#286c68';c.fillRect(18,16,w-36,51);
 c.font='bold 29px "Noto Sans CJK SC",sans-serif';c.fillStyle='#f1f6ed';c.fillText('南方科技大学    校园导览',38,52);
 c.font='bold 19px sans-serif';c.fillStyle='#2d6261';c.fillText('SUSTech    /    CAMPUS MAP',30,94);
 c.save();
 c.textAlign='right';c.font='bold 19px "Noto Sans CJK SC",sans-serif';
 c.fillStyle=joy?'#9d4725':'#1c6550';c.fillText(joy?'打印于欣园 2 栋':'打印于荔园 1 栋',477,94);
 c.textAlign='left';c.beginPath();c.rect(24,106,464,550);c.clip();
 c.translate(198,485);c.scale(.274,.274);
 const shape=(ring,open=false)=>{
  if(!ring?.length)return;
  c.beginPath();for(const [x,z]of ring)c.lineTo(x,z);
  if(open)c.stroke();else{c.closePath();c.fill();}
 };
 const site=D.g;
 c.fillStyle='#c7d4b5';shape(site?.bounds);
 c.save();if(site?.bounds?.length)c.clip();
 c.fillStyle='#277f99';
 for(const r of site?.water||[])shape(r.rings?.[0]);
 c.lineCap='round';c.lineJoin='round';c.strokeStyle='#fffef5';
 for(const rd of site?.roads||[])if(rd.campus){c.lineWidth=rd.w*.87+1.772;shape(rd.pts,true)}
 for(const b of site?.buildings||[]){
  c.fillStyle=b.group==='欣园'?'#cf613b':b.group==='荔园'?'#168b78':'#59665a';shape(b.rings?.[0]);
 }
 c.restore();c.restore();
 const labels=[
  ['欣园5栋','欣园餐厅',302,148,'#8f381a',25],
  ['荔园6栋','荔园餐厅',46,249,'#115848',25],
  ['松禾体育场看台','松禾体育场',345,331,'#31484a',22],
  ['涵泳图书馆','涵泳图书馆',31,308,'#31484a',22],
  ['一丹图书馆','一丹图书馆',35,452,'#31484a',22],
  ['琳恩图书馆','琳恩图书馆',187,560,'#31484a',22],
  ['一号门','一号门',234,645,'#35474a',25]];
 for(const [name,label,X,Y,color,size]of labels){
  const pt=site?.buildings?.find(v=>v.name===name)?.c??site?.poi?.find(v=>v.name===name)?.p;
  if(!pt)continue;
  const x=198+.274*pt[0],y=485+.274*pt[1],w=size*label.length;
  const anchor=X>x?X:Math.min(x,X+w);
  c.strokeStyle=color;c.lineWidth=1.57;c.beginPath();c.moveTo(x,y);
  c.lineTo(anchor,Y-size*.31);c.stroke();
  c.fillStyle=color;c.beginPath();c.arc(x,y,4.02,0,Math.PI*2);c.fill();
  c.lineWidth=6.1;c.lineJoin='round';c.font='bold '+size+'px "Noto Sans CJK SC",sans-serif';
  c.strokeStyle='#faf9f4';c.strokeText(label,X,Y);c.fillText(label,X,Y);
 }
 c.fillStyle='#326359';c.font='bold 16px sans-serif';c.fillText('N',49,143);
 c.beginPath();c.moveTo(55,149);c.lineTo(46,179);c.lineTo(55,173);c.lineTo(64,179);c.fill();
 c.fillRect(388,634,68.5,3);c.font='13px sans-serif';c.fillText('250 m',403,628);
 c.fillStyle='#2e6561';c.fillRect(27,h-48,w-53,2);
 c.font='13px sans-serif';c.fillText('© OpenStreetMap contributors · ODbL',35,h-23);
}
export function serviceSpot(q,...params){
 spot(q,...params);
 (q.k.serviceSpawns??=[]).push(q.k.spawns.pop());
}
function printer(q,x,z,b,a=0){
 const f=child(q,x,z,a),{k}=f;
 f.ctr(0,b+.405,-.013,.862,.797,.698,0x4d575c,'read',0,false,true);
 for(let i=0;i<3;i++){
  const h=b+.163+.223*i;
  f.ctr(.023,h,.352,.781,.211,.044,0xdedddb,'read');
  f.ctr(.026,h+.043,.375,.271,.049,.021,iron,'alum');
  f.ctr(.315,h,.379,.109,.043,.017,0xa9bdbf,'solid');
 }
 f.ctr(-.321,b+1.018,-.015,.218,.465,.679,0xd6d6ce,'read',0,false,true);
 f.ctr(.107,b+.966,-.141,.647,.381,.365,iron,'read',0,false,true);
 f.ctr(.083,b+.804,.286,.628,.05,.461,ink,'read',0,false,true);
 f.ctr(.011,b+1.211,-.047,.897,.171,.656,0xd5d6cf,'read',0,false,true);
 f.ctr(-.036,b+1.319,-.066,.794,.038,.655,iron,'alum');
 f.ctr(-.083,b+1.367,-.093,.764,.069,.633,0xebebe5,'read',0,false,true);
 f.ctr(-.199,b+1.432,-.083,.486,.129,.569,0xcecfc9,'read');
 f.ctr(.082,b+1.427,-.097,.353,.034,.374,ivory,'solid');
 f.ctr(-.135,b+1.241,.338,.428,.211,.104,ink,'read');
 f.ctr(-.158,b+1.244,.403,.329,.16,.024,0x45827a,'read');
 f.sign(-.316,.421,-.012,.421,b+1.245,.062,'自助打印');
 f.ctr(.172,b+1.207,.292,.083,.085,.042,0x34a47d,'line');
 f.ctr(.171,b+1.21,.322,.086,.011,.011,0x34826d,'read');
 f.ctr(0,b+2.081,-.378,1.164,.529,.063,0x315867,'solid');
 f.sign(-.503,-.334,.503,-.334,b+2.151,.164,'自助打印');
 f.sign(-.47,-.334,.47,-.334,b+1.978,.066,'SELF-SERVICE PRINT');
 k.shadow(f.origin,b,1.192,.967,f.a);
 if(k.rawBake)return;
 const joy=f.origin[1]<-1000;
 const map=texture(512,724,(c,w,h)=>campusSheet(c,w,h,joy));
 const m=k.mm[joy?'printJoy':'printLychee']=new T.MeshStandardMaterial({map,roughness:.778,side:T.DoubleSide,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.088});
 const sheet=new T.Mesh(new T.PlaneGeometry(.211,.297),m);
 sheet.name='校园导览打印件';sheet.rotation.set(-PI/2-.137,f.a,0,'YXZ');
 k.getZone().add(sheet);
 let feed=0,phase='idle',holder;
 function refresh(){
  sheet.visible=feed>.008;
  if(sheet.visible){
   sheet.scale.y=feed;sheet.position.fromArray(f.pt(.074,b+.888-.024*feed,.208+.148*feed));
  }
 }
 refresh();
 const page=new T.Mesh(new T.PlaneGeometry(.21,.297).rotateX(-PI/2),m);
 page.name='导览图';page.visible=false;
 const copy={mesh:page,pos:f.pt(.074,k.ground+b+.847,.329),size:[.21,.01,.297],yaw:f.a,mass:.009,friction:.85,bounce:.036,drag:1.12,enabled:false,label:'拿起导览图',name:'导览图'};
 k.toys.push(copy);k.loose.add(page);
 const close=new T.Quaternion().setFromEuler(new T.Euler(1.471,-.047,-.026)),offset=new T.Vector3();
 k.updaters.push((_dt,_t,camera)=>{
  if(!camera||!copy.enabled||copy.body?.isEnabled()!==false)return;
  // Shift the map above the bottom edge. Sweeping the paper along the
  // new hand ray lets the controller retain its wall and drop constraints.
  page.quaternion.copy(camera.quaternion).multiply(close);
  if(holder?.held!==copy)return;
  const {world,capsule,player}=holder.world;
  offset.set(.158,-.067,-.496).applyQuaternion(camera.quaternion);
  if(!world.castShape(camera.position,page.quaternion,offset,copy.col.shape,.008,1,true,undefined,undefined,capsule,player)){
   page.position.copy(camera.position).add(offset);
  }
 });
 k.action(f.p(-.087,.43),b+1.257,()=>phase==='ready'?'取走导览图':phase==='printing'?'导览图正在打印':'打印校园导览图',actor=>{
  if(phase==='printing')return '正在打印导览图';
  if(actor?.held)return '先放下手里的物品';
  if(phase==='ready'){
   phase='idle';feed=0;refresh();
   if(actor?.pick&&copy.body){
    page.visible=true;copy.enabled=true;copy.reset();holder=actor;actor.pick(copy);
   }
   return '可边走边查看导览图，按 G 放下';
  }
  copy.enabled=false;copy.reset?.();phase='printing';return '打印机正在出纸';
 },1.721);
 k.updaters.push(dt=>{
  if(phase!=='printing')return;
  feed=Math.min(1,feed+dt*.73);refresh();if(feed>=1)phase='ready';
 });
}
export function joyPrint(f,A,B,H){
 const {k}=f;
 group(k,'XHomes',()=>{
  deck(f,-4.984,-6.094,4.989,0,B,0xdfd7c3,'interior',3.03,.167);
  f.ctr(0,B+H-.052,-3.056,9.954,.111,6.082,ivory,'solid');
  windowWall(f,-1.766,1.766,-.083,B,2.864,0,'欣园2栋门厅',2.092,iron);
  f.ctr(0,B+3.073,-.091,3.674,.512,.26,ivory,'stucco',0,true,true);
  f.ctr(0,B-.083,.328,4.157,.157,.901,0xb1b0a4,'stone',0,false,true);
  f.sign(-1.722,.089,1.722,.089,B+3.227,.262,'欣园二栋','#545b45');
 });
 group(k,'XPrint',()=>{
  printer(f,1.287,-5.675,B);
  plant(k,f.p(-3.887,-5.029),B,1.629);
  bulletin(f,-2.12,-5.864,B);
  bench(f,-4.592,-2.603,B,2.657,-PI/2,'欣园2栋 · 大厅');
  f.ctr(4.887,B+1.287,-2.881,.124,2.588,2.144,0xa9b0ab,'alum');
  f.ctr(4.796,B+1.235,-2.892,.096,2.464,1.998,0x636a6a,'read');
  for(let v of [-.149,.149])f.ctr(4.736,B+1.22,-2.892+v,.045,.488,.064,0xbbc0b8,'alum');
  f.sign(4.76,-4,4.76,-1.79,B+2.773,.246,'宿舍区','#376e6c');
  ceilingGrid(f,-4.621,-5.686,4.612,-.414,B+H-.09,4,2);
  serviceSpot(f,'欣园2栋 · 打印大厅',-.774,-1.679,B,1.62,-5.366,B+1.186,'生活');
  route(f,'欣园2栋到自助打印机',[0,2.732,A],[[0,-2.591],[1.271,-4.85]],B);
 });
}
export function upperPrint(g,r){
 const {k}=g,{h,b}=r,mid=b+1.828;
 // Second flight returns to the same side. There is a solid wall beyond
 // the public lobby where the student rooms begin.
 g.stairs(.831,2.916,.831,6.987,1.671,mid,h,{count:14,edge:false,stone:0xbdbbb3});
 for(const s of [-1,1]){
  g.rail(.831+s*.793,2.979,.831+s*.793,6.949,mid+.027,1.041,{dy:h-mid-.034,dense:true});
 }
 g.rail(-1.698,6.981,.038,6.981,h,1.117,{dense:true});
 g.rail(1.856,1.11,1.856,6.913,h,1.105,{dense:true});
 g.rail(-1.698,1.11,1.843,1.11,h,1.105,{dense:true});
 g.ctr(3.957,h+1.693,.757,11.65,3.385,.151,ivory,'solid',0,true,true);
 g.ctr(9.771,h+1.693,5.541,.151,3.385,9.579,ivory,'solid',0,true,true);
 g.ctr(3.959,h+3.479,5.494,11.619,.236,9.747,0xf2f0e8,'solid',0,true,true);
 group(k,'LPrint',()=>{
  printer(g,4.928,1.281,h);
  bench(g,9.301,5.222,h,3.683,PI/2,'荔园1栋 · 打印大厅');
  bulletin(g,7.684,1.187,h);
  plant(k,g.p(2.849,1.563),h,1.689);
  plant(k,g.p(8.706,8.913),h,1.983);
  ceilingGrid(g,-1.381,1.139,9.424,9.538,h+3.327,4,3);
  serviceSpot(g,'荔园1栋 · 二楼打印处',2.839,7.674,h,5.137,1.173,h+1.04,'生活');
  route(g,'荔园1栋西梯上二楼打印处',[-.836,7.776,b],[[-.836,2.131],[.831,2.137],[.831,7.976],[4.924,7.982],[4.918,2.271]],h);
  route(g,'荔园1栋二楼打印处下西梯',[4.92,2.272,h],[[4.918,7.979],[.831,7.984],[.831,2.058],[-.836,2.072],[-.836,7.781]],b);
 });
}

