import * as T from 'three'
import {cases} from './paper.js'
import {banners} from './rack.js'

export function buildGallery(k){
 const g=new T.Group()
 g.name='一丹二层 · 鄉土'
 k.getZone().add(g)
 cases(k,g);banners(k,g)
 k.updaters.push((dt,t,camera)=>{
  const p=camera.position
  g.visible=Math.abs(p.y-k.ground-6.4)<9.1&&Math.hypot(p.x+183.725,p.z+15.98)<49
 })
 k.spawn('一丹 · 鄉土展',[-191.43,-16.176],5.008,[-187.831,-15.733],6.151)
 Object.assign(k.spawns.at(-1),{desc:'2025 年 9 月临展回顾。彩膜可轻拨，走近白板按 E 读图。',aliases:['鄉土','乡土展','福光村展','一丹展览区'],kind:'室内'})
}
