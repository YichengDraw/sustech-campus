import {wireChair} from './reading.js';
import {displayCubbies,joyCeiling} from './showcase.js';
import {hotFood} from './kitchen.js';
import * as T from 'three';
import {lunchware} from './lunch.js';
import {PI,TAU,shift,seedRand} from '../../center/kit.js';
import {chair,plant} from '../../center/furniture.js';
import {child,ivory,ash,steel,ink,iron,jade,pave,fins,group,spot,flowerPot} from './model.js';
export function meal(f,x,y,z,style,name){
 const {k}=f,g=lunchware(k,style);
 if(!k.mm.plates)k.mm.plates=new T.MeshStandardMaterial({vertexColors:true,roughness:.318,metalness:.178});
 const mesh=new T.Mesh(g,k.mm.plates);
 mesh.position.fromArray(f.pt(x,k.ground+y+.035,z));mesh.rotation.y=f.a;mesh.castShadow=mesh.receiveShadow=true;mesh.name=name;
 const toy={mesh,pos:mesh.position.toArray(),isGardenTray:true,size:[.393,.057,.29],yaw:f.a,mass:.625,friction:.668,bounce:.061,drag:.05,name,label:'端起'+name};
 k.loose.add(mesh);k.toys.push(toy);
 return toy;
}
export function refectoryTable(f,x,z,y,kind=0,n=2,offset=0){
 const {k}=f,p=f.p(x,z),q=child(f,x,z,offset);
 const joined=kind===0&&z>6.5&&x>-.14;
 const w=n===1?.75:joined?1.857:kind===0?1.54:1.43,d=joined?1.128:kind===0?.816:.795,h=.748;
 const leg=kind===0?(k.rand()>.52&&!(joined&&x>10)?0xe2e4dd:0x303435):0x99928a;
 const label=kind===0?'欣园餐厅 · 就餐':kind===1?'荔园餐厅一层 · 就餐':'荔园餐厅二层 · 就餐';
 const c=kind===0?0xefd6ac:kind===1?0xdbc3a1:0xe5cdac;
 q.ctr(0,y+h-.021,0,w,.047,d,c,'desk');
 q.ctr(0,y+h-.064,0,w-.061,.043,d-.081,leg,'read');
 for(let i of [-1,1])for(let j of [-1,1])
  q.ctr(i*(w*.5-.066),y+.339,j*(d*.5-.054),.036,.681,.038,leg,'alum');
 if(!kind){
  // A dark folded edge runs flush with the laminate. Long paired tables
  // retain the narrow aluminium joint visible down the middle.
  for(const a of [-1,1]){
   q.ctr(a*w*.5,y+h-.026,0,.012,.038,d+.006,leg,'alum');
   q.ctr(0,y+h-.026,a*d*.5,w-.005,.038,.011,leg,'alum');
  }
  q.ctr(0,y+h+.004,0,w,.009,.021,0xc0c5bf,'alum');
  q.ctr(0,y+h+.048,0,.168,.084,.102,k.rand()<.881?0x39a6ec:0x2a719b,'read');
  q.ctr(0,y+h+.016,0,.174,.009,.107,0x306089,'read');
  q.ctr(0,y+h+.091,0,.156,.007,.081,0x62bdf8,'read');
  q.ctr(0,y+h+.057,.053,.118,.021,.005,0xe5edf4,'read');
  // A small fold emerges from the dispenser's top slot.
  const tip=.021+.019*(.5+.5*Math.sin(x*81.27+z));
  q.ctr(0,y+h+.096,0,.113,.004,.017,0x284755,'read');
  const slip=[q.pt(-.05,y+h+.097,.003),q.pt(.05,y+h+.097,.003),
              q.pt(.043,y+h+.097+tip,-.01),q.pt(-.038,y+h+.091+tip,-.009)];
  k.face(slip,0xf6f6f1,'read');k.face(slip.reverse(),0xecefeb,'read');
 }else if(k.rand()<.52){
  q.ctr(w*.5-.106,y+h+.004,0,.104,.007,.148,0xb85c39,'read');
  q.ctr(w*.5-.106,y+h+.009,0,.08,.004,.078,0xebe8de,'read');
 }
 k.solidBox(p,y+h*.5,w,h,d,q.a);k.shadow(p,y,w+.65,d+.51,q.a);
 for(let s of [-1,1])for(let i=0;i<n;i++){
  const rot=q.a+(s<0?PI:0)+(k.rand()-.5)*.13;
  const p=q.p((i+.5-n*.5)*.639,s*((joined?.76:.632)+k.rand()*.046));
  const shade=kind===0?(k.rand()<.49?0x50c559:0xebece7):kind===1?0xd6c1a4:0xd2a779;
  if(!kind)wireChair(k,p,y,rot,shade,label);
  else chair(k,p,y,rot,{scale:.966,label,col:shade,frame:0x989e9d});
 }
}
export function diningCeiling(f,x,z,X,Z,y,kind){
 const {k}=f,w=X-x,d=Z-z;
 if(kind===0){
  joyCeiling(f,x,z,w,d,y);
  f.ctr((x+X)/2,y+.066,(z+Z)/2,w,.132,d,0x6f7279,'solid');
  for(const p of [z+.7,z+2.13,Z-.98]){
   f.ctr((x+X)/2,y-.107,p,w,.096,.104,0x686a6b,'alum');
  }
  for(let i=0;i<14;i++)f.ctr(x+w*(i+.5)/14,y-.127,(z+Z)/2,.147,.186,d,0x767a7b,'solid');
  for(let i=0;i<5;i++){
   const a=x+w*(i+.5)/5,b=z+d*.465;
   f.ctr(a,y-.242,b,1.192,.146,1.192,0xecebe3,'solid');
   f.ctr(a,y-.317,b,1.061,.032,1.061,0x42484b,'alum');
   f.ctr(a,y-.368,b,.911,.079,.911,0xc6c7bf,'solid');
   for(let u of [-1,1])f.ctr(a+u*.381,y-.411,b,.061,.014,.704,0x858985,'alum');
  }
  for(let i=0;i<9;i++)for(let j=0;j<2;j++){
   const a=x+1.48+i*(w-2.96)/8,b=z+(j?.734:.28)*d;
   k.cyl(f.p(a,b),y-.335,.012,.651,0x222932,'alum',false,false,'tube');
   k.cyl(f.p(a,b),y-.742,.401,.282,0x373a3d,'read',false,false,'disc');
   k.cyl(f.p(a,b),y-.885,.39,.018,0xfff4d2,'lamp',false,false,'disc');
   if(i%3===1)k.light(f.p(a,b),y-.949,12.8,5.68,0xfff3d5);
  }
  for(let i=0;i<10;i++)for(let j=0;j<4;j++){
   const a=x+(i+.52)*w/10,b=z+(j+.5)*d/4;
   k.cyl(f.p(a,b),y-.222,.078,.062,0xf9ecce,'lamp',false,false,'tube');
  }
 }else{
  const pts=[[x,z],[X,z],[X,Z],[x,Z]];
  k.face(pts.map(([a,b])=>f.pt(a,y,b)),0xe4dfd0,'screenCeil',pts.map(([a,b])=>[a*1.37,b*1.37]));
  for(let i=0;i<10;i++)for(let j=0;j<5;j++){
   const a=x+(i+.5)*w/10,b=z+(j+.5)*d/5;
   f.ctr(a,y-.044,b,1.432,.091,.268,0xd5d5d2,'alum');
   f.ctr(a,y-.094,b,1.381,.019,.213,0xf9f6ea,'lamp');
   if(i%4===1&&j%2===0)k.light(f.p(a,b),y-.169,13.7,6.5,0xfff5dc);
  }
 }
}
export function stall(f,x,z,y,w,name,kind=0,index=0){
 const {k}=f,q=child(f,x,z),h=kind===0?3.43:3.21,screenY=y+2.31;
 q.ctr(0,y+.438,0,w-.019,.876,.791,kind?0xd0d3ca:0xc8bca6,'read',0,false,true);
 if(!kind)q.ctr(0,y+.469,.406,w-.414,.769,.036,0xcebea4,'tile');
 q.ctr(0,y+.067,.395,w-.02,.129,.024,0x55534e,'alum');
 q.ctr(0,y+.909,0,w+.018,.091,.994,0xcbccc6,'brushed',0,false,true);
 q.ctr(0,y+1.46,-.598,w,2.92,.117,0x4a4a3c,'read',0,false,true);
 q.ctr(0,y+1.422,-.121,w-.18,.986,.023,0x92bdb7,'glass');
 for(let s of [-1,1]){
  q.ctr(s*(w*.5-.043),y+1.58,0,.082,3.16,.77,kind?0x83837f:0xf2ebd9,'read',0,false,true);
  q.ctr(s*(w*.5-.126),y+1.51,.117,.036,1.088,.044,0x6b706f,'steel');
 }
 q.ctr(0,y+1.892,.103,w,.064,.531,0x747b77,'alum');
 q.ctr(0,y+1.851,.313,w-.262,.015,.06,0xffebc0,'lamp');
 if(!kind)displayCubbies(q,w,y,index,name);
 else{
  q.ctr(0,y+2.236,.002,w-.087,.611,.647,0x497973,'read');
  q.sign(-w*.463,.335,w*.463,.335,y+2.227,.388,name,'#f2f4e7');
  q.ctr(0,y+2.929,-.301,w-.082,.813,.11,0xeee7de,'read');
  for(let j=0;j<3;j++){
   const u=(j-1)*w*.312;
   q.ctr(u,y+2.926,-.018,w*.294,.586,.075,0xece8db,'read');
   for(let b=0;b<4;b++)q.ctr(u,y+2.86+b*.03,.028,w*.223,.011,.005,0x60736a,'read');
   q.ctr(u,y+3.087,.029,w*.244,.059,.01,j===2?0xd26b3a:0x4b9276,'read');
  }
 }
 hotFood(q,y,w,index,kind);
 const pos=w*.353;
 q.ctr(pos,y+1.044,.282,.244,.153,.294,0xe2dfd5,'read');
 q.ctr(pos,y+1.233,.282,.218,.142,.073,0x2f3937,'read');
 q.ctr(pos,y+1.232,.323,.175,.092,.011,0x406466,'line');
 q.sign(pos-.086,.334,pos+.086,.334,y+1.232,.039,'校园卡','#b8e9da');
 q.ctr(.628,y+1.063,.217,.592,.202,.026,0xd2d7cd,'read');
 q.sign(.358,.234,.894,.234,y+1.078,.121,'取餐处','#465f58');
}
export function mealStation(f,x,z,y,label,style){
 const {k}=f,q=child(f,x,z);
 const t=meal(q,0,y+.955,.294,style,label);
 const p=q.p(.543,.342);
 k.action(p,y+1.229,'重置'+label,actor=>{
  if(actor?.held===t)return '放下餐盘后可在窗口重新取餐';
  t.reset?.();return label+'已放至取餐台';
 },1.42);
}
export function trayReturn(f,x,z,y,a=0){
 const q=child(f,x,z,a);
 q.ctr(0,y+.548,0,2.379,1.092,.76,0xb3b8b6,'alum',0,true,true);
 q.ctr(0,y+1.131,0,2.431,.082,.786,0xc3c9c9,'brushed',0,false,true);
 q.ctr(0,y+1.599,-.33,2.397,.976,.038,0xc7cccc,'alum',0,false,true);
 q.ctr(0,y+1.871,-.295,2.366,.357,.038,0x377768,'read');
 q.sign(-1.09,-.261,1.09,-.261,y+1.872,.237,'餐 具 回 收 处','#f5edd1');
 for(const s of [-1,1]){
  q.ctr(s*.606,y+1.171,0,.98,.017,.49,0x4c5558,'brushed');
  for(let j=0;j<7;j++)q.ctr(s*.609,y+1.192+j*.021,0,.457,.019,.342,0xb4bfbd,'alum');
  q.k.solidBox(q.p(s*.609,0),y+1.25,.457,.157,.342,q.a);
 }

 const {k}=q;
 k.action(q.p(0,.225),y+1.869,'归还餐盘',actor=>{
  let count=0;
  for(const item of k.toys)if(item.isGardenTray&&item.body?.isEnabled()&&actor?.held!==item){
   const p=item.body.translation(),[u,v]=q.uv([p.x,p.z]),h=p.y-k.ground-y;
   if(Math.abs(u)<1.352&&v>-.391&&v<.839&&h>.742&&h<2.051){item.reset();count++}
  }
  return count?'餐盘已归还，谢谢！':'朝回收台按 G 放下餐盘，再对准上方标牌按 E 归还';
 },2.023);
}
export function carryTrays(k){
 const items=k.toys.filter(t=>t.isGardenTray);
 k.updaters.push((_dt,_time,cam)=>{
  if(!cam)return;
  for(const tray of items)if(tray.body&&!tray.body.isEnabled()&&tray.mesh.visible){
   // A tray is carried flat instead of held upright like a book.
   tray.mesh.rotation.set(Math.max(-.174,Math.min(.121,cam.rotation.x*.21)),cam.rotation.y-.052,.012,'YXZ');
  }
 });
}
