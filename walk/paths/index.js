import { connectHalls } from './halls.js'
import { createRouter } from './router.js'
import { loadSurface, expandSurface } from './unpack.js'

export async function createPaths({ url, data, halls, part = 'full' }) {
  if (!data) data = (await loadSurface(url, part)).data
  if (data.reserve) throw Error('请先加载大榕树附近步道')
  const cache = new Map()
  let active = surface(data, cache)
  const nav = {
    start: active.start, poi: data.poi,
    get full() { return !data.rect },
    covers(x, z, margin = 0) { return active.covers(x, z, margin) },
    expand(rest) {
      if (data.rect) {
        data = expandSurface(data, rest)
        active = surface(data, cache)
      }
      return nav
    }
  }
  Object.assign(nav, connectHalls(nav, () => active, surface))
  if (halls) nav.attachHalls(halls)
  return nav
}

function surface(data, cache) {
  const { W, H, X, Z, S, unit, cells, strips, weights, poi } = data
  const step = Math.round(.55 / unit)
  const metres = Float64Array.from({ length: 4096 }, (_, i) => i * unit)
  const d = data.datums || []
  for (let i = 0; i < d.length; i += 2) metres[d[i]] = d[i + 1] * .001
  const clamp = (n, a, b) => n < a ? a : n > b ? b : n
  const ix = x => Math.round((x - X) / S)
  const iz = z => Math.round((z - Z) / S)
  // Keep the original grid coordinates even in the starting area: search
  // ordering, height interpolation and avatar positions survive the handover.
  const [left, top, width, heightRows] = data.rect || [0, 0, W, H]
  const right = left + width, bottom = top + heightRows
  const cell = !data.rect ? i => cells[strips[i >>> 5] + (i & 31)] : i => {
    const x = i % W, z = Math.floor(i / W)
    if (x < left || x >= right || z < top || z >= bottom) return 0
    const local = (z - top) * width + x - left
    return cells[strips[local >>> 5] + (local & 31)]
  }
  const covers = !data.rect ? () => true : (x, z, margin = 0) =>
    x >= X + S * (left - .5) + margin && x < X + S * (right - .5) - margin &&
    z >= Z + S * (top - .5) + margin && z < Z + S * (bottom - .5) - margin
  const level = i => cell(i) & 4095
  const price = i => weights[cell(i) >>> 12]
  const node = (x, z) => iz(z) * W + ix(x)
  const xAt = i => X + (i % W) * S
  const zAt = i => Z + Math.floor(i / W) * S

  // Search successive rings; stop when the next ring can't contain a closer cell.
  function find(x, z) {
    const px = clamp((x - X) / S, left, right - 1), pz = clamp((z - Z) / S, top, bottom - 1)
    const a = clamp(Math.round(px), 0, W - 1), b = clamp(Math.round(pz), 0, H - 1)
    let best = Infinity, hit = -1
    for (let r = 0; r < Math.max(W, H); r++) {
      const lo = Math.max(0, a - r), hi = Math.min(W - 1, a + r)
      for (let v = Math.max(0, b - r); v <= Math.min(H - 1, b + r); v++) {
        const edge = v === b - r || v === b + r
        for (let u = lo; u <= hi; u += edge ? 1 : Math.max(1, hi - lo)) {
          const i = u + v * W
          if (!cell(i)) continue
          const d = (u - px) ** 2 + (v - pz) ** 2
          if (d < best) { hit = i; best = d }
        }
      }
      if ((r + .5) ** 2 >= best) break
    }
    return hit
  }

  // Bilinear interpolation uses the current walk plane only, never the ground
  // below a bridge or a neighbouring terrace on the far side of a wall.
  function height(x, z) {
    const a = (x - X) / S, b = (z - Z) / S
    const u = Math.round(a), v = Math.round(b)
    if (u < 0 || v < 0 || u >= W || v >= H) return 0
    const i = v * W + u, y = level(i)
    if (!y) return metres[level(find(x, z))]
    const dx = a < u ? -1 : 1, dz = b < v ? -W : W
    const f = Math.abs(a - u), g = Math.abs(b - v)
    const h = level(i + dx), k = level(i + dz), l = level(i + dx + dz)
    const base = metres[y]
    const east = Math.abs(h - y) <= step ? metres[h] : base
    const south = Math.abs(k - y) <= step ? metres[k] : base
    const far = h && k && Math.abs(l - y) <= step * 1.45 ? metres[l] : east + south - base
    return (base + (east - base) * f) * (1 - g) + (south + (far - south) * f) * g
  }
  const point = (x, z) => ({ x, y: height(x, z), z })
  const center = i => ({ x: xAt(i), y: metres[level(i)], z: zAt(i) })
  function nearest(x, z) {
    if (ix(x) >= 0 && ix(x) < W && iz(z) >= 0 && iz(z) < H && cell(node(x, z))) return point(x, z)
    return center(find(x, z))
  }

  // For a diagonal step, check both shoulders. A blocked diagonal cannot
  // become a shortcut between opposite sides of a fence.
  function pass(i, j) {
    if (i === j) return true
    const y = level(i), h = level(j)
    if (!h) return false
    const d = Math.abs(j - i)
    if (d === 1 || d === W) return Math.abs(h - y) <= step
    const dx = j % W - i % W
    const a = level(i + dx), b = level(j - dx)
    return !!a && !!b && Math.abs(a - y) <= step && Math.abs(b - y) <= step &&
      Math.abs(h - a) <= step && Math.abs(h - b) <= step
  }

  function move(x, z, dx, dz) {
    let i = node(x, z)
    if (ix(x) < 0 || ix(x) >= W || iz(z) < 0 || iz(z) >= H || !cell(i)) { const p = nearest(x, z); x = p.x; z = p.z; i = node(x, z) }
    const steps = Math.ceil(Math.hypot(dx, dz) / (S * .35)) || 1
    dx /= steps
    dz /= steps
    for (let part = 0; part < steps; part++) {
      const j = node(x + dx, z + dz)
      if (pass(i, j)) { x += dx; z += dz; i = j; continue }
      // Resolve at contact, then project the remainder onto the edge normal
      // estimated from adjacent cells. Axis slides cover narrow doorways.
      let lo = 0, hi = 1
      for (let k = 0; k < 7; k++) {
        const t = (lo + hi) * .5
        if (pass(i, node(x + t * dx, z + t * dz))) lo = t
        else hi = t
      }
      x += dx * lo; z += dz * lo; i = node(x, z)
      const fx = dx * (1 - lo), fz = dz * (1 - lo)
      let nx = 0, nz = 0, best = 0, tx = 0, tz = 0
      for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) {
        const o = i + u + W * v
        if (!cell(o) || Math.abs(level(i) - level(o)) > step) {
          nx += u; nz += v
        }
      }
      const d = nx * nx + nz * nz
      if (d) {
        const dot = (fx * nx + fz * nz) / d
        const sx = fx - nx * dot, sz = fz - nz * dot
        if (pass(i, node(x + sx, z + sz))) { tx = sx; tz = sz; best = sx * sx + sz * sz }
      }
      if (fx * fx > best && pass(i, node(x + fx, z))) { tx = fx; tz = 0; best = fx * fx }
      if (fz * fz > best && pass(i, node(x, z + fz))) { tx = 0; tz = fz }
      x += tx; z += tz; i = node(x, z)
    }
    return point(x, z)
  }

  for (const p of poi) if (p.y == null) p.y = height(p.x, p.z)
  const tree = poi.find(p => p.id === 'banyan')
  const start = tree && { ...point(tree.x, tree.z), yaw: Math.atan2(tree.x + 182.62, tree.z - 75.31) }
  const router = createRouter({ W, H, X, Z, S, pass, price, node, point, center, nearest, covers, cache, portals: data.portals, packed: data.packed })
  return { start, poi, height, move, nearest, covers, free: (x,z) => !!cell(node(x,z)), ...router }
}
