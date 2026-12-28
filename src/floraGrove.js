// Maturing broad-leaved specimen. Heights and branch spreads are in a nominal
// ten-metre local frame. Scale and yaw stay attached to the field root.
import {V,col,TAU,PI,rng,smooth,lerp} from './base.js';
import {Soup} from './geom.js';
import {sprig,leavesGeo} from './foliage.js';
const Y=V(0,1,0);
const reach=(a,r,h)=>V(Math.cos(a)*r,h,Math.sin(a)*r);
const mix=(a,b,u)=>a.clone().lerp(b,u);
const tables=[
 // fork, low foliage, high foliage, branch radius, leaders, fans, sprays,
 // shoot length, trunk, exposure tint, stem
 [2.28,4.83,8.71,3.162,4,4,8,1.536,.191,0xfbf8ed,0xa49781], // litchi
 [2.16,4.35,8.37,3.674,5,4,7,1.642,.247,0xf9f6e9,0x968675], // banyan
 [2.86,4.69,8.79,3.163,4,4,7,1.489,.186,0xfff4db,0xb9ac92], // evergreen
 [3.53,5.96,8.79,3.641,4,5,7,1.781,.184,0xfbf5d9,0xa79c86], // flame tree
 null,null,
 [3.16,5.19,8.61,2.943,4,4,6,1.637,.153,0xfff9df,0xb6a890],
 [3.32,4.91,8.85,2.928,4,4,6,1.601,.143,0xf8f8e4,0xa49b88],
 [3.74,5.67,9.14,3.062,4,4,6,1.612,.171,0xf7f7ed,0xaca48d],
 [2.58,4.65,8.51,3.178,4,4,7,1.468,.155,0xf9f3e6,0xa69882]
];
export function grown(kind,variant,taper){
 const [fork,lo,hi,reach0,rays,bursts,sprays,len,stem,tint,skin]=tables[kind];
 const windward=variant?1:0,r=rng(476179+743*kind+29371*windward),fr=rng(35421+143*kind+293*windward);
 const bark=new Soup(),leaf=new Soup(),timber=col(skin),foliar=col(tint);
 const banyan=kind===1,orchard=kind===0,flat=kind===3,tall=kind===2||kind===8;
 const drift=r()*TAU,angle0=r()*TAU,bow=(r()-.42)*.48;
 const at=[V(0,-.48,0),reach(drift,.021,.243),reach(drift,bow*.34,fork*.41),reach(drift+.511,bow*.76,fork*.729),reach(drift+.243,bow,fork)];
 const wood=(a,b,start,end,segments,tone=1,u=0)=>{
  // The joined ends overlap inside each fork. Cross sections stay watertight
  // even where a strong branch bends away from an older scar.
  const ext=b.clone().sub(a).normalize();
  taper(bark,a.clone().addScaledVector(ext,-Math.min(.064,start*.44)),b.clone().addScaledVector(ext,Math.min(.064,end*.54)),
    start,end,segments,timber.clone().multiplyScalar(tone),u)
 };
 let widths=[1.64,1.242,1.107,1.045,.954],walk=0;
 for(let i=1;i<at.length;i++){
  wood(at[i-1],at[i],stem*widths[i-1],stem*widths[i],12,.934+.033*i,walk);
  walk+=at[i-1].distanceTo(at[i])*.76
 }
 // Buttresses flare under the soil. A tree on a bank must still meet the
 // ground on its downhill side.
 const footing=banyan?10:6;
 for(let i=0;i<footing;i++){
   const dir=(i+r()*.58)*TAU/footing+angle0;
   const knee=reach(dir,stem*(1.01+.65*r()),.143+.106*r());
   const top=mix(at[1],at[2],.18+.633*r());
   const heel=reach(dir,stem*(2.031+1.7*r()),-.417);
   const w=stem*(.426+.313*r());
   wood(top,knee,w*.79,w,6,.746);wood(knee,heel,w,.036,5,.627);
 }
 let spraysByFork=[];
 const axis=reach(drift,.279+windward*.396,0),blank=reach(angle0+2.51,1,0);
 for(let j=0;j<rays;j++){
   const f=(j+.171+r()*.569)/rays,a=angle0+TAU*f;
   const openness=.929+.177*Math.cos(a-drift)+.168*(r()-.481);
   const outer=reach0*openness,inner=outer*(.28+.287*r());
   const core=j===0||j===rays-1?mix(at[3],at[4],.302+.53*r()):at[4];
   const elbow=core.clone().add(reach(a+(r()-.5)*.51,inner*.477,.413+.59*r()));
   const joint=core.clone().add(reach(a,inner,1.47+.718*r()));
   const w=stem*(.567+.193*r());
   wood(core,elbow,w,w*.774,8,.908,j*.417);wood(elbow,joint,w*.799,w*.672,7,.951,j*.317);
   const cover=3;
   for(let n=0;n<cover;n++){
     // Lower outward arms, intermediate forks and skyward leaders are grown
     // on the same load-bearing limb. The local sky gaps are intentional.
     const u=(n+.259+.47*r())/cover;
     const heading=a+(n===1?1:-1)*(.141+.635*r());
     const shorten=tall?u**1.67:flat?u**3.1:u**2.183;
     const radius=outer*(1.-.762*shorten)*(.89+r()*.231);
     const y=lerp(lo,hi,flat?u**.739:u**1.079)+(r()-.493)*1.174+.447*(openness-.912);
     const end=reach(heading,radius,y).addScaledVector(axis,.617+u*.622);
     const root=n===0?mix(elbow,joint,.482+.241*r()):joint;
     const turn=mix(root,end,.469).add(reach(heading+(r()>.5?1.371:-1.371),.181+.247*r(),.426*r()-.09));
     const thick=w*(.391+.059*r());
     wood(root,turn,thick,thick*.714,6,.847);wood(turn,end,thick*.754,.0182,5,.836);
     if((banyan||orchard)&&n===0){
       const count=banyan?Math.floor(4+6*r()):0;
       const origin=mix(root,turn,.254+.592*r());
       for(let k=0;k<count;k++){
         let p=origin.clone().add(reach(r()*TAU,r()*.148,0)),R=.005+.012*r();
         const dy=(.426+r()*1.27)*(k<(count>>1)?1.35:.847);
         const low=p.clone().add(V(.022+r()*.063,-dy,.045-r()*.09));
         wood(p,low,R,.002,4,.713)
       }
     }
     for(let k=0;k<bursts;k++){
       const along=(k+.234+r()*.221)/bursts;
       const source=along<.25?mix(root,turn,.69+along):mix(turn,end,Math.min(.994,(along-.191)*1.22));
       const th=heading+(k%2?1:-1)*(.294+r()*1.391);
       const span=.79+.52*r(),lift=flat?.211+.52*r():.516+.63*r();
       const q=source.clone().add(reach(th,span,lift));
       const seed=source.clone().lerp(q,.48).add(reach(th+1.18,.115,.215));
       const radius=.028+.0113*r();
       wood(source,seed,radius,.021,5,.776);
       wood(seed,q,.021,.0058,4,.781);
       const pos=mix(seed,q,.951);
       const mass=lerp(.693,1.218,r());
       spraysByFork.push({seed,q,pos,anchor:end,th,mass,level:u,hue:r(),side:j})
     }
   }
 }

 const core=V(0,lerp(lo,hi,.442),0);
 const clump=V(),diff=V(),normal=V();
 for(let s of spraysByFork){
   // Relative occlusion at each spray from all the other terminal groups.
   // This remains valid as the tree turns. The real-time directional shadow
   // still decides which leaves are reached by the sun.
   let sky=.0,around=.0;
   for(let other of spraysByFork){
      if(s===other)continue;
      diff.copy(other.pos).sub(s.pos);
      const r2=diff.x*diff.x+diff.z*diff.z;
      const h=diff.y;
      const projection=other.mass*Math.exp(-r2*.418);
      around+=projection*Math.exp(-h*h*.269);
      if(h>-.24)sky+=projection*(.28+.72*smooth(-.241,.538,h))/(1+.12*h*h)
   }
   const sunGap=Math.exp(-.219*sky-.058*around);
   const inner=.47+.536*sunGap;
   const warmth=.27*(s.hue-.45)+(s.hue>.75?.046:0);
   const hue=foliar.clone().setRGB(foliar.r*(1+.663*warmth),foliar.g*(.999+.14*warmth),foliar.b*(1.061-.724*warmth));
   clump.copy(s.pos).lerp(s.anchor,.224).lerp(core,.193);
   clump.y+=.14;
   const leaves=sprays+(s.mass>1.1?1:s.mass<.84?-1:0);
   for(let k=0;k<leaves;k++){
     const head=s.th+k*2.39996+(r()-.5)*.891;
     const start=mix(s.seed,s.q,.107+r()*.893);
     // Drooping lower sprays and raised young tips share their stem; this
     // changes both silhouette and highlights compared with radial billows.
     const pitch=flat?-.561+.986*r():banyan?-.993+1.426*r()+.45*s.level:-.726+1.67*r()+.38*s.level;
     const up=orchard?pitch-.091:pitch;
     const v=reach(head,.694+.48*r(),k===0?.81+.412*s.level:up).normalize();
     const reachLength=len*(.716+.511*r())*(.962+.13*(s.mass-.937));
     const tip=start.clone().addScaledVector(v,reachLength);
     const alpha=.862+.211*r()+.092*v.y;
     const tilt=(r()-.5)*PI;
     const width=reachLength*(.77+.267*r());
     const chroma=hue.clone().multiplyScalar(inner*alpha);
     sprig(leaf,start,tip,width,tilt,chroma,clump,kind,fr)
   }
 }
 return {bark:bark.toGeo(),leaves:leavesGeo(leaf)}
}

