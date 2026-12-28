import * as T from 'three';
import {PI,TAU,seedRand,shift} from '../center/kit.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {frame,texture} from '../gym/frame.js';
import {chair,plant,table,monitor} from '../center/furniture.js';
import {sheet} from './finishes.js';
import world from './coasts.json';
function geography(c,w,h){
 const gradient=c.createLinearGradient(0,0,0,h);
 gradient.addColorStop(0,'#c5dce9');gradient.addColorStop(.53,'#84bdd9');gradient.addColorStop(1,'#e2e9e3');
 c.fillStyle=gradient;c.fillRect(0,0,w,h);c.save();c.scale(w/1080,h/540);
 for(let a of world){
  c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();
  c.strokeStyle='#dde5d5';c.lineWidth=7;c.stroke();
  c.fillStyle='#9fc69e';c.fill();c.strokeStyle='#669672';c.lineWidth=1.2;c.stroke();
 }
 c.fillStyle='rgba(45,105,126,.168)';
 for(let i=0;i<=24;i++){
  c.fillRect(i*45,0,.7,540);if(i<=12)c.fillRect(0,i*45,1080,.7);
 }
 c.font='600 16px sans-serif';c.fillStyle='#3b738c';
 for(const [x,y,label]of [[69,259,'太 平 洋'],[439,287,'大 西 洋'],[746,316,'印 度 洋'],[947,283,'太 平 洋'],[438,47,'北 冰 洋']]){
  c.fillText(label,x,y);
 }
 c.restore();
}
function rib(c,w,h){
 for(let j=0;j<32;j++){
  const a=h*j/32;
  c.fillStyle='#4f504e';c.fillRect(0,a,w,h/32);
  c.fillStyle='#eeefec';c.fillRect(0,a,w,h/32*.616);
  c.fillStyle='#868983';c.fillRect(0,a+3.54,w,1.41);
 }
}
function drape(){
 const g=new T.PlaneGeometry(1,1,27,2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),d=Math.sin(TAU*x*5.994+.538*y+.506);
  p.setXYZ(i,x*(1-.048*y),y+.021*d*(.5-y),d*.044);
 }
 g.computeVertexNormals();return g;
}
function merged(list){
 const polys=list.map(x=>x.index?x.toNonIndexed():x);
 const out=mergeGeometries(polys);new Set([...list,...polys]).forEach(g=>g.dispose());return out;
}
function rod([x,y,z],[u,v,w],r=.014){
 const d=new T.Vector3(u-x,v-y,w-z);
 return new T.CylinderGeometry(r,r,d.length(),7,1,true).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())).translate((x+u)/2,(y+v)/2,(z+w)/2);
}
function seats(k){
 const parts=[];
 for(let s of [-1,1]){
  parts.push(rod([s*.222,.014,.233],[s*.227,.385,-.173],.018),rod([s*.236,.014,-.251],[s*.236,.381,.198],.018));
  parts.push(rod([s*.218,.405,.183],[s*.214,.869,.261],.018));
  parts.push(rod([s*.221,.422,.157],[s*.247,.648,.16],.014));
  parts.push(rod([s*.247,.658,.156],[s*.247,.651,-.137],.014));
 }
 parts.push(rod([-.21,.374,-.143],[.214,.374,-.143],.016),rod([-.21,.379,.161],[.21,.379,.161],.016));
 k.geos.fold=merged(parts);
 const seat=new RoundedBoxGeometry(.467,.064,.445,1,.027).translate(0,.427,-.015);
 const back=new RoundedBoxGeometry(.453,.443,.077,1,.035).rotateX(.171).translate(0,.7,.223);
 const arms=[-1,1].map(s=>new T.BoxGeometry(.067,.036,.347).translate(s*.247,.67,.014));
 k.geos.foldUpholstery=merged([seat,back,...arms]);
 const base=[];
 for(let s of [-1,1]){
  const x=.253*s;
  base.push(rod([x,.019,.149],[x,.019,-.296],.019),rod([x,.019,-.296],[x,.384,-.206],.019),rod([x,.384,-.206],[x,.396,.147],.018));
  base.push(rod([x,.388,-.146],[x,.657,-.173],.014),rod([x,.657,-.173],[x,.657,.139],.014));
  base.push(new T.BoxGeometry(.056,.044,.381).translate(x,.674,.013));
 }
 base.push(rod([-.25,.019,.149],[.25,.019,.149],.019));
 k.geos.cantilever=merged(base);
 k.geos.highBack=merged([
  new RoundedBoxGeometry(.498,.098,.489,1,.048).translate(0,.427,0),
  new RoundedBoxGeometry(.487,.67,.121,1,.058).rotateX(.157).translate(0,.788,.236)
 ]);
}
export function roomMaterials(k){
 seats(k);k.geos.drapery=drape();
 k.mm.atlas=new T.MeshStandardMaterial({map:texture(1024,512,geography),roughness:.632,metalness:.04});
 k.mm.rib=new T.MeshStandardMaterial({map:texture(128,256,rib),roughness:.664,metalness:.17,side:T.DoubleSide});
 k.mm.blinds=new T.MeshStandardMaterial({roughness:.863,metalness:.024,side:T.DoubleSide});
 k.mm.percale=new T.MeshStandardMaterial({roughness:.917,side:T.DoubleSide});
}
export function lecturerSeat(q,x,z,y,foldable=false){
 const {k,a}=q,p=q.p(x,z);
 k.primitive('fold',p,y,1,1,1,0xb0b3ae,'alum',a);
 k.primitive('foldUpholstery',p,y,1,1,1,0x2a3030,'textile',a);
 k.seat(p,y,-a,'415 报告厅 · 听讲',.462);
 k.solidBox(p,y+.271,.462,.512,.438,a);
 k.solidBox(q.p(x,z+.203),y+.69,.445,.447,.087,a);
 k.shadow(p,y,.901,.849,a);
 const tablet=()=>{
  q.ctr(x+.244,y+.692,z-.199,.033,.052,.378,0x383b3b,'alum');
  k.primitive('pad',q.p(x+.078,z-.293),y+.751,.376,.023,.266,0x272e2f,'desk',a);
  q.ctr(x+.252,y+.729,z-.292,.037,.061,.243,0x313635,'trim');
 };
 if(!foldable){tablet();return;}
 const pivot=new T.Group();pivot.position.fromArray(q.pt(x+.259,y+.72,z-.246));
 pivot.rotation.set(0,a,0,'YXZ');k.getZone().add(pivot);
 const unit=k.bind(pivot,tablet);
 let open=0,target=0;
 k.kinematics.push({pivot,offset:[-.185,.024,-.047],size:[.381,.037,.271]});
 k.action(q.p(x+.238,z-.329),y+.778,()=>target?'放下写字板':'翻起写字板',()=>{
  target=target?0:1;return target?'写字板已翻起':'写字板已放平';
 },1.75);
 k.updaters.push(dt=>{
  if(open===target)return;
  open+=Math.sign(target-open)*Math.min(dt*1.98,Math.abs(target-open));
  pivot.rotation.z=1.447*open*open*(3-2*open);unit.dirty=true;
 });
}
export function highSeat(q,x,z,y,a=0,name='会议室就座'){
 const {k}=q,p=q.p(x,z),r=q.a+a;
 k.primitive('cantilever',p,y,1,1,1,0xa4a6a3,'alum',r);
 k.primitive('highBack',p,y,1,1,1,k.blend(0x282724,.163),'textile',r);
 k.seat(p,y,-r,name,.473);
 k.solidBox(p,y+.267,.48,.52,.488,r);
 k.solidBox(shift(p,r,0,.255),y+.813,.479,.639,.091,r);
 k.shadow(p,y,1.04,.973,r);
}
export function whiteboard(q,x,z,y,width=2.718,h=1.346,mobile=false){
 const {k}=q;
 q.ctr(x,y,z,width+.061,h+.071,.063,0xa5afad,'trim');
 q.ctr(x,y,z+.042,width,h,.029,0xe5ede6,'desk');
 q.ctr(x,y-h/2-.057,z+.06,width+.117,.037,.119,0x8a9a97,'trim');
 for(let i=0;i<3;i++)q.ctr(x-.28+i*.182,y-h/2-.025,z+.086,.134,.018,.02,[0x2c2829,0x934d44,0x244966][i],'trim');
 if(mobile){
  const b=y-1.556;
  for(let s of [-1,1]){
   const u=x+s*(width/2-.063);
   q.ctr(u,b+1.025,z,.041,1.871,.057,0xa9aeaa,'trim');
   q.ctr(u,b+.133,z,.079,.069,.733,0x78817e,'trim');
   for(let t of [-1,1])q.beam(u-.031,b+.067,z+t*.277,u+.028,b+.067,z+t*.277,.061,0x252b2c,'rubber');
  }
  k.solidBox(q.p(x,z),b+.863,width,1.699,.477,q.a);
 }
}
export function lectern(q,x,z,b,colour=0x764732){
 const {k}=q;
 q.ctr(x,b+.591,z,.749,1.168,.465,colour,'wood',0,true,true);
 q.ctr(x,b+1.172,z,.934,.064,.61,0x43392d,'wood',0,false,true);
 q.ctr(x,b+.04,z,.844,.078,.549,0x48392c,'trim');
 q.sign(x-.341,z+.241,x+.341,z+.241,b+.777,.167,'SUSTech','#efece2');
 for(let i=0;i<7;i++)q.ctr(x+(i-3)*.093,b+.386,z+.231,.013,.497,.023,0x392b24,'trim');
 q.ctr(x,b+1.238,z+.056,.428,.047,.299,0x364242,'trim');
 q.ctr(x,b+1.366,z+.157,.424,.251,.028,0x2b3437,'trim');
 q.ctr(x,b+1.368,z+.174,.369,.206,.011,0x485858,'line');
 q.beam(x-.314,b+1.163,z,x-.316,b+1.47,z-.093,.012,0x202625);
 q.beam(x-.316,b+1.49,z-.074,x-.317,b+1.511,z-.156,.03,0x242525);
}
export function wallClock(q,x,z,y){
 const {k}=q;
 for(const [r,p,c]of [[.214,.014,0x403b32],[.193,.037,0xe7e5d9]]){
  q.beam(x,y,z+p,x,y,z+p+.024,r,c,'trim','disc');
 }
 for(let i=0;i<12;i++){
  const t=i*PI/6;
  q.beam(x+Math.sin(t)*.155,y+Math.cos(t)*.155,z+.067,x+Math.sin(t)*.177,y+Math.cos(t)*.177,z+.067,.0057,0x282924);
 }
 for(let angle of [.803,4.178]){
  const r=angle>3?.152:.112;
  q.beam(x,y,z+.081,x+Math.sin(angle)*r,y+Math.cos(angle)*r,z+.079,.008,0x292d28);
 }
}
export function paper(q,x,z,y,rng){
 q.ctr(x,y+.007,z,.217,.011,.282,0xf7f1e5,'desk');
 for(let i=0;i<11;i++){
  q.ctr(x-.021,y+.013,z+.067-.015*i,.058+rng()*.081,.002,.003,0x8e8f83,'desk');
 }
 q.ctr(x+.086,y+.014,z+.031,.009,.008,.149,0x343634,'trim',.117);
}
export function dispenser(q,x,z,b){
 q.ctr(x,b+.48,z,.326,.961,.34,0xe7e2d8,'desk',0,false,true);
 q.ctr(x,b+.699,z+.171,.252,.303,.026,0x434b47,'trim');
 for(let t of [-1,1])q.ctr(x+t*.069,b+.781,z+.205,.054,.085,.082,t===1?0x4b88a3:0xb55e4d,'trim');
 q.k.cyl(q.p(x,z),b+1.099,.139,.312,0x7299aa,'pane');
}
export function acTower(q,x,z,b){
 q.ctr(x,b+.989,z,.564,1.978,.343,0xe9e5da,'trim',0,false,true);
 sheet(q,x,b+1.665,z+.186,.467,.397,'baffle',0x495554);
 for(let i=0;i<23;i++)q.ctr(x,b+.152+.036*i,z+.186,.408,.014,.016,0x9aa29c,'trim');
 q.ctr(x,b+1.303,z+.177,.199,.086,.029,0x394345,'trim');
}
