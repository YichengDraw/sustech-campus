// Ground floor visitor areas, in campus coordinates. The circular southeast
// facade clips the edge of Yidan's lobby. The portal points are on both maps.
export const entries = {
  west: { x: -215.87, z: -27.52 },
  yidan: { x: -194.5, z: -9.9 },
  lynn: { x: -178.8, z: 230.96 }
}
export const rooms = [
  ['ystudy','一丹 24 小时学习区','yidan',-194.21,-15.48,'一丹 24 小时学习区'],
  ['yhall','一丹一层中庭','yidan',-187.43,-19.03,'一丹一层中庭'],
  ['ybooks','一丹灯光书墙','yidan',-177.42,-26.30,'一丹一层 · 灯光书墙'],
  ['lhall','琳恩服务大厅','lynn',-167.72,230.42,'琳恩图书馆 · 十字游廊'],
  ['lpress','琳恩报刊阅览区','lynn',-169.75,224.15,'琳恩图书馆 · 报刊阅览区'],
  ['lstudy','琳恩一层自习区','lynn',-166.91,213.36,'琳恩图书馆 · 一层自习区'],
  ['ywest','一丹西门学习区','yidan',-211.83,-24.68,'一丹 24 小时学习区']
]
export function inside(x,z) {
  if (z <= -12.14 && z >= -38.95 && x > -218 && x <= -171.5) {
    const left = z < -34.67 ? -208.09 + (-34.67-z)*6.6/11.71 :
      z < -20.84 ? -217.84 + (-20.84-z)*9.75/13.83 :
      z < -13.45 ? -217.84 + (z+20.84)*8.12/7.39 : -209.72 + (z+13.45)*4.27/1.31
    if (x >= left && (x <= -176.75 || z <= -22.23 || (x+176.75)**2 + (z+22.23)**2 < 10.09**2)) return 'yidan'
  }
  if (x >= -175.59 && x < -153.8 && z > 209.8 && z < 241.2) return 'lynn'
  return null
}
// Keep an apron on both sides of the map join. The outdoor navigation
// surface finishes in front of these doors and does not reach the sill.
export function westApron(x,z,extension=0) {
  const a = x + 214.0375, b = z + 26.2337
  const normal = a*.8173 + b*.5762
  return normal <= 0 && normal > -1.18-extension && Math.abs(a*.5762-b*.8173) < 1.27+extension
}
function zone(x,z) {
  if (x < -212 && westApron(x,z)) return 'yidan'
  if (z < -10.04 && z >= -12.14 && Math.abs(x+194.5) < 2.23) return 'yidan'
  if (x > -177.7 && x <= -175.59 && Math.abs(z-230.962) < 1.93) return 'lynn'
  return inside(x,z)
}
export function connectHalls(nav, outside, surface) {
  let layer
  const open = { yidan: false, lynn: false }
  const indoor = rooms.map(([id,name,library,x,z,at]) => ({
    id, name, library, x, z, at, y: library === 'yidan' ? 23.47 : 22.66, kind: '室内'
  }))
  function entrance(id,x,z,dest) {
    if (id !== 'yidan') return entries[id]
    const a = entries.yidan, b = entries.west
    if (dest.id === 'ywest' && Math.hypot(x-a.x,z-a.z)>6) return b
    const score = p => Math.hypot(x-p.x,z-p.z) + Math.hypot(dest.x-p.x,dest.z-p.z)
    return score(b) < score(a) ? b : a
  }
  function route(x,z,dest) {
    if (!layer) return dest.library ? [] : outside().route(x,z,dest)
    const a = zone(x,z), b = zone(dest.x,dest.z)
    if (!a && !b) return outside().route(x,z,dest)
    if (!nav.covers(dest.x,dest.z)) return []
    if (a === b) return layer.route(x,z,dest)
    const line = []
    if (a) {
      const q = entrance(a,x,z,dest), p = layer.route(x,z,q)
      if (!p.length) return []
      line.push(...p.slice(0,-1))
      x = q.x; z = q.z
    }
    const to = b ? entrance(b,x,z,dest) : dest
    if (Math.hypot(x-to.x,z-to.z) > .001) {
      const middle = outside().route(x,z,to)
      if (!middle.length) return []
      if (!b) return line.concat(middle)
      line.push(...middle.slice(0,-1))
    }
    if (!b) return line.concat(outside().nearest(to.x,to.z))
    const end = layer.route(to.x,to.z,dest)
    return end.length ? line.concat(end) : []
  }
  function move(x,z,dx,dz) {
    if (!layer || (Math.abs(z+24)>19 && Math.abs(z-225)>23) || x < -220 || x > -150) return outside().move(x,z,dx,dz)
    const n = Math.ceil(Math.hypot(dx,dz)/.1) || 1
    dx /= n; dz /= n
    let p
    for (let i=0;i<n;i++) {
      const k = zone(x,z)
      if (k) {
        let u = dx, v = dz
        if (!open[k]) {
          if (k === 'yidan' && Math.abs(x+194.5)<1.65 && Math.abs(z+dz+12.14)<.38 && (z+12.14)*dz<0) v = 0
          if (k === 'lynn' && Math.abs(z-230.962)<1.65 && Math.abs(x+dx+175.59)<.38 && (x+175.59)*dx<0) u = 0
        }
        p = layer.move(x,z,u,v)
      } else p = outside().move(x,z,dx,dz)
      // Avoid snapping across wall ends on the overlap between resolutions.
      const next = zone(p.x,p.z)
      if (k !== next && !(next ? layer : outside()).free(p.x,p.z)) {
        p = (k ? layer : outside()).nearest(x,z)
        break
      }
      x = p.x; z = p.z
    }
    return p
  }
  const at = (x,z) => layer && zone(x,z) ? layer : outside()
  return {
    indoor, inside, move, route,
    attachHalls(data) {
      if (!layer) layer = surface(data,new Map())
      return nav
    },
    setDoor(id, value) { if (id === 'yidan' || id === 'lynn') open[id] = !!value },
    height(x,z) { return at(x,z).height(x,z) },
    nearest(x,z) { return at(x,z).nearest(x,z) },
    routes(x,z,dest) { return dest.map(d => route(x,z,d)) },
    way(x,z,dest) {
      if (!zone(x,z) && !zone(dest.x,dest.z)) return outside().way(x,z,dest)
      const points = route(x,z,dest)
      let distance = points.length ? 0 : Infinity
      for (let i=1;i<points.length;i++) {
        const a=points[i-1], b=points[i]
        distance += Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
      }
      return { points, distance, next: points[1] || points[0] || null }
    }
  }
}
