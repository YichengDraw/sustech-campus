# 九山一水 · 雨后

[进入南科大三维校园](https://yichengdraw.github.io/sustech-campus/)　·　[四号桥试车](https://yichengdraw.github.io/sustech-campus/bridge.html)　·　[哪些地方能走进去](guide/field.md)

从一号桥出发，沿大沙河走进校园。可以骑行、驾驶校巴、到图书馆找座位，也可以飞到山谷上空，观察太阳与树影。这是根据公开资料制作的非官方校园重建。

![从校园南侧望向山谷，教学楼、运动场和书院沿河谷分布](docs/landscapes/02.webp)

## 试玩

完整场景需要 WebGL 2。推荐在开启硬件加速的电脑浏览器中运行。三维资源共约 394 MB，下载完成后还要生成几何、碰撞和光照，首次进入可能需要几分钟。浏览器允许时会缓存分块。手机可先选约 1.7 MB 的四号桥试车，点巡航自动往返，也能用触摸踏板接管。

- **W A S D** 移动，拖动环视，**E** 互动。
- **M** 搜索地点，**J** 打开七条路线，**[ / ]** 切换站点。
- **F** 进入飞行，空格上升，**C** 下降。**T** 调整时间与天气。
- [从一号桥开始 16 站漫游](https://yichengdraw.github.io/sustech-campus/play.html?walk=eaves&leg=1) · [去阅湖](https://yichengdraw.github.io/sustech-campus/play.html?at=阅湖)

## 本地运行

仓库的 docs 目录可直接作为静态站点使用。安装 Python 3，在仓库根目录运行以下命令，打开 http://127.0.0.1:8050/ 。

```sh
python3 -m http.server 8050 --bind 127.0.0.1 --directory docs
```

## 修改和构建

安装 Node.js 22.15 或更新的 22.x 版本。修改三维代码后运行以下命令。

```sh
npm ci
npm run build
npm run serve
```

- 首页是 docs/index.html、home.css 和 home.js。docs/load.js 下载资源并交给场景程序。src/main.js 用 Three.js 绘制校园，Rapier 处理行走和碰撞。各建筑分区由 build.mjs 装配。
- docs/packs 内的 47 个分块组成 ZIP。infra/files.json 记录 148 个资源的原目录。只改 JS 时可以直接构建。编辑资源前，运行 `npm run restore` 解包到各分区，已有文件会保留，需约 1.4 GB 可用空间。改好后执行 `npm run repack`，更新资源和程序。
- 还原资源后，`npm run offline` 在 dist 下输出单个 HTML，`npm run dev` 生成 site 调试版。[构建细节](guide/development.md) · [四号桥独立工程](bridge/README.md)
- GitHub Pages 从 main 分支的 /docs 发布。提交时同时保留源文件和重新生成的网页。

## 复原范围与许可

底图有 136 个建筑体块，塔楼、裙楼和连廊分开计数。历史全景、公开照片和楼层图来自不同时期。室内陈设、施工状态、植物与灯光包含估计。四号桥外的海湾和掉头平台专为试车设计。

原创程序代码采用 [MIT 许可](LICENSE)。地图、外部数据和媒体保留各自的使用条件。外围建筑中的 GBA.LoD1 数据限非商业使用。详见[使用范围与署名](NOTICE.md)、[地图来源](geo/release/SOURCES.md)和[依赖许可](guide/licenses.txt)。
