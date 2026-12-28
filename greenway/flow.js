import {capacity,depth,rivulets} from './liquid.js';
// A short gravity jet, represented by its instantaneous cross-sections. Once
// the valve closes the tail falls independently of the original tap.
import {D} from '../src/base.js';
import {TAU,clamp,rand} from '../science/kit.js';

const gravity=9.81;
// Fraction of the stream cross-section admitted at a grazing rim. A sloping
// jet is wider in the direction of travel when projected onto the rim.
function throughRim(d,r){
 const R=.05478;
 if(d<=R-r)return 1;
 if(d>=R+r)return 0;
 const a=clamp((d*d+r*r-R*R)/(2*d*r),-1,1);
 const b=clamp((d*d+R*R-r*r)/(2*d*R),-1,1);
 const area=r*r*Math.acos(a)+R*R*Math.acos(b)-d*r*Math.sqrt(Math.max(0,1-a*a));
 return clamp(area/(Math.PI*r*r),0,1)
}

// Track water by its time of departure. Each slice can enter only once,
// even if the visitor raises a cup through an already falling stream.
function transfer(){
 let previous=null,caughtUntil=0,lastDrain=0;
 const flight=[];
 return (now,then,open,fall,hit)=>{
    let before=hit&&previous?.cup===hit.cup?previous:hit;
    previous=hit;
    const due=clamp(now-fall,0,open);
    let admitted=0,drained=due-lastDrain;
    if(hit){
       const a=then-before.t,b=now-hit.t;
       const lo=Math.max(caughtUntil,a,0),hi=Math.min(open,b);
       if(hi>lo){
          const n=1+Math.min(15,Math.floor(Math.hypot(hit.x-before.x,hit.y-before.y,hit.z-before.z)/.0045));
          for(let i=0;i<n;i++){
             const f=(lo+(hi-lo)*(i+.5)/n-a)/(b-a),h=1-f;
             const d=Math.hypot(before.x*h+hit.x*f,before.y*h+hit.y*f,before.z*h+hit.z*f);
             admitted+=throughRim(d,before.width*h+hit.width*f)
          }
          admitted/=n;
          if(admitted>0){
             flight.push({lo,hi,ratio:admitted});
             caughtUntil=hi;
             admitted*=hi-lo
          }
       }
    }
    // Remove only those portions which actually went into the vessel from
    // the volume now arriving at the drain. It is a short queue (<0.34 s).
    while(flight.length){
       const row=flight[0];
       if(due<=row.lo)break;
       const end=Math.min(due,row.hi);
       drained-=(end-row.lo)*row.ratio;
       if(end<row.hi){row.lo=end;break}
       flight.shift()
    }
    lastDrain=due;
    return [admitted,Math.max(0,drained)]
 }
}

function materials(k){
 if(k.mat.rill)return;
 const m=k.materials.surface('rill','弧形水柱',.087,.368,[1.03,1.13,1.18],{color:0xbadce8,transparent:true,
    opacity:.63,depthWrite:false,envMapIntensity:2.57,side:k.T.DoubleSide,forceSinglePass:true},[1,1],false);
 m.vertexColors=false;m.color.setHex(0xcee8eb)
}
export function jet(k,{focus,pos,source:A,drain:B,vy=-.856,flow=.00022,duration=3.936,allowCup=false,title='直饮水',lever=null}){
 materials(k);
 const T=k.T,fall=(vy+Math.sqrt(vy*vy+2*gravity*(A[1]-B[1])))/gravity;
 const dx=(B[0]-A[0])/fall,dz=(B[2]-A[2])/fall;
 const P=t=>[A[0]+dx*t,A[1]+vy*t-.5*gravity*t*t,A[2]+dz*t];
 const n=49,m=16,g=new T.BufferGeometry(),position=new T.BufferAttribute(new Float32Array((n+1)*m*3),3);
 const normal=new T.BufferAttribute(new Float32Array((n+1)*m*3),3),indices=[];
 g.setAttribute('position',position);g.setAttribute('normal',normal);
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
    let a=j*m+i,b=j*m+(i+1)%m;
    indices.push(a,b,b+m,a,b+m,a+m)
 }
 g.setIndex(indices);g.boundingSphere=new T.Sphere(new T.Vector3(...A),1.463);
 const stream=new T.Mesh(g,k.mat.rill);stream.name=title+' · 水流';stream.visible=false;
 const dots=new T.InstancedMesh(new T.IcosahedronGeometry(.00365,1),k.mat.rill,33);
 dots.visible=false;dots.boundingSphere=g.boundingSphere;dots.name=title+' · 细小水珠';
 k.group.add(stream,dots);
 const shift=new T.Object3D(),seed=rand(6186);
 const beads=Array.from({length:dots.count},()=>[seed(),seed()*TAU,.31+seed()*.47,.15+seed()*.475]);
 const weep=allowCup?rivulets(k,B,k.mat.rill):null;
 let elapsed=0,timeLeft=0,collected=0,shot=0,excess=0,bypass=0;
 const pulses=[];
 // A second press can occur while the first tail is still airborne.
 // Each pulse retains its release interval until the last drops have landed.
 function flowing(t){
    for(let row of pulses)if(t>=row.start-1e-7&&t<=row.end+1e-7)return true;
    return false
 }
 function valve(){
    if(timeLeft>0){
       timeLeft=0;pulses.at(-1).end=elapsed;return '水已关好'
    }
    if(!pulses.length){elapsed=collected=shot=excess=bypass=0}
    timeLeft=duration;
    if(pulses.at(-1)?.end===elapsed)pulses.at(-1).end=elapsed+duration;
    else pulses.push({start:elapsed,end:elapsed+duration,account:transfer()});
    return title+'已开启，稍后自动关闭。'
 }
 // The cup may have been moved, tipped or picked up. Intersect the parabola
 // with its actual rim plane, accepting arrivals through the opening only.
 function hitCup(){
    let best=.246,hit=null;
    for(let q of D.toys){
       if(!q.vessel||q.enabled===false)continue;
       let {x,y,z}=q.mesh.position;
       if(Math.abs(x-B[0])>.63||Math.abs(z-B[2])>.63||y<A[1]-.64||y>A[1]+.15)continue;
       let r=q.mesh.quaternion,ny=1-2*(r.x*r.x+r.z*r.z);
       if(ny<.197)continue;
       let nx=2*(r.x*r.y-r.z*r.w),nz=2*(r.y*r.z+r.x*r.w);
       let gap=(A[0]-x)*nx+(A[1]-y)*ny+(A[2]-z)*nz-.059;
       let speed=dx*nx+vy*ny+dz*nz,sq=speed*speed+2*gravity*ny*gap;
       if(sq<=0)continue;
       let t=(speed+Math.sqrt(sq))/(gravity*ny);
       if(t<0||t>fall)continue;
       const pt=P(t),u=pt[0]-x-.059*nx,v=pt[1]-y-.059*ny,w=pt[2]-z-.059*nz;
       const d=Math.hypot(u,v,w);
       if(d>best)continue;
       const down=vy-gravity*t,rate=Math.hypot(dx,down,dz);
       const radial=(dx*u+down*v+dz*w)/Math.max(d,.001);
       const angle=radial/Math.max(.1,Math.sqrt(sq));
       const width=Math.min(.029,Math.sqrt(flow*(1+angle*angle)/(Math.PI*rate)));
       best=d;hit={cup:q,t,x:u,y:v,z:w,d,width}
    }
    return hit
 }
 function motion(dt,clock,x=0,y=0,z=0){
    if(!pulses.length)return;
    const old=elapsed,last=pulses.at(-1);
    elapsed+=dt;timeLeft=Math.max(0,last.end-elapsed);
    shot+=flow*(Math.min(last.end,elapsed)-Math.min(last.end,old));
    if(lever)lever(Math.min(1,(elapsed-last.start)*14)*Math.min(1,timeLeft*17));
    const contact=allowCup?hitCup():null;
    let delivered=0;
    for(const row of pulses){
       const [caught,miss]=row.account(elapsed-row.start,old-row.start,row.end-row.start,fall,contact);
       delivered+=caught;
       bypass+=miss*flow
    }
    const cup=contact?.cup,entry=contact?.t;
    const insideLip=contact&&contact.d<.05478;
    const close=(x-A[0])**2+(z-A[2])**2<36**2;
    let hit=insideLip?entry:fall,spill=0;
    if(cup){
       const f=cup.vessel.fill,add=Math.min(1-f,delivered*flow/capacity);
       collected+=add*capacity;cup.vessel.fill=Math.min(1,f+add);
       spill=Math.max(0,delivered*flow-add*capacity);
       excess+=spill;
       const {quaternion:q,position:p}=cup.mesh;
       const axis=1-2*(q.x*q.x+q.z*q.z);
       if(insideLip&&axis>.897){
          // Intersect the stream with the changing free surface, not
          // just the top of the cup. The volume integral is cubic in r.
          let level=p.y+depth(cup.vessel.fill)*axis;
          let inside=(vy+Math.sqrt(Math.max(0,vy*vy+2*gravity*(A[1]-level))))/gravity;
          hit=clamp(inside,entry,fall);
       }
    }
    // Transfer momentum at the moving impact point, including the lateral
    // component of an arc. A hand-held vessel follows the gripping hand.
    if(delivered>1e-9&&cup?.body?.isEnabled()){
       const [x,y,z]=P(insideLip?hit:entry),v=cup.body.linvel();
       const m=997*delivered*flow;
       const impulse={x:m*(dx-v.x),y:m*(vy-gravity*(insideLip?hit:entry)-v.y),z:m*(dz-v.z)};
       cup.body.applyImpulseAtPoint(impulse,{x,y,z},true)
    }
    if(insideLip&&cup.receiveJet&&flowing(elapsed-hit)){
       cup.receiveJet(P(hit),997*flow*Math.hypot(dx,vy-gravity*hit,dz))
    }
    if(weep)weep(cup,dt,spill,close);
    while(pulses.length&&elapsed-pulses[0].end>=fall+.219)pulses.shift();
    if(!pulses.length){stream.visible=dots.visible=false;return}
    const head=Math.min(elapsed-pulses[0].start,hit),tail=Math.max(0,elapsed-last.end);
    stream.visible=close&&head>tail;
    dots.visible=close&&elapsed-pulses[0].start>=hit&&tail<hit+.176;
    if(stream.visible){
       for(let j=0;j<=n;j++){
          let t=tail+(head-tail)*j/n,v=vy-t*gravity,velocity=Math.hypot(dx,v,dz),[X,H,Z]=P(t);
          const side=Math.hypot(dx,dz),u=side>1e-4?-dz/side:1,w=side>1e-4?dx/side:0;
          // A parcel emitted at clock-t carries both nozzle perturbations
          // along the jet. Include taper in the reflected normal.
          const root=Math.sqrt(flow/(Math.PI*velocity)),a1=63*(clock-t),a2=117*(clock-t);
          const radius=pulses.length>1&&!flowing(elapsed-t)?0:root*(1+.023*Math.sin(a1)+.012*Math.sin(a2));
          const slope=(.5*gravity*v*radius/(velocity*velocity)-root*(1.449*Math.cos(a1)+1.404*Math.cos(a2)))/(velocity*velocity);
          const mx=v*w/velocity,my=(dz*u-dx*w)/velocity,mz=-v*u/velocity;
          for(let i=0;i<m;i++){
             const c=Math.cos(TAU*i/m),s=Math.sin(TAU*i/m),a=c*u+s*mx,b=s*my,d=c*w+s*mz;
             position.setXYZ(j*m+i,X+a*radius,H+b*radius,Z+d*radius);
             normal.setXYZ(j*m+i,a-slope*dx,b-slope*v,d-slope*dz)
          }
       }
       position.needsUpdate=normal.needsUpdate=true
    }
    if(dots.visible){
       const [x,h,z]=P(hit);
       for(let j=0;j<beads.length;j++){
          let [s,a,u,v]=beads[j],life=2*u/gravity,age=((elapsed-hit+s*life)%life+life)%life;
          let keep=flowing(elapsed-hit-age);
          shift.position.set(x+v*Math.cos(a)*age,h+u*age-.5*gravity*age*age,z+v*Math.sin(a)*age);
          if(keep&&insideLip){
             const p=cup.mesh.position;
             let rise=shift.position.y-p.y,r=.04+clamp((rise+.048)/.107,0,1)*.015;
             if(rise<.06&&Math.hypot(shift.position.x-p.x,shift.position.z-p.z)>r)keep=false
          }
          shift.scale.setScalar(keep?(insideLip?.32+.36*s:.42+.59*s):0);shift.updateMatrix();dots.setMatrixAt(j,shift.matrix)
       }
       dots.instanceMatrix.needsUpdate=true
    }
 }
 const spec={pos,focus,motion,valve,get active(){return timeLeft>0},get litres(){return shot*1000},get filled(){return collected*1000},get overflow(){return excess*1000},get missed(){return bypass*1000},get airborne(){return Math.max(0,shot-collected-excess-bypass)*1000}};
 k.interact(focus,()=>timeLeft>0?'关闭'+title:'按下'+title+'开关',valve,2.348);
 (k.out.samples.streams??=[]).push(spec);
 k.animate(motion);
 return spec
}
