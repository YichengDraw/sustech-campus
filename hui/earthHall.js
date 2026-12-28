// Creative Park 9, third floor. The 2021 ESS outreach photographs show
// the spherical projection, adjacent 304 doors, bulletin case and glass display.
// Their relative intervals and the room depth are drawing estimates.
import * as T from 'three';
import {frame} from '../gym/frame.js';
import {PI,seedRand} from '../center/kit.js';
import {projection} from './globeProjection.js';
import {geocases} from './geocases.js';
import {route} from './body.js';

const paint=0xeceae3,oak=0xcba371,bronze=0xa3a5a2;
function diamond(q,x,y,z,d,color,text){
 const a=new T.Quaternion().setFromEuler(new T.Euler(0,q.a,PI/4,'YXZ'));
 q.k.box(q.p(x,z),y,d,.001+d,.01,color,'lining',a);
 q.sign(x-d*.36,z+.008,x+d*.36,z+.008,y,d*.761,text,color===0xb72113?'#ffda61':'#ffffff');
}
function labDoor(q,x,B,z,name){
 q.ctr(x,B+1.16,z+.04,1.282,2.32,.086,0xa78142,'trim');
 q.ctr(x,B+1.133,z+.091,1.168,2.266,.031,0x654628,'lining');
 q.ctr(x,B+1.131,z+.113,1.14,2.241,.028,oak,'wood');
 for(const side of [-1,1]){
  q.ctr(x+side*.6,B+1.159,z+.103,.061,2.318,.045,0xb99b58,'wood');
  q.ctr(x+side*.582,B+1.136,z+.131,.014,2.272,.012,0x80623a,'trim');
 }
 q.ctr(x,B+2.282,z+.103,1.207,.074,.045,0xdcb876,'wood');
 q.ctr(x,B+.063,z+.131,1.101,.083,.012,0xa2825f,'brushed');
 q.ctr(x+.48,B+.977,z+.142,.056,.176,.026,0x989991,'brushed');
 q.beam(x+.48,B+1.014,z+.152,x+.48,B+1.014,z+.214,.024,bronze,'alum');
 q.beam(x+.48,B+1.014,z+.214,x+.345,B+1.014,z+.214,.015,bronze,'alum');
 const s=name==='304A'?1:-1,u=x+.877*s;
 q.ctr(u,B+1.844,z+.019,.397,.335,.043,0xe3e1db,'trim');
 q.ctr(u,B+1.778,z+.043,.396,.203,.012,0x754846,'lining');
 q.sign(u-.181,z+.043,u+.172,z+.043,B+1.947,.103,name,'#3c3635');
 q.sign(u-.181,z+.051,u+.181,z+.051,B+1.808,.054,'地球与空间科学系');
 q.sign(u-.181,z+.051,u+.181,z+.051,B+1.733,.033,'Earth and Space Sciences');
 q.ctr(x+.814,B+1.25,z+.027,.118,.122,.037,0x333432,'trim');
 q.ctr(x+.835,B+1.279,z+.052,.044,.012,.018,0x3a9981,'line');
 if(name==='304C'){
  q.ctr(x-.193,B+1.574,z+.14,.426,.71,.027,0xaa8e50,'wood');
  q.ctr(x-.193,B+1.574,z+.159,.369,.658,.023,0x525e68,'pane');
  for(let i=0;i<5;i++)q.ctr(x-.191,B+1.381+i*.11,z+.171,.351,.013,.007,0x707474,'trim');
  q.ctr(x-.193,B+1.574,z+.174,.37,.662,.006,0xaec6c7,'glass');
 }else{
  diamond(q,x,B+1.291,z+.137,.384,0xb72113,'福');
  q.ctr(x,B+1.687,z+.137,.313,.192,.011,0x2f557a,'lining');
  q.sign(x-.145,z+.147,x+.145,z+.147,B+1.709,.063,'地  空  系');
  q.sign(x-.145,z+.147,x+.145,z+.147,B+1.643,.038,'ESS   ·   SUSTech');
  if(name==='304B')for(let side of [-1,1]){
   q.ctr(x+.705*side,B+1.42,z+.031,.114,1.454,.009,0xaa241e,'lining');
   const copy=side>0?'春回大地千山秀':'日照神州万象新';
   for(let j=0;j<copy.length;j++)q.sign(x+.705*side-.045,z+.038,x+.705*side+.045,z+.038,B+1.919-j*.169,.1,copy[j],'#efca81');
  }
 }
}
function notice(q,x,B,z){
 const {k}=q,r=seedRand(3734),w=3.053;
 q.ctr(x,B+1.621,z+.036,w,1.149,.08,0x91663e,'wood');
 q.ctr(x,B+1.622,z+.081,w-.079,1.061,.024,0xb18e65,'textile');
 q.ctr(x,B+1.1,z+.103,w-.048,.056,.092,0xb48b65,'wood');
 for(let j=0;j<4;j++)diamond(q,x+(j-1.5)*.668,B+2.527,z+.055,.36,0x154379,'学术天地'[j]);
 for(let j=0;j<17;j++){
  const u=x+(j-8)*.162,y=B+2.076;
  q.beam(u,y,z+.097,u,y,z+.165,.009,bronze,'alum');
  const theta=-.38+r()*.29,hh=.32+r()*.114,wide=.232+r()*.017;
  for(let side=0;side<3;side++){
   const yaw=theta-.14*side,l=wide*.35,h=hh+.017*side;
   const d=.165+.038*side;
   const e=new T.Quaternion().setFromEuler(new T.Euler(-.161-.139*side,q.a+yaw,.051+r()*.17,'YXZ'));
   k.box(q.p(u-.011*side,z+d),y-h/2,wide,h,.008,[0xd2d6e0,0xe3e5de,0xf3f2ed][side],'printed',e);
   if(side===2){
    const n=new T.Vector3(),v=new T.Vector3().fromArray(q.pt(u-.011*side,y-h/2,z+d));
    for(let l=0;l<7;l++){
     n.set(l%3?-.004:.013,h*(.362-l*.107),.0057).applyQuaternion(e).add(v);
     k.box([n.x,n.z],n.y,l%3?.187:.153,l?.004:.017,.0017,l?0xadb2b7:j%3?0x19457b:0xae5544,'lining',e);
    }
   }
  }
  k.primitive('smooth',q.p(u,z+.178),y,.034,.024,.03,j%3===0?0x943627:0x304568,'alum');
 }
 k.action(q.p(x,z+.251),B+1.741,'查看学术天地',()=>'地球内部结构、地磁场与海底地形的展板，在走廊东侧。',1.93);
}
function grid(q,x,z,w,d,B,flip=false){
 const {k}=q,t=B+3.139,dx=flip?.133:.148,count=Math.ceil((flip?w:d)/dx);
 const col=0xd7d8cf;
 q.ctr(x,t+.161,z,w,.091,d,0x9c9993,'lining');
 for(let i=0;i<count;i++){
  const u=(i+.5)/count-.5;
  q.ctr(x+(flip?u*w:0),t,z+(flip?0:u*d),flip?.053:w,.105,flip?d:.052,col,'trim');
 }
 const nx=flip?Math.round(w/2.786):3,nz=flip?1:3;
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
  const u=x+((i+.5)/nx-.5)*w,v=z+((j+.5)/nz-.5)*d;
  q.ctr(u,t-.063,v,1.938,.048,.145,0x949c99,'brushed');
  q.ctr(u,t-.091,v,1.818,.033,.105,0xf3f4fe,'lamp');
  for(let s of [-1,1])q.ctr(u+s*.939,t-.091,v,.035,.025,.106,0x777f7c,'trim');
 }
}
function rear(q,B){
 const {k}=q,y=B+3.677,z=-3.591;
 for(let [x,X] of [[-5.98,1.612],[2.81,5.98]]){
  q.wall(x,z,X,z,B,y,.174,paint,'render',false,true);
  q.wall(x,z,X,z,B,B+.106,.195,0x877d67,'trim',false,false);
 }
 q.wall(1.612,z,2.81,z,B+2.279,y,.174,paint,'render',false,true);
 for(let side of [-1,1]){
  const x=side*5.98;
  q.wall(x,z,x,4.679,B,y,.161,paint,'render',false,true);
  q.wall(x,z,x,4.679,B,B+.106,.184,0x877d67,'trim',false,false);
 }
 labDoor(q,-1.69,B,z+.088,'304A');labDoor(q,-4.611,B,z+.088,'304B');
 const left=frame(k,q.p(-5.899,0),q.a+PI/2);
 labDoor(left,-2.834,B,0,'304C');notice(left,.267,B,0);
 // At the back an open doorway gives a glimpse of the reading counter.
 // A partition and turned door leaf limit this to the visible desk recess.
 for(let x of [-.251,4.884])q.wall(x,z,x,-5.817,B,y,.172,paint,'render',false,true);
 q.wall(-.25,-5.817,4.885,-5.817,B,B+.865,.154,0xd8d9d4,'render',false,true);
 q.wall(-.25,-5.817,4.885,-5.817,B+.865,y,.154,0xa4bac5,'pane',false,true);
 for(let i=0;i<31;i++)q.ctr(2.32+(i-15)*.16,B+2.067,-5.704,.143,2.394,.018,0xdad9d1,'textile',.87);
 q.ctr(2.37,B+3.032,-4.714,1.22,.052,.262,0xfaf5de,'lamp');
 for(let x of [1.616,2.807])q.ctr(x,B+1.149,z,.091,2.298,.217,0xc5aa71,'wood');
 q.ctr(2.211,B+2.286,z,1.276,.074,.209,0xbc9854,'wood');
 q.ctr(2.949,B+1.1,z-.638,1.104,2.201,.052,oak,'wood',1.921,false,true);
 q.ctr(2.209,B+.786,-4.708,2.704,.091,.782,0xbb9c74,'wood',0,false,true);
 q.ctr(2.209,B+.377,-4.765,2.56,.755,.576,0xb7b8ad,'trim',0,false,true);
 for(let i=0;i<6;i++)q.ctr(2.66+i*.003,B+.843+i*.026,-4.589,.386,.024,.303,i%3?0xe1ded4:0x38485e,'read',i*.028);
 q.ctr(2.044,B+1.127,-4.754,.548,.343,.051,0x252832,'trim');
 q.ctr(2.044,B+1.129,-4.719,.516,.312,.021,0x334256,'pane');
 q.ctr(2.044,B+.926,-4.848,.089,.191,.067,0x383b42,'trim');
 // Power conduit, stainless enclosure and square structural pier.
 q.ctr(-3.524,B+1.825,-2.776,.756,3.65,.737,0xf2f0eb,'render',0,false,true);
 q.ctr(-3.524,B+1.366,-2.372,.668,.689,.099,0xadafad,'brushed');
 q.ctr(-3.524,B+1.367,-2.315,.638,.659,.031,0xbfc0be,'trim');
 q.ctr(-3.721,B+2.404,-2.394,.041,1.448,.059,0x8a8d89,'alum');
 for(let j=0;j<3;j++)q.ctr(-3.721,B+1.958+j*.441,-2.366,.065,.018,.036,0xc6c3b8,'brushed');
 q.ctr(-3.432,B+1.612,-2.292,.276,.091,.019,0x2f638b,'lining');
 q.sign(-3.566,-2.28,-3.299,-2.28,B+1.614,.062,'注意用电');
 k.shadow(q.p(-3.524,-2.764),B,1.844,1.706,q.a);
}
function base(q,x,B,z){
 const {k}=q,p=q.p(x,z),y=B+1.76;
 k.geos.spindle=new T.CylinderGeometry(.5,.5,1,48);
 for(const [b,h,r,col,m]of [
  [0,.043,.587,0x292d2f,'trim'],[.043,.061,.584,0xbcbdbc,'brushed'],
  [.104,.014,.552,0x515353,'trim'],[.118,.48,.542,0xe0e3e2,'brushed'],
  [.598,.037,.553,0xcccecc,'alum'],[.635,.011,.524,0x47494a,'trim'],
  [.646,.239,.427,0x5c656a,'trim'],[.885,.037,.432,0x8b9699,'alum'],
  [.922,.137,.349,0x4c5456,'trim']]){
  k.cyl(p,B+b+h*.5,r,h,col,m,false,false,'spindle');
 }
 k.shadow(p,B,2.377,2.377,q.a);
 for(let i=0;i<3;i++)k.solidBox(p,B+.51,1.026,1.02,.601,q.a+i*PI/3);
 // Rapier triangle cage follows the curved screen, including its upper edge.
 const hull=new T.Mesh(new T.SphereGeometry(.81,32,24),k.mm.solid);
 hull.position.fromArray(q.pt(x,y+k.ground,z));hull.updateMatrixWorld();
 k.colliders.push({mesh:hull});
 const belt=0x254284;
 let previous;
 for(const a of [49,89,132,180,228,271,311]){
  const theta=a*PI/180,u=x+1.41*Math.sin(theta),v=z+1.41*Math.cos(theta);
  for(const [b,h,r,c]of [[0,.033,.141,0x858f8f],[.033,.04,.119,0xabadad],[.073,.782,.026,bronze],[.805,.084,.044,0xa0a79d]])
   k.cyl(q.p(u,v),B+b+.5*h,r,h,c,'brushed');
  k.primitive('orbitShell',q.p(u,v),B+.918,.118,.118,.118,0xd9ded9,'brushed');
  k.shadow(q.p(u,v),B,.544,.543);
  k.solidBox(q.p(u,v),B+.453,.15,.906,.15,q.a);
  if(previous){
   const [l,r]=previous;
   for(let j=0;j<11;j++){
    const t=j/11,s=t+1/11;
    const pt=f=>[l+(u-l)*f,r+(v-r)*f];
    const height=t=>B+.764-.066*Math.sin(PI*t);
    k.panel(q.p(...pt(t)),q.p(...pt(s)),height(t),height(s),height(t)+.044,height(s)+.044,belt,'lining');
   }
   k.barrier(q.p(l,r),q.p(u,v),B+.673,.136,.03);
  }
  previous=[u,v];
 }
 return projection(k,q,x,y,z);
}
export function earthHall(f){
 const {k}=f,B=f.b+2*f.h;
 const q=frame(k,f.p(10.59,-6.26),f.a);
 k.mm.brushed=new T.MeshStandardMaterial({roughness:.326,metalness:.522,envMapIntensity:.722});
 k.zone='gallery304';
 const zone=k.getZone();
 grid(q,0,.534,11.88,8.207,B);
 grid(f,14.622,0,20.19,3.223,B,true);
 rear(q,B);
 const projector=base(q,.83,B,-.25);
 const hall=geocases(f,q,B);
 k.gallery304={q,B,projector,hall};
 q.spawn('创园 9 栋 · 地球科学球幕',-1.641,4.414,B,-.587,-1.18,B+1.596);
 f.spawn('创园 9 栋 · 地空系科普展柜',16.265,.715,B,20.928,-.863,B+1.514);
 route(f,'创园 9 栋 · 三楼科普廊',[.882,-.829,B],[[.882,.15],[10.614,.15],[24.061,.15],[16.713,.31],[11.42,.23],[11.42,-4.033]]);
 route(q,'创园 9 栋 · 环绕球幕',[.83,3.447,B],[[.83,1.776],[-1.917,1.713],[-1.831,-2.305],[3.04,-2.339],[3.336,1.83],[.83,2.11]]);
 route(q,'创园 9 栋 · 学术天地',[-2.319,5.971,B],[[-2.019,2.483],[-4.82,.755],[-4.86,-1.553],[-1.739,-1.472],[.137,2.061],[.137,5.759]]);
 k.updaters.push((dt,t,camera)=>{
  if(!zone.visible||!camera)return;
  projector.paint(dt);hall.update(dt);
 });
}
