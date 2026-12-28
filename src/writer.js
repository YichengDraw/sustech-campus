import {D,V,T,clamp,smooth,lerp} from './base.js';
export function digitReader(){
 const buf=D.data['scribe.bin'];
 if(!buf)return ()=>null;
 const v=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);let p=0;
 return (n,normal)=>{
  let count=v.getUint32(p,true),total=v.getUint32(p+4,true);
  p+=8;
  let arms=[];
  for(let j=0;j<2;j++){
    let u=[];for(let k=0;k<10;k++,p+=4)u.push(v.getFloat32(p,true));
    const [x,y,z,w,lift,dx,dz,U,B,A]=u;
    arms.push({q:new T.Quaternion(x,y,z,w),lift,dx,dz,pen:new T.Quaternion().setFromUnitVectors(V(0,1,0),V(U,B,A).normalize())})
  }
  if(n!==count){p+=11*total;return null}
  const delta=new Float32Array(3*n),nu=normal.slice();
  for(let i=0;i<total;i++,p+=11){
    let b=v.getUint16(p,true)*3;
    for(let j=0;j<3;j++){
     delta[b+j]=v.getInt16(p+2+j*2,true)/180000;
     nu[b+j]=v.getInt8(p+8+j)
    }
  }
  return {arms,delta,nu}
 }
}
// A lecture alternates periods of writing with watching the screen.
// The line being plotted uses the same coordinates on paper and at the nib.
export function plot(profile,u){
 switch(profile){
  case 0:return .0225*Math.sin(u*13.77)*Math.exp(-1.14*u);
  case 1:return .0278*(4.*u*(1.-u)-.5);
  case 2:return .0212*Math.sin(u*11.5-.83);
  default:return -.022*Math.cos(u*6.283185)
 }
}
export function notes(a,t){
 const {seed,scale}=a,n=a.note,style=n.style;
 const period=15.23+seed*11.33,cycles=t/period+seed*17.156,phase=cycles-Math.floor(cycles);
 const gaze=smooth(.033,.106,phase)*(1.-smooth(.526,.621,phase));
 const touch=smooth(.099,.162,phase)*(1.-smooth(.527,.584,phase));
 let s=smooth(.162,.527,phase);
 n.u=s;
 n.down=touch;
 // This page is sized to the available desktop, in metres. Use the
 // writer's coordinate frame so the pen is rigidly attached to the hand.
 const u=s-.5;
 n.x=-.079-.091*u;
 n.z=plot(style,s)-.027;
 n.extra=(1.-touch)*(.026+.004*Math.sin(3.41*t+seed*41));
 a.head=lerp(a.head,-.112+.157*n.x,gaze);
 a.nod=lerp(a.nod,.642+.069*Math.sin(phase*8.1)+.023*Math.sin(2.3*t),gaze);
 a.penLean=.178+.11*seed+.239*gaze;
}
export function paperSite(a,w){
 const {scale:s,place:p}=a;
 if(!p.desktop||!w)return;
 const {top,reach}=p.desktop;
 let z=clamp(reach-.062,.354,.461);
 // Position on the common row axis, with a margin at the cable grommet.
 a.note={base:top/s,style:a.key%4,reach:z/s,pw:1/s,stroke:new T.Matrix4()};
}
export function handMark(a,j,g,arms){
 const n=a.note,o=arms[j],lift=n.base+.0123*n.pw+o.lift;
 if(j===0){
  g.set(.112*n.pw,lift,n.reach-.097*n.pw)
 }else{
  g.set(n.x*n.pw-o.dx,lift+n.extra,n.reach+n.z*n.pw-o.dz)
 }
}
const pt=V(),identity=V(1,1,1);
export function penPose(a,n,effect,arms){
 const grip=arms[1];
 pt.copy(effect[10].p);
 pt.x+=grip.dx;pt.y-=grip.lift;pt.z+=grip.dz;
 n.stroke.compose(pt,grip.pen,identity);
 if(__DEV__){
   n.gap=1000*(pt.y-n.base-.0123*n.pw-n.extra)*a.scale;
   n.err=1000*Math.hypot(pt.x-n.x*n.pw,pt.z-n.reach-n.z*n.pw)*a.scale;
   n.left=1000*(effect[7].p.y-arms[0].lift-n.base-.0123*n.pw)*a.scale
 }
}

