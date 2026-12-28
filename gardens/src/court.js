import {D,inside} from '../../src/base.js';
import {blossom} from './foliage.js';
import * as T from 'three';
import {PI,TAU,clamp} from '../../center/kit.js';
import {G,child,group,ivory,ash,steel,iron,ink,jade,banner,tree,lamp,pave,stripe,deck,pane,awning,windowWall,route,spot} from './model.js';
import {bench,bins,bed,hedge,fireplug,bulletin,ceilingGrid} from './street.js';
import {monument} from './monument.js';
import {chair,plant} from '../../center/furniture.js';
const courtFloor=1.254,service=1.281,patio=1.304;
const concrete=0xc9c1b5,pine=0x6f4a35;
const toe=-44.36;
const rise=z=>.046+clamp((toe-z)/20.62,0,1)*(courtFloor-.046);
const turf=z=>.051+clamp((-z-60.992)/2.766,0,1)*(courtFloor-.051);
const paint=0xf3c064;
const lawn=0xa3ce6f;
// Geometry of the one-way asphalt loop, with continuous diagonal collision
// facets from the low entry to the raised rear deck and the mail room.
function road(L){
 const {k}=L;
 const radius=5.647;
 const west=-32.123+radius,east=3.389-radius,north=-77.467+radius,south=-38.867-radius;
 const edges=[[-39.51,-82.96],[8.51,-82.96],[8.51,-36.619],[-39.51,-36.619]];
 const corners=[[west,north],[east,north],[east,south],[west,south]];
 const samples=[],transitions=[];
 let toeStart=toe;
 for(let j=0;j<4;j++){
  let [x,z]=corners[j],[X,Z]=corners[(j+1)%4];
  for(let i=0;i<=12;i++){
   let a=PI+(j+i/12)*PI/2;
   samples.push([x,z,Math.cos(a),Math.sin(a),edges[j]]);
  }
  const dx=[0,1,0,-1][j],dz=[-1,0,1,0][j];
  let list=j%2?[north,-69,-66.2,-64.98,-63.758,-62.25,-60.992,-59,-56,-53,-50,-47,south]:[west,-21,-15,-9,east];
  if(j>1)list.reverse();
  for(let i=1;i<list.length-1;i++){
   const u=j%2?x:list[i],v=j%2?list[i]:z;
   samples.push([u,v,dx,dz,[j%2?edges[j][0]:u,j%2?v:edges[j][1]]]);
  }
 }
 const line=(offset,ground=rise,up=0)=>samples.map(([x,z,dx,dz,outer])=>{
  const [u,v]=offset===null?outer:[x+(radius+offset)*dx,z+(radius+offset)*dz];
  return [u,ground(v)+up,v];
 });
 function quads(outer,inner,c,m,size,hit=true){
  for(let i=0;i<outer.length;i++){
   const j=(i+1)%outer.length;
   for(let a of [[outer[i],inner[i],outer[j]],[outer[j],inner[i],inner[j]]]){
    if(Math.abs((a[1][0]-a[0][0])*(a[2][2]-a[0][2])-(a[2][0]-a[0][0])*(a[1][2]-a[0][2]))<1e-5)continue;
    const pts=a.map(v=>L.pt(...v));
    k.face(pts,c,m,a.map(([x,y,z])=>[x/size,z/size]));
    if(hit)k.hit.collision(pts,[0,1,2]);
    // At the foot of the grade a few long corner triangles span the break
    // in slope. Use the actual triangle plane across the transition.
    if(!k.rawBake&&(m==='salmon'||m==='asphalt')&&a.some(p=>p[2]<toe)&&a.some(p=>p[2]>toe)){
     toeStart=Math.min(toeStart,a[0][2],a[1][2],a[2][2]);
     const [u,v,w]=pts.map(p=>new T.Vector3(...p));
     const plane=new T.Plane().setFromCoplanarPoints(u,v,w);
     transitions.push({ring:pts.map(([x,,z])=>[x,z]),plane});
    }
   }
  }
 }
 // The path follows the same grade as the asphalt. Let the grass island
 // fall through to the terrain sampler, except where the tea deck covers it.
 const curb=line(-2.171);
 if(!k.rawBake){
  const island=curb.map(([u,,v])=>L.p(u,v)),r=radius-2.171;
  const [cx,cz]=L.p(0,0),c=Math.cos(L.a),s=Math.sin(L.a);
  (D.pavingHeights||=[]).push({
   ring:L.q(edges),
   height(x,z){
    // The rain map samples up to 90k points. The straight edges need
    // only a local rectangle test. Trace the actual curb at its corners.
    const u=c*(x-cx)-s*(z-cz),v=s*(x-cx)+c*(z-cz);
    const du=Math.max(0,west-u,u-east),dv=Math.max(0,north-v,v-south);
    if(du<r&&dv<r&&(!du||!dv||inside(x,z,island)))return NaN;
    if(v>=toeStart)for(const {ring,plane} of transitions)if(inside(x,z,ring)){
     const n=plane.normal;
     return G-(n.x*x+n.z*z+plane.constant)/n.y;
    }
    return G+rise(v);
   }
  });
 }
 quads(line(null),line(2.171),0xc29688,'salmon',1.991);
 quads(line(2.171),curb,0xa19f9b,'asphalt',4.276);
 for(const dir of [-1,1])quads(line(dir*1.988+.061,rise,.009),line(dir*1.988-.061,rise,.009),paint,'solid',1,false);
 quads(curb,line(-radius,turf),lawn,'plotGrass',3.48);
 const zs=[north,-69,-66.2,-64.98,-63.758,-62.25,-60.992,-59,-56,-53,-50,-47,south];
 for(let i=0;i<zs.length-1;i++){
  const z=zs[i],Z=zs[i+1],a=[[west,turf(z),z],[west,turf(Z),Z],[east,turf(Z),Z],[east,turf(z),z]];
  const pts=a.map(v=>L.pt(...v));k.face(pts,lawn,'plotGrass',a.map(([x,y,z])=>[x/3.48,z/3.48]));
  k.hit.collision(pts,[0,1,2,0,2,3]);
 }
 const arrow=[[0,-1.543],[-.588,-.375],[-.201,-.689],[-.201,1.35],[.201,1.35],[.201,-.688],[.588,-.375]];
 for(const [x,z,a]of [[3.407,-51.939,0],[-32.107,-55.351,PI],[-14.682,-77.481,PI/2],[-5.783,-38.889,-PI/2]]){
  const d=child(L,x,z,a);
  k.slab(d.q(arrow),(...p)=>rise(L.uv(p)[1])+.018,0,ivory,'solid',[],{collision:false,cast:false});
 }
 for(const x of [-34.611,5.979]){
  for(const z of [-45.171,-54.127,-63.228,-71.653]){
   const h=rise(z)+.019;
   L.ctr(x,h,z,.424,.013,.632,iron,'alum');
   for(let i=0;i<7;i++)L.ctr(x-.174+.058*i,h+.012,z,.024,.018,.621,steel,'alum');
  }
 }
}
function terraceTable(q,x,z){
 const {k}=q,p=q.p(x,z);
 const y=patio;
 k.cyl(p,y+.045,.314,.074,iron,'alum',false,false,'disc');
 k.cyl(p,y+.406,.053,.698,iron,'alum',false,false,'tube');
 k.cyl(p,y+.759,.508,.047,0x845f42,'wood',true,false,'disc');
 k.cyl(p,y+.724,.522,.034,0x413a32,'alum',false,false,'disc');
 k.solidBox(p,y+.377,.824,.754,.824,q.a);
 k.shadow(p,y,1.489,1.49,q.a);
 const n=3;
 for(let i=0;i<n;i++){
  const a=TAU*i/n+.51,t=child(q,x,z,a);
  const seat=t.p(0,.846);
  t.ctr(0,y+.441,.846,.455,.048,.439,0x6f4b33,'wood');
  for(let s of [-1,1]){
   for(let u of [-1,1]){
    const h=u===1?.899:.459;
    t.ctr(.194*s,y+h/2,.846+.193*u,.033,h,.033,0x493625,'wood');
   }
   t.ctr(.216*s,y+.666,.882,.044,.053,.412,0x4a3625,'wood');
   t.ctr(.216*s,y+.565,.689,.041,.229,.049,0x493524,'wood');
  }
  for(let j=0;j<3;j++)t.ctr(0,y+.741+j*.067,1.043,.424,.044,.033,0x533824,'wood');
  k.solidBox(seat,y+.235,.451,.47,.444,t.a);
  k.seat(seat,y,-t.a,'荔园内院 · 茶座',.469);
 }
}
function planter(q,x,z,rx,rz){
 const {k}=q,y=patio;
 const n=28;
 for(let i=0;i<n;i++){
  const a=i/n*TAU,b=(i+1)/n*TAU;
  const pt=(u,r)=>[x+(rx+r)*Math.sin(u),z+(rz+r)*Math.cos(u)];
  const [u,v]=pt(a,0),[U,V]=pt(b,0);
  q.wall(u,v,U,V,y,y+.409,.162,0x775844,'wood',false,false);
  const [sx,sz]=pt(a,.249),[tx,tz]=pt(b,.249);
  q.wall(sx,sz,tx,tz,y+.398,y+.467,.567,0x8e6041,'wood',false,false);
  if(i%2===0){
   const theta=Math.atan2(U-u,V-v)-PI*.5;
   k.seat(q.p((sx+tx)/2,(sz+tz)/2),y,-q.a-theta+PI,'荔园内院 · 花池',.471);
  }
 }
 const path=Array.from({length:n},(_,i)=>q.p(x+rx*Math.cos(TAU*i/n),z+rz*Math.sin(TAU*i/n)));
 k.slab(path,y+.403,.391,0x513a26,'stone',[],{edge:pine});
 for(let i=0;i<83;i++){
  const a=i*2.4,r=Math.sqrt(k.rand())*.927;
  const v=z+Math.cos(a)*r*rz,u=x+Math.sin(a)*r*rx;
  const h=y+.551+(1-r)*.368;
  k.primitive('rosette',q.p(u,v),h-.241,.893,.681,.738,k.blend(0xc4d891,.519),'shrub',a);
  if(i%3===0||r>.41)blossom(q,u,v,h+.074,.736+.458*k.rand(),i%3===0?0x7f9ff6:i%2?0xee7ba6:0xffbccf);
 }
}
function lounge(L){
 const {k}=L;
 const x=-27.434,X=-1.293,z=-74.746,Z=-63.837;
 if(!k.rawBake)(D.pavingHeights||=[]).push({ring:L.rect(x,z,X,Z),height:()=>G+patio});
 deck(L,x,z,X,Z,patio,0x986645,'parquet',3.102,.189);
 for(const [a,b]of [[x,-24.697],[-19.427,-9.798],[-4.466,X]]){
  L.ctr((a+b)*.5,.649,Z+.141,b-a,1.29,.484,0xbdbab1,'stone',0,false,true);
  L.ctr((a+b)*.5,1.311,Z+.141,b-a+.032,.089,.556,0xc6c0b7,'stone');
 }
 for(let u of [-22.074,-7.151])L.stairs(u,-60.734,u,Z,5.377,.071,patio,{edge:false,count:7,stone:0xbfb6aa});
 planter(L,-21.197,-66.775,2.835,1.113);
 planter(L,-7.552,-66.413,2.475,1.133);
 planter(L,-14.431,-72.734,2.87,1.011);
 for(const [u,v]of [[-25.506,-70.531],[-20.553,-71.527],[-14.311,-67.84],[-8.905,-71.437],[-3.616,-70.25]])terraceTable(L,u,v);
 for(const u of [-26.15,-2.62])lamp(L,u,-68.112,patio,3.84);
 for(const [u,v]of [[-27.41,-45.36],[-1.71,-47.358],[-29.418,-59.737],[.598,-60.018]])lamp(L,u,v,u< -28||u>0?rise(v)-.14:.07,4.079);
 monument(L,-14.592,-44.287,.059);
 L.ctr(-1.724,1.081,-50.25,.341,2.065,.168,0xb45f2e,'read',0,true,true);
 L.ctr(-1.724,.459,-50.259,.354,.827,.174,0x355d50,'read');
 for(let i=0;i<2;i++)L.sign(-1.852,-50.151,-1.596,-50.151,1.829-.306*i,.232,['荔','园'][i]);
}
export function courtyard(L){
 const {k}=L;
 group(k,'LCourt',()=>road(L));
 group(k,'LDeck',()=>lounge(L));
 spot(L,'荔园草坪',-21.783,-37.68,.057,-2.519,-65.157,6.341,'景观');
 spot(L,'荔园木平台',-19.852,-69.377,patio,-8.841,-39.447,3.109,'景观');
 route(L,'荔园草坪到木平台',[-21.945,-46.77,.067],[[-22.077,-60.664],[-22.073,-64.504],[-16.633,-64.416]],patio);
 route(L,'荔园草坪内街一圈',[3.411,-46.714,rise(-46.714)],[[3.408,-70.494],[2.986,-74.529],[-.671,-77.127],[-4.212,-77.419],[-26.645,-77.42],[-30.794,-75.341],[-32.133,-71.71],[-32.121,-44.537],[-30.017,-40.367],[-26.528,-38.822],[-2.531,-38.891],[1.889,-40.751],[3.411,-46.701]],rise(-46.7));
}

