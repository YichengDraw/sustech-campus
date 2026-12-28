// Beak contacts drive the same lake normals as the moving bodies. Detached
// droplets retain their world position and fall back under normal gravity.
import * as T from 'three';
export function billWater(key,level,count){
  const n=count*4,tip=new T.Vector3(),matrix=new T.Matrix4();
  const events=Array.from({length:4},()=>({waterKey:key,power:0,start:-10,x:0,z:0}));
  const drops=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({
    name:'水滴 · 湿喙',color:0xbadbd8,roughness:.075,metalness:.13,transparent:true,opacity:.81,depthWrite:false,
    envMapIntensity:2.21
  }),n);
  drops.name='喙尖的水珠';drops.count=0;drops.visible=false;drops.frustumCulled=false;drops.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const particles=Array.from({length:n},()=>({start:-1}));
  let index=0,res=0;
  function wave(x,z,t,power){
    const event=events[index++%events.length];
    event.x=x;event.z=z;event.start=t;event.power=power;
  }
  function contact(b,d,time,night,t){
    if(d>24){b.wet=false;b.remaining=0;return}
    if(!b.wet&&!b.remaining&&b.dip<.55)return;
    b.rig.tip.getWorldPosition(tip);
    const wet=tip.y<level;
    if(wet&&(!b.wet||t-b.last>.46)){
      b.last=t;b.remaining=0;
      wave(tip.x,tip.z,t,b.scale*(b.wet?.42:.89))
    }
    if(!wet&&b.wet){
      wave(tip.x,tip.z,t,b.scale*.81);
      b.remaining=4;b.next=t;
    }
    b.wet=wet;
    if(b.remaining&&b.next<=t){
      let q=particles[res++%n];
      q.x=tip.x;q.z=tip.z;q.y=tip.y;q.start=t;
      q.vx=b.dx*b.speed*.68+.053*Math.sin(61*t);
      q.vz=b.dz*b.speed*.68+.053*Math.cos(61*t);
      q.r=b.scale*(.002+.0006*b.remaining);
      b.remaining--;b.next=t+.086
    }
  }
  function finish(t){
    let visible=0;
    for(const q of particles){
      if(q.start<0)continue;
      const age=t-q.start,x=q.x+q.vx*age,z=q.z+q.vz*age;
      const y=q.y+.052*age-4.905*age*age;
      if(y<level){
        if(age<.56)wave(x,z,t,.22*q.r/.004);
        q.start=-1;continue
      }
      const r=q.r;
      matrix.makeScale(r*.91,r*(1.1+age*3.86),r*.91);
      matrix.setPosition(x,y,z);drops.setMatrixAt(visible++,matrix)
    }
    drops.count=visible;drops.visible=visible>0;
    if(visible)drops.instanceMatrix.needsUpdate=true
  }
  return {events,drops,contact,finish}
}
