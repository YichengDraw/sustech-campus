# 九山一水 · 南方科技大学

这是离线校园漫游的可编辑工程。日常游玩可直接打开同名 HTML 文件。这里保留了生成它所需的运行代码、资源、地图和构建脚本，适合继续调整校园场景。

## 在本机重新构建

使用 Node.js 22 和 npm。在仓库根目录中运行以下两行。

```sh
npm ci
npm run restore
npm run offline
```

首次安装 npm 依赖需要网络。默认生成到仓库根目录的 `dist/九山一水·南方科技大学.html`。也可以设置环境变量 `CAMPUS_RELEASE` 指向其他输出目录。

调试时运行 `node build.mjs --dev`，随后运行 `python3 -m http.server 8050 --bind 127.0.0.1 --directory site`，用启用了硬件加速的浏览器打开 `http://127.0.0.1:8050`。只改过 JS 时可以运行 `node build.mjs --dev --code`。改过资源就重新执行完整的开发构建。若需在没有网络时继续用原版，保留已交付的单文件即可。

## 在哪里修改

- 同一条航线可以从 `?ride=0&light=blue` 开始。用 `&hold` 把镜头暂停在指定秒数，按 L 轮换光线，Shift + L 回看。航线曲线在 `film/riverTrack.js`，时刻、风雨和接管操作在 `src/flightTour.js`。
- 入口和交互在 `src/main.js`、`src/interface.js`、`src/player.js` 和 `src/physics.js`。
- 按 J 选择的主题路线在 `src/itineraries.json`。用 `?compare=566` 或 Shift + V 打开实景对照，`src/paired.json` 存放经过校准的机位。83 个可旋转对照机位的街景由原站在线提供，重建画面用相同视角、视场角和缩放比例重绘，细节见 `src/alignment.js`。普通漫游、导览、相机和天气控制在本地运行。
- 建筑和环境分区由 `build.mjs` 按各目录的 `READY` 与 `index.js` 装配。每次构建会重新生成 `src/features.js`。
- 用 Shift + P 打开摄影面板，选择“电影”或“实拍与全景”。120 个对照机位在 `src/tripod.json`，如 `?frame=~686` 为第二学生餐厅东门。另有 55 个坐标在 `src/gallery.json`，如 `?frame=@quiet` 为涵泳图书馆，`?frame=@vistaWater` 为阅湖。选中后可按机位所设的时刻调用三维太阳与灯光。相机参数直接随工程提供。
- 同机位取景用 `?at=地点&day=265&time=10.35&wind=2&frame=&plate=-138.12,41,-220.242,178.01,-4,62.12`，将地点替换为地图落点名并用 URL 编码。plate 六项依次为相机中心 x / y / z（米）、方位角（北为 0°，顺时针）、仰角、垂直视角。坐标轴为东、上、南。点“返回”回到起始落点，点“在这里漫游”按当前取景方向进入飞行模式。
- 地形、校园地图和水域使用 `data/`、`assets/` 与各分区的 `assets/`。公开地图及其出处在 `geo/release/`。POI、相对高度和室内布置含推定数据。
- 风、雨、浪、流场、折射、水下照明和物体浮沉可从 `hydro/`、`src/terrain.js`、`src/buoyancy.js` 开始看。三维刚体和行走碰撞由 Rapier 处理。`src/lakeLab.js` 为阅湖投放模式，加 `?waterLab` 进入。`hydro/sea/kernel.js` 已含波动计算所需的 WebAssembly。如要修改频谱内核，随包提供了 `fft.c`、`orbit.h` 与 `build.sh`，在安装了 Clang 和 wasm-ld 18 的 Linux 主机运行 `bash hydro/sea/build.sh` 后重新打包。
- `src/radiance.js`、`src/surfaceLight.js` 与各区材质使用预先计算的光照。改动墙体和灯位后部分预计算照明可能与新几何失配，固定表面会按几何匹配加载。此包带有运行所需的预计算结果。电影拍摄工程、逐帧母版、原始全景和离线光照计算服务器环境单独保存。
- 资料范围和限制见 `guide/field.md`。部分外部教室全景和校方资料链接只在联网时可用。地图中使用的开源资料、署名及第三方许可见 `geo/release/SOURCES.md`、`guide/licenses.txt` 与 `guide/Apache-2.0`。背景建筑数据等材料含非商业使用条款，公开传播或商用前请逐项核对。学校名称和校徽用于标示实景地点，属于非官方校园重建。

