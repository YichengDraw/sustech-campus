// Room 101, based on the library's demonstration photograph and floor guide.
// Coordinates are in the centre building frame. Datum is the 1F finished floor.
import * as T from 'three';
import {D} from '../src/base.js';
import {PI,rad,at,yaw,distance,p3,edgeLoop} from './kit.js';
import {datum} from './plan.js';
import {notice} from './furniture.js';
import {doorPair} from './parts.js';
import {screeningSeats} from './cinemaSeats.js';
import {makeProjection} from './cinemaFilm.js';
const outline=[[-202.75,-30.55],[-197.43,-30.55],[-195.41,-25.16],[-195.41,-20.42],[-201.18,-20.42],[-203.39,-22.67]];
const fg=datum+.021,ceiling=fg+3.644,cx=-200.159;
const timber=0x986f51,ivory=0xe1dcd2,black=0x272525,charcoal=0x3c3836,pewter=0xbfbbaf;
function wall(k,a,b){
 const len=distance(a,b),count=Math.max(1,Math.round(len/.943));
 const rt=yaw(a,b);
 k.wall(a,b,datum,4.291,.116,0xd4b999,'wood',false,true);
 k.wall(a,b,fg,.109,.039,pewter,'alum',false,false,.066);
 k.wall(a,b,fg+.117,.774,.051,timber,'wood',false,false,.066);
 k.wall(a,b,fg+3.042,.625,.051,0x8f6c4d,'wood',false,false,.066);
 k.wall(a,b,fg+.892,.009,.031,0x66412c,'read',false,false,.066);
 k.wall(a,b,fg+3.039,.009,.031,0x543424,'read',false,false,.066);
 for(let j=0;j<count;j++){
  const u=at(a,b,(j+.5)/count,.066);
  k.box(u,fg+1.963,len/count-.005,2.131,.051,[0x906b4c,0x956d4e,0x9b7253,0x936c4d][j%4],'wood',rt);
  k.box(at(a,b,j/count,.079),fg+1.943,.007,3.286,.029,0x4f3528,'wood',rt);
 }
}
function enclosure(k){
 const out=[-195.41,-22.768],z=out[1],x=out[0],w=.882;
 edgeLoop(outline,(a,b,i)=>{
  if(i!==2){wall(k,a,b);return;}
  const u=[x,z-w],v=[x,z+w];
  wall(k,a,u);wall(k,v,b);
  k.wall(u,v,datum+2.461,1.895,.146,0x9e795b,'wood',false,true);
  for(const q of [u,v])k.box(q,datum+1.241,.214,2.482,.061,charcoal,'alum');
  doorPair(k,u,v,fg,'一丹 101 放映厅',2.405,PI*.508);
  // Interior privacy panes have a lower reflectance than exterior glazing.
  // Their frame and glass both use the room's indirect illumination.
  if(!k.rawBake){
   const mat=k.mm.filmDoor=k.mm.alum.clone();
   mat.color.setHex(0x746e64);
   const glass=k.mm.filmGlass=k.mm.glass.clone();
   glass.color.setHex(0x56767b);
   Object.assign(glass,{metalness:.46,opacity:.177,roughness:.195,envMapIntensity:.69});
   for(const {pivot}of k.doors.slice(-2))for(const o of pivot.children)if(o.isMesh)o.material=o.material.transparent?glass:mat;
  }
  notice(k,[x+.122,z+1.126],[x+.122,z-1.126],datum+2.846,'101  放映厅  Studio',{h:.319,bg:'#60402e',txt:'#f7f1db'});
  k.box([x,z],datum+.012,.22,.022,w*2,0x8c8881,'alum');
 });
 k.slab(outline,fg,0,0xb8b2ae,'textile',[],{uv:1.47,cast:false,collision:false});
 k.slab(outline,ceiling+.123,.123,0xaca398,'read',[],{cast:false,collision:false,under:0xe6e2da,side:'read',soffit:'read'});
 // Light terracing, visible ring trim and concentric distributed return vents.
 const {lamp}=k.mm;
 k.mm.filmSpot=lamp.clone();
 k.mm.filmSpot.emissiveIntensity=2.94;
 const lit=k.rawBake?'lamp':'filmSpot';
 for(const x of [-201.749,-199.326,-197.01]){
  for(let j=0;j<5;j++){
   const z=-29.912+2.145*j;
   if(j===0&&x>-198)continue;
   const p=[x,z];
   k.cyl(p,ceiling-.018,.139,.031,0xbdbab5,'alum',false,false,'disc');
   k.cyl(p,ceiling-.032,.115,.026,0x928c7d,'steel',false,false,'disc');
   k.cyl(p,ceiling-.049,.101,.017,0xffefd5,lit,false,false,'disc');
  }
 }
 for(const x of [-200.741,-198.348])for(const z of [-28.745,-22.313]){
  for(let j=8;j>0;j--)k.cyl([x,z],ceiling-.051+j*.004,.025*j,.006,j%2?0x847f77:0xc9c4bd,'alum',false,false,'disc');
 }
 for(const z of [-30.076,-26.694,-22.714]){
  k.cyl([-200.474,z],ceiling-.021,.053,.029,0xc9c0ad,'read');
  k.cyl([-200.474,z],ceiling-.046,.024,.037,0xa28d83,'alum');
 }
 // Ceiling-mounted speakers. The back box and the small outlet plates are
 // accessible from the aisle; individual wire paths are inferred.
 for(const [q,t] of [[[-202.498,-29.98],.55],[[-197.581,-29.959],-.77],[[-196.416,-20.711],-2.875]]){
  k.box(q,fg+2.888,.421,.292,.237,black,'read',t);
  const p0=[q[0]+.121*Math.sin(t),q[1]+.121*Math.cos(t)];
  k.box(p0,fg+2.888,.409,.265,.017,charcoal,'textile',t);
  for(let s of [-.109,.105]){
   const dx=Math.cos(t)*s,dz=-Math.sin(t)*s;
   k.rod([p0[0]+dx,fg+2.885,p0[1]+dz],[p0[0]+dx+.013*Math.sin(t),fg+2.885,p0[1]+dz+.013*Math.cos(t)],.104,0x29292a,'textile','round');
  }
  k.cyl(q,fg+3.332,.019,.612,0x4c4d4d,'steel');
 }
 for(const x of [-200.547,-200.178,-200.091,-197.881]){
  k.box([x,-30.453],fg+.347,.084,.081,.018,0xebe6d8,'read');
  for(const dx of [-.015,.015])k.box([x+dx,-30.441],fg+.349,.005,.015,.006,0x7a776f,'rubber');
 }
 k.light([cx,-25.218],fg+3.334,16.387,7.201,0xffeece);
}
function hardware(k){
 const w=4.106,h=w*9/16,y=fg+3.121,z=-30.339;
 k.box([cx,z-.021],y+.057,w+.181,.109,.154,ivory,'read');
 for(const sx of [-1,1]){
  const x=cx+sx*(w*.5+.059);
  k.box([x,z],y+.058,.061,.122,.16,pewter,'alum');
  k.box([x,z-.063],y+.121,.025,.244,.048,ivory,'alum');
  k.cyl([x,z-.049],(y+ceiling)*.5,.009,ceiling-y,pewter,'alum',false,false,'tube');
 }
 const center=[cx,fg+3.044,-25.682],q=[cx,-25.682];
 k.cyl(q,(center[1]+ceiling)*.5,.022,ceiling-center[1],pewter,'alum');
 k.box(q,ceiling-.024,.221,.039,.184,0xc3bdad,'alum');
 k.box(q,center[1]+.105,.312,.034,.254,0x928d86,'alum');
 k.box(q,center[1],.434,.163,.373,0xd8d5ce,'read');
 k.box(q,center[1]-.069,.391,.041,.321,0xc9c6bd,'read');
 for(let i=0;i<20;i++)k.box([cx-.2+.011*i,-25.871],center[1]-.001,.006,.079,.009,0x6a6a6b,'rubber');
 for(let i=0;i<24;i++)k.box([cx+.219,-25.831+i*.011],center[1]+.017,.007,.077,.005,0x777775,'alum');
 for(let i=0;i<3;i++)k.rod([cx+.118,center[1],-25.842-.027*i],[cx+.118,center[1],-25.88-.027*i],.068-.011*i,i===2?0x283544:i===1?0x45494a:0x696a63,'alum','disc');
 k.box([cx+.127,-25.489],center[1]-.008,.039,.027,.016,0x88c8bf,'line');
 k.rod([cx+.116,center[1]+.067,-25.487],[cx,(center[1]+ceiling)*.5,-25.655],.007,0x555454,'rubber');
 k.rod([cx,(center[1]+ceiling)*.5,-25.655],[cx,ceiling,-25.655],.007,0x555454,'rubber');
 return {w,h,y,z,cx,lens:[cx+.118,center[1],-25.939]};
}
// The small touch panel and the engraved up/down keycaps travel with the
// height-adjustable shelf. The elapsed time comes from the local decoder.
function consoleControls(k,pivot,ctrl){
 if(typeof document==='undefined'||!ctrl)return;
 const sheet=document.createElement('canvas');
 sheet.width=512;sheet.height=340;
 const c=sheet.getContext('2d');
 const texture=new T.CanvasTexture(sheet);texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=4;
 const button=new T.Mesh(new T.PlaneGeometry(.251,.168),new T.MeshBasicMaterial({map:texture,color:0xcfe4e0,toneMapped:false}));
 button.position.set(-.098,.0368,-.027);button.rotation.x=-PI*.5;pivot.add(button);
 let prev='';
 function recalc(){
  const v=ctrl.video,playing=ctrl.running,sec=Math.floor(v?.currentTime||0);
  const state=sec+'-'+playing+'-'+ctrl.failure;
  if(prev===state)return;
  prev=state;
  c.fillStyle='#15232b';c.fillRect(0,0,512,340);
  c.fillStyle='#a1c6c2';c.font='500 21px Arial';c.textAlign='left';
  c.fillText('YIDAN  ·  101',32,47);
  c.textAlign='right';c.fillText('00:'+('0'+sec).slice(-2)+'  /  00:41',479,47);
  c.fillStyle='#35545a';c.fillRect(32,71,448,3);
  c.fillStyle='#c6e2c7';c.fillRect(32,71,Math.max(4,448*sec/41.5),4);
  c.fillStyle='#d6edda';c.beginPath();c.arc(111,196,61,0,2*PI);c.fill();
  c.fillStyle='#24363b';
  if(playing){for(const x of [89,120])c.fillRect(x,169,14,54);}
  else{c.beginPath();c.moveTo(95,165);c.lineTo(145,196);c.lineTo(95,227);c.fill();}
  c.textAlign='left';c.fillStyle='#f6f6ea';c.font='600 52px "PingFang SC","Noto Sans CJK SC",sans-serif';
  c.fillText('书窗之间',203,192);
  c.fillStyle='#a2c4c1';c.font='400 30px "PingFang SC","Noto Sans CJK SC",sans-serif';
  c.fillText(playing?'放映中':sec?'已暂停':'短片放映',207,247);
  c.fillStyle='#5e807c';c.fillRect(33,300,446,1.8);
  texture.needsUpdate=true;
 }
 recalc();k.updaters.push(()=>{if(ctrl.near)recalc();});
 const geo=new T.BufferGeometry();
 const pts=[];
 for(const sign of [-1,1]){
  const x=.172+.032*sign,z=.022;
  pts.push(x-.011,.0287,z+sign*.006,x+.011,.0287,z+sign*.006,x,.0287,z-sign*.008);
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 const keycaps=new T.Mesh(geo,new T.MeshBasicMaterial({color:0x312f2e,side:T.DoubleSide}));
 pivot.add(keycaps);
}

function consoleDesk(k,ctrl){
 const x=-197.848,z=-29.251,q=[x,z],h=fg+1.065;
 k.box(q,fg+.091,.642,.033,.499,0xd9d5c9,'read',0,false,true);
 for(const u of [-.263,.263])for(const v of [-.195,.195]){
  k.cyl([x+u,z+v],fg+.061,.022,.039,0x5e5d5c,'alum');
  k.rod([x+u-.03,fg+.038,z+v],[x+u+.03,fg+.038,z+v],.034,0x2c2928,'rubber','round');
 }
 k.box(q,fg+.377,.112,.611,.156,0xe1ddd5,'read',0,false,true);
 k.box(q,fg+.687,.12,.037,.163,0xa9a292,'alum');
 k.shadow(q,fg-.017,1.043,.823);
 // Telescoping presentation lectern. A single rigid surface carries the controls.
 const pivot=new T.Group();pivot.position.set(x,h,z);
 k.getZone().add(pivot);
 const shelf=k.bind(pivot,()=>{
  k.box(q,h-.341,.089,.633,.117,0xcecbc4,'alum');
  k.box(q,h-.037,.527,.042,.309,0x625950,'alum');
  k.box(q,h,.738,.036,.483,0xe9e3d6,'read');
  k.box([x,z+.206],h+.026,.668,.023,.012,0xbaae99,'alum');
  k.box([x-.098,z-.027],h+.022,.284,.011,.206,0x464344,'alum');
  k.box([x-.098,z-.027],h+.031,.258,.009,.177,0x1f373a,'desk');
  for(const s of [-1,1])k.box([x+.172+.032*s,z+.022],h+.022,.046,.011,.039,0x998778,'alum');
  k.box([x+.175,z+.141],h+.023,.137,.009,.018,0x958877,'steel');
 });
 const barrier={pivot,size:[.724,.079,.474],offset:[0,-.019,0],parkWhenClosed:true,active:false};
 k.kinematics.push(barrier);
 if(!ctrl)return;
 consoleControls(k,pivot,ctrl);
 const panel={pos:[x-.097,h+k.ground+.047,z-.018],reach:1.867,label:ctrl.label,action:ctrl.play};
 const up={pos:[x+.205,h+k.ground+.038,z+.042],reach:1.31};
 let phase=0,target=0;
 up.label=()=>target?'降低演示桌':'升高演示桌';
 up.action=()=>{target=1-target;D.sound?.projector?.(target);return up.label()=== '降低演示桌'?'桌面正在升高':'桌面正在降低';};
 k.interact.push(panel,up);
 k.updaters.push((dt)=>{
  if(phase===target)return;
  const d=Math.min(Math.abs(target-phase),dt*.65);
  phase+=Math.sign(target-phase)*d;
  const dy=phase*phase*(3-2*phase)*.208;
  pivot.position.y=h+dy;barrier.active=true;shelf.dirty=true;
  panel.pos[1]=h+dy+k.ground+.047;up.pos[1]=h+dy+k.ground+.038;
 });
 k.box([-197.106,-20.546],fg+1.313,.333,.499,.055,0x433d3a,'alum');
 k.box([-197.106,-20.591],fg+1.342,.295,.367,.036,0x233338,'desk');
 k.box([-197.106,-20.615],fg+1.278,.222,.003,.012,0x729694,'line');
 k.sign([-196.991,-20.617],[-197.221,-20.617],fg+1.378,.041,'放映','#f0e4c6');
 k.sign([-196.999,-20.617],[-197.214,-20.617],fg+1.326,.015,'PROJECTION','#b6c5c1');
 k.sign([-196.997,-20.617],[-197.216,-20.617],fg+1.244,.03,'书窗之间','#b4d8cc');
 k.action([-197.106,-20.631],fg+1.335,ctrl.label,ctrl.play,2.126);
 k.action([cx,-30.294],fg+1.666,ctrl.heightLabel,ctrl.roll,2.184);
}
export function cinema(k,bytes){
 const old=k.zone;
 enclosure(k);
 k.zone='screening';
 const shell=k.getZone();
 const screen=hardware(k);
 const ctrl=k.rawBake?null:makeProjection(k,screen,bytes,outline);
 consoleDesk(k,ctrl);
 const rolling=screeningSeats(k,fg,outline);
 if(!k.rawBake){
  k.cinema={ctrl,rolling};
  k.updaters.push((dt,t,camera)=>{
   const p=camera?.position;
   if(p)shell.visible=Math.abs(p.y-k.ground-1.657)<6&&Math.abs(p.x+199.6)<23&&Math.abs(p.z+25.61)<25;
  });
 }
 k.spawn('一丹 101 放映厅',[-198.438,-21.416],datum,[cx,-30.352],fg+1.993);
 k.zone=old;
}
