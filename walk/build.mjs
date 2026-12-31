import {revision} from './version.mjs'
import {build} from 'esbuild'
import fs from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,dirname} from 'node:path'
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const htmlPath=resolve(root,'docs/index.html')
const html=await fs.readFile(htmlPath,'utf8')
const current=html.replace(/(walk\/(?:banyan\.pack|main\.js)\?v=)\d+/g,(_,url)=>url+revision)
if(html!==current)await fs.writeFile(htmlPath,current)
const cfg={absWorkingDir:root,bundle:true,charset:'utf8',format:'iife',legalComments:'inline',
  target:['es2020','safari15'],minify:true,logLevel:'warning',define:{__WALK_DEV__:String(process.argv.includes('--dev'))}}
await Promise.all(['main','decoder'].map(name=>
  build({...cfg,entryPoints:['walk/'+name+'.js'],outfile:'docs/walk/'+name+'.js'})))
const paths=['world/world.json','world/plan.bin','world/hills.bin','paths/surface.bin','green/roots.webp','avatar/walk.bin']
await Promise.all(paths.map(p=>fs.access(resolve(root,'docs/walk',p))))


// The spawn area fits in one HTTP round trip, even on a cold cache. Individual
// files are retained for neighbours, contributor builds and a failed batch.
const {gzipSync}=await import('node:zlib')
const dir=resolve(root,'docs/walk')
const manifest=JSON.parse(await fs.readFile(resolve(dir,'world/world.json')))
const wanted=['paths/surface.bin','world/plan.bin','world/hills.bin','world/world.json','world/waters.bin','green/shade/index.json']
for(const [level,i,j] of manifest){
  const width=level?64:128
  const d=Math.hypot(Math.max(0,Math.abs((i+.5)*width+187.14)-width/2),Math.max(0,Math.abs((j+.5)*width-83.52)-width/2))
  if(d<[19,13,5][level])wanted.push('world/'+level+'_'+i+'_'+j+'.bin')
}
const binary=await Promise.all(wanted.map(async name=>{
  const content=await fs.readFile(resolve(dir,name))
  return name.endsWith('.json')?gzipSync(content,{level:9}):content
}))
const index=Buffer.from(JSON.stringify(wanted.map((n,i)=>[n,binary[i].length]))+'\n')
await fs.writeFile(resolve(dir,'banyan.pack'),Buffer.concat([index,...binary]))
