import R from '@dimforge/rapier3d-compat';
import {D,T,V,clamp} from '../../src/base.js';
import {FRONT,REAR} from './chassis.js';

// A single rear camera and a swept bumper use the same steering geometry.
// Project the centre of the rear axle along the turning circle. Then apply
// the overhang and left/right envelope of the back bumper at each station.
const bumper=2.402,offset=bumper-REAR,width=.961;
const fov=66.5,rake=.503,cy=.846,cz=2.459;
const f=152/Math.tan(fov*Math.PI/360),sn=Math.sin(rake),cs=Math.cos(rake);
const xaxis=V(0,1,0);
function track(k,s,x,out){
  const a=k*s,c=Math.cos(a),u=Math.sin(a);
  out.x=(Math.abs(k)<1e-6?0:(1-c)/k)+x*c+offset*u;
  out.z=REAR+(Math.abs(k)<1e-6?s:u/k)+offset*c-x*u;
  out.y=0;
  return out
}
function pathPoint(g,k,s,x,point,first){
  track(k,s,x,point);
  const z=point.z-cz,h=cy*sn+z*cs;
  const u=264+f*point.x/h,v=152+f*(cy*cs-z*sn)/h;
  if(first)g.moveTo(u,v);else g.lineTo(u,v)
}
function ink(panel,q,live){
  const {ctx:g}=panel,k=Math.tan(q.steer)/(REAR-FRONT);
  const point=V();
  g.clearRect(0,0,528,304);
  if(!live){g.fillStyle='#162831';g.fillRect(0,0,528,304)}
  g.lineCap='round';g.lineJoin='round';
  const line=(h,c)=>{
    g.lineWidth=h+3;g.strokeStyle='#172d2d91';g.stroke();
    g.lineWidth=h;g.strokeStyle=c;g.stroke()
  };
  for(const [s0,s1,shade] of [[.41,.92,'#ff8469'],[.96,1.84,'#ffe079'],[1.88,3.62,'#a8f9b4']]){
    const left=width-.105;
    for(const sign of [-1,1]){
      g.beginPath();
      for(let n=0;n<=10;n++)pathPoint(g,k,s0+(s1-s0)*.1*n,sign*left,point,!n);
      line(5,shade);
      g.beginPath();pathPoint(g,k,s1,left*sign,point,true);
      pathPoint(g,k,s1,(left-.21)*sign,point,false);line(4,shade)
    }
  }
  const close=q.rearRange<2.8;
  g.fillStyle='#081820bd';g.fillRect(0,0,528,56);
  g.textBaseline='middle';g.fillStyle='#e9f0ea';g.textAlign='left';g.font='500 27px system-ui,sans-serif';
  g.fillText(live?'倒车影像':'倒车距离',21,29);
  g.fillStyle=q.rearRange<.52?'#ffad8c':close?'#ffdf81':'#ccf6c1';
  g.textAlign='right';g.font='600 28px system-ui,sans-serif';
  g.fillText(close?(Math.max(0,q.rearRange).toFixed(1)+' m'):'留意车后',503,29);
  panel.send(1.077);
}

export function reversing(api,q,car,nav){
  const size=new R.Cuboid(.921,.297,.062);
  const start=V(),end=V(),delta=V(),rotate=new T.Quaternion(),axis=new T.Quaternion();
  const near=V(),aim=V(),lens=new T.PerspectiveCamera(fov,528/304,.062,53);
  let target=null,display=null,showing=false;
  let last=-1e3,sense=-1e3,wasReverse=false,slot=0,wasLive=false;
  q.rearRange=Infinity;
  const profile={images:0,last:0,sensors:0};
  if(__DEV__)q.reverseStats=profile;
  function check(){
    const k=Math.tan(q.steer)/(REAR-FRONT),step=.241;
    q.rearRange=Infinity;
    function pose(d,v){
      const u=track(k,d,0,v);
      u.y=.51;
      return u.applyMatrix4(car.matrixWorld)
    }
    pose(-.065,start);
    for(let i=0;i<12;i++){
      const at=step*i;
      pose(at+step-.065,end);
      delta.subVectors(end,start);
      rotate.copy(q.rot).multiply(axis.setFromAxisAngle(xaxis,k*(at+.055)));
      const hit=q.world.castShape(start,rotate,delta,size,.007,1,true,
        R.QueryFilterFlags.EXCLUDE_SENSORS,undefined,undefined,q.body);
      if(hit){q.rearRange=clamp(at+step*hit.time_of_impact,0,2.88);break}
      start.copy(end)
    }
    profile.sensors++
  }
  function picture(){
    if(!target){
      target=new T.WebGLRenderTarget(416,240,{type:T.HalfFloatType});
      target.texture.name='后保险杠 · 倒车影像';target.texture.repeat.x=-1;target.texture.offset.x=1;
      display=new T.Mesh(nav.plane.geometry,new T.MeshBasicMaterial({map:target.texture,fog:false,color:0xdddddd}));
      display.name='中控屏 · 后视图';
      display.position.copy(nav.plane.position);display.quaternion.copy(nav.plane.quaternion);display.translateZ(-.0014);
      car.add(display)
    }
    const tm=performance.now(),{scene,r}=api;
    lens.position.copy(near.set(0,cy,cz).applyMatrix4(car.matrixWorld));
    lens.up.copy(q.up);lens.lookAt(aim.set(0,cy-sn,cz+cs).applyMatrix4(car.matrixWorld));
    lens.updateMatrixWorld();
    const auto=r.shadowMap.autoUpdate,dirty=r.shadowMap.needsUpdate,rt=r.getRenderTarget(),water=D.waterGroup,wet=water?.visible;
    display.visible=false;r.shadowMap.autoUpdate=r.shadowMap.needsUpdate=false;
    if(water)water.visible=false;
    try{api.drawSurfaces(lens);r.setRenderTarget(target);r.clear();r.render(scene,lens)}
    finally{
      if(water)water.visible=wet;
      r.setRenderTarget(rt);r.shadowMap.autoUpdate=auto;r.shadowMap.needsUpdate=dirty;
      display.visible=true
    }
    profile.images++;profile.last=performance.now()-tm
  }
  function update(t,inside,parked){
    const back=!parked&&q.gear==='R';
    const entered=back&&!wasReverse;wasReverse=back;
    if(back&&(entered||t-sense>=.061||t<sense)){sense=t;check()}
    if(!back)q.rearRange=Infinity;
    const active=back&&inside&&!D.photoSize;
    if(!active){
      if(display)display.visible=false;
      if(showing){
        nav.material.transparent=false;nav.material.depthWrite=true;
        nav.material.needsUpdate=true;
        nav.resetDisplay()
      }
      showing=false;return false
    }
    if(!showing){
      nav.material.transparent=true;nav.material.depthWrite=false;
      nav.material.needsUpdate=true;last=-1e3;slot=0
    }
    showing=true;
    const live=api.quality>0;
    if(wasLive!==live||t-last>(live?(api.quality===2?.082:.107):.084)||t<last){
      wasLive=live;
      last=t;
      // Share the usual offscreen pass with the mirrors. On every fourth
      // slot they get a fresh view even while the car keeps reversing.
      const mirror=live&&slot++%4===3&&q.rearRange>.55;
      if(live&&!mirror)picture();else if(!live&&display)display.visible=false;
      ink(nav,q,live);
      if(mirror)return false
    }
    return live
  }
  return {update,dispose(){if(display){display.removeFromParent();display.material.dispose();target.dispose()}}}
}
