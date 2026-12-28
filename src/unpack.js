import {unzipSync} from 'fflate';

// Workers receive only the compressed bytes for one member. Transfer the
// result back to avoid copying the 140 MB landscape fields through JS twice.
function rawReader(){
 self.onmessage=async ({data:[bytes,size]})=>{
  try{
   const stream=new DecompressionStream('deflate-raw');
   const input=stream.writable.getWriter();
   const result=new Uint8Array(size);
   let n=0;
   const pump=async()=>{
    const out=stream.readable.getReader();
    for(;;){
     const chunk=await out.read();
     if(chunk.done)return;
     result.set(chunk.value,n);n+=chunk.value.length;
    }
   };
   const push=async()=>{
    for(let i=0;i<bytes.byteLength;i+=262144)await input.write(bytes.subarray(i,i+262144));
    await input.close();
   };
   await Promise.all([pump(),push()]);
   if(n!==size)throw new Error('Unexpected uncompressed length');
   self.postMessage(result,[result.buffer])
  }catch{self.postMessage(null)}
 };
}

async function decodePool(items,out){
 const count=Math.min(6,Math.max(1,(navigator.hardwareConcurrency||4)-2),items.length);
 if(count<2||!globalThis.Worker)return false;
 const processes=[];
 const src=URL.createObjectURL(new Blob(['(',rawReader.toString(),')()'],{type:'text/javascript'}));
 try{
  await Promise.all(Array.from({length:count},()=>new Promise((resolve,reject)=>{
   const w=new Worker(src);
   processes.push(w);
   w.onerror=e=>{e.preventDefault();reject()};
   w.onmessageerror=reject;
   function next(){
    if(!items.length){resolve();return}
    const {name,body,size}=items.pop();
    w.onmessage=({data})=>{
     if(!data){reject();return}
     out[name]=data;
     next();
    };
    const bytes=body.slice();
    w.postMessage([bytes,size],[bytes.buffer])
   }
   next()
  })));
  return true
 }catch{return false}
 finally{
  for(const w of processes)w.terminate();
  URL.revokeObjectURL(src);
 }
}

// The offline build holds a flat ZIP without scripts, URLs or network reads.
export async function nativeUnpack(bin){
 try{
  const u=new DataView(bin.buffer,bin.byteOffset,bin.byteLength),decoder=new TextDecoder();
  const items=[],out=Object.create(null);
  let i=0;
  while(u.getUint32(i,true)===0x04034b50){
   const flags=u.getUint16(i+6,true),method=u.getUint16(i+8,true);
   if(flags&9||method!==8&&method!==0)return unzipSync(bin);
   const len=u.getUint32(i+18,true),size=u.getUint32(i+22,true);
   const start=i+30,end=start+u.getUint16(i+26,true),p=end+u.getUint16(i+28,true);
   const name=decoder.decode(bin.subarray(start,end));
   if(!method)out[name]=bin.slice(p,p+len);
   else items.push({name,body:bin.subarray(p,p+len),size});
   i=p+len
  }
  if(!items.length||u.getUint32(i,true)!==0x02014b50)return unzipSync(bin);
  items.sort((a,b)=>a.size-b.size);
  if(await decodePool(items.slice(),out))return out;
  async function worker(){
   while(items.length){
    const {name,body,size}=items.pop();
    if(out[name])continue;
    const data=new Blob([body]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const buf=await new Response(data).arrayBuffer();
    if(buf.byteLength!==size)throw new Error(name);
    out[name]=new Uint8Array(buf)
   }
  }
  await Promise.all(Array.from({length:4},worker));
  return out
 }catch{return unzipSync(bin)}
}
