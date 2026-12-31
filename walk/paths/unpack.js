import {revision} from '../version.mjs'

// One offset per 32 consecutive samples. Entirely empty strips share slot zero.
// The upper nibble is traversal cost, low 12 bits hold the walking elevation.
export function unpack(bytes) {
  const end = bytes.indexOf(10)
  const data = JSON.parse(new TextDecoder().decode(bytes.subarray(0, end)))
  const { blocks, runs, size } = data
  const W = data.rect ? data.rect[2] : data.W
  const H = data.rect ? data.rect[3] : data.H
  const strips = new Uint32Array(W * H >>> 5)
  const cells = new Uint16Array((blocks + (data.reserve || 0) + 1) << 5)
  let r = end + 1, h = r + runs, block = 0, i = 0, n = 0
  const stop = h
  function read() {
    let v = 0, shift = 0, b
    do { b = bytes[r++]; v |= (b & 127) << shift; shift += 7 } while (b >= 128)
    return v
  }
  while (r < stop) {
    i += read()
    const run = read(), code = (run & 15) << 12, until = i + (run >>> 4) + 1
    n += until - i
    for (; i < until; i++) {
      const s = i >>> 5
      if (!strips[s]) strips[s] = (++block) << 5
      const j = strips[s] + (i & 31)
      let delta = bytes[h++]
      if (delta & 128) delta = (delta & 127) | (bytes[h++] << 7)
      const a = i - 1, b = i - W
      const y = (cells[strips[a >>> 5] + (a & 31)] || cells[strips[b >>> 5] + (b & 31)]) & 4095
      cells[j] = code | (y + ((delta >>> 1) ^ -(delta & 1)))
    }
  }
  if (block !== blocks || n !== size || h > bytes.length) throw Error('校园步道数据不完整')
  return { ...data, strips, cells, packed: bytes.slice(h) }
}

async function read(url, file) {
  // The bootstrap pack embeds surface.bin. Use the same release tag for
  // its direct fallback, the complementary campus strips and the hall map.
  const fileURL = new URL(file, url)
  fileURL.searchParams.set('v', revision)
  const response = await fetch(fileURL)
  if (!response.ok) throw Error('校园步道加载失败 ' + response.status)
  let raw
  if (typeof DecompressionStream === 'function' && response.body) {
    const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
    raw = new Uint8Array(await new Response(stream).arrayBuffer())
  } else {
    const { gunzipSync } = await import('fflate')
    raw = gunzipSync(new Uint8Array(await response.arrayBuffer()))
  }
  return unpack(raw)
}

export function expandSurface(core, rest) {
  if (!core.rect) return core
  if (rest.reserve !== core.blocks || rest.W !== core.W || rest.H !== core.H) throw Error('校园步道分区版本不一致')
  const [x, z, width, height] = core.rect
  const offset = rest.blocks * 32
  rest.cells.set(core.cells.subarray(32), offset + 32)
  const stride = width / 32
  for (let r = 0; r < height; r++) {
    const row = ((z + r) * rest.W + x) / 32
    for (let s = 0; s < stride; s++) {
      const i = core.strips[r * stride + s]
      if (i) rest.strips[row + s] = i + offset
    }
  }
  rest.blocks += rest.reserve
  rest.size += core.size
  rest.reserve = 0
  rest.poi = core.poi
  return rest
}

export async function loadSurface(url, part = 'full') {
  let data = await read(url, part === 'halls' ? 'halls.bin' : part === 'rest' ? 'rest.bin' : 'surface.bin')
  if (part === 'full' && data.rect) data = expandSurface(data, await read(url, 'rest.bin'))
  return { data, transfers: [data.strips.buffer, data.cells.buffer, data.packed.buffer] }
}
