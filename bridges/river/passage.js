// The 654856151 footway is separate from both carriageways and the cycle path.
// A culvert-shaped section joins the two ramps cut by weir.portals. The section
// dimensions and finish are inferred. The road, river and entrances stay intact.
import {T,D,H,addBox,spawn,standard} from '../../src/base.js';
import {Soup,Batch} from '../../src/geom.js';
import {stone} from './span.js';

const e0=[-488.66,377.736], bend=[-504.7,367.1], w0=[-516.22,351.27], floorY=19.025;
const length=(x,z)=>Math.hypot(x,z);
function unit(a,b){
 const x=b[0]-a[0],z=b[1]-a[1],l=length(x,z);
 return [x/l,z/l]
}
function plus(p,v,h){return [p[0]+v[0]*h,p[1]+v[1]*h]}
function normal(t){return [-t[1],t[0]]}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]}
function bisect(a,b){
 let f=1/(1+dot(a,b));
 return [f*(a[0]+b[0]),f*(a[1]+b[1])]
}
const t1=unit(e0,bend),t2=unit(bend,w0);
const mt=bisect(t1,t2);
const tneg=[-t2[0],-t2[1]];
const profile=[
 [plus(e0,t1,-.44),normal(t1)],[e0,normal(t1)],
 [plus(e0,t1,.64),normal(t1)], [bend,normal(mt)], [plus(w0,t2,-.64),normal(t2)],
 [w0,normal(t2)],[plus(w0,t2,.44),normal(t2)]
];
export function passageActive(){
 return H(-488.24,378.012)<19.48&&H(-516.54,350.824)<19.48;
}
function end(b,p,t,middle,outer,wall,floor){
 const n=normal(t),seg=[p,middle,outer],h=floorY;
 function at(idx,w,y){let a=plus(seg[idx],n,w);return [a[0],y,a[1]]}
 function sampled(idx,w,offset,fixed=false){
   const [x,y,z]=at(idx,w,0);
   return [x,idx===0&&fixed?h+offset:H(x,z)+offset,z]
 }
 // The ramp's two bends align with the breaklines in weir.portal_breaks.
 // Sample inside the cut so the triangular bank faces do not cover the ramp.
 let uv=0;
 for(let j=0;j<2;j++){
   const l=Math.hypot(seg[j+1][0]-seg[j][0],seg[j+1][1]-seg[j][1]);
   let grid=j?[0,.32,.64,1]:[0,.197,.598,1];
   function f(s,v){
     const a=at(j,v,0),b=at(j+1,v,0);
     let x=a[0]+(b[0]-a[0])*s,z=a[2]+(b[2]-a[2])*s;
     return [x,(s===0&&j===0?h:H(x,z))+.026,z];
   }
   for(let k=1;k<grid.length;k++){
    let i=grid[k-1],q=grid[k];
    const w=1.853;
    floor.quad(f(i,w),f(q,w),f(q,-w),f(i,-w),0xa5a293,(q-i)*l,3.72,uv,0);
    for(let sign of [-1,1]){
      // Continue the drainage channel all the way to the mouth of the ramp.
      const channel=(s,v)=>{const out=f(s,sign*v);out[1]+=.007;return out};
      floor.quad(channel(i,1.708),channel(q,1.708),channel(q,1.604),channel(i,1.604),0x575950,(q-i)*l,.104,uv,0);
      b.beam('white',channel(i,1.594),channel(q,1.594),.016,.026,0xa8a692,false)
    }
    uv+=(q-i)*l;
   }
 }
 const a=Math.atan2(-t[1],t[0]);
 const htop=H(p[0]+t[0]*.58,p[1]+t[1]*.58);
 b.box('white',...at(0,0,htop-.41),.328,.895,4.405,a,0xb5b6b0,false,true);
 b.box('white',...at(0,0,htop+.044),.404,.119,4.471,a,0xe9e5d6);
 b.box('darkMetal',...at(0,0,htop-.572),.352,.054,3.875,a);
 addBox(...at(0,0,htop-.364),.31,.82,4.392,a,{group:'header'});
 for(let s of [-1,1]){
   const v=1.84*s;
   const Ltop=i=>sampled(i,2.238*s,.084),low=i=>sampled(i,v,-.11,true);
   for(let j=0;j<2;j++){
     const a=low(j),b1=low(j+1),top=Ltop(j),top2=Ltop(j+1);
     const X=[a[0],top[1],a[2]],Z=[b1[0],top2[1],b1[2]];
     wall.quad(a,b1,Z,X,0xb2b3ac,2.,.6);
     wall.quad(X,Z,top2,top,0xdad6c7);
     b.beam('white',X,Z,.126,.182,0xd5d1c3);
     b.beam('tint',sampled(j,v-s*.091,.954,true),sampled(j+1,v-s*.091,.954,true),.044,.055,0x8a9292);
     let count=Math.ceil(Math.hypot(a[0]-b1[0],a[2]-b1[2])/1.76);
     for(let f=0;f<count;f++){
       let q=f/count;
       b.box('tint',a[0]+(b1[0]-a[0])*q-.091*s*n[0],a[1]+(b1[1]-a[1])*q+.564,a[2]+(b1[2]-a[2])*q-.091*s*n[1],.051,1.01,.048,0,0x8e9799);
     }
     if(j===1)b.box('tint',...sampled(2,v-s*.091,.465,true),.051,.96,.048,0,0x8e9799);
   }
   b.box('white',...at(0,s*1.998,(h+htop)*.5-.03),.437,htop-h+.13,.369,a,0x9e9f98);
 }
}
export function passage(m){
 const g=m.detail('大沙河 · 南科一路下穿步道',197);
 const b=new Batch(g.name,g);
 const floor=new Soup(),walls=new Soup(),roof=new Soup();
 let chain=0;
 for(let i=1;i<profile.length;i++){
   let [A,vA]=profile[i-1],[B,vB]=profile[i];
   const dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx);
   const P=(f,v,y)=>[A[0]+dx*f+(vA[0]+(vB[0]-vA[0])*f)*v,floorY+y,A[1]+dz*f+(vA[1]+(vB[1]-vA[1])*f)*v];
   function sheet(s,v0,h0,v1,h1,c,rep=1){
     s.quad(P(0,v0,h0),P(1,v0,h0),P(1,v1,h1),P(0,v1,h1),c,
       L/rep,Math.hypot(v1-v0,h1-h0)/rep,chain/rep,0)
   }
   sheet(floor,1.91,.013,-1.91,.013,0xa8a49a);
   for(let s of [-1,1]){
    let v=s*1.85;
    sheet(walls,v,-.09,v,.29,0x565b55);
    sheet(walls,v,.29,v,.88,0xa4a6a0);
    sheet(walls,v,.88,v,1.012,0x62787e);
    sheet(walls,v,1.012,v,2.188,0xbfc3b8);
    sheet(walls,v,2.188,v,2.464,0x8a8c82);
    b.beam('tint',P(0,v-.095*s,.965),P(1,v-.095*s,.965),.046,.054,0x879398,false);
    b.beam('ink',P(0,v-.2*s,.024),P(1,v-.2*s,.024),.019,.083,0xffffff,false);
    if(L>2){
      const count=Math.round(L/1.68);
      for(let j=0;j<count;j++){
       b.beam('tint',P(j/count,v,.922),P(j/count,v-.095*s,.955),.03,.043,0x879398,false);
       b.box('white',...P(j/count,v-.012*s,1.149),.018,2.242,.018,a,0x83877d,false,false);
      }
    }
   }
   if(i>1&&i<profile.length-1)sheet(roof,-1.89,2.392,1.89,2.392,0x999a8e);
   if(L>2){
    let count=Math.round(L/4.5);
    for(let j=0;j<count;j++){
     let f=(j+.5)/count;
     b.box('darkMetal',...P(f,0,2.335),1.022,.09,.186,a,0xffffff,false,false);
     b.box('lamp',...P(f,0,2.283),.968,.038,.13,a,0xffffff,false,false);
     const [x,y,z]=P(f,0,2.186);
     D.lights.push({x,y,z,radius:5.2,intensity:7.1,c:0xffedce,live:true});
    }
   }
   chain+=L;
 }
 end(b,e0,t1,[-485.7,379.7],[-478.05,381.47],walls,floor);
 end(b,w0,tneg,[-518.3,348.4],[-527.6,340.86],walls,floor);
 const pa=standard('桥下清水混凝土',0xffffff,.81,.023,{vertexColors:true,side:T.DoubleSide});
 for(let [s,k]of [[floor,stone('桥下条砖',.65,.28,.5)],[walls,pa],[roof,pa]]){
   let mesh=s.toMesh(k,s!==floor);g.add(mesh);D.colliders.push({mesh,group:'passage'});
 }
 b.flush();
 spawn('大沙河桥下步道',-486.4,H(-486.4,379.253)+1.665,379.253,-499.6,20.276,370.1,'风景',
   {desc:'沿河边步道下坡，从南科一路和绿道桥下穿行。'});
}
