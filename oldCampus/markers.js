// Local site witnesses. x faces east, z faces south. The face of a stone points along local +z.
// See survey.md for the evidence and accuracy of each placement.
export const markerSites=[
 {id:'banyan',hill:0,place:'大榕树东',x:-93.34,z:53.96,yaw:-1.286,source:'全景交会与新照',province:true,
   note:'2024 年冬天拍到的还是深色旧碑。2025 年夏天，同一片草坡前已经立起白色省级文保碑。'},
 {id:'police',hill:0,place:'警务室旁',x:170.57,z:-310.32,yaw:3.065,source:'全景交会',
   note:'同一座山的两端各有一块碑。警务室旁这块碑的底座有深色水痕，背后长满蕨类。'},
 {id:'west',hill:1,place:'湖畔栈道口',x:15.75,z:-375.72,yaw:-.779,source:'全景估位',sink:.271,
   note:'湖畔往荔园的栈道从这里上山。站在立心路这侧，碑在栈道入口右边。'},
 {id:'court',hill:1,place:'教工篮球场',x:202.27,z:-381.18,yaw:-2.792,source:'约址',sink:.341,
   note:'九山社在球场北侧记录过一块朝向山坡的界碑。这里按旧图估计位置，碑的背面朝向球场。'},
 {id:'north',hill:2,place:'慧园环岛',x:359.25,z:-658.62,yaw:-1.438,source:'环岛实景与新照',pair:-1,oldInset:.312,
   note:'面对两块碑，左边是新立的省级碑，右边是 2006 年的旧碑。这里靠近慧园环岛。'},
 {id:'diamond',hill:2,place:'棒球场对面',x:429.71,z:-63.78,yaw:-.52,source:'全景与馆藏照片',sink:.19,
   note:'隔明德路望去就是棒球场。图书馆的照片记录了石碑、路牌和山脚的绿篱。'},
 {id:'east',hill:2,place:'三号桥以东',x:626.91,z:-113.61,yaw:.237,source:'约址',sink:.18,
   note:'九山社沿大沙河北岸东行，在树丛里还找到一块碑。周围道路后来有过改建，这里按旧图估位。'},
 {id:'far',hill:3,place:'北岸步道',x:832.53,z:-59.02,yaw:.191,source:'约址',sink:.322,
   note:'大马岭在校园东端，靠近长岭陂。旧照中石碑掩在河岸护栏外的枝叶间，位置按旧图估计。'},
 {id:'business',hill:4,place:'商学院旁',x:192.7,z:135.31,yaw:.65,source:'馆藏照片估位',sink:.157,
   note:'碑上的“上面光”是旧村名。在南科大图书馆的照片里，商学院的格栅立面就在它旁边。'},
 {id:'lake',hill:5,place:'湖畔一栋西侧',x:-185.18,z:-214.06,yaw:1.266,source:'约址',sink:.21,
   note:'旧照显示石碑在湖畔一栋西侧，周围有交缠的藤蔓。位置按九山社地图与楼体轮廓估计。'},
 {id:'slope',hill:1,place:'南坡草坪',x:111.0,z:-383.3,yaw:-.052,source:'近年实拍估位',province:true,sink:.071,
   note:'无名岭下的湖畔公园有一片缓坡。草坪上是白色省级碑，西侧栈道口保留了深色旧碑。'},
 {id:'school',hill:4,place:'立信路',x:96.67,z:57.32,yaw:-1.457,source:'近年实拍估位',pair:1,oldInset:.075,
   note:'左侧旧碑刻着“上面光东山”，右侧省级碑刻着“上面光村东遗址”。两块碑记录了同一个地方的不同称呼。'},
 {id:'gongpo',hill:6,place:'立心路',x:-99.23,z:-477.73,yaw:1.828,source:'近年实拍估位',province:true,
   note:'公婆岭在湖畔宿舍北边。沿立心路向荔园走，文保碑立在草坡的绿篱旁。'},
 {id:'palms',hill:5,place:'立志路',x:-342.0,z:-181.0,yaw:-1.031,source:'近年实拍估位',province:true,
   note:'杨屋山旧称杨屋村后山。棕榈丛前的白色省级碑沿用了村落的名字。'}
];
export const hills=['屋背岭','无名岭','麻坑窝','大马岭','上面光东山','杨屋村后山','公婆岭'];
export const labelFor=o=>hills[o.hill]+'文保碑 · '+o.place+(o.source==='约址'?'（约址）':'');
