import * as T from 'three'
import {entrances} from './arrivals.js'
import {groundContact} from './paths/contact.js'
import {clamp,dist,face,ease,turn} from './shared.js'

const back=new T.Vector3(),focus=new T.Vector3(),probe=new T.Vector3(),offset=new T.Vector3()
const targetHeight=1.65
const WALK=1.62,RUN=4.12,CYCLE=5.42
// End an automatic walk facing the entrance, shelves or reading room.
const arrivalCamera={
  ...entrances,ystudy:[-1.43,-.052],
  yhall:[.129,.137],ybooks:[.91,.032],ywest:[-2.799,-.058],
  lhall:[1.82,-.052],lpress:[-.75,-.047],lstudy:[-1.318,-.031]
}

export function player(nav,region,camera,actor,inputs,notify){
  const yaw0=face(nav.start,nav.way(nav.start.x,nav.start.z,nav.poi.find(p=>p.id==='yidan')).next)+.39*clamp((1.58-camera.aspect)/1.1,0,1)
  const p={...nav.start,first:false,bike:false,yaw:yaw0,body:yaw0,pitch:-.085,
    vx:0,vz:0,speed:0,phase:0,automatic:false,arrived:false,remaining:0,look:0,path:[],index:0,
    moving:false,distance:0,running:false,eyeY:nav.start.y,zoom:camera.aspect<.88?3.59:3.69}
  let baseAngle=p.yaw,block=0,arm=p.zoom,effort=0,third=true
  const id=x=>nav.poi.find(t=>t.id===x)||nav.indoor?.find(t=>t.id===x)
  function stop(){
    p.vx=p.vz=p.speed=effort=block=0
    p.automatic=false
  }
  function plan(){
    if(!p.destination)return
    const w=nav.way(p.x,p.z,p.destination)
    p.path=w.points
    p.index=1
    p.remaining=w.distance
    if(!p.path.length){
      notify('这条路暂时无法通行，请换个目的地。')
      cancel()
    }
  }
  function cancel(){
    p.destination=null
    p.path=[]
    p.arrived=false
    stop()
  }
  function arrive(){
    p.arrived=true
    if(arrivalCamera[p.destination.id]&&p.look<=0)p.look=-1
    p.remaining=0
    stop()
  }
  function setGoal(poi,follow=false){
    if(typeof poi==='string')poi=id(poi)
    if(!poi)return
    stop()
    if(poi.library&&p.bike)cycle()
    p.destination=poi
    p.arrived=false
    if(dist(p,poi)<1.75){arrive();return}
    plan()
    if(!p.destination)return
    p.automatic=follow
    p.look=0
  }
  function resume(){
    if(p.destination&&!p.arrived){
      if(p.automatic)stop()
      else setGoal(p.destination,true)
    }
  }
  function relocate(origin,yaw=origin.yaw??p.yaw){
    cancel()
    const q=nav.nearest(origin.x,origin.z)
    Object.assign(p,q,{yaw,body:yaw,pitch:-.085,eyeY:q.y,look:0})
    arm=p.zoom;effort=0;baseAngle=yaw
    inputs.clear()
  }
  function home(){
    relocate(nav.start,yaw0)
    p.first=false;p.bike=false
    notify('回到大榕树下')
  }
  function ahead(m){
    let a=p
    for(let i=p.index;i<p.path.length;i++){
      const b=p.path[i],d=dist(a,b)
      if(m<d){const t=m/d;return {x:a.x+t*(b.x-a.x),z:a.z+t*(b.z-a.z)}}
      a=b;m-=d
    }
    return a
  }
  function orient(dx,dy){
    p.yaw=turn(p.yaw-dx)
    p.pitch=clamp(p.pitch-dy,p.first?-1.32:-.92,p.first?1.25:.72)
    p.look=1.35
  }
  function trackTime(dt,action){
    if(p.automatic&&action)stop()
    const accel=p.bike?4.6:12
    p.running=!p.bike&&inputs.run
    let stride=p.bike?(inputs.run?7.6:CYCLE):p.running?RUN:WALK
    if(p.automatic)stride=p.bike?CYCLE:inputs.run?RUN:1.82
    const vel=p.automatic?stride:stride*inputs.power
    effort+=clamp(vel-effort,-(p.bike?7.6:15)*dt,accel*dt)
    if(!action&&!p.automatic&&effort<.06)effort=0
    const x=p.x,z=p.z
    if(p.automatic){
      if(!p.destination||p.index>=p.path.length){
        if(p.destination)arrive()
        else cancel()
        return
      }
      const dest=ahead(p.bike?3:1.74)
      baseAngle=face(p,dest)
      if(p.look<=0){
        p.yaw+=clamp(turn(baseAngle-p.yaw)*(1-Math.exp(-dt*5.8)),-dt*2.7,dt*2.7)
        p.pitch=ease(p.pitch,p.first?-.041:-.106,2.25,dt)
      }
      let travel=effort*dt
      if(p.look<=0&&Math.abs(turn(baseAngle-p.yaw))>1.32)travel=0
      let count=0
      while(travel>.00001&&p.index<p.path.length&&++count<10){
        const point=p.path[p.index],d=dist(p,point)
        if(d<.022){p.index++;continue}
        const step=Math.min(.14,travel,d)
        const next=nav.move(p.x,p.z,(point.x-p.x)*step/d,(point.z-p.z)*step/d)
        const moved=dist(next,p)
        Object.assign(p,next)
        travel-=step
        p.remaining=Math.max(0,p.remaining-moved)
        if(moved<step*.25){block+=dt;break}
        if(dist(p,point)<.018)p.index++
        block=0
      }
      if(block>.3){plan();block=0}
      if(p.destination&&(dist(p,p.destination)<.52||p.index>=p.path.length))arrive()
    }else if(effort>.001){
      if(action){
        const aim=turn(p.yaw+Math.atan2(-inputs.right,inputs.forward))
        if(p.bike){
          if(p.speed<.18)baseAngle=aim
          else baseAngle+=clamp(turn(aim-baseAngle),-dt*3.55,dt*3.55)
        }else baseAngle=aim
      }
      const step=effort*dt
      const next=nav.move(p.x,p.z,-step*Math.sin(baseAngle),-step*Math.cos(baseAngle))
      Object.assign(p,next)
      if(p.destination&&!p.arrived&&dist(p,p.destination)<1.38)arrive()
      if(p.destination&&p.arrived&&dist(p,p.destination)>8)cancel()
    }
    const r=Math.max(.001,dt)
    p.vx=(p.x-x)/r;p.vz=(p.z-z)/r
    const v=Math.hypot(p.vx,p.vz)
    p.speed=ease(p.speed,v,18,dt)
    p.moving=p.speed>.07
    if(p.moving)p.distance+=v*dt
    const direction=p.first||p.look<0&&!p.bike?p.yaw:p.automatic?baseAngle:v>.03?Math.atan2(-p.vx,-p.vz):p.body
    p.body=turn(p.body+turn(direction-p.body)*(1-Math.exp(-dt*(p.bike?11:16))))
    if(p.first)p.body=p.yaw
    p.phase+=v*dt*(p.bike?3.11:p.running?2.56:4.66)
  }
  function cameraMove(dt,t){
    const pitch=p.pitch,yaw=p.yaw
    camera.rotation.set(pitch,yaw,0,'YXZ')
    const head=p.bike?1.569:targetHeight
    const bob=inputs.reduce?0:clamp(p.speed*.56,0,1)*(p.bike?.004:p.running?.032:.021)
    p.eyeY=Math.abs(p.eyeY-p.y)>.54?p.y:ease(p.eyeY,p.y,19,dt)
    const ey=p.eyeY+head
    const s=Math.sin(yaw),c=Math.cos(yaw)
    focus.set(p.x,ey,p.z)
    let desired=0
    const zoom=p.zoom+(p.bike?.57:0)
    if(!p.first){
      const shoulder=camera.aspect<.9?.19:.35
      back.set(s*Math.cos(pitch)*zoom+c*shoulder,-Math.sin(pitch)*zoom,c*Math.cos(pitch)*zoom-s*shoulder)
      probe.copy(focus).add(back)
      const dist=region.obstruction(focus,probe)
      desired=Math.min(back.length(),Math.max(0,dist-.19))
      if(desired<(camera.aspect<.8?1.07:.78)+(third?0:.11))desired=0
    }
    arm=desired<=arm?desired:ease(arm,desired,9.5,dt)
    const view=!p.first&&arm>.68
    camera.position.copy(focus)
    if(view){
      camera.position.addScaledVector(back,arm/back.length())
      camera.position.y+=Math.cos(p.phase*2)*bob*.16
    }else{
      const side=bob*.7*Math.sin(p.phase)
      camera.position.x+=side*c
      camera.position.z-=side*s
      camera.position.y+=-bob*Math.cos(2*p.phase)+(inputs.reduce?0:.002*Math.sin(2.1*t))
    }
    p.arm=view?arm:0
    third=view
    const fov=(camera.aspect<.84?74:62)+(view?0:7)+(p.bike?2:0)
    if(Math.abs(camera.fov-fov)>.001){
      camera.fov=ease(camera.fov,fov,10,dt)
      camera.updateProjectionMatrix()
    }
    camera.updateMatrixWorld()
  }
  function update(dt,t){
    if(p.look>=0)p.look=Math.max(0,p.look-dt)
    else if(p.arrived&&!inputs.power){
      const [aim,tilt]=arrivalCamera[p.destination.id]
      const turnRate=p.first?1.93:2.32
      const lift=tilt-(p.first?0:.032)
      p.yaw+=clamp(turn(aim-p.yaw)*(1-Math.exp(-dt*3.9)),-turnRate*dt,turnRate*dt)
      p.pitch=ease(p.pitch,lift,3.8,dt)
      if(Math.abs(turn(aim-p.yaw))<.01&&Math.abs(p.pitch-lift)<.01)p.look=0
    }else p.look=0
    if(inputs.horizontal||inputs.vertical)orient(inputs.horizontal*dt*1.91,inputs.vertical*dt*1.55)
    const active=inputs.power>.015
    const n=Math.ceil(dt/.036)||1
    for(let j=0;j<n;j++)trackTime(dt/n,active)
    p.yaw=turn(p.yaw)
    p.room=nav.inside?.(p.x,p.z)
    if(p.bike&&p.room)cycle()
    p.y=p.room?nav.height(p.x,p.z):groundContact(region.scenePages,p.x,nav.height(p.x,p.z),p.z)
    cameraMove(dt,t)
    p.shade=p.room?.78:region.shade(p.x,p.z)
    actor.update(dt,{x:p.x,y:p.y,z:p.z,yaw:third?p.body:p.yaw,first:!third,bike:p.bike,grounded:true,
      vx:p.vx,vz:p.vz,speed:p.speed,time:t,phase:p.phase,shade:p.shade,viewAspect:camera.aspect,run:p.running,cameraDistance:p.arm})
  }
  function toggleCamera(){
    p.first=!p.first
    p.pitch=clamp(p.pitch,-.85,.69)
    if(!p.first)arm=p.zoom
    notify(p.first?'第一人称':'第三人称')
  }
  function cycle(){
    if(!p.bike&&p.room){notify('馆内请步行');return}
    p.bike=!p.bike
    if(!p.bike)effort=Math.min(RUN,effort)
    notify(p.bike?'骑上自行车':'改为步行')
  }
  function zoom(steps){
    if(p.first&&steps>0){p.zoom=1.38;toggleCamera();return}
    if(!p.first){
      p.zoom=clamp(p.zoom+steps,1,5.1)
      if(p.zoom===1)toggleCamera()
    }
  }
  return {p,stop,cancel,plan,ahead,arrive,home,relocate,resume,orient,update,toggleCamera,cycle,zoom,setGoal}
}
