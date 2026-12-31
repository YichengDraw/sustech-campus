// Use the same dev scene and binary writer as walk/cook/extract.js.
async function capturePaths(vault, site) {
  const { D } = site
  const { step, nx, nz, x0, z0, field, heights } = D.walkGraph()
  const { bounds, buildings, roads } = D.g
  const spawns = D.spawns.map(({ name, pos, target }) => ({ name, pos, target }))
  const json = value => new Blob([JSON.stringify(value)])
  const gzip = async view => {
    const packed = new Blob([view]).stream().pipeThrough(new CompressionStream('gzip'))
    return new Response(packed).blob()
  }
  await vault('field.gz', await gzip(field), false)
  await vault('heights.gz', await gzip(heights), false)
  const trees = D.trees.map(({ x, z, y, t, s, scaleX, value, variation }) =>
    [x, z, y, t, s, scaleX, value, variation].map(v => Math.round(v * 1000) / 1000))
  await vault('green.json', json(trees), false)
  await vault('static.json', json({ step, nx, nz, x0, z0, bounds, buildings, roads, spawns }), false)
}
