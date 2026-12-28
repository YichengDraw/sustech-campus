import * as T from 'three';
import {PI,TAU,at,p3,distance,yaw,seedRand,shift} from '../center/kit.js';
import {frame,texture,surface,grade} from './frame.js';

// Staggered maple strips with fibre, grain, bevels and occasional splice marks.
// The eight metre tile repeats in the long direction of the court.
function parquet(c,w,h){
 const rnd=seedRand(23825),thick=16;
 c.fillStyle='#c68e54';c.fillRect(0,0,w,h);
 for(let z=0;z<h;z+=thick){
  for(let x=-Math.floor(350*rnd());x<w;){
   const len=Math.round(175+274*rnd()),g=199+Math.round(32*rnd());
   const v=5+rnd()*11;
   c.fillStyle='rgb('+g+','+(g-30-v)+','+(g-72-v)+')';c.fillRect(x,z,len,thick);
   c.save();c.beginPath();c.rect(x,z,len,thick);c.clip();
   const wave=(rnd()-.5)*14;
   for(let j=0;j<22;j++){
    const t=rnd()*23-3;
    c.strokeStyle=rnd()>.55?'rgba(101,65,35,'+(rnd()*.177)+')':'rgba(247,233,181,'+rnd()*.28+')';
    c.lineWidth=.33+rnd()*.76;
    c.beginPath();c.moveTo(x,z+t);c.bezierCurveTo(x+len*.31,z+t+wave*.5,x+len*.63,z+t-wave*.44,x+len,z+t-1+rnd()*2);c.stroke();
   }
   c.fillStyle='rgba(125,79,39,.4)';c.fillRect(x,z,len,.96);c.fillRect(x,z,.91,thick);
   c.fillStyle='rgba(242,210,152,.6)';c.fillRect(x,z+1,len,.84);c.restore();x+=len;
  }
 }
 for(let i=0;i<176;i++){
  c.strokeStyle='rgba(109,91,66,'+(.02+.14*rnd())+')';c.lineWidth=.5+rnd();
  const x=rnd()*w,y=rnd()*h;c.beginPath();c.arc(x,y,rnd()*33+4,rnd()*2,rnd()*1.8+1.75);c.stroke();
 }
}
function rubber(c,w,h){
 const rnd=seedRand(758),img=c.createImageData(w,h);
 for(let i=0;i<w*h;i++){
  const t=241+13*rnd()-6*((i%7)===0);
  const o=4*i;img.data[o]=t;img.data[o+1]=t;img.data[o+2]=t;img.data[o+3]=255;
 }
 c.putImageData(img,0,0);
}
function net(c,w,h){
 c.strokeStyle='#b5b2a7';c.lineWidth=1.95;c.beginPath();
 for(let i=0;i<=16;i++){
  const a=i*w/16,b=i*h/16;c.moveTo(a,0);c.lineTo(a,h);c.moveTo(0,b);c.lineTo(w,b);
 }
 c.stroke();
}
export function courtMaterials(k){
 k.mm.maple=new T.MeshStandardMaterial({map:texture(2048,1024,parquet,true,8),roughness:.332,metalness:.046,envMapIntensity:.53});
 k.mm.sport=new T.MeshStandardMaterial({map:texture(256,256,rubber),roughness:.575,metalness:.016,envMapIntensity:.52});
 k.mm.paint=new T.MeshStandardMaterial({roughness:.438,metalness:.063,side:T.DoubleSide,envMapIntensity:.41,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 k.mm.net=new T.MeshBasicMaterial({map:texture(256,256,net),alphaTest:.018,transparent:true,depthWrite:false,forceSinglePass:true,side:T.DoubleSide});
 k.banks=[];
 k.updaters.push(()=>{
  // Bodies are assigned after construction by the campus physics world.
  for(const b of k.banks)if(!b.applied&&b.rigid[0]?.body)b.apply();
 });
}
// A set of collision boxes can be placed in or removed from the simulation
// as a unit. No hidden or folded bank should catch a player or a bouncing ball.
export function bank(k,zone,enabled=true){
 const original=k.zone;k.zone=zone;const root=k.getZone();k.zone=original;
 const b={zone,on:enabled,applied:false,root,rigid:[],apply(){
  this.root.visible=this.on;this.applied=!!this.rigid[0]?.body;
  for(const o of this.rigid){
   if(!o.body)continue;
   // Rapier 0.19's character sweep can retain disabled collider handles.
   // Reposition the parked body too, so that its broad-phase bounds move.
   o.pivot.updateWorldMatrix(true,false);o.pivot.getWorldQuaternion(o.rot);
   o.offset[1]=this.on?0:-134;
   o.center.fromArray(o.offset).applyMatrix4(o.pivot.matrixWorld);
   o.body.setTranslation(o.center,true);
  }
 },set(v){this.on=!!v;this.apply();},solid(p,y,w,h,d,r){
  const pivot=new T.Group();
  pivot.position.set(p[0],y,p[1]);
  if(r?.isQuaternion)pivot.quaternion.copy(r);else pivot.rotation.y=r||0;
  root.add(pivot);
  const ob={pivot,size:[w,h,d],offset:[0,b.on?0:-134,0],active:false,deck:true,parked:()=>true};this.rigid.push(ob);k.kinematics.push(ob);
 },construct(fn){
  const old=k.zone,body=k.solidBox,first=k.seating.length;
  k.zone=zone;k.solidBox=(...a)=>b.solid(...a);
  try{fn();}finally{k.solidBox=body;k.zone=old;}
  for(let j=first;j<k.seating.length;j++)k.seating[j].when=()=>b.on;
 }};
 k.banks.push(b);root.visible=enabled;
 return b;
}
function painter(f,b,primary=0xf6f4dc,m='paint'){
 function line(u,v,U,V,w=.05,c=primary){
  const {k,p}=f,s=p(u,v),t=p(U,V);
  const pts=[at(s,t,0,-w/2),at(s,t,0,w/2),at(s,t,1,w/2),at(s,t,1,-w/2)];
  k.face(pts.map(p=>p3(p,b)),c,m);
 }
 function rect(x,z,X,Z,w,c){
  line(x,z,X,z,w,c);line(x,Z,X,Z,w,c);line(x,z,x,Z,w,c);line(X,z,X,Z,w,c);
 }
 function arc(x,z,r,start,end,w=.05,c=primary,parts=56,dash=false){
  const q=(t,R)=>f.pt(x+R*Math.cos(t),b,z+R*Math.sin(t));
  for(let i=0;i<parts;i++){
   if(dash&&i%4<2)continue;
   const a=start+(end-start)*i/parts,d=start+(end-start)*(i+1)/parts;
   f.k.face([q(a,r-w*.5),q(d,r-w*.5),q(d,r+w*.5),q(a,r+w*.5)],c,m);
  }
 }
 return {line,rect,arc};
}
function parquetFloor(f,w,d,b){
 const corners=[[-w/2,-d/2],[-w/2,d/2],[w/2,d/2],[w/2,-d/2]];
 f.k.face(corners.map(([u,v])=>f.pt(u,b,v)),0xf7f3ee,'maple',corners.map(([u,v])=>[u/8.06,v/4.03]));
}
export function court(f,b,name,{multi=false,width=21.9,length=42.5}={}){
 const {k,a,origin:[x,z]}=f;
 const spec={x,z,y:k.ground+b,yaw:a,length:28,width:15,name,style:'indoor',enabled:!multi};
 k.basketball.push(spec);
 const hardwood=bank(k,'hardwood'+k.basketball.length,!multi);
 hardwood.construct(()=>{
  parquetFloor(f,length,width,b);
  const {line,arc,rect}=painter(f,b+.0035,0xfffcde);
  rect(-14,-7.5,14,7.5,.05);line(0,-7.65,0,7.65);arc(0,0,1.8,0,TAU,.05,undefined,86);
  const key=0x428279,edge=0x255b5e;
  for(const s of [-1,1]){
   const x=s*14;
   surface(f,Math.min(s*14,s*8.2),-2.45,Math.max(s*14,s*8.2),2.45,b+.0017,key,'maple',.21);
   surface(f,Math.min(s*14,s*15.1),-8.6,Math.max(s*14,s*15.1),8.6,b+.0017,edge,'paint');
   surface(f,-14,Math.min(s*7.5,s*8.6),14,Math.max(s*7.5,s*8.6),b+.0017,edge,'paint');
   rect(s*8.2,-2.45,x,2.45,.05);
   const dir=s===1?PI:0;
   arc(s*8.2,0,1.8,dir-PI/2,dir+PI/2,.05,undefined,40);
   arc(s*8.2,0,1.8,dir+PI/2,dir+1.5*PI,.05,undefined,52,true);
   const half=Math.asin(6.6/6.75),e=12.425-6.75*Math.cos(half);
   arc(s*12.425,0,6.75,dir-half,dir+half,.05,undefined,89);
   arc(s*12.425,0,1.25,dir-PI/2,dir+PI/2,.05,undefined,36);
   for(const t of [-1,1]){
    line(s*e,t*6.6,x,t*6.6);line(s*12.425,t*1.25,s*12.805,t*1.25);
    line(s*5.675,t*7.5,s*5.675,t*7.65);
    for(const u of [1.75,2.65,3.05,3.95,4.85])line((14-u)*s,t*2.45,(14-u)*s,t*2.58);
   }
  }
 });
 return {spec,hardwood};
}
// The white tape sags from 1.55 m at the posts to 1.524 m in mid-court.
function badminton(f,b,index){
 const {k,a,p,pt}=f;
 surface(f,-7.335,-3.615,7.335,3.615,b,0x278877,'sport',1.13);
 const {rect,line}=painter(f,b+.0031,0xf1f5e9);
 rect(-6.7,-3.05,6.7,3.05,.04);
 for(const sign of [-1,1]){
  line(-6.7,2.59*sign,6.7,2.59*sign,.04);line(1.98*sign,-3.05,1.98*sign,3.05,.04);
  line(5.94*sign,-3.05,5.94*sign,3.05,.04);line(1.98*sign,0,6.7*sign,0,.04);
  const z=3.093*sign;
  f.posts(0,z,b,b+1.57,.0247,0xe7bd42,false);
  f.ctr(0,b+.064,z+sign*.155,.238,.128,.48,0xeabe43,'alum',0,false,true);
  f.ctr(0,b+.15,z+sign*.087,.106,.087,.24,0xe3b434,'alum');
  for(const dir of [-1,1])f.beam(dir*.085,b+.061,z+sign*.272,dir*.141,b+.061,z+sign*.272,.055,0x2c3235,'rubber');
  f.beam(0,b+.105,z+sign*.319,0,b+.63,z,.011,0xd49b33);
  f.sign(.123,z+sign*.254,.123,z+sign*.076,b+.084,.063,String(index),'#543112');
  k.shadow(p(0,z+sign*.168),b,.82,1.3,a);
 }
 k.solidBox(p(0,0),b+1.144,.048,.78,6.217,a);
 const regularZone=k.zone;if(index===10)k.zone='ticketNet';
 const top=t=>b+1.524+.026*t*t;
 for(let i=0;i<6;i++){
  const t=i/3-1,u=(i+1)/3-1,v=t*3.091,V=u*3.091,m=top(t),M=top(u);
  k.face([pt(0,m-.76,v),pt(0,M-.76,V),pt(0,M,V),pt(0,m,v)],0x715d4f,'net',[[0,i*3.5],[0,(i+1)*3.5],[2.65,(i+1)*3.5],[2.65,i*3.5]]);
  k.face([pt(.001,m-.035,v),pt(.001,M-.035,V),pt(.001,M,V),pt(.001,m,v)],0xfbf4da,'paint');
  f.beam(0,m-.755,v,0,M-.755,V,.0043,0x676665);
 }
 k.zone=regularZone;
}
export function runyangPlay(f,b){
 const {k}=f;
 const gaming=court(frame(k,f.origin,f.a+PI/2),b,'润杨体育馆 · 主场',{multi:true,width:23.68,length:43.94});
 const practice=bank(k,'badminton',true);
 practice.construct(()=>{
  parquetFloor(frame(k,f.p(-3.936,0),f.a+PI/2),43.9,31.53,b);
  let n=1;
  for(let j=0;j<4;j++)for(let i=0;i<2;i++)badminton(frame(k,f.p(-15.81+j*7.55,-13.47+i*15.92),f.a+PI/2),b+.008,n++);
  for(const x of [-11.63,3.95])badminton(frame(k,f.p(x,16.36),f.a),b+.008,n++);
 });
 const state={games:gaming,practice,training:true,change(){
  const v=!this.training;
  gaming.spec.setEnabled?.(!v);gaming.spec.enabled=!v;
  gaming.hardwood.set(!v);practice.set(v);this.westOpen?.set(!v);this.westClosed?.set(v);
  this.training=v;
  return v?'已收起篮架和西看台，铺好羽毛球场':'西看台已展开，主场切换为篮球';
 }};
 // Two panels are mounted clear of the retracting bank and the hoop bases.
 for(const [x,s]of [[8.82,1],[-6.32,-1]]){
  const z=s*21.694;
  f.ctr(x,1.242,z,.49,.668,.094,0x292f32,'alum');
  f.ctr(x,1.312,z-s*.051,.418,.34,.018,0x28675c,'line');
  f.sign(x+s*.185,z-s*.067,x-s*.185,z-s*.067,1.341,.078,'切换场地','#d4eed1');
  f.sign(x+s*.179,z-s*.067,x-s*.179,z-s*.067,1.23,.052,'COURT MODE','#a4e9e0');
  k.action(f.p(x,z-s*.115),1.334,()=>state.training?'展开西看台 · 改为篮球场':'收起西看台 · 改为羽毛球场',()=>state.change(),2.87);
 }
 return state;
}
export function scoreboard(f){
 const {k}=f;
 let prev=-1;
 const map=texture(1024,384,()=>{},true,4);
 k.mm.clock=new T.MeshBasicMaterial({map,color:0xffffff,toneMapped:false});
 k.updaters.push(()=>{
  const hr=k.climate?.hour??15.4;
  const plate=k.mode?.board;
  const minutes=plate?[plate.round,plate.ok,plate.cue].join('/') : Math.floor(hr*60);
  if(prev===minutes||!map)return;prev=minutes;
  const c=map.image.getContext('2d');c.fillStyle='#151821';c.fillRect(0,0,1024,384);
  c.fillStyle='#fcf5eb';c.textBaseline='middle';c.textAlign='center';
  if(!plate){
   c.font='600 226px Arial, sans-serif';c.fillText(String(Math.floor(minutes/60)).padStart(2,'0')+":"+String(minutes%60).padStart(2,'0'),512,211);
  }else{
   c.fillStyle='#102d2c';c.fillRect(0,0,1024,384);
   c.fillStyle='#f4f5e8';c.font='600 138px Arial,sans-serif';c.fillText(plate.ok+' / '+plate.round,512,145);
   c.font='500 64px Arial,sans-serif';c.fillStyle='#daff87';c.fillText(plate.cue,512,288);
  }
  c.fillStyle='rgba(0,0,0,.32)';
  for(let i=0;i<1024;i+=5)c.fillRect(i,0,1,384);
  for(let j=0;j<384;j+=5)c.fillRect(0,j,1024,1);
  map.needsUpdate=true;
 });
 for(const d of [-1,1]){
  const z=21.758*d;
  f.ctr(1.16,8.34,z,8.13,3.61,.26,0x1c2427,'alum');
  const a=f.p(1.16+d*3.96,z-d*.134),b=f.p(1.16-d*3.96,z-d*.134);
  k.face([p3(a,6.661),p3(b,6.661),p3(b,10.021),p3(a,10.021)],0xffffff,'clock',[[0,0],[1,0],[1,1],[0,1]]);
 }
}
