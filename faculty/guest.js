import {espresso,barrel,glassRack,mossWall,buffet,ceilingAC} from './cuisine.js';
import {q,sites,PI,TAU,seeded} from './frame.js';
import {makeFloor,roomFloor,glazing,entrance,approach,post,wall,sketchWindow,lightgrid,screen,ac,potted,fern,bench,shut,ivory,graphite,chrome,chalk,ochre,grass,dark} from './architecture.js';
import {meal,chair,roundMeal,counter,cupboard,foodBar,drinkCase,register,serve,station,display,teacup} from './food.js';

const amber=0xc29b66,cream=0xf0e7d8,slate=0x5b5d59,sky=0x9ccbcf,sepia=0x835936,oak=0x98603d,bone=0xe8dfc9;
const colors=[0xccbfac,0xd1c8b9,0xbab09d,0xd7cbb9,0xc6b9ad];

function softCurtains(s,x,z,w,h=3.412){
 const d=s.sub(x,0,z);
 for(let j=-3;j<=3;j++){
   const a=.087*j;
   d.beam(-.261*w+a*.97,.065,.062+Math.cos(j)*.053,-.298*w+a*.79,1.072,.074,.087,.081,0xbbb2a8,'inside');
   d.beam(-.298*w+a*.79,1.042,.072,-.256*w+a*.92,h,.126+Math.cos(j)*.055,.106,.082,j%2===0?0xc6bfb6:0xcfc8c2,'inside');
 }
 d.box(-.298*w,1.065,.088,.531,.071,.129,0x9a896b,'inside')
}

function tea(k,g){
 const {s,i,h,n}=g,half=5.295,z=-20.62;
 const a=2.354,frame=0x525c5d;
 glazing(s,-half,a-1.132,0,{sill:.156,head:3.496,n:5,frame});
 glazing(s,a+1.132,half,0,{sill:.156,head:3.496,n:1,frame});
 entrance(k,s,a,0,2.264,'茶餐厅玻璃门',{sign:'茶餐厅',sub:'TEA RESTAURANT',white:true});
 s.box(a,3.443,.041,3.849,.083,1.822,0xd4ccc0,'shell');
 approach(s,a,.072,3.217,3.007,0xc5bfae,{k,mat:'brick'});
 roomFloor(s,0,z*.5,half*2,-z,'parquet',0xede3d3);
 const win=s.sub(half,0,0,PI*.5),divider=s.sub(-half,0,0,-PI*.5);
 for(let j=0;j<5;j++){
   const u=-z*j/5,dd=-z/5;
   glazing(win,u+.227,u+dd-.179,0,{sill:.392,head:3.524,n:3,frame});
   wall(win,u-.196,u+.235,0,cream);
   softCurtains(win.in(g.j).sub(u+dd/2,0,-.191,PI),0,0,dd)
 }
 wall(divider,z,0,0,0xd5c8ad);
 wall(s,-half,half,z,0xc0a678);
 i.box(-half+.147,.684,z/2,.092,1.369,-z-.211,0xe0dace,'inside');
 i.box(-half+.147,1.837,-10.954,.089,3.656,7.869,sky,'inside');
 i.box(-half+.184,1.496,-10.955,.036,.067,7.868,slate,'inside');
 i.box(-half+.181,.052,z/2,.038,.104,-z+.025,0x2c2927,'inside');
 for(let r of [-1,1]){
   for(let j of [-4.776,-11.89,-17.231]){
     i.box(r*(half-.217),1.718,j,.311,3.445,.245,0xe3d5be,'inside',true);
     i.box(r*(half-.19),.591,j,.398,1.181,.286,0xf1eadf,'inside')
   }
 }
 lightgrid(i,0,-10.292,5.16,20.104,{m:2,n:6,h:3.499,style:3,live:2});
 for(let a of [-1,1]){
   lightgrid(i,3.841*a,-10.292,2.532,20.186,{m:1,n:5,h:3.416,live:3});
   i.box(2.702*a,3.412,-10.292,.093,.018,20.115,0xffbf84,'glow');
   i.box(2.571*a,3.347,-10.292,.088,.178,20.135,0xe1d5c3,'inside')
 }
 // Two rows of four-place tables flank the four banquet tables.
 for(let z of [-3.583,-7.783,-11.982,-16.182])roundMeal(i,0,z);
 for(let j=0;j<10;j++)for(let a of [-1,1])meal(i,a*3.959,-1.172-j*1.925,'tea',{w:1.329,d:.69});
 counter(i,.079,-19.793,6.219,.974,.869,0xb68857,0xeee7dc);
 for(let t=-3;t<=3;t++)buffet(i,.766*t,-19.822);
 for(let v of [-3.799,-10.514,-16.748]){
  ceilingAC(h,1.267,v,3.509);
  ceilingAC(h,-1.267,v-1.211,3.509);
  for(let u of [-1,1])i.box(u*1.124,3.506,v+.479,2.676,.003,.009,0xb7aca0,'inside')
 }
 for(let t of [-2.566,2.566]){
  i.box(t,3.332,-10.347,.169,.041,20.26,0xf1e3ce,'inside');
  i.box(t*.951,3.382,-10.347,.076,.013,20.243,0xffcb84,'glow')
 }
  i.box(0,1.726,-20.433,10.071,.083,.087,0xe6c898,'inside');
 for(let a of [-1,1])ac(i,a*4.554,-19.955);
 const lcd=i.sub(-5.002,0,-13.347,PI*.5);
 screen(lcd,0,2.388,0,1.644,'南方科技大学');
 const microwave=h.sub(-4.811,0,-.569,0);
 counter(microwave,.102,0,1.063,.559,.682,0xd3b895,0xdfd9c8);
 microwave.box(0,.834,0,.753,.296,.476,0xd2d0c6,'inside');
 microwave.box(-.092,.835,.243,.512,.22,.039,0x3c4141,'inside');
 for(let y of [.789,.895])microwave.box(.264,y,.247,.07,.054,.053,0x99988f,'inside');
 station(k,i,3.193,-19.478,'tea');
 potted(n,a+1.851,.619,1.28);
 i.spawn('专家公寓茶餐厅',2.119,.041,-3.006,[-.164,1.178,-9.22],'专家公寓 1 栋 · 圆桌、转盘和窗边茶座','餐饮');
 return g
}
function west(k,g){
 const {s,i,n,h}=g,half=6.758,z=-19.214;
 const a=-1.7;
 glazing(s,-half,a-1.14,0,{sill:.094,head:3.492,n:3});
 glazing(s,a+1.14,half,0,{sill:.094,head:3.492,n:5});
 entrance(k,s,a,0,2.28,'西餐厅玻璃门',{sign:'西餐厅',sub:'WESTERN RESTAURANT'});
 approach(s,a,.088,3.297,3.126,0xc0bdb3,{k,mat:'brick'});
 roomFloor(s,0,z*.5,half*2,-z,'tile',0xb9b9b4);
 const win=s.sub(-half,0,0,-PI*.5),divider=s.sub(half,0,0,PI*.5);
 glazing(win,z,0,0,{sill:.24,head:3.52,n:10,frame:0x414b4a});
 wall(divider,0,-z,0,0xc9b49b);
 wall(s,-half,half,z,0x5a503f);
 for(let x of [-5.876,5.93]){
  post(s,x,-11.811,.516);
  potted(i,x,-11.131,1.561,0xc5bdaf)
 }
 lightgrid(i,-1.166,-5.273,10.68,10.205,{m:3,n:3,style:1,h:3.468,live:2});
 lightgrid(i,0,-14.741,13.231,8.249,{m:3,n:2,style:2,h:3.642,live:2});
 i.box(6.156,1.674,-12.937,1.121,3.344,.144,0x9a8b79,'stucco',true);
 i.box(6.152,1.719,-18.816,.671,3.438,.296,0x70553f,'lacquer');
 i.box(5.914,1.736,-12.435,.757,3.472,.974,0xe1dcd3,'stucco',true);
 potted(i,4.872,-12.467,1.333,0xcca865);
 for(let j=0;j<21;j++)i.shape('petals',4.865+.221*Math.sin(j*3.347),1.343+.159*Math.cos(j*2.344),-12.478+.21*Math.cos(j*5.353),.139,.084,.122,j%4?0x9a428c:0xe490c5,'bloom',j*.721,j*.633);
 i.box(6.487,3.453,-15.678,.495,.201,6.362,0x382f2a,'inside');
 // The bar is modelled from the stone counter, wall rack and inverted glass
 // rails in the public dining feature. A central aisle remains clear to it.
 const bar=i.sub(1.214,0,-13.581);
 counter(bar,0,0,6.496,.932,1.071,0xefede7,0xe5e3df,true,'counter');
 for(let side of [-1,1]){
  counter(bar,2.752*side,-1.573,.982,2.208,1.071,0xf0eee9,0xe8e6df,true,'counter');
  bar.box(2.748*side,.061,-1.576,.943,.122,2.187,0x262323,'inside')
 }
 bar.box(0,.061,.031,6.422,.122,.839,0x241f1f,'inside');
 bar.box(0,.129,.443,6.447,.011,.019,0xaa9373,'steel');
 cupboard(i.sub(6.513,0,-16.083,-PI*.5),0,0,5.721,3.389,9,0x79513a);
 bar.box(0,3.439,-.789,6.231,.18,2.346,0x6d4f39,'inside');
 bar.box(0,3.573,-.789,6.116,.121,2.157,0x39352e,'inside');
 glassRack(bar,0,2.427,-.789,5.972,2.183);
 bar.light(-.626,2.106,-.338,9.513,4.953,0xffe6b0);
 bar.light(1.691,2.137,-3.716,6.063,3.659,0xffdfae);
 register(bar,1.897,-.055,1.07);
 barrel(bar,-2.318,.019);
 for(let t=0;t<4;t++)bar.shape('teacup',-1.72+t*.139,1.073,-.038,.103,.099,.103,0xf5eedb,'fitting');
 espresso(bar,.383,-.167);
 serve(k,bar,.527,1.073,.211,'coffee','萃取咖啡','拿起咖啡','咖啡已做好，杯子就在机器前面。',{name:'咖啡',button:[.435,1.394,.112]});
 mossWall(h,-4.843,-18.934);
 const rand=seeded(31453);
 const back=bar.sub(-2.139,0,-5.372);
 for(let j=0;j<15;j++)for(let k=0;k<18;k++){
   let x=(k-2.5)*.453+(j%2-.5)*.218;
   back.box(x,.149+j*.229,.053,.448,.225,.119+rand()*.036,colors[Math.floor(rand()*colors.length)],'counter')
 }
 back.box(-1.536,1.734,.051,.726,3.469,.238,0xc18349,'lacquer');
 back.box(1.717,3.264,.263,6.174,.134,.494,0x322820,'inside');
 for(let t of [-.803,.881,2.568,4.043]){
   back.pipe(t,3.137,.383,.067,.138,0x302c28,'inside',10);
   back.pipe(t,3.063,.383,.048,.013,0xffedcc,'glow',10)
 }
 potted(back,.189,.866,1.736,0x665345);
  const stone=i.sub(6.598,0,-6.408,-PI*.5);
 for(let h=0;h<14;h++){
  for(let j=0;j<20;j++){
    let offset=(h%2)*.28,u=-5.665+j*.571+offset;
    stone.box(u,.149+h*.237,.009,.563,.231,.141+rand()*.047,colors[Math.floor(rand()*colors.length)],'counter')
  }
 }
 stone.box(0,1.361,.154,11.689,.046,.224,0xf1dfcd,'inside');
 stone.box(0,3.461,.05,11.829,.193,.405,0x242323,'inside');
 for(let t of [-4.76,-2.933,-1.113,.713,2.523,4.353]){
   stone.box(t,3.329,.254,.029,.047,.382,0x232424,'inside');
   stone.box(t,3.233,.421,.024,.167,.024,0x232424,'inside');
   stone.rod([t,3.158,.429],[t,3.017,.334],.056,0x323333,'inside');
   stone.rod([t,3.017,.334],[t,3.009,.329],.048,0xffe4ba,'glow')
 }
 // Keep each table's small parts on one visibility cell. The room still
 // uses the existing interior cutoff, and the material batches stay shared.
 const desk=(x,z,w,d,n=2)=>{
   const {f,reach,min,vertical,ceiling}=g.a;
   const cell=k.layer('西餐厅 · 餐桌',f,reach,min,k.group,vertical,ceiling);
   meal(i.in(cell),x,z,'west',{w,d,n})
 };
 for(let z of [-2.043,-5.421,-8.799])desk(2.554,z,3.674,.921,4);
 for(let x of [-4.879,-2.281])for(let z of [-3.801,-6.889,-9.977])desk(x,z,1.548,.833);
 for(let z of [-13.187,-15.291,-17.395])desk(-4.517,z,.988,.665,1);
 for(let x of [-5.907,5.416])potted(i,x,-.999,1.586);
 const flower=i.sub(-6.066,0,-1.01);
 for(let a=0;a<16;a++){
  let r=rand()*.312,t=rand()*TAU;
  flower.shape('berry',r*Math.cos(t),1.521+rand()*.267,r*Math.sin(t),.149,.162,.137,a%3===0?0xce5ab2:0xd484db,'bloom')
 }
 display(k,n,4.753,1.629,.142,'西餐厅','牛排  ·  芝士焗饭|意大利面  ·  波隆饭','翻看西餐餐牌',[{title:'吧台',sub:'咖啡|茶饮'}],1.183,.974);
 n.box(4.753,.589,.132,.075,1.174,.079,0x433938,'inside');
 n.box(4.753,.043,.132,.676,.078,.367,0x433938,'inside');
 i.spawn('专家公寓西餐厅',-.164,.036,-7.815,[1.712,1.216,-14.861],'专家公寓 2 栋 · 长桌、大理石吧台和吊杯架','餐饮');
 return g
}
function lodging(k,g,left,right,z){
 const s=g.s,i=g.i,n=g.n,a=(left+right)/2,half=(right-left)*.5,w=right-left;
 const l=s.sub(a,0,-1.519),b=i.sub(a,0,-1.519),D=9.984;
 for(let t of [-1,1]){
  l.box(t*(half-.139),1.926,.743,.282,3.843,1.578,t>0?ivory:ochre,'shell',true);
  l.box(t*(half-.145),1.904,-D/2,.291,3.808,D,0xddd4c0,'shell',true);
  l.box(t*(half-.148),1.746,-D-4.593,.293,3.439,9.153,ivory,'shell',true)
 }
 glazing(l,-half+.248,-1.108,0,{sill:.342,head:3.415});
 glazing(l,1.108,half-.248,0,{sill:.342,head:3.415});
 entrance(k,l,0,0,2.216,g.b.tag+'门厅',{sign:g.b.tag,sub:'GUEST HOUSE 0'+g.b.no});
 roomFloor(l,0,-D/2,w-.312,D,'tile',0xf5e6cf);
 lightgrid(b,0,-D/2,w-.344,D-.047,{m:2,n:2,style:0,live:1,h:3.467});
 l.box(0,1.883,-D-.095,w,3.764,.19,0xd8c9b3,'shell',true);
 l.box(0,1.915,(z+1.519-D)/2,w-.196,3.831,-z-D-1.497,0xaaa9a2,'shell',true);
 for(let j=-5;j<=5;j++)b.box(j*.464,1.398,-D+.06,.391,2.744,.061,j%2?0x8c6844:0x805d40,'inside');
 b.sign(g.b.tag,0,2.011,-D+.106,3.817,.626,{sub:'GUEST HOUSE',color:'#f4e2ac',density:112});
 counter(b,0,-D+1.766,4.493,.878,1.028,0x846546,0xe2d7c2);
 register(b,-1.043,-D+1.771,1.029);
 b.sign('前台',.603,.608,-D+2.197,1.121,.387,{sub:'RECEPTION',color:'#f5e2bb'});
 display(k,b,1.369,1.342,-D+1.832,'专家公寓','前台咨询|用餐指引','查看用餐位置',[{title:'餐厅分布',sub:'1 栋  ·  茶餐厅|2 栋  ·  西餐厅'}],1.213,.659);
 for(let t of [-1,1]){
   potted(n,a+t*(half-.807),-.684,1.365);
   potted(b,t*(half-.814),-D+.727,1.463);
   bench(b,t*(half-.846),-4.977,2.77,t*PI/2,'前厅长椅');
   const j=b.sub(t*(half-.338),0,-4.975,-t*PI*.5);
   j.box(0,1.812,0,2.163,1.339,.071,0x836142,'inside');
   j.sign(g.b.tag,0,1.812,.044,2.062,1.213,{style:'screen',sub:'SUSTech',density:100})
 }
 l.spawn('专家楼 '+g.b.no,.038,null,5.12,[.133,2.465,-.383],g.b.tag+' · 北门前厅，邻近'+(g.b.no===1?'茶餐厅':'西餐厅'),'入口',{aliases:[g.b.tag,'专家公寓 '+g.b.no+' 栋']});
 if(g.b.no===1)b.spawn('专家公寓前台',.124,.017,-3.489,[-.526,1.345,-8.756],'专家公寓 1 栋北侧 · 前台与候客长椅','建筑');
}
export function guests(k){
 for(let [key,w,d,dir] of [['G1',10.59,20.62,1],['G2',13.516,19.214,-1]]){
   const g=makeFloor(k,sites[key],2,{reach:37,close:27});
   const half=g.w*.5,offset=dir*(half-w*.5-.381),Z=-g.d+.133;
   let entry=g.s.sub(offset,0,-.789);
   const room={...g,s:entry,n:entry.in(g.p),i:entry.in(g.a),h:entry.in(g.j)};
   if(dir===1)tea(k,room);else west(k,room);
   const x0=dir===1?-half+.334:offset+w*.5+.116,x1=dir===1?offset-w*.5-.112:half-.342;
   lodging(k,g,x0,x1,Z);
   const side=g.s.sub(dir*(half-.377),0,0,dir*PI*.5),other=g.s.sub(-dir*(half-.352),0,0,-dir*PI*.5);
   const interval=(v,u)=>v<u?[v,u]:[u,v];
   wall(side,...interval(.816*dir,0));
   sketchWindow(side,...interval((.744+d)*dir,-Z*dir),0,3.141,.772,1);
   sketchWindow(other,...interval((12.048)*-dir,Z*dir),0,3.138,.813,3);
   wall(other,...interval(0,-1.633*dir));
   const rear=g.s.sub(0,0,Z,PI);
   sketchWindow(rear,-half+.339,half-.348,0,3.217,.892,6);
   g.s.box(offset,1.819,(Z-.813-d)/2,w,3.738,-Z-d-.757,0xcdcbc4,'shell',true);
   for(let x of [-half+.467,half-.461]){
     post(g.s,x,-.364,.672);
     post(g.s,x,Z+.109,.581)
   }
 }
}
