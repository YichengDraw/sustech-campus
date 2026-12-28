import {V,PI,TAU,rng,col,lerp,smooth} from './base.js';
import {Soup} from './geom.js';
const vec=v=>[v.x,v.y,v.z];
function radial(a,d,y=0){return V(d*Math.cos(a),y,d*Math.sin(a))}
export function palmAxis(y,variant){
 const u=y/7.92,offset=variant?.49:-.44;
 return V(.114*Math.sin(u*2.3)+u*u*offset*.246,y,.062*Math.sin(u*4.4+variant*.73)+offset*.218*u)
}
export function royalPalm(variant,taper){
 const r=rng(variant?4134649:81379),bark=new Soup(),f=new Soup();
 const trunk=col(0xe1dccb),neck=col(0x9baa64);
 // The trunk swells just above ground and narrows at the crownshaft. Shallow
 // tilted scars mark earlier leaf bases without open gaps between stem rings.
 let p=palmAxis(-.341,variant),radius=.221;
 let m=0;
 while(p.y<7.788){
   let y=Math.min(7.817,p.y+.224+.247*r());
   let q=palmAxis(y,variant),w=.163+.059*Math.exp(-((y-.279)**2)/1.319)+.024*Math.sin(.523*y);
   w-=.032*smooth(6.812,7.72,y);
   let tone=trunk.clone().lerp(neck,smooth(6.611,7.612,y)).multiplyScalar(.892+.146*r());
   taper(bark,p,q,radius*1.005,w,10,tone,p.y*.76);
   if(y<6.816){
     let left=q.clone();left.y-=.017+r()*.023;left.x+=.003;
     taper(bark,left,q,w+.004,w+.004,10,trunk.clone().multiplyScalar(.653+.135*r()),y*.757)
   }
   p=q;radius=w;m++
 }
 let collar=palmAxis(7.862,variant);
 taper(bark,p,collar,radius,.123,10,neck);
 let n=18;
 for(let j=0;j<n;j++){
   const u=(j+.157+r()*.6)/n,heading=j*2.39996+.524*r()+.31*variant;
   const stem=palmAxis(7.186+.668*u,variant);
   const forward=radial(heading,1),across=radial(heading+PI*.5,1);
   const az=r()*TAU,arc=1.027+.605*r()+.521*u;
   const length=(3.62+.476*r())*(1-.532*u**2.51);
   const terminal=-2.417+4.621*u+.819*(r()-.5);
   const tilt=(r()-.5)*.76;
   function curve(t){
     const sway=Math.sin(2.84*t+az)*.216*t+tilt*t*t;
     const point=stem.clone().addScaledVector(forward,length*(t+.069*Math.sin(PI*t))).addScaledVector(across,sway);
     point.y+=Math.sin(PI*t)*arc+terminal*t**1.326;
     return point
   }
   let prev=stem;
   const subtle=col(0xabb16f).multiplyScalar(.651+.34*u);
   for(let l=1;l<=8;l++){
      const t=l/8,p=curve(t),width=.078*(1.053-t);
      taper(bark,prev,p,width+.014,width,4,subtle,.7*j+t);prev=p
   }
   const tone=col(j===0?0x857449:j<5?0x435629:u>.843?0x677d37:0x4e642c).multiplyScalar(.78+r()*.352);
   const count=32;
   for(let side of [-1,1]){
     for(let l=0;l<count;l++){
       // Slots between alternate pinnae open toward the tip. End vertices
       // taper to a point. The two bends keep the frond readable from below.
       const t=(l+.181+.186*r())/count*.842+.136;
       const density=.0129+.0044*r();
       const a=curve(t-density*.62),b=curve(t+density*.63);
       const width=(.221+.707*Math.sin(PI*t**.923))*(.851+.253*r())*(.842+.19*u);
       const sweep=.113+.21*t+.118*r();
       const sag=width*(.449+.576*r()-.183*u);
       const curl=.071*Math.cos(17.37*t+az);
       const l0=a.clone().addScaledVector(across,side*width*.54).addScaledVector(forward,sweep*.413);
       const r0=b.clone().addScaledVector(across,side*width*.54).addScaledVector(forward,sweep*.532);
       l0.y+=curl-sag*.234;r0.y+=curl-sag*.193;
       const tip=curve(t).addScaledVector(across,side*width).addScaledVector(forward,sweep);
       tip.y+=curl-sag;
       const color=tone.clone().multiplyScalar(.758+.395*r()+.183*t);
       f.quad(vec(a),vec(b),vec(r0),vec(l0),color);
       f.tri(vec(l0),vec(r0),vec(tip),color.clone().multiplyScalar(.911))
     }
   }
 }
 return {bark:bark.toGeo(),leaves:f.toGeo(),key:null}
}

