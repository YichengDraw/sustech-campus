import fs from 'node:fs'
import { grow } from '../grow.js'
for(let q=0;q<2;q++){
 const {meshes}=grow(q)
 const out=[]
 let total=0
 for(const [p,a,i] of meshes){
  out.push(Buffer.from(new Uint32Array([p.length/3,i.length/3]).buffer),Buffer.from(p.buffer),Buffer.from(a.buffer),Buffer.from(Uint32Array.from(i).buffer))
  total+=p.length/3
 }
 fs.writeFileSync('mesh'+q+'.raw',Buffer.concat(out))
 console.log('Vertices:',total,meshes.slice(0,2).map(g=>[g[0].length/3,g[2].length/3]))
}
