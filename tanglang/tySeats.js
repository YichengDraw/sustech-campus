import {leaves} from '../center/foliage.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {frame} from '../gym/frame.js';
import {rng} from './tyShelf.js';
const pi=Math.PI;
const birch=0xcd9661,oak=0x9b6a45,linen=0x9e7c62,graphite=0x2a2b29;
export function prepare(t){
 const {k}=t;
 const g=k.geos;
 if(!g.blade)leaves(k);
 g.tyRound=new RoundedBoxGeometry(1,1,1,1,.112);
 // One steam-bent top rail. The spline and joint geometry are shared across
 // chairs, keeping the full silhouette in reflections with one instance.
 const back=[[-.263,.634,-.147],[-.276,.7,.039],[-.211,.765,.209],[0,.807,.247],[.211,.765,.209],[.276,.7,.039],[.263,.634,-.147]];
 const rail=new T.CatmullRomCurve3(back.map(a=>new T.Vector3(...a)));
 g.tyRail=new T.TubeGeometry(rail,16,.0243,7,false);
 t.seed=rng(5228);
}
export const local=(f,x,z,a=0)=>frame(f.k,f.p(x,z),f.a+a);
const soft=(g,x,h,z,w,H,d,c,mat='tyWood')=>g.k.primitive('tyRound',g.p(x,z),h,w,H,d,c,mat,g.a);
export function chair(f,x,z,y,a,label='书馆 · 木扶手椅',color=birch,bar=false){
 const g=local(f,x,z,a),k=g.k;
 const h=bar?.687:.45,add=h-.45;
 const plank=bar?0x664234:color;
 if(!bar){
  k.primitive('tyRail',g.origin,y,1,1,1,color,'tyWood',g.a);
  for(const s of [-1,1]){
   g.beam(s*.058,y+h-.041,.183,s*.173,y+.767,.223,.017,plank,'tyWood');
   g.beam(s*.235,y+h-.038,-.125,s*.263,y+.635,-.147,.017,plank,'tyWood');
  }
  soft(g,0,y+.691,.237,.125,.207,.029,plank);
 }else{
  for(const s of [-1,1]){
   g.beam(s*.174,y+h-.127,.159,s*.198,y+h+.224,.176,.018,oak,'tyWood');
   g.beam(s*.195,y+.237,.187,s*.195,y+.237,-.191,.013,oak,'tyWood');
  }
  g.beam(-.193,y+.226,-.192,.193,y+.226,-.192,.019,0xa29a86,'tyMetal');
  soft(g,0,y+h+.213,.187,.442,.157,.046,birch);
 }
 for(const s of [-1,1])for(const q of [-1,1]){
  g.beam(s*.221,y+.022,q*.201,s*.185,y+h-.039,q*.157,bar?.018:.021,plank,'tyWood');
  k.cyl(g.p(s*.221,q*.201),y+.015,.021,.027,graphite,'tyMetal',false,false,'tube');
 }
 g.ctr(0,y+h-.073,0,.427,.041,.398,plank,'tyWood');
 soft(g,0,y+h-.031,0,.477,.068,.446,bar?0x695c51:0x9b785b,'tyCloth');
 k.solidBox(g.origin,y+h*.5,.46,h,.412,g.a);
 k.solidBox(g.p(0,.211),y+h+.146,.396,.279,.042,g.a);
 k.seat(g.origin,y,-g.a,'桃源之光 · '+label,h+.004);
 k.shadow(g.origin,y,.868,.791,g.a);
}
export function stool(f,x,z,y,a){chair(f,x,z,y,a,'临窗高脚椅',oak,true);}
export function garden(t,x,z,y,h=1.68,c=0x605a4f){
 const {f,k,seed:r}=t;
 const potH=.287*h,R=.153*h,p=f.p(x,z);
 k.cyl(p,y+potH*.507,R*.94,potH,c,'tyMatte',false,true);
 k.cyl(p,y+potH*.973,R,.071,c,'tyMatte');
 k.cyl(p,y+potH+.027,R*.873,.012,0x312619,'tyMatte');
 k.cyl(p,y+.027,R*.866,.045,graphite,'tyMetal');
 const shades=[0x245236,0x325c34,0x78904a,0x4f7741,0x537a36,0x497242];
 for(let j=0;j<26;j++){
  const a=pi*2*(j*.618+.023*r()),A=Math.cos(a),B=Math.sin(a);
  const height=h*(.469+.503*r()),root=r()*.13*h,reach=(.163+.141*r())*h;
  const x0=x+A*root,z0=z+B*root;
  const x1=x0+.4*reach*A,z1=z0+.4*reach*B;
  f.beam(x0,y+potH,z0,x1,y+height-.044,z1,.0038*h,0x496638,'tyMatte');
  const side=r()>.5?1:-1,w=(.121+r()*.081)*h;
  const yaw=f.a+Math.atan2(A,B)+side*r()*.169;
  const tilt=.128+r()*.621+(.688-height/h)*.587;
  const fall=new T.Quaternion().setFromEuler(new T.Euler(tilt,yaw,side*(.113+r()*.359),'YXZ'));
  const col=shades[(r()*shades.length)|0];
  k.primitive('blade',f.p(x1,z1),y+height-.054,w,reach*.981,reach,col,'tyLeaf',fall);
  if(j%3===0){
   const small=new T.Quaternion().setFromEuler(new T.Euler(-.119+.329*r(),yaw+side*.913,-.212*side,'YXZ'));
   k.primitive('blade',f.p(x1,z1),y+height-.082,w*.643,reach*.636,reach*.715,col,'tyLeaf',small);
  }
 }
 k.shadow(p,y,.771*h,.688*h,f.a);
}
export function sofa(f,x,z,y,a,w=1.521,c=0x898788,label='窗边软座'){
 const g=local(f,x,z,a),k=g.k;
 const n=Math.max(1,Math.round(w/.876));
 for(const s of [-1,1]){
  for(const q of [-1,1])g.beam(s*(w*.5-.095),y,q*.336,s*(w*.5-.113),y+.204,q*.314,.024,graphite,'tyMetal');
  soft(g,s*(w*.5-.065),y+.461,0,.131,.468,.774,c,'tyCloth');
  soft(g,s*(w*.5-.065),y+.678,0,.138,.052,.781,0x453d36,'tyWood');
 }
 soft(g,0,y+.243,.039,w,.24,.829,c,'tyCloth');
 soft(g,0,y+.584,.36,w,.646,.215,c,'tyCloth');
 const w1=(w-.267)/n;
 for(let i=0;i<n;i++){
  const u=w1*(i+.5-n*.5);
  soft(g,u,y+.402,-.054,w1-.013,.166,.649,c,'tyCloth');
  soft(g,u,y+.693,.217,w1-.023,.454,.191,c,'tyCloth');
  k.seat(g.p(u,-.115),y,-g.a,'桃源之光 · '+label,.479);
 }
 const rot=new T.Quaternion().setFromEuler(new T.Euler(-.152,g.a+.165,-.216,'YXZ'));
 k.primitive('tyRound',g.p(-w*.5+.377,.036),y+.639,.368,.362,.152,c===0x898788?0xb4965a:0x375d63,'tyCloth',rot);
 k.solidBox(g.origin,y+.216,w,.47,.779,g.a);
 k.solidBox(g.p(0,.36),y+.614,w,.587,.199,g.a);
 k.shadow(g.origin,y,w*1.37,1.451,g.a);
}
export function tea(g,x,y,z,detail=true){
 const {k}=g,p=g.p(x,z);
 k.cyl(p,y+.007,.069,.012,0xb69277,'tyWood');
 k.cyl(p,y+.058,.044,.095,0xe7e2dc,'tyMatte');
 k.cyl(p,y+.107,.039,.008,0x432c1d,'tyMatte');
 if(detail){
  g.beam(x+.042,y+.084,z,x+.067,y+.076,z,.0058,0xefefee,'tyMatte');
  g.beam(x+.067,y+.076,z,x+.063,y+.041,z,.0058,0xefefee,'tyMatte');
  g.beam(x+.063,y+.041,z,x+.04,y+.029,z,.0058,0xefefee,'tyMatte');
 }
}
export function journal(g,x,y,z,turn=false){
 const {k}=g;
 const v=local(g,x,z,.106);
 const h=y+.027;
 v.ctr(0,y+.003,0,.354,.007,.238,0x7f5841,'tyWood');
 for(const d of [-1,1]){
  v.ctr(d*.087,y+.014,0,.171,.019,.23,0xfff5da,'tyMatte');
  v.ctr(d*.086,y+.024,.057,.105,.0013,.0013,0xb5ab98,'tyMatte');
 }
 v.ctr(.081,h-.002,-.021,.112,.001,.067,0x7a9793,'tyMatte');
 v.ctr(-.087,h-.002,-.046,.109,.001,.013,0x617478,'tyMatte');
 for(let n=0;n<6;n++)v.ctr(-.086,h-.002,.008+n*.006,.105-.004*n,.001,.0019,0x786958,'tyMatte');
 if(!turn)return;
 const axis=new T.Group();axis.position.fromArray(v.pt(0,h,0));axis.rotation.y=v.a;
 k.getZone().add(axis);
 const motion=k.bind(axis,()=>{
  v.ctr(.085,h+.001,0,.17,.0018,.228,0xfff9e4,'tyMatte');
  v.ctr(.087,h+.002,-.05,.112,.001,.008,0x35464c,'tyMatte');
  for(let i=0;i<15;i++)v.ctr(.086,h+.002,-.031+i*.007,.112-.0013*((i*7)%10),.001,.00175,0x625446,'tyMatte');
  v.ctr(.086,h-.0008,-.031,.124,.001,.079,0x597d82,'tyMatte');
  for(let i=0;i<6;i++)v.ctr(.087,h-.0008,.034+i*.006,.097,.001,.0014,0x4a4844,'tyMatte');
 });
 let q=0,goal=0;
 k.action(v.origin,h,'翻阅桌上书页',()=>{
  goal=1-goal;
  return goal?'翻到下一页 · 海边的建筑速写':'返回上一页 · 城市与海';
 },1.642);
 k.updaters.push(dt=>{
  if(q===goal)return;
  q+=Math.sign(goal-q)*Math.min(Math.abs(q-goal),dt*1.821);
  axis.rotation.z=.013+(pi-.034)*q*q*(3-2*q);
  motion.dirty=true;
 });
}
function computer(g,x,y,z){
 soft(g,x,y+.009,z,.315,.018,.201,0x777d7c,'tyMetal');
 g.ctr(x,y+.02,z-.02,.278,.009,.108,0x353c40,'tyMetal');
 const angle=new T.Quaternion().setFromEuler(new T.Euler(-.207,g.a,0,'YXZ'));
 g.k.primitive('block',g.p(x,z-.124),y+.116,.315,.199,.01,0x343839,'tyMetal',angle);
 g.k.primitive('block',g.p(x,z-.118),y+.117,.303,.181,.004,0x708692,'tyScreen',angle);
 for(let j=0;j<3;j++)g.k.primitive('block',g.p(x-.058+.019*j,z-.115-.003*j),y+.088+.019*j,.122+.033*j,.0025,.004,0xcae1e5,'tyScreen',angle);
}
export function desk(t,x,z,y,{a=0,width=1.552,depth=.814,n=2,faces=2,turn=false,prop=0}={}){
 const {f,k,seed:r}=t;
 const g=local(f,x,z,a),h=y+.747;
 const col=0xc38b55;
 soft(g,0,h-.024,0,width,.048,depth,col);
 for(const s of [-1,1]){
  g.ctr(0,h-.072,s*(depth*.5-.077),width-.165,.086,.04,oak,'tyWood');
  for(const q of [-1,1]){
   const dx=(width*.5-.083)*s,dz=(depth*.5-.083)*q;
   g.beam(dx,h-.032,dz,dx+s*.052,y+.011,dz+q*.042,.029,oak,'tyWood');
  }
 }
 k.solidBox(g.origin,y+.368,width,.74,depth,g.a);
 k.shadow(g.origin,y,width+.557,depth+.578,g.a);
 for(let s=0;s<faces;s++){
  for(let i=0;i<n;i++){
   const u=width*((i+.5)/n-.5)+(r()-.5)*.082;
   const v=(s===0?1:-1)*(depth*.5+.332+r()*.066);
   const rotation=s*pi+(r()-.5)*.261;
   chair(g,u,v,y,rotation,'木扶手阅览椅',r()>.5?birch:0xcc9b74);
  }
 }
 if(turn||prop===1)journal(g,-width*.248,h,depth*.209,turn);
 if(prop===2||prop===5)computer(g,-width*.207,h,depth*.137);
 if(prop===3||prop===5){
  g.ctr(.277,h+.023,-.163,.212,.046,.155,0xb79665,'tyWood',.192);
  g.ctr(.274,h+.054,-.159,.224,.022,.163,0x639a90,'tyWood',.115);
 }
 if(prop)tea(g,.074,h,-.031,turn);
 if(turn||prop===1)g.beam(-.134,h+.004,.067,-.115,h+.004,.227,.004,0x375168,'tyMetal','round');
}
export function lounge(t,x,z,y,a=0){
 const {f,k}=t,g=local(f,x,z,a);
 sofa(g,0,-1.028,y,pi,1.836,0x898788);
 sofa(g,-1.268,.078,y,-pi/2,.857,0xbf8178);
 sofa(g,1.268,.078,y,pi/2,.857,0xba8074);
 soft(g,0,y+.38,0,1.417,.056,.739,0xd6c3ae,'tyWood');
 for(let s of [-1,1])g.ctr(s*.589,y+.179,0,.087,.357,.589,0x413838,'tyMetal');
 k.solidBox(g.origin,y+.201,1.416,.402,.739,g.a);
 tea(g,.188,y+.412,.098);journal(g,-.246,y+.409,.074);
 k.shadow(g.origin,y,1.921,1.207,g.a);
}
