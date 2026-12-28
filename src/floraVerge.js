// Station 286, SUSTech panorama April 2022. The flower border follows
// the visible turf seam and bends behind the first two palm trunks.
// The red and cream plants are a botanical approximation at this scale.
import {V,D,H,rng,col,TAU} from './base.js';
import {Soup} from './geom.js';
import {flowerSpray} from './floraVine.js';

const scarlets=[0xb91926,0xc91b2d,0xd81c28,0xdd2637,0xed2134,0xec2c37,0xea3842,0xf45353];
const foliage=[0x507436,0x405d25,0x5d812d,0x477132,0x719435,0x305828,0x536527,0x567132];
const cream=[0xc2c17a,0xdad898,0xbfc282,0xbbb669,0xb2bb68];
const up=V(0,1,0);
function along(a){return V(Math.cos(a),0,Math.sin(a))}
function inGrass(x,z){return D.surface(x,z,1)==='grass'}
export function eastBorder(parent,push){
 const r=rng(140286),soil=col(0x506a2b);
 const b=new Soup(),pins=[];
 const sample=palette=>col(palette[Math.floor(r()*palette.length)]);
 function put(pin,p,n,c,tint,flex,u=2,v=0){
    b.p.push(p.x,p.y,p.z);b.n.push(n.x,n.y,n.z);
    b.uv.push(u,v);b.c.push(c.r*tint,c.g*tint,c.b*tint);
    pins.push(pin.x,pin.y,pin.z,flex);
 }
 // Independent leaf blades, not intersecting cards. A transverse V fold
 // opens along the midrib of each young fan and turns over near the tip.
 function blade(root,start,azimuth,rise,span,w,pendulous,tint,attach,flex,striped=false){
   const dir=along(azimuth),lat=V(dir.z,0,-dir.x);
   const rim=striped?sample(cream):tint;
   const curl=(r()-.5)*.47,arch=pendulous*(.77+.47*r());
   const n=striped?7:3;
   const first=b.p.length/3;
   for(let j=0;j<=n;j++){
     const t=j/n,td=t*t,h=rise*td+rise*1.34*t*(1.-t)-arch*td;
     const u=span*t*(.58+.42*t);
     const mid=start.clone().addScaledVector(dir,u).addScaledVector(up,h).addScaledVector(lat,span*curl*td);
     const along=rise*(1.34-.68*t)-2.*arch*t;
     const normal=up.clone().multiplyScalar(span*(.58+.84*t)).addScaledVector(dir,-along).normalize();
     const edge=striped?w*(.82+.22*Math.sin(t*3.4)-.74*t**6):w*(.025+Math.sin(t*3.135)**.82);
     const swing=attach+flex*t*(.1+.9*t);
     for(let k=-1;k<=1;k++){
       const p=mid.clone().addScaledVector(lat,k*edge).addScaledVector(normal,Math.abs(k)*edge*.245);
       const ray=normal.clone().addScaledVector(lat,-k*.24).normalize();
       put(root,p,ray,k?rim:tint,.725+.33*t-.04*Math.abs(k),swing,k,t);
       if(j&&k> -1){
          const i=first+3*j+k+1;
          b.i.push(i-4,i-1,i,i-4,i,i-3)
       }
     }
   }
 }
 function bloom(pin,base,R,a,scale,flex){
   const hue=sample(scarlets),eye=col(0xeea63e);
   const lift=V(.29*(r()-.5),1.,.69*(r()-.52)).normalize();
   const across=V().crossVectors(lift,along(a)).normalize(),front=V().crossVectors(across,lift);
   // Petals overlap along two gently raised lobes with a notch in the rim.
   for(let i=0;i<5;i++){
     const phase=TAU*i/5,a=Math.cos(phase),d=Math.sin(phase),width=.6+.26*r();
     const l=front.clone().multiplyScalar(a).addScaledVector(across,d);
     const side=front.clone().multiplyScalar(-d).addScaledVector(across,a);
     const j=b.p.length/3,sz=R*(.815+.354*r());
     put(pin,base,lift,hue,.39*scale,flex);
     let prev=j;
     for(const [u,v,y] of [[.51,-.41,.27],[.87,-.51,.426],[1.,-.266,.421],[.903,.03,.387],[.967,.258,.47],[.773,.516,.445],[.51,.41,.224]]){
        const p=base.clone().addScaledVector(l,sz*u).addScaledVector(side,sz*v*width*1.62).addScaledVector(lift,y*sz);
        const n=lift.clone().addScaledVector(l,-.18).addScaledVector(side,-v*.316).normalize();
        put(pin,p,n,hue,scale*(.66+.56*u-.18*y),flex);
        if(prev>j)b.i.push(j,prev,prev+1);
        prev++
     }
     const target=base.clone().addScaledVector(lift,R*.363);
     const center=base.clone().addScaledVector(l,R*.163).addScaledVector(lift,R*.121);
     const m=b.p.length/3;
     put(pin,target,lift,eye,scale,flex);
     put(pin,center.clone().addScaledVector(side,-R*.13),lift,eye,.69*scale,flex);
     put(pin,center.clone().addScaledVector(side,R*.13),lift,hue,.59*scale,flex);
     b.i.push(m,m+1,m+2)
   }
 }
 function flower(x,z){
   const pin=V(x,H(x,z)-.013,z);
   const theta=r()*TAU,n=2+(r()<.74?1:0);
   const h=(.158+.081*r())*(1.+.12*Math.sin(x*4.141));
   for(let i=0;i<n;i++){
      const a=theta+i*2.41,tip=pin.clone().addScaledVector(up,h*(.8+.28*r())).addScaledVector(along(a),.027+.068*r());
      const side=along(a+1.5708),normal=along(a);
      const first=b.p.length/3,weight=.153+.34*r();
      for(let j=0;j<4;j++){
         const high=j===1||j===2,half=(j>1?1:-1)*(high?.0016:.00295);
         put(pin,(high?tip:pin).clone().addScaledVector(side,half),normal,soil,high?.96:.57,high?weight:0)
      }
      b.i.push(first,first+1,first+2,first,first+2,first+3);
      for(let j=0;j<4;j++){
        const f=.24+j*.182;
        blade(pin,pin.clone().lerp(tip,f),a+j*2.826,.045+.041*r(),.043+.063*r(),.018+.016*r(),.042,sample(foliage),weight*f,.081)
      }
      bloom(pin,tip,.022+.016*r(),a,.801+.347*r(),weight)
   }
 }
 // Two staggered rows with a break at the cycle access. White-edged
 // foliage is only visible behind the strip, towards the palm side.
 const runs=[
   [[445.605,22.788],[445.724,22.063],[446.492,21.301],[448.575,20.812],[450.585,19.795],[451.478,18.850]],
   [[460.835,16.395],[462.401,18.409]],
   [[466.112,14.68],[469.216,13.569]]
 ];
 for(const line of runs)for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[x2,z2]=line[i],L=Math.hypot(x2-x,z2-z);
    const dx=(x2-x)/L,dz=(z2-z)/L;
    for(let j=0;j<2;j++)for(let u=.025+j*.068;u<L;u+=.102+.065*r()){
       const depth=.079+.13*j+.078*(r()-.5),a=x+dx*u-dz*depth,b=z+dz*u+dx*depth;
       if(inGrass(a,b))flower(a,b)
    }
 }
 for(const [x,z,h] of [[446.68,22.43,.49],[447.129,22.31,.579],[447.432,22.221,.432],[449.84,21.52,.541],[450.37,21.283,.682],[451.6,20.988,.611],[452.93,19.675,.573],[461.428,17.76,.427]]){
    const pin=V(x,H(x,z)-.011,z);
    if(!inGrass(x,z))continue;
    for(let j=0;j<35;j++){
       const ang=j*2.3999+(.5-r())*.26,f=(j+.3)/35;
       const base=pin.clone().addScaledVector(along(ang),.042*f);
       blade(pin,base,ang,h*(.711+.433*r()),(.072+h*f)*(.67+.413*r()),.015+.016*r(),h*(.12+.76*f),sample(foliage),0,.34+.61*r(),j%5!==1)
    }
 }
 flowerSpray(parent,b,pins,'286 · 掌叶与红色花缘');
 function bushes(x,z,h,w){if(inGrass(x,z))push(x,z,5,h,w,H(x,z)-.033,false)}
 for(let i=0;i<41;i++){
   const x=444.96+i*.407;
   const z=9.21-.465*(x-444.96)+.084*(r()-.5);
   bushes(x,z,.544+.108*r(),1.463+.51*r());
   if(i%4!==0)bushes(x-.233,z-.486,.483+.127*r(),1.276+.367*r())
 }
 for(let i=0;i<53;i++){
   const x=446.187+i*.247;
   const z=22.27-.445*(x-446.187)+.37*r()+.24*Math.sin(x*1.48);
   bushes(x,z,.373+.314*r(),1.328+.27*r())
 }
 for(let i=0;i<17;i++){
   const x=458.184+i*.63;
   bushes(x,18.746-.434*(x-458.184)+.356*r(),1.013+.314*r(),1.313+.45*r())
 }
}

