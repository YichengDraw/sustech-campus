// Cut points in quarter notes. The camera, sound edits and chapters share these boundaries.
export const FPS=24, BPM=72, SPQ=60/BPM, TOTAL=360, FRAMES=TOTAL*FPS*SPQ;
export const chapters=[
 [0,'山谷初醒','First light'],[34,'渡河','Across the river'],[61,'大榕树下','Under the banyan'],
 [86,'门内','Through the door'],[116,'创作与实验','Making things'],[134,'书页之间','Between the pages'],
 [170,'从舞台到实验室','Resonance'],[198,'向上看','Look up'],[220,'飞过山谷','In flight'],[241,'午后片刻','A pause'],[264,'云影','At the water’s edge'],[295,'过云雨','A passing shower'],
 [305,'雨后','After the rain'],[338,'灯火','After dark']
];
export const edit=[
 [0,'valley','塘朗山外','grove',6.18,0],
 [10,'campus','校园南侧','grove',6.59,0],
 [19,'terrace','大沙河谷','grove',7.23,0],
 [26,'cityPearls','叶缘的朝露','grove',6.794,0],
 [29,'heron','镜湖白鹭','lake',7.36,0],
 [34,'wake','大沙河浅滩','lake',7.56,0],
 [39,'arrival','一号桥','traffic',8.05,0],
 [48,'gate','一号门','traffic',8.35,0],
 [56,'motto','校名石','grove',8.48,0],
 [61,'forum','未来广场','grove',8.81,0],
 [67,'crossing','行政楼','grove',8.93,0],
 [72.5,'wllynnRise','琳恩檐下','grove',7.36,0],
 [76,'tree','大榕树','grove',9.02,0],
 [81,'wall','避世楼','grove',9.08,0],
 [86,'gallery','智华教学楼','hallway',9.18,0],
 [92,'threshold','智华 106','hallway',9.25,0],
 [100,'lecture','晨光与课桌','hallway',9.25,0],
 [104,'beam','讲台侧的木格栅','hallway',9.25,0],
 [107,'arcade','第一教学楼','grove',9.58,0],
 [112,'canopy','创新广场','grove',9.79,0],
 [116,'west','第一科研楼','hallway',10.18,0],
 [121.5,'stairs','第二教学楼','hallway',10.26,0],
 [126,'palm','二教棕榈庭院','grove',10.32,0],
 [129,'workshop','设计工坊','hallway',10.37,0],
 [134,'centre','一丹图书馆南立面','grove',10.72,0],
 [139,'spiral','南科大中心室外旋梯','hallway',10.89,0],
 [143.5,'atlas','一丹的书墙','hallway',16.592,0],
 [148,'reading','一丹图书馆阅览室','hallway',11.03,0],
 [152.5,'oak','一丹灯下','hallway',15.42,0],
 [157,'shelf','琳恩书架','hallway',11.33,0],
 [161,'pages','琳恩特藏','hallway',11.14,0],
 [165,'coffee','咖啡馆','hallway',11.75,0],
 [170,'hall','会议中心','hallway',12.03,0],
 [176,'engineering','工学院','grove',12.63,0],
 [182,'medical','医学院','grove',13.3,0],
 [187,'science','理学院','hallway',14.02,0],
 [193,'cradle','第三科研楼','hallway',14.18,0],
 [198,'blueSeats','理学院 1142','hallway',15.11,0],
 [205,'pressure','绕流演示','hallway',14.49,0],
 [208,'hangar','航空航天教学实验室','hallway',14.53,0],
 [214,'cockpit','模拟飞行','hallway',14.56,0],
 [220,'soar','工学院到创园','grove',14.57,0],
 [230,'create','创园设计工作坊','hallway',14.63,0],
 [236,'orb','地球科学球幕','hallway',14.68,0],
 [241,'quiet','涵泳图书馆','hallway',14.71,0],
 [245,'desk','涵泳书桌','hallway',8.711,0],
 [248.5,'loaf','南科麦香屋','hallway',14.75,0],
 [252,'shade','教师公寓连廊','grove',14.76,0],
 [258,'stepsFall','跌水花园','lake',14.77,0],
 [264,'hui','慧园与湖畔','grove',14.78,0],
 [270,'lake','阅湖','lake',15.07,0],
 [276,'teleLake','阅湖树梢','lake',15.35,0],
 [281,'gym','润杨体育馆','hallway',15.48,1],
 [286,'ball','球场','hallway',15.63,1],
 [290,'wood','林冠桥与月光桥','grove',15.98,1],
 [295,'rain','四号桥','shower',16.25,2],
 [300,'lotus','景溪','shower',16.32,2],
 [305,'afterglow','镜湖','lake',16.93,3],
 [308.25,'courtDrop','风雨操场上空','lake',17.98,0],
 [311.25,'deck','泳池边','lake',15.462,0],
 [313.5,'rope','分道线','lake',17.29,0],
 [316,'west130','浮在水面','lake',16.517,0],
 [320,'pool','日落水下','lake',17.29,0],
 [325,'dorm','书院','grove',17.53,0],
 [330,'stadium','绿茵场','grove',17.91,0],
 [335,'sunRay','暮光透叶','grove',18.071,0],
 [338,'street','校巴末段','night',18.37,0],
 [343,'windows','亮起的书窗','night',18.86,0],
 [346.5,'row','阅览室的灯火','hallway',18.778,0],
 [350,'departure','南方科技大学','night',19.08,0]
];
// Keeping the stage clock independent of the edit preserves the direction of swells and the bus on the bridge.
const stageClock={"courtDrop":20,"valley":0,"campus":9.166666666666666,"terrace":17.5,"cityPearls":-25.707,"heron":24.166666666666668,"wake":28.333333333333332,"arrival":32.5,"gate":40,"motto":46.666666666666664,"forum":50.833333333333336,"crossing":56.666666666666664,"wllynnRise":9.166666666666666,"tree":62.5,"wall":67.5,"gallery":71.66666666666667,"threshold":76.66666666666667,"lecture":83.33333333333333,"beam":86.66666666666667,"arcade":89.16666666666667,"canopy":94.16666666666667,"west":98.33333333333333,"stairs":102.5,"palm":102.5,"workshop":106.66666666666667,"centre":111.66666666666667,"spiral":116.66666666666667,"atlas":102.5,"reading":121.66666666666667,"oak":125.83333333333333,"shelf":130.83333333333334,"pages":129.16666666666666,"coffee":132.5,"hall":136.66666666666666,"engineering":141.66666666666666,"medical":146.66666666666666,"science":150.83333333333334,"cradle":155.83333333333334,"blueSeats":165,"pressure":170.83333333333334,"hangar":173.33333333333334,"cockpit":178.33333333333334,"soar":183.33333333333334,"create":191.66666666666666,"orb":196.66666666666666,"quiet":200.83333333333334,"desk":102.5,"loaf":205.83333333333334,"shade":209.16666666666666,"stepsFall":215,"hui":160,"lake":165,"teleLake":170,"gym":174.16666666666666,"ball":178.33333333333334,"wood":181.66666666666666,"rain":186.66666666666666,"lotus":191.66666666666666,"afterglow":195.83333333333334,"deck":109.35,"rope":204.16666666666669,"west130":9.166666666666666,"pool":207.5,"dorm":211.66666666666669,"stadium":215.83333333333331,"sunRay":-25.707,"street":220.83333333333331,"windows":225.83333333333331,"row":102.5,"departure":230};
export const shots=edit.map(([beat,id,name,bed,hour,weather],i)=>{
 const f0=Math.round(beat*SPQ*FPS),f1=Math.round((edit[i+1]?.[0]??TOTAL)*SPQ*FPS);
 return {i,beat,id,name,bed,hour,weather,f0,f1,epoch:stageClock[id],N:f1-f0,start:f0/FPS,end:f1/FPS}
});
export const acts=[[0,96],[96,192],[192,264],[264,360]].map(([a,b])=>({start:a*SPQ,length:(b-a)*SPQ}));
export const titleCard={in:3,out:16,creditIn:353,creditOut:359.7};
export const accents={bird:30.4,shallow:35.7,freewheel:43.4,bus:51.7,door:93.51,pen:104.17,wood:107.81,foot:110.9,page:160.08,saucer:167.2,nickel:194.2,swash:281.2,bounce:291.5,rain:300.6,leaf:308.2,engine:339.4};
export const shotAt=t=>shots.find(q=>q.end>t)||shots.at(-1);


// Match points shared by action, overlays and spatial sound.
export const sync={
 cross:1.243, turn:[.905,2.867], latte:3.2*SPQ, tea:3.2*SPQ+.625, tray:2.011,
 contact:[.955,1.801,2.647,3.49], swish:1.721, dive:2.097,
 firstTitle:[3,16],finalTitle:[353,359.7], movements:[0,96,192,264]
};
