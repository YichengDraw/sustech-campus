// Compact positions for the mixed forest inferred along the public greenway.
export function trailForest(k,buf){
 if(!buf)return;
 let data=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);
 for(let i=0;i+6<data.byteLength;i+=7){
   let x=data.getInt16(i,true)*.04+500,z=data.getInt16(i+2,true)*.04-900;
   let t=data.getUint8(i+4),h=data.getUint8(i+5)/16,w=data.getUint8(i+6)/95;
   k.out.extraTrees.push([x,z,t,h,w,k.H(x,z)-.11])
 }
}
