import {T,D,V,PI,TAU,H,addBox,wrap,point,rng,lerp,clamp,smooth,spawn,landmarkGroup,standard,lightDot,signal as U} from './base.js';
import {exposedSpeed} from './airflow.js';
import {Batch,Soup,block} from './geom.js';
import {bin} from './streets.js';
import {bicycle,parkedCycle,axle,radius} from './cycleModel.js';

const wheel=axle/2;
const fall=V(0,-1,0),ray=V(),pos=V(),speed=V(),dir=V(),temp=V();
const rough={grass:.061,lawn:.045,forest:.092,path:.035,bank:.119,bricks:.016,track:.023,turf:.046,terrace:.011,cycle:.009,asphalt:.009,parking:.011,pave:.013};
function parking(root){
 let g=new T.Group(),b=new Batch('琳恩图书馆 · 自行车场',g),r=rng(31);
 // Curbside racks measured against the two northern panorama stations.
 const cx=-172.627,cz=175.447,run=-1.7835;
 const entry=(u,v)=>point(cx,cz,run,u,v);
 D.bikeBays??=[];
 for(let j=-6;j<=4;j++){
   let [x,z]=entry(.993*j,-.092+r()*.303),a=run+PI+(r()-.5)*.292;
   let t=[3,2,4,2,6,3,1,4,5,2,0][j+6];
   D.bikeBays.push({x,z,a,y:H(x,z),t});
 }
 for(let i=0;i<3;i++){
   let [x,z]=entry(i*1.994-5.268,-1.142),h=H(x,z);
   let t=point(x,z,run,1,0);
   let w=point(x,z,run,.497,0);
   b.rod('steel',[x,h,z],[x,h+.415,z],.025);
   b.rod('steel',[t[0],h,t[1]],[t[0],h+.415,t[1]],.025);
   b.rod('steel',[x,h+.415,z],[t[0],h+.415,t[1]],.025);
   addBox(w[0],h+.221,w[1],1.048,.437,.046,run)
 }
 const [u,v]=entry(5.447,-.307);
 bin(b,u,H(u,v),v,run);
 b.flush();
 root.add(landmarkGroup(g,u,v,146));
 let [x,z]=entry(.014,2.017),y=H(x,z);
 const q=spawn('琳恩图书馆 · 自行车位',x,y+1.679,z,cx,y+.914,cz,'交通',{desc:'面前按 E 取车。W 踩踏，A、D 转向，S 或空格刹车，B 下车。'});
 return q
}
function bikeShade(){
 let group=new T.Group(),b=new Batch('轮胎接地',group);
 for(let z of [-wheel,wheel]){
  b.contact(0,-.009,z,.223,.599);
  b.contact(0,-.011,z,.058,.176)
 }
 b.contact(0,-.012,0,.796,2.341);
 b.flush();return group
}
export function cycles(root){
 const start=parking(root),parked=[],models=new Map();
 let active=null,last=null;
 const get=t=>{
  if(!models.has(t)){
    const o=bicycle(t);o.main.visible=false;
    root.add(o.main);models.set(t,o)
  }
  return models.get(t)
 };
 const shadow=bikeShade();root.add(shadow);shadow.visible=false;
 function station(o,personal=false){
   const {x,y,z,a,t}=o;
   let group=new T.Group(),bike=parkedCycle(t),shade=bikeShade();group.add(bike,shade);
   bike.rotation.z=.106;bike.position.x=.027;
   root.add(group);
   o.group=group;o.personal=personal;o.shade=shade;
   let col={center:[x,y+.557,z],size:[.411,1.094,1.661],yaw:a,group:'bike',track:true,active:!personal,ignoreRoute:personal};
   D.colliders.push(col);o.hull=col;
   let hook={pos:[x,y+1.119,z],reach:2.537,label:'骑上自行车',mobile:true,when:()=>o.available,action:p=>{p.toggleRide(true,o)}};
   D.sensors.push(hook);o.hook=hook;o.available=!personal;
   group.position.set(x,y,z);group.rotation.y=a;group.visible=!personal;
   parked.push(o);
   return o
 }
 for(let bay of D.bikeBays)station(bay);
 const personal=station({x:0,z:0,y:-110,a:0,t:1},true);
 let b=null,v=0,steer=0,lean=0,cadence=0,distance=0,grade=0,travelY=0,noise=0,rattle=0,j=0;
 let wet=0,surface='pave',braking=false,slope=0,heading=0,prevView=0,turn=0,collision=0;
 const Q=new T.Quaternion(),Z=V(0,1,0);
 function show(o,flag){
   let y=flag?o.y+.557:-198;
   o.hull.col.setTranslation({x:o.x,y,z:o.z});
   o.hull.col.setRotation(Q.setFromAxisAngle(Z,o.a));
   o.available=o.hull.active=flag;o.group.visible=flag
 }
 function nearby(p){
  let best=2.34,o=null;
  for(let c of parked)if(c.available){
    let d=Math.hypot(c.x-p.feet.x,c.y-p.feet.y,c.z-p.feet.z);
    if(d>=best)continue;
    pos.set(c.x-p.feet.x,c.y-p.feet.y+.062,c.z-p.feet.z).normalize();
    let hit=p.world.ray(temp.copy(p.feet).addScaledVector(Z,.748),pos,d-.217,c.hull.col);
    if(!hit){o=c;best=d}
  }
  return o
 }
 function park(p){
   const o=active;
   if(b)b.main.visible=false;
   shadow.visible=false;
   if(!o)return;
   let a=-heading,c=Math.cos(a),s=Math.sin(a),f=p.feet;
   // Set a bike down beside the rider. Check the front, back and frame rather
   // than placing the wheels through a wall or over the water at a quay.
   let pose=null;
   for(let [dx,dz] of [[.711,0],[-.711,0],[.949,.976],[-.949,.976],[0,1.37],[0,-1.332],[1.52,0],[-1.524,0]]){
     let X=f.x+dx*c+dz*s,Z=f.z-dx*s+dz*c;
     let ground=p.world.floor(X,f.y+.53,Z,1.238);
     if(!ground||Math.abs(f.y-ground.p.y)>.267)continue;
     let valid=true;
     for(let q of [0,-.642,.642]){
       const xx=X+s*q,zz=Z+c*q,h=p.world.floor(xx,f.y+.481,zz,1.013);
       if(!h||Math.abs(ground.p.y-h.p.y)>.167||!p.world.free(pos.set(xx,h.p.y+.64,zz),.25,1.136)){valid=false;break}
     }
     if(valid){pose=[X,ground.p.y+.004,Z];break}
   }
   if(pose){
     [o.x,o.y,o.z]=pose;o.a=a;o.group.position.fromArray(pose);o.group.rotation.y=o.a;
     o.hook.pos=[o.x,o.y+1.083,o.z];
     show(o,true)
   }else if(!o.personal)show(o,true);
   active=null
 }
 function mount(p,bay=null){
   if(p.game||p.shore||p.guide)return '完成当前动作后再骑车';
   const f=p.feet;
   let h=H(f.x,f.z),o=bay||nearby(p)||personal;
   if(!bay&&Math.abs(h-f.y)>1.28&&!o.available)return '从室外的平地开始骑行';
   if(!bay&&o===personal&&p.world.ray(pos.copy(f).addScaledVector(Z,1.739),Z,2.609))return '到开阔的路面骑行';
   let atRack=o.available&&Math.hypot(o.x-f.x,o.z-f.z)<2.579;
   show(o,false);
   if(atRack){
     let yaw=-o.a;
     if(Math.cos(p.yaw-yaw)<-.025&&!bay)yaw+=PI;
     let dx=Math.sin(yaw),dz=-Math.cos(yaw);
     let q=p.world.safePoint(o.x+dx*.559,o.z+dz*.559,o.y,false);
     if(q){p.yaw=wrap(yaw);f.fromArray(q);p.world.place(q)}
   }
   p.vel.setScalar(0);v=lean=steer=grade=turn=slope=braking=collision=distance=cadence=noise=0;
   travelY=f.y;surface=D.surface(f.x,f.z,1);active=o;last=o;
   heading=prevView=p.yaw;p.pitch=clamp(p.pitch,-.231,-.09);
   b=get(o.t);b.main.visible=true;shadow.visible=true;D.sound?.bell();
   return null
 }
 function pedal(dt,go,side,brake,run,feet,yaw){
  const world=D.player.world;
  let dx=Math.sin(heading),dz=-Math.cos(heading);
  const pointY=q=>{
    const hit=world.floor(feet.x+dx*q,feet.y+.456,feet.z+dz*q,1.235);
    return hit?.p.y??feet.y-.221
  };
  // Grade measured at the actual tyre contacts. The sprung centre follows
  // wheel height with a finite response over small joints and curb cuts.
  let front=pointY(wheel),back=pointY(-wheel);
  let old=grade;
  grade=lerp(grade,clamp((front-back)/axle,-.39,.43),1-Math.exp(-dt*13));
  slope=lerp(slope,Math.atan(grade),1-Math.exp(-dt*11));
  travelY=lerp(travelY,clamp((front+back)*.5,feet.y-.203,feet.y+.22),1-Math.exp(-dt*22));
  if(j++%4===0)surface=D.surface(feet.x,feet.z,1);
  wet=U.wet.value;
  const rolling=rough[surface]||.019,mu=(rolling>.036?.606:.774)*(1-.34*wet);
  // 82 kg bicycle + rider. Pedal force is torque limited from rest and
  // power limited at cadence. Rolling friction and aerodynamic drag coast.
  const mass=82,g=9.81,pedal=Math.max(go,0),power=run?471:236,drag=.5*1.197*.54;
  braking=brake||go<-.041;
  let traction=pedal*Math.min(run?276:198,power/Math.max(.792,v));
  const retard=braking?Math.min(mu*g,brake?6.14:4.487*Math.max(.59,-go)):0;
  const wind=exposedSpeed(feet,feet.x,feet.y+1.071,feet.z),axis=U.windDir.value;
  const head=v-wind*(axis.x*dx+axis.y*dz),cross=wind*(dx*axis.y-dz*axis.x);
  const apparent=Math.hypot(head,cross),aero=drag*head*apparent;
  const lateral=.5*1.197*.636*cross*apparent/mass;
  let dv=traction/mass-aero/mass-rolling*g*(1+.149*wet)-g*grade/Math.sqrt(1+grade*grade)-retard;
  if(v<.06&&!pedal&&!braking)dv=Math.min(dv,0);
  v=clamp(v+dt*dv,0,14.21);
  let input=clamp(side,-1,1),batch=wrap(yaw-prevView);
  const steerLimit=Math.atan(axle*Math.min(.72,(.526*mu*g+.22)/Math.max(1,v*v*.731)));
  let aim=wrap(yaw-heading),radius=Math.max(1.7,v*.518);
  let target=clamp(Math.atan(axle*aim*2.92/radius)+steerLimit*input,-steerLimit,steerLimit);
  steer=lerp(steer,target,1-Math.exp(-dt*10.414));
  const spin=v*Math.tan(steer)/axle;
  heading=wrap(heading+spin*dt);
  // Move the viewing direction with keyboard steering. Dragging the view
  // keeps a temporary difference between the camera and the front wheel.
  let delta=wrap(yaw-heading+spin*dt);
  if(Math.abs(batch)>.0011&&v<.55){
    heading=yaw;delta=0
  }else if(Math.abs(input)>.05)delta*=Math.exp(-dt*7);
  else delta*=Math.exp(-dt*3.9);
  prevView=wrap(heading+delta);
  lean=lerp(lean,-clamp(Math.atan((spin*v-lateral*smooth(.31,2.18,v))/g),-.45,.45),1-Math.exp(-dt*6.149));
  let sideSlip=Math.atan(.503*Math.tan(steer));
  dx=Math.sin(heading+sideSlip);dz=-Math.cos(heading+sideSlip);
  if(v>.02){
    // The rider capsule cannot protect the leading edge of a wheel. Query
    // the tyre and the basket separately to stop at a pole or closed door.
    const reach=.858+v*dt;
    dir.set(dx,0,dz);
    for(let [h,len] of [[.308,reach],[.899,reach-.012],[1.099,.618+v*dt]]){
     let hit=world.ray(pos.copy(feet).addScaledVector(Z,h),dir,len);
     if(!hit||hit.normal.y>.56||dir.dot(hit.normal)>-.233)continue;
     const cut=Math.max(0,(hit.t-len+v*dt-.024)/dt);
     if(cut<v){if(v>2.348&&collision<=0){D.sound?.bump(v);collision=.53}v=cut}
    }
  }
  collision-=dt;
  const dist=v*dt;distance+=dist;
  if(pedal>.01&&!braking)cadence+=dist/(.335*(run?2.87:2.338));
  noise=lerp(noise,Math.min(.035,Math.abs(old-grade)*.326+rolling*v*.018),1-Math.exp(-dt*17));
  return {x:dx*v,z:dz*v,yaw:prevView,lean:lean*.444}
 }
 function view(feet,yaw,camera){
  const y=Math.max(feet.y-.103,Math.min(feet.y+.124,travelY));
  const pitch=slope+noise*Math.sin(distance*8.515)*.5;
  b.main.position.set(feet.x,y-.004,feet.z);b.main.rotation.set(pitch,-heading,lean,'YXZ');
  b.pose(distance,cadence,steer,false);
  shadow.position.set(feet.x,y-.004,feet.z);shadow.rotation.set(slope,-heading,0,'YXZ');
  camera.position.y=y+1.644-.066*Math.min(1,v/7)+.007*Math.sin(2*cadence)+noise*Math.sin(distance*11.413);
  temp.set(0,0,-.222).applyQuaternion(b.main.quaternion);camera.position.add(temp);
  camera.position.x-=Math.cos(heading)*lean*.492;
  camera.position.z-=Math.sin(heading)*lean*.492;
  camera.rotation.set(D.player.pitch+slope*.687,-yaw,lean*.443,'YXZ');
  camera.updateMatrixWorld()
 }
 D.cycle={on:mount,off:park,pedal,view,halt(speed){v=Math.min(speed,v)},bell(){D.sound?.bell()},get speed(){return v},get steering(){return b?.front},get steer(){return steer},get grade(){return grade},get tilt(){return lean},get bearing(){return heading},get active(){return active},get last(){return last},get meters(){return distance},get surface(){return surface},get cadence(){return cadence},parked,start};
 D.updates.push((dt,t,camera)=>{
   for(let q of parked)q.group.visible=q.available&&q.group.position.distanceToSquared(camera.position)<28341;
 })
}

