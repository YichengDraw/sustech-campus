// Site coordinates in metres. Local +Z always points out of the library.
// Hinge offsets and stops follow library/index.js and center/parts.js.
export const portals=[
  {id:'lynn',x:-175.59,y:22.65,z:230.962,yaw:-Math.PI/2,
   half:1.370,width:1.351,height:2.59,sill:0,stop:-Math.PI*.473},
  {id:'yidan',x:-194.5,y:23.458,z:-12.14,yaw:0,
   half:1.36,width:1.3475,height:2.592,sill:.017,stop:Math.PI*.51}
]

export function sensor(portal,nav){
  let travel=0,timer=0,open=false,previous=Infinity
  const lynn=portal.id==='lynn'
  const state={angle:0,amount:0,distance:Infinity}
  function update(dt,p){
    const dx=p.x-portal.x,dz=p.z-portal.z
    state.distance=dx*dx+dz*dz
    if(state.distance>100 && travel===0){
      previous=Infinity
      return state
    }
    const depth=Math.abs(lynn?dx:dz)
    const side=Math.abs(lynn?dz:dx)
    const across=Math.max(0,side-portal.half)
    const height=Math.abs((p.y??portal.y)-portal.y)
    const step=Math.max(0,Math.min(.12,dt))
    const closingSpeed=previous<9?(previous-depth)/Math.max(step,.008):0
    previous=depth
    // Give a fast approach time to clear the swing. Walking triggers at 2.5 m.
    const reach=2.5+Math.min(3.6,Math.max(0,closingSpeed-2)*.67)
    const nearby=height<1.65 && side<2.18 && depth*depth+across*across<reach*reach
    const crossing=travel>0 && height<2.15 && side<2.56 && depth<3.53
    timer=nearby||crossing ? .54 : Math.max(0,timer-step)
    // Reverse along the same curve if the beam is broken while closing.
    // A sprint may begin inside the detection range. Speed the opening
    // stroke up while the leaf swings toward the visitor.
    const toward=lynn?dx>0:dz>0
    const remaining=1-travel
    const tick=toward&&closingSpeed>2.15
      ? Math.max(1/.72,Math.min(5,remaining*closingSpeed/Math.max(.19,depth-1.05)))
      : 1/.72
    const next=Math.max(0,Math.min(1,travel+step*(timer>0 ? tick : -1/1.02)))
    if(next===travel)return state
    travel=next
    state.amount=travel*travel*(3-2*travel)
    state.angle=state.amount*portal.stop
    const clear=state.amount>.957
    if(clear!==open){
      open=clear
      nav.setDoor(portal.id,clear)
    }
    return state
  }
  function dispose(){if(open)nav.setDoor(portal.id,false)}
  return {update,dispose}
}
