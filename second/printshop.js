import {upper as u,P} from './frame.js';
import {turn} from './common.js';

function drawing(k){
 return k.materials.make('第二教学楼手稿',1008,708,(c,w,h)=>{
  const face='"PingFang SC","Noto Sans CJK SC",Arial,sans-serif';
  const label=(s,x,y,size,col,weight=500)=>{
   c.fillStyle=col;c.font=weight+' '+size+'px '+face;c.fillText(s,x,y)
  };
  const paint=(x,y,l,d,color)=>{c.fillStyle=color;c.fillRect(x,y,l,d)};
  const frame=(x,y,l,d,color='#2e575c',line=1.6)=>{c.strokeStyle=color;c.lineWidth=line;c.strokeRect(x,y,l,d)};
  const path=(points,line,fill,thick=1.5)=>{
   c.beginPath();for(let j=0;j<points.length;j++)j?c.lineTo(...points[j]):c.moveTo(...points[j]);
   if(fill){c.closePath();c.fillStyle=fill;c.fill()}
   if(line){c.strokeStyle=line;c.lineWidth=thick;c.stroke()}
  };
  const dark='#163c42',copper='#b86435';
  paint(0,0,w,h,'#f4f3ea');frame(20,20,w-40,h-40,dark,2);
  frame(20,20,w-40,95,dark,2);
  label('第二教学楼',45,83,48,dark,750);
  label('SUSTech    /    Lecture Hall 2',338,78,27,dark,550);
  label('01',897,86,54,copper,700);
  paint(42,133,616,524,'#eeefe7');
  for(let i=0;i<24;i++)paint(53+26*i,132,1,524,'#d9e2da');
  for(let i=0;i<20;i++)paint(41,146+26*i,617,1,'#d9e2da');
  const x=70,y=154,a=11.12;
  c.save();c.translate(x,y);c.scale(a,a);
  path([[0,0],[48.339,0],[41.174,42],[0,42]],dark,'#fdfdf6',.273);
  for(let [X,Y,W,H,col]of [[10.47,2.92,25.45,9.01,'#edd5bc'],[12.15,14.27,23.72,13.24,'#acccad'],[.43,14.28,6.93,13.22,'#b8cacc'],[.41,29.93,11.51,9,'#e5ccba'],[11.93,29.93,14.49,9,'#f3e0cc'],[26.42,29.93,4.29,9,'#b8cacc'],[30.71,29.93,5.22,9,'#ecc5a4']]){
    paint(X,Y,W,H,col);frame(X,Y,W,H,dark,.214)
  }
  for(let i=0;i<14;i++)for(let j=0;j<11;j++)paint(17.848+i*.977,4.308+j*.562,.498,.419,dark);
  for(let i=0;i<23;i++)paint(10.661,14.676+i*.523,1.36,.089,dark);
  path([[38.71,40],[38.71,28],[37.589,23.544],[37.589,12.951],[16.33,12.951],[16.33,10.607]],copper,null,.347);
  path([[15.89,10.721],[16.33,9.432],[16.781,10.721]],null,copper);
  c.restore();
  label('中  庭',274,401,26,dark,600);
  label('多功能厅',200,243,21,dark,550);
  label('慕课演播室',225,548,21,dark,550);
  label('平面草图',706,201,39,dark,700);
  label('FLOOR STUDY',707,233,22,copper,650);
  for(let i=0;i<3;i++){
    paint(708,308+55*i,19,19,['#e2b792','#a4c6ab','#b0c4cb'][i]);
    label(['教学与活动','绿地','服务空间'][i],749,328+55*i,23,dark)
  }
  label('设计工坊',707,596,31,dark,700);
  label('DESIGN WORKSHOP',707,628,19,dark,570)
 },false)
}
// The Design School photo shows the dark feeder, a broad pale scanner lid
// and a black inclined panel. Details inside the paper path are inferred.
function controls(k,p){
 const {T}=k,theta=.64,c=Math.cos(theta),s=Math.sin(theta);
 const face=(x,y,d=0)=>p.at(.192+x,u+1.124+y*c+d*s,.456-y*s+d*c);
 const plate=(x,y,d,w,h,t,tint)=>k.shape('edge','box',face(x,y,d),[w,h,t],tint,p.a,-theta);
 // Hinge and back shell. Front edges have a narrow satin silver reveal.
 p.box('dark',.192,u+1.089,.371,.147,.084,.094,0x35393c);
 k.beam('edge',p.at(.064,u+1.112,.405),p.at(.32,u+1.112,.405),.022,0x444649,1,12);
 plate(0,0,-.027,.296,.18,.036,0x2b3135);
 plate(0,0,-.008,.294,.179,.004,0x899091);
 plate(0,0,-.003,.288,.173,.007,0x191f23);
 plate(.127,.011,.002,.017,.051,.002,0x303a3e);
 plate(.127,-.043,.002,.014,.013,.003,0x4b5355);
 plate(-.016,-.076,.002,.061,.0015,.001,0x858e94);
 plate(.127,.054,.002,.009,.003,.002,0x87d7aa);
 const image=k.materials.make('设计工坊 · 复印机操作屏',512,288,()=>{},false);
 const ctx=image.image.getContext('2d');
 let previous=-1;
 function page(mode){
  if(previous===mode)return;
  previous=mode;
  const running=mode>0&&mode<6,ready=mode===6;
  const fill=(x,y,w,h,tint)=>{ctx.fillStyle=tint;ctx.fillRect(x,y,w,h)};
  const label=(word,x,y,r,c,w=500)=>{
   ctx.fillStyle=c;ctx.font=w+' '+r+'px "PingFang SC","Noto Sans CJK SC",sans-serif';ctx.fillText(word,x,y)
  };
  fill(0,0,512,288,'#d8e3e4');fill(0,0,512,46,'#1b3944');
  fill(18,16,19,14,'#bdd2da');fill(21,11,13,8,'#f7fcfa');fill(21,27,13,8,'#f7fcfa');
  label('文档打印',52,32,23,'#f3fbfd',600);
  fill(389,18,9,9,'#91d9ac');label(running?'打印中':ready?'已完成':'就绪',409,31,20,'#c2e4d7');
  fill(21,63,470,129,'#f7faf8');fill(40,79,90,96,'#cedad8');fill(43,82,84,90,'#fff');
  fill(53,94,52,4,'#326567');fill(53,107,64,3,'#abbcba');fill(53,119,35,40,'#afccc4');fill(62,129,18,19,'#f3f6f0');
  for(let j=0;j<4;j++)fill(94,120+10*j,21,4,'#91a5ae');
  label('二教平面图',151,115,32,'#173945',650);label('A4    单面    彩色',152,158,23,'#324f5a');
  label('1 份',403,153,25,'#24454a',600);
  if(running){
   fill(22,227,463,12,'#aac2ca');fill(22,227,Math.round(463*mode/5),12,'#147c77')
  }else{
   label('1 / 1',37,248,23,'#304d57',600);
   fill(257,207,234,63,'#067872');
   label(ready?'重新打印':'开始打印',312,249,29,'#f6fffc',650)
  }
  const glare=ctx.createLinearGradient(0,0,340,288);
  glare.addColorStop(0,'rgba(198,229,255,.14)');glare.addColorStop(.7,'rgba(255,255,255,0)');
  fill(0,0,512,288,glare);image.needsUpdate=true
 }
 page(0);
 k.mat.printPanel=new T.MeshBasicMaterial({name:'二教 · 打印机操作屏',toneMapped:false,map:image});
 k.face('printPanel',face(-.129,-.067,.001),face(.109,-.067,.001),face(.109,.067,.001),face(-.129,.067,.001));
 return page
}

function machine(k,p){
 const lid=0xd4d5d1,body=0xb8bdbd,black=0x232a30,slot=0x11181b,rubber=0x393f40;
 const trim=(x,h,d,w,t,l,c=lid)=>p.box('edge',x,u+h,d,w,t,l,c);
 const roll=(x,h,d,r,length,colour)=>k.beam('edge',p.at(x-length*.5,u+h,d),p.at(x+length*.5,u+h,d),r,colour,1,12);
 // Charted case and physical output shelf retain the exact original surfaces.
 p.box('paint',0,u+.435,0,.759,.87,.691,0xc2c7c6,true);
 p.box('edge',0,u+.618,.516,.472,.034,.337,0x697475,true);
 // Scanner bed, hinge, automatic document guides and rubber pick-up wheels.
 trim(0,.932,.032,.685,.129,.555,0x484d4e);
 trim(0,.877,.042,.717,.013,.604,0x273133);
 trim(-.033,.934,.318,.562,.103,.016,black);
 trim(0,1.002,0,.787,.019,.652,slot);
 trim(0,1.032,0,.824,.043,.675,body);
 trim(0,1.056,0,.824,.005,.673,0x5b6366);
 trim(0,1.102,0,.834,.086,.691,lid);
 trim(0,1.151,0,.822,.012,.682,0xd9dad8);
 trim(-.144,1.167,.099,.488,.019,.438,black);
 trim(-.144,1.181,.152,.379,.011,.299,0x596064);
 for(const side of [-1,1]){
  trim(-.144+side*.217,1.193,.09,.052,.045,.403,0x34393c);
  trim(-.144+side*.164,1.198,.188,.009,.026,.185,black);
  trim(-.144+side*.157,1.209,.188,.016,.004,.186,0x717475);
  trim(-.144+side*.154,1.2,.276,.021,.011,.024,0x416a8a);
  roll(-.144+side*.068,1.198,.115,.015,.047,0x22272a)
 }
 trim(-.144,1.206,.08,.374,.052,.069,0x424a4e);
 trim(-.144,1.182,.294,.371,.004,.007,0xa9afb2);
 for(let j=0;j<7;j++)trim(-.338+j*.018,1.111,.346,.011,.003,.003,0x818785);
 k.print(p,-.138,u+1.108,.3468,.145,.031,'原稿面朝上','','paper');
 // Recess bounded by a roller above and below the advancing sheet.
 // With the original feed motion the sheet spans 0.786–0.811 m at this depth.
 trim(0,.795,.3466,.454,.084,.002,slot);
 trim(0,.846,.357,.493,.035,.028,body);
 trim(0,.824,.36,.437,.008,.027,0x364044);
 trim(0,.762,.355,.455,.014,.018,0x303538);
 trim(0,.774,.361,.437,.008,.011,black);
 for(const side of [-1,1]){
  trim(.23*side,.796,.357,.033,.086,.029,body);
  trim(.207*side,.798,.359,.012,.047,.019,rubber);
  trim(.19*side,.804,.359,.016,.008,.021,0x7b8380)
 }
 for(let j=-2;j<=2;j++){
  roll(j*.078,.819,.354,.006,.04,rubber);
  roll(j*.078,.779,.354,.005,.042,0x4e5151)
 }
 // Keep the pickup rectangle flat. Raised guides sit outside the A4 footprint.
 for(const side of [-1,1]){
  trim(.223*side,.642,.516,.018,.022,.324,0x646e70);
  trim(.194*side,.637,.496,.012,.005,.273,0x7d8889);
  trim(.18*side,.624,.685,.106,.016,.004,body);
  trim(.31*side,.68,.348,.002,.34,.004,0x62686a)
 }
 for(let j=-2;j<=2;j++)trim(j*.067,.6353,.521,.006,.0006,.263,0x535e61);
 trim(0,.638,.655,.209,.007,.023,0x525c5d);
 trim(0,.631,.682,.266,.005,.006,0xa3acad);
 // Cassette grip recesses, labels and vents.
 for(let j=0;j<3;j++){
  const y=.134+j*.154;
  trim(0,y,.346,.738,.003,.004,0x6a7374);
  trim(0,y-.037,.3465,.259,.039,.003,0x4c5657);
  trim(0,y-.026,.355,.275,.021,.022,body);
  trim(0,y-.016,.357,.27,.004,.024,lid);
  k.print(p,-.296,u+y-.046,.347,.065,.024,(j+1)+'   '+(j===2?'A3':'A4'),'','paper')
 }
 for(let j=0;j<10;j++){
  trim(-.344,.679+j*.015,.346,.043,.007,.004,0x40494b);
  trim(-.344,.684+j*.015,.348,.045,.003,.006,body)
 }
 trim(.278,.814,.347,.053,.017,.003,0x5e6a68);
 trim(.277,.814,.349,.017,.008,.002,0x62a48e);
 return controls(k,p)
}

export function printer(k){
 const {T,out,world,worldYaw,fx}=k,front=-P/2;
 const p=turn(k,42.693,31.086,front);
 const updatePanel=machine(k,p);
 const img=drawing(k),sheet=new T.Group();
 const body=new T.Mesh(new T.BoxGeometry(.297,.005,.21),new T.MeshStandardMaterial({color:0xe6e5db,roughness:.86}));
 const frontFace=new T.Mesh(new T.PlaneGeometry(.297,.21),new T.MeshStandardMaterial({map:img,roughness:.847,metalness:0,emissiveMap:img,emissive:0x262829}));
 frontFace.rotation.x=-P/2;frontFace.position.y=.0027;sheet.add(body,frontFace);
 body.castShadow=body.receiveShadow=frontFace.receiveShadow=true;
 const end=p.at(0,u+.651,.514),pos=world(...end);
 let obj={mesh:sheet,pos,size:[.297,.009,.21],mass:.042,drag:1.24,friction:.76,bounce:.027,yaw:worldYaw(front),name:'二教平面草图',label:'拿起二教平面草图',enabled:false};
 sheet.name=obj.name;sheet.visible=false;sheet.position.fromArray(pos);sheet.rotation.y=obj.yaw;
 out.loose.add(sheet);out.toys.push(obj);
 const feed=sheet.clone();feed.name='纸张送出';k.group.add(feed);
 let progress=-1;
 fx.push((dt,time,x0,y,z0)=>{
  if(progress<0)return;
  progress=Math.min(1,progress+dt*.699);
  updatePanel(progress>=1?6:1+Math.floor(progress*5));
  let t=progress,h=Math.pow(Math.max(0,(t-.702)/.298),2);
  feed.visible=y>u&&y<u+4&&Math.hypot(x0-42.65,z0-31)<13;
  feed.position.fromArray(p.at(0,u+.792-.141*h,.223+.291*Math.min(1,t*1.032)));
  feed.rotation.set(.173*Math.sin(P*t*t),front,0,'YXZ');
  if(t>=1){
   progress=-1;feed.visible=false;obj.enabled=true;obj.reset?.();
   // Update the visible copy immediately, including on paused camera passes.
   sheet.position.fromArray(pos);sheet.rotation.set(0,obj.yaw,0);sheet.visible=true
  }
 });
 k.interact(p.at(.192,u+1.143,.463),()=>progress>=0?'正在出纸':obj.enabled?'重新打印二教平面草图':'打印二教平面草图',()=>{
   if(progress>=0)return '出纸中，请稍候';
   obj.enabled=false;obj.reset?.();sheet.visible=false;progress=0;updatePanel(1);return '工坊打印机正在出纸'
 },2.238)
}
