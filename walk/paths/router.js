import { connectSectors } from './graph.js'
import { workspace } from './heap.js'

export function createRouter({ W, H, X, Z, S, pass, price, node, point, center, nearest, covers, cache, portals, packed }) {
  const delta = [1, W, -1, -W, 1 + W, W - 1, -W - 1, 1 - W]
  const dist = (p, q) => Math.hypot(q.x - p.x, q.z - p.z)
  let work, graph

  // Weighted A*. Each cell packs integer walking cost, closed bit and direction
  // to its predecessor. Paved paths have priority over grass and steep grades.
  function search(start, goal, sector = -1, limit = Infinity) {
    work ??= workspace(W, H)
    const { reset, page, push, pop } = work
    reset()
    const tx = goal % W, tz = Math.floor(goal / W)
    const estimate = Math.abs(tx - start % W) + Math.abs(tz - Math.floor(start / W))
    const weight = goal < 0 ? 0 : estimate < 360 ? 12 : 17
    page(start)[start & 255] = 16
    push(start, 0)
    for (;;) {
      const i = pop()
      if (i < 0) return []
      if (i === goal) break
      const row = page(i), old = row[i & 255]
      if (old & 8) continue
      row[i & 255] = old | 8
      if (--limit <= 0) return []
      const g = old >>> 4, w = price(i)
      for (let k = 0; k < 8; k++) {
        const j = i + delta[k]
        if (sector >= 0 && graph.tile(j) !== sector || !pass(i, j)) continue
        const other = page(j), prev = other[j & 255]
        if (prev & 8) continue
        const next = g + (w + price(j)) * (k < 4 ? 5 : 7)
        if (prev && (prev >>> 4) <= next) continue
        other[j & 255] = (next << 4) | k
        const dx = Math.abs(j % W - tx), dz = Math.abs(Math.floor(j / W) - tz)
        push(j, next + weight * (10 * Math.max(dx, dz) + 4 * Math.min(dx, dz)))
      }
    }
    const list = []
    for (let i = goal; ; i -= delta[page(i)[i & 255] & 7]) {
      list.push(i)
      if (i === start) break
    }
    return list.reverse()
  }

  function solve(start, end) {
    work ??= workspace(W, H)
    if (!portals) return search(start, end)
    const range = Math.abs(end % W - start % W) + Math.abs(Math.floor(end / W) - Math.floor(start / W))
    if (range < 480) {
      const nearby = search(start, end, -1, 4800)
      if (nearby.length) return nearby
    }
    graph ??= connectSectors(W, H, portals, packed, price)
    const chain = graph.corridor(start, end, search, work)
    let pos = start
    const list = [start]
    for (const [target, next, t] of chain) {
      const part = search(pos, target, t)
      if (!part.length) break
      for (let k = 1; k < part.length; k++) list.push(part[k])
      if (next !== target) list.push(next)
      pos = next
    }
    return pos === end ? list : search(start, end)
  }

  // Traverse every cell crossed by a proposed straight segment. A shortcut
  // may not clip a corner or turn a paved route into a shortcut through grass.
  function trace(p, q, limit = Infinity) {
    const a = (p.x - X) / S + .5, b = (p.z - Z) / S + .5
    const u = (q.x - p.x) / S, v = (q.z - p.z) / S
    const stepX = u > 0 ? 1 : -1, stepZ = v > 0 ? 1 : -1
    const ax = Math.floor(a), az = Math.floor(b)
    let nx = Math.abs(Math.floor(a + u) - ax), nz = Math.abs(Math.floor(b + v) - az)
    let i = az * W + ax
    const len = Math.hypot(u, v), dx = Math.abs(1 / u), dz = Math.abs(1 / v)
    let tx = nx ? (ax + (u > 0 ? 1 : 0) - a) / u : Infinity
    let tz = nz ? (az + (v > 0 ? 1 : 0) - b) / v : Infinity
    let last = 0, sum = 0
    while (nx || nz) {
      const t = Math.min(tx, tz)
      sum += (t - last) * price(i) * len
      if (sum > limit) return false
      if (Math.abs(tx - tz) * len < .36 && !pass(i, i + stepX + stepZ * W)) return false
      const j = i + (tx < tz ? stepX : stepZ * W)
      if (!pass(i, j)) return false
      if (tx < tz) tx = --nx ? tx + dx : Infinity
      else tz = --nz ? tz + dz : Infinity
      i = j; last = t
    }
    return sum + (1 - last) * price(i) * len <= limit
  }

  function smooth(list, p, q) {
    if (!list.length) return []
    if (list.length < 2) return [p, q]
    const path = [p], last = list.length - 1
    let first = 0
    while (first < last) {
      let chosen = first + 1, budget = 0
      const from = path[path.length - 1]
      for (let j = chosen; j <= Math.min(last, first + 56); j++) {
        const i = list[j - 1], k = list[j], d = Math.abs(k - i)
        budget += (price(i) + price(k)) * (d === 1 || d === W ? .5 : .7071)
        const to = j === last ? q : center(k)
        if (trace(from, to, budget * 1.05 + 7)) chosen = j
        else if (j - chosen > 3) break
      }
      const to = chosen === last ? q : center(list[chosen])
      // A free world-space position can sit near the corner of its cell.
      // Route through the centre first if the initial or final sliver is tight.
      if (!trace(from, to)) {
        const a = center(list[first]), b = center(list[chosen])
        if (dist(from, a) > .0001) path.push(a)
        if (dist(b, to) > .0001) path.push(b)
      }
      path.push(to)
      first = chosen
    }
    return path
  }

  function build(p, q) {
    const start = node(p.x, p.z), goal = node(q.x, q.z)
    const prev = cache.get(goal)
    if (prev && dist(prev.end, q) < .01 && dist(prev.position, p) <= 7) {
      const old = prev.line
      // Project onto the nearby section of the travelled line. Keeping a
      // segment cursor prevents a passed bend from becoming the next waypoint.
      let closest = 10, ahead = -1
      const hi = Math.min(prev.cursor + 14, old.length - 1)
      for (let i = Math.max(1, prev.cursor - 8); i <= hi; i++) {
        const a = old[i - 1], b = old[i], dx = b.x - a.x, dz = b.z - a.z
        const length2 = dx * dx + dz * dz
        const projection = length2 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / length2 : 1
        const t = Math.min(1, Math.max(0, projection))
        const d = (a.x + t * dx - p.x) ** 2 + (a.z + t * dz - p.z) ** 2
        if (d <= closest) { closest = d; ahead = i }
      }
      if (ahead > 0) {
        for (let i = Math.min(ahead + 2, old.length - 1); i >= ahead; i--) {
          if (i < old.length - 1 && dist(p, old[i]) < .10) continue
          if (!trace(p, old[i])) continue
          prev.position = p
          prev.cursor = ahead
          return densify([p, old[i]]).concat(old.slice(i + 1))
        }
      }
    }
    const line = densify(smooth(solve(start, goal), p, q))
    if (line.length) {
      if (cache.size > 96) cache.clear()
      cache.set(goal, { line, end: q, position: p, cursor: 1 })
    }
    return line
  }

  // Extra samples keep the visual guide against the ground on long slopes.
  // Short, flat spans cost just one vertex.
  function densify(line) {
    if (!line.length) return []
    const path = [line[0]]
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1], b = line[i]
      const n = Math.ceil(dist(a, b) / 2.1)
      for (let j = 1; j < n; j++) {
        const t = j / n
        path.push(point(a.x + t * (b.x - a.x), a.z + t * (b.z - a.z)))
      }
      path.push(b)
    }
    return path
  }

  function route(x, z, target) {
    if (!covers(target.x, target.z)) return []
    return build(nearest(x, z), nearest(target.x, target.z))
  }
  function routes(x, z, targets) {
    const a = nearest(x, z)
    return targets.map(t => covers(t.x, t.z) ? build(a, nearest(t.x, t.z)) : [])
  }
  function way(x, z, target) {
    const points = route(x, z, target)
    if (!points.length) return { distance: Infinity, next: null, points }
    let distance = 0, next = points[1] || points[0]
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i]
      distance += Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)
      if (distance <= 6 && trace(points[0], b)) next = b
    }
    return { distance, next, points }
  }
  return { route, routes, way }
}
