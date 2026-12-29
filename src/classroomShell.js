import {platform} from './zhihuaOptics.js';
import {passage} from './studyHall.js';
import {optics106} from './zhihuaHardware.js';
import {room106} from './zhihuaHall.js';
import {doorleaf} from './visionDoor.js';
import {accessDetails,hasTransom,firstModes,firstTrim} from './firstDetails.js';
import {T,D,V,col,PI,TAU,point,rng,clamp,addBox,addSeat,spawn,standard,signal as U,lerp} from './base.js';
import {Batch,Soup,sign,block,place,paintTexture,CN} from './geom.js';
import {local} from './streets.js';
import {classroomMaterials,acGeo,teachersDesk} from './eduFixtures.js';
import {hallCeiling} from './hallInteriors.js';
export const teachingNames={index:'第一教学楼',sj:'智华教学楼',sxy:'商学院'};
export const profiles={
 sj:{
  102:['white',0xd75619,0xecae12],105:['white',0xe95515,0xe6a800],106:['fan',0xe49f42,0xffd519],108:['fan',0xe3a347,0xffd017],
  112:['pod',0xdcb471,0xefba21],113:['pod',0x95b9d9,0xf0c425],201:['group',0xf29d0e,0xe3a00e],202:['green',0xe7a12c,0xf3b515],206:['fan',0xeec77a,0xf8ce1d],210:['group',0xf0be5c,0xe4ad25],211:['group',0xf7be26,0xf5c21c],
  301:['white',0xe35f17,0x56bccc],308:['white',0xe66019,0x58bcd0],309:['white',0xdf691e,0x58bfcd],
  401:['pod',0xf69525,0x2a78ac],403:['pod',0xec9915,0x1d81b4],406:['group',0xef9818,0x226ca3],408:['group',0xf5a00e,0x2475a6],409:['group',0xf5a621,0x196fa6],411:['group',0xf29916,0x2376ab],
  501:['pc',0xaf8058,0xf9c00c],508:['pc',0xb5835c,0xf8bd00],509:['pc',0x986e4c,0xf4cb0a]
 },
 sxy:{101:['fan',0xce9762,0xb9864b],103:['tier',0xb46c35,0xad7747],107:['oak',0xdedbd4,0xa87440],110:['oak',0xdedbd4,0xa77750],206:['oak',0xd4d5cf,0x986235],210:['pc',0xefebe2,0x845433],211:['study',0xdfdad3,0xa87e56]},
 index:firstModes
};
let last=null;
export function init(){
 if(D.classes)return;classroomMaterials();D.classes=[];
 D.classAt=function(x,y,z){
  if(last?.inside(x,y,z))return last;
  for(let room of D.classes)if(room.inside(x,y,z))return last=room;
  last=null
 };
 D.updates.push((dt,t,cam)=>{
  let p=cam.position;
  for(let room of D.classes){
   let d=(p.x-room.x)**2+(p.z-room.z)**2,h=Math.abs(room.y+1.62-p.y);
   let same=h<room.clear*.775,inRoom=same&&room.inside(p.x,p.y,p.z);
   room.furnishing.visible=inRoom||same&&d<(room.view+11)**2||d<(room.view+2)**2&&h<6.5;
   room.shell.visible=d<61**2&&h<14;
   room.door.visible=room.shell.visible;
   room.detail.visible=inRoom||same&&d<(room.view+3)**2;
   if(room.panel){
    let old=room.openAmount;
    room.openAmount=lerp(old,room.on?1:0,1-Math.exp(-dt*5.6));
    if(Math.abs(room.openAmount-old)>1e-5){
     room.panel.position.y=room.y+room.drop+room.panelHeight*.5*(1-room.openAmount);
     room.panel.scale.y=Math.max(.0001,room.openAmount)*room.panelHeight;room.panel.visible=room.openAmount>.007
    }
   }
  }
 })
}
function slide(){
 return paintTexture('科教投影',896,504,(c,w,h)=>{
  c.fillStyle='#f2f3ee';c.fillRect(0,0,w,h);
  c.fillStyle='#124445';c.fillRect(0,0,12,h);
  c.font='600 18px '+CN;c.fillText('SUSTech    /    UNIVERSITY PHYSICS',52,56);
  c.fillStyle='#bd5c26';c.fillRect(51,90,36,5);
  c.font='600 44px '+CN;c.fillStyle='#133936';c.fillText('斜抛运动',49,155);
  c.font='26px Georgia,serif';c.fillText('x = v₀t cos θ',51,223);c.fillText('y = v₀t sin θ − ½gt²',51,273);
  c.font='500 19px '+CN;c.fillText('初速相同，哪个方向抛得最远？',52,407);
  c.fillStyle='#637b73';c.font='16px Georgia';c.fillText('PROJECTILE  MOTION   ·   01',51,466);
  c.strokeStyle='#c0d3cc';c.lineWidth=1.2;for(let i=0;i<8;i++){
   c.beginPath();c.moveTo(461,382-i*40);c.lineTo(839,382-i*40);c.stroke()
  }
  for(let [i,angle]of [30,45,60].entries()){
   let a=angle*PI/180;c.strokeStyle=['#db7428','#238c84','#5772a6'][i];c.fillStyle=c.strokeStyle;
   c.beginPath();c.lineWidth=3.8;
   for(let j=0;j<=160;j++){
    let t=2*Math.sin(a)*j/160,x=461+365*t*Math.cos(a),y=382-365*(t*Math.sin(a)-t*t*.5);
    j?c.lineTo(x,y):c.moveTo(x,y)
   }c.stroke();
   c.font='600 19px '+CN;c.fillText(angle+'°',452+160*Math.sin(2*a),370-182*Math.sin(a)**2)
  }
  c.fillStyle='#406260';c.fillRect(460,68,2,315);c.fillRect(460,382,382,2)
 })
}
function partitions(room,B,solid){
 const {h,y,back,mode,theme,k,code,doorColor,ref}=room;
 const {l,w,d,a}=room.access,half=.5*w,first=room.school==='index',sliced=first&&ref>=120;
 function wall(x1,x2,start,end,depth=0,mat='white',c=0xe9e9e4,thickness=.151,hit=true){
   let wood=sliced&&depth===0&&mat==='white';
   B.box(wood?'veneer':mat,...l((x1+x2)/2,depth,(start+end)/2),x2-x1,end-start,thickness,a,wood?theme:c,hit&&solid,false)
 }
 const dx=half-.984,wide=room.double||w>11.35||first&&([220,221,320,420].includes(ref)||mode==='debate'),leaf=1.041;
 // Leave the near jamb clear of the top of the external staircase.
 const stairEntry=first&&['301','401','501'].includes(String(code));
 const openings=[];let positions=wide?[-dx-(stairEntry?.183:0),dx]:[room.entry?dx:-dx];let prev=-half;
 for(let i=0;i<positions.length;i++){
  let door=positions[i],side=door<0?1:-1;
  const pairFirst=first&&([107,108,110,111,201].includes(ref)||ref===204&&i===1);
  const extra=room.school==='sj'&&room.mode==='fan'?.572:pairFirst?.512:0;
  const low=door-leaf/2-(side<0?extra:0),high=door+leaf/2+(side>0?extra:0);openings.push([low,high,side]);
  if(first&&wide&&i===1&&hasTransom(room)){
   const width=Math.min(low-prev-.276,4.29),s=width*.5;
   wall(prev,-s,0,h);wall(s,low,0,h);wall(-s,s,0,2.267);wall(-s,s,2.905,h);
   room.windowSpan=s;
  }else wall(prev,low,0,h);
  wall(low,high,2.4,h);
  if(room.school==='sj'){
   if(low-prev>.14)wall(prev,low,.002,.096,0,'satin',0x858583,.17,false);
   if(i===positions.length-1&&half-high>.15)wall(high,half,.002,.096,0,'satin',0x858583,.17,false);
   B.box('aluminium',...l((low+high)*.5,-.012,.014),high-low,.005,.191,a,0xb8bab9,false,false);
  }
  prev=high;
  for(let u of [low,high])wall(u-.04,u+.04,0,2.411,0,'tint',0x45484c,.209,false);
  wall(low,high,2.355,2.425,0,'tint',0x414649,.208,false);
  doorleaf(room,door,side,leaf,false,extra>0);
  if(extra)doorleaf(room,door+side*(leaf+extra)*.5,-side,extra,true,true);
  let sx=door+side*(.927+extra);
  B.box('tint',...l(sx,-.099,1.562),.547,.281,.034,a,0x354047,false,false);
  B.label(sign(String(code),room.type,{ratio:2,color:'#ffffff',weight:660,pixels:256,illuminated:true}),...l(sx,-.119,1.562),.52,.257,a+PI);
  B.box('tint',...l(sx,-.119,1.422),.547,.021,.02,a,theme,false,false);
  B.box('satin',...l(sx,.094,1.126),.146,.084,.035,a,0xd8d6d2,false,false);
  B.box('satin',...l(sx,.121,1.122),.043,.067,.024,a,0xf4f1e7,false,false);
  if(!wide||i===Number(!!room.entry))room.enter=door
 }
 wall(prev,half,0,h);
 if(room.school==='sj'&&room.access.w>6.64)passage(room,B,openings);
 if(first)accessDetails(room,B);
 for(let sign of [-1,1]){
   let X=sign*(half-.036);
   if(sign===-1&&room.leftOpen||sign===1&&room.rightOpen)continue;
   B.box('white',...l(X,d/2,h/2),.071,h,d-.043,a,0xe9e8e6,solid,false);
   B.box('tint',...l(sign*(half-.079),d/2,.056),.021,.112,d-.14,a,0x686767,false,false);
   if(!sliced)B.box('tint',...l(sign*(half-.081),d/2,h-.397),.02,.226,d-.126,a,theme,false,false);
 }
 if(back==='inside')wall(-half,half,0,h,d,'white',0xdfdfdf,.156);
 if(!room106(room)&&(back==='window'||back==='glazed'||back==='inside')){
   let n=Math.max(2,Math.round(w/1.88));
   for(let j=0;j<n;j++){
    let W=(w-.182)/n,x=-half+.091+W*(j+.5),len=(h-.49)*(.24+.66*room.rand());
    if(back!=='inside'){
     B.box('tint',...l(x,d-.205,h-.219),W-.018,.071,.115,a,0xabb0b3,false,false);
     let drop=room.interior==='maple'?(h-.456)*(.522+.068*len/h):back==='glazed'?len*.46:len;
     B.box('tint',...l(x,d-.199,h-.254-drop*.5),W-.044,drop,.015,a,0xd6d6d1,false,false);
     B.box('tint',...l(x,d-.193,h-.256-drop),W-.033,.025,.026,a,0x767778,false,false);
     B.box('tint',...l(x-W/2+.012,d-.09,h/2),.052,h,.053,a,0x393b3b,false,false)
    }else B.box('tint',...l(x,d-.091,h*.522),W-.027,h*.876,.031,a,0xe8e6df,false,false);
   }
 }
}
export function orientRoom(room,B,solid=true){
 partitions(room,B,solid);
 const {l,w,d,h,y,a,back,half,mode,theme,k,code,ref}=room;
 const first=room.school==='index',sliced=first&&ref>=120;
 function wall(x1,x2,start,end,depth,mat,c,thickness,hit=false){
  B.box(mat,...l((x1+x2)/2,depth,(start+end)/2),x2-x1,end-start,thickness,a,c,hit&&solid,false)
 }
 if(!room.noFloor){
  let floor=new Soup(),r=room.corners(0,0,w,d);
  floor.slab([r],y+.012,room.floorColor||0x83818a,2.24);
  B.group.add(floor.toMesh(room.floorMat||'eduCarpet',false,true))
 }
 B.box('tint',...l(0,d/2,h-.079),w-.07,.132,d-.028,a,0xeae7e4,false,false);
 if(!hallCeiling(room,B)){
 const m=Math.max(2,Math.round(w/2.6)),n=Math.max(2,Math.round(d/2.81));
 for(let i=0;i<m;i++){
  let x=w*((i+.5)/m-.5);
  if(!sliced&&i%2===1&&i<m-1)B.box('tint',...l(x-.49,d*.5,h-.177),.067,.037,d*.79,a,0x666968,false,false);
  if(sliced&&ref!==303&&ref!==302){
    for(let x1 of [x-w/m*.236,x+w/m*.236])B.box('luminaire',...l(x1,d*.5,h-.158),.048,.014,d-.633,a,0xfff5e4,false,false);
    continue
  }
  for(let j=0;j<n;j++){
   let v=(j+.5)*d/n;
   B.box('tint',...l(x,v,h-.157),.294,.04,1.268,a,0xc2c5c4,false,false);
   B.box('luminaire',...l(x,v,h-.179),.264,.018,1.218,a,0xffffff,false,false)
  }
 }
 for(let i=0;i<Math.max(1,Math.round(w/5.71));i++){
  let x=w*((i+.5)/Math.max(1,Math.round(w/5.71))-.5);
  for(let v of [.287,.742])B.put(acGeo(),'equipment',...l(x,d*v,h-.161),1,1,1,a,0xffffff,false)
 }
 }
 if(first)return firstTrim(room,B);
 if(room106(room)){
  // Return the cladding into the jamb of the smaller leaf. It used to
  // span across the sidelight and the operable leaf beside it.
  const edge=half-.984-1.041*.5-.572-.043,clear=half-2.743;
  wall(-clear,clear,.028,h-.15,.091,'veneer',0xf2cc9a,.031);
  for(let s of [-1,1]){
   const parts=(x1,x2,y0)=>wall(s<0?-x2:x1,s<0?-x1:x2,y0,h-.15,.092,'tint',0xf8ab48,.032);
   parts(clear,edge,.029);parts(edge,half-.086,2.414);parts(half-.412,half-.086,.029)
  }
  return
 }
 const shelf=room.mode==='pc'?0x9f6c47:room.interior==='maple'?0xe6bd88:theme;
 wall(-half+.057,half-.057,h-.719,h-.19,.094,room.interior==='walnut'||room.interior==='maple'?'veneer':'tint',shelf,.042,false);
 if(room.interior==='maple'||room.interior==='walnut'){
  const clear=half-1.59;
  wall(-clear,clear,.051,h-.724,.091,'veneer',room.interior==='walnut'?0xe6b489:0xf3d39f,.031,false);
  for(let s of [-1,1])wall(s*(half-.878)-.765,s*(half-.878)+.765,2.44,h-.198,.09,'tint',room.interior==='walnut'?0xc7956e:0xeaa947,.037,false);
 }
 wall(-half+.057,half-.057,h-.727,h-.706,.114,'tint',0xbabcbd,.026,false);
 if(room.interior!=='maple')B.label(sign('SUSTech   南方科技大学','',{ratio:8.14,color:'#353a3e',pixels:768,weight:640}),...l(0,.127,h-.465),Math.min(2.65,w*.372),.32,a);
}
export function lectern(room,b,detail){
 const {l,w,d,h,half,a,y,name,theme,mode,code,school}=room;
 let digital=['pc','group','pod','study'].includes(mode);
 const maple=room.interior==='maple';
 const whole=maple?Math.min(w-4.25,11.138):Math.max(1.27,Math.min(w-3.268,room.interior==='maple'||room.interior==='porcelain'?w*.641:room.interior==='walnut'?w*.68:mode==='fan'?8.86:6.718));
 const by=maple?2.306:room.interior&&['walnut','maple','porcelain'].includes(room.interior)?1.957:1.672,H=Math.min(by>1.8?2.29:1.7,h-1.43);
 let mat=room.interior==='seminar'?'whitePaper':['pod','study','group','studio','debate','media','lab'].includes(mode)?'whitePaper':digital?'smokedTV':'chalkboard';
 let chalk=mat==='chalkboard';
 let n=mode==='fan'||room.interior==='walnut'||school==='index'&&whole>5.032?3:1;
 if(!maple)for(let j=0;j<n;j++){
  let x=(j-(n-1)/2)*whole/n,W=whole/n-.021;
  b.box('alloy',...l(x,.154,by),W,H,.102,a,0xeeeeec,false,false);
  b.box(mat,...l(x,.223,by),W-.066,H-.09,.046,a,0xffffff,false,false);
  if(chalk){
   b.box('aluminium',...l(x,.253,by),W-.064,.034,.043,a,0xffffff,false,false);
   b.box('steel',...l(x,.292,by-H/2+.032),W+.007,.043,.168,a,0xe6ebe6,false,false);
   for(let i=-2;i<=2;i++)detail.box('white',...l(x+i*.156,.321,by-H/2+.068),.084,.02,.018,[0,a+i*.61,.02],i===0?0xffe94b:0xffffff,false,false);
   detail.box('timber',...l(x-W*.31,.321,by-H/2+.074),.112,.041,.072,a,0x9a9974,false,false)
  }
  if(school==='index'&&chalk&&room.ref>=121&&j!==Math.floor(n/2))b.box('whitePaper',...l(x,.27,by+.397),W-.077,.713,.029,a,0xf6f6f6,false,false);
  if(j!==1&&(mode==='fan'||room.interior==='walnut')){
   let sheety=room.interior==='walnut'||room.interior==='porcelain';
   if(sheety){
    b.box('whitePaper',...l(x,.282,by+.65),W-.072,H*.834,.043,a,0xf6f7f8,false,false);
    for(let dir of [-1,1])b.box('enamel',...l(x+dir*(W*.5-.031),.306,by+.459),.091,H+.291,.109,a,0xc6cfcf,false,false)
   }else b.box('satin',...l(x,.282,by+.167),W-.074,1.184,.043,a,room.interior==='maple'?0x687bbe:0xdfe3e0,false,false);
   b.box('alloy',...l(x,.299,sheety?by+1.594:by+.769),W-.023,.097,.086,a,0xf3f3ec,false,false)
  }
 }
 if(mode==='group'||mode==='pod'){
  let wtv=Math.min(1.68,d*.232);
  for(let sign of [-1,1])for(let i=0;i<3;i++){
   b.box('eduFrame',...l(sign*(half-.127),(.21+.299*i)*d,1.717),.082,wtv*.56+.04,wtv+.036,a,0xffffff,false,false);
   b.box('smokedTV',...l(sign*(half-.183),(.21+.299*i)*d,1.71),.041,wtv*.56,wtv,a,0xffffff,false,false)
  }
 }
 const lectX=room.side?-room.side*Math.min(1.609,w*.132):mode==='fan'||mode==='tier'?0:(mode==='white'||mode==='pc'?-w*.072:Math.min(1.41,w*.143)),z=mode==='fan'?1.121:1.057;
 room.lectern={u:lectX,v:z};
 if(maple)platform(room,b,detail,whole,by,H,z);
 else{
 b.put(teachersDesk(),'equipment',...l(lectX,z,.012),1,1,1,a,0xffffff,false);
 b.label(sign('SUSTech','',{ratio:5,color:'#e6e8e6',pixels:256}),...l(lectX,z+.336,.813),.714,.14,a);
 addBox(...l(lectX,z,.541),1.451,1.039,.68,a);
 }
 let proj=clamp(Math.min(w*.439,h*1.122),1.99,4.3),ph=proj*9/16;
 let height=h-.72-ph*.5;
 let material=standard('投影幕布',0xf8f8f1,.91,.015,{map:slide(),emissiveMap:slide(),emissive:0xffffff,emissiveIntensity:.49});
 room.on=false;room.openAmount=0;room.panelHeight=ph;room.drop=height;
 let panel=block(material,...l(0,.389,h-.721),proj,.01,.032,a,false);panel.visible=false;
 room.panel=panel;b.group.add(panel);
 b.box('tint',...l(0,.365,h-.702),proj+.173,.089,.135,a,0xffffff,false,false);
 let projZ=Math.min(d*.532,4.91),projX=maple?3.793:0;
 if(room106(room))optics106(room,b,detail,material);
 else{
 b.box('alloy',...l(projX,projZ,h-.344),.054,.413,.056,a,0xffffff,false,false);
 b.box('tint',...l(projX,projZ,h-.598),.47,.154,.317,a,0xf0efed,false,false);
 b.disk('ink',...l(projX+.12,projZ-.162,h-.572),.043,.057,[PI/2,a,0],0xffffff,8,false);
 }
 D.sensors.push({pos:l(lectX,z,1.146),label:()=>room.on?'收起投影幕':'开启投影',reach:2.41,action:()=>{
  if(room.tutorial)room.tutorial.auto=false;
  room.on=!room.on;D.sound?.projector?.(room.on);return room.on?'投影已开启 · 斜抛运动':'投影已关闭'
 }});
 let wall=room.wall=new T.Group();b.group.add(wall);
 let boardArea=Math.max(1.04,n===3?whole*.303:whole-.223);
 room.board={x:0,z:room106(room)?.261:maple?.323:.283,y:by,width:boardArea,height:H-.126,chalk};
 D.sensors.push({pos:l(-boardArea*.29,.335,1.763),reach:2.47,label:chalk?'在黑板上写字':'使用白板',when:()=>!room.on&&mode!=='pc',action:()=>D.ui?.writeBoard(room)});
 if(mode==='pc'){
  D.sensors.push({pos:l(-half+.772,1.175,1.05),reach:2.075,label:()=>room.monitor?.visible?'关闭电脑':'开启电脑',action:()=>{
    if(room.monitor)room.monitor.visible=!room.monitor.visible;return room.monitor?.visible?'工作站已唤醒':'电脑已休眠'
  }})
 }
}

