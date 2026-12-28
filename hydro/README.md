# 校园水系

`hydro/READY` 启用。主站通过 `installWater({THREE,D,H,U,scene,camera,renderer,climate})` 连接。当前水位、单位法线、平均水平流速和垂向速度取自 `D.hydro.sample(x,z,k,t)`。坐标与水位均为米，流速为米每秒。k 可传水片或其字符串编号。省略 t 使用当前时刻，省略 k 时由岸线判断。水外返回 null。入水通过 `D.splash(x,z,power,options)`，光学吸收和散射底色由 `D.hydro.medium(k)` 返回。

## 复测

- `site.climate.setWeather(0…5)` 依次切换晴、阴、雨、多云、晨雾、雷雨。用 `site.climate.setWind(5,236)` 调到五级风，来向 236 度。`site.climate.resetWind()` 恢复天气自带风向风级。`site.climate.setRate(25)` 单位毫米每小时。风和降雨变化有过渡时间。site 只在开发包暴露。
- `sea/fft.c` 编译到内嵌 WebAssembly，`sea/build.sh` 和 `sea/benchmark.mjs` 可复测。三段 128×128 频谱，共 21,372 个方向模式，在 85 米参考迎风距离用有限水深与毛细重力色散。详见 `qa/fft.json`。近岸乘以实际有效迎风距离和背风遮挡。三段都是空间周期场。
- `qa/equality.js` 交给主站开发包的测试入口。首轮集成测 0、2、7、12 级风，五片水各取 64×64 点，共 81,920 次。固定小采样尺度，GPU 取风浪和撞水位移，与 CPU 浮力水位的最大差约 0.061 毫米。该数值反映程序内部一致性。见 `qa/equality.json`。雨珠高频细节只改变画面。风档变化时的短期响应、天气间对照可复用同组机位。
- `mesh` 水面近岸细分、`fetch` 风向遮挡、`rain` 降雨、`flow` 河道过流和跌水、`impact` 入水和水滴均有独立 README。泳道绳测试见 `impact/qa/rope1/result.json`，水鸟跟随和锦鲤避让在 `fauna`。
- `optics.js` 使用主站 `src/terrain.js` 镜面颜色、深度、逆矩阵和 `src/optic.js` 不透明帧深度。调整 `src/pool.js`、`ecology/ripples.js`、`src/terrain.js` 着色器时需保持插入位置或同步调整。本版使用光程吸收、菲涅耳反射和投影深度查找，镜头范围外有近似。

## 适用范围

河床、流量、水色、材料和局部出水点由校园资料及几何估算。河道采用二维稳态扩散波，风浪与局部冲击分开求解。泳池和浅滩使用随波面变化的折射光，计算在 src/caustic.js 和 hydro/littoral/sunbeams.js。全站天气、相机入水与介质、用户控件、刚体由主站维护。
 
## 水质点速度和浮力

在海浪频谱的三个尺度上，`sea/fft.c` 计算同一组模式的水平和垂直速度。`sea/orbit.h` 用有限水深线性波的双曲函数给出随深度变化的速度，并按接触圆盘的半径衰减远小于物体的波。`D.hydro.orbit(x,z,k,depth,radius,time)` 返回三轴速度，单位为米每秒。近岸遮挡和撞击另计。风浪用 1.45 米的参考色散深度，垂向速度按各水体的参考水深调整。参见[代尔夫特理工大学波浪载荷讲义](https://ocw.tudelft.nl/wp-content/uploads/Lecture_-_8_Waves__loads_01.pdf#page=79)。
 
在天气面板进入“阅湖浮力实验”，可观察相同刚体在静水和有风时的入水、沉落与漂移。页面复用正式场景的场地、球体、哑铃、近岸地形和物理步长。水密度取每立方米 997.8 公斤。实际投放包含随时间变化的风浪和残留水波。
