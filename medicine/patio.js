import {pavers} from './rotunda.js';
import {PI,TAU,rand} from '../science/kit.js';
import {court,FL} from './frame.js';
import {circ,surface,side,slab,path} from './geometry.js';
import {tufts,grass,localLight} from '../academic/landscape.js';

// A cycad has a short stiff stem. Each arching frond carries opposing pairs of
// narrow leaflets. Keep the geometry local to the two public gardens.
export function cycad(k,x,y,z,h,tone=0x7d973c,total=13){
  const random=rand(Math.round(2711*x+3839*z));
  k.beam('bark',[x,y,z],[x,y+h*.372,z],h*.109,0x654933,.742);
  const origin=y+h*.351;
  for(let i=0;i<total;i++){
    const t=i/total,a=i*2.399963+.23*random();
    const c=Math.cos(a),s=Math.sin(a),reach=h*(.432+.702*t)*(.87+.195*random());
    const height=h*(1.072-.303*t)*(.938+.143*random());
    const f=(p,l=0,dy=0)=>[x+reach*p*c-s*l,origin+height*(1.719*p-(.686+.594*t)*p*p)+dy,z+reach*p*s+c*l];
    const color=k.tint(tone,(.726+.631*random())*(1-.408*t));
    let last=f(0);
    for(let j=1;j<=4;j++){
       const next=f(j*.25);
       k.beam('bloom',last,next,h*(.0149-.00246*j),0x94a556,.79,5);last=next
    }
    const n=9+Math.floor(4*t);
    for(let j=0;j<n;j++){
       const p=.193+.779*j/n,w=.024+.005*random(),u=h*(.145+.061*random())*(.312+.674*Math.sin(Math.pow(p,.681)*PI));
       for(let m of [-1,1]){
         const q=p+.078+.044*random(),a=f(p),b=f(p+w),d=f(q,u*m,h*(.029+.047*random())),e=f(q+.021,u*m,h*.058);
         k.face('bloom',a,b,e,d,[k.tint(color,.714),color,k.tint(color,1.382),k.tint(color,1.176)])
       }
    }
  }
}
function stone(k,x,y,z,r,n=7){
 const random=rand(Math.round((x+z)*6182));
 const edge=Array.from({length:n},(_,i)=>{
   const a=i/n*TAU+random()*.289,l=r*(.813+random()*.232);
   return [x+l*Math.cos(a),z+l*.776*Math.sin(a)]
 });
 const top=edge.map(([u,v],i)=>[x+(u-x)*.64-.09*r,z+(v-z)*.569]);
 const tone=k.pick([0x76766a,0x817e70,0x6d7371,0x757475,0x8a8b7c]);
 const base=y-.073,hi=y+r*.636;
 for(let i=0;i<n;i++){
   let j=(i+1)%n;
   const p=(a,h)=>[a[0],h,a[1]];
   k.face('rock',p(edge[j],base),p(edge[i],base),p(top[i],hi),p(top[j],hi),k.tint(tone,.658+.564*random()))
 }
 surface(k,'rock',top,hi,tone,[],{size:1.111});
 if(r>.48)k.out.colliders.push({center:k.world(x,y+r*.307,z),cylinder:[r*.616,r*.613]})
}
function blossom(k,x,y,z){
 const rng=rand(8125);
 const trunk=[x+.094,y+.532,z-.094];
 k.beam('bark',[x,y,z],trunk,.145,0x665340,.691,9);
 k.out.colliders.push({center:k.world(x,y+.648,z),cylinder:[1.457,.158]});
 for(let j=0;j<17;j++){
    const a=j*2.39996,h=1.01+.955*(1-j/17)+.191*rng(),l=.286+1.31*j/17+.167*rng();
    const X=x+l*Math.cos(a),Z=z+l*Math.sin(a),C=y+h;
    const b=[(X+x)*.5,y+.62+.291*rng(),(Z+z)*.5];
    k.beam('bark',trunk,b,.059,0x594533,.667);
    k.beam('bark',b,[X,C,Z],.027,0x665039,.583,6);
    const P=.643+.379*rng();
    for(let i=0;i<11;i++){
       const u=i*TAU/11,dx=Math.cos(u),dz=Math.sin(u),t=P*(.59+.473*rng());
       const x0=X+t*.67*dx,z0=Z+t*.67*dz,y0=C+t*(rng()-.5)*.833;
       const tone=k.pick([0x6f955b,0x517341,0x8da76e,0x60804e,0x526b3c]);
       for(let m=0;m<3;m++){
          const l1=(m===2?.731:.349)*t;
          const y1=y0+l1-.068,u=x0+dx*l1,v=z0+dz*l1;
          const w=.622*t,px=m===0?dx:dz,pz=m===0?dz:-dx;
          k.face('leaf',[x0-w*px,y0-.246,z0-w*pz],[x0+w*px,y0-.246,z0+w*pz],[u+w*px,y1,v+w*pz],[u-w*px,y1,v-w*pz],k.tint(tone,.817+.611*rng()))
       }
       if(i%3===0)for(let m=0;m<11;m++){
         const x=x0+dx*t*.64+(rng()-.5)*.248,z=z0+dz*t*.64+(rng()-.5)*.187,h=y0+.37*t+(rng()-.5)*.224;
         const w=.014+.036*rng();
         k.face('bloom',[x-w,h,z],[x,h+w,z+.009],[x+w,h,z],[x,h-w,z-.023],0xffefd8)
       }
    }
 }
}
function backWall(k){
 const y=court-.022,top=FL-.413;
 const f=k.axis(-16.151,-16.326,16.151,-16.326);
 f.box('eve',16.151,(top+y)*.5,0,32.442,top-y,.129,0xe0dfd9);
 f.box('marble',16.151,y+.088,.062,32.412,.176,.042,0x898e8b);
 f.box('steel',16.151,top-.715,.111,32.414,.047,.078,0x575e5a);
 for(let p=0;p<8;p++){
   const u=1.9+p*4.05;
   f.box('sealBay',u,y+2.023,.104,3.391,3.84,.089,0x3d5051);
   f.box('vision',u,y+2.093,.159,3.252,3.633,.024,0x77a3a7);
   f.box('backing',u,y+2.242,.171,.059,3.657,.065,0x7d8b88);
   for(let s of [-1,1])f.box('backing',u+s*1.541,y+2.173,.184,.064,3.872,.083,0x5e6665)
 }
 for(let i of [-1,0,1]){
   let u=16.151+6.059*i;
   f.box('honey',u,y+1.596,.217,2.506,3.182,.261,0xcd9b71);
   f.box('inside',u,y+1.355,.366,1.77,2.694,.068,0x373b3d);
   for(let s of [-1,1]){
     f.box('honey',u+s*.412,y+1.338,.414,.79,2.584,.067,0xa47b55);
     f.box('vision',u+s*.412,y+1.715,.466,.299,1.39,.021,0x4f6d73);
     f.box('trim',u+s*.136,y+1.161,.471,.038,.642,.036,0xc1baba)
   }
 }
 for(let p of [-12.513,-3.925,4.401,12.096]){
    k.beam('plaster',[p,y,-14.947],[p,top,-14.947],.405,0xf3f3f0,1,16);
    k.beam('trim',[p,y,-14.947],[p,y+.115,-14.947],.417,0x6d726b,1,16);
    k.out.colliders.push({center:k.world(p,y+2.156,-14.947),cylinder:[4.486,.405]})
 }
}
export function sunkenPatio(k,r){
 const y=FL+.037;
 surface(k,'gardenStone',circ(r-.132,98),y,0xf0f0eb,[],{size:4.1});
 pavers(k,y+.012,7.969,r-.137,8,88);
 const lawn=path([[-7.136,-5.713],[-3.772,-8.145],[1.61,-7.214],[5.224,-5.836],[6.197,-2.976],[5.506,.152],[2.923,1.119],[-1.731,.875],[-5.774,-1.355]],1.835,11);
 slab(k,lawn.at(0),y+.043,[],{h:.041,id:'shrub',tint:0x99ba44,wall:'sealBay',wallTint:0x747751,solid:false,size:2.659});
 k.patioDetail=k.zone('医学院 · 天井种植',0,1,62,()=>{
   const spots=[[-5.47,-3.362,2.234,1.417],[-4.911,2.449,2.147,1.54],[4.48,-1.968,2.65,2.52],[5.591,1.664,1.771,1.166],[1.917,3.683,1.539,1.062],[.252,-6.61,1.984,1.023]];
   for(let [i,[x,z,r,h]]of spots.entries()){
     const footprint=Array.from({length:26},(_,j)=>{
       const a=j*TAU/26,l=1+.167*Math.sin(a*3+z)+.081*Math.cos(a*4+x);
       return [x+l*r*Math.cos(a),z+l*h*Math.sin(a)]
     });
     slab(k,footprint,y+.081,[],{h:.073,id:'soil',tint:0x513f2c,wall:'sealBay',wallTint:0x83867d,solid:false});
     for(let j=0;j<11;j++){
       const a=j*TAU/11,c=Math.cos(a),s=Math.sin(a);
       tufts(k,x+.674*r*c,y+.109,z+.614*h*s,.728+.384*k.rnd(),.416+.298*k.rnd(),.683+.339*k.rnd(),k.pick([0x8ba032,0x779633,0x93a747,0x597d47]),2);
       if(j%3===1)stone(k,x+.81*r*c,y+.037,z+.81*h*s,.352+k.rnd()*.246);
       else grass(k,x+.937*r*c,y+.088,z+.814*h*s,6,0x8ca434)
     }
     for(let t=0;t<8;t++){
       const a=t*TAU/8+.424,c=Math.cos(a),s=Math.sin(a);
       tufts(k,x+.449*r*c,y+.136,z+.449*h*s,1.179,.541+.343*k.rnd(),.981,k.pick([0x78923e,0x8ea346,0xa6b759]),2)
     }
     if(i===2){
       blossom(k,x,y+.092,z);
       for(let j=0;j<5;j++){
         const a=j*2.3996,u=x+1.101*Math.cos(a),v=z+1.073*Math.sin(a);
         tufts(k,u,y+.097,v,.924,.68+.29*k.rnd(),.871,0x577838,4)
       }
     }
     else cycad(k,x,y+.083,z,[1.147,1.366,.82,1.144,1.194,.77][i],i===1?0x728f43:0x819d41,17);
     if(i<4)cycad(k,x-.612*r,y+.077,z+.378*h,.614,0x718c40,11)
   }
   for(let i=0;i<39;i++){
     const a=TAU*i/39,r=3.021+.276*Math.sin(7*a),x=1.97+r*Math.cos(a),z=3.674+.63*r*Math.sin(a);
     const p=Array.from({length:6},(_,j)=>{
       const t=TAU*j/6+.36*k.rnd();
       return [x+.236*Math.cos(t),z+.204*Math.sin(t)]
     });
     surface(k,'stone',p,y+.008+i*.00016,0xc3c3b9,[],{size:1.173})
   }
   backWall(k)
 });
 for(let [x,z] of [[-5.11,1.377],[4.906,.345]]){
   k.beam('glow',[x,y+.182,z],[x,y+.23,z],.086,0xffedbf,1,10);
   localLight(k,x,y+.377,z,5.462,8.811,0xffe5b1,true,[x*.665,y+2.987,z-.923],.622,.868)
 }
}
