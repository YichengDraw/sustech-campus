import {writeOnBoard,seatShell} from './board.js';
// The 30-place whiteboard teaching room, read against Yidan's public 302
// photograph. Furniture positions are a flexible classroom configuration.
import * as T from 'three';
import {PI,TAU,shift,p3} from './kit.js';
import {D} from '../src/base.js';
import {frame} from '../gym/frame.js';
import {walnutDoor} from './visitors.js';
import {notice} from './furniture.js';
const china=0xf4f1ec,metal=0x929b9d,cool=0xbcbfbc,grey=0x434647,ash=0x6c6260,white=0xf5f4ef;
const origin=[-186.298,-75.368],angle=-.484;
export const classroom=(u,z)=>shift(origin,angle,u,z);
const far=z=>10.056+.211*z;
function boardPanel(k,f){
 const el=document.createElement('canvas');el.width=1536;el.height=768;
 const q=el.getContext('2d'),tex=new T.CanvasTexture(el);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 k.mm.boardScreen=new T.MeshStandardMaterial({map:tex,color:0xf3eee8,metalness:.067,roughness:.311,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.368});
 const pen=writeOnBoard(k,f,q,tex);
 const label=(s,x,y,h,c='#354e57',bold=500)=>{
  q.fillStyle=c;q.font=bold+' '+h+'px "Noto Sans CJK SC","PingFang SC",sans-serif';q.fillText(s,x,y);
 };
 function paint(state){
  const warm='#9b5533',cool='#286f74';
  q.fillStyle=state?'#f4f6f2':'#fdfdfe';q.fillRect(0,0,1536,768);
  if(state){
   q.strokeStyle='#a2b7bc7f';q.lineWidth=1;
   for(let i=52;i<1517;i+=42){q.beginPath();q.moveTo(i,172);q.lineTo(i,713);q.stroke();}
   for(let i=172;i<715;i+=42){q.beginPath();q.moveTo(52,i);q.lineTo(1481,i);q.stroke();}
   q.fillStyle='#234f56';q.fillRect(0,0,1536,135);
   label('空间声学    声波的叠加',59,93,63,'#f7f7f2',620);
   label('302     |     一丹图书馆',1124,86,31,'#d2e5e6');
   const g=state===1?0:PI;
   function graph(fn,color){
    q.lineWidth=4.79;q.strokeStyle=color;
    q.beginPath();
    for(let n=0;n<=1394;n++){
     const x=n*TAU/617;
     const y=441-100*fn(x);if(n)q.lineTo(71+n,y);else q.moveTo(71,y);
    }
    q.stroke();
   }
   q.setLineDash([13,13]);graph(x=>Math.sin(x),cool);
   q.setLineDash([22,14]);graph(x=>Math.sin(x+g),warm);
   q.setLineDash([]);graph(x=>Math.sin(x)+Math.sin(x+g),'#153b58');
   label(state===1?'同相叠加，振幅增大':'相位相差半个周期，振动抵消',76,216,33);
   label(state===1?'sin(x) + sin(x) = 2 sin(x)':'sin(x) + sin(x + π) = 0',951,681,38,warm);
  }
  pen?.paper();tex.needsUpdate=true;k.mm.boardScreen.emissiveIntensity=state?.834:.119;
 }
 paint(0);return paint;
}
function projector(k,f){
 const {p,ctr,pt}=f,screen=boardPanel(k,f);
 const u=.625,z=4.426;
 // Paper-white substrate, silver lip, pen ledge and twin grille speakers.
 ctr(u,11.697,z,.135,1.637,3.194,0xd6d7d7,'alum');
 const A=p(u+.072,z+1.561),B=p(u+.072,z-1.561);
 k.face([p3(A,10.923),p3(B,10.923),p3(B,12.474),p3(A,12.474)],0xffffff,'boardScreen',[[0,0],[1,0],[1,1],[0,1]]);
 for(const s of [-1,1]){
  const h=z+s*1.708;
  ctr(u+.037,11.687,h,.094,1.61,.222,0xc7cad1,'alum');
  ctr(u+.091,12.267,h,.026,.285,.126,0xa4a6a9,'read');
  for(let j=0;j<30;j++){
   const t=j/29*2-1;
   ctr(u+.106,12.267+t*.124,h,.005,.0038,.104*(1-.329*t**8),0x8e9195,'alum');
  }
  ctr(u+.086,11.748,h,.009,.011,.116,0x85888a,'alum');
  ctr(u+.099,11.705,h,.017,.041,.075,0xd4d7d7,'alum');
  for(let j=0;j<4;j++)ctr(u+.131,11.197+j*.063,h,.03,.051,.034,j===0?0x369b71:0xe1e1d8,'read');
 }
 ctr(u+.11,10.855,z,.187,.056,3.289,cool,'alum');

 // Near-throw projector with a metal telescoping arm.
 ctr(.484,12.803,z,.119,.269,.294,china,'alum');
 ctr(.839,12.814,z,.722,.043,.079,cool,'alum');
 ctr(1.145,12.752,z,.067,.156,.059,metal,'alum');
 ctr(1.148,12.647,z,.344,.127,.381,china,'read');
 ctr(.839,12.828,z,.694,.026,.111,china,'read');
 for(const s of [-1,1]){
  ctr(.812,12.797,z+s*.046,.344,.017,.012,0x888b8e,'alum');
  ctr(1.318,12.651,z+s*.096,.011,.052,.087,0xd5d4d1,'alum');
  for(let j=0;j<7;j++)ctr(1.325,12.651,z+s*.096+(j-3)*.009,.004,.041,.003,0x828487,'read');
 }
 ctr(1.327,12.68,z+.038,.004,.006,.014,0x83af99,'line');
 ctr(1.124,12.575,z,.267,.026,.312,0xd5d8d4,'alum');
 for(let i=0;i<12;i++)ctr(1.244-i*.018,12.652,z+.193,.008,.053,.007,0x93999a,'alum');
 const lamp=k.light(p(.933,z),11.765,0,2.15,0xe8eeff);lamp.dynamic=true;
 let state=0;
 const led=new T.Group();led.position.fromArray(pt(1.014,12.566,z));
 k.getZone().add(led);
 const link=k.bind(led,()=>ctr(1.014,12.607,z,.064,.062,.097,0xe5f1ff,'studyLED'));
 const change=()=>{
  state=(state+1)%3;screen(state);
  lamp.intensity=state?3.071:0;
  led.position.y=state?12.506:12.566;link.dirty=true;
  return ['已清空电子白板。','同相叠加时振幅加倍。','两列振幅相同、相差半个周期的波在此处抵消。'][state];
 };
 const title=()=>['打开 302 电子白板','试试反相叠加','清空 302 电子白板'][state];
 k.action(p(.728,z),11.517,title,change,2.56);
 return {change,title};
}
function castor(k,f,x,z,y=10.041,r=.035){
 const p=f.p(x,z);
 k.primitive('smooth',p,y,r*.819,r*1.962,r*1.948,0x313338,'rubber',f.a);
 f.ctr(x,y+.043,z,.022,.072,.036,0x686d6c,'alum');
}
// The 302 shell is a single bent sheet, with a dipped pan, rolled front edge
// and shoulders radiused into the back. Width and curl vary independently.
function mould302(k){
 const controls=[
  [-.231,.398,.173,.012,.033],[-.236,.422,.191,.014,.026],
  [-.223,.445,.212,.015,.012],[-.186,.452,.224,.014,.002],
  [-.131,.450,.226,.016,-.009],[-.038,.444,.223,.021,-.014],
  [.058,.437,.217,.026,-.021],[.116,.443,.211,.028,-.031],
  [.151,.459,.201,.023,-.046],[.168,.484,.185,.011,-.054],
  [.178,.524,.175,.007,-.055],[.192,.591,.178,.002,-.053],
  [.213,.678,.189,-.004,-.050],[.244,.785,.202,-.009,-.046],
  [.257,.821,.201,-.010,-.043],[.264,.842,.190,-.009,-.042],
  [.266,.849,.167,-.007,-.039]
 ];
 const C=11,R=25,N=C*R;
 const vertices=[],uv=[],faces=[],grid=[];
 for(let j=0;j<R;j++){
  const u=j*(controls.length-1)/(R-1),i=Math.floor(u),v=u-i,t=v*v;
  const p=n=>controls[Math.min(controls.length-1,Math.max(0,i+n))];
  const [z,y,w,r,q]=p(0).map((b,k)=>{
   const a=p(-1)[k],c=p(1)[k],d=p(2)[k];
   return b+.5*((c-a)*v+(2*a-5*b+4*c-d)*t+(-a+3*b-3*c+d)*t*v);
  });
  for(let i=0;i<C;i++){
   const x=i/(C-1)*2-1,s=x*x;
   grid.push(new T.Vector3(w*x,y+r*(.76*s+.24*s*s),z+q*(.82*s+.18*s*s)));
  }
 }
 const at=(i,j)=>grid[Math.max(0,Math.min(R-1,j))*C+Math.max(0,Math.min(C-1,i))];
 for(let layer=0;layer<2;layer++)for(let j=0;j<R;j++)for(let i=0;i<C;i++){
  const du=at(i+1,j).clone().sub(at(i-1,j)),dv=at(i,j+1).clone().sub(at(i,j-1));
  const n=dv.cross(du).normalize(),p=at(i,j).clone();
  const wall=.0058+.0032*Math.max(0,1-Math.abs(j/(R-1)-.4375)/.219);
  p.addScaledVector(n,layer?-wall:wall);
  vertices.push(p.x,p.y,p.z);uv.push(i/(C-1),j/(R-1));
 }
 const hem=(a,b)=>faces.push(a,b,a+N,b,b+N,a+N);
 for(let j=0;j<R-1;j++)for(let i=0;i<C-1;i++){
  const a=j*C+i,b=a+1,c=b+C,d=a+C;
  faces.push(a,d,c,c,b,a,a+N,b+N,c+N,c+N,d+N,a+N);
  if(j===0)hem(a,b);if(j===R-2)hem(c,d);
  if(i===0)hem(d,a);if(i===C-2)hem(b,c);
 }
 const geo=k.geos.shell302=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(faces);geo.computeVertexNormals();
 k.geos.tray302=new T.CylinderGeometry(.5,.5,1,32);
 k.geos.hub302=new T.CylinderGeometry(.5,.5,1,10).rotateZ(PI/2);
 k.geos.trayLip302=new T.TorusGeometry(.228,.0039,4,32).rotateX(PI/2);
}
// Small twin casters fork about a steel pin under the perforated tray.
function rollingCaster(k,p,a){
 const q=(u,z)=>shift(p,a,u,z);
 for(const s of [-1,1]){
  k.primitive('hub302',q(s*.0108,0),10.048,.0169,.079,.079,0x343638,'rubber',a);
 }
 k.primitive('hub302',p,10.048,.043,.031,.031,0x777977,'alum',a);
 k.box(q(0,.011),10.071,.010,.046,.028,0x595f62,'alum',a);
 k.cyl(q(0,.012),10.091,.012,.026,0x949797,'alum');
}
function swivel(k,f,x,z,turn,whiteSeat=false){
 const p=f.p(x,z),r=f.a+turn;
 const facing=(x,z)=>shift(p,r,x,z);
 k.primitive('shell302',p,10,.987,1.011,.966,whiteSeat?0xeeeae5:0x59a5db,'seat',r);
 k.cyl(p,10.115,.268,.036,0x929495,'alum',false,false,'tray302');
 k.cyl(p,10.14,.232,.023,0x90918f,'alum',false,false,'disc');
 k.primitive('trayLip302',p,10.154,1,1,1,0xccccce,'alum',r);
 if(k.mm.footpad)k.primitive('blur',p,10.152,.445,1,.445,0xe3e2df,'footpad',r);

 k.cyl(p,10.36,.083,.131,0x999a98,'alum');
 k.cyl(p,10.418,.106,.045,0x545859,'rubber');
 k.primitive('ringBase',p,10.148,.545,.721,.545,0xbec1be,'alum');
 for(let i=0;i<3;i++){
  const a=i*TAU/3+.145;
  k.primitive('arm302',p,10,1,1,1,0xc5c3c1,'alum',r-a);
 }
 for(let j=0;j<5;j++){
  const q=j*TAU/5;
  const c=Math.cos(q),s=Math.sin(q);
  rollingCaster(k,f.p(x+c*.251,z+s*.251),f.a-q+.326);
 }
 k.solidBox(p,10.313,.471,.618,.426,r);
 k.shadow(p,10,.884,.97,r);k.seat(p,10,-r,'在培训教室就座',.461);
}
function cart(k,f,control){
 const {p,pt,ctr}=f;
 const leg=1.19,a=2.856,b=4.032;
 const pivot=new T.Group();pivot.position.fromArray(pt(leg,10,a));pivot.rotation.y=f.a;
 k.getZone().add(pivot);
 const origin=p(leg,a);
 const set=k.bind(pivot,()=>{
  ctr(leg,10.896,a,.638,.051,.939,china,'desk');
  ctr(leg,10.248,a,.477,.087,.739,cool,'alum');
  for(const x of [-.205,.205])for(const z of [-.323,.323]){
   ctr(leg+x,10.502,a+z,.048,.763,.045,metal,'alum');
   castor(k,f,leg+x,a+z,10.059,.048);
  }
  ctr(leg,10.497,a+.336,.429,.671,.039,0x9fadb2,'alum');
  ctr(leg,10.946,a,.242,.067,.328,0x393e42,'read');
  ctr(leg,10.986,a,.199,.016,.277,0x9fcacf,'line');
  k.shadow(origin,10,1.125,1.206,f.a);
 });
 const body={pivot,offset:[0,.456,0],size:[.642,.918,.94],active:false};
 k.kinematics.push(body);
 let position=a,target=a,v=0;
 const move=()=>{target=target===a?b:a;return target===b?'讲台向侧面移开。':'讲台移回白板旁。';};
 k.action(p(leg+.293,a+.12),10.873,()=>target===a?'移开活动讲台':'将讲台推回原位',move,1.798);
 const handle=k.interact[k.interact.length-1];
 k.action(p(leg,a),11.036,control.title,control.change,1.225);
 const controlPanel=k.interact[k.interact.length-1];
 k.updaters.push((dt,time,camera)=>{
  if(position===target&&v===0)return;
  const eye=D.player?.feet??camera?.position;
  const u=Math.min(.062,dt);
  const desired=Math.sign(target-position)*Math.min(.682,Math.sqrt(2*1.338*Math.abs(target-position)));
  v+=Math.sign(desired-v)*Math.min(Math.abs(desired-v),1.352*u);
  let next=position+v*u;
  if(eye&&Math.abs(eye.y-k.ground-(D.player?10:11.6))<1.116){
   const [x,z]=f.uv([eye.x,eye.z]);
   if(Math.abs(x-leg)<.613&&Math.abs(z-next)<.809&&Math.abs(z-next)<Math.abs(z-position)){v=0;return;}
  }
  if((target-position)*(target-next)<=0){next=target;v=0;}
  const q=p(leg,next),h=p(leg+.293,next+.12);
  position=next;pivot.position.x=q[0];pivot.position.z=q[1];body.active=true;set.dirty=true;
  handle.pos[0]=h[0];handle.pos[2]=h[1];controlPanel.pos[0]=q[0];controlPanel.pos[2]=q[1];
 });
}
function shell(k,f){
 const {p,ctr,wall}=f;
 wall(0,0,.475,8.804,10,13.82,.124,0xa6744e,'wood');
 wall(.475,8.804,11.501,6.841,10,13.88,.139,0x936646,'wood');
 const door=[2.775,4.087];
 const Y=z=>p(far(z),z);
 for(const [a,b]of [[0,door[0]],[door[1],6.841]])k.wall(Y(a),Y(b),10,4.239,.137,0xe9dfcb,'read',false,true);
 k.wall(Y(door[0]),Y(door[1]),12.436,1.83,.129,0xe9dfcb,'read');
 walnutDoor(k,Y(door[0]),Y(door[1]),10,'302 培训教室门',-1);
 notice(k,p(far(2.413)+.121,2.413),p(far(1.201)+.121,1.201),11.711,'302  培训教室',{h:.276,bg:'#deccb4',txt:'#543422'});
 const ring=[p(0,0),p(10.058,0),p(11.501,6.841),p(.475,8.804)];
 k.slab(ring,13.377,.15,0xf0f0eb,'read',[],{cast:false,under:0xe4e4de,collision:false,side:'read'});
 // On the last panels the oblique masonry return nearly meets the veneer.
 for(let j=0;j<10;j++){
  const z=.453+j*.871;
  const skin=j>=7?.011:0;
  ctr(.408+skin*.5,11.685,z,.211+skin,3.308,.865,0x936244,'wood');
  ctr(.518+skin,11.679,z+.434,.009,3.226,.009,0x59382a,'wood');
 }
 ctr(.529,12.958,4.378,.021,.009,8.702,0x6d4d3a,'wood');
 ctr(.538,10.077,4.395,.057,.152,8.706,0x68605a,'alum');
 // Glass and blinds along the north window. Dark curtains on the returns.
 for(const [start,n] of [[.333,13],[3.794,32],[7.012,29]]){
  for(let j=0;j<n;j++){
   const x=start+j*.101,z=.356+.067*Math.sin(j*1.773);
   ctr(x,11.603,z,.133,3.198,.067,j%4?0x604947:0x51413b,'textile',Math.cos(j*1.775)*.593);
  }
 }
 k.barrier(p(.114,.269),p(10.024,.261),10,3.145,.107);
 // Split roller blinds leave a clear horizontal strip at eye level.
 for(const [x,w] of [[2.041,1.422],[3.541,1.536],[7.084,.648]]){
  for(const [h,H] of [[.588,1.133],[1.848,.334],[2.782,.698]]){
   ctr(x,10+h,.199,w,H,.037,0xe6e3d7,'textile');
   ctr(x,10+h-H*.5,.217,w-.004,.024,.044,0xb3b1a7,'alum');
  }
 }
 for(const x of [1.213,2.747,4.539]){
  ctr(x,11.592,.196,.058,3.185,.108,0x707676,'alum');
  ctr(x+.022,11.592,.257,.026,3.185,.022,0xa7a8a6,'alum');
 }
 // Ductwork and fine white T-sections in the acoustic ceiling.
 ctr(5.068,13.165,.397,9.768,.113,.672,0xf4f1e6,'read');
 ctr(5.038,13.178,.738,9.742,.067,.031,0xd0d0c9,'alum');
 for(let i=0;i<15;i++){
  const x=1.054+.616*i,l=7.87-.144*x;
  ctr(x,13.225,.684+l*.5,.008,.006,l,0xeae9e5,'read');
 }
 for(let i=0;i<12;i++){
  const z=.741+.616*i,l=9.66+z*.18;
  ctr(.572+l*.5,13.224,z,l,.006,.007,0xf3f2ee,'read');
 }
 for(let j=0;j<4;j++)for(const z of [1.364,3.574,5.862]){
  const x=1.75+j*2.286;
  ctr(x,13.209,z,1.298,.046,.287,0xe9ebe9,'read');
  ctr(x,13.173,z,1.222,.026,.226,white,'lamp');
  if(j%2===1)k.light(p(x,z),13.084,9.37,6.4,0xfff3e7);
 }
 // Door-side workstation plate, cable guides and service sockets.
 for(const z of [1.41,1.668,2.097]){
  ctr(.527,10.377,z,.031,.115,.094,0xcfcac2,'alum');
  for(const i of [-1,1])ctr(.55,10.402,z+.018*i,.008,.021,.009,0x514b44,'alum');
 }
 for(const [x,z]of [[2.039,2.392],[8.881,4.641],[4.744,6.585]]){
  ctr(x,13.206,z,.503,.038,.384,0xb6b9b9,'alum');
  for(let n=-4;n<=4;n++)ctr(x,13.178,z+n*.042,.466,.014,.017,0x717776,'alum');
 }
}
export function training(k){
 const f=frame(k,origin,angle),{p,ctr}=f;
 shell(k,f);
 const display=projector(k,f);
 cart(k,f,display);
 seatShell(k);mould302(k);
 k.geos.ringBase=new T.TorusGeometry(.468,.023,4,20).rotateX(PI/2);
 // In the reference view the folding desks by the board are pushed
 // together. Three tables are turned towards the windows and a fourth
 // looks across the board. The right edge stays open to the entrance.
 let count=0;
 function desk(x,z,a,n,L,pair=false,ends=false,near=0){
  const F=frame(k,p(x,z),angle+a),yaw=angle+a;
  const {p:Q,ctr:b,beam}=F,leaf=.626;
  const leaves=pair?[-1,1]:[1];
  for(const s of leaves){
   const center=pair?s*.337:0;
   b(center,10.707,0,leaf-.017,.024,L-.021,0xcdcbc5,'alum');
   k.primitive('maple302',Q(center,0),10.741,leaf,.039,L,0xf6f3ed,'desk',yaw);
   for(const j of [-1,1]){
    const v=j*(L/2-.081);
    b(center,10.756,v,.571,.008,.006,0xebe8df,'read');
    for(const u of [-1,1]){
     const px=center+u*.196;
     beam(px,10.112,v,px-u*.037,10.663,v,.021,0x99a0a0);
     b(px-u*.036,10.677,v,.051,.061,.049,0x898d89,'alum');
     b(px-u*.036,10.673,v+j*.029,.031,.029,.009,0x606465,'alum');
     k.cyl(Q(px,v),10.101,.027,.044,0x939895,'alum');
     castor(k,F,px,v,10.042,.037);
    }
    b(center,10.117,v,.472,.031,.04,metal,'alum');
    b(center,10.679,v,.526,.041,.049,0x909692,'alum');
    b(center,10.646,v,.084,.028,.071,grey,'alum');
   }
   b(center,10.527,0,.022,.039,L-.154,cool,'alum');
   b(center,10.672,0,.048,.043,L-.129,metal,'alum');
  }
  const stretch=pair?.981:.672;
  for(let j=0;j<n;j++){
   const v=L*((j+.5)/n-.5);
   for(const s of [-1,1]){
    if(near&&s!==near)continue;
    const q=(count*1743+2487)%187,shift=.094*(q/187-.39);
    const turn=s*PI/2+((q*641)%113/113-.5)*.41;
    swivel(k,F,s*(stretch+shift),v+.027*Math.sin(q),turn,x===2.413&&s===1&&j===0);
    count++;
   }
  }
  if(ends){
   swivel(k,F,.068,-L*.5-.363,PI+.114);count++;
   swivel(k,F,.138,L*.5+.381,-.21);count++;
  }
  const depth=pair?1.302:.626;
  k.solidBox(Q(0,0),10.401,depth,.714,L,yaw);
  k.shadow(Q(0,0),10,depth+.551,L+.435,yaw);
 }
 desk(2.684,5.663,.028,2,1.913,true,true);
 desk(4.227,3.522,1.847,2,1.807);
 desk(2.413,1.76,1.58,2,1.759);
 desk(5.732,1.807,1.444,2,1.738,false,false,1);
 desk(8.018,1.712,1.558,2,1.793);
 desk(6.827,5.585,-.106,3,2.751,true);
 desk(9.884,5.367,-.114,2,1.836,true);
 // Flip charts in a hinged two-column caddy; separate pads on both shelves.
 for(const side of [-1,1]){
  const center=4.126+side*.321;
  for(const level of [.679,1.362]){
   ctr(center,10+level,.696,.621,.681,.062,0x8c8781,'alum');
   ctr(center,10+level,.746,.599,.66,.041,0xf7f4ed,'read');
   ctr(center,10+level+.289,.781,.156,.049,.018,0x5e6060,'alum');
   ctr(center,10+level+.271,.789,.142,.014,.009,0x9ea3a4,'alum');
   for(const u of [-1,1])ctr(center+u*.048,10+level+.285,.798,.009,.01,.01,0xbbbeba,'alum');
  }
  for(const t of [-1,1]){
   const x=center+t*.247;
   f.beam(x,10.064,.452,x,11.572,.691,.015,0xc0bdb6);
   f.beam(x,10.064,1.002,x,11.572,.713,.015,0xa9aba6);
   ctr(x,10.056,.746,.042,.043,.614,0x828785,'alum');
   castor(k,f,x,.996);castor(k,f,x,.466);
  }
 }
 k.solidBox(p(4.326,.738),10.851,1.269,1.681,.482,angle);
 // A low two-bin cabinet and a wheeled indoor recycling bin.
 for(let n=0;n<3;n++){
  const x=6.896+n*.663;
  ctr(x,10.286,.494,.654,.562,.382,0xa3795c,'wood');
  ctr(x,10.568,.498,.667,.033,.397,0xc19471,'wood');
  ctr(x+.149,10.413,.697,.154,.037,.025,0x726052,'alum');
 }
 const px=.873,pz=1.249;
 ctr(px,10.294,pz,.379,.592,.469,0x727b78,'alum');
 ctr(px,10.621,pz,.391,.084,.476,0x272a2b,'alum');
 ctr(px,10.655,pz,.324,.026,.269,0x202423,'alum');
 ctr(px+.198,10.621,pz,.014,.021,.126,0x2faa95,'studyLED');
 k.spawn('一丹图书馆 302 · 电子白板',p(1.573,4.057),10,p(.715,4.426),11.696);


}
