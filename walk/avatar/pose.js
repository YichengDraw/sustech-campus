// The bind pose looks down local +Z. Feet land relative to metres travelled.
// The same arm and leg solvers place hands on grips and shoes over pedals.
const {sin,cos,sqrt,atan2,abs,exp,max,min,PI} = Math
const clip=(v,lo,hi)=>min(hi,max(lo,v))
const mix=(a,b,t)=>a+(b-a)*t
const smooth=v=>(v=clip(v,0,1),v*v*(3-2*v))
const tau=2*PI

// Vertical distance from a tilted ankle to the contacting point on the sole.
function sole(tip) {
  const a=cos(tip),b=sin(tip)
  return max(.0757*a-.057*b,.081*a-.012*b,.0874*a+.109*b,
             .085*a+.153*b,.0794*a+.177*b,.074*a+.2*b)
}

export function pose(T, character) {
  const rest=character.points
  const V=(x,y,z)=>new T.Vector3(x,y,z)
  const Q=()=>new T.Quaternion()
  const p=rest.map(r=>r.clone()), q=rest.map(Q)
  const length=rest.map((r,i)=>i ? r.distanceTo(rest[i-1]) : 0)
  const tip=[0,0], ground=[0,0], feet=[V(),V()]
  const toe=[0,0]
  const orient=[1,-1].map(s=>{
    const x=V(.265,-.302*s,-.552*s).normalize()
    const y=V(.471*s,-.538,.793).cross(x).normalize()
    return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,V().crossVectors(x,y))).invert()
  })
  const euler=new T.Euler(0,0,0,'YXZ'), spin=Q(), handle=Q()
  const axes=new T.Matrix4()
  const dir=V(),pole=V(),normal=V(),joint=V(),origin=V(),hand=V()
  function rotate(i,x,y,z) {
    q[i].setFromEuler(euler.set(x,y,z,'YXZ'))
  }
  function anchor(i,parent) {
    p[i].subVectors(rest[i],rest[parent]).applyQuaternion(q[parent]).add(p[parent])
  }
  function point(i,twist) {
    origin.subVectors(rest[i+1],rest[i]).normalize()
    joint.subVectors(p[i+1],p[i]).normalize()
    q[i].setFromUnitVectors(origin,joint)
    if(twist) q[i].premultiply(spin.setFromAxisAngle(joint,twist))
  }
  function solve(i,goal,pole,twist=0) {
    const L=length[i+1], R=length[i+2]
    const dist=clip(dir.subVectors(goal,p[i]).length(),abs(L-R)+.001,L+R-.0004)
    dir.normalize()
    const projected=(L*L+dist*dist-R*R)/(2*dist)
    const bend=sqrt(max(0,L*L-projected*projected))
    normal.copy(pole).addScaledVector(dir,-dir.dot(pole)).normalize()
    p[i+1].copy(p[i]).addScaledVector(dir,projected).addScaledVector(normal,bend)
    p[i+2].copy(p[i]).addScaledVector(dir,dist)
    point(i,twist*.36)
    point(i+1,twist)
  }

  let prevYaw, previousBike=false
  let motion=0, rush=0, sideways=0, forward=1, air=0
  let clock=0, stride=0, velocity=0, turn=0, pending=0, idle=0
  const result={points:p,rotations:q,feet,tip,ground,grip:0,turn:0}
  function update(dt,s,terrain,cycle) {
    const {speed=0, vx=0, vz=0, yaw=0, grounded=true}=s
    const bike=!!cycle
    const init=prevYaw===undefined || bike!==previousBike
    const delta=init?0:yaw-prevYaw
    const turning=atan2(sin(delta),cos(delta))
    const goalTurn=clip(turning/max(.005,dt),-4,4)
    const follower=init?1:1-exp(-14*dt)
    turn=mix(turn,goalTurn,follower)
    prevYaw=yaw
    previousBike=bike
    clock+=dt
    const t=s.time??clock
    const v=abs(speed)
    const riding=bike?1:0
    const walking=bike?0:smooth((v-.015)/.61)
    const running=walking*smooth((v-1.93)/1.07)
    // A planted foot shifts only when the other foot unloads on a pivot.
    const pivot=(1-walking)*smooth((abs(turn)-.29)/1.87)*(1-riding)
    if(pivot>.2) pending=.11
    else pending=max(0,pending-dt)
    const stepping=max(walking,pivot*.67,pending*4.9)
    motion=mix(motion,stepping,follower)
    rush=mix(rush,running,follower)
    velocity=mix(velocity,v,follower)
    air=mix(air,grounded?0:1,1-exp(-10*dt))
    if(v>.06) {
      const F=(-sin(yaw)*vx-cos(yaw)*vz)/v
      const S=(-cos(yaw)*vx+sin(yaw)*vz)/v
      const mag=Math.hypot(F,S)
      const rate=init?1:1-exp(-21*dt)
      forward=mix(forward,mag>.01 ? F/mag : 1,rate)
      sideways=mix(sideways,mag>.01 ? S/mag : 0,rate)
    }
    const distance=clip(.534+.466*velocity+.323*rush,.56,2.83)
    const rate=v/distance+.86*pivot
    stride=(stride+rate*dt)%1
    const angle=tau*stride
    const cycleStep=cycle?.phase??0
    const duty=.575-.285*rush
    const breath=sin(t*2.4)+.24*sin(t*1.13)
    const loose=sin(.827*t)-.29*sin(t*1.12)
    idle=mix(idle,1-motion,follower)
    const wave=cos(angle-.18)*motion
    const rock=sin(angle-.325)*motion
    const shift=.019*rock*(1-rush*.5)+.0058*loose*idle
    const reach=distance*.5*duty*(1-.61*pivot)
    const incline=bike?1:Math.hypot(1,terrain(0,1),terrain(1,0))
    // Centre the stance about the hip. Walking uphill moves the landing
    // forward and lengthens the push uphill relative to the ankle.
    const grade=clip(terrain(sideways,forward),-.16,.16)
    const bias=-.052+.011*rush+.65*grade
    // Roll onto a heel, plant with constant ground speed, leave over the toe.
    for(let j=0; j<2; j++) {
      const side=1-2*j
      const ph=(stride+j*.5)%1
      const pos=feet[j]
      let z, raise, pitch
      if(ph<duty) {
        const u=ph/duty
        z=reach*(1-2*u)
        raise=0
        pitch=-.185*(1-smooth(u*4.95))+.462*smooth((u-.676)*3.085)
      } else {
        const u=(ph-duty)/(1-duty)
        const r=smooth(u)
        z=-reach+2*reach*r-(.069+.031*rush)*sin(tau*u)
        pitch=.462-.647*r+(.323+.406*rush)*sin(PI*u)
        raise=(.078+.164*rush)*sin(PI*u)**1.33
      }
      let tx=mix(side*.118,side*(.088-.026*rush)+sideways*z,motion)
      let tz=mix(.039*side,(z+bias)*forward,motion)
      pitch*=motion*forward
      raise=raise*motion+max(0,-pitch*.04)
      if(air>.001) {
        raise+=air*(j?.072:.212)
        tz+=air*(j?-.164:.151)
        pitch+=air*(j?.47:-.06)
      }
      let yawToe=side*(.121-.064*motion)+sideways*.22
      if(bike) {
        const crank=cycle.pedals[j]
        pitch=.085+.172*side*cos(cycleStep+.54)
        tx=crank.x
        tz=crank.z-.098*cos(pitch)+.087*sin(pitch)
        raise=crank.y+.016+.087*cos(pitch)+.098*sin(pitch)
        yawToe=.022*side
      }
      const foot=bike?0:terrain(tx,tz)
      ground[j]=foot
      tip[j]=pitch
      toe[j]=yawToe
      pos.set(tx,foot+raise+(bike?0:sole(pitch)*incline),tz)
    }
    // Lower the hips before heel contact, so the legs reach the ground
    // without snapping the shoulders down as a foot plants. In a run the
    // hips dip later, as the knee flexes under load.
    const hip=.026*shift+.001*breath
    const pelvisYaw=bike?-.029*sin(cycleStep):-.118*wave*forward+.013*idle*loose
    let pelvis=.921
    if(bike) {
      p[0].set(.005*sin(cycleStep),1.018-.004*cos(2*cycleStep),-.242)
      rotate(0,.219,pelvisYaw,.018*sin(cycleStep))
    } else {
      p[0].set(shift,pelvis,-.016-.011*motion+.009*rush)
      rotate(0,.023+.059*rush,pelvisYaw,.018*rock+.011*loose*idle)
      for(let j=0; j<2; j++) {
        const i=11+3*j
        anchor(i,0)
        const f=feet[j], dx=f.x-p[i].x, dz=f.z-p[i].z
        const L=length[i+1]+length[i+2]-.0011
        pelvis=min(pelvis,f.y+sqrt(max(.374,L*L-dx*dx-dz*dz))+p[0].y-p[i].y)
      }
      const strideLoad=smooth((velocity-.25)/1.65)
      const walkingHeight=.921-motion*(.021+.027*strideLoad*(1+cos(2*angle+.14)))
      const runningHeight=.851-.06*abs(grade)-.032*cos(2*angle-1.08)
      const target=mix(walkingHeight,runningHeight,rush)
      p[0].y=clip(min(pelvis,target),.722,.921)+hip
    }
    anchor(1,0)
    const lean=bike?.533:.015+.039*motion+.115*rush
    const swing=bike?.027*sin(cycleStep-.4):.106*wave+.013*loose
    const bend=bike?-.034*turn+.024*cos(cycleStep):-.029*rock-.022*turn
    rotate(1,lean*.84,swing*.54,bend*.5)
    anchor(2,1)
    rotate(2,lean+.006*breath,swing,bend)
    p[2].y+=.00225*breath
    anchor(3,2)
    rotate(3,lean*.57+.019,swing*.44+.059*turn,bend*.43)
    anchor(4,3)
    rotate(4,.014+.016*sin(t*1.12)*idle+.045*rush+.014*motion,
             .076*turn+.091*idle*(.56*sin(.795*t)+sin(t*.47)),.013*sin(.664*t)+.009*rock)

    const pitchSlope=bike?0:Math.atan(terrain(0,1))
    const rollSlope=bike?0:Math.atan(terrain(1,0))
    for(let j=0; j<2; ++j) {
      const side=1-2*j
      const upper=11+j*3, arm=5+j*3
      anchor(upper,0)
      solve(upper,feet[j],pole.set(side*(bike?.166:.078),.012,1))
      rotate(upper+2,tip[j]-pitchSlope,toe[j],rollSlope)
      anchor(arm,2)
      p[arm].y+=.0023*breath
      const shoulder=p[arm]
      if(bike) {
        handle.setFromEuler(euler.set(.194,cycle.steer+.39*side,-.022*side,'YXZ'))
        hand.set(-side*.022,-.036,.081).applyQuaternion(handle).negate().add(cycle.grips[j])
        const stretch=shoulder.distanceTo(hand)
        const extension=max(0,stretch-length[arm+1]-length[arm+2]+.008)
        if(extension>0) shoulder.lerp(hand,min(.056,extension)/stretch)
        solve(arm,hand,pole.set(side*.603,-.906,-.541),side*.062)
        q[arm+2].multiplyQuaternions(handle,orient[j])
      } else {
        const l=length[arm+1]+length[arm+2]
        const a=side*cos(angle-.323)*motion
        const x=side*(.24+.019*motion-.006*rush+.004*sin(t*1.291+side))+.011*rock
        const z=mix(.069-.221*a+.017*sin(t*1.28+side)*idle,.19-.24*a,rush)
        const drop=mix(sqrt(max(.042,(l-.02)**2-z*z-(x-side*.183)**2)),.237+.113*a,rush)
        hand.set(x+side*.086*air,shoulder.y-drop+air*.143,z+air*.092)
        solve(arm,hand,pole.set(side*.414,-.214,-1),side*(.104+.15*a))
        dir.set(.026*side,mix(-.92,-.136-.45*a,rush),mix(.105-.402*a,.92,rush)).normalize()
        normal.set(side,.08,-.175)
        joint.crossVectors(normal,dir).normalize()
        normal.crossVectors(dir,joint)
        q[arm+2].setFromRotationMatrix(axes.makeBasis(joint,normal,dir)).multiply(orient[j])
      }
    }
    // The harness follows the chest. The bag and its zip cord lag a step.
    anchor(17,2)
    rotate(17,lean+.004*breath+.012*rock,swing-.022*rock,bend+.018*wave)
    p[17].y+=.004*motion*sin(angle*2-.64)
    anchor(18,17)
    rotate(18,max(.009,lean*.56+.064+.107*motion*sin(angle*2+.67)),
           swing-.231*rock,bend+.14*motion*sin(angle+.69)+.014*loose)
    for(let i=0;i<19;++i) character.transform(i,p[i],q[i])
    result.grip=bike?1:.192+.029*motion+.515*rush
    result.turn=turn
    return result
  }
  return update
}
