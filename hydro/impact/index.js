import {field} from './field.js';
import {spray} from './spray.js';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function makeImpacts({THREE:T,D,U,scene,camera}){
 const fluid=field(T,D.g.water,D.colliders),drops=spray(T,D.waterGroup??scene,U,D,fluid);
 const prev=D.splash,birds=D.landmarks?.find(e=>e.name==='ecology')?.result?.parts?.birds?.wakes??[];
 const phases=new WeakMap();
 let arm=1;
 D.splash=(x,z,power=1,source={})=>{
   const t=U.time.value,meta=source??{},k=fluid.find(x,z,meta.k);
   if(!k||!(power>0))return;
   prev?.(x,z,power,source);
   const kind=meta.kind??(power===.69?'swim':power===.85?'shore':power===1?'entry':'object');
   const stroke=kind==='swim'||kind==='stroke',wake=kind==='wake';
   const exit=kind==='shore',obj=kind==='object'||kind==='toy'||wake;
   const v=obj?null:D.player?.vel;
   let vx=meta.vx??v?.x??0,vz=meta.vz??v?.z??0,planar=Math.hypot(vx,vz);
   const mass=Math.max(.008,meta.mass??(obj?.65:66));
   const vertical=meta.vy??(obj?-power/(.281*Math.sqrt(mass)):v?.y||-4.25);
   const speed=stroke?.72+planar*.48:exit?1.51:Math.hypot(vertical,.26*planar);
   if(stroke&&!meta.contact&&planar>.001){
    let a=arm*vx/planar,b=arm*vz/planar;
    const X=x-.21*vx/planar+.235*b,Z=z-.21*vz/planar-.235*a;
    if(fluid.find(X,Z)===k){x=X;z=Z;arm=-arm}
   }
   // Limit energy transfer by the effective mass of the wetted hemisphere.
   // The gravity-wave energy density is proportional to rho*g*height².
   const r=stroke?(meta.radius??.144):clamp(meta.radius??(obj?.108:.28),.047,.51);
   if(wake){
     // A translating float displaces the surface without a new entry splash.
     const fr=planar/Math.sqrt(19.62*r);
     const aft=.64*r/Math.max(.05,planar);
     const h=r*Math.min(.087,fr*fr*.23)*Math.sqrt(power);
     if(h>.000045)fluid.emit(k,x-aft*vx,z-aft*vz,t,r,h,2.5,false,vx*.12,vz*.12);
     return
   }
   const waterMass=2094*r**3,effective=mass*waterMass/(mass+waterMass);
   const energy=.5*effective*speed*speed*clamp(power,.01,3);
   const amp=Math.min(r*.35,.204*Math.sqrt(energy/(30819*r*r)));
   if(amp<.00024)return;
   const life=clamp(1.29+r*6.9+amp*15,1.5,4.8);
   const hit=fluid.emit(k,x,z,t,r,amp,life,false,vx,vz);
   if(hit&&energy>.15&&(camera.position.x-x)**2+(camera.position.z-z)**2<65**2)
    drops.launch(hit,energy,speed,vx,vz,stroke)
 };
 function update(dt,t){
   // Sweeps alternate behind the feet. They stay in place as the bird turns.
   const p=camera.position;
   for(const b of birds){
     if(b.speed<.056||(p.x-b.x)**2+(p.z-b.z)**2>38**2)continue;
     const f=phases.get(b)??{next:t+.12+Math.abs(b.x%1)*.33,leg:1};
     phases.set(b,f);if(t<f.next)continue;
     const s=b.scale,period=.46*Math.sqrt(s)/(.53+.88*b.speed);
     const x=b.x-s*(.326*b.dx+.106*b.dz*f.leg),z=b.z-s*(.326*b.dz-.106*b.dx*f.leg);
     const k=fluid.find(x,z,b.waterKey);
     if(k&&k.k===b.waterKey)fluid.emit(k,x,z,t,.086*Math.sqrt(s),.0062*s*clamp(b.speed/.44,.2,1.7),1.84,true);
     f.next=t+period;f.leg*=-1
   }
   fluid.update(t,D.hydro?.wind);drops.update(t)
 }
 return {uniforms:fluid.uniforms,glsl:fluid.glsl,update,sample:(x,z,k,t=U.time.value)=>fluid.sample(x,z,k,t)}
}
