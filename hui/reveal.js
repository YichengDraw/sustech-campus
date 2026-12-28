// The teaching rooms share the shell's measured window pattern. Use its
// actual cuts for the exposed jambs, sills and interior finish.
import {PI} from '../center/kit.js';
import {frame} from '../gym/frame.js';
export function windowReveal(q,kind='plaster'){
 const {k,w,L,B:b,Y,r}=q;
 const colour=kind==='plaster'?0xe3e3df:0xc5a472;
 function panel(f,x,X,y,t,z){
  if(X-x<.005||t-y<.006)return;
  f.ctr((x+X)/2,(t+y)/2,z,X-x,t-y,.034,colour,kind==='plaster'?'lining':'wood');
  if(kind==='oak'){
   const n=Math.round((X-x)/.052);
   for(let i=0;i<n;i++)f.ctr(x+(i+.42)*(X-x)/n,(t+y)/2,z+.018,.005,t-y,.005,0x745a38,'trim');
  }
 }
 function face(f,a,u,U,cuts,z,o){
  let prev=u;
  for(const t of cuts){
   let x=Math.max(u,t.l+a),X=Math.min(U,t.r+a);
   if(x>=U||X<=u)continue;
   const y=b+t.sy-.027,hi=y+t.wh;
   panel(f,prev,x,b,Y,z);panel(f,x,X,b,y,z);panel(f,x,X,hi,Y,z);
   f.ctr((x+X)/2,y,z-.027,X-x+.054,.026,.217,0xd4d2c6,'trim');
   for(let j of [x,X])f.ctr(j,(y+hi)/2,z-.036,.025,hi-y,.133,0xe1dfd4,'lining');
   prev=X;
  }
  panel(f,prev,U,b,Y,z);
  f.ctr((u+U)/2,b+.071,z+.016,U-u,.138,.039,kind==='oak'?0x5e4b40:0x9a9588,'trim');
 }
 const ext=frame(k,q.p(-w,0),q.a+PI/2);
 const cuts=r.outerCuts.map(t=>({...t,l:r.l-t.r,r:r.l-t.l})).sort((a,b)=>a.l-b.l);
 face(ext,0,-L+.043,-.119,cuts,.008);
 if(r.type==='flow'){
  const back=frame(k,q.p(0,L),q.a+PI);
  const rear=r.endCuts.map(t=>({...t,l:-t.r,r:-t.l})).sort((a,b)=>a.l-b.l);
  face(back,-w-1.743,-w,w,rear,.027);
 }
}

