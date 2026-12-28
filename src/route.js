import {T,D,PI,V,H,vec,clamp,lerp,dst,nearestEdge,inside,bounds,edges,moveBearing} from './base.js';
import {journey,locate,nextDirection} from './journey.js';
import {interiors} from './interiorPaths.js';
import {footpaths} from './footpaths.js';
import {closestRoad} from './streets.js';
function insideBuilding(x,z){
 return D.g.buildings.some(d=>d.base<.15&&inside(x,z,d.rings[0])&&!d.rings.slice(1).some(r=>inside(x,z,r)))
}
export function roadGraph(filter=()=>true){
 const nodes=[],cells=new Map(),segments=new Set();
 function add(p){
  const k=Math.round(p[0]*10)+','+Math.round(p[1]*10);
  let i=cells.get(k);
  if(i!==undefined)return nodes[i];
  let a={p,id:nodes.length,next:new Map()};cells.set(k,nodes.length);nodes.push(a);return a
 }
 function link(a,b,r){
  if(a===b)return;
  let length=dst(a.p,b.p),cost=length*(r?.mode==='drive'?r.w>8.5?1.17:1.09:1);
  let link={length,cost,road:r};
  a.next.set(b,link);b.next.set(a,link)
 }
 for(let r of D.g.roads){
  if(!filter(r))continue;
  for(let e of edges(r.pts,false)){
   let first=add(e.p),n=Math.max(1,Math.ceil(e.l/8));
   for(let j=1;j<=n;j++){
    let q=add(j===n?e.q:[lerp(e.p[0],e.q[0],j/n),lerp(e.p[1],e.q[1],j/n)]);link(first,q,r);first=q
   }
  }
 }
 const boxes=new Map();
 for(let n of nodes){
  let x=Math.floor(n.p[0]/8),y=Math.floor(n.p[1]/8),k=x+y*2000;
  (boxes.get(k)??(boxes.set(k,[]),boxes.get(k))).push(n)
 }
 for(let n of nodes){
  if(n.next.size>2)continue;
  let x=Math.floor(n.p[0]/8),y=Math.floor(n.p[1]/8),radius=n.next.size===1?6.4:1.2;
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   let block=boxes.get(x+i+(y+j)*2000);if(!block)continue;
   for(let m of block){
    if(m===n||n.next.has(m)||dst(n.p,m.p)>radius)continue;
    let X=(n.p[0]+m.p[0])/2,Z=(n.p[1]+m.p[1])/2;
    if(!D.surface(X,Z,2))link(n,m)
   }
  }
 }
 function nearest(p){
  let winner,dist=Infinity;
  for(let n of nodes){
   let d=(n.p[0]-p[0])**2+(n.p[1]-p[1])**2;
   if(d<dist){dist=d;winner=n}
  }
  return winner
 }
 function solve(start,end){
  let a=nearest(start),b=nearest(end);
  if(!a||!b)return null;
  let open=new Set([a]),score=new Map([[a,0]]),cost=new Map([[a,0]]),via=new Map();
  while(open.size>0){
   let v,min=Infinity;
   for(let q of open)if(score.get(q)<min){v=q;min=score.get(q)}
   if(v===b){
    let points=[end],roads=[];
    while(v){
     if(dst(points[points.length-1],v.p)>.7)points.push(v.p);
     let before=via.get(v);if(before)roads.push(v.next.get(before).road);v=before
    }
    if(dst(start,points[points.length-1])>.7)points.push(start);
    return {points:points.reverse(),roads:roads.reverse(),total:cost.get(b)}
   }
   open.delete(v);
   for(let [n,c] of v.next){
    let g=cost.get(v)+c.cost;
    if(g>=(cost.get(n)??Infinity))continue;
    cost.set(n,g);score.set(n,g+dst(n.p,b.p));via.set(n,v);open.add(n)
   }
  }
  return null
 }
 return {nodes,nearest,solve}
}
export function directory(){
 let entries=[],poi=new Set(),order=['一号门','校名石','大榕树','理学院','琳恩图书馆','一丹图书馆','涵泳图书馆','智华教学楼','行政楼','南科大中心','阅湖','松禾体育场','润杨体育馆','工学院','南科大会堂','人文学院','游泳池','湖畔宿舍'];
 function category(name){
  if(/宿舍|生活|公寓|食堂|书院|活动室|欣园|荔园/.test(name))return '生活';
  if(/体育|馆内|游泳|网球|运动|训练|足球|球场|篮球|操场|跑道/.test(name))return '运动';
  if(/校门|号门|出入口|桥|校训|校名石/.test(name))return '校门';
  if(/湖|山|河|树|花园|滨水|鸟瞰|空中|广场/.test(name))return '风景';
  return '建筑'
 }
 const normalized=n=>n.replace(/南方科技大学/g,'').replace(/\s/g,'');
 function add(o){
  let n=normalized(o.name);if(!n||poi.has(n))return;
  o.key=n;poi.add(n);o.type=o.spot?.kind==='校巴'?'校巴':category(o.name);o.rank=order.findIndex(v=>n.includes(v));
  if(o.rank===-1)o.rank=100;if(o.spot)o.rank-=1;if(o.spot?.classId)o.rank=135;if(o.type==='校巴')o.rank=156;
  o.x=o.pos[0];o.z=o.pos[2];o.search=(o.name+' '+o.name.replace(/\s/g,'')+' '+(o.spot?.aliases||[]).join(' ')+' '+(o.spot?.kind||'')+' '+(o.spot?.desc||'')+' '+(o.spot?.district||'')).toLowerCase();
  entries.push(o)
 }
 for(let o of D.spawns)add({name:o.name,spot:o,pos:o.pos,kind:o.fly?'航拍':o.kind||'漫游点',focus:o.pos});
 for(let d of D.g.buildings){
  if(!d.name||d.zone!=='campus'||/连廊|变配电/.test(d.name))continue;
  let [x,z]=d.c;let anchor;
  for(let q of entries)if(q.spot&&q.type!=='校巴'&&!q.spot.fly&&!q.spot.classId&&q.key.startsWith(normalized(d.name))){anchor=q;break}
  if(anchor){anchor.center=[x,z];anchor.building=d;if(d.aliases?.length)anchor.search+=' '+[d.aliases].flat().join(' ').toLowerCase();continue}
  let sample=closestRoad(x,z,false,true),ang=Math.atan2(x-sample.x,sample.z-z),pos=[sample.x,H(sample.x,sample.z)+1.65,sample.z];
  add({name:d.name,pos,center:[x,z],bearing:ang,building:d,kind:'楼外'})
 }
 for(let o of D.g.poi){
  if(!o.name||!inside(...o.p,D.g.bounds)||!['gate','landmark','tree','peak','restaurant','cafe','shop','post_office','kindergarten'].includes(o.t))continue;
  let [x,z]=o.p,k=closestRoad(x,z,false,true);
  if(k.d>18&&!insideBuilding(x,z)){k.x=x;k.z=z}
  add({name:o.name,pos:[k.x,H(k.x,k.z)+1.65,k.z],center:[x,z],bearing:Math.atan2(x-k.x,k.z-z),kind:category(o.name)})
 }
 entries.sort((a,b)=>a.rank-b.rank);
 return entries
}
export function pathfinder(visitor,tell){
 if(__DEV__)D.indoor=()=>D.indoorSearch??=interiors(D.nav??=footpaths());
 let graph=null,route=null,cur=null,closest=null,remaining=0,hint='',leg=null,planner=null,lastReroute=-1e9;
 function cancel(){route=null;cur=closest=leg=null;hint='';remaining=0}
 function to(entry,silent=false){
  graph??=(D.nav??=footpaths());
  planner??=journey(graph,visitor);
  const q=planner.to(entry);
  if(q?.arrived){if(!silent)tell('已到达附近');return false}
  if(!q||q.missing){if(!silent)tell('步道在此处中断，可用地图直达');return false}
  route=q;leg=null;cur=closest=null;hint='';remaining=q.total;
  if(!silent){
   const clue=q.links.length?' · 乘电梯至 '+q.links[0].lift.levelsDesc[q.links[0].to]:q.partial?' · 先到附近步道':' · 沿绿色路线行走';
   tell('前往'+entry.name+clue)
  }
  return true
 }
 function update(){
  if(!route)return;
  let p=visitor.feet,e=route.entry;
  let b=locate(p,route);
  const revise=b.d>(route.nodes[b.i].detail?4.8:20);
  if(revise&&!visitor.bus&&!visitor.lift&&!visitor.fly&&performance.now()-lastReroute>2000){
   lastReroute=performance.now();
   if(to(e,true))b=locate(p,route)
  }
  closest=b;
  const nav=nextDirection(visitor,route,b,graph);
  remaining=nav.remaining;cur=nav.point;hint=nav.hint;leg=nav.leg;
  let last=route.nodes.at(-1),[x,z,y]=last.p;
  if(Math.abs(p.y-y)<(e.name.includes('出发台')?.09:1.02)&&Math.hypot(p.x-x,p.z-z)<(e.name.includes('出发台')?.43:last.detail?1.61:3.01)&&!leg){
   tell((route.partial?'已到附近步道 · ':'已到达 ')+e.name);cancel()
  }
 }
 return {to,update,cancel,get route(){return route},get next(){return cur},get closest(){return closest},get remaining(){return remaining},
  get instruction(){return hint},get elevator(){return leg},get planner(){return planner}}
}
