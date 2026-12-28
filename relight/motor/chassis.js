/* Independent 60 Hz, four-contact suspension for the campus SUV.
   Rigid-body origin at the sprung centre of mass. In local coordinates
   +X is right, +Y is up and -Z is the front bumper. Units are m, kg, s. */
import * as T from 'three';
import R from '@dimforge/rapier3d-compat';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),abs=Math.abs;
const toward=(a,b,amount)=>a+clamp(b-a,-amount,amount);
const AXLE=2.829, MASS=1690, G=9.81, LOAD=MASS*G/4;
export const HEIGHT=.528,TYRE=.347,TRACK=1.638,FRONT=-1.418,REAR=1.411;
const PROBE=.799, EXT=.182, BUMP=.146, EY=PROBE-HEIGHT;
const a=V(),b=V(),j=V();
const zero={x:0,y:0,z:0},ident={x:0,y:0,z:0,w:1};
const frontStep=.211,tyreRise=TYRE-Math.sqrt(TYRE*TYRE-frontStep*frontStep);
// Tyre coefficients used for this driving model. Every wheel samples the
// mesh directly. Values are dry grip, wet grip and rolling resistance.
const paved=[.961,.712,.0129],masonry=[.874,.582,.0174],green=[.661,.391,.051];
const bySurface={grass:green,lawn:green,turf:green,forest:[.537,.327,.091],
  path:[.772,.591,.029],bank:[.608,.451,.062],bricks:masonry,pave:masonry,terrace:masonry,
  track:[.867,.634,.021],parking:[.921,.701,.014]};

function bodyHull(w,body){
  // Tapered bumpers and haunches stop against posts, curbs and other cars.
  const xyz=[];
  function row(h,half,start,end,corner){
    for(const d of [-1,1]){
      xyz.push((half-corner)*d,h-HEIGHT,start,half*d,h-HEIGHT,start+corner);
      xyz.push(half*d,h-HEIGHT,end-corner,(half-corner)*d,h-HEIGHT,end);
    }
  }
  row(.185,.818,-1.693,1.723,.104);
  row(.318,.877,-2.305,2.312,.222);
  row(.757,.930,-2.343,2.308,.203);
  row(1.013,.918,-1.405,2.159,.23);
  row(1.529,.780,-.677,1.811,.275);
  row(1.680,.692,-.355,1.414,.291);
  const hull=R.ColliderDesc.roundConvexHull(new Float32Array(xyz),.029);
  return w.createCollider(hull.setDensity(0).setFriction(.27).setRestitution(.042),body);
}
function wheel(side,front){
  return {name:'wheel'+(front?'F':'R')+(side<0?'L':'R'),front,side,x:side*TRACK/2,z:front?FRONT:REAR,
    steer:0,theta:0,spin:0,load:0,stroke:0,contact:false,slip:0,demand:0,
    patch:V(),normal:V(),velocity:V(),force:V(),tangent:V(),cross:V(),weight:0}
}
export function makeChassis(world,start,materialAt=null){
  const body=world.createRigidBody(R.RigidBodyDesc.dynamic()
    .setTranslation(start.x,start.y+HEIGHT,start.z).setRotation(start.rot||ident)
    .setAdditionalMassProperties(MASS,zero,{x:2470,y:2770,z:738},ident)
    .setCanSleep(false).setCcdEnabled(true).setAdditionalSolverIterations(2)
    .setLinearDamping(.001).setAngularDamping(.216));
  const col=bodyHull(world,body);
  body.recomputeMassPropertiesFromColliders();
  const wheels=[wheel(-1,true),wheel(1,true),wheel(-1,false),wheel(1,false)];
  const input={throttle:0,brake:0,turn:0,hold:false};
  const pos=V(),vel=V(),rot=new T.Quaternion(),omega=V(),up=V(),down=V(),right=V(),front=V();
  const origin=V(),shaft=V(),ray=new R.Ray(origin,down),wind=V();
  const state={body,col,world,wheels,input,reset,step,read,release,brakeOnly,
    pos,rot,vel,omega,up,front,right,wind,speed:0,v:0,side:0,heading:0,
    spin:0,contacts:0,steer:0,mileage:0,skid:0,g:0,jolt:0,hit:0,brake:0,
    gear:'P',park:true,reverse:false,torque:0,tilt:0,slip:0,wet:0};
  let prevV=0,prevSpeed=0,blocking=false,impulseLock=0,stall=false,hand=false;
  function read(){
    pos.copy(body.translation());vel.copy(body.linvel());rot.copy(body.rotation());omega.copy(body.angvel());
    up.set(0,1,0).applyQuaternion(rot);down.copy(up).negate();
    right.set(1,0,0).applyQuaternion(rot);front.set(0,0,-1).applyQuaternion(rot);
    state.heading=Math.atan2(front.x,-front.z);
    state.v=vel.dot(front);state.side=vel.dot(right);
    state.speed=Math.hypot(state.v,state.side);state.tilt=up.y;
    return state
  }
  function brakeOnly(){
    input.throttle=input.brake=input.turn=0;input.hold=false;stall=true;
    state.torque=0
  }
  function release(){world.removeRigidBody(body)}
  function reset(point){
    body.setTranslation({x:point.x,y:point.y+HEIGHT,z:point.z},true);
    body.setRotation(point.rot||ident,true);body.setLinvel(zero,true);body.setAngvel(zero,true);
    brakeOnly();blocking=hand=false;prevV=prevSpeed=impulseLock=0;
    Object.assign(state,{steer:0,reverse:false,gear:'P',park:true,brake:1,spin:0,g:0,skid:0,jolt:0,hit:0,contacts:0,slip:0});
    for(const w of wheels)Object.assign(w,{steer:0,spin:0,stroke:0,load:0,slip:0,contact:false});
    return read()
  }
  function support(w){
    // Sample a curved contact patch as well as the vertical. The outer
    // samples smoothly lift the axle over a shallow gutter or paving seam.
    shaft.copy(pos).addScaledVector(right,w.x).addScaledVector(front,-w.z).addScaledVector(up,EY);
    let best=PROBE+EXT,along=0;
    w.contact=false;
    for(let k=0;k<3;k++){
      const dz=k===0?0:k===1?frontStep:-frontStep;
      const offset=dz?tyreRise:0;
      origin.copy(shaft).addScaledVector(front,dz);
      const t=world.castRayAndGetNormal(ray,best-offset,true,R.QueryFilterFlags.EXCLUDE_DYNAMIC|R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,undefined,body);
      if(!t||t.normal.y<.45||t.timeOfImpact<.011||up.dot(t.normal)<.39)continue;
      best=t.timeOfImpact+offset;along=dz;w.contact=true;
      w.normal.copy(t.normal);w.patch.copy(origin).addScaledVector(down,t.timeOfImpact)
    }
    const stroke=PROBE-best;
    w.stroke=clamp(stroke,-EXT,BUMP);w.load=0;w.weight=0;
    if(!w.contact)return;
    w.velocity.crossVectors(omega,a.subVectors(w.patch,pos)).add(vel);
    const nSpeed=w.normal.dot(w.velocity),compression=clamp(stroke,-EXT,.208);
    // Progressive bump stop and a slightly softer compression valve.
    const bump=clamp((stroke-.096)/.105,0,1);
    const damping=(nSpeed<0?3180:4280);
    const spring=LOAD+compression*33200+7820*bump*bump-damping*nSpeed;
    // A tyre on the corner of a step resists the forward impulse.
    if(along!==0&&stroke>0)w.normal.addScaledVector(front,-Math.sign(along)*clamp(.98*stroke,0,.26)).normalize();
    w.weight=spring;
  }
  function axle(a,b,k){
    const bar=clamp((a.stroke-b.stroke)*k,-2020,2020);
    a.load=a.contact?clamp(a.weight+bar,0,LOAD*4.41):0;
    b.load=b.contact?clamp(b.weight-bar,0,LOAD*4.41):0
  }
  function controls(dt){
    const v=state.v,s=abs(v),go=input.throttle,stop=input.brake;
    // Holding S while moving always stops first. Release once to reverse.
    if(stop<=0)blocking=false;
    else if(v>.207||go>0)blocking=true;
    if(go>0||stop>0)stall=false;
    if(input.hold)hand=true;
    else if(go>0||stop>0)hand=false;
    const emergency=input.hold||hand||stall;
    const brake=emergency?1:(go&&v<-.218)?go:blocking?stop:0;
    const dir=brake?0:go||-stop;
    const auto=s<.227&&!dir;
    state.park=auto&&state.speed<.265;
    state.reverse=dir<0||v<-.293;
    state.gear=state.park?'P':state.reverse?'R':'D';
    state.brake=Math.max(brake,auto?.796:0);
    const torque=dir>0?dir*clamp((20.84-v)*.32,0,1)*Math.min(1,10.6/Math.max(1,s))
      :dir<0?.68*dir*clamp((5.96+v)*1.6,0,1):0;
    state.torque=state.brake?0:toward(state.torque,torque,dt*(dir?4.87:8.4));
    const target=.613*input.turn/(1+.0204*s*s);
    const returnWheel=target*state.steer<0||abs(target)<abs(state.steer);
    const rate=(returnWheel?2.29:1.329)/(1+s*.095);
    state.steer=toward(state.steer,target,rate*dt);
  }
  function step(dt,wet=0){
    body.resetForces(false);body.resetTorques(false);
    read();state.wet=wet;
    const v=state.v,s=abs(v);
    state.mileage+=dt*state.speed;
    state.g+=(clamp((v-prevV)/dt,-16,16)-state.g)*Math.min(1,dt*9);
    impulseLock-=dt;
    if(prevSpeed-state.speed>.763&&impulseLock<=0){
      state.hit=clamp((prevSpeed-state.speed)/8,.07,1);impulseLock=.167
    }else state.hit=Math.max(0,state.hit-5.44*dt);
    prevV=v;prevSpeed=state.speed;
    controls(dt);
    for(const w of wheels)support(w);
    axle(wheels[0],wheels[1],9020);axle(wheels[2],wheels[3],6170);
    const torque=state.torque,brake=state.brake;
    let skid=0,maxload=0,contact=0,totalSlip=0,bumpy=0;
    for(const w of wheels){
      w.steer=w.front?Math.atan(AXLE*Math.tan(state.steer)/(AXLE-w.x*Math.tan(state.steer))):0;
      if(!w.load){
        w.spin+=(0-w.spin)*Math.min(1,dt*.974);
        w.theta+=w.spin*dt;w.slip=w.demand=0;continue
      }
      contact++;
      const n=w.normal,u=w.tangent,r=w.cross,N=w.load;
      if(materialAt&&(!w.field||Math.abs(w.patch.x-w.x0)+Math.abs(w.patch.z-w.z0)>.274)){
        w.x0=w.patch.x;w.z0=w.patch.z;
        w.surface=materialAt(w.patch);
        w.field=bySurface[w.surface]||paved
      }
      const field=w.field||paved,mu=field[0]+wet*(field[1]-field[0]);
      bumpy+=field[2];
      u.copy(front).multiplyScalar(Math.cos(w.steer)).addScaledVector(right,Math.sin(w.steer));
      u.addScaledVector(n,-n.dot(u)).normalize();r.crossVectors(u,n).normalize();
      const rolling=w.velocity.dot(u),slide=w.velocity.dot(r);
      // Resolved static grade and tyre drag. Near a stop damp only the
      // existing longitudinal motion; avoid alternating impulse direction.
      const drag=(field[2]+.035*(torque===0?1:0))*clamp(rolling*4,-1,1);
      const staticGrip=clamp(1-s*.714,0,1);
      const roadAlong=brake?u.y*staticGrip/n.y:0;
      const roadCross=r.y*staticGrip/n.y;
      const motor=torque*LOAD*.481*(w.front?.877:1.123);
      const grip=mu*N;
      const braking=clamp(rolling*3.62,-1,1)*brake*(w.front?.993:.874);
      let longitudinal=motor+N*(roadAlong-drag-braking);
      // Regularized slip angle keeps walking-speed turns controllable.
      // At speed the tyre loads, slip and available wet grip set cornering.
      const corner=(w.front?10.38:11.12)/Math.max(abs(rolling),5.54);
      let lateral=N*(roadCross-slide*corner);
      const demand=Math.hypot(longitudinal,lateral)/Math.max(1,grip);
      w.demand=demand;
      if(demand>1){longitudinal/=demand;lateral/=demand}
      w.slip=abs(slide)+Math.max(0,demand-1)*.51;
      skid=Math.max(skid,clamp((demand-.82)*1.67,0,1)*clamp(state.speed*.27,0,1));
      totalSlip+=abs(slide);maxload=Math.max(maxload,N);
      j.copy(n).multiplyScalar(N).addScaledVector(u,longitudinal).addScaledVector(r,lateral);
      body.addForceAtPoint(j,w.patch,true);
      w.spin=-rolling/TYRE;w.theta+=w.spin*dt;
    }
    // Aerodynamic drag acts through the sprung centre, as the four wheels
    // already account for rolling resistance and motor overrun.
    if(state.speed>.2){
      b.subVectors(vel,wind);
      body.addForce(b.multiplyScalar(-.481*b.length()),true)
    }
    state.rough=clamp((bumpy*.25-.013)*21,0,1);
    state.contacts=contact;state.skid=skid;state.slip=totalSlip*.25;
    state.jolt=Math.max(clamp(maxload/LOAD-2.46,0,2.51),state.jolt-9*dt);
    state.tilt=up.y;
  }
  return read()
}

