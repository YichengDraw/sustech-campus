import {D,T,V} from '../../src/base.js';

// Physical mirror locations in the stock model. A wide-angle view down
// the rear flank gives the driver sight of the kerb and following shuttle.
export function rearView(api,q,cabin){
  const {r,scene}=api;
  const lens=new T.PerspectiveCamera(),projection=V(),look=V(),eye=V();
  const screens=[];
  for(const side of [-1,1,0]){
    const width=side?.161:.426,height=side?.428:.147;
    const plane=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({fog:false,color:0xd4dee0}));
    plane.name=side?(side<0?'左外后视镜':'右外后视镜'):'车内后视镜';
    if(side){
      plane.position.set(side*1.4651,2.252,-4.319);
      plane.rotation.y=-side*.3
    }else{
      plane.position.set(-.361,2.461,-3.944);
      plane.rotation.set(-.11,.082,0,'YXZ')
    }
    plane.visible=false;cabin.add(plane);
    screens.push({side,plane,ratio:width/height,last:-10,target:null})
  }
  const stats={updates:0,renderMs:0,draws:0,faces:0};
  if(__DEV__)q.mirrors=stats;
  let previous=-1,started=false;
  function update(t,cam){
    if(!started){started=true;return}
    if(q.bus.seat===4||!api.quality||D.photoSize){
      for(let s of screens)s.plane.visible=false;
      return
    }
    const cadence=q.bus.speed>.5?(api.quality>1?.099:.14):.242;
    if(t>=previous&&t-previous<cadence)return;
    previous=t;
    const car=q.bus.model.car;
    car.updateWorldMatrix(true,true);
    let best=Infinity,slot;
    for(let s of screens){
      s.plane.getWorldPosition(projection);projection.project(cam);
      const {x,y,z}=projection;
      if(Math.abs(x)>1.06||Math.abs(y)>1.19||z>1||z<0)continue;
      const priority=s.last+.12*x*x+.095*y*y;
      if(priority<best){slot=s;best=priority}
      s.plane.visible=!!s.target;
    }
    if(!slot)return;
    const {side,plane,ratio}=slot;
    if(!slot.target){
      const h=side?192:72;
      const rt=slot.target=new T.WebGLRenderTarget(Math.round(h*ratio),h,{type:T.HalfFloatType});
      rt.texture.name=plane.name;rt.texture.repeat.x=-1;rt.texture.offset.x=1;
      plane.material.map=rt.texture;plane.material.needsUpdate=true;
    }
    slot.last=t;
    plane.getWorldPosition(eye);
    if(side)look.set(2.067*side,1.155,3.92);
    else look.set(.006,1.652,2.53);
    lens.up.set(0,1,0).transformDirection(car.matrixWorld);
    lens.position.copy(eye);lens.lookAt(look.applyMatrix4(car.matrixWorld));
    lens.fov=side?54:35;lens.aspect=ratio;lens.near=.04;lens.far=side?41:14;
    lens.updateProjectionMatrix();lens.updateMatrixWorld();
    let shadow=r.shadowMap.autoUpdate,dirty=r.shadowMap.needsUpdate,rt=r.getRenderTarget();
    let water=D.waterGroup,visible=water?.visible;
    let start=performance.now(),calls=r.info.render.calls,tris=r.info.render.triangles;
    plane.visible=false;
    r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false;
    if(water)water.visible=false;
    try{
      r.setRenderTarget(slot.target);
      r.clear();r.render(scene,lens);
    }finally{
      if(water)water.visible=visible;
      r.setRenderTarget(rt);
      r.shadowMap.autoUpdate=shadow;r.shadowMap.needsUpdate=dirty;
      plane.visible=true;
    }
    stats.renderMs=performance.now()-start;stats.updates++;
    stats.draws=r.info.render.calls-calls;stats.faces=r.info.render.triangles-tris;
  }
  return {update,dispose(){
    for(const s of screens){
      s.plane.geometry.dispose();s.plane.material.dispose();s.target?.dispose()
    }
  }}
}
