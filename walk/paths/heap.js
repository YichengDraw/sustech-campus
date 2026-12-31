// The heap and search pages are recycled between destinations. An unvisited
// sector of the campus costs no per-cell routing memory.
export function workspace(W, H) {
  const slot = new Uint16Array((W * H + 255) >>> 8), pool = [null]
  let ids = new Uint32Array(1024), keys = new Uint32Array(1024)
  let allocated = 0, count = 0
  function reset() {
    slot.fill(0)
    allocated = count = 0
  }
  function page(i) {
    let j = slot[i >>> 8]
    if (!j) {
      slot[i >>> 8] = j = ++allocated
      if (pool[j]) pool[j].fill(0)
      else pool[j] = new Uint32Array(256)
    }
    return pool[j]
  }
  function push(id, key) {
    let i = count++
    if (i === ids.length) {
      const a = new Uint32Array(i * 2), b = new Uint32Array(i * 2)
      a.set(ids); b.set(keys); ids = a; keys = b
    }
    while (i > 0) {
      const p = (i - 1) >>> 1
      if (keys[p] <= key) break
      ids[i] = ids[p]; keys[i] = keys[p]; i = p
    }
    ids[i] = id; keys[i] = key
  }
  function pop() {
    if (!count) return -1
    const id = ids[0], tail = ids[--count], key = keys[count]
    let i = 0
    for (;;) {
      let j = 2 * i + 1
      if (j >= count) break
      if (j + 1 < count && keys[j + 1] < keys[j]) j++
      if (keys[j] >= key) break
      ids[i] = ids[j]; keys[i] = keys[j]; i = j
    }
    ids[i] = tail; keys[i] = key
    return id
  }
  return { reset, page, push, pop }
}
