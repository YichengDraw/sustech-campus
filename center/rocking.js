// A cylindrical runner rolls without sliding. During use, the occupant shifts
// the centre of mass, imparting an impulse from sitting down or leaning.
import * as T from 'three';
import {D} from '../src/base.js';
import {PI,shift,p3,clamp} from './kit.js';
const radius=1.168,base=.014,axis=radius+base,top=.437,cream=0xd2c9b5;
function geometry(k){
 // Two continuous bent timber runners with bevelled tips.
 const r=radius,pts=[],uv=[],idx=[];
 for(let n=0;n<=23;n++){
  let t=n/23,a=(t-.5)*.878,u=Math.sin(a),v=Math.cos(a);
  for(let [dx,dy]of [[-.022,0],[.022,0],[.027,.007],[.027,.044],[.021,.051],[-.021,.051],[-.027,.044],[-.027,.007]]){
   pts.push(dx,r-(r-dy)*v,(r-dy)*u);uv.push(t*2.441,dx*2+dy*17);
  }
  if(n)for(let i=0;i<8;i++){
   const a=(n-1)*8+i,b=(n-1)*8+(i+1)%8;
   idx.push(a,b,a+8,b,b+8,a+8);
  }
 }
 for(let l of [0,23])for(let i=1;i<7;i++){
  const a=l*8;if(!l)idx.push(a,a+i+1,a+i);else idx.push(a,a+i,a+i+1);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();k.geos.runner=geo;
}
export function rocker(k,p,t,label='坐上红色摇椅'){
 if(!k.geos.runner)geometry(k);
 const P=(x,z)=>shift(p,t,x,z),Q=(x,y,z)=>p3(P(x,z),10+y);
 const group=new T.Group();group.position.fromArray(Q(0,axis,0));group.rotation.order='YXZ';group.rotation.y=t;k.getZone().add(group);
 const red=0xac3939,deep=0x792223;
 const tilt=angle=>new T.Quaternion().setFromEuler(new T.Euler(angle,t,0,'YXZ'));
 const binding=k.bind(group,()=>{
  for(const s of [-1,1]){
   let x=s*.293;
   k.primitive('runner',P(x,0),10+base,1,1,1,0xb79069,'veneer',t);
   for(let z of [-.337,.337]){
    k.rod(Q(x,.099,z),Q(x,.305,z*.558),.021,0xbabdb6,'alum');
    k.rod(Q(x,.098,z),Q(x,.143,z*.937),.024,0x8c8f89,'steel');
   }
   k.rod(Q(x,.301,-.216),Q(x,.301,.186),.019,0xc0c5bf,'alum');
   k.box(P(x,-.034),10.459,.081,.212,.519,red,'textile',tilt(.157));
   k.primitive('smooth',P(x,-.017),10.572,.116,.094,.559,red,'textile',tilt(.157));
   k.rod(Q(x,.389,.221),Q(x,.873,.418),.016,deep,'textile');
  }
  k.box(P(0,-.04),10.341,.637,.082,.618,deep,'textile',tilt(.099));
  k.primitive('smooth',P(0,-.04),10.39,.673,.161,.656,red,'textile',tilt(.093));
  k.box(P(0,.343),10.718,.623,.765,.091,deep,'textile',tilt(.377));
  k.box(P(0,.314),10.732,.596,.731,.073,red,'textile',tilt(.371));
  k.primitive('smooth',P(0,.235),10.674,.597,.703,.161,red,'textile',tilt(.372));
  k.primitive('smooth',P(0,.386),10.996,.603,.153,.117,red,'textile',tilt(.371));
 });
 k.shadow(p,10,1.224,1.653,t);k.solidBox(P(0,.046),10.362,.675,.699,.767,t);
 k.seat(p,10,-t,label,top);
 const seat=k.seating[k.seating.length-1];let occupied=false,a=0,v=0;
 k.updaters.push(dt=>{
  const player=D.player,active=player?.seat===seat;
  if(active!==occupied){occupied=active;v+=active?.277:-.117;}
  if(!occupied&&a===0&&v===0)return;
  const H=active?.704:.514,d=axis-H,rollK=active?.302:.386;
  const equilibrium=active?.017+.045*clamp((player.pitch??0)+.07,-1,1):0;
  for(let remaining=Math.min(.099,dt);remaining>1e-6;){
   const step=Math.min(remaining,1/144);
   const I=rollK*rollK+radius*radius+d*d-2*radius*d*Math.cos(a);
   v-=step*((9.81*d*Math.sin(a-equilibrium)+radius*d*Math.sin(a)*v*v)/I+(active?.603:1.764)*v);
   a+=step*v;
   if(Math.abs(a)>.179){a=clamp(a,-.179,.179);v*=-.083;}
   remaining-=step;
  }
  if(!active&&Math.abs(a)+Math.abs(v)<.00097){a=v=0;}
  const center=P(0,radius*a);
  group.rotation.x=a;
  group.position.x=center[0];group.position.z=center[1];
  const location=P(0,radius*a+(top-axis)*Math.sin(a));
  seat.x=location[0];seat.z=location[1];
  seat.y=k.ground+10+axis+(top-axis)*Math.cos(a);
  binding.dirty=true;
 });
}
