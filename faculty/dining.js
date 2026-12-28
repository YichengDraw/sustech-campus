import {pastryCase,bakeryFront} from './bakery.js';
import {q,PI,TAU,edge,I,sites,seeded} from './frame.js';
import {makeFloor,roomFloor,entrance,glazing,wall,sketchWindow,approach,post,canopy,lightgrid,screen,ac,shut,fern,fig,potted,planter,planterFlowers,ivory,graphite,chrome,chalk,ochre,grass,dark} from './architecture.js';
import {meal,chair,roundMeal,counter,cupboard,foodBar,drinkCase,register,serve,station,display,teacup,tray} from './food.js';

const warm=0xf3ebdd,blue=0x33948d,gold=0xcba261,wood=0x966743,bronze=0x624a33,linen=0xf1e8d8;

function bakery(k,g){
 const f=g.b.base.sub(-10.56,0,-8.22,-PI*.5);
 const s=k.scope(g.l,f),i=s.in(g.a),d=k.scope(k.layer('麦香屋 · 暖柜面点',f,14.2,0,k.group,2.4,f.y+5.341),f),n=s.in(g.p);
 approach(s,0,1.981,2.712,1.862,0xb6b29e,{k,mat:'brick'});
 wall(s,-3.417,-2.263,0,0xe3ded3);
 s.skin(-1.667,1.719,0,1.194,3.408,0xacc4cc,'window');
 s.solid(-1.667,1.718,0,1.194,3.436,.057);
 s.box(-2.257,1.71,0,.045,3.421,.123,0x978973,'steel');
 s.box(-1.666,2.78,0,1.197,.053,.076,0x918978,'steel');
 wall(s,-2.264,-1.071,0,0xe1d4c2,.532,.18,3.418);
 entrance(k,s,0,0,2.143,'南科麦香屋玻璃门',{frame:0x867d6b,h:2.753,height:3.528,frameless:true});
 wall(s,1.071,3.456,0,0xe8e4e0,3.955,.226,0,'stucco');
 for(let row=0;row<35;row++){
   const y=.118+row*.0925,off=(row%2)*.113;
   n.box(2.263,y,.114,2.377,.004,.006,0xd6d2c9,'stucco');
   for(let j=0;j<10;j++)n.box(1.159+off+j*.229,y+.045,.114,.003,.09,.005,0xd4cfc4,'stucco')
 }
 bakeryFront(k,f,n);
 // Bakery is insulated from the neighbouring dining floor by two solid returns.
 for(let dir of [-1,1])s.box(dir<0?-3.36:3.161,1.908,-2.496,.132,3.816,5.083,0xefe9db,'shell',true);
 wall(s,-3.329,-1.241,-5.012,0xefece3,3.955,.226,0,'stucco');
 glazing(s,-1.241,1.311,-5.012,{sill:1.64,head:3.184,n:3,frame:0x293d46,frameW:.082,cross:3.105});
 wall(s,1.311,3.145,-5.012,0xe6e1d6);
 i.skin(.034,2.457,-5.091,2.517,1.441,0xddebf0,'sheer');
 for(let u of [-1.331,1.399])i.box(u,2.416,-4.868,.073,1.79,.187,0xe4d7bf,'inside');
 for(let t of [-.92,-.186,.917])i.pipe(t,3.186,-3.449,.083,.144,0xe8e6d8,'inside',10);
 roomFloor(i.sub(0,.007,0),-.127,-2.532,6.417,4.93,'tile',0xbebfbe);
 for(let q of [-1.117,.05,1.218])i.box(q,.018,-2.462,.069,.005,.575,0x515151,'tile');

 for(let t of [-.884,.027,.87]){
  i.rod([t,3.164,-2.784],[t,3.084,-2.817],.025,0x7e786e,'steel');
  i.pipe(t,3.062,-2.817,.047,.071,0xedece6,'inside',10);
  i.pipe(t,3.026,-2.817,.033,.006,0xffde9f,'glow',10)
 }
 lightgrid(i,-.062,-2.51,6.39,4.86,{m:3,n:2,h:3.238,live:2});
 pastryCase(i,d,-.125,-2.998,2.436,0,0,k);
 pastryCase(i,d,-2.626,-2.334,3.313,PI*.5,1);
 pastryCase(i,d,1.396,-4.364,2.481,0,2);
 counter(i,2.49,-1.845,.861,1.526,.913,wood,0xc0874e);
 register(d,2.582,-2.264,.915);
 i.sign('当日烘焙',2.484,.638,-1.068,.714,.185,{color:'#fff2ce'});
 serve(k,i,2.486,.914,-1.348,'bread','选一份面包','拿起烘焙面包','面包包好了，可以从柜台上拿走。',{name:'面包',button:[2.457,.978,-1.083]});
 s.spawn('南科麦香屋',-.436,.029,-1.172,[1.07,1.271,-3.119],'教师公寓 2 栋 · 玻璃暖柜和出炉面包','餐饮');
}

export function canteen(k){
 const b=sites.T2,g=makeFloor(k,b,3,{reach:42,close:30});
 const x0=-b.w*.5,front=-10.56,lo=-11.68,hi=23.04;
 const s=g.center,i=s.in(g.a),d=s.in(g.j),n=s.in(g.p),v=s.in(g.cheap.l);
 const west=g.s;
 // Extended service bay joins the first floor of tower 2 to the 2–4 podium.
 s.box(-.843,-1.208,23.031,23.062,2.416,20.762,0xb1ada4,'stone',true);
 s.box(-.843,4.023,23.031,23.316,.322,20.762,ivory,'shell');
 v.box(-.843,1.913,23.031,23.288,4.171,20.761,0xa9b0ae,'screen');
 roomFloor(s,-.018,5.718,21.16,34.796,'timber',0xffdb92);
 for(let a of [-b.d/2,5.9])wall(west,a,a+(a<0?1.094:.79),-.108);
 // Northwest alcove seen from 485 and 920. Storefront glass and Bakery sit in shadow.
 for(let t of [-11.647,-5.004,4.672,10.27,16.21,22.71,28.614]){
   const len=t<11.2?2.046:t<23?1.658:1.315;
   west.box(t,1.889,-len*.5-.041,.334,3.779,len+.093,t<10.3?ochre:ivory,'shell',true);
   west.box(t,.141,-len*.5-.045,.341,.282,len+.104,0xb3afa5,'trim')
 }
 for(let x of [-3.874,3.72]){
   wall(west,x-.92,x+.92,-2.091,ochre);
 }
 const fac=west.sub(0,0,-2.087);
 glazing(fac,-2.977,-1.19,0,{sill:.103,head:3.614,n:2});
 entrance(k,fac,0,0,2.382,'教工餐厅玻璃门',{sign:'教工餐厅',sub:'STAFF DINING HALL'});
 glazing(fac,1.19,2.831,0,{sill:.104,head:3.614,n:2});
 fac.sign('教工餐厅',3.748,1.968,.127,1.061,2.723,{style:'vertical',sub:'Staff Dining Hall',color:'#33312c',density:146});
 // West returns, kitchen loading zone and the garden-side wall.
 for(let [a,z] of [[4.79,10.18],[10.37,16.15],[16.29,22.8]])glazing(fac,a,z,0,{sill:.664,head:3.355,n:4});
 wall(fac,22.815,33.39,0);
 for(let x of [25.327,30.786])shut(fac,x,.124,1.38,'后厨');
 wall(s,-10.58,10.586,22.996,0xf1eadf);
 wall(s,-10.581,10.581,33.315,0xe6e5dc);
 s.box(0,1.854,28.211,20.99,3.712,10.127,0xc5c1b5,'shell',true);
 const north=s.sub(0,0,lo,PI);
 glazing(north,-10.592,5.44,0,{sill:.615,head:3.283,n:10});
 glazing(north,5.44,10.67,0,{sill:.944,head:3.294,n:3});
 const east=s.sub(10.548,0,0,PI*.5);
 for(let j=0;j<5;j++){
   let a=-23.019+j*6.944;
   glazing(east,a+.141,a+6.824,0,{sill:.635,head:3.198,n:4});
   wall(east,a-.149,a+.145,0,ivory)
 }
 sketchWindow(east,-33.382,-23.055,0,3.124,.958,3);
 for(let x of [-10.07,-3.29,3.49,10.36]){
   post(east,x,1.803,.47,0,3.859,ivory);
   east.box(x+1.197,3.122,1.132,2.785,.219,1.752,0xbe623a,'shell')
 }
 for(let [u,v0] of [[-12.441,-11.94],[-12.413,11.985],[12.379,-12.129],[12.432,12.262]])post(s,u,v0,.44,0,3.935,ivory);
 for(let j of [-1,1]){
   let p=s.sub(0,0,j<0?-12.529:12.529,j<0?PI:0);
   if(j<0){
    wall(p,-12.579,-9.579);wall(p,10.537,12.581);
    glazing(p,8.088,10.551,0,{sill:.776,head:3.492,n:2,opaque:true})
   }
 }
 i.spawn('教工餐厅',-5.271,.042,-.257,[3.06,1.141,5.76],'教师公寓 2 栋 · 木地板、格栅吊顶和自选档口','餐饮');
 fac.spawn('教师公寓 2 栋',-4.712,null,8.51,[.484,6.473,-.875],'西门 · 北往麦香屋，南往教工餐厅','入口');
 fac.spawn('教工餐厅西门',.451,null,8.018,[.212,2.064,-1.241],'教师公寓 2 栋西侧 · 左边是南科麦香屋','入口');
 approach(fac,0,.045,3.356,3.18,0xb6b3a7,{k});
 for(let s0 of [-1,1])potted(n,-11.314,3.669*s0,1.53);
 for(let z of [-8.81,.075,6.426,14.325,19.583]){
   const h=z<12?3.823:3.862;
   n.box(-11.394,h-.028,z,.224,.059,.291,0x555653,'inside');
   n.box(-11.394,h-.055,z,.178,.023,.233,0xffecd1,'strip');
   n.light(-11.394,h-.828,z,6.173,6.64,0xffe1b5)
 }
 lightgrid(i,-.016,5.604,20.942,34.167,{m:5,n:8,h:3.346,style:1,live:3});
 for(let x of [-5.777,3.173])for(let z of [-5.091,5.41,13.224]){
  i.box(x,1.698,z,.698,3.395,.696,0xf5f2ed,'stucco',true);
  i.box(x,.091,z,.733,.182,.738,0xaca8a2,'inside');
  for(let t of [-1,1]){
    i.box(x,3.304,z+.349*t,.752,.036,.087,0x9d9586,'steel');
    i.box(x,3.284,z+.37*t,.689,.014,.04,0xffedc9,'glow');
    i.box(x+.349*t,3.304,z,.077,.034,.734,0xb5ae9c,'steel');
    i.box(x+.37*t,3.284,z,.039,.014,.689,0xffedc9,'glow')
  }
  i.box(x,1.638,z+.351,.276,.438,.011,blue,'inside');
  i.sign('光盘行动',x,1.638,z+.362,.243,.172,{sub:'惜食 · 节约',color:'#fff3dc',density:185})
 }
 // The continuous maple troughs divide the two rows where the dining
 // room opens into the main cross aisle.
 for(let [x,w] of [[-3.231,4.294],[.778,3.313],[6.478,4.556]])planter(i,x,-1.893,w,.371,1.123,true);
 for(let x of [-4.478,-.942,2.612])i.box(x,2.315,-11.414,.087,2.563,.143,0xe5dbc5,'inside');
 i.box(-.941,2.291,-11.442,7.143,2.216,.137,0xf3eee6,'stucco');
 // Composite views in the services booklet show floor-standing cooling,
 // a tray rack and bins flanking the north-west service opening.
 ac(i,-9.741,-4.812);
 shut(i,-8.364,-4.96,1.007,'员工通道');
 const rack=i.sub(-7.681,0,-4.345,-.184);
 for(let x of [-.366,.366])for(let z of [-.194,.194]){
   rack.pipe(x,.506,z,.014,.861,0xb7b4a8,'steel',8);
   rack.pipe(x,.061,z,.03,.087,0x474747,'inside',8)
 }
 for(let h of [.119,.418,.769,.918])rack.box(0,h,0,.787,.025,.419,0xb3afa6,'steel');
 for(let j=0;j<7;j++)rack.box(-.109,.793+j*.015,0,.413,.017,.291,0xe0d3bd,'inside');
 rack.solid(0,.466,0,.784,.932,.413);
 for(let u of [-7.039,-6.607]){
   i.pipe(u,.283,-4.359,.181,.555,0xdad5ca,'inside',10,1.066,true);
   i.pipe(u,.546,-4.359,.204,.094,u<-7?0x393733:0xc2bfb4,'inside',10);
   i.pipe(u,.595,-4.359,.181,.007,0x44413d,'inside',10)
 }
 i.rod([-8.996,.107,-4.523],[-9.238,1.437,-4.71],.017,0xa73823,'inside');
 i.box(-8.992,.082,-4.534,.274,.137,.093,0xa33524,'inside');
 for(let z of [-6.983,-5.978,-4.991])ac(i.sub(10.171,0,z,-PI*.5),0,0);
 for(let z of [-10.887,-9.34,-4.046,-2.677,3.141,4.546,10.08,11.403,17.033]){
   const c=i.sub(10.214,0,z,-PI*.5);
   for(let j=-4;j<=4;j++){
    let off=j*.059,u=Math.sign(Math.sin(z*3.14));
    c.beam(off*.57+u*.041,.364,.023,off*.39,1.196,.01,.066,.058,0xebe5d9,'fabric');
    c.beam(off*.39,1.162,.01,off*1.006+u*.116,3.176,.024+Math.sin(j*2.61)*.038,.074,.065,j%2?0xfff6dd:0xf1e3ca,'fabric')
   }
   c.box(0,1.183,.021,.279,.044,.101,0xc0a576,'inside')
 }
 // Short, partially drawn lengths of net across the east glazing leave
 // most panes open to the trees. Reference: GAO 2022, printed pp.29–30.
 for(let [z,w] of [[-10.861,1.342],[-4.015,1.099],[3.139,1.376],[10.06,1.43],[15.653,1.37]]){
   const count=24;
   const point=(n,top)=>[10.319+.046*Math.cos(n*.967*PI)+.013*Math.sin(n*2.31),top?3.197:.666+.012*Math.sin(n*1.637),z+w*n/count];
   for(let n=0;n<count;n++){
    i.quad([point(n,false),point(n+1,false),point(n+1,true),point(n,true)],n%2?0xffefcb:0xf3ead7,'sheer')
   }
 }
 for(let u of [-1,1]){
   const c=d.sub(3.173,0,5.41,u*PI*.5);
   c.box(0,1.431,.377,.221,.268,.079,0xb3b5a9,'steel');
   c.shape('table',0,1.408,.446,.189,.201,.113,0xebe4c7,'fitting');
   c.box(0,1.371,.51,.096,.028,.012,0x827c71,'inside')
 }
 const xx=[-9.219,-7.145,-4.353,-2.307,-.251,1.831,4.566,6.611,8.674];
 const zz=[-10.166,-7.934,-5.702,-3.47,2.036,4.266,6.496,8.726,10.956,13.186,15.416,17.646];
 let tables=0;
 for(let v=0;v<zz.length;v++)for(let u=0;u<xx.length;u++){
   if(u===0&&v<6||u===1&&v<4||u===8&&[0,4,5,7,8].includes(v))continue;
   meal(i,xx[u],zz[v],'faculty',u===8&&v===11?{w:.961,n:1}:{});
   tables++
 }
 i.l.g.userData.tables=tables;
 for(let x of [-7.68,-2.913,1.782,7.118])planter(i,x,18.846,2.914,.337,.935);
 const prep=i.sub(0,0,21.058,PI);
 foodBar(prep,-.103,0,11.748,{n:8,front:0xb1a28b,board:true});
 for(let x of [-7.991,7.881]){
  counter(prep,x,0,2.097,.94,.913,0xb69771);
  register(prep,x+.472,.143,.913)
 }
 serve(k,prep,7.417,.916,.109,'faculty','取自选餐盘','拿起自选餐盘','餐盘已放到木色台面。',{name:'餐盘',button:[7.381,1.01,.469]});
 station(k,i,9.769,2.04,'juice');
 drinkCase(i,9.544,-10.712);
 for(let z of [8.7,11.481])ac(i.sub(10.143,0,z,-PI*.5),0,0);
 for(let x of [-2.93,.45])screen(i,x,2.365,lo+.388,x<0?2.489:2.061,x<0?'南方科技大学':'教工餐厅',x<0?'SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY':'珍惜粮食  ·  文明用餐');
 const ret=i.sub(-9.173,0,3.161,PI*.5);
 counter(ret,0,0,3.47,.858,.915,0xbab8b2,chrome);
 for(let j=0;j<3;j++)for(let r=0;r<4+j;r++)ret.box(-1.173+1.123*j,.926+.032*r,0,.663,.028,.434,0xb0ae9f,'inside');
 ret.sign('餐具回收',0,.515,.434,1.397,.304,{color:'#245946'});
 for(let w of [-2.963,9.512])potted(i,w,-11.133,1.203);
 display(k,fac.in(g.p),-3.878,1.883,.164,'教工餐厅','粤菜  ·  川湘菜|东北菜  ·  杭帮菜','翻看餐牌',[{title:'自选餐',sub:'自取餐盘|饭后请归还餐具'}]);
 bakery(k,g);
 return g
}

function flowerBox(s,x,z,w=1.25){
 const p=s.sub(x,0,z),r=w*.5;
 p.solid(0,.081,0,w,.17,.704);
 p.pipe(0,.079,0,.353,.158,0x795339,'inside',16);
 p.box(0,.068,0,w-.239,.136,.613,0x694a3b,'inside');
 p.contact(0,.003,0,1.92,1.386);
 for(let j=0;j<44;j++){
   let a=TAU*j/44,xx=r*Math.sin(a),zz=.381*Math.cos(a);
   const post=p.sub(xx,.089,zz,a);
   post.box(0,0,0,.054,.178,.035,0xfefbf4,'inside');
   post.shape('box',0,.091,0,.038,.038,.035,0xfefbf4,'inside',0,0,PI*.25);
   post.box(0,.025,0,.107,.027,.018,0xd7dfd8,'inside')
 }
 fig(p,0,-.061,1.583,0x385b36,.14,4);
 for(let t of [-.321,0,.326])planterFlowers(p,t,.117,.875,0xb91943,17)
}
export function club(k){
 const b=sites.FC,g=makeFloor(k,b,0,{reach:38,close:26});
 const f=g.b.base,s=g.center,n=s.in(g.p),i=s.in(g.a),d=s.in(g.j),e=s.sub(0,0,10.976);
 const w=11.196,z=10.976;
 roomFloor(s,0,.047,22.391,21.927,'timber',0xd29e6b);
 s.box(0,4.029,0,b.w+.172,.448,b.d+.107,0xe8e7e1,'shell',true);
 s.box(0,4.276,0,b.w-.376,.064,b.d-.354,0x9d9f99,'deck');
 for(let l of [-1,1]){
  s.box(l*(b.w/2-.054),4.537,0,.159,.609,b.d,ivory,'shell');
  s.box(0,4.537,l*(b.d/2-.054),b.w,.609,.158,ivory,'shell')
 }
 for(let a of [-1,1]){
  let side=s.sub(a*w,0,0,a*PI/2);
  glazing(side,-z,z,0,{sill:.075,head:3.681,n:11,frameW:.051,frame:0x313839})
 }
 wall(s,-w,w,-10.916,0xece7da);
 const glazingOption={sill:.064,head:3.768,n:5,frame:0x253236,cross:2.68,frameW:.048};
 glazing(e,-w,-1.146,0,glazingOption);
 glazing(e,1.146,w,0,glazingOption);
 entrance(k,e,0,0,2.289,'Faculty Club 玻璃门',{h:2.673,height:3.738,frame:0xeeeeea});
 e.sign('Faculty Club',2.239,2.383,.057,1.827,1.138,{style:'club',color:'#cc4827',density:179});
 canopy(e,-.18,2.795,23.18,4.11,3.956,true);
 for(let a of [-11.639,11.257])post(e,a,4.728,.309);
 for(let a of [-1,1]){
   e.box(a*6.3,3.357,2.564,10.813,.176,.211,ivory,'shell');
   e.box(a*10.976,3.385,2.02,.281,.345,4.328,ivory,'shell');
   flowerBox(e.in(g.p),a*1.991,.959)
 }
 e.box(0,3.904,1.277,1.814,.071,.154,0x6f6e69,'inside');
 e.box(0,3.865,1.277,1.761,.018,.103,0xffe8b8,'strip');
 e.light(0,3.276,1.277,8.826,6.084,0xfff0cb);
 approach(e,0,.924,5.326,1.983,0xc3b7a6,{k,mat:'brick'});
 lightgrid(i,0,-.056,22.281,21.619,{m:5,n:5,h:3.435,live:2});
 for(let x of [-5.154,5.154])for(let z of [-4.499,3.33]){
   i.box(x,1.728,z,.565,3.455,.558,0xe3d0b5,'inside',true)
 }
 for(let z0 of [-5.783,-3.399,-1.015,1.369,3.753,6.137,8.521]){
   for(let x of [-8.381,-6.255,-4.129,-2.003,2.003,4.129,6.255,8.381]){
    if(z0>8&&Math.abs(x)<5||z0<-5&&Math.abs(x)>8)continue;
    meal(i,x,z0,'club')
   }
 }
 for(let x of [-6.638,6.638])foodBar(i,x,-8.472,5.158,{n:4,front:0xbca993,board:false});
 foodBar(i,0,-8.472,5.382,{front:0xb3aa9b,n:4,board:false});
 for(let a of [-1,1]){
  const c=i.sub(a*2.858,0,8.496);
  counter(c,0,0,1.51,.86,.935,0xb7a891);
  register(c,.337,.067,.933)
 }
 serve(k,i,2.512,.935,8.622,'club','领取托盘','拿起托盘','托盘放在结算台靠门的一侧。',{button:[2.512,1.071,8.92],name:'托盘'});
 for(let t=0;t<3;t++)screen(i,-4.047+t*4.047,2.376,-10.735,3.484,['自助选餐','Faculty Club','自助称重'][t]);
 station(k,i,-9.101,-6.494,'coffee');
 display(k,i,9.178,1.849,-9.436,'自助餐','自取托盘|荤素搭配  ·  按重结算','查看用餐方式',[{title:'饮品',sub:'现磨咖啡|果汁  ·  热茶'}]);
 for(let a of [-1,1]){
   potted(i,a*10.063,9.681,1.67);
   potted(i,a*10.182,-9.521,1.384)
 }
 e.spawn('Faculty Club 门廊',-4.47,null,4.328,[2.196,1.69,0],'教师公寓 3 栋、4 栋之间 · 玻璃门和花槽','入口');
 i.spawn('Faculty Club',.298,.018,5.193,[-5.377,1.144,-7.633],'自助餐厅 · 室内设称重台和咖啡机','餐饮');
 return g
}
