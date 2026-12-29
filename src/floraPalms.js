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
   let y=Math.min(7.817,p.y+.165+.148*r());
   let q=palmAxis(y,variant),w=.163+.059*Math.exp(-((y-.279)**2)/1.319)+.024*Math.sin(.523*y);
   w-=.032*smooth(6.812,7.72,y);
   let tone=trunk.clone().lerp(neck,smooth(6.611,7.612,y)).multiplyScalar(.808+.212*r());
   taper(bark,p,q,radius*1.005,w,10,tone,p.y*.76);
   if(y<6.816){
     let left=q.clone();left.y-=.012+r()*.016;left.x+=.003;
     taper(bark,left,q,w+.004,w+.004,10,trunk.clone().multiplyScalar(.653+.135*r()),y*.757)
   }
   p=q;radius=w;m++
 }
 let collar=palmAxis(7.862,variant);
 taper(bark,p,collar,radius,.123,10,neck);
 let n=20;
 for(let j=0;j<n;j++){
   const u=(j+.157+r()*.6)/n,heading=j*2.39996+.524*r()+.31*variant;
   const stem=palmAxis(7.186+.668*u,variant);
   const forward=radial(heading,1),across=radial(heading+PI*.5,1);
   // Pinnae emerge on several ranks around each rachis. Older, lower
   // fronds hang down. The newest spears stand above the crown.
   const az=r()*TAU,arc=1.24+.575*r()+.273*u;
   const length=(3.13+.619*r())*(1.-.786*u**3.09);
   const terminal=-2.383+5.104*u+.721*(r()-.5)-(j===0?.358:0);
   const tilt=(r()-.5)*.91;
   function curve(t){
     const sway=Math.sin(3.31*t+az)*.213*t+tilt*t*t;
     const point=stem.clone().addScaledVector(forward,length*(t-.041*Math.sin(PI*t))).addScaledVector(across,sway);
     point.y+=Math.sin(PI*t)*arc+terminal*t**1.153;
     return point
   }
   let prev=stem;
   const subtle=col(0x98a95d).multiplyScalar(.475+.54*u);
   // Share the backbone with every leaflet root to close gaps at the arch.
   const spine=[stem],bones=13;
   for(let l=1;l<=bones;l++){
      const t=l/bones,p=curve(t),width=.066*(1.053-t);
      taper(bark,prev,p,width+.0076,width,5,subtle,.7*j+t);prev=p;spine.push(p)
   }
   function along(t){
     const x=Math.max(0,Math.min(bones-.00001,t*bones)),i=Math.floor(x);
     return spine[i].clone().lerp(spine[i+1],x-i)
   }
   const tone=col(j===0?0x53512a:j<5?0x324626:u>.87?0x607e37:0x385429).multiplyScalar(.87+r()*.298);
   const count=Math.round(50+8*r()-13*u**3);
   for(let side of [-1,1]){
     const phase=r()*TAU;
     let group=0,angles=0;
     for(let l=0;l<count;l++){
       if(group--<=0){group=1+Math.floor(3*r());angles=r()-.46}
       const t=(l+.236+.586*r())/count*.849+.137;
       const center=along(t);
       const dir=along(t+.008).sub(along(t-.008)).normalize();
       const up=dir.clone().cross(across).normalize().negate();
       const wide=across.clone().addScaledVector(dir,-dir.dot(across)).normalize().multiplyScalar(side);
       const width=(.157+.723*Math.sin(PI*t**.939))*(.82+.356*r())*(.857+.117*u);
       const sweep=.039+.203*t+.09*r()+.166*t**3;
       const curl=.16*Math.sin(19.*t+phase)+.32*angles;
       const emerge=.184+.486*angles+.43*(r()-.5)-.23*t+.24*u;
       const sag=width*(.97+.535*r()-.321*u-.34*angles);
       const edge=(.0216+.014*r())*(.731+.257*Math.sin(t*PI));
       const twist=.47*angles+(r()-.5)*.668;
       const h=dir.clone().addScaledVector(up,twist).normalize();
       const strip=(d,w)=>{
          const p=center.clone().addScaledVector(wide,width*(d-.339*d*d)).addScaledVector(dir,sweep*(.36*d+.64*d*d)).addScaledVector(up,width*emerge*d*(1.-.56*d));
          p.y+=curl*width*d*d-sag*d*d*(.638+.087*Math.sin(6.25*d+phase));
          return vec(p.addScaledVector(h,w*edge))
       };
       const cc=tone.clone().multiplyScalar((.647+.577*r()+.165*t)*(.95+.12*angles));
       const A=strip(.0,-.59),B=strip(.0,.59),C=strip(.379,.998),E=strip(.379,-.998);
       const H=strip(.729,.679),I=strip(.729,-.679);
       f.quad(A,B,C,E,cc);
       f.quad(E,C,H,I,cc.clone().multiplyScalar(1.093));
       f.tri(I,H,strip(1.,0.),cc.clone().multiplyScalar(j===0?1.18:.984));
     }
   }
 }
 return {bark:bark.toGeo(),leaves:f.toGeo(),key:null}
}

