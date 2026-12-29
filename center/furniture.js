import {deskRail,trackLight} from './northReading.js';
import {club} from './club.js';
// Original fixtures drawn from the public room photographs. The spine patterns,
// screens and printed material are generated locally and contain no copied books.
import * as T from 'three';
import {fronds} from './foliage.js';
import {PI,TAU,rad,shift,at,distance,p3,arc,seedRand,yaw,boxRing,contains,edgeLoop} from './kit.js';
import {AL,CH,WOOD,partition,furnitureBase,rail,curtain,recLight} from './parts.js';
const metal=0x45494d,lacquer=0xededeb;
function clothShell(k){
 // Hot-formed study seat. The flared upper lip and shallow lumbar curve are
 // continuous along the back, turning into a cantilevered seat at the front.
 const p=[],u=[],idx=[],n=7,sections=[
  [-.238,.412,.426],[-.241,.435,.441],[-.218,.461,.454],[-.145,.462,.457],[.015,.443,.467],
  [.137,.446,.448],[.187,.48,.422],[.201,.532,.409],[.208,.61,.417],[.237,.734,.45],[.273,.806,.442],[.285,.835,.403]
 ];
 for(let j=0;j<sections.length;j++){
  const [z,y,w]=sections[j];
  for(let i=0;i<=n;i++){
   const t=i/n*2-1,q=t*t,r=j*(n+1)+i;
   p.push(t*w/2,y+q*(j<7?.021:-.012),z-q*(j<6?.015:.063));u.push(i/n,j/(sections.length-1));
   if(j&&i)idx.push(r-n-2,r-1,r,r-n-2,r,r-n-1);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));
 g.setIndex(idx);g.computeVertexNormals();k.geos.shell=g;
 k.mm.seat=k.mm.read.clone();k.mm.seat.side=T.DoubleSide;k.mm.seat.roughness=.47;
 k.mm.seat.onBeforeCompile=k.mm.read.onBeforeCompile;k.mm.seat.customProgramCacheKey=k.mm.read.customProgramCacheKey;
 const legs=[],normals=[],ids=[];
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const bot=[sx*.192,.015,sz*.191],top=[sx*.157,.431,sz*.142],sides=6;
  const first=legs.length/3;
  for(let level=0;level<2;level++){
   const [x,y,z]=level?top:bot;
   for(let i=0;i<sides;i++){
    const dx=Math.cos(i*TAU/sides),dz=Math.sin(i*TAU/sides),r=level?.017:.013;
    legs.push(x+dx*r,y,z+dz*r);normals.push(dx,0,dz);
   }
  }
  for(let i=0;i<sides;i++){
   const a=first+i,b=first+(i+1)%sides;ids.push(a,a+sides,b,a+sides,b+sides,b);
  }
 }
 const fr=new T.BufferGeometry();
 fr.setAttribute('position',new T.Float32BufferAttribute(legs,3));fr.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 fr.setIndex(ids);k.geos.chairbase=fr;
}
function books(k,lit=false){
 const c=document.createElement('canvas'),r=seedRand(lit?39:495);
 c.width=2048;c.height=1024;
 const g=c.getContext('2d',{alpha:false});
 g.fillStyle=lit?'#ffeed0':'#463a32';g.fillRect(0,0,c.width,c.height);
 const hues=['#543833','#503d31','#86533a','#644431','#8b5d47','#605b48','#454d4b','#3c4d56','#80594f','#d6cfbc','#dde2dd','#40372e','#526879','#3d495d','#6e4840','#98563c','#688178','#786452','#66534c','#6d7161','#bbb194','#955345','#a06e34','#a6ac9b','#925943','#d9c6ae','#bfa372'];
 const w=c.width/6,h=c.height/6;
 for(let y=0;y<6;y++)for(let j=0;j<6;j++){
  const u=j*w,v=y*h,z=v+h;
  const g0=g.createLinearGradient(0,v,0,z);
  g0.addColorStop(0,lit?'#fbf6e5':'#241f1b');
  g0.addColorStop(.2,lit?'#fffef5':'#443829');
  g0.addColorStop(.86,lit?'#fffbea':'#3e3328');
  g0.addColorStop(1,lit?'#d7cca6':'#23170f');
  g.fillStyle=g0;g.fillRect(u,v,w,h);
  let x=u+4,base=.57+r()*.195;
  if(lit)x+=r()*82;
  if(lit&&y===0)x+=34;
  while(x+w*.05<u+w-6){
   if(lit&&r()<.068)x+=48+r()*97;
   const bw=Math.min(w*.11,6+r()*13+r()*9),bh=h*(base+(lit?.106:.21)*r()),lean=r()<.096?.12+r()*.087:(r()-.5)*.027;
   if(x+bw+bh*lean>u+w-4)break;
   g.save();g.translate(x,z-1);g.transform(1,0,-lean,1,0,0);
   g.fillStyle='#181717';g.fillRect(.3,-bh,bw-.2,bh);
   g.fillStyle=hues[Math.floor(r()*hues.length)];g.fillRect(.9,-bh+.3,bw-1.5,bh-1);
   g.fillStyle='rgba(255,247,221,.26)';g.fillRect(1,-bh+.6,1.1,bh-1.7);
   g.fillStyle='rgba(0,0,0,.26)';g.fillRect(bw-1.8,-bh+.6,1.3,bh-.9);
   g.fillStyle=r()<.14?'#202427':'#f8e9bc';
   if(r()<.58)for(let i=0;i<2;i++)g.fillRect(1,-bh+3+i*3,bw-2,1.4);
   const digits=3+Math.floor(r()*10),sz=Math.min(bw-3,(bh-34)/digits);
   for(let i=0;i<digits;i++){
    const y=-bh+13+i*sz;
    g.fillRect(bw*.5-sz*.34,y,sz*.64,1);
    g.fillRect(bw*.5-sz*.13,y+1,1,sz*.56);
    if(r()<.7)g.fillRect(bw*.5-sz*.26,y+sz*.43,sz*.5,1);
   }
   if(r()<.93){
    g.fillStyle=r()<.84?'#e2d9be':'#b4442b';g.fillRect(.4,-22,bw-.6,15);
    g.fillStyle='#535652';for(let i=0;i<3;i++)g.fillRect(bw*.21,-19+i*3.5,bw*.59-1.7*r(),.9);
   }
   g.restore();x+=bw+bh*Math.max(0,lean)+.25;
  }
  const foot=g.createLinearGradient(0,z-14,0,z);
  foot.addColorStop(0,'rgba(0,0,0,0)');foot.addColorStop(1,'rgba(0,0,0,.57)');
  g.fillStyle=foot;g.fillRect(u,z-14,w,14);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=5;
 const m=k.mm.read.clone();m.map=tex;m.roughness=.78;
 m.emissiveMap=tex;m.emissive.setHex(lit?0xfff1cc:0xffe7ca);m.emissiveIntensity=lit?1.02:.19;
 k.mm[lit?'litbooks':'books']=m;
}
function carpet(k){
 const c=document.createElement('canvas');c.width=c.height=512;
 const ctx=c.getContext('2d',{alpha:false}),r=seedRand(422),d=ctx.createImageData(512,512);
 const dyes=[0,.009,-.016,.023,-.043,.038,-.022,.008,.036,-.014,.007,-.034,.005,-.019,.018,.002];
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const tx=x>>7,tz=y>>7,i=tz*4+tx,t=(tx+tz)%2?x:y;
  const m=(x%128===0||y%128===0)?-.112:0;
  const f=245*(.924+dyes[i]+m+r()*.104+.029*Math.sin(t*1.83)+.027*Math.sin(t*.19));
  const a=(512*y+x)*4;
  d.data[a]=f;d.data[a+1]=f*.99;d.data[a+2]=f*.97;d.data[a+3]=255;
 }
 ctx.putImageData(d,0,0);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=5;
 const base=k.mm.textile;
 k.mm.carpet=base.clone();k.mm.carpet.map=t;k.mm.carpet.onBeforeCompile=base.onBeforeCompile;k.mm.carpet.customProgramCacheKey=base.customProgramCacheKey;
 k.mm.carpet.side=T.DoubleSide;
}
export function furnish(k){
 clothShell(k);carpet(k);
 if(!k.boundVolumes&&typeof document!=='undefined'){books(k,false);books(k,true);}
 k.geos.covers=new T.PlaneGeometry();
 k.geos.circle=new T.TorusGeometry(.5,.044,7,24);
 k.geos.face=new T.CircleGeometry(.5,32);
}
export function carpetArea(k,r,y,c=0xbdbbb4,holes=[]){
 k.slab(r,y+.007,0,c,'carpet',holes,{collision:false,cast:false,uv:.412});
}
export function chair(k,p,y,rot,opt={}){
 const {col=0xededea,frame=0x928f82,label='坐下阅读',scale=1,collision=true,swivel=false}=opt;
 const special=k.study?.variant(p,y);
 k.primitive(special?special+'Chair':'shell',p,y,scale,scale,scale,col,'seat',rot);
 if(swivel){
  k.cyl(p,y+.232,.037,.409,0x5a5f62,'alum',false,false,'tube');
  for(let i=0;i<5;i++){
   const t=rot+i*TAU/5;k.box(shift(p,t,.134,0),y+.038,.272,.033,.034,0x545754,'alum',t);
  }
 }else k.primitive(special?special+'Legs':'chairbase',p,y,scale,scale,scale,special==='lounge'?0x303332:special==='hall'?0x8e938c:frame,'alum',rot);
 k.shadow(p,y,.96*scale,.92*scale,rot);
 if(collision)k.solidBox(shift(p,rot,0,.042),y+.321*scale,.411*scale,.642*scale,.364*scale,rot);
 k.seat(p,y,-rot,label,.456*scale);
}
export function lounge(k,p,y,rot,col=0xa94840,label='在沙发上休息',shape=0){
 if(k.study&&p[0]>-207&&p[0]<-162&&p[1]<-2&&p[1]>-50)return club(k,p,y,rot,col,label);
 const pt=(x,z)=>shift(p,rot,x,z);
 k.shadow(p,y,1.69,1.65,rot);
 k.cyl(p,y+.164,.058,.298,CH,'alum',false,false,'tube');
 for(let i=0;i<3;i++)k.box(p,y+.041,.785,.051,.035,0x64605b,'alum',rot+i*PI/3);
 k.primitive('smooth',p,y+.353,.92,.244,.922,0xbab5a8,'textile',rot);
 k.primitive('smooth',pt(0,-.036),y+.393,.828,.18,.854,col,'textile',rot);
 const angle=new T.Quaternion().setFromEuler(new T.Euler(.237,rot,0,'YXZ'));
 k.primitive('smooth',pt(0,.293),y+.678,.97,.828,.222,0xcbcac0,'textile',angle);
 k.primitive('smooth',pt(0,.236),y+.697,.928,.756,.217,col,'textile',angle);
 for(const s of [-1,1])k.primitive('smooth',pt(s*.332,.056),y+.571,.173,.343,.649,col,'textile',rot);
 k.solidBox(p,y+.364,.764,.728,.711,rot);k.seat(p,y,-rot,label,.44);
}
export function coffee(k,p,y,r=.432,h=.52,c=0xd8c8af){
 k.cyl(p,y+.031,r*.54,.061,0x6d6f6a,'alum',false,false,'round');
 k.cyl(p,y+h/2,.037,h,0x90918c,'alum',false,false,'tube');
 k.cyl(p,y+h,r,.06,c,'desk',false,false,'disc');
 furnitureBase(k,p,y,1.8*r,1.8*r,0,h+.03);
}
export function monitor(k,p,y,rot,off=false){
 const P=(x,z)=>shift(p,rot,x,z);
 k.box(p,y+.018,.239,.034,.169,metal,'read',rot);
 k.box(P(0,-.04),y+.136,.053,.238,.042,metal,'read',rot);
 k.box(P(0,-.039),y+.322,.568,.339,.044,0x242526,'read',rot);
 k.box(P(0,-.014),y+.33,.542,.303,.012,off?0x17191a:0x8daeb6,'read',rot);
 if(!off){
  k.box(P(0,-.006),y+.448,.526,.042,.009,0x226b6a,'read',rot);
  k.box(P(0,-.006),y+.326,.29,.093,.009,0xf2e8d8,'desk',rot);
 }
 k.box(P(-.031,.231),y+.017,.368,.029,.115,0x323437,'read',rot);
 k.primitive('smooth',P(.209,.224),y+.025,.057,.048,.094,0x303034,'read',rot);
}
export function volume(k,p,y,rot,col=0x417983,w=.173,d=.242,h=.032){
 if(k.stationery&&k.zone==='rooms')return k.stationery.looseCopy(k,p,y,rot,col,w,d,h);
 const P=x=>shift(p,rot,x,0);
 k.box(p,y+h*.5,w-.016,h*.81,d-.009,0xe4dfce,'desk',rot);
 k.box(P(-w*.5+.0035),y+h/2,.011,h,d,col,'desk',rot);
 for(const side of [1,-1])k.box(p,y+h*.5+side*h*.457,w,.003,d,col,'desk',rot);
 k.box(shift(p,rot,.013,-.071),y+h+.001,w*.61,.003,d*.121,0xe7d8b5,'desk',rot);
}
export function smallItems(k,p,y,rot,salt=0){
 const P=(x,z)=>shift(p,rot,x,z);
 const r=k.rand(),theme=[0x507881,0xa7513e,0x6c8c70,0x816749,0x8d8c74,0x233a51];
 if(k.study?.reserve(p,y)){
  if(r>=.25&&r<.56){k.rand();if(r<.39)k.rand();}
  else if(r>=.56)for(let j=0;j<4;j++)k.rand();
  if(k.rand()<.55)k.rand();return;
 }
 const detail=k.zone==='rooms'&&k.stationery;
 if(r<.25&&detail)detail.computer(k,p,y,rot,r<.07?0x2b3136:r<.167?0x797f83:0xaeb5b4);
 else if(r<.25){
  const mat=r<.09?0x202328:0x878e90;
  k.box(p,y+.008,.324,.016,.223,mat,'alum',rot);
  k.box(P(0,.017),y+.018,.285,.005,.106,0x393b3e,'alum',rot);
  k.box(P(0,.088),y+.018,.108,.004,.039,0xa09e98,'alum',rot);
  const tilt=new T.Quaternion().setFromEuler(new T.Euler(-.218,rot,0,'YXZ'));
  k.box(P(0,-.128),y+.115,.324,.218,.012,mat,'alum',tilt);
  k.box(P(0,-.121),y+.118,.297,.187,.008,0xc3d8dd,'desk',tilt);
 }else if(r<.56){
  volume(k,p,y,rot-.14,theme[Math.floor(k.rand()*theme.length)]);
  if(r<.39)volume(k,p,y+.034,rot+.08,theme[Math.floor(k.rand()*theme.length)]);
 }else if(detail){
  for(let j=0;j<4;j++)k.rand();
  detail.notes(k,p,y,rot);
 }else{
  k.box(p,y+.004,.219,.008,.288,0xe9e4da,'desk',rot+.038);
  for(let j=0;j<4;j++)k.box(P(-.006,-.105+.017*j),y+.0085,.146+k.rand()*.039,.0025,.0028,0xb7ada1,'read',rot);
  k.box(P(.129,.026),y+.005,.009,.009,.167,0x345a66,'read',rot+.135);
 }
 if(k.rand()<.55){
  const q=P(.248,-.108),col=theme[Math.floor(k.rand()*theme.length)];
  if(detail)return detail.flask(k,q,y,rot,col);
  k.cyl(q,y+.084,.037,.168,col,'desk',false,false,'tube');
  k.cyl(q,y+.17,.038,.023,0xe1e2d6,'desk',false,false,'tube');
 }
}
export function table(k,p,y,rot,n=2,opt={}){
 const {width=n*1.026,depth=1.19,top=.756,sides=[-1,1],lamps=true,screen=false,frame=0x716a5d,color=0xe2d9bf,material='desk',seats=true,chairColor=0xe9e5d7,label='坐下阅读',props=.37,modesty=false,partitioned=false,offset=.306,seatSize=1,swivel=false}=opt;
 const P=(x,z=0)=>shift(p,rot,x,z);
 if(k.study?.variant(p,y))k.study.top(k,p,y,rot,width,depth,top);
 else k.box(p,y+top-.025,width,.05,depth,color,material,rot);
 const legCount=Math.max(1,Math.round(width/2.2));
 for(let i=0;i<=legCount;i++){
  const x=(width-.127)*(i/legCount-.5);
  if(modesty)k.box(P(x),y+top*.5,.059,top-.05,depth-.08,0xcbac82,'wood',rot);
  else for(const s of [-1,1])k.box(P(x,s*(depth*.5-.061)),y+top*.5,.055,top-.05,.054,frame,'alum',rot);
  if(i<legCount)k.box(P(x+(width-.127)/(2*legCount)),y+top-.092,(width-.15)/legCount,.104,.11,frame,'read',rot);
 }
 if(modesty)k.box(p,y+top*.5,width-.14,top*.78,.045,0xb79572,'wood',rot);
 if(partitioned)k.box(p,y+top+.176,width-.044,.351,.027,0xc4d2cc,'read',rot);
 if(lamps&&k.study?.variant(p,y)==='lounge')deskRail(k,p,y+top,rot,width);
 else if(lamps){
  const lampY=y+top+.49;
  k.box(p,lampY,width-.069,.048,.131,lacquer,'desk',rot);
  k.box(p,lampY-.027,width-.107,.019,.117,0xffedc4,'lamp',rot);
  for(let i=0;i<=Math.max(1,Math.round(width/1.8));i++){
   const x=(width-.2)*(i/Math.max(1,Math.round(width/1.8))-.5);
   k.box(P(x),lampY-.241,.028,.48,.068,lacquer,'read',rot);
   k.box(P(x),y+top+.026,.144,.049,.126,0xc6c9c5,'read',rot);
   k.box(P(x),y+top+.052,.064,.003,.046,0x3a3f43,'read',rot);
  }
 }
 furnitureBase(k,p,y,width,depth,rot,top);
 const colors=Array.isArray(chairColor)?chairColor:[chairColor];
 for(const side of sides){
  for(let i=0;i<n;i++){
   const x=((i+.5)/n-.5)*width,angle=rot+(side===1?0:PI),z=side*(depth*.5+offset);
   if(seats)chair(k,P(x,z),y,angle,{scale:seatSize,col:colors[Math.floor(k.rand()*colors.length)],frame,label,swivel});
   if(screen)monitor(k,P(x,side*(depth*.5-.422)),y+top,angle,k.rand()<.33);
   else if(k.rand()<props)smallItems(k,P(x,side*(depth*.5-.244)),y+top,angle);
   else if(seats&&k.study&&/^(坐下阅读|安静学习|在书库查阅|在研习大厅阅读)$/.test(label)){
    // Only clear places inside Yidan. The lamp, shared desk decorations
    // and the working readers keep their original positions.
    const s=k.seating[k.seating.length-1],location=P(x,side*(depth*.5-.244));
    if(s.x>-209.7&&s.x<-165&&s.z>-62&&s.z<-9&&!k.study.reserve(location,y+top)){
     const floorY=k.ground+y;
     s.readingDesk=true;
     s.posture={floorY,kneeY:floorY+top-.099,deskY:floorY+top,deskEdge:offset};
    }
   }
  }
 }
}
export function shelf(k,p,y,rot,w=5.41,opt={}){
 const {height=2.18,depth=.596,lit=false,ends=true,back=0x89735e,frame=lit?0xc3a77b:0xa8967e,shelves=true,collision=true,bays=6}=opt;
 const P=(x,z=0)=>shift(p,rot,x,z);
 const v=height-.153;
 if(lit){
  const subjects=['文学   Literature','艺术   Arts','历史   History','自然   Nature','科学   Science','技术   Technology'];
  for(let id=0;id<bays;id++){
   const x=(id+.5)*w/bays-w*.5;
   const span=w/bays-.048;
   k.box(P(x,depth*.5-.034),y+height-.092,span,.155,.051,0xd9cea7,'desk',rot);
   k.sign(P(x-span*.455,depth*.5-.006),P(x+span*.455,depth*.5-.006),y+height-.092,.087,subjects[id%subjects.length],'#fff5dc','#39888d',47);
  }
 }
 k.box(p,y+height*.5,w,height-.09,.091,back,'read',rot);
 k.box(p,y+.058,w,.116,depth-.064,0x6c6253,'read',rot);
 k.box(p,y+height-.026,w+.02,.052,depth+.037,frame,'desk',rot);
 for(let j=0;j<=bays;j++){
  const x=(w-.042)*(j/bays-.5);
  k.box(P(x),y+height/2,j===0||j===bays?.044:.025,height,depth,frame,'desk',rot);
 }
 for(let j=1;j<=6;j++){
  k.box(p,y+.104+v*j/6-.009,w,.027,depth,frame,'desk',rot);
  if(lit)k.box(P(0,depth*.5-.054),y+.104+v*j/6-.026,w-.076,.018,.06,0xfff1d1,'lamp',rot);
 }
 for(const side of ends?[-1,1]:[1]){
  if(shelves&&k.editions)k.editions(p,y+.104+v/2,rot+(side===1?0:PI),w-.042,v,depth,lit,k.blend(0xf9f8ee,.046));
  else if(shelves)k.primitive('covers',P(0,side*(depth*.5-.052)),y+.104+v/2,w-.024,v,1,k.blend(0xebe8d9,.092),lit?'litbooks':'books',rot+(side===1?0:PI));
 }
 if(collision)furnitureBase(k,p,y,w,depth,rot,height);
}
export function notice(k,a,b,y,text,opt={}){
 const {h=.334,d=.066,c=0x383a36,txt='#fff6e7',bg='#34413d',light=false,fs=46}=opt;
 k.wall(a,b,y-h/2,h,d,c,'read');
 k.sign(at(a,b,.019,d/2+.009),at(a,b,.981,d/2+.009),y,h*.86,text,txt,bg,fs);
 if(light)k.wall(a,b,y+h/2+.031,.019,.13,0xffefda,'lamp');
}
export function overhead(k,p,y,rot,text,w=2,h=.335,suspension=.62){
 const P=x=>shift(p,rot,x,0);
 for(const x of [-.36,.36])k.box(P(x*w),y+h/2+suspension*.5,.017,suspension,.019,0x423d38,'alum',rot);
 notice(k,P(-w*.5),P(w*.5),y,text,{h,c:0x49382d,bg:'#d6bb9c',txt:'#3e3027'});
 k.sign(shift(p,rot,w*.48,-.04),shift(p,rot,-w*.48,-.04),y,h*.87,text,'#3e3027','#d6bb9c',46);
}
export function plant(k,p,y,h=1.32,col=0x426636){
 const r=.147*h;
 k.cyl(p,y+.156*h,r,.31*h,0xe0d7c7,'read',false,false,'round');
 k.cyl(p,y+.317*h,.98*r,.024,0x605341,'read',false,false,'round');
 fronds(k,p,y,h,col);
 k.shadow(p,y,h*.66,h*.66);
 if(h>.97)k.solidBox(p,y+h*.204,r*2,h*.409,r*2);
}
export function ceiling(k,outline,holes,y,opt={}){
 const {pitch=2.94,drop=.21,base=0xd4d0c9,width=2.52,color=0x716963,grid=true}=opt;
 const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs);
 const zmin=Math.min(...zs),zmax=Math.max(...zs);
 k.slab(outline,y-drop,.081,base,'floor',opt.pierce?[...holes,...opt.pierce]:holes,{cast:false,collision:false,under:base,side:'read'});
 const check=p=>contains(outline,p)&&!holes.some(v=>contains(v,p));
 for(let z=zmin+1.36;z<zmax;z+=pitch){
  for(let x=xmin+width*.5;x<xmax;x+=width){
   const p=[x,z];
   if(!check([x-width*.5,z])||!check([x+width*.5,z])||!check(p))continue;
   const free=!opt.pierce||!opt.pierce.some(r=>contains(r,p)||contains(r,[x-width*.47,z])||contains(r,[x+width*.47,z]));
   const inline=opt.northRoom&&x> -194.11&&z> -22.06&&x<(z< -18.?-168.52:z< -16.?-170.91:-173.55);
   const lit=k.rand()<.69&&free;
   if(opt.service&&x< -196.5&&z> -35.31&&free){
    k.box(p,y-drop-.093,width,.038,.144,0x252524,'alum');
    k.box(p,y-drop-.113,width,.008,.114,0x131414,'rubber');
    if(lit){
     k.box(p,y-drop-.122,width*.529,.014,.106,0x585555,'alum');
     k.box(p,y-drop-.132,width*.492,.009,.081,0xf6f4ec,'lamp');
    }
   }else if(inline&&free)trackLight(k,p,y-drop,lit);
   else{
    if(grid&&free)k.box(p,y-drop-.093,width,.038,.109,color,'alum');
    if(lit)k.box(p,y-drop-.112,width*.795,.016,.065,0xf8f6e9,'lamp');
   }
   if(k.rand()<.081&&free){
    const vx=inline?x-.545:x;
    k.box([vx,z+.47],y-drop-.092,.491,.03,.432,0x585955,'alum');
    for(let i=0;i<6;i++)k.box([vx,z+.291+i*.069],y-drop-.11,.459,.023,.033,0xb7b6af,'alum');
   }
  }
 }
}
