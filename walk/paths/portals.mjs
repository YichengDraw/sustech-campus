import { workspace } from './heap.js'

// Split the 64 cm grid into 40.96 m squares. Consecutive legal crossings on
// the same edge share a gateway, positioned away from walls and steep slopes.
export function buildPortals(W, H, heights, price) {
  const size = 64, columns = Math.ceil(W / size), rows = Math.ceil(H / size)
  const gateways = [], sets = Array.from({ length: columns * rows }, () => [])
  const open = (i, j) => price(j) && Math.abs(heights[i] - heights[j]) <= 52
  function edge(i, step, side, tile, other) {
    const good = j => price(j) && open(j, j + side)
    for (let k = 0; k < size;) {
      if (!good(i + step * k)) { k++; continue }
      const start = k++
      while (k < size && good(i + step * k) &&
             open(i + step * (k - 1), i + step * k) &&
             open(i + step * (k - 1) + side, i + step * k + side)) k++
      const parts = Math.ceil((k - start) / 34)
      for (let a = 0; a < parts; a++) {
        const l = start + Math.floor(a * (k - start) / parts)
        const r = start + Math.floor((a + 1) * (k - start) / parts)
        let best = Infinity, pos
        for (let u = l; u < r; u++) {
          const p = i + u * step
          const score = price(p) + price(p + side) + Math.abs(u - (l + r - 1) * .5) * .76
          if (best > score) { best = score; pos = p }
        }
        gateways.push(pos | (side === W ? 0x1000000 : 0))
        sets[tile].push(pos)
        sets[other].push(pos + side)
      }
    }
  }
  for (let r = 0; r < rows; r++) for (let c = 0; c < columns; c++) {
    const t = r * columns + c, o = (r * W + c) * size
    if (c + 1 < columns) edge(o + size - 1, W, 1, t, t + 1)
    if (r + 1 < rows) edge(o + (size - 1) * W, 1, W, t, t + columns)
  }

  const { push, pop, reset } = workspace(size, size)
  const d = new Uint32Array(size * size)
  const weights = [], steps = [1, W, -1, -W, 1 + W, W - 1, -1 - W, 1 - W]
  for (let t = 0; t < sets.length; t++) {
    const list = sets[t]
    if (list.length < 2) continue
    const x = t % columns * size, z = Math.floor(t / columns) * size
    const local = i => (i % W - x) + (Math.floor(i / W) - z) * size
    for (let a = 0; a < list.length - 1; a++) {
      d.fill(0); reset()
      d[local(list[a])] = 1
      push(list[a], 1)
      for (;;) {
        const i = pop()
        if (i < 0) break
        const s = local(i), g = d[s]
        if (g & 0x80000000) continue
        d[s] |= 0x80000000
        for (let k = 0; k < 8; k++) {
          const j = i + steps[k]
          if (j % W < x || j % W >= x + size || Math.floor(j / W) < z || Math.floor(j / W) >= z + size) continue
          const dest = local(j)
          if (d[dest] & 0x80000000 || !price(j)) continue
          if (k < 4) {
            if (!open(i, j)) continue
          } else {
            const p = i + (j % W - i % W), q = j - (j % W - i % W)
            if (!open(i, p) || !open(i, q) || !open(p, j) || !open(q, j)) continue
          }
          const cost = g + (k < 4 ? 5 : 7) * (price(i) + price(j))
          if (d[dest] && cost >= d[dest]) continue
          d[dest] = cost
          push(j, cost)
        }
      }
      for (let b = a + 1; b < list.length; b++) {
        const v = d[local(list[b])] & 0x7fffffff
        // Zero means different connected components. Square-root quantisation
        // preserves small crossing-cost differences using a single byte.
        weights.push(v ? Math.min(255, Math.round(Math.sqrt((v + 100) / 2))) : 0)
      }
    }
  }
  return {
    nodes: Buffer.from(new Uint32Array(gateways).buffer),
    edges: Buffer.from(weights),
    portals: { count: gateways.length, size }
  }
}
