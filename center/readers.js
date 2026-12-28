import {bags} from './satchel.js';
// Seating, detail geometry and hand-held books observed in the fourth-floor
// and ground-floor reading areas. The people use the campus actor pool.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {shift,PI,TAU,seedRand} from './kit.js';
import {folio} from './folio.js';
function curvedShell(k,name,wide){
 // The clear opening above the seat was visible from both sides of the
 // uninterrupted reading table. The edge returns to the back of the shell.
 const steps=[[-.227,.413,.406],[-.232,.437,.448],[-.215,.451,.474],[-.171,.457,.476],[-.06,.448,.471],[.04,.444,.467],[.12,.449,.454],[.169,.457,.442],[.191,.477,.427],[.195,.498,.425],[.204,.529,.417],[.21,.558,.422],[.222,.624,.433],[.23,.65,.445],[.245,.713,.462],[.268,.809,.475],[.273,.824,.468],[.273,.83,.438]];
 const t=wide?[-1,-.942,-.802,-.78,-.773,-.745,-.681,-.336,0,.336,.681,.745,.773,.78,.802,.942,1]:[-1,-.936,-.727,-.579,-.527,-.505,-.437,-.261,0,.261,.437,.505,.527,.579,.727,.936,1];
 const cols=t.length,N=cols*steps.length;
 const pos=[],uv=[],ind=[];
 const gap=([j,i])=>j>=9&&j<=12&&i>=5&&i<11;
 const stitch=(a,b)=>ind.push(a,b,a+N,b,b+N,a+N);
 for(let layer=0;layer<=1;layer++)for(let j=0;j<steps.length;j++){
  const [z,y,w]=steps[j],lo=steps[Math.max(0,j-1)],hi=steps[Math.min(j+1,steps.length-1)];
  const dy=hi[1]-lo[1],dz=hi[0]-lo[0],length=Math.hypot(dy,dz);
  for(let i=0;i<cols;i++){
   const x=t[i],edge=Math.pow(x,4),f=x*x;
   const back=wide?Number(j>8):T.MathUtils.smoothstep(j,5,13),sz=.012+.037*back;
   const lip=(j===0||j===1||j>=16)?edge*.008:0;
   const corner=(j===9||j===13)&&(i===5||i===11)?.017:0;
   const re=layer*(wide?.0115:.012);
   pos.push((w*.5-corner)*x,y+f*(.019-.031*back)-re*dz/length+(j<3?-1:1)*(-lip),z-sz*f+re*dy/length);
   uv.push(.5+.5*x,j/(steps.length-1));
   if(layer===0&&j+1<steps.length&&i+1<cols&&!gap([j,i])){
    const a=j*cols+i,b=a+1,c=b+cols,d=a+cols;
    ind.push(a,d,c,c,b,a,a+N,b+N,c+N,c+N,d+N,a+N);
    if(!j||gap([j-1,i]))stitch(a,b);
    if(i===cols-2||gap([j,i+1]))stitch(b,c);
    if(j===steps.length-2||gap([j+1,i]))stitch(c,d);
    if(!i||gap([j,i-1]))stitch(d,a);
   }
  }
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ind);geo.computeVertexNormals();k.geos[name]=geo;
}
function legs(k,name,sled){
 const pieces=[];
 function rod(a,b,r){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),axis=end.clone().sub(start);
  const g=new T.CylinderGeometry(r,r,axis.length(),7,1,true);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()));
  g.translate(...start.add(end).multiplyScalar(.5).toArray());pieces.push(g);
 }
 for(const sign of [-1,1]){
  const w=sled?.213:.188,v=sled?.236:.204,th=sled?.0062:.011;
  const f=[sign*w,.016,-v],b=[sign*w,.016,v];
  const front=[sign*.17,.422,-.146],back=[sign*.173,.411,.147];
  rod(front,back,.011);
  rod(f,front,th);rod(b,back,th);
  if(sled){
   rod(front,[sign*.17,.455,-.146],.019);
   rod(back,[sign*.173,.457,.147],.018);
   rod(f,b,th);
   for(const [q,r] of [[f,1],[b,-1]]){
    rod([q[0],.012,q[2]+r*.018],[q[0],.012,q[2]+r*.071],.011);
    rod([q[0],.016,q[2]+r*.098],[q[0],.016,q[2]+r*.134],.0086)
   }
  }
  else for(const p of [f,b])rod([p[0],.005,p[2]],[p[0],.034,p[2]],.014);
  rod(front,[0,.413,-.146],.009);rod(back,[0,.414,.147],.009);
 }
 k.geos[name]=mergeGeometries(pieces);
 for(const p of pieces)p.dispose();
}
function tableLips(k,p,y,rot,w,d,h){
 const lower=y<4.1,wood=lower?0xe8c9a6:0xb77f52;
 const id='tableEnd'+w.toFixed(3)+'_'+d.toFixed(3);
 if(!k.geos[id]){
  const slab=new RoundedBoxGeometry(w,.052,d,1,.0055),uv=slab.getAttribute('uv'),pos=slab.getAttribute('position');
  for(let i=0;i<uv.count;i++){
   const u=pos.getZ(i),v=pos.getX(i),z=pos.getY(i);
   uv.setXY(i,u*1.196+z*1.26,v*.393+z);
  }
  k.geos[id]=slab;
 }
 const P=(x,z)=>shift(p,rot,x,z);
 k.primitive(id,p,y+h-.026,1,1,1,wood,'wood',rot);
 for(let side of [-1,1]){
  k.box(P(0,side*(d*.5-.0005)),y+h-.041,w-.011,.0031,.0026,lower?0xb09271:0x7f5838,'wood',rot);
  k.box(P(side*(w*.5-.0005),0),y+h-.041,.0026,.0031,d-.011,lower?0xb09271:0x7f5838,'wood',rot);
  // End banding returns under the eased edge. Let the dark seam show
  // where the top lifts away from its powder-coated cradle.
  k.box(P(0,side*(d*.5-.023)),y+h-.053,w-.026,.006,.033,lower?0xc2a384:0x8d5f40,'wood',rot);
  k.box(P(side*(w*.5-.053),0),y+h-.084,.046,.060,d-.163,lower?0x403d38:0x654830,'alum',rot);
  k.box(P(0,side*(d*.5-.078)),y+h-.076,w-.079,.046,.046,lower?0x3b3732:0x725138,'alum',rot);
 }
}
const deskRows=[
 [[0,3,5,8,12],[2,4,9]],[[1,5,9],[0,4,8]],[[2,4,8],[1,7]],[[2,6],[0,4]],[[3],[1,5]]
];
const dye=[0x283d4a,0xf2e9d9,0xb6c8bb,0xa13e29,0x7898b7,0xd7d7cf,0x474549,0x232930,0x764032,0x9a826a,0x36465b,0x64808a,0xe6b76c];
function residents(k){
 const figures=[],r=seedRand(373016);
 function take(s,slot,isHero=false,monitor=false){
  let state=isHero?0:r(),hand=!monitor&&state<.567,phone=!monitor&&!hand&&state<.662;
  const person={x:s.x,y:s.y+.011,z:s.z,yaw:PI-s.a+(r()-.5)*.186,place:s,type:isHero?6:[0,1,3,4,5,6,7,9][Math.floor(r()*8)],activity:hand||phone?'read':'sit',reading:hand,
   scale:.875+r()*.079,width:.959+r()*.07,standing:false,key:63201+slot,id:-1,seed:r(),active:r(),top:isHero?0x304f47:dye[Math.floor(r()*dye.length)]};
  const pitch=monitor?-.027:phone?.069:hand?-.067+.1*r():.067+r()*.231;
  const turn=(r()-.5)*(hand?.117:.559);
  const idle=r()*9.72,pace=.238+r()*.463;
  figures.push({person,pitch,turn,idle,pace});
  s.hallCrowd=()=>person;
 }
 let j=0;
 for(const s of k.seating){
  const {x,y,z,a}=s,Y=y-k.ground;
  if(s.label==='在研习大厅阅读'){
   s.hallCrowd=()=>false;
   const row=Math.round((z+12.182+(a< -2?.9615:-.9615))/2.948);
   const item=Math.round((x+177.996)/.984)-row*2;
   if(!deskRows[row]?.[a< -2?0:1].includes(item))continue;
   take(s,j++,!row&&item===0);
  }else if(Y<1.13&&x> -192.2&&x< -176.3&&z> -18.17&&z< -13.71&&s.label==='坐下阅读'){
   const col=Math.round((x+190.62)/3.298);
   s.hallCrowd=()=>false;
   if(col===1&&x< -187.32&&z< -16||col===2&&x> -184.02&&z> -16||col===3&&x< -180.72&&z> -16||col===4&&x> -177.42&&z< -16)take(s,j++);
  }
 }
 // A few groups at the collaborative tables, plus individual quiet readers
 // and users of the computer hub. Floor plans establish the activity areas.
 const groups=[
  [0,[[-183.72,-22.54],[-181.57,-32.99],[-179.34,-30.6]]],
  [5,[[-178.72,-36.17],[-176.23,-38.22],[-176.23,-34.5],[-175.2,-30.79],[-178.51,-27.07],[-176.85,-21.3]]],
  [10,[[-177.65,-29.75],[-178.6,-28.28],[-175.39,-24.84],[-178.6,-21.35],[-177.65,-19.87],[-175.39,-20.61],[-174.85,-15.64],[-178.86,-33.7]]],
  [15,[[-169.19,-42.01],[-165.14,-42.01],[-176.16,-27.33],[-178.18,-23.43],[-174.13,-21.7],[-176.16,-18.89]]]
 ];
 for(const [f,places] of groups)for(const [x,z]of places){
  const seat=k.seating.find(s=>Math.hypot(x-s.x,z-s.z)<.023&&Math.abs(f+.45+k.ground-s.y)<.12);
  if(seat)take(seat,j++,false,f===5)
 }
 k.updaters.push((dt,time,camera)=>{
  if(!camera||Math.abs(camera.position.x+178)>50||Math.abs(camera.position.z+11)>55)return;
  for(const {person:a,pitch,turn,idle,pace}of figures){
   const t=time*pace+idle;
   a.nod=pitch+.046*Math.sin(1.892*t)+.012*Math.sin(6.41*t);
   a.head=turn+.047*Math.sin(.779*t)+.081*Math.cos(t)*Math.cos(t*.21);
  }
 });
}
export function studyFurniture(k){
 if(k.rawBake)return;
 curvedShell(k,'hallChair',true);curvedShell(k,'loungeChair',false);legs(k,'hallLegs',false);legs(k,'loungeLegs',true);
 k.study={
  variant(p,y){return y===15&&p[1]>-13.97&&p[0]<-164?'hall':y<1&&p[0]>-192.3&&p[0]<-176&&p[1]>-18.9&&p[1]<-13.54?'lounge':null;},
  top:tableLips,
  reserve(p,y){return y>15.63&&p[1]<-12.36&&p[1]>-12.932&&Math.abs(p[0]+177.50)<.899||y<1&&Math.abs(p[0]+190.925)<.34&&Math.abs(p[1]+14.98)<.344;}
 };
}
export function readingLife(k){
 if(k.rawBake)return;
 k.zone='rooms';
 folio(k,[-177.496,-12.58],15.756,PI-.063,0);
 folio(k,[-190.931,-14.983],.814,-1.495,1);
 bags(k);residents(k);
}
