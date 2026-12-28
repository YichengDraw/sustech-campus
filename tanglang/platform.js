import * as T from 'three';
import {frame,texture} from '../gym/frame.js';
import {PI,clamp} from '../center/kit.js';
import {Panels,finish,setInstances,draw} from './mesh.js';
import {directions,doors,stations,baseY} from './line.js';
const grey=0x3e464a,steel=0x8c989e,signal=0xa44480,black=0x202427;
const CN=' "Noto Sans CJK SC","Microsoft YaHei",sans-serif';
function strips(){
 return texture(2048,1024,(ctx,W,H)=>{
  ctx.textAlign='center';ctx.textBaseline='middle';
  function paint(x,y,text,size,c='#24323c'){
   ctx.fillStyle=c;ctx.font='600 '+size+'px'+CN;ctx.fillText(text,x,y);
  }
  for(let s of stations)for(let side of [0,1]){
   const y=(s.i*2+side)*256;
   ctx.fillStyle='#f4f4f0';ctx.fillRect(0,y,2048,256);
   ctx.fillStyle='#813674';ctx.fillRect(0,y+239,2048,16);
   ctx.fillRect(104,y+68,164,116);
   paint(189,y+121,'5',94,'#fff');
   paint(488,y+94,'往 '+directions[side],65);
   paint(488,y+164,side?'To Chiwan':'To Grand Theater',35);
   paint(778,y+128,side?'←':'→',121);
   paint(1517,y+84,s.name,72);
   paint(1517,y+148,s.en,37);
   paint(1167,y+147,s.next[1-side],32);
   paint(1867,y+147,s.next[side],32);
   ctx.strokeStyle='#813674';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(1048,y+201);ctx.lineTo(1986,y+201);ctx.stroke();
   for(let x of [1167,1517,1867]){ctx.fillStyle='#813674';ctx.beginPath();ctx.arc(x,y+201,x===1517?16:10,0,2*PI);ctx.fill();}
  }
 },true,6);
}
function signTexture(map){
 return new T.MeshStandardMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.7,metalness:.026,roughness:.487});
}
export function metroMaterials(k){
 k.mm.routeStrip=signTexture(strips());
 k.mm.smoke=new T.MeshStandardMaterial({transparent:true,depthWrite:false,opacity:.33,metalness:.256,roughness:.133,side:T.DoubleSide,forceSinglePass:true,envMapIntensity:.729});
 k.mm.azure=new T.MeshStandardMaterial({transparent:true,depthWrite:false,opacity:.51,metalness:.437,roughness:.123,side:T.DoubleSide,forceSinglePass:true,envMapIntensity:1.26});
 k.mm.bright=new T.MeshStandardMaterial({color:0xffffff,emissive:0xf5f8fa,emissiveIntensity:1.05});
 k.mm.shaft=new T.MeshStandardMaterial({roughness:.392,metalness:.181,side:T.DoubleSide});
 k.mm.stationDeck=new T.MeshStandardMaterial({map:k.mm.tile.map,normalMap:k.mm.tile.normalMap,normalScale:new T.Vector2(.156,.156),roughness:.494,metalness:.082,side:T.DoubleSide});
 k.mm.concourse=new T.MeshStandardMaterial({map:k.mm.tile.map,normalMap:k.mm.tile.normalMap,normalScale:new T.Vector2(.089,.089),roughness:.201,metalness:.193,side:T.DoubleSide,envMapIntensity:1.18});
 k.mm.glowText=new T.MeshBasicMaterial({map:k.atlas.tex,alphaTest:.16,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,toneMapped:false});
}
function header(f,x,X,z,y,h,idx,side,n){
 const u=n*.5,v=1-.25*idx,du=.5,dv=.25;
 const tex=[[u+.001,v-dv+.001],[u+du-.001,v-dv+.001],[u+du-.001,v-.001],[u+.001,v-.001]];
 if(side>0)[X,x]=[x,X];
 f.k.face([f.pt(x,y,z),f.pt(X,y,z),f.pt(X,y+h,z),f.pt(x,y+h,z)],0xffffff,'routeStrip',tex);
}
function glassDoor(){
 const trim=new Panels(),glass=new Panels();
 trim.box(.418,1.168,.01,.836,.062,.024,0x296d47,.298);
 trim.box(.416,1.201,.014,.826,.023,.024,0xf2c041,.248);
 trim.box(.246,1.433,0,.358,.131,.042,0xe0a238,.182);
 trim.face([[.089,1.385,.023],[.14,1.483,.023],[.197,1.385,.023]],black);
 for(let x of [.022,.816])trim.box(x,1.116,0,.044,2.232,.063,x<.5?black:grey,.161);
 for(let y of [.041,2.188])trim.box(.418,y,0,.838,.081,.063,grey,.172);
 trim.box(.428,.215,0,.829,.077,.048,grey,.127);
 glass.quad(.418,1.118,0,.792,2.176,0x628285);
 return [trim.build(),glass.build()];
}
function doorMotion(k,metro){
 const g=new T.Group();g.name='站台屏蔽门';k.group.add(g);
 const [trim,glass]=glassDoor();
 const a=setInstances(g,'门框与防夹标',trim,finish(k,{roughness:.343,metalness:.335}),240);
 const b=setInstances(g,'屏蔽门玻璃',glass,finish(k,{roughness:.123,metalness:.312,opacity:.332,transparent:true,depthWrite:false,forceSinglePass:true,envMapIntensity:.631}),240);
 const tracks=[];
 for(const [i,s] of stations.entries())for(let side of [-1,1]){
  const f=frame(k,s.origin,s.angle);
  tracks.push({f,i,y:s.platform,v:side*(s.rail-1.757),side});
 }
 const m=new T.Matrix4();
 metro.updates.push((lines,time,camera)=>{
  a.count=b.count=0;
  for(const q of tracks){
   const [x,z]=q.f.uv([camera.position.x,camera.position.z]);
   if(Math.abs(x)>176||Math.abs(z)>133)continue;
   const line=lines[q.side>0?0:1],open=line.stop===q.i?line.open:0;
   for(let u of doors){
    if(Math.abs(u-x)>96)continue;
    for(let dir of [-1,1]){
     const p=q.f.p(u+dir*.832*open,q.v-q.side*.069*open);
     m.makeRotationY(q.f.a);m.scale(tmp.set(dir,1,-q.side));m.setPosition(p[0],q.y,p[1]);
     a.setMatrixAt(a.count++,m);b.setMatrixAt(b.count++,m);
    }
   }
  }
  draw(a);draw(b);
 });
 const tmp=new T.Vector3();
}
function barriers(q,s,side,centre=false){
 const k=q.k,y=s.platform,dir=side>0?0:1;
 const v=centre?-side*1.659:side*(s.rail-1.729);
 const m=centre?0x7b7470:grey;
 const A=centre?side:-side;
 const aisle=v+A*1.216;
 const sideFacing=centre?-side:side;
 q.wall(-70.617,v,70.617,v,y+2.228,y+2.626,.217,0xf4f3eb,'shaft',false,false);
 q.wall(-70.618,v+A*.125,70.618,v+A*.125,y+2.213,y+2.246,.036,signal,'solid',false,false);
 k.barrier(q.p(-70.707,v),q.p(70.707,v),y,2.61,.084);
 q.ctr(0,y+.017,v,141.333,.034,.16,0x626b6d,'steel');
 q.ctr(0,y+.009,v+.635*A,141.365,.014,.047,0xd9a136,'read');
 q.ctr(0,y+.005,aisle,141.365,.009,.279,0x737679,'stationDeck');
 for(let i=-1;i<=1;i++)q.ctr(0,y+.013,aisle+.083*i,141.325,.012,.031,0x959a97,'alum');
 if(centre){
  q.wall(-70.61,v,70.61,v,y+.041,y+2.225,.016,0x4a6873,'smoke',false,false);
  q.wall(-70.61,v,70.61,v,y+1.19,y+1.228,.032,0xa09c73,'shaft',false,false);
 }
 for(const [idx,x]of doors.entries()){
  for(const u of [x-.858,x+.858,x+2.278]){
   q.ctr(u,y+1.14,v,.073,2.22,.099,m,'shaft');
  }
  const w=idx===29?70.62:x+3.706;
  q.wall(x+.851,v,w,v,y+.066,y+2.23,.016,0x779193,'smoke',false,false);
  for(let a of [.114,.213,1.12,2.146])q.wall(x+.84,v,w,v,y+a,y+a+.037,.035,m,'shaft',false,false);
  if(!centre){
   const p=v+A*.117;
   header(q,x-1.14,x+1.14,p,y+2.254,.365,s.i*2+dir,sideFacing,1);
   header(q,x+1.14,x+3.42,p,y+2.254,.365,s.i*2+dir,sideFacing,0);
   q.ctr(x,y+2.178,v,.235,.087,.13,0x934538,'line');
   for(let a of [-1,1]){
    q.ctr(x+a*.686,y+.012,v+A*.406,.063,.017,.317,0xefbc3c,'solid');
    q.ctr(x+a*1.09,y+.009,v+A*.853,.106,.016,.149,0xe6cd89,'solid');
   }
  }else if(idx%2===0){
   q.sign(x-1.99,v+A*.118,x+1.99,v+A*.118,y+2.421,.29,'3 站台   备用站台    Platform 3','#443d49','#f1efea');
   q.sign(x+1.99,v+A*.119,x-1.99,v+A*.119,y+2.421,.29,'3 站台   备用站台    Platform 3','#443d49','#f1efea');
  }
 }
 q.wall(-70.61,v,-66.94,v,y+.07,y+2.21,.083,grey,'shaft',false,false);
}
function bench(f,s,x,z,n){
 const {k}=f,b=s.platform;
 const leg=0x606769,body=0xa4afb0;
 const axis=PI*.5-f.a;
 for(let d of [-1,1]){
  f.ctr(x+d*.158,b+.652,z,.055,.307,1.877,body,'steel');
  f.ctr(x+d*.361,b+.301,z,.097,.061,1.878,leg,'steel');
  for(let j=-1;j<=1;j++){
   const v=z+j*.617;
   f.ctr(x+d*.406,b+.434,v,.476,.058,.588,body,'steel');
   f.ctr(x+d*.172,b+.635,v,.049,.438,.589,body,'steel');
   k.seat(f.p(x+d*.435,v),b,d>0?axis:axis+PI,s.name+'站 · 候车',.463);
   for(let h=0;h<3;h++)f.ctr(x+d*.2,b+.573+h*.062,v,.008,.021,.436,0x475153,'shaft');
  }
  for(let v of [-.847,.847]){
   f.beam(x+d*.578,b+.055,z+v,x+d*.139,b+.426,z+v,.034,leg,'steel');
   f.beam(x+d*.106,b+.053,z+v,x+d*.53,b+.438,z+v,.036,leg,'steel');
  }
 }
 k.solidBox(f.p(x,z),b+.366,1.235,.701,1.808,f.a);
 k.shadow(f.p(x,z),b,2.44,2.826,f.a);
 const X=x+2.03*n;
 f.ctr(X,b+1.081,z,.134,2.052,1.068,0x26313b,'shaft',0,false,true);
 f.ctr(X,b+.065,z,.702,.087,1.277,leg,'steel');
 for(let d of [-1,1]){
  const a=X+d*.074,c=0xf8f6ef;
  f.ctr(a,b+1.094,z,.02,1.622,.986,c,'read');
  const t=X+d*.091;
  for(let j=0;j<s.name.length;j++){
   f.sign(t,z+d*.251,t,z-d*.251,b+1.461-j*.334,.287,s.name[j],'#15242a');
  }
  f.sign(t,z+d*.379,t,z-d*.379,b+.502,.173,s.en,'#283a47');
 }
}
function clock(k,f,s){
 const el=document.createElement('canvas');el.width=1024;el.height=384;
 const ctx=el.getContext('2d'),tex=new T.CanvasTexture(el);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const key='arrivals'+s.i;
 k.mm[key]=signTexture(tex);
 let old='';
 const widths=s.i?[0]:[-.255,.255];
 for(let c of s.cx)for(let x of [-47.04,-13.1,13.1,47.04]){
  const z=c+(s.i?0:.19);
  f.ctr(x,s.platform+2.896,z,.244,.623,1.538,0x273033,'shaft');
  f.posts(x,z,s.platform+3.108,s.platform+4.263,.046,grey,false);
  for(let sign of [-1,1]){
   const P=f.pt,u=x+sign*.126,a=z+sign*.727,b=z-sign*.727;
   k.face([P(u,s.platform+2.628,a),P(u,s.platform+2.628,b),P(u,s.platform+3.165,b),P(u,s.platform+3.165,a)],0xffffff,key,[[0,0],[1,0],[1,1],[0,1]]);
  }
 }
 return (lines,time,camera)=>{
  const d=Math.hypot(camera.position.x-s.origin[0],camera.position.z-s.origin[1]);if(d>119)return;
  const rows=lines.map(line=>{
   if(line.stop===s.i)return line.phase>19?'即将发车':'列车已到站';
   const q=Math.ceil(line.wait(s.i));
   return q<=13?'正在进站':Math.floor(q/60)+' 分 '+String(q%60).padStart(2,'0')+' 秒';
  });
  const text=rows.join('|');if(text===old)return;old=text;
  ctx.fillStyle='#141e26';ctx.fillRect(0,0,1024,384);
  const txt=(x,y,t,size,c,right=false)=>{
   ctx.fillStyle=c;ctx.textBaseline='middle';ctx.textAlign=right?'right':'left';
   ctx.font='600 '+size+'px'+CN;ctx.fillText(t,x,y);
  };
  ctx.fillStyle='#864378';ctx.fillRect(0,0,1024,83);
  txt(35,42,'5 号线  LINE 5',47,'#fff');
  txt(985,42,s.name+'   '+s.en,48,'#fff',true);
  for(let j=0;j<2;j++){
   txt(43,158+149*j,'往 '+directions[j],72,'#ecf3fa');
   txt(978,158+149*j,rows[j],68,'#ffbd5a',true);
  }
  ctx.fillStyle='#496068';ctx.fillRect(42,229,932,3);tex.needsUpdate=true;
 };
}
export function platforms(k,metro){
 doorMotion(k,metro);
 for(const s of stations){
  const f=frame(k,s.origin,s.angle);k.zone='S'+s.i+'-train';
  for(const d of [-1,1]){barriers(f,s,d);if(s.i)barriers(f,s,d,true);}
  for(const z of s.cx){
   for(let d of [-1,1]){
    bench(f,s,d*43.213,z,d);bench(f,s,d*55.613,z,d);bench(f,s,d*8.47,z,d);
    const x=d*70.56;
    f.rail(x,z-4.183,x,z+4.183,s.platform,1.27,{glass:true});
    f.ctr(x,s.platform+1.057,z,.134,.297,1.923,grey,'shaft');
    for(let a of [-1,1])f.sign(x+.074*a,z+.912*a,x+.074*a,z-.912*a,s.platform+1.063,.212,'站台尽头  End of platform','#fff','#273136');
   }
  }
  metro.updates.push(clock(k,f,s));
  f.spawn(s.name+'站 · 往大剧院',-11.4,s.rail-3.258,s.platform,-6.18,s.rail-1.016,s.platform+1.584);
  f.spawn(s.name+'站 · 往赤湾',11.4,3.258-s.rail,s.platform,6.18,1.016-s.rail,s.platform+1.493);
 }
}
