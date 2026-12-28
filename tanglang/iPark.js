/*
 * 南山智园. See README and tools/iEye.py for references.
 * A, B, C and the later D towers all use different perimeter sections.
 * Corresponding vertices at each storey keep the inclined skin continuous.
 */
import {distance,at,p3,mix,positive,edgeLoop,yaw,seedRand} from '../center/kit.js';
import {frame} from '../gym/frame.js';
import {faceFrame,expand,planAngle,terrace} from './highrise.js';
import {officePlan,officeRoof,officeFoyer,officeFinish,officeEdge} from './innovation.js';
import {shade} from './mesh.js';

const blocks=[
 [364840104,'A1',8,33.3],[535403488,'A2',10,40.8],[364840106,'A3',12,48.3],
 [639319952,'A4',16,63.3],[639319953,'A5',16,63.3],[639319954,'A7',16,63.3],
 [364840103,'B1',24,94.8],[1425708858,'B2',10,41.2],[639319958,'B2',4,18.2],
 [661156630,'C1',24,94.8],[661156631,'C2',24,94.8],[661156632,'C3',24,94.8],
 [1187613467,'D1',24,101],[1187613471,'D2',24,101],[1187613470,'D3',24,101]
];
export const innovationKeys=[...blocks.map(o=>o[0]),1187613468,1187613469].map(String);
const wall=0x515e66,silver=0xa8b0b1,light=0xd6dcdd,baseMetal=0x345261,grey=0x737d82;
const area=(name)=>name[0]==='A'?(name<'A4'?'A南':'A北'):name[0];
const clamp=x=>Math.max(0,Math.min(1,x));
const cw=p=>positive(p)?p.slice().reverse():p.slice();
const scaled=(loop,origin,f)=>loop.map(q=>at(origin,q,f));
function smooth(p,cycles=1){
 // Preserve long straight façades and only round the returns.
 let z=p;
 for(let j=0;j<cycles;j++){
  const r=[];
  edgeLoop(z,(a,b)=>{
   const l=distance(a,b),s=Math.min(.235,1.65/l);
   if(l>2.906)r.push(at(a,b,s),at(a,b,1-s));
   else r.push(at(a,b,.5));
  });z=r;
 }
 return z;
}
function contour(d,id){
 let path=d.footprint;
 if(id==='D1')path=terrace([[606.48,123.61],[680.2,103.14],[649.84,172.05]],17.16,9);
 else if(id[0]==='D')path=smooth(path,2);
 else if(id[0]==='C')path=terrace(path,4.72,5);
 else if(id[0]==='A')path=smooth(path,2);
 else path=smooth(path,id==='B1'?2:1);
 return cw(path);
}
function blockProfile(d,name,n,h,under,datum){
 const c=d.center,footprint=contour(d,name),first=name[0],
 A=first==='A',C=first==='C',D=first==='D',B1=name==='B1',low=name==='B2'&&n===4;
 const wallTop=h-(D?5.433:C?2.323:B1?2.263:low?.573:1.402);
 const firstHeight=D?5.86:B1||C?5.641:5.362;
 const step=(wallTop-firstHeight)/(n-1);
 const shell=f=>{
  const t=f/n;
  let sf=1;
  if(A)sf=f<=3?mix(.86,1,f/3):mix(1,.901,(f-3)/(n-3));
  if(B1)sf=1+.021*Math.sin(Math.PI*t);
  if(C)sf=f<3?mix(.944,1,f/3):f<=19?1:1-.088*((f-19)/5)**1.5;
  if(D)sf=(name==='D1'?1.04:.971)+.024*t;
  let loop=scaled(footprint,c,sf);
  if(C&&f>18){
   const dr=clamp((f-18)/6);
   loop=loop.map(([x,z])=>[x+.586*dr,z+1.742*dr]);
  }
  return loop;
 };
 const level=f=>datum+(f===0?0:firstHeight+step*(f-1));
 return {d,name,n,h,under,datum,low,c,first,A,C,D,B1,level,shell,wallTop:datum+wallTop,top:datum+h};
}
function glazing(city,t){
 const {d,name,n,under,datum,level,shell,A,C,D,B1,low}=t;
 let grades=[0,1,n];
 if(A)grades=[0,1,3,n];
 if(B1)grades=[0,1,11,n];
 if(C)grades=[0,1,3,18,21,23,n];
 if(D)grades=[0,1,3,n];
 const orig=shell(0),g=city.near(area(name)+' · 街道',t.c,211);
 if(under<datum-.03)city.wall(orig,under,datum,1,0,0x676f71,{close:false});
 const design=shell(3),slot=design.map((p,i)=>{
  const L=distance(p,design[(i+1)%design.length]);
  return {pitch:L,count:Math.max(1,Math.round(L/(D?2.576:2.839)))};
 });
 const coords=[0];slot.forEach(({count})=>coords.push(count+coords.at(-1)));
 for(let q=0;q<grades.length-1;q++){
  const f=grades[q],j=grades[q+1],p=shell(f),w=shell(j),y=level(f),Y=level(j);
  const start=city.outer.p.length/3;
  edgeLoop(p,(a,b,i)=>{
   const A0=w[i],B=w[(i+1)%w.length];
   const {pitch,count}=slot[i];
   const mode=f===0?10:D?(pitch<5?17:16):(C||A?14:15);
   if(!f&&t.public?.face===i){officeEdge(city,t,a,b,A0,B,y,Y);return;}
   city.edge(a,b,y,Y,j-f,mode,f===0?baseMetal:silver,{A:A0,B,repeat:count,u:coords[i],v:f,seed:19.732*city.current});
   if(!f&&pitch>3.9){
    const face=faceFrame(city.k,a,b);
    for(let m=0;m<count;m+=2){
     const x=face.l*(m/count-.5);
     city.box(face,x,y+1.728,.086,.085,3.439,.225,wall,0,g);
    }
    city.box(face,0,y+.147,.102,face.l,.279,.272,grey,0,g);
   }
  });
  (city.smoothBays??=[]).push([start,city.outer.p.length/3]);
 }
 // Aluminium band visible even with room detail disabled. Other floors use
 // the procedural 3-part bay and real projecting vents inside the near LOD.
 const lineSet=[1,n];
 if(A)lineSet.push(3);
 if(C)lineSet.push(3,18);
 if(!D)for(let f of lineSet){
  const p=shell(f),Y=level(f);
  city.band(p,Y-.108,Y+.071,.235,light,.161);
 }
 if(D){
  city.band(orig,datum+.16,datum+.498,.227,grey,.115);
  city.band(shell(3),level(3)-.166,level(3)+.04,.442,silver,.212);
 }
 if(!D){
  const g2=city.near(area(name)+' · 翻窗',d.center,178);
  const rng=seedRand(129+city.current);
  for(let f=1;f<n;f++){
   const p=shell(f),w=shell(f+1),y=level(f),h=level(f+1)-y;
   edgeLoop(p,(a,b,i)=>{
    const B=w[(i+1)%w.length];
    if(slot[i].pitch<5)return;
    const count=slot[i].count*2;
    for(let m=0;m<count;m++){
     if(rng()>.038)continue;
     const l=at(a,b,(m+.062)/count),r=at(a,b,(m+.928)/count);
     const L=at(w[i],B,(m+.062)/count),R=at(w[i],B,(m+.928)/count);
     const atv=(s,t,shift)=>at(at(l,L,t),at(r,R,t),s,shift);
     const top=y+h*.702,bt=y+h*.317;
     const a0=p3(atv(0,.317,.228),bt),a1=p3(atv(1,.317,.228),bt);
     const a2=p3(atv(1,.702,.022),top),a3=p3(atv(0,.702,.022),top);
     g2.face([a0,a1,a2,a3],[0x1c2a31,0x303e45,0x68808b,0x57717c]);
     g2.face([a0,a1,p3(atv(1,.317,-.023),bt),p3(atv(0,.317,-.023),bt)],0x1a2123);
    }
   });
  }
 }
}

function ventDeck(city,t){
 const {name,d,c,shell,wallTop:y,top,D,C,A,B1,low}=t;
 const p=shell(t.n),f=frame(city.k,c,planAngle(d.footprint));
 const g=city.near(area(name)+' · 屋面',c,D?519:392);
 const s=f=>scaled(p,c,f);
 // Ventilation and recessed perimeter tracks on the towers facing the school.
 if(t.public&&A)return officeRoof(city,t,p,g);
 city.cap(p,y,D?0x555f60:0xb1b6b1,true,true);
 if(!D){
  city.band(p,y-.012,top,.247,light,.044);
  city.band(p,top-.114,top+.027,.416,silver,.147,0,g);
  if(C){
   const q=expand(p,-2.3);
   city.band(q,y+.248,y+.324,.18,0x555f63,.0,0,g);
   city.band(q,y+.328,y+.399,.114,light,-.038,0,g);
   for(let n=0;n<2;n++)for(let m=-1;m<=1;m++){
    const x=m*6.19,v=n===0?-4.55:4.55;
    city.box(f,x,y+.394,v,5.337,.827,1.43,grey,0,g);
    city.box(f,x,y+.837,v,5.178,.045,1.38,0x2a3234,0,g);
    for(let z=-2;z<=2;z++)city.box(f,x,y+.868,v+z*.224,5.18,.048,.09,silver,0,g);
   }
   // Slender roof runs stop before the rounded end wall.
   for(const v of [-1,1])city.box(f,0,y+.319,v*6.421,26.11,.492,.472,0xb4b9b7,0,g);
  }else if(!low){
   const count=A?3:B1?2:5,long=A?7.93:8.7;
   const h=A?1.87:B1?2.29:1.52;
   city.box(f,0,y+h*.5,0,count*long+1.206,h,7.257,0x929998,0,g);
   city.box(f,0,y+h+.024,0,count*long+1.31,.137,7.495,0xc0c4c1,0,g);
   for(let i=0;i<count;i++){
    const x=(i-(count-1)*.5)*long;
    city.box(f,x,y+h+.49,0,.79*long,.911,3.08,0xc3c8c5,0,g);
    for(let j=-1;j<=1;j++)city.box(f,x+j*1.677,y+h+.96,0,1.399,.076,2.386,0x6a7274,0,g);
   }
   for(let i=0;i<3;i++)city.box(f,-2.376*i,y+.341,5.16,2.041,.681,1.709,0x758188,0,g);
  }
  for(const [j,i] of [0,Math.floor(p.length/2)].entries()){
   const [x,z]=f.uv(p[i]);city.box(f,x,top+.39,z,.199,.245,.199,0xf2381e,-2.72,g);
   city.box(f,x,top+.164,z,.096,.327,.096,grey,0,g);
  }
  return;
 }
 // A triangulated frame behind the paired roof rails catches rim light.
 const q=s(1.009),r=s(.917),core=s(.41);
 city.band(p,y-.122,y+.387,.633,grey,.093);
 city.band(q,top-.324,top,.347,light,.127);
 city.band(r,top-.22,top-.057,.297,silver,.087,0,g);
 city.band(core,y,top-.52,.264,grey,.017);
 city.cap(core,top-.53,0x739096,true,true);
 edgeLoop(q,(a,b,i)=>{
  const j=(i+1)%q.length,a0=r[i],b0=r[j];
  const n=Math.max(1,Math.ceil(distance(a,b)/4.1));
  for(let l=0;l<n;l++){
   const p1=at(a,b,l/n),p2=at(a,b,(l+1)/n),p3a=at(a0,b0,l/n);
   const u=at(core[i],core[j],(l+.5)/n);
   const left=p3(p1,top-.153),right=p3(p2,top-.153),mid=p3(p3a,top-.21);
   g.bar(left,p3(p1,y+.025),.11,light,4);
   g.bar(mid,p3(p1,y+1.22),.086,silver,4);
   g.bar(left,mid,.102,light,4);
   g.bar(mid,p3(u,top-.652),.107,light,4);
   if((i+l)%2===0)g.bar(right,p3(p1,y+.196),.08,silver,4);
  }
  city.plates.face([p3(a,y+.347),p3(b,y+.347),p3(b,y+.477),p3(a,y+.477)],0xffdcaa,-1.253);
  city.plates.face([p3(a,top-.368),p3(b,top-.368),p3(b,top-.32),p3(a,top-.32)],0xf9f5e9,-3.261);
  if(!(i%7))g.bar(p3(a,top-.118),p3(a,top+.309),.079,0xeb4827,5,-2.21);
 });
}

const faces={
 A1:[225,513],A2:[298,499],A3:[369,447],A4:[364,432],A5:[489,338],A7:[405,382],
 B1:[260,311],B2:[331,198], C1:[427,175],C2:[483,142],C3:[518,96],
 D1:[563,84],D2:[633,202],D3:[687,51]
};
function entrance(city,t){
 if(t.low||t.public?.replace)return;
 const {name,c,datum:y,shell,d}=t,k=city.k;
 const p=shell(0),towards=faces[name],l=distance(c,towards);
 let max=-1,mate;
 edgeLoop(p,(a,b,i)=>{
  const length=distance(a,b);
  if(length<7.8)return;
  const dx=b[0]-a[0],dz=b[1]-a[1],score=(-dz*(towards[0]-c[0])+dx*(towards[1]-c[1]))/(length*l);
  if(score>max){max=score;mate=[a,b,i];}
 });
 if(!mate)return;
 const [a,b,i]=mate,f=faceFrame(k,a,b);
 const w=Math.min(f.l-.741,t.A?11.19:9.57),g=city.near(area(name)+' · 街道',c,215);
 const cap=y+3.679;
 const q=shell(1),r=at(q[i],q[(i+1)%q.length],.5);
 const front=f.uv(r)[1]*.747;
 city.box(f,0,cap,1.881,w+.215,.295,3.934,silver,0,g);
 city.box(f,0,cap-.036,3.881,w+.238,.271,.145,0x5d6a73,0,g);
 city.box(f,0,cap-.162,1.97,w-.215,.042,3.56,0x343e43,0,g);
 for(let i=0;i<7;i++){
  const x=(i-3)*w/7;
  city.box(f,x,cap-.19,1.964,.068,.093,3.756,light,0,g);
  if(i===1||i===5)city.box(f,x+.126,cap-.243,1.865,.121,.052,2.538,0xffeccd,-2.541,g);
 }
 for(const sign of [-1,1])g.bar(f.pt(sign*w*.404,cap+.154,3.577),f.pt(sign*w*.4,cap+1.063,.048),.046,silver,5);
 const width=1.67;
 const level=(q)=>city.k.H(...q)-city.k.ground;
 const entrance=f.p(0,1.92),centre=f.p(0,5.429),side=f.p(4.13,5.429);
 const doorDepth=front+.314;
 city.box(f,0,y+1.68,doorDepth-.098,4.42,3.26,.15,0x3d555e,0,g);
 for(let i=-2;i<=2;i++)city.box(f,i*1.056,y+1.654,doorDepth,.113,3.312,.112,silver,0,g);
 city.box(f,0,y+3.303,doorDepth,4.381,.158,.144,silver,0,g);
 for(const x of [-1.865,-.779,.779,1.865])city.box(f,x,y+1.413,doorDepth+.121,.068,.619,.072,0xcbe0dd,0,g);
 for(const s of [-1,1]){
  city.box(f,2.317*s,y+1.702,doorDepth*.5, .26,3.394,Math.max(.742,doorDepth),light,0,g);
  city.box(f,3.803*s,y+1.467,front+.23,.029,.847,.066,0xffeed1,-1.621,g);
 }
 city.box(f,0,y+.078,doorDepth*.5,4.597,.135,Math.max(1.11,doorDepth+.327),0x787e7c,0,g);
 k.light(f.p(0,2.106),cap-.364,6.68,6.99,0xffe1b6);
 k.visits.push([name+' 门前',[...side,level(side)],[centre,entrance],level(entrance)]);
 if(['A2','B1','C1','D1'].includes(name)){
  const approach=f.p(.278,7.786);
  k.spawn('南山智园'+(t.D?'崇文园区':'')+' · '+name+'栋前',approach,level(approach),c,y+11.4);
 }
 city.zone(area(name)+' · 导视',c,337);
 f.sign(-width*.5,front+.296,width*.5,front+.296,y+4.869,.907,name,'#fbfdff','',69);
}
function annex(city,key,n,h){
 const d=city.map.get(String(key)),y=d.ground-city.k.ground,roof=y+h;
 const p=cw(d.footprint);
 city.include(key,roof);city.wall(p,y-5,y,1,0,grey,{close:false});
 city.wall(p,y,roof,n,5,0xc5c4b6,{cap:0x899192,pitch:3.217});
 city.band(p,roof-.094,roof+.422,.31,0xcacac1,.16);
 const f=frame(city.k,d.center,planAngle(p));city.roof(f,0,0,roof,7.76,4.15,0x90979a,1.77);
}
export function innovationPark(city,autoDoors,raw){
 const towers=[],open=[];
 for(const [key,name,n,h]of blocks){
  const d=city.map.get(String(key)),{k}=city;
  let floor=(name==='A1'?24.95:name==='A2'?28.25:d.ground)-k.ground;
  const low=Math.min(...d.footprint.map(([x,z])=>k.H(x,z)-k.ground));
  const t=blockProfile(d,name,n,h,Math.min(low-.181,floor-.271),floor);
  t.public=officePlan(city,t);
  if(t.public)open.push(t.public);
  towers.push([key,d,t]);
 }
 const finish=officeFinish(city.k,open,raw);
 for(const [key,d,t]of towers){
  city.include(key,t.top,t.shell(3));
  glazing(city,t);ventDeck(city,t);entrance(city,t);detailing(city,t);
  if(t.C)cPodium(city,t,d);
  if(t.public)officeFoyer(city,t,autoDoors);
 }
 annex(city,1187613468,4,15.5);annex(city,1187613469,2,8.2);
 return finish;
}

// Where the plan turns, one metal cap dies into the next instead of leaving
// an open corner at the joints. Each offset is measured in the façade normal.
function detailing(city,t){
 const {name,c,shell,n,level,D,A,B1,C,low}=t;
 const g=city.near(area(name)+' · 分格',c,D?452:341);
 if(!D){
  const offset=A?.154:C?.125:B1?.103:.106;
  const depth=A?.161:C?.182:.127;
  for(let i=2;i<n;i++){
   if((A&&i===3)||(C&&(i===3||i===18)))continue;
   const loop=shell(i),front=expand(loop,offset),back=expand(loop,-.046),y=level(i);
   edgeLoop(front,(a,b,j)=>{
    const h=depth*.52,Y=y+h,B=back[(j+1)%front.length],A=back[j];
    g.face([p3(a,y-h),p3(b,y-h),p3(b,Y),p3(a,Y)],[grey,grey,light,light]);
    g.face([p3(a,Y),p3(b,Y),p3(B,Y),p3(A,Y)],silver);
    g.face([p3(b,y-h),p3(a,y-h),p3(A,y-h),p3(B,y-h)],0x60686c);
   });
  }
 }else{
  const p=shell(0),w=shell(n);
  edgeLoop(p,(a,b,i)=>{
   const count=Math.max(1,Math.round(distance(a,b)/1.471));
   for(let j=0;j<count;j++){
    const f=(j+.5)/count;
    const X=at(a,b,f,.094),Y=at(w[i],w[(i+1)%w.length],f,.094);
    const u=yaw(a,b),F=frame(city.k,X,u),Q=frame(city.k,Y,u);
    const y0=level(0)+.42,y1=level(n);
    for(const s of [-1,1]){
     g.face([F.pt(s*.044,y0,-.141),F.pt(s*.044,y0,.075),Q.pt(s*.044,y1,.075),Q.pt(s*.044,y1,-.141)],s>0?grey:wall);
    }
    g.face([F.pt(-.044,y0,.075),F.pt(.044,y0,.075),Q.pt(.044,y1,.075),Q.pt(-.044,y1,.075)],0xc6caca);
   }
  });
 }
}

function cPodium(city,t,d){
 const {c,datum:y,name}=t,k=city.k,f=frame(k,c,.611);
 // Low sloping green-roof wings below the three repeated rounded towers.
 const plan=[[-9.5,-25.3],[-23.1,-24.9],[-23.2,-18.8],[-25.3,-4.3],[-23.23,-2.33],[-16.1,-1.48],[-6.27,-19.33]];
 const p=cw(terrace(f.q(plan),1.67,2)),roof=y+8.47,g=city.near('C · 裙房',c,359);
 city.wall(p,y-1.17,roof,2,15,0x586770,{pitch:2.757,cap:0x797e68});
 city.band(p,y+4.741,y+4.897,.265,light,.235,0,g);
 city.band(p,roof-.319,roof+.426,.365,silver,.173,0,g);
 city.band(expand(p,-.552),roof-.221,roof+.149,.529,light,.0,0,g);
 for(let i=0;i<2;i++){
  const x=-20.18+i*4.628,z=-18.52,h=roof+.482;
  city.box(f,x,h,z,3.66,.812,5.12,0xbec0be,0,g);
  for(let j=0;j<2;j++){
   city.box(f,x,h+.431,z+1.181-j*2.377,2.435,.104,1.968,0x5d6766,0,g);
   for(let a=-2;a<3;a++)city.box(f,x+.422*a,h+.51,z+1.181-j*2.377,.14,.09,2.,0x959d9c,0,g);
  }
 }
 // The garden wraps the rear edge and falls towards the entry service lane.
 const lawn=[[-23.82,-14.97],[-16.8,-13.54],[-18.79,-3.836],[-24.192,-5.016]];
 g.face(lawn.map(([x,z])=>f.pt(x,roof+.151,z)),0x719145);
 const line=(u,v,s)=>f.pt(-24.52-.628*s,roof+.16-u*3.928,-17.018+v*11.968+u*2.568);
 g.face([line(0,0,0),line(1,0,1),line(1,1,1),line(0,1,0)],0x718846);
 const rng=seedRand(947+city.current);
 for(let j=0;j<72;j++){
  const u=rng(),v=rng(),P=line(u,v,u),h=.216+.421*rng(),w=.239+.43*rng();
  g.face([P,[P[0]-.218,P[1]+h,P[2]-w],[P[0]-.281,P[1]+h*.755,P[2]+w]],shade(0x789741,.44+rng()*.605));
 }
}
