// Adjustable paired desk lamps in the fourth-floor hall. A common casting
// contains two drivers. Each hinged head covers one side of the table.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(...args)=>new T.Vector3(...args);
function assembly(k){
 const g=k.geos;
 g.bookStand=new RoundedBoxGeometry(.162,.038,.128,1,.008);
 g.taskHood=new RoundedBoxGeometry(.286,.025,.082,1,.0086);
 g.taskGlass=new RoundedBoxGeometry(.267,.011,.076,1,.004).scale(1/.267,1/.011,1/.076);
 const arm=[],wire=[],brass=[],steel=[];
 function hardware(a,b,r,dark=false){
   const u=V(...a),v=V(...b),q=v.clone().sub(u);
   const g=new T.CylinderGeometry(r,r,q.length(),23);
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),q.normalize()));
   g.translate(...u.lerp(v,.5).toArray());(dark?brass:steel).push(g)
 }
 // A short coaxial torsion spring crosses each inboard hinge.
 function returnSpring(p,side){
   class Coil extends T.Curve{
    getPoint(t,target=new T.Vector3()){
     let a=t*Math.PI*14.57;
     return target.set(p[0]+side*(t*.0216-.0108),p[1]+.0172*Math.cos(a),p[2]+.0172*Math.sin(a))
    }
   }
   steel.push(new T.TubeGeometry(new Coil(),64,.000861,4,false));
   const c=new Coil();
   hardware(c.getPoint(0).toArray(),[p[0]-side*.013,p[1]-.046,p[2]-.009],.000839);
   hardware(c.getPoint(1).toArray(),[p[0]+side*.008,p[1]+.0397,p[2]+.021],.000839);
 }
 function knuckle(p,r,w){
   for(let side of [-1,1]){
     let point=d=>[p[0]+d*side,p[1],p[2]];
     hardware(point(w),point(w+.00144),r,true);
     hardware(point(w+.00138),point(w+.00362),r*.773);
     hardware(point(w+.0035),point(w+.00384),r*.354,true);
     const h=new T.BoxGeometry(.00075,r*.081,r*.588);
     h.rotateX(side*.711);h.translate(...point(w+.00398));steel.push(h)
   }
 }

 function strut(a,b,r,r2=r,segments=16){
  const u=V(...a),v=V(...b),d=v.clone().sub(u);
  const geo=new T.CylinderGeometry(r2,r,d.length(),segments,1,true);
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
  geo.translate(...u.lerp(v,.5).toArray());arm.push(geo)
 }
 function disc(x,y,z,r,length,up=false){
  const geo=new T.CylinderGeometry(r,r,length,24);
  if(!up)geo.rotateZ(Math.PI/2);
  geo.translate(x,y,z);arm.push(geo)
 }
 function flex(a,b,c){
  const p=new T.QuadraticBezierCurve3(V(...a),V(...b),V(...c));
  wire.push(new T.TubeGeometry(p,6,.00154,4,false))
 }
 // Pivot shafts sit in ferrules at both ends of a two-bar linkage.
 for(const s of [-1,1]){
  const A=[s*.034,.049,.0015*s],B=[s*.153,.279,s*.076],C=[s*.118,.487,s*.243];
  disc(A[0],.042,A[2],.017,.019,true);
  disc(...A,.017,.044);disc(...B,.016,.045);disc(...C,.014,.039);
  for(const d of [-1,1]){
   const offset=d*.0108;
   strut([A[0]+offset,A[1],A[2]],[B[0]+offset,B[1],B[2]],.0063,.0058);
   strut([B[0]+offset,B[1],B[2]],[C[0]+offset,C[1],C[2]],.0062,.0057)
  }
  knuckle(A,.013,.0216);knuckle(B,.014,.02221);knuckle(C,.012,.01949);
  returnSpring(B,s);
  const side=s*.013;
  hardware([side+A[0],.067,A[2]+s*.005],[side+A[0]+.007*s,.082,A[2]+.01*s],.0079);
  for(const j of [-1,1]){
   const x=C[0]+j*.112;
   hardware([x,.51181,C[2]],[x,.51415,C[2]],.0038,true);
   hardware([x,.51396,C[2]],[x,.51452,C[2]],.00281);
  }
  flex(A,[s*.085,.119,-.009*s],B);
  flex(B,[s*.154,.414,s*.139],C);
 }
 // The lead passes into the tabletop behind a grommet instead of
 // intersecting the thin top plate at the active writing surface.
 flex([-.078,.016,.027],[-.124,.013,.101],[-.141,.003,.099]);
 hardware([-.141,-.001,.099],[-.141,.002,.099],.016);
 hardware([-.141,.002,.099],[-.141,.003,.099],.0123,true);
 // Anodized reveal and rolled end returns on the two coupled shades.
 // Make each item once for all the lamps. Narrow rails reveal the lens.
 for(const s of [-1,1]){
  const x=.118*s,z=.243*s;
  for(const t of [-1,1]){
   const edge=new RoundedBoxGeometry(.273,.0102,.0041,1,.0017);
   edge.translate(x,.486,z+.0376*t);edge.setIndex(Array.from({length:edge.attributes.position.count},(_,i)=>i));steel.push(edge);
   const lip=new RoundedBoxGeometry(.0062,.0099,.0781,1,.0014);
   lip.translate(x+t*.1354,.486,z);lip.setIndex(Array.from({length:lip.attributes.position.count},(_,i)=>i));steel.push(lip);
   const gasket=new T.BoxGeometry(.263,.0024,.0026);
   gasket.translate(x,.482,z+.0351*t);brass.push(gasket);
   const head=x+t*.1185;
   hardware([head,.4807,z-.029],[head,.4837,z-.029],.00206);
   hardware([head,.4807,z+.029],[head,.4837,z+.029],.00206);
  }
  for(const t of [-1,1]){
   const ring=new T.TorusGeometry(.015,.0014,6,22);
   ring.rotateY(Math.PI/2);ring.translate(.153*s+.0214*t,.279,s*.076);brass.push(ring);
  }
 }
 g.taskBrass=mergeGeometries(brass);g.taskSteel=mergeGeometries(steel);
 g.taskArms=mergeGeometries(arm);g.taskWires=mergeGeometries(wire);
 for(const geo of [...arm,...wire,...brass,...steel])geo.dispose();
 k.mm.taskDiffuser=new T.MeshStandardMaterial({color:0x9d9f9f,roughness:.76,emissive:0xffecd3,emissiveIntensity:2.61});
 k.mm.taskDiffuser.name='luminaire';
 k.mm.taskOpal=k.mm.taskDiffuser.clone()
}
function rocker(k,p,y){
 const material=k.mm.taskDiffuser;
 const q=[p[0]-.056,p[1]-.046],sensor=[p[0]-.118,p[1]-.243];
 const lamp=k.light(sensor,y+.435,.163,2.15,0xffe1b4);
 const button=new T.Mesh(new RoundedBoxGeometry(.036,.005,.015,1,.002),new T.MeshStandardMaterial({color:0x283037,roughness:.427}));
 button.position.set(q[0],y+.04,q[1]);k.getZone().add(button);
 const led=new T.Mesh(new T.CylinderGeometry(.0022,.0022,.002,12),new T.MeshBasicMaterial({color:0x91dbb1}));
 led.position.set(q[0]+.028,y+.04,q[1]);k.getZone().add(led);
 let on=true; k.taskLamp={value:1};
 function set(value){
  on=value;k.taskLamp.value=Number(on);
  material.emissiveIntensity=on?2.61:0;lamp.intensity=on?.163:0;
  led.material.color.setHex(on?0x91dbb1:0x44504c);
  button.rotation.z=on?.104:-.104
 }
 set(true);
 k.action(q,y+.046,()=>on?'关掉阅读灯':'打开阅读灯',()=>{
  set(!on);return on?'阅读灯已打开':'阅读灯已关闭'
 },1.764)
}
export function readingLamps(k,p,w,n){
 if(!k.geos.bookStand)assembly(k);
 for(let j=0;j<n;j++){
  const x=p[0]+((j+.5)/n-.5)*w,y=15.756;
  const base=[x,p[1]],lit=n===14&&j===0;
  const shape=(type,pos,h,col,mat)=>k.primitive(type,pos,y+h,1,1,1,col,mat);
  shape('bookStand',base,.019,0xdcdad3,'desk');
  shape('taskArms',base,0,0xb5b4a9,'alum');
  if(n===14||n===12){
    shape('taskSteel',base,0,0xa6a29b,'alum');
    shape('taskBrass',base,0,0x574b3d,'alum');
  }
  shape('taskWires',base,0,0x635d52,'read');
  k.box(base,y+.003,.158,.005,.126,0x403c35,'read');
  if(n>=10)for(const s of [-1,1]){
    k.box([x+s*.055,p[1]+.046*s],y+.0378,.04,.0011,.019,0x675e53,'alum');
    k.box([x+.054*s,p[1]+.046*s],y+.0404,.014,.0006,.002,0xf9f4e7,'read');
  }
  for(const s of [-1,1]){
   const q=[x+.118*s,p[1]+s*.243];
   shape('taskHood',q,.501,0xd9d8cd,'desk');
   k.box(q,y+.488,.272,.002,.079,0x636566,'alum');
   k.primitive('taskGlass',q,y+.487,.266,.011,.071,0xfff8ef,lit?'taskDiffuser':'taskOpal');
   if(!(lit&&s<0))k.box([x+.056*s,p[1]+s*.046],y+.039,.036,.003,.014,0x625f55,'read');
   if(n===14){
    for(const delta of [-1,1])k.rod([q[0]+.104*delta,y+.513,q[1]],[q[0]+.104*delta,y+.515,q[1]],.0024,0xa6a598);
    for(let i=0;i<5;i++)k.box([q[0]+(i-2)*.009,q[1]],y+.5136,.003,.0008,.031,0xb8b6ad,'alum')
   }
  }
  if(lit)rocker(k,base,y);
  if(n>=10){k.shadow(base,y-.0108,.293,.231,0);k.shadow(base,y-.0105,.191,.144,0)}
 }
}
