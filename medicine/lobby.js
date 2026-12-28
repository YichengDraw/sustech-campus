import {PI,TAU} from '../science/kit.js';
import {CN} from '../science/materials.js';
import {A,B,D,W,bodies,points,oriented,FL,court,platform,skyCourt,H,post,teal,ash} from './frame.js';
import {path,circ,surface,fillet,slab,rect} from './geometry.js';
import {column,slats,group,wall,plane,glassBay,grille,pearl,white} from '../academic/fabric.js';
import {edgeBench,localLight} from '../academic/landscape.js';
import {counter,table,pot,study,loungeSeat,lampRail,ringCeiling} from './furniture.js';
import {pad,bottle,machine,indoorBromeliads} from '../engineering/furnishings.js';
import {clock} from '../academic/av.js';
import {lobbyXY,ringR} from './podium.js';

export function finder(k,art){
 const titles=['自习区','入口大厅','环廊','花园平台'];
 const list=[
   [['自习区',0,24],['电梯厅',0,20],['东楼入口',43.5,49],['西楼入口',-24,22]],
   [['报告厅',0,32],['图书馆',33,42],['教学楼',47,-22],['圆庭',0,1],['西北楼',-45,-54]],
   [['环廊',-13,1],['电梯厅',0,20],['教学楼',47,-22],['西南楼',-34,35],['西北楼',-45,-54]],
   [['屋顶花园',-18,8],['教学楼',47,-22],['行政楼',33,42],['西南楼',-34,35],['西北楼',-45,-54]]
 ];
 let i=1,c;
 const draw=()=>{
  const printed=(t,x,y,size,col='#eaeae4',max=360,align='left',w=545)=>{
   c.font=w+' '+size+'px '+CN;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(t,x,y,max)
  };
  const ring=(p,fill)=>{
   c.fillStyle=fill;c.beginPath();for(let [x,y]of p)c.lineTo(343+x*2.95,409+y*2.95);c.closePath();c.fill()
  };
  c.fillStyle='#153843';c.fillRect(0,0,672,1024);
  printed('SUSTech',31,43,32,'#f6f5ef',180,'left',750);
  printed('医学院',184,43,26);printed('楼层导览',642,43,24,'#acc8c8',210,'right');
  c.fillStyle='#e6ece9';c.fillRect(19,87,634,574);
  ring(path(lobbyXY,1.621,4).at(0),i===3?'#94b28f':'#d3c9ac');
  ring(circ(ringR,28),'#385f58');
  for(let body of bodies){
    const p=points(body.t,body.path.at(0));
    ring(p,i===0&&body.lo===1?'#c2ccca':body.t===A?'#43797b':body.t===D?'#347086':'#597a87');
    if(body.hole)ring(points(body.t,body.hole),'#adc3a0')
  }
  c.fillStyle='#a87044';c.beginPath();c.moveTo(53,118);c.lineTo(65,148);c.lineTo(53,143);c.lineTo(42,148);c.fill();
  printed('N',53,167,20,'#5f6864',29,'center',680);
  for(let j=0;j<list[i].length;j++){
   const [t,x,y]=list[i][j],u=343+2.95*x,v=409+2.95*y;
   c.fillStyle='#ad6632';c.strokeStyle='#ffffff';c.lineWidth=3;c.beginPath();c.arc(u,v,18,0,TAU);c.fill();c.stroke();
   printed(String(j+1),u,v-.2,24,'#fff',27,'center',713);
   const X=62+305*(j%2),Y=802+57*Math.floor(j/2);
   printed(String(j+1),X,Y,27,'#e4b679',33);printed(t,X+38,Y,26)
  }
  printed(['B1','1F','2F','3F'][i],44,715,52,'#e8b77e',96,'left',740);
  printed(titles[i],151,715,44,'#ffffff',314,'left',675);
  printed('图为示意',638,734,22,'#9ebdbd',153,'right');
  c.fillStyle='#88aaa5';c.fillRect(41,959,590,1.8);
  printed('切换楼层    ›',627,989,23,'#e4eacf',202,'right');
  for(let j=0;j<4;j++){
    c.fillStyle=j===i?'#ecbc83':'#639391';c.fillRect(44+j*54,986,44,6)
  }
 };
 const texture=art.tex('楼层导览',672,1024,ctx=>{c=ctx;draw()},false);
 k.mat.finder=new k.T.MeshBasicMaterial({name:'楼层导览屏',map:texture,toneMapped:false});
 const next=()=>{i=(i+1)%4;draw();texture.needsUpdate=true;return titles[i]+' · '+list[i].map(t=>t[0]).join('、')};
 return (f,x,y)=>{
   f.box('inside',x,y+.038,0,.946,.081,.698,0x354648);
   f.box('plaster',x,y+1.031,0,.823,2.011,.19,0xd6d8d4,true);
   f.box('inside',x,y+1.263,.102,.773,1.212,.034,0x1e2627);
   f.side('finder',x-.357,x+.357,y+.723,y+1.813,.124,0xffffff);
   f.box('strip',x,y+.393,.092,.094,.027,.01,0xe49e5b);
   k.interact(f.at(x,y+1.126,.151),'切换医学院导览楼层',next,2.477)
 }
}
function roofLights(k){
 const y=skyCourt-.604;
 const points=[[-9.762,50.847,-9.745,40.065],[-5.783,51.335,-5.824,40.343],[-2.294,50.153,-2.294,40.135],[2.294,50.153,2.294,40.135],[5.783,51.335,5.824,40.343],[9.762,50.847,9.745,40.065]];
 for(let p of points)lampRail(k,...p,y,{w:.067,l:2.471});
 for(let p of [points[0],points.at(-1)])lampRail(k,...p,y-H,{w:.067,l:2.471});
 for(let sign of [-1,1]){
   for(let y0 of [y,y-H]){
   lampRail(k,sign*9.101,38.371,sign*15.316,19.777,y0,{bar:true});
   lampRail(k,sign*11.667,39.75,sign*19.699,17.778,y0,{bar:true});
   lampRail(k,sign*18.127,9.027,sign*16.459,-13.157,y0);
   lampRail(k,sign*14.339,-18.981,sign*3.974,-46.037,y0,{pitch:3.5});
   lampRail(k,sign*6.639,-18.34,sign*2.916,-33.719,y0)
  }

 }
 for(let z of [20.554,-24.57]){
   lampRail(k,-11.372,z,11.222,z,y-.043,{pitch:4.288,l:2.67})
 }
 for(let [x,z]of [[-7.872,39.23],[7.872,39.23],[8.09,-25.018],[-8.095,-25.23],[-6.459,-42.112],[6.539,-42.112]]){
   column(k,x,z,FL-.021,skyCourt-.451,.299,0xf1efeb)
 }
 for(let x of [-3.156,3.156])for(let z of [41.764,45.865]){
   k.box('trim',x,y-.133,z,.481,.079,.481,0x888f8d);
   for(let q=-3;q<=3;q++)k.box('inside',x+q*.059,y-.171,z,.021,.013,.401,0x414649)
 }
 for(let x of [-2.739,2.739])ringCeiling(k,x,y-.186,46.449,1.947);
}
function carpet(k){
 const y=FL-.012;
 for(let x of [-6.5,-.375,5.75]){
   k.floor('carpet',x-1.981,50.421,x+1.981,52.758,y+.006,0x6f777a,2.47);
   for(let j=0;j<19;j++)k.box('trim',x,y+.013,50.512+j*.118,3.961,.009,.018,0x899190)
 }
 for(let s of [-1,1]){
    const f=k.axis(s*9.561,47.22,s*13.89,27.572);
    f.box('marble',f.L*.5,y+.004,0,f.L,.016,.134,0xa2a09a);
    f.box('honey',f.L*.5,y+.005,.139,f.L,.023,.029,0xb19171)
 }
 for(let z of [49.266,49.542,43.582])k.box('marble',0,y+.007,z,18.961,.015,.135,0x909a9d);
}
function frontGroup(k,art,movables,device){
 const y=FL-.016;
 counter(k,0,y,41.027,6.87);
 const f=k.axis(-3.441,41.471,3.441,41.471);
 art.text(f,3.442,y+.567,.009,2.281,.273,'访 客 服 务',0xefe3ce,{n:339,m:61,depth:.026});
 for(let x of [-2.122,1.199])loungeSeat(k,x,y,40.081,PI,{frame:0x575c56,color:0x445961,label:'服务台座位'});
 indoorBromeliads(k,-4.226,y,40.846,.922,.717,false);
 indoorBromeliads(k,4.226,y,40.846,.922,.717,false);
 device(k.axis(5.246,43.537,7.217,42.938),1.04,y);
 for(let x of [-9.531,9.352])pot(k,x,y,51.332,.412);
 for(let s of [-1,1]){
  const x=s>0?9.834:-10.823;
  for(let j=0;j<3;j++)loungeSeat(k,x,y,42.87+j*1.025,s<0?PI*.5:-PI*.5,{soft:true,color:j===1?0x996347:0x547474,label:'等候区'});
  const theta=s<0?-.24:.296;
  for(let z of [43.328,44.36]){
    const u=x-s*.887;
    k.beam('honey',[u,y+.486,z],[u,y+.544,z],.31,0xe0bc88,1,16);
    k.beam('steel',[u,y+.046,z],[u,y+.489,z],.031,0x656969);
    k.beam('steel',[u,y,z],[u,y+.046,z],.189,0x7b8381);
    k.collision(u,y+.314,z,.475,.481,.468)
  }
  const f=k.axis(6.296*s,39.19,12.131*s,39.19);
  let v=2.879;
  for(let dx of [-1.215,1.215])f.box('trim',v+dx,y+4.202,0,.017,.919,.023,0x666d6a);
  const g=s>0?f:k.axis(-12.131,39.19,-6.296,39.19);
  art.plate(g,v,y+3.608,.067,3.23,.456,s<0?'←   西南楼    ·    报告厅':'报告厅    ·    图书馆   →',s<0?'WEST WING   /   AUDITORIUM':'AUDITORIUM   /   LIBRARY',true,354,64)
 }
 movables.book(k,-1.727,y+1.211,41.373,.142,'医学院导览','#2c666e','南方科技大学医学院');
 movables.tumbler(k,2.48,y+1.211,41.399,0xa7815c);
 localLight(k,0,y+3.731,43.267,11.711,21.661,0xffe9c9,true).baked=true;
 k.spawn('医学院 · 南门大厅',[.432,y+1.65,49.913],[.07,y+1.563,39.697],'沿右侧通道到图书馆，左侧通往西南楼。触屏可切换楼层示意，服务台和家具位置为推测。','门厅')
}
function hall(k,art,device,y){
 const lower=y<1;
 for(let s of [-1,1]){
   const x=s*8.78,z=19.86;
   const f=k.axis(s*5.831,18.71,s*10.24,18.693);
   if(lower)lampRail(k,s*16.9,-9.512,s*17.99,21.334,y+4.481);
   for(let j=0;j<3;j++){
      const a=-.41*s;
      loungeSeat(k,s*(5.032+j*.898),y,z+.231-j*.41,a,{label:'环廊座椅',soft:true,color:lower?0x995d43:0x486367})
   }
   pot(k,x,y,z-.739);
   if(lower)lampRail(k,s*8.932,30.3,s*8.662,23.525,y+4.511)
 }
 for(let z of [-8.137,-.658,7.162])for(let s of [-1,1]){
   k.beam('steel',[s*15.683,y,z],[s*15.683,y+.147,z],.375,0xb5b5b0,1,18)
 }
 if(lower){
   device(k.axis(2.168,20.614,3.524,20.605),.582,y);
   for(let [x,z,c]of [[-13.615,25.75,0x765b46],[-6.995,25.75,0x715843],[5.717,25.756,0x765b46],[11.777,25.72,0x705d45]]){
    study(k,x,y,z,3,{style:0,details:false,label:'下沉庭院自习位'})
   }
   for(let x of [-7.385,7.385])study(k,x,y,30.613,4,{style:1,label:'下沉庭院自习位'});
   for(let z of [24.81,29.173,32.55])lampRail(k,-14.759,z,14.756,z,y+4.54,{l:2.191});
   lampRail(k,-12.191,-14.59,12.136,-14.59,y+4.458);
   for(let i=-2;i<=2;i++){
     let x=i*4.068;
     lampRail(k,x,-11.019,x,11.113,y+4.515,{l:1.996,pitch:3.755})
   }
   for(let i of [-1,1])for(let j of [-1,1]){
      const x=i*8.43,z=j*4.317;
      for(let m=0;m<2;m++)study(k,x,y,z+m*2.453,4,{style:m,details:false,label:'下层阅读角'});
      pot(k,x-i*2.916,y,z+.96)
   }
   const f=k.axis(-5.179,34.321,4.174,34.321);
   for(let j=0;j<4;j++)pot(k,-13.821+j*9.023,y,33.46,.381);
   k.spawn('医学院 · 下层自习区',[.521,y+1.65,29.32],[4.4,y+1.283,9.805],'中央电梯旁的下沉层，上楼可到圆庭。桌椅配置为示意。','公共空间')
 }else{
   for(let s of [-1,1]){
     const f=k.axis(s*2.113,-20.317,s*2.113,-24.769);
     const dir=s<0?k.axis(-2.113,-24.769,-2.113,-20.317):f;
     art.plate(dir,1.593,y+1.723,.036,1.982,.379,'楼梯  ↑  花园平台','GARDEN   /   3F',true,242,67);
   }
   for(let x of [-5.969,5.969])study(k,x,y,-33.927,4,{style:2,details:false,label:'北厅阅读位'});
   for(let x of [-5.012,5.009]){
     for(let z of [-37.798,-38.719,-39.64])loungeSeat(k,x,y,z,x>0?-PI*.5:PI*.5,{soft:true,color:0x728c8a,label:'北厅休息位'});
     pot(k,x,y,-41.003)
   }
   const f=k.axis(.288,-30.052,-.247,-30.052);
   art.plate(f,.288,y+3.489,0,4.851,.57,'教学楼   ←     环廊     →   西北楼','TEACHING      /      ATRIUM      /      WEST',true,476,71);
   for(let x of [-1.981,1.989])f.box('rail',x+.288,y+4.198,0,.018,1.012,.018,0x767974);
   localLight(k,-3.261,y+4.225,-28.745,8.221,18.63,0xffe3c6).baked=true;
 }
}
export function publicLobby(k,art,movables){
 const device=finder(k,art);
 group(k,'医学院 · 门厅和环廊',[-25,-49,25,52],FL,skyCourt,47,()=>{
   roofLights(k);carpet(k);frontGroup(k,art,movables,device);hall(k,art,device,FL-.016);hall(k,art,device,platform-.016)
 },2.715);
 group(k,'医学院 · 下沉大厅',[-18,-17,18,34],court,FL,38,()=>hall(k,art,device,court-.014),2.719)
}
