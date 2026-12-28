// 202106 nodes 12, 13, 14, 15. Planters hang outside the balusters.
// The ledges are masonry seats, not a second lane.
import {D,PI,addBox,addSeat,lightDot,spawn,rng,col} from '../../src/base.js';
import {Soup} from '../../src/geom.js';
import {garden,paving,stone} from './span.js';
import {underside} from './under.js';

function lantern(m,u,v){
 const {b,p,a}=m;
 b.disk('ink',...p(u,v,.474),.096,.288,a,0xced4d8,8);
 b.disk('ink',...p(u,v,1.955),.059,3.05,a,0xffffff,10,true,.762);
 b.disk('ink',...p(u,v,3.505),.063,.074,a,0xffffff,10);
 b.beam('ink',p(u,v,3.382),p(u,v-.61,3.382),.041,.047);
 b.beam('ink',p(u,v,2.988),p(u,v-.355,3.382),.029,.03);
 v-=.57;
 b.disk('ink',...p(u,v,3.442),.086,.135,a,0xffffff,12,true,1.24);
 b.disk('lamp',...p(u,v,3.615),.126,.28,a,0xffffff,14,false,1.926);
 b.disk('slate',...p(u,v,3.78),.27,.042,a,0xffffff,14);
 b.disk('white',...p(u,v,3.839),.255,.076,a,0xa6adb2,14,false,.253);
 b.disk('slate',...p(u,v,3.892),.055,.047,a,0xffffff,10,false);
 lightDot(...p(u,v,3.542),35.6,9.3,0xffedc4);
 addBox(...p(u,v+.57,1.8),.132,3,.134,a,{group:'lamp'});
}

export function xiuyuan(road){
 const {a,b,L}=road,S=-.285,E=L+8.634,R=2.875,walk=1.914,N=24;
 // A shallow camber is visible in both approach views. The rendered skin also
 // serves as a walkable surface so that the base grade and railing stay aligned.
 const bulge=u=>.468*Math.max(0,1-((u-23.8)/24.1)**2);
 const p=(u,v,h=0)=>road.p(u,v,h+bulge(u));
 const m={...road,p};
 const pot=stone('修远方砖',.099,.099);
 const deck=paving(m,S,E,-R,R,.014,0xc5b7a5,pot,1.18);
 D.colliders.push({mesh:deck,group:'bridge'});
 const throat=new Soup();
 for(const [start,stop,endWidth] of [[E,E+2.411,1.17],[S,S-3.448,1.13]]){
  let dx=stop-start;
  const pin=start>0?-.244:-.39;
  throat.quad(p(start,R,.014),p(stop,endWidth+pin,.017),p(stop,-endWidth+pin,.017),p(start,-R,.014),0xc0b19e,dx,R*2,start,-R);
 }
 b.group.add(throat.toMesh(pot,false));
 const ledges=new Soup(),rng1=rng(105),gardens=[];
 for(let sign of [-1,1]){
  const V=v=>v*sign;
  for(let j=0;j<N;j++){
   const i=S+(E-S)*j/N,q=S+(E-S)*(j+1)/N;
   const mid=(i+q)*.5,v=V(R);
   // Exterior cantilever, raised walk edge and a regularly jointed stone band.
   b.beam('white',p(i,V(2.63),-.393),p(q,V(2.63),-.393),.77,1.05,0xb7b3a8);
   b.beam('white',p(i,V(3.069),-.116),p(q,V(3.069),-.116),.216,.227,0xd0cbc0);
   b.beam('white',p(i,V(3.068),-.263),p(q,V(3.068),-.263),.078,.205,0x777568,false);
   b.beam('white',p(i,V(2.406),.14),p(q,V(2.406),.14),.312,.959,0x968775);
   b.beam('white',p(i,V(walk-.065),.019),p(q,V(walk-.065),.019),.036,.117,0xe0d1b9,false);
   b.beam('white',p(i,V(walk-.21),.017),p(q,V(walk-.21),.017),.031,.164,sign<0?0x786b5e:0xbdac92,false);
   const color=col(0xd8cbb7).multiplyScalar(.962+rng1()*.079);
   const curb=(u,v,h)=>p(u,V(v),h);
   const u0=i+.007,u1=q-.007;
   ledges.quad(curb(u0,walk,.314),curb(u1,walk,.314),curb(u1,R+.02,.314),curb(u0,R+.02,.314),color,q-i,R+.02-walk,i,0);
   ledges.quad(curb(u0,walk,.016),curb(u1,walk,.016),curb(u1,walk,.314),curb(u0,walk,.314),
     0xb8a993,q-i,.298,i,0);
   addBox(...p(mid,V((walk+R)*.5),.155),q-i+.008,.309,R-walk,a,{group:'seat'});
   // Fine square-section pickets and a satin cap rail on the outer edge.
   let n=18;
   for(let f=0;f<n;f++){
    const u=i+f/n*(q-i);
    b.box('tint',...p(u,v,.801),f===0?.046:.025,1.019,.051,a,0x8c9ca6,false,false);
   }
   b.beam('tint',p(i,v,1.312),p(q,v,1.312),.085,.09,0xb5c1ca);
   b.beam('tint',p(i,v,.337),p(q,v,.337),.048,.063,0x788991,false);
   addBox(...p(mid,v,.664),q-i+.011,1.36,.124,a,{group:'rail'});
   b.beam('white',p(i,V(3.069),.202),p(q,V(3.069),.202),.419,.472,0xa09d93);
   b.beam('tint',p(i,V(3.073),.421),p(q,V(3.073),.421),.039,.51,0x746955,false);
   b.box('darkMetal',...p(i,V(3.318),.202),.05,.444,.042,a,0xffffff,false,false);
  }
  b.box('orange',...p(S,V(R),.806),.083,1.067,.085,a);
  b.box('tint',...p(E,V(R),.806),.063,1.061,.076,a,0x9aa8b4);
  gardens.push({i:S+.038,j:E-.078,v:V(3.094),h:.739,d:.371,w:.491,flower:0xd83686,rate:sign<0?.43:.276});
  for(let u of [10.7,23.42,30.5,40.5]){
   let v=V(2.287);
   addSeat(...p(u,v,.344),(sign>0?-a:PI-a),'坐在修远桥边');
  }
 }
 b.group.add(ledges.toMesh(pot,false));
 garden(m,gardens,221,118);
 for(let u of [2.56,18.93,35.65,51.21])lantern(m,u,2.573);
 // Both portals have a pair of short, dark, reflective bollards in nodes 12
 // and 14. Leave a 1.43 m opening between them and narrow paths at each side.
 for(let u of [S+.274,E-.365])for(let v of [-.803,.803]){
   b.disk('ink',...p(u,v,.072),.113,.12,a,0xffffff,10);
   b.disk('slate',...p(u,v,.347),.081,.512,a,0xe4e0dc,10);
   b.disk('white',...p(u,v,.53),.083,.051,a,0xe6dfce,10,false);
   b.disk('darkMetal',...p(u,v,.611),.084,.046,a,0xffffff,10,true,.717);
   D.colliders.push({center:p(u,v,.315),cylinder:[.633,.087],group:'post'});
 }

 underside(m);
 for(let u of [.51,40.2]){
  b.box('white',...p(u,0,-2.461),1.32,3.862,6.126,a,0x9c9a8d);
  addBox(...p(u,0,-2.461),1.3,3.85,6.126,a,{group:'pier'});
 }
 spawn('修远桥',...p(25.3,.22,1.675),...p(44.2,.2,1.2),'风景',
   {desc:'沿创知路过大沙河。坐在桥边石台上，能看见花槽和会堂旁的跌水堰。'});
}
