# 校园步行路线

出发点在大榕树树冠下、草坪护索外。去一丹沿南科大中心东广场走到南门，去琳恩经过溪桥和跨水木桥，走进十字游廊。地标的 `at` 保存完整版场景的原名，可以从门前继续进入室内。

## 入口与分区

以米为单位，大榕树下的站位在 `(-187.14, 83.52)`。两座图书馆都在首屏的导航范围内。路径长度由 `way` 返回的三维折线累计，自动行走在离目标约半米处收步。

| 地点 | 路线长度 | 落点 |
| --- | ---: | --- |
| 一丹图书馆 | 117.2 米 | 南门广场，面向首层双开门 |
| 琳恩图书馆 | 157.0 米 | 十字游廊，面向西侧正门 |

| 导航数据 | 下载时机 | 压缩字节 |
| --- | --- | ---: |
| `surface.bin` | 随大榕树首屏包或由加载线程单独读取 | 82,976 |
| `rest.bin` | 接近区域边界或选择远端目标 | 936,827 |
| `halls.bin` | 靠近两馆、打开地图或选取馆内目标 | 6,407 |

三块只包含导航数据。启动区解包后，三个可转移数组共 692,415 字节，室外扩展完成后为 8,301,778 字节。室内层另占 227,408 字节。三维网格、角色和纹理另行按需加载。

## 网页调用

```js
import { createPaths } from './paths/index.js'

const url = new URL('./paths/', location.href)
const paths = await createPaths({ url, part: 'core' })
let player = paths.start
player = paths.move(player.x, player.z, 0.08, -0.03)
const hint = paths.way(player.x, player.z, paths.poi[0])
```

坐标以米计，X 向东、Z 向南、Y 为脚底高程。初始朝向以弧度表示，0 朝北，正值向西转。移动时传入本帧的位移量。将结果的 Y 加上视线高度即可得到眼睛位置。

- `height(x,z)` 在相邻可走格点插值。桥面和架空廊道使用对应的可走平面。
- `nearest(x,z)` 给出可走位置，适合地图选点。
- `route(x,z,poi)` 返回三维折线，`routes(x,z,targets)` 按输入顺序返回多条路线。
- `way(x,z,poi)` 返回 `{distance,next,points}`。距离按路线累计，`next` 位于当前可见的下一段。
- 场景加载线程先调用 `unpack.js` 的 `loadSurface(url, 'core')`，用 `postMessage({data},transfers)` 移交三个数组，再在主线程调用 `createPaths({data})`。

启动区含大榕树、两座图书馆和附近步道，全校地标信息随首包加载。`paths.covers(x,z,margin)` 判断该点到加载边界是否还有至少指定的米数。接近边界或在地图里选择区外目的地时，加载线程调用 `loadSurface(url, 'rest')`。主线程收到数组后调用 `paths.expand(data)`，它同步补齐剩余网格并保留已走路线、地标引用和坐标。`paths.full` 随后为真。首包状态下，区外目的地的路线为空。省略 part 会一次加载两部分。

室外网格边长 64 厘米。地面保留铺装与坡度代价，树干、外墙、门扇、栏杆、水边留出通行间隙。其余建筑的门和车辆按静止状态计。双层交叉处每个格点只保留一个平面，不能同时表达桥上、桥下和地下室。角色朝墙走时会沿接触面滑动，窄角无法斜穿。

## 走进图书馆

一丹南门、西侧学习区入口和琳恩正门有独立首层网格。为了让角色能穿过琳恩的四排刷卡机和报刊架之间的窄口，这里的格子缩到 16 厘米。两馆共用一份约 6.4 KB 的数据。

```js
import { loadSurface } from './paths/unpack.js'

const halls = await loadSurface(url, 'halls')
paths.attachHalls(halls.data)
const room = paths.indoor.find(t => t.id === 'lpress')
const guide = paths.way(player.x, player.z, room)
```

打开室内目的地或靠近入口时先载入一次。也可以将解包后的数组传给 `createPaths({url, data, halls: halls.data})`。同一份室内数据适配启动区和全校网格。 `paths.indoor` 保存一丹 4 处和琳恩 3 处首层目标，`library` 指明所在馆。原有 `paths.poi` 仍把两馆目标放在门前。

`paths.inside(x,z)` 返回首层参观区的 `yidan`、`lynn` 或 `null`。主入口默认关闭，寻路先按可开门规划。感应门扇让出通道后调用 `paths.setDoor('lynn', true)` 放行，关闭前传 `false`。一丹使用 `'yidan'`，西侧学习区入口常开。

短途直接在格点上搜索。跨区路线先查约 41 米见方的分区间通道，再沿经过的分区逐格细化。连续查询会根据当前位置在路线上的投影前移。走远或遇到遮挡时才重新规划。

## 校验

在仓库根目录用 Node.js 22 或更新版本运行。测试直接从 `docs/walk/paths` 读取三份发布数据。

```sh
node walk/paths/check.mjs
node walk/paths/check.mjs --list --pairs
```

- 默认检查线程传输、首屏至全校切换、两个主入口的双向闭门阻挡和开门后的往返。以约 9.8 厘米的步长移动，每前进约 59 厘米重取一次室外方向。当前 73 个室外目标与 7 处馆内目标全部可达。
- `--list` 输出全部目标的名称、坐标及从树下出发的路线长度。`--pairs` 增测 365 组跨区用例，五种步长在 3.7 至 24 厘米之间。
- 另在同一版场景中按每秒 30 次更新角色，逐一从树下前往上述目标。685,165 次位置采样均有地面支撑。最大单帧脚底高差 3.8 厘米，平滑视点高差 3.2 厘米。这里测的是角色移动与碰撞，渲染帧率取决于浏览器、设备和画质。

## 从完整场景生成

生成工具使用主场景和 `walk/cook` 的导出物，网页按需请求 `surface.bin`、`rest.bin` 和 `halls.bin`。在同一份开发场景中，用 `capture.js` 的 `capturePaths(vault,site)` 提取步行网格、地标、树干与边界。文件写到 `bake/`，`vault` 与场景导出共用。重新生成时使用独立的工作目录，避免混入上一次的校准文件。

```sh
mkdir -p bake/paths
WALK_EXPORT=1 WALK_PREVIEW=1 node walk/paths/bake.mjs bake bake/paths/base.bin
c++ -O3 -std=c++17 -fopenmp walk/paths/paving.cpp -o bake/paths/paving
bake/paths/paving bake/cost.raw bake/cm.raw bake/paving.raw bake/floor.raw
```

这一步读取 `world.raw`、`surfaces.raw` 和初次可见性计算的 `sight.raw`。按 `walk/cook` 的步骤生成 `proxies.raw` 后，执行 `python3 walk/cook/paving.py` 将脚下铺面补入可见性数据。再按最终保留的三角面修订静态碰撞，并重新烘焙地块光照。

```sh
c++ -O3 -std=c++17 -fopenmp walk/paths/walls.cpp -o bake/paths/walls
bake/paths/walls bake/cost.raw bake/floor.raw bake/walls.raw
WALK_MESH=bake node walk/paths/bake.mjs bake bake/paths/complete.bin
node walk/paths/split.mjs bake/paths/complete.bin docs/walk/paths
c++ -O3 -std=c++17 -fopenmp walk/paths/libraries.cpp -o bake/paths/libraries
node walk/paths/interior.mjs
node walk/paths/check.mjs
```

`WALK_MESH` 从 `shapes.json` 和 `shapes.bin` 提取沿路绿篱、路缘和荔园砖巷。`undergrowth.mjs` 在生成时使用 `walk/green` 的树种、朝向和低枝高度，为路径搜索标记通行代价。角色可以擦过稀疏的枝叶，主路径尽量避开密集灌木、突出台阶和低矮连廊。

部署时重新运行 `node walk/build.mjs`，把同版的 `surface.bin` 嵌入 `banyan.pack`。更新导航数据时，同步修改 `unpack.js` 中的导航缓存版本和启动包的版本参数，确保两个室外分区能正确拼接。
