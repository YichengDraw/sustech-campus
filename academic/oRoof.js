import {mid} from './fabric.js';
import {admin,oriented} from './frame.js';
import {roof,rafter} from './roofs.js';
import {Y0,northwest,northeast,southWest,southEast} from './officeData.js';

// Four folded corner planes in 2Cb, with the inner gutter below each projecting corner.
export const roofs=[
 {corner:[-3.832,-3.891],ridge:[19.194,19.261],outer:[-1.206,19.274],flat:[36.427,-1.267],eave:[36.427,19.275],low:Y0+18.034,high:Y0+20.402,box:northwest},
 {corner:[74.173,-3.891],ridge:[51.291,19.262],outer:[71.667,19.274],flat:[42.613,-1.278],eave:[42.613,19.275],low:Y0+14.115,high:Y0+16.519,box:northeast},
 {corner:[-3.821,50.838],ridge:[19.156,27.931],outer:[-1.186,27.923],flat:[19.153,48.352],eave:null,low:Y0+14.164,high:Y0+16.47,box:southWest},
 {corner:[74.191,50.838],ridge:[51.262,27.935],outer:[71.662,27.931],flat:[25.071,48.356],eave:[25.071,27.931],low:Y0+11.166,high:Y0+12.493,box:southEast}
];
for(let q of roofs){
 const [a,b]=q.corner,[c,d]=q.ridge;
 q.height=(x,z)=>q.high+(q.low-q.high)*Math.min((x-a)/(c-a),(z-b)/(d-b));
 q.band=(x,z)=>q.high+(q.low-q.high)*((z-b)/(d-b))
}
export function officeRoofs(K,far=false){
 const k=oriented(K,admin);
 for(let q of roofs){
   const {height,corner,outer,ridge,flat,eave,band}=q;
   roof(k,[corner,outer,ridge],height,{lod:far,color:0x6f7783,th:.473,direction:1,trim:[2]});
   roof(k,eave?[corner,ridge,eave,flat]:[corner,ridge,flat],height,{lod:far,color:0x667487,th:.473,trim:[0]});
   if(far)continue;
   rafter(k,...corner,...ridge,(x,z)=>height(x,z)+.083,.145,.079,0x727982,'lock');
   const [x,z,u,v]=q.box;
   for(let p of [[x,z,u,z],[u,z,u,v],[u,v,x,v],[x,v,x,z]]){
     const [a,b,c,d]=p,f=k.axis(a,b,c,d);
     const n=Math.max(2,Math.round(f.L/1.411));
     for(let j=0;j<n;j++){
       const X=j/n,U=(j+1)/n;
       const start=[a+(c-a)*X,b+(d-b)*X],end=[a+(c-a)*U,b+(d-b)*U];
       const h0=height(...start)-.316,h1=height(...end)-.316;
       const bottom=q.low-.773;
       const P=j*f.L/n,Q=(j+1)*f.L/n;
       if(Math.min(h0,h1)>bottom){
         K.face('eve',f.at(P,bottom,.043),f.at(Q,bottom,.043),f.at(Q,h1,.043),f.at(P,h0,.043),0x4e4c48,k.uv((Q-P)/5.4,(h0-bottom)/5.4));
         K.face('eve',f.at(Q,bottom,-.011),f.at(P,bottom,-.011),f.at(P,h0,-.011),f.at(Q,h1,-.011),0x675b4a)
       }
     }
   }
 }
}
