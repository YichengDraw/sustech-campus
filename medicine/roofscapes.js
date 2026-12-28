import {edge,surface,slab,inside} from './geometry.js';
import {tree,grass,tufts} from '../academic/landscape.js';
import {TAU,PI,rand} from '../science/kit.js';
import {skyCourt as base} from './frame.js';

// East of the south-west wing, the glazed monitor follows the edge of the
// lower gallery. The end points are an estimate from the September photograph.
const a=edge([-19.664,12.713],[-10.379,38.807]),width=1.997;
export const skylight=[a.at(0,-width*.5),a.at(0,width*.5),a.at(a.L,width*.5),a.at(a.L,-width*.5)];
export function monitor(k){
 const y=base-.015,w=width*.5,len=a.L,mid=len*.5;
 const f=k.axis(...a.p,...a.q);
 const rail=0x5a6c72,stone=0xdde1db;
 const pane=(s,u,x,z,h0,h1,mat,tint)=>{
   k.face(mat,f.at(s,h0,x),f.at(s,h1,z),f.at(u,h1,z),f.at(u,h0,x),tint)
 };
 // Concealed curb, dark neoprene edge and the continuous aluminium shoes.
 for(let d of [-1,1]){
   const u=d*(w+.063);
   f.box('backing',mid,y-.013,u,len+.339,1.111,.144,stone);
   f.box('rail',mid,y+.535,u,len+.359,.132,.167,rail);
   f.box('sealBay',mid,y+.612,u,len+.369,.027,.175,0x8c9b9f)
 }
 for(let u of [-.048,len+.048]){
   f.box('backing',u,y-.011,0,.124,1.089,width+.141,stone);
   f.box('steel',u,y+.529,0,.154,.125,width+.213,rail)
 }
 const bays=18;
 for(let j=0;j<bays;j++){
   let s=j*len/bays,h=(j+1)*len/bays;
   for(let d of [-1,1]){
     const x=d*w,lo=y+.604,hi=y+.791;
     const tint=j%5===4?0x73aeae:0x91b9bd;
     pane(s+.025,h-.025,x,0,lo,hi,'window',tint);
     for(const sign of [1,-1]){
       const t=s+sign*.031;
       k.face('sealBay',f.at(t,lo,x),f.at(t,hi,0),f.at(t,hi-.117,0),f.at(t,lo-.117,x),0x354246)
     }
     pane(s-.032,s+.032,x,0,lo+.014,hi+.014,'rail',rail)
   }
 }
 f.box('rail',mid,y+.779,0,len+.071,.137,.086,rail);
 f.box('trim',mid,y+.855,0,len+.154,.026,.091,0xb2c2ca);
 for(let u of [0,len]){
   k.face('rail',f.at(u,y+.593,-w),f.at(u,y+.823,0),f.at(u,y+.593,w),f.at(u,y+.593,w),rail)
 }
 // The glazing has no walking surface. A single curb collider follows it.
 f.solid(mid,y+.369,0,len+.113,.788,width+.214)
}
export function edging(k,f,y,i){
 const rng=rand(i*3847+831),boundary=f.at(-.231);
 const xs=boundary.map(p=>p[0]),zs=boundary.map(p=>p[1]);
 const minX=Math.min(...xs),minZ=Math.min(...zs);
 const limitW=Math.max(...xs),limitD=Math.max(...zs);
 for(let x=minX+.32;x<limitW;x+=.891)for(let z=minZ+.29;z<limitD;z+=.808){
    let u=x+.372*(rng()-.5),v=z+.397*(rng()-.5);
    if(!inside([u,v],boundary))continue;
    const tone=i===3&&x>minX+1.5?.5+.5*Math.sin((x-z)*.448):rng();
    const h=.391+.387*tone+.216*rng(),m=tone>.773?0x7b8c35:tone>.39?0x648a41:0x598245;
    tufts(k,u,y+.301,v,1.158,h,1.06,m,2);
    if(rng()>.78)grass(k,u,y+.463,v,9,0xafb64d)
 }
 for(const e of f.edges){
   const n=Math.ceil((e.end-e.start)/.612);
   const red=e.i===1||e.i===2&&i%2;
   for(let j=0;j<n;j++){
     const [x,z]=e.at(e.start+(e.end-e.start)*(j+.5)/n,-.436);
     tufts(k,x,y+.298,z,.854,.37+rng()*.15,.856,red?0x914632:0x99ac4d,2)
   }
   const plot=k.axis(...e.at(e.end,.109),...e.at(e.start,.109));
   plot.box('marble',plot.L*.5,y+.049,0,plot.L,.018,.123,0x777968);
 }
}
export function planting(k,y){
 // Two small raised beds carry the low multi-stem trees in the opposing view.
 for(let [x,z,h,j]of [[13.473,-12.027,3.175,3],[-9.811,32.189,3.116,2],[12.17,17.651,2.769,3]]){
   tree(k,x,z,h,j,.818,y+.26,true,false)
 }
}
export function fanDeck(k,h){
 const x=-2.143,z=-19.468,y=h+.864;
 for(let s of [-1,1]){
   k.box('steel',x+1.215*s,y+.142,z,.197,.281,2.456,0xb3bcba);
   k.box('sealBay',x+1.215*s,y+.312,z,.238,.057,2.214,0xa0acad)
 }
 k.box('sealBay',x,y+.769,z,3.861,.868,1.982,0x718284);
 for(let s of [-1,1]){
   for(let q=0;q<10;q++)k.box('steel',x,y+.401+q*.0786,z+s,3.826,.027,.061,0x9aa5a5);
   for(let j of [-1,0,1])k.box('steel',x+1.857*j,y+.757,z+s,.094,.842,.058,0xbfc9c5)
 }
 k.box('trim',x,y+1.256,z,4.049,.117,2.116,0xbcc8c6);
 k.box('steel',x,y+1.325,z,3.947,.031,2.028,0xd4dddd);
 k.box('steel',x+.821,y+.285,z-.731,.127,.477,.151,0xccd4d3)
}
