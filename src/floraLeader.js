// Pruned campus stock, especially the visible forks at stations 373,
// 595 / 596 and 628 / 141. A curved leader grows from each of the two or
// three main crotches, with lighter secondaries and small healed pruning cuts.
import {T,V,col,TAU,PI,rng,lerp} from './base.js';
import {Soup} from './geom.js';
import {sprig,leavesGeo} from './foliage.js';

const polar=(a,r,h)=>V(r*Math.cos(a),h,r*Math.sin(a));
const line=(a,b,f)=>a.clone().lerp(b,f);

// Transport one bark seam along the branch, avoiding a radial UV jump at
// every bend. Growth channels and the root flare fade at the first fork.
export function stem(section,points,radii,tint,segments=10,sides=8,root=false){
 const curve=new T.CatmullRomCurve3(points),g=section;
 let n=V(0,0,1),origin=points[0],offset=origin.y*.58,last,upp;
 let first=g.p.length/3;
 for(let i=0;i<=segments;i++){
   const u=i/segments,p=curve.getPoint(u),axis=curve.getTangent(u),j=Math.min(points.length-2,Math.floor(u*(points.length-1)));
   const r=lerp(radii[j],radii[j+1],u*(points.length-1)-j);
   n.addScaledVector(axis,-n.dot(axis)).normalize();
   const across=V().crossVectors(axis,n);
   if(last)offset+=last.distanceTo(p)*.65;
   const base=first+i*(sides+1),shade=1.-(root?.319:.071)*Math.exp(-p.y*.88);
   for(let k=0;k<=sides;k++){
     const a=TAU*k/sides;
     const ray=n.clone().multiplyScalar(Math.cos(a)).addScaledVector(across,Math.sin(a));
     const channel=.037*Math.sin(3*a+u*4)+.061*Math.cos(5*a-u*2.733);
     const barkGray=shade*(1.+.81*channel);
     const v=p.clone().addScaledVector(ray,r*(1.+channel+(root?.153*Math.sin(4*a)*Math.exp(-3*p.y):0)));
     ray.addScaledVector(axis,.026+channel*.318).normalize();
     g.p.push(v.x,v.y,v.z);
     g.n.push(ray.x,ray.y,ray.z);
     g.uv.push(.8*k/sides,offset);
     g.c.push(tint.r*barkGray,tint.g*barkGray,tint.b*barkGray);
     if(i&&k){
       let q=base+k,t=q-sides-1;
       g.i.push(t-1,t,q,q,q-1,t-1)
     }
   }
   last=p
 }
 return curve
}

// The same trunk centreline positions the steel collars in the square
// planters. The distance to the fork is expressed in model-space metres.
function youngAxis(theta,variant){
 return [V(0,-.213,0),polar(theta+.5,.035,.397),polar(theta-.27,.092,1.41),
   polar(theta-.18,.164,2.72),polar(theta,.129,variant?3.85:4.063)]
}
export function youngForkAt(height,variant){
 const theta=rng(variant?277695:665019)()*TAU;
 const curve=new T.CatmullRomCurve3(youngAxis(theta,variant));
 let lo=0,hi=1;
 for(let i=0;i<14;i++){
   const d=(lo+hi)/2;
   if(curve.getPoint(d).y<height)lo=d;else hi=d
 }
 return curve.getPoint((lo+hi)*.5)
}

export function young(variant,taper){
 const b=new Soup(),l=new Soup(),r=rng(variant?277695:665019),f=rng(variant?61605:591710);
 const wood=col(variant?0xcfb790:0xd8c6a5),theta=r()*TAU;
 const axis=youngAxis(theta,variant);
 const trunk=new T.CatmullRomCurve3(axis);
 // A conical callus surrounds a flat, lighter heartwood disk on a pruning cut.
 // The outer ring enters the twig. No open end is left when viewed from above.
 function scar(origin,tip,radius){
   const axis=tip.clone().sub(origin).normalize(),x=V(0,1,0).cross(axis).normalize(),z=axis.clone().cross(x);
   const ring=(j,r,h)=>{
    const t=TAU*j/9,l=r*radius*(.941+.071*Math.cos(3*t));
    return tip.clone().addScaledVector(x,l*Math.cos(t)).addScaledVector(z,l*Math.sin(t)).addScaledVector(axis,h).toArray()
   };
   const rim=wood.clone().multiplyScalar(.96),heart=col(0xdaaf83),cleft=col(0x913f1b);
   const o=ring(0,0,.012);
   for(let i=0;i<9;i++){
     const l=ring(i,1.07,-.014),k=ring(i+1,1.07,-.014);
     const a=ring(i,.93,.015),t=ring(i+1,.93,.015);
     const p=ring(i,.727,.011),q=ring(i+1,.727,.011);
     b.quad(l,k,t,a,rim,.035,.008,.3,.115);
     b.quad(a,t,q,p,cleft,.036,.013,.3,.289);
     b.tri(p,q,o,heart,[.36,.21,.398,.22,.387,.263]);
   }
 }
 const fork=(a,v,d,w=.012,k=5,c=.745)=>{
   const dir=v.clone().sub(a).normalize();
   taper(b,a.clone().addScaledVector(dir,-.019),v.clone().addScaledVector(dir,.009),d,w,k,wood.clone().multiplyScalar(c),a.y*.65)
 };
 const inner=V(0,7.39,0),whorl=rng(variant?44512:18567),rib=rng(66031);
 function leafTips(curve,az,m,partial,reach){
   for(let j=0;j<m;j++){
     const t=(j+.4+r()*.48)/m,start=curve.getPoint(.191+.809*t),a=az+(j%2?1:-1)*(.518+.78*r());
     const lobe=reach*(.704+r()*.539);
     const end=start.clone().add(polar(a,lobe,.26+.49*r()+.34*t));
     const elbow=line(start,end,.54).add(polar(a+.945,.185,.033+.155*r()));
     // Side shoots have a mild S-curve from the fork through the elbow.
     // Keep the living attachment on this curve so the leaf never floats.
     const first=line(start,elbow,.457).add(polar(a-.72,.036+.049*whorl(),.052*whorl()));
     const last=line(elbow,end,.616).add(polar(a+1.3,.027+.041*whorl(),-.028+.086*whorl()));
     const basis=.016+.012*r();
     const shoot=stem(b,[start,first,elbow,last,end],[basis,basis*.841,.012,.008,.0037],
       wood.clone().multiplyScalar(.801),8,5);
     if(whorl()<.47){
       const socket=shoot.getPoint(.47+.192*whorl());
       const bend=socket.clone().add(polar(a-1.412,.153+.164*whorl(),.173+.092*whorl()));
       const newTip=bend.clone().add(polar(a-1.111,.143+.216*whorl(),.147+.155*whorl()));
       stem(b,[socket,bend,newTip],[.009,.006,.0021],wood.clone().multiplyScalar(.772),4,4);
       const tip=newTip.clone().add(polar(a-1.18,.382+.159*whorl(),.236+.411*whorl()));
       sprig(l,newTip,tip,.38+.167*whorl(),(whorl()-.5)*PI,col(0xeaddb9),inner,10,rib)
     }
     const density=partial&&j<2?1:2+Math.round(r()*1.1);
     for(let s=0;s<density;s++){
       const angle=a+s*2.39996+.53*(r()-.5);
       let origin=s===0?end:shoot.getPoint(.69+.235*r());
       const pitch=.031+.95*r()-.246*(s===1);
       const tip=origin.clone().add(polar(angle,.53+.61*r(),pitch));
       const light=.839+.167*r()+.043*(tip.y-6);
       const hue=col(0xffffff).setRGB(1.072,.997,.752).multiplyScalar(light);
       sprig(l,origin,tip,.597+.267*r(),(r()-.5)*PI,hue,inner,10,f)
     }
   }
 }
 const amount=variant?2:3;
 for(let i=0;i<amount;i++){
   const a=theta+i*TAU/amount+(r()-.5)*.682;
   const y=8.81-.68*i+r()*.832,far=i===0?1.35:1.57+.5*r();
   const p=trunk.getPoint(i===0?.995:i===1?.827:.916),base=p.clone().add(polar(a,.121,.054));
   const chain=[p,base.clone().add(polar(a,.268,.73)),
     polar(a+.072,.884,5.783+r()*.337),polar(a+.163,far*.753,y-.903),
     polar(a-.211,far,y)];
   // The leader keeps the same rings, normals and bark seam from ground to
   // crown. Branch and support attachment parameters refer to the old half.
   const guide=i===0?(()=>{
     const whole=stem(b,[...axis,...chain.slice(1)],[.25,.168,.143,.129,.111,.082,.064,.038,.016],wood,44,14,true);
     return {getPoint:u=>whole.getPoint(.5+.5*u)}
   })():stem(b,chain,[.098,.084,.064,.038,.016],wood.clone().multiplyScalar(.913),18,9);
   // Patches of pale end grain stand out on the smooth grey outer bark.
   for(let cut=0;cut<3;cut++){
     const stub=guide.getPoint(.068+cut*.166+r()*.086);
     const ray=polar(a+(cut%2?.682:-1.124),.117+r()*.031,.098);
     const t=stub.clone().add(ray);
     fork(stub,t,.061,.043,7,.926);
     scar(stub,t,.043)
   }
   const arms=variant?5:4;
   for(let j=0;j<arms;j++){
     const u=(j+.35+r()*.337)/arms;
     const a1=a+(j%2?1:-1)*(.48+.764*r()), side=guide.getPoint(.071+.818*u);
     const stemLen=1.481+.997*r()-.617*u,climb=.77+u*.273+r()*.397;
     const tip=side.clone().add(polar(a1,stemLen,climb));
     const hinge=side.clone().add(polar(a1+.144,stemLen*.34,.286+climb*.337));
     const spur=line(side,hinge,.48).add(polar(a1-.882,.071,-.063));
     const arc=stem(b,[side,spur,hinge,line(hinge,tip,.56).add(polar(a1-.71,.179,.133)),tip],
       [.046-.011*u,.037-.007*u,.031,.019,.004],wood.clone().multiplyScalar(.801),11,6);
     leafTips(arc,a1,3+Math.floor(r()*1.453),variant&&j===0,.765)
   }
   leafTips(guide,a,4,false,.575)
 }
 return {bark:b.toGeo(),leaves:leavesGeo(l)}
}
