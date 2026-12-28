// April 2022. The department names on the piers follow the visible plaques of that period.
import {junction} from './portico.js';
import {B,C,D,G,tiers} from './frame.js';
import {mid,den,entry,glassBay,strip,post,label,tex,cream,silver,white,ink,steel,stoneStairs,terrace} from './details.js';
import {settee,bowl,lowDesk} from './furniture.js';
export const stair2=[76.45,14.838,79.585,25.311];
export const frontZ=t=>t===B?18.9:10.795;
const bioGrid=[.991,7.426,14.286,20.734,27.299,34.316];
const taizhouGrid=[1.734,8.107,14.286,20.734,27.299,36.457];
const y=G,Y=tiers[1],h=Y-y-.638;
const blue=0x222949;
function plaque(J,f,title,en,color=blue){
 const key=title+en+color;
 const uv=J.materials.sticker(key,121,442,(a,W,H)=>{
   a.fillStyle='#f3f2ed';a.textBaseline='middle';a.textAlign='center';
   a.lineWidth=5;a.strokeStyle='#cacbbf';
   a.beginPath();a.moveTo(1,3);a.lineTo(78,3);a.quadraticCurveTo(118,3,118,44);a.lineTo(118,440);a.stroke();
   if(title==='医学院'&&color!==blue){
     a.save();a.translate(38,46);a.lineWidth=2.7;
     for(let q of [16.5,20]){a.beginPath();a.arc(0,0,q,0,Math.PI*2);a.stroke()}
     a.fillRect(-3,-11,6,22);a.fillRect(-11,-3,22,6);a.restore()
   }
   a.font='700 '+(title.length>4?38:46)+'px "Noto Sans CJK SC","PingFang SC",sans-serif';
   Array.from(title).forEach((s,j)=>a.fillText(s,40,(title.length>=5?46:75)+(j+.5)*(241/title.length),62));
   a.save();a.translate(95,225);a.rotate(Math.PI/2);
   a.font='bold 17px Arial';a.fillText(en,0,0,318);a.restore();
   a.fillRect(12,390,94,1.2);
   a.beginPath();a.moveTo(15,405);a.lineTo(26,405);a.lineTo(20.5,419);a.closePath();a.fill();
   a.font='600 13px Arial';a.fillText('SUSTech',68,412,75)
 });
 const business=title==='商学院';
 let w=business?.694:.749,x=f.L*.5,a=x-w*.5,b=x+w*.5,bot=y+(business?1.058:.781),top=y+3.23;
 f.box('trim',x,mid(bot,top-.209),.014,w,top-.209-bot,.078,color);
 f.box('trim',x-.128,top-.091,.014,w-.256,.238,.078,color);
 for(let j=0;j<9;j++){
   let l=j*.0284,d=.244*Math.sqrt(Math.max(0,1-(l/.256)**2));
   f.box('trim',b-.256+l+.0142,top-.222+d*.5,.014,.029,d,.078,color)
 }
 f.box('trim',x,bot+.007,.014,w,.033,.088,0xb3bec5);
 f.side('letters',a,b,bot,top,.059,0xcbccc9,uv);
}
function stairs(J){
 const [x,z,u,v]=stair2,c=mid(x,u),wd=u-x,bio=J.t===C;
 // Back-project the newel and the horizontal break behind the pier (178 and 182).
 // Both runs meet the original aperture in the gallery slab.
 const [start,a,b,n,m]=bio?[16.19,20.137,21.035,12,18]:[18.041,21.237,22.107,13,15];
 const level=y+(Y-y)*n/(n+m),slab=.427,tile=0xe1dfd9;
 const sections=[[start,a,y,level,n],[a,b,level,level,0],[b,v,level,Y,m]];
 const wallX=x+.03;
 for(const [l,r,lo,hi,count] of sections){
   const run=r-l,slope=hi-lo;
   if(count){
     stoneStairs(J,[c,l],[c,r],wd,lo,hi,count,{id:'stepStone',tile,riser:0xc0beba,trim:0x97958f,slab,side:0xeceae2});
     // A cut concrete stringer has a stepped top and a continuous sloping soffit.
     // Connect their profiles at every tread so the stair is opaque even at eye level.
     const dz=run/count,dy=slope/count,X=u+.019;
     for(let i=0;i<count;i++){
       const z0=l+i*dz,z1=z0+dz,k=lo+i*dy,top=k+dy-.013;
       J.face('pier',[X,k+dy-slab,z1],[X,k-slab,z0],[X,top,z0],[X,top,z1],J.tint(0xf7f6ef,1.322));
       J.box('trim',u-.024,top+.013,mid(z0,z1),.096,.045,dz+.002,0x4b4844);
       J.box('trim',u-.023,k+dy*.5,z0,.088,dy,.026,0x514f49)
     }
   }else{
     J.box('pier',c,level-slab*.5,mid(a,b),wd+.038,slab,b-a+.002,0xf4f2e9);
     J.box('stepStone',c,level+.005,mid(a,b),wd+.046,.033,b-a+.009,tile);
     J.collision(c,level-slab*.5+.048,mid(a,b),wd,slab,b-a)
   }
   for(const s of [-1,1]){
     const X=(s<0?x:u)-s*.083;
     // On the wall side there is a grab rail on brackets, with no free pickets.
     if(s<0){
       const handle=t=>[X+.044,lo+t*slope+.91,l+t*run];
       J.beam('rail',handle(0),handle(1),.023,0x575651,1,10);
       const n=Math.ceil(run/1.14);
       for(let j=0;j<n;j++){
         const [px,py,pz]=handle((j+.34)/n);
         J.beam('rail',[wallX,py-.071,pz],[px,py,pz],.013,0x565751);
         J.collision(X,py-.37,pz,.084,1.49,run/n+.054)
       }
       continue
     }
     const p=(t,h)=>[X,lo+slope*t+h,l+t*run];
     J.beam('rail',p(0,1.105),p(1,1.105),.018,0x363533,1,10);
     J.beam('rail',p(0,.184),p(1,.184),.011,0x41403d);
     const bars=Math.ceil(run/.138);
     for(let i=0;i<=bars;i++){
       if(i===bars&&r<v)continue;
       const d=i%8===0||i===bars?.028:.015;
       J.box('rail',...p(i/bars,.557),d,1.099,d,0x383837)
     }
     const pieces=Math.ceil(run/.693);
     for(let i=0;i<pieces;i++)J.collision(...p((i+.5)/pieces,.533),.071,1.365,run/pieces+.011)
   }
   // The wall behind the stairs follows the flight. Keep the view under it open.
   const X=wallX,T=Y+.054;
   const quad=[[X,hi-.128,r],[X,lo-.128,l],[X,T,l],[X,T,r]];
   J.face('plaster',...quad,0xacaca7);
   J.face('plaster',...quad.reverse(),0xaaa9a1)
 }
 for(const s of [-1,1]){
   const X=s<0?x:u;
   terrace(J,J.axis(X+s*.033,z,X+s*.033,v),Y);
   J.box('pier',X,y+2.206,v-.437,.274,4.441,.384,cream,0,true)
 }
 terrace(J,J.axis(x,z,u,z),Y);
 const end=bio?12.887:17.958,back=bio?18.977:20.998;
 J.box('plaster',wallX-.117,mid(y,Y),mid(back,end),.243,Y-y,back-end,0xa7a6a2,0,true);
 J.box('plaster',x-.107,y+5.553,mid(v,z),.179,1.33,v-z,0xc2c1b5);
 // Keep the applied numeral and signs in front of the masonry on the approach side.
 const f=J.axis(wallX+.013,back,wallX+.013,end);
 const number=back-(bio?14.84:19.73),center=bio?2.435:2.936;
 f.box('steel',number,center,.026,.159,.597,.045,0x211f1c);
 J.root.beam('rail',f.at(number-.18,center+.185,.027),f.at(number+.013,center+.251,.027),.073,0x232323,1,7);
 const panel=f.L-(bio?.301:.707),py=bio?2.907:3.357;
 f.box('trim',panel,py,.021,.548,.311,.042,0xe7e5d8);
 f.side('sign',panel-.251,panel+.251,py-.142,py+.142,.046,0xa19f95,tex(J,'↑   2F','','#393933','#e5e3d9',122,55));
 const mark=J.materials.sticker('no-smoking',68,78,(a,W,H)=>{
    a.fillStyle='#a4b4a8';a.fillRect(0,0,W,H);
    a.fillStyle='#414d45';a.fillRect(17,39,29,6);a.fillRect(48,39,3,6);
    a.strokeStyle='#49574f';a.lineWidth=2;
    a.beginPath();a.moveTo(50,35);a.bezierCurveTo(53,29,42,31,47,24);a.stroke();
    a.strokeStyle='#91352f';a.lineWidth=4;a.beginPath();a.arc(34,38,24,0,Math.PI*2);a.moveTo(17,21);a.lineTo(51,55);a.stroke();
    a.fillStyle='#31503d';a.font='bold 10px sans-serif';a.textAlign='center';a.fillText('禁止吸烟',34,74)
 });
 const x0=panel-.337,cy=bio?1.99:2.637;
 f.side('sign',x0-.184,x0+.184,cy-.213,cy+.213,.011,0x686b63,mark)
}
function handrail(J,z){
 const left=72.768,right=81.826,silver=0xaaaeb1;
 for(let t of [-1,1]){
   const Z=z+t*1.131;
   for(let i=0;i<7;i++){
     let x=left+(right-left)*i/6;
     J.shape('rail','cyl1_10',[x,y+.478,Z],[.026,.957,.026],silver)
   }
   for(let d of [.191,.349,.507,.665,.823,.949])J.beam('rail',[left,y+d,Z],[right,y+d,Z],d>.9?.034:.012,silver);
   J.collision(mid(left,right),y+.477,Z,right-left,.962,.058)
 }
}
function powerBox(J,z){
 // At station 179 a shallow steel cabinet has a recessed smoked inspection window.
 const f=J.axis(81.621,z+.45,81.621,z-.45),X=.583,H=2.135;
 const plate=(id,dx,dy,d,w,h,t,c)=>f.box(id,X+dx,H+dy,d,w,h,t,c);
 plate('inside',0,0,.072,.534,.764,.167,0xbebeb2);
 plate('trim',0,.382,.096,.563,.045,.239,0xdcdbd3);
 plate('steel',0,0,.153,.523,.749,.027,0x757973);
 plate('inside',0,0,.177,.51,.729,.031,0xe2e1d7);
 for(let dy of [-.225,.225])plate('steel',.25,dy,.176,.033,.095,.042,0x7f817e);
 plate('steel',-.199,-.015,.196,.026,.119,.029,ink);
 plate('trim',-.191,-.039,.218,.024,.076,.035,0x444b45);
 plate('trim',0,.086,.197,.216,.384,.014,0x949080);
 plate('inside',0,.086,.208,.187,.358,.013,0x82743f);
 for(let i=0;i<4;i++){
   plate('inside',0,-.049+i*.086,.217,.169,.036,.009,0x5a522e);
   for(let j=-1;j<=1;j++)plate('trim',j*.049,-.038+i*.086,.223,.015,.023,.008,0xa08e52)
 }
 const triangle=J.materials.sticker('electric-warning',48,48,(a,W,H)=>{
   a.lineJoin='round';a.strokeStyle='#292a1e';a.lineWidth=3.4;a.fillStyle='#cda83f';
   a.beginPath();a.moveTo(24,4);a.lineTo(45,43);a.lineTo(3,43);a.closePath();a.fill();a.stroke();
   a.fillStyle='#302f21';a.beginPath();a.moveTo(30,14);a.lineTo(21,14);a.lineTo(16,27);a.lineTo(24,27);a.lineTo(20,38);a.lineTo(33,22);a.lineTo(25,22);a.fill()
 });
 f.side('letters',X-.055,X+.055,H-.271,H-.161,.197,0xcac5ad,triangle);
 for(let [dx,R,tint] of [[.079,.052,0xbdbdb4],[.449,.022,0xb6b6ac],[.881,.047,0xcbcbc3]]){
   const pipe=(Y,r,h,c)=>J.root.shape('trim','cyl1_12',f.at(dx,Y,r+.016),[r,h,r],c);
   pipe(y+h/2,R,h,tint);
   for(const q of [.253,1.405,2.874,4.077]){
     pipe(y+q,R+.008,.038,0x777b77);
     f.box('steel',dx,y+q,.007,R*2+.059,.035,.031,0x8e928a)
   }
 }
}
function identityPanel(J,f){
  // Orange over deep green, following the two-colour plaques visible on nodes 181 and 184.
  const uv=J.materials.sticker('公共卫生及应急管理学院',102,371,(c,w,h)=>{
    c.fillStyle='#974220';c.fillRect(0,0,w,181);
    const stripe=c.createLinearGradient(0,181,0,225);
    stripe.addColorStop(0,'#77713f');stripe.addColorStop(1,'#415024');
    c.fillStyle=stripe;c.fillRect(0,181,w,44);
    c.fillStyle='#0e2c36';c.fillRect(0,225,w,h-225);
    c.fillStyle='#f1dcc8';c.textAlign='center';c.font='bold 14.4px sans-serif';
    Array.from('公共卫生及应急管理学院').forEach((s,i)=>c.fillText(s,43,17+i*15.37));
    c.fillRect(61,8,1,164);
    c.save();c.translate(71,90);c.rotate(Math.PI/2);c.font='6px Arial';
    c.fillText('SCHOOL OF PUBLIC HEALTH AND EMERGENCY MANAGEMENT',0,0,163);c.restore();
    c.fillStyle='#d76a40';c.beginPath();c.arc(51,260,7,0,Math.PI*2);c.fill();
    c.fillStyle='#e0e5df';c.font='600 18px Arial';c.fillText('SUSTech',51,286,80);
    c.fillRect(12,291,78,1);c.font='8px sans-serif';c.fillText('南方科技大学',51,303,77)
  });
  let x=f.L*.5;
  f.box('trim',x,y+2.198,.023,.777,2.425,.073,0x908f83);
  f.side('sign',x-.376,x+.376,y+1.022,y+3.381,.064,0xc6c4bf,uv)
}
export function pilotis(J){
 const {t}=J,piers=t===C?bioGrid:taizhouGrid;
 stairs(J);
 for(let v of piers)for(let x of [72.92,81.133])post(J,x,v,y,h,.891,.914,false);
 if(t===C)post(J,80.872,36.464,y,h,.876,.843,false);
 let face=z=>J.axis(81.587,z+.457,81.587,z-.457);
 let end=(z,s=1)=>J.axis(81.133-s*.451,z+s*.464,81.133+s*.451,z+s*.464);
 if(t===C){
   plaque(J,face(piers[1]),'生物系','DEPARTMENT OF BIOLOGY');
   plaque(J,face(piers[0]),'生命科学学院','SCHOOL OF LIFE SCIENCES');
   plaque(J,end(piers[0]),'医学院','SCHOOL OF MEDICINE')
 }else{
   plaque(J,face(piers[0]),'商学院','COLLEGE OF BUSINESS',0x263265);
   plaque(J,face(piers[1]),'医学院','SCHOOL OF MEDICINE',0x315e91);
   identityPanel(J,end(piers[1],-1));identityPanel(J,face(piers[4]))
 }
 if(t===C){
   powerBox(J,piers[5]);
   junction(J,t.w,5.806,21.369);
 }
 handrail(J,t===C?31.284:34.674);
}
export function bridgeGallery(J){
 let {t}=J,twin=t!==B,center=twin?74.426:76.638,edge=twin?70.411:71.546;
 den(J,t.label+' · 二层架空通廊',[67.12,0,82.32,t.d],Y-.948,Y+5.16,10.14,()=>{
   const ceiling=Y+3.568;
   for(let [l,r] of (twin?[[edge,76.325],[79.727,81.735]]:[[edge,81.114]])){
     const depth=t===C&&l>77?35.486:t.d;
     J.box('hall',mid(l,r),ceiling+.062,depth/2,r-l,.13,depth-.319,0xeeeae0);
     for(let z=1.32;z<depth-.51;z+=1.34)J.box('trim',mid(l,r),ceiling-.019,z,r-l,.035,.028,0xaeaca6);
     if(l===edge)for(let z=2.71;z<t.d-1;z+=3.87)strip(J,center,ceiling-.083,z,1.613,.167);
     else for(let z=4.428;z<depth-1;z+=5.38)strip(J,80.731,ceiling-.081,z,.683,.098)
   }
   if(twin)for(let [z,v]of [[.12,14.861],[25.305,t===C?35.297:t.d-.12]])J.box('hall',78.026,ceiling+.066,mid(z,v),3.452,.132,v-z,0xeeeae0);
   let z=twin?6.525:29.753,x=twin?72.098:72.828;
   settee(J,[x,z+2.229],[x,z-2.229],Y,4,t.label+'花廊等候区',t===C?0x436260:0x80584a);
   lowDesk(J,x+1.282,Y,z,.571,1.021);
   for(let Z of [z-2.653,z+2.653])bowl(J,x,Y,Z,1.413);
   if(twin)for(let v of [1.588,t===C?34.567:35.117])bowl(J,80.447,Y,v,1.742);
   const sign=J.axis(edge+1.207,t.d*.5+1.762,edge+5.466,t.d*.5+1.762);
   label(J,sign,2.132,Y+2.884,0,3.283,.522,'←  电梯    ·    会议区','LIFTS   /   MEETING ROOMS');
   for(let a of [.766,3.478])sign.box('rail',a,Y+3.342,0,.027,.585,.027,ink)
 })
}
