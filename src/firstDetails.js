import {T,D,PI,rng,clamp,addBox} from './base.js';
import {CN,sign,paintTexture} from './geom.js';
const profile={};
for(let [codes,mode,swatch,door] of [
 [[107,108],'flat',0xe7ba61,0xeeba17],[[110],'tier',0xe48023,0xf2ca23],[[111],'fan',0xccbea4,0xf7ca1b],
 [[120],'round'],[[125],'video'],[[302],'lab',0xf0d8a1],[[307,308,407,408,508,511],'debate'],
 [[312],'studio',0xd4d4d4],[[320],'media'],[[121,123,124,201,204,220,221,224,301,303,304,306,321,323,324,327,420,501,523,524,527],'oak']
])for(let c of codes)profile[c]=[mode,swatch||[0xdec09f,0xe3c9ad,0xd7b99b,0xe6c9a5][c%4],door||0xabaaa6];
export const firstModes=profile;
export const hasTransom=r=>r.h>3.1&&r.access.w>5.91&&[107,108,301,303,304,306,307,308,407,408,501,508,511].includes(r.ref);
function firstClock(climate){
 if(D.mats.roomHours)return D.mats.roomHours;
 let last=-1;
 const tex=paintTexture('教室电子钟',512,140,()=>{});
 const c=tex.image.getContext('2d');
 const refresh=()=>{
  let v=Math.floor(climate.hour*60+.000001);if(v===last)return;last=v;
  c.fillStyle='#101729';c.fillRect(0,0,512,140);
  c.fillStyle='#282e40';c.fillRect(3,3,506,134);
  c.fillStyle='#0b1020';c.fillRect(6,6,500,128);
  const digits=[63,6,91,79,102,109,125,7,127,111];
  c.fillStyle='#bbcaff';c.shadowColor='#5e72ff';c.shadowBlur=8;
  let i=0;
  for(let n of [Math.floor(v/600),Math.floor(v/60)%10,Math.floor(v%60/10),v%10]){
   c.save();c.translate(98+73*i+(i>1?26:0),70);c.transform(1,0,-.074,1,0,0);
   [[0,-51,50,8],[25,-26,8,43],[25,26,8,43],[0,51,50,8],[-25,26,8,43],[-25,-26,8,43],[0,0,49,8]].forEach(([x,y,w,h],j)=>{
    if(digits[n]&(1<<j))c.fillRect(x-w*.5,y-h*.5,w,h)
   });
   c.restore();i++
  }
  for(let y of [47,88])c.fillRect(216,y,9,9);
  c.shadowBlur=0;c.fillStyle='#818aa5';c.font='12px '+CN;c.fillText('SUSTech',436,117);
  tex.needsUpdate=true
 };
 D.updates.push(refresh);refresh();
 const m=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide});
 m.name='门内电子钟';return D.mats.roomHours=m
}
function noticeLeaf(){
 if(D.mats.lectureBill)return D.mats.lectureBill;
 const tex=paintTexture('教室贴告',288,406,(c,w,h)=>{
  c.fillStyle='#fcfaf4';c.fillRect(0,0,w,h);
  c.fillStyle='#de702a';c.fillRect(0,0,w,68);
  c.fillStyle='#fff';c.font='bold 30px '+CN;c.fillText('教室使用提示',18,47);
  c.fillStyle='#293e40';c.font='17px '+CN;
  ['请保持桌面整洁','轻推门扇，保持安静','课后带走随身物品','请将桌椅归位','离开时检查灯光与门窗'].forEach((s,i)=>c.fillText('0'+(i+1)+'   '+s,19,116+48*i));
  c.fillStyle='#15584b';c.fillRect(20,352,250,2);c.font='18px '+CN;c.fillText('南方科技大学',148,383)
 });
 const m=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.74});m.name='教室使用提示';
 return D.mats.lectureBill=m
}
export function accessDetails(room,B){
 const {mode}=room,{l,w,d,a}=room.access;
 if(w<5.624||room.ref<120&&!room.windowSpan)return;
 function plate(x1,x2,start,end,depth,mat,c,thickness){
    B.box(mat,...l((x1+x2)*.5,depth,(start+end)*.5),x2-x1,end-start,thickness,a,c,false,false)
 }
 let s=room.windowSpan||Math.max(.676,Math.min(w-4.041,4.299)*.5),span=2*s;
 if(room.windowSpan){
   for(let u of [-s,s])plate(u-.022,u+.022,2.266,2.906,0,'ink',0xc4c8c4,.169);
   for(let y of [2.284,2.882])plate(-s,s,y-.025,y+.025,0,'ink',0x9f9c93,.169);
   for(let i of [-.298,-.103,.103,.298])plate(span*i-.019,span*i+.019,2.302,2.863,0,'ink',0xbfc8c9,.107);
   B.label(D.mats.glass2,...l(0,.006,2.59),span-.04,.564,a);
   B.label(D.mats.glass2,...l(0,-.006,2.59),span-.04,.564,a+PI);
   addBox(...l(0,0,2.59),span,.61,.022,a,{group:'走廊高窗'});
 }
 if([220,221,320].includes(room.ref)){
   plate(-s,s,.947,2.114,.093,'satin',0xd0d1cc,.058);
   plate(-s+.032,s-.032,.982,2.083,.131,'white',0xcbd7d7,.021);
   plate(-s+.036,s-.036,.936,.974,.171,'satin',0xb2b5b4,.113);
   for(let i of [-1,1])B.box('ink',...l(i*s*.73,.16,1.24),.047,.145,.03,[0,a,i*.652],0xbfc3c6,false,false)
 }
 if(room.k?.firstClimate){
   const y=room.windowSpan?Math.min(room.h-.196,3.101):2.658;
   const x=room.ref===201?s+.13:0;
   B.box('darkMetal',...l(x,.123,y),.601,.178,.085,a,0x212329,false,false);
   B.label(firstClock(room.k.firstClimate),...l(x,.167,y),.557,.15,a);
   let px=-w*.5+([201,204].includes(room.ref)?2.274:1.915);
   if(![220,221,320].includes(room.ref)&&room.mode!=='debate'){
    B.label(noticeLeaf(),...l(px,.079,1.566),.26,.366,a);
    B.box('satin',...l(px,.113,1.816),.166,.033,.063,a,0xe9e8e3,false,false)
   }
 }
 if(mode==='debate'||mode==='round'){
   plate(-s,s,.935,1.997,.107,'tint',0x5b686d,.028);
   let nu=Math.max(3,Math.round(span/.386));
   for(let j=0;j<nu;j++){
     let u=-s+span/nu*(j+.49),v=.267+.10*room.rand();
     B.box('tint',...l(u,.139,1.441+(room.rand()-.5)*.394),.161,v,.012,[0,a,.08*room.rand()],j%9===0?0xc86930:0xd1cebe,false,false)
   }
 }
}
export function firstTrim(room,B){
 const {l,w,d,h,y,a,back,half,mode,theme,k,code,ref}=room;
 if([107,108,110,111,302,303].includes(ref)){
   for(let j=0;j<d-.04;j+=.511)B.box('tint',...l(0,j,h-.178),w-.108,.03,.02,a,0xa1a19d,false,false);
   for(let j=-half+.041;j<half;j+=.582)B.box('tint',...l(j,d*.5,h-.183),.021,.036,d-.13,a,0x9c9b94,false,false)
 }
 if(ref===125){
   // Built-in chroma-key backdrop and the lighting bar at the back of 125.
   B.box('tint',...l(0,d-.387,(h-.292)*.5),w-.92,h-.422,.049,a,0x64ce15,false,false);
   B.box('tint',...l(0,d-.744,.024),w-.926,.024,.793,a,0x65bc16,false,false);
   B.box('ink',...l(0,d-1.974,h-.327),w-.45,.084,.082,a,0xffffff,false,false);
   for(let j=-1;j<=1;j++){
     let x=w*.323*j;
     B.box('ink',...l(x,d-1.971,h-.426),.055,.625,.054,a,0xffffff,false,false);
     B.box('ink',...l(x,d-1.958,h-.779),.634,.244,.271,[-.467,a,0],0xffffff,false,false);
     B.box('lightUp',...l(x,d-1.811,h-.842),.524,.196,.047,[-.467,a,0],0xdad9d2,false,false);
     for(let a1 of [-.345,.345])B.box('ink',...l(x+a1,d-1.876,h-.821),.044,.324,.225,[-.467,a,0],0xffffff,false,false)
   }
 }
 if(ref===320||ref===302||ref===312){
    for(let x of [w*-.258,w*.25])B.box('smokedTV',...l(x,d-.471,1.682),Math.min(2.247,w*.404),1.221,.112,a,0xffffff,false,false)
 }
 if(mode==='debate')B.box('tint',...l(0,d-.154,1.599),2.078,1.131,.038,a,0xbad7d1,false,false);
 if(ref<120){
   B.label(sign('SUSTech','南方科技大学',{ratio:4.5,color:'#af8644',pixels:448}),...l(0,d-.168,1.924),1.848,.566,a+PI);
   for(let s of [-1,1])for(let v of [d*.331,d*.749]){
    B.box('smokedTV',...l((half-.146)*s,v,2.459),.116,.91,1.584,a,0xf2f2ed,false,false)
   }
 }else if(mode==='lab'){
   for(let s of [-1,1])for(let v of [d*.214,d*.53,d*.81])B.box('smokedTV',...l((half-.163)*s,v,1.681),.116,1.118,1.714,a,0xe7f2f8,false,false)
 }
 if(mode==='studio'){
  for(let s of [-1,1])for(let i=0;i<13;i++)B.box('tint',...l(half-.241-.061*(i%2),d*.531+s*(.497+i*.108),h*.508),.067,h-.15,.152,[0,a+(i%2?.106:-.106),0],0x364052,false,false)
 }
}
