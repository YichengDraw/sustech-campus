// 202204 survey 567, 607, 608 and 610. A low bowing trunk and deeply
// drooping pinnate leaves distinguish the lakeside row from the straight
// pale royal palms framing the south gate.
import {V,rng,PI,TAU,smooth,col} from './base.js';
import {Soup} from './geom.js';

const vec=v=>[v.x,v.y,v.z];
const ray=(a,x,y)=>V(x*Math.cos(a),y,x*Math.sin(a));
export function cocoAxis(h,east){
 const u=h/6.879;
 const arc=east?.877:-.59;
 return V(arc*u*(1.68-.746*u)+.115*Math.sin(4.8*u),h,arc*(.172-.252*Math.cos(5.3*u))*u)
}
export function coconut(variant,taper){
 const r=rng(variant?7188218:123342),wood=new Soup(),green=new Soup();
 let p=cocoAxis(-.281,variant),w=.34;
 let j=1;
 for(;p.y<6.792;j++){
    const h=Math.min(6.841,p.y+.118+.173*r()),q=cocoAxis(h,variant),base=Math.exp(-1.83*h);
    const radius=.132+.134*base+.038*Math.cos(h*.855)+.023*(r()-.5)+.051*smooth(5.63,6.431,h);
    const tint=col(0xaf9f87).multiplyScalar(.687+.162*r()+.089*Math.sin(h));
    taper(wood,p,q,w,radius,10,tint,j*.164);
    const below=q.clone().add(ray(j*2.4,.004,-.016-.018*r()));
    taper(wood,below,q,radius+.009,radius+.003,10,tint.clone().multiplyScalar(.422+.24*r()),j*.092);
    p=q;w=radius
 }
 const top=p,offset=variant?1.524:2.671;
 for(let m=0;m<18;m++){
    const a=offset+2.399964*m,u=m/17,h=6.277+.788*u;
    const base=cocoAxis(h,variant);
    const free=base.clone().add(ray(a,.309-u*.124,.091+.241*u));
    const tone=col(m<5?0x95846e:m<11?0x91904c:0x87a44a);
    taper(wood,base,free,.114,.056,6,tone);
    if(m%3===2){
      const fruit=free.clone().add(ray(a+.23,.091,-.201));
      const eye=fruit.clone().add(ray(a,.044,-.191));
      taper(wood,free,fruit,.067,.121,6,col(0x91a740));
      taper(wood,fruit,eye,.121,.042,6,col(0x85943d))
    }
 }
 const count=variant?21:24;
 for(let m=0;m<count;m++){
   const u=(m+r()*.51)/count,theta=offset+2.399964*m+(r()-.5)*.58;
   const dir=ray(theta,1,0),side=ray(theta+PI/2,1,0);
   const root=cocoAxis(6.374+.622*u,variant);
   const reach=(3.26+.751*r())*(.83+.26*Math.sin(PI*u)-.661*u**3.17);
   const terminal=-3.447+6.676*u+.626*(r()-.5);
   const shoulder=.917+.961*(1.-u)+.393*r(),torsion=(r()-.5)*1.044;
   const centre=t=>{
      const point=root.clone().addScaledVector(dir,reach*(t+.176*Math.sin(PI*t)));
      point.y+=shoulder*Math.sin(PI*t*.975)+terminal*t*(.337+.663*t);
      return point.addScaledVector(side,torsion*t*(.399+.618*t)+.036*Math.sin(PI*t*1.8))
   };
   let prev=root;
   for(let i=1;i<=11;i++){
      const y=i/11,p=centre(y),w=.062*(1.019-y);
      taper(wood,prev,p,w+.006,w+.002,4,col(m===0?0xba965b:0xc2c773),m*.44+y);
      prev=p
   }
   const base=col(m===0?0xaa8e54:m<4?0x617238:m<11?0x819536:u<.854?0x8eac46:0x939f4c);
   base.multiplyScalar(.657+.41*u+.171*r());
   const n=33+Math.floor(r()*9);
   for(const sign of [-1,1]){
     const stagger=.276+.446*r();
     for(let j=0;j<n;j++){
        const t=.087+.898*(j+stagger+.105*(r()-.5))/n;
        const origin=centre(t),along=centre(t+.001).sub(origin).normalize();
        const key=.0117+.0021*r();
        const ribWidth=Math.min(.064,.384*centre(t+key).distanceTo(centre(t-key)));
        const leafLength=(.236+.813*Math.sin(PI*t**.72))*(.802+.291*r());
        const gravity=.313+.711*(1.-u)+.24*r();
        const spread=sign*leafLength*(.632+.244*r());
        const lead=.207+.41*t+.178*r();
        const tint=base.clone().multiplyScalar(.699+.507*r()+.124*t);
        const groove=Math.sin(j*1.721+theta)*.088;
        const point=(f,k)=>{
           const p=origin.clone().addScaledVector(side,spread*(f+.054*Math.sin(PI*f)));
           p.addScaledVector(along,lead*f+ribWidth*k*(1.-f**2.21));
           p.y+=leafLength*(groove*f-(.317+.683*f)*gravity*f+.089*Math.sin(f*PI));
           return p
        };
        let L=point(0,-1),R=point(0,1);
        for(const t of [.382,.715]){
           const a0=point(t,-1),a1=point(t,1);
           green.quad(vec(L),vec(R),vec(a1),vec(a0),tint); L=a0;R=a1
        }
        green.tri(vec(L),vec(R),vec(point(1,0)),tint.clone().multiplyScalar(.783+.19*r()))
     }
   }
 }
 return {bark:wood.toGeo(),leaves:green.toGeo(),key:null}
}
