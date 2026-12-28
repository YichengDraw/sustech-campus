// Track the plant site rather than its current slot in an instanced LOD.
// A one-metre grid keeps work local to actors at the waterline. Travel limits
// are visual estimates from the plant radius (at most 14.5 cm), with no forces
// applied back to the swimmer or the prop. The hand follows the stroke phase.
export function leafContact(T,D,sites){
 const beds=new Map(),active=new Map(),basis=new T.Matrix4();
 const measure=typeof __DEV__!=='undefined'&&__DEV__;
 const stats={ms:0,contacts:0,props:0,active:0};
 const id=(x,z)=>x+z*65536;
 for(const kind of ['pad','fading','bloom','litter']){
  for(const p of sites[kind]||[]){
   const k=id(Math.floor(p[0]),Math.floor(p[2]));
   let bed=beds.get(k);if(!bed){bed=[];beds.set(k,bed)}
   const flower=kind==='bloom',fall=kind==='litter';
   const r=(flower?.085:fall?.066:.168)*Math.sqrt(p[3]*p[5]);
   const limit=Math.min(.145,flower?.84*r:fall?1.26*r:.73*r);
   bed.push({p,r,limit});
  }
 }
 let last,location,dive=0;
 function press(x,y,z,radius,half,shape,t){
  // Vertical capsule for the visitor, sphere for a ball. Use the actual
  // rotated box or cylinder for boards, books, cups and other rigid bodies.
  const box=shape?.size,cyl=shape?.cylinder;
  let m,sx,sy,sz;
  if(box||cyl){
   m=basis.makeRotationFromQuaternion(shape.mesh.quaternion).elements;
   sx=cyl?cyl[1]:box[0]*.5;sz=cyl?sx:box[2]*.5;sy=cyl?cyl[0]*.5:box[1]*.5;
   radius=Math.hypot(sx,sy,cyl?0:sz);
   half=Math.abs(m[5])*sy+(cyl?sx*Math.hypot(m[1],m[9]):Math.abs(m[1])*sx+Math.abs(m[9])*sz);
  }
  const R=radius+.24,hiX=Math.floor(x+R),hiZ=Math.floor(z+R);
  let sheet,water;
  for(let i=Math.floor(x-R);i<=hiX;i++)for(let j=Math.floor(z-R);j<=hiZ;j++){
   const bed=beds.get(id(i,j));if(!bed)continue;
   for(const s of bed){
    const {p,r,limit}=s;
    let dx=p[0]-x,dz=p[2]-z;
    if(dx*dx+dz*dz>(radius+r)**2)continue;
    const k=p[9];if(Math.abs(y-k.y)>half+.18)continue;
    if(k!==sheet){
     sheet=k;water=D.hydro.sample(x,z,k,t)?.y??k.y;
    }
    const h=water-y;
    if(Math.abs(h)>=half)continue;
    let span,gap;
    if(!m){
     const dh=Math.max(0,Math.abs(h)-half+radius);
     span=Math.sqrt(Math.max(0,radius*radius-dh*dh));
     gap=Math.hypot(dx,dz)-span;
    }else{
     const a=m[0]*dx+m[1]*h+m[2]*dz,b=m[4]*dx+m[5]*h+m[6]*dz,c=m[8]*dx+m[9]*h+m[10]*dz;
     const f=cyl?Math.max(0,1-sx/Math.max(1e-7,Math.hypot(a,c))):0;
     const u=cyl?a*f:a-Math.min(sx,Math.max(-sx,a));
     const v=b-Math.min(sy,Math.max(-sy,b));
     const w=cyl?c*f:c-Math.min(sz,Math.max(-sz,c));
     gap=Math.hypot(u,v,w);
     if(gap>.0001){
      const nx=m[0]*u+m[4]*v+m[8]*w,nz=m[2]*u+m[6]*v+m[10]*w;
      if(nx*nx+nz*nz>.000001){dx=nx;dz=nz}
     }
    }
    if(gap>=r)continue;
    const length=Math.hypot(dx,dz);
    let q=active.get(p);
    if(!q){q={x:0,z:0,u:0,v:0,tx:0,tz:0,limit};active.set(p,q)}
    const amount=Math.min(.935*limit,r-gap);
    q.tx+=amount*(length>.0001?dx/length:p[6]);
    q.tz+=amount*(length>.0001?dz/length:p[7]);
    if(measure)stats.contacts++;
   }
  }
 }
 // Closed-form damped spring, metres and seconds. A firmer response while
 // pressed gives way to the slower rebound of a released petiole.
 function update(t){
  if(t===last)return;
  const dt=last===undefined?0:t-last;last=t;
  if(dt<0){active.clear();dive=0;return}
  const start=measure?performance.now():0;
  if(measure)stats.contacts=stats.props=0;
  const p=D.player;
  // player.js lowers the head while the physics capsule stays upright on
  // shallow beds. Mirror its dive control, without reading either camera.
  if(!p?.swim||p.here!==location)dive=0;
  location=p?.here;
  if(p?.feet&&!p.fly&&!p.bus&&!p.bike&&!p.seat&&!p.boat&&!p.lift){
   const a=p.feet,stroke=p.stroke;
   if(p.swim){
    const input=p.input,sub=input.down.has('KeyC')||input.down.has('ControlLeft')||input.up<-.6;
    dive+=(Number(sub)-dive)*(-Math.expm1(-dt*(sub?3.7:4.96)));
   }
   const h=(p.world.height-.98*dive)*.5;
   press(a.x,a.y+h,a.z,p.world.wide,h,null,t);
   if(p.swim&&stroke&&!p.held&&!p.releasing&&!p.shore){
    // The wrists follow the same horizontal stroke as gesture.js. Offset to
    // each palm centre, still using player coordinates for spectator views.
    const sin=Math.sin(p.yaw),cos=Math.cos(p.yaw),v=stroke.reach+.065;
    const top=a.y+p.eye-.98*dive+stroke.bob-stroke.drop;
    for(let side=-1;side<=1;side+=2){
     const u=stroke.width*side;
     press(a.x+cos*u+sin*v,top,a.z+sin*u-cos*v,.074,.074,null,t);
    }
   }
  }
  for(const o of D.toys){
   if(o.enabled===false||!o.mesh||(o===p?.held?p.fly:!(o.immersed>0)))continue;
   const a=o.mesh.position;
   press(a.x,a.y,a.z,o.radius||0,o.radius||0,o,t);
   if(measure)stats.props++;
  }
  for(const [site,q] of active){
   const target=Math.hypot(q.tx,q.tz),held=target>1e-7;
   const cap=Math.min(1,q.limit*.935/Math.max(1e-8,target));
   const a=q.tx*cap,b=q.tz*cap;
   q.tx=q.tz=0;
   const damping=held?12:4.85,w=held?15:6.65;
   const e=Math.exp(-damping*dt),c=Math.cos(w*dt)*e,s=Math.sin(w*dt)*e/w;
   const x=q.x-a,z=q.z-b,acc=(damping*damping+w*w)*s;
   q.x=a+(c+damping*s)*x+q.u*s;q.z=b+(c+damping*s)*z+q.v*s;
   q.u=(c-damping*s)*q.u-acc*x;q.v=(c-damping*s)*q.v-acc*z;
   const length=Math.hypot(q.x,q.z);
   if(length>q.limit){
    const nx=q.x/length,nz=q.z/length,radial=Math.max(0,nx*q.u+nz*q.v);
    q.x=nx*q.limit;q.z=nz*q.limit;
    q.u-=radial*nx;q.v-=radial*nz;
   }else if(!held&&length<.00008&&q.u*q.u+q.v*q.v<1e-6)active.delete(site);
  }
  if(measure){stats.ms=performance.now()-start;stats.active=active.size}
 }
 return {update,active,stats};
}
