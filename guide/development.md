# 本地运行

在仓库根目录运行以下命令，打开 [校园首页](http://127.0.0.1:8050/)。

```sh
python3 -m http.server 8050 --bind 127.0.0.1 --directory docs
```

静态文件已在 `docs` 中。首页是从大榕树下出发的漫游。`guide.html` 是出发点与影片，`play.html` 是保留校巴、天气和更多室内的全景版。

## 重新构建

使用 Node.js 22.15 或以上版本。

```sh
npm ci
npm run build
```

单独改首页的移动、相机、导航或着色器时，修改 `walk/`，然后运行 `npm run walk`。这只会打包主线程、加载线程和大榕树附近的首屏数据。页面和样式在 `docs/index.html`、`docs/walk/view.css`。打开 `/?goal=lynn` 可以从树下预选琳恩，`/?panel=map` 直接打开地图。

按区域重建建筑、光照、导航和人物的步骤见[场景分区](../walk/cook/README.md)、[步行路线](../walk/paths/README.md)、[角色](../walk/avatar/SOURCES.md)和[植被](../walk/green/README.md)。网页直接使用预计算结果。

如需编辑全景版场景资源，运行 `npm run restore`，修改后运行 `npm run repack`。恢复资源后也可以运行 `npm run offline`，生成的单文件在 dist 目录。

## 查看加载与绘制开销

首屏用的 `banyan.pack` 有 343,703 字节，包含大榕树周围五块几何、附近步道和全校索引。人物、植被、街区贴图和网页程序另行加载。树下场景就绪后，浏览器按位置、朝向和画质继续加载沿途地块。

以下为一次 Chromium 冷启动测试。服务器将总带宽限制到 12 Mbps，每个请求增加 65 毫秒延迟，对网页、脚本和样式启用 gzip。首帧时间取浏览器的 `banyan-ready` 标记。传输量统计从打开页面到树下静置约 3 秒的响应正文，含加载线程，不含 HTTP 头。

| 测试环境 | 首帧 | 树下累计传输量 |
| --- | ---: | ---: |
| 桌面 1440 × 875 | 1.78 秒 | 2.71 MB |
| 模拟触屏 390 × 844，CPU 放慢三倍 | 2.51 秒 | 1.92 MB |

同一台服务器将网络改为 1.8 Mbps、260 毫秒延迟，以模拟触屏画质从树下骑行约 1.1 公里到医学院。全校有 1,440 块室外几何和 4 块馆内几何，这一路最多保留 22 块，沿途释放 107 块。每隔约 200 毫秒检查一次，977 次采样中所在位置的三层几何都已到齐。手机测试沿用服务器显卡，实际帧率受设备影响。

本地运行 `node walk/build.mjs --dev`，刷新页面后可以在控制台检查以下数值。

```js
performance.getEntriesByName('banyan-ready')[0].startTime
const {core, live, pending, evicted, total} = window.ctx.stats().stream
console.table({core, live, pending, evicted, total})
```

`core` 是入口块数，`live` 是已载入块数，`pending` 是等待加载或提交的块数，`evicted` 是累计释放数，`total` 是全校块数。发布前运行 `npm run walk` 关闭调试接口。
