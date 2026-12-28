import {D,T,V} from '../../src/base.js';

// One small mirror per refresh. The centre view sees the actual rear seat,
// back window and road. The two wing lenses pick up kerbs and traffic.
export function wingMirrors(api,q,car,driver){
  const {r,scene}=api;
  const lens=new T.PerspectiveCamera(),spot=V(),up=V(),look=V();
  const screens=[0,-1,1].map(s=>{
    const w=s?.168:.208,h=s?.073:.061;
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({fog:false,color:0xd2dbde}));
    plane.name=s?'车外后视镜':'车内后视镜';
    if(s){
      plane.position.set(s*1.009,1.127,-.731);
      plane.rotation.set(0,s*.117,-s*.136,'YXZ')
    }else{
      plane.position.set(-.192,1.478,-.592);
      plane.rotation.set(-.08,-.21,0,'YXZ')
    }
    plane.visible=false;car.add(plane);
    return {s,plane,ratio:w/h,last:-100,target:null}
  });
  let previous=-1;
  const stats={fps:0,times:0,cost:0,draws:0,faces:0};
  if(__DEV__)q.mirrors=stats;
  function update(t,cam,enabled){
    if(!enabled||api.quality===0||D.photoSize){
      for(const s of screens)s.plane.visible=false;
      return
    }
    const cadence=q.speed>.8?(api.quality>1?.084:.139):.231;
    if(t>=previous&&t-previous<cadence)return;
    previous=t;
    let priority=Infinity,pick;
    for(const group of screens){
      const m=group.plane;
      m.getWorldPosition(spot);spot.project(cam);
      const {x,y,z}=spot;
      if(Math.abs(x)>1.246||Math.abs(y)>1.23||z>1||z<0){m.visible=false;continue}
      const score=group.last+.115*x*x+.079*y*y;
      if(score<priority){priority=score;pick=group}
      m.visible=!!group.target
    }
    if(!pick)return;
    const {s,plane,ratio}=pick;
    if(!pick.target){
      const h=s?71:83;
      const rt=pick.target=new T.WebGLRenderTarget(Math.round(h*ratio),h,{type:T.HalfFloatType});
      rt.texture.name=plane.name;rt.texture.repeat.x=-1;rt.texture.offset.x=1;
      plane.material.map=rt.texture;plane.material.needsUpdate=true
    }
    pick.last=t;
    plane.getWorldPosition(lens.position);
    lens.up.copy(q.up);
    if(s)look.set(s*1.91,.452,4.114);
    else look.set(.027,1.426,2.026);
    lens.lookAt(look.applyMatrix4(car.matrixWorld));
    lens.fov=s?27:17.6;lens.aspect=ratio;lens.near=.082;lens.far=59;
    lens.updateProjectionMatrix();lens.updateMatrixWorld();
    const shadow=r.shadowMap.autoUpdate,dirty=r.shadowMap.needsUpdate,rt=r.getRenderTarget();
    const water=D.waterGroup,visible=water?.visible;
    const start=performance.now(),calls=r.info.render.calls,tris=r.info.render.triangles;
    plane.visible=false;
    r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false;
    if(water)water.visible=false;
    try{
      api.drawSurfaces(lens);r.setRenderTarget(pick.target);r.clear();r.render(scene,lens);
    }finally{
      if(water)water.visible=visible;
      r.setRenderTarget(rt);r.shadowMap.autoUpdate=shadow;r.shadowMap.needsUpdate=dirty;
      plane.visible=true;
    }
    stats.cost=performance.now()-start;stats.times++;
    stats.draws=r.info.render.calls-calls;stats.faces=r.info.render.triangles-tris
  }
  return {update,dispose(){for(const {plane,target} of screens){
    target?.dispose();plane.material.dispose();plane.geometry.dispose();plane.removeFromParent()
  }}}
}

