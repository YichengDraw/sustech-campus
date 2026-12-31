import { writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'

export function encode(name, values, stride, graph, meta, target) {
  const runs = [], elevations = []
  let end = 0, blocks = 0, last = -1
  function write(value) {
    while (value >= 128) { runs.push(128 | (value & 127)); value >>>= 7 }
    runs.push(value)
  }
  let size = 0
  for (let i = 0; i < values.length;) {
    if (!values[i]) { i++; continue }
    write(i - end)
    const first = i, code = values[i] >>> 12
    while (i < values.length && values[i] >>> 12 === code) {
      if ((i >>> 5) !== last) { blocks++; last = i >>> 5 }
      const diff = (values[i] & 4095) - ((values[i - 1] || values[i - stride]) & 4095)
      const u = diff >= 0 ? 2 * diff : -2 * diff - 1
      if (u >= 128) elevations.push(128 | (u & 127), u >>> 7)
      else elevations.push(u)
      i++; size++
    }
    write(((i - first - 1) << 4) | code)
    end = i
  }
  const header = { ...meta, size, blocks, runs: runs.length }
  const out = gzipSync(Buffer.concat([
    Buffer.from(JSON.stringify(header) + '\n'), Buffer.from(runs), Buffer.from(elevations), graph
  ]), { level: 9 })
  writeFileSync(join(target, name + '.bin'), out)
  console.log(name, 'bytes', out.length, 'cells', size, 'blocks', blocks, 'transfers',
    (blocks + (meta.reserve || 0) + 1) * 64 + values.length / 8 + graph.length)
  return blocks
}
