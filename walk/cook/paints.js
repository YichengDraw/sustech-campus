async function extractPaints(vault,assets) {
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d',{willReadFrequently:true})
  const bytes=[],entries=[];let offset=0,total=0,start=true
  const flush=async()=>{
    if(!bytes.length)return
    await vault('paint.bin',new Blob(bytes),!start)
    start=false;bytes.length=0;total=0
  }
  for(const [i,a] of assets.entries()) {
    const f=Math.min(1,Math.max(a.width,a.height)>3200?1536/Math.max(a.width,a.height):896/Math.max(a.width,a.height));
    sheet.width=Math.max(1,Math.round(a.width*f));sheet.height=Math.max(1,Math.round(a.height*f));
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(a,0,0,sheet.width,sheet.height)
    const blob=await new Promise(ok=>sheet.toBlob(ok,'image/png'))
    bytes.push(blob);entries.push([offset,blob.size]);offset+=blob.size;total+=blob.size
    if(total>=8e6)await flush()
  }
  await flush()
  return entries
}
