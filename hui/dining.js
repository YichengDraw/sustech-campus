import {serveBay,staffLane} from './catering.js';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,TAU,seedRand,shift} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {plant} from '../center/furniture.js';
import {cup,waterBottle} from '../lakeside/appliances.js';
import {sheet} from './finishes.js';
import {route} from './body.js';
function merge(list){
 const parts=list.map(g=>g.index?g.toNonIndexed():g);
 const geo=mergeGeometries(parts);new Set([...list,...parts]).forEach(g=>g.dispose());return geo;
}
function chairGeometry(k){
 const front=new T.Shape();
 front.moveTo(-.18,.516);front.lineTo(-.208,.839);
 front.quadraticCurveTo(-.17,.968,0,.956);front.quadraticCurveTo(.17,.965,.208,.839);
 front.lineTo(.189,.516);front.quadraticCurveTo(0,.496,-.18,.516);
 const back=new T.ExtrudeGeometry(front,{depth:.026,bevelEnabled:true,bevelSegments:1,bevelThickness:.012,bevelSize:.011,curveSegments:5});
 back.rotateX(.089).translate(0,0,.164);
 const cushion=new RoundedBoxGeometry(.437,.087,.437,1,.033).translate(0,.421,-.017);
 k.geos.banquet=merge([back,cushion]);
 const parts=[];
 const rod=(a,b)=>{const vec=new T.Vector3(...b).sub(new T.Vector3(...a)),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),vec.clone().normalize());
 parts.push(new T.CylinderGeometry(.0134,.0134,vec.length(),7,1,true).applyQuaternion(q).translate(...a.map((v,i)=>(v+b[i])/2)));};
 for(const s of [-1,1]){
  rod([s*.211,.016,-.233],[s*.18,.388,-.177]);rod([s*.18,.388,-.177],[s*.182,.388,.209]);
  rod([s*.21,.009,.254],[s*.191,.38,.217]);rod([s*.215,.242,-.19],[s*.205,.242,.231]);
  rod([s*.191,.38,.217],[s*.204,.516,.226]);rod([s*.204,.516,.226],[s*.224,.836,.268]);
  const v=[[s*.224,.836,.268],[s*.201,.898,.269],[s*.163,.93,.272],[0,.994,.279]];
  for(let j=1;j<v.length;j++)rod(v[j-1],v[j]);
 }
 for(let z of [-.182,.203])rod([-.191,.38,z],[.191,.38,z]);
 k.geos.banquetLegs=merge(parts);
}
function table(f,x,z,rng){
 const {k,b}=f;
 const red=0xae3435;
 f.ctr(x,b+.745,z,1.36,.052,.891,0x52382a,'wood',0,true);
 f.ctr(x,b+.769,z,1.347,.014,.883,0xbaa699,'desk');
 f.ctr(x,b+.662,z,1.195,.128,.699,0x493428,'wood');
 for(let t of [-1,1])for(let s of [-1,1]){
  f.ctr(x+t*.573,b+.327,z+s*.334,.053,.654,.057,0x322d2c,'trim');
  const rot=f.a+(s<0?PI:0)+.172*(rng()-.5);
  const p=f.p(x+t*.335+.049*(rng()-.5),z+s*(.657+.057*rng()));
  k.primitive('banquet',p,b,1,1,1,k.blend(red,.137),'textile',rot);
  k.primitive('banquetLegs',p,b,1,1,1,0xd4a35b,'alum',rot);
  k.solidBox(p,b+.262,.434,.514,.447,rot);
  k.solidBox(shift(p,rot,0,.243),b+.67,.397,.478,.059,rot);
  k.seat(p,b,-rot,'教工餐厅 · 用餐',.467);
  const floorY=k.ground+b,deskEdge=(Math.abs(f.uv(p)[1]-z)-.4455)/Math.cos(rot-f.a-(s<0?PI:0));
  k.seating.at(-1).posture={floorY,kneeY:floorY+.65,deskY:floorY+.776,deskEdge};
  k.shadow(p,b,.877,.94,rot);
 }
 k.solidBox(f.p(x,z),b+.388,1.36,.776,.89,f.a);
 k.shadow(f.p(x,z),b,2.151,1.744,f.a);
 if(rng()>.411){
  f.ctr(x-.505,b+.838,z,.168,.124,.113,0xe5d8c6,'desk');
  f.ctr(x-.503,b+.908,z,.133,.019,.046,0xf5f3ee,'read');
 }
}
// The repeated serving modules are visible from the courtyard. Keep the glass
// above the open hand-over slot, leave the two metre preparation aisle visible.
function pass(f,x,i,j,rnd){
 const {k,b}=f,Y=b+1.207,z=-4.733;
 const u=x+[-1.768,-1.268,-.196,.29,.775,1.259,1.742][j];
 const palettes=[
  [0xede8d8,0xe5af67,0xf3e7cd,0xb68552,0xe6bc7c,0xc8a165,0xf3e8d9],
  [0xe8d1a2,0xf5edd6,0x76492d,0xb47c40,0xe3ba5c,0xfdedce,0xf8da78],
  [0x924b2c,0xa74f2b,0xe2a453,0x873d29,0xb95828,0xe0aa61,0x7f4f23],
  [0x64904d,0x6c9833,0xd38331,0x577f27,0x8aa54f,0xbcc074,0xb77652],
  [0xb3935f,0xd8cbb1,0xd5b55b,0xa25c33,0xb6bc79,0xc9b882,0xd9944a]
 ];
 const c=palettes[i][j],frame=0x9ba3a3;
 if(i!==4){
  f.ctr(u,Y-.07,z,.476,.13,.332,frame,'hatch');
  f.ctr(u,Y-.004,z,.48,.018,.354,0xedebe2,'hatch');
  f.ctr(u,Y+.003,z,.437,.015,.317,0x69706e,'hatch');
  k.primitive('pad',f.p(u,z),Y+.011,.426,.032,.309,c,'food',f.a);
  for(const t of [-1,1])f.ctr(u+t*.217,Y+.009,z,.006,.016,.322,0xf7f6ec,'hatch');
 }else{
  k.cyl(f.p(u,z),Y-.045,.171,.185,frame,'hatch');
  k.cyl(f.p(u,z),Y+.048,.173,.018,0xe8e9dd,'hatch');
  k.cyl(f.p(u,z),Y+.059,.16,.015,c,'food');
 }
 if(i===0||i===1&&j%4===1){
  for(let a=-1;a<=1;a++)for(let d of [-1,1]){
   const x=u+a*.127+.009*(rnd()-.5),v=z+d*.072;
   k.primitive('smooth',f.p(x,v),Y+.042,.123,.101,.122,c,'food');
   if(j%2===1){
    for(let p of [0,1,2])k.primitive('globe',f.p(x+.013*Math.sin(p*2),v+.013*Math.cos(p*2)),Y+.086,.038,.029,.04,0xe2bf88,'food');
   }
  }
 }else if(i!==4){
  for(let j=0;j<18;j++){
   const a=u+(.35*rnd()-.17),v=z+(.25*rnd()-.125);
   const d=.041+.032*rnd(),h=i===3?.036:.049;
   const color=j%7===0?0x748936:j%5===0?0xeb9a42:c;
   k.primitive('globe',f.p(a,v),Y+.034+.018*rnd(),d*1.24,h,d,k.blend(color,.26),'food',f.a+6.7*rnd());
  }
 }else{
  for(let j=0;j<8;j++){
   const a=u+(.164*rnd()-.082),v=z+(.171*rnd()-.087);
   k.primitive('globe',f.p(a,v),Y+.073,.041,.018,.043,j%3===1?0x457439:0xe7d3b5,'food');
  }
 }
 if(j%3===1||i===4){
  const height=Y+(i===4?.087:.051);
  k.primitive('smooth',f.p(u+.051,z),height,.093,.016,.103,0xcecdc5,'hatch');
  f.beam(u+.054,height,z-.021,u+.118,height+.115,z-.271,.009,0xe6e7e3,'hatch');
 }
}
function prepWall(f,x,i,width,Y){
 const {b,k}=f,rnd=seedRand(11741+i);
 // Reflective backsplash and overlapping brushed steel shelf edges.
 for(let j=-2;j<=2;j++){
  const u=x+j*width/5;
  f.ctr(u,b+1.875,-6.644,width/5-.006,1.587,.034,j%2?0xc9d0cd:0xd7ddda,'hatch');
 }
 f.ctr(x,b+1.114,-6.311,width,.056,.694,0xe3e2db,'hatch');
 f.ctr(x,b+2.458,-6.389,width-.009,.381,.547,0xbfc7c7,'hatch');
 f.ctr(x,b+2.252,-6.168,width-.031,.046,.148,0x6d787b,'hatch');
 f.ctr(x,b+2.222,-6.171,width-.107,.016,.057,0xf3f0dd,'lamp');
 f.ctr(x,b+2.262,-4.522,width-.079,.138,.417,0xabb1af,'hatch');
 f.ctr(x,b+2.189,-4.578,width-.12,.021,.083,0xfff7d9,'lamp');
 f.ctr(x,b+1.785,-6.49,width-.21,.042,.309,0xcfd3d3,'hatch');
 for(let j=-1;j<=1;j++){
  f.ctr(x+j*1.553,b+1.676,-6.576,.043,.241,.067,0x808d91,'hatch');
  const u=x+j*1.429-.043;
  if((i+j)%2===0){
   for(let t=0;t<8;t++){
    k.cyl(f.p(u,-6.247),b+1.154+.024*t,.123,.023,0xfbf4df,'food');
    k.cyl(f.p(u+.011,-6.254),b+1.17+.024*t,.102,.015,0xccc7bb,'food');
   }
   f.ctr(u+.396,b+1.248,-6.12,.313,.219,.264,0xbd9c6e,'food');
   for(let t=0;t<9;t++)f.ctr(u+.292+t*.025,b+1.374,-6.124,.021,.074+.088*rnd(),.187,0xf1dfba,'food');
  }else{
   k.cyl(f.p(u,-6.295),b+1.347,.238,.42,0xaeb6b8,'hatch');
   k.cyl(f.p(u,-6.295),b+1.561,.242,.035,0xf0f0ec,'hatch');
   k.cyl(f.p(u,-6.295),b+1.59,.041,.068,0x303532,'trim');
   for(let t of [-1,1])f.ctr(u+t*.251,b+1.449,-6.295,.084,.045,.134,0x364041,'trim');
  }
  if(j!==0)for(let v=0;v<3;v++){
   const r=v===1?.076:.059,top=b+1.994+(v===1?.04:0),w=u+(v-1)*.177;
   k.cyl(f.p(w,-6.462),(top+b+1.808)/2,r,top-b-1.808,[0xecdbc1,0x873a22,0xa9814a][v],'food');
   k.cyl(f.p(w,-6.462),top,r+.002,.028,[0x854124,0x476460,0x303739][v],'hatch');
   k.cyl(f.p(w,-6.462),top-.109,r+.002,.081,0xf7f0e2,'food');
  }
 }
 for(let j=0;j<7;j++)pass(f,x,i,j,rnd);
}
function service(f){
 const {k,b,h}=f,Y=b+h-.223;
 k.zone='canteen'; k.kitchen=f;
 k.mm.hatch=new T.MeshStandardMaterial({roughness:.328,metalness:.356,envMapIntensity:1.179});
 k.mm.food=new T.MeshStandardMaterial({roughness:.59,metalness:.011});
 f.ctr(-2.212,b+1.021,-4.222,21.423,.043,.843,0xd7d7c9,'alum',0,true);
 f.ctr(-2.212,b+1.007,-3.79,21.425,.07,.021,0xc6cdcb,'trim');
 f.ctr(-2.212,b+.474,-4.411,21.303,.934,.431,0xc7c9c2,'trim');
 f.ctr(-2.212,b+.084,-4.319,21.335,.164,.483,0x666d67,'trim');
 k.solidBox(f.p(-2.212,-4.222),b+.505,21.43,1.01,.843,f.a);
 k.solidBox(f.p(-2.212,-4.339),b+2.162,21.43,1.313,.098,f.a);
 f.ctr(-2.212,b+2.911,-4.361,21.304,.219,.306,0xf1eee3,'render');
 const tags=['蒸点','主食','热菜','时蔬','汤品'];
 const width=4.218,c0=-10.642;
 for(let i=0;i<5;i++){
  const x=c0+i*width;
  for(const t of [-1,0,1]){
   f.ctr(x+t*(width*.494),b+1.945,-4.301,.059,1.916,.068,0x293230,'trim');
  }
  for(let y of [1.638,1.942,2.742])f.ctr(x,b+y,-4.301,width,.057,.09,0x303532,'trim');
  sheet(f,x,b+2.185,-4.276,width-.077,1.076,'glass',0xb1c7c6);
  f.ctr(x,b+2.523,-4.253,width-.089,.422,.035,0xea6340,'food');
  for(const t of [-1,1]){
   const u=x+1.066*t;
   f.ctr(u,b+2.517,-4.229,1.454,.326,.026,0xf1a566,'food');
   f.ctr(u,b+2.516,-4.207,1.427,.305,.022,0xe85b31,'food');
   f.sign(u-.413,-4.188,u+.614,-4.188,b+2.562,.136,'创园教工餐厅');
   f.sign(u-.449,-4.188,u+.632,-4.188,b+2.447,.065,'Chuang Yuan Staff Cafeteria');
   // Ceramic plate / garnish pictogram in the orange stall heading.
   const orient=new T.Quaternion().setFromEuler(new T.Euler(PI*.5,f.a,.0,'YXZ'));
   for(let m=0;m<3;m++)k.primitive('disc',f.p(u-.53,-4.183+m*.009),b+2.511,.236-.045*m,.016,.236-.045*m,[0x324540,0xfff5dc,0xbe7b3b][m],'food',orient);
   for(let m=0;m<5;m++)k.primitive('globe',f.p(u-.53+.041*Math.cos(m*1.257),-4.149),b+2.511+.041*Math.sin(m*1.257),.048,.038,.017,[0xe8b649,0x78963b,0xdb7834][m%3],'food');
  }
  f.ctr(x,b+2.536,-4.171,.579,.273,.031,0xf7e8bf,'food');
  f.sign(x-.263,-4.151,x+.263,-4.151,b+2.545,.181,tags[i],'#7e351f');
  serveBay(f,x,i,tags[i]);
  k.zone='serving';prepWall(f,x,i,width,Y);k.zone='canteen';
  f.ctr(x-1.453,b+1.151,-3.975,.251,.231,.237,0x394341,'trim');
  f.ctr(x-1.453,b+1.212,-3.849,.201,.093,.021,0x30443f,'line');
  f.sign(x-1.539,-3.832,x-1.367,-3.832,b+1.212,.041,'请 刷 卡','#daf7d5');
  for(let j=0;j<6;j++)f.ctr(x-1.515+.024*j,b+1.119,-3.851,.018,.016,.013,j===5?0x5b9a6a:0x8b9190,'trim');

 }
 staffLane(f);
 f.wall(-14.26,-6.733,9.12,-6.733,b,Y,.126,0xdadde0,'render',true,true);
 f.ctr(-2.528,b+.622,-6.371,22.36,.924,.612,0xc1beb7,'hatch');
 const q=frame(k,f.p(-13.737,2.015),f.a+PI/2);
 q.ctr(0,b+.502,0,4.814,1,.985,0xb5bcba,'trim',0,false,true);
 q.ctr(0,b+1.049,0,4.882,.081,1.032,0xc9c9c3,'alum',0,false,true);
 for(const slot of [-1.925,.796]){
  (k.foodReturns??=[]).push([q.pt(slot,k.ground+b+1.0895,.222),q.a]);
  q.ctr(slot,b+1.09,.219,.518,.002,.417,0x74887d,'trim');
 }
 q.ctr(0,b+1.809,-.417,2.941,.372,.059,0x385c56,'trim');
 q.sign(-1.355,-.381,1.355,-.381,b+1.824,.238,'餐具回收  ·  RETURN');
 for(let i of [-1.322,.21,1.36])for(let j=0;j<6;j++){
  const x=i+.007*Math.sin(10*i+j),z=.037+.007*Math.cos(5*i+j);
  k.cyl(q.p(x,z),b+1.1+j*.039,.115,.018,0xaca89c,'desk');
  k.cyl(q.p(x,z),b+1.117+j*.039,.148,.022,0xf6f0e6,'desk');
  k.cyl(q.p(x,z),b+1.131+j*.039,.124,.009,0xe3dfd4,'desk');
 }
 for(let i=0;i<8;i++){
  q.ctr(-.623,b+1.101+i*.027,.124,.464,.024,.342,0x416969,'trim');
  q.ctr(-.623,b+1.113+i*.027,.125,.429,.006,.301,0x345051,'trim');
 }
 k.action(q.p(.91,.387),b+1.046,'查看餐具回收指引',()=> '把使用后的托盘放在回收台，餐具叠放到两侧。');
}
function systems(f){
 const {k,b,h}=f,Y=b+h-.251;
 k.zone='canteen';
 for(const x of [-9.472,-2.374,5.981])for(let z of [-2.777,3.612]){
  f.ctr(x,(b+Y)/2,z,.521,Y-b,.539,0xf4f2ee,'render',0,true,true);
  f.ctr(x,b+.107,z,.555,.215,.558,0x9a9e99,'trim');
  f.ctr(x,b+1.664,z+.29,.311,.492,.034,0x517974,'trim');
  f.sign(x-.145,z+.314,x+.145,z+.314,b+1.665,.131,'节约粮食');
 }
 for(let v of [-3.363,.453,3.904]){
  f.beam(-14.191,Y-.274,v,8.995,Y-.274,v,.056,0xb43829,'trim');
  for(let j=0;j<7;j++){
   const x=j*3.489-12.983;
   f.posts(x,v,Y-.497,Y-.243,.025,0x9f4334,false);
   f.posts(x,v,Y-.503,Y-.485,.058,0x913928,false);
   f.ctr(x,Y-.173,v,.023,.336,.027,0x767e7a,'trim');
  }
 }
 for(let x of [-11.725,-4.944,2.636,7.724]){
  f.beam(x,Y-.394,-6.828,x,Y-.394,6.89,.032,0xbd3e31,'trim');
 }
 for(let x of [-11.739,-7.932,-4.491,-.631,2.615,7.113]){
  for(let z of [-4.392,-1.445,1.977,5.33]){
   f.ctr(x,Y-.477,z,.422,.136,1.279,0xdddcd8,'trim');
   f.ctr(x,Y-.551,z,.359,.032,1.218,0xf9f4de,'lamp');
   for(let s of [-1,1])f.ctr(x,Y-.22,z+.466*s,.016,.457,.016,0x797e7d,'trim');
   k.light(f.p(x,z),Y-.626,19.7,7.361,0xfff1d1);
  }
 }
 for(let x of [-9.54,-2.48,5.57]){
  f.ctr(x,Y-.137,1.074,.899,.227,1.238,0xeff0eb,'trim');
  for(let j=0;j<12;j++)f.ctr(x,Y-.257,.576+.09*j,.636,.02,.064,0x747d79,'trim');
 }
}
export function canteen(f){
 const {k,b}=f,rng=seedRand(5247);
 k.zone='canteen';chairGeometry(k);
 service(f);systems(f);
 const xs=[-11.716,-10.208,-8.113,-5.954,-3.6,-1.171,.69,4.669,7.451];
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){
  if(i===6&&j>0)continue;
  table(f,xs[i],[-.732,2.116,5.08][j],rng);
 }
 cup(f,-8.314,5.121,b+.778);waterBottle(f,4.413,2.161,b+.778);

 for(let x of [-11.228,-1.41,7.716])plant(k,f.p(x,6.615),b,1.55,0x40774a);
 route(f,'教工餐厅 · 门口到热菜档',[f.entry,8.861,f.street+.017],[[f.entry,4.081],[f.entry,-2.099],[-1.73,-2.086],[-1.73,-3.15]],b);
 route(f,'教工餐厅 · 穿过餐桌',[f.entry,3.04,b],[[f.entry,3.517],[.251,3.517],[.251,2.431]],b);
 f.spawn('创园教工餐厅',2.135,6.084,b,-4.641,-3.88,b+1.414);
 f.spawn('创园餐厅 · 取餐窗',2.923,-1.227,b,-3.714,-4.48,b+1.445);
}
