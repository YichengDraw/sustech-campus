// A visitor's original notebook. Each pair is a figure on the left and
// a short activity or reflection on the right. None of the books is scanned.
import {editions} from './binding.js';

export const fieldNotes=[
 [
  ['把阳光留下来','日影与石板缝','在一根直立的细杆旁蹲下来，用粉笔标出影子的末端。半小时后，影尖已经离开了那个点。把每次观测的时刻写在点边，一块石板就能记录半天的日光。','杆子的位置固定，今天的点与明天同一时刻的点会重合吗？'],
  ['让摆自己计时','同一根摆线的三个位置','一颗螺母、一段细线和窗边的小钩，就能做成一只摆。每次把螺母拉到同一条铅笔线，松手。记录它十次回到出发点所用的时间，再除以十。','如果每次按表都会慢一点，连续数十次有何好处？'],
  ['留下原始记录','同一对象的三次读数','桌子量了三遍，读到的长度略有出入。先把三个数都写下来，注明尺子的最小刻度和读数的位置。下一个人可以用同一把尺复测，看看差异从哪里来。','换一把刻度更密的尺子，原来的误差会全部消失吗？']
 ],[
  ['把线段平分','两个等大的圆','以线段的两个端点为圆心，画两个半径相同、彼此相交的圆。连接圆的两个交点。两个交点到左右端点都一样远，所以这条直线恰好垂直平分原来的线段。','如果把右边那个圆略微放大，公共弦会向哪边移动？'],
  ['只用一把圆规','圆周上的六段弧','任选圆上一点。把圆规张开到半径的长度，从这个点向前，在圆周上作一个记号。沿同一方向继续作下去。六次以后回到原点，连接六个记号就得到正六边形。','把圆心与六个顶点相连，里面有几类不同的三角形？'],
  ['把面积搬过去','直角三角形与三块方田','直角三角形两条直角边长三格和四格，斜边长五格。沿三条边向外各作一个正方形。把小方格一一数完，两块小方田的面积正好填满那块大方田。','这组数能帮助我们猜想什么？怎样把猜想推广到任意直角三角形？']
 ],[
  ['一枚种子的路','有翅的种子','同一棵树落下的种子，有些贴着根部，有些越过了小路。先把散落的位置标在纸上，再观察种子的形状。风向、树冠和地面坡度都可能改变它落下的地方。','怎样区分风吹的影响与地面滚动的影响？'],
  ['群体里的差异','一枝树上的叶片','把同一株树上几片落叶并排，沿着叶脉对齐。叶尖、叶缘和叶柄都有细微不同。看得见的差异可能来自生长经历，也可能与遗传有关，单凭几片叶子还分不清。','再观察哪些材料，可以把环境与遗传的影响分开？'],
  ['枝条和时间','分支关系示意','从树梢沿着两条细枝往回走，手指最后会在一个分叉处相遇。把这个图形用来画亲缘关系，分叉处表示共同祖先。图上左右两根枝条可以互换，关系仍然相同。','挑出图中的两片叶子，找到它们最近的共同分叉。']
 ],[
  ['读一幅想象的地图','山岭之间的道路','先在纸上画一条山脊，再用曲线标出河道。旅人如果从谷底出发，顺着水声经过两处险滩，才会遇到北面的山口。试着把这段虚构的路程改写成一张地图。','交换山与水的位置，哪几句叙述也须跟着改变？'],
  ['海边的信使','鸟与石子','画面只有一只鸟、几块石子和一片海。把海画得大些，鸟几乎看不见了。把视点移近，石子的棱角又变得清楚。远近两幅图读来，故事的分量也随之改变。','如果只画下一条飞行的轨迹，你会让它从哪里折返？'],
  ['为异兽作小传','林间遇见的长角兽','先画出足印，再决定它有几只脚。树枝折断的高度能提示它的身量，泥潭里的尾迹能提示它的习性。给这头自创的兽取一个名字，把画面里看得见的线索都写进去。','读者怎样认出小传中哪些是观察，哪些是想象？']
 ],[
  ['看清一只甲虫','翅鞘、触角和六只足','把放大镜举到叶片前，等甲虫自己转身。沿着身体中线看，背上的两扇硬翅像一对合拢的门。再看看触角怎样前后摆动，六只足又从身体哪里伸出。','试画出它停在叶缘的姿态，标出哪些足正在承重。'],
  ['访花的路线','三朵花之间','选一个安静的位置，记下昆虫先后停落的花朵，给每朵花编一个号。把相邻的两个号码连成线，再加上小箭头。纸上的路线越密，越容易看出它在哪里反复停留。','花的数量不变，换一个时段，路线还会相似吗？'],
  ['一张网的骨架','从中心向外数','清晨的细雾让蛛网显出轮廓。几束丝从中心辐射出去，另一根丝绕出一圈圈弧。画它时先找网的固定点，最后补上细丝。顺便数数，在网上等待的蜘蛛有八只足。','把它与上一页的甲虫比较，两者的身体轮廓有何差别？']
 ],[
  ['先说谁在运动','站台和车窗','你坐在匀速前行的列车里，面前一只杯子稳稳放在小桌上。站台上的朋友却看到杯子从眼前掠过。要把杯子的速度写清楚，先注明你以什么为参照。','选一盏路灯作参照，再说一遍杯子和你的运动。'],
  ['让光来计时','平行镜之间的往返','设想两块平行的镜子装在车厢里，一束光在上下两镜之间往返。车厢里的人画出一条竖线。站台上的人看到车在前进，会把同一次往返画成两条斜线。','若两位观察者测得的光速相同，谁记录的这次往返用时更长？'],
  ['闪光与消息','从两端传来的光','一条笔直的跑道两端各有一盏灯。假设两灯在跑道参考系中同时闪亮，站在正中间的人会同时看到闪光。向左走十步，左侧的光程便短了一些。','如何利用两段距离，把收到信号的时刻换算成发出信号的时刻？']
 ],[
  ['清晨停在桥上','桥栏与翅影','我在风雨廊的尽头停了一会儿。雨珠从横杆落下，桥下的小鱼忽然分开。一只鸟把翅膀收得很紧，站在最后一节栏杆上，回头望了我一眼。','把这段校园速写缩成一句，你最想留下哪个动作？'],
  ['水面空下来','水池边的同心纹','树梢的影子一直垂到水底。风来时，水面有了细纹，每一片叶子都在原处轻轻晃动。等风过去，桥栏上只剩几颗水珠，鸟已经到了对岸。','如果把最后一句放到最前面，先看见的是风还是鸟？'],
  ['晚课以后','亮起的窗格','图书馆的方窗一格一格亮起来。白天写在玻璃上的云朵褪去，换成一排俯身看书的人。归巢的鸟贴着屋檐飞过，玻璃里也有一只跟着它。','在你眼前的窗里，哪一样东西来自窗外？']
 ],[
  ['寻找一组星','一幅练习用星图','先找出三颗容易辨认的亮星，把它们连成一个三角形。以最长的那条边为尺，在周围添上较暗的星。记录观测时刻和方向，下一次才能把两幅图对在一起。','假如有人把图转了半圈，怎样认出原来的三角形？'],
  ['弧线的中心','长曝光下的星迹','面向北方的相机固定在三脚架上。随着地球自转，星点慢慢划出弧线。取每条弧上的两段弦，画出它们的垂直平分线，交点会给出旋转中心的位置。','同样的曝光时间里，靠近中心的星迹为何更短？'],
  ['月亮的明与暗','从细弯到近圆','在几张同样大的圆纸片上画出连续几晚的月亮，标明地平线的方向。月球的向阳面被照亮，我们从地球上看见其中不同的部分，明暗的边界也随之改变。','同一晚在两处观察，圆面上亮的比例与倾斜角度会怎样？']
 ],[
  ['把句子说两遍','两种语调的轮廓','试着说一句“你到图书馆了”。先想象你刚看见同学走进门，再想象你正隔着电话向他确认位置。两次用的字完全一样，听者却能从语调里听出差别。','你的两次朗读，在哪个字上分开得最明显？'],
  ['停顿的位置','一句话的两种切分','把“今天来的同学都带了书”写成一长行。先在“今天”后面停顿，再在“同学”后面停顿。停顿将听者的注意力引向了不同的信息。','把同一句话读给同伴听，请他在纸上标出听见的边界。'],
  ['给一片叶子命名','从一个词到一组词','一片新叶可以叫作嫩叶，也可以叫作绿叶。前一个词让人想到长出的时间，后一个词把注意力放在颜色上。同一件东西，在不同的谈话里会落入不同的类别。','要在一堆落叶中请同伴找到它，你会增加哪两个词？']
 ],[
  ['谁来分配座位','阅览桌与候座者','一间阅览室只剩两张空椅子，门边有三个人。先到的人、要赶报告的人和刚给大家修好台灯的人，都能说出自己应当先坐的理由。你会怎样拟一条长期使用的规则？','如果事先不知道明天自己会排在第几位，你还会用同一条规则吗？'],
  ['影子能告诉我们什么','灯、纸片和墙','在台灯下举起一张圆纸片。墙上的影子可以是圆，也可以被拉成椭圆，转到侧面时只剩窄窄一条。仅凭一幅影子，观察者能推回多少关于纸片的信息？','你会要求灯旁的人做哪一个动作，来检验自己的推断？'],
  ['规则也需要修订','一张小小的议事桌','大家约定闭馆前半小时归还所有借出的铅笔。一天，一位同学正好要用铅笔为别人画路线。此时谁有权同意一次例外？把理由写下来，让下一位申请者也看得到。','一次例外在什么条件下，可以变成适用于所有人的新规则？']
 ],[
  ['杯子为什么滑动','小车与桌面','把杯子放在匀速前进的小车上。车忽然减速时，杯子有保持原有速度的趋势。若杯底与桌面的摩擦力不足以让杯子一同减速，它就会相对桌面向前滑动。','换一块粗糙桌布，杯子相对车面的运动会有什么变化？'],
  ['分开看一次抛掷','等时间隔的轨迹','在忽略空气阻力的模型里，小球沿水平方向匀速前进，沿竖直方向受到重力作用。把同一时刻的两个位置合在一起，就能在纸上画出一串等时间隔的点。','球到达最高点时，水平方向的速度还在吗？'],
  ['两条回路','串联与并联','画两盏相同的小灯泡。第一幅图里电流依次经过两盏灯，第二幅图里电流在一个节点分开，各自经过一盏灯再汇合。用手指从电源出发，沿线找到每一种返回的走法。','拧松其中一只灯泡，哪一幅图里的另一只灯泡仍有闭合通路？']
 ],[
  ['留一块空地','图和底','把一枚深色叶片放在白纸中央，再把它推到纸的一角。叶子的形状没有变化，周围的空白却重新分成了长短不同的几块。视线也会沿着新的方向移动。','让叶尖朝向纸外，画面会比刚才更安静吗？'],
  ['间隔里的节奏','廊柱和日影','沿着走廊慢慢走，白色的柱子一根接一根经过。入口处空出的一跨让阳光整片落进来。若在画中把这个位置也补成柱子，原来那次短暂的停顿就消失了。','试着调整两根柱子间的空隙，让视线在画面中多停一会儿。'],
  ['同一扇窗','三种取景','用手指围成一个小框，先框住一整扇窗，再只留下窗的一角，最后只看玻璃上反射的树叶。取景范围越来越小，玻璃的纹理和光线却越来越清楚。','哪一幅最能让你想起当天的天气？']
 ]
];

const TAU=2*Math.PI, PI=Math.PI;
const song='"Noto Serif CJK SC","Songti SC","STSong","Noto Sans CJK SC",serif';
const hei='"Noto Sans CJK SC","Microsoft YaHei",sans-serif';
const series=[
 ['#244949','#bc5538','#79918a'],['#20374d','#bd4831','#518680'],
 ['#264834','#aa663d','#899851'],['#72352c','#b2503c','#819077'],
 ['#314638','#9e4f26','#81945d'],['#214457','#bf5736','#3e8794'],
 ['#304952','#b4534b','#639399'],['#19344b','#b25f35','#6984a0'],
 ['#293b40','#ba5444','#608c81'],['#45302f','#a54b31','#918465'],
 ['#19445a','#c35329','#4a9299'],['#493342','#a24334','#729084']
];
function figure(c,i,spread){
 const [ink,red,jade]=series[i],white='#f8f3e4',gray='#a8aaa0';
 let seed=17299+i*97+spread*571;const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>0)/4294967296;
 const paths=(points,color=ink,width=3,fill=null,closed=false)=>{
  c.beginPath();for(let j=0;j<points.length;j++)c[j?'lineTo':'moveTo'](...points[j]);
  if(closed)c.closePath();if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 };
 const line=(x,y,X,Y,col=ink,w=3)=>paths([[x,y],[X,Y]],col,w);
 const txt=(s,x,y,col=ink,size=23,font=hei,al='center')=>{c.font='500 '+size+'px '+font;c.textAlign=al;c.fillStyle=col;c.fillText(s,x,y)};
 const oval=(x,y,r,h,fill=ink,col=ink,w=0,rotation=0)=>{
  c.beginPath();c.ellipse(x,y,r,h,rotation,0,TAU);if(fill){c.fillStyle=fill;c.fill()}
  if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 };
 const dot=(x,y,r=5,col=ink)=>oval(x,y,r,r,col);
 const circle=(x,y,r,col=ink,w=3,fill=null)=>oval(x,y,r,r,fill,col,w);
 const rect=(x,y,w,h,col=ink,l=2,b=null)=>{
  if(b){c.fillStyle=b;c.fillRect(x,y,w,h)}if(l){c.strokeStyle=col;c.lineWidth=l;c.strokeRect(x,y,w,h)}
 };
 const poly=(n,x,y,r,a=0)=>Array.from({length:n},(_,k)=>[x+r*Math.cos(a+k*TAU/n),y+r*Math.sin(a+k*TAU/n)]);
 const arc=(x,y,r,a,b,col=ink,w=3)=>{
  c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke();
 };
 const arrow=(x,y,X,Y,color=red,w=3,r=14)=>{
  line(x,y,X,Y,color,w);const a=Math.atan2(Y-y,X-x);
  paths([[X,Y],[X-r*Math.cos(a-.462),Y-r*Math.sin(a-.462)],[X-r*Math.cos(a+.462),Y-r*Math.sin(a+.462)]],color,2,color,true);
 };
 const dash=f=>{c.save();c.setLineDash([8,8]);f();c.restore()};
 const grid=(x0,y0,W,H,step=24)=>{
  for(let i=0;i<=W;i+=step)line(x0+i,y0,x0+i,y0+H,'#52726b2c',1);
  for(let i=0;i<=H;i+=step)line(x0,y0+i,x0+W,y0+i,'#52726b2c',1);
 };
 const leaf=(x,y,size,rotation,tint=jade,width=.25)=>{
  c.save();c.translate(x,y);c.rotate(rotation);
  const shape=[];for(const s of [-1,1])for(let j=0;j<25;j++){
    const t=s<0?j/24:1-j/24;
    shape.push([Math.sin(t*PI)*s*size*width*(.84+.31*(1-t))*(j%2===0?.92:1),-t*size]);
  }
  paths(shape,ink,2,tint+'83',true);
  line(0,size*.13,0,-size*.955,ink,2.4);
  for(const side of [-1,1])for(let k=1;k<=10;k++){
    let t=k/12,u=t+.096;
    line(0,-t*size,side*size*width*Math.sin(u*PI)*.851,-u*size,ink,1.2);
  }
  c.restore();
 };
 function bird(x,y,u,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(u,u);
  paths([[-16,12],[-65,26],[-58,17],[-70,15],[-24,-1],[3,-14],[23,-18],[50,-12],[27,-6],[11,8]],ink,2,ink,true);
  paths([[-1,5],[-32,-16],[-78,-97],[-52,-83],[-47,-69],[-41,-69],[-29,-51],[-24,-51],[6,-20],[10,-3]],ink,2,ink,true);
  paths([[0,-4],[-28,-39],[-39,-77],[30,-17]],ink,2,ink,true);
  for(let i=0;i<5;i++)line(-8-i*1.5,-9-i*2.4,-31-i*9.3,-48-i*10,white,1);
  dot(19,-12,2.2,white);c.restore();
 }
 function cloud(x,y,b=1){
   c.save();c.translate(x,y);c.scale(b,b);
   for(const [u,v,r]of [[-25,3,16],[1,-6,27],[26,4,13]])circle(u,v,r,ink,2,white);
   rect(-37,0,74,22,null,0,white);line(-53,9,54,9,ink,2);line(-33,17,31,17,ink,2);
   c.restore();
 }
 function waves(x,y,u,v,n=8){
  for(let j=0;j<n;j++){
    const pts=[];
    for(let k=0;k<=50;k++)pts.push([x+u*(k/50),y+v*(j/n)+Math.sin(k*.7+j*.34)*3]);
    paths(pts,j%3?jade:ink,j%3?1.4:2.4);
  }
 }
 function cup(x,y,s=1){
   c.save();c.translate(x,y);c.scale(s,s);
   oval(46,-36,29,24,null,ink,6);
   paths([[-54,-91],[-45,-9],[-33,0],[38,0],[47,-8],[54,-91]],ink,4,white,true);
   oval(0,-91,54,10,white,ink,3);oval(0,-89,42,5,jade);
   for(let j=0;j<8;j++)line(27+j*3,-78,21+j*2.9,-11,jade,1.3);
   c.restore();
 }
 c.save();c.lineJoin='round';c.lineCap='round';c.beginPath();c.rect(0,0,600,660);c.clip();
 switch(i*3+spread){
  case 0:{
   for(let n=0;n<7;n++)for(let m=0;m<8;m++){
     const x=-94+n*123-m*22,y=282+m*45;
     paths([[x,y],[x+123,y],[x+101,y+45],[x-22,y+45]],gray,1.3,null,true);
   }
   const sun=[116,91];circle(...sun,36,red,3,red+'25');
   for(const[x,y]of poly(16,...sun,51))line(x,y,116+(x-116)*1.24,91+(y-91)*1.24,red,2.4);
   const marks=[[515,432],[443,357],[370,311],[303,293],[197,303],[103,331],[47,403]];
   paths(marks,ink,2);
   for(const [k,p]of marks.entries()){
    line(268,512,...p,k===0?jade:'#57695b57',k===0?12:1.6);
    dot(...p,k===0?6:4,red);txt(String(9+k),p[0],p[1]-14,red,22,song);
   }
   rect(261,196,14,318,ink,3,white);oval(268,196,7,3,ink);dash(()=>line(145,116,267,196,red,1.6));dash(()=>line(267,196,515,432,red,1.6));
   break;
  }
  case 1:{
   rect(91,55,418,22,ink,3,ink+'28');for(let j=94;j<500;j+=14)line(j,75,j+15,56,ink,1.6);
   const p=(a,r=430)=>[300+r*Math.sin(a),77+r*Math.cos(a)];
   dash(()=>arc(300,77,430,PI/2-.52,PI/2+.52,jade,3));
   for(const a of [-.52,0,.52]){
    const col=a>0?red:ink;line(300,77,...p(a),col,3);circle(...p(a),29,col,3,a>0?red:white);
    if(a===0)txt('平衡位置',300,587,ink,24);
   }
   dot(300,77,9);arc(300,77,125,PI/2-.52,PI/2,red,3);txt('θ',342,244,red,34,song);
   arrow(...p(-.31,476),...p(-.17,476),jade);arrow(...p(.15,476),...p(.29,476),jade);
   break;
  }
  case 2:{
   grid(18,30,564,575,31);
   for(let k=0;k<3;k++){
    const y=116+k*160;rect(38,y,515,55,ink,3,white);
    for(let j=0;j<=50;j++)line(46+j*10,y,46+j*10,y+(j%10?j%5===0?22:12:29),ink,j%10?1.5:2.7);
    for(let i=0;i<=5;i++)txt(i,46+i*100,y+48,ink,20,song);
    const X=428+[0,-10,10][k];
    rect(46,y-28,X-46,26,ink,2,jade+'92');line(X,y-47,X,y+60,red,3.4);
    txt('0'+(k+1),518,y-23,red,26,song);
   }
   txt('3.8     3.7     3.9',300,603,ink,31,song);break;
  }
  case 3:{
   grid(12,42,576,576,32);
   for(const x of [194,406])circle(x,320,181,x===194?ink:jade,3);
   line(194,320,406,320,red,4);line(300,91,300,548,red,3);
   for(const [x,y,a]of [[194,320,'A'],[406,320,'B'],[300,173.28,'P'],[300,466.72,'Q']]){
     dot(x,y,6,red);txt(a,x+(x===194?-20:20),y-14,ink,30,song);
   }
   dash(()=>paths([[194,320],[300,173.28],[406,320],[300,466.72]],ink,2,null,true));
   rect(300,298,22,22,red,2);break;
  }
  case 4:{
   const center=[300,323],r=229,hex=poly(6,...center,r,-PI/3);circle(...center,r,ink,4);
   const pts=[];for(const[k,p]of hex.entries()){
     line(...center,...p,jade,2.6);dot(...p,7,red);txt(k+1,300+(p[0]-300)*1.137,331+(p[1]-323)*1.137,ink,27,song);
   }
   paths([center,hex[0],hex[1]],red,3,red+'31',true);
   arc(...hex[1],r,PI-.30,PI+1.38,red,2.4);paths(hex,ink,3,null,true);dot(...center,6);
   break;
  }
  case 5:{
   const A=[202,415],B=[418,415],C=[202,253];
   function square(start,dx,dy,n,k,col){
     const mul=(a,b)=>[start[0]+a*dx-k*b*dy,start[1]+a*dy+k*b*dx];
     paths([mul(0,0),mul(1,0),mul(1,1),mul(0,1)],col,3,col+'24',true);
     for(let j=1;j<n;j++){line(...mul(0,j/n),...mul(1,j/n),col,1.4);line(...mul(j/n,0),...mul(j/n,1),col,1.4)}
     const [x,y]=mul(.5,.5);circle(x,y,31,white,1,white);txt(n+'²',x,y+10,col,34,song);
   }
   square(A,216,0,4,1,ink);square(A,0,-162,3,-1,jade);square(C,216,162,5,-1,red);
   paths([A,B,C],ink,3,null,true);rect(202,392,23,23,ink,2);break;
  }
  case 6:{
   function seed(x,y,u,angle){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(u,u);
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-160,-221,146,-246,91,-167);c.bezierCurveTo(38,-93,34,-53,15,3);c.fillStyle=jade+'4c';c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
    for(let j=0;j<14;j++){
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-55+j*6,-146+j*2,-25+j*8,-160-39*Math.sin(j/13*PI));c.lineWidth=1.45;c.strokeStyle=jade;c.stroke();
    }
    oval(5,4,19,29,red,ink,2.4,-.49);c.restore();
   }
   seed(191,199,.83,-1.19);seed(219,325,.92,.03);seed(342,440,.79,.79);seed(429,558,.88,1.45);
   dash(()=>paths([[42,166],[191,199],[219,325],[342,440],[429,558],[530,584]],red,2.4));
   for(let j=0;j<3;j++)arrow(52,410+j*25,126+j*31,410+j*25,jade,2.3);
   break;
  }
  case 7:{
   grid(11,56,574,542,30);
   leaf(111,436,293,-.064,jade,.219);leaf(302,436,344,.03,red,.223);leaf(490,436,268,.142,jade,.244);
   line(26,436,570,436,ink,2);for(const [j,a]of ['A','B','C'].entries())txt(a,109+j*191,547,ink,29,song);
   break;
  }
  case 8:{
   const limbs=[[300,592,300,484],[300,484,134,346],[300,484,432,353],[134,346,75,223],[134,346,197,166],[432,353,352,236],[432,353,486,264],[486,264,446,146],[486,264,549,194]];
   for(const [x,y,u,v]of limbs){line(x,y,u,v,ink,5);dot(u,v,7,red)}
   for(const [x,y,a]of [[75,223,-.54],[197,166,.31],[352,236,-.4],[446,146,.13],[549,194,.25]])leaf(x,y,88,a);
   dot(300,484,9,red);arrow(94,508,266,490,jade);txt('共同分叉',93,552,ink,23);break;
  }
  case 9:{
   for(const [x,y,s] of [[175,193,1],[452,276,.87],[108,416,.76]]){
    for(let u=1;u<=8;u++){
     let pts=[];for(let k=0;k<=160;k++){
      const a=TAU*k/160,r=s*(u*14+u*2.7*Math.sin(4*a)+u*1.8*Math.sin(7*a));
      pts.push([x+r*Math.cos(a)*1.22,y+r*Math.sin(a)]);
     }paths(pts,jade,u===8?2.4:1.6);
    }
    dot(x,y,7,red);
   }
   const trail=[[221,5],[310,89],[292,181],[362,295],[312,324],[268,381],[293,496],[425,580],[489,654]];
   paths(trail,ink,14);paths(trail,white,9);paths(trail,jade,3);
   dash(()=>paths([[215,608],[338,532],[397,466],[418,392],[352,296],[310,245],[388,107],[390,48]],red,4));
   arrow(540,126,540,59);txt('北',540,43,ink,25);txt('山 口',366,82,ink,21);
   break;
  }
  case 10:{
   circle(477,146,57,red,3,red+'17');cloud(181,127,1.04);cloud(379,213,.84);
   bird(317,317,1.17,.18);
   waves(4,453,587,151,14);
   for(const [x,y,r]of [[96,509,47],[50,514,29],[144,522,22],[106,528,31],[207,555,22]])oval(x,y,r,r*.42,white,ink,2.6,-.13);
   for(let j=0;j<4;j++)oval(351+j*24,343+j*31,5+j,3+j,red);
   break;
  }
  case 11:{
   for(const s of [-1,1]){
    const to=(x,y)=>[300+s*x,y];
    const fork=(a,b,col=ink,w=3)=>line(...to(...a),...to(...b),col,w);
    let a=[79,313];for(const [j,b] of [[138,238],[203,202],[258,97]].entries()){
     fork(a,b,ink,15-j*3);fork(b,[b[0]-10,b[1]-67],ink,7-j);a=b;
    }
    fork([149,230],[106,145],ink,7);fork([106,145],[129,98],ink,5);fork([203,202],[183,120],ink,6);
    leaf(...to(72,355),122,s*1.1,jade,.24);
   }
   paths([[191,335],[231,274],[369,274],[409,335],[347,544],[300,572],[253,544]],ink,4,white,true);
   for(const s of [-1,1]){
    oval(300+s*64,380,18,10,ink,ink,2,-s*.42);dot(296+s*64,376,3,white);
    line(300+s*34,366,300+s*27,471,jade,2);
    for(let j=0;j<16;j++)line(300+s*(96-j*3.1),400+j*8,300+s*(72-j*2.6),415+j*8,jade,1.55);
   }
   oval(300,514,40,23,red,ink,3);break;
  }
  case 12:{
   for(const s of [-1,1]){
    const p=(x,y)=>[300+s*x,y];
    for(const [a,b,d]of [[[52,216],[162,149],[203,57]],[[105,312],[211,237],[266,253]],[[93,411],[189,489],[198,585]]]){
     line(...p(...a),...p(...b),ink,11);line(...p(...b),...p(...d),ink,6);dot(...p(...b),7,red);
     line(...p(...d),...p(d[0]+24,d[1]+(d[1]>400?26:-20)),ink,4);
    }
    paths([p(24,155),p(85,103),p(94,52),p(131,37)],ink,4);dot(...p(131,37),7,red);
   }
   oval(300,181,70,61,ink);oval(300,239,104,71,jade,ink,4);
   for(const s of [-1,1]){
    oval(300+s*53,367,62,154,jade,ink,4,s*.127);
    for(let j=5;j>0;j--)arc(300+s*59,365,5*j,PI*.45,PI*1.6,white,1.4);
    line(300+s*26,236,300+s*62,226,white,4);dot(300+s*52,153,11,red);
    for(let j=0;j<7;j++)line(300+s*(11+j*8),278,300+s*(9+j*5),497-j*.28,ink,1.8);
   }
   line(300,227,300,521,ink,4);arrow(452,377,404,401);txt('翅 鞘',475,357,red,22);
   break;
  }
  case 13:{
   const flowers=[[131,213],[429,154],[337,454]];
   for(const [j,[x,y]]of flowers.entries()){
    for(const [k,p] of poly(9,x,y,49).entries())oval(...p,38,16,white,jade,2,k*TAU/9);
    circle(x,y,23,ink,3,red+'92');txt(j+1,x,y+8,ink,25,song);
   }
   for(const [a,b] of [[0,1],[1,2],[2,0]]){
    const [x,y]=flowers[a],[X,Y]=flowers[b],t=.19;
    arrow(x+(X-x)*t,y+(Y-y)*t,x+(X-x)*(1-t),y+(Y-y)*(1-t),ink,2.6,18);
   }
   for(let j=0;j<3;j++)oval(154+j*29,567,8,11,jade);
   txt('花 间 访 客',332,578,ink,26);break;
  }
  case 14:{
   const rays=poly(16,293,315,288).map(([x,y])=>[293+(x-293)*(.9+.15*random()),315+(y-315)*(.9+.16*random())]);
   for(const p of rays)line(293,315,...p,jade,2.2);
   for(let i=1;i<=12;i++){
    c.beginPath();for(let j=0;j<=16;j++){
     const v=i/13,[x,y]=rays[j%16],X=293+(x-293)*v,Y=315+(y-315)*v;
     if(!j)c.moveTo(X,Y);else {
      const [a,b]=rays[j-1];
      c.quadraticCurveTo(293+((x+a)*.5-293)*v*.919,315+((y+b)*.5-315)*v*.919,X,Y);
     }
    }c.strokeStyle=ink;c.lineWidth=1.53;c.stroke();
   }
   for(const s of [-1,1])for(const [i,u] of [-1.42,-.56,.63,1.3].entries()){
    paths([[295+s*5,324+u*9],[295+s*(40-Math.abs(u)*7),324+u*26],[295+s*(70-Math.abs(u)*10),324+u*57]],red,5);
   }
   oval(295,298,18,25,ink);oval(295,329,13,15,ink);break;
  }
  case 15:{
   rect(30,95,540,316,ink,6,jade+'12');rect(56,119,488,264,ink,3,white);
   for(const x of [102,267,404,523])line(x,180,x,373,jade,5);
   for(const x of [127,320,454])arrow(x,263,x-84,263,red);
   rect(109,442,382,22,ink,4,white);rect(275,465,50,92,ink,3,jade+'22');
   cup(271,440,1.38);arrow(198,585,421,585);txt('列车方向',310,631,red,23);break;
  }
  case 16:{
   grid(28,38,545,572,28);const mirrors=(x,y,w=135)=>rect(x-w*.5,y-6,w,12,ink,2,jade+'76');
   mirrors(146,115);mirrors(146,272);arrow(138,244,138,134);arrow(154,134,154,244);
   txt('车 厢 内',398,198,ink,27);
   for(const x of [89,507])mirrors(x,549);
   mirrors(298,345);
   arrow(89,539,298,356);arrow(298,356,507,539);dash(()=>line(298,352,298,547,jade,2));
   txt('站 台 上',298,603,ink,27);break;
  }
  case 17:{
   for(let j=0;j<6;j++){
    line(72,192+j*36,528,192+j*36,j===0||j===5?ink:jade,j===0||j===5?5:2);
    for(let n=1;n<10;n++)line(72+n*45,191+j*36,72+n*45,198+j*36,ink,1.4);
   }
   for(const x of [72,528]){
    line(x,120,x,438,ink,5);circle(x,109,25,red,3,red+'48');
    for(const [u,v]of poly(12,x,109,40))line(u,v,x+(u-x)*1.25,109+(v-109)*1.25,red,2.5);
    arrow(x,454,300+Math.sign(x-300)*12,454,red,2.3,17);
   }
   line(300,171,300,391,ink,3);dot(300,454,10);
   arrow(302,530,203,530);txt('向左十步',253,591,ink,27);break;
  }
  case 18:{
   cloud(133,114,.95);cloud(457,161,1.23);
   for(const j of [61,276,511])rect(j,375,16,158,ink,3,white);
   rect(8,365,584,12,ink,3,jade+'67');
   line(345,331,342,365,ink,4);line(363,329,361,365,ink,4);
   oval(325,310,66,38,ink,ink,3,-.33);circle(387,263,33,ink,2,ink);dot(396,257,4,white);
   paths([[412,256],[457,265],[412,272]],ink,2,red,true);paths([[289,318],[201,373],[323,324]],ink,2,ink,true);
   for(let k=0;k<7;k++)line(297+k*7,304-k*2,264+k*9,339-k*3,jade,2);
   waves(9,537,575,88);break;
  }
  case 19:{
   for(const [x,y]of [[135,398],[385,498],[446,315]])for(let s=26;s<136;s+=18)oval(x,y,s,s*.334,null,s===26?ink:jade,s===26?2.6:1.4);
   for(let j=0;j<12;j++)line(13+random()*526,348+random()*198,51+random()*489,352+random()*183,'#6c8c8a35',.74);
   paths([[-14,43],[134,99],[223,157],[297,179]],ink,8);
   for(const [x,y,d]of [[69,76,-2.77],[113,96,1.29],[144,108,-2.84],[177,132,.978],[225,155,-2.4],[254,167,1.28]])leaf(x,y,74,d,jade,.23);
   dot(189,313,7,red);line(188,297,188,274,red,3);break;
  }
  case 20:{
   const j=386;rect(31,135,535,j,ink,3,jade+'35');
   for(let k=0;k<13;k++)for(let m=0;m<8;m++){
    const on=(k*17+m*13)%7<4;
    rect(42+k*40,151+m*45,34,38,ink,1.45,on?ink:'#e3bd72');
    if(!on){line(59+k*40,152+m*45,59+k*40,188+m*45,ink,1.4);line(44+k*40,179+m*45,74+k*40,179+m*45,ink,2)}
   }
   const airy=(x,y,u)=>{line(x-29*u,y-16*u,x,y,red,5);line(x,y,x+42*u,y-24*u,red,5)};
   airy(338,75,.93);airy(441,110,1.47);airy(100,561,.9);break;
  }
  case 21:{
   circle(300,326,261,ink,3,ink);for(let r=50;r<251;r+=50)circle(300,326,r,jade+'70',1.7);
   for(let k=0;k<145;k++){
    const a=TAU*random(),r=Math.sqrt(random())*254;
    dot(300+r*Math.cos(a),326+r*Math.sin(a),1.2+2*random(),white);
   }
   const stars=[[253,202],[405,354],[149,454]];
   dash(()=>paths(stars,'#c3b27c',2.2,null,true));
   for(const [i,[x,y]]of stars.entries()){
    dot(x,y,9,white);line(x,y-20,x,y+20,white,2);line(x-20,y,x+20,y,white,2);txt('ABC'[i],x+28,y-15,white,23,song);
   }
   txt('北',300,43,ink,23);txt('南',300,628,ink,23);break;
  }
  case 22:{
   rect(30,49,540,560,ink,2,ink);
   c.save();c.beginPath();c.rect(30,49,540,560);c.clip();
   for(let n=0;n<154;n++) {
    const radius=23+random()*345,a=TAU*random();arc(265,311,radius,a,a+.224,random()<.91?white:'#e7ab72',1+random()*2);
   }
   dot(265,311,6,white);line(265,311,419,167,'#d07b60',3);line(265,311,344,507,'#d07b60',3);
   txt('P',240,301,white,25,song);c.restore();break;
  }
  case 23:{
   for(let k=0;k<6;k++){
    const x=166+(k%2)*277,y=129+Math.floor(k/2)*203;
    circle(x,y,77,ink,2,ink);
    const sun=k/5,pts=[];for(let t=0;t<=48;t++){
      const a=-PI/2+PI*t/48;pts.push([x+76*Math.cos(a),y+76*Math.sin(a)]);
    }
    for(let t=48;t>=0;t--){const a=-PI/2+PI*t/48;pts.push([x+76*Math.cos(a)*Math.cos(sun*PI),y+76*Math.sin(a)])}
    paths(pts,ink,1,'#e3b97c',true);txt(String(k+1),x+105,y+6,red,23,song);
   }
   break;
  }
  case 24:{
   for(const [j,s] of ['。','？'].entries()){
    const phrase='你到图书馆了',levels=j?[0,.27,.06,.24,.22,.73]:[0,.31,.08,.21,.07,-.36],Y=229+j*269;
    for(let k=0;k<7;k++)line(46+k*80,Y-125,46+k*80,Y+47,gray,1.3);
    let pts=[];for(let k=0;k<6;k++){
     txt(phrase[k],86+k*80,Y+43,ink,34,song);
     const p=[86+k*80,Y-58-levels[k]*111];pts.push(p);dot(...p,5,red);
    }
    paths(pts,red,3);txt(s,547,Y+44,red,40,song);line(46,Y,562,Y,ink,2);
   }
   break;
  }
  case 25:{
   const phrase='今天来的同学都带了书';
   for(let j=0;j<2;j++){
    const y=173+j*276,gap=j===0?2:6;
    for(const [k,ch]of [...phrase].entries()){
     txt(ch,54+k*52+(k>=gap?23:0),y,ink,35,song);
    }
    const x=38+gap*52;line(x+10,y-54,x-15,y+21,red,4);
    paths([[36,y+36],[36,y+59],[x-22,y+59],[x-22,y+36]],jade,3);
    paths([[x+21,y+36],[x+21,y+59],[564,y+59],[564,y+36]],jade,3);
    txt(j?'同学':'今天',x-52,y+107,red,24);
   }
   break;
  }
  case 26:{
   leaf(310,423,302,-.127,jade,.238);
   for(const [x,t]of [[117,'嫩 叶'],[484,'绿 叶']]){
     const X=x<300?233:367;
     arrow(X,334,x,493,red,2.4);rect(x-71,511,142,54,ink,2,white);txt(t,x,548,ink,29,song);
   }
   break;
  }
  case 27:{
   rect(50,102,500,136,ink,3,jade+'4d');for(const x of [179,419]){
    rect(x-48,255,96,94,ink,3,white);rect(x-48,341,96,12,ink,3,jade+'7e');
    line(x-32,122,x-32,184,jade,3);
   }
   for(let k=0;k<3;k++){
    const x=120+180*k;
    line(x,431,x,527,gray,2);oval(x,534,65,25,jade,ink,2);circle(x,517,32,ink,3,white);txt('ABC'[k],x,526,ink,26,song);
   }
   dash(()=>line(50,407,550,407,red,2.5));break;
  }
  case 28:{
   const A=[85,349];line(522,94,522,559,ink,5);line(43,559,560,559,ink,4);
   line(85,422,85,557,ink,9);rect(39,545,92,14,ink,3,white);
   circle(...A,33,red,3,red+'28');paths([[85,349],[522,163],[522,508]],red,1.6,red+'19',true);
   oval(519,337,27,171,ink,ink,2);
   oval(287,342,40,80,white,ink,3,-.06);line(290,421,290,559,jade,3);
   dash(()=>line(85,349,523,339,red,2));txt('纸片',285,217,ink,25);txt('影子',487,124,ink,25);break;
  }
  case 29:{
   circle(300,329,164,ink,3,jade+'16');
   for(const [k,[x,y]]of poly(8,300,329,223,PI/8).entries()){
    c.save();c.translate(x,y);c.rotate(PI/8+k*TAU/8);oval(0,0,29,56,ink);circle(-8,0,29,ink,2,white);
    if(k===1)line(0,-29,-72,-42,red,11);c.restore();
   }
   rect(239,247,122,157,ink,2,white);
   for(let j=0;j<7;j++)line(253,267+j*16,342-(j%3)*14,267+j*16,j?ink:red,2.4);
   break;
  }
  case 30:{
   for(let i=0;i<2;i++){
    const x=i*84,y=255+275*i;
    rect(98,y,403,32,ink,3,jade+'52');for(const v of [157,445]){circle(v,y+49,19,ink,3,white);dot(v,y+49,5)}
    cup(224+x,y,1.294);
    arrow(203+x,y-152,373+x,y-152,red,3);
    if(!i)arrow(43,y+18,95,y+18,jade,3);
    if(i)dash(()=>line(224,y-142,224,y-3,jade,2));
   }break;
  }
  case 31:{
   grid(53,83,502,477,24);
   const pts=[];
   for(let i=0;i<=80;i++){
    const u=i/80,x=59+483*u,y=542-1408*u*(1-u);
    pts.push([x,y]);
    if(i%8===0){
     line(x,y,x,542,jade+'ba',1.7);dot(x,y,9,ink);dot(x,542,5,jade);
    }
   }
   paths(pts,red,2.8);arrow(51,542,575,542,ink);arrow(51,542,51,67,ink);
   arrow(300,190,390,190,red,4);txt('v',408,198,red,31,song);txt('x',564,583,ink,28,song);break;
  }
  case 32:{
   function bulb(x,y){
    circle(x,y,34,ink,3,white);line(x-24,y-24,x+24,y+24,red,3);line(x+24,y-24,x-24,y+24,red,3);
   }
   for(let i=0;i<2;i++){
    const y=99+296*i,x=i?441:523;
    paths([[84,y+71],[84,y],[x,y],[x,y+163],[84,y+163],[84,y+86]],ink,3.4);
    line(54,y+72,114,y+72,ink,5);line(68,y+86,100,y+86,ink,5);
    txt('＋',39,y+55,red,22);txt('−',40,y+103,ink,21);
    if(i){
     line(239,y,239,y+163,ink,3.4);
     dot(239,y,6,red);dot(239,y+163,6,red);bulb(239,y+82);bulb(441,y+82);
    }else{bulb(239,y);bulb(440,y)}
    txt(i?'并 联':'串 联',319,y+218,ink,23);
   }
   break;
  }
  case 33:{
   for(let j=0;j<2;j++){
    const y=62+j*296;
    rect(59,y,480,242,ink,2,white);
    if(j)leaf(451,y+203,186,-.46,jade,.25);else leaf(314,y+211,179,-.24,jade,.25);
   }break;
  }
  case 34:{
   rect(19,106,562,393,ink,3,white);
   c.save();c.beginPath();c.rect(19,106,562,393);c.clip();
   for(let k=0;k<8;k++)if(k!==3){
    const x=27+k*76;
    paths([[x,389],[x+30,389],[x+129,517],[x+99,517]],ink,0,jade+'81',true);
    rect(x,106,30,286,ink,3,white);line(x+21,109,x+21,390,jade,3);
   }c.restore();
   arrow(239,562,326,562,red);txt('空 跨',284,608,ink,24);break;
  }
  case 35:{
   const panels=[[28,79,350,365],[414,144,162,183],[253,465,231,165]];
   for(const [k,[x,y,w,h]]of panels.entries()){
    rect(x,y,w,h,ink,3,jade+'29');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    if(k!==2)cloud(x+w*.52,y+65,.81);
    for(let j=0;j<5;j++)leaf(x+w*(.12+j*.21),y+h+6,(45+32*j)*(1+k*.61),-.31+j*.159,j%2?jade:red,.193);
    if(k<2)rect(x+.3*w,y,11,h,ink,2,white);if(!k)rect(x,y+.4*h,w,10,ink,2,white);
    c.restore();
   }
   for(const [x,y,X,Y]of [[283,141,411,144],[283,291,411,327],[408,296,287,465],[560,304,480,462]])dash(()=>line(x,y,X,Y,red,2));
   break;
  }
 }
 c.restore();
}

export const PAGE_W=750,PAGE_H=1024;
// The texture is drawn once per title and reused as the book turns. The
// blank rim around each page is kept inside its sample area at all mip levels.
export function pageRect(spread,side,turn=false){
 const a=8/PAGE_W,b=8/PAGE_H;
 const u0=(spread+a)/3,u1=(spread+1-a)/3,v0=side>0?b*.5:.5+b*.5,v1=v0+.5-b;
 return turn?[[u1,v0],[u0,v0],[u0,v1],[u1,v1]]:[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
}
function lines(c,text,x,y,width,lead,size,col,font=song){
 c.font='665 '+size+'px '+font;c.textAlign='left';c.fillStyle=col;
 const words=Array.from(text),out=[];
 let row='';
 for(let j=0;j<words.length;j++){
  const t=words[j],u=words[j+1];
  if(row&&c.measureText(row+t+(/[，。？！、：」》）”]/.test(u)?u:'')).width>width){
   const avoid=/[“《（「]/.test(row.slice(-1));
   out.push(avoid?row.slice(0,-1):row);row=avoid?row.slice(-1):'';
  }
  row+=t;
 }
 if(row)out.push(row);
 c.save();c.lineWidth=.54;c.strokeStyle=col;c.lineJoin='round';
 for(const [r,s]of out.entries()){
  c.strokeText(s,x,y+lead*r,width);c.fillText(s,x,y+lead*r,width);
 }
 c.restore();
 return out.length;
}
export function printFolio(c,i){
 const [ink,red,jade]=series[i],title=editions[i][0];
 const stats=[];
 const txt=(t,x,y,col,size,font=song,align='left',weight=500,w=686)=>{
  c.textAlign=align;c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.fillText(t,x,y,w);
 };
 const block=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const rule=(x,y,w=602,col=ink,wth=2)=>block(x,y,w,wth,col);
 const number=x=>String(x).padStart(2,'0');
 for(let j=0;j<3;j++)for(const side of [-1,1]){
  const [name,caption,paragraph,query]=fieldNotes[i][j];
  const page=2*j+(side>0?2:1),a=side>0?88:67,center=a+298;
  c.save();c.textBaseline='alphabetic';c.translate(j*PAGE_W,side>0?PAGE_H:0);
  const wash=c.createLinearGradient(side>0?0:PAGE_W,0,side>0?PAGE_W:0,64);
  for(const [v,t]of [[0,'#d2c2a3'],[.031,'#ecdfc6'],[.109,'#f6f0de'],[.55,'#fbf7e9'],[1,'#f2ecd8']])wash.addColorStop(v,t);
  block(0,0,PAGE_W,PAGE_H,wash);
  const paperGrain=c.createLinearGradient(0,0,182,PAGE_H);
  for(let k=0;k<10;k++)paperGrain.addColorStop(k/9,k%3===1?'#fff6d80e':'#98724808');
  block(0,0,PAGE_W,PAGE_H,paperGrain);
  rule(a,91,596,ink,2);
  if(side<0){
   txt('《'+title+'》',a-10,75,ink,27,song,'left',650);
   txt('读 书 札 记',a+595,72,ink,23,hei,'right',500);
   c.save();c.translate(a,145);c.scale(.993,.993);figure(c,i,j);c.restore();
   txt('图 '+number(j+1),a+12,858,red,27,hei,'left',700);
   rule(a+115,849,51,red,2);
   txt(caption,a+189,858,ink,29,song,'left',600,411);
   txt('南科大漫游 · 自绘图解',a+596,945,jade,22,hei,'right');
   txt(number(page),a+3,950,ink,29,song,'left',600);
  }else{
   txt('南科大漫游',a,74,ink,23,hei);
   txt('札记  '+number(j+1)+'  /  03',a+595,74,ink,23,hei,'right');
   rule(a,159,57,red,7);txt(name,a,243,ink,51,song,'left',750,590);
   const n=lines(c,paragraph,a,326,594,57,37,'#192a31');
   block(a,693,598,183,jade+'12');
   block(a,693,6,183,red);
   txt('想一想',a+29,739,red,25,hei,'left',650);
   const q=lines(c,query,a+29,790,535,39,31,'#263132');
   txt(editions[i][1],a,944,jade,21,song,'left',520,485);
   txt(number(page),a+595,950,ink,29,song,'right',600);
   stats.push([n,q]);
  }
  rule(a,905,596,ink+'97',1.8);
  // Fine paper fibres are printed over both ink and stock.
  let seed=58173+page;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)>>>0)/4294967296;
  c.fillStyle='#75391910';for(let k=0;k<1109;k++)c.fillRect(rand()*744,rand()*1009,rand()*4.4+.6,.82);
  c.restore();
 }
 return stats;
}
