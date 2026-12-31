// Called from the same project root as the campus mesh export.
import { readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { entries, rooms, inside, westApron } from './halls.js'
import { encode } from './encode.mjs'
const [, , executable = 'bake/paths/libraries', target = 'docs/walk/paths'] = process.argv
const source = join(dirname(executable), 'rooms.tsv')
const { objects } = JSON.parse(readFileSync('bake/shapes.json'))
const doors = []
objects.forEach((o, i) => {
  if (o.path.some(name => name === '琳恩图书馆正门' || name === '一丹图书馆正门')) doors.push(String(i))
})
execFileSync(executable, [source, ...doors], { stdio: 'inherit' })
mkdirSync(target, { recursive: true })

const W=416, H=1796, X=-218.76, Z=-39.96, S=.16
const grid = new Uint16Array(W*H)
const node = (x,z) => Math.round((z-Z)/S)*W + Math.round((x-X)/S)
const xAt = i => X + i%W * S
const zAt = i => Z + Math.floor(i/W) * S
// Open leaves still block lateral motion alongside each entrance.
const gap = (a,b,w,u,l) => {
  const t = Math.min(1, Math.max(0, ((a-w)*u+b*l)/(u*u+l*l)))
  return Math.hypot(a-w-u*t,b-l*t)-.047
}
for (const line of readFileSync(source, 'utf-8').trim().split('\n')) {
  const [i,y,mm] = line.split(' ').map(Number)
  if (!y) continue
  const x=xAt(i), z=zAt(i)
  if (!inside(x,z) && !westApron(x,z,1.38) && !(z>=-12.14 && z<=-9.52 && Math.abs(x+194.5)<=3.02) &&
      !(x<=-175.59 && x>=-179.17 && Math.abs(z-230.962)<=2.6)) continue
  let d=mm/1000
  if (z<0) d=Math.min(d,gap(Math.abs(x+194.5),z+12.14,1.36,.042,1.35))
  else d=Math.min(d,gap(Math.abs(z-230.962),x+175.59,1.37,-.115,1.35))
  if (d < .367) continue
  const grade=d<.415?5:d<.48?4:d<.57?3:d<.72?2:1
  grid[i]=y|(grade<<12)
}
const reach=new Uint8Array(grid.length), queue=[]
for (const point of Object.values(entries)) {
  const n=node(point.x,point.z)
  if (!grid[n]) throw Error('Missing shared exterior landing')
  queue.push(n); reach[n]=1
}
for (let o=0;o<queue.length;o++) {
  const n=queue[o]
  for (const i of [n-1,n+1,n-W,n+W]) if(grid[i]&&!reach[i]) {
    reach[i]=1; queue.push(i)
  }
}
for (let i=0;i<grid.length;i++) if(!reach[i]) grid[i]=0
for (const [id, , , x, z] of rooms) if (!grid[node(x, z)]) throw Error('Inaccessible room ' + id)
encode('halls',grid,W,Buffer.alloc(0),{W,H,X,Z,S,weights:[0,10,11,13,17,22],unit:.01,poi:[]},target)
