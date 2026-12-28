// The cup's fine ribbon breaks into parcels. Follow the same particles
// to the first solid or moving water surface, after the visible thread ends.
import {D,signal} from '../../src/base.js';
import {coveredHeight} from '../../src/shelter.js';
const g=9.81,limit=32;
// Tinted transmission through the film preserves the real paving beneath it.
// Drawn in the same linear target as the paving, before the main tone mapper.
const vertex=`
 varying vec3 wet;
 varying vec2 p;
 void main(){
   wet=instanceColor;
   p=2.*uv-1.;
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
 }`;
const fragment=`
 varying vec3 wet;
 varying vec2 p;
 void main(){
   vec2 q=p;
   q.x+=.038*sin(14.*p.y+wet.y)+.053*sin(6.*p.y+wet.y*1.7);
   q.y+=.043*sin(9.*p.x-wet.y)+.041*sin(5.*p.x+.5*wet.y);
   float d=min(length(q)-.568,min(length(q-vec2(.682,.217))-.096,
                min(length(q+vec2(.57,.42))-.075,length(q+vec2(-.34,.657))-.080)));
   float edge=max(.052,.65*fwidth(d));
   float alpha=(1.-smoothstep(-edge,edge,d))*wet.x;
   vec3 film=vec3(.388,.469,.522)+(.037*sin(14.*q.x+5.*q.y+wet.y)+wet.z)*vec3(.83,.94,1.1);
   film+=.19*smoothstep(-.106,-.041,d);
   gl_FragColor=vec4(mix(vec3(1.),film,alpha),1.);
 }`;
// Local wetting of a thin film. More porous paving takes up the
// free water faster. Coefficients and evaporation times are visual estimates.
const soak={bricks:.75,path:.78,pave:.86,terrace:.85,bank:.94,asphalt:1.05,cycle:.99,parking:1.04};
function exposure(s,world,kind){
 const p={x:s.x,y:s.y+.036,z:s.z};
 const roof=world.ray(p,{x:0,y:1,z:0},16);
 const top=signal.wet.value>.016?coveredHeight(s.x,s.z):null;
 s.inside=!!roof||top!=null&&top>s.y+.88;
 s.openSun=!s.inside&&signal.sun.value.y>.04&&!world.ray(p,signal.sun.value,48);
 s.time=(8.+s.r*107)*(soak[kind]??1.)
}
function stains(T,world){
 const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,depthWrite:false,
  transparent:true,premultipliedAlpha:true,blending:T.MultiplyBlending,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(),mat,limit);
 mesh.name='杯沿落水 · 地面湿痕';mesh.frustumCulled=false;
 const o=new T.Object3D(),c=new T.Color(),up=new T.Vector3(0,0,1);
 const slots=Array.from({length:limit},()=>({life:0}));
 let next=0;
 function stain(hit,volume,vx,vz){
  const {p:a,normal:n}=hit;
  const h=D.surface?.(a.x,a.z),kind=Math.abs(h-a.y)<.008?D.surface?.(a.x,a.z,1):null;
  if(['grass','forest','lawn','turf','void'].includes(kind))return;
  // Closely spaced droplets coalesce. Preserve area while the stain spreads.
  for(const s of slots){
   if(s.life<=0||Math.abs(s.y-a.y)>.006||s.life<s.time*.7)continue;
   const d=(a.x-s.x)**2+(a.z-s.z)**2;
   if(d>Math.max(.00018,s.r*s.r*1.35))continue;
   const f=volume/(s.volume+volume);
   s.x+=(a.x-s.x)*f;s.z+=(a.z-s.z)*f;s.y+=(a.y-s.y)*f;
   s.volume+=volume;s.r=Math.min(.064,Math.sqrt(385*s.volume));
   s.life=s.time;
   return
  }
  const i=next++%limit,s=slots[i],speed=Math.hypot(vx,vz);
  s.x=a.x;s.z=a.z;s.y=a.y;s.volume=volume;s.r=Math.min(.054,Math.sqrt(385*volume));
  s.seed=next*1.317;s.angle=-Math.atan2(vz,vx)+.34*Math.sin(s.seed*7.);
  s.stretch=1.+Math.min(.47,speed*.16);
  exposure(s,world,kind);s.life=s.time;s.age=0;
  s.n??=new T.Vector3();s.n.copy(n)
 }
 function tick(dt,camera){
  let n=0,alive=false;
  const sun=(1.-signal.night.value)*(1.-signal.cloud.value);
  const wet=Math.min(1,signal.wet.value*.94+Math.min(.26,signal.rainRate.value*.011));
  const breeze=Math.min(.18,.035*signal.wind.value);
  for(const s of slots){
   if(s.life<=0)continue;
   const clear=s.inside?1:1.-wet;
   if(clear<.08){s.life=0;continue} // The film merges into the rainwater.
   const direct=s.openSun?Math.max(0,s.n.dot(signal.sun.value))*sun:0;
   const rate=s.inside?.861:(.81+.89*direct+breeze)*(1.-.41*wet);
   if((s.life-=dt*rate)<=0)continue;
   alive=true;s.age+=dt;
   const p=camera.position;
   if((s.x-p.x)**2+(s.z-p.z)**2+(s.y-p.y)**2>64)continue;
   o.position.set(s.x,s.y,s.z).addScaledVector(s.n,.00065);
   o.quaternion.setFromUnitVectors(up,s.n);o.rotateZ(s.angle);
   const r=3.45*s.r*(1.-.49*Math.exp(-s.age*29));
   o.scale.set(r*s.stretch,r/s.stretch,1);o.updateMatrix();
   const alpha=Math.min(.686,s.life/s.time*1.17)*clear*Math.sqrt(clear);
   const glint=.125*(1.-Math.min(1,Math.abs(p.y-s.y)/Math.max(.001,p.distanceTo(o.position))));
   mesh.setMatrixAt(n,o.matrix);mesh.setColorAt(n,c.setRGB(alpha,s.seed,glint));n++
  }
  if(n){
   if(!mesh.parent)D.carried?.add(mesh);
   mesh.count=n;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
  }else if(mesh.parent)mesh.removeFromParent();
  return alive
 }
 return {stain,tick}
}

// Trace a parabola using 68 ms chords (at most 6 mm
// vertical chord error). Evaluate the actual intersection on the hit plane.
// All nearby water levels are listed in the terrain's 64 m spatial index.
// Only evaluate the wave at the estimated crossing, not on every chord.
function crossing(x,z,y,previous,water){
 if(!D.waterIndex)return water?.sample(x,z)?.y;
 const sheets=D.waterIndex.get(Math.floor(x/64)+Math.floor(z/64)*16384);
 if(sheets)for(const k of sheets){
  if(y<k.y+.025&&previous>k.y-.025&&x>k.b.minx&&x<k.b.maxx&&z>k.b.minz&&z<k.b.maxz)return k.y
 }
}
export function traceDrop(a,world,water,dt=0){
 const p={x:a.x,y:a.y,z:a.z},v={x:0,y:0,z:0};
 for(let i=0;i<12;i++){
  const start=i*.068,end=start+.068;
  v.x=a.vx;v.z=a.vz;v.y=a.vy-g*(start+.034);
  const speed=Math.hypot(v.x,v.y,v.z);if(speed<.00001)break;
  v.x/=speed;v.y/=speed;v.z/=speed;
  const block=world.ray(p,v,speed*.068);
  const x=a.x+end*a.vx,z=a.z+end*a.vz,y=a.y+end*(a.vy-.5*g*end);
  const level=crossing(x,z,y,p.y,water);
  if(level!=null&&y<=level&&p.y>level-.025&&(!block||level>block.p.y-.025)){
   const t=(a.vy+Math.sqrt(Math.max(0,a.vy*a.vy+2*g*(a.y-level))))/g;
   // Landmarks update before the new wave spectrum is generated. Sample
   // the last completed field so a droplet never launches an extra FFT.
   const w=water.sample(a.x+t*a.vx,a.z+t*a.vz,null,signal.time.value-dt);
   if(w&&(!block||w.y>block.p.y+.001)){
    const age=(a.vy+Math.sqrt(Math.max(0,a.vy*a.vy+2*g*(a.y-w.y))))/g;
    return {age,x:a.x+age*a.vx,z:a.z+age*a.vz,y:w.y,speed:g*age-a.vy}
   }
  }
  if(block){
   const b=block.p,n=block.normal;
   if(n.y<.81||block.col?.parent?.()?.isDynamic?.())return;
   const fall=(a.vx*n.x+a.vy*n.y+a.vz*n.z)/n.y;
   const h=a.y-b.y+((a.x-b.x)*n.x+(a.z-b.z)*n.z)/n.y;
   const age=(fall+Math.sqrt(Math.max(0,fall*fall+2*g*h)))/g;
   b.x=a.x+age*a.vx;b.y=a.y+age*(a.vy-.5*g*age);b.z=a.z+age*a.vz;
   return {age,block}
  }
  p.x=x;p.y=y;p.z=z
 }
}
// Object entry has an 8 g mass floor. Preserve kinetic energy below it by
// reducing entry velocity, and transfer one percent into resolved waves.
export function liquidEntry(d,amount,x,z,speed){
 const patches=d.waterMats?.[0]?.material?.uniforms?.ipPatch?.value;
 if(patches&&!patches.some(p=>!p.w||Math.max(Math.abs((x-p.x)*p.w-48),Math.abs((z-p.y)*p.w-48))<36))return;
 const vy=-Math.min(5,speed*Math.sqrt(Math.min(.008,amount*1000)/.008));
 if(vy> -1.67)return;
 d.splash?.(x,z,.01,{kind:'object',radius:.047,mass:.008,vy,vx:0,vz:0})
}

export function landing(T){
 const paths=[],world=D.player?.world;
 if(!world?.ray||!D.carried)return;
 let stainsOnGround,packet;
 function send(a,volume,dt){
  if(volume<.00000008)return;
  const impact=traceDrop(a,world,D.hydro,dt);
  if(!impact)return;
  impact.volume=volume;impact.vx=a.vx;impact.vz=a.vz;paths.push(impact);return impact.age
 }
 function flush(){
  const q=packet;packet=null;
  liquidEntry(D,q.volume,q.x,q.z,Math.sqrt(q.sum/q.volume))
 }
 function tick(dt,camera){
  if(!dt||!camera)return true;
  if(packet&&(packet.wait-=dt)<=0)flush();
  for(let i=paths.length-1;i>=0;i--){
   const a=paths[i];
   if((a.age-=dt)>0)continue;
   paths.splice(i,1);
   if(a.block){
    stainsOnGround??=stains(T,world);
    stainsOnGround.stain(a.block,a.volume,a.vx,a.vz)
   }else{
    if(packet&&((packet.x-a.x)**2+(packet.z-a.z)**2>.016||packet.volume>.000007))flush();
    if(!packet)packet={x:a.x,z:a.z,volume:0,sum:0,wait:.094};
    const q=packet,f=a.volume/(q.volume+a.volume);
    q.x+=(a.x-q.x)*f;q.z+=(a.z-q.z)*f;q.volume+=a.volume;q.sum+=a.speed*a.speed*a.volume
   }
  }
  const wet=stainsOnGround?.tick(dt,camera);
  return !!(wet||paths.length||packet)
 }
 return {send,tick}
}
