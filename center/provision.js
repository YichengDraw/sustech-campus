// The university reader's guide pictures a portrait screen with a separate
// card antenna, an open-sided induction tray, and an adjacent wheeled cart.
import * as T from 'three';
import {tailor} from '../library/sleeve.js';
import {bookbind} from '../library/binding.js';
import {PI,shift} from './kit.js';
import {addReadingDesk} from '../library/reading-desk.js';
import {loanMachine} from './loanMachine.js';

function canvas(w,h){
 const el=typeof document!=='undefined'?document.createElement('canvas'):
   typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(w,h):null;
 if(!el)return null;
 el.width=w;el.height=h;return el.getContext('2d');
}
function map(ctx,px,py){
 if(!ctx)return null;
 const t=new T.CanvasTexture(ctx.canvas);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;
 if(px&&py){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/px,1/py)}
 return t;
}
function adapter(k){
 const world=([x,y,z])=>[x,y+k.ground,z],loose=k.loose,toys=k.toys,interact=k.interact;
 const local=(x,z,yaw,u,v)=>shift([x,z],yaw,u,v),mediaTicks=[],screens=[];
 const surface={oak:'walnut',metal:'alum',inside:'read',officeOak:'desk',carpet:'textile',light:'line'};
 const box=(x,y,z,w,h,d,key,col,yaw,solid,pitch=0,roll=0)=>{
  if(pitch||roll)stamp('box',key,col,x,y,z,w,h,d,yaw,pitch,roll);
  else k.box([x,z],y,w,h,d,col,surface[key],yaw,false,solid);
 };
 const stamp=(proto,key,col,x,y,z,w,h,d,yaw=0,pitch=0,roll=0)=>{
  const q=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,roll,'YXZ'));
  const cyl=proto!=='box',scale=cyl?2:1;
  k.primitive(cyl?'round':'block',[x,z],y,scale*w,h,scale*d,col,surface[key],q);
 };
 const collider=(x,y,z,w,h,d,yaw)=>k.solidBox([x,z],y,w,h,d,yaw);
 const bar=(a,b,r,key,col)=>k.rod(a,b,r,col,surface[key]);
 const shadow=(x,y,z,w,d,yaw)=>k.primitive('blur',[x,z],y+.0014,w,1,d,0xffffff,'ao',yaw);
 const textAt=(text,x,y,z,w,h,yaw,col,{bg,sub,px}={})=>{
  const put=(s,base,width,height,font,back)=>k.sign(local(x,z,yaw,-width/2,0),local(x,z,yaw,width/2,0),base,height,s,col,back,font);
  if(sub){
   put(text,y+.176*h,w,.68*h,px,bg);put(sub,y-.323*h,w,.32*h,46,bg);
  }else put(text,y,w,h,px,bg);
 };
 const labelMat={map:null},materials=new Set();
 const paintRect=(c,col,...p)=>{c.fillStyle=col;c.fillRect(...p)};
 const decal=(name,w,h,draw)=>{
  if(!labelMat.map){
   const ctx=canvas(w,h);
   if(ctx){draw(ctx,w,h);labelMat.map=map(ctx)}
  }
  return [[0,0],[1,0],[1,1],[0,1]];
 };
 const lightMaterial=(m,key)=>{k.mm['loan-'+key+materials.size]=m};
 const standard=(key,options)=>{
  const m=new T.MeshStandardMaterial({name:'一丹图书馆 · '+key,vertexColors:true,side:T.DoubleSide,...options});
  lightMaterial(m,key);materials.add(m);return m;
 };
 const mediaMesh=(geometry,material,position,label)=>{
  const item=new T.Mesh(geometry,material);item.position.fromArray(position);
  item.name=label;item.receiveShadow=material.isMeshStandardMaterial===true;
  k.getZone().add(item);return item;
 };
 const mediaDisplay=(name,pos,yaw,w,h,W,H)=>{
  const ctx=canvas(W,H),texture=map(ctx);
  const material=new T.MeshBasicMaterial({map:texture,color:0xf7fcff,toneMapped:false});
  const plane=mediaMesh(new T.PlaneGeometry(w,h),material,pos,name);
  plane.rotation.y=yaw;screens.push(plane);
  return {plane,ctx,texture,W,H};
 };
 const fabric=tailor({T,canvas,map,standard,loose});
 const books=bookbind({T,fabric,canvas,map,standard,world,loose,toys,location:'一丹'});
 const service=loanMachine({box,bar,collider,stamp,shadow,world,local,textAt,movableBook:books.make,mediaDisplay,
   mediaMesh,decal,paintRect,lightMaterial,materials,labelMat,fabric,toys,interact,mediaTicks});
 // Link the page lighting to the actual local irradiance before adding the
 // hinged task light's cone. The base shader is installed after construction.
 const deskLight=(m,key)=>{
  const source=k.mm[key==='metal'?'alum':'read'];
  m.onBeforeCompile=(s,r)=>source.onBeforeCompile(s,r);
  m.customProgramCacheKey=()=>source.customProgramCacheKey()+'-desk';
 };
 service.desk=(p,y,yaw)=>{
  const desk=addReadingDesk({T,local,world,box,bar,stamp,shadow,collider,colliders:k.colliders,materials,
    canvas,map,lightMaterial:deskLight,bindery:books,group:k.getZone(),toys,interact,
    seating:k.seating.filter(s=>s.readingDesk&&!s.hallCrowd)},'一丹',p[0],y,p[1],yaw);
  (k.readingDesks??=[]).push(desk);
 };
 // Once the parent building leaves the active set, clear a card in mid-air
 // and let a page already in motion settle on its holder.
 let active=false;
 const elsewhere={position:{x:2800,y:2800,z:2800}};
 k.leaveDesk=()=>{
  if(!active)return;
  active=false;
  for(const s of service.counters)if(s.clock.phase)s.advance(48);
  for(const desk of k.readingDesks||[])if(desk.item||desk.waiting){
   for(let n=0;n<4;n++)desk.update(4,elsewhere);
  }
  fabric.clear();
 };
 k.updaters.push((dt,time,camera)=>{
  active=true;
  const pos=camera?.position;
  for(let j=0;j<mediaTicks.length;j++){
   const p=screens[j].position;
   const d2=pos?(p.x-pos.x)**2+(p.y+k.ground-pos.y)**2+(p.z-pos.z)**2:0;
   screens[j].visible=d2<39**2;
   if(d2<7**2||service.counters[j].clock.phase)mediaTicks[j](dt,camera);
  }
  fabric.clear();books.update(dt,camera);
  for(const d of k.readingDesks||[]){
   const q=d.location.position;
   d.location.visible=!pos||(pos.x-q.x)**2+(pos.z-q.z)**2+(pos.y-q.y-k.ground)**2<32**2;
   d.update(dt,camera);
  }
 });
 return service;
}

// A freestanding oak display beside the machines leaves every book reachable
// from the aisle. The little brass stops carry the lower board, not the pages.
function display(k,p,y,yaw,titles,cradle){
 const P=(u,v)=>shift(p,yaw,u,v),pitch=titles.length>1?.474:.346,w=titles.length*pitch+.112;
 const plank=(u,h,v,a,b,c,col,material='wood',solid=false)=>k.box(P(u,v),y+h,a,b,c,col,material,yaw,false,solid);
 const body=0xc2936c,ivory=0xe6e2d8;
 plank(0,.068,0,w-.092,.129,.361,0x49392f,'read');
 plank(0,.566,0,w-.027,.903,.424,body,'veneer');
 plank(0,1.031,0,w,.049,.468,0xd6b08e);
 plank(0,.954,.215,w-.041,.136,.011,0x584132,'read');
 plank(0,1.002,.224,w-.026,.004,.014,0xe9cd85,'alum');
 k.solidBox(p,y+.52775,w,1.0555,.456,yaw);
 for(let j=0;j<titles.length;j++){
  const u=(j-(titles.length-1)*.5)*pitch;
  plank(u,.508,.215,pitch-.009,.732,.015,ivory,'read');
  plank(u,.781,.228,.141,.021,.013,0x665d50,'alum');
  const [x,z]=P(u,.096);
  const item=cradle(x,y+1.0555,z,yaw,titles[j]);
  const a=u+(titles.length>1?.144:.117);
  plank(a,.781,.226,.087,.039,.004,0xb7ad99,'alum');
  k.sign(P(a-.034,.229),P(a+.034,.229),y+.781,.022,item.reading.mark,'#322c25','#f7f1e2',50);
 }
 const width=Math.min(w-.06,.714);
 k.sign(P(-width/2,.223),P(width/2,.223),y+.942,.098,titles.length>1?'新书展示    New Arrivals':'新书','#f4dfb7');
 k.shadow(p,y,w+.435,1.04,yaw);
}

function trayRails(k,p,y,yaw){
 const point=(u,h,v)=>{const [x,z]=shift(p,yaw,u,v);return [x,y+h,z]};
 const chrome=(a,b,r=.0025)=>k.rod(point(...a),point(...b),r,0x98a4a6,'alum');
 for(const s of [-1,1]){
  const u=.354*s;
  for(let j=0;j<9;j++){
   const v=.029+j*.052;
   chrome([u,.901,v],[u,.956,v],.0018);
  }
  chrome([u,.957,.029],[u,.957,.445],.0033);
  chrome([u,.93,.027],[u,.93,.448],.0017);
  for(const v of [.029,.445])k.cyl(shift(p,yaw,u,v),y+.904,.007,.013,0x73797b,'alum');
  k.solidBox(shift(p,yaw,u,.237),y+.927,.008,.055,.423,yaw);
 }
}

// Both service floors are behind the same reader account. The coordinates
// here are in the campus' horizontal frame with the library datum added once.
export function provision(k){
 if(!k.kiosks?.length)return;
 const prev=k.zone;k.zone='rooms';
 const service=adapter(k);
 for(const {p,y,rot,n} of k.kiosks){
  const at=(x,z)=>shift(p,rot,x,z);
  for(let j=0;j<n;j++){
   const q=at((j-(n-1)*.5)*.857,0);
   service.kiosk(q[0],y,q[1],rot);
   trayRails(k,q,y,rot);
  }
  const cart=at(-1.228,.121);
  service.bookCart(cart[0],y,cart[1],rot);
  const upper=y>4;
  display(k,at(upper?1.965:1.150,.112),y,rot,upper?[7,8,10,3]:[11],service.cradle);
  if(!upper)k.spawn('一丹图书馆 · 一楼自助借书',at(-.429,.92),y,at(-.429,.144),y+1.272);
  if(upper){
   service.desk(at(3.767,.162),y,rot);
   k.spawn('一丹图书馆 · 自助借还',at(1.046,2.682),y,at(1.026,.141),y+1.257);
   k.spawn('一丹图书馆 · 翻书阅读桌',at(3.767,.921),y,at(4.117,-.086),y+1.083);
  }
 }
 // Keep a search for the building itself pointed at the public entrance.
 const first=k.spawns.findIndex(s=>s.name.startsWith('一丹图书馆'));
 k.spawn('一丹图书馆 · 南门广场',[-194.44,-2.031],.014,[-194.41,-8.256],2.22);
 const gate=k.spawns.at(-1);
 gate.aliases=['一丹图书馆正门','一丹图书馆南门','一丹南广场'];
 if(first>=0)k.spawns.splice(first,0,k.spawns.pop());
 service.connectTrays();
 k.counters=service.counters;
 k.zone=prev;
}
