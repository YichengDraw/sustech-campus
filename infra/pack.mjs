// Standard, flat ZIP32, without path or timestamp variation between builds.
// Reuse unchanged deflate payloads from the previous development archive.
import {crc32,deflateRaw} from 'node:zlib';
import {readFileSync,existsSync} from 'node:fs';
import {promisify} from 'node:util';
const compress=promisify(deflateRaw);
function index(file){
 const rows=new Map();
 if(!existsSync(file))return rows;
 const b=readFileSync(file);
 for(let i=0;i+30<=b.length&&b.readUInt32LE(i)===0x04034b50;){
  const flags=b.readUInt16LE(i+6),method=b.readUInt16LE(i+8);
  if(flags&9||method!==0&&method!==8)break;
  const crc=b.readUInt32LE(i+14),len=b.readUInt32LE(i+18),size=b.readUInt32LE(i+22);
  const a=i+30,e=a+b.readUInt16LE(i+26),p=e+b.readUInt16LE(i+28);
  if(p+len>b.length)break;
  rows.set(b.toString('utf8',a,e),{crc,method,size,raw:b.subarray(p,p+len)});
  i=p+len
 }
 return rows
}
export async function archive(files){
 const previous=index('site/sent.zip');
 const rows=Object.entries(files).map(([key,[data,options]])=>{
  const name=Buffer.from(key,'utf8'),size=data.length,method=options.level?8:0,crc=crc32(data),entry=previous.get(key);
  let raw=!method?data:entry&&entry.method===method&&entry.size===size&&entry.crc===crc?entry.raw:null;
  return {name,data,size,method,crc,raw}
 });
 let todo=rows.filter(b=>!b.raw).sort((a,b)=>a.size-b.size);
 const changed=todo.length;
 async function next(){
  while(todo.length){
   const b=todo.pop();
   b.raw=await compress(b.data,{level:5})
  }
 }
 await Promise.all(Array.from({length:4},next));
 const blocks=[],central=[];
 let offset=0,length=0;
 for(let {raw,name,size,crc,method} of rows){
  const head=Buffer.alloc(30+name.length);
  head.writeUInt32LE(0x04034b50);head.writeUInt16LE(20,4);head.writeUInt16LE(0x800,6);
  head.writeUInt16LE(method,8);head.writeUInt16LE((46<<9)|(12<<5)|26,12);
  head.writeUInt32LE(crc,14);head.writeUInt32LE(raw.length,18);head.writeUInt32LE(size,22);
  head.writeUInt16LE(name.length,26);name.copy(head,30);
  const item=Buffer.alloc(46+name.length);
  item.writeUInt32LE(0x02014b50);item.writeUInt16LE(20,4);
  head.copy(item,6,4,30);item.writeUInt32LE(offset,42);name.copy(item,46);
  central.push(item);length+=item.length;
  blocks.push(head,raw);offset+=head.length+raw.length
 }
 const end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(rows.length,8);end.writeUInt16LE(rows.length,10);
 end.writeUInt32LE(length,12);end.writeUInt32LE(offset,16);
 console.log('archive',rows.length,'files',changed,'new payloads',Math.round(offset/1048576),'MiB');
 return Buffer.concat([...blocks,...central,end],offset+length+22)
}

