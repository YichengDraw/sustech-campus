// Heights are queried directly on the streamed floor geometry. The sampling
// ring spans a shoe-length, so individual leaves, kerbs and stair lips cannot
// raise the whole body. No per-frame raycaster or geometry allocations.
const X = [0], Z = [0]
// A sunflower pattern avoids several samples crossing a kerb simultaneously.
for (let i = 1; i <= 32; i++) {
  const t = 2.39996322973 * i, r = 64 * Math.sqrt((i - .3) / 32)
  X.push(r * Math.cos(t)); Z.push(r * Math.sin(t))
}
const levels = new Float64Array(X.length)

function probe(page, x, z, lo, hi) {
  if (!page?.data) return
  const { v, idx, bucket, list } = page.data
  const u = (x - page.x) * 256, w = (z - page.z) * 256
  const x0 = Math.max(0, Math.floor((u - 64) / 1024) + 32)
  const x1 = Math.min(63, Math.floor((u + 64) / 1024) + 32)
  if (x1 < x0) return
  const z0 = Math.max(0, Math.floor((w - 64) / 1024) + 32)
  const z1 = Math.min(63, Math.floor((w + 64) / 1024) + 32)
  for (let row = z0; row <= z1; row++) {
    const end = bucket[row * 64 + x1 + 1]
    for (let k = bucket[row * 64 + x0]; k < end; k++) {
      const t = list[k], a = idx[t] * 8, b = idx[t + 1] * 8, c = idx[t + 2] * 8
      const type = v[a + 3] & 31
      if (type === 2 || type >= 4 && type <= 7 || type >= 24) continue
      const y = v[a + 1], yb = v[b + 1], yc = v[c + 1]
      if (y < lo && yb < lo && yc < lo || y > hi && yb > hi && yc > hi) continue
      const ax = v[a], bx = v[b], cx = v[c]
      if (Math.min(ax, bx, cx) > u + 64 || Math.max(ax, bx, cx) < u - 64) continue
      const az = v[a + 2], bz = v[b + 2], cz = v[c + 2]
      if (Math.min(az, bz, cz) > w + 64 || Math.max(az, bz, cz) < w - 64) continue
      const ex = bx - ax, ez = bz - az, fx = cx - ax, fz = cz - az
      const det = ex * fz - fx * ez
      if (Math.abs(det) < (type < 8 ? 960 : 1)) continue
      const dy = yb - y, fy = yc - y, nx = ez * fy - fz * dy, nz = fx * dy - ex * fy
      if (nx * nx + nz * nz > det * det) continue
      for (let i = 0; i < X.length; i++) {
        const dx = u + X[i] - ax, dz = w + Z[i] - az
        const r = (dx * fz - dz * fx) / det, s = (dz * ex - dx * ez) / det
        if (r < -.00001 || s < -.00001 || r + s > 1.00001) continue
        const h = y + r * dy + s * fy
        if (h >= lo && h <= hi && h > levels[i]) levels[i] = h
      }
    }
  }
}

export function groundContact(scenePages, x, y, z) {
  if (!scenePages) return y
  const base = (y - 84) * 256
  levels.fill(-Infinity)
  for (let layer = 0; layer < 3; layer++) {
    const side = layer ? 64 : 128, a = Math.floor(x / side), b = Math.floor(z / side)
    // A face belongs to the page of its centroid and may span the boundary.
    for (let i = a - 1; i <= a + 1; i++) {
      const prefix = layer + '_' + i + '_'
      for (let j = b - 1; j <= b + 1; j++) {
        probe(scenePages.get(prefix + j), x, z, base - 76, base + 70)
      }
    }
  }
  if (levels[0] === -Infinity) return y
  let sum = 0, low = Infinity, high = -Infinity, count = 0
  for (let i = 0; i < levels.length; i++) {
    const h = levels[i]
    if (h === -Infinity) continue
    low = Math.min(low, h)
    high = Math.max(high, h)
    sum += h; count++
  }
  if (count < 8) return y
  const mean = (sum - low - high) / (count - 2)
  // Retain exact planar height, average the samples across paving seams.
  const centre = Math.max(0, Math.min(1, (17 - (high - low)) / 15))
  const contact = mean + (levels[0] - mean) * centre
  return contact / 256 + 84
}
