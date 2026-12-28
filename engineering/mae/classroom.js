import {letters} from '../../src/entrance.js';
import {seat,indoorBromeliads,pad,machine,sound} from '../furnishings.js';
import {panel,canvas,ground as Y,graphite,satin,milk,PI,TAU,rand,print,stroke,disc,workstation} from './hardware.js';

// A relief of the campus seal, shared by both classroom displays.
export function studio(k,actions){
 const {T}=k;
 const raster=new T.WebGLRenderTarget(1920,608,{depthBuffer:true,samples:2,anisotropy:4});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-8.56,8.56,2.29,-2.29,.18,42);
 camera.position.set(0,2.08,10.21);camera.lookAt(0,1.86,0);
 scene.background=new T.Color(0xe4ecf0);
 const seal=new T.Group();
 seal.position.y=1.87;
 const gold=new T.MeshStandardMaterial({color:0xed6c00,metalness:.26,roughness:.39});
 const porcelain=new T.MeshStandardMaterial({color:0xfffdf4,roughness:.42});
 const jade=new T.MeshStandardMaterial({color:0x003f43,roughness:.3,metalness:.31});
 function discLayer(r,thickness,material){
  const layer=new T.Mesh(new T.CylinderGeometry(r,r,thickness,144),material);
  layer.rotation.x=Math.PI/2;seal.add(layer);return layer;
 }
 const back=discLayer(1.81,.16,jade),face=discLayer(1.765,.09,porcelain);
 const relief=letters('emblem',3.39,0,-1.695,.124,0,gold,.069);
 seal.add(relief);
 function layers(){
  back.position.z=-.048-1.06*separate;
  face.position.z=.077;
  relief.position.z=.124+1.06*separate;
  seal.rotation.y=-.035-1.03*separate+angle;
 }
 const grid=new T.GridHelper(36,94,0x82b2c3,0xb8ccd8);
 const lamps=[new T.HemisphereLight(0xf7ffff,0xc4c2bc,1.747),new T.DirectionalLight(0xfff5ee,3.05),new T.DirectionalLight(0xaddbff,1.97)];
 lamps[1].position.set(-2.312,6.034,2.487);lamps[2].position.set(4.117,1.238,-2.37);
 const shadow=new T.Mesh(new T.CircleGeometry(1,32),new T.MeshBasicMaterial({color:0x4a7393,transparent:true,opacity:.141,depthWrite:false}));
 shadow.rotation.x=-PI*.5;shadow.scale.set(1.87,.45,1);shadow.position.y=.002;
 scene.add(grid,seal,shadow,...lamps);
 let angle=0,spin=false,mode=0,separate=0,dirty=true,base=0,draws=0,available=true,guard=false;
 const view=k.mat.maeView=new T.MeshBasicMaterial({map:raster.texture,toneMapped:false});
 view.name='立体放映 · 工业设计';
 const wire=new T.MeshBasicMaterial({color:0x164460,wireframe:true});
 const glass=new T.MeshStandardMaterial({color:0x5ba6c5,roughness:.385,metalness:.24,transparent:true,depthWrite:false,opacity:.215,side:T.DoubleSide});
 layers();
 function next(){
  mode=(mode+1)%4;dirty=true;
  face.material=mode===1?glass:porcelain;
  back.visible=mode!==1;
  scene.overrideMaterial=mode===3?wire:null;
  grid.visible=mode!==3;shadow.visible=mode!==3;
  return ['校徽浮雕','透明底板','分层观察校徽','显示三角网格'][mode];
 }
 function toggle(){
  spin=!spin;return spin?'开始绕竖轴旋转':'校徽视角固定';
 }
 actions.push((dt,t,x,y,z)=>{
  available=x>80&&x<112&&y<7.3&&z>-.01&&z<22.391;
  if(!available)return;
  const separation=mode===2?1:0;
  if(!spin&&Math.abs(separation-separate)<.001)return;
  separate+=(separation-separate)*(1-Math.exp(-dt*4.62));
  if(spin)angle+=dt*.43;
  layers();
  base+=dt;if(base>1/36){dirty=true;base=0;}
 });
 const prior=k.materials.dispose;
 k.materials.dispose=()=>{
  back.geometry.dispose();face.geometry.dispose();gold.dispose();jade.dispose();porcelain.dispose();raster.dispose();grid.dispose();wire.dispose();glass.dispose();shadow.geometry.dispose();shadow.material.dispose();prior();
 };
 function draw(renderer){
  if(guard||!dirty||!available)return;
  guard=true;
  const previous=renderer.getRenderTarget(),auto=renderer.autoClear,old=renderer.shadowMap.autoUpdate;
  const layer=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel();
  renderer.autoClear=true;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(raster);
  try{renderer.render(scene,camera);draws++;dirty=false;}
  finally{renderer.setRenderTarget(previous,layer,mip);renderer.autoClear=auto;renderer.shadowMap.autoUpdate=old;guard=false;}
 }
 function screenGeometry(g,co,uv,inds,title){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(co,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(inds);
  geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,view);mesh.name=title;mesh.onBeforeRender=draw;g.add(mesh);
  return mesh;
 }
 return {next,toggle,screenGeometry,spin:()=>spin,snapshot:()=>({draws,spin,separate,mode,angle:seal.rotation.y})};
}
function diagram(ink){
 return ink.add('computer chart',326,185,(c,w,h)=>{
  c.fillStyle='#213948';c.fillRect(0,0,w,h);
  for(let i=0;i<24;i++)stroke(c,[[i*16,0],[i*16,h]],'#2c4855');
  for(let j=0;j<15;j++)stroke(c,[[0,j*16],[w,j*16]],'#2c4855');
  for(let t=0;t<12;t++){
   const points=[];
   for(let j=0;j<=86;j++){
    const r=j/86,a=r*PI*2.43;
    points.push([162+107*Math.cos(a)*Math.cos(r*2.7)-t*1.5,84+46*Math.sin(a)+t*1.778]);
   }
   stroke(c,points,t%2===0?'#8ed1d4':'#3f9ba8',.95);
  }
  print(c,'SURFACE   /   03',13,18,12,'#d4f3f2');print(c,'u',300,152,11,'#dadfe7');print(c,'v',311,137,11,'#dadfe7');
 });
}
function labDesk(k,x,z,id,random,ink){
 const wide=2.273,len=1.312,y=Y+.744;
 k.box('inside',x,y-.022,z,len,.046,wide,0xebe9df);
 k.collision(x,(y+Y)/2,z,len,.746,wide);
 k.box('seatBase',x,y-.074,z,.056,.097,wide-.125,0x8e9395);
 k.box('inside',x,y-.217,z,.061,.323,wide-.134,0xaaa9a2);
 for(let s of [-1,1]){
  const u=x+.546*s;
  for(let t of [-1,1]){
   const v=z+t*.566;
   k.box('inside',u,Y+.352,z+t*1.062,.061,.713,.051,0xf6f5ee);
   k.box('inside',x,Y+.041,z+t*1.062,1.259,.072,.066,0xd8d6ce);
   const f=panel(k,x,v,s*PI/2);
   const active=(id===1||id===4)&&t===1;
   workstation(f,active?{id:'maeLabels',uv:diagram(ink)}:null,y,'wide',id%3===1);
   const station=panel(k,x,v,s*PI/2);
   station.box(-.41,Y+.273,.242,.171,.466,.422,0x293033);
   station.box(-.408,Y+.264,.457,.152,.44,.022,0x1a1f22);
   station.box(-.391,Y+.427,.472,.061,.009,.006,0x75827e);
   if(id%3===2&&s===1&&t<0)station.box(.427,y+.026,.375,.199,.052,.239,0x756a54,'panel');
   const angle=-s*PI/2+(random()-.5)*.291;
   const px=x+s*(.939+.097*random());
   seat(k,px,Y,v,angle,'mesh','可视化工作站');
   k.collision(px,Y+.279,v,.437,.462,.467,-angle);
   k.collision(px+s*.225,Y+.72,v,.089,.435,.455,-angle+s*PI/2);
  }
 }
 k.floor('shadow',x-1.089,z-1.55,x+1.089,z+1.55,Y+.005,0x2a2523,2.178,3.1,0,0);
}
function soundCab(k,f,u,h){
 sound(k,f,u,h,.149,.218,.363);
 f.box('inside',u,h,.255,.176,.282,.062,0xadaeaf);
 for(let v of [-.08,.045])k.beam('inside',f.at(u,h+v,.282),f.at(u,h+v,.294),v<0?.034:.061,0x575c5c,1,12);
}
export function visual({k,actions,ink,g,studio}){
 const active=studio,random=rand(473211),z=4.238;
 const f=panel(k,90.691,z,PI/2),desk=f.place(-2.654,.997,.061);
 f.box(0,1.946,.051,2.887,1.696,.121,0x1e2428);
 f.box(0,1.946,.114,2.809,1.61,.021,0x262c31);
 f.box(2.527,1.991,.031,1.937,1.382,.068,0xc0beb7);
 f.box(2.527,1.987,.073,1.86,1.308,.031,0xe1e6df);
 f.box(2.527,1.27,.074,1.939,.051,.146,0xa2a7a9,'rail');
 for(let t of [-1,1])soundCab(k,f.f,3.276*t,2.912);
 const full=active.screenGeometry(g,[-1.38,1.164,0,1.38,1.164,0,1.38,2.716,0,-1.38,2.716,0],[.205,0,.795,0,.795,1,.205,1],[0,1,2,0,2,3],'教学显示器');
 full.position.fromArray(f.at(0,0,.131));full.rotation.y=f.yaw;full.visible=false;
 f.box(1.116,1.09,.132,.121,.041,.033,0x444343);
 f.box(1.123,1.096,.151,.017,.016,.009,0xd05838,'strip');
 f.control(.011,1.502,.16,()=>full.visible?'关闭教学屏':'同步弧幕演示',()=>{full.visible=!full.visible;return full.visible?'显示校徽浮雕':'教学屏已关';},3.05);
 desk.box(0,Y+.744,0,1.699,.056,.727,0xdad9cf);
 desk.solid(0,Y+.386,0,1.699,.776,.726);
 desk.box(0,Y+.414,-.295,1.523,.583,.057,0xc2c0ba);
 for(let t of [-1,1])desk.box(.76*t,Y+.368,0,.066,.746,.623,0xc5c3c4);
 workstation(desk,{id:'maeLabels',uv:diagram(ink)},Y+.777,'wide');
 const base=Y+.773;
 desk.box(.593,base+.061,.063,.239,.101,.229,0x3e454c);
 for(let j of [-1,1]){
  desk.box(.592+j*.051,base+.123,.064,.065,.037,.068,j<0?0x519387:0xc88a49);
 }
 desk.control(.593,base+.131,.079,'切换结构展示',()=>{full.visible=true;return active.next();});
 for(let [i,x]of [94.369,97.807,101.245].entries()){
  for(let s of [-1,1])labDesk(k,x,z+s*2.121,i*2+(s>0?1:0),random,ink);
 }
 const card=ink.add('labguide',177,237,(c,w,h)=>{
  c.fillStyle='#286576';c.fillRect(0,0,w,27);print(c,'可视化工作站',10,13,16,'#ffffff');
  for(let i=0;i<6;i++){
   print(c,['01  关闭多余设备','02  坐姿舒适','03  保持通道畅通','04  选择展示层','05  切换观察角度','06  用后恢复桌面'][i],10,47+31*i,13);
   stroke(c,[[10,61+31*i],[w-10,61+31*i]],'#d2dadb');
  }
 });
 const h=panel(k,100.374,.37);
 h.box(0,1.745,.073,.544,.779,.054,0x939f9b,'trim');
 h.label(0,1.745,.102,.52,.724,card);
 k.spawn('力航 · 教学可视化室',[103.297,Y+1.65,z],[92.73,1.583,z],'两侧为 24 个图形工作站。前方显示器可以同步隔壁的弧幕演示。','室内');
 return {full};
}
function sofa(k,x,z){
 const width=3.194,f=panel(k,x,z,PI);
 f.solid(0,Y+.31,0,width,.579,.916);
 f.solid(0,Y+.719,.387,width,.417,.174);
 f.shade(0,Y,0,width+.944,1.729);
 f.box(0,Y+.189,0,width,.271,.886,0x1a2227,'fabric');
 f.box(0,Y+.123,-.441,width-.086,.049,.037,0x161a1d);
 for(let t of [-1,1]){
  f.box(t*(width*.5-.099),Y+.395,0,.19,.603,.914,0x21292c,'fabric');
  f.shape('cushion',t*(width*.5-.099),Y+.687,.002,.206,.101,.9,0x303537,'fabric');
  for(let s of [-1,1])f.box(t*1.405,Y+.046,.34*s,.087,.092,.084,0x8b8a87,'rail');
 }
 for(let i=-1;i<=1;i++){
  const u=i*.923,col=i===0?0x30363a:0x293134;
  f.shape('cushion',u,Y+.375,-.055,.922,.175,.791,col,'fabric');
  for(let j of [-1,1])f.shape('cushion',u+.228*j,Y+.694,.311,.465,.169,.681,col,'fabric',0,PI/2-.134);
  f.k.seat(...f.at(u,Y+.455,-.064),-PI,'弧幕观影席');
 }
}
function projector(k,x,z){
 const f=panel(k,x,z,PI);
 f.box(0,3.24,0,.089,.182,.086,satin,'rail');
 f.box(0,3.102,0,.238,.036,.249,graphite);
 f.box(0,3.005,0,.491,.163,.396,0x52565a);
 f.rod(-.069,3.023,-.195,-.069,3.023,-.254,.076,0x1a1e22,'seatBase',1,18);
 f.rod(-.069,3.023,-.253,-.069,3.023,-.264,.046,0xabbfc6,'strip',1,18);
 for(let i=-4;i<5;i++)f.box(.139+i*.012,3.011,-.203,.006,.091,.016,0x1d2126);
}
export function panorama({k,ink,g,studio}){
 const x=97.671,z=15.412,R=8.376,halfArc=.679,m=58;
 const f=panel(k,x,z,PI);
 const coords=[],uvs=[],ind=[];
 let previous;
 for(let i=0;i<=m;i++){
  const a=(i/m-.5)*2*halfArc,u=Math.sin(a)*R,v=(1-Math.cos(a))*R;
  const p=f.at(u,.195,v),P=f.at(u,3.236,v);
  coords.push(...p,...P);uvs.push(i/m,0,i/m,1);
  if(i){
   const j=i*2;
   ind.push(j-2,j,j+1,j-2,j+1,j-1);
   const [r,w]=previous,angle=Math.atan2(w-v,u-r);
   const local=f.place((u+r)/2,(v+w)/2,angle);
   const length=Math.hypot(v-w,u-r)+.006;
   local.box(0,1.707,-.052,length,3.186,.086,0x15191a,'seatBase');
   for(let h of [.132,3.263])local.box(0,h,.012,length+.006,.073,.075,0x1b2123,'seatBase');
   if(i%2===1)local.solid(0,1.641,-.028,2*length,3.124,.116);
  }
  previous=[u,v];
 }
 studio.screenGeometry(g,coords,uvs,ind,'曲面校徽浮雕演示');
 for(let s of [-1,1]){
  const u=s*R*Math.sin(halfArc),v=R*(1-Math.cos(halfArc));
  f.box(u,1.695,v,.095,3.157,.092,0x22262a,'seatBase');
  f.solid(u,1.7,v,.137,3.164,.153);
 }
 for(let x of [94.363,97.849,101.335])sofa(k,x,8.992);
 for(let u of [94.817,97.646,100.523])projector(k,u,11.599);
 let d=panel(k,102.551,10.28,-.784);
 d.box(0,.911,.032,.552,.078,.359,0x2e3434,'seatBase');
 d.box(0,.513,.032,.158,.821,.184,0x787f7c,'rail');
 d.box(0,.141,.032,.465,.091,.343,graphite);
 d.solid(0,.547,.054,.519,.904,.333);
 for(let sign of [-1,1]){
  const u=.119*sign;
  d.box(u,.978,.048,.193,.068,.151,sign===1?0xc27746:0x318d7f,'seatBase');
  k.face('maeLabels',d.at(u-.084,1.0135,.07),d.at(u+.084,1.0135,.07),d.at(u+.084,1.0135,.026),d.at(u-.084,1.0135,.026),0xffffff,ink.badge(sign===1?'切换结构':'旋转校徽'));
 }
 d.control(.119,1.025,.062,'切换校徽展示',studio.next,1.69);
 d.control(-.119,1.025,.062,()=>studio.spin()?'固定校徽视角':'旋转校徽',studio.toggle,1.69);
 f.control(0,1.712,.21,'切换校徽展示',studio.next,4.096);
 k.spawn('力航 · 弧幕体验室',[97.671,Y+1.65,11.66],[97.671,1.712,15.412],'按 E 分层观察校徽。在弧幕旁的控制台上可以旋转校徽。','室内');
 return {control:d};
}

