import {frame} from '../gym/frame.js';
import {PI,TAU,seedRand} from '../center/kit.js';
import {base} from './plans.js';
const metal=0x839496,graphite=0x27302f,orange=0xde762d;
// A stationary bicycle has a tubular diamond frame, rack, cranks, a wire
// basket, reflectors and rolled tyres. The outermost bay stays driveable.
function still(q,b,index){
 const {k}=q;
 const c=[0x3d6b7b,0x373b3c,0xc1bdb1,0x3b4140,0x427664,0xb78952,0xc54d30,0x387787][index%8];
 const r=.327;
 for(const t of [-1,1]){
  const z=t*.506;
  k.primitive('coil',q.p(0,z),b+r,.476,.66,.66,0x202424,'rubber',q.a);
  k.primitive('coil',q.p(0,z),b+r,.237,.606,.606,0x869393,'alum',q.a);
  q.beam(-.072,b+r,z,.072,b+r,z,.024,graphite);
  for(let i=0;i<6;i++){
   const a=PI/6*i,dy=.289*Math.cos(a),dz=.289*Math.sin(a);
   q.beam(0,b+r+dy,z+dz,0,b+r-dy,z-dz,.0048,metal);
  }
  q.beam(0,b+r,z,0,b+.773,t*.354,.022,c);
  q.beam(0,b+.359,.031,0,b+.773,t*.354,.024,c);
 }
 q.beam(0,b+.731,-.321,0,b+.637,.271,.024,c);
 q.beam(0,b+.357,.029,0,b+.315,.514,.018,c);
 q.beam(0,b+.356,.035,0,b+.834,.249,.022,c);
 q.beam(0,b+.751,-.346,0,b+.977,-.283,.019,metal);
 q.beam(-.282,b+.971,-.297,.282,b+.971,-.297,.014,graphite);
 q.ctr(0,b+.846,.261,.156,.053,.243,0x383938,'rubber');
 q.beam(-.08,b+.347,.029,.097,b+.347,.029,.078,0x5b605d);
 for(let s of [-1,1]){
  q.beam(.11*s,b+.343,.028,.11*s,b+.331+.125*s,.036,.013,metal);
  q.ctr(.144*s,b+.342+.125*s,.031,.09,.041,.072,graphite,'rubber');
  q.ctr(.249*s,b+.971,-.297,.119,.036,.034,0x233235,'rubber');
 }
 if(index%3===0){
  q.ctr(0,b+.731,-.561,.36,.022,.249,metal,'alum');
  for(const side of [-1,1]){
   q.ctr(0,b+.911,-.563+.132*side,.378,.021,.018,metal,'alum');
   q.ctr(.183*side,b+.911,-.563,.017,.02,.253,metal,'alum');
   for(let j=0;j<6;j++)q.ctr((j-2.5)*.065,b+.818,-.563+.126*side,.009,.172,.008,graphite,'alum');
  }
 }else q.ctr(0,b+.683,.532,.16,.026,.254,metal,'alum');
 k.shadow(q.p(0,.014),b,.856,1.974,q.a);
}
export function parking(f,x,z,a,id,n=7,b=base,stands=false){
 const {k}=f,q=frame(k,f.p(x,z),f.a+a);
 const rand=seedRand(7732+id);
 k.zone='cycles';
 const x0=-n*.353,dx=.728;
 for(let i=0;i<n;i++){
  const t=x0+i*dx;
  if(stands){
   q.ctr(t,b+.277,-.866,.313,.55,.307,orange,'alum',0,false,true);
   q.ctr(t,b+.507,-.865,.327,.131,.328,0xe88434,'alum');
   q.ctr(t,b+.514,-.862,.122,.028,.217,0xfbe2c5,'read');
   q.ctr(t,b+.317,-.696,.11,.077,.016,0xd6ab6e,'alum');
  }
  if(i===n-1){
   const [cx,cz]=q.p(t+.94,.32);
   k.bikeBays.push({x:cx,z:cz,y:k.ground+b,a:q.a+PI,t:0});
   const point=v=>[...q.p(t+.94,v),b];
   k.visits.push(['单车位 '+id,point(.307),[point(2.223)],b]);
  }
  if(i%5===3)continue;
  const bike=frame(k,q.p(t,rand()*.166),q.a+(rand()-.5)*.193);
  still(bike,b,i+id);
  k.solidBox(q.p(t,.083),b+.435,.383,.869,1.631,q.a);
 }
 q.ctr(x0+n*dx*.5-.317,b+.011,.137,n*dx+.17,.021,2.17,0xa2a396,'solid');
 for(let i=0;i<=n;i++)q.ctr(x0+dx*(i-.5),b+.026,.134,.048,.009,2.129,0xe4d9bb,'read');
}

export {still as staticCycle};
