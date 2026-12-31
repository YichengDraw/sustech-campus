# 从完整校园生成步行版

首页沿用全景版的米制坐标、路面、建筑和材质。网页读取 `docs/walk` 中的成品，运行和改前端只需[常规构建](../../guide/development.md)。以下步骤用于修改原始场景后重新计算地块。

## 在 Linux 上生成

先准备支持 WebGL 2 的 Chromium、Node.js 22.15 以上版本、C++17、OpenMP、Embree 3、meshoptimizer、nlohmann/json、zlib、Python 3.10 以上版本以及 NumPy、Pillow 10 以上版本和 Playwright。中间数据有数 GB，建议在单独的工作副本运行。下列命令均在仓库根目录执行。

```sh
npm ci
npm run restore
npm run dev -- --separate
python3 walk/cook/export.py
bash walk/cook/bake.sh
```

`export.py` 启动本机临时服务器，在同一帧导出几何体、贴图、道路、植物与可通行区域到 `bake/`。可用 `CHROMIUM` 指定浏览器程序，用 `CHROMIUM_ARGS` 设置 Linux 显卡参数。默认找 Playwright 的 Chromium。程序结束时关闭浏览器和临时服务。

`bake.sh` 使用 `CXX`、`CXXFLAGS`、`PYTHON`、`OMP_NUM_THREADS`。它把实例展开到世界坐标，依各处行人的眼高筛选可见面，保留脚下的真实铺装，重建步行和室内网格，计算直射光、近场遮挡、室内漫反射和水面可见范围，再按距离与地域生成地块及贴图。门牌与书架等局部细节单独归入纹理图集。贴图索引随原始场景的导出顺序变化，改动场景结构时请重新核对 `selection.h`、`palette.py`、`reading.py` 和植被材质所用的编号。

[沿路植被](../green/README.md)、[人物](../avatar/SOURCES.md)和[门厅反射](../doors/SOURCES.md)可分别更新。只改贴图分级时运行 `python3 walk/cook/sizes.py`。改完分区或导航后，执行 `npm run walk` 重新生成入口包。发布前按[导航说明](../paths/README.md)核对初始分区和其余步道的版本。

## 网页在什么时候下载

- 地面和建筑分为 128 米和 64 米的方格，远处保留轮廓，近处补窗框、铺面和标牌。入口包内含树下五块几何、步行区、平面图、地形和水面可见范围。
- `letters.cpp` 按 128 米方格收集门牌、楼名等实际用到的纹理区域，`atlas.py` 给文字留出边距再打包。`page.cpp` 同步修改网格里的取样坐标。改动地块、贴图坐标或步道网格时，在 `walk/version.mjs` 递增版本号再构建，以免浏览器混用新旧资源。
- `ranges.js` 和 `green/clip.js` 把已加载的建筑和树木进一步分组。转动相机时，只绘制可能出现在画面里的部分。
- `stream.js` 根据人所在位置、行进方向和画质为请求排序。浏览器工作线程解包，主线程分帧提交。相邻分区共用贴图，人在边界附近来回走时保留刚经过的地块。走远后释放几何与贴图。
- 到馆前才加载一丹与琳恩的室内层。水面进入视野时才绘制镜像。打开设置或校园地图时暂停场景绘制，原地不动时逐步降低刷新频率。切到后台时停止绘制。
- `node walk/build.mjs --dev` 会额外公开本地调试对象 `window.ctx`。可用 `ctx.stats()` 查看当前地块、贴图和绘制状态，用 `performance.getEntriesByName('banyan-ready')` 读取第一帧的提交时间。发布时使用 `npm run walk`。
