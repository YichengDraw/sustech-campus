// node walk/paths/bake.mjs <snapshot directory> <surface.bin>
// A static derivative of the main scene, built offline. See README.md for the capture format.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync, gunzipSync } from 'node:zlib'
import { buildPortals } from './portals.mjs'
import { undergrowth } from './undergrowth.mjs'
import { streets } from './streets.mjs'
import { landmarks } from './landmarks.mjs'

const [, , dir, target] = process.argv
const read = (name, Type) => {
  const b = gunzipSync(readFileSync(join(dir, name + '.gz')))
  return new Type(b.buffer, b.byteOffset, b.byteLength / Type.BYTES_PER_ELEMENT)
}
const survey = JSON.parse(readFileSync(join(dir, 'static.json')))
const trees = JSON.parse(readFileSync(join(dir, 'green.json')))
const { nx: W, nz: H, x0: X, z0: Z, step: S } = survey
const cost = read('field', Uint8Array), cm = read('heights', Int16Array)
const ix = x => Math.round((x - X) / S), iz = z => Math.round((z - Z) / S)
const at = (x, z) => ix(x) + iz(z) * W
const xOf = i => X + i % W * S, zOf = i => Z + Math.floor(i / W) * S
const length = W * H
if (cost.length !== length || cm.length !== length || W % 32) throw Error('Unexpected raster size')

function polygon(ring, f) {
  const lo = Math.max(0, iz(Math.min(...ring.map(v => v[1]))))
  const hi = Math.min(H - 1, iz(Math.max(...ring.map(v => v[1]))))
  for (let r = lo; r <= hi; r++) {
    const z = Z + r * S, cuts = []
    let a = ring[ring.length - 1]
    for (const b of ring) {
      if ((a[1] > z) !== (b[1] > z)) cuts.push((z - a[1]) / (b[1] - a[1]) * (b[0] - a[0]) + a[0])
      a = b
    }
    cuts.sort((a, b) => a - b)
    for (let j = 1; j < cuts.length; j += 2) {
      const start = Math.max(0, Math.ceil((cuts[j - 1] - X) / S))
      const end = Math.min(W - 1, Math.floor((cuts[j] - X) / S))
      for (let x = start; x <= end; x++) f(x + r * W)
    }
  }
}

function crop() {
  const mask = new Uint8Array(length)
  polygon(survey.bounds, i => { mask[i] = 1 })
  polygon([[-49, 505], [-35, 498], [-18, 527], [-29, 531]], i => { mask[i] = 1 })
  // Keep the approaches to gates where paths straddle the property line.
  for (let c = 1; c <= 8; c++) {
    for (let i = W; i < length - W; i++) if (mask[i] === c) {
      if (!mask[i + 1]) mask[i + 1] = c + 1
      if (!mask[i - 1]) mask[i - 1] = c + 1
      if (!mask[i + W]) mask[i + W] = c + 1
      if (!mask[i - W]) mask[i - W] = c + 1
    }
  }
  for (let i = 0; i < length; i++) if (!mask[i]) cost[i] = 0
}

// library/index.js: Lynn Library has ramps on top of water that are separate
// from the triangulated terrain. Sample the deck, leaving space for both rails.
function lynn() {
  const outline = survey.buildings.find(b => b.k === '533170974').rings[0]
  const ox = Math.min(...outline.map(p => p[0])) + 44.4
  const oz = Math.max(...outline.map(p => p[1])) - 28.6
  polygon(outline, i => { if (cost[i]) cm[i] = 2265 })
  function bridge(x1, z1, x2, z2, width) {
    const dx = x2 - x1, dz = z2 - z1, d = Math.hypot(dx, dz)
    for (let r = iz(oz + Math.min(z1, z2) - width); r <= iz(oz + Math.max(z1, z2) + width); r++) {
      for (let c = ix(ox + Math.min(x1, x2) - width); c <= ix(ox + Math.max(x1, x2) + width); c++) {
        const i = r * W + c, x = xOf(i) - ox - x1, z = zOf(i) - oz - z1
        const along = (dx * x + dz * z) / d, across = Math.abs(dx * z - dz * x) / d
        if (along < -.32 || along > d + .32 || across > width / 2 - .62) continue
        cm[i] = 2220 + Math.round(45 * Math.max(0, Math.min(1, along / d)))
        cost[i] = across > width / 2 - 1.1 ? 18 : 10
      }
    }
  }
  bridge(-12.30, -42.82, -14.89, -27.06, 4.90)
  bridge(-14.203, 34.296, -15.25, 17.81, 4.70)
  bridge(-45.355, -19.018, -37.04, -13.82, 4.26)
  bridge(53.61, -6.26, 42.23, -5.435, 6.70)
}

// Mirror the raised walk plane from bridges/river/xiuyuan.js. The original
// ground-level query sees the high part of this deck as a wall.
function xiuyuan() {
  const [[x, z], [bx, bz]] = survey.roads.find(b => b.k === '533170956').pts
  const dx = bx - x, dz = bz - z, d = Math.hypot(dx, dz)
  for (let r = iz(bz - 9); r <= iz(z + 2); r++) {
    for (let c = ix(x - 2); c <= ix(bx + 6); c++) {
      const i = r * W + c, u = xOf(i) - x, v = zOf(i) - z
      const a = (dx * u + dz * v) / d, b = Math.abs(dx * v - dz * u) / d
      if (a < -.9 || a > d + 9.34 || b > 1.48 || !cm[i]) continue
      cm[i] += Math.round(1.4 + 46.8 * Math.max(0, 1 - ((a - 23.8) / 24.1) ** 2))
      if ((a < .9 || a > d + 7.56) && b > .45) continue // modelled bollards on each end
      cost[i] = b > .94 ? 18 : 10
    }
  }
}

function gardens() {
  // Preserve the low rope protecting the banyan and allow walking under
  // the outer canopy. Low shrubs (type 5) do not carry trunk collision.
  polygon([[-197.95, 75.21], [-175.43, 62.19], [-169.63, 77.12], [-197.83, 85.15]], i => { cost[i] = 0 })
  for (const [x, z, h, type, scale] of trees) {
    if (type === 5) continue
    const pos = at(x, z), radius = .48 + .135 * Math.min(1.75, scale)
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const i = pos + W * b + a
      if (!cost[i] || Math.abs(cm[i] * .01 - h) > 1.75) continue
      if ((xOf(i) - x) ** 2 + (zOf(i) - z) ** 2 < radius * radius) cost[i] = 0
    }
  }
}

function connect(start) {
  const queue = new Uint32Array(length), reach = new Uint8Array(length)
  if (!cost[start]) throw Error('Banyan start is blocked')
  queue[0] = start
  reach[start] = 1
  let n = 1
  for (let j = 0; j < n; j++) {
    const i = queue[j]
    for (let k = 0; k < 4; k++) {
      const p = i + (k === 0 ? 1 : k === 1 ? -1 : k === 2 ? W : -W)
      if (!reach[p] && cost[p] && Math.abs(cm[p] - cm[i]) <= 52) {
        queue[n++] = p
        reach[p] = 1
      }
    }
  }
  for (let i = 0; i < length; i++) if (!reach[i]) cost[i] = 0
  return n
}

function approach([id, name, kind, link, x, z]) {
  const entry = survey.spawns.find(p => p.name === link)
  if (!entry) throw Error('Unknown full-scene entry ' + link)
  x ??= +entry.pos[0].toFixed(2)
  z ??= +entry.pos[2].toFixed(2)
  if (!cost[at(x, z)] || cost[at(x, z)] >= 80) {
    let best = Infinity, match
    for (let r = -50; r <= 50; r++) for (let c = -50; c <= 50; c++) {
      const i = at(x, z) + r * W + c
      if (!cost[i]) continue
      const score = (xOf(i) - x) ** 2 + (zOf(i) - z) ** 2 + (cost[i] - 10) * .22
      if (score < best) { best = score; match = i }
    }
    if (!match) throw Error('No surface near ' + name)
    const drift = Math.hypot(xOf(match) - x, zOf(match) - z)
    x = +xOf(match).toFixed(2)
    z = +zOf(match).toFixed(2)
    console.log(name, 'adjusted', drift.toFixed(1), 'm to', x, z)
  }
  return { id, name, x, z, at: link, kind }
}

const weights = [0, 10, 11, 12, 14, 16, 18, 21, 23, 26, 31, 36, 38, 46, 60, 119]
const grade = Uint8Array.from({ length: 256 }, (_, p) => !p ? 0 : p <= 10 ? 1 : p <= 11 ? 2 : p <= 13 ? 3 :
  p <= 15 ? 4 : p <= 17 ? 5 : p <= 19 ? 6 : p <= 22 ? 7 : p <= 24 ? 8 : p <= 27 ? 9 :
  p <= 31 ? 10 : p <= 37 ? 11 : p <= 43 ? 12 : p <= 50 ? 13 : p <= 72 ? 14 : 15)

function encode(poi, size) {
  const runs = Buffer.allocUnsafe(size * 3), levels = Buffer.allocUnsafe(size * 2)
  let r = 0, h = 0, end = 0, blocks = 0, lastBlock = -1
  const write = value => {
    while (value >= 128) { runs[r++] = 128 | (value & 127); value >>>= 7 }
    runs[r++] = value
  }
  const datumCount = new Uint32Array(4096), datumTotal = new Uint32Array(4096)
  const unit = 2.5 // cm, preserves common 5 cm datums exactly.
  const level = i => cost[i] ? Math.round(cm[i] / unit) : 0
  for (let i = 0; i < length;) {
    if (!cost[i]) { i++; continue }
    write(i - end)
    const first = i, cls = grade[cost[i]]
    while (i < length && grade[cost[i]] === cls) {
      const chunk = i >>> 5
      if (chunk !== lastBlock) { blocks++; lastBlock = chunk }
      const y = level(i), diff = y - (level(i - 1) || level(i - W))
      datumCount[y]++
      datumTotal[y] += cm[i]
      let u = diff >= 0 ? 2 * diff : -2 * diff - 1
      if (y <= 0 || y >= 4096) throw Error('Altitude outside encoding range')
      if (u >= 128) { levels[h++] = 128 | (u & 127); u >>>= 7 }
      levels[h++] = u
      i++
    }
    write(((i - first - 1) << 4) | cls)
    end = i
  }
  const { nodes, edges, portals } = process.env.WALK_PREVIEW
    ? { nodes: Buffer.alloc(0), edges: Buffer.alloc(0), portals: undefined }
    : buildPortals(W, H, cm, i => weights[grade[cost[i]]] || 0)
  // Common slabs and pavements often sit between the 25 mm bins. Keep
  // their measured mean elevations to the nearest millimetre.
  const datums = []
  for (let k = 0; k < datumCount.length; k++) {
    if (datumCount[k] < 768) continue
    const mm = Math.round(10 * datumTotal[k] / datumCount[k])
    if (Math.abs(mm - 10 * k * unit) >= 3) datums.push(k, mm)
  }
  const header = { W, H, X, Z, S, portals, datums, unit: unit / 100, weights, runs: r, size, blocks, poi }
  const headerBytes = Buffer.from(JSON.stringify(header) + '\n')
  const packed = gzipSync(Buffer.concat([headerBytes, runs.subarray(0, r), levels.subarray(0, h), nodes, edges]), { level: 9 })
  writeFileSync(target, packed)
  console.log({ size, blocks, r, h, bytes: packed.length, portals, edges: edges.length, landmarks: poi.length })
}

crop()
xiuyuan()
lynn()
gardens()
const floor = join(dir, 'floor.raw')
if (!process.env.WALK_EXPORT && existsSync(floor)) {
  const refined = readFileSync(floor)
  if (refined.length !== cm.byteLength) throw Error('Unexpected floor map size')
  const top = new Int16Array(refined.buffer, refined.byteOffset, length)
  for (let i = 0; i < length; i++) if (cost[i] && top[i] >= cm[i] && top[i] <= cm[i] + 27) cm[i] = top[i]
}
const walls = join(dir, 'walls.raw')
if (!process.env.WALK_EXPORT && existsSync(walls)) {
  const hit = readFileSync(walls)
  if (hit.length !== length) throw Error('Unexpected static wall map size')
  for (let i = W; i < length - W; i++) {
    if (hit[i]) cost[i] = 0
    else if (cost[i] && (hit[i + W] || hit[i - W] || hit[i + 1] || hit[i - 1])) cost[i] = Math.min(200, cost[i] + 8)
  }
}
if (process.env.WALK_MESH) streets(process.env.WALK_MESH, { W, X, Z, S, polygon, cost, cm })
undergrowth(trees, { W, H, X, Z, S, cost, cm })
// Prefer ramps to sharp steps while keeping all entrances available.
for (let i = W; i < cost.length - W; i++) {
  if (!cost[i] || cost[i] > 46) continue
  const seam = Math.max(
    cost[i - 1] ? Math.abs(cm[i] - cm[i - 1]) : 0,
    cost[i + 1] ? Math.abs(cm[i] - cm[i + 1]) : 0,
    cost[i - W] ? Math.abs(cm[i] - cm[i - W]) : 0,
    cost[i + W] ? Math.abs(cm[i] - cm[i + W]) : 0
  )
  if (seam > 16) cost[i] = Math.max(cost[i], seam > 23 ? 81 : 38)
}
const n = connect(at(-187.14, 83.52))
const poi = landmarks.map(approach)
if (process.env.WALK_EXPORT) {
  writeFileSync(join(dir, 'cost.raw'), cost)
  writeFileSync(join(dir, 'cm.raw'), new Uint8Array(cm.buffer, cm.byteOffset, cm.byteLength))
}
encode(poi, n)
