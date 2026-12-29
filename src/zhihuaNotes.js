// A class handout accompanies the existing projectile-motion board. The
// equations are illustrative. The public guide shows a lidded flask at the
// far left workstation. Both objects follow the campus grab / set-down rules.
import {D,T,TAU,PI,rng,standard} from './base.js';
import {Batch,paintTexture} from './geom.js';
import {takeNotes} from './lectureNotes.js';

function handwriting(){
 const map=paintTexture('智华 106 · 斜抛运动',1890,1386,(c,w,h)=>{
   c.scale(w/900,h/660);
   const r=rng(151061);
   const tone=c.createLinearGradient(0,0,900,0);
   for(const [t,tint]of [[0,'#eae4d4'],[.069,'#fcf5e9'],[.43,'#fffbef'],[.486,'#e4dbc6'],
      [.498,'#bfb19a'],[.5,'#8d856e'],[.507,'#d4c9b1'],[.532,'#f0e5ce'],[.648,'#fffaf0'],[.948,'#fef7eb'],[1,'#ede5d3']])tone.addColorStop(t,tint);
   c.fillStyle=tone;c.fillRect(0,0,900,660);
   c.strokeStyle='#7f9eb751';c.lineWidth=.71;c.beginPath();
   for(let x=24;x<900;x+=25){
    c.moveTo(x,28);c.lineTo(x,621)
   }
   for(let y=28;y<640;y+=25){
    c.moveTo(22,y);c.lineTo(877,y)
   }
   c.stroke();
   c.fillStyle='#58513787';c.font='italic 11px Georgia';
   c.fillText('08',31,646);c.fillText('09',845,646);
   for(let i=0;i<3845;i++){
     const v=r();
     c.fillStyle=v>.5?'rgba(105,94,74,.08)':'rgba(203,188,176,.12)';
     c.fillRect(r()*900,r()*660,.28+1.14*r(),.56+1.5*r())
   }
   takeNotes(c,r,1,'#8e392b');
   c.beginPath();
   // Fill in the trajectory left to the live pen in the seated version.
   for(let i=0;i<=94;i++){
     const u=i/94,x=450+(.0335+.091*u)*900/.302,y=330+(.0409-.0278*4*u*(1-u))*660/.221;
     c[i?'lineTo':'moveTo'](x,y+.354*Math.sin(i*.41)+.67*r())
   }
   c.lineWidth=1.86;c.strokeStyle='#a4382f';c.stroke();
   c.fillStyle='#72684c99';
   for(let i=0;i<3;i++)c.fillRect(449.5,61+i*215,1.47,10.21)
 });
 map.anisotropy=12;return map
}
function journal(){
 const b=new Batch('智华 106 · 大学物理课堂笔记');
 const paper=handwriting();
 const paperMat=standard('智华 · 米白方格纸',0xfffdf9,.856,.005,{map:paper});
 const p=new T.PlaneGeometry(.303,.221,48,16);
 const a=p.attributes.position;
 for(let i=0;i<a.count;i++){
  let u=a.getX(i),v=a.getY(i);
  const d=Math.abs(u);
  const y=.00583+.00352*Math.sin(1.46*d/.15)-.00671*Math.exp(-180*d)
         -.00272*(d/.1515)**5+.00205*Math.exp(-Math.hypot(u-.149,v-.107)*109);
  a.setXYZ(i,u,y,-v+.00054*Math.sin(d*73)*v/.11)
 }
 p.computeVertexNormals();
 b.mesh(p,paperMat,true,true);
 for(let s of [-1,1]){
  b.box('tint',.0781*s,-.00755,0,.156,.00394,.23,0,0x373d57,false,true);
  b.box('tint',.0778*s,-.0052,0,.1552,.00113,.2296,0,0x993c2e,false,true);
  b.box('white',s*.0782,-.00026,0,.146,.0101,.221,0,0xf5eddf,false,true);
  b.box('white',s*.08,.00487,0,.1427,.00038,.222,0,0xe4dbc6,false,false);
  for(let i=0;i<7;i++){
   let X=.00048*Math.sin(17*i+s),Z=.00038*Math.sin(i*92);
   b.box('white',s*(.0784+X),-.00469+i*.00137,Z,.146,.000592,.2212,0,[0xd0c3af,0xe0d9cc,0xb4aea4][i%3],false,false)
  }
  b.rod('tint',[s*.155,-.00757,-.114],[s*.155,-.00757,.114],.00195,0x383952,8,1,false)
 }
 b.rod('tint',[0,-.0052,-.114],[0,-.0052,.114],.0049,0x293856,12,1,false);
 b.box('tint',.091,-.0041,.112,.0073,.00061,.012,0,0xc09157,false,false);
 b.box('tint',.092,-.0051,.121,.0073,.00061,.0111,[.19,.052,0],0xbe9057,false,false);
 // A graphite pencil held by the cover loop. The nib and metal clip taper
 // separately so the join still has a highlight at a shallow angle.
 const stem=(z0,z1,r,c,t=1,mat='satin')=>b.rod(mat,[-.1601,.00043,z0],[-.1601,.00043,z1],r,c,12,t,false);
 stem(-.070,.057,.00376,0x344f62,1,'tint');
 stem(.057,.074,.0038,0x29282d,.616);
 stem(.074,.078,.0015,0x333944,.26);
 stem(-.075,-.063,.00396,0x8e959e);stem(-.077,-.074,.00312,0x53616b);
 for(let i=0;i<7;i++)stem(.019+.004*i,.0201+.004*i,.00399,0xb1bac3);
 b.box('satin',-.1603,.00543,-.045,.0028,.001,.037,0,0xcad0d4,false,false);
 b.box('satin',-.1603,.00408,-.063,.00331,.00269,.002,0,0xbcc5d2,false,false);
 stem(-.009,.009,.0048,0x36364a,1,'tint');
 b.box('tint',-.1563,-.006,0,.013,.003,.0174,0,0x373850,false,false);
 return b.flush()
}
function flask(){
 const b=new Batch('智华 106 · 保温杯');
 const lid=standard('智华 · 防滑杯盖',0x242227,.49,.043);
 const steel=standard('智华 · 拉丝杯身',0x8d7b76,.341,.646,{envMapIntensity:1.24});
 const band=standard('智华 · 杯口亮环',0xcfcfcb,.184,.74,{envMapIntensity:1.34});
 const body=(profile,m)=>{
  const g=new T.LatheGeometry(profile.map(([h,r])=>new T.Vector2(r,h-.106)),44);
  b.mesh(g,m,true,true)
 };
 body([[.003,.036],[.006,.038],[.013,.038],[.155,.038],[.16,.0376],[.164,.03641],[.167,.0347],[.169,.0311],[.17,.0291],[.174,.0291]],steel);
 body([[.169,.03],[.17,.032],[.177,.032],[.178,.031]],band);
 body([[.177,.0313],[.178,.034],[.18,.0349],[.209,.0349],[.2107,.0341],[.212,.0318],[.212,0]],lid);
 b.disk(lid,0,-.1022,0,.0367,.0076,0,0xffffff,40,false);
 for(let j=0;j<58;j++){
  const t=j*TAU/58;
  b.disk(lid,Math.sin(t)*.035,.088,Math.cos(t)*.035,.00055,.0219,0,0xffffff,5,false)
 }
 b.disk(band,0,.0751,0,.03525,.00157,0,0xffffff,44,false);
 b.disk(band,0,.1057,0,.02882,.00188,0,0xffffff,44,false);
 b.disk('tint',0,.10672,0,.02761,.00082,0,0x4b4848,44,false);
 return b.flush()
}
export function classSupplies106(q){
 const {a,l,design:{sweep,rise,span}}=q;
 function place(mesh,x,row,depth,rotation,props){
  const turn=sweep.yaw(x),angle=a+turn+rotation;
  const pos=l(x+Math.sin(turn)*depth,sweep.anchor(row)+sweep.z(x)+Math.cos(turn)*depth,
   row*rise+.7672+.5*(props.size?.[1]??props.cylinder[0]));
  mesh.position.set(...pos);mesh.rotation.y=angle;
  q.detail.add(mesh);
  D.toys.push({mesh,pos,yaw:angle,bounce:.088,friction:.612,label:'拿起'+props.name,...props})
 }
 place(journal(),span*3.53,3,.033,.084,{size:[.327,.019,.241],name:'大学物理笔记',mass:.223});
 place(flask(),-span*10.5-.84,7,-.051,-.391,{cylinder:[.213,.038],name:'保温杯',mass:.283})
}
