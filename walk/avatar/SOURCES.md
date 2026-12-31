# 校园漫步角色

角色是虚构的成年学生。肩带、双层书包、拉环、水杯、眼镜和服装文字为本项目设计。衣服上的 SUSTech 字样指[南方科技大学](https://www.sustech.edu.cn/)，文字用 [DejaVu Sans](https://dejavu-fonts.github.io/License.html) 排印后烘焙到材质中。单车沿用项目内 [cycleModel.js](../../src/cycleModel.js) 的轴距、轮径、车架与把手尺寸，为骑行姿势降低座垫，分别驱动车轮、前叉、曲柄和脚踏。

## 第三方素材

[MakeHuman Community 的人体数据](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data)和[系统素材包](https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip)中采用的模型、形态参数和贴图以 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 发布。

- 基础模型和蒙皮取自 `base.obj`、`default.mhskel` 和 `default_weights.mhw`。体型与面部使用 `asian-male-young`、`head-oval`、`nose-scale-depth-incr`、`chin-height-incr`、`mouth-angles-up`。
- 皮肤使用 `young_asian_male`，短发使用 `short01`，眉毛使用 `eyebrow009`，眼睛使用 `low-poly` 和 `brown`。
- 衣服与裤子使用 `male_casualsuit06`，鞋使用 `shoes05`。调整了版型、褶皱、配色、图案、发际线、手指握姿与几何细节。图集中只保留穿衣后所用的皮肤区域。

## 网页资源

`docs/walk/avatar` 按当前画质加载同一角色的一个版本。

| 画质 | 网格与贴图 | 三角形 | 下载字节 |
|---|---|---:|---:|
| 轻量 | `walk-lite.bin`、`cloth-lite.webp` | 13,881 | 196,388 |
| 标准 | `walk.bin`、`cloth.webp` | 21,920 | 331,479 |
| 精细 | `walk-hd.bin`、`cloth-hd.webp` | 30,492 | 625,882 |

单车 `bike.bin` 在玩家首次选择骑行时加载。第一人称跳过头部和书包主体，保留肩带、衣服和手脚。两个视角共用同一套运动数据。水面和门扇的反射镜头会单独画出完整的人物。

书包接缝、棉布织纹和后颈发丝都在离线制作时生成。肩带在衣服上的遮蔽通过采样相邻布料及身体表面预先算出，打进原有贴图。标准档从同一张贴图计算布面起伏，轻量档省去这一步。

## 网格格式

[mesh.js](mesh.js) 读取经 gzip 压缩的网格。文件头为小端序的四个 32 位无符号整数，依次为顶点数、索引数、第一人称可见索引数和关节数。随后是静止关节坐标、按通道差分存储的顶点、变长三角形索引和可选的手指形变。每个顶点包含以米为单位量化的位置、八面体法线、纹理坐标、预计算环境遮蔽和颜色、表面类别、最多四个关节及其权重。浏览器在加载时解码，在顶点着色器里完成骨骼变形。


## 从源素材生成

网页已经包含生成好的资源。重新制作角色时，可在仓库根目录用 Python 3.12 的独立环境运行 [bake](bake/) 中的脚本。建立一个临时目录，把上面链接的系统素材包原样放到 `packs/makehuman_system_assets.zip`，再从指定版本的 `makehuman/data` 复制下表所列文件，放进同级的 `src` 目录。每个文件保留原名，直接放在 `src` 下。

| 上游目录 | 文件 |
|---|---|
| `3dobjs` | `base.obj` |
| `rigs` | `default.mhskel`、`default_weights.mhw` |
| `targets/macrodetails` | `asian-male-young.target` |
| `targets/head` | `head-oval.target` |
| `targets/nose` | `nose-scale-depth-incr.target` |
| `targets/chin` | `chin-height-incr.target` |
| `targets/mouth` | `mouth-angles-up.target` |

把 `WALK_SOURCE` 设为上述临时目录的绝对路径。Linux 默认读取 DejaVu Sans，其他字体位置可用 `WALK_FONT` 指向文件名前缀，例如 `/usr/share/fonts/truetype/dejavu/DejaVuSans`。只把排版结果写入图集。

```sh
python -m pip install -r walk/avatar/bake/requirements.txt
scripts="$PWD/walk/avatar/bake"
mkdir -p "$WALK_SOURCE/out"
cd "$WALK_SOURCE/out"
python "$scripts/student.py"
python "$scripts/bike.py"
```

当前目录生成四份网格和三张 WebP 图集，确认后复制到仓库的 `docs/walk/avatar/`。标准版和轻量版将发丝透明度压到八档，在保留轮廓的同时缩小下载体积。原创程序代码适用仓库的 [MIT 许可](../../LICENSE)，第三方素材和学校标识的说明见 [NOTICE](../../NOTICE.md)。
