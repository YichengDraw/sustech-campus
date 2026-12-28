import {T,D,V,H,PI,TAU,clamp,smooth,lerp,wrap,spawn,signal as U} from './base.js';
import {strFromU8} from 'fflate';
import {coach,busLength,busWidth} from './shuttleModel.js';
import {refreshBeams} from './passingBeam.js';
import {stops} from './stops.js';
const wrapS=(s,L)=>s-Math.floor(s/L)*L;
function circuit(data){
 const {route,line}=data,n=route.length;
 let S=[0],L=0;
 for(let i=0;i<n;i++){
  let a=route[i],b=route[(i+1)%n];
  L+=Math.hypot(b[0]-a[0],b[1]-a[1]);S.push(L);
 }
 let N=Math.ceil(L/.605),ds=L/N,k=0;
 const X=new Float64Array(N),Z=new Float64Array(N),Y=new Float32Array(N),A=new Float64Array(N),G=new Float32Array(N),C=new Float32Array(N),W=new Float32Array(N),R=new Float32Array(N);
 function smoothField(src,steps=1){
   const val=new Float64Array(N);
   for(let i=0;i<N;i++){
    let w=0,h=0;
    for(let j=-steps;j<=steps;j++){let g=(steps+1-Math.abs(j));h+=src[(N+i+j)%N]*g;w+=g}
    val[i]=h/w
   }
   src.set(val)
 }
 for(let i=0;i<N;i++){
  let t=ds*i;while(k<n-1&&t>S[k+1])k++;
  let a=route[k],b=route[(k+1)%n],u=(t-S[k])/(S[k+1]-S[k]);
  X[i]=lerp(a[0],b[0],u);Z[i]=lerp(a[1],b[1],u);Y[i]=H(X[i],Z[i])
 }
 smoothField(Y,2);
 for(let i=0;i<N;i++){
  let a=(i-4+N)%N,b=(i+4)%N;
  A[i]=Math.atan2(X[b]-X[a],Z[a]-Z[b]);
  G[i]=Math.atan2(Y[b]-Y[a],ds*8);
  let u=Math.cos(A[i])*.973,v=Math.sin(A[i])*.973;
  R[i]=clamp((H(X[i]+u,Z[i]+v)-H(X[i]-u,Z[i]-v))*.486,-.085,.085)
 }
 smoothField(R,4);
 for(let i=0;i<N;i++){
  C[i]=wrap(A[(i+3)%N]-A[(i+N-3)%N])/(6*ds);
  W[i]=clamp(Math.sqrt(1.391/(Math.abs(C[i])+.001)),2.176,7.13)
 }
 // Apply a backwards braking pass so tight turns are entered at the target speed.
 for(let i=2*N-1;i>=0;i--){let v=W[(i+1)%N];W[i%N]=Math.min(W[i%N],Math.sqrt(v*v+2*1.296*ds))}
 function sample(s,out={}){
  let t=wrapS(s,L)/ds,i=Math.min(N-1,Math.floor(t)),j=(i+1)%N,f=t-i;
  out.x=lerp(X[i],X[j],f);out.z=lerp(Z[i],Z[j],f);out.y=lerp(Y[i],Y[j],f);
  out.yaw=wrap(A[i]+wrap(A[j]-A[i])*f);out.grade=lerp(G[i],G[j],f);out.lean=lerp(R[i],R[j],f);
  out.curve=lerp(C[i],C[j],f);out.limit=lerp(W[i],W[j],f);return out
 }
 let c={line,L,sample,route};
 c.stops=data.stops.map(([name,s,x,z,tx,tz],index)=>({name,line,index,s,x,z,tx,tz,a:Math.atan2(-tz,tx),circuit:c}));
 return c
}
function at(bus,s,instant=false){
 const last=bus.yaw||0,o=bus.model.root;
 bus.s=wrapS(s,bus.path.L);bus.path.sample(bus.s,bus);
 o.position.set(bus.x,bus.y+.016,bus.z);o.rotation.set(bus.grade,-bus.yaw,bus.lean,'YXZ');
 if(bus.rider){
  if(!instant)bus.rider.yaw=wrap(bus.rider.yaw+wrap(bus.yaw-last));
  else bus.rider.yaw=bus.yaw
 }
 let q=bus.proxy;
 if(instant&&q?.body){
  o.updateWorldMatrix(true,false);
  q.rot.copy(o.quaternion);q.center.fromArray(q.offset).applyQuaternion(q.rot).add(o.position);
  q.body.setTranslation(q.center,true);q.body.setRotation(q.rot,true)
 }
 if(q)q.active=true
}
function sound(bus,open){
 let p=bus.model.root.position;
 if(D.player&&p.distanceToSquared(D.player.feet)<38**2)D.sound?.bus(open,p)
}
function dock(bus,j,dwell=8.15,snap=false){
 bus.docked=j;bus.next=(j+1)%bus.stops.length;
 bus.dwell=dwell;bus.speed=bus.accel=0;
 if(snap)bus.door=.994;
 at(bus,bus.stops[j].s,snap);
 if(D.player)sound(bus,true);
 if(bus.rider){
   D.ui?.tell?.('到达 '+bus.stops[j].name+'　·　按 E 下车');
   if(bus.request)bus.leaveIn=.807;
 }
}
function make(parent,c,j,index){
 let b=coach(c.line,index);
 let bus={line:c.line,index,path:c,stops:c.stops,dwell:0,docked:-1,next:j,door:0,distance:0,accel:0,speed:0,curve:0,model:b,hud:'init',rider:null,seat:0,request:false,leaveIn:-1};
 parent.add(b.root);
 bus.proxy={pivot:b.root,offset:[0,1.662,0],size:[busWidth-.03,2.724,busLength-.141],active:true,bus};
 D.kinematics.push(bus.proxy);
 dock(bus,j,7.11+.71*index,true);
 b.pose(bus,40);return bus
}
// Opposing swept footprints of the two coaches, measured against both circuits.
// Stop before the swept section. The closest vehicle owns it until its tail clears.
const gives=[
 [[28.6,54.85],[-79.5,-51.45]],
 [[560.14,579.15],[-608.8,-589.7]],
 [[1131,1154],[-1172,-1144]],
 [[933.13,941.85],[-967.6,-951.79]],
 [[2083.71,2091,1],[3699.31,3706.17,2]],
 [[4278.16,4288.38,1],[1484.73,1495.1,2]]
];
function approach(b,r){
 if(r[2]&&r[2]!==b.line)return null;
 let x=b.s-(r[0]<0?b.path.L:0);
 return x>r[1]||r[0]-x>43?null:r[0]-x
}
function yieldSpace(bus,fleet){
 let stop=1e5;
 for(let set of gives)for(let i=0;i<2;i++){
   let d=approach(bus,set[i]);
   if(d===null||d<-.09)continue;
   for(let other of fleet){
    if(bus===other||other.dwell>.68)continue;
    let q=approach(other,set[1-i]);
    if(q===null)continue;
    if(q<-.09||q<d-.07||Math.abs(q-d)<=.07&&i===1){stop=Math.min(stop,d);break}
   }
 }
 return Math.max(0,stop)
}
function roomToBrake(bus,p,fleet){
 let look=9.44+bus.speed*bus.speed*.371,dist=yieldSpace(bus,fleet);
 let a=Math.sin(bus.yaw),b=-Math.cos(bus.yaw);
 function project(x,z,rad,l){
  let u=(x-bus.x)*a+(z-bus.z)*b;
  if(u<.12||u>look+l)return;
  let v=-(x-bus.x)*b+(z-bus.z)*a;
  let curveV=.5*bus.curve*u*u;
  if(Math.abs(v-clamp(curveV,-3.82,3.82))<rad)dist=Math.min(dist,Math.max(0,u-l))
 }
 if(!p.fly&&!p.bus&&Math.abs(p.feet.y-bus.y)<3.24)project(p.feet.x,p.feet.z,p.bike?2.05:1.843,p.bike?6.871:5.892);
 if(p===D.player&&D.walkers){
  for(let c of D.walkers.around){
   if(Math.abs(c.y-bus.y)>1.94||Math.abs(c.x-bus.x)>34||Math.abs(c.z-bus.z)>34)continue;
   let dx=Math.sin(c.yaw),dz=Math.cos(c.yaw),heading=dx*a+dz*b;
   let f=(c.x-bus.x)*a+(c.z-bus.z)*b;
   if(f<3.3||f>29)continue;
   let v=-(c.x-bus.x)*b+(c.z-bus.z)*a;
   let drift=(-dx*b+dz*a)*c.speed;
   if(Math.abs(heading)<.77&&Math.abs(v)>1.8&&v*drift<0&&f>5.2){
    let eta=(f-4.37)/Math.max(1.35,bus.speed);
    if(eta>2.35&&Math.abs(v+drift*eta)<1.66&&c.speed>.52)project(c.x+dx*c.speed*eta,c.z+dz*c.speed*eta,1.81,5.44)
   }
   project(c.x,c.z,c.carriage?1.662:1.572,c.carriage?6.113:5.429)
  }
 }
 for(let q of fleet){
  if(q===bus||Math.abs(q.x-bus.x)>43||Math.abs(q.z-bus.z)>43)continue;
  let d=Math.cos(bus.yaw-q.yaw);
  if(d<-.45)continue;
  if(bus.path===q.path){
    let dif=wrapS(q.s-bus.s,bus.path.L);
    if(dif<29)dist=Math.min(dist,Math.max(0,dif-10.22))
  }else if(d>.51||bus.line>q.line)project(q.x,q.z,2.73,10.41)
 }
 return dist
}
function travel(bus,dt,p,fleet){
 if(bus.driverStep)return bus.driverStep(dt,roomToBrake(bus,p,fleet));
 if(bus.dwell>0){
  let w=bus.dwell;bus.dwell=Math.max(0,w-dt);
  if(bus.dwell<=.938&&w>.938)sound(bus,false);
  bus.door=clamp(bus.door+(bus.dwell>.938?1.58:-1.348)*dt,0,1);
  return
 }
 let L=bus.path.L,delta=wrapS(bus.stops[bus.next].s-bus.s,L);
 if(delta<.072){dock(bus,bus.next);return}
 let avoid=roomToBrake(bus,p,fleet),brake=avoid<delta;
 let gap=Math.min(delta,avoid);
 let drive=Math.min(bus.limit*(1-.114*U.wet.value),Math.sqrt(2*Math.max(0,gap-.036)*(brake?2.126:1.395)));
 if(!brake&&gap<.459)drive=Math.max(.39,drive);
 let a=clamp((drive-bus.speed)*(brake?3.53:2.813),brake?-4.67:-2.14,1.267-2.27*bus.grade);
 bus.accel=lerp(bus.accel,a,1-Math.exp(-dt*(brake?12.73:5.812)));
 if(!brake&&gap<.47&&bus.speed<.188)bus.accel=Math.max(.491,bus.accel);
 let v=clamp(bus.speed+bus.accel*dt,0,7.26);
 let inc=Math.min(gap,(bus.speed+v)*.5*dt);
 bus.speed=inc+.000001<.5*(bus.speed+v)*dt?0:v;
 if(delta-inc<.049){bus.distance+=delta;dock(bus,bus.next);return}
 if(inc<=0)return;
 bus.distance+=inc;at(bus,bus.s+inc)
}
const views=[
 [.063,2.143,-2.098,0,-.116,'前排'],
 [.851,1.735,-.988,1.324,-.092,'右侧车窗'],
 [-.84,1.735,1.009,-1.271,-.091,'左侧车窗'],
 [0,2.224,3.639,0,-.12,'车厢后排'],
 [0,4.532,11.172,0,-.145,'车外跟随']
];
function seat(p,change=false){
 let bus=p.bus;if(!bus)return;
 if(change)bus.seat=(bus.seat+1)%views.length;
 let v=views[bus.seat];
 p.yaw=wrap(bus.yaw+v[3]);p.pitch=v[4];p.roll=0;
 if(change)D.ui?.tell(v[5])
}
function release(p,quiet=false){
 let bus=p.bus;if(!bus)return;
 p.bus=null;bus.rider=null;bus.request=false;bus.leaveIn=-1;
 p.speed=0;p.moving=false;p.roll=0;p.clear();
 if(quiet)return;
 let s=bus.stops[bus.docked],right=V(Math.cos(bus.yaw),0,Math.sin(bus.yaw)),forw=V(Math.sin(bus.yaw),0,-Math.cos(bus.yaw));
 let spot=bus.model.root.position.clone().addScaledVector(right,2.425).addScaledVector(forw,-.664);
 let loc=p.world.safePoint(spot.x,spot.z,H(spot.x,spot.z))||s.platform;
 bus.dwell=Math.max(bus.dwell,2.304);
 let [x,y,z]=loc;
 p.warp({name:s.name+' · 下车',pos:[x,y+p.eye,z],target:[x+right.x*5,y+1.373,z+right.z*5]});
 D.ui?.tell('已下车 · '+s.name)
}
function overlaps(a,b){
 let x=a.x-b.x,z=a.z-b.z;
 if(x*x+z*z>92)return false;
 let c=Math.abs(Math.cos(a.yaw-b.yaw)),s=Math.abs(Math.sin(a.yaw-b.yaw));
 const halfL=busLength*.5+.36,halfW=busWidth*.5+.135,ml=(1+c)*halfL+s*halfW,mw=(1+c)*halfW+s*halfL;
 function hit(y){
  let u=Math.cos(y),v=Math.sin(y);
  return Math.abs(x*u+z*v)<mw&&Math.abs(x*v-z*u)<ml
 }
 return hit(a.yaw)&&hit(b.yaw)
}
// Time skips should clear only a coach actually occupying the target bay.
function clearBay(bus,stop){
 const tgt=bus.path.sample(stop.s),fleet=D.shuttle.fleet;
 for(let q of fleet){
  if(q===bus||!overlaps(q,tgt))continue;
  for(let d=14.5;d<=197;d+=4.77){
   let pos=q.path.sample(q.s+d);
   if(overlaps(tgt,pos)||fleet.some(a=>a!==bus&&a!==q&&overlaps(pos,a)))continue;
   q.dwell=q.door=q.speed=q.accel=0;q.distance+=d;
   at(q,q.s+d,true);
   q.next=q.stops.findIndex(k=>k.s>q.s+.16);
   if(q.next===-1)q.next=0;
   q.docked=(q.next+q.stops.length-1)%q.stops.length;
   q.model.pose(q,0);break
  }
 }
}
function board(p,bus,stop){
 if(p.bike||p.swim||p.lift||p.fly||p.game||p.guide||p.shore)return;
 if(p.seat)p.stand();if(p.held)p.drop(true);
 p.clear();p.vel.setScalar(0);p.grounded=true;p.moving=false;p.world.player.setEnabled(false);
 bus.rider=p;p.bus=bus;bus.seat=0;bus.request=false;bus.leaveIn=-1;
 clearBay(bus,stop);dock(bus,stop.index,4.37,true);seat(p);
 p.feet.set(bus.x,bus.y+.52,bus.z);bus.model.root.visible=true;bus.model.pose(bus,0);
 D.ui?.tell('已上车 · '+bus.line+' 路　空格换座　G 直达下一站');
 p.focus=null;p.activity?.()
}
function atStop(p,stop,list){
 const c=stop.circuit;
 let running=list.filter(b=>b.path===c);
 let best=null,cost=Infinity;
 for(let b of running){
   let d=wrapS(stop.s-b.s,c.L);
   if(d>c.L-13.72)d=13.72;
   if(d<cost){cost=d;best=b}
 }
 if(best)return board(p,best,stop)
}
export function shuttles(parent){
 let rows=JSON.parse(strFromU8(D.data['bus.json'])),paths=rows.map(circuit);
 let stations=stops(parent,paths),fleet=[];
 // Stagger initial departure points, keeping several vehicles on both circuits.
 for(let c of paths){
  for(let [index,j] of (c.line===1?[10,2,5,8,13,16,0]:[7,1,4,10,13,15,17]).entries()){
   let b=make(parent,c,j,index);
   if(fleet.some(o=>Math.hypot(o.x-b.x,o.z-b.z)<13.16)){
    b.dwell=b.door=0;b.next=j;at(b,b.s-38.36,true)
   }
   fleet.push(b)
  }
 }
 let choice=0;
 function nearby(p){
  if(p.game||p.bike||p.seat||p.swim||p.lift||p.held||p.fly||p.guide||p.shore)return null;
  let {x,y,z}=p.feet,best=null,r=1e6;
  for(let st of stations){
   let a=x-st.x,b=z-st.z;if(Math.abs(a)>9||Math.abs(b)>9||Math.abs(st.platform[1]-y)>2.65)continue;
   let lat=-st.tz*a+st.tx*b,len=a*st.tx+b*st.tz;
   if(lat<1.24||lat>3.65||len< -5.37||len>6.36)continue;
   let h=Math.abs(lat-2.43)+Math.abs(len-1.71)*.19;
   if(h<r){r=h;best=st}
  }
  return best
 }
 function option(s){return s.options[choice%s.options.length]}
 function focus(p){
  let bus=p.bus;
  if(bus){
   let st=bus.stops[bus.next],text;
   if(bus.dwell>.921)text=bus.stops[bus.docked].name+' · 下车';
   else text=(bus.request?'取消下车':'下一站下车')+' · '+st.name;
   return {kind:'bus',label:text}
  }
  let s=nearby(p);
  if(!s)return null;
  let st=option(s),next=st.circuit.stops[(st.index+1)%st.circuit.stops.length];
  return {kind:'stop',o:st,shared:s.options.length>1,label:'乘 '+st.line+' 路 · 下一站 '+next.name}
 }
 function take(p,f){
  if(!p.bus){if(f?.kind==='stop')atStop(p,f.o,fleet);return}
  if(p.bus.dwell>.921){release(p);return}
  p.bus.request=!p.bus.request;D.ui?.tell(p.bus.request?'已按下车铃 · 到站自动下车':'已取消下车')
 }
 function skip(p){
  let b=p.bus;
  if(!b){let s=nearby(p);if(!s||s.options.length<2)return false;choice=(choice+1)%s.options.length;p.focus=focus(p);D.ui?.tell('候车 · '+p.focus.o.line+' 路');return true}
  let next=b.next,st=b.stops[next];
  clearBay(b,st);
  b.distance+=wrapS(st.s-b.s,b.path.L);dock(b,next,7.486,true);b.model.pose(b,0);
  p.feet.set(b.x,b.y+.52,b.z);
  p.focus=focus(p);p.activity?.();seat(p);return true
 }
 function step(dt,p){
  for(let b of fleet)travel(b,dt,p,fleet);
  let b=p.bus;if(!b)return;
  p.speed=b.speed;p.feet.set(b.x,b.y+.52,b.z);p.grounded=true;p.moving=b.speed>.04;
  if(b.leaveIn>=0){b.leaveIn-=dt;if(b.leaveIn<0)release(p)}
 }
 function cameraView(p,cam){
  let b=p.bus;if(!b)return;
  let v=views[b.seat],obj=b.model.car;
  obj.updateWorldMatrix(true,false);
  const nod=smooth(.54,1.56,-p.pitch),reach=nod*(b.seat===0?.142:.091);
  const dyaw=p.yaw-b.yaw;
  cam.position.set(v[0]+Math.sin(dyaw)*reach,v[1]-nod*.08,v[2]-Math.cos(dyaw)*reach).applyMatrix4(obj.matrixWorld);
  if(b.seat===4){
   let heading=p.yaw,j=V(b.x,b.y+2.241,b.z),k=V(-Math.sin(heading),.28,Math.cos(heading)).normalize(),t=p.world.ray(j,k,10.96,b.proxy.col);
   cam.position.copy(j).addScaledVector(k,t?Math.max(1.92,t.t-.74):10.41)
  }
  cam.rotation.set(p.pitch+(b.seat===4?0:b.grade-.0031*b.accel),-p.yaw,b.seat===4?0:b.lean-.0087*b.curve*b.speed*b.speed,'YXZ');cam.updateMatrixWorld()
 }
 function visual(dt,t,camera){
  for(let b of fleet){
   let o=b.model.root,dist=o.position.distanceTo(camera.position);
   // A registered roadside camera can land inside a paused bus. Allow that
   // vehicle to clear the shot while keeping the driver's state and route.
   o.visible=(!!b.rider||dist<502)&&!(D.photoTripod&&dist<7.25);
   if(!o.visible)continue;
   b.model.pose(b,dist,dt)
  }
  refreshBeams(fleet,camera,dt)
 }
 D.updates.push(visual);
 D.shuttle={paths,stations,fleet,travel,step,focus,take,board,skip,release,seat,cameraView,dock,at,option,nearby};
}

