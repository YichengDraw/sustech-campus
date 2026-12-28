import {q,sites,towers,edge} from './frame.js';
// Coarse views use a single closed roof, shaft and four low-cost facades. At
// ground level the balcony slabs and independently instanced windows take over.
function envelope(k,s,b){
 if(b.club){
   s.box(0,2.016,0,b.w,4.178,b.d,0x94a29d,'screen');
   s.box(0,4.29,0,b.w+.164,.344,b.d+.133,0xaaaaa1,'screen');
   return
 }
 const n=b.roof-b.upper;
 s.box(0,2.267,0,b.w-.134,4.534,b.d-.113,0xadafa8,'screen');
 s.box(0,b.roof+.081,0,b.w,.191,b.d,0xafb4b0,'screen');
 s.box(b.no%2?1.513:-1.074,b.roof+1.457,b.guest?-.91:1.5,8.286,2.948,b.guest?6.851:7.948,0xe8e5d9,'screen');
 for(let side=0;side<4;side++){
   k.scope(s.l,b.sides[side]).skin(0,b.upper+n/2,0,side%2?b.d:b.w,n,b.guest?0x8f8f8f:0xffffff,'skyline')
 }
}
export function skyline(k,layers){
 for(let l of layers)if(l.name.endsWith('中景'))l.reach=316;
 const remote=k.layer('公寓天际线',q,1e6,0,k.far);
 for(let b of towers){
  const c=b.base.sub(0,b.club?0:15,0);
  const l=k.layer(b.tag+' · 天际线',c,1e6,316);
  envelope(k,k.scope(l,b.base),b);envelope(k,k.scope(remote,b.base),b)
 }
 const data=[[-37.427,108.974,37.428,24.718,36.425],[-3.922,134.112,23.988,26.298,36.381],[-32.568,158.691,37.186,23.656,36.45],[-61.053,31.718,23.455,24.213,38.214],[-67.127,83.426,21.112,24.536,36.628],[-3.369,26.294,23.11,26.252,38.815],[-34.802,31.816,28.948,4.89,37.226]];
 for(let i=0;i<data.length;i++){
   const [x,z,w,d,y]=data[i],C=q.sub(x,35.42,z),l=k.layer('连廊天际线 '+i,C,1e6,316);
   for(let p of [remote,l]){
     const s=k.scope(p,q);
     s.box(x,y-.324,z,w,.65,d,i===0||i===2?0xc18c69:0xb6bab4,'screen');
     if(i!==1&&i!==4)s.box(x,y-2.24,z,w*.883,3.708,d*.899,0xa6a9a2,'screen')
   }
 }
}

