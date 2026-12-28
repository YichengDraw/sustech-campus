import {flightPath,directDoors} from './riverRide.js'
import {addNoon} from './noon.js';
import {crossingCoach} from './coach.js';
import {FPS,shotAt,shots,sync} from './cues.js';
export const dolly={};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
function card(id,fov,keys,settings={}){
 dolly[id]={fov,keys,stop:5.6,travel:.13,...settings};
}
function shot(id,fov,e0,t0,e1,t1,settings={}){card(id,fov,[[0,e0,t0],[1,e1,t1]],settings)}
shot('valley',33,[-2034,562,465],[-166,315,57],[-1562,446,327],[-153,216,54],{hour:6.65,exposure:-.794,white:[1.061,1,.907],travel:.235,roll:[.325,-.255]});
shot('campus',36,[420,579,928],[-119,34,-248],[154,497,760],[-152,42,-160],{hour:6.97,exposure:-.115,white:[1.047,1,.946],roll:[.35,-.65]});
shot('terrace',42,[-336,281,739],[-200,48,-188],[-153,219,575],[-186,21,-129],{exposure:-.21,roll:[.16,-.27]});
shot('heron',26,[96.81,34.919,-343.95],[89.71,34.31,-351.5],[95.74,34.685,-345.115],[89.71,34.27,-351.25],{stop:2.8,focus:9.5,exposure:-.06});
shot('arrival',38.5,[-20.084,31.65,553.712],[-40.91,27.561,502.631],[-40.68,41.21,504.936],[-81.761,31.455,409.275],{travel:.219});
shot('gate',36,[-76.83,28.861,455.31],[-80.302,24.313,422.163],[-76.93,24.317,435.964],[-82.063,23.361,421.713],{travel:.37});
const front=(x,v,h)=>[-21.67192714423337-.620986*x-.783822*v,22.211+h,113.1528298125675+.783822*x-.620986*v];
shot('lecture',32,front(3.75,7.15,2.043),front(-.11,.619,2.189),front(3.36,6.74,1.922),front(-.361,.614,2.237),{stop:3.2,travel:.23});
function atNotes(u,z,h){
 const x=-22.66436356554605,y=22.827,p=107.11230354650799,r=.7960321808264501;
 return [x+u*Math.cos(r)+z*Math.sin(r),y+h,p-u*Math.sin(r)+z*Math.cos(r)]
}
shot('nib',32,atNotes(-.154,.294,.682),atNotes(-.014,.436,.347),atNotes(-.168,.281,.616),atNotes(-.031,.432,.349),{focus:[.391,.312],stop:5.6,travel:.22});
shot('lake',42,[-81.48,34.335,-274.78],[-74.112,34.335,-272.816],[-79.65,34.116,-275.44],[-73.44,34.804,-273.16],{exposure:-.093,focus:6,stop:2.8});
shot('departure',41,[-211,289,613],[-98,54,-86],[-171,447,923],[-158,98,-133],{hour:18.86,exposure:.255,travel:.37});
function spline(keys,u,i){
 let a=keys[i],b=keys[i+1],prev=keys[i-1]||a,next=keys[i+2]||b;
 const h=b[0]-a[0],t=(u-a[0])/h,t2=t*t,t3=t2*t;
 function vec(k){
  return a[k].map((v,j)=>{
   const slope0=h*(b[k][j]-prev[k][j])/(b[0]-prev[0]);
   const slope1=h*(next[k][j]-a[k][j])/(next[0]-a[0]);
   return (2*t3-3*t2+1)*v+(t3-2*t2+t)*slope0+(-2*t3+3*t2)*b[k][j]+(t3-t2)*slope1
  })
 }
 return {eye:vec(1),at:vec(2)}
}
export const catalog=shots.slice();
export const shotInfo=id=>typeof id==='string'?catalog.find(x=>x.id===id):catalog[id];
export function pose(id,s){
 if(id==='oner')return flightPath(96*s);
 const shot=shotInfo(id),z=dolly[shot.id];
 if(!z)throw Error('No camera '+id);
 const u=clamp(s),r=lerp(u,u*u*(3-2*u),z.travel);
 const k=z.keys,j=Math.min(k.length-2,Math.max(0,k.findIndex(a=>a[0]>=r)-1));
 const vary=(p,t=r)=>Array.isArray(p)?lerp(p[0],p.at(-1),t):p;
 let where=spline(k,r,j),focus=vary(z.focus,clamp(2.1*r-.49)),fov=vary(z.fov);
 if(z.motion){const q=z.motion(u);where={eye:q[0],at:q[1]};focus=q[3];fov=q[2]}
 return {...where,roll:vary(z.roll),focus,stop:z.stop,fov,hour:z.hour??shot.hour,weather:z.weather??shot.weather,day:z.day||265,
  wet:z.wet??0,wind:z.wind??2,bearing:z.bearing??163,exposure:z.exposure,white:z.white,travel:r}
}

shot('west',68,[-336.1212,30.521,94.976],[-347.2912,34.254,79.0153],[-338.7524,30.469,91.9014],[-347.6205,34.084,76.783]);
shot('stairs',57,[-292.0959,24.011,300.345],[-305.3555,27.187,287.4102],[-294.8983,23.933,296.4386],[-304.3893,26.217,287.7505]);
shot('workshop',56,[-302.7367,30.167,282.7654],[-307.2425,29.117,287.8426],[-303.7079,30.002,283.6034],[-306.8861,29.193,287.9029]);
shot('palm',58,[-328.0254,25.686,278.9989],[-312.8124,25.013,271.9214],[-325.4982,25.664,279.1729],[-311.9966,25.581,271.7152]);
shot('detect',65,[-301.0091,26.975,207.7728],[-306.9842,26.92,216.5978],[-301.1565,26.886,208.684],[-308.4315,27.417,217.2667]);

import {science,center} from './locations.js';
import {takes,poseAt,perform} from './story.js';
// Keep the camera end of the wood-gallery bench clear for this take.
function reserveWood(S){
 const w=S.D.walkers;
 const a=w?.readers.find(({place:q})=>q?.label==='林冠桥木廊长椅'&&Math.hypot(q.x-656.645,q.y-45.276,q.z+671.217)<.08);
 if(!a)return;
 const prev=a.active;
 a.active=2;w.choose(S.camera.position);
 return {reset(){a.active=prev;w.choose(S.camera.position)}}
}
for(let [id,key] of [['engineering','engRed'],['medical','medReveal'],['science','scArc'],['wood','gwTimber']]){
 let z=science[key];if(id==='wood')z={...z,hour:15.78};
 card(id,z.fov,z.keys||[[0,z.p0,z.t0],[1,z.p1,z.t1]],{hour:z.hour,weather:z.weather||0,travel:z.keys?0:.077,perform:id==='wood'?reserveWood:undefined});
}
for(let id of ['centre','spiral','reading','windows']){
 const z=center[id],k=z.keys.map(([p,a,f],j)=>{
   const u=j/(z.keys.length-1);
   if(id==='reading')return [[p[0]+.617,p[1]+.319,p[2]-.226],[a[0]+2.218,a[1]-.27,a[2]],f];
   return [p,a,id==='spiral'?f+3.3*(1-(1-u)**2):f];
 });
 card(id,k.map(q=>q[2]),k.map((q,j)=>[j/(k.length-1),q[0],q[1]]),{hour:z.hour,travel:.151});
}
for(let id of ['pages','coffee','canteen']){
 let key=id==='coffee'?'coffeeLow':id,t=takes[key],keys=t.frames.map(([p,v],i)=>[i/(t.frames.length-1),p,v]);
 card(id,42,keys,{stop:{pages:5.6,coffee:5.5,canteen:4.5}[id],hour:t.hour,perform,
  motion:u=>poseAt(key,Math.min(t.duration,shotInfo(id).N/FPS)*u)})
}

import {takes as stage, poseAt as stagePose,perform as stageRun} from './hallShots.js';
for(let [id,key] of [['hall','hallLower'],['dorm','lakeWest']]){
 const t=stage[key],k=t.frames.map(([p,v],i)=>[i/(t.frames.length-1),p,v]);
 card(id,42,k,{stop:t.stop,hour:t.hour,perform:stageRun,motion:u=>stagePose(key,t.duration*u)})
}

addNoon({card,shot,dolly});

// First movement. Stay low to the moving current before tilting up across
// the approach, then a backwards parallax rise above the courtyard.
shot('wake',38,[-142.07,19.144,493.523],[-119.32,19.027,483.412],[-130.57,19.63,489.78],[-107.963,19.298,479.37],{focus:9.45,stop:4.2,exposure:-.036});
shot('motto',31,[-72.016,25.58,426.361],[-82.131,23.992,421.349],[-76.174,25.211,429.124],[-82.311,24.106,421.42],{stop:3.8,travel:.23});
shot('crossing',47,[-183.593,24.281,322.197],[-172.83,28.369,302.831],[-176.158,25.773,317.226],[-179.847,29.239,293.146],{focus:[9.77,10.7],stop:5});
shot('tree',49,[-208.427,24.786,73.848],[-183.75,29.6,72.26],[-199.191,25.057,69.039],[-184.598,32.786,73.818],{travel:.08});
shot('wall',52,[-37.61,23.955,83.78],[-28.06,28.721,64.39],[-33.144,24.369,79.388],[-27.71,28.82,63.62],{stop:5.0});
const zh=(x,v,h)=>[-48.861+Math.cos(.67)*x+Math.sin(.67)*v,22.15+h,124.45+Math.sin(.67)*x-Math.cos(.67)*v];
card('forum',[25.55,30.8],[
  [0,zh(-39.14,-63.41,.142),zh(30.11,.06,14.522)],
  [.262,zh(-35.79,-63.28,.883),zh(29.76,.08,14.291)],
  [.64,zh(-27.67,-61.441,5.626),zh(28.86,.08,13.672)],
  [1,zh(-18.35,-56.77,10.73),zh(27.19,.08,13.05)]],
 {roll:[-.12,.257],travel:.18,stop:6.3,exposure:.34});
shot('gallery',53,zh(18.044,38.667,17.626),zh(31.507,27.025,9.931),zh(22.581,34.299,13.193),zh(33.1,26.337,9.691),{exposure:.239});
shot('arcade',56,[-249.891,23.461,176.2],[-265.417,29.93,161.34],[-248.01,24.217,166.085],[-270.714,31.41,159.764]);
shot('canopy',42,[-365.22,35.278,231.321],[-363.64,22.718,185.682],[-358.214,26.212,214.287],[-364.571,25.58,166.853]);
function cradle(S){
 const obj=S.D.landmarks.find(k=>k.name==='thirdLab').result.interact.find(o=>typeof o.label==='function'&&o.label().includes('牛顿摆'));
 if(!obj)throw Error('missing pendulum');
 const running=()=>obj.label().includes('停下');
 if(running())obj.action(S.player);
 obj.action(S.player);
 let elapsed=0;
 return {act(t,dt){if(t-dt>elapsed+.0001)S.D.pendulum.advance(t-dt-elapsed);elapsed=t},reset(){if(running())obj.action(S.player)}};
}
shot('cradle',28.5,[-389.71,43.921,-596.476],[-388.82,43.514,-599.131],[-388.312,43.492,-596.869],[-388.709,43.477,-599.118],{focus:[2.793,2.263],travel:.36,stop:5.0,perform:cradle});
shot('hui',49,[466.52,223.361,-837.158],[167.04,26.91,-565.256],[380.55,185.322,-905.172],[152.14,46.19,-515.367],{travel:.16,roll:[-1.28,.79]});

// Centerline of the actual opening, oriented by the 106 classroom survey.
const aisle=(x,z,h=1.56)=>[-16.540099-.620986*x-.783822*z,22.211+h,106.675328+.783822*x-.620986*z];
function classroom(S){
 const leaf=S.D.classes.find(c=>c.code==='106'&&c.school==='sj').doors[0],w=S.player.world;
 const restore=leaf.open;
 function toggle(on){if(leaf.open!==on)w.toggle(leaf)}
 toggle(false);w.advanceDoors(1);
 let elapsed=0;
 return {act(t,dt){
  const value=Math.max(0,t-sync.cross);
  if(value>0&&!leaf.open)toggle(true);
  if(value-elapsed>dt+.032)w.advanceDoors(value-elapsed-dt);
  elapsed=value;
 },reset(){toggle(restore);w.advanceDoors(1)}}
}
card('threshold',60,[
 [0,aisle(1.02,-2.546,1.58),aisle(.21,.282,1.595)],
 [.205,aisle(.54,-1.92,1.607),aisle(.153,.168,1.477)],
 [.416,aisle(.17,-1.014,1.591),aisle(.089,2.864,1.627)],
 [.603,aisle(.048,.026,1.57),aisle(.541,3.85,1.63)],
 [.83,aisle(.05,1.242,1.553),aisle(3.256,5.993,1.748)],
 [1,aisle(.192,2.04,1.518),aisle(5.8,7.53,1.97)]],
 {perform:classroom,focus:[1.94,6.2],stop:4,travel:.22});

const poolAim=(x,z,h)=>[7.345+.50512*x+.86305*z,34.64+h,-233.316-.86305*x+.50512*z];
card('pool',57,[[0,poolAim(-20.35,-0.025,1.067),poolAim(-11.2,-0.035,-2.51)],[.31,poolAim(-16.18,-0.095,.383),poolAim(-5,-0.075,-1.708)],[.58,poolAim(-12.63,-0.075,-.137),poolAim(.36,-0.085,-.283)],[1,poolAim(-6.206,0.005,-.795),poolAim(-.542,0.025,-.619)]],{travel:.19,stop:4,wind:1,focus:[6.1,4.35]});
function basketball(S){
 const court=S.D.basketball.find(k=>k.name.includes('润杨体育馆'));
 if(!court)throw Error('Primary court missing');
 const sw=S.D.landmarks.find(q=>q.name==='gym').result.interact.find(o=>typeof o.label==='function'&&o.label().includes('看台'));
 if(!court.enabled){if(!sw)throw Error('court switch');sw.action(S.player)}
 const ball=court.ball,h=court.hoops[1];ball.reset();return {court,ball,h};
}
function bank(S){
 const {court,ball,h}=basketball(S),b=ball.body,world=S.player.world,prior=world.dt,dt=1/240;
 world.dt=world.world.timestep=dt;
 const at={x:h.x-.053,y:court.y+2.01,z:h.z+5.38};
 const n=Math.ceil(1.167/dt),t=n*dt,k=ball.drag,decay=1/(1+k*dt),travel=(1-decay**n)*dt/(1-decay);
 const sub=S.player.world.world.numSolverIterations;
 const gravity=9.81*dt*(decay*(t-travel)/(1-decay)+t*(sub+1)/(2*sub));
 const v={x:(h.x-at.x+.009)/travel,y:(h.y-at.y+gravity)/travel,z:(h.z-at.z+.021)/travel};
 let sent=false,prev=0,last=S.D.score;
 console.log('ready DATA throw',JSON.stringify([h.x,h.y,h.z,at,v]));
 const origin=195;
 return {speed:.239,act(q,dd){
   if(!sent){b.setTranslation(at,true);ball.last.copy(at);b.setLinvel(v,true);b.setAngvel({x:6.8,y:.27,z:.11},true);ball.shot=true;sent=true;for(let i=0;i<origin;i++)S.player.tick(dt)}
   if(q-prev>dd+.046){let parts=Math.round((q-prev-dd)/dt);for(let i=0;i<parts;i++)S.player.tick(dt)}
   if(S.D.score!==last){last=S.D.score;console.log('ready DATA basket',last,q)}
   prev=q
 },reset(){ball.reset();world.dt=world.world.timestep=prior}};
}
shot('gym',58.5,[457.828,45.435,-516.22],[434.84,42.41,-522.179],[453.646,44.984,-522.012],[435.18,41.78,-522.91],{perform:basketball});
card('ball',35,[
 [0,[441.6,43.2,-530.84],[439.302,43.562,-531.433]],
 [.218,[441.345,43.008,-531.336],[439.315,43.007,-532.283]],
 [.439,[441.127,42.695,-531.778],[439.317,42.335,-532.952]],
 [.61,[441.316,42.461,-532.029],[439.32,41.917,-533.12]],
 [.86,[441.556,42.083,-532.29],[439.31,41.481,-533.269]],
 [1,[441.797,41.872,-532.43],[439.28,41.052,-533.492]]],
 {stop:6.2,focus:[2.46,2.22],travel:0,perform:bank});
shot('rain',43,[751.218,27.45,-8.622],[771.537,32.073,-42.971],[757.423,27.054,-16.621],[773.548,31.811,-39.83],{wind:4,bearing:141});
shot('lotus',33,[-243.103,21.865,238.658],[-242.732,21.483,238.129],[-242.97,21.689,238.826],[-242.684,21.517,238.084],{focus:.81,stop:6.3,wind:4,bearing:141});
shot('afterglow',37,[92.5,35.118,-341.733],[74.418,37.383,-362.532],[85.39,37.749,-337.661],[57.059,38.821,-355.922],{weather:3,wind:3,bearing:188,white:[1.12,1.018,.876]});
shot('stadium',45.2,[419.67,111.28,-417.27],[327.98,37.42,-496.67],[391.71,94.611,-393.52],[309.022,38.45,-502.124],{roll:[.664,-.852],hour:18.025,exposure:.155});
for(const k of ['arrival','gate','motto'])dolly[k].perform=crossingCoach;
function shuttle(S){
 const f=S.D.shuttle,b=f.fleet.find(o=>o.line===1),stop=b.stops.findIndex(o=>o.name==='行政楼');
 f.dock(b,stop,2.384,true);
 return {}
}
shot('street',39,[-274.09,24.09,326.055],[-258.932,23.86,333.785],[-273.047,23.316,326.11],[-262.461,23.467,330.103],{focus:[14.66,10],hour:18.668,stop:4.5,perform:shuttle});

// Additional views for matching a survey or comparing camera stocks.
// They have their own sight-lines and never move the editorial timeline.
function proof(id,hour,fov,a,b,c=a,d=b,q={}){
 const source=shots.find(s=>s.id===(q.take||'campus'));
 if(!catalog.some(q=>q.id===id))catalog.push({...source,id,i:catalog.length,hour,weather:0,epoch:q.epoch??source.epoch});
 shot(id,fov,a,b,c,d,{hour,...q})
}
catalog.push({id:'oner',i:catalog.length,name:'飞进一间教室',N:2304,f0:0,start:0,epoch:71.392,hour:9.284,weather:0});
dolly.oner={perform:directDoors};
proof('three',13.64,23.05,zh(-48.04,-59.148,.669),zh(9,.1,12.642),zh(-43.34,-59.376,.814),zh(15,.1,12.87),{day:199});
proof('foyerZ',12.14,37.5,zh(28.84,-34.414,2.391),zh(30.566,-.09,10.44),zh(43.71,-21.088,6.59),zh(20.9,-.1,11.5),{day:220});
proof('foyerB',13.14,32.07,zh(76.381,-26.692,4.59),zh(104.263,-.09,11.26),zh(100.133,-23.67,5.522),zh(106.323,-.02,11.01),{day:220});
proof('wingZ',13.17,27.5,zh(-51.28,1.112,8.599),zh(.17,11.15,15.62),zh(-37.1,-15.214,7.968),zh(.018,8.57,16.66));
proof('blue',18.78,34,[-108,137,520],[-170,41,121],[-293,198,501],[-121,28,41]);
proof('last',19.54,41,[-211,289,613],[-98,54,-86],[-171,447,923],[-158,98,-133],{exposure:.25});
proof('tower',19.59,36,[8,95,188],[-198,34,228],[-45,122,273],[-161,43,220]);
proof('folio',20.61,53,[-187.068,24.079,145.667],[-173.883,31.72,187.645],[-192.392,24.107,152.002],[-175.116,32.61,188.01]);
proof('gold',18.72,40,[-347,119,440],[-248,34,209],[-241,101,408],[-159,34,171]);
proof('libraryFar',19.45,12,[-460,188,714],[-186,32,207],[-341,160,812],[-153,31,200],{stop:3.8});
proof('lattice',20.69,9.7,[-243,108,757],[-169,31,202],[-229,95,634],[-169,31,202],{exposure:.28});
proof('apronFar',20.37,9.35,[-325,202,-311],[-166,32,205],[-287,174,-249],[-166,32,205],{exposure:.39});
proof('glassLamp',20.31,16,[-621,156,-238],[-166,41,194],[-778,187,-312],[-166,41,194],{exposure:.31});
proof('westward',19.58,32,[282,262,284],[-456,44,-178],[131,203,96],[-486,56,-119]);
proof('moonWake',19.18,45,[-93,48,-261],[-206,39,-351],[-119,42,-294],[-237,45,-325]);
proof('opening',6.85,32,[-361,522,1063],[-92,184,-511],[-205,449,882],[-122,115,-346],{exposure:-.058,white:[1.07,1,.922]});
proof('close',18.58,42,[-353,150,386],[-181,58,110],[-383,303,624],[-206,128,64],{exposure:.08});
proof('inkNight',20.32,29,[-452,239,556],[-124,42,15],[-326,368,749],[-137,84,-129],{exposure:.282});

proof('desk201',14.9,72,[-280.1050,29.8230,160.6426],[-285.2733,29.8230,158.1012],[-282.9339,29.8230,160.2132],[-281.0886,29.8230,156.4604]);
proof('desk202',14.9,72,[-286.9864,29.8230,157.2589],[-292.1854,29.8230,154.7024],[-289.8299,29.8230,156.8223],[-287.9845,29.8230,153.0695]);
proof('desk204',14.9,72,[-281.0661,29.8230,143.4758],[-288.9787,29.8230,139.5850],[-284.3776,29.8230,140.7451],[-286.4932,29.8230,145.0474]);
proof('desk301',14.9,72,[-266.4994,34.3510,173.3407],[-274.5294,34.3510,169.3922],[-270.8790,34.3510,172.6415],[-268.0882,34.3510,166.9660]);

// Paired survey views for checking the distant radiance charts.
for(let [tag,e,t,f] of [
 ['library',[-220,79,52],[-165,32,205],24],
 ['engineering',[-641,122,-142],[-390,56,-361],27],
 ['sj',[-122,86,199],[-12,32,116],24],
 ['index',[-164,78,268],[-278,33,122],24],
 ['collegeLife',[-30,217,-287],[-118,71,-540],28],
 ['center',[-274,118,165],[-194,39,-6],27],
 ['science',[-237,67,427],[-88,31,326],25],
 ['medicine',[477,141,-58],[710,53,-257],28]
]){
 for(let action of ['dist','local']){
   proof(action+tag,19.51,f,e,t,e,t,{exposure:.26});
   if(action==='dist')catalog.at(-1).survey=tag;
 }
}

for(let tag of ['crescent','balustrade','drift','perimeter','gwTimber','gwScreen','gwYujing']){
 const z=science[tag];
 const source=shotInfo(tag.startsWith('gw')?'wood':'medical');
 const hour=tag.startsWith('gw')?15.85:13.8;
 catalog.push({...source,id:tag,i:catalog.length,hour,weather:0});
 card(tag,z.fov,z.keys||[[0,z.p0,z.t0],[1,z.p1,z.t1]],{hour,weather:0,travel:z.keys?0:.13});
}
proof('wetLynn',19.04,53,[-187.068,24.079,145.667],[-173.883,31.72,187.645],[-192.392,24.107,152.002],[-175.116,32.61,188.01],{weather:3});
proof('glory',18.483,44.78,[-78.019,63.769,323.769],[-158.411,36.241,272.981],[-145,97,349],[-170,45,237],{exposure:.08});
proof('loaf',13.47,29,[269.3245,36.112,-339.8543],[269.7613,35.856,-340.2763],[269.2986,36.049,-339.8367],[269.7917,35.847,-340.2367],{stop:4.65,focus:.617});


proof('eastSun',6.729,29,[-1813,594,743],[-184,241,61],[-1394,531,659],[-159,189,-42],{exposure:-.238,white:[1.052,1,.927]});
proof('blueSun',6.23,28,[-224,668,1833],[-165,155,-146],[49,565,1421],[-181,141,-129],{exposure:.132,white:[1.08,1,.91]});
proof('blueHour',6.1,29,[-327,577,1583],[-168,154,-146],[12,499,1349],[-173,121,-129],{exposure:.25,white:[1.067,1,.975]});
proof('goldSun',7.26,30,[-886,454,1384],[-182,173,-321],[-509,375,1149],[-153,161,-124],{exposure:-.203,white:[1.144,1.022,.856]});
proof('valleySun',6.73,30,[-784,552,1339],[-193,145,-211],[-327,502,1190],[-171,136,-60],{exposure:-.099,white:[1.124,1,.878]});
proof('sunrise',6.919,27,[-1380,363,316],[-45,147,-1],[-1049,281,179],[-48,128,-91],{exposure:-.222,white:[1.101,1,.91]});
proof('rise',6.71,29,[163,350,987],[-120,155,-178],[-85,293,781],[-155,115,-207],{exposure:-.083,white:[1.074,1,.889]});
proof('bridgeSun',7.54,34,[-34,126,746],[-149,32,194],[-3,84,616],[-114,21,284],{exposure:-.03,white:[1.028,1,.947]});
proof('welcome',7.931,39,[-48.955,37.27,596.132],[-92.513,28.439,472.574],[-85.447,42.127,500.64],[-77.47,23.883,401.081],{travel:.17});


// Screen tests for the east ridge, open arch and river approach.
proof('dawn',6.65,34,[-2128,578,389],[-96,326,38],[-1754,482,337],[-115,237,19],{exposure:-.73,white:[1.058,.992,.895],take:'valley'});
proof('sun',6.69,31,[-2014,458,476],[-193,211,-5],[-1615,417,281],[-174,185,-46],{exposure:-.936,white:[1.081,1,.914],take:'valley'});
proof('mist',6.58,27,[-1821,453,349],[-153,292,18],[-1484,421,233],[-168,204,-12],{exposure:-.612,white:[1.074,1,.964],take:'valley'});
proof('morning',6.67,34,[-1518,412,419],[-114,265,172],[-1147,345,315],[-64,177,44],{exposure:-.578,white:[1.118,1.012,.902],take:'valley'});
proof('thicket',6.772,32,[-1294,306,749],[-122,158,233],[-1068,231,464],[-73,134,171],{exposure:-.431,white:[1.123,1.013,.903]});
proof('birch',7.05,28,[-1411,381,813],[-122,133,144],[-1038,288,653],[-101,98,74],{exposure:-.581,white:[1.075,1,.928]});
proof('arch',8.05,40,[-17.33,31.17,548.55],[-42.017,27.68,499.027],[-37.38,30.17,510.15],[-75.28,24.192,424.154],{take:'arrival'});
proof('archB',8.05,38,[-14.44,29.162,553.73],[-40.93,26.82,501.398],[-44.371,33.606,492.163],[-83.016,24.991,414.41],{take:'arrival'});
proof('archC',8.05,39,[-18.713,29.847,552.339],[-40.917,26.857,502.125],[-33.68,40.26,515.018],[-75.772,28.531,411.568],{take:'arrival'});
proof('riverGate',8.05,32,[188.444,26.79,370.365],[158.52,27.08,346.395],[162.183,33.271,352.245],[54.16,28.322,241.377],{take:'arrival'});
proof('carve',8.38,36,[-77.117,27.528,456.549],[-78.131,24.345,416.923],[-79.326,25.048,436.24],[-82.13,23.713,421.903],{take:'gate'});
proof('dial',8.38,34,[-69.421,29.113,448.532],[-84.151,23.681,420.847],[-75.632,24.019,435.295],[-81.619,23.307,421.94],{take:'gate'});
proof('masonry',8.49,32,[-72.08,25.479,426.558],[-82.107,23.913,421.46],[-76.041,25.002,428.861],[-82.361,23.975,421.46],{stop:3.7,take:'motto'});

proof('yidanLamp',18.77,37,[-178.88454,39.54017,-13.02494],[-174.05312,40.14365,-9.46722]);

import {photograph} from './stillwater.js';
photograph({dolly,pose,card,shot,zh,proof});
// roomviews-begin
proof("row",18.778,33.72,[-179.319,39.538,-13.376],[-173.846,40.031,-9.317],[-178.633,39.676,-13.633],[-173.311,39.939,-9.733],{"hour":18.778,"weather":0,"day":265,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("pane",16.816,48.29,[-177.752,40.151,-20.269],[-173.721,41.261,-10.103],[-176.556,40.273,-18.912],[-172.816,41.445,-9.718],{"hour":16.816,"weather":0,"day":253,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("atlas",16.592,26.41,[-170.993,24.847,-19.616],[-178.599,25.253,-26.181],[-172.911,25.154,-20.321],[-179.902,25.454,-26.62],{"hour":16.592,"weather":0,"day":141,"travel":0.252,"stop":3.4,"take":"stairs","exposure":0.07});
proof("step",9.496,54.2,[-307.22385,41.366,-499.20035],[-304.91692,42.302,-488.53148],[-307.16589,41.719,-497.64662],[-304.79881,42.661,-487.6858],{"hour":9.496,"weather":0,"day":275,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("desk",8.711,62.623,[-300.63968,41.348,-490.75774],[-296.99625,41.363,-495.21968],[-299.98877,41.228,-491.10197],[-296.03418,41.298,-494.75221],{"hour":8.711,"weather":0,"day":265,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("lounge",12.292,48.811,[-170.401,23.32,219.319],[-172.908,24.28,223.714],[-171.222,23.506,219.915],[-172.716,24.056,224.251],{"hour":12.292,"weather":0,"day":211,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("period",13.145,32.71,[-170.53,23.831,223.541],[-172.201,23.767,225.627],[-171.271,23.961,223.771],[-172.921,23.718,225.679],{"hour":13.145,"weather":0,"day":181,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
proof("display",12.681,47.415,[-170.686,24.269,216.571],[-167.1,24.334,220.438],[-170.366,24.379,217.42],[-167.143,24.446,221.248],{"hour":12.681,"weather":0,"day":198,"travel":0.252,"stop":4.51,"take":"stairs","exposure":0.07});
dolly.ball={...dolly.swoosh};
const dewClose=dolly.cityPearls;
const pearl=inPoint=>{
 const a=pose('cityPearls',inPoint);return [a.eye,a.at,a.focus]
}
const endA=pearl(.08),endB=pearl(.73);
Object.assign(dewClose,{keys:[[0,endA[0],endA[1]],[1,endB[0],endB[1]]],stop:10.64,focus:[endA[2],endB[2]]});

dolly.beam={...dolly.rake};
dolly.quiet={...dolly.step};

// The long edge of the pool gives the roof and the net their common bearing.
// Use the sightline through the middle of the aerial photograph to keep that angle
// stable as the camera approaches vertical.
function aboveCourt(id,height,approach,spin,angle,hour,px,pz){
 const q=(s,w,travel)=>s+(w-s)*travel;
 const curve=t=>{
  const f=t*.81+.19*t*t*(3-2*t),a=(-43.36+q(spin[0],spin[1],f))*Math.PI/180;
  const h=q(height[0],height[1],f),r=h*Math.tan(q(approach[0],approach[1],f)*Math.PI/180);
  const x=q(px[0],px[1],f),z=q(pz[0],pz[1],f)
  return [[x-r*Math.sin(a),h+34.64,z+r*Math.cos(a)],[x,34.64,z],angle,Math.hypot(h,r)];
 };
 const [e,v]=curve(0),[c,d]=curve(1);
 proof(id,hour,angle,e,v,c,d,{motion:curve,wind:1,day:204,wet:.23,exposure:.015,white:[1.023,.995,.966],stop:6.1})
}
aboveCourt('courtRise',[112.5,142.8],[6,.23],[-8,1.4],43.2,17.94,[-11.247,-18.62],[-219.528,-210.4])
aboveCourt('courtDrop',[156,107],[.4,9.6],[-1.6,10],44.4713,17.98,[-20,-4.18],[-208.368,-221.13])
aboveCourt('onlyWater',[92,82],[1.8,.23],[19,26],39.486,17.585,[5.72,7.66],[-233.65,-235.9])

// At the same hall window two shots share sunset. The time is local; each
// setting was checked against solar paths through the exported apertures.
for(const [k,hour,day] of [
 ['desk',7.625,141],['reading',18.505,153],['oak',18.505,153],
 ['west',11.0,249],['create',14.005,357],['hangar',17.88,141]
])Object.assign(dolly[k],{hour,day});
