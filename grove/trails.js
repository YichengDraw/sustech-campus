import routes from './route.json';
import layout from './layout.json';
import plants from './plants.json';
import {rand,TAU,PI,clamp} from '../science/kit.js';
const P=(f,d,t=0)=>{let [x,,z]=f.at(d,0,t);return [x,z]};
const height=(k,f,d,t=0)=>k.H(...P(f,d,t));
const dark=0x38363a;
function steps(k,origin,target){
 const f=k.axis(...origin,...target),back=1.418,end=f.L-1.418,L=end-back;
 const startY=height(k,f,back),endY=height(k,f,end);
 if(endY-startY<.48)return;
 let count=Math.max(4,Math.ceil((endY-startY)/.141)),flights=Math.max(1,Math.round(count/5.43));
 const rests=Math.max(1,flights-1),rest=flights>1?Math.min(1.203,L/(flights*4.4)):0,width=(L-rest*rests)/count;
 const top=d=>height(k,f,d)+clamp(Math.max(height(k,f,d,.876),height(k,f,d,-.876))-height(k,f,d),0,.071)+.047;
 let y0=top(back),cursor=back;
 k.ramp(...P(f,back-.83),...P(f,back),1.88,height(k,f,back-.83)+.017,y0+.061);
 for(let j=0;j<flights;j++){
    const n=Math.round((j+1)*count/flights)-Math.round(j*count/flights),landing=j<flights-1?rest:0;
    const start=cursor,finish=cursor+n*width,stop=finish+landing,y1=top(stop),rise=(y1-y0)/n;
    const surface=d=>y0+clamp((d-start)/(finish-start),0,1)*(y1-y0);
    for(let a=0;a<n;a++){
      const t=start+a*width,len=width+(a===n-1?landing:0),middle=t+len*.5,y=surface(t+width);
      const tone=k.tint(0xfffdf7,1.05+k.rnd()*.133);
      f.box('aggregate',middle,y-.1875,0,len+.001,.375,1.984,tone);
      // Two large granite nosings per tread, separated by a slightly recessed staggered joint.
      for(let side of [-1,1]){
        f.box('cement',t+.038,y+.002,side*.493,.077,.004,.977,0xfdeed9);
        f.box('cement',t+.072,y+.0047,side*.493,.006,.002,.966,0x98908a)
      }
      f.box('cement',middle,y+.0014,(a%2?-.311:.311),len-.002,.002,.006,0x766f65);
      for(let d of [-1,1])f.box('cement',middle,y-.039,.926*d,len-.002,.089,.119,0xe5e4df)
    }
    k.ramp(...P(f,start),...P(f,finish),1.88,y0+rise*.5,y1+.016);
    if(landing)k.ramp(...P(f,finish),...P(f,stop),1.88,y1+.016,y1+.016);
    for(let side of [-1,1]){
      const d=side*.912;
      const post=(t,h)=>{
        f.box('rail',t,h+.384,d,.044,1.063,.046,dark);
        f.box('rail',t,h+.004,d,.109,.021,.111,0x554f49)
      };
      const rail=(u,v,h,g)=>{
        const length=v-u,m=(u+v)*.5,p=(h+g)*.5;
        const n=Math.ceil(length/1.76);
        for(let j=0;j<n;j++)post(u+length*j/n,h+(g-h)*j/n);
        for(let vY of [.161,.943])k.beam('rail',f.at(u,h+vY,d),f.at(v,g+vY,d),vY>.5?.026:.019,dark,1,10);
        f.solid(m,p+.477,d,length+.018,1.044+Math.abs(g-h),.072)
      };
      rail(start,finish,y0,y1);
      if(landing)rail(finish,stop,y1,y1);
      if(j===flights-1)post(stop,y1)
    }
    cursor=stop;y0=y1
 }
 k.ramp(...P(f,end),...P(f,end+.785),1.88,y0+.016,height(k,f,end+.785)+.013);
}
function bollard(k,x,z,a){
 const y=k.H(x,z),f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
 // Inverted truncated cones, with a narrow black anti-glare band beneath the cap.
 const pole=0x5a5e65;
 k.beam('rail',f.at(0,y-.128),f.at(0,y+.492),.063,pole,1.32,12);
 k.beam('diffuser',f.at(0,y+.486),f.at(0,y+.694),.084,0xe3e8e1,1.32,12);
 k.beam('rail',f.at(0,y+.685),f.at(0,y+.707),.115,0x2e3439,1,12);
 k.beam('rail',f.at(0,y+.706),f.at(0,y+.779),.119,pole,1,12);
 for(let s of [-1,1])for(let t of [-1,1])k.beam('rail',f.at(s*.058,y+.487,t*.058),f.at(s*.079,y+.697,t*.079),.006,pole);
 k.out.lights.push({x,y:y+.639,z,intensity:4.13,radius:4.82,c:0xffeac4});
 k.out.colliders.push({center:[x,y+.376,z],cylinder:[.793,.1]})
}
function active(x,z){
 return (x-556.3)**2+(z+409.5)**2>62&&layout.decks.every(d=>(x-d.x)**2+(z-d.z)**2>(d.r+.2)**2)
}
function dryleaf(k,x,z,r,y,a,c){
 const f=k.axis(x,z,x+Math.cos(a),z+Math.sin(a));
 let p=[];
 for(let [t,u] of [[-.365,.61],[.365,.61],[.365,-.61],[-.365,-.61]]){
    const [a,b]=P(f,r*t,r*u);p.push([a,(y??k.H(a,b))+.006,b])
 }
 k.face('mulch',...p,c,k.materials.leafUV(4))
}
function trailBorder(k,points,rng){
 for(let i=1;i<points.length;i++){
    const u=points[i-1],v=points[i],f=k.axis(...u,...v);
    if(f.L<.1)continue;
    const [mx,mz]=P(f,f.L*.5);if(!active(mx,mz))continue;
    k.nearby(mx,mz,()=>{
      const n=Math.ceil(f.L/2.34);
      for(let j=0;j<n;j++){
        const t0=f.L*j/n+.012,t1=f.L*(j+1)/n-.012;
        if(t1<=t0||!active(...P(f,(t0+t1)/2)))continue;
        for(let side of [-1,1]){
           const a=side*.794,b=side*.891;
           const pts=[];
           for(let [t,d] of [[t0,b],[t1,b],[t1,a],[t0,a]]){
              let [x,z]=P(f,t,d);
              pts.push([x,k.H(x,z)+.014,z])
           }
           if(side<0)pts.reverse();
           k.face('cement',...pts,k.tint(0xeee9dc,.73+rng()*.29),k.uv((t1-t0)/2.46,.092));
        }
        if(j>0){
           let pts=[];
           for(let [t,d] of [[t0-.019,.762],[t0-.008,.762],[t0-.008,-.762],[t0-.019,-.762]]){
             let [x,z]=P(f,t,d);
             pts.push([x,k.H(x,z)+.011,z])
           }
           k.face('cement',...pts,0x817c71,k.uv(.012,1.12))
        }
      }
    },1);
    k.nearby(mx,mz,()=>{
      for(let j=0;j<f.L*1.12;j++){
        const d=(rng()>.5?1:-1)*(.256+rng()*.626),[x,z]=P(f,f.L*rng(),d);
        if(active(x,z))dryleaf(k,x,z,.062+rng()*.091,null,TAU*rng(),k.tint(0xe5cda1,.75+rng()*.49))
      }
      for(let j=0;j<f.L*1.12;j++){
         const t=rng()*f.L,d=(1-2*(j%2))*(1.138+rng()*.932),[x,z]=P(f,t,d);if(!active(x,z))continue;
         const y=k.H(x,z)-.044,h=.108+rng()*.127;
         for(let a=0;a<3;a++){
            const s=rng()*TAU;
            let axis=k.axis(x,z,x+Math.sin(s),z+Math.cos(s));
            axis.side('botany',-h*.79,h*.79,y,y+h,0,k.tint(0xe1d9ad,.79+rng()*.37),k.materials.leafUV(5));
         }
      }
    },2)
 }
}
export function trails(k){
 let rng=rand(489);
 for(let [key,a,b] of routes.stairs){
   k.nearby((a[0]+b[0])/2,(a[1]+b[1])/2,()=>steps(k,a,b))
 }
 for(let [x,z,phi] of plants.bollards)k.nearby(x,z,()=>bollard(k,x,z,phi));
 for(let points of Object.values(routes.paths))trailBorder(k,points,rng);
 for(let q of layout.decks){
   k.nearby(q.x,q.z,()=>{
     for(let j=0;j<q.r*4;j++){
       let r=q.r*(.12+.848*Math.sqrt(rng())),a=TAU*rng();
       dryleaf(k,q.x+Math.cos(a)*r,q.z+Math.sin(a)*r,.113+rng()*.106,q.ground+.117,TAU*rng(),0xe3b77f)
     }
   },2)
 }
 for(let [i,title] of [[1,'东坡石阶'],[8,'白雀山游径'],[13,'麻坑窝山径']]){
   const [key,a,b]=routes.stairs[i],f=k.axis(...a,...b);
   let u=.311,v=f.L*.48,eye=height(k,f,u)+1.650,target=height(k,f,v)+1.202;
   k.spawn(title,f.at(u,eye,-.158),f.at(v,target),'拾级穿过荔枝林，继续沿步道前往林间平台。','景观')
 }
}
