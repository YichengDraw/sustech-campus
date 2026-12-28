import {T,V,rng,clamp,smooth,signal as U} from '../../src/base.js';

// A finite set of world-space parcels leaves the loaded contact patches.
// Rain controls the water supply. Braking, rolling speed and steering set
// release direction. The car never writes into the road or terrain atlas.
export function spray(api,q){
  const count=384,rand=rng(13847);
  const drops=Array.from({length:count},()=>({origin:V(),velocity:V(),lived:1,duration:0}));
  const geometry=new T.BufferGeometry();
  const positions=new T.BufferAttribute(new Float32Array(count*3),3);
  const look=new T.BufferAttribute(new Float32Array(count*3),3);
  positions.setUsage(T.DynamicDrawUsage);look.setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('position',positions);geometry.setAttribute('spray',look);
  geometry.setDrawRange(0,0);
  const shader=new T.ShaderMaterial({uniforms:{px:{value:1},night:U.night,stop:{value:0}},
    transparent:true,depthWrite:false,toneMapped:true,
    vertexShader:'attribute vec3 spray;uniform float px;varying vec2 haze;void main(){vec4 p=modelViewMatrix*vec4(position,1.);haze=spray.yz;gl_Position=projectionMatrix*p;gl_PointSize=clamp(px*spray.x/max(.25,-p.z),1.,63.);}',
    fragmentShader:[
      'uniform float night,stop; varying vec2 haze;',
      'void main(){',
      ' vec2 p=gl_PointCoord*2.-1.; float h=dot(p,p);if(h>1.)discard;',
      ' vec3 shade=vec3(.54,.605,.644)*(1.-.86*night);',
      ' shade+=vec3(.41,.033,.006)*stop*haze.y;',
      ' gl_FragColor=vec4(shade,haze.x*pow(1.-h,2.));',
      ' #include <tonemapping_fragment>',
      ' #include <colorspace_fragment>',
      '}'
    ].join('\n')
  });
  const mesh=new T.Points(geometry,shader);mesh.name='轮侧溅水';
  mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=2;api.scene.add(mesh);
  let cursor=0,last=-1e3;
  const carry=[0,0,0,0];
  function clear(){
    mesh.visible=false;
    for(const parcel of drops)parcel.duration=0;
    carry.fill(0)
  }
  function update(t,inside,parked){
    const dt=clamp(t-last,0,.12);last=t;
    if(inside||parked||api.quality===0||q.wet<.18||q.speed<.12){
      if(mesh.visible)clear();return
    }
    const wet=smooth(.18,.75,q.wet),speed=clamp(q.speed,0,22);
    const pressure=smooth(2.35,14,speed)*wet;
    if(pressure<.0001&&!mesh.visible)return;
    const launch=pressure*(api.quality===2?307:209);
    for(let i=0;i<4;i++){
      const w=q.wheels[i];
      if(!w.contact||!w.load||!w.surface)continue;
      const traction=['grass','lawn','forest'].includes(w.surface)?.23:1;
      carry[i]+=launch*dt*traction*clamp(w.load/4050,.13,1.29);
      for(;carry[i]>=1;carry[i]--){
        let o=drops[cursor++%count],side=rand()*.21-.038;
        const delay=rand()*dt,mist=rand()<.327;
        o.soft=mist;o.lived=delay;
        o.duration=mix(.131,.396,rand());
        o.origin.copy(w.patch).addScaledVector(q.vel,-delay);
        o.origin.addScaledVector(w.cross,w.side*side).addScaledVector(w.tangent,-Math.sign(q.v)*.138);
        o.origin.y+=.039;
        o.height=o.origin.y-.047;
        o.velocity.copy(q.vel).multiplyScalar(mist?.15:.035);
        o.velocity.addScaledVector(w.cross,w.side*(.56+pressure*rand()*1.11));
        o.velocity.addScaledVector(w.tangent,-q.v*(.029+rand()*.142));
        o.velocity.y=(.64+.82*pressure)*mix(.47,1.66,rand());
        o.size=mist?mix(.087,.224,rand()):mix(.009,.029,rand());
        o.intensity=mist?.128:.69;o.tint=w.front?0:1
      }
    }
    let n=0;
    for(const o of drops){
      if(o.lived>=o.duration)continue;
      o.lived+=dt;
      const life=clamp(o.lived/o.duration,0,1);
      o.velocity.lerp(q.wind,1-Math.exp(-(o.soft?1.92:.36)*dt));
      o.velocity.y-=9.81*dt*(o.soft?.604:1);
      o.origin.addScaledVector(o.velocity,dt);
      if(o.origin.y<o.height||o.origin.distanceToSquared(q.pos)>11*11){o.duration=0;continue}
      positions.setXYZ(n,o.origin.x,o.origin.y,o.origin.z);
      look.setXYZ(n,o.size*(o.soft?1+life*1.6:1),o.intensity*wet*(1-life*life),o.tint*(1-life));
      n++
    }
    positions.needsUpdate=look.needsUpdate=true;geometry.setDrawRange(0,n);
    mesh.visible=n>0;
    shader.uniforms.px.value=api.r.domElement.height*api.camera.projectionMatrix.elements[5]*.5;
    shader.uniforms.stop.value=q.brake;
    if(__DEV__)q.mist=n
  }
  return {update,dispose(){mesh.removeFromParent();geometry.dispose();shader.dispose()}}
}
function mix(a,b,p){return a+(b-a)*p}
