import {T,V,clamp,D,smooth,signal as U} from '../../src/base.js';
import {upholstery} from './upholstery.js';
import {spray} from './mist.js';
import {reversing} from './reverse.js';
import {makeCar} from '../../hui/vehicles.js';
import {lamps} from '../../src/passingBeam.js';
import {solid} from '../../src/parts.js';
import {HEIGHT} from './chassis.js';
import {controls,placard} from './instrument.js';
import {seating} from './seating.js';
import {tailgate} from './tail.js';
import {rearPlate} from './clearcoat.js';
import {wingMirrors} from './glass.js';
import {wipe} from './rain.js';

// Replace the static steering wheel and the original low-detail desk screen.
// All other mesh buffers and the wheel materials remain shared with parking.
function cropped(original,inside){
  const a=original.attributes.position,ix=original.index.array,idx=[];
  const within=i=>inside(a.getX(i),a.getY(i),a.getZ(i));
  for(let i=0;i<ix.length;i+=3){
    if(within(ix[i])&&within(ix[i+1])&&within(ix[i+2]))continue;
    idx.push(ix[i],ix[i+1],ix[i+2])
  }
  const modified=original.clone();modified.setIndex(idx);return modified
}
function lampSystem(q,root){
  const mask=lamps.dipTrace,first=V(),target=V(),dir=V(),last=V(),right=V(),lastQ=new T.Quaternion();
  const z=new Float32Array(64);let time=-999;
  return (t,intensity)=>{
    if(intensity<.008)return;
    const idx=Math.min(2,lamps.dipSize.value),k=idx*4;
    first.set(0,.738,-2.464).applyQuaternion(q.rot).add(root.position);
    if(t-time>.083||last.distanceToSquared(first)>.034||Math.abs(q.rot.dot(lastQ))<.999992){
      let i=0;
      for(const side of [-1,1]){
        target.copy(first).addScaledVector(q.right,side*.777);
        for(let j=0;j<32;j++){
          dir.copy(q.front).addScaledVector(q.right,(j/31*2-1)*.682).addScaledVector(q.up,-.014).normalize();
          const hit=D.player.world.ray(target,dir,31,q.col);
          z[i++]=hit&&hit.t>.012&&hit.normal.y<.7?hit.t:38
        }
      }
      lastQ.copy(q.rot);last.copy(first);time=t
    }
    mask.value.set(z,64*idx);first.toArray(lamps.dipOrigin.value,k);
    lamps.dipOrigin.value[k+3]=intensity;
    q.right.toArray(lamps.dipRight.value,k);q.up.toArray(lamps.dipNormal.value,k);
    lamps.dipSize.value=idx+1
  }
}
function registration(root){
  return [-1,1].map(s=>{
    const front=s<0;
    const p=placard(root,.439,.13,[0,(front?.424:.58)*1.123,s*(front?2.469:2.429)],
      [0,front?Math.PI:0,0],462,134,'校内试驾牌');
    const g=p.ctx;
    const strip=g.createLinearGradient(0,0,0,134);
    strip.addColorStop(0,'#edf1dd');strip.addColorStop(1,'#6bb394');
    g.fillStyle=strip;g.fillRect(0,0,462,134);g.strokeStyle='#233930';g.lineWidth=4;g.strokeRect(6,6,450,122);
    g.fillStyle='#192c24';g.font='bold 78px sans-serif';g.textBaseline='middle';g.textAlign='center';
    g.fillText('校 内  0 1 8',230,72,400);
    for(const x of [37,422])for(const y of [14,119]){g.beginPath();g.arc(x,y,4.7,0,6.283);g.fill()}
    p.send(.832);return p
  })
}
function markers(root){
  const signal=new T.MeshBasicMaterial({color:0xff8c1f});signal.color.multiplyScalar(4.86);
  const white=new T.MeshBasicMaterial({color:0xeceae4});white.color.multiplyScalar(2.48);
  const stop=new T.MeshBasicMaterial({color:0xff2312}),units=[];
  const make=(name,mat,build)=>{
    const m=solid(name,build,mat,false);m.visible=false;
    m.castShadow=m.receiveShadow=false;root.add(m);units.push(m);return m
  };
  const turn=[-1,1].map(s=>make(s<0?'左转向灯':'右转向灯',signal,b=>{
    b.rod('white',[s*.632,.883,2.393],[s*.786,.861,2.323],.012,0xffffff,8);
    b.rod('white',[s*.678,.818,-2.381],[s*.822,.868,-2.291],.015,0xffffff,8);
    b.box('white',s*1.044,1.108,-.899,.114,.009,.022,0,0xffffff)
  }));
  const reverse=make('倒车灯',white,b=>{
    for(const s of [-1,1])b.box('white',s*.477,.84,2.402,.172,.014,.011,0,0xffffff)
  });
  const centre=make('高位制动灯',stop,b=>{
    b.box('white',0,1.616,1.73,.484,.018,.017,0,0xffffff)
  });
  return {update(q,parked){
    turn[0].visible=!parked&&q.blink&&q.signal<0;
    turn[1].visible=!parked&&q.blink&&q.signal>0;
    reverse.visible=!parked&&q.gear==='R';
    centre.visible=!parked&&q.brake>.38;
    stop.color.set(0xfd1904).multiplyScalar(.91+2*q.brake)
  },dispose(){for(const m of units)m.geometry.dispose();signal.dispose();white.dispose();stop.dispose()}}
}

function contactPatch(root,q){
  const mesh=new T.Mesh(new T.PlaneGeometry(3.78,6.523,4,8),D.mats.contact);
  const geo=mesh.geometry,pos=geo.attributes.position,verts=pos.array.slice();
  mesh.name='轮下阴影';mesh.renderOrder=1;mesh.rotation.x=-Math.PI/2;root.add(mesh);
  return {update(){
    mesh.visible=q.contacts>=2;
    const tyres=q.wheels;
    for(let i=0;i<pos.count;i++){
      const s=clamp((verts[i*3]+.819)*.6105,-.214,1.214);
      const u=clamp((1.411-verts[i*3+1])/2.829,-.36,1.36);
      const dy=(1-u)*((1-s)*tyres[0].stroke+s*tyres[1].stroke)+u*((1-s)*tyres[2].stroke+s*tyres[3].stroke);
      pos.setZ(i,.041+dy)
    }
    pos.needsUpdate=true
  },dispose:()=>geo.dispose()}
}

export function vehicle(api,q,view,colour=0x27766f){
  const root=makeCar('suv',colour,2);root.name='校园试驾车 018';
  const paint=root.getObjectByName('paint');
  const finish=new T.MeshPhysicalMaterial({
    color:colour,roughness:.246,metalness:.48,vertexColors:true,envMapIntensity:1.379,
    clearcoat:.91,clearcoatRoughness:.174,reflectivity:.582
  });
  paint.material=finish;
  const [glass,lights]=['window','lights'].map(n=>{
    const m=root.getObjectByName(n);return m.material=m.material.clone()
  });
  const changes=[];
  root.getObjectByName('cabin').visible=false;
  for(const n of ['detail','tint','paint','lens','chrome']){
    const mesh=root.getObjectByName(n);
    if(!mesh)continue;
    const g=cropped(mesh.geometry,(x,y,z)=>{
      if(n==='paint')return Math.abs(x)<.736&&y>.91&&y<1.131&&z>=-1.08&&z<=1.75;
      if(n==='lens')return z>2;
      if(n==='chrome')return z>2.298&&y>.726;
      const spike=n==='detail'&&Math.abs(x)>.512&&Math.abs(x)<.828&&z>-.978&&z<-.544&&y>1.001&&y<1.427;
      const wheel=x>-.62&&x<-.198&&y>.923&&y<1.358&&z>-.776&&z<-.538;
      const monitor=Math.abs(x)<.17&&y>1.05&&y<1.316&&z>-.933&&z<-.764;
      const mirror=Math.abs(x)<.147&&y>1.315&&y<1.567&&z>-.651&&z<-.471;
      return spike||wheel||monitor||mirror
    });
    changes.push(g);mesh.geometry=g
  }
  root.getObjectByName('brake').visible=false;
  const leather=upholstery();
  const sprayField=spray(api,q);
  const steering=controls(root,q,api,leather),seats=seating(root,leather),hatch=tailgate(root,finish);
  const rearCamera=reversing(api,q,root,steering.nav);
  const wipers=wipe(root,q,api),mirrors=wingMirrors(api,q,root,view);
  const indicators=markers(root),rims=q.wheels.map(w=>root.getObjectByName(w.name));
  const lampsOn=lampSystem(q,root),plates=registration(root);
  const shadow=contactPatch(root,q),plate=rearPlate(api,q,root,glass,finish);
  api.scene.add(root);
  function pose(){
    root.quaternion.copy(q.rot);root.position.copy(q.pos).addScaledVector(q.up,-HEIGHT);
    for(let i=0;i<4;i++){
      const wheel=rims[i],w=q.wheels[i];
      wheel.position.y=.347+w.stroke;
      wheel.rotation.set(w.theta,-w.steer,0,'YXZ')
    }
    root.updateMatrixWorld(true);
    shadow.update()
  }
  function update(t,night,cam,parked){
    pose();
    const cabin=!parked&&view.inside(),wet=U.wet.value;
    q.signal=q.steer<-.128?-1:q.steer>.128?1:0;
    q.blink=t%.816<.411;
    const activated=Math.max(smooth(.041,.24,night),.81*smooth(.286,.65,wet));
    const active=parked?0:activated;
    lampsOn(t,active*(1.65+(cabin?1.57:0)));
    lights.emissiveIntensity=parked?.014:.14+active*2.38;
    hatch.update(parked,active,q);
    glass.opacity=cabin?.054:.635;glass.envMapIntensity=cabin?.69:1.42;
    finish.roughness=.244-.08*wet;finish.clearcoatRoughness=.181-.098*wet;
    for(const p of plates)p.material.color.setScalar(.876-night*(parked?.839:.613));
    steering.update(t,night,cabin,parked);
    indicators.update(q,parked);
    wipers.update(t,night,cabin,parked);
    sprayField.update(t,cabin,parked);
    plate.update(t,cam,cabin);
    if(!rearCamera.update(t,cabin,parked))mirrors.update(t,cam,cabin)
  }
  pose();
  return {root,pose,update,dispose(){
    root.removeFromParent();
    for(const m of [finish,glass,lights,...changes,seats,hatch,rearCamera,steering,wipers,mirrors,indicators,shadow,plate,leather,sprayField,...plates])m.dispose()
  }}
}

