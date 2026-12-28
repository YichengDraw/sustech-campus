import {child,group,acUnit} from './model.js';

export function rackWall(q){
 for(const [u,y] of [[4.03,1.436],[10.262,1.534],[14.783,3.67],[15.846,3.67]]){
  acUnit(q,u,y,.229);
  q.beam(u+.427,y+.081,.522,u+.57,y+.102,.308,.025,0xc4bba9);
  q.beam(u+.57,y+.102,.308,u+.57,y+.456,.264,.025,0xc4bba9);
 }
 q.beam(3.548,2.311,.238,14.814,2.311,.238,.022,0xb6b1a5);
 for(const u of [3.548,9.642,14.814])q.beam(u,2.311,.238,u,3.974,.238,.021,0xaaa99f);
}

export function coveredBikes(f){
 const {k}=f,q=child(f,-9.431,-13.271,Math.PI);
 group(k,'cycles',()=>{
  for(const s of [-1,1]){
   q.ctr(0,.05,.11+s*1.159,8.558,.009,.057,0xddd5bd,'read');
   q.ctr(s*4.25,.05,.11,.055,.009,2.366,0xddd5bd,'read');
  }
 });
}
