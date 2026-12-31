// Lazy coarse route index. A vertex stands for a legal crossing between
// adjacent sectors. The lower-resolution graph chooses a corridor only;
// the final path still visits the original 64 cm cells.
export function connectSectors(W, H, portals, packed, price) {
  const { count, size } = portals, columns = Math.ceil(W / size)
  const tile = i => Math.floor(i % W / size) + Math.floor(i / W / size) * columns
  const groups = new Array(columns * Math.ceil(H / size))
  const left = new Uint32Array(count), right = new Uint32Array(count)
  const first = new Uint32Array(count + 1)
  const pos = (v, t) => tile(left[v]) === t ? left[v] : right[v]
  const coords = new DataView(packed.buffer, packed.byteOffset, packed.byteLength)
  for (let id = 0; id < count; id++) {
    const n = coords.getUint32(4 * id, true)
    left[id] = n & 0xffffff
    right[id] = left[id] + (n >>> 24 ? W : 1)
    ;(groups[tile(left[id])] ??= []).push(id)
    ;(groups[tile(right[id])] ??= []).push(id)
  }
  let r = 4 * count
  for (const list of groups) {
    if (!list) continue
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      if (packed[r++]) { first[list[a] + 1]++; first[list[b] + 1]++ }
    }
  }
  if (r !== packed.length) throw Error('校园分区数据不完整')
  for (let i = 1; i <= count; i++) first[i] += first[i - 1]
  const out = new Uint32Array(first[count]), offset = first.slice()
  r = 4 * count
  for (let t = 0; t < groups.length; t++) {
    const list = groups[t]
    if (!list) continue
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      const v = packed[r++]
      if (!v) continue
      const p = list[a], q = list[b]
      out[offset[p]++] = (v << 16) | q
      out[offset[q]++] = (v << 16) | p
    }
  }

  const g = new Uint32Array(count), parent = new Int32Array(count)
  const goals = new Uint32Array(count), exits = new Map()
  function links(start, fill, work) {
    const t = tile(start)
    if (!groups[t]) return []
    if (groups[t].length === 1) return [[groups[t][0], 1]]
    // Exact costs within the first and last sectors avoid choosing the wrong
    // side of an impassable wall, even when its other side is much closer.
    fill(start, -1, t)
    const links = []
    for (const v of groups[t]) {
      const k = pos(v, t), score = work.page(k)[k & 255] >>> 4
      if (score) links.push([v, score + 5 * price(k)])
    }
    return links
  }

  function corridor(start, end, fill, work) {
    const { reset, push, pop } = work
    const a = tile(start), b = tile(end)
    const entrances = links(start, fill, work)
    if (!exits.has(end)) {
      if (exits.size > 128) exits.clear()
      exits.set(end, links(end, fill, work))
    }
    const x = end % W, z = Math.floor(end / W)
    const estimate = id => {
      const i = left[id]
      return Math.round(104 * Math.hypot(i % W - x, Math.floor(i / W) - z))
    }
    reset(); g.fill(0); goals.fill(0)
    for (const [id, value] of exits.get(end)) goals[id] = value
    for (const [id, value] of entrances) {
      g[id] = value
      parent[id] = -1
      push(id, value + estimate(id))
    }
    let best = -1, cost = Infinity
    for (;;) {
      const v = pop()
      if (v < 0) break
      const score = g[v]
      if (score & 0x80000000) continue
      if (score + estimate(v) >= cost) break
      g[v] |= 0x80000000
      if (goals[v] && score + goals[v] < cost) {
        best = v
        cost = score + goals[v]
      }
      for (let i = first[v]; i < first[v + 1]; i++) {
        const k = out[i] & 65535, w = out[i] >>> 16
        const next = score + w * w * 2
        if (g[k] && ((g[k] & 0x80000000) || next >= g[k])) continue
        g[k] = next
        parent[k] = v
        push(k, next + estimate(k))
      }
    }
    if (best === -1) return []
    const result = []
    for (let v = best; v >= 0; v = parent[v]) result.push(v)
    result.reverse()
    // Two neighbouring edges can use the same sector. Skip such detours
    // when their middle vertex has no change of side.
    const chain = []
    let here = a
    for (let i = 0; i < result.length; i++) {
      const id = result[i], next = result[i + 1]
      const dest = tile(left[id]) === here ? tile(right[id]) : tile(left[id])
      if (i + 1 < result.length && tile(left[next]) !== dest && tile(right[next]) !== dest) continue
      if (i + 1 === result.length && here === b) continue
      if (tile(left[id]) !== here && tile(right[id]) !== here) return []
      chain.push([pos(id, here), pos(id, dest), here])
      here = dest
    }
    if (here !== b) return []
    chain.push([end, end, b])
    return chain
  }
  return { corridor, tile }
}
