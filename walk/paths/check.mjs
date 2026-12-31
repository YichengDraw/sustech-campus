// Run on Node 22+ from the repository root. No GPU or browser is required.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createPaths } from './index.js'
import { loadSurface } from './unpack.js'

const options = process.argv.slice(2)
const dir = options.find(arg => !arg.startsWith('--')) || 'docs/walk/paths'
const network = globalThis.fetch
const requests = [], versions = new Set()
let bytes = 0
globalThis.fetch = async url => {
  const name = new URL(url).pathname.split('/').at(-1)
  const payload = await readFile(join(dir, name))
  requests.push(name)
  versions.add(new URL(url).search)
  bytes += payload.length
  return new Response(payload)
}
async function transfer(part) {
  const { data, transfers } = await loadSurface('https://example.invalid/paths/', part)
  const moved = structuredClone(data, { transfer: transfers })
  assert.ok(transfers.every(b => !b.byteLength))
  return moved
}
const paths = await createPaths({ data: await transfer('core') })
const firstBytes = bytes
assert.deepEqual(requests, ['surface.bin'])
assert.equal(paths.full, false)
const read = paths.height
const near = paths.poi.slice(0, 2)
const before = paths.routes(paths.start.x, paths.start.z, near)
for (const line of before) {
  assert.ok(line.length > 5)
  for (const p of line) assert.ok(paths.covers(p.x, p.z, 64))
}
const dest = paths.poi.find(p => p.id === 'xin')
assert.ok(!paths.covers(dest.x, dest.z))
paths.expand(await transfer('rest'))

assert.equal(paths.full, true)
assert.deepEqual(requests, ['surface.bin', 'rest.bin'])
assert.ok(paths.covers(dest.x, dest.z))
for (const line of before) for (const p of line) assert.equal(read(p.x, p.z), p.y)
const { poi, start, move, way, nearest } = paths
assert.deepEqual(poi.slice(0, 3).map(p => p.id), ['yidan', 'lynn', 'banyan'])
assert.equal(new Set(poi.map(p => p.id)).size, poi.length)

const gap = (p, q) => Math.hypot(p.x - q.x, p.z - q.z)
const tree = { x: -182.62, z: 75.31 }
assert.ok(gap(start, tree) < 10)
assert.ok(gap(nearest(tree.x, tree.z), tree) > 4)

let steps = 0
for (const dest of poi) {
  let p = start, next, previous = Infinity, n = 0
  while (gap(p, dest) > .2) {
    if (!next || n % 6 === 0 || gap(p, next) < .18) {
      const hint = way(p.x, p.z, dest)
      assert.ok(hint.next && hint.distance < previous + .2, dest.name + ' direction')
      previous = hint.distance
      next = hint.next
    }
    const k = .098 / Math.max(.098, gap(p, next))
    p = move(p.x, p.z, k * (next.x - p.x), k * (next.z - p.z))
    assert.ok(Number.isFinite(p.y) && p.y > 0, dest.name + ' height')
    assert.ok(++n < 24000, dest.name + ' blocked')
  }
  steps += n
}
console.log('Reached', poi.length, 'landmarks in', steps, 'steps.', bytes, 'bytes.')

const campusBytes = bytes
const rooms = await transfer('halls')
globalThis.fetch = network
assert.equal(versions.size, 1)
paths.attachHalls(rooms)
assert.equal(paths.indoor.length, 7)

// Both entrances stop the avatar at either face of the glass until the
// door animation releases the lock. The route can already point inside.
for (let i = 0; i < 2; i++) {
  const id = near[i].id
  const gate = i ? { x: -175.59, z: 230.96 } : { x: -194.5, z: -12.14 }
  const [dx, dz] = i ? [1, 0] : [0, -1]
  for (const side of [1, -1]) {
    const closed = move(gate.x - side * dx, gate.z - side * dz, 2 * side * dx, 2 * side * dz)
    const margin = (gate.x - closed.x) * side * dx + (gate.z - closed.z) * side * dz
    assert.ok(margin >= .37 && margin < .5, id + ' door')
  }
  paths.setDoor(id, true)
}
for (const p of paths.indoor) {
  assert.equal(paths.inside(p.x, p.z), p.library)
  for (const [from, end] of [[start, p], [p, start]]) {
    let a = from
    const line = paths.route(a.x, a.z, end)
    assert.ok(line.length, p.name)
    for (const b of line) {
      for (let count = 0; gap(a, b) > .001; count++) {
        const k = Math.min(1, .091 / gap(a, b))
        const next = move(a.x, a.z, (b.x - a.x) * k, (b.z - a.z) * k)
        assert.ok(count < 45 && gap(next, a) < .093, p.name + ' movement')
        a = next
      }
    }
    assert.ok(gap(a, end) < .01, p.name + ' first floor')
  }
}
console.log('Walked in and out of', paths.indoor.length, 'library destinations.')
console.log('Bytes at startup, on expansion, and for the two libraries:',
  firstBytes, campusBytes - firstBytes, bytes - campusBytes)

if (options.includes('--list')) {
  console.log('id\tname\tx\tz\tmetres')
  for (const p of [...poi, ...paths.indoor]) {
    const d = way(start.x, start.z, p).distance
    assert.ok(Number.isFinite(d), p.name)
    console.log([p.id, p.name, p.x, p.z, d.toFixed(1)].join('\t'))
  }
}

if (options.includes('--pairs')) {
  // Repeatable cross-campus regression using five step sizes, including
  // long strides and diagonal approaches to narrow corners.
  const strides = [.037, .12, .16, .21, .24]
  let matches = 0, steps = 0
  for (let k = 0; k < poi.length; k++) for (const [j, stride] of strides.entries()) {
    const from = poi[k], to = poi[(k + 1 + j * (k * 13 + 21)) % poi.length]
    const label = from.name + ' → ' + to.name
    const line = paths.route(from.x, from.z, to)
    assert.ok(line.length && gap(line.at(-1), to) < .001, label)
    let p = from
    for (const end of line.slice(1)) {
      const n = Math.max(1, Math.ceil(gap(p, end) / stride))
      const dx = (end.x - p.x) / n, dz = (end.z - p.z) / n
      for (let i = 0; i < n; i++) p = move(p.x, p.z, dx, dz)
      assert.ok(gap(p, end) < .001, label)
      steps += n
    }
    matches++
  }
  console.log('Cross-campus cases:', matches, 'steps:', steps)
}
