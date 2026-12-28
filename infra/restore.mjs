import {readFileSync as read, writeFileSync as write, mkdirSync,existsSync} from 'node:fs';
import {dirname} from 'node:path';
import {unzipSync} from 'fflate';

const paths=JSON.parse(read('infra/files.json'));
const files=JSON.parse(read('docs/packs/index.json'));
const archive=Buffer.concat(files.map(([name,size])=>{
 const b=read('docs/packs/'+name);
 if(b.length!==size) throw Error('Incomplete file: '+name);
 return b;
}));
let count=0;
for(const [name,bytes] of Object.entries(unzipSync(archive))){
 const path=paths[name];
 if(!path||path.includes('..')||path.startsWith('/'))throw Error(name);
 if(existsSync(path))continue;
 mkdirSync(dirname(path),{recursive:true});
 write(path,bytes,{flag:'wx'});count++;
}
console.log('Restored',count,'files. Existing files were kept.');
