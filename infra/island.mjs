// Decode each HTML block before parsing the next one. Never keep a DOM text node
// holding the entire city archive, including during local file:// playback.
export function* inlineArchive(archive){
 const stride=3*1024*1024;
 yield '<script>window.campusBytes=new Uint8Array('+archive.length+');window.decodeCell='+readBlock.toString()+';</script>';
 for(let k=0;k<archive.length;k+=stride){
  const data=archive.toString('base64',k,k+stride);
  yield '<script type="application/octet-stream">'+data+'</script><script>window.decodeCell('+k+')</script>'
 }
 yield '<script>delete window.decodeCell;</script>'
}
function readBlock(offset){
 const script=document.currentScript,node=script.previousElementSibling,raw=node.textContent,buf=window.campusBytes;
 if(buf.setFromBase64)buf.subarray(offset).setFromBase64(raw);
 else if(Uint8Array.fromBase64)buf.set(Uint8Array.fromBase64(raw),offset);
 else{
  const block=atob(raw);
  for(let k=0;k<block.length;k++)buf[offset+k]=block.charCodeAt(k);
 }
 node.remove();
 const v=Math.min(7,Math.ceil(7*(offset+raw.length*.75)/buf.length));
 document.getElementById('fill').style.width=v+'%';
 document.getElementById('loaded').textContent=String(v).padStart(2,'0')+'%';
 script.remove()
}
