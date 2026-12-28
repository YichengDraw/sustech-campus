import {q,sites,PI,TAU,seeded,I} from './frame.js';
import {makeFloor,roomFloor,glazing,entrance,alcove,approach,post,wall,sketchWindow,lightgrid,screen,ac,potted,fern,bench,shut,ivory,graphite,chrome,chalk,ochre,grass,dark} from './architecture.js';
import {counter,register,serve,display,drinkCase,station} from './food.js';
const linen=0xece4d3,alum=0x959891,oak=0xb88b5f,postGreen=0x216852,slate=0x465653,tan=0x946d49;
const plans={
 T1:[3,-3.74,8.473,2.089,'教师公寓 1 栋',ochre],
 T3:[3,-1.727,12.875,1.643,'生活服务中心',0xda8a22],
 T4:[0,1.891,11.714,1.363,'教师公寓收发室',ochre],
 T5:[0,3.857,7.883,2.17,'教师公寓 5 栋',grass],
 T6:[0,-3.361,7.883,1.71,'教师公寓 6 栋',ochre]
};
export function front(id){
 const [face,x,d,recess]=plans[id];
 return sites[id].sides[face].sub(x,0,-recess)
}
function lounge(k,b){
 const [face,x,d,deep,label,accent]=plans[b.id],service=b.id==='T3',mail=b.id==='T4',common=service||mail;
 const g=makeFloor(k,b,face,{reach:34,close:23});
 const {s,i,n,h,w,d:D}=g;
 const half=w/2-.126,span=common?5.736:5.022,p=span*.5;
 // Public room behind an inset coloured porch. The residential core is closed.
 s.box(0,1.905,-(D+d)*.5,w-.137,3.809,D-d-.014,0xcccac3,'shell',true);
 const rear=s.sub(0,0,-D+.091,PI);
 if(b.id==='T6'||b.id==='T5'){
  let r=b.id==='T6'?1:-1;
  for(let j=0;j<4;j++){
   let xx=-half+(j+.5)*half*.5;
   if(j%2===0)wall(rear,xx-half*.25,xx+half*.25,0,j===0?grass:ochre);
   else sketchWindow(rear,xx-half*.25,xx+half*.25,0,3.338,.705,2)
  }
 }else sketchWindow(rear,-half,half,0,3.08,.762,5);
 const x0=x-p,x1=x+p;
 if(service){
   wall(s,-half,x0,-.113);
   wall(s,x1,x1+2.181,-.113);
   glazing(s,x1+2.181,x1+5.662,-.111,{sill:.209,head:3.431,n:3,glass:0x628184});
   wall(s,x1+5.662,half,-.111);
   s.sign('生活服务中心',x1+1.074,1.942,.011,1.217,2.209,{sub:'ULife Service Center',style:'service',color:'#282825',density:162,weight:600});
   s.sign('校',x1+2.762,1.948,-.038,.472,.398,{color:'#c69e71'});
   s.sign('园',x1+2.762,1.239,-.038,.472,.398,{color:'#c69e71'});
   s.sign('服',x1+3.929,1.948,-.038,.472,.398,{color:'#c69e71'});
   s.sign('务',x1+3.929,1.239,-.038,.472,.398,{color:'#c69e71'})
 }else{
   const ends=[[-half,x0],[x1,half]];
   for(let [u,v] of ends){
    let inside=v-u-1.307;
    if(inside<.732){wall(s,u,v,-.099);continue}
    wall(s,u,u+.763,-.096);
    glazing(s,u+.763,v-.55,-.105,{sill:.679,head:3.281,n:Math.ceil(inside/1.627)});
    wall(s,v-.55,v,-.096)
   }
 }
 alcove(k,s,x,-.049,span,deep-.05,label+'门',{finish:accent,soffit:service?3.2615:undefined,door:service?1.961:2.113,sign:service?'':label,sub:mail?'MAIL ROOM':'FACULTY APARTMENT',h:2.494,head:3.522});
 const door=s.sub(x,0,-deep);
 if(service){
   // T3, April 2022 panorama 494. A deep ochre soffit conceals the indoor
   // ceiling grid at the portal, with thin stops against the two jambs.
   door.box(0,3.508,deep*.501,5.627,.493,deep+.056,0x90511f,'shell');
   door.box(0,3.656,deep+.026,5.747,.79,.025,ivory,'shell');
   door.box(0,3.26,deep-.027,5.465,.022,.106,0x874c21,'trim');
   door.box(0,3.242,.144,3.543,.074,.122,0x313b36,'trim');
   for(let q of [-1,1]){
    door.box(q*1.388,.434,.086,.718,.053,.058,0x43504c,'trim');
    door.box(q*2.728,1.68,.396,.034,3.14,.752,0xb46418,'shell');
    door.box(q*2.789,.124,deep+.019,.182,.247,.022,0x757774,'trim')
   }
   for(let r of [-1,1]){
    door.box(r*2.249,1.738,.056,.993,3.474,.108,0xb76018,'shell',true);
    door.box(r*1.748,1.674,.064,.066,3.351,.093,graphite,'trim')
   }
   door.sign('生活服务中心',-1.403,1.728,.095,.567,.146,{color:'#fcfbe8',density:236});
   door.sign('ULife',-1.387,1.529,.096,.549,.102,{color:'#fcfbe8',density:242});
   door.sign('咨询 · 报修',-1.41,1.356,.092,.631,.123,{color:'#e4e6de',density:180});
   door.sign('101',2.04,1.926,.119,.37,.168,{color:'#273731',bg:'#e7e1d5',density:158})
 }
 approach(door,0,deep-.08,service?2.362:3.32,1.621,service?0xa49785:0xbbb7af,{k,mat:'brick'});
 for(let dir of [-1,1]){
   const side=s.sub(half*dir,0,0,dir*PI/2);
   let a=dir<0?-d:0,b0=dir<0?0:d;
   if(b.id==='T6'&&dir>0){
     wall(side,a,3.813,0,ivory);entrance(k,side,4.978,0,2.33,'公寓东门',{sign:'教师公寓 6 栋'});
     glazing(side,6.143,b0,0,{sill:.48,head:3.458,n:1});
     approach(side,4.978,.039,3.087,2.487,0xbdb6aa,{k,mat:'brick'})
   }else glazing(side,a,b0,0,{sill:.74,head:3.253,n:Math.ceil(d/1.571)});
   sketchWindow(side,dir<0?-D:d,dir<0?-d:D,0,3.148,.731,3);
   post(s,dir*(half-.176),-.221,.502)
 }
 roomFloor(s,0,-(d+.006)/2,w-.167,d-.09,'tile',0xd7d0bf);
 wall(s,-half,half,-d+.056,linen,3.884,.201,0,'shell',false);
 lightgrid(i,0,-d/2,w-.349,d-.196,{m:5,n:common?3:2,style:common?1:0,h:3.384,live:2});
 if(service)life(k,g,door,d);
 else if(mail)mailroom(k,g,door,d);
 else privateHall(k,g,door,d,label);
 return g
}
function queue(s,x,z,num=3,d=1.28){
 for(let r=0;r<num;r++){
  let u=x+d*(r-(num-1)/2);
  s.pipe(u,.018,z,.133,.034,0x959895,'inside',10);
  s.pipe(u,.431,z,.036,.862,0x838986,'inside',10,1,true);
  s.pipe(u,.878,z,.046,.103,0x505555,'inside',10);
  if(r)s.box(u-d*.5,.865,z,d,.074,.019,0x305888,'inside')
 }
}
function life(k,g,door,d){
 const {s,i,n,h}=g;
 const w=i.sub(-1.462,0,-9.782);
 counter(w,0,0,8.143,1.074,1.046,oak,0xf2eef0);
 w.box(0,.564,.529,7.656,.572,.026,0xcdab77,'inside');
 for(let j=-1;j<=1;j++){
  let a=2.544*j,c=w.sub(a,0,0);
  c.box(0,1.083,-.222,.436,.063,.282,0x383d3e,'inside');
  c.box(0,1.252,-.222,.077,.339,.083,chrome,'inside');
  c.box(0,1.408,-.239,.652,.398,.061,0x384143,'inside');
  c.box(.614,1.174,.284,.512,.246,.051,0x22604f,'inside');
  c.sign(['综合咨询','失物招领','报修登记'][j+1],.614,1.181,.316,.495,.129,{color:'#fcf5e6',density:224});
  c.box(0,2.421,-2.893,2.284,.537,.136,0xf8f1df,'inside');
  c.sign('0'+(2+j),0,2.425,-2.812,.661,.353,{color:'#236443',density:146})
 }
 queue(i,-4.461,-7.966,2);
 queue(i,1.54,-7.966,2);
 queue(i,-1.441,-6.363,3);
 screen(i,6.717,2.349,-d+.254,3.285,'生活服务中心');
 bench(i,5.713,-3.697,3.274,0,'服务中心等候椅');
 bench(i,9.805,-7.016,2.938,PI*.5,'服务中心等候椅');
 bench(i,-9.757,-7.331,2.52,-PI*.5,'服务中心等候椅');
 const info=i.sub(-5.983,0,-3.346,.461);
 info.box(0,.703,0,1.252,1.41,.51,0xbbb6a5,'inside',true);
 info.box(0,1.625,0,1.348,.867,.173,0xe6e3d8,'inside',true);
 display(k,info,0,1.597,.116,'生活服务中心','综合咨询  ·  报修|失物招领  ·  水电代缴查询','查看服务项目',[
   {title:'便民服务',sub:'自助熨烫  ·  衣物干洗|衣物裁缝  ·  驾校咨询'},
   {title:'邮件收发',sub:'教师公寓 4 栋一楼|服务台和自助快递柜'}],1.216,.715);
 info.sign('自助查询',0,.813,.269,.659,.186,{color:'#245144'});
 const iron=i.sub(6.924,0,-9.146);
 counter(iron,0,0,4.384,.91,.831,0xb4afa6,0xe0ded9);
 iron.sign('自助熨烫',0,.579,.456,1.051,.265,{color:'#30434d'});
 iron.box(-1.036,.886,0,1.095,.109,.484,0x96b7bd,'inside',true);
 iron.box(.639,.876,0,.768,.095,.572,0xdeceb1,'inside',true);
 k.loose(iron.f,[-1.131,1.045,.045],'拿起熨斗',{size:[.277,.186,.146],mass:.694,bounce:.065},v=>{
  v.box(0,-.062,0,.246,.055,.136,0x88939a,'inside');
  v.box(.027,-.023,0,.193,.049,.132,0x337588,'inside');
  v.box(.034,.07,0,.161,.039,.049,0xd4d5cc,'inside');
  for(let x of [-.037,.102])v.box(x,.03,0,.029,.076,.051,0xd4d5cc,'inside')
 });
 const rail=i.sub(-9.216,0,-10.697);
 rail.box(0,1.743,0,3.456,.038,.038,chrome,'inside');
 for(let x of [-1.698,1.698]){
  rail.box(x,.91,0,.038,1.713,.038,chrome,'inside');
  rail.box(x,.047,0,.116,.062,.718,chrome,'inside')
 }
 const colors=[0xe1ded3,0x6f8a9d,0x434746,0xaa8080,0xc3b799,0x928977];
 for(let j=0;j<14;j++){
   let p=rail.sub(-1.339+j*.191,0,.043,.989),tint=colors[j%colors.length];
   for(let x of [-1,1])p.beam(0,1.692,0,x*.215,1.584,0,.018,.014,0xa56643,'inside');
   p.box(0,1.166,0,.414,.786,.062,tint,'inside');
   for(let x of [-1,1])p.box(x*.213,1.392,0,.174,.279,.068,tint,'inside')
 }
 rail.solid(0,.8,0,3.176,1.586,.713);
 for(let x of [-6.456,3.679])potted(i,x,-9.957,1.571);
 door.spawn('生活服务中心',.361,null,8.913,[-.127,1.8,.176],'教师公寓 3 栋西侧 · 沿盲道穿过黄门廊','入口');
 i.spawn('教师公寓 3 栋服务大厅',-2.276,.037,-3.816,[.125,1.392,-9.915],'服务查询、失物招领和自助熨烫','建筑')
}
function parcelShelf(i,x,z,w,n=7){
 const rand=seeded((x*z*1667)|0),c=0x777b7b;
 for(let j=0;j<=n;j++)i.box(x+w*(j/n-.5),1.072,z,.048,2.144,.497,c,'inside');
 for(let j=0;j<=4;j++){
   const v=.198+.466*j;
   i.box(x,v,z,w,.033,.521,c,'inside');
   if(j===4)continue;
   for(let m=0;m<n;m++){
    const u=x+w*((m+.5)/n-.5);
    if(rand()<.094)continue;
    let ww=Math.min(w/n-.081,.256+.463*rand()),hh=.162+.239*rand();
    i.box(u,v+hh*.5+.018,z,ww,hh,.441,rand()>.12?0xb48c5c:0xd8d0c6,'inside');
    i.box(u,v+hh*.5+.018,z+.225,.051,hh,.009,0x916a41,'inside');
    i.box(u-.084,v+hh*.612+.02,z+.23,.086,.095,.012,0xe6e4d6,'inside')
   }
 }
 i.solid(x,1.058,z,w,2.116,.541)
}
function parcels(k,s){
 const mat=0xd7d9d4,cyan=0x277466;
 const q=s.sub(0,0,0);
 q.box(0,1.146,-.527,5.981,2.293,.151,cyan,'inside',true);
 q.box(0,2.162,-.242,6.013,.263,.596,postGreen,'inside');
 q.sign('自助快递柜',0,2.168,.072,2.412,.2,{color:'#fffbea'});
 for(let n=0;n<=10;n++)q.box(-2.954+n*.59,1.037,-.226,.024,2.029,.508,slate,'inside');
 for(let r=0;r<=5;r++)q.box(0,.112+.382*r,-.226,5.945,.026,.514,slate,'inside',true);
 const centre=(n,r)=>[-2.659+n*.59,.303+.382*r];
 for(let n=0;n<10;n++)for(let r=0;r<5;r++){
  const [x,y]=centre(n,r);
  if(n===5&&r===2)continue;
  q.box(x,y,.046,.573,.365,.036,n===3||n===4?cyan:mat,'inside',true);
  q.box(x+.217,y+.027,.067,.057,.076,.012,0x405457,'inside')
 }
 const [u,y]=centre(5,2),x=u-.282;
 const p=q.f.sub(x,y,.072),o=new k.T.Group();
 o.position.set(p.x,p.y,p.z);o.rotation.y=p.a;o.name='自助快递柜 · 取件格';s.l.g.add(o);
 const hinge=k.layer(o.name,p,42,0,o);
 const leaf=k.scope(hinge,I);
 leaf.box(.281,0,0,.563,.363,.034,0xe4e3d9,'inside');
 leaf.box(.488,0,.029,.056,.077,.019,slate,'inside');
 leaf.sign('A',.097,.062,.021,.103,.096,{color:'#1e5141'});
 const part={pivot:o,size:[.559,.356,.042],offset:[.28,0,0],active:true};
 (k.out.kinematics??=[]).push(part);
 const pack=serve(k,q,u,y-.169,-.148,'parcel','','拿起包裹','');
 const openLabel='点击屏幕取件',closedLabel='关闭取件格';
 let want=0,angle=0;
 k.animate.push((dt)=>{
  if(Math.abs(want-angle)<.00001)return;
  angle=angle+Math.sign(want-angle)*Math.min(2.54*dt,Math.abs(want-angle));
  part.pivot.rotation.y=p.a-angle;part.active=true
 });
 const display=q.sub(-.568,1.344,.093);
 display.box(0,0,0,.967,.748,.032,0x173831,'inside');
 display.sign('自助取件',0,0,.019,.864,.681,{sub:'服务区  ·  A',bg:'#276655',color:'#e7f7dc'});
 display.action(0,0,.096,()=>want?closedLabel:openLabel,()=>{
   if(want){want=0;return '取件格已关好。'}
   want=1.811;
   pack.enabled=true;pack.mesh.visible=true;pack.mesh.position.fromArray(pack.pos);pack.reset?.();
   return 'A 格已打开，包裹在屏幕右侧。'
 },2.339,()=>{
  if(!want||!pack.enabled||!pack.body)return true;
  const {x,y,z}=pack.body.translation();
  return Math.hypot(x-pack.pos[0],y-pack.pos[1],z-pack.pos[2])>.37
 });
}
function mailroom(k,g,door,d){
 const {s,i,n,h}=g;
 const lockers=i.sub(-3.138,0,-6.434);
 parcels(k,lockers);
 for(let x of [-6.7,-.136])potted(i,x,-6.421,1.152);
 parcelShelf(i,5.591,-d+.471,10.697,14);
 parcelShelf(i,-5.449,-d+.473,10.783,14);
 const desk=i.sub(4.717,0,-7.747);
 counter(desk,0,0,6.156,1.157,.965,0x42725f,0xebe5d8);
 register(desk,.142,0,.966);
 desk.sign('教师公寓收发室',0,.584,.576,2.871,.443,{sub:'MAIL ROOM',color:'#fffce8'});
 serve(k,desk,1.684,.97,.217,'parcel','领取信件包裹','拿起信件包裹','已放在台面上。',{button:[1.633,1.088,.468],name:'信件包裹'});
 display(k,i,8.798,1.634,-7.911,'邮件收发','教师公寓  ·  专家公寓|润杨体育馆','查看收发范围',[{title:'快件服务',sub:'邮件收发  ·  报刊派送|快递代寄'}]);
 i.box(8.798,.652,-7.917,.067,1.304,.086,chrome,'inside');
 const wait=i.sub(-9.684,0,-4.492,-PI*.5);
 bench(wait,0,0,2.768);
 for(let x of [8.846,-9.377])potted(i,x,-1.182,1.386);
 door.spawn('教师公寓 4 栋',.082,null,5.657,[.16,2.221,-.539],'南侧门廊 · 收发室和快递柜','入口');
 i.spawn('教师公寓收发室',-.814,.042,-3.684,[-2.519,1.211,-6.552],'教师公寓 4 栋 · 自助快递柜和收发台','建筑')
}
function vending(k,i){
 i.box(0,.967,0,1.525,1.935,.802,0x194b54,'inside',true);
 i.box(-.171,1.16,.417,1.02,1.21,.024,0x2c353d,'inside');
 for(let j=0;j<5;j++){
  const y=.58+j*.231;
  for(let m=0;m<7;m++){
   const x=-.59+.139*m;
   i.pipe(x,y+.089,.471,.046,.143,[0x997334,0x408e96,0x9b4334,0xcfc7b0,0x389061,0xb5633a,0x537cb7][(j+m*2)%7],'inside',10);
   i.pipe(x,y+.168,.471,.024,.031,0xdadad6,'inside',10)
  }
  i.box(-.166,y,.474,1.051,.024,.123,0xbcc7c6,'inside')
 }
 i.skin(-.176,1.146,.531,1.061,1.177,0x9cced6,'window');
 i.sign('自助售货',0,1.849,.405,1.058,.134,{color:'#e7ece0'});
 i.box(.541,1.173,.443,.327,.576,.073,0x223435,'inside');
 i.sign('果汁',.538,1.174,.486,.276,.329,{sub:'取用',bg:'#368b7d',color:'#f7e4ac',density:228});
 i.box(-.166,.363,.424,.889,.225,.072,0x142e2e,'inside');
 i.box(-.166,.239,.526,.912,.046,.324,alum,'inside',true);
 serve(k,i,-.132,.262,.584,'juice','选择饮料','拿起饮料','饮料已送到取货口。',{button:[.539,1.231,.509],name:'饮料'})
}
function privateHall(k,g,door,d,label){
 const {s,i,b,n}=g;
 for(let x of [-3.069,3.069]){
   const z=-d+1.72;
   const entry=i.sub(x,0,-d+.193);
   entry.box(0,1.257,0,1.92,2.517,.139,0x827667,'inside');
   for(let r of [-1,1])entry.box(r*.406,1.193,.096,.796,2.366,.064,0xa19c90,'inside');
   entry.box(0,2.402,.139,.604,.151,.026,0x2c3433,'inside');
   entry.sign('1 F',0,2.399,.155,.329,.096,{color:'#f9da8e',density:214});
   entry.box(1.126,1.206,0,.126,.386,.091,0x5d6562,'inside');
   entry.sign('住户门禁',0,1.522,.131,1.024,.236,{color:'#ede7ce',bg:'#4c5d54',density:129})
 }
 i.sign(label,0,1.884,-d+.164,3.579,.637,{sub:'FACULTY APARTMENT',color:'#37624b'});
 for(let x of [-9.301,8.913])bench(i,x,-4.088,2.329,x<0?-PI*.5:PI*.5,'门厅长椅');
 for(let x of [-6.334,6.804])potted(i,x,-d+.893,1.549);
 if(b.id==='T6')vending(k,i.sub(5.306,0,-d+1.203));
 if(b.id==='T1')door.spawn('教师公寓 1 栋',.063,null,8.486,[.031,3.451,-.258],'西侧门廊 · 新民路','入口');
 if(b.id==='T5')door.spawn('教师公寓 5 栋',.051,null,5.12,[.069,2.159,-.319],'南侧门廊 · 专家公寓内街','入口');
 if(b.id==='T6')i.spawn('教师公寓 6 栋',1.346,.029,-3.828,[5.314,1.171,-d+1.133],'一楼公共门厅 · 自动售货机','建筑');
}
export function publicRooms(k){
 for(const key of Object.keys(plans))lounge(k,sites[key])
}
