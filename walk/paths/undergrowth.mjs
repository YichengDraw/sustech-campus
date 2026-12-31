import { grow } from '../green/grow.js'
import { shape, habit } from '../green/placements.js'

// Compute route preferences offline, using the same geometry, growth
// angle and per-species scaling as the tree vertex shader. Low crowns
// add a cost. Only the actual trunk is a solid obstacle.
export function undergrowth(trees, { W, H, X, Z, S, cost, cm }) {
  const { meshes } = grow(1)
  const covered = new Uint8Array(cost.length)

  function mark(x, y, z, wood) {
    const fx = (x - X) / S, fz = (z - Z) / S
    const u = Math.floor(fx), v = Math.floor(fz)
    if (u < 1 || u >= W - 1 || v < 1 || v >= H - 1) return
    const radius2 = wood ? .62 ** 2 : .47 ** 2
    for (let j = v; j <= v + 1; j++) for (let a = u; a <= u + 1; a++) {
      const i = j * W + a
      if (!cost[i]) continue
      const above = y - .01 * cm[i]
      if (above < .20 || above > 1.94) continue
      const d = ((a - fx) ** 2 + (j - fz) ** 2) * S * S
      if (d <= radius2) covered[i] = Math.max(covered[i], wood ? 46 : above < .47 ? 12 : 21)
    }
  }

  for (const [x, z, y, species, scale, ratio, , turn] of trees) {
    const k = shape[species], a = turn * 2 * Math.PI, key = habit(k, a)
    const sy = scale * (k === 4 ? 10 : 1), sx = sy * ratio
    const c = Math.cos(a) * sx, s = Math.sin(a) * sx
    if (k === 4) {
      // Skirt the woody core of each hedge. A light brush against the
      // leaves is preferable to sending a pedestrian around the block.
      const radius = .31 + .65 * sx, search = Math.ceil((radius + .24) / S)
      const u = Math.round((x - X) / S), v = Math.round((z - Z) / S)
      for (let j = v - search; j <= v + search; j++) for (let i = u - search; i <= u + search; i++) {
        const n = j * W + i
        if (!cost[n] || Math.abs(.01 * cm[n] - y) > 1) continue
        const d = (i * S + X - x) ** 2 + (j * S + Z - z) ** 2
        if (d < radius ** 2) covered[n] = Math.max(covered[n], d < (.24 + .48 * sx) ** 2 ? 60 : 23)
      }
      continue
    }
    const twist = q => 2 * ((q * key) % 1) - 1
    const tx = twist(.641), ty = twist(1.167), tz = twist(3.281)
    for (let layer = 0; layer < 2; layer++) {
      const points = meshes[2 + k * 4 + layer][0]
      for (let i = 0; i < points.length; i += 3) {
        const b = points[i + 1]
        if (b * sy > 4.25) continue
        const u = points[i], v = points[i + 2]
        const t = Math.max(0, Math.min(1, (b * .1 - .145) / .599))
        const g = t * t * (3 - 2 * t), m = key > 4 ? .32 : 1, offset = m * b * (.053 + .057 * g)
        const xx = u * (1 + .188 * tx * g) - v * .237 * tz * g + offset * tz
        const zz = v * (1 + .159 * ty * g) + u * .237 * tz * g + offset * ty
        const yy = b + m * (u * ty + v * tx) * .233 * g
        mark(x + c * xx + s * zz, y + sy * yy, z + c * zz - s * xx, !layer)
      }
    }
  }
  for (let i = 0; i < cost.length; i++) if (covered[i] && cost[i]) cost[i] = Math.max(cost[i], covered[i])
}
