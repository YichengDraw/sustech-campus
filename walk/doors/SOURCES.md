# 一丹与琳恩的入口

位置、门宽、开向及拉手参考项目原场景 [一丹图书馆](../../center/parts.js)、[琳恩图书馆](../../library/index.js) 和 [门把手](../../library/pull.js)。双扇门、合页、金属门楣、感应器和运动控制在此重建。靠近时自动打开是漫游交互设计，状态由两侧的行人位置和接近速度驱动。门扇让出通道后步行地图才会放行。

门楣采用 [Noto Sans CJK SC Regular](https://github.com/notofonts/noto-cjk) 与 [DejaVu Sans](https://dejavu-fonts.github.io/License.html) 排印，网页只使用栅格图。设置 `CJK_FONT` 与 `LATIN_FONT` 分别指向两份字体文件，安装 Pillow 和 NumPy 后运行 [plate.py](plate.py)，将生成的 `plates.webp` 复制到 `docs/walk/doors/`。

## 反射

大榕树、南科大中心、第一教学楼和两馆正门的五张全景均由项目场景生成。每张图是 1024 × 512 的 sRGB WebP。浏览器按玩家所在位置选用附近贴图。标准和精细画质在门前七米内按需单独绘制当前角色。门闭合时共用一台反射相机，开启时按两扇玻璃各自的方向投影，近景缓冲区在离开后释放。

在开发副本运行 `node walk/build.mjs --dev`，通过本地 HTTP 打开 `docs`。将 [probes.js](probes.js) 放在该开发副本的 `docs/walk/doors/`，待校园出现后，可在浏览器控制台调用下列代码。每个文件以机位名保存到 `docs/walk/doors/`。正式版只读取这些贴图。

```js
const {bakeProbe,probeSites}=await import('./walk/doors/probes.js')
const ctx=window.ctx
ctx.pause()
try {
  for(const [name,site] of Object.entries(probeSites)){
    const blob=await bakeProbe(ctx,site)
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob)
    a.download=name+'.webp'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1500)
  }
} finally {
  ctx.resume()
}
```

原创程序按 [MIT 许可](../../LICENSE) 提供。校园几何、地图、字形和标识依照原有的 [来源与许可](../../NOTICE.md)。
