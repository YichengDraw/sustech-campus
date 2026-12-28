import {registerBoard} from './practicals.js';
import {T,D,V,PI,TAU,col,lerp,clamp,smooth,standard,point,addSeat,addBox,lightDot,spawn,signal as U} from './base.js';
import {Batch,paintTexture,sign,CN} from './geom.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {local} from './streets.js';
import {polishedTable} from './lacquer.js';
import {solid} from './parts.js';

// Administration. Room 301 is the double-height, cantilevered meeting box
// on plan 3 and the void above it on plan 4. The fourth floor horseshoe
// is fitted to the cleared south bay; its booth number and furnishing are
// from the events, the precise bay assignment is inferred.
const cushion=new RoundedBoxGeometry(1,1,1,2,.173);
const tops=new RoundedBoxGeometry(1,1,1,2,.046);
function fabric(){
 const tex=paintTexture('boardroom-carpet',384,384,(c,W,H)=>{
  let n=12431;const r=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296;
  c.fillStyle='#bbbbb8';c.fillRect(0,0,W,H);
  for(let i=0;i<6400;i++){
   let x=r()*W,y=r()*H,w=1+r()*4,h=6+38*r();
   let q=124+r()*106|0;c.fillStyle='rgba('+q+','+(q+2)+','+(q+5)+',.41)';
   c.fillRect(x,y,w,h);if(y+h>H)c.fillRect(x,y-H,w,h)
  }
 });
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 return standard('boardroom-carpet',0xc7cbcd,.923,0,{map:tex,bumpMap:tex,bumpScale:.0016,side:T.DoubleSide,vertexColors:true})
}
function walnut(){
 if(D.mats['administration-walnut'])return D.mats['administration-walnut'];
 const m=standard('administration-walnut',0xffffff,.179,.048,{map:D.tex.wood});
 m.color.setRGB(9.38,20.31,26.16);
 m.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
#include <uv_vertex>
#ifdef USE_INSTANCING
 vec3 timberDims=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec2 timberPlane=abs(normal.y)>.55?timberDims.xz:(abs(normal.x)>.55?timberDims.zy:timberDims.xy);
 vMapUv=vec2((uv.x-.5)*clamp(timberPlane.x/2.22,.19,3.),(uv.y-.5)*timberPlane.y/3.22)+vec2(fract(.041*instanceMatrix[3].x),fract(instanceMatrix[3].z*.587));
#endif`);
 };
 m.customProgramCacheKey=()=> 'walnut-polish-2';
 return m
}
function highBack(b,t,P,lo,a,label,c=0x282a2c){
 const l=local(a,...P,lo);
 const box=(u,v,h,w,H,d,r=.0,m='board-leather',q=c)=>b.put(cushion,m,...l(u,v,h),w,H,d,[r,a,0],q,false);
 standard('board-leather',0xe0e4e9,.462,.086,{normalMap:D.tex.concreteN,normalScale:new T.Vector2(.048,.048)});
 box(0,-.009,.411,.518,.139,.482,-.054);
 box(0,.239,.784,.51,.704,.087,.127);
 for(let j=0;j<7;j++)box(0,.162+j*.011,.541+j*.084,.47,.092,.064,.121,'board-leather',j%2?c:0x303133);
 box(0,.255,1.087,.476,.173,.128,.124);
 for(let s of [-1,1]){
  box(.263*s,.01,.682,.065,.057,.37,.048);
  t.rod('aluminium',l(.211*s,.134,.396),l(.267*s,.178,.662),.023,0xe1e0d9,6,1,false);
  t.rod('aluminium',l(.211*s,-.092,.394),l(.266*s,-.137,.655),.018,0xe1e0d9,6,1,false)
 }
 t.disk('darkMetal',...l(0,0,.26),.036,.272,a,0xffffff,8,false);
 t.disk('steel',...l(0,0,.171),.046,.183,a,0xc8c6bd,9,false);
 for(let j=0;j<5;j++){
  const u=.26*Math.cos(j*TAU/5),v=.26*Math.sin(j*TAU/5);
  t.rod('steel',l(0,0,.139),l(u,v,.078),.021,0xe1e0d9,5,1,false);
  t.oval('dark',...l(u,v,.045),.03,.046,.035,a,0xffffff,6,false)
 }
 t.contact(P[0],lo+.018,P[1],.78,.793,a);
 addBox(...l(0,.004,.281),.493,.455,.407,a);
 addBox(...l(0,.243,.79),.487,.66,.091,a);
 addSeat(...l(0,-.031,.479),-a,label)
}
const mug=()=>solid('白瓷茶杯',b=>{
 b.disk('white',0,0,0,.0415,.092,0,0xfbf9f0,30,false,.977);
 b.disk('white',0,.0468,0,.046,.0075,0,0xf3f1ef,30,false,.87);
 b.oval('white',0,.051,0,.035,.004,.035,0,0xebeae6,18,false);
 b.oval('white',0,.0578,0,.008,.006,.008,0,0xf9f7f0,12,false);
 b.disk('white',0,-.044,0,.035,.009,0,0xf5efea,24,false);
 for(let i=0;i<10;i++){
  const v=s=>[.038+.023*Math.sin(PI*s/10),.002+.031*Math.cos(PI*s/10),0];
  b.rod('white',v(i),v(i+1),.0042,0xfbfaf3,6,1,false)
 }
});
function waterBottle(b,l){
 b.disk('bottlePet',...l(-.326,-.269,.093),.029,.158,0,0x9bcecb,12,false);
 b.disk('bottlePet',...l(-.326,-.269,.181),.029,.022,0,0xc5ddde,12,false,.46);
 for(let j of [.047,.119,.137,.149])b.disk('bottlePet',...l(-.326,-.269,j),.0305,.007,0,0xd5e3df,12,false);
 b.disk('white',...l(-.326,-.269,.088),.03,.053,0,0x28548a,12,false);
 b.disk('white',...l(-.326,-.269,.09),.0305,.021,0,0xdee9df,12,false);
 b.disk('white',...l(-.326,-.269,.201),.016,.019,0,0x2b968c,12,false)
}
function stationery(t,l,a,j){
 t.box('white',...l(.015,.037,.005),.214,.009,.297,a+.01*(j%5-2),0xf9faf6,false,false);
 if(j%3){
  t.box('tint',...l(.015,-.081,.0108),.146,.001,.0042,a,0x595857,false,false);
  for(let i=0;i<5;i++){
   const w=(i===4&&j%2?.102:.163);
   t.box('tint',...l(-.07+w*.5,-.051+i*.013,.0106),w,.0009,.0013,a,0x797672,false,false)
  }
 }
 const u=.17+.013*(j%4),v=.159;
 t.rod('darkMetal',l(u,v,.006),l(u-.019,v-.15,.006),.0047,0xffffff,6,1,false);
 t.rod('aluminium',l(u-.017,v-.13,.006),l(u-.019,v-.149,.006),.0051,0xffffff,6,.15,false)
}
function workstation(k,group,at,h,a,j,room){
 const l=local(a,...at,h),t=k.trim;
 const pp=l(.273,-.092,.049);
 if(j%3===1){
  const cup=mug();group.add(cup);cup.position.set(...pp);cup.rotation.y=a-.14;
  D.toys.push({mesh:cup,pos:pp,cylinder:[.105,.0415],mass:.221,bounce:.094,friction:.462,yaw:a-.14,label:'拿起瓷杯',name:'瓷杯'})
 }else{
  t.disk('chalk',...pp,.039,.087,a,0xffffff,16,false);
  t.disk('white',...l(.273,-.092,.096),.044,.006,a,0xffffff,16,false);
  t.oval('white',...l(.273,-.092,.102),.008,.005,.008,a,0xffffff,8,false)
 }
 if(j%3===2||room===401&&j%2)waterBottle(t,l);
 stationery(t,l,a,j);
 const shell=(x,z,h)=>l(x,z,h);
 if(room===301){
  t.put(tops,'tint',...l(-.232,-.156,.014),.078,.026,.12,a,0x303335,false);
  const p0=l(-.232,-.179,.018),p1=l(-.232,-.144,.191),p2=l(-.21,-.039,.238);
  t.rod('ink',p0,p1,.0056,0xf1eeea,6,1,false);t.rod('ink',p1,p2,.0053,0xffffff,6,1,false);
  t.rod('dark',p2,l(-.206,-.009,.247),.011,0x444444,7,1,false)
 }else if(j%2===0){
  t.box('tint',...l(0,-.251,.048),.206,.094,.024,[.16,a,0],0xd3e3eb,false,false)
 }
}

// Printed diagram on the projection is generated from the same mapped
// footprints used by the browser. No event or names are fabricated.
function presentation(k,id,l,a,w,hh,v,y,initial=true) {
 const map=paintTexture('行政楼投影 '+id,1280,720,(c,W,H)=>{
  c.fillStyle='#f7f2e8';c.fillRect(0,0,W,H);
  c.save(); c.beginPath(); c.rect(547,0,733,720);c.clip();c.translate(899,407);c.scale(.493,.493);
  c.fillStyle='#e8ead9';c.fillRect(-900,-900,1800,1800);
  const path=p=>{c.beginPath();for(const ring of p){for(let i=0;i<ring.length;i++){let [x,z]=ring[i];if(i)c.lineTo(x,z);else c.moveTo(x,z)}c.closePath()}};
  c.fillStyle='#87b7bb';for(let o of D.g.water){path(o.rings);c.fill('evenodd')}
  c.lineCap='round';for(let o of D.g.roads){let p=o.p||o.path;if(!Array.isArray(p)||!Array.isArray(p[0]))continue;c.beginPath();for(let [x,z] of p)c.lineTo(x,z);c.lineWidth=o.w||4;c.strokeStyle='#faf9f3';c.stroke()}
  for(let o of D.g.buildings){path(o.rings);c.fillStyle=o.name?.includes('行政楼')?'#f38543':o.zone==='campus'?'#436c64':'#c4cdbf';c.fill('evenodd')}
  c.restore();
  c.fillStyle='#18453f';c.fillRect(60,67,62,9);
  c.font='600 30px '+CN;c.fillText('南方科技大学',60,133);c.font='20px Arial';c.fillText('SOUTHERN UNIVERSITY OF SCIENCE',61,167);c.fillText('AND TECHNOLOGY',61,192);
  c.font='600 75px '+CN;c.fillText('校园导览',53,395);
  c.font='26px Arial';c.fillText('CAMPUS MAP',60,444);
  c.font='24px '+CN;c.fillText('行政楼   /   '+id,60,643);
 });
 const m=standard('行政楼屏幕'+id,0x060810,.57,.01,{emissiveMap:map,emissive:0xffffff,emissiveIntensity:initial?.866:0});
 m.userData.reactive=true;
 let on=initial;
 const key=l(w*.5+.19,v+.11,1.43);
 k.inside.box('dark',...l(0,v-.044,y),w+.165,hh+.145,.073,a,0xf7f7fa,false,false);
 k.trim.label(m.name,...l(0,v,y),w,hh,a);
 k.trim.box('chalk',...key,.094,.153,.041,a,0xffffff,false,false);
 k.trim.box('ink',...l(w*.5+.19,v+.135,1.435),.056,.077,.009,a,0xffffff,false,false);
 const action=()=>{on=!on;m.emissiveIntensity=on?.866:0;m.color.set(on?0x060810:id===101?0x161b21:0xefeee7);return (id===101?'屏幕':'投影')+(on?'已开启':'已关闭')};
 const label=()=> (on?'关闭':'打开')+(id===101?'会议屏':'会议室投影');
 D.sensors.push({pos:key,reach:2.24,action,label},{pos:l(0,v,y),reach:3.03,action,label})
}

function installBlinds(k,a,l,W,L,top,high,light){
 const list=[],sides=high?[-1,1]:[1];
 const start=high?.55:.382,end=L-.34,n=high?3:6,d=(end-start)/n;
 const weave=paintTexture('银灰织物',768,256,(ctx,w,h)=>{
  let seed=62371;
  for(let i=0;i<w;i++){
   seed=Math.imul(48271,seed)>>>0;let t=i/w;
   const v=Math.round(231+7*Math.sin(5.4*TAU*t)+1.83*Math.sin(14*TAU*t)+7*(seed/4294967296-.5));
   ctx.fillStyle='rgb('+v+','+v+','+Math.min(v+3,255)+')';ctx.fillRect(i,0,1,h)
  }
  ctx.fillStyle='rgba(36,30,28,.054)';
  for(let i=0;i<h;i+=2)ctx.fillRect(0,i,w,1)
 });
 const mat=standard('行政楼银灰织物',0xdddfea,.904,0,{map:weave,emissive:0xcad5ec,emissiveIntensity:.031,side:T.DoubleSide});
 const cloth=new T.BoxGeometry(1,1,1),rail=standard('行政楼卷轴',0xc8c4bd,.408,.36);
 const group=new T.Group();group.name='行政楼 · 电动遮光帘'; k.all.add(group);
 for(const s of sides)for(let j=0;j<n;j++){
  const length=d-(high?.268:.036),u=s*(W*.5-.347),v=start+(j+.5)*d,up=top-.24;
  k.inside.box('chalk',...l(u,v,up+.082),.31,high?.471:.163,d,a,0xe0e2e3,false,true);
  if(high)k.inside.box('administration-walnut',...l(u,v+d*.5,up*.5),.342,top+.215,.36,a,0x8e5b43,true,true);
  k.trim.box('luminaire',...l(u-s*.156,v,up-(high?.172:.026)),.023,.031,length-.026,a,0xffffff,false,false);
  const drape=new T.Mesh(cloth,mat),hem=new T.Mesh(cloth,rail);
  for(let obj of [drape,hem]){group.add(obj);obj.rotation.y=a;obj.receiveShadow=true;obj.castShadow=true}
  const anchor=l(u,v,up-(high?.16:.057));drape.position.set(...anchor);hem.position.set(...anchor);
  hem.scale.set(.038,.042,length+.012);drape.scale.set(.017,1,length);
  list.push({drape,hem,alt:anchor[1],max:anchor[1]-l(0,0,(high?.811:.247)+.037*Math.sin(j*2.78))[1]})
 }
 let state=1,go=1;
 function update(dt){
  if(go===state&&dt>0)return;
  state+=clamp(go-state,-dt*.348,dt*.348);
  light.level.y=(high?1.25:1.12)*(1.-.69*state);
  for(let {drape,hem,alt,max} of list){
   const d=.071+max*state;
   drape.scale.y=d;drape.position.y=alt-.5*d;hem.position.y=alt-d
  }
 }
 update(0); D.updates.push(update);
 for(const s of sides){
  const at=l(s*(W*.5-.49),L-.459,1.308);
  k.trim.box('white',...at,.061,.161,.117,a,0xf6f5ef,false,false);
  for(let u of [-1,1])k.trim.box('tint',...l(s*(W*.5-.457),L-.459,1.308+u*.037),.014,.047,.062,a,0x81817e,false,false);
  D.sensors.push({pos:at,reach:2.13,label:()=>go?'升起卷帘':'放下卷帘',action:()=>{go=1-go;return go?'正在放下卷帘':'正在升起卷帘'}})
 }
}

export function lobbyMeeting(k,f,xy,a,h){
 walnut();standard('bottlePet',0xffffff,.31,.173);
 const l=local(a-PI*.5,...xy(889.1,1012),k.ground+h);
 k.box('administration-walnut',xy(890.4,1012),.139,3.81,h,h+3.39,0x996544,a,true,k.inside);
 k.box('chalk',xy(886.46,1012),.418,3.88,h,h+.75,0xd3cbbb,a,true,k.inside);
 for(let j=0;j<6;j++)k.trim.box('warmWood',...l((j-2.5)*.623,.369,.422),.618,.558,.043,a-PI*.5,0xcdb28c,false,false);
 presentation(k,101,l,a-PI*.5,3.206,1.803,.164,2.022,false);
 let group=new T.Group();k.all.add(group);
 for(let j=0;j<6;j++)for(let i of [-1,1])workstation(k,group,xy(774+16.8*j,1012+11.8*i),k.ground+h+.755,a+(i<0?PI:0),2*j+(i+1)*.5,101);
 f.foliage(xy(888,966),h,1.198);f.foliage(xy(889,1058),h,1.344)
}

function clock(k,a,P,h){
 const tex=paintTexture('会议室挂钟',256,256,(c,w,H)=>{
  c.fillStyle='#f5f3eb';c.beginPath();c.arc(128,128,126,0,TAU);c.fill();c.translate(128,128);c.fillStyle='#303438';
  c.textAlign='center';c.textBaseline='middle';c.font='600 24px Arial';
  for(let i=0;i<60;i++){
   const t=TAU*i/60;
   if(i%5===0)c.fillText(String(i/5||12),91*Math.sin(t),-91*Math.cos(t));
   c.save();c.rotate(t);c.fillRect(-1.8,-119,3.6,i%5?6:12);c.restore()
  }
 });
 const dial=standard('会议钟面',0xffffff,.53,.06,{map:tex,transparent:true,alphaTest:.42});
 const l=local(a,...P,h);
 const group=new T.Group();group.position.set(...l(0,.09,0));group.rotation.y=a;k.all.add(group);
 k.trim.disk('ink',...l(0,0,0),.28,.136,[PI*.5,a,0],0xffffff,36,false);
 k.trim.label(dial.name,...l(0,.071,0),.512,.512,a);
 const bars=[.144,.216,.236].map((r,j)=>{
  const geo=new T.BoxGeometry(j===2?.005:.013,r,.003);geo.translate(0,r*.5,.003*j);
  const bar=new T.Mesh(geo,j===2?standard('秒针',0xb73922,.49,.2):D.mats.ink);group.add(bar);return bar
 });
 D.updates.push(()=>{
  let hour=Number(k.climate?.hour??14);
  if(!isFinite(hour))hour=14;
  for(let i=0;i<3;i++)bars[i].rotation.z=-TAU*hour*[1/12,1,60][i]
 })
}
export function boardroom(k,f,{id,a,h,origin,width:W,length:L,ceiling:ceiling}){
 const high=id===301,top=high?6.45:3.49,lo=k.ground+h+.014,P=(u,v)=>point(...origin,a,u,v),l=local(a,...origin,lo);
 const b=k.inside,t=k.trim;
 const box=(m,u,v,y,w,d,r,c=0xffffff,hit=false,cast=true)=>b.box(m,...l(u,v,y),w,r,d,a,c,hit,cast);
 const detail=(m,u,v,y,w,d,r,c)=>t.box(m,...l(u,v,y),w,r,d,a,c,false,false);
 const panel=(u,v,w,d,r,y,c,hit=true)=>box('administration-walnut',u,v,y,w,d,r,c,hit);
 walnut();fabric();standard('bottlePet',0xffffff,.31,.173);
 const group=new T.Group();k.all.add(group);
 k.floor([[P(-W/2,.062),P(W/2,.062),P(W/2,L-.026),P(-W/2,L-.026)]],h+.013,'boardroom-carpet',{solid:false,depth:0,finish:high?0xcabfb2:0xdad9d1,uv:1.27,insideOnly:true});
 const sw=high?3.08:3.58,sh=sw*.5625,sy=high?2.312:2.137;
 const frontage=high?.282:.226;
 // Veneer surrounds, joint reveals, radiators and equipment in the ends.
 box('whiteWall',0,.141,top*.5,W-.05,.171,top,0xeae5db,true);
 for(const s of [-1,1]){
  const edge=sw*.5+.146,wd=W*.5-edge-.071;
  panel(s*(edge+.5*wd),.21,wd,.191,top,top*.5,high?0x946045:0x633a2d);
  for(let j=1;j<4;j++)detail('ink',s*(edge+j*.25*wd),.307,top*.5,.009,.007,top,0x785646);
  const spX=s*(sw*.5+(high?.626:.402)),sy=high?4.12:2.974;
  box('dark',spX,.447,sy,.224,.292,.536,0xf7f7f5);
  detail('tint',spX,.6,sy,.186,.014,.463,0x262625);
  for(let y of [-.113,.082])t.disk('ink',...l(spX,.616,sy+y),y>0?.044:.077,.008,[PI/2,a,0],0x878787,16,false);
  detail('chalk',spX,.618,sy-.194,.035,.004,.008,0xe8e7df);
  if(high)box('whiteWall',s*(W/2-.123),L*.5,top-.67,.261,L,1.435,0xe0e1e6);
 }
 if(high){
  panel(0,.211,W-.09,.219,.196,.101,0x68432c);
  for(let i=0;i<4;i++) box('whiteWall',(i-1.5)*.832,.284,.717,.824,.214,1.054,0xe3dccd,true);
  f.foliage(P(-W*.5+.838,1.018),h,1.116);
  box('dark',W*.5-.794,.826,1,.774,.735,1.942,0xe0dfdb,true);
  for(let j=0;j<13;j++)detail('darkMetal',W*.5-.794,1.197,.27+j*.118,.65,.024,.098,j%3?0xa7a6a6:0x626366);
  detail('aluminium',W*.5-.794,1.216,1.826,.197,.022,.091,0xc4c7b8);
 }else{
  // Projector on the axis of the screen, cable duct, lens and housing.
  const at=L*.366;
  box('chalk',0,at,top-.271,.074,.078,.523,0xf3f4ea);
  box('colouredMetal',0,at,top-.523,.534,.402,.185,0xc9ccd2);
  detail('ink',0,at+.205,top-.523,.383,.019,.062,0x767878);
  t.disk('dark',...l(.106,at-.22,top-.516),.058,.114,[PI/2,a,0],0xffffff,16,false);
  t.disk('lightUp',...l(.106,at-.281,top-.516),.044,.024,[PI/2,a,0],0xffffff,16,false);
  clock(k,a+PI/2,P(-W/2+.181,4.79),lo+2.714)
 }
 presentation(k,id,l,a,sw,sh,high?.477:.375,sy);
 detail('darkMetal',0,.375,sy+sh/2+.193,sw+.282,.21,.166,0xc1c5cb);
 // Ceiling recesses and acoustic rafts, including reflected perimeter light.
 box('whiteWall',0,L*.5,top+.073,W,L,.146,0xe7e8e4,true);
 if(high){
  for(let s of [-1,1]){
   box('darkMetal',s*1.688,L*.5,top-.028,.226,L-2.404,.073,0xb6aa9e);
   box('darkMetal',0,L*.5+s*(L*.5-1.18),top-.028,3.604,.202,.073,0xb6aa9e);
   for(let j=0;j<7;j++) t.disk('luminaire',...l(1.688*s,1.325+j*(L-2.65)/6,top-.067),.07,.032,a,0xffffff,14,false);
   for(let j=-1;j<=1;j++)t.disk('luminaire',...l(j*1.01,L*.5+s*(L*.5-1.18),top-.067),.07,.032,a,0xffffff,14,false);
   if(s>0)for(let j=0;j<3;j++)box('whiteWall',0,2.704+j*(L-5.408)/2,top-.115,3.115,(L-2.781)/3,.197,0xe5e7e9)
  }
 }else{
  for(let i=0;i<8;i++){
   let v=1.561+i*(L-3.122)/7;
   for(let s of [-1,1]){
    t.disk('darkMetal',...l(s*3.09,v,top-.014),.097,.027,a,0xffffff,12,false);
    t.disk('luminaire',...l(s*3.09,v,top-.032),.072,.019,a,0xffffff,12,false)
   }
   if(i%2===0){
    detail('colouredMetal',0,v,top-.019,4.712,.326,.048,0xb8b9bb);
    detail('luminaire',0,v,top-.047,4.637,.253,.013,0xffffff);
    detail('whiteWall',1.953,v+.617,top-.019,.456,.456,.037,0xb6bdbe);
    for(let j=0;j<14;j++)detail('ink',1.953,v+.44+j*.026,top-.038,.371,.009,.009,0xd5d7d8)
   }
  }
 }
 const circuit=registerBoard({a,l,w:W,d:L,h:top,high},t,k);
 installBlinds(k,a,l,W,L,top,high,circuit);
 const depth=high?7.73:10.38,halfW=high?1.212:2.304,mid=L*.5+(high?.139:.054),near=mid-depth*.5,far=mid+depth*.5;
 const plank=(u,v,w,d,c)=>{
   b.put(tops,'administration-walnut',...l(u,v,.732),w,.066,d,a,c,true);
   detail('administration-walnut',u,v,.696,w-.034,d-.034,.044,0x57332b);
   addBox(...l(u,v,.71),w,.11,d,a)
 };
 const red=high?0x884a39:0x642f28;
 polishedTable(...l(0,mid,.765),Math.hypot(halfW,.5*depth));
 const total=high?9:11,run=high?depth:depth-1.61;
 for(let s of [-1,1]){
  const w=high?.768:.803;
  panel(s*(halfW-w+.076),mid,.094,run-.017,.679,.347,high?0x673f2d:0x6b3a30);
  const count=high?5:4;
  for(let j=0;j<count;j++){
   let v=mid+run*((j+.5)/count-.5),u=s*(halfW-w/2);
   plank(u,v,w,run/count-.004,j%3?red:high?0x925037:0x70332b);
   panel(u,v,.547,.048,.691,.354,red);
   t.contact(...l(u,v,.002),w+.071,run/count+.21,a);
   detail('steel',u,v-.287,.769,.212,.099,.008,0xa49d99);
   detail('darkMetal',u,v-.287,.774,.181,.074,.005,0x77716e)
  }
  for(let i=0;i<total;i++){
   let v=mid+run*((i+.5)/total-.5),ang=a+s*PI/2;
   highBack(b,t,P(s*(halfW+.361+.031*Math.sin(i*7.93)),v),lo,ang+.029*Math.sin(i*62.61),'行政楼 '+id+' · 会议椅');
   workstation(k,group,P(s*(halfW-.245),v),lo+.765,ang,i+(s>0?total:0),id)
  }
 }
 if(high){
  plank(0,mid,.881,depth-.006,0x8d513b);
  for(let v of [near+.014,far-.014])panel(0,v,halfW*2-.156,.048,.67,.349,red);
 }else{
  for(let s of [-1,1]){
   let v=mid+s*(depth*.5-.403),ang=a+(s<0?PI:0);
   plank(0,v,halfW*2,.803,red);
   panel(0,v-s*.318,halfW*2-.048,.092,.66,.352,red);
   for(let i=0;i<5;i++){
    let u=(i-2)*.903;
    if(i%2===0)panel(u,v,.042,.614,.691,.354,red);
    highBack(b,t,P(u,v+s*.811),lo,ang,'行政楼 401 · 会议椅');
    workstation(k,group,P(u,v+s*.166),lo+.765,ang,i+4+(s>0?3:0),id)
   }
   t.contact(...l(0,v,.001),2*halfW+.17,.997,a)
  }
  for(let z of [-1,0,1])f.foliage(P(0,mid+z*2.03),h,.779)
 }

 k.spot(id+'会议室',P(0,L-(high?.882:.613)),h+.014,P(0,.372),h+(high?.766:.861),{aliases:['行政楼'+id,'行政楼'+id+'会议室',String(id),'会议室'+id],desc:high?'挑高空间、木饰面、长会议桌与升降帘。可以试用投影，拿起桌上的瓷杯。':'围合式会议桌，中央放置绿植。根据公开会务照片布置，房间位置按平面图推定。'})
}

