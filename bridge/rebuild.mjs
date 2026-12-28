// Run in this folder with source/bridge.py and the package versions in README.md.
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readFileSync,writeFileSync} from 'node:fs';
import {buildSync} from 'esbuild';

process.chdir(fileURLToPath(new URL('./',import.meta.url)));
const read = p => readFileSync(p,'utf8');
const data = JSON.parse(process.argv[2] ? read(process.argv[2]) :
    execFileSync(process.env.PYTHON || 'python3',['-B','source/pack.py'],{encoding:'utf8',maxBuffer:16<<20}));
const bundle=buildSync({
    entryPoints:['source/main.mjs'], bundle:true, format:'iife',
    target:['es2021','safari16'], charset:'utf8', minify:true,
    legalComments:'inline', write:false
}).outputFiles[0].text;
const script = 'const bridgeArrays=' + JSON.stringify(data) + ';\n' + bundle;
const html=read('source/shell.html')
    .replace('<!--THREE_LICENSE-->',()=>'<!--\n'+read('LICENSE-three.txt')+'\n-->')
    .replace('/*INLINE*/',()=>script.replace(/<\/script/gi,'<\\/script'));
writeFileSync('../docs/bridge.html',html);
console.log(data.verts+' vertices, '+data.triangles+' triangles, '+data.boxes.length+' collision boxes. HTML '+Buffer.byteLength(html)+' bytes.');

