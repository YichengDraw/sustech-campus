import * as T from 'three';
import {at,distance,mix,PI,TAU,p3,shift,seedRand} from '../center/kit.js';
import {sprig,fronds} from '../center/foliage.js';
import {frame,grade,terrace,platform,track,steel,graphite,amber,columnV,surface,texture} from './frame.js';
export const mezzanine=3.622;
export const liftRect=f=>f.rect(-25.692,18.48,-23.048,21.19);
const west=0xd0d0c7;
// Marine-air runoff under the handrail lip. Formwork seams, drip trails,
// tie holes, aggregate and shallow runoff are in wall coordinates.
function precast(k){
 const map=texture(1536,240,(ctx,w,h)=>{
  const random=seedRand(779551),b=ctx.createImageData(w,h);
  const streaks=Array.from({length:w},()=>random());
  const grain=Array.from({length:h},()=>random());
  for(let v=0;v<h;v++)for(let x=0;x<w;x++){
   const i=(v*w+x)*4,t=v/h;
   const line=streaks[x]*.57+.24*streaks[(x+1)%w]+.19*streaks[(x+2)%w];
   const seam=Math.min(Math.abs(v%40),Math.abs(40-v%40));
   const joint=Math.min(x%192,192-x%192);
   const bleed=Math.exp(-8.97*t);
   const ooze=.61+.21*Math.sin(TAU*x/w*5)+.15*Math.cos(TAU*x/w*13+4.9*t);
   let tone=245+random()*18-9+grain[v]*5-2+(line-.5)*6;
   tone-=bleed*(31+line*63)*ooze;
   tone-=Math.exp(-16*(1-t))*(9+22*line);
   tone-=seam<1.08?9*random()+2:0;tone-=joint<1?19*random()+5:0;
   b.data[i]=tone-bleed*7;b.data[i+1]=tone;b.data[i+2]=tone+1;
   b.data[i+3]=255
  }
  ctx.putImageData(b,0,0);
  for(let i=0;i<89;i++){
   const x=random()*w,y=random()>.87?40*Math.floor(random()*4):0;
   const len=8+116*random()**2,W=.265+3.61*random();
   const rusty=i%9===2;
   for(let d=0;d<19;d++){
    const X=x+(random()-.5)*(W+3.51);
    const g=ctx.createLinearGradient(X,y,X,y+len);
    const col=rusty?'118,61,32,':'46,57,47,';
    g.addColorStop(0,'rgba('+col+(.082*random()+.024)+')');
    g.addColorStop(.398,'rgba('+col+(.058*random()+.011)+')');
    g.addColorStop(1,'rgba('+col+'0)');
    ctx.fillStyle=g;ctx.fillRect(X,y,.18+random()*2,len*(.553+.447*random()));
   }
  }
  for(let j=0;j<4;j++)for(let x=28;x<w;x+=64){
   const y=j*62+27;
   ctx.fillStyle='rgba(167,160,148,.313)';ctx.beginPath();ctx.arc(x,y,1.97,0,TAU);ctx.fill();
   ctx.fillStyle='rgba(81,80,78,.462)';ctx.beginPath();ctx.arc(x,y-.46,1.37,0,TAU);ctx.fill();
  }
  for(let j=0;j<17963;j++){
   ctx.fillStyle='rgba(69,72,71,'+(.08+.34*random())+')';
   ctx.fillRect(random()*w,random()*h,.175+random()*.91,.28+random()*.79);
  }
 },true,8);
 if(map)map.repeat.set(1/(.33*11.754),.999/(1.459*.3));
 k.mm.runoff=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.837,metalness:.012});
 k.mm.precast=new T.MeshStandardMaterial({map:k.mm.stone.map,side:T.DoubleSide,roughness:.782,metalness:.019});
}
function westDress(k){
 // Aluminium return under the tread. Three staggered rows of holes sit
 // below an open recess. Each run has an uninterrupted drainage grate.
 const map=texture(384,64,(c,w,h)=>{
  c.fillStyle='#eeeeed';c.fillRect(0,0,w,h);
  for(let row=0;row<3;row++)for(let i=-1;i<33;i++){
   c.fillStyle='#343b41';c.beginPath();c.arc(i*12+6*(row%2),13+19*row,3.568,0,TAU);c.fill();
  }
 },true,8);
 k.mm.ventStrip=new T.MeshStandardMaterial({map,roughness:.528,metalness:.174,side:T.DoubleSide});
 const grate=texture(512,64,(c,w,h)=>{
  c.fillStyle='#101614';c.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=8){
   c.fillStyle='#494f50';c.fillRect(x,3,3,58);
   c.fillStyle='#6d7371';c.fillRect(x,3,.9,58);
  }
  c.fillStyle='#5b6362';
  for(const y of [.5,31,60.5])c.fillRect(0,y,w,2.75);
  c.fillRect(0,0,3,h);
 },true,8);
 k.mm.gutter=new T.MeshStandardMaterial({map:grate,roughness:.504,metalness:.351,side:T.DoubleSide});
}
function sittingTread(f,x,run,z,Z,top){
 const {k}=f,w=Z-z,v=(z+Z)*.5;
 const lower=top-.412,t=top-.117;
 k.solidBox(f.p(x+run*.5,v),top-.221,run,.418,w,f.a);
 f.ctr(x+run*.668,top-.271,v,run*.667,.328,w,0x333638,'stone');
 const N=Math.max(1,Math.round(w/2.452));
 for(let i=0;i<N;i++){
  const center=z+(i+.5)*w/N;
  f.ctr(x+run*.408,top-.067,center,run+.119,.135,w/N-.01,0xd8d8d0,'precast',0,true);
  f.ctr(x-.132,top-.071,center,.018,.079,w/N-.011,0xe1e0dc,'precast');
 }
 for(let i=0;i<=N;i++){
  const at=z+i*w/N+(.08-.16*i/N);
  f.ctr(x+.262,top-.253,at,.449,.241,.155,0xb7b5ae,'precast');
 }
 f.ctr(x+.174,top-.149,v,.243,.031,w,0x62635f,'alum');
 const a=x+.049;
 k.face([f.pt(a,lower,z),f.pt(a,lower,Z),f.pt(a,t-.173,Z),f.pt(a,t-.173,z)],0xbfc4c6,'ventStrip',[[0,0],[w/.794,0],[w/.794,1],[0,1]]);
 f.ctr(a,lower+.121,v,.041,.012,w,0x8e9495,'alum');
}
function westGrate(f){
 const {k}=f,x=-50.583,z=-32.785,Z=-2.354,y=terrace+.008;
 const a=f.pt(x,y,z),b=f.pt(x,y,Z),c=f.pt(x+.216,y,Z),d=f.pt(x+.216,y,z);
 k.face([a,b,c,d],0xd9dfde,'gutter',[[0,0],[29.58,0],[29.58,1],[0,1]]);
 for(let v of [x-.016,x+.23])f.ctr(v,y-.003,(Z+z)*.5,.018,.008,Z-z,0x6a7175,'alum');
}
function twiningLeaves(k){
 // Individual leaves on the sunny lip are translucent. Blend their own
 // colour into the shaded backs as the sky brightens, keeping dark roots.
 const m=k.mm.twining=k.mm.hedge.clone();
 m.color.setRGB(1.48,1.2,.947);
 m.alphaTest=.274;
 m.onBeforeCompile=s=>{
  s.uniforms.gymDusk=k.night;
  s.fragmentShader='uniform float gymDusk;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',
   '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * mix(.654,.023,gymDusk);');
 };
 m.customProgramCacheKey=()=> 'gym-vines-2';
}
function sill(f,x,z,Z,y){
 const {k}=f,L=Z-z,mid=(z+Z)*.5;
 const random=seedRand((z*35565+y*3888)|0);
 // A shallow planted tray, flush to the face of a sitting tread. The
 // narrow overturned lip stays visible in front of the grass.
 f.ctr(x+.351,y+.052,mid,.734,.143,L-.037,0xaab9c5,'precast',0,true);
 f.ctr(x+.346,y+.131,mid,.652,.017,L-.039,0x34291e,'solid');
 const n=Math.ceil(L/2.661);
 for(let j=0;j<n;j++){
  const center=z+(j+.5)*L/n;
  f.ctr(x-.003,y-.016,center,.067,.343,L/n-.012,0xc9d9e5,'precast');
  f.ctr(x-.026,y+.147,center,.063,.026,L/n-.015,0xcdd7d8,'alum');
  f.ctr(x-.022,y-.196,center,.061,.032,L/n-.011,0x909da4,'precast');
 }
 k.zone='flowers';
 for(let v=z+.066;v<Z-.049;v+=.147+random()*.157){
  const p=f.p(x+.219+random()*.273,v);
  const h=.141+.072*random();
  k.primitive('smooth',p,y+.144,.401,h*.592,.319,0x596f27,'leaf',f.a+.28*random());
  const p0=f.p(x+.086+random()*.087,v);
  k.primitive('brush',p0,y+.184,.416,.134+random()*.119,.283,0xdde98f,'twining',f.a-PI*.5+.12*random());
  if(random()<.23){
   let q=f.p(x-.057,v);
   const drape=.055+random()*.105;
   k.primitive('brush',q,y+.161-drape*.5,.106+random()*.114,drape+.047,.054,0xa9c96f,'twining',f.a+PI*.5);
   sprig(k,q,y+.136-drape*.53,.072,random()*PI);
  }
 }
 k.zone='rise';
}
function terraceShrubs(f,A,B){
 const {k}=f,Z=(A+B)*.5,L=B-A,x=-40.647,b=platform;
 const r=seedRand((454772+Z*1491)|0);
 const sections=Math.ceil(L/1.84);
 f.ctr(x,b+.109,Z,.687,.202,L,0x838482,'precast');
 for(let j=0;j<sections;j++){
  const z=A+L*(j+.5)/sections;
  f.ctr(x,b+.161,z,.729,.272,L/sections-.014,0xc6c6c2,'precast',0,true);
  f.ctr(x,b+.296,z,.631,.019,L/sections-.084,0x3f3828,'solid');
 }
 k.zone='flowers';
 for(let z=A+.19;z<B-.12;z+=.309+.148*r()){
  const h=.447+r()*.342+.093*Math.cos(z*3.214);
  const stem=[x+.124*(r()-.62),b+.281,z];
  const p=f.p(x,z);
  k.primitive('smooth',p,b+.352+.382*h,.546,.537*h,.581,0x243e24,'leaf',f.a+r()*.3);
  for(let i=0;i<4;i++){
   const s=i===0?-1:i===1?1:r()*2-1,u=i===2?-1:i===3?1:r()*2-1;
   const X=x+.295*s,Y=b+.388+(.43+r()*.21)*h,v=z+u*.243;
   f.beam(...stem,X,Y,v,.0087,0x57422e,'leaf');
   k.primitive('brush',f.p(X,v),Y+.061,.594,.361+.468*h,.373,0x92cbae,'twining',f.a+PI*.5+.76*r()-.38);
   if(i%2===0)sprig(k,f.p(X,v),Y+.173,.132+.136*r(),r()*TAU,r()<.067);
  }
 }
 k.zone='rise';
}
function outdoorBank(f,z,Z,plant){
 const {k}=f;
 const n=7,run=5.543/n,rise=(platform-terrace)/n,v=(z+Z)*.5;
 for(let i=0;i<n;i++){
  const bottom=terrace+i*rise,top=bottom+rise,x=-46.702+i*run;
  if(plant(i)){
   f.block(x,z,x+run,Z,bottom-.225,top-.151,0x797979,'precast',false,true);
   f.ctr(x+run*.415,top-.073,v,run+.124,.146,Z-z,0xd7d4ca,'precast',0,true,true);
  }else sittingTread(f,x,run,z,Z,top);
  if(plant(i)){
   sill(f,x,z,Z,top);
   k.barrier(f.p(x+.414,z+.032),f.p(x+.414,Z-.032),top,.369,.597);
  }else{
   const count=Math.floor((Z-z)/.78);
   for(let j=0;j<count;j++)k.seat(f.p(x+.201,z+(j+.5)*(Z-z)/count),bottom,PI*.5-f.a+PI,'松禾体育场 · 东侧景观坐阶',rise);
  }
 }
}
// Vines climb along the field side of the handrail. The two ends stay
// below eye height and the path itself is left open.
function tierVines(f){
 const {k}=f,r=seedRand(1120759);
 k.zone='flowers';
 for(let j=0;j<145;j++){
  const z=9.87+j*.161,x=-48.863+.072*Math.sin(.859*z);
  const mixHeight=Math.min(1,Math.min(z-9.87,33.66-z)*.42);
  const top=4.156+mixHeight*(1.161+.073*Math.cos(z*3.41)+.137*Math.sin(z*1.107))+.184*r();
  const start=4.081-.861*r();
  let prev=f.pt(x-.059,start,z);
  for(let i=0;i<7;i++){
   const y=mix(start,top,(i+1)/7),s=z+.164*Math.sin(5.099*y+j*.273)+.061*r();
   const u=x-.143*r()+.067*Math.cos(3.63*y+j);
   const pt=f.pt(u,y,s);
   k.rod(prev,pt,.0056,0x594735,'leaf');prev=pt;
   const p=f.p(u-.062,s);
   const d=.376+r()*.398;
   if(i>2&&i%2)k.primitive('smooth',f.p(u+.084,s),y-.142,.234,.264,.332,0x405631,'leaf',f.a+.16);
   k.primitive('brush',p,y+.037,d,.413+r()*.341,.406,0xfff985,'twining',new T.Quaternion().setFromEuler(new T.Euler(r()*.517,f.a-PI*.5+1.12*(r()-.5),.54*(r()-.5),'YXZ')));
   if((j+2*i)%4===0)sprig(k,f.p(u-.183,s),y,.12+.092*r(),r()*TAU);
  }
 }
 k.zone='rise';
}
// Small irregular trailers pass over the lip and the stringer beside
// the flight. Keep the walking strip and its handrail accessible.
function drape(f,apron){
 const {k}=f,r=seedRand(128834);
 k.zone='flowers';
 const branch=(x,y,z,n,a,p)=>{
  let last=f.pt(x,y,z);
  for(let i=0;i<n;i++){
   const q=i/n,offset=q*q*.107+.053*Math.cos(i*1.21+p)+.046*(r()-.5);
   const u=x+Math.cos(a)*offset,w=z+Math.sin(a)*offset,h=y-i*(.112+.024*r());
   const point=f.pt(u,h,w);
   k.rod(last,point,.004,0x594d29,'leaf');last=point;
   const t=r(),rot=new T.Quaternion().setFromEuler(new T.Euler(.283*t,f.a+a+.693*r()-.348,.524*r()-.262,'YXZ'));
   k.primitive('brush',f.p(u,w),h,.155+.157*t,.241+t*.121,.173,t>.61?0xfaef98:0xcddd85,'twining',rot);
   if(i%4===1)sprig(k,f.p(u,w),h,.163,t*TAU);
  }
 };
 for(let i=0;i<105;i++){
  const z=13.43+i*.193+.092*r();
  const len=(.37+.23*Math.sin(z*.94)+.28*Math.sin(z*2.341)+r()*.398);
  const n=Math.max(3,Math.round(len*17));
  for(let j=0;j<n;j++){
   const t=j/n,Q=apron(z+Math.sin(j*.858+i*.263)*.113,.91-.653*t*len);
   const u=Q[0]-.083,w=Q[2],h=Q[1]+.282+.083*Math.sin(j*.573+i*.793),shade=.47+.37*Math.cos(3.14159*t)+.083*r();
   if(j>0&&r()>.684&&t>.55)continue;
   const rot=new T.Quaternion().setFromEuler(new T.Euler(-.475-.527*r(),f.a-PI*.5-.372+r()*.748,.712*(r()-.5),'YXZ'));
   k.primitive('brush',f.p(u,w),h,.49-.168*t,.578-.206*t,.246,shade>.62?0xf5f390:shade>.18?0xaaae66:0x738951,'twining',rot);
  }
 }
 for(let [A,B,height,side] of [[-52.71,-51.39,x=>.291+4.138*(x+53.602)/5.175,0],[-49.207,-47.946,x=>.26+4.138*Math.min(1,(x+53.602)/5.175),1],[-47.13,-46.105,x=>4.456+3*(x+47.316)/4.262,1]]){
  const count=Math.ceil((B-A)*8);
  for(let q=0;q<count;q++){
   const x=mix(A,B,(q+r())/count),z=35.634+r()*.054;
   const n=2+Math.round((2.3+3.5*r())*Math.sin(Math.PI*(q+.25)/count));
   if(r()<.117)continue;
   const h=height(x)+.053;
   const t=height(x)+.221+.451*r();
   k.rod(f.pt(x,t,z-.106),f.pt(x,h,z+.026),.009,0x554527,'leaf');
   for(let j=0;j<5;j++){
    const rise=mix(h,t,j/5);
    const pt=f.p(x+.103*Math.sin(j*1.37+x*4.21),z-.021*j);
    k.primitive('brush',pt,rise,.214+.186*r(),.216+.181*r(),.257,0xbfd280,'twining',f.a+.183*r()-.096);
   }
   if(q%3===0)sprig(k,f.p(x,z-.128),t,.193,r()*TAU);
   if(q%2===1)continue;
   branch(x,h,z,n,0,side+q);if(q%4===0)branch(x+.117,h-.081,z-.04,n-1,.58,1.59*q);
  }
 }
 k.zone='rise';
}
function greenMat(k){
 const map=texture(512,512,(c,w,h)=>{
  const r=seedRand(307411);
  const buffer=c.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const t=Math.sin(i*TAU/w*3)*Math.cos(j*TAU/h*4);
   const grain=202+63*r()+8*t+.06*((i%4)*3)-16*r(),at=(j*w+i)*4;
   buffer.data[at]=grain*.935;buffer.data[at+1]=grain;buffer.data[at+2]=grain*.981;
   buffer.data[at+3]=255;
  }
  c.putImageData(buffer,0,0);
  for(let a=0;a<58000;a++){
   const x=w*r(),y=h*r();
   c.fillStyle=r()>.42?'rgba(15,39,13,.161)':'rgba(255,255,255,.18)';
   c.fillRect(x,y,.52+r()*.65,.93+r()*1.22);
  }
 },true,8);
 k.mm.trackside=new T.MeshStandardMaterial({map,roughness:.842,metalness:.014,side:T.DoubleSide});
}
function fieldWayfinding(f){
 const {k}=f;
 const aw=.327,G=grade,x=-47.952,z=34.407;
 f.ctr(x,G+1.243,z,1.754,2.465,aw,0xbc601f,'alum',0,true,true);
 f.ctr(x,G+.041,z,1.83,.084,.421,0x444c50,'alum');
 f.ctr(x,G+2.492,z,1.792,.045,.358,0x844021,'alum');
 f.ctr(x-.608,G+1.116,z+.182,.44,2.074,.054,0x365273,'alum');
 const a=z+.222;
 f.sign(x-.313,a,x+.799,a,2.279,.162,'润 杨 体 育 馆','#fcfbef');
 f.sign(x-.31,a,x+.773,a,2.114,.056,'RUNYANG  GYMNASIUM','#f4e4d5');
 const label=['健身房','观众入口','训练空间','体育俱乐部'];
 for(let j=0;j<label.length;j++){
  const y=1.884-.392*j;
  f.sign(x-.754,a,x-.479,a,y,.144,(4-j)+'F','#edf4fb');
  f.sign(x-.284,a,x+.612,a,y,.12,label[j],'#f3e2cb');
  f.ctr(x+.189,y-.151,z+.173,1.066,.008,.006,0xb18962,'steel');
  f.sign(x+.619,a,x+.769,a,y,.139,'↑','#fcf6eb');
 }
 f.ctr(x+.234,.344,z+.173,1.092,.008,.007,0xcb916f,'alum');
 k.shadow(f.p(x,z),.038,2.941,1.117,f.a);
}


// The western aisle opens out towards the running track. Lower flights have
// pauses and a strip of greenery between them. Dimensions reconciled against
// the second-floor plan and the view from the southern end of the field.
function fieldEntrance(f){
 const {k}=f;
 const toe=33.895,head=-2.326,left=-55.836,right=-53.602,edge=-48.446;
 const width=(toe-head),L=(z)=>mix(-51.339,left,(z-head)/width),R=(z)=>mix(-48.437,right,(z-head)/width);
 const walking=z=>mix(terrace,grade,(z-head)/width),off=(x,z)=>walking(f.uv([x,z])[1]);
 f.deck(left,toe-.008,right,35.562,grade,0xb8b8b1,'slabs',.166);
 f.block(left-.087,toe,left+.091,35.562,grade-.113,grade+1.068,0xc0c0bb,'stone');
 const quad=(z,Z,b,o)=>f.q([[L(z)+b,z],[L(Z)+b,Z],[R(Z)+o,Z],[R(z)+o,z]]);
 const N=9,step=(terrace-grade)/(N*3),flight=width/N;
 for(let i=0;i<N;i++){
  const a=toe-i*flight,t=a-flight,y=grade+step*3*i;
  const inc=3,w=i===0?.381:.435;
  for(let j=0;j<inc;j++){
   const z=a-w*j,h=y+step*(j+1),Z=j+1===inc?t:z-w;
   k.slab(quad(z,Z,-.012,.012),h,.294,0xb4b3ac,'slabs',[],{edge:0x989895,collision:false});
   f.ctr((L(z)+R(z))*.5,h-.013,z-.021,R(z)-L(z)-.073,.026,.043,0x646a67,'alum');
  }
  const m=a-inc*w;
  for(const [z,Z,b,t] of [[a,m,y+.012,y+step*inc+.012],[m,a-flight,y+step*inc+.012,y+step*inc+.012]]){
   const p=[f.pt(L(z),b,z),f.pt(R(z),b,z),f.pt(R(Z),t,Z),f.pt(L(Z),t,Z)];
   k.hit.collision(p,[0,1,2,0,2,3]);k.hit.collision(p.map(([x,h,v])=>[x,h-.317,v]),[2,1,0,3,2,0]);
  }
 }
 for(const side of [L,R]){
  const q=side===L,near=side(toe),far=side(head),extent=q?1.068:.243;
  const rail=f.q([[near-.091,toe],[near+.091,toe],[far+.091,head],[far-.091,head]]);
  k.slab(rail,(x,z)=>off(x,z)+extent,q?1.459:.713,0xc6c6bf,'stone',[],{edge:q?0xe6e6e2:0xb7b8b3,side:q?'runoff':'solid',soffit:'solid'});
  if(q){
   f.beam(near,grade+extent+.024,toe,far,terrace+extent+.024,head,.031,0xd7dbd4,'alum');
   f.beam(near+.111,grade+.945,toe,far+.109,terrace+.945,head,.027,0xa9ada7,'alum');
   for(let i=0;i<14;i++){
    const z=mix(head,toe,(i+.5)/14);f.beam(L(z),walking(z)+.856,z,L(z)+.111,walking(z)+.943,z,.014,0x878e91);
   }
  }
 }
 const tint=0xbdbeba;
 f.handrail(-50.893,-32.84,-50.893,head,terrace,{height:1.08});
 f.rail(-50.88,-32.817,-46.63,-32.817,terrace,1.061);
 f.deck(-51.339,head-3.231,-50.897,head,terrace,0xc1c1b8,'slabs',.27);
 f.handrail(edge+.022,head+.051,edge+.022,33.877,terrace,{height:1.02,color:0x858983});
 // A sloped planted apron between two low walls. The exposed strip at the
 // back carries continuous creepers even at the longer viewing distance.
 const rnd=seedRand(394816),Nrow=47,M=11;
 const apron=(z,u)=>[mix(R(z)+.076,edge-.066,u),mix(walking(z)+.151,terrace-.07,u),z];
 for(let i=0;i<Nrow;i++){
  const z=mix(head+.81,toe-.03,i/Nrow),Z=mix(head+.81,toe-.03,(i+1)/Nrow);
  const pts=[apron(z,0),apron(Z,0),apron(Z,1),apron(z,1)].map(a=>f.pt(...a));
  k.face(pts,0x394d28,'leaf',null,false);k.hit.collision(pts,[0,1,2,0,2,3]);
  k.zone='flowers';
  for(let j=0;j<M;j++){
   if((edge-R(z))*.24<rnd()*.8&&j%2)continue;
   const [x,y,v]=apron(mix(z,Z,(j+rnd())%1),(j+.06+rnd()*.94)/M);
   const p=f.p(x,v),h=.08+.195*rnd(),col=[0x46572a,0x43532c,0x485425,0x65722d][Math.floor(rnd()*4)];
   k.primitive('smooth',p,y+.041,.381+rnd()*.116,h*.677,.496+rnd()*.117,col,'leaf',f.a+.413*rnd());
   k.primitive('brush',p,y+h*.55,.722,h+.185,.743,0xc9cc9e,'twining',new T.Quaternion().setFromEuler(new T.Euler(-.85+rnd()*.56,f.a-PI*.5+rnd()*.96,.19,'YXZ')));
   if(i>9)sprig(k,p,y+h*.537,.167+.146*rnd(),rnd()*TAU);
  }
  const span=edge-R(z);
  if(i>=3){
   for(let l=0;l<Math.ceil(7.2*span);l++){
    const t=rnd(),[x,y,v]=apron(mix(z,Z,rnd()),t);
    const amt=rnd(),v0=new T.Euler(-.72+rnd()*.39,f.a-(.1+rnd()*.893)*PI,rnd()*.49-.21,'YXZ');
    const rotation=new T.Quaternion().setFromEuler(v0);
    k.primitive('brush',f.p(x,v),y+.125,.516+amt*.287,.356+rnd()*.16,.66,0x909e62,'twining',rotation);
   }
  }
  k.zone='rise';
 }
 // Sparse cascading stems across the outer lip, seen in the 2025 field views.
 for(let j=0;j<48;j++){
  const z=17.57+j*.333;
  const c=apron(z,.894);
  const pt=f.p(c[0]-.162+.221*Math.sin(j*3.364),c[2]),h=.417+.415*rnd();
  k.primitive('smooth',pt,c[1]+.089,.452,h*.466,.413,j%4?0x374824:0x323d21,'leaf',f.a+.19*rnd());
  k.zone='flowers';
  k.primitive('brush',pt,c[1]+.332,1.043,h+.225,.8,0xbfd792,'twining',f.a+rnd()*PI);
  k.zone='rise';
 }
 for(const z of [-26.37,-15.294,-4.7,7.532,22.29]){
  f.posts((L(z)+R(z))*.5,z,grade,z<-1.5?3.87:walking(z)-.206,.258,0xb9bbaf);
 }
 drape(f,apron);tierVines(f);
 for(const b of k.batches.values())if(b.zone==='flowers')b.scope=['brush','smooth','globe'].includes(b.type)?161:61;
 const z=24.649;
 f.spawn('润杨体育馆 · 入口长坡',(L(z)+R(z))*.5,z,grade+3*step*Math.ceil((toe-z)/flight),-49.759,-7.251,5.412);
}
function fieldExit(f){
 const {k}=f;
 const toe=-53.602,mid=-48.427,upper=-47.316,v=34.732,front=35.528;
 const curb=0xaeb7bf;
 // The low flight continues west, parallel to the upper one.
 f.stairs(toe,v,mid,v,1.584,grade,terrace,{count:23,stone:0xb7b5ac,edge:false});
 f.deck(mid,33.874,upper,35.553,terrace,0xc0bdb1,'slabs',.319);
 f.deck(-43.074,33.921,-41.153,35.558,platform,0xd8d3c7,'slabs',.36);
 f.stairs(upper,v,-43.054,v,1.584,terrace,platform,{edge:false,count:17,stone:0xbebdb5});
 const ledge=(x,X,y,Y,z,dim=.991)=>{
  const top=(w,r)=>mix(y,Y,(f.uv([w,r])[0]-x)/(X-x))+.218;
  f.deck(x,z-.077,X,z+.077,top,curb,'stone',dim,[],{edge:0x9ea6ad});
 };
 ledge(toe,mid,grade,terrace,front);ledge(mid,upper,terrace,terrace,front);
 ledge(upper,-43.055,terrace,platform,front);ledge(toe,mid,grade,terrace,33.946,.641);
 f.wall(-43.071,front,-41.145,front,platform-.783,platform+.132,.154,0x9aa1aa,'stone');
 for(const z of [33.946,front]){
  f.handrail(upper,z,-43.059,z,terrace+.092,{height:.982,dy:platform-terrace,color:0xa2a9af});
  if(z===front)f.handrail(-43.065,z,-41.173,z,platform+.082,{height:.983,color:0xa2a9af});
 }
 f.rail(toe,front-.01,mid,front-.01,grade+.061,.937,{dy:terrace-grade,color:0x94a09e});
 f.rail(mid,front-.01,upper,front-.01,terrace+.061,.937,{color:0x94a09e});
 // Cantilevered southern landing supported by the final painted V.
 const z=34.814,x=-44.776;
 columnV(f,x,grade,z,-46.394,4.379,z,.328,0xa9b1b3,true);
 columnV(f,x,grade,z,-43.073,6.783,z,.359,0x9fa8af,true);
 f.beam(-46.827,4.358,z,-45.973,4.945,z,.236,0x939b9f,'stone');
 // Grey beams under the flights join the thin slab of each riser.
 for(const [x,X,b,t] of [[toe,mid,grade,terrace],[upper,-43.054,terrace,platform]]){
  const z=f.uv,top=(a,c)=>mix(b,t,(z([a,c])[0]-x)/(X-x))-.233;
  f.deck(x,33.968,X,35.497,top,0x8b8f91,'stone',.25,[],{edge:0x8a9192,under:0x90999e,collision:false});
 }
 f.ctr(-43.004,6.732,z,1.21,.328,1.143,0x838b8f,'alum');
 fieldWayfinding(f);
 const x0=-44.56,w=35.274;
 f.posts(x0,w,grade,.687,.099,0x9c3528,true);
 f.posts(x0,w,.66,.783,.136,0xc14130,false);
 f.beam(x0,.53,w,x0+.163,.53,w,.082,0xb7412b,'alum');
 // Track-edge turf and the stepping stones, separate from the lane markings.
 const ring=[[-55.977,-32.792],[-47.618,-32.792],[-47.618,35.238],[-35.278,35.238],f.uv([405.48,-474.296]),f.uv([386.38,-474.296]),f.uv([386.38,-465.024]),[-55.977,54.139]];
 greenMat(k);
 k.slab(f.q(ring),.028,.023,0x588550,'trackside',[],{cast:false,collision:true,edge:0x445c39,uv:.317});
 f.ctr(-54.994,.034,41.507,.077,.008,8.596,0xabbbaa,'rubber');
 f.ctr(-47.165,.034,37.291,15.691,.008,.076,0xabbbaa,'rubber');
 for(let i=0;i<25;i++){
  const z=35.296+i*.736;
  f.ctr(-55.862,.032,z,.178,.012,.722,0x384c46,'alum');
  for(let q=0;q<8;q++)f.ctr(-55.862,.041,z+(q-3.5)*.089,.156,.008,.037,0x566868,'alum');
 }
 for(let i=0;i<10;i++)f.ctr(-55.63+i*.811,.043,-14.87,.626,.039,.567,i%3===0?0xacaeab:0xc2c4bd,'stone');
}


// From the opposite grandstand these broadleaf crowns form a nearly
// continuous skyline above the tiled soffit. Stem positions use the
// surveyed green slope and avoid the student path and existing trunks.
function hillside(k){
 k.extraTrees.push(
  [520.197,-613.386,2,24.57,0.859,48.353],[524.266,-604.989,2,29.49,0.764,49.073],[528.869,-597.559,2,29.43,0.704,50.692],
  [527.768,-587.486,2,28.76,0.735,51.937],[527.5,-577.822,2,26.82,0.701,52.679],[531.573,-568.929,1,33.23,0.58,53.624],
  [528.618,-558.964,1,34.74,0.531,53.695],[531.955,-549.206,2,30.79,0.766,54.359],[529.32,-539.094,1,32.69,0.57,53.666],
  [527.653,-530.198,2,30.43,0.766,52.917],[523.694,-518.677,2,35.34,0.657,51.282],[527.401,-510.473,2,34.52,0.654,52.017],
  [517.309,-498.091,2,36.07,0.715,48.451],[522.004,-484.199,2,31.95,0.744,49.431],[526.233,-474.603,1,31.43,0.641,50.358],
  [531.71,-466.426,2,27.43,0.9,51.215],[529.415,-457.46,2,19.83,0.871,50.704],[542.187,-629.944,2,27.79,0.904,45.166],
  [535.804,-615.611,2,27.34,0.813,47.554],[540.584,-605.125,2,30.5,0.748,49.218],[540.496,-592.017,1,30.17,0.766,51.374],
  [547.64,-581.689,2,27.98,0.82,51.958],[540.757,-566.073,2,30.85,0.879,53.866],[541.265,-552.91,2,31.28,0.726,54.076],
  [539.425,-540.514,2,29.43,0.849,54.731],[537.891,-528.414,1,28.37,0.723,54.414],[546.505,-516.886,1,33.66,0.738,54.033],
  [535.306,-503.514,1,33.82,0.757,53.076],[535.847,-493.675,1,33.7,0.677,52.606],[536.465,-480.392,2,28.18,0.721,52.162],
  [545.204,-468.739,1,27.38,0.522,52.177],[504.505,-613.906,1,15.24,0.673,47.132],[507.612,-599.813,0,18.39,0.767,47.634],
  [502.688,-584.949,2,19.9,0.819,45.352],[504.449,-573.653,1,21.91,0.718,45.486],[506.685,-562.181,1,23.63,0.667,46.192],
  [501.086,-548.848,0,25.96,0.702,44.074],[499.106,-535.677,0,26.63,0.789,43.265],[499.019,-524.769,0,24.05,0.727,43.074],
  [503.057,-514.613,0,24.67,0.816,44.226],[498.407,-502.206,0,27.99,0.71,42.367],[509.083,-491.469,0,25.82,0.706,45.558],
  [504.912,-480.56,0,25.25,0.798,43.901],[505.501,-468.803,1,22.1,0.618,43.842]
 );
}
function deckStands(f){
 hillside(f.k);precast(f.k);twiningLeaves(f.k);westDress(f.k);westGrate(f);
 const {k}=f;
 k.zone='rise';
 f.deck(-50.923,-32.84,-46.598,-2.326,terrace,0xc2bdb4,'slabs',.396,[],{edge:0xc6c5be});
 f.deck(-48.462,-2.375,-46.597,33.946,terrace,0xc2bdb4,'slabs',.397,[],{edge:0xc6c5be});
 fieldEntrance(f);
 for(const [z,Z,plant]of [[-32.84,-23.824,()=>false],[-23.824,-18.972,i=>i<3],[-16.5,-6.411,()=>false],[-6.411,2.316,i=>i===0||i===1||i===5],[2.316,14.496,i=>i<3],[16.93,24.24,i=>i<4],[24.24,33.934,i=>true]])outdoorBank(f,z,Z,plant);
 for(const v of [-17.731,15.714]){
  f.stairs(-46.731,v,-41.158,v,2.386,terrace,platform,{count:18,edge:false,stone:0xbfbdb6});
  for(const s of [-1,1])f.rail(-46.75,v+s*1.137,-41.12,v+s*1.137,terrace,.949,{dy:platform-terrace});
 }
 fieldExit(f);
 // Branching orange-banded supports and the open undercroft.
 for(let j=-3;j<=3;j++){
  const z=j===-2?-20.1:j*8.8,x=-44.776+(j===0?.24:0);
  columnV(f,x,grade,z,-46.967,terrace-.05,z,.354,0x969ea1,true);
  columnV(f,x,grade,z,-41.154,platform-.026,z,.379,0x92999a,true);
  f.wall(-46.965,z,-41.153,z,terrace-.352,terrace-.125,.457,0x878e8b,'solid',false,false);
 }
}
function undercroft(f){
 const {k}=f;
 k.zone='rise';
 // Ground slab and entrance strip stop short of the running-track paint.
 f.deck(-47.619,-33.06,-30.364,35.244,grade,0x92958e,'tile',.124,[],{cast:false});
 f.deck(-30.456,-32.825,-21.152,35.244,grade,0xc79f76,'floor',.123,[],{cast:false});
 f.deck(-21.21,-32.828,29.302,-21.904,grade,0xc0bdb3,'slabs',.123,[],{cast:false});
 f.deck(-21.21,21.909,29.325,35.244,grade,0xc0bdb3,'slabs',.123,[],{cast:false});
 for(const x of [-42.031,-32.104]){
  f.ctr(x,grade+.004,.795,.165,.008,67.42,0x4e5553,'alum');
  f.ctr(x+.21,grade+.004,.795,.048,.009,67.42,0xd1cec7,'alum');
 }
 for(let i=-16;i<=16;i++){
  const z=.297+i*2.031;
  f.ctr(-35.705,6.615,z,10.827,.593,.225,0x9ba09e,'stone');
  for(const x of [-39.853,-33.62]){
   f.ctr(x,6.26,z,1.63,.116,.152,0x454e4d,'alum');
   f.ctr(x,6.19,z,1.545,.042,.098,0xdedfd9,'lamp');
  }
 }
 for(let i=-3;i<=3;i++){
  const z=i*8.8;
  k.light(f.p(-36.276,z),5.917,14.15,10.023,0xeaf1fb);
  for(let j=0;j<4;j++){
   const x=-33.758+j*1.622;
   k.shadow(f.p(x,z),grade,2.566,.364,f.a);
  }
 }
 for(const z of [-31.36,-22.91,-7.92,8.59,25.566,33.473]){
  f.ctr(-35.783,6.818,z,11.119,.474,.478,0xa9acaa,'stone');
  f.ctr(-44.625,3.573,z,5.43,.282,.448,0x858b8d,'stone');
 }
 f.spawn('润杨体育馆 · 架空廊道',-39.524,23.098,grade,-42.48,3.708,2.862);
}
function skylight(f,z,Z){
 const {k}=f;
 const x=-38.207,X=-35.254;
 f.deck(x,z,X,Z,platform-.011,0x92aeb1,'glass',.046,[],{cast:false,edge:steel,soffit:'glass'});
 const h=platform-.039;
 for(let i=0;i<=5;i++)f.ctr(mix(x,X,i/5),h,(z+Z)*.5,.035,.132,Z-z,0x899393,'alum');
 const n=Math.round((Z-z)/.622);
 for(let i=0;i<=n;i++)f.ctr((x+X)/2,h,mix(z,Z,i/n),X-x,.134,.039,0x909b99,'alum');
}
function upperDeck(f){
 const {k}=f;
 k.zone='rise';
 const windows=[[-25.515,-13.344],[-4.273,22.021]];
 f.deck(-41.182,-32.843,-26.934,35.258,platform,0xe0d9ca,'slabs',.378,windows.map(([z,Z])=>f.rect(-38.207,z,-35.254,Z)),{edge:0xcecec7,under:0xb6b7ad});
 for(const [z,Z]of windows)skylight(f,z,Z);
 f.deck(-26.944,-32.841,-20.898,-24.481,platform,0xd4d0c4,'slabs',.377);
 f.deck(-26.944,24.481,-20.898,35.264,platform,0xd4d0c4,'slabs',.377,[f.rect(-26.08,24.858,-23.842,32.711)]);
 for(const [v,V]of [[-32.23,-19.632],[-15.853,-5.6],[1.237,13.815],[17.37,27.011]])terraceShrubs(f,v,V);
 // Glazed rain protection at the stair coming through the aluminium canopy.
 f.stairs(-31.182,11.933,-31.182,-.153,2.396,platform,track,{count:33,stone:0x929791,side:0xaaa9a2,handrails:false});
 for(const dir of [-1,1]){
  const x=-31.182+dir*1.212;
  f.rail(x,11.957,x,-.174,platform,1.097,{dy:track-platform,color:0xc8c9c0});
  const a=f.p(x,11.971),b=f.p(x,-.171);
  // Segment the brushed cheeks parallel to the sloping stair.
  const n=9;
  k.panel(a,b,platform-.273,track-.276,platform+1.01,track+1.01,0x49555d,'alum');
  for(let j=0;j<n;j++){
   const u=(j+.005)/n,v=(j+.995)/n;
   const A=at(a,b,u,dir*.021),B=at(a,b,v,dir*.021);
   const top=u=>mix(platform,track,u)+1.009;
   k.panel(A,B,top(u)-1.269,top(v)-1.269,top(u),top(v),0xb5c7cf,'precast');
  }
 }
 // Small direction inset on the stair post.
 f.ctr(-32.574,platform+.564,12.025,.387,1.126,.129,0x364347,'alum',0,false,true);
 f.ctr(-32.574,platform+1.129,12.025,.402,.025,.144,0x798384,'alum');
 f.sign(-32.754,12.093,-32.397,12.093,platform+.956,.119,'4F ↑','#f2eee1');
 f.sign(-32.754,12.093,-32.397,12.093,platform+.786,.074,'健身房','#e0ddd2');
  // Northern open stair leads from the service road up to the spectator deck.
 f.stairs(-32.183,-46.821,-32.183,-32.837,4.814,grade,platform,{count:43,landing:[14,29],stone:0xc6c5be});
 f.handrail(-41.124,-32.804,-34.566,-32.804,platform);
 f.handrail(-29.801,-32.803,-20.94,-32.803,platform);
 f.handrail(-41.07,27.029,-41.07,30.163,platform,{height:1.149,color:0xd3d8d9});


 f.spawn('润杨体育馆 · 观赛平台',-39.151,20.713,platform,-32.278,-6.932,9.255);
}
function ceiling(f,c,height,m,n){
 const {k}=f,y=height;
 for(const x of [-28.46,-26.61,-22.673]){
  f.beam(x,y-.264,m,x,y-.264,n,x<-28?.139:.069,c,'alum');
 }
 const bays=Math.floor((n-m)/2.36);
 for(let j=0;j<bays;j++){
  const z=m+(j+.5)*(n-m)/bays;
  if(z>16.54)break;
  f.ctr(-25.437,y-.059,z,8.165,.153,.122,c,'alum');
  if(j%2===0){
   f.ctr(-24.857,y-.227,z,.88,.218,.862,c,'alum');
   for(let i=-3;i<=3;i++)f.ctr(-24.857+i*.102,y-.345,z,.053,.025,.752,0x707471,'alum');
  }
  for(const x of [-27.301,-23.16]){
   f.ctr(x,y-.116,z,.21,.132,.213,c,'alum');
   f.ctr(x,y-.198,z,.144,.036,.144,0xffefd5,'lamp');
   if(j%4===0)k.light(f.p(x,z),y-.237,4.341,5.174,0xffe5ba);
  }
 }
}
function sportsClub(f){
 const {k}=f,b=mezzanine;
 k.zone='club';
 f.deck(-30.468,-32.849,-21.18,35.257,b,0xc89167,'floor',.225,[liftRect(f),f.rect(-28.957,24.831,-26.774,32.722)],{edge:0x7f8585,under:0x383d3f});
 // Glazed west club and public door to the main vertical circulation.
 const gates=[[-32.82,-19.39,''],[-19.39,-2.753,'武术教室'],[-2.753,14.863,'体育俱乐部'],[14.863,23.49,'电梯厅'],[23.49,35.228,'']];
 for(const [z,Z,label]of gates){
  f.gate(-30.41,z,-30.41,Z,grade,b-grade-.209,{pitch:1.456,doors:label?{label,width:2.653,sign:label,fixed:label!=='体育俱乐部'}:null,sill:.113,split:2.75});
  f.gate(-30.41,z,-30.41,Z,b,platform-b-.341,{pitch:1.466,ratio:.249,wallColor:0x565c5a,split:2.42,glaze:'glaze'});
 }
 for(const z of [-32.803,35.186]){
  f.gate(-30.4,z,-21.169,z,grade,b-grade-.213,{pitch:1.441,doors:{label:'场馆入口',fixed:true,t:.267,width:2.88},sill:.075});
  f.gate(-30.4,z,-21.169,z,b,platform-b-.312,{pitch:1.491});
 }
 // Folded stair to the club mezzanine, then the entrance platform.
 f.stairs(-27.862,32.641,-27.862,24.865,2.089,grade,b,{count:21});
 f.stairs(-24.957,24.87,-24.957,32.695,2.142,b,platform,{count:21});
 for(const dir of [-1,1]){
  f.handrail(-27.862+dir*1.097,24.831,-27.862+dir*1.097,32.736,b);
  f.handrail(-24.961+dir*1.114,24.848,-24.961+dir*1.114,32.719,platform);
 }
 f.handrail(-28.968,32.757,-26.766,32.757,b);
 f.handrail(-26.103,24.826,-23.811,24.826,platform);
 f.ctr(-26.335,3.553,28.58,.371,7.09,7.553,0xbac0b9,'stone',0,true,true);
 const [x,z]=f.p(-24.37,19.835);
 k.lifts.push({x,z,yaw:f.a+PI,width:2.644,depth:2.71,levels:[grade,b,platform,track].map(r=>k.ground+r),label:'润杨体育馆电梯',floorNames:['1F','2F','3F','4F']});
 for(const v of [-19.39,-2.753,14.863]){
  f.wall(-21.204,v,-27.64,v,.014,7.094,.181,0x939995,'solid',false,true);
  f.wall(-27.71,v,-30.407,v,2.819,b-.201,.197,0x848b8c,'solid',false,true);
 }
 for(const [y,title]of [[grade,'体育俱乐部'],[b,'舞蹈教室']]){
  // Full-height practice mirror with wall bars and a timber foot rail.
  for(const [v,V]of [[-18.681,-3.231],[-1.969,14.113]]){
   f.wall(-21.702,v,-21.702,V,y+.101,y+2.708,.187,0x888577,'mirror',false,true);
   for(let j=0;j<10;j++)f.ctr(-21.828,y+1.41,mix(v,V,(j+.5)/10),.039,2.59,.029,steel,'steel');
   for(const h of [.857,1.175])f.beam(-22.053,y+h,v,-22.053,y+h,V,.029,0xa2815c,'wood','round');
   for(let j=0;j<6;j++){
    const z=mix(v,V,(j+.5)/6);
    f.beam(-21.829,y+.82,z,-22.053,y+.82,z,.023,0xbcbaac);
    f.beam(-22.053,y+.82,z,-22.053,y+1.178,z,.021,0xb6bbbd);
   }
  }
  for(const v of [-22.384,-13.269,-4.171,4.578,13.327]){
   columnV(f,-22.53,y,v,-21.643,y+3.317,v,.324,0xb1aaa0);
   columnV(f,-22.53,y,v,-23.414,y+3.317,v,.335,0xaaa89f);
  }
  f.sign(-29.759,14.969,-27.658,14.969,y+2.764,.283,title,'#efdfc3','#494944');
 }
 for(let j=0;j<12;j++)for(let i=0;i<6;i++){
  const x=-29.38+i*.941,z=-17.436+j*.993;
  f.ctr(x,grade+.028,z,.937,.052,.989,i===0||i===5||j===0||j===11?0xe9a829:0x286ba1,'sport');
 }
 for(let j=0;j<6;j++){
  const x=j%2?-26.45:-28.62,v=1.018+Math.floor(j/2)*3.832;
  f.ctr(x,grade+.021,v,.742,.042,1.924,j%3===0?0x53808e:0x9c4c47,'sport');
  f.beam(x-.353,grade+.132,v-.898,x+.353,grade+.132,v-.898,.106,0x814941,'sport','round');
 }
 // Ducts stay above the activity rooms and clear of the lift shaft.
 ceiling(f,0x343c3b,mezzanine-.233,-25.19,16.347);
 ceiling(f,0x737b7a,platform-.375,-25.19,16.347);
 f.spawn('润杨体育馆 · 体育俱乐部',-28.506,-4.551,grade,-26.765,-14.763,1.386);
 f.spawn('润杨体育馆 · 舞蹈教室',-27.291,13.44,b,-24.898,4.772,b+1.42);
}
export function terraceScene(f){
 undercroft(f);deckStands(f);upperDeck(f);sportsClub(f);
}
