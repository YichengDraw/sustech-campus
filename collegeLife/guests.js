// The same seat, occupied flag and body rig are used for diners and readers.
// Rod tips follow the actual hand after the two-link shoulder solve.
import {mealDistance} from './mealDistance.js';
import {D,T,V,PI,clamp,lerp,smooth} from '../src/base.js';
const Y=V(0,1,0),Q=()=>new T.Quaternion(),M=()=>new T.Matrix4();
const writing=V(-.236,.771,-.591).normalize();
const lips=[.109,.104,.11,.104,.11,.104,.109,.11,.105,.109,.11];
const rice=[0xffe6a5,0x9d632f,0xe68d24,0x76a534,0xa46d36,0x8a4923,0xeadbb1,0xb35834,0xf1d9a8,0xd0a35c,0x8f4823,0x9e612d,0xd06b24,0xa75025,0xde9d3c];
const look=V(),idle=V(),food=V(),target=V(),pivot=V(),up=V(),orient=Q(),roll=Q();
export function diner(a,choice=0,material){
 const s=a.place,post=s.posture;
 if(!post||!Number.isFinite(post.deskY)||!Number.isFinite(post.deskEdge))return;
 const depth=post.deskEdge+.17,chairY=post.deskY-a.y,seat=a.scale;
 const range=Math.max(.373,depth),nib=V(),axe=V(),goal=V();
 const wrist=[Q(),Q()],morsel=V(),tray=M(),frame=M(),mouth=M(),lip=V(),inverse=M();
 frame.makeRotationY(a.yaw).setPosition(a.x,a.y,a.z);
 tray.makeRotationY(a.yaw-PI).setPosition(pivot.set(0,chairY+.0535,depth).applyMatrix4(frame));
 inverse.copy(tray).invert();
 frame.scale(V(seat*(a.width||1),seat,seat));
 const tip=V(),rod=V();
 const rate=6.251+4.533*a.seed;
 const phase=(a.key%71)*.732;
 a.activity='sit';a.reading=false;
 const g=a.diner={choice,material,tray,frame,wrist,mouth,inverse,tip,rod,morsel,
   color:new T.Color(rice[choice]),visible:false,level:0,angle:0,
   time:-10,period:rate,phase,prepare,arm,finish};
 function prepare(a,t,body,p){
   const tilt=body[p+2],chin=body[p+6];
   const woman=a.type===1||a.type===3||a.type===5||a.type===8;
   g.lipY=(woman?-.034:-.031)-tilt*(woman?.069:.078);
   g.lipZ=lips[a.type]+chin*(woman?.562:.709);
   const cycle=(t+phase)/rate,u=(cycle-Math.floor(cycle))*rate;
   const round=Math.floor(cycle);
   if(g.time<0||t<g.time-.16||t>g.time+18)g.arrival=round;
   g.time=t;g.cycle=u;
   g.which=round-g.arrival;
   g.take=g.options?.[g.which];
   const dining=!!g.take||!g.options;
   g.pick=smooth(.2,1.102,u)*(1-smooth(1.338,2.497,u));
   g.bring=smooth(1.34,2.51,u)*(1-smooth(2.79,3.873,u));
   g.fork=1-smooth(1.057,1.391,u)+smooth(2.919,3.642,u);
   g.bite=smooth(1.175,1.39,u)*(1-smooth(2.414,2.691,u));
   const chew=smooth(2.969,3.365,u)*(1-smooth(rate-1.72,rate-.126,u));
   const jaw=(.081+.06*Math.sin(10.173*t+1.24*Math.sin(t)))*chew;
   g.open=smooth(2.13,2.458,u)*(1-smooth(2.644,2.957,u))+jaw;
   if(!dining){g.pick=g.bring=g.bite=g.open=0;g.fork=.64}
   g.roll=.153*Math.sin(cycle*PI*4);
   const watch=dining?1-smooth(0,1.09,u)+smooth(3.557,5.168,u):1;
   const glance=.5+.5*Math.cos(t*.817+a.seed*76.453);
   g.across=g.take?smooth(.038,.115,-g.take.x):0;
   g.lean=.183+(.052-(a.type===6?.124:0)*g.across)*g.pick+.216*g.bring+.019*Math.sin(2.513*t+phase);
   a.head=lerp(-.044,(a.neutralYaw||0)+.324*Math.sin(t*.713+phase),watch*glance);
   a.nod=lerp(.506+.091*g.pick-.157*g.bring,.116+g.roll*.334,watch*glance);
   return g.lean;
 }
 function arm(a,j,g0,pole,rig,arms){
   const o=arms[j],t=g.time;
   if(!j){
     wrist[0].setFromAxisAngle(Y,.133).multiply(o.q);
     g0.set(.252/seat,(chairY+.02799)/seat+o.lift,(depth-.18)/seat);
     pole.set(.769,-.482,-.65);return;
   }
   const dx=.015*Math.cos(phase+t*2),dz=.022*Math.sin(t*1.337+phase);
   const part=g.take;
   if(part)food.set(-part.x,chairY+.0535+part.y+.0036,depth-part.z);
   else food.set(.035+dx,chairY+.0785,depth-.022+dz);
   food.multiplyScalar(1/seat);
   idle.set(-.099+dx*.79,chairY+.198+.018*Math.sin(phase+2.41*t),range-.044+dz).multiplyScalar(1/seat);
   const head=rig[4];
   look.set(-.004,g.lipY-.00446*g.open,g.lipZ+.005-.0084*g.open).applyQuaternion(head.q).add(head.p);
   goal.copy(idle).lerp(food,g.pick).lerp(look,g.bring);
   goal.z+=.051*Math.sin(PI*g.bring);
   goal.x-=.047*Math.sin(PI*g.bring);
   const b=g.bring,f=g.pick*(1-b),idleMix=1-f-b;
   goal.z+=.02386*idleMix;
   const far=part?smooth(-.008,.063,-part.z):0;
   const across=g.across;
   axe.set(-.66795,.20114,-.76677).lerp(up.set(-.51833,.40511+.237*far,-.82779+.088*far),g.pick);
   axe.lerp(up.set(-.97331,.01172,.33104),g.bring).normalize();
   orient.setFromUnitVectors(writing,axe);
   roll.setFromAxisAngle(axe,-.41448*idleMix+.66464*f-.0046*b+.124*g.roll);
   orient.premultiply(roll);
   wrist[1].copy(orient).multiply(o.q);
   nib.set(o.dx,-o.lift,o.dz).applyQuaternion(orient).addScaledVector(axe,-.094);
   g0.copy(goal).sub(nib);
   // Allow the winter coat sleeve to rest above the rim at full reach.
   const coat=a.type===6?.094:0;
   pole.set(-1,-1.402*idleMix+(-.44+.283*far+(.537+coat)*across+.021)*f-.75136*b,-1.614*idleMix-(1.446-.178*across)*f-.62958*b);
 }
 function finish(rig){
   lip.set(0,g.lipY,g.lipZ).applyQuaternion(rig[4].q).add(rig[4].p);
   mouth.makeRotationFromQuaternion(rig[4].q).setPosition(lip).premultiply(frame);
   tip.copy(rig[10].p).add(nib);
   g.error=tip.distanceTo(goal)*seat;
   tip.applyMatrix4(frame);
   rod.copy(axe).transformDirection(frame);
   g.level=g.bite;g.angle=g.fork;
   morsel.copy(tip).addScaledVector(rod,-.0024).applyMatrix4(inverse);
 }
 return g;
}
function batch(root,geometry,material,label,size=68){
 if(geometry.attributes.culinary)geometry.setAttribute('morsel',new T.InstancedBufferAttribute(new Float32Array(size*4),4).setUsage(T.DynamicDrawUsage));
 const b=new T.InstancedMesh(geometry,material,size);
 b.frustumCulled=false;b.visible=false;b.count=0;b.receiveShadow=true;
 b.name=label;b.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(b);return b;
}
function dishGeo(o){
 const src=o.mesh.geometry,g=new T.BufferGeometry();
 const n=o.meal.foodEnd;
 for(const [k,a]of Object.entries(src.attributes))g.setAttribute(k,k==='culinary'||k==='color'?a.clone():a);
 const m=g.attributes.culinary;
 for(let i=0;i<m.count;i++){
   m.setW(i,-1);
   if(m.getX(i)===1){
     const p=g.attributes.position;
     if(Math.abs(p.getX(i)-.017)<.133&&Math.abs(p.getZ(i)-.117)<.018){
       const f=.936/Math.max(.29,m.getZ(i)),c=g.attributes.color;
       c.setXYZ(i,c.getX(i)*f,c.getY(i)*f,c.getZ(i)*f);m.setZ(i,.936);
     }
   }
 }
 for(const [j,a]of (o.meal.samples||[]).entries())for(let i=0;i<a.count;i++)m.setW(a.offset+i,-j-2);
 g.setIndex(new T.BufferAttribute((o.meal.freshIndices?.()||src.index.array).slice(0,n),1));g.computeBoundingSphere();return g;
}
function rods(){
 const g=new T.CylinderGeometry(.00339,.00185,1,8,1);
 const pos=g.attributes.position;
 const rgb=new Float32Array(pos.count*3),info=new Float32Array(pos.count*4);
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),v=y<0?.829:.58;
  rgb.set([.757*v,.479*v,.23*v],3*i);info.set([9,.385,.982,-1],4*i);
 }
 g.setAttribute('color',new T.BufferAttribute(rgb,3));g.setAttribute('culinary',new T.BufferAttribute(info,4));
 return g;
}
const m=M(),q=Q(),at=V(),dir=V(),edge=V(),R=V(),A=V(),B=V();
function tools(root,material){
 const bite=new T.IcosahedronGeometry(1,1),count=bite.attributes.position.count,rgb=new Float32Array(count*3),tag=new Float32Array(count*4);
 for(let i=0;i<count;i++){
  const y=bite.attributes.position.getY(i);
  rgb.fill(.716+.273*y,3*i,3*i+3);tag.set([3,.232,.87,-1],4*i);
 }
 bite.setAttribute('color',new T.BufferAttribute(rgb,3));bite.setAttribute('culinary',new T.BufferAttribute(tag,4));
 return {sticks:batch(root,rods(),material,'用餐 · 竹筷',136),bites:batch(root,bite,material,'用餐 · 一口菜')};
}
export function guestMeals(parent,walk){
 const guests=walk.readers.filter(a=>a.diner);
 if(!guests.length)return ()=>{};
 const results=new Map(),sources=new Map(),boxes=new Map(),batches=[];
 for(const o of D.toys)if(o.meal?.foodEnd&&!sources.has(o.meal.choice))sources.set(o.meal.choice,o);
 for(const a of guests){
   const d=a.diner,source=sources.get(d.choice);
   if(source?.meal.samples?.length)d.options=source.meal.samples;
 }
 const simple=new Map();
 const getDish=(id,mat,tier)=>{
   if(!results.has(mat))results.set(mat,new Map());
   const map=results.get(mat),key=id*3+tier;
   if(!map.has(key)){
     const source=sources.get(id)||sources.values().next().value;
     if(!source)return;
     if(!simple.has(id))simple.set(id,dishGeo(source));
     const geo=tier?mealDistance(simple.get(id),tier):simple.get(id);
     const b=batch(parent,geo,mat,source.meal.name+' · 就餐中');
     map.set(key,b);batches.push(b);
   }
   return map.get(key);
 };
 const shade=D.mats.contact?batch(parent,new T.PlaneGeometry(1,1),D.mats.contact,'用餐 · 桌面接触阴影'):null;
 if(shade)batches.push(shade);
 const cap=cavity(parent);batches.push(cap);
 function drawChop(g){
   const mat=g.material;
   if(!boxes.has(mat)){
     const pair=tools(parent,mat);boxes.set(mat,pair);batches.push(pair.bites,pair.sticks);
   }
   const {sticks,bites}=boxes.get(mat),l=.229;
   edge.crossVectors(Y,g.rod).normalize();
   for(const sign of [-1,1]){
     const half=sign*(.0035+g.angle*.0063);
     A.copy(g.tip).addScaledVector(edge,half);
     B.copy(g.tip).addScaledVector(g.rod,l).addScaledVector(edge,.0024*sign);
     at.copy(A).lerp(B,.5);dir.subVectors(B,A).normalize();
     q.setFromUnitVectors(Y,dir);m.compose(at,q,R.set(1,l,1));
     sticks.setMatrixAt(sticks.count++,m);
   }
   if(!g.options&&g.bite>.021){
     R.set(.0137,.0074,.0091).multiplyScalar(g.bite);
     m.compose(g.tip,q,R);bites.setColorAt(bites.count,g.color);bites.setMatrixAt(bites.count++,m);
   }
 }
 return (t,cam)=>{
   for(const b of batches)b.count=0;
   for(const a of guests){
    const d=a.diner;
    d.visible=walk.active.has(a)&&!a.hide&&D.player?.seat!==a.place&&a.place.scope?.visible!==false&&d.time>t-1;
    if(!d.visible)continue;
    const dist=cam.position.distanceToSquared(a);
    if(dist>27**2)continue;
    const dish=getDish(d.choice,d.material,dist<4.875**2?0:dist<11.6**2?1:2);
    if(!dish)continue;
    const shift=dish.geometry.attributes.morsel;
    if(d.take){
       const f=d.take,carry=smooth(1.31,1.418,d.cycle);
       const scale=.99999*(1-smooth(2.224,2.701,d.cycle));
       at.set(f.x,f.y,f.z).lerp(d.morsel,carry);
       shift.setXYZW(dish.count,at.x-f.x*scale,at.y-f.y*scale,at.z-f.z*scale,d.which+1+scale);
    }else shift.setXYZW(dish.count,0,0,0,d.options?32:0);
    dish.setMatrixAt(dish.count++,d.tray);
    if(dist<15.7**2){
      drawChop(d);
      if(dist<36&&d.open>.035)cap.setMatrixAt(cap.count++,d.mouth);
      if(shade){
        at.setFromMatrixPosition(d.tray);at.y-=.051;
        const e=new T.Euler(-PI/2,a.yaw,0,'YXZ');
        m.makeRotationFromEuler(e).scale(R.set(.74,.539,1)).setPosition(at);
        shade.setMatrixAt(shade.count++,m);
      }
    }
   }
   for(const b of batches){
     b.visible=b.count>0;
     if(b.visible){
       b.instanceMatrix.clearUpdateRanges();b.instanceMatrix.addUpdateRange(0,b.count*16);b.instanceMatrix.needsUpdate=true;
       if(b.instanceColor)b.instanceColor.needsUpdate=true;
       if(b.geometry.attributes.morsel)b.geometry.attributes.morsel.needsUpdate=true;
     }
   }
 };
}

// Small, curved oral cavity attached to the moving head. The back of the
// inner cheek mesh would otherwise be lit as brightly as the skin.
function cavity(root){
 const p=[],rgb=[],idx=[],k=new T.Color();
 function panel(wide,rows,columns){
   const start=p.length/3;
   for(let i=0;i<rows.length;i++){
     const [base,z,shade]=rows[i];
     for(let j=0;j<=columns;j++){
       const t=j/columns*2-1;
       const side=1-t*t;
       p.push(t*wide,base+.0015*(1-side),z-.0091*t*t*(wide/.027));
       k.set(shade).multiplyScalar(.442+.558*side);rgb.push(k.r,k.g,k.b);
       const u=start+i*(columns+1)+j;
       if(i*j)idx.push(u-columns-2,u-columns-1,u-1,u-columns-1,u,u-1);
     }
   }
 }
 panel(.024,[[-.017,-.033,0x280d0b],[-.011,-.028,0x461511],[-.005,-.026,0x200d11],[.003,-.021,0x1c1010]],12);
 panel(.0135,[[-.0047,-.0186,0x7a6555],[-.0044,-.0182,0x92847b],[.0018,-.0186,0x766051]],12);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);
 const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 return batch(root,geo,material,'用餐 · 口腔遮光');
}

