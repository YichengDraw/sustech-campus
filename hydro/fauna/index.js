// The ecology rigs already steer, paddle, dive and avoid the shore. Here the
// waterplane under each hull drives the additional heave, pitch and roll.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const angle=x=>Math.atan2(Math.sin(x),Math.cos(x));
const spring=()=>({p:0,v:0});
function move(s,goal,omega,dt,damping=.74){
 const n=Math.max(1,Math.ceil(dt*85)),h=dt/n;
 for(let i=0;i<n;i++){
   s.v+=h*omega*((goal-s.p)*omega-2*damping*s.v);
   s.p+=s.v*h
 }
 return s.p
}
export function installFauna({D,U,camera}){
 const ecology=D.landmarks?.find(o=>o.name==='ecology')?.result;
 if(!ecology?.parts)return {update(){}};
 const {birds,fish}=ecology.parts;
 const byKey=key=>D.g.water.find(k=>k.k===key);
 const roots=birds.group.children.filter(g=>g.name.endsWith(' · 水面')).flatMap(g=>g.children.filter(r=>r.isGroup));
 const rigs=birds.wakes.map((w,i)=>({root:roots[i],w,k:byKey(w.waterKey),heave:spring(),pitch:spring(),
   roll:spring(),yaw:spring(),side:spring(),ahead:spring(),last:-10}));
 const shoals=fish.schools.map(s=>({s,k:byKey(s.waterKey),heights:new Float32Array(s.n),last:-10}));
 // Keep the existing dorsal capture and vessel uniforms, but do that pass
 // after updating the wave spectrum and instance locations for this frame.
 let pending=false;
 const pass=ecology.water,draw=pass.update;
 pass.update=()=>{pending=true};
 const splash=D.splash,hits=[];
 D.splash=(x,z,power=1,meta)=>{
   const out=splash(x,z,power,meta);
   if(power>.15&&meta?.kind!=='wake'){
     if(hits.length===8)hits.shift();
     const basin=typeof meta?.k==='string'?byKey(meta.k):meta?.k;
     hits.push({x,z,t:U.time.value,power:clamp(power,.1,1.65),basin})
   }
   return out
 };
 function alarm(x,z,k,t){
   let best=0,ax=0,az=0;
   for(const e of hits){
     if(e.basin&&e.basin.k!==k.k)continue;
     let dx=x-e.x,dz=z-e.z,d=Math.hypot(dx,dz),age=t-e.t;
     if(d>1.47+1.43*e.power||age<.036*d)continue;
     const q=e.power*Math.exp(-age*2.1)*Math.max(0,1-d/(1.47+1.43*e.power));
     if(q>best){best=q;ax=dx/(d+.0001);az=dz/(d+.0001)}
   }
   return {x:ax,z:az,power:Math.min(1,best)}
 }
 function rock(b,dt,t){
   const {w,k,root}=b;
   if(!root?.parent.visible||!k)return;
   if(Math.hypot(w.x-camera.position.x,w.z-camera.position.z,k.y-camera.position.y)>31){
     root.rotation.set(0,-Math.atan2(w.dz,w.dx),0,'YXZ');return
   }
   const s=w.scale,a=alarm(w.x,w.z,k,t),turn=Math.atan2(w.dz,w.dx);
   const along=w.dx*a.x+w.dz*a.z,across=w.dx*a.z-w.dz*a.x;
   const deflect=-a.power*clamp(1.83*across,-1,1);
   if(t-b.last>.48){
     for(const q of [b.yaw,b.heave,b.pitch,b.roll,b.ahead,b.side])q.p=q.v=0;
     b.heading=turn
   }
   const slip=angle(turn-b.heading)/Math.max(.012,dt);
   b.heading=turn;b.last=t;
   // Added-mass response scales with the square root of hull length.
   const freq=1/Math.sqrt(s),yaw=move(b.yaw,deflect+.042*slip,7.2*freq,dt);
   const side=move(b.side,.27*s*a.power*across,6.5*freq,dt);
   const ahead=move(b.ahead,.198*s*a.power*along,6.5*freq,dt);
   const x=w.x+w.dx*ahead-w.dz*side,z=w.z+w.dz*ahead+w.dx*side;
   const theta=turn-yaw,fx=Math.cos(theta),fz=Math.sin(theta);
   const probe=(u,v)=>D.hydro.sample(x+fx*u-fz*v,z+fz*u+fx*v,k,t);
   const half=.263*s,beam=.115*s;
   const A=probe(half,0),B=probe(-half,0),C=probe(0,beam),E=probe(0,-beam),M=probe(0,0);
   const mean=(A.y+B.y+C.y+E.y+4*M.y)*.125;
   const velocity=(A.vy+B.vy+C.vy+E.vy+4*M.vy)*.125;
   const target=mean-k.y+clamp(velocity*.037,-.017*s,.017*s);
   const heave=move(b.heave,target,15.3*freq,dt,.71);
   const pitch=move(b.pitch,clamp(Math.atan2(A.y-B.y,2*half)+.082*a.power,-.21,.21),12.5*freq,dt);
   const roll=move(b.roll,clamp(Math.atan2(E.y-C.y,2*beam)-.029*b.yaw.v,-.247,.247),10.9*freq,dt);
   root.rotation.set(roll,-theta,pitch,'YXZ');
   root.position.set(x,mean+clamp(k.y+heave-mean,-.041*s,.041*s),z);
   // The original flock simulation overwrites wake data on the next frame.
   w.x=x;w.z=z;w.dx=fx;w.dz=fz
 }
 function dive(o,dt,t){
   const {s,k,heights}=o;
   if(!s.visible||!k)return;
   const {locationSize:loc}=s.mesh.geometry.attributes;
   let active=false;
   for(let i=0;i<s.fish.length;i++){
     const f=s.fish[i],x=s.x+f.px,z=s.z+f.pz;
     const a=alarm(x,z,k,t);
     if(a.power>.008){
       // Feed the existing avoidance controller; retain its ellipse limits.
       f.threat=Math.max(f.threat,a.power);
       f.turn=clamp(f.turn+clamp(angle(Math.atan2(a.z,a.x)-f.a),-1,1)*a.power*12*dt,-3.52,3.52)
     }
     const mid=D.hydro.sample(x,z,k,t);
     const depth=f.depth+.061*a.power;
     const target=Math.min(k.y,mid.y)-depth;
     let y=t-o.last>.5?target:heights[i]+(target-heights[i])*(1-Math.exp(-6.5*dt));
     // Carp body stations and dorsal-fin envelope from ecology/carp.js.
     // Only a surface-feeding fish needs the extra head and tail probes.
     if(y>mid.y-.21*f.size-.052){
       const u=Math.cos(f.a)*f.size,v=Math.sin(f.a)*f.size;
       const fore=D.hydro.sample(x+.33*u,z+.33*v,k,t).y;
       const aft=D.hydro.sample(x-.49*u,z-.49*v,k,t).y;
       y=Math.min(y,mid.y-.176*f.size-.012,fore-.094*f.size-.011,aft-.119*f.size-.011)
     }
     heights[i]=y;
     loc.setY(i,y);active=true
   }
   if(active)loc.needsUpdate=true;
   o.last=t
 }
 function update(dt,t){
   dt=clamp(dt,0,.18);
   while(hits.length&&t-hits[0].t>2.41)hits.shift();
   if(!pending)return;
   pending=false;
   for(const b of rigs)rock(b,dt,t);
   for(const o of shoals)dive(o,dt,t);
   draw(dt,t,camera,U.night.value)
 }
 return {update}
}
