// Split opaque surfaces into adjacent runs of the *same* index buffer in
// the decoding worker. Keep the glass last and in its original draw order.
const side=64, bins=side*side
const interleave=new Uint16Array(side)
for(let i=0;i<side;i++)for(let k=0;k<6;k++)interleave[i]|=(i>>k&1)<<(2*k)

// The last bin is for large triangles that span a whole street or facade.
// Mixing them with chairs and books would make every little box visible.
export function ranges(v,index,solid,indoor){
  const detailed=solid>=3*3600, pitch=indoor?512:2048
  const first=new Uint32Array(bins+3)
  if(detailed){
    const ids=new Uint16Array(solid/3)
    for(let k=0,j=0;k<solid;k+=3,j++){
      const a=index[k]*8,b=index[k+1]*8,c=index[k+2]*8
      const x0=v[a],x1=v[b],x2=v[c],z0=v[a+2],z1=v[b+2],z2=v[c+2]
      let block=bins
      if(Math.max(x0,x1,x2)-Math.min(x0,x1,x2)<pitch*2&&Math.max(z0,z1,z2)-Math.min(z0,z1,z2)<pitch*2){
        const x=Math.min(side-1,Math.max(0,Math.floor((x0+x1+x2)/(3*pitch))+32))
        const z=Math.min(side-1,Math.max(0,Math.floor((z0+z1+z2)/(3*pitch))+32))
        block=interleave[x]|interleave[z]<<1
      }
      ids[j]=block;first[block]+=3
    }
    let total=0
    for(let i=0;i<=bins;i++)first[i]=total+=first[i]
    const sorted=new index.constructor(solid)
    for(let k=solid-3,j=ids.length-1;k>=0;k-=3,j--){
      const offset=first[ids[j]]-=3
      sorted[offset]=index[k]
      sorted[offset+1]=index[k+1]
      sorted[offset+2]=index[k+2]
    }
    index.set(sorted)
  }
  first[bins+1]=solid
  first[bins+2]=index.length
  let count=0
  for(let i=0;i<=bins+1;i++)if(first[i+1]!==first[i])count++
  const batches=new Int32Array(8*(count+1))
  let at=8
  batches.fill(32767,0,3);batches.fill(-32768,3,6)
  for(let i=0;i<=bins+1;i++){
    const start=first[i],end=first[i+1]
    if(start===end)continue
    let loX=32767,loY=32767,loZ=32767,hiX=-32768,hiY=-32768,hiZ=-32768
    for(let j=start;j<end;j++){
      const p=index[j]*8,x=v[p],y=v[p+1],z=v[p+2]
      loX=Math.min(x,loX);loY=Math.min(y,loY);loZ=Math.min(z,loZ)
      hiX=Math.max(x,hiX);hiY=Math.max(y,hiY);hiZ=Math.max(z,hiZ)
    }
    batches[at]=loX;batches[at+1]=loY;batches[at+2]=loZ
    batches[at+3]=hiX;batches[at+4]=hiY;batches[at+5]=hiZ
    batches[at+6]=start;batches[at+7]=end
    for(let j=0;j<3;j++){
      batches[j]=Math.min(batches[j],batches[at+j])
      batches[j+3]=Math.max(batches[j+3],batches[at+j+3])
    }
    at+=8
  }
  return batches
}
