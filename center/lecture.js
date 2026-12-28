// Reading theatre, room 301. The white desk on casters, vertical wood
// panelling, return stairs and dark folded seats come from the library's
// orientation photograph. Arc radii and precise aisle widths are estimates.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {D} from '../src/base.js';
import {PI,rad,at,arc,p3,yaw,clamp} from './kit.js';
import {frame} from '../gym/frame.js';
import {notice} from './furniture.js';
import {seminar} from './lectureStage.js';
const C=[-174.682,-58.507],b=10,R=9.129,wallX=-175.123;
const polar=(theta,r)=>[C[0]+r*Math.cos(theta),C[1]+r*Math.sin(theta)];
const honey=0x94664a,oak=0x754931,dark=0x2c2929,black=0x232426,iron=0x3a3838;
const offwhite=0xe9e4d5;
const height=i=>b+.143+i*.178;
const radius=i=>3.762+i*1.051;
const counts=[11,13,15,17,20];
const side=60;
function doors(k,z1,z2,label){
 const height=2.438,length=z2-z1,span=length*.5-.042,dir=-PI*.5;
 const header=12.489;
 k.wall([wallX,z1],[wallX,z2],header,14.261-header,.154,oak,'wood');
 notice(k,[wallX-.102,z1-.028],[wallX-.102,z2+.029],12.83,'301  报告厅',{h:.291});
 for(const z of [z1,z2]){
  k.box([wallX,z],11.239,.213,2.478,.053,iron,'alum',0,false,true);
  k.box([wallX+.107,z],11.239,.011,2.486,.017,0x7f7563,'alum');
 }
 k.box([wallX,(z1+z2)*.5],12.463,.206,.046,length+.025,dark,'alum');
 const root=new T.Group();root.name='一丹报告厅'+label;k.getZone().add(root);
 for(const s of [1,-1]){
  const hinge=[wallX,s>0?z1+.037:z2-.037],r=frame(k,hinge,dir);
  
  const start=b+.019;
  const hingeLeaf=()=>{

   const co=0x835736;
   const rect=(U,v,y,w,d,h,c,m)=>r.ctr(s*U,start+y,v,w,h,d,c,m);
   for(const [u0,w]of [[.072,.144],[span-.084,.168]])rect(u0,0,height*.5,w,.071,height,co,'wood');
   const W=span-.312;
   rect(.144+W*.5,0,.602,W,.066,1.204,0x916243,'wood');
   rect(.144+W*.5,0,2.238,W,.066,.398,0x916243,'wood');
   rect(.144+W*.5,0,1.621,W,.015,.836,0x98948a,'studyGlass');
   for(const j of [-1,1]){
    for(const d of [.144,span-.168])rect(d,j*.024,1.623,.021,.028,.833,iron,'alum');
    for(const h of [1.201,2.04])rect(.144+W*.5,j*.024,h,W,.026,.026,iron,'alum');
    rect(span-.083,j*.048,1.052,.066,.026,.205,0x6b6353,'alum');
    rect(span-.083,j*.078,1.075,.025,.048,.023,0xbdb5a4,'alum');
    rect(span-.131,j*.106,1.075,.146,.024,.019,0xbdac91,'alum');
    rect(span*.5,j*.04,.124,span-.043,.014,.15,0x5e4a3c,'alum');
   }
   for(let i=0;i<3;i++){
    k.cyl(r.p(s*.005,0),start+.229+i*.958,.018,.117,0x8c7852,'steel');
   }
  };
  if(k.rawBake){hingeLeaf();continue;}
  const pivot=new T.Group();
  pivot.position.set(hinge[0],start,hinge[1]);pivot.rotation.y=dir;root.add(pivot);
  const binding=k.bind(pivot,hingeLeaf);
  let t0=dir;
  k.updaters.push(()=>{
   if(t0===pivot.rotation.y)return;
   binding.dirty=true;t0=pivot.rotation.y;
  });
  k.doors.push({pivot,angle:-s*PI*.504,size:[span,height,.105],offset:[s*span*.5,height*.5,0],label:root.name});
 }
}

// Continuous milk-glass lenses set into dark metal channels. The
// light centres stay on the survey arcs. Narrow returned edges mask
// the diodes, and each segment shares its end profile with the next.
function ringProfile(k,j,r){
 const segments=2*Math.ceil(r*11);
 const lens=j?.074:.042;
 const contour=[
  [-.1085,14.271],[-.1085,14.222],[-lens-.006,14.220],
  [-lens-.001,14.213],[-lens,14.209],[lens,14.209],
  [lens+.001,14.213],[lens+.006,14.220],[.1085,14.222],[.1085,14.271]
 ];
 const slice=t=>contour.map(([d,h])=>p3(polar((-82.15+169.67*t)*rad,r+d),h));
 let last=slice(0);
 for(let a=1;a<=segments;a++){
  const step=slice(a/segments);
  for(let i=1;i<contour.length;i++){
   const opal=i===5;
   const tint=opal?(j?0xf3f4ee:0xefdfc6):i===2||i===8?0x242328:0x5a5652;
   k.face([last[i-1],last[i],step[i],step[i-1]],tint,opal?'lamp':'alum')
  }
  last=step;
 }
}
function envelope(k){
 const border=arc(C,R,-82,88,34),v0=[wallX,-67.89],v1=[wallX,-49.393];
 const line=(a,c,j=0)=>{
  const col=[honey,0x865b41,0x925f43,0x875c44,0x8b6047,0x926247][j%6];
  k.wall(a,c,b,4.266,.137,col,'wood',false,true);
  k.wall(a,c,b,.096,.155,0x443a35,'read');
  k.wall(a,c,13.554,.009,.144,0x704a33,'read');
  k.wall(a,c,14.196,.061,.161,0x3a3029,'alum');
  if(j){
   const t=yaw(a,c);
   k.box(c,12.144,.009,4.115,.152,0x6b4834,'read',t);
   for(const u of [.247,.5,.752])k.box(at(a,c,u),12.18,.002,4.085,.141,0x684a37,'wood',t);
  }
 };
 for(let j=1;j<border.length;j++)line(border[j-1],border[j],j);
 line(v0,border[0]);line(v0,[wallX,-65.551]);line([wallX,-64.074],[wallX,-54.15]);line([wallX,-51.96],v1);line(v1,border.at(-1));
 doors(k,-65.551,-64.074,'北门');
 doors(k,-54.15,-51.96,'南门');
 const outline=[...border,v1,v0];
 k.slab(outline,14.443,.18,0x694b3a,'veneer',[],{collision:false,cast:false,under:0x553522,side:'veneer',soffit:'veneer'});
 k.slab(outline,10.013,0,0xb6aeae,'textile',[],{collision:false,cast:false,uv:.93});
 const slots=[2.14,4.377,6.53,8.544];
 for(const [j,r] of slots.entries()){
  const steps=24+8*j;
  const ring=arc(C,r,-82.15,87.52,steps);
  ringProfile(k,j,r);
  for(let i=1;i<ring.length;i++){
   const a=ring[i-1],c=ring[i],angle=yaw(a,c);
   if(i%4===0){
    k.box(c,14.196,.127,.039,.242,black,'alum',angle);
    k.cyl(c,14.174,.041,.041,0xf7f4e6,'lamp',false,false,'round');
   }
   if(i%8===5){
    const vent=at(a,c,.61,-.661);
    k.cyl(vent,14.248,.145,.043,0xc3c0b7,'alum',false,false,'disc');
    for(let n=6;n>=1;n--)k.cyl(vent,14.193+.0056*n,.021*n,.007,n%2?0xcac3b8:0x888179,'alum',false,false,'disc');
   }
  }
 }
 // Six grazing cones are registered to the analytical surface lighting.
 for(let j=0;j<6;j++){
  const p=polar(-1.4119+.52983*j,8.729);
  k.cyl(p,14.245,.139,.044,black,'alum');
  k.cyl(p,14.205,.094,.058,0xffdfb4,'lamp');
 }
 for(let j=-6;j<=6;j++){
  const p=[-174.207,C[1]+j*1.008];
  k.cyl(p,14.237,.106,.058,0x443935,'alum');
  k.cyl(p,14.197,.073,.031,0xffedd0,'lamp');
 }
 // Original suspended loudspeakers, volume control and soffit cable band.
 for(const sign of [-1,1]){
  const p=[wallX+.24,C[1]+sign*3.644],t=PI*.5+sign*.256;
  const f=frame(k,p,t);
  f.ctr(0,13.549,0,.407,.617,.365,black,'rubber');
  f.ctr(0,13.535,.191,.377,.58,.029,0x292827,'textile');
  for(let j=0;j<17;j++)f.ctr(0,13.299+.031*j,.207,.364,.004,.003,0x3e3f3e,'alum');
  f.ctr(0,13.341,.215,.049,.026,.003,0xcabfa6,'read');
  f.ctr(-.228*sign,13.291,-.085,.041,.764,.108,black,'alum');
  f.ctr(0,13.896,-.052,.481,.049,.099,black,'alum');
  k.box([wallX+.083,C[1]+sign*3.489],11.391,.035,.166,.141,0xece9dc,'read');
  k.box([wallX+.106,C[1]+sign*3.489],11.38,.018,.118,.083,0xb2aba0,'alum');
 }
}
function wing(k,sgn){
 const c=Math.cos(side*rad),s=Math.sin(side*rad);
 const pt=(r,d)=>[C[0]+c*r-s*d,C[1]+sgn*(s*r+c*d)];
 const railT=1.01;
 const pts=[];
 for(let i=0;i<5;i++){
  const a=radius(i)-.559,z=i===4?8.922:a+1.051,level=height(i);
  const q=[pt(a,0),pt(a,railT+.026),pt(z,railT+.026),pt(z,0)];
  k.slab(q,level,level-b,0xaaa2a1,'carpet',[],{cast:false,uv:.64,edge:0xac9e92});
  k.wall(pt(a+.023,.022),pt(a+.023,railT+.015),level+.001,.007,.052,0xe7d7c1,'read');
  k.wall(pt(a,.022),pt(a,railT+.015),level-.031,.031,.011,0x877e73,'read');
  for(const e of [0,.163,.327,.491,.655,.823,1.008]){
   if(e===0)continue;
   k.wall(pt(a+.026,e),pt(a+.026,e+.103),level+.008,.001,.008,0xb1aea6,'alum');
  }
  if(i<4)pts.push([a+.098,level]);
  else{pts.push([a+.098,level]);pts.push([z-.25,level]);}
 }
 if(sgn===-1)pts.splice(0,2);
 for(const [i,[a,level]] of pts.entries()){
  const p=pt(a,railT);
  k.cyl(p,level+.471,.019,.941,iron,'alum');
  k.cyl(p,level+.024,.049,.038,black,'alum');
  k.cyl(p,level+.943,.028,.036,0x8f7555,'alum');
  if(i===0)continue;
  const [r,y]=pts[i-1],q=pt(r,railT),end=pt(a,railT);

  k.rod(p3(q,y+.965),p3(p,level+.965),.034,0xbf8358,'wood','round');
  k.rod(p3(q,y+.919),p3(p,level+.919),.016,iron,'alum');
  k.barrier(q,end,y,.96,.043);
 }
 // A dark inset handrail visible at both landings.
 const [r0,h0]=pts[0],[r1,h1]=pts.at(-1);
 for(const [r,h,d]of [[r0,h0,-1],[r1,h1,1]]){
  const a=pt(r,railT),c=pt(r+d*.184,railT);
  k.rod(p3(a,h+.965),p3(c,h+.965),.034,0xbf8358,'wood','round');
  k.primitive('smooth',c,h+.965,.071,.07,.065,0x9e6645,'wood');
 }
}
function theatre(k){
 wing(k,-1);wing(k,1);
 const reserved=[];
 k.geos.foldSeat=new RoundedBoxGeometry(1,1,1,1,.089);
 k.geos.theatreBack=new RoundedBoxGeometry(.494,.343,.081,2,.024);
  // A common two-axis writing arm rests vertically beside the steel tube.
  // The bevel is a single mesh shared by all lectern seats.
  const p=new T.Shape();
  p.moveTo(-.016,-.003);p.lineTo(-.402,-.021);
  p.quadraticCurveTo(-.419,-.022,-.422,-.039);
  p.lineTo(-.425,-.103);p.quadraticCurveTo(-.424,-.127,-.392,-.145);
  p.lineTo(-.278,-.203);p.lineTo(-.081,-.225);
  p.quadraticCurveTo(-.017,-.226,-.016,-.184);
  p.lineTo(-.013,-.022);p.closePath();
  const pad=new T.ExtrudeGeometry(p,{depth:.012,bevelSegments:1,steps:1,bevelThickness:.002,bevelSize:.004,curveSegments:3});
  pad.rotateX(-PI*.5);pad.translate(0,-.006,-.215);
  k.geos.tablet301=pad;


 for(let j=0;j<5;j++){
  const r=radius(j),level=height(j),cnt=counts[j];
  const inner=arc(C,r-.559,-side,side,38),outer=arc(C,j===4?9.028:r+.492,-side,side,38);
  k.slab([...inner,...outer.reverse()],level,level-b,0xa79e9d,'carpet',[],{cast:false,uv:.651,edge:0xb3a9a1});
  for(let i=1;i<inner.length;i++){
   const a=inner[i-1],c=inner[i];
   k.wall(a,c,level-.04,.044,.044,0xe6d5be,'read');
  }
  for(let i=0;i<cnt;i++){
   const q=(-57+114*(i+.5)/cnt)*rad;
   chair(k,polar(q,r),level,PI*.5-q,j,i,reserved);
  }
 }
 if(!k.rawBake){
  k.updaters.push((dt,t,camera)=>{
   if(camera&&Math.hypot(camera.position.x-C[0],camera.position.z-C[1],camera.position.y-k.ground-12)>21)return;
   const step=clamp(dt,.0001,.045),player=D.player;
   for(const cell of reserved){
    const {pivot,binding,s}=cell;
    const goal=player?.seat===s||s.row===0&&s.col===4&&!s.occupied?0:1.372;
    let d=goal-cell.x;
    if(Math.abs(d)+Math.abs(cell.v)<.00054)continue;
    // Two detents. The outer lug pivots forward before the writing pad
    // turns inwards. A torsion spring returns the outer pad when released.
    const kT=goal===0?331:119,c=goal===0?26:13;
    cell.v=(cell.v+kT*d*step)/(1+c*step+kT*step*step);
    cell.x+=cell.v*step;
    if(cell.x<0){cell.x=0;cell.v=0}
    const z=clamp(cell.x/1.372,0,1);
    pivot.rotation.x=-1.065*clamp((z-.45)/.55,0,1);
    pivot.rotation.z=PI*.5*clamp(z/.46,0,1);
    binding.dirty=true;
   }
  });
 }
}

function chair(k,p,level,t,row,col,reserved){
 const f=frame(k,p,t),{ctr,beam}=f;
 const B=level;
 const lean=(angle)=>new T.Quaternion().setFromEuler(new T.Euler(angle,t,0,'YXZ'));
 // Tubular steel underframe, narrow armrest shell, double rear cross-tie.
 for(const s of [-1,1]){
  const a=.269*s;
  ctr(a,B+.296,.006,.022,.58,.027,0x262526,'alum');
  ctr(a,B+.018,.024,.041,.026,.322,0x2f2c29,'alum');
  ctr(a,B+.672,.038,.049,.043,.423,0x262626,'read');
  ctr(a,B+.661,.04,.053,.014,.419,0x65615a,'alum');
  for(const z of [-.126,.171])k.cyl(f.p(a,z),B+.033,.012,.009,0x726a5f,'alum',false,false,'tube');
  beam(a,B+.563,.008,a,B+.884,.301,.011,0x202022);
  beam(a,B+.102,.152,a,B+.681,.161,.0095,iron);
  beam(a,B+.031,.152,a,B+.175,.152,.011,0x212122);
  beam(a,B+.349,.008,a,B+.455,.161,.011,0x292828);
  beam(a,B+.655,-.132,a,B+.508,-.012,.011,0x242325);
  beam(a,B+.668,.216,a,B+.678,.258,.011,0x242325);
  beam(.232*s,B+.411,.157,.296*s,B+.411,.157,.037,0x1d1c1c);
  beam(.294*s,B+.411,.157,.298*s,B+.411,.157,.016,0x7e796f);
 }
 for(const h of [.67,.849])beam(-.26,B+h,.304,.26,B+h,.304,.008,0x47423f);
 beam(-.264,B+.413,.156,.264,B+.413,.156,.019,iron);
 const fabric=[0x29272a,0x2d2b2a,0x302f31,0x2d2c2e][(row*7+col*3)%4];
 k.primitive('theatreBack',f.p(0,.252),B+.747,1,1,1,fabric,'textile',lean(.192));
 // Powder-coated back shell follows the rake of the upholstered pad.
 const kick=lean(.192);
 k.primitive('block',f.p(0,.296),B+.739,.446,.269,.011,0x2e2c2c,'read',kick);
 for(const side of [-1,1]){
  const y=.738+.119*side,z=.302+.023*side;
  ctr(0,B+y,z,.453,.009,.006,0x4c4844,'alum');
  k.primitive('block',f.p(side*.219,.302),B+.739,.007,.238,.006,0x494442,'alum',kick);
 }
 const cushion=()=>{
  k.primitive('foldSeat',f.p(0,-.043),B+.423,.453,.096,.422,0x292729,'textile',t);
  ctr(0,B+.374,-.039,.423,.018,.378,0x212021,'read');
  for(const s of [-1,1])ctr(s*.221,B+.403,-.056,.012,.031,.398,0x171719,'alum');
 };
 k.solidBox(f.p(0,.077),B+.384,.536,.768,.335,t);
 k.seat(p,B,-t,'在报告厅就座',.471);
 k.shadow(p,B,.833,.757,t);
 const s=k.seating.at(-1);
 s.lottery={...s,y:s.y+.01,retired:true};s.separateAudience=true;
 s.row=row;s.col=col;
 if(k.rawBake)return;
  // A horizontal cushion and fixed under-frame remain in place.
  cushion();
  const pivot=new T.Group();
  pivot.name='一丹 301 侧写板';
  pivot.position.fromArray(f.pt(.282,B+.714,-.193));
  pivot.rotation.set(0,t,0,'YXZ');k.getZone().add(pivot);
  beam(.27,B+.641,-.151,.283,B+.704,-.192,.013,black);
  beam(.262,B+.696,-.185,.293,B+.696,-.185,.019,0x42403c);
  const binding=k.bind(pivot,()=>{
   k.primitive('tablet301',f.p(.282,-.193),B+.714,1,1,1,0x262628,'desk',t);
   ctr(.257,B+.704,-.263,.029,.021,.165,0x383837,'alum');
   ctr(.219,B+.704,-.217,.104,.018,.021,0x2a2a2b,'alum');
  });
  const x=1.372;
  pivot.rotation.set(-1.065,t,PI*.5,'YXZ');binding.dirty=true;
  reserved.push({s,pivot,binding,x,v:0});


}
function whiteDesk(k){
 const dir=PI*.5,rot=dir+.007;
 const q=[-173.511,-58.741];
 const f=frame(k,q,rot),{ctr,p,beam}=f;
 const h=10.741;
 k.primitive('foldSeat',p(0,0),h,1.39,.038,.602,0xf7f5f1,'desk',rot);
 ctr(0,h-.051,0,1.22,.059,.051,0xe8e5dd,'alum');
 k.solidBox(p(0,0),10.387,1.338,.759,.589,rot);
 for(const x of [-.545,.545]){
  beam(x,b+.102,0,x,h-.021,0,.029,0xe7e5e1,'read','round');
  beam(x,b+.101,-.227,x,b+.101,.227,.025,offwhite);
  ctr(x,h-.045,0,.084,.037,.444,0xd1cfc9,'alum');
  for(const z of [-.199,.199]){
   k.cyl(p(x,z),10.078,.027,.043,0x555555,'alum');
   beam(x-.023,b+.043,z,x+.024,b+.043,z,.0365,black,'rubber','round');
   k.shadow(p(x,z),b,.177,.203,rot);
  }
 }
 k.shadow(q,b,1.848,1.214,rot);
 for(const x of [-.314,.314]){
  // Sled-frame chairs face the house and sit under the front screen.
  const p0=p(x,-.594),a=frame(k,p0,rot);
  for(const j of [-1,1]){
   const u=.211*j;
   a.beam(u,b+.021,-.203,u,b+.021,.192,.011,0xbec1be,'steel');
   a.beam(u,b+.021,.192,u,b+.401,.192,.011,0xcbceca,'steel');
   a.beam(u,b+.396,.192,u,b+.441,-.14,.011,0xc9ccc7,'steel');
   a.beam(u,b+.405,-.102,u,b+.706,-.23,.009,0xc8c9c8,'steel');
  }
  a.beam(-.211,b+.021,-.203,.211,b+.021,-.203,.011,0xbec1be,'steel');
  k.primitive('foldSeat',p0,b+.437,.445,.038,.426,0xf7f6ef,'read',rot);
  k.primitive('foldSeat',a.p(0,-.237),b+.712,.462,.197,.039,0xf8f7ee,'read',new T.Quaternion().setFromEuler(new T.Euler(-.195,rot,0,'YXZ')));
  k.shadow(p0,b,.722,.826,rot);
  k.solidBox(p0,b+.192,.416,.385,.377,rot);
  k.seat(p0,b,PI-rot,'在台上入座',.452);
  const s=k.seating.at(-1);
  s.separateAudience=true;s.posture={floorY:b+k.ground+.006,kneeY:b+k.ground+.461,deskY:h+k.ground+.019,deskEdge:.293};
 }
}
function podium(k){
 const u=[-173.919,-63.145],a=PI/2-.132,r=frame(k,u,a),{ctr,p,beam}=r;
 const base=b+.006;
 ctr(0,base+.051,0,.829,.102,.614,0x5c3420,'veneer',0,false,true);
 ctr(0,base+.492,0,.726,.892,.521,0x80462d,'wood',0,false,true);
 ctr(0,base+.955,-.01,.809,.057,.625,0x8a4c30,'wood');
 ctr(0,base+1.005,-.011,.868,.049,.641,0x6b3a27,'veneer');
 ctr(0,base+1.086,.288,.837,.116,.049,0x925535,'wood');
 ctr(0,base+1.149,.287,.846,.012,.047,0xaa7047,'wood');
 for(const d of [-1,1]){
  ctr(d*.405,base+1.077,.07,.031,.11,.446,0x874a2f,'wood');
  ctr(d*.372,base+.528,.244,.067,.854,.066,0x9b5838,'wood');
  for(const z of [-.206,.205])k.cyl(p(d*.333,z),base+.017,.024,.03,black,'rubber');
  ctr(d*.354,base+.055,.277,.04,.079,.062,0xc48c5a,'alum');
 }
 // Brass medallion frame with individually modelled rays and a central book.
 for(const [j,r0,c]of [[0,.189,0xa1703c],[1,.177,0xdda45f],[2,.167,0x753921],[3,.16,0xd09451],[4,.153,0x98502b],[5,.11,0xe5a763],[6,.1,0x9a4d2a]])
  beam(0,base+.578,.271+j*.006,0,base+.578,.277+j*.006,r0,c,'alum','disc');
 for(let j=0;j<40;j++){
  const q=Math.PI*j/20,t=j%5===0?.146:.138;
  beam(.123*Math.cos(q),base+.578+.123*Math.sin(q),.301,t*Math.cos(q),base+.578+t*Math.sin(q),.301,j%5===0?.004:.002,0xf8bc69);
 }
 r.sign(-.076,.315,.076,.315,base+.572,.068,'南 科 大','#f0b673');
 for(const [y,z,w,d,c]of [[1.035,-.113,.338,.176,0x18191b],[1.043,-.112,.312,.164,0x40505d]])ctr(-.048,base+y,z,w,.011,d,c,'desk');
 ctr(-.047,base+1.05,-.153,.036,.003,.021,0xf5dba9,'line');
 for(const x of [-.309,.313]){
  k.cyl(p(x,.173),base+1.041,.036,.027,0x202122,'alum');
  beam(x,base+1.047,.173,x*.914,base+1.237,.11,.008,iron);
  beam(x*.914,base+1.237,.11,x*.758,base+1.327,-.056,.007,iron);
  beam(x*.758,base+1.327,-.056,x*.732,base+1.34,-.115,.019,black,'textile','round');
 }
 k.shadow(u,b,1.011,.864,a);
 return r;
}
export function auditorium(k){
 envelope(k);
 const start=k.seating.length;
 theatre(k);
 const seats=k.seating.slice(start);
 whiteDesk(k);
 const dais=podium(k);
 seminar(k,dais,seats,C,wallX);
 k.light([-170.71,-58.511],13.887,32,9,0xffddbb);
 k.spawn('一丹三层报告厅',[-173.578,-53.323],10,[-169.066,-58.352],11.876);
}

