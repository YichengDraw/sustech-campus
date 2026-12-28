import * as T from 'three';
import {pi,tau,group,mesh,box,patch,mat,batch} from './parts.mjs';
import {vehicle} from './vehicle.mjs';

const rimPath=[
  [-.105,.254],[-.117,.275],[-.119,.302],[-.111,.325],[-.099,.338],[-.084,.343],
  [-.058,.344],[-.056,.337],[-.051,.337],[-.048,.344],[-.004,.344],
  [-.002,.336],[.004,.336],[.006,.344],[.049,.344],[.051,.338],[.057,.338],
  [.059,.344],[.085,.343],[.104,.337],[.116,.321],[.12,.3],[.117,.279],[.105,.254]
];

export function wheels(parent,car){
  const rubber=mat(0x212227,.75,0), alloy=mat(0xd6d9dd,.214,.88),
    barrel=mat(0x33373d,.32,.71),disk=mat(0x787b7c,.416,.74),
    bright=mat(0xe33a16,.36,.38),lining=mat(0x101015,.7,.032);
  const built=new Map();
  const list=car.wheels.map(w=>{
    const pivot=group(parent,w.x,w.front?vehicle.base/2:-vehicle.base/2,vehicle.tire);
    const sign=Math.sign(w.x);
    let wheel;
    if(built.has(sign)){
      wheel=built.get(sign).clone();
      pivot.add(wheel);
    }else{
      wheel=group(pivot);
      const tire=patch(wheel,rubber,rimPath.length-1,44,(u,v)=>{
        const [x,r]=rimPath[Math.round(u*(rimPath.length-1))];
        return [sign*x,r*Math.cos(tau*v),r*Math.sin(tau*v)];
      },-sign);
      // Remove the lighting seam at the join of the tire circumference.
      const n=tire.geometry.attributes.normal;
      for(let j=0;j<rimPath.length;j++){
        const k=j+44*rimPath.length;
        const m=new T.Vector3().fromBufferAttribute(n,j).add(new T.Vector3().fromBufferAttribute(n,k)).normalize();
        n.setXYZ(k,m.x,m.y,m.z);
        n.setXYZ(j,m.x,m.y,m.z);
      }
      const plate=(m,x,r,h,steps=40)=>{
        const o=mesh(wheel,m,new T.CylinderGeometry(r,r,h,steps),sign*x);
        o.rotation.z=pi/2;
      };
      const rim=(m,x,r,d)=>{
        const o=mesh(wheel,m,new T.TorusGeometry(r,d,5,44),sign*x);
        o.rotation.y=pi/2;
      };
      plate(barrel,-.039,.262,.134);
      plate(disk,.044,.207,.02);
      plate(lining,.056,.116,.009);
      plate(barrel,.084,.072,.056,18);
      plate(alloy,.112,.048,.014,18);
      plate(barrel,.124,.033,.011,18);
      rim(alloy,.097,.256,.008);
      rim(barrel,.079,.247,.018);
      rim(rubber,.12,.298,.002);
      rim(rubber,.116,.317,.0015);
      for(let i=0;i<5;i++){
        const phi=i*tau/5;
        const c=Math.cos(phi),s=Math.sin(phi);
        mesh(wheel,alloy,new T.CylinderGeometry(.008,.008,.015,6),sign*.115,.055*c,.055*s).rotation.z=pi/2;
        for(const side of [-1,1]){
          const a=phi+side*.127;
          const b=box(wheel,barrel,sign*.084,.154*Math.cos(a),.154*Math.sin(a),.033,.222,.026);
          b.rotation.order='XYZ';
          b.rotation.x=a+side*.064;
          const strip=box(wheel,alloy,sign*.102,.147*Math.cos(a),.147*Math.sin(a),.004,.205,.012);
          strip.rotation.x=a+side*.064;
        }
        for(let j=0;j<4;j++){
          const p=phi+j*tau/20;
          mesh(wheel,lining,new T.CircleGeometry(.006,5),sign*.055,.179*Math.cos(p),.179*Math.sin(p))
              .rotation.y=sign*pi/2;
        }
      }
      batch(wheel);
      built.set(sign,wheel);
    }
    box(pivot,bright,sign*.055,-.162,.012,.042,.073,.171,.018,1).rotation.x=-.065;
    return {pivot,wheel};
  });
  return state=>{
    state.wheels.forEach((w,i)=>{
      list[i].pivot.rotation.z=-w.turn;
      list[i].wheel.rotation.x=w.spin;
    });
  };
}

