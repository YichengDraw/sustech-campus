// Restore the two riverside guide strips up to each bridgehead. The former
// guides followed the OSM centreline continuously, even across the gateway.
import {D,H,edges,point} from '../../src/base.js';

export const promenades=['918549011','978035225'];
export function tactile(f){
 const {ct,st,paint,p,xy}=f;
 const [x0,z0]=xy(0);
 for(let id of promenades){
  const r=D.g.roads.find(q=>q.k===id);if(!r||!r.campus)continue;
  const v=-r.w*.31;
  let all=[...edges(r.pts,false)],n=all.length;
  for(let [j,e] of all.entries()){
   const a=j===0?.713:.002,b=e.l-(j===n-1?.733:.002);
   let stations=Math.ceil((b-a)/1.423);
   if(stations<1)continue;
   const T=(t,w)=>{
    let [x,z]=point(...e.p,e.a,t,v+w);
    return [x,H(x,z)+.034,z]
   };
   for(let h=0;h<stations;h++){
    let s=a+(b-a)*h/stations,t=a+(b-a)*(h+1)/stations;
    let [x,y,z]=T((s+t)*.5,0);
    let u=(x-x0)*ct+(z-z0)*st,d=-(x-x0)*st+(z-z0)*ct;
    if(u>=-1&&u<51&&Math.abs(d)<8.89)continue;
    if(x>-215&&x< -150&&z>44&&z<121)continue;
    // Continue the original tactile route. Stop at the kerbs of the other
    // entrance bridges, where two-way vehicles have priority.
    let at=(cx,cz,sx,sz,w,f0,f1)=>{
      const a=x-cx,b=z-cz,u=a*sx+b*sz,v=-a*sz+b*sx;
      return Math.abs(v)<w&&u>f0&&u<f1
    };
    if(at(-72.865,442.989,-.435,-.9005,7.765,-3.9,4.36))continue;
    if(at(433.919,-43.181,-.727,-.687,4.224,-3.43,7.97))continue;
    if(at(464.45,-14.353,-.727,-.687,4.27,-22,-3.138))continue;
    paint.quad(T(s,-.103),T(s,.103),T(t,.103),T(t,-.103),0xd7b466,.13,1)
   }
  }
 }
}
