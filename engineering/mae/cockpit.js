import {livery,skinProfile} from './livery.js';
// Engineering teaching model. Dimensions of the training buck are estimated
// from the 2019 equipment photographs and 2026 laboratory views.
import {clamp,roundLabel,flexibleCord,PI,TAU,graphite,satin,milk,ground,panel,rand,print,disc,stroke} from './hardware.js';

const shade=0x20212b,blue=0x1b2a56,cream=0xf3efe6,surface=0xf8f6f0;
export const fuselage={x:120.224,z:2.934,y:1.116,angle:-PI/2};
export const seatIn=[.336,1.204,.352],gripAt=[.151,.014,-.012];

function skins(k){
 for(let [key,c,r,m]of [['maeResin',0xfffefa,.165,.19],['maeNavy',0x152858,.212,.205],['maeShell',0x20242e,.842,.011]]){
  const a=k.mat[key]=k.mat.inside.clone();a.color.setHex(c);a.side=k.T.DoubleSide;
  a.roughness=r;a.metalness=m;a.envMapIntensity=1.276;
  a.onBeforeCompile=k.mat.inside.onBeforeCompile;a.customProgramCacheKey=()=>key+'-1';
 }
}
function outline(k,anchor,ink){
 const {T}=k;
 const f=panel(k,0,0),vDark=0x151720;
 // All airframe cross-sections use [longitudinal station, height].
 const top=[[-1.349,.536],[-1.299,.702],[-1.185,.813],[-1.017,.853],
  [-.901,.899],[-.551,1.518],[-.423,1.592],[-.211,1.651],[.448,1.669],[.708,1.637]];
 const bottom=[[.708,.026],[.217,-.018],[-.726,.032],[-.957,.079],[-1.226,.198],[-1.323,.301]];
 const aft=[[.708,1.637],[.982,1.572],[1.324,1.432],[1.675,1.276],[1.959,1.18],[2.246,1.132],[2.456,1.141],[2.534,1.214],[2.767,1.802],[2.819,1.849],[3.101,1.849],[3.165,1.789],[3.165,.904],[3.104,.821],[.708,.026]];
 const fore=[...top,...bottom];
 const width=z=>z<-.812?.783+Math.min(0,z+.812)*.263:z<=.708?.783:.783-.235*(z-.708);
 const cabin=[[.551,.285],[.551,1.312],[.525,1.426],[.476,1.483],[.404,1.521],
  [.251,1.547],[-.281,1.542],[-.382,1.511],[-.457,1.433],[-.731,.981],[-.786,.839],[-.789,.306],[-.761,.239],[-.691,.194],[-.637,.187],[.426,.183],[.498,.209]];
 const uv=livery(k),{point:sidePt,build}=skinProfile(T,top,aft,bottom,width);
 const blank=[.006,.006,.006,.006,.006,.006,.006,.006];
 for(let s of [-1,1]){
  function flat(points,holes=[],depth=0,m='maeResin'){
   const geom=build(s,points,holes,depth,uv);
   const mesh=new T.Mesh(geom,k.mat[m]);mesh.name='模拟舱 · 外蒙皮';mesh.castShadow=mesh.receiveShadow=true;anchor.add(mesh);
  }
  flat(fore,[cabin]);flat(fore,[cabin],-.041,'maeShell');
  flat(aft);flat(aft,[],-.036,'maeShell');
  for(let j=0;j<cabin.length;j++){
   const a=cabin[j],b=cabin[(j+1)%cabin.length];
   k.face('maeShell',sidePt(s,a),sidePt(s,b),sidePt(s,b,-.043),sidePt(s,a,-.043));
   k.beam('seatBase',sidePt(s,a,.002),sidePt(s,b,.002),.016,0x272b2c);
  }
 }
 // Sweep the crown, sill and cowling between sides, leaving the windshield
 // open to see all three screens through the softly rounded front arch.
 const contour=[...top,...aft.slice(1),...bottom.slice(1)];
 for(let i=0;i<contour.length;i++){
  const a=contour[i],b=contour[(i+1)%contour.length];
  const crown=i>=5&&i<16,window=i===4;
  const pinch=(t,a)=>[(2*t-1)*width(a[0]),a[1]+(crown?.079:0)*(1-(2*t-1)**4),a[0]];
  const trim=i>=12&&i<=17||a[1]<.051||b[1]<.051;
  const n=crown?8:1;
  if(window){
   for(let sign of [-1,1]){
    k.beam('maeShell',sidePt(sign,a),sidePt(sign,b),.054,0xfcfbf9);
   }
   k.beam('seatBase',sidePt(-1,b),sidePt(1,b),.032,vDark);
   k.beam('seatBase',sidePt(-1,a),sidePt(1,a),.046,vDark);
   k.face('window',sidePt(-1,a),sidePt(1,a),sidePt(1,b),sidePt(-1,b),0xb3c6d1);
   continue;
  }
  for(let j=0;j<n;j++){
   const p=pinch(j/n,a),q=pinch((j+1)/n,a),r=pinch((j+1)/n,b),s=pinch(j/n,b);
   k.face(trim?'maeNavy':'maeResin',p,q,r,s,0xffffff,blank);
   if(crown||i<4){
    const local=p=>[p[0],p[1]-.019,p[2]];
    k.face('maeShell',local(p),local(q),local(r),local(s));
   }
  }
 }
 const fill=(z,w,h)=>f.box(0,h*.5+.09,z,w,h,.044,0x20222b,'fabric');
 fill(.647,1.492,1.414);
 f.box(0,.112,-.106,1.518,.101,1.584,0x1e2028,'seatBase');
 for(let i=-9;i<=9;i++){
  let z=.391-.092*Math.abs(i);
  f.box(i*.074,1.642,z,.007,.018,.752,0x212631,'fabric');
 }
 // Tapered wing panels. The airfoil is sampled at equal chord fractions.
 function wing(span,chord,cx,cy,s,tail=false){
  const sec=[];
  for(let i=0;i<=18;i++){
   const t=.5-.5*Math.cos(PI*i/18);
   const thickness=.694*chord*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t**3-.1015*t**4);
   sec.push([t,thickness,chord*.032*Math.sin(t*PI)]);
  }
  const profile=[...sec.map(([t,h,c])=>[t,c+h]),...[...sec].reverse().map(([t,h,c])=>[t,c-h])];
  const point=(i,r)=>[s*span*r,cy+profile[i][1]*(1-.23*r)+.033*r,cx+((profile[i][0]-.5)*(1-.22*r)+.124*r)*chord];
  for(let j=0;j<profile.length-1;j++)for(let i=0;i<3;i++){
   const a=i/3,b=(i+1)/3;
   k.face('maeResin',point(j,a),point(j+1,a),point(j+1,b),point(j,b),0xffffff,blank);
  }
  for(let j=0;j<18;j++)k.face('maeResin',point(j,1),point(j+1,1),point(36-j,1),point(j?37-j:36,1),0xffffff,blank);
  if(!tail){
   f.box(s*.457,cy-.087,cx,.354,.142,.587,blue,'seatBase');
   for(let j=0;j<3;j++){
    const tx=s*(.833+.617*j);
    f.box(tx,cy+.078,cx+.284,.493,.012,.025,0xb2b4b1,'rail');
   }
  }
 }
 for(let s of [-1,1]){wing(2.431,.919,.119,1.854,s);wing(1.034,.478,2.868,1.179,s,true);}
}
function seat(f,u){
 const {box,rod,shape}=f,colour=0x232329;
 box(u,.244,.298,.378,.143,.416,0x353739,'seatBase');
 for(let t of [-1,1])box(u+t*.181,.208,.238,.041,.031,.599,satin,'rail');
 shape('cushion',u,.436,.244,.522,.171,.486,colour,'fabric');
 shape('cushion',u,.843,.477,.53,.135,.881,colour,'fabric',0,1.432);
 shape('cushion',u,1.28,.513,.323,.149,.226,0x292a31,'fabric',0,1.432);
 for(let t of [-1,1])shape('cushion',u+t*.233,.841,.401,.084,.129,.656,colour,'fabric',0,1.472);
 for(let t=0;t<4;t++)box(u,.617+.121*t,.354+.0165*t,.364,.011,.012,0x14161a,'inside');
 for(let s of [-1,1]){
  f.box(u+s*.228,.531,.269,.061,.062,.315,0x212329,'fabric');
  f.box(u+s*.252,.493,.387,.034,.085,.044,0xb73a27,'seatBase');
  rod(u+s*.104,.152,-.711,u+s*.104,.249,-.631,.043,graphite,'seatBase');
  shape('box',u+s*.104,.24,-.645,.123,.031,.201,0x636667,'seatBase',0,-.527);
 }
}
export function yoke(f,y=0,x=0,z=0,bench=false){
 const {rod,box,shape}=f;
 const dark=0x25272b;
 rod(x-.127,y-.051,z,x+.127,y-.051,z,.0237,dark,'seatBase',1,12);
 box(x,y-.017,z,.104,.103,.051,dark,'seatBase');
 if(bench){
  box(x,y+.002,z+.028,.073,.029,.007,0x76a569,'inside');
  for(let j=-2;j<=2;j++)box(x+j*.016,y+.002,z+.033,.01,.015,.003,0x152d28,'inside');
  for(let j=-1;j<=1;j++)box(x+j*.024,y-.028,z+.033,.014,.008,.008,0x92989a,'inside');
 }else{
  rod(x,y,z+.023,x,y,z+.032,.024,0x707679,'rail');
  rod(x,y,z+.031,x,y,z+.037,.014,0x2f3548,'seatBase');
 }
 for(let s of [-1,1]){
  const u=x+s*.149;
  rod(x+s*.097,y-.051,z,u,y-.034,z,.022,dark,'seatBase',.97,10);
  rod(u,y-.038,z,u+s*.006,y+.062,z-.016,.0197,dark,'seatBase',1.034,12);
  shape('sphere',u+s*.005,y+.069,z-.017,.059,.059,.073,dark,'seatBase');
  shape('sphere',u+s*.006,y+.094,z-.02,.018,.012,.018,s>0?0xc03224:0x91969c,'inside');
  box(u-s*.007,y+.072,z+.015,.023,.009,.014,0x34383d,'seatBase');
 }
}
function consolePanel(k,f,main,instruments){
 const {box,rod,shape}=f;
 const gray=0x2d3034;
 box(0,.574,-.762,1.445,.718,.223,0x292b31,'seatBase');
 box(0,.912,-.746,1.439,.073,.232,0x393b3d,'inside');
 box(0,.933,-.669,1.158,.012,.013,0xd2b775,'strip');
 const yokes=[];yokes.pedals=[];yokes.knobs=[];
 for(let i of [-1,1]){
  const x=i*.336;
  seat(f,x);
  box(x,.799,-.624,.37,.239,.057,0x191e20,'seatBase');
  f.label(x,.805,-.591,.304,.195,i<0?[0,0,.5,0,.5,1,0,1]:[.5,0,1,0,1,1,.5,1],'maeAvionics');
  for(let s of [-1,1]){
   const u=x+s*.17;
   for(let j=0;j<5;j++)box(u,.851-j*.03,-.59,.012,.018,.009,0xa7a6a2,'inside');
   rod(u,.709,-.599,u,.709,-.577,.011,0x64686b,'rail');
  }
  for(let j=0;j<5;j++){
   const u=x+(j-2)*.053;
   box(u,.461,-.628,.042,.044,.032,0x202428,'seatBase');
   box(u,.467,-.605,.016,.026,.024,j===1?0xb53322:0x8b8d8b);
   box(u,.495,-.601,.014,.004,.005,j%3===0?0xd07941:0x79987f,'beacon');
  }
  rod(x,.627,-.641,x,.627,-.438,.0153,0xa29b89,'rail',1,16);
  rod(x,.627,-.438,x,.764,-.226,.0153,0xaca896,'rail',1,16);
  rod(x,.764,-.226,x,.764,-.057,.0153,0xa29b89,'rail',1,16);
  rod(x,.627,-.661,x,.627,-.561,.0321,0x1c2025,'seatBase',.89,16);
  for(const dir of [-1,1]){
   const pedal=new k.T.Group();main.add(pedal);pedal.position.set(x+dir*.089,.251,-.441);
   pedal.name='脚舵';pedal.userData.side=dir;
   k.under(pedal,()=>{
    box(0,.038,0,.108,.139,.018,0x353c43,'seatBase');
    box(0,-.022,.015,.103,.013,.036,0x9a998b,'rail');
    rod(0,-.082,-.051,0,.017,-.013,.012,0x85847a,'rail',1,7);
    for(let n=-2;n<=2;n++)box(0,.047+.021*n,.009,.079,.006,.009,0xb7b6a9,'rail');
   });
   yokes.pedals.push(pedal);
  }
  const g=new k.T.Group();
  main.add(g);g.position.set(x,.764,-.086);g.name='操纵盘';
  k.under(g,()=>yoke(f));yokes.push(g);
 }
 for(let i=-1;i<=1;i++){
  const x=.089*i;
  rod(x,.627,-.663,x,.627,-.611,.045,0x171b1e,'seatBase',1,24);
  rod(x,.627,-.612,x,.627,-.606,.042,0x5c6471,'inside',1,24);
  roundLabel(f,x,.627,-.603,.04,instruments.dials[i+1]);
  box(x,.418,-.612,.063,.083,.062,0x24272a,'seatBase');
  rod(x,.413,-.612,x,.413,-.524,.012,0x767c7f,'rail');
  const knob=new k.T.Group();main.add(knob);knob.name=['油门','螺旋桨','混合比'][i+1];
  k.under(knob,()=>{
   rod(x,.413,-.529,x,.413,-.483,.024,[graphite,0x5783af,0xb74231][i+1],'inside',1.04,14);
   rod(x,.413,-.567,x,.413,-.508,.0105,0x7e8486,'rail');
  });yokes.knobs.push(knob);
 }
 const tab=new k.T.Group();main.add(tab);tab.position.set(.168,.431,-.579);tab.name='襟翼';
 box(.168,.426,-.611,.036,.114,.042,0x22292e,'seatBase');
 k.under(tab,()=>{
  rod(0,0,0,0,.011,.077,.0061,0x92928d,'rail');
  box(0,.011,.083,.039,.013,.031,0xe2dfd1,'inside');
 });
 yokes.tab=tab;
 return yokes;
}
function monitors(k,main,outside){
 const {T}=k,faces=[];
 const W=1.05,H=.663;
 const z0=-1.318;
 for(let i of [0,-1,1]){
  const group=new T.Group(),angle=-.564*i;
  group.rotation.y=angle;
  group.position.set(i===0?0:i*(W+.027)*.5*(1+Math.cos(.564)),1.236,i===0?z0:z0+(W+.027)*.5*Math.sin(.564));main.add(group);
  k.under(group,()=>{
   k.box('seatBase',0,0,0,W+.036,H+.042,.048,0x1b2026);
   k.box('inside',0,0,-.063,.209,.251,.093,0x383c42);
   k.box('seatBase',0,-.339,-.107,.066,.803,.064,0x25272a);
   k.box('seatBase',-.177*i,-.71,-.116,Math.abs(i)*.359+.066,.066,.075,0x2d3236);
  });
  const geo=new T.PlaneGeometry(W,H),uv=geo.attributes.uv;
  for(let j=0;j<4;j++)uv.setX(j,(uv.getX(j)+1+i)/3);
  const mesh=new T.Mesh(geo,outside.mat);mesh.name='舷外显示器';mesh.position.z=.026;
  mesh.onBeforeRender=outside.render;group.add(mesh);faces.push(group);
 }
 for(let sign of [-1,1]){
  k.beam('seatBase',[sign*1.01,.533,-1.186],[sign*.937,.533,-1.415],.049,0x3c4044,1,9);
  k.beam('seatBase',[sign*.595,.529,-1.391],[sign*.586,.421,-1.197],.031,0x3f464a);
 }
 k.box('seatBase',0,.532,-1.42,2.368,.104,.12,0x393c3f);
 k.box('seatBase',0,.418,-1.368,.16,.402,.211,0x343638);
 k.box('seatBase',0,.31,-1.24,.126,.132,.325,0x343638);
}
export function body(env,outside,instruments){
 const {k,g,ink}=env,{x,y,z,angle}=fuselage;
 skins(k);const T=k.T,base=new T.Group(),shell=new T.Group();
 base.position.set(x,y,z);base.rotation.y=angle;g.add(base);base.add(shell);shell.name='动感飞行模拟器';
 const f=panel(k,0,0);let controls;
 k.under(shell,()=>{
  outline(k,shell,ink);
  k.box('seatBase',0,-.032,.066,1.218,.129,1.174,0x171d21);
  controls=consolePanel(k,f,shell,instruments);
  monitors(k,shell,outside);
 });
 const dynamic=[];
 for(let [offset,size]of [
  [[0,.723,-.019],[1.529,1.438,1.746]],[[0,.498,-1.011],[1.312,.621,.493]],
  [[0,.787,1.413],[1.066,.825,1.142]],[[0,1.032,2.406],[.548,.403,1.468]],
  [[0,1.816,.112],[4.802,.116,.768]],[[0,1.167,2.838],[1.948,.086,.408]],
  [[0,1.248,-1.346],[1.08,.637,.092]],...[1,-1].map(t=>[[t*1.02,1.255,-1.057],[.932,.682,.543]])
 ]){
  const o={pivot:shell,size,offset,active:false,parkWhenClosed:true};dynamic.push(o);(k.out.kinematics??=[]).push(o);
 }
 return {shell,base,controls,move(a,b,c,d,roll,pull,state=null){
  const sim=state?.airport,stateLive=state!==null;
  const shake=sim?state.shake||0:0,wave=sim?Math.sin(state.elapsed*23.342)*shake:0;
  const lateral=stateLive?clamp(-.022*state.p-.075*state.yawGain,-.034,.034):0;
  const axial=stateLive?clamp(.007*state.slip,-.044,.044):0;
  shell.rotation.set(a+wave*.216,b,c,'YXZ');shell.position.set(lateral,d+wave-.017*(sim?state.gear:0),axial);
  for(const q of controls.pedals){
   q.rotation.x=.088+.216*q.userData.side*(sim?state.pedal:roll*.155)+(sim?state.brake*.18:0);
   q.position.z=-.441-.028*q.userData.side*(sim?state.pedal:roll*.155);
  }
  controls.knobs[0].position.z=sim?.023-.037*state.throttle:stateLive?.018-.029*state.power/116420:0;
  controls.tab.rotation.x=sim?-.46+.031*state.flap:0;
  for(let o of dynamic)o.active=true;
  for(let q of controls){q.rotation.z=-roll*.656;q.position.z=-.086+pull*.033;}
 }};
}
