import {model} from './mesh.js'

// The grips and pedal contact points are transformed by the same wheel,
// steering and crank angles that are sent to the bike's vertex shader.
export async function bicycle(T, base, texture) {
  const bike=await model(T,base+'bike.bin',texture)
  const bind=bike.points
  const grips=[new T.Vector3(),new T.Vector3()]
  const pedals=[new T.Vector3(),new T.Vector3()]
  const steering=new T.Quaternion(), wheel=new T.Quaternion()
  const identity=new T.Quaternion(), crank=new T.Quaternion()
  const up=new T.Vector3(0,1,0), across=new T.Vector3(1,0,0)
  const front=new T.Vector3()
  const state={grips,pedals,phase:.91,steer:0}
  let previous, angle=0
  bike.mesh.name='校园单车'
  const mount=(point)=>point.sub(bind[1]).applyQuaternion(steering).add(bind[1])
  function update(dt,s,sunlight,fit) {
    const yaw=s.yaw||0
    const rate=previous===undefined ? 0 : yaw-previous
    const turn=Math.atan2(Math.sin(rate),Math.cos(rate))/Math.max(.004,dt)
    previous=yaw
    const v=s.speed||0
    const steer=Math.atan(1.0675*turn/Math.max(2,Math.abs(v)))
    state.steer+=(Math.max(-.41,Math.min(.41,steer))-state.steer)*(1-Math.exp(-10*dt))
    const distance=v*dt
    angle=(angle+distance/.335)%(2*Math.PI)
    state.phase=(state.phase+Math.min(9.8*dt,distance*1.485))%(2*Math.PI)
    steering.setFromAxisAngle(up,state.steer)
    wheel.setFromAxisAngle(across,angle)
    crank.setFromAxisAngle(across,state.phase)
    bike.transform(1,bind[1],steering)
    bike.transform(2,bind[2],wheel)
    bike.transform(3,mount(front.copy(bind[3])),wheel.premultiply(steering))
    bike.transform(4,bind[4],crank)
    for(let j=0;j<2;++j) {
      mount(grips[j].set(j?-.239:.239,1.126,.4585))
      pedals[j].subVectors(bind[5+j],bind[4]).applyQuaternion(crank).add(bind[4])
      bike.transform(5+j,pedals[j],identity)
    }
    bike.appearance(false,sunlight,0,fit)
    return state
  }
  return {mesh:bike.mesh,update,dispose:bike.dispose}
}
