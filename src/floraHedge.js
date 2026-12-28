// Trimmed Rhododendron-like and loose privet-like hedges. A layer of low
// arched sprays skirts the exposed soil, while shoots on the broken crown
// catch the sun. The nursery's hand-held shears set a different height on
// each side of the plant. Dimensions use the existing nominal 10 m basis.
import {V,PI,TAU,col,rng,smooth} from './base.js';
import {Soup} from './geom.js';
import {sprig,leavesGeo} from './foliage.js';

const ray=(t,r,y)=>V(Math.cos(t)*r,y,Math.sin(t)*r);
const mix=(a,b,t)=>a.clone().lerp(b,t);
export function hedge(airy,taper){
 const bark=new Soup(),leaf=new Soup(),wood=col(0x8c7757);
 const r=rng(airy?476311:735271),fr=rng(airy?124977:187744);
 const core=V(.15,3.414,-.14),wind=TAU*r();
 const barkAt=(a,b,s,y,n=4)=>taper(bark,a,b,s,y,n,wood,a.y*.33);
 const arms=airy?19:20;
 for(let j=0;j<arms;j++){
   const phi=j*2.39996+(r()-.5)*.57,F=(j+.4)/arms;
   const uneven=1.+.113*Math.sin(3*phi+wind)+.093*Math.cos(4.6*phi);
   const spread=(airy?4.916:5.386)*(1.-.81*Math.pow(F,2.74))*uneven;
   const sheet=airy?.785+.341*r():.945+.117*r();
   const apex=(airy?3.012+4.147*F:2.361+5.883*Math.sqrt(F))*sheet;
   const root=ray(phi,.236+.725*r(),-.262);
   const stem=ray(phi+.211,.817+.972*r(),.592+.227*apex+.446*r());
   const tip=ray(phi,spread,apex);
   const elbow=mix(stem,tip,.564).add(ray(phi-.987,r()*.773,.347));
   barkAt(root,stem,.15,.116,5);barkAt(stem,elbow,.117,.061);barkAt(elbow,tip,.062,.019);
   for(let q=0;q<4;q++){
     const root=q===3?tip:q===2?mix(elbow,tip,.548):mix(stem,elbow,.347+.39*q);
     const t=phi+(q%2?1:-1)*(.57+.621*r());
     const extent=.527+r()*.712;
     const head=q===3?root:root.clone().add(ray(t,extent,.627+.862*r()));
     if(q!==3)barkAt(root,head,.073,.026);
     const group=col(0xffffff).setRGB(1.027+.131*r(),1.011,.814+.203*r());
     const growth=smooth(1.,8.17,head.y);
     const leafTone=.434+.704*growth+.097*r();
     for(let u=0;u<4;u++){
       const a=t+u*2.399+r()*.75;
       const length=1.413+r()*.938;
       const up=u===0?1.581+.491*r():q===3&&F<.331?-.811+.872*r():r()*1.392-.157;
       let end=head.clone().add(ray(a,length,up));
       end.y=Math.max(.38,Math.min(end.y,(airy?9.38:8.93)+.307*uneven+.228*r()));
       const young=group.clone().multiplyScalar(leafTone*(.879+.304*r()));
       if(u===0&&growth>.613)young.multiply(col(0xffffc9)).multiplyScalar(1.083);
       sprig(leaf,head,end,(1.476+r()*.922)*(airy?.939:1.),(r()-.5)*PI,young,core,5,fr)
     }
   }
 }
 return {bark:bark.toGeo(),leaves:leavesGeo(leaf)}
}
