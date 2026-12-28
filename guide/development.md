# 本地运行

在仓库根目录运行以下命令，打开 [校园首页](http://127.0.0.1:8050/)。

```sh
python3 -m http.server 8050 --bind 127.0.0.1 --directory docs
```

## 重新构建

使用 Node.js 22.15 或以上版本。

```sh
npm ci
npm run build
```

如需编辑场景资源，运行 `npm run restore`，修改后运行 `npm run repack`。恢复资源后也可以运行 `npm run offline`，生成的单文件在 dist 目录。
