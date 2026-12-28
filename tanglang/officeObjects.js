import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {seedRand,at,distance} from '../center/kit.js';
import {frame} from '../gym/frame.js';
const pi=Math.PI;
export const dark=0x3a3f40,warm=0xebe6dc,steel=0xb1b4b3;
export function cushion(f,x,y,z,w,h,d,c=warm,r=0){
 const k=f.k;
 k.geos.iCushion??=new RoundedBoxGeometry(1,1,1,1,.102);
 k.primitive('iCushion',f.p(x,z),y,w,h,d,c,'iMatte',f.a+r,true);
}
export function armchair(f,x,y,z,r=0,wide=1,seat=warm,label='坐下等候',box=false){
 const L=frame(f.k,f.p(x,z),f.a+r),k=f.k;
 const width=.667*wide;
 cushion(L,0,y+.396,-.016,width,.166,.648,seat);
 cushion(L,0,y+.657,.276,width,.476,.133,seat);
 for(const s of [-1,1]){
  if(box){
   cushion(L,s*(width*.5+.056),y+.423,-.006,.123,.572,.709,seat);
   L.ctr(0,y+.182,.146,width,.247,.369,seat,'iMatte');
  }else{
   L.ctr(s*(width*.5-.04),y+.574,0,.04,.032,.619,0xc08c5e,'iWood');
   L.ctr(s*(width*.5-.04),y+.472,-.277,.036,.217,.036,dark,'iMetal');
   L.ctr(s*(width*.5-.04),y+.56,.299,.038,.467,.038,dark,'iMetal');
  }
  for(const a of [-1,1])L.ctr(s*(width*.5-.039),y+.181,a*.268,.038,.354,.038,dark,'iMetal');
  L.ctr(0,y+.305,.266*s,width,.036,.034,dark,'iMetal');
 }
 k.shadow(L.p(0,0),y,width+.45,1.164,L.a);
 k.solidBox(L.p(0,0),y+.206,width+(box?.218:0),.417,.673,L.a);
 k.solidBox(L.p(0,.284),y+.605,width,.362,.129,L.a);
 k.seat(L.p(0,-.055),y,-L.a,label,.469);
}
export function leaflet(k){
 if(k.geos.iPalm)return;
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.5,-.5,.14,.027,0,.327,.079,.5,.14,.027,-.344,.094,.334,0,-.012,.5,.344,.094,.334],3));
 g.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,6,2,6,3]);g.computeVertexNormals();
 k.geos.iPalm=g;
 k.geos.iPot=new T.CylinderGeometry(.5,.318,1,16);
}
function leaf(f,x,y,z,az,tilt,d,w,c){
 const q=new T.Quaternion().setFromEuler(new T.Euler(tilt,az+f.a,0,'YXZ'));
 f.k.primitive('iPalm',f.p(x,z),y,w,d*.252,d,c,'iMatte',q);
}
export function plant(f,x,y,z,h=1.28,salt=35){
 const k=f.k;leaflet(k);
 const p=f.p(x,z),V=h*.279,w=.324*h;
 k.primitive('iPot',p,y+.5*V,w,V,w,0xefefea,'iIvory');
 k.cyl(p,y+.957*V,.516*w,.076*V,0xf5f5f0,'iIvory');
 k.cyl(p,y+V,.468*w,.024*V,0x534438,'iMatte');
 k.solidBox(p,y+.49*V,w*.904,V,w*.904,f.a);k.shadow(p,y,w*1.86,w*1.86,f.a);
 const r=seedRand(salt),colors=[0x527815,0x58842e,0x46651c,0x67952a,0x85ac35];
 for(let n=0;n<4;n++){
  const u=(r()-.5)*.15*h,v=(r()-.5)*.15*h,t=h*(.642+.094*n);
  f.beam(x,y+.98*V,z,x+u,y+t,z+v,.011*h,0x5d6e27,'iMatte');
  for(let j=0;j<8;j++){
   const a=(n*.913+j*2.398),b=(j+2)*.1,R=.139*h*(1.27-.54*b),Y=y+V+b*(t-V);
   leaf(f,x+b*u+R*Math.sin(a),Y,z+b*v+R*Math.cos(a),a,(r()-.81)*.48,R*2.27,R*1.05,colors[Math.floor(r()*5)]);
  }
 }
}
export function cascade(f,x,z,X,Z,h,run=12,salt=138){
 const k=f.k,r=seedRand(salt);leaflet(k);
 const L=distance([x,z],[X,Z]);
 const colors=[0x48751e,0x79a537,0x6c9840,0x8db451,0x467232,0x94aa44,0x6b8f2a];
 for(let i=0;i<run;i++){
  const [u,v]=at([x,z],[X,Z],(i+.175+r()*.6)/run),len=(.316+.694*r())*2.16;
  const du=(r()-.5)*.267,dv=(r()-.5)*.16;
  f.beam(u,h,v,u+du,h-len,v+dv,.008,0x64812e,'iMatte');
  for(let j=0;j<13;j++){
   const d=(j+r()*.647)/13,a=2.4*j+r()*.731;
   leaf(f,u+du*d+Math.sin(a)*.057,h-d*len,v+dv*d+Math.cos(a)*.057,a,.081+r()*1.26,.107+r()*.128,.073+r()*.081,colors[Math.floor(r()*7)]);
  }
 }
}
export function luminaire(o,x,y,z,power=.587,w=1.19,d=.253,rot=0){
 const {f}=o;
 f.ctr(x,y,z,w+.052,.062,d+.053,0xe1e0d7,'iMetal',rot);
 f.ctr(x,y-.034,z,w,.027,d,0xfff9dd,'iStrip',rot);
 o.lights.push([x,y-.138-o.y,z,power]);
}
export function terminal(f,x,y,z,rot=0,drinks=true){
 const l=frame(f.k,f.p(x,z),f.a+rot);
 const c=drinks?0x313739:0xdddcd7,h=drinks?2.077:1.913;
 l.ctr(0,y+h/2,0,.929,h,.754,c,'iMetal',0,true,true);
 l.ctr(0,y+h*.544,.391,.871,h*.866,.042,drinks?0x151c22:0xede8e2,'iIvory');
 l.ctr(-.028,y+1.353,.427,.704,.863,.048,0xe5ebdb,'iStrip');
 if(drinks){
  const colors=[0xe65728,0xf6cb42,0x539d76,0xaa2c29,0xd3e9ed,0x26549d];
  for(let i=0;i<4;i++){
   l.ctr(-.033,y+1.053+i*.195,.481,.712,.026,.097,0x626767,'iMetal');
   for(let j=0;j<7;j++){
    const dx=-.332+j*.096,dy=y+1.133+i*.195;
    l.k.cyl(l.p(dx,.499),dy,.031,.129,colors[(j*5+i*3)%6],'iMetal',false,false,'tube');
    l.ctr(dx,dy+.017,.53,.052,.04,.019,0xe6e1d5,'iIvory');
   }
  }
  l.ctr(-.035,y+1.409,.545,.737,.879,.017,0xb0dcdf,'iPane');
 }else{
  l.sign(-.329,.459,.275,.459,y+1.529,.103,'园区服务','#1d435f','',32);
  for(let i=0;i<3;i++)l.ctr(-.032,y+1.337-i*.142,.454,.498,.076,.021,i===0?0x4d97a9:0x6c8396,'iIvory');
 }
 l.ctr(-.067,y+.4,.429,.513,.167,.041,0x0d0e0c,'iMetal');
 l.ctr(.304,y+.738,.455,.089,.13,.072,0x316254,'iMetal');
 l.ctr(.304,y+.76,.496,.051,.016,.021,0x9bffbb,'iStrip');
 f.k.shadow(l.p(0,.074),y,1.56,1.09,l.a);
}
