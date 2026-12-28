import Delaunator from 'delaunator';
import {decorateRiver} from './shallows.js';
import {walkPlan,makeWalk} from './esplanade.js';
import {bankPlanting} from './bankside.js';
import {T,D,TAU,inside,clamp,rng,lerp,smooth,signal as U} from '../src/base.js';

const sq=x=>x*x;
const hypot=Math.hypot,sin=Math.sin,cos=Math.cos;
// Station 210, Apr 2022. Ray / water-plane intersections put the wet
// endpoints at (-94.2,479.7) and (-88.8,476.3). Footprint includes the toe.
const grassIsland={x:-90.943,z:478.221,a:-.436,rx:3.931,rz:1.766};
const channelKeys=['916169200','916377056'];
// Full deck widths, including both sidewalks and the new butterfly bridge's
// combined carriageways. Soft slopes reach the wing walls, grass stops outside.
const reserved=[
 [8.80,[-54.063,481.929],[-72.865,442.989]],
 [8.75,[110.664,306.977],[77.604,280.696]],
 [6.15,[464.45,-14.353],[433.919,-43.181]],
 [10.95,[771,-3.45],[771.1,-70.05]],
 [3.80,[-320.12,371.20],[-291.71,316.43]],
 [6.40,[-299.75,418.21],[-217.64,389.42]],
 [2.73,[-478.05,381.47],[-485.7,379.7],[-488.66,377.74]],
 [2.73,[-516.22,351.27],[-518.3,348.40],[-527.6,340.86]]
];
const otherWidths={'533171045':5.9,'533171046':5.9,'1213988788':1.9,'med-link':3.27};
const weir=(x,z)=>Math.abs(.330892*(x+283.707)+.943669*(z-412.588));
function pairs(p){
 const q=[];
 for(let j=0;j+1<p.length;j++){
   const a=p[j],b=p[j+1],x=a[0],z=a[1],dx=b[0]-x,dz=b[1]-z,l=hypot(dx,dz);
   if(l>.003)q.push({x,z,dx,dz,l,inv:1/(l*l),nx:dz/l,nz:-dx/l})
 }
 return q
}
function nearest(x,z,chain,out){
 let md=1e12,u=0,v=0;
 for(let i=0;i<chain.length;i++){
   let a=chain[i],t=clamp(((x-a.x)*a.dx+(z-a.z)*a.dz)*a.inv,0,1);
   let X=a.x+t*a.dx,Z=a.z+t*a.dz,d=sq(x-X)+sq(z-Z);
   if(d<md){md=d;u=X;v=Z}
 }
 out.d=Math.sqrt(md);out.x=u;out.z=v;return out
}
function trace(r,a,b){
 function index(q){
   let k=0,d=1e8;
   for(let i=0;i<r.length;i++){
     const f=sq(r[i][0]-q[0])+sq(r[i][1]-q[1]);
     if(f<d){d=f;k=i}
   }return k
 }
 let j=index(a),l=index(b);
 return l>=j?r.slice(j,l+1):[...r.slice(j),...r.slice(0,l+1)]
}
function faceMaterial(level){
 let mat=new T.MeshStandardMaterial({name:'大沙河 · 草坡和砾石',map:D.tex.meadow,normalMap:D.tex.meadowN,
   normalScale:new T.Vector2(.54,.54),roughness:.94,metalness:0,vertexColors:true});
 mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{riverStones:{value:D.tex.pebble},shoreWet:U.wet,level:{value:level}});
   s.vertexShader='varying vec3 pWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npWorld=position;');
   s.fragmentShader='uniform sampler2D riverStones;uniform float shoreWet,level;varying vec3 pWorld;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec3 a=texture2D(map,vMapUv).rgb;
     vec3 b=texture2D(map,mat2(.81,.58,-.58,.81)*vMapUv*.37).rgb;
     vec3 c=texture2D(riverStones,vMapUv*1.78).rgb;
     float h=pWorld.y-level;
     float riverMud=1.-smoothstep(.017,.345,h+.108*sin(pWorld.x*2.942+pWorld.z*2.163)+.137*b.g);
     float soak=1.-.39*(1.-smoothstep(.0,.141,h))-.167*shoreWet;
     vec3 meadow=diffuseColor.rgb*mix(a,b,.336)*.866;
     diffuseColor.rgb=soak*mix(meadow,c*vec3(1.07,1.,.82),riverMud);
   `)
 };
 return mat
}
// land.py adds thousands of points along straight edges to match retaining wall
// heights. Keep the original plan bends, then sample the latest H along them.
function simplify(line,tol=.005){
 if(line.length<3)return line;
 let a=line[0],b=line.at(-1),x=b[0]-a[0],z=b[1]-a[1];
 let norm=1/(x*x+z*z||1),d=tol*tol,split=0;
 for(let i=1;i<line.length-1;i++){
   let u=line[i][0]-a[0],v=line[i][1]-a[1],t=clamp((u*x+v*z)*norm,0,1);
   let e=sq(u-t*x)+sq(v-t*z);
   if(e>d){d=e;split=i}
 }
 if(!split)return [a,b];
 return [...simplify(line.slice(0,split+1),tol).slice(0,-1),...simplify(line.slice(split),tol)]
}
// The mapped river has a shared transverse edge at Bridge 2. Treat both water
// polygons as one channel to avoid a new slope across the river beneath it.
function contours(){
 const [a,b]=channelKeys.map(k=>D.g.water.find(w=>w.k===k).rings[0]);
 let south=[...trace(a,[-489,367],[105,287]),...trace(b,[105,287],[910,-11]).slice(1)];
 let north=[...trace(b,[935,-54],[89,282]),...trace(a,[89,282],[-491,340]).slice(1)];
 const west=D.g.water.find(w=>w.k==='916377055'&&w.rings[0].length<14);
 if(west){
    let u=west.rings[0];south=[...trace(u,[-533.476,325.339],[-489,367]).slice(0,-1),...south];
    north=[...north,...trace(u,[-491,340],[-534.611,299.904]).slice(1)];
    const outer=D.g.water.find(w=>w.k==='916377055'&&w.rings[0].length>=14);
    if(outer){
      let v=outer.rings[0];
      south=[...trace(v,[-578,296],south[0]).slice(0,-1),...south];
      north=[...north,...trace(v,north.at(-1),[-559,282]).slice(1)]
    }
 }
 south=simplify(south);north=simplify(north);
 return {area:[...south,...north],south:pairs(south),north:pairs(north)}
}
function borders(H,y,walk){
 const {area,south,north}=contours(),rand=rng(710046);
 const edge=[...south,...north],a={},b={};
 const roads=[...reserved,...D.g.roads.filter(r=>otherWidths[r.k]).map(r=>[otherWidths[r.k],...r.pts])]
   .flatMap(([w,...line])=>pairs(line).map(q=>({...q,w})));
 function gap(x,z){
   let g=hypot(x+217.95,z-397.64)-3.30;
   for(let q of roads){
     const t=clamp(((x-q.x)*q.dx+(z-q.z)*q.dz)*q.inv,0,1);
     const dx=x-q.x-q.dx*t,dz=z-q.z-q.dz*t;
     if(Math.abs(dx)>42||Math.abs(dz)>42)continue;
     g=Math.min(g,hypot(dx,dz)-q.w)
   }
   return g
 }
 // Keep the exposed banks about 1:2. At narrows each bank takes at most 30%
 // of the local width. The toe continues below water, down to the river bed.
 function profile(x,z){
   let dS=nearest(x,z,south,a),dN=nearest(x,z,north,b);
   let q=dS.d<dN.d?dS:dN,d=q.d;
   let X=q.x,Z=q.z;
   let crest=H(X,Z)+.014;
   let h=Math.max(.13,crest-y),w=Math.min((dS.d+dN.d)*.295,h*1.91+.48+.31*sin(x*.18+z*.065)+.265*cos(z*.305-x*.048));
   // At No. 1 bridge the alluvial edge sits off-centre. The north shore is
   // narrower near the grass island. Keep the same footing on the bank tops.
   if(X>-152&&X<-71&&Z>444&&Z<525){
    const blend=smooth(-152,-125,X)*(1.-smooth(-82,-71,X));
    const target=dS.d<dN.d?7.734+.47*cos(X*.18):6.967+.45*sin(X*.191);
    const observed=Math.min((dS.d+dN.d)*.315,target);
    w=lerp(w,observed,blend)
   }
   let turn=(x<-220&&x>-301&&z>379&&z<432)?weir(x,z):100;
   const under=smooth(-.15,4.6,gap(X,Z));
   let clearance=smooth(6.42,11.22,turn)*(.46+.54*under)*smooth(-554,-540,x)*(1-smooth(886,904,x));
   let width=Math.max(.03,w*clearance),f=d/width;
   let height;
   if(f<1){
     let g=f-.051*Math.sin(f*TAU);
     let noise=(.036*sin(x*1.5+z*.93)+.043*cos(z*.57-x*1.09)+.045*cos(x*.31-z*.27))*Math.sin(f*Math.PI);
     height=lerp(crest,y,g)+noise;
   }else{
     let toe=Math.min(3.75,Math.max(.41,(dS.d+dN.d)*.181));
     height=y-Math.min(2.018,(d-width)*2.045/toe);
   }
   if(turn<6.42||x>907||x<-555)height=y-2.018;
   if(x>-63&&x<23&&z>379&&z<452)height=walk.grade(x,z,height,crest,d,dS.d);
   return {x,z,y:height,u:f,top:crest,d,turn}
 }
 const grid=new Set(),points=[];
 // A sparse ribbon follows each bank. Delaunay handles inside corners without
 // intersecting strips, then triangles on the dry side and below the bed are cut.
 function add(x,z,hard){
   const k=Math.round(x*3.1)*20000+Math.round(z*3.1);
   if(grid.has(k))return;
   if(!hard&&!inside(x,z,area))return;
   grid.add(k);points.push(profile(x,z))
 }
 walk.sample(add);
 for(let q of edge){
   let count=Math.max(1,Math.ceil(q.l/1.63));
   for(let j=0;j<=count;j++){
     let x=q.x+j*q.dx/count,z=q.z+j*q.dz/count;
     add(x,z,true);
     for(let d of [.46,1.96,3.75,5.53,7.01,8.42,9.94,11.62,13.3]){
       let dist=d+(rand()-.5)*(d<1?.12:.37),along=(rand()-.5)*.38;
       add(x+dist*q.nx-along*q.nz,z+dist*q.nz+along*q.nx,false)
     }
   }
 }
 // Additional samples along bends and waterline improve stones and silhouettes.
 for(let q of edge){
   for(let i=0;i<27;i++){
     let a=rand()*TAU,r=.77+rand()*10.64;
     add(q.x+r*cos(a),q.z+r*sin(a),false)
   }
 }
 let p=[],uv=[],rgb=[],ind=[],seeds=[];
 function clear(x,z,buffer){
   const q=walk.nearest(x,z);
   return gap(x,z)>buffer&&(!q||q.v< -1.54||q.v>2.92)
 }
 const raw=Delaunator.from(points,a=>a.x,a=>a.z).triangles;
 for(let q of points){
   let {x,z,u}=q;
   p.push(x,q.y,z);uv.push(x/3.37,-z/3.37);
   let shade=.83+.144*sin(.104*x-.128*z)+.086*cos(.384*x+.179*z)+.087*(rand()-.5);
   let dry=.5+.263*sin(.67*x+.061*z)+.195*cos(.208*x+.272*z);
   const wet=1.-smooth(.11,.94,q.y-y);
   rgb.push(shade*(.414+.264*dry-.057*wet),shade*(1.13-.218*dry+.106*wet),shade*(.35+.075*dry))
 }
 for(let i=0;i<raw.length;i+=3){
   let ia=raw[i],ib=raw[i+1],ic=raw[i+2];
   let a=points[ia],b=points[ib],c=points[ic];
   if(Math.max(a.y,b.y,c.y)<y-1.975||Math.min(a.turn,b.turn,c.turn)<6.415)continue;
   if(Math.min(a.x,b.x,c.x)<-555||Math.max(a.x,b.x,c.x)>907)continue;
   let x=(a.x+b.x+c.x)/3,z=(a.z+b.z+c.z)/3;
   let s=(b.x-a.x)*(c.z-a.z)-(c.x-a.x)*(b.z-a.z);
   if(Math.abs(s)<.00004||!inside(x,z,area))continue;
   let maxD=Math.max(sq(a.x-b.x)+sq(a.z-b.z),sq(b.x-c.x)+sq(b.z-c.z),sq(a.x-c.x)+sq(a.z-c.z));
   if(maxD>42)continue;
   if(s>0)ind.push(ia,ic,ib);else ind.push(ia,ib,ic);
   let lo=Math.min(a.y,b.y,c.y),hi=Math.max(a.y,b.y,c.y);
   if(hi<y-.16||lo>y+3.94||Math.abs(s)<.115||maxD>11)continue;
   let centerY=(a.y+b.y+c.y)/3;
   // Candidate details are sampled barycentrically on the collision triangles.
   if(hi>y-.08&&lo<y+.54&&rand()<.84){
     let r=rand(),t=rand()*(1-r),u=1-r-t;
     let X=a.x*r+b.x*t+c.x*u,Y=a.y*r+b.y*t+c.y*u,Z=a.z*r+b.z*t+c.z*u;
     if(Y>y-.164&&Y<y+.49&&clear(X,Z,1.52))seeds.push([X,Y,Z,0]);
   }
   if(centerY>y+.12&&centerY<y+3.49&&rand()<.223&&clear(x,z,.726))
     seeds.push([x,centerY,z,1])
 }
 return {p,uv,rgb,ind,profile,seeds,gap,area}
}
function island(g,level){
 const {x,z,a,rx,rz}=grassIsland;
 const n=53,start=g.p.length/3,r=rng(13056);
 const local=(u,v)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)];
 for(let i=0;i<=10;i++){
   for(let j=0;j<n;j++){
     let angle=TAU*j/n,v=i/7.3;
     let radius=v*(1+.037*cos(angle*5)+.049*sin(angle*3)+.033*(r()-.5));
     let [px,pz]=local(rx*(radius+.029)*cos(angle),rz*(radius+.029)*sin(angle));
     let py=level+.308-.031*Math.cos(3*angle)-.151*radius-.293*Math.pow(radius,4.7);
     if(i>=8)py=level-.45-(i-8)*.79;
     const landing=hypot(px+91.547,pz-477.305);
     py=lerp(level-.088,py,smooth(.224,.516,landing));
     let id=g.p.length/3,next=start+i*n+(j+1)%n;
     g.p.push(px,py,pz);g.uv.push(px/2.61,-pz/2.61);g.rgb.push(.64,1.87,.47);
     if(py>level-.085&&r()>.28&&landing>.438)g.seeds.push([px,py,pz,2]);
     if(i)g.ind.push(id-n,next-n,id,id,next-n,next);
     else if(j>0&&j<n-1)g.ind.push(start,id+1,id)
   }
 }
}
export function buildRiver({H,THREE:T,climate}){
 const started=performance.now();
 const group=new T.Group(),level=D.g.water.find(q=>q.k===channelKeys[0]).y;
 group.name='大沙河 · 护岸与浅滩';
 const walk=walkPlan(H,level);
 const g=borders(H,level,walk);island(g,level);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(g.p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(g.uv,2));
 geo.setAttribute('color',new T.Float32BufferAttribute(g.rgb,3));geo.setIndex(g.ind);geo.computeVertexNormals();
 const slope=new T.Mesh(geo,faceMaterial(level));
 slope.name='大沙河 · 可步行草坡';slope.receiveShadow=true;group.add(slope);
 const park=makeWalk(walk,level);group.add(park.place);
 const belt=bankPlanting(g,walk,level);group.add(belt.group);
 const colliders=[{mesh:slope,group:'shoreGrass'},...park.colliders];
 const tufts=decorateRiver(group,g,level,climate);
 return {group,colliders,spawns:park.spawns,profile:g.profile,walk,level,extraTrees:belt.list,fixtures:belt.fixtures,
    stats:{samples:g.p.length/3,tris:g.ind.length/3,seeds:g.seeds.length,plants:tufts.counts,trees:belt.mature,shrubs:belt.list.length-belt.mature,ms:performance.now()-started},
    update(dt,t,camera,night){park.update(dt,t,camera);tufts.update(dt,t,camera);belt.update(dt,t,camera,night)},
    dispose(){belt.dispose();tufts.dispose();park.dispose();geo.dispose();slope.material.dispose()}}
}

