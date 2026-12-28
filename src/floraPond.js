// The drooping, densely divided crowns beside the water are visible both at
// Lynn (202204 #100, #101 and #103) and along the river (#210). Coordinates in
// this file are in the shared 10 m nursery frame. Forks, leaf groups and the
// distant atlas are all sampled from the very same curved branch skeleton.
import {T,V,col,TAU,PI,rng,lerp,smooth} from './base.js';
import {stem} from './floraLeader.js';
import {Soup} from './geom.js';
import {sprig,leavesGeo} from './foliage.js';
const polar=(a,r,h)=>V(r*Math.cos(a),h,r*Math.sin(a));
const mix=(a,b,t)=>a.clone().lerp(b,t);

export function trailingTree(variant){
 const r=rng(variant?88137:270343),leafRandom=rng(variant?13911:14972);
 const b=new Soup(),l=new Soup(),body=col(variant?0xb4a990:0xb49e7b);
 const theta=r()*TAU,core=V(0,6.03,0);
 // Buttress flares continue below the surveyed lawn.
 const trunk=stem(b,[V(0,-.231,0),polar(theta,.04,.378),polar(theta+.317,.079,1.426),
   polar(theta-.24,.175,2.351),polar(theta-.029,.137,3.47)],
   [.262,.174,.149,.138,.123],body,21,13,true);
 for(let i=0;i<7;i++){
   const a=theta+i*TAU/7+.223*r();
   stem(b,[trunk.getPoint(.168+.108*r()),polar(a,.165,.265),polar(a+.19,.369,.074),
    polar(a+.277,.566+.42*r(),-.113)],[.071,.095,.052,.013],body.clone().multiplyScalar(.83),6,5)
 }
 const N=variant?10:9;
 for(let i=0;i<N;i++){
   const a=theta+i*2.3999632+(r()-.5)*.56,t=(i+.67*r())/N;
   const R=(3.33+1.14*r())*(1.-.82*Math.pow(t,2.35));
   const h=6.263+2.87*t+(r()-.5)*1.17;
   const hub=i>3?trunk.getPoint(.957):trunk.getPoint(.798+.164*r());
   const ridge=stem(b,[hub,mix(hub,polar(a,R,h),.293).add(polar(a-.3,.05,.587)),
       polar(a+.187,.612*R,h-.55),polar(a+.088,.832*R,h-.017),polar(a,R,h-.161)],
       [.066-.021*t,.052-.021*t,.034,.021,.009],body.clone().multiplyScalar(.829+.233*r()),12,7);
   const branchSize=5+Math.floor(2*r());
   for(let j=0;j<branchSize;j++){
      const v=(j+.393+.284*r())/branchSize;
      const origin=ridge.getPoint(.451+.54*v);
      const side=a+(j%2?1:-1)*(.476+.741*r()),length=.503+.808*r();
      const elbow=origin.clone().add(polar(side,.38*length,.349+.237*r()));
      const end=origin.clone().add(polar(side,length,r()*.525-.217));
      const fork=stem(b,[origin,elbow,end],[.021,.013,.0054],body.clone().multiplyScalar(.754),6,5);
      // Each secondary changes continuously from supported growth into a
      // trailing tip. The vertical weight accumulates along the live shoot.
      for(let k=0;k<4;k++){
        const direction=side+1.83*(r()-.5);
        const start=fork.getPoint(.31+.69*(k+.41*r())/4);
        const overhang=.347+.615*r(),drop=(1.96+2.041*r())*(.989-.36*t);
        const leave=start.clone().add(polar(direction,.61*overhang,.097+.18*r()));
        const mid=start.clone().add(polar(direction,overhang,-.273*drop));
        const tip=start.clone().add(polar(direction-.198,overhang*(1.05+.31*r()),-drop));
        tip.y=Math.max(2.92+.541*r(),tip.y);
        const whip=stem(b,[start,leave,mid,tip],[.0091,.0053,.0032,.0016],
          body.clone().multiplyScalar(.609+.263*r()),6,3);
        const fall=mid.distanceTo(tip),count=Math.max(3,Math.floor(2.393+fall*.958));
        const hue=.717+r()*.293,relative=lerp(.62,1.12,smooth(.98,3.82,Math.hypot(mid.x,mid.z)));
        for(let m=0;m<count;m++){
          const f=(m+.247+.32*r())/count;
          const p=whip.getPoint(.063+.891*f),phi=direction+(m%2?1:-1)*(.535+.72*r());
          const arm=.46+.627*r(),lift=(m===0?.287:-.607)+.36*(r()-.44)-1.073*f;
          const q=p.clone().add(polar(phi,arm*(1.-.641*f),lift));
          q.y=Math.max(2.355+.374*r(),q.y);
          const rad=.569+.573*r()-.077*f;
          const light=relative*hue*(.662+.466*smooth(2.56,9.14,p.y));
          const tint=new T.Color(1.604,1.253,.328+.144*r()).multiplyScalar(light);
          sprig(l,p,q,rad,(r()-.5)*PI,tint,core,13,leafRandom)
        }
      }
   }
 }
 return {bark:b.toGeo(),leaves:leavesGeo(l)}
}
