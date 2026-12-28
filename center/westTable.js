// Soft-edge hardwood table. Model the top, edge veneer, concealed wiring
// ports, rail underframe and each pair of floor supports separately.
import * as T from 'three';
import {PI,TAU,shift,seedRand} from './kit.js';
import {takingNotes} from './westDay.js';
import {texture} from '../gym/frame.js';
const floor=10.019,deck=floor+.748,axis=-3.054;
const ink=0x272725,silver=0x95989b,linen=0xece4d7;
function edgeSolid(w,d,h,rad){
 const p=[],uv=[],idx=[];
 const rings=5,steps=10,count=(steps+1)*4;
 // Corners proceed around the plan; a small transition band prevents the
 // side of the top from inheriting the vertical normal of the flat face.
 for(const [l,r]of [[-h/2,.011],[-h/2+.005,.004],[-h/2+.012,0],[h/2-.005,0],[h/2,.004],[h/2,.012]]){
  for(let i=0;i<4;i++){
   const X=(i===0||i===3?1:-1)*(w/2-rad),Z=(i<2?1:-1)*(d/2-rad);
   for(let j=0;j<=steps;j++){
    const a=(i+j/steps)*PI/2,x=X+(rad-r)*Math.cos(a),z=Z+(rad-r)*Math.sin(a);
    p.push(x,l,z);uv.push(.5+x*.87,.5+z*.246);
   }
  }
 }
 for(let i=0;i<count;i++){
  for(let q=0;q<rings;q++){
   const a=i+count*q,b=((i+1)%count)+count*q;
   idx.push(a,a+count,b,b,a+count,b+count);
  }
  if(i>=2){
   idx.push(0,i-1,i);
   const o=count*rings;idx.push(o,o+i,o+i-1);
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(idx);g.computeVertexNormals();return g;
}
function power(k,r,v){
 const {p,ctr}=r;
 ctr(axis,deck+.0019,v,.179,.004,.579,0x151617,'alum');
 ctr(axis,deck+.004,v,.161,.004,.559,0x444141,'read');
 for(const d of [-1,1]){
  ctr(axis+d*.074,deck+.0061,v,.011,.004,.525,0x131517,'rubber');
  ctr(axis+d*.064,deck+.0064,v,.0028,.0034,.527,0x8c8275,'alum');
  for(const s of [-1,1])k.cyl(p(axis+.061*d,v+s*.261),deck+.008,.002,.002,silver,'alum');
 }
}
function items(k){
 const bottle=new T.LatheGeometry([[.025,.001],[.029,.004],[.031,.011],[.03,.019],[.029,.036],[.03,.047],[.03,.125],[.029,.144],[.027,.149],[.014,.164],[.013,.18],[.011,.18],[.013,.162],[.027,.142],[.027,.011],[.017,.012]].map(a=>new T.Vector2(...a)),15);
 // Small change of section near the middle catches a fine highlight, like
 // the moulded waist on the clear bottles in the meeting room photographs.
 const p=bottle.attributes.position;
 for(let i=0;i<p.count;i++){
  const y=p.getY(i),angle=Math.atan2(p.getZ(i),p.getX(i));
  const amount=.117*Math.sin(angle*3+y*26)*Math.exp(-Math.pow((y-.06)*28,2));
  p.setX(i,p.getX(i)*(1+amount));p.setZ(i,p.getZ(i)*(1+amount));
 }
 bottle.computeVertexNormals();k.geos.waterBottle=bottle;
 k.geos.teaCup=new T.LatheGeometry([[.023,.002],[.025,.002],[.028,.017],[.039,.085],[.04,.086],[.04,.088],[.038,.089],[.036,.086],[.026,.017],[.021,.011],[0,.011]].map(a=>new T.Vector2(...a)),18);
 k.mm.waterDrop=k.mm.studyGlass.clone();
 Object.assign(k.mm.waterDrop,{color:new T.Color(0xcae1ed),opacity:.405,roughness:.098,metalness:.4,envMapIntensity:1.77});
}
function water(k,p,a){
 k.primitive('waterBottle',p,deck+.002,1,1,1,0xd2e1ff,'waterDrop',a);
 k.cyl(p,deck+.063,.0271,.107,0xadbed3,'waterDrop');
 k.cyl(p,deck+.173,.0167,.004,0xc8cedb,'read');
 k.cyl(p,deck+.182,.0163,.013,0xe8eef7,'desk');
 k.cyl(p,deck+.1878,.0166,.0016,0xf7f8ff,'read');
 k.shadow(p,deck-.007,.144,.163,a);
}
function cup(k,p,a){
 k.primitive('teaCup',p,deck+.001,1,1,1,0xeee5d7,'desk',a);
 k.cyl(p,deck+.064,.0324,.0032,0x8a5931,'read');
 k.shadow(p,deck-.007,.139,.138,a);
}
function badge(k,p,rot,role){
 const P=(u,v)=>shift(p,rot,u,v);
 for(let s of [-1,1]){
  const a=new T.Quaternion().setFromEuler(new T.Euler(s*-.385,rot,0,'YXZ'));
  k.box(P(0,s*.022),deck+.054,.174,.107,.0024,0xf1f0ec,'desk',a);
  k.box(P(0,s*.005),deck+.095,.17,.006,.003,0x225556,'read',a);
  const face=(x,y,d)=>{const X=P(s*x,s*(.024+d));return [X[0],deck+.054+y,X[1]];};
  const uv=k.atlas.label(role,'#283b41','',47);
  if(uv)k.face([face(-.061,-.027,.011),face(.061,-.027,.011),face(.061,.027,-.011),face(-.061,.027,-.011)],0xffffff,'sign',uv);
 }
 k.shadow(p,deck-.009,.261,.153,rot);
}
export function table302(k,r){
 const {ctr,beam,p}=r,t=5.844,w=1.844,l=6.584;
 k.geos.meetingSlab=edgeSolid(w,l,.052,.225);
 k.mm.teak=k.mm.veneer.clone();
 Object.assign(k.mm.teak,{roughness:.351,metalness:.066,envMapIntensity:.843});
 k.primitive('meetingSlab',p(axis,t),deck-.026,1,1,1,0xa76539,'teak',r.a);
 ctr(axis,deck-.086,t,w-.262,.076,l-.266,0x463631,'read');
 k.solidBox(p(axis,t),floor+.374,w,.749,l,r.a);
 ctr(axis,deck+.0008,t,.301,.0022,l-1.012,0x373638,'alum');
 for(const v of [3.665,5.833,8.014]){
  power(k,r,v);
  for(const s of [-1,1]){
   const u=axis+.554*s;
   ctr(u,floor+.337,v,.074,.647,.216,0x393433,'alum');
   ctr(u,floor+.019,v,.13,.035,.571,0x9f9079,'alum');
   beam(axis,floor+.528,v,u,floor+.196,v,.031,0x77736a);
   for(const du of [-1,1])k.shadow(p(u,v+du*.216),floor-.006,.261,.227,r.a);
  }
  k.shadow(p(axis,v),floor-.004,2.921,3.117,r.a);
 }
 if(k.rawBake)return;
 items(k);
 const rd=seedRand(551117);
 for(const s of [-1,1]){
  const rot=r.a+PI*.5*s,u=axis+s*.696;
  for(let j=0;j<7;j++){
   const v=3.02+j*.94+rd()*.061-.035,x=p(u,v),a=rot+(rd()-.5)*.105;
   if((s===1&&[2,5,6].includes(j))||(s===-1&&j===1))k.stationery.computer(k,x,deck+.004,a,j===2?0x84725e:0x494a4d);
   else if(j!==5&&j!==3&&!takingNotes(s,j))k.stationery.notes(k,x,deck+.002,a);
   if(j===0||j===2||j===4)water(k,p(axis+s*(.431+rd()*.046),v+.158*s),a);
   else if(j===1||j===5)cup(k,p(u,v-.289*s),a);
   if(j<3)badge(k,p(axis+s*.276,v),a,['主讲','交流','记录'][j]);
  }
 }
 k.stationery.computer(k,p(axis,8.958),deck+.003,r.a,0x414550);
}

