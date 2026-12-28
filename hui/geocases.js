import * as T from 'three';
import {frame} from '../gym/frame.js';
import {PI,TAU,seedRand} from '../center/kit.js';
import {seismometer} from './seismometer.js';
import {earthPlates} from './earthPlates.js';

const steel=0xc2c6c9,ivory=0xe8e7de;
function caseFrame(q,x,B,label){
 const {k}=q,z=.299;
 q.ctr(x,B+1.113,.026,1.714,2.182,.037,0xe2ebed,'lining');
 for(const s of [-1,1]){
  for(const z of [.041,.566]){
   q.ctr(x+.838*s,B+1.157,z,.043,2.166,.044,steel,'brushed');
   q.ctr(x+.838*s,B+.048,z,.063,.096,.065,0x333d45,'rubber');
  }
  q.ctr(x+.843*s,B+1.151,.303,.013,2.128,.527,0xdad6c9,'cabinetGlass');
 }
 for(const [b,h]of [[.151,.134],[.968,.047],[1.147,.068],[2.129,.152]]){
  q.ctr(x,B+b,z,1.692,h,.574,0xe5e7e6,'lining');
  q.ctr(x,B+b,.573,1.692,h,.041,steel,'brushed');
  for(const offset of [-1,1])q.ctr(x,B+b+offset*h*.459,.596,1.651,.008,.008,0x717d85,'trim');
 }
 q.ctr(x,B+1.066,.289,1.641,.176,.553,ivory,'trim');
 for(let i=0;i<3;i++){
  const dx=(i-1)*.551;
  q.ctr(x+dx,B+1.611,.571+.006*(i%2),.546,.825,.01,0xebf1f2,'cabinetGlass');
  q.ctr(x+dx,B+.583,.571+.006*(i%2),.546,.715,.01,0xebf1f2,'cabinetGlass');
  q.ctr(x+dx,B+1.215,.59,.046,.05,.027,0xa1a7a8,'brushed');
  for(let y of [.925,2.046]){
   k.cyl(q.p(x+dx,.432),B+y,.064,.017,0xdfe6ed,'trim');
   k.cyl(q.p(x+dx,.432),B+y-.012,.046,.009,0xdeeefb,'lamp');
  }
 }
 q.ctr(x,B+2.12,.605,1.616,.102,.01,0xe3e9e8,'lining');
 q.sign(x-.754,.615,x+.754,.615,B+2.124,.081,label,'#2c4758');
 k.solidBox(q.p(x,.307),B+1.092,1.716,2.184,.617,q.a);
 k.shadow(q.p(x,z),B,2.674,1.463,q.a);
}
function layers(q,x,B){
 const {k}=q,z=.297,y=B+1.612;
 const anchor=new T.Group();anchor.position.fromArray(q.pt(x,y,z));anchor.rotation.y=q.a;
 k.getZone().add(anchor);
 const pin=q.p(x,z);
 const axis=new T.Vector3(0,.467,.884).normalize();
 const local=(a,b,t)=>{
  const m=q.pt(x+a,y+b*axis.z+t*axis.y,z-b*axis.y+t*axis.z);
  return m;
 };
 const rot=new T.Quaternion().setFromEuler(new T.Euler(Math.acos(axis.y),q.a,0,'YXZ'));
 const r=new T.Quaternion().setFromEuler(new T.Euler(Math.acos(axis.y)+PI,q.a,0,'YXZ'));
 k.geos.hemisphere=new T.SphereGeometry(.5,42,18,0,TAU,0,PI/2);
 k.geos.orbitShell=new T.SphereGeometry(.5,40,23);
 for(let [s,t]of [[-.268,.104],[.268,.104]]){
  q.beam(x+s*.78,y-.401,z,x+s,y-.021,z,.014,steel,'brushed');
  k.primitive('smooth',q.p(x+s,z),y-.021,.042,.043,.042,steel,'brushed');
  q.beam(x+s,y-.021,z,x+Math.sign(s)*.228,y,z,.018,steel,'brushed');
 }
 k.cyl(pin,y-.414,.256,.034,0x949fa6,'brushed',false,false,'disc');
 const links=k.bind(anchor,()=>{
  k.primitive('hemisphere',pin,y,.477,.477,.477,0x237684,'lining',r);
  k.primitive('orbitShell',pin,y,.498,.498,.498,0xbacfd8,'caseDome');
  for(const [t,R,c]of [[0,.238,0x428b8a],[.004,.226,0xba714a],[.007,.193,0xd88956],[.01,.129,0xefaa45],[.013,.046,0xffda74]]){
   const [u,Y,v]=local(0,0,t);
   k.primitive('spindle',[u,v],Y,R*2,.005,R*2,c,'lining',rot);
  }
  for(let i=0;i<39;i++){
   const a=TAU*i/39;
   const r=i%2?.151:.179,s=i%2?.182:.204;
   k.rod(local(r*Math.cos(a),r*Math.sin(a),.011),local(s*Math.cos(a+.071),s*Math.sin(a+.071),.011),.0022,0xe5ae77,'lining');
  }
 });
 for(let j=0;j<4;j++){
  const side=j<2?-1:1,w=x+side*.548,H=1.446+(j%2)*.218;
  q.ctr(w,B+H+.042,.051,.334,.194,.019,0xf0eee8,'lining');
  q.ctr(w,B+H,.068,.271,.063,.024,[0x428b8a,0xba714a,0xdd972f,0xf8cb53][j],'trim');
  q.sign(w-.151,.083,w+.151,.083,B+H+.076,.067,['地壳','地幔','外核','内核'][j],'#314255');
 }
 const state={angle:0,turn:false};
 q.sign(x-.411,.605,x+.411,.605,B+1.066,.064,'旋转剖面模型','#1c3951');
 k.action(q.p(x,.637),B+1.37,()=>state.turn?'停止剖面旋转':'旋转地球剖面',()=>{
  state.turn=!state.turn;
  return state.turn?'由外向内依次是地壳、地幔、外核和内核。模型放大了地壳厚度。':'剖面模型已停下。';
 },1.913);
 return dt=>{
  if(!state.turn)return;
  state.angle=(state.angle+dt*1.077)%TAU;
  anchor.rotation.y=q.a+state.angle;links.dirty=true;
 };
}
function faults(q,x,B){
 const {k}=q,z=.291,y=B+1.366;
 const state={offset:0,target:0,mode:0};
 const moves=[];
 const palette=[0x996850,0xe9c480,0x657e8b,0xbc784b,0xd4c581,0x7a9d98,0x937056,0xe8c17e,0x97a278];
 const h=.053,slope=.629;
 for(const side of [-1,1]){
  const pivot=new T.Group();k.getZone().add(pivot);
  const bind=k.bind(pivot,()=>{
   q.ctr(x+.334*side,B+1.373,.113,.104,.101,.077,0xa4adaf,'brushed');
   q.ctr(x+.334*side,B+1.353,.234,.103,.029,.264,0x888887,'brushed');
   for(let j=0;j<9;j++){
    const r=(j-4.5)*h,e=r*slope+side*.003,u=side*.479;
    const path=new T.Shape();
    const pts=[[u,0],[e,0],[e+h*slope,h],[u,h]];
    for(let [i,p]of pts.entries())if(i)path.lineTo(...p);else path.moveTo(...p);
    path.closePath();
    const ref='strata'+side+'-'+j;
    k.geos[ref]=new T.ExtrudeGeometry(path,{depth:.343,bevelEnabled:false,curveSegments:1}).translate(0,0,-.1715);
    k.primitive(ref,q.p(x,z),y+h*j,1,1,1,palette[j],'lining',q.a);
   }
  });
  q.ctr(x+.334*side,B+1.481,.077,.243,.54,.041,steel,'brushed');
  moves.push(d=>{
   const t=d*side,p=q.p(x+t*slope,z),origin=q.p(x,z);
   pivot.position.set(p[0]-origin[0],t,p[1]-origin[1]);
   bind.dirty=true;
  });
 }
 q.ctr(x,B+1.207,z,1.31,.052,.482,0x6d8088,'trim');
 q.sign(x-.514,.605,x+.514,.605,B+1.064,.064,'移动两侧岩层','#1c3951');
 const labels=['模拟正断层','模拟逆断层','岩层归位'];
 k.action(q.p(x,.613),B+1.527,()=>labels[state.mode],()=>{
  state.mode=(state.mode+1)%3;
  state.target=[0,.091,-.091][state.mode];
  return ['恢复连续的岩层。','正断层 · 断层面上方的岩块向下滑。','逆断层 · 断层面上方的岩块向上移。'][state.mode];
 },1.85);
 return dt=>{
  if(state.offset===state.target)return;
  const v=state.target-state.offset;
  state.offset=Math.abs(v)<.00004?state.target:state.offset+v*(1-Math.exp(-5.56*dt));
  for(const set of moves)set(state.offset);
 };
}
function magnet(q,x,B){
 const {k}=q,z=.283,y=B+1.634;
 k.cyl(q.p(x,z),B+1.206,.212,.041,0x596970,'trim',false,false,'disc');
 k.cyl(q.p(x,z),B+1.325,.044,.212,steel,'brushed');
 const arm=new T.Quaternion().setFromEuler(new T.Euler(0,q.a,-.212,'YXZ'));
 for(let side of [-1,1]){
  k.box(q.p(x+.016*side,z),y+.074*side,.083,.149,.072,side>0?0xac3822:0x226a93,'lining',arm);
 }
 const trace=(scale,t,Yaw)=>{
  const u=Math.sin(t)*Math.sin(t),r=scale*u,v=r*Math.sin(t),H=r*Math.cos(t),w=v*Math.cos(Yaw);
  return q.pt(x+.978*w+.21*H,y+.978*H-.21*w,z+v*Math.sin(Yaw));
 };
 for(let j=0;j<5;j++)for(let m of [-1,1]){
  const radius=.133+.069*j,a=m===1?0:PI;
  for(let i=0;i<32;i++){
   const t=.412+(PI-.824)*i/32,s=t+(PI-.824)/32;
   k.rod(trace(radius,t,a),trace(radius,s,a),.0026,j%2?0x199297:0xcc8641,'lining');
  }
 }
 k.primitive('orbitShell',q.p(x,z),y,.482,.482,.482,0xbdc7cd,'caseDome',0);
 q.sign(x-.503,.605,x+.503,.605,B+1.063,.064,'磁感线示意','#1c3951');
 k.action(q.p(x,.612),B+1.548,'观察磁感线',()=>'磁铁外部，磁感线从北极出发，弯向南极。',1.66);
}
function samples(q,x,B,j,r){
 const {k}=q,palette=[
  [0xe9ebdd,0xc5cad1,0xb0b4be,0xdfd3c3],[0x55473c,0x85755b,0x574738,0x9f896d],
  [0xd4cdcc,0xa48672,0x493c34,0xc8a88a],[0xd2bb92,0xb89572,0xe0ca99,0xe4d3aa],
 ];
 for(let t=0;t<3;t++){
  const u=x+(t-1)*.528,v=.279;
  q.ctr(u,B+.254,v,.441,.081,.391,0x315361,'trim');
  if(j===0){
   k.primitive('globe',q.p(u,v),B+.353,.373,.159,.294,0x7b7265,'render',q.a+r());
   for(let l=0;l<8;l++){
    const a=TAU*l/8,H=.124+r()*.218;
    const rot=new T.Quaternion().setFromEuler(new T.Euler(.53*Math.cos(a),q.a+a,-.47*Math.sin(a),'YXZ'));
    k.primitive('quartz',q.p(u+.089*Math.cos(a),v+.071*Math.sin(a)),B+.386+H*.29,.081,H,.078,palette[j][l%4],'ore',rot);
   }
  }else{
   const jig=palette[j];
   k.primitive('globe',q.p(u,v),B+.431,.389,.271+r()*.069,.321,jig[0],'render',q.a+r()*.5);
   for(let l=0;l<21;l++){
    const a=TAU*r(),d=.124*r(),H=B+.524+(.12-d)*.624+r()*.029;
    const rot=new T.Quaternion().setFromEuler(new T.Euler(r(),r()*TAU,r()));
    k.primitive('globe',q.p(u+Math.cos(a)*d,v+Math.sin(a)*d),H,.053+r()*.084,.084+r()*.101,.082,jig[l%4],'ore',rot);
   }
  }
  q.ctr(u,B+.277,.484,.271,.119,.017,0xefece5,'lining');
  q.sign(u-.134,.497,u+.134,.497,B+.297,.038,['石英','玄武岩','花岗岩','砂岩'][j]+'  0'+(t+1),'#334152');
 }
}
export function geocases(f,q,B){
 const {k}=f,left=frame(k,f.p(20.49,-1.558),f.a);
 const right=frame(k,f.p(20.49,1.557),f.a+PI);
 const rand=seedRand(75183);
 k.mm.cabinetGlass=new T.MeshStandardMaterial({color:0xbcd7df,transparent:true,opacity:.12,depthWrite:false,roughness:.108,metalness:.28,envMapIntensity:.42,side:T.DoubleSide,forceSinglePass:true});
 k.mm.caseDome=new T.MeshStandardMaterial({color:0xe1eaed,transparent:true,opacity:.173,depthWrite:false,roughness:.101,metalness:.45,envMapIntensity:1.267,side:T.DoubleSide,forceSinglePass:true});
 k.mm.ore=new T.MeshStandardMaterial({roughness:.347,metalness:.14,flatShading:true});
 const crystal=new T.LatheGeometry([new T.Vector2(.432,-.5),new T.Vector2(.5,.247),new T.Vector2(.014,.521)],6);
 crystal.computeVertexNormals();k.geos.quartz=crystal;
 const poster=earthPlates(k);
 for(let j=0;j<4;j++){
  const u=(j-1.5)*1.817;
  caseFrame(left,u,B,['01   地球内部结构','02   惯性地震计','03   岩层的错动','04   磁感线'][j]);
  samples(left,u,B,j,rand);
  poster(right,[4,5,2,0][j],u,B+1.585,0,1.216);
 }
 const east=frame(k,q.p(5.894,0),q.a-PI*.5);
 for(let j=0;j<2;j++)poster(east,j?3:1,(j-.5)*1.628,B+1.61,0);
 const layer=layers(left,-2.7255,B);
 const instrument=seismometer(left,-.9085,B);
 const fault=faults(left,.9085,B);
 magnet(left,2.7255,B);
 return {left,right,instrument,update(dt){instrument.update(dt);layer(dt);fault(dt);}};
}
