# 校园底图与证据

## 使用范围

校内场景使用 `campus.geojson`，外围地景配合 `landscape.geojson`。若需要降低外围负载，可用 `surroundings.geojson` 替换 `landscape.geojson`。两份外围文件覆盖相同区域的部分对象。经纬度均为 WGS84，以东经 113.995 度、北纬 22.600 度为原点。场景单位为米，东为正 X，南为正 Z。换算使用每度经度 102800 米、每度纬度 110750 米。

主图有 859 个要素，含 136 个建筑体块、393 段室外道路与步道、165 个地点及设施节点、30 个运动区面、11 个水面。一个建筑可以由裙楼、塔楼和连廊等多个体块组成。4 号门的两组门岗各有一个点。外围地景另有 285 个建筑体块，含邻校、地铁沿线城市界面和远山附近的建筑。

## 主要来源

- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，根据 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 使用。派生地理数据库沿用 ODbL 1.0。2026 年 12 月 26 日 UTC 01:37:19 的 Overpass 底图，含 [校区边界](https://www.openstreetmap.org/way/456349157)、建筑、步道、操场、水系、绿地、附近街区。要素 ID 保留 way、node、relation 和原始编号，分割后的多边形带序号。
- [校方校园图](https://sustech.edu.cn/zh/contact_us.html) 与[公开航拍](https://sustech.online/facility/)用于核对楼名和相邻关系。公开地图尚未合并西北新楼用地，绘制时单独保留第三科研楼与动力房。校方[学校概况](https://sustech.edu.cn/zh/about.html)公布总占地 198 万平方米，[总务与空间办公室旧版](https://gao.sustech.edu.cn/space.html?lang=zh-cn)为 194.38 万平方米。模型中 OSM 边界面积约 141 万平方米，仅作为定位参照。外围山林与水库由同一底图延伸。各阶段用地边界的精确差异待正式宗地图核准。
- [校方三期进展](https://newshub.sustech.edu.cn/html/202412/46035.html)用于区分现生物楼和第三科研楼，校正综合训练馆状态，核对附属医院限高。附属医院[深圳市建筑工务署进度](https://szwb.sz.gov.cn/gwsxwzx/ngzdt/content/post_12905753.html)显示 2026 年 7 月主体封顶、预计次年竣工，模型按施工中的设计体量表达。
- [教师宿舍规划总图](https://www.sz.gov.cn/szzt2010/wgkzl/glgk/jgxxgk/gtzy/content/post_12469269.html)发布于 2025 年 10 月。依 1:500 图纸提取轮廓，按道路转角对齐。五栋塔楼的设计高度为 96.6、90.6、99.6、93.6 和 93.6 米。幼儿园以最高段高度表达，配套楼高度为估值。[学校封顶新闻](https://newshub.sustech.edu.cn/html/202505/46537.html)提供整体形象。
- [医学院建筑师方案](https://www.archcollege.com/52613.html)、[施工总包封顶照](https://www.szjianan.com/news/detail?from=%2Fnews&newsId=203)、[深圳市政府鸟瞰](https://www.sz.gov.cn/cn/xxgk/zfxxgj/bmdt/content/post_12113071.html)和[2026 年 10 月竣工记录](https://szwb.sz.gov.cn/szsjzgwswzgkml/szsjzgwswzgkml/qt/gzdt/content/post_13030379.html)用于补绘教学区、住宿区、食堂和连廊。宿舍借两张图共有的六个轮廓角点按比例配准，教学组团依图纸和道路、场地关系估放。新步道与过河景观连桥按方案表现，实际通行情况以现场为准。
- [琳恩图书馆楼层介绍](https://lib.sustech.edu.cn/2021/0623/c978a4034/page.htm)与[涵泳图书馆简介](https://media.lib.sustech.edu.cn/index.php?a=lists&c=index&catid=36&m=content)用于校正层数，分别为三层、两层。[一丹图书馆](https://lib.sustech.edu.cn/2021/0623/c976a4032/page.htm)地上四层，最高处据[建筑师剖面图 2A-1-1](https://www.gooood.cn/south-university-of-science-and-technology-campus-phase-ii-project-architecturestudio.htm)为 27.9 米。

- [工学院新大楼启用资料](https://coe.sustech.edu.cn/News-Detail-id-271.html)给出南楼九层、高 42.3 米，北楼十层、高 46.8 米。东侧低翼按街景和航拍估算阶梯。

- [《南科手册》宿舍楼层表](https://sustech-book.netlify.app/life/dormitory/)用于校正湖畔 5 栋、6 栋，分别为九层和七层。按首层 4.5 米、标准层 3.15 米估高。

- [二期宿舍平面图](https://mirrors.sustech.edu.cn/site/sustech-online/documents/dormitory-floor-plan/phase2-dorm-floor-plan.pdf)、[公开楼层表](https://sustech-book.netlify.app/life/dormitory/)和[涵泳组团街景](https://mirrors.sustech.edu.cn/site/sustech-pano/202204/)用于核对 7、8、9 栋。7 栋有六层裙楼和十八层高楼，8 栋七层，9 栋十八层。底图 7、8 栋原编号对调，现场顺序已按楼体轮廓和招牌更正，原名保留于 `osm_names`。10 栋平面图核实为二十五层，11 至 17 栋暂依楼层表分别计 17、18、8、9、8、9、14 层。外墙估高依据层数和航拍。
- [校方竣工启用说明](https://sustechef.sustech.edu.cn/news/38/218.html)与[二期设计方平面、立面和节点](https://www.gooood.cn/south-university-of-science-and-technology-campus-phase-ii-project-architecturestudio.htm)确认人文社会科学学院和办公楼均为三层。院名与办公楼采用 [校方院内实拍](https://newshub.sustech.edu.cn/html/202512/47087.html)、[校方会议记录](https://newshub.sustech.edu.cn/html/202604/47470.html)和建筑照片中的落成标识。旧称人文学院、学术交流中心收在 `aliases`。人文三座坡顶檐口最大标高相对中栋基座为 16.4 米，办公楼最高点按立面比例估为 20.4 米。人文入口 [457 号街景](https://mirrors.sustech.edu.cn/site/sustech-pano/202204/#node457) 确认为步行坡道。

## 字段与精度

`kind` 标明要素类型，`group` 用于组团，`levels` 为楼层数，`base_m` 为距当地地面的底边高度，`height_m` 为顶边高度。`level_source` 与 `height_source` 区分底图层数、规划图高度及估值。一级来源里直接给出的层数可以用来推算高度，层高仍有误差。`geometry_source` 标记补绘依据。以 `plan/` 开头的编号为本模型补绘数据。底图内环保留内庭、湖心岛和跑道内场。公开图纸与场地之间的配准为目视及局部控制点校准，适用于数字漫游。道路宽度缺少标注时按道路类别近似。文本中提到的停车、门岗、施工状态、通行条件可能随时间变化。

### 创园门牌

[校方校园地图 v3.2](https://mirrors.sustech.edu.cn/site/sustech-online/documents/campus-map/%E5%8D%97%E6%96%B9%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E6%A0%A1%E5%9B%AD%E5%9C%B0%E5%9B%BE-v3-2.pdf) 和 [总务部地图第 23 页](https://gao.sustech.edu.cn/uploads/202402/23102308_96430.pdf#page=23) 确认创园各栋的相对位置。与 [2021 年校方全景](https://mirrors.sustech.edu.cn/site/sustech-pano/202106/) 第 323、326、424 点的 1、5、2、3 栋门牌对照，按校方编号更新了九块底图的名称与来源。创园 2 栋北端带 3 栋门牌，当前地图以一个轮廓承载两处名称。OSM 旧名见各要素的 `osm_names`。

[校方全景 307、489、429 点](https://mirrors.sustech.edu.cn/site/sustech-pano/202106/#node307) 用于推测慧园 1 至 6 栋为五层，7 栋为七层。前六栋屋顶另有围框和局部楼梯间。创园 4 栋依 [324 点](https://mirrors.sustech.edu.cn/site/sustech-pano/202106/#node324) 和 325 点估为三层，其余轮廓参考 324、424、388 点估为六层。高度按窗线、主要开间和上部附属构筑物估计。

### 欣园和荔园餐厅

[本科新生手册生活篇第 26 页](https://mirrors.sustech.edu.cn/site/sustech-online/documents/manual/%E5%8D%97%E6%96%B9%E7%A7%91%E6%8A%80%E5%A4%A7%E5%AD%A6%E5%AD%A6%E7%94%9F%E6%89%8B%E5%86%8C2021-%E6%9C%AC%E7%A7%91.pdf#page=26) 列明欣园餐厅位于欣园 5 栋一层，荔园食堂位于荔园 6 栋一、二层。地图据此为两栋楼加入餐厅别名。[2021 年实景第 302 点](https://mirrors.sustech.edu.cn/site/sustech-pano/202106/#node302) 可见独立小楼标有“6 欣园”。据此更新为欣园 6 栋。欣园 5、6 栋分别按六层、一层估计，旧标签保留在 `osm_names`。

### 医学院 2026 年建成外形

[建筑师介绍和竣工航拍](https://m.jiemian.com/article/15015043.html)、[深圳发布竣工实拍](https://m.thepaper.cn/newsDetail_forward_34102859)和[奖项资料中的施工航拍](https://www.credaward.com/en/project/399204/)用于二次配准。结合两张方案图、七个相机视角和教师宿舍规划图，调整医学院教学和宿舍各栋的楼层、弧形屋面投影、四段连廊、前广场、中庭和四段内部道路。北楼编号与博士生用途来自教师宿舍总平面图相邻地块的“24栋（博士生）”标注。四栋教学楼以地面主入口以上楼层计数，高度包含露出的下层和屋面围挡。层高、交通体系和建筑落位均有估计成分，两个西侧实验楼按方位区分。资料仍缺少完整竣工平面图。

- [工学院北院 2022 实景](https://mirrors.sustech.edu.cn/site/sustech-pano/202204/#node733) 的 731 至 734 号机位确认庭院浅色圆屋。way/927400198 高度按约 4.38 米估算，“工学院北院圆顶房”为位置描述。避世楼 way/755562229 按[九山社图八](https://10.suste.ch/wechat/StudioGloire/2018-10-01-南科大九山社小记与九山一水小史/南科大九山社小记与九山一水小史)及[西庭全景](https://mirrors.sustech.edu.cn/site/sustech-pano/202204/#node394)四排楼层估为 11.88 米。两处均保留原始轮廓，原 OSM 标签见属性。

### 二号门北侧及附属医院西侧

- [深圳市 2024 年专项债券信息表，第 15 页项目 8](https://file.finance.sina.com.cn/211.154.219.97%3A9494/MRGG/BOND/2024/2024-10/2024-10-24/20999622.PDF#page=15)列出南方科技大学附属医院（校本部）的东楼、西楼及感染楼。感染楼地上两层，建筑面积 1,698 平方米。结合[校方封顶报道的总平面效果](https://fyc.sustech.edu.cn/news/detail/294.html?cid=3&lang=zh-cn)及[深圳市政府开工说明](https://www.sz.gov.cn/cn/xxgk/zfxxgj/gqdt/content/post_10690136.html)，推定独立小楼 way/1470235327 与感染楼对应。两道外带与屋顶栏板在早期小图中看着像三层，按专项债披露校正为两层。高度约 11.3 米，含屋面栏板。
- [南山区 2025 年 9 月公告](https://www.szns.gov.cn/nsqcgj/gkmlpt/content/12/12402/post_12402904.html)提到二号门两侧的地铁项目临时板房。way/1470235326 在 2026 年初进入底图，按近似模块的平面表现为三层临时建筑，所属单位和具体用途待核。原图形西侧与 926524848 的车道重叠。为保留通行和路灯位置，将其在模型中向东南平移 5.50 米，偏移值记录为 shift_xz_m，原始外形在 source/campus.osm。

### 校外邻近楼群

- [科大雅苑项目名称与区位](https://bol.szhome.com/housedetail/4394.html)、[四栋房源总层数](https://m.fang.com/esf/sz/3_247535759.html)、[小区其他房源](https://shenzhen.leyoujia.com/xq/detail/zf/40416/s3/)与校门全景配合判读。1 至 5 栋在原有栋号前加科大雅苑，检索保留华晖云门。四栋有 39 层依据，其他四栋按相近轮廓估计，楼高约 120 米。
- [宝能城项目简述](https://m.fang.com/news/sz/0_32388878.html)记录两座约 200 米的高楼。与[校方一号桥全景](https://mirrors.sustech.edu.cn/site/sustech-pano/202204/#node238)和地块航拍对照，A 栋 646148321 对应此处双塔组合，估计 50 层。B 至 H 以及 J 栋保留底图层数，同时补全小区名。
- [南山区教育局园所资料](https://www.szns.gov.cn/bsfw/ztfw/jypx/373172/tyjd/content/post_12824557.html)、[校方开园新闻](https://newshub.sustech.edu.cn/html/201805/7622.html)均将原附属幼儿园列在科大雅苑内。919008908 采用正式园名，按公开面积与底图外形估主楼三层、局部高出屋顶，高约 13.78 米。此次修改只涉及校外 15 个地物的名称及部分高度，不改几何。
- [深铁 2017 年招商资料](https://www.szmc.net/shentiezhiye/xiangmuzhaoshang/xiangmuzhaoshangz/201705/76589.html)将塘朗城商场的屋顶花园算作第七层。模型按 G1、G2、M、L1 到 L3 共六个楼面和花园屋顶还原，估高 28.13 米。参照[深铁 2025 年实景](https://www.szmc.net/shentieshangye/shangyejingying/zht/202506/104969.html)，西区 A 座保留底图高度 196.7 米、约 44 层。C 座沿用[深圳房产登记系统](https://fdc.zjj.sz.gov.cn/SZFDCMAP2D/widgets/widget_esearch/view.html?t=1730419)的 39 层，B 座与之接近，二者估高均约 139 米。深铁塘朗城君璞酒店仍可用酒店名检索。原始高度和标签保留在 OSM 字段。
- 依据[塘朗车辆段及上盖楼群照片](https://commons.wikimedia.org/wiki/Category:Tanglang_Depot)，塘朗城东区 1–4 座估 32 层、103 米，东边低房估一层、5 米。朗麓家园白色塔楼估 28 层、88 米，西区红白住宅估 14 层、46 米。[南方科技大学教育集团（南山）第二实验学校](https://www.szns.gov.cn/attachment/1/1573/1573266/10373302.pdf#page=3)主楼按六层、23.8 米，连廊按 11.85 米。保留图源的高度及楼层标记，估测值单列。
- 南科大中心西翼按[建筑师公布的食堂服务楼立面与总图](https://www.gooood.cn/south-university-of-science-and-technology-campus-phase-ii-project-architecturestudio.htm)和校方 2022 年 4 月全景第 60、65、1014 号视点估为四层，坡顶高端约 26.1 米，低端约 17.1 米。南翼由全景第 135、143、156、160、162 号视点和低区檐口估为两层、约 10.6 米。保留原始 OSM 的 `building:levels`，`levels` 与 `height_m` 为当前模型取值。

### 南山智园

- [建筑师 JKP 的航拍、总图和剖面](https://jkp-architekten.de/zh-hans/projects/architecture/office/南科大产业园-（南山智园）)与[项目租赁页面列出的楼层](https://www.nanshanzhiyuan.cn/index.html)交叉核对。沿用图上的 A1、A2、A3、A4、A5、A7 门牌，分别估 8、10、12、16、16、16 层。B1 和 C1 至 C3 采用 24 层，B2 主楼采用 10 层，后方裙楼估 4 层。檐口按影像拟合，原名保留在 aliases，原始层数见 building:levels。
- [深圳市政府园区名录](https://www.sz.gov.cn/szzt2010/yhyshj/zdyq/nsq/content/post_10909715.html)用于核对南山智园崇文园区名称。[项目公开报告第 16 页表 2-7 后](https://image.dxhbsz.com/storage/8495/file/20220627/1656312396828648.pdf#page=16)记录 D1 栋楼高 101 米。D2、D3 参照 D1 与航拍估高，三栋暂按 24 层。

- 长岭陂东北侧长源御景峯大厦。南山区城市更新和土地整备局[总图公示](https://www.szns.gov.cn/xxgk/qzfxxgkml/tzgg/content/post_8360346.html)与[总平面图](https://www.szns.gov.cn/attachment/0/733/733912/8360346.pdf)，宗地 T506-0057。图面各塔楼中心与 OSM 三塔中心配准之后，自西南至东北为 3、2、1 座，即 way/1089048450、1089048451、1089048452。三座均为 36.40 × 24.40 米，层数 42、42 和 48；1 座最高 183.750 米，其余两座高度根据层数差估为 160.8 米。林冠桥向东南的[实景照片](https://www.sohu.com/a/1001120647_121106875)可辨认东北端最高。

- 长源京基御景峯公馆 1 至 7 栋。按[设计单位公开总图](https://www.credaward.com/project/129005/)对照 way/1089046414 至 1089046420 的方位与建筑编号，逐栋记录图示 56、56、57、54、54、32、32 层及屋面标高。4、5 栋用途为公寓，其余标住宅。立面组依据公开的层数与屋面标高绘制模型。
- 长源京基御领公馆三栋与幼儿园。南山区[规划总图分栋指标](https://www.szns.gov.cn/nsqcsgxj/attachment/0/34/34443/6420780.pdf)载明 1 栋办公楼 47 层、177.85 米，2 和 3 栋住宅各 54 层、180.45 米，以及幼儿园 3 层、12.85 米。校名用[南山区教育局公示](https://www.szns.gov.cn/bsfw/ztfw/jypx/373172/tyjd/content/post_12824561.html)的“深圳市南山区御景峰幼儿园”。

- 汉园茗院 A 区和 B 区。将[公示牌实拍](https://www.jiemian.com/article/5276050.html)和[五个单元的总图](https://toutiao.szhome.com/detail/387300.html)对到 1089345931–33、936–937 五栋。按[小区实景和楼层介绍](https://bbs.szhome.com/30-50010-detail-178652285.html)、[各栋单元表](https://www.sohu.com/a/822635600_121930859)、[层高介绍](https://m.sohu.com/a/1013347640_121960202/)校正 A 区 1 栋各单元 46、45、45、45、46 层，B 区 3 栋 1089345940、941、939 各单元 45、45、39 层。标准层取 3 米，B 区 3 单元取 3.6 米，架空层增高和冠顶合计另估约 6 米。参照[医学院建成照片](https://m.thepaper.cn/newsDetail_forward_34102859)中的办公楼和塔顶对 A 区作交叉核验，楼高按估算使用。1089345938 按上述总图、[南山区教育局名录](https://www.szns.gov.cn/bsfw/ztfw/jypx/373172/tyjd/content/post_12824562.html)补正式名称，体量和高度保留估算值。
- 弘基翰林大厦 1187613472。按[工程规划许可变更通告](https://www.sohu.com/a/497676746_121010226)、[物业介绍](https://bol.szhome.com/house/11600.htm)和[项目实景](https://www.hkxfb.com/20211016/34644.html)核对共用同一裙房轮廓的 31 层办公楼与 15 层公寓。31 层计入一层半地下室。建筑高度按[办公楼资料](https://www.szszw.com.cn/xinfang/office/2005.html)的 4.5 米层高与首层、屋顶构架合并估为约 149 米。
- 南方科技大学教育集团（南山）长源小学 1089345934。依据[设计单位实拍和图纸](https://www.gooood.cn/sustech-education-group-nanshan-changyuan-primary-school-by-cmad-architects.htm)核对体块与提升高度。六层使用空间，图 11 墙身大样的屋面标高 23.8 米，屋顶运动场标高 17.2 米。另见[南山区建筑工务署项目公示](https://www.szns.gov.cn/ztzl/slh/tzgg/content/post_9601179.html)。
- [深圳市城市管理和综合执法局的公园名录](https://cgj.sz.gov.cn/xsmh/gysz/sqgy/content/post_10808617.html)与园门石刻均用“智园翠谷”，位置为麦地巷路口。way/535403485 跨两个裁切区，两个部分分别保留原名“麦地巷公园”和“智园翠谷公园”别称。
