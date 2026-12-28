import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {PI,shift,p3} from './kit.js';
import {lounge,table,coffee,volume} from './furniture.js';
import {walnutDoor} from './visitors.js';
import {rocker} from './rocking.js';
import {frame} from '../gym/frame.js';
const frameCol=0xd6d6cf,rail=0x797e79;
const blue=0x5cb4d6,ochre=0xefb51e;
const rooms=[
 // door id, left, right, north, south, entrance at south, hinge handedness
 [305,-172.139,-167.695,-48.988,-45.117,1,1],
 [304,-167.695,-163.215,-48.988,-45.117,1,-1],
 [306,-172.139,-167.695,-43.571,-39.651,-1,1],
 [307,-167.695,-163.215,-43.571,-39.651,-1,-1],
 [308,-171.429,-163.296,-39.56,-35.171,0,1],
 [310,-171.683,-167.663,-20.177,-16.797,1,1],
 [309,-167.663,-163.279,-20.177,-16.797,1,-1],
 [311,-171.683,-167.663,-15.341,-11.556,1,1],
 [312,-167.663,-163.279,-15.341,-11.556,1,-1]
];
function screen(k){
 const columns=3,cw=313,ch=497;
 const el=document.createElement('canvas');el.width=columns*cw;el.height=columns*ch;
 const q=el.getContext('2d');
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 k.mm.tablets=new T.MeshBasicMaterial({map:tex,toneMapped:false});
 return (a,b,y,id,on,put)=>{
  const index=id-304,x=index%columns*cw,z=Math.floor(index/columns)*ch;
  q.save();q.translate(x,z);
  function rect(x,y,w,h,col){q.fillStyle=col;q.fillRect(x,y,w,h);}
  function ink(t,x,y,size,col='#274245',weight=550){
   q.fillStyle=col;q.font=weight+' '+size+'px "Noto Sans CJK SC","PingFang SC",sans-serif';
   q.fillText(t,x,y);
  }
  const tint=on?'#195765':'#424752';
  rect(0,0,cw,ch,'#fbf9f3');rect(0,0,cw,111,tint);
  ink('一丹图书馆',21,39,23,'#c7e4df');ink('讨论间  '+id,20,89,37,'#f3ebdf',680);
  ink('GROUP STUDY ROOM',21,156,20,'#587479');
  ink('请轻声讨论',22,226,31);ink('保持桌面整洁',22,276,28);
  rect(17,327,cw-34,76,on?'#417b77':'#bdc7ca');
  ink(on?'桌灯已开':'桌灯已关',91,378,31,on?'#ffffef':'#284142');
  ink('空间导览     ·     '+id,31,463,25);
  q.restore();tex.needsUpdate=true;
  if(!put)return;
  const uv=[[x+1,z+ch-1],[x+cw-1,z+ch-1],[x+cw-1,z+1],[x+1,z+1]].map(([x,y])=>[x/el.width,1-y/el.height]);
  k.face([p3(a,y-.118),p3(b,y-.118),p3(b,y+.118),p3(a,y+.118)],0xffffff,'tablets',uv);
 };
}
function switchPanel(k,f,x,id,p,width,paint){
 const {ctr}=f;
 ctr(x,11.613,-.091,.324,.114,.017,0xb48151,'wood');
 ctr(x+.027,11.613,-.105,.238,.101,.017,0xe5d2b6,'read');
 ctr(x-.123,11.614,-.107,.088,.102,.023,0xc3432c,'read');
 const sign=(dx,y,L,h,title,text)=>k.sign(f.p(x+dx-L*.5,-.124),f.p(x+dx+L*.5,-.124),y,h,title,text,'',54);
 sign(-.119,11.614,.079,.057,String(id),'#fff8db');
 sign(.033,11.631,.163,.043,'讨 论 间','#4c332a');
 sign(.033,11.589,.183,.023,'Group Study Room','#624538');
 ctr(x,11.336,-.089,.174,.265,.047,0x252a2b,'read');
 ctr(x,11.464,-.118,.008,.005,.009,0x9cae72,'alum');
 let active=true;
 const A=f.p(x-.073,-.119),B=f.p(x+.073,-.119);
 paint(A,B,11.336,id,active,true);
 const lamp=new T.Group();lamp.position.set(p[0],12.534,p[1]);
 k.getZone().add(lamp);
 const turn=f.a,color=id===311||id===312?0xd9dbd8:0x374745;
 k.box(p,12.561,width,.071,.158,color,'alum',turn);
 for(const s of [-1,1])k.box(shift(p,turn,s*(width*.5-.102),0),12.866,.012,.624,.012,rail,'steel',turn);
 const bind=k.bind(lamp,()=>k.box(p,12.521,width-.058,.016,.138,0xffedd6,'studyLED',turn));
 const light=k.light(p,12.293,9,2.15,0xffe1a4);
 light.dynamic=true;
 k.action(f.p(x,-.169),11.36,()=> (active?'关闭':'开启')+id+' 讨论桌灯',()=>{
  active=!active;
  lamp.position.y=active?12.534:12.591;bind.dirty=true;
  light.intensity=active?9:0;
  paint(A,B,11.336,id,active,false);
  return id+' 讨论间桌灯'+(active?'已开启':'已关闭');
 },1.652);
}
function border(k,f,x,w,h=3.108){
 const {p,ctr}=f;
 ctr(x+w/2,10.031,0,w,.062,.112,0xe5e3db,'alum');
 k.panel(p(x,0),p(x+w,0),10.05,10.05,10+h,10+h,0xc2dae1,'studyGlass');
 const n=Math.ceil(w/1.149);
 for(let i=0;i<=n;i++)ctr(x+w*i/n,10+h*.5,0,.031,h,.077,frameCol,'alum');
 ctr(x+w*.5,12.39,0,w,.043,.09,frameCol,'alum');
 k.barrier(p(x,0),p(x+w,0),10,h,.071);
}
function cushion(k,p,base,col,d=.45,h=.451){
 k.cyl(p,base+.033,d*.461,.06,0x524c47,'rubber');
 k.cyl(p,base+h*.51,d*.5,h-.072,col,'textile',false,false,'disc');
 k.primitive('smooth',p,base+h-.042,d,.072,d,col,'textile');
 k.solidBox(p,base+h*.48,d*.872,h*.929,d*.872);
 k.shadow(p,base,d+.52,d+.52);
}
function seating(k,f,id,m,w,d){
 const {p,a}=f;
 if(id===308){
  table(k,p(w*.5,d*.573),10,a+PI/2,3,{width:3.925,depth:1.146,lamps:false,chairColor:[0x5d888d,0xb4bccc],label:'在 308 讨论间入座'});
  return;
 }
 if(id===311||id===312){
  coffee(k,m,10,.584,.643,id===311?0x966240:blue);
 
  const tgt=(p)=>Math.atan2(p[0]-m[0],p[1]-m[1]);
  if(id===311){
   const q=p(.738,d-1.245);
   rocker(k,q,tgt(q),'坐上 311 讨论间摇椅');
   const chairP=p(w-.738,d-1.089);
   lounge(k,chairP,10,tgt(chairP),0x477271,'在 311 讨论间入座');
  }else{
   for(const u of [.672,w-.696]){
    const q=p(u,d-1.03);
    // Upholstered shell wrapped over a recessed kick board.
    const fabric=u===.672?0x497289:0xcd642e;
    k.geos.benchPlinth??=new RoundedBoxGeometry(.795,.237,.731,1,.027);
    k.geos.benchSeat??=new RoundedBoxGeometry(.822,.192,.748,3,.054);
    k.geos.benchBack??=new RoundedBoxGeometry(.817,.671,.148,3,.053);
    k.solidBox(q,10.225,.821,.441,.768,a);
    k.box(q,10.035,.721,.069,.655,0x504539,'rubber',a);
    k.primitive('benchPlinth',q,10.177,1,1,1,fabric,'textile',a);
    k.primitive('benchSeat',q,10.363,1,1,1,fabric,'textile',a);
    k.primitive('benchBack',p(u,d-.635),10.489,1,1,1,fabric,'textile',a);
    k.shadow(q,10,1.326,1.249,a);
    k.seat(q,10,-tgt(q),'在 312 讨论间入座',.434);
   }
  }
  // Leave a body-width access path behind the front stool in room 312.
  for(const [u,v] of [[w*.367,id===312?.949:.827],[w*.519,d-.562]]){
   const q=p(u,v);cushion(k,q,10,id===312?0xaab3b6:0xb9b490,.594);
   if(v<1.2){
    k.geos.stoolHem??=new T.TorusGeometry(.292,.0038,6,32).rotateX(PI/2);
    k.primitive('stoolHem',q,10.367,1,1,1,id===312?0x939fa3:0xa9a386,'textile',a);
    k.box(p(u+.103,v-.279),10.124,.016,.065,.009,0x4c5857,'rubber',a-.344);
   }
   k.seat(q,10,-tgt(q),'在 '+id+' 讨论间入座',.453);
  }
  volume(k,shift(m,a,.13,.238),10.699,a+.114,0xb0704c);
 }else{
  table(k,m,10,a,2,{width:1.631,depth:.777,lamps:false,props:.217,chairColor:id%2?[0xb1d3d4,0x62889a]:[0xd8a16c,0xdac6a3],label:'在 '+id+' 讨论间入座'});
 }
}
export function discussions(k){
 const paint=screen(k);
 for(let [id,x,X,z,Z,front,side]of rooms){
  const west=front===0;
  const origin=west?[x,z]:front>0?[x,Z]:[X,z];
  const orientation=west?-PI/2:front>0?0:PI;
  // f(U,V) is local with +V going into the room, +U to the observer's right.
  const f=frame(k,origin,orientation),F={...f};
  F.p=(u,v)=>f.p(u,-v);
  F.ctr=(u,y,v,...r)=>f.ctr(u,y,-v,...r);
  const {p,ctr,a}=F,w=west?Z-z:X-x,d=west?X-x:Z-z;
  const clr=id===311?ochre:id===312?blue:[0xca9262,0x659797,0x90a94f,0xad8bac,0x63909e][id%5];
  const towardRight=side*front>0;
  const hinge=(towardRight||west)?w-.114:.114;
  const end=hinge+((towardRight||west)?-.969:.969);
  const paneStart=Math.min(hinge,end),paneEnd=Math.max(hinge,end);
  if(paneStart>.2)border(k,F,0,paneStart);
  if(paneEnd<w-.2)border(k,F,paneEnd,w-paneEnd);
  walnutDoor(k,p(hinge,0),p(end,0),10,id+' 讨论间门',hinge>end?-1:1,2.382,0x99603c);
  ctr((hinge+end)/2,12.753,0,.987,.704,.041,0xbdced9,'studyGlass');
  ctr(hinge*.5+(hinge>end?w:0)*.5,11.536,0,.112,3.076,.124,frameCol,'alum');
  ctr(w/2,13.763,0,w,1.327,.15,0xe9e8e2,'read',0,false,true);
  ctr(w/2,13.135,0,w,.103,.162,0xf2f1ea,'alum');
  if(id===311||id===312){
   // Glazed transom clamps, reveal and recessed grille at the jamb.
   const side=hinge>end?-1:1;
   ctr(hinge+side*.062,12.921,.029,.124,.294,.022,0xadbfc2,'alum');
   for(const v of [12.822,13.028])ctr(hinge+side*.082,v,.014,.017,.018,.011,0x59656a,'alum');
   ctr(hinge+side*.497,12.426,-.073,.926,.012,.016,0xbcc1c2,'alum');
   const v=hinge+side*.814;
   ctr(v,13.052,-.251,.416,.019,.27,0xc9c8c7,'alum');
   ctr(v,13.041,-.251,.371,.011,.231,0x5f6565,'read');
   for(let j=-3;j<=3;j++)ctr(v,13.033,-.251+.032*j,.363,.013,.012,0xadada9,'alum');
  }
  const middle=p(w*.5,d*.531);
  switchPanel(k,F,end+(hinge>end?-.224:.224),id,middle,west?1.176:1.218,paint);
  // End walls are shared. Panels and narrow trims are independent on either side.
  for(const s of [0,w]){
   if(!west&&s===0&&((front>0&&side<0)||(front<0&&side>0)))continue;
   const edge=p(s,d/2);
   if(!west&&(edge[0]<-170.95||edge[0]>-164.015)){
    const A=p(s,0),B=p(s,d);
    k.panel(A,B,10.08,10.08,13.101,13.101,0xd4e3e5,'studyGlass');
    for(const v of [0,d/2,d])ctr(s,11.567,v,.064,3.144,.047,frameCol,'alum');
    k.barrier(A,B,10,3.206,.078);
   }else ctr(s,11.598,d/2,.122,3.205,d,0xebebea,'read',0,false,true);
   ctr(s,10.057,d/2,.145,.115,d,frameCol,'alum');
  }
  ctr(w*.5,11.601,d,w,3.205,.122,clr,'read',0,false,true);
  ctr(w*.5,10.061,d-.063,w,.124,.058,0x777b75,'alum');
  ctr(w*.5,11.628,d-.093,Math.min(2.442,w-.69),1.314,.067,0xf1f2ea,'desk');
  ctr(w*.5,11.005,d-.159,Math.min(2.442,w-.69),.046,.131,0xa5a7a3,'alum');
  for(let j=0;j<3;j++)ctr(w*.5-.266+j*.161,11.033,d-.151,.109,.017,.021,[0x23707d,0x232931,0xbc453d][j],'read');
  ctr(w*.5,13.208,d*.5,w,.146,d,0xe3e7e1,'read');
  for(const u of [.736,w-.736]){
   ctr(u,13.113,d*.52,.281,.043,1.534,0xededea,'alum');
   ctr(u,13.084,d*.52,.238,.018,1.487,0xfdffef,'lamp');
  }
  ctr(w/2,13.122,.474,.443,.022,.365,0x8b9192,'alum');
  for(let i=0;i<6;i++)ctr(w/2,13.101,.342+i*.052,.415,.019,.029,0xcccfcf,'alum');
  if([304,307,309,312].includes(id))k.cyl([X-.209,z+.393],11.576,.243,3.157,0xeef0e9,'read',false,true);
  seating(k,F,id,middle,w,d);
 }
 k.spawn('一丹三层讨论间',[-167.652,-8.553],10,[-167.617,-13.843],11.332);
}
