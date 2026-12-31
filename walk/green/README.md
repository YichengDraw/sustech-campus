# 校园植被

出生点设在大榕树下，树心位于 `(-182.62, 75.31)`，坐标单位为米，南为正 Z。大榕树的主枝、气根和横根参考校园全景 137–139 与原场景 `src/banyan.js`。树形和枝叶由程序生成，具体枝条的位置是近似值。

## 行走时加载哪些内容

开场读树皮、枝叶、远树图集、大榕树光照与中心种植区。开场画质决定树皮、枝叶和光照的精度。轻量档树皮与枝叶合计 51,616 字节，标准档 81,548 字节，精细档 119,230 字节。大榕树的根部和枝叶在后台生成，同一类植物共用一份几何数据。画质切换稳定 0.72 秒后，后台生成新精度的树干与树冠。新模型就绪后再替换画面中的大榕树。走出 193 米后回收大榕树的显存缓冲，保留顶点数组，回到出生点时直接取用。远近树形交接时用约 0.73 秒过渡。

- `stands/` 保存原校园场景的 40,904 个种植点。每点 10 字节，保留位置、高度、树种、比例、亮度和朝向。外层按 832 米分区，区内再按 32 米裁剪。离开后回收场地数据。
- `beds/` 包含 218,407 簇水岸树叶、花箱和灌丛。每簇 16 字节，含两根定位轴。按 64 米取数据、8 米估算可见性，沿街仅绘制视野内的部分。新到的叶片逐批加入，相邻植被按距离和叶量分摊绘制额度。
- `reading.js` 还原一丹图书馆一楼的五盆植物，沿用原场景位置。靠近阅览室时生成叶片、花盆和阴影，走远后回收。
- `meadow.js` 在脚下和前方的草地采样，每帧至多读取 256 个地面点。草叶与落叶共用这些点，材质随树影改变。
- `roots.webp` 覆盖 48 米见方。以 `(x + 211.62, z - 46.31) / 48` 采样，左上原点。红色表示树冠遮光，绿色表示根部接触影，蓝色储存树干上方的叶片透光率平方根。`shade/` 存放其余树木的 128 米地块投影。
- `state.panorama = true` 用于离线全景反射，行为由 `update` 读取。第一人称和第三人称的视锥会随镜头方向和画面宽高比更新。

## 材料与地理数据

- 叶簇来自项目自行生成的 `assets/tex/foliage.webp`。制作者以叶片、枝轴、花和果实的三角网格生成图集。这里取第一行四格，缩放、重排，并给透明度分级。用于识别原场景种植面的 `ash.png`、`oak.png` 只提供编号，漫游版的枝叶使用上述图集。
- 树皮使用 Charlotte Baglioni 制作的 [Japanese Camphor Bark](https://polyhaven.com/a/japanese_camphor_bark)，源文件是资源包内的 `assets/tex/bark.jpg`，缩放后转为 WebP。该材质采用 [Poly Haven CC0](https://polyhaven.com/license)。
- 大榕树、行道树、低草与盆栽由本项目代码生成。树形参考 [原版大榕树](../../src/banyan.js)，种植点取自 [原版校园植被](../../src/vegetation.js)。日照图、树影与远景树冠用上述模型和材质渲染。树木分布包含人工布置和依据地表生成的点位，未逐株实测。
- 原创代码采用 [MIT 许可](../../LICENSE)。地表和植被数据包含修改后的 2025 年 Copernicus Sentinel 数据。相关地形、OpenStreetMap 及数据许可见 [项目署名](../../guide/licenses.txt) 与 [地图数据说明](../../geo/release/SOURCES.md)。

## 重新生成资源

网站直接使用 `docs/walk/green/`。修改树形时，在 Linux 上准备 Node.js、C++17、OpenMP、Embree 3、Python 3.10 及以上版本和可用的 WebGL 2。以下命令在仓库根目录执行。

```sh
npm ci
python3 -m pip install numpy Pillow playwright
python3 -m playwright install chromium
python3 walk/green/bake/build.py
```

默认读取已发布的种植点、树皮和叶片。脚本按两档几何追踪天空遮蔽和日照，再由 Chromium 投影枝叶与阴影。光线按固定日照方向 `normalize(0.42, 0.804, 0.42)` 计算。光照改变时需要重算树影。

仅需生成轻量档和标准档树皮、叶片时，执行 `python3 walk/green/bake/build.py --variants-only`。大榕树投影的轻量和标准版本由 [全站材质生成脚本](../cook/sizes.py) 单独生成。

需要重做原始植栽和纹理时，先用 `npm run restore` 恢复 `assets/tex`。完整校园场景初始化后，在 [场景导出函数](../cook/extract.js) 中使用以下代码保存种植点。将 `green.json`、`shapes.json`、`world.raw` 放在同一个 `bake` 目录。

```js
const stand = D.trees.map(({x,z,y,t,s,scaleX,value,variation}) =>
  [x,z,y,t,s,scaleX,value,variation].map(v => +v.toFixed(3)))
await vault('green.json', new Blob([JSON.stringify(stand)]), false)
```

```sh
python3 walk/green/bake/build.py --scene bake --textures assets/tex
node walk/build.mjs
```

完整原场景中 `foliage.webp`、`ash.png`、`oak.png` 的贴图编号为 122、211、214。重导场景若编号变化，同步调整 `bake/assets.py` 的材质索引与 `walk/cook/selection.h` 的过滤条件。
