// Partition a single baked surface. Encoding is lossless: each 32-cell strip
// belongs to exactly one file. The outer payload reserves slots for the core.
import { readFileSync, mkdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { encode } from './encode.mjs'
import { unpack } from './unpack.js'
import { createPaths } from './index.js'

const [, , source, target, spec] = process.argv
const full = unpack(gunzipSync(readFileSync(source)))
const { W, H, X, Z, S, unit, weights, datums, strips, cells, packed, portals } = full
const rect = spec ? spec.split(',').map(Number) : [320, 2048, 512, 704]
const [left, top, width, height] = rect
if (rect.some(v => v % portals.size) || left < 0 || top < 0 ||
    left + width > W || top + height > H) throw Error('Expected a sector-aligned area')
const { poi } = await createPaths({ data: full })
const common = { W, H, X, Z, S, unit, weights, datums, portals }
const inside = i => i % W >= left && i % W < left + width &&
  i >= top * W && i < (top + height) * W

// Reuse the same gate order and pairwise travel costs as the full graph.
function localGraph() {
  const { count, size } = portals
  const cols = Math.ceil(W / size)
  const tile = i => Math.floor(i % W / size) + Math.floor(i / W / size) * cols
  const sets = Array.from({ length: cols * Math.ceil(H / size) }, () => [])
  const view = new DataView(packed.buffer, packed.byteOffset)
  const nodes = [], costs = []
  for (let j = 0; j < count; j++) {
    const code = view.getUint32(j * 4, true)
    const i = code & 0xffffff, other = i + (code >>> 24 ? W : 1)
    const keep = inside(i) && inside(other)
    if (keep) nodes.push(code)
    sets[tile(i)].push(keep)
    sets[tile(other)].push(keep)
  }
  let at = count * 4
  for (const list of sets) {
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      if (list[a] && list[b]) costs.push(packed[at])
      at++
    }
  }
  return {
    graph: Buffer.concat([Buffer.from(new Uint32Array(nodes).buffer), Buffer.from(costs)]),
    portals: { size, count: nodes.length }
  }
}

mkdirSync(target, { recursive: true })
const local = new Uint16Array(width * height), outer = new Uint16Array(W * H)
for (let id = 0; id < strips.length; id++) {
  if (!strips[id]) continue
  const i = id * 32, span = cells.subarray(strips[id], strips[id] + 32)
  if (inside(i)) local.set(span, Math.floor(i / W - top) * width + i % W - left)
  else outer.set(span, i)
}
const localData = localGraph()
const reserve = encode('surface', local, width, localData.graph, { ...common, poi, rect, portals: localData.portals }, target)
const rest = encode('rest', outer, W, packed, { ...common, reserve }, target)
if (reserve + rest !== full.blocks) throw Error('Strip count mismatch')
