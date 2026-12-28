import * as T from 'three';
import {clamp,mix,pi,group,box,mesh,mat} from './parts.mjs';
import {advance,intersect,vehicle} from './vehicle.mjs';

const UP=new T.Vector3(0,0,1),target=new T.Vector3();
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const angle=(a,b,k)=>a+wrap(b-a)*k;
const tmp=new T.Vector3();
export class Lens {
  constructor(camera){
    this.camera=camera;
    camera.up.copy(UP);
    this.reset();
  }
  reset(){
    Object.assign(this,{mode:0,head:0,side:0,tilt:0,pause:0,pivotCar:false,zoom:1,
      bearing:-1.04,alt:.34,wide:1,zoomCar:1,offset:0,glance:0,cabinTurn:0});
  }
  look(index,state){
    this.mode=index;
    this.side=this.tilt=this.pause=this.offset=this.glance=this.cabinTurn=0;
    this.head=state.a;
    if(index===2){
      if(this.pivotCar&&this.previousOrbit)Object.assign(this,this.previousOrbit);
      this.pivotCar=false;
    }
  }
  spin(dx,dy){
    if(this.mode===2){
      this.bearing-=dx;
      this.alt=clamp(this.alt+dy,-.031,1.53);
    }else{
      this.side=clamp(this.side+dx,this.mode?-1.344:-pi,this.mode?1.344:pi);
      this.tilt=clamp(this.tilt+dy,this.mode?-.422:-.189,this.mode?.429:.778);
      this.pause=1.14;
    }
  }
  dolly(delta){
    const scale=Math.exp(clamp(delta,-.48,.48));
    if(this.mode===0)this.zoom=clamp(this.zoom*scale,.91,1.743);
    if(this.mode===2){
      if(this.pivotCar)this.zoomCar=clamp(this.zoomCar*scale,.49,4.65);
      else this.wide=clamp(this.wide*scale,.178,2.43);
    }
  }
  focus(state){
    if(this.mode!==2)return;
    this.pivotCar=!this.pivotCar;
    if(this.pivotCar){
      this.previousOrbit={bearing:this.bearing,alt:this.alt,wide:this.wide};
      this.bearing=-state.a-1.047;
      this.alt=.234;
      this.zoomCar=1.027;
    }else if(this.previousOrbit)Object.assign(this,this.previousOrbit);
  }
  update(s,dt,input){
    const camera=this.camera,portrait=clamp((1.19-camera.aspect)*1.29);
    const speed=Math.abs(s.speed);
    const w=1-Math.exp(-dt*9.48);
    const hitSpeed=s.hit>0?s.impactSpeed:0;
    const pulse=clamp(hitSpeed/13,-1,1)*Math.pow(s.hit/.48,2)*Math.sin((.48-s.hit)*39);
    const fov=(value)=>{
      if(Math.abs(camera.fov-value)>.007){
        camera.fov=value;
        camera.updateProjectionMatrix();
      }
    };
    if(this.mode===2){
      const close=this.pivotCar;
      const d=close?7.28*this.zoomCar*(1+portrait*.44):87.4*this.wide*(1+portrait*.52);
      const phi=this.alt;
      const distance=d*Math.cos(phi);
      const h=close?this.bearing:this.bearing+portrait*.72;
      const lead=close?0:Math.cos(h)*Math.cos(phi);
      const shift=-2*lead*55.8**2/(d+Math.sqrt(d*d+4*(lead*55.8)**2));
      const pos=close?[s.x,s.y,.724]:[0,shift*clamp(this.wide*2-.8),.796];
      target.set(...pos);
      camera.position.set(pos[0]+distance*Math.sin(h),pos[1]-distance*Math.cos(h),
        Math.max(-3.09,pos[2]+d*Math.sin(phi)));
      if(Math.abs(camera.position.x)<10.56&&Math.abs(camera.position.y)<56.02){
        camera.position.z=Math.max(camera.position.z,1.73);
      }
      fov((close?42.8:48.4)+12*portrait);
      camera.lookAt(target);
    }else{
      if(!input.dragging){
        this.pause=Math.max(0,this.pause-dt);
        if(!this.pause){this.side*=1-w*.64;this.tilt*=1-w*.64}
      }
      this.head=angle(this.head,s.a,w);
      this.offset=mix(this.offset,s.steer,w);
      this.glance=mix(this.glance,input.back?pi:0,w);
      if(this.mode===1){
        fov(68.447+portrait*15.97);
        const dir=s.a+this.side,tilt=-.158-this.tilt+s.accel*.00141+.014*pulse;
        const left=-.405,fore=-.308;
        const x=s.x+left*Math.cos(s.a)+fore*Math.sin(s.a);
        const y=s.y-left*Math.sin(s.a)+fore*Math.cos(s.a);
        camera.position.set(x,y,1.162);
        if(input.back)camera.position.set(s.x-Math.sin(s.a)*2.328,s.y-Math.cos(s.a)*2.328,1.089);
        const b=input.back?s.a+pi:dir;
        target.set(Math.sin(b),Math.cos(b),Math.tan(tilt)).add(camera.position);
        camera.lookAt(target);
        camera.rotateZ(s.lateral*.00114);
      }else{
        const bearing=this.head+this.side+this.glance;
        const h=.301+this.tilt;
        const radius=(8.393+speed*.022)*this.zoom*(1+portrait*.112);
        const planar=radius*Math.cos(h);
        fov(53.95+speed*.165+portrait*11.68);
        const x=s.x-planar*Math.sin(bearing),y=s.y-planar*Math.cos(bearing);
        const low=.888+radius*Math.sin(h)+.058*pulse;
        camera.position.set(x,y,low);
        // Keep the chase lens inside the white ribs while crossing the span.
        if(Math.min(Math.abs(y),Math.abs(s.y))<34.37){
          camera.position.x=clamp(x,-6.013,6.013);
        }
        const d=Math.hypot(camera.position.x-s.x,y-s.y);
        if(d<4.8)camera.position.z+=4.8-d;
        const lead=(.864+.062*speed)*Math.min(1,d/6);
        target.set(s.x+lead*Math.sin(bearing),s.y+lead*Math.cos(bearing),1.721+.172*portrait);
        camera.lookAt(target);
        camera.rotateZ(.00245*s.lateral);
      }
    }
    camera.updateMatrixWorld();
    return camera;
  }
}

// A small working mirror is mounted to the windshield. Its camera sits above
// the rear badge, so the driver can see the distance left to the end wall.
export function rearView(renderer,scene,root,water,lean){
  const px=lean?286:432,rt=new T.WebGLRenderTarget(px,Math.round(px/3.75));
  rt.texture.colorSpace=T.LinearSRGBColorSpace;
  const camera=new T.PerspectiveCamera(22.7,3.75,.15,4040);
  camera.up.copy(UP);
  const housing=group(root,-.108,.247,1.243);
  housing.rotation.x=.061;
  const dark=mat(0x14171c,.41,.291);
  box(housing,dark,0,.006,0,.259,.033,.084,.015);
  box(housing,dark,0,.023,.066,.017,.032,.092,.005).rotation.x=-.17;
  const mirror=mesh(housing,new T.MeshBasicMaterial({map:rt.texture,toneMapped:false}),
    new T.PlaneGeometry(.237,.063),0,-.0118);
  mirror.rotation.x=pi/2;
  mirror.scale.x=-1;
  mirror.castShadow=housing.castShadow=false;
  const sides=[];
  for(const sign of [-1,1]){
    const geo=new T.PlaneGeometry(.154,.063);
    const uv=geo.attributes.uv;
    for(let j=0;j<uv.count;j++){
      const x=.5-sign*.284+(uv.getX(j)-.5)*.414;
      uv.setXY(j,x,uv.getY(j)*.71+.16);
    }
    const side=mesh(root,mirror.material,geo,.963*sign,.538,.967);
    side.rotation.order='ZXY';
    side.rotation.x=pi/2;
    side.rotation.z=sign*.14;
    side.scale.x=-1;
    side.castShadow=false;
    sides.push(side);
  }
  let time=-1;
  return (t,s,enabled)=>{
    housing.visible=enabled;
    sides.forEach(o=>o.visible=enabled);
    if(!enabled||t-time<(lean?.08:.046))return;
    const sy=Math.sin(s.a),cy=Math.cos(s.a);
    camera.position.set(s.x-2.367*sy,s.y-2.367*cy,1.119);
    camera.lookAt(tmp.set(-sy,-cy,-.085).add(camera.position));
    const last=renderer.getRenderTarget();
    const previous=renderer.shadowMap.autoUpdate,wet=water.visible;
    water.visible=false;
    renderer.shadowMap.autoUpdate=false;
    housing.visible=false;
    renderer.setRenderTarget(rt);
    renderer.render(scene,camera);
    renderer.setRenderTarget(last);
    housing.visible=enabled;
    renderer.shadowMap.autoUpdate=previous;
    water.visible=wet;
    time=t;
  };
}

function strip(scene,n,color){
  const geo=new T.BufferGeometry();
  const pos=new T.BufferAttribute(new Float32Array(n*6),3);
  const tint=new T.BufferAttribute(new Float32Array(n*8),4);
  const idx=[];
  for(let i=0;i<n-1;i++){
    const j=i*2;
    idx.push(j,j+1,j+2,j+2,j+1,j+3);
  }
  geo.setIndex(idx);
  geo.setAttribute('position',pos);
  geo.setAttribute('color',tint);
  const material=new T.MeshBasicMaterial({
    transparent:true,vertexColors:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,color
  });
  const mesh=new T.Mesh(geo,material);
  mesh.frustumCulled=false;
  scene.add(mesh);
  return (points,side,ahead,on)=>{
    mesh.visible=on;
    if(!on)return;
    const len=Math.min(points.length,n);
    for(let i=0;i<len;i++){
      const p=points[i],c=Math.cos(p.a),s=Math.sin(p.a);
      for(let b=0;b<2;b++){
        const shift=side*vehicle.track/2+(b-.5)*(ahead?.054:.119);
        const alpha=ahead?.91-(i/len)*.644:.684*(i/len);
        pos.setXYZ(i*2+b,p.rx+shift*c,p.ry-shift*s,.023);
        tint.setXYZW(i*2+b,1,1,1,alpha);
      }
    }
    geo.setDrawRange(0,Math.max(0,(len-1)*6));
    pos.needsUpdate=tint.needsUpdate=true;
  };
}

export function wheelPaths(scene){
  const previous=[];
  const history=[strip(scene,164,0x66dcdb),strip(scene,164,0x66dcdb)];
  const guide=[strip(scene,96,0xffb061),strip(scene,96,0xffb061)];
  return {clear(){previous.length=0},record(s){
    if(!previous.length||s.distance-previous[previous.length-1].travel>.089){
      previous.push({rx:s.rx,ry:s.ry,a:s.a,travel:s.distance});
      if(previous.length>164)previous.shift();
    }
  },show(s,on){
    const path=[];
    const reach=s.slow?96:64;
    if(on)for(let i=0;i<reach;i++){
      const d=s.dir*i*.174;
      if(Math.abs(s.k*d)>Math.PI)break;
      const p=advance(s.rx,s.ry,s.a,d,s.k);
      if(intersect(s.boxes,p.x,p.y,p.a))break;
      path.push(p);
    }
    for(let k=0;k<2;k++){
      guide[k](path,k?1:-1,true,on);
      history[k](previous,k?1:-1,false,on);
    }
  }};
}
