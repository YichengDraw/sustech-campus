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
