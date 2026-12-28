import {D,H,dst,clamp,lerp} from './base.js';
import {interiors,dist3} from './interiorPaths.js';

const reverse=a=>a.map(({p},i)=>{
 const v=a[i+1]?.via;
 return {p,via:v?{lift:v.lift,from:v.to,to:v.from}:null}
}).reverse();
export function journey(graph,visitor){
 const floor=D.indoorSearch??=interiors(graph);
 floor.prepare();
 function to(entry){
  let p=visitor.feet,start=[p.x,p.z,p.y],end=[entry.x,entry.z,entry.pos[1]-1.65];
  const sky=!!entry.spot?.fly;
  if(sky)end[2]=H(end[0],end[1]);
  const near=dst(start,end),h=Math.abs(start[2]-end[2]);
  const enter=!floor.exterior(start,.61),leave=!floor.exterior(end,.61);
  if(near<1.12&&h<.45)return {arrived:true};
  let nodes=[],roads=[],approach=0,partial=false;
  const append=(o,detail=true)=>{
   if(!o.via&&nodes.length&&dist3(nodes.at(-1).p,o.p)<.17)return;
   nodes.push({...o,detail})
  };
  const direct=(enter||leave||near<17)&&near<76&&!sky?floor.path(start,end,near<35?19700:28700):null;
  if(direct)for(let node of direct)append(node);
  else{
   const begin=enter?floor.path(start):[{p:start}];
   const finish=leave?floor.path(end):[{p:end}];
   if(begin)for(let node of begin)append(node);
   const s=begin?.at(-1)?.p||start,e=finish?.at(-1)?.p||end;
   const outside=graph.solve(s.slice(0,2),e.slice(0,2));
   if(!outside)return null;
   partial=!finish||sky;
   approach=outside.approach||0;
   roads=outside.roads;
   // Resolve the two entrances on the finer grid. A narrow passage that
   // missed one coarse cell should not send a walker around the whole building.
   let path=outside.points.map(([x,z])=>({p:[x,z,H(x,z)],detail:false}));
   function approachDoor(front){
    if(path.length<3)return;
    const last=path.length-1,a=front?0:last,delta=front?1:-1;
    let b=a;
    for(let i=a+delta;i>=0&&i<=last;i+=delta){
     if(path[i].detail||dst(path[a].p,path[i].p)>38)break;
     b=i
    }
    if(a===b)return;
    let left=Math.min(a,b),right=Math.max(a,b),u=path[left].p,v=path[right].p;
    if(!front)v=e;else u=s;
    const fine=floor.path(u,v,6250);
    if(!fine||fine.some(o=>o.via))return;
    path.splice(left,right-left+1,...fine.map(q=>({...q,detail:true})))
   }
   if(leave&&finish&&approach<1.35)approachDoor(false);
   if(enter&&begin)approachDoor(true);
   for(let o of path)append(o,o.detail);
   if(finish&&approach<1.35)for(let node of reverse(finish))append(node);
   else partial=true
  }
  // A room-to-room search may have joined two trips at the same
  // elevator lobby. Keep the caller in the car for the single direct ride.
  for(let i=0;i<nodes.length;i++){
   let a=nodes[i].via;if(!a)continue;
   for(let j=i+1;j<nodes.length;j++){
    let b=nodes[j].via;
    if(b){
     if(b.lift===a.lift&&b.from===a.to){
      nodes[j].via=a.from===b.to?null:{lift:a.lift,from:a.from,to:b.to};
      nodes.splice(i,j-i);i--
     }
     break
    }
    if(dist3(nodes[i].p,nodes[j].p)>3.7)break
   }
  }
  if(!nodes.length)return null;
  if(nodes.length<2)return {arrived:!partial,missing:partial};
  const points=nodes.map(n=>n.p.slice(0,2)),links=[];
  let n=points.length;
  const lengths=new Float32Array(n);
  for(let i=n-1;i>0;i--){
   let a=nodes[i-1],b=nodes[i];
   lengths[i-1]=lengths[i]+dist3(a.p,b.p);
   if(b.via)links.unshift({i,...b.via})
  }
  return {entry,points,nodes,links,lengths,total:lengths[0],roads,approach,partial,sky}
 }
 return {to,floor}
}
export function locate(p,route){
 const nodes=route.nodes;
 let best=Infinity,result;
 // Height disambiguates landings with the same plan coordinates.
 for(let i=1;i<nodes.length;i++){
  let a=nodes[i-1].p,b=nodes[i].p;
  const dx=b[0]-a[0],dz=b[1]-a[1],dy=b[2]-a[2],k=nodes[i].via?1:1.7;
  const w=(dx*dx+dz*dz+dy*dy*k*k)||1;
  const t=clamp(((p.x-a[0])*dx+(p.z-a[1])*dz+(p.y-a[2])*dy*k*k)/w,0,1);
  const x=a[0]+dx*t,z=a[1]+dz*t,h=a[2]+dy*t;
  const d=(x-p.x)**2+(z-p.z)**2+(h-p.y)**2*k*k;
  if(d<best-.001||d<.055&&best<.055){
    best=d;result={x,z,h,t,i,d:Math.sqrt(d)}
  }
 }
 return result
}
export function nextDirection(visitor,route,near,graph){
 const p=visitor.feet;
 const {nodes,points,links}=route;
 const q=nodes[near.i].p,d=dist3(q,[near.x,near.z,near.h]);
 const remaining=near.d+d+route.lengths[near.i];
 let active=route.ride??links.find(u=>u.i>=near.i&&!u.finished);
 let hint='',point=points[near.i],leg=null;
 if(active){
  const {lift,from,to}=active;
  const exit=lift.exit(from),out=lift.exit(to),stop=[exit[0],exit[2]];
  const pos=[p.x,p.z],dist=dst(stop,pos),height=p.y-lift.levels[from],level=lift.levelsDesc[to];
  const local=lift.coords(visitor),axial=local[1]*lift.sideAt(from),cross=Math.abs(local[0]),door=dst(stop,[lift.x,lift.z]);
  const final=local[1]*lift.sideAt(to);
  const aboard=visitor.lift===lift||lift.inside(visitor);
  const arrived=Math.abs(p.y-lift.levels[to])<.33&&lift.at===to;
  if((active.aboard||aboard)&&arrived){
   if(lift.mode==='ready'&&(final>door-.32||cross>1.27||dst(pos,[out[0],out[2]])>4.4)){
    route.ride=null;active.finished=true
   }else{
    route.ride=active;
    return {point:[out[0],out[2]],remaining:route.lengths[active.i]+dst(pos,[out[0],out[2]]),hint:lift.mode==='ready'?'走出电梯 · '+level:'到达 '+level+' · 等候开门',leg:active}
   }
  }else if(aboard||Math.abs(height)<.72&&dist<3.6&&(route.ride===active||dist<1.6||near.i>=active.i-1)){
   leg=route.ride=active;
   if(aboard){
    active.aboard=true;
    hint=lift.mode==='ready'?'按 E 选择 '+level:'电梯正在前往 '+lift.levelsDesc[lift.destination];
    point=lift.mode==='ready'?[lift.x,lift.z]:[out[0],out[2]]
   }else{
    const ready=lift.at===from&&lift.mode==='ready'&&lift.opening>.9;
    const aligned=cross<.38&&axial<door+.4&&axial>0;
    hint=(ready?'进入电梯':lift.mode!=='ready'?'等候电梯':'按 E 叫梯')+' · 前往 '+level;
    point=ready&&(aligned||dist<.47)?[lift.x,lift.z]:stop
   }
   return {point,remaining,hint,leg}
  }else if(route.ride)route.ride=null;
 }
 let j=near.i,lookahead=nodes[j].detail?1.35:10.4,l=d;
 const from=[p.x,p.z];
 if(Math.abs(nodes[j].p[2]-p.y)>.54&&nodes[j].detail&&!nodes[j].via)
  hint=nodes[j].p[2]>p.y?'沿台阶上行':'沿台阶下行';
 while(l<lookahead&&j<points.length-1){
  const a=points[j],c=points[j+1],n=dst(a,c);
  if(nodes[j+1].via)break;
  let f=Math.min(1,(lookahead-l)/Math.max(n,.00001));
  let target=f>=1?c:[lerp(a[0],c[0],f),lerp(a[1],c[1],f)];
  if(nodes[j].detail||nodes[j+1].detail){
   if(l>.44)break;
   point=target;break
  }
  if(!graph.clearLine(from,target))break;
  point=target;j++;l+=n
 }
 if(nodes[near.i].detail&&nodes[near.i].p[2]-p.y>.47&&Math.abs(nodes[near.i].p[2]-nodes[near.i-1].p[2])>.47&&d<1.62&&D.pool&&dst(q,[D.pool.x,D.pool.z])<32)hint='面朝出发台，按空格跳上去';
 if(!hint&&route.partial)hint=route.sky?'前往地面入口':'路线到达楼外';
 return {point,remaining,hint,leg}
}
