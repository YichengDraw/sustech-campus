// These three mesh families are part of the rendered outdoor scene, but
// they are absent from the terrain: brick lanes, raised curbs and hedges.
// Only read the small set of relevant meshes from the offline capture.
import { readFileSync, existsSync, openSync, readSync, closeSync } from 'node:fs'
import { join } from 'node:path'

export function streets(dir, { W, X, Z, S, polygon, cost, cm }) {
  const source = join(dir, 'shapes.json')
  if (!existsSync(source)) return
  const { objects, shapes, mats } = JSON.parse(readFileSync(source))
  const fd = openSync(join(dir, 'shapes.bin'), 'r')
  const data = ([at, n], Type = Float32Array) => {
    const bytes = Buffer.allocUnsafe(n * 4)
    if (readSync(fd, bytes, 0, bytes.length, at) !== bytes.length) throw Error('Incomplete street mesh')
    return new Type(bytes.buffer, bytes.byteOffset, n)
  }
  const penalty = new Uint8Array(cost.length)
  function mark(x, y, z, hedge) {
    const u = Math.round((x - X) / S), v = Math.round((z - Z) / S)
    const pad = hedge ? .58 : .34
    for (let a = u - 1; a <= u + 1; a++) for (let b = v - 1; b <= v + 1; b++) {
      const k = a + b * W
      if (!cost[k]) continue
      const dy = y - cm[k] / 100
      if (dy < -.15 || dy > (hedge ? 1.75 : .25)) continue
      if ((a * S + X - x) ** 2 + (b * S + Z - z) ** 2 <= pad * pad) {
        penalty[k] = Math.max(penalty[k], hedge ? 36 : 7)
      }
    }
  }
  for (const o of objects) {
    const name = o.path.join('/')
    const deck = name.includes('LTeachStreet-shape-salmon')
    const hedge = /桂树与灌木|沿岸枝叶|绿篱 · (侧枝|内叶|新梢)/.test(name)
    const curb = o.materials.some(k => mats[k].name === 'curb')
    if (!deck && !hedge && !curb) continue
    const geom = shapes[o.mesh], p = data(geom.p), instances = data(o.inst)
    const idx = geom.i ? data(geom.i, Uint32Array) : null
    for (let a = 0; a < instances.length; a += 15) {
      const m = instances.subarray(a, a + 12)
      function vertex(k) {
        const l = k * 3, x = p[l], y = p[l + 1], z = p[l + 2]
        return [x * m[0] + y * m[1] + z * m[2] + m[3],
          x * m[4] + y * m[5] + z * m[6] + m[7],
          x * m[8] + y * m[9] + z * m[10] + m[11]]
      }
      if (hedge) {
        for (let j = 0; j < p.length / 3; j++) mark(...vertex(j), true)
        continue
      }
      for (let j = 0; j < (idx ? idx.length : p.length / 3); j += 3) {
        const tri = [0, 1, 2].map(d => vertex(idx ? idx[j + d] : j + d))
        if (deck) {
          const y = Math.round(100 * tri[0][1])
          polygon(tri.map(([x, , z]) => [x, z]), i => {
            if (cost[i] && y > cm[i] && y - cm[i] <= 48) cm[i] = y
          })
        } else {
          for (let k = 0; k < 3; k++) {
            const [x, y, z] = tri[k], [u, v, w] = tri[(k + 1) % 3]
            const n = Math.max(1, Math.ceil(Math.hypot(u - x, w - z) / .28))
            for (let r = 0; r < n; r++) {
              const t = r / n
              mark(x + t * (u - x), y + t * (v - y), z + t * (w - z), false)
            }
          }
        }
      }
    }
  }
  closeSync(fd)
  for (let i = 0; i < cost.length; i++) if (cost[i] && penalty[i]) cost[i] = Math.min(200, cost[i] + penalty[i])
}
