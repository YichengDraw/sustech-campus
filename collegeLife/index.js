import {glazing} from '../src/glazing.js';
import {courtyards} from './forecourt.js';
import {diner} from './guests.js';
import {servingSamples,followMeal} from './garnish.js';
import {D as diningWorld,rng as mealRng,signal as lifeSun} from '../src/base.js';
import {seatGeometry} from '../library/posture.js';
import {fluxTexture,transportGLSL} from '../library/transport/runtime.js';
/**
 * 南方科技大学 · 二期学生生活区 7 至 17 栋
 * Authored against the twelve published floor plates, the 2019 opening
 * series, campus panoramas and dated photographs from general services.
 * Lengths are in metres. X east, Z south. References in SOURCES.md.
 */
export function buildCollegeLife({ THREE:T,ground=45.75,assets,data,H,features=[],climate,land }={}) {
  if(!T)throw Error("buildCollegeLife requires THREE");
  const baseX=0,baseZ=-560,yaw0=0,cc=1,ss=0;
  const group=new T.Group(),loose=new T.Group();
  const postures=seatGeometry(ground);
  group.name='二期学生生活区 · 书院与第二学生餐厅';
  loose.name='书院生活 · 可拿取物件';
  group.position.set(baseX,ground,baseZ);
  group.userData.kind='sustech-college-life';
  const PI=Math.PI, TAU=2*PI;
  const lightData=data?.['life-light.bin'];
  const extraTrees=[],toys=[],lights=[],staff=[];
  const CARPET = '#a4a3a0', PAVING = '#686867', PAINT = '#f5f3ee', STEEL = '#bfc2c0';
  const TERRACOTTA = '#e5976a', OAK = '#debb8e', BRONZE = '#938676', CHARCOAL = '#46494b';
  let seed = 695571955; // deterministic layout, independent from campus weather
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) >>> 0) / 4294967296;
  const rand = (a = 0, b = 1) => a + (b - a) * random();
  const pick = a => a[(a.length * random()) | 0];
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const delta = (a, b) => [b[0] - a[0], b[1] - a[1]];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const mix2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const unit = (a, b) => { const w = len(a,b) || 1; return [(b[0]-a[0])/w, (b[1]-a[1])/w]; };
  const offset = (p, n, w) => [p[0] + n[0] * w, p[1] + n[1] * w];
  const left = (u) => [-u[1], u[0]];
  const to3 = (p, y) => [p[0], y, p[1]];
  const rot = (a, b) => -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const local = (x, z, yaw, u, v) => [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)];
  const world = a => [baseX+cc*a[0]+ss*a[2], ground+a[1], baseZ-ss*a[0]+cc*a[2]];
  const rect = (x0, z0, x1, z1) => [[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const worldCoord = (x,z) => [cc*(x-baseX)-ss*(z-baseZ),ss*(x-baseX)+cc*(z-baseZ)];
  const colorCache = new Map();
  function color(c) {
    if (c?.isColor) return c;
    if (!colorCache.has(c)) colorCache.set(c, new T.Color(c));
    return colorCache.get(c);
  }
  function tint(c, k) { return color(c).clone().multiplyScalar(k); }
  const spawns = [], doors = [], colliders = [], refs = [], materials = new Set(), textures = new Set();
  const interact=[],seating=[],lifts=[],kinematics=[],animations=[];
  const nights = [];
  const spawn = (name, pos, target) => spawns.push({name, pos:world(pos), target:world(target)});
  const zones = Object.create(null);
  let zone = 'shell';
  function getZone(key) {
    if (zones[key]) return zones[key];
    const node = new T.Group();
    node.name = 'Life ' + key;
    group.add(node);
    return zones[key] = node;
  }
  function inZone(key, fn) { const current=zone; zone=key; fn(); zone=current; }

  // All bearing, length and grid coordinates are from the campus perimeter
  // fitted to the corresponding roof survey. Tower 18 is the 10th block podium.
  const blockData={
     7:[695571958,-267.1112772,-515.4846659,.21634180,39.80,18,54.47,53.79,14.73],
     8:[755562230,-271.7753184,-451.7205455,.19248280,41.00, 7,22.92,45.24,13.74],
     9:[695571957,-211.00,-498.03, .23598003,43.50,18,54.47,47.29,16.82],
    10:[695571956,-170.39,-543.87, .20929829,43.25,25,74.84,49.40,14.40],
    11:[695571955, -79.46,-553.46, .19876807,42.25,17,51.56,58.40,15.62],
    12:[695571954, -27.23,-604.13, .22302339,45.00,18,54.47,58.40,15.79],
    13:[695571953, -47.63,-490.77,-.33262692,38.30, 8,25.37,52.40,19.12],
    14:[695571952,   4.71,-516.32, .22815605,40.25, 9,28.28,43.64,17.12],
    15:[695571951,  39.95,-557.46,-.33615397,42.75, 8,25.37,50.91,15.28],
    16:[695571950,  87.82,-583.99, .21551686,43.25, 9,28.28,41.28,15.21],
    17:[695571949,  97.02,-634.23,-.29169621,45.75,14,42.83,57.94,15.31],
    18:[919044335,-155.93,-516.63, .19316231,42.50, 2, 9.40,64.25,26.20]
  };
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/n,i));
  const path2=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i));
  const theArc=(p,r,start=0,end=TAU,n=32)=>path2(n,t=>[p[0]+r*Math.cos(lerp(start,end,t)),p[1]+r*Math.sin(lerp(start,end,t))]);
  const mix3=(p,q,t)=>p.map((x,i)=>lerp(x,q[i],t));
  const polySegments=(poly,fn,loop=false)=>{for(let i=0,n=poly.length;i<n-(loop?0:1);i++)fn(poly[i],poly[(i+1)%n],i);};
  const Y=h=>h-ground;
  const terrain=(p,fallback=0)=>H?H(p[0]+baseX,p[1]+baseZ)-ground:fallback;
  const gradeAt=(x,z,fallback=0)=>terrain([x,z],fallback);
  function tree(p,h=6,k=2,size=1,g=terrain(p),solid=true){
    extraTrees.push([p[0]+baseX,p[1]+baseZ,k,h,size,g+ground,solid]);
  }
  let currentBlock=0;
  const blocks={};
  // Staff stand behind the joinery. Keep the front 400 mm clear for reaching.
  function staffAt(f,x,z,y,role,type=1,desk=.99,turn=0){
    const [X,Y,Z]=world(f.pt(x,y+.009,z));
    const person={x:X,y:Y,z:Z,yaw:f.yaw+turn+yaw0,role,type,desk};
    staff.push(person);return person;
  }
  function frame(center,yaw){
    const p=(x,z)=>local(...center,yaw,x,z);
    const uv=pt=>local(0,0,-yaw,pt[0]-center[0],pt[1]-center[1]);
    const pt=(x,y,z)=>to3(p(x,z),y);
    const poly=path=>path.map(v=>p(...v));
    const r=(x,z,x2,z2)=>poly(rect(x,z,x2,z2));
    const b=(x,y,z,w,h,d,key,col,solid=false,turn=0,pitch=0,roll=0)=>{
      const q=p(x,z);box(q[0],y,q[1],w,h,d,key,col,yaw+turn,solid,pitch,roll);
    };
    const s=(proto,x,y,z,w,h,d,key,col,turn=0,pitch=0,roll=0)=>stamp(proto,key,col,...pt(x,y,z),w,h,d,yaw+turn,pitch,roll);
    const c=(x,y,z,w,h,d,turn=0)=>collider(...pt(x,y,z),w,h,d,yaw+turn);
    const w=(u,v,x,z,y0,y1,depth,key,col,solid=true,opts={})=>wall(p(u,v),p(x,z),y0,y1,depth,key,col,solid,opts);
    const t=(str,x,y,z,width,height,col,turn=0,opts={})=>textAt(str,...pt(x,y,z),width,height,yaw+turn,col,opts);
    const post=(x,z,y0,y1,width=.43,depth=.43,col=MARBLE,solid=true)=>{
      const ring=r(x-width/2,z-depth/2,x+width/2,z+depth/2);
      rim(ring,y0,y1,'clad',col);flat(ring,y1,'stone',col);
      b(x,y0+.071,z,width+.029,.145,depth+.029,'stone','#9c9d99');
      b(x,y1-.024,z,width+.012,.048,depth+.012,'stone',tint(col,.837));
      if(solid)c(x,(y0+y1)*.5,z,width,y1-y0,depth);
    };
    const snow=(str,u,y,v,x,y2,z,opts={})=>spawn(str,pt(u,y+1.65,v),pt(x,y2,z),opts);
    return {p,pt,poly,r,uv,b,s,c,w,t,post,center,yaw,snow};
  }
  for(const [n,def] of Object.entries(blockData)){
    const i=Number(n),[id,x,z,yaw,g0,levels,high,width,depth]=def;
    const feature=features.find(o=>o.k===String(id));
    const center=i<=8?[x,z]:feature?.center??[x,z],g=Y(feature?.ground??g0);
    blocks[i]={i,id,...frame(worldCoord(...center),yaw),g,levels,high,width,depth};
  }
  const blockZone=(i,key,fn)=>{
    const prev=currentBlock;currentBlock=i;
    inZone(key+i,()=>fn(blocks[i]));currentBlock=prev;
  };
  const startY={7:Y(39.847),8:Y(41.043),9:Y(43.548),10:Y(43.34),11:Y(42.34),12:Y(45.09),13:Y(38.39),14:Y(40.34),15:Y(42.84),16:Y(43.34),17:Y(45.84),18:Y(43.04)};
  const floorY=(i,f=1)=>{
    const y=startY[i];
    if(i===7)return f<=1?y:Y(44.896)+(f-2)*(54.47-5.096)/17;
    if(i===8)return f<=1?y:Y(46.032)+(f-2)*(24.163-6.232)/6;
    if(i===9)return f<=1?y:Y(48.531)+(f-2)*(58.215-8.731)/17;
    if(i===13)return f<1?y:y+3.90+(f>1?4.019+(f-2)*2.972:0);
    if(i===18)return y+(f-1)*5.144;
    if(i===10)return f===1?y:y+4.844+(f-2)*2.912;
    if(i===11||i===12)return y+Math.min(f-1,1)*4.863+Math.min(Math.max(f-2,0),1)*3.306+Math.max(0,f-3)*2.918;
    return y+Math.min(f-1,1)*4.824+Math.max(0,f-2)*2.935;
  };

  // This table is shared by the offline ray tracer and the material shader.
  // The tower lobby, common rooms and furnished floors use distinct samples.
  // Typical storeys share an irradiance field locked to each landing.
  const probeRegions=[];
  function irradianceRegion(i,w,d,lo,hi,offsetX=0,offsetZ=0,repeat=0,step=0,id=i){
    const q=blocks[i], [x,z]=q.p(offsetX,offsetZ);
    probeRegions.push({id,x:x+baseX,z:z+baseZ,yaw:q.yaw,w,d,lo,hi,repeat,step,roof:step?ground+floorY(i,q.levels+1):hi});
  }
  const levelAbs=(i,k)=>ground+floorY(i,k);
  irradianceRegion(11,62,21,levelAbs(11,17)-.439,levelAbs(11,18)+.592,0,0,0,0,20);
  irradianceRegion(9,54,23,42.879,levelAbs(9,4)+.581,0,0,levelAbs(9,3),levelAbs(9,4)-levelAbs(9,3));
  for(const [i,w,d,k,u,v] of [
    [10,54,23,3,0,0], [11,64,24,4,0,0], [12,64,24,4,0,0],
    [13,59,28,3,1,1.5], [14,49,25,2,0,-2], [15,56,25,2,0,-2.2],
    [16,47,24,2,0,-2], [17,63,23,3,0,0]
  ]){
    const low=levelAbs(i,i===13?0:1)-.606,start=levelAbs(i,k),end=levelAbs(i,k+1);
    irradianceRegion(i,w,d,low,end+.514,u,v,start,end-start);
  }
  irradianceRegion(18,78,43,38.503,54.009);
  irradianceRegion(11,94,29,41.334,53.137,14.2,26.311,0,0,19);


  // Block 7 switches from the shared lounge plan to the dense hall plan
  // above the return wing. Place the narrow fields before their overlap.
  irradianceRegion(7,60,21,levelAbs(7,7)-.483,levelAbs(7,8)+.519,0,0,levelAbs(7,7),levelAbs(7,8)-levelAbs(7,7),21);
  const wingTop=levelAbs(7,7)+.496;
  probeRegions.push({id:22,x:-296.6744223,z:-494.3499171,yaw:-1.38634053,w:22.9,d:15.7,lo:levelAbs(7,4)-.562,hi:wingTop,repeat:0,step:0,roof:wingTop});
  irradianceRegion(7,60,21,39.168,levelAbs(7,5)+.586,0,0,levelAbs(7,4),levelAbs(7,5)-levelAbs(7,4));
  probeRegions[probeRegions.length-1].roof=levelAbs(7,7);
  irradianceRegion(8,52,20,40.392,levelAbs(8,4)+.587,0,0,levelAbs(8,3),levelAbs(8,4)-levelAbs(8,3));

  // Captured inside this campus in daylight and in the evening. Each entry
  // stores a probe centre and the two corners of the room's reflection box.
  // World-space sampling preserves both the camera parallax and the bearing
  // of outside buildings through a window.
  const roomViews=[
    [20,[-3.455,92.969,3.684],[-5.19,91.361,0.936],[-1.761,94.108,6.866]],
    [20,[-1.076,93.024,0.098],[-29.14,91.361,-6.811],[29.15,94.105,0.936]],
    [9,[-12.327,45.223,2.165],[-23.428,43.548,-7.932],[-0.839,47.619,8.096]],
    [9,[11.763,45.257,2.186],[0.848,43.548,-7.932],[23.424,47.619,8.096]],
    [9,[-11.098,44.953,-2.649],[-23.407,43.548,-7.676],[-1.079,46.536,-0.087]],
    [9,[12.516,44.958,-2.519],[2.148,43.548,-7.611],[23.335,46.536,0.094]],
    [9,[1.203,45.233,10.573],[-24.681,43.451,8.05],[24.488,52.098,14.817]],
    [9,[-16.27,50.172,0.12],[-23.526,48.531,-1.131],[23.712,51.268,1.161]],
    [9,[11.334,53.119,-0.127],[-23.621,51.442,-1.124],[23.443,54.171,1.162]],
    [21,[-3.19,61.096,0.174],[-26.57,59.418,-1.156],[26.14,62.162,1.155]],
    [22,[-0.641,52.366,0.19],[-9.461,50.705,-1.16],[9.172,53.445,1.164]],
    [22,[4.853,55.243,-0.017],[-9.461,53.609,-1.16],[9.172,56.349,1.164]],
    [22,[-4.274,58.143,0.068],[-9.461,56.513,-1.16],[9.172,59.258,1.164]],
    [7,[-12.76026,41.51705,-0.88276],[-26.673,39.847,-6.651],[-0.31,44.648,6.591]],
    [7,[12.44067,41.59999,2.2443],[0.31,39.847,-7.916],[25.786,44.648,6.649]],
    [7,[-7.41,46.568,-0.037],[-26.633,44.896,-1.14],[26.051,47.63,1.151]],
    [7,[-5.271,49.479,-2.055],[-7.546,47.8,-5.71],[-1.648,50.537,-0.992]],
    [7,[7.424,52.381,0.192],[-26.598,50.705,-1.14],[26.127,53.443,1.151]],
    [7,[-24.126,52.357,2.815],[-27.116,50.705,1.031],[-20.951,53.443,5.907]],
    [8,[-7.263,42.696,3.328],[-22.546,41.043,-6.647],[0.219,45.842,6.128]],
    [8,[6.751,42.702,3.094],[0.221,41.043,-6.647],[22.287,45.842,6.128]],
    [8,[11.414,47.681,0.207],[-22.511,46.032,-1.206],[22.224,48.86,1.217]],
    [8,[-11.382,50.688,-0.119],[-22.511,49.021,-1.206],[22.224,51.837,1.217]],
    [10,[-16.377,44.988,0.394],[-24.654,43.34,-7.105],[24.647,47.879,7.106]],
    [10,[-7.631,49.825,0.127],[-24.663,48.184,-6.521],[24.668,50.979,6.538]],
    [10,[11.256,52.741,-0.046],[-24.663,51.096,-6.521],[24.668,53.891,6.538]],
    [10,[-9.534,44.978,9.506],[-24.776,43.342,7.046],[24.693,50.51,12.091]],
    [11,[-0.228,44.252,4.118],[-6.951,42.34,-7.181],[6.096,46.954,7.121]],
    [11,[-13.926,44.126,0.661],[-28.957,42.34,-7.174],[-7.075,46.741,7.099]],
    [11,[12.094,44.122,2.102],[6.227,42.34,-7.173],[28.956,46.858,7.13]],
    [11,[9.142,48.862,2.777],[-28.856,47.203,-7.433],[28.871,50.24,7.334]],
    [11,[-3.037,52.068,-2.761],[-28.874,50.509,-6.89],[28.923,53.165,0.973]],
    [11,[-6.881,52.138,3.484],[-8.556,50.509,0.973],[-5.201,53.147,6.866]],
    [11,[2.068,55.028,0.016],[-28.92,53.427,-6.875],[28.921,56.184,6.876]],
    [11,[0.053,44.095,9.151],[-29.15,42.339,7.103],[29.156,47.114,12.014]],
    [12,[-14.734,46.816,-0.171],[-29.104,45.09,-7.634],[29.17,49.713,7.614]],
    [12,[7.899,51.577,2.415],[-29.092,49.953,-7.554],[29.106,53.027,7.567]],
    [12,[6.877,54.881,0.141],[-29.102,53.259,-6.883],[29.064,55.981,6.913]],
    [12,[1.744,57.807,0.134],[-29.104,56.177,-6.891],[29.087,58.913,6.895]],
    [13,[-6.711,40.074,3.354],[-15.714,38.39,-8.831],[3.061,41.99,7.816]],
    [13,[9.511,40.118,-1.289],[3.062,38.39,-8.839],[17.926,41.99,7.82]],
    [13,[-20.804,40.062,7.643],[-24.767,38.39,-8.861],[-15.721,41.99,7.897]],
    [13,[-10.143,44.084,-3.614],[-24.737,42.29,-9.557],[21.697,46.109,7.41]],
    [13,[-9.462,43.992,3.643],[-18.865,42.29,-0.313],[-1.095,46.094,7.391]],
    [13,[2.076,47.963,-0.497],[-21.254,46.309,-8.442],[21.809,49.058,6.606]],
    [13,[3.763,50.855,-0.479],[-21.282,49.281,-8.419],[21.809,52.064,6.526]],
    [14,[3.825,42.037,1.127],[-2.327,40.34,-5.451],[15.88,44.864,7.163]],
    [14,[-6.628,42.138,-2.325],[-19.894,40.34,-8.315],[-2.34,44.809,8.352]],
    [14,[-6.581,42.023,-11.764],[-21.887,40.224,-17.518],[18.883,49.063,-8.287]],
    [14,[-3.146,46.832,-0.079],[-20.734,45.164,-7.7],[20.72,47.91,7.659]],
    [15,[4.459,44.489,1.326],[-3.51,42.84,-4.494],[19.371,47.354,7.113]],
    [15,[-7.399,44.583,-0.834],[-22.32,42.84,-7.551],[-3.539,47.342,7.428]],
    [15,[-9.561,44.645,-11.537],[-22.479,42.731,-17.638],[21.931,51.797,-7.553]],
    [15,[-6.798,49.362,0.136],[-23.823,47.664,-6.84],[23.503,50.421,6.829]],
    [16,[4.894,45.033,1.513],[-1.724,43.34,-4.454],[15.04,47.882,7.129]],
    [16,[-5.351,44.997,-3.236],[-20.148,43.34,-7.436],[-1.786,47.873,7.437]],
    [16,[-5.677,44.935,-11.634],[-22.083,43.218,-17.412],[21.839,51.134,-7.456]],
    [16,[3.103,49.812,0.012],[-20.347,48.164,-6.78],[20.386,50.914,6.783]],
    [17,[-7.7711,47.46986,5.67957],[-25.44,45.84,2.869],[22.207,50.32,7.449]],
    [17,[6.624,47.482,-0.019],[-25.452,45.84,-7.434],[22.264,50.332,2.882]],
    [17,[-4.829,55.26,-0.088],[-25.213,53.599,-6.852],[22.664,56.35,6.824]],
    [18,[3.278,44.863,7.159],[-8.523,43.04,-4.162],[15.66,47.682,15.801]],
    [18,[-13.584,44.736,-0.962],[-32.119,43.04,-10.111],[-8.523,47.691,4.334]],
    [18,[22.648,44.778,-1.94],[15.663,43.04,-10.088],[32.049,47.692,4.323]],
    [18,[-5.942,49.838,-0.149],[-32.1,48.184,-10.103],[32.108,52.79,15.813]],
    [18,[-18.116,44.454,-1.127],[-23.833,43.04,-6.948],[-10.151,46.032,0.241]],
    [18,[-1.452,44.471,-1.147],[-10.151,43.04,-6.948],[3.172,46.032,0.241]],
    [18,[8.343,44.461,-1.138],[3.172,43.04,-6.948],[16.159,46.032,0.241]],
    [18,[-18.149,49.608,-1.125],[-23.832,48.184,-6.948],[-10.151,51.176,0.241]],
    [18,[-1.468,49.594,-1.144],[-10.151,48.184,-6.948],[3.172,51.176,0.241]],
    [18,[8.326,49.605,-1.139],[3.172,48.184,-6.948],[16.159,51.176,0.241]],
    [19,[28.667,44.081,19.134],[-34.29,42.312,8.119],[59.325,55.195,41.325]],
  ];
  const mirrorSource=assets?.['life-reflections.webp'];
  let mirrorAtlas=null,mirrorRooms=null;
  if(mirrorSource && typeof document!=='undefined'){
    mirrorAtlas=new T.TextureLoader().load(mirrorSource);
    mirrorAtlas.colorSpace=T.SRGBColorSpace;
    mirrorAtlas.minFilter=T.LinearMipmapLinearFilter;
    mirrorAtlas.magFilter=T.LinearFilter;
    const n=probeRegions.length,rows=n+roomViews.length,table=new Float32Array(12*rows);
    for(const [j,r] of probeRegions.entries()){
      const b=r.id===22?{center:[r.x-baseX,r.z-baseZ],yaw:r.yaw}:blocks[r.id===21?7:r.id<19?r.id:11];
      const group=roomViews.filter(row=>row[0]===r.id),start=roomViews.indexOf(group[0]);
      table.set([b.center[0]+baseX,b.center[1]+baseZ,Math.cos(b.yaw),Math.sin(b.yaw),
        n+start,n+start+group.length,r.repeat,r.step,r.lo,r.hi,r.roof,r.id],12*j);
    }
    for(const [j,[id,pos,lo,hi]] of roomViews.entries())table.set([...pos,j,...lo,0,...hi,id],12*(j+n));
    mirrorRooms=new T.DataTexture(table,3,rows,T.RGBAFormat,T.FloatType);
    mirrorRooms.minFilter=mirrorRooms.magFilter=T.NearestFilter;
    mirrorRooms.needsUpdate=true;
    textures.add(mirrorAtlas);textures.add(mirrorRooms);
  }
  function reflectionCode(glass,key){
    const meal=key==='meal',rail=key==='traySteel',brushed=key==='aluminium'||rail,wood=key==='oak'||key==='mahogany';
    const condition=glass||brushed||meal?'true':'lifeN.y>.704';
    const mip=meal?'1.07+roughnessFactor*3.84':rail?'1.317+1.211*incidence':glass?'.74+.66*incidence':brushed?'2.74':wood?'2.12+.58*incidence':'1.634+.796*incidence';
    const strength=meal?'((.074+.195*fresnel)*(1.-smoothstep(.085,.598,roughnessFactor)))':rail?'(.236+.279*fresnel)':glass?'(.385+.412*fresnel)':brushed?'(.136+.136*fresnel)':wood?'(.043+.178*fresnel)':'(.073+.252*fresnel)';
    return `
    if(lifeWeight>.027 && length(vViewPosition)<63. && (${condition})){
      int layer=min(${probeRegions.length-1},int(floor(uvw.z*${probeRegions.length}.)));
      vec4 frame=texelFetch(lifeRooms,ivec2(0,layer),0);
      vec4 info=texelFetch(lifeRooms,ivec2(1,layer),0);
      mat2 turn=mat2(frame.z,frame.w,-frame.w,frame.z);
      vec3 view=normalize(vViewPosition);
      vec3 localP=vLifeProbe;
      ${glass?'localP+=inverseTransformDirection(view,viewMatrix)*.216;':''}
      localP.xz=turn*(localP.xz-frame.xy);
      if(info.w>0.&&localP.y>info.z+info.w-.025)localP.y=info.z+mod(localP.y-info.z+.025,info.w)-.025;
      vec3 spot=vec3(0.),roomA=vec3(-1.),roomB=vec3(1.);
      float cost=1.e8,tile=0.;
      for(int i=int(info.x);i<int(info.y);i++){
        vec4 centre=texelFetch(lifeRooms,ivec2(0,i),0);
        vec3 lo=texelFetch(lifeRooms,ivec2(1,i),0).xyz;
        vec3 hi=texelFetch(lifeRooms,ivec2(2,i),0).xyz;
        vec3 outside=localP-clamp(localP,lo,hi),toProbe=localP-centre.xyz;
        float score=dot(outside,outside)+.00162*dot(toProbe,toProbe);
        if(score<cost){cost=score;tile=centre.w;spot=centre.xyz;roomA=lo;roomB=hi;}
      }
      if(cost<1.e7){
      float incidence=clamp(abs(dot(view,normal)),0.,1.);
      float fresnel=pow(1.-incidence,4.);
      vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
      ray.xz=turn*ray.xz;
      vec3 origin=clamp(localP,roomA+.041,roomB-.041);
      vec3 gap=mix(origin-roomA,roomB-origin,step(vec3(0.),ray));
      vec3 t=gap/max(abs(ray),vec3(.00001));
      vec3 look=normalize(origin+ray*min(t.x,min(t.y,t.z))-spot);
      look.xz=transpose(turn)*look.xz;
      vec2 coord=vec2(atan(look.z,look.x)*.159154943,asin(clamp(look.y,-1.,1.))*.318309886)+.5;
      coord=clamp(coord,vec2(.012,.023),vec2(.988,.977));
      vec2 uvA=(vec2(mod(tile,8.),floor(tile*.125))+coord)*vec2(.125,${(1/(2*Math.ceil(roomViews.length/8))).toFixed(10)});
      float level=${mip};
      vec3 localReflect=mix(textureLod(lifeMirror,uvA,level).rgb,textureLod(lifeMirror,uvA+vec2(0.,.5),level).rgb,lifeNight)*2.;
      float amount=lifeWeight*(1.-smoothstep(19.,61.,length(vViewPosition)));
      amount*=1.-smoothstep(1.72,6.49,length(localP-clamp(localP,roomA,roomB)));
      reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,localReflect*${strength}*mix(.54,1.,lOcc),amount);
      }
    }
    `;
  }

  // Compact 6/5/5 samples, baked from this geometry offline. The three fields
  // encode short-range visibility, diffuse sky access and the contribution of
  // the recessed ceiling lights. Hardware interpolation is done in room space.
  function decodeProbeMap(raw) {
    if (!raw?.buffer || raw.byteLength<40) return null;
    const v=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
    const magic=v.getUint32(0,true),transfer=magic===0x32504c4c;
    if(!transfer&&magic!==0x31504c4c)return null;
    const w=v.getUint32(4,true),h=v.getUint32(8,true),d=v.getUint32(12,true);
    const n=w*h*d;
    if(raw.byteLength!==40+(transfer?3:2)*n)return null;
    const rgba=new Uint8Array(n*4);
    for (let i=0,p=0;i<n;i++,p+=4) {
      const q=v.getUint16(40+i*2,true);
      rgba[p]=(q&63)*255/63+.5;
      rgba[p+1]=((q>>6)&31)*255/31+.5;
      rgba[p+2]=(q>>11)*255/31+.5;
      rgba[p+3]=255;
    }
    const map=new T.Data3DTexture(rgba,w,h,d);
    map.type=T.UnsignedByteType;map.format=T.RGBAFormat;
    map.minFilter=map.magFilter=T.LinearFilter;
    map.wrapR=map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
    map.unpackAlignment=1;map.needsUpdate=true;
    textures.add(map);
    return {...(transfer?{roomFlux:{value:fluxTexture(T,raw,w,h,d,textures)}}:{}),lifeProbe:{value:map}};
  }
  const probeFields=decodeProbeMap(lightData);
  function zoneFragment({id,x,z,yaw,w,d,lo,hi,repeat,step,roof},layer){
    const q=n=>n.toFixed(7),c=Math.cos(yaw),s=Math.sin(yaw);
    const w2=(Math.abs(c)*w+Math.abs(s)*d)*.5,d2=(Math.abs(s)*w+Math.abs(c)*d)*.5;
    const vertical=step?`
      if(y>${q(repeat+step-.039)}) y=${q(repeat-.039)}+mod(y-${q(repeat-.039)},${q(step)});`:'';
    return `
      if(lifeWeight<.999 && abs(lifeP.x-(${q(x)}))<${q(w2)} && abs(lifeP.z-(${q(z)}))<${q(d2)}
         && lifeP.y>${q(lo)} && lifeP.y<${q(roof+.218)}){
        vec2 rel=lifeP.xz-vec2(${q(x)},${q(z)});
        float y=lifeP.y;
        ${vertical}
        vec3 v=vec3(dot(rel,vec2(${q(c/w)},${q(-s/w)})),(y-${q(lo)})*${q(1/(hi-lo))}-.5,dot(rel,vec2(${q(s/d)},${q(c/d)})));
        vec3 folded=abs(v);
        float weight=1.-smoothstep(.448,.498,max(folded.x,max(folded.z,folded.y*.948)));
        if(weight>lifeWeight){
           lifeWeight=weight;
           uvw=vec3(v.xy+.5,(${q(layer+.5)}+clamp(v.z,-.493,.493))*${q(1/probeRegions.length)});
        }
      }`;
  }
  const projectionVertex=`
    #include <project_vertex>
    vec4 lp=vec4(transformed,1.0);
    #ifdef USE_INSTANCING
      lp=instanceMatrix*lp;
    #endif
    vLifeProbe=(modelMatrix*lp).xyz;
  `;
  const directional=!!probeFields?.roomFlux;
  const projectionFragment=`
    #include <aomap_fragment>
    vec3 lifeN=inverseTransformDirection(normal,viewMatrix);
    vec3 lifeP=vLifeProbe+lifeN*.185+vec3(0.,.105*(1.-abs(lifeN.y)),0.);
    float lifeWeight=0.;
    vec3 uvw=vec3(.5);
    ${probeRegions.map(zoneFragment).join('\n')}
    vec3 energy=mix(vec3(.94,.9,0.),texture(lifeProbe,uvw).rgb,lifeWeight);
${directional?transportGLSL('life'):`
    float lOcc=.236+.764*smoothstep(.071,.961,energy.r);
    float lSky=smoothstep(.122,.81,energy.g);
    float lIndoor=1.-smoothstep(.37,.80,energy.g);
    float lDay=.293+.783*lSky;
    float lLamp=energy.b*(.553+.203*lifeN.y)*(.91+.19*lifeNight);
    float lBounce=(.091+lifeFill*.291+max(0.,-lifeN.y)*.074)*lIndoor;
    vec3 lTint=mix(vec3(1.094,.958,.805),vec3(1.087,.836,.635),lifeNight);
    reflectedLight.indirectDiffuse*=lOcc*lDay;
    reflectedLight.indirectSpecular*=mix(.21,1.,lOcc)*(.55+.45*lSky);
    reflectedLight.directDiffuse*=mix(.42,1.,lOcc);
    reflectedLight.directSpecular*=mix(.7,1.,lOcc);
    totalEmissiveRadiance+=diffuseColor.rgb*lTint*(lLamp+lBounce)*lOcc*lifeResponse;
` }
  `;
  const lifeNight={value:0};
  nights.push(t=>{lifeNight.value=t;});
  function lightMaterial(m,key,bounce,night) {
    const gain={value:bounce};
    const opaqueLight=['light','screen','slot','cove','flame','evening','distant10','distant11','distant13','louverRail','punchedRail'].includes(key);
    const useMap=!!probeFields&&!opaqueLight;
    const windowed=['glass','courtGlass','skin','bluepane'].includes(key);
    const polished=!!(useMap&&mirrorAtlas&&['floor','tiles','glass','courtGlass','parquet','lobby','oak','mahogany','aluminium','bluepane','vision','meal','traySteel'].includes(key));
    const fillResponse={value:windowed?.38:key==='metal'||key==='aluminium'?.69:key==='panel'?.77:1};
    m.onBeforeCompile=s=>{
      fixtureFinish(s,key,m);
      if(key==='deepWindow'||key==='curtainWindow'||key==='evening'){
        // Balcony glass sees a narrow strip of the horizon between the
        // soffit and the inset rail. The curtains remain behind both panes.
        Object.assign(s.uniforms,{dwSun:lifeSun.sun,dwCloud:lifeSun.cloud,dwNight:lifeSun.night});
        s.fragmentShader='uniform vec3 dwSun; uniform float dwCloud,dwNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>', `
          vec3 pvDoor=cameraPosition-vViewPosition*mat3(viewMatrix);
          vec3 pvNorm=inverseTransformDirection(normal,viewMatrix);
          vec3 pvEye=normalize(cameraPosition-pvDoor);
          vec2 pvPane=fract(vMapUv);
          vec2 pvCurve=sin(6.28318*pvPane);
          vec3 pvLine=reflect(-pvEye,normalize(pvNorm+.0042*vec3(pvCurve.x,pvCurve.y,pvCurve.x)));
          float pvDay=clamp(smoothstep(-.059,.22,dwSun.y)*(1.-dwNight),0.,1.);
          float pvMu=clamp(dot(pvEye,pvNorm),0.,1.);
          float pvFr=.082+.774*pow(1.-pvMu,5.);
          float pvSky=smoothstep(-.098,.27,pvLine.y+.056);
          float pvReveal=1.-smoothstep(.03,.24,-pvLine.y);
          float pvWall=1.-smoothstep(.05,.16,pvPane.y);
          float pvFrame=1.-smoothstep(.811,.978,pvPane.y);
          float pvRef=pvDay*pvFr*mix(.74,1.,pvFrame)*(.57+.39*pvReveal+.09*pvWall);
          vec3 pvAtmos=mix(vec3(1.14,1.52,1.84),vec3(1.51,1.653,1.748),dwCloud);
          vec3 pvIrr=mix(vec3(.385,.502,.566),pvAtmos,pvSky);
          float pvMask=smoothstep(.022,.165,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
          outgoingLight=outgoingLight*(1.-pvRef*pvMask)+pvRef*pvIrr*(.39+.61*pvMask);
          #include <opaque_fragment>`);
      }
      if(key==='meal'||key==='traySteel')diningSurface(s,key==='meal');
      s.uniforms.lifeFill=gain;
      s.fragmentShader='uniform float lifeFill;\n'+s.fragmentShader;
      if(useMap) {
        Object.assign(s.uniforms,probeFields,{lifeResponse:fillResponse,lifeNight});
        s.vertexShader='varying vec3 vLifeProbe;\n'+s.vertexShader.replace('#include <project_vertex>',projectionVertex);
        let extra='';
        if(polished){
          s.uniforms.lifeMirror={value:mirrorAtlas};s.uniforms.lifeRooms={value:mirrorRooms};

          extra='uniform sampler2D lifeMirror;\nuniform highp sampler2D lifeRooms;\n';
        }
        s.fragmentShader=extra+(directional?'uniform highp sampler3D roomFlux;\n':'')+'uniform highp sampler3D lifeProbe;\nuniform float lifeNight;\nuniform float lifeResponse;\nvarying vec3 vLifeProbe;\n'+
          s.fragmentShader.replace('#include <aomap_fragment>',projectionFragment+(polished?reflectionCode(windowed,key):''));
      } else {
        s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
          '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * lifeFill;');
      }
      if(windowed)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        float edge=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);
        diffuseColor.a=mix(diffuseColor.a*.69,.74,edge);
        outgoingLight+=vec3(.035,.055,.083)*edge;
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=> (directional?'transfer3-':'grid-')+'life_volume_v7_'+(['deepWindow','curtainWindow','evening'].includes(key)?'glazed-':'')+(key==='meal'?'plate':key==='traySteel'?'pass':'')+(key==='mahogany'?'M':UVwood.has(key)?'W':variableFinish.has(key)?'V':metreUV.has(key)?'R':'A')+(useMap?1:0)+(windowed?1:0)+(polished?(key==='aluminium'?2:1):0);
    if(night!==bounce)nights.push(t=>{gain.value=lerp(bounce,night,t);});
  }

  // All drawing coordinates use physical repeating lengths, except packed
  // atlases for labels and the book spines.
  function canvas(w,h) {
    if (typeof document === 'undefined' && typeof OffscreenCanvas === 'undefined') return null;
    const el = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(w,h);
    el.width=w; el.height=h;
    return el.getContext('2d');
  }
  function map(ctx, periodX = 0, periodY = 0, alpha = false) {
    if (!ctx) return null;
    const tex = new T.CanvasTexture(ctx.canvas);
    if (periodX && periodY) {
      tex.wrapS=tex.wrapT=T.RepeatWrapping;
      tex.repeat.set(1/periodX, 1/periodY);
    }
    if (!alpha) tex.colorSpace=T.SRGBColorSpace;
    tex.anisotropy=4;
    textures.add(tex);
    return tex;
  }
  function paintRect(c, col, x, y, w, h) { c.fillStyle=col; c.fillRect(x,y,w,h); }
  function line(c, col, x0,y0,x1,y1,width=1) {
    c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
  }
  function dot(c, col, x,y,r) { c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill(); }
  function noise(ctx, amount, salt=293) {
    const {width:w,height:h}=ctx.canvas, pixels=ctx.getImageData(0,0,w,h), d=pixels.data;
    let s=salt;
    for (let i=0;i<d.length;i+=4) {
      s=Math.imul(s,1664525)+1013904223>>>0;
      const dv=(s/4294967296-.5)*amount;
      d[i]+=dv; d[i+1]+=dv; d[i+2]+=dv;
    }
    ctx.putImageData(pixels,0,0);
  }
  function surfaceMap(kind) {
    const n=kind==='mesh'?128:(kind==='ivy'?256:512), c=canvas(n,n);
    if (!c) return null;
    const base=seed;
    seed=1191+kind.length;
    let period=[4.8,4.8];
    if (kind==='panel') {
      // Vertical fibre-cement rainscreen boards with butt joints and four
      // fasteners per course. Tiled offsets carry across adjoining panels.
      const cols=[0,61,131,164,231,289,341,412,481,512];
      paintRect(c,'#584a47',0,0,n,n);
      for (let i=0;i<cols.length-1;i++) {
        const x=cols[i], w=cols[i+1]-x;
        let y=0;
        while(y<n) {
          let h=pick([94,112,145,176,197,219,255]);
          if (n-y<h+63) h=n-y;
          const v=rand(232,255)|0;
          paintRect(c,'rgb('+v+','+(v-3)+','+(v-6)+')',x+.55,y+.5,w-1.05,h-1.05);
          line(c,'#fff8',x+.7,y+.7,x+w-.5,y+.7,.7);
          line(c,'#775d4930',x+1,y+1,x+1,y+h,1.5);
          for(let a of [x+2.4,x+w-2.4])for(let b of [y+3.2,y+h-3.2]) {
            dot(c,'#fff9',a,b+.45,.85);dot(c,'#715d52',a,b,.74);
          }
          y+=h;
        }
      }
      noise(c,13); period=[3.8,3.8];
    } else if(kind==='floor'||kind==='carpet'||kind==='ceiling') {
      const fabric=kind==='carpet', side=fabric?64:128;
      paintRect(c,fabric?'#aea9a0':'#b9b7b1',0,0,n,n);
      for(let x=0;x<n;x+=side)for(let y=0;y<n;y+=side) {
        const v=rand(237,253)|0;
        paintRect(c,'rgb('+v+','+v+','+v+')',x,y,side-(fabric?.55:.9),side-(fabric?.55:.9));
        if(fabric)for(let j=0;j<side;j++) {
          const hv=((x/side+y/side)%2)===1;
          paintRect(c,'rgba(44,36,35,'+rand(.013,.104)+')',hv?x:x+j,hv?y+j:y,hv?side:1,hv?1:side);
        }
      }
      noise(c,fabric?39:kind==='floor'?10:5);
      period=fabric?[4,4]:[3.6,3.6];
    } else if(kind==='wood') {
      const plankW=32;
      for(let x=0;x<n;x+=plankW) {
        const hue=rand(-16,6);
        paintRect(c,'rgb(249,'+(248+hue)+','+(237+hue)+')',x,0,plankW,n);
        for(let i=0;i<27;i++) {
          let a=rand(x,x+plankW), b=rand(-90,n);
          line(c,'rgba(78,42,14,'+rand(.022,.10)+')',a,b,a+rand(-.7,.7),b+rand(16,147),rand(.5,1.7));
        }
        line(c,'#86694847',x,0,x,n,.8);
      }
      noise(c,12); period=[1.65,2.4];
    } else if(kind==='mesh') {
      c.clearRect(0,0,n,n);
      // Dark edge and silver top surface keep the folded steel grating
      // readable at grazing angles without thousands of individual bars.
      for(let i=0;i<n;i+=32) {
        paintRect(c,'#7f8384',i,0,5.5,n);
        paintRect(c,'#f5f5ee',i+1,0,3.5,n);
        paintRect(c,'#85878a',0,i,n,6);
        paintRect(c,'#f9f9f1',0,i,n,3.8);
      }
      period=[.152,.152];
    } else if(kind==='pebbles') {
      paintRect(c,'#7b7976',0,0,n,n);
      for(let i=0;i<5300;i++) {
        const x=rand(0,n), y=rand(0,n), r=rand(2.3,7), ry=rand(.54,1)*r;
        const v=rand(173,255)|0;
        c.save();c.translate(x,y);c.rotate(rand(0,PI));c.scale(r,ry);
        const gd=c.createRadialGradient(-.28,-.29,.05,0,0,1);
        gd.addColorStop(0,'rgb('+v+','+(v-1)+','+(v-5)+')');gd.addColorStop(.7,'rgb('+(v-18)+','+(v-21)+','+(v-27)+')');gd.addColorStop(1,'#77746f');
        dot(c,gd,0,0,1);c.restore();
      }
      noise(c,10);period=[1.9,1.9];
    } else if(kind==='acoustic') {
      paintRect(c,'#dddcd9',0,0,n,n);
      for(let i=0;i<n;i+=6)for(let j=0;j<n;j+=6) {
        dot(c,'#777977',i+(j%12===0?0:3),j,1.7);
      }
      for(let i=0;i<n;i+=256){
        paintRect(c,'#afafb0',i,0,1.4,n);
        paintRect(c,'#afafb0',0,i,n,1.4);
        paintRect(c,'#eeeeec',i+1.7,0,1.4,n);
      }
      period=[2.4,2.4];
    } else if(kind==='ivy') {
      const g=c.createLinearGradient(0,0,n,0);
      g.addColorStop(0,'#b8cf78');g.addColorStop(.5,'#ebf6b7');g.addColorStop(.51,'#c7d484');g.addColorStop(1,'#f0f4a2');
      c.fillStyle=g;
      c.beginPath();c.moveTo(128,251);
      c.bezierCurveTo(76,220,-16,76,128,7); c.bezierCurveTo(260,60,206,211,128,251);
      c.fill();line(c,'#ecffc1',128,250,128,18,1.4);
      for(let i=0;i<12;i++)for(let dir of [-1,1]) {
        const y=224-i*15;
        line(c,'#eeffcf99',128,y,128+dir*Math.sin((i+2)/15*PI)*47,y-31,1);
      }
      period=[0,0];
    } else if(kind==='shadow') {
      const g=c.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.5);
      g.addColorStop(0,'rgba(0,0,0,.8)');
      g.addColorStop(.45,'rgba(0,0,0,.45)'); g.addColorStop(1,'rgba(0,0,0,0)');
      paintRect(c,g,0,0,n,n);period=[0,0];
    }
    seed=base;
    return map(c,...period);
  }
  const mat = {};
  function standard(key, parameters={}, bounce=.07, night=bounce) {
    const m = new T.MeshStandardMaterial({name:'Life · '+key, vertexColors:true, roughness:.67, metalness:0, ...parameters});
    lightMaterial(m,key,bounce,night);
    m.side = parameters.side ?? T.DoubleSide;
    materials.add(m); mat[key]=m; return m;
  }
  const steel = standard('aluminium',{roughness:.42,metalness:.28},.035,.065);
  standard('stone',{roughness:.74},.04,.08);
  standard('metal',{roughness:.39,metalness:.35},.12,.22);
  standard('inside',{roughness:.62},.26,.42);
  standard('paper',{roughness:.9},.28,.4);
  standard('panel',{roughness:.76,map:surfaceMap('panel')},.14,.33);
  standard('floor',{roughness:.46,map:surfaceMap('floor')},.11,.22);
  standard('tiles',{roughness:.35,map:mat.floor.map},.19,.34);
  standard('carpet',{roughness:.97,map:surfaceMap('carpet')},.25,.35);
  standard('oak',{roughness:.6,map:surfaceMap('wood')},.21,.35);
  standard('mesh',{roughness:.5,map:surfaceMap('mesh'),metalness:.24,alphaTest:.015,transparent:true,depthWrite:false,forceSinglePass:true},.09,.18);
  standard('ceiling',{roughness:.81,map:surfaceMap('ceiling')},.28,.41);
  standard('acoustic',{roughness:.77,map:surfaceMap('acoustic')},.26,.39);
  standard('pebbles',{roughness:.79,map:surfaceMap('pebbles')},.12,.14);
  standard('green',{roughness:.66},.15,.15);
  standard('leaf',{roughness:.65,map:surfaceMap('ivy'),alphaTest:.5},.13,.19);
  for(const [key,alpha,metal,rough] of [['skin',.47,.42,.18],['glass',.23,.23,.13],['courtGlass',.516,.337,.088]]) {
    const m=standard(key,{roughness:rough,metalness:metal,opacity:alpha,transparent:true,depthWrite:false},.045,.17);
    m.forceSinglePass=true;
  }
  standard('light',{roughness:1},1.35,2.25);
  standard('screen',{roughness:.28},.75,1.0);
  const shadowMat=mat.ao=new T.MeshBasicMaterial({name:'Life · contact shade',color:0xffffff,vertexColors:true,map:surfaceMap('shadow'),transparent:true,opacity:.52,depthWrite:false,side:T.DoubleSide});
  shadowMat.forceSinglePass=true;materials.add(shadowMat);

  const MARBLE='#e2ddd3', POST='#c9c5bb', SEALED='#4d555a', IRON='#374246', CREAM='#faf5e8';
  const MAPLE='#e5b681', SAND='#e7cea4', BEECH='#d5945d', WARM='#da975c', FROST='#a1bec5';
  function imageMap(file,linear=false) {
    if(!assets?.[file]||typeof document==='undefined')return null;
    const tex=new T.TextureLoader().load(assets[file]);
    tex.anisotropy=8;
    if(!linear)tex.colorSpace=T.SRGBColorSpace;
    textures.add(tex);return tex;
  }
  function joineryMap(kind){
    const n=kind==='maple'?1024:512,c=canvas(n,n);
    if(!c)return null;
    const prev=seed;let period=[3.6,3.6];
    if(kind==='maple'){
      // Staggered slip-matched veneer and pale, feathery grain lines.
      paintRect(c,'#bfaa8c',0,0,n,n);
      for(let x=0;x<n;x+=64){
        let j=0;
        for(let y=-rand(80,450);y<n;){
          const h=Math.round(rand(295,590)),v=rand(232,254)|0;
          paintRect(c,'rgb('+v+','+(v-2)+','+(v-rand(2,9))+')',x+.3,y+.3,63.35,h-.65);
          for(let i=0;i<33;i++){
            const xx=x+rand(1,62),yy=y+rand(-12,h),q=rand(9,117),d=rand(-1.5,1.5);
            c.strokeStyle='rgba(110,61,26,'+rand(.015,.085)+')';
            c.lineWidth=rand(.46,2.1);c.beginPath();c.moveTo(xx,yy);
            c.bezierCurveTo(xx+d,yy+.31*q,xx-d*.5,yy+.83*q,xx+d,yy+q);
            c.stroke();
          }
          if(j%3===0){
            const xx=x+rand(15,44),yy=y+rand(50,h-40);
            for(let i=0;i<7;i++){
              c.strokeStyle='rgba(133,87,52,'+rand(.02,.09)+')';c.lineWidth=.85;
              c.beginPath();c.ellipse(xx,yy,1+i,12+i*6,.012,0,TAU);c.stroke();
            }
          }
          line(c,'#fff8',x+.68,y+.8,x+.68,y+h-.7,.62);
          j++;y+=h;
        }
      }
      noise(c,8);period=[2.16,2.16];
    } else if(kind==='travertine'){
      paintRect(c,'#8f8b84',0,0,n,n);
      for(let x=0;x<n;x+=128)for(let y=0;y<n;y+=128){
        const t=rand(241,255)|0;
        paintRect(c,'rgb('+t+','+t+','+(t-3)+')',x+.75,y+.65,126.68,126.68);
        line(c,'#ffffff',x+1.28,y+1.28,x+126,y+1.28,.98);
        line(c,'#6f605250',x+1.32,y+126.8,x+126,y+126.8,.72);
        for(let k=0;k<94;k++){
          const xx=rand(x+1,x+115),yy=rand(y+1,y+126);
          line(c,'rgba(108,84,60,'+rand(.014,.084)+')',xx,yy,xx+rand(.45,8.7),yy+rand(-.4,.4),rand(.4,1.7));
        }
      }
      noise(c,12);period=[3.48,2.90];
    } else if(kind==='pavers'){
      paintRect(c,'#89857d',0,0,n,n);
      for(let x=0;x<n;x+=64)for(let y=-64*(x%128?1:0);y<n;y+=128){
        const t=rand(211,244)|0;
        paintRect(c,'rgb('+t+','+t+','+(t+3)+')',x+.75,y+.65,62.65,126.65);
        line(c,'#eee8',x+1.38,y+1.3,x+1.38,y+126,.86);
      }
      noise(c,32);period=[2.637,2.637];
    } else if(kind==='frost'){
      for(let y=0;y<n;y++){
        const t=y/n;
        const alpha=.055+.76*clamp((t-.3)*16)*clamp((.928-t)*15);
        paintRect(c,'rgba(245,249,250,'+alpha+')',0,y,n,1);
      }
      noise(c,4);period=[0,0];
    } else if(kind==='fabric'){
      paintRect(c,'#f4f4ee',0,0,n,n);
      for(let i=0;i<n;i+=4){
        line(c,'#77665570',i,0,i,n,1.2);
        line(c,'#594d433e',0,i,n,i,1.5);
      }
      noise(c,20);period=[1,1];
    }
    seed=prev;
    return map(c,...period);
  }
  const mapleTex=joineryMap('maple'), stoneTex=joineryMap('travertine'), pavers=joineryMap('pavers');
  standard('parquet',{map:mapleTex,roughness:.38,bumpMap:mapleTex,bumpScale:.004},.28,.39);
  standard('clad',{map:stoneTex,bumpMap:stoneTex,bumpScale:.004,roughness:.69},.07,.14);
  standard('paving',{map:pavers,bumpMap:pavers,bumpScale:.0054,roughness:.78},.068,.09);
  standard('cloth',{map:joineryMap('fabric'),roughness:.86},.285,.38);
  standard('frost',{map:joineryMap('frost'),roughness:.44,transparent:true,depthWrite:false,forceSinglePass:true},.15,.22);
  standard('slot',{roughness:.5},.73,1.63);
  standard('vision',{roughness:.22,metalness:.37},.035,.22);
  function ringPendant(x,ceilingH,z,r=.5,drop=.79,fixture='#ad905d') {
    const h=ceilingH-drop;
    function template(name,depth){
      if(protos.has(name))return;
      const pts=[new T.Vector2(.957,-depth/2),new T.Vector2(1,-depth/2),new T.Vector2(1,depth/2),new T.Vector2(.957,depth/2),new T.Vector2(.957,-depth/2)];
      const g=new T.LatheGeometry(pts,44);
      g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
      protos.set(name,g);
    }
    template('pendant',1);
    stamp('pendant','metal',fixture,x,h,z,r,.037,r);
    stamp('pendant','light','#fff4dc',x,h-.024,z,r*.997,.017,r*.997);
    cylinder(x,ceilingH-.019,z,.086,.036,'metal',fixture,false,16);
    for(let j=0;j<3;j++){
      const u=Math.cos(j*TAU/3),v=Math.sin(j*TAU/3);
      bar([x+.055*u,ceilingH-.02,z+.055*v],[x+r*.982*u,h+.02,z+r*.982*v],.0024,'metal','#877c68',5);
    }
  }
  function spot(x,h,z,d=.103){
    cylinder(x,h-.006,z,d*.57,.014,'metal','#776f62',false,12);
    cylinder(x,h-.014,z,d*.49,.006,'light','#fff4df',false,12);
  }
  function vents(a,b,h,w=.132){
    const u=unit(a,b),v=left(u),n=Math.round(len(a,b)/.77);
    strip(a,b,h-.009,h+.01,w,'metal','#564d48');
    for(const k of [-.43,-.16,.16,.43])strip(offset(a,v,k*w),offset(b,v,k*w),h-.016,h-.01,.016,'metal','#d2cdc4');
    for(let i=1;i<n;i++) {
      const p=mix2(a,b,i/n);
      strip(offset(p,v,-w/2),offset(p,v,w/2),h-.016,h-.01,.017,'metal',STEEL);
    }
  }

  // The prefunction areas use randomly staggered limestone pavers. A separate
  // micro-map carries the mottled pattern of the conference and theatre carpet.
  function mineralTile(){
    const n=1024,c=canvas(n,n);if(!c)return null;
    const old=seed;
    paintRect(c,'#887f75',0,0,n,n);
    for(let row=0;row<12;row++) {
      const ht=n/12,y=row*ht;
      let off=-[.33,0,.66][row%3]*n/8;
      for(let i=0;i<8;i++,off+=n/8){
        const v=rand(211,252)|0;
        for(const x of [off,off+n]){
          if(x>n)continue;
          paintRect(c,'rgb('+(v+2)+','+v+','+(v-3)+')',x+.49,y+.45,n/8-.88,ht-.8);
          line(c,'#fffcf573',x+.79,y+.81,x+n/8-.54,y+.81,.74);
          for(let k=0;k<97;k++){
            let u=x+rand(2,n/8-8),v=y+rand(1,ht-2);
            line(c,'rgba(106,99,87,'+rand(.008,.072)+')',u,v,u+rand(.6,9),v+rand(-.8,.6),rand(.4,1.8));
          }
        }
      }
    }
    noise(c,10);seed=old;
    return map(c,6.21,6.21);
  }
  function cloudCarpet(){
    const n=512,c=canvas(n,n);if(!c)return null;
    const old=seed;
    paintRect(c,'#c3beb7',0,0,n,n);
    for(let k=0;k<5;k++){
      const cells=8*2**k;
      const f=canvas(cells,cells);
      const scatter=rand(17,32);
      for(let x=0;x<cells;x++)for(let y=0;y<cells;y++){
        const v=rand(112-scatter,250)|0;
        paintRect(f,'rgb('+v+','+(v+rand(-12,4))+','+(v+rand(-19,10))+')',x,y,1,1);
      }
      c.globalAlpha=.38-k*.019;c.drawImage(f.canvas,0,0,n,n);
    }
    c.globalAlpha=1;
    for(let i=0;i<4700;i++){
      const x=rand(0,n),y=rand(0,n);
      line(c,random()>.48?'#ffffff24':'#442a2828',x,y,x+rand(-1,1),y+rand(.4,2.5),.75);
    }
    noise(c,46);seed=old;return map(c,2.912,2.912);
  }
  function textile() {
    const c=canvas(256,256);if(!c)return null;
    const old=seed;
    paintRect(c,'#fefdfc',0,0,256,256);
    for(let i=0;i<256;i+=2){
      line(c,'#522a1316',0,i,256,i,1);
      line(c,'#44221012',i,0,i,256,1);
    }
    noise(c,27);seed=old;return map(c,.451,.451);
  }
  const ashTile=mineralTile(),brocade=cloudCarpet(),velour=textile();
  const smoked='#43585b',milk='#d8dedf',pearl='#eeeae3',snow='#f3f0e8',ginger='#c59456';
  const anod='#a5a9aa',lobbyPave='#c7c4bd',acousticWood='#bd8e61',copper='#a9653a',patina='#36332d';
  standard('lobby',{map:ashTile,bumpMap:ashTile,bumpScale:.0045,roughness:.303},.15,.32);
  standard('jacquard',{map:brocade,bumpMap:brocade,bumpScale:.0026,roughness:.973},.289,.37);
  standard('velvet',{map:velour,roughness:.95},.216,.343);
  standard('pearl',{roughness:.51,metalness:.093},.119,.158);
  standard('cove',{roughness:.497},1.46,2.24);
  standard('flag',{roughness:.465,metalness:.16},.28,.59);
  standard('bluepane',{roughness:.192,transparent:true,opacity:.551,metalness:.329,forceSinglePass:true,depthWrite:false},.056,.09);
  standard('proscenium',{map:mapleTex,bumpMap:mapleTex,bumpScale:.0026,roughness:.363},.219,.34);
  standard('flame',{roughness:.59},1.82,2.22);
  standard('pool',{roughness:.397},.516,.933);

  // A table is 1.316 m along the grain, but a handle is only 15 cm.
  // A single UV square on all six faces would stretch them both. Emit metric
  // coordinates in the CPU-merged runs, with the same transform in the GPU
  // instance shader for runs that keep their per-instance matrix.
  const metreUV=new Set(['oak','mahogany','traySteel','metal','aluminium','inside','clad','paving','parquet','pearl','lobby','tiles','ceiling','cloth','floor']);
  const UVwood=new Set(['oak','mahogany']);
  const variableFinish=new Set(['oak','mahogany','traySteel','metal','aluminium','inside','pearl']);
  function metricFrame(key,a,b,c,point){
    const dx=point.x,dy=point.y,dz=point.z;
    return [a,b,c,variableFinish.has(key)?dx*.93+dz*.32:0,variableFinish.has(key)?dy*.97-dz*.72:0,UVwood.has(key)];
  }
  function faceUV(q,frame,attr,t){
    if(!frame){q.u.push(attr.uv.getX(t),attr.uv.getY(t));return;}
    const [a,b,c,du,dv,long]=frame;
    const ux=Math.abs(attr.normal.getX(t))>.501?c:a,vy=Math.abs(attr.normal.getY(t))>.501?c:b;
    const u=ux*attr.uv.getX(t),v=vy*attr.uv.getY(t);
    if(long&&ux>vy)q.u.push(v+du,u+dv);
    else q.u.push(u+du,v+dv);
  }
  function fixtureFinish(shader,key,m){
    const name=key==='mahogany';
    if(metreUV.has(key)&&m.map){
      shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      #ifdef USE_INSTANCING
         vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
         vec2 side=vec2(abs(normal.x)>.501?extent.z:extent.x,abs(normal.y)>.501?extent.z:extent.y);
         vec2 param=uv*side;
         ${UVwood.has(key)?'if(side.x>side.y)param=param.yx;':''}
         ${variableFinish.has(key)?'param+=instanceMatrix[3].xy*vec2(.93,.97)+instanceMatrix[3].z*vec2(.32,-.72);':''}
         #ifdef USE_MAP
           vMapUv=(mapTransform*vec3(param,1.)).xy;
         #endif
         #ifdef USE_BUMPMAP
           vBumpMapUv=(bumpMapTransform*vec3(param,1.)).xy;
         #endif
         #ifdef USE_ROUGHNESSMAP
           vRoughnessMapUv=(roughnessMapTransform*vec3(param,1.)).xy;
         #endif
      #endif
      `);
    }
    if(name && mahoganyMap){
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 veneer=texture2D(map,vMapUv).rgb;
        float grain=clamp(.517+dot(veneer,vec3(10.3,8.3,6.2)),.493,1.563);
        diffuseColor.rgb*=grain*vec3(1.065,1.032,1.);
      `);
    }
  }
  function speckle(type){
    const cell=512,c=canvas(cell,cell);if(!c)return null;
    const old=seed;seed=type===0?232435:234114;
    if(type===1) {
      paintRect(c,'#f5f5f4',0,0,cell,cell);
      for(let j=0;j<512;j++){
        const a=rand(225,255)|0;
        paintRect(c,'rgb('+a+','+a+','+(a+1)+')',0,j,cell,1);
      }
      for(let i=0;i<700;i++){
        const x=rand(-17,512),y=rand(0,512);
        line(c,'rgba(64,67,68,'+rand(.02,.12)+')',x,y,x+rand(5,33),y+rand(-.1,.1),rand(.43,1.04));
      }
      noise(c,11);
    }else{
      paintRect(c,'#ffffff',0,0,cell,cell);
      for(const [n,a]of [[6,.36],[17,.234],[31,.327],[71,.253],[147,.143]]){
        const block=canvas(n,n);
        for(let y=0;y<n;y++)for(let x=0;x<n;x++){
          const t=rand(231,259)|0;
          paintRect(block,'rgb('+t+','+t+','+(t-1)+')',x,y,1,1);
        }
        c.globalAlpha=a;c.drawImage(block.canvas,0,0,cell,cell);
      }
      c.globalAlpha=1;
      noise(c,8);
      for(let j=0;j<922;j++){
        const x=rand(.12,511.9),y=rand(.12,511.9);
        dot(c,'#fafafae6',x,y+.66,.56);
        dot(c,'#77705d28',x,y,.52);
      }
    }
    seed=old;
    return map(c,type?.77:1.48,type?.493:1.48);
  }
  const millFinish=speckle(1),eggshell=speckle(0);
  for(const key of ['metal','aluminium','pearl']){
    Object.assign(mat[key],{map:millFinish,roughnessMap:millFinish,roughness:key==='pearl'?.554:.491});
  }
  Object.assign(mat.inside,{map:eggshell,bumpMap:eggshell,bumpScale:.00052,roughness:.72});
  const mahoganyMap=imageMap('wood.jpg');
  if(mahoganyMap){
    mahoganyMap.wrapS=mahoganyMap.wrapT=T.RepeatWrapping;
    mahoganyMap.repeat.set(1/1.015,1/1.731);
  }
  standard('mahogany',{map:mahoganyMap||mat.oak.map,roughness:.342,metalness:.019},.194,.288);

  const chalk='#eeebe5',endTile='#e9e6df',creamGold='#ddb784',coreOrange='#ba5735',chrome='#4c5659';
  const brightGrey='#868d8c',glassPalette=['#94abb4','#889fac','#92a7b1','#97aeb6','#bbc3c3','#7f96a6','#7d919f'];
  function roomMap(open=false){
    const c=canvas(512,512);if(!c)return null;
    const prev=seed;
    const gradient=c.createLinearGradient(0,0,0,512);
    for(const [offset,v] of [[0,'#8c908b'],[.09,'#bfc6ce'],[.17,'#edece7'],[.73,'#d7d1c1'],[.79,'#848681'],[.94,'#9b9e9b'],[1,'#535755']])gradient.addColorStop(offset,v);
    paintRect(c,gradient,0,0,512,512);
    if(open){
      paintRect(c,'#808383',15,60,480,337);
      paintRect(c,'#bebbb3',25,102,407,275);
      paintRect(c,'#eef4ef',68,133,228,167);
      paintRect(c,'#b6beb8',71,141,198,143);
      paintRect(c,'#68645d',147,235,96,71);
      paintRect(c,'#dbd2bf',55,298,361,12);
      paintRect(c,'#5f5d58',328,334,90,90);
      for(const x of [91,227,391])paintRect(c,'#ede7cd',x,55,73,9);
      for(const x of [12,25,394,457,482])paintRect(c,'#d7d6cdb0',x,53,23,435);
    } else for(let x=0;x<512;x++){
      const v=Math.sin(x*.184)+.3*Math.sin(x*.216)+.2*Math.sin(x*.381);
      paintRect(c,v<0?'rgba(35,48,45,'+(-.27*v)+')':'rgba(255,251,239,'+(.48*v)+')',x,66,1,391);
    }
    for(let i=0;i<=4;i++){
      const x=i*128;
      paintRect(c,'#393c3f',x-4,0,8,512);paintRect(c,'#5c6165',x-3,0,1,512);
    }
    for(const y of [0,71,315,511])paintRect(c,'#404548',0,y-3,512,6);
    for(const x of [5,133,262,391])line(c,'#ffffffb9',x,75,x,310,1.9);
    const shade=c.createLinearGradient(0,0,0,156);
    shade.addColorStop(0,'#15171997');shade.addColorStop(1,'#171a1c00');
    paintRect(c,shade,0,0,512,156);
    noise(c,7);seed=prev;
    return map(c);
  }
  function metalFence(type=0){
    const c=canvas(512,208);if(!c)return null;
    if(type===1){
      paintRect(c,'#c5cfca',0,0,512,208);
      c.globalCompositeOperation='destination-out';
      for(let j=3;j<202;j+=11) for(let i=0;i<512;i+=19){
        const x=i+((j/11|0)%2?9:0);
        c.beginPath();c.ellipse(x,j,7.6,3.61,0,0,TAU);c.fill();
      }
      c.globalCompositeOperation='source-over';
    } else for(let j=0;j<12;j++){
      const y=j*17.2;
      paintRect(c,'#949899',0,y,512,8);
      paintRect(c,'#f3f3f3',0,y,512,2);
    }
    for(let i=0;i<5;i++)paintRect(c,'#c5c6c5',i*128-3,0,6,208);
    for(const y of [0,201])paintRect(c,'#e8e9e9',0,y,512,7);
    return map(c);
  }
  function roomCard(type){
    const c=canvas(512,256);if(!c)return null;
    const shared=type===10,gold=type===11;
    const p=(x,y,w,h,col)=>paintRect(c,col,x,y,w,h);
    p(0,0,512,256,'#25313a');
    for(let i=0;i<8;i++){
      p(0+i*64,28,61,114,i%3===1?'#576876':'#62727c');
      p(0+i*64,145,61,96,i%3===1?'#373e4a':'#484f57');
      p(0+i*64,63,61,3,'#25292d');
    }
    let grad=c.createLinearGradient(0,0,0,162);
    grad.addColorStop(0,'#141819e6');grad.addColorStop(.48,'#252f3624');grad.addColorStop(1,'#1c212900');
    p(0,0,512,176,grad);
    p(0,240,512,16,shared?'#5c6770':'#d8d7cf');
    p(0,145,512,94,'#20283188');
    for(let i=0;i<12;i++)p(0,147+i*8,512,4,'#343c41');
    for(let i=0;i<=8;i++)p(64*i-1,142,3,98,'#5c656a');
    p(0,141,512,5,shared?'#747e84':'#414d51');
    if(!shared) {
      p(0,0,8,252,'#dfdeda');p(503,0,9,252,'#dfdeda');
      p(170,0,172,250,'#332d2648');
      p(177,5,158,242,gold?'#daa160':'#e0dfdc');p(179,7,151,4,gold?'#f0c67f':'#f5f4f1');
      p(177,248,158,8,'#525352');
      p(168,5,9,228,gold?'#a66739':'#b85949');p(335,5,6,228,gold?'#a96b37':'#b46d5b');
    }else{
      p(250,0,13,143,'#dbdbd7');p(4,138,503,6,'#939fa3');
      for(const i of [63,443]){p(i-30,0,60,140,'#888c89');p(i-27,0,54,140,'#454a4c');}
    }
    const tex=map(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;
    return tex;
  }
  const shutter=roomMap(false),openRoom=roomMap(true);
  standard('curtainWindow',{roughness:.3,metalness:.37,map:shutter},.042,.065);
  standard('deepWindow',{roughness:.285,metalness:.41,map:openRoom},.038,.061);
  standard('evening',{roughness:.355,metalness:.32,map:shutter},.045,1.55);
  standard('louverRail',{roughness:.48,map:metalFence(0),metalness:.23,alphaTest:.28,alphaToCoverage:true},.066,.14);
  standard('punchedRail',{roughness:.5,map:metalFence(1),metalness:.25,alphaTest:.4,alphaToCoverage:true},.057,.12);
  for(const n of [10,11,13]){
    const m=standard('distant'+n,{map:roomCard(n),roughness:.47,metalness:.12},.046,.065);
    const old=m.onBeforeCompile;
    m.onBeforeCompile=s=>{
      old(s);s.uniforms.lifeNight=lifeNight;
      s.fragmentShader='uniform float lifeNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
        vec2 uvCard=fract(vMapUv);
        float roomID=dot(floor(vMapUv*vec2(2.,1.)),vec2(31.191,13.313));
        float nightWindow=step(.67,fract(sin(roomID)*18177.493));
        float insideRoom=step(uvCard.y,.811)*step(.397,uvCard.y)*step(.123,diffuseColor.b)*${n===10?'1.':'step(.181,abs(uvCard.x-.5))'};
        outgoingLight+=lifeNight*nightWindow*insideRoom*vec3(.388,.267,.145);
        #include <opaque_fragment>
      `);
    };
    m.customProgramCacheKey=()=>'districtHaze'+n;
  }

  // Render batches are grouped by zone & material. Physics uses one simplified
  // upright mesh per building and a separate hinge for each operable leaf.
  const buckets=new Map(), stock=new Map(), protos=new Map();
  const collision={p:[],i:[]}, proxyStats={groups:0,triangles:0,instances:0};
  const IDENTITY_UV=[[0,0],[1,0],[1,1],[0,1]];
  function batch(key) {
    const id=zone+'|'+key;
    let b=buckets.get(id);
    if(!b){b={zone,key,p:[],n:[],c:[],u:[],i:[]};buckets.set(id,b);}
    return b;
  }
  function normal(a,b,c) {
    const ax=b[0]-a[0], ay=b[1]-a[1], az=b[2]-a[2], bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
    const x=ay*bz-az*by, y=az*bx-ax*bz, z=ax*by-ay*bx;
    const d=Math.hypot(x,y,z)||1;
    return [x/d,y/d,z/d];
  }
  function emit(b,p,n,c,uv,k) {
    b.p.push(p[0],p[1],p[2]); b.n.push(n[0],n[1],n[2]);
    b.c.push(c.r*k,c.g*k,c.b*k); b.u.push(uv[0],uv[1]);
  }
  function quad(key, col, a,b,c,d, uv=IDENTITY_UV, gain=null) {
    if (!key) return;
    const q=batch(key), k=q.p.length/3, color0=color(col), n=normal(a,b,c);
    emit(q,a,n,color0,uv[0],gain?gain[0]:1);
    emit(q,b,n,color0,uv[1],gain?gain[1]:1);
    emit(q,c,n,color0,uv[2],gain?gain[2]:1);
    emit(q,d,n,color0,uv[3],gain?gain[3]:1);
    q.i.push(k,k+1,k+2,k,k+2,k+3);
  }
  function tri(key,col,a,b,c,uv=IDENTITY_UV,gain=null) {
    const q=batch(key), k=q.p.length/3, color0=color(col), n=normal(a,b,c);
    emit(q,a,n,color0,uv[0],gain?gain[0]:1);
    emit(q,b,n,color0,uv[1],gain?gain[1]:1);
    emit(q,c,n,color0,uv[2],gain?gain[2]:1);
    q.i.push(k,k+1,k+2);
  }
  function cquad(a,b,c,d,upward=false) {
    const q=collision,k=q.p.length/3;
    q.p.push(...a,...b,...c,...d);
    if(upward && normal(a,b,c)[1]<0) q.i.push(k,k+2,k+1,k,k+3,k+2);
    else q.i.push(k,k+1,k+2,k,k+2,k+3);
  }
  function physicsBlock(shape, y0, y1) {
    const p=collision.p,ii=collision.i, k=p.length/3, n=shape.length;
    let A=shape;
    // CCW in the architectural x,z plan means a downward face in Three.
    if(T.ShapeUtils.isClockWise(shape.map(p=>new T.Vector2(...p)))) A=[...shape].reverse();
    for(const y of [y0,y1])for(const a of A)p.push(a[0],y,a[1]);
    for(let j=1;j<n-1;j++)ii.push(k,k+j,k+j+1,k+n,k+n+j+1,k+n+j);
    for(let j=0;j<n;j++){
      const a=k+j,b=k+(j+1)%n;
      ii.push(a,a+n,b+n,a,b+n,b);
    }
  }
  function collider(x,y,z,w,h,d,yaw=0) {
    const pts=rect(-w*.5,-d*.5,w*.5,d*.5).map(a=>local(x,z,yaw,...a));
    physicsBlock(pts,y-h*.5,y+h*.5);
  }
  function cwall(a,b,y0,y1,width=.12) {
    if(len(a,b)<.001)return;
    const n=left(unit(a,b)), w=width*.5;
    physicsBlock([offset(a,n,-w),offset(b,n,-w),offset(b,n,w),offset(a,n,w)],y0,y1);
  }
  function localForm(a,b,w) {
    const n=left(unit(a,b)),d=w*.5;
    return [offset(a,n,-d),offset(b,n,-d),offset(b,n,d),offset(a,n,d)];
  }
  function flat(points,y,key,col,holes=[],solid=false,downward=false,uvScale=1) {
    if(points.length<3)return;
    const outer=points.map(p=>new T.Vector2(...p));
    const inner=holes.map(h=>h.map(p=>new T.Vector2(...p)));
    const faces=T.ShapeUtils.triangulateShape(outer,inner);
    const verts=outer.concat(...inner);
    const q=key?batch(key):null,k=key?q.p.length/3:0,ci=collision.p.length/3;
    const normal=[0,downward?-1:1,0],rgb=color(col);
    for (const v of verts) {
      const p=[v.x,y,v.y];
      if(q)emit(q,p,normal,rgb,[v.x*uvScale,v.y*uvScale],1);
      if(solid)collision.p.push(...p);
    }
    for (const [a,b,c] of faces) {
      const v=verts[a],w=verts[b],t=verts[c];
      const reverse=(((w.x-v.x)*(t.y-v.y)-(w.y-v.y)*(t.x-v.x))>0)!==downward;
      const l=reverse?c:b,r=reverse?b:c;
      if(q)q.i.push(k+a,k+l,k+r);
      if(solid)collision.i.push(ci+a,ci+l,ci+r);
    }
  }
  function sheet(a,b,y0,y1,key,col,uv=null,gain=null) {
    const W=len(a,b), H=y1-y0;
    if(W<.0001||Math.abs(H)<.0001)return;
    quad(key,col,to3(a,y0),to3(b,y0),to3(b,y1),to3(a,y1),uv??[[0,0],[W,0],[W,H],[0,H]],gain);
  }
  function rim(poly,y0,y1,key,col) {
    for(let i=0;i<poly.length;i++)sheet(poly[i],poly[(i+1)%poly.length],y0,y1,key,col);
  }
  function slab(poly,y,thick,top,col,bottom='ceiling',under=PAINT,holes=[],solid=true,side='stone',edge='#c7c6c3') {
    flat(poly,y,top,col,holes,solid);
    if(thick>0){
      flat(poly,y-thick,bottom,under,holes,false,true);
      for(const loop of [poly,...holes]){
        rim(loop,y-thick,y,side,edge);
        if(solid)for(let i=0;i<loop.length;i++) {
          const a=loop[i],b=loop[(i+1)%loop.length];
          cquad(to3(a,y-thick),to3(a,y),to3(b,y),to3(b,y-thick));
        }
      }
    }
  }
  const matrix=new T.Matrix4(),S=new T.Vector3(),P=new T.Vector3(),Q=new T.Quaternion(),E=new T.Euler();
  function stamp(proto,key,col,x,y,z,w,h,d,yaw=0,pitch=0,roll=0) {
    const id=zone+'|'+proto+'|'+key;
    let b=stock.get(id);
    if(!b){ b={proto,key,zone,m:[],c:[]};stock.set(id,b); }
    if(yaw?.isQuaternion)Q.copy(yaw);
    else Q.setFromEuler(E.set(pitch,yaw,roll,'YXZ'));
    matrix.compose(P.set(x,y,z),Q,S.set(w,h,d));
    const rgb=color(col);
    b.m.push(...matrix.elements);b.c.push(rgb.r,rgb.g,rgb.b);
  }
  function box(x,y,z,w,h,d,key,col,yaw=0,solid=false,pitch=0,roll=0) {
    if(w<=0||h<=0||d<=0)return;
    stamp('box',key,col,x,y,z,w,h,d,yaw,pitch,roll);
    if(solid)collider(x,y,z,w,h,d,yaw);
  }
  function cylinder(x,y,z,r,h,key,col,solid=false,segments=12) {
    stamp('cyl'+segments,key,col,x,y,z,r,h,r);
    if(solid)collider(x,y,z,2*r,h,2*r);
  }
  function bar(a,b,r,key,col,segments=7) {
    const q=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    const D=q.length(); if(D<.0005)return;
    const ori=new T.Quaternion().setFromUnitVectors(V(0,1,0),q.multiplyScalar(1/D));
    stamp('cyl'+segments,key,col,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r,D,r,ori);
  }
  function beam(a,b,h,w,key,col) {
    const q=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]), D=q.length(); if(D<.0005)return;
    const u=-Math.atan2(q.z,q.x), roll=Math.asin(clamp(q.y/D,-1,1));
    stamp('box',key,col,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,D,h,w,u,0,roll);
  }
  function strip(a,b,y0,y1,width,key,col,solid=false) {
    const mid=mix2(a,b,.5); box(mid[0],(y0+y1)*.5,mid[1],len(a,b),y1-y0,width,key,col,rot(a,b),solid);
  }
  function wall(a,b,y0,y1,width,key,col,solid=true,{trim=false,gain=[.68,.68,1,1]}={}) {
    const D=len(a,b);
    if(D<.001)return;
    const p=localForm(a,b,width);
    for(let i=0;i<4;i++)sheet(p[i],p[(i+1)%4],y0,y1,key,col,null,gain);
    quad(key,col,...p.map(q=>to3(q,y1)),[[0,0],[D,0],[D,width],[0,width]]);
    quad(key,col,...p.map(q=>to3(q,y0)),[[0,0],[D,0],[D,width],[0,width]]);
    if(trim)strip(a,b,y0+.01,y0+.085,width+.022,'metal','#777472');
    if(solid)physicsBlock(p,y0,y1);
  }
  function shadow(x,y,z,w,d,yaw=0,density=.72) {
    const pts=rect(-w*.5,-d*.5,w*.5,d*.5).map(q=>to3(local(x,z,yaw,...q),y+.018));
    quad('ao',tint('#555555',1-density),...pts);
  }
  function roundColumn(x,z,y0,y1,r=.34,key='inside',col=PAINT,solid=true) {
    const count=20;
    for(let i=0;i<count;i++) {
      const a=i/count*TAU,b=(i+1)/count*TAU;
      const p=[x+Math.cos(a)*r,z+Math.sin(a)*r],q=[x+Math.cos(b)*r,z+Math.sin(b)*r];
      const u=r*TAU/count*i, w=r*TAU/count, h=y1-y0;
      sheet(p,q,y0,y1,key,col,[[u,0],[u+w,0],[u+w,h],[u,h]],[.68,.68,1,1]);
    }
    cylinder(x,y0+.038,z,r+.015,.076,'metal','#9c9c98',false,18);
    if(solid)collider(x,(y0+y1)*.5,z,1.92*r,y1-y0,1.92*r);
    shadow(x,y0,z,r*5.3,r*5.3);
  }
  function protoGeo(proto) {
    if(protos.has(proto))return protos.get(proto);
    let geo;
    if(proto==='box')geo=new T.BoxGeometry(1,1,1);
    else if(proto.startsWith('cyl'))geo=new T.CylinderGeometry(1,1,1,Number(proto.slice(3)));
    else if(proto==='ball')geo=new T.SphereGeometry(1,10,6);
    else if(proto==='seat')geo=seatGeo(false);
    else if(proto==='back')geo=seatGeo(true);
    else throw Error('Unknown LIFE geometry '+proto);
    if(!geo.attributes.color)geo.setAttribute('color',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
    protos.set(proto,geo);return geo;
  }
  function finishBatches(){
    const shadowsOff=new Set(['leaf','glass','courtGlass','skin','mesh','ao','light','screen','paper','label','library','green']);
    function add(m,zn,key,nt) {
      m.name='Life '+zn+' / '+key;
      m.castShadow=!shadowsOff.has(key)&&/^(structure|shell|plinth|top|skin|roof|walk|forum|frame|station|horizon)/.test(zn);
      m.receiveShadow=key!=='ao' && key!=='light' && key!=='screen';
      if(key==='ao')m.renderOrder=1;
      else if(key==='skin')m.renderOrder=4;
      else if(key==='glass'||key==='courtGlass')m.renderOrder=3;
      if(m.material.transparent)m.castShadow=false;
      getZone(zn).add(m);proxyStats.groups++;proxyStats.triangles+=nt;
    }
    // Fold small runs into an existing static batch. Large arrays remain
    // instanced to keep upload sizes down, especially chairs and brise-soleil.
    const vertex=new T.Vector3(),norm=new T.Vector3(),normalMatrix=new T.Matrix3();
    for(const [id,b] of stock){
      const n=b.m.length/16;
      if(n>96||b.key==='meal'||b.proto.startsWith('panel'))continue;
      const g=protoGeo(b.proto),attr=g.attributes;
      const index=g.index?.array,count=index?.length??attr.position.count;
      if(n*count>5700)continue;
      const save=zone;zone=b.zone;
      const q=batch(b.key);zone=save;
      for(let j=0;j<n;j++){
        matrix.fromArray(b.m,j*16);normalMatrix.getNormalMatrix(matrix);
        const base=q.p.length/3;
        const uv=b.proto==='box'&&metreUV.has(b.key)?(P.setFromMatrixPosition(matrix),S.setFromMatrixScale(matrix),metricFrame(b.key,S.x,S.y,S.z,P)):null;
        for(let t=0;t<attr.position.count;t++){
          vertex.fromBufferAttribute(attr.position,t).applyMatrix4(matrix);
          norm.fromBufferAttribute(attr.normal,t).applyNormalMatrix(normalMatrix);
          q.p.push(vertex.x,vertex.y,vertex.z);q.n.push(norm.x,norm.y,norm.z);
          faceUV(q,uv,attr,t);
          q.c.push(b.c[3*j]*attr.color.getX(t),b.c[3*j+1]*attr.color.getY(t),b.c[3*j+2]*attr.color.getZ(t));
        }
        for(let i=0;i<count;i++)q.i.push(base+(index?index[i]:i));
      }
      stock.delete(id);
    }
    for(const b of buckets.values()){
      if(!b.i.length)continue;
      if(!mat[b.key])throw new Error('Undefined Life material '+b.key);
      const geo=new T.BufferGeometry();
      for(const [attr,k,d] of [['position','p',3],['normal','n',3],['uv','u',2],['color','c',3]]){
        geo.setAttribute(attr,new T.Float32BufferAttribute(b[k],d)); b[k]=null;
      }
      geo.setIndex(b.i);geo.computeBoundingSphere();
      add(new T.Mesh(geo,mat[b.key]),b.zone,b.key,b.i.length/3);b.i=null;
    }
    for(const b of stock.values()){
      if(!mat[b.key])throw new Error('Undefined Life material '+b.key);
      const n=b.m.length/16, g=protoGeo(b.proto), m=new T.InstancedMesh(g,mat[b.key],n);
      m.instanceMatrix.array.set(b.m);
      m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(b.c),3);
      m.computeBoundingSphere();
      add(m,b.zone,b.key,(g.index?.count??g.attributes.position.count)*n/3);
      b.m=null;b.c=null;proxyStats.instances+=n;
    }
    buckets.clear();stock.clear();
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(collision.p,3));geo.setIndex(collision.i);
    geo.computeBoundingBox(); geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));
    mesh.name='Residential District · collision'; mesh.visible=false;
    mesh.position.copy(group.position);mesh.rotation.y=yaw0;mesh.updateMatrixWorld(true);
    colliders.push({mesh});
    proxyStats.collisionTriangles=collision.i.length/3;
    proxyStats.atlasUsage=[labelY/atlasH,labelArea/atlasSize/atlasH];
    group.userData.lifeStatistics=proxyStats;
    collision.p.length=0;collision.i.length=0;
    group.updateMatrixWorld(true);
  }

  const dash=(p,q,y,w,h,key,col,solid)=>strip(p,q,y,y+h,w,key,col,solid);
  function wallRun(path,y0,y1,w,key,col,solid=true,loop=false){
    polySegments(path,(p,q)=>wall(p,q,y0,y1,w,key,col,solid),loop);
  }
  function wallGap(a,b,y0,y1,w,key,col,gaps=[],lowerTrim=null) {
    const L=len(a,b),u=unit(a,b),p=x=>offset(a,u,x);
    let off=0;
    for(const spec of [...gaps,[L,0,0]]){
      const [center,width,h,base=0]=spec,l=center-width*.5,r=center+width*.5;
      if(l-off>.012){
        wall(p(off),p(l),y0,y1,w,key,col);
        if(lowerTrim) strip(p(off),p(l),y0+.01,y0+.119,w+.041,'metal',lowerTrim);
      }
      if(width>0&&h+base<y1-y0)wall(p(l),p(r),y0+h+base,y1,w,key,col);
      if(base>.01)wall(p(l),p(r),y0,y0+base,w,key,col);
      off=r;
    }
  }
  function portal(p,y,yaw,w,h,{col='#a38b76',thick=.233,doorCol='#c8a783',wood=true,leftOpen=true,rightOpen=true,subtitle='',name='',side=1,swing=side,sign=false}={}) {
    const pt=(x,z)=>local(...p,yaw,x,z);
    const block=(x,z,yy,ww,dd,hh,key,c,turn=0,solid=false)=>{
      const t=pt(x,z);box(t[0],y+yy,t[1],ww,hh,dd,key,c,yaw+turn,solid);
    };
    const foot=.076;
    for(const s of [-1,1]){
      block(s*(w/2-.029),0,h/2,.07,thick+.036,h,'metal',col);
      const opened=s<0?leftOpen:rightOpen,d=w*.5-.073,a=yaw+(opened?-s*swing*PI*.486:0);
      const hinge=pt(s*(w*.5-.061),0);
      const c=local(...hinge,a,-s*d*.5,0);
      box(c[0],y+h*.5-.02,c[1],d,h-.061,.068,wood?'oak':'inside',doorCol,a,true);
      box(c[0],y+foot,c[1],d,.118,.079,'aluminium',col,a);
      for (const face of [-1,1]){
        const k=local(...c,a,-s*(d/2-.134),face*.061);
        box(k[0],y+1.047,k[1],.076,.27,.035,'metal',col,a);
        const b=local(...k,a,s*.065,.05*face);
        box(b[0],y+1.047,b[1],.172,.027,.04,'metal',STEEL,a);
      }
    }
    block(0,0,h-.015,w+.07,thick+.036,.087,'metal',col);
    if(name) {
      const c=pt(0,side*(thick*.5+.036));
      textAt(name,c[0],y+h+.275,c[1],Math.min(w*1.019,2.72),.37,yaw+(side<0?PI:0),'#f5ebd9',{sub:subtitle,px:56,bg:'#776652'});
    }
    if(sign) {
      const c=pt(0,-side*(thick*.5+.035));
      exitSign(c,y+h+.146,yaw+(side>0?PI:0));
    }
  }
  function exitSign(p,y,yaw=0,w=.411){
    const k=local(...p,yaw,0,-.023);
    box(k[0],y,k[1],w+.025,.175,.04,'metal','#4b4b43',yaw);
    textAt('安全出口',p[0],y,p[1],w,.15,yaw,'#ffffff',{bg:'#247952',sub:'EXIT',px:52});
  }
  function balustrade(a,b,yA,yB=yA,h=1.12,opts={}){
    const {glass='#83a2a6',rail='#806445',key='glass',solid=true,col='#b39973',pitch=1.417,cast=true}=opts;
    const n=Math.max(1,Math.round(len(a,b)/pitch)),yaw=rot(a,b);
    const at=t=>mix2(a,b,t),level=t=>lerp(yA,yB,t);
    beam(to3(a,yA+h),to3(b,yB+h),.061,.071,'metal',rail);
    beam(to3(a,yA+.073),to3(b,yB+.073),.118,.083,'metal',col);
    for(let i=0;i<n;i++){
      const s=i/n,t=(i+1)/n;
      const k=at(s);
      if(cast){
        box(k[0],level(s)+h*.51,k[1],.029,h-.02,.043,'metal',col,yaw);
        for(const f of [.185,.886])box(k[0],level(s)+h*f,k[1],.09,.054,.085,'aluminium',col,yaw);
      }
      const p=at(s+.012/n),q=at(t-.012/n);
      quad(key,glass,to3(p,level(s)+.064),to3(q,level(t)+.064),to3(q,level(t)+h-.043),to3(p,level(s)+h-.043),IDENTITY_UV,[.71,.71,1,1]);
    }
    if(solid) {
      const n=left(unit(a,b));
      const w=.031,A=offset(a,n,w),B=offset(b,n,w),C=offset(a,n,-w),D=offset(b,n,-w);
      cquad(to3(A,yA-.04),to3(A,yA+h),to3(B,yB+h),to3(B,yB-.04));
      cquad(to3(C,yA-.04),to3(D,yB-.04),to3(D,yB+h),to3(C,yA+h));
      cquad(to3(A,yA+h),to3(B,yB+h),to3(D,yB+h),to3(C,yA+h),true);
    }
  }
  function slopePanel(a0,b0,a1,b1,base,h0,h1,depth,key,col,solid=true){
    const A=to3(a0,h0),B=to3(b0,h0),C=to3(b1,h1),D=to3(a1,h1);
    const u0=to3(a0,h0-depth),v0=to3(b0,h0-depth),u1=to3(a1,h1-depth),v1=to3(b1,h1-depth);
    const uv=[a0,b0,b1,a1];
    quad(key,col,A,B,C,D,uv);quad('inside',base,u0,v0,v1,u1,uv);
    for(const [a,b,c,d] of [[A,B,v0,u0],[B,C,v1,v0],[C,D,u1,v1],[D,A,u0,u1]])quad('inside',base,a,b,c,d);
    if(solid)cquad(A,B,C,D,true);
  }
  function tilePolygon(polygon,key,col,y,offset=.012){
    flat(polygon,y+offset,key,col);
    rim(polygon,y,y+offset,key,col);
  }
  function callout(p,y,yaw,txt,second,w=1.38,h=.34,bg='#705947'){
    const t=local(...p,yaw,0,-.033);
    box(t[0],y,t[1],w+.027,h+.023,.062,'metal',bg,yaw);
    textAt(txt,p[0],y,p[1],w,h,yaw,'#ffffff',{bg,sub:second,px:62});
  }

  // A local bilingual signage atlas. Static lettering is drawn once so there
  // is no dependency on a web font or on a network request at runtime.
  const atlasSize=4096,atlasH=4096,atlas=canvas(atlasSize,atlasH),labels=new Map();
  const cjk='"Noto Sans CJK SC","PingFang SC","Microsoft YaHei","Arial Unicode MS",sans-serif';
  let labelY=3,labelArea=0;
  const signShelves=[];
  const labelMat=standard('label',{map:map(atlas),side:T.FrontSide,roughness:.63,alphaTest:.39},.28,.5);
  function decal(id,w,h,draw) {
    if(labels.has(id))return labels.get(id);
    w=Math.round(w);h=Math.round(h);
    let shelf=null;
    for(const row of signShelves){
      if(row.x+w+3>atlasSize||row.height<h)continue;
      if(!shelf||shelf.height>row.height)shelf=row;
    }
    if(!shelf||shelf.height>Math.max(h*1.36,h+15)){
      const height=Math.ceil(h/8)*8;
      if(labelY+height+2<=atlasH){
        shelf={x:3,y:labelY,height};signShelves.push(shelf);
        labelY+=height+5;
      }
    }
    if(!shelf)throw Error('Life sign atlas full at '+id+' '+Math.round(labelArea/atlasSize/atlasH*100));
    const labelX=shelf.x,v=shelf.y;
    labelArea+=(w+5)*(h+5);shelf.x+=w+5;
    if(atlas){
      atlas.save(); atlas.translate(labelX,v); atlas.beginPath();atlas.rect(0,0,w,h);atlas.clip();
      draw(atlas,w,h);atlas.restore();
    }
    const l=(labelX+.45)/atlasSize,r=(labelX+w-.45)/atlasSize;
    const bot=1-(v+h-.45)/atlasH,top=1-(v+.45)/atlasH;
    const uv=[[l,bot],[r,bot],[r,top],[l,top]];
    labels.set(id,uv);return uv;
  }
  function textUV(text,aspect,bg,weight,px,ink='#ffffff',sub='') {
    const w=clamp(Math.round(aspect*px),36,1000),h=px;
    const cache='t'+[text,bg,px,weight,sub,Math.round(aspect*3),ink].join('|');
    return decal(cache,w,h,(c,s,t)=>{
      if(bg)paintRect(c,bg,0,0,s,t);
      c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=ink;
      c.font=weight+' '+Math.round(t*(sub?.56:bg?.66:.84))+'px '+cjk;
      c.fillText(text,s*.5,t*(sub?.335:.49),s*(bg?.92:.988));
      if(sub) {
        c.font='500 '+Math.round(t*.20)+'px '+cjk;
        c.fillText(sub,s*.5,t*.80,s*.95);
      }
    });
  }
  function atlasPlane(x,y,z,w,h,yaw,uv,col='#ffffff',key='label') {
    sheet(local(x,z,yaw,-w*.5,0),local(x,z,yaw,w*.5,0),y-h*.5,y+h*.5,key,col,uv);
  }
  function textAt(text,x,y,z,w,h,yaw=0,col='#ffffff',settings={}) {
    const {bg=null,weight=600,px=54,sub='',depth=0,ink='#ffffff'}=settings;
    const uv=textUV(text,w/h,bg,weight,px,ink,sub);
    if(depth>0){
      const dir=[Math.sin(yaw),Math.cos(yaw)];
      const p=offset([x,z],dir,-depth);
      atlasPlane(p[0],y-.029,p[1],w,h,yaw,uv,'#614739');
      const b=offset([x,z],dir,-depth*.34);
      atlasPlane(b[0],y-.009,b[1],w,h,yaw,uv,'#7c736b');
    }
    atlasPlane(x,y,z,w,h,yaw,uv,col);
  }

  function flagRailing(a,b,yA,yB=yA,h=1.09,{solid=true,posts=true,rail=true}={}) {
    const L=len(a,b); if(L<.02)return;
    const bottom=.035;
    quad('mesh','#d0d3d4',to3(a,yA+bottom),to3(b,yB+bottom),to3(b,yB+h),to3(a,yA+h),
      [[0,yA+bottom],[L,yB+bottom],[L,yB+h],[0,yA+h]],[.76,.76,1,1]);
    if(rail)beam(to3(a,yA+h),to3(b,yB+h),.045,.055,'metal','#c4c9cc');
    beam(to3(a,yA+.038),to3(b,yB+.038),.067,.041,'metal','#9d9fa1');
    if(posts){
      const count=Math.max(1,Math.round(L/1.8));
      for(let i=0;i<=count;i++){
        const p=mix2(a,b,i/count), y=lerp(yA,yB,i/count);
        box(p[0],y+h*.5,p[1],.04,h,.048,'metal','#b7bdbf',rot(a,b));
      }
    }
    if(solid){
      const n=left(unit(a,b)),p=offset(a,n,-.033),q=offset(b,n,-.033),r=offset(b,n,.033),s=offset(a,n,.033);
      cquad(to3(p,yA-.06),to3(p,yA+h),to3(q,yB+h),to3(q,yB-.06));
      cquad(to3(r,yB-.06),to3(r,yB+h),to3(s,yA+h),to3(s,yA-.06));
      cquad(to3(p,yA+h),to3(q,yB+h),to3(r,yB+h),to3(s,yA+h),true);
    }
  }
  const railRun=(points,y,h=1.09)=>{for(let i=1;i<points.length;i++)flagRailing(points[i-1],points[i],y,y,h);};
  function walkBand(a,b,yA,yB,w,opts={}) {
    const {widthEnd=w,depth=.28,rails=3,key='floor',col=PAVING,edgeKey='stone',edgeCol='#ccccca',treads=0,check=true}=opts;
    const dx=unit(a,b),n=left(dx),L=len(a,b);
    function floorPt(t,s) { return offset(mix2(a,b,t),n,s*lerp(w,widthEnd,t)*.5); }
    const al=floorPt(0,-1),ar=floorPt(0,1),bl=floorPt(1,-1),br=floorPt(1,1);
    if(check)cquad(to3(al,yA),to3(bl,yB),to3(br,yB),to3(ar,yA),true);
    if(!treads) {
      quad(key,col,to3(al,yA),to3(bl,yB),to3(br,yB),to3(ar,yA),[[0,0],[L,0],[L,widthEnd],[0,w]]);
    } else {
      for(let i=0;i<treads;i++) {
        const t0=i/treads,t1=(i+1)/treads,l0=floorPt(t0,-1),r0=floorPt(t0,1),l1=floorPt(t1,-1),r1=floorPt(t1,1);
        const y0=lerp(yA,yB,t0),y=lerp(yA,yB,t1);
        const us=[[0,0],[L/treads,0],[L/treads,w],[0,w]];
        quad(key,tint(col,.89+.1*(i%2)),to3(l0,y),to3(l1,y),to3(r1,y),to3(r0,y),us,[1,.72,.72,1]);
        sheet(l0,r0,y0,y,edgeKey,tint(col,.72),null,[.55,.55,.97,.97]);
        strip(l0,r0,y-.014,y+.002,.032,'metal','#b7b0a2');
        tri(edgeKey,edgeCol,to3(l0,y0),to3(l1,y),to3(l0,y));
        tri(edgeKey,edgeCol,to3(r0,y0),to3(r1,y),to3(r0,y));
      }
    }
    for(const [a0,a1] of [[al,bl],[ar,br]]){
      quad(edgeKey,edgeCol,to3(a0,yA-depth),to3(a1,yB-depth),to3(a1,yB),to3(a0,yA),[[0,0],[L,0],[L,depth],[0,depth]],[.65,.65,1,1]);
    }
    quad(edgeKey,tint(edgeCol,.74),to3(al,yA-depth),to3(bl,yB-depth),to3(br,yB-depth),to3(ar,yA-depth),[[0,0],[L,0],[L,widthEnd],[0,w]]);
    sheet(al,ar,yA-depth,yA,edgeKey,edgeCol);sheet(bl,br,yB-depth,yB,edgeKey,edgeCol);
    if(rails&1)flagRailing(al,bl,yA,yB);
    if(rails&2)flagRailing(ar,br,yA,yB);
  }
  function stairRun(a,b,yA,yB,w,nsteps,flights=2,landing=.95,opts={}) {
    const L=len(a,b), totalSlope=L-(flights-1)*landing;
    let u=0,done=0;
    for(let k=0;k<flights;k++) {
      const next=Math.round(nsteps*(k+1)/flights), t=next-done;
      const x=u+t/nsteps*totalSlope;
      const y0=lerp(yA,yB,done/nsteps),y1=lerp(yA,yB,next/nsteps);
      walkBand(mix2(a,b,u/L),mix2(a,b,x/L),y0,y1,w,{depth:.25,col:'#9e9c98',...opts,treads:t});
      if(k<flights-1)walkBand(mix2(a,b,x/L),mix2(a,b,(x+landing)/L),y1,y1,w,{depth:.25,col:'#9e9c98',...opts});
      done=next;u=x+landing;
    }
  }
  function glassPartition(a,b,y0,y1,opts={}) {
    const {spacing=1.62, rows=1, key='glass',col='#95b9c4',steelCol='#8e9496', solid=true, thick=.067, kick=.08}=opts;
    const D=len(a,b), n=Math.max(1,Math.round(D/spacing));
    if(D<.01 || y1-y0<.01)return;
    sheet(a,b,y0,y1,key,col,null,[.77,.77,1,1]);
    if(solid)cwall(a,b,y0,y1,.10);
    for(let i=0;i<=n;i++){
      const p=mix2(a,b,i/n);
      box(p[0],(y0+y1)*.5,p[1],thick,y1-y0,thick*1.41,'metal',steelCol,rot(a,b));
    }
    if(kick>0)strip(a,b,y0,y0+kick,thick*1.65,'metal',steelCol);
    for(let i=1;i<=rows;i++){
      const h=lerp(y0,y1,i/rows);
      strip(a,b,h-.04,h+.016,thick*1.64,'metal',steelCol);
    }
  }
  const doorMats={}; const doorGeos={};
  function hingePair(a,b,y,h,label,options={}) {
    const L=len(a,b),mid=mix2(a,b,.5),yaw=rot(a,b),holder=new T.Group();
    holder.position.set(mid[0],y,mid[1]);holder.rotation.y=yaw;holder.name=label;
    getZone('doors'+currentBlock).add(holder);
    const leafWidth=L*.5-.019;
    function getDoorMaterial(glass) {
      const key=glass?'glass':'aluminium';
      if(!doorMats[key]){
        const m=new T.MeshStandardMaterial(glass?{
          color:'#889fa9',metalness:.12,roughness:.15,transparent:true,opacity:.37,depthWrite:false
        }:{color:'#adb0b0',metalness:.57,roughness:.25});
        m.name='Life · door '+key; doorMats[key]=m;materials.add(m);
      }
      return doorMats[key];
    }
    const cube=protoGeo('box');
    for(const direction of [1,-1]){
      const pivot=new T.Group();
      pivot.name=label+(direction===1?' · 左扇':' · 右扇');
      holder.add(pivot);
      pivot.position.x=-direction*L*.5;
      const center=direction*leafWidth*.5;
      const pane=new T.Mesh(cube,getDoorMaterial(true));
      pane.scale.set(leafWidth-.041,h-.016,.023);pane.position.set(center,h*.5,0);pane.renderOrder=3;pivot.add(pane);
      const elements=[];
      const add=(x,y,z,w,h,d)=>elements.push([x,y,z,w,h,d]);
      for(const x of [direction*.014,direction*(leafWidth-.014)])add(x,h*.5,0,.033,h,.046);
      for(const dy of [.08,h-.043])add(center,dy,0,leafWidth,dy<1?.126:.08,.047);
      for(const side of [-1,1]){
        add(direction*(leafWidth-.12),1.05,side*.073,.032,.78,.034);
        for(const dy of [.75,1.35])add(direction*(leafWidth-.12),dy,side*.046,.033,.032,.078);
      }
      add(center,1.195,0,leafWidth,.041,.029);
      const frame=new T.InstancedMesh(cube,getDoorMaterial(false),elements.length);
      for(let i=0;i<elements.length;i++){
        const [x,y,z,w,hh,d]=elements[i];matrix.makeScale(w,hh,d);matrix.setPosition(x,y,z);
        frame.setMatrixAt(i,matrix);
      }
      frame.castShadow=true;frame.receiveShadow=true;pivot.add(frame);
      doors.push({pivot,angle:direction*(options.angle??PI*.473),size:[leafWidth,h,.068],offset:[center,h*.5,0],label});
    }
    const [left,right]=doors.slice(-2);left.mate=right;right.mate=left;
  }
  function glassDoor(a,b,y0,y1,center,width,label,opts={}) {
    const D=len(a,b),l=mix2(a,b,(center-width*.5)/D),r=mix2(a,b,(center+width*.5)/D);
    const h=opts.height??2.5;
    glassPartition(a,l,y0,y1,opts);glassPartition(r,b,y0,y1,opts);
    if(y1-y0>h+.03)glassPartition(l,r,y0+h,y1,{...opts,rows:1,kick:.044,solid:false});
    if(label)hingePair(l,r,y0,h,label,opts);
    else {
      // Recessed open doorway, with the two glazed sliding leaves stacked
      // beside the opening rather than occupying the clear passage.
      const u=unit(a,b),n=left(u);
      for(const [p,sgn] of [[l,-1],[r,1]]) {
        const p0=offset(p,n,.064),p1=offset(p0,u,sgn*width*.49);
        sheet(p0,p1,y0+.01,y0+h,'glass','#a2bdbe');
        box(p0[0],y0+h*.5,p0[1],.024,h,.027,'metal',STEEL);
      }
    }
  }

  // Supporting piers, floor-to-ceiling transoms, blinds and framed doors.
  function pier(x,z,bottom,top,w=.61,d=.61,col=MARBLE){
    const poly=rect(x-w*.5,z-d*.5,x+w*.5,z+d*.5);
    rim(poly,bottom,top,'clad',col);
    flat(poly,top,'stone',col);
    if(top-bottom>.8){
      box(x,bottom+.055,z,w+.024,.11,d+.024,'stone','#938f87');
      box(x,top-.021,z,w+.018,.042,d+.018,'stone',tint(col,.72));
    }
    collider(x,(top+bottom)*.5,z,w,top-bottom,d);
  }
  function facade(a,b,y0,y1,opt={}){
    const {bays=Math.max(1,Math.round(len(a,b)/1.112)),bars=[1.12,3.09,3.72],depth=.125,
      stile=.065,pane='courtGlass',sill=.124,fin=0,privacy=0,opening=false,blind=0,solid=true,col=SEALED,glaze='#7e9fac'}=opt;
    const d=len(a,b),u=unit(a,b),n=left(u),yaw=rot(a,b);if(d<=0)return;
    const pos=(i,v=0)=>offset(offset(a,u,d*i/bays),n,v);
    const h0=y0+sill;
    sheet(a,b,h0,y1,pane,glaze,null,[.82,.82,1,1]);
    if(sill>0)strip(a,b,y0,h0,depth+.036,'metal',col);
    if(solid)cwall(a,b,y0,y1,.10);
    for(const h of [...bars,y1-y0-.038]){
      if(y0+h>h0&&y0+h<y1)strip(a,b,y0+h-.029,y0+h+.029,depth,'metal',col);
    }
    for(let i=0;i<=bays;i++){
      const p=pos(i);
      box(p[0],(y0+y1)/2,p[1],stile,y1-y0,depth+.043,'metal',col,yaw);
      if(fin){
        const q=pos(i,.5*fin);
        box(q[0],(y0+y1)/2,q[1],stile+.021,y1-y0,depth+fin,'metal',tint(col,1.28),yaw);
        const c=pos(i,fin+.5*depth);
        box(c[0],(y0+y1)/2,c[1],stile+.008,y1-y0,.018,'aluminium','#7a7d7b',yaw);
      }
      if(i===bays)break;
      if(privacy>0){
        sheet(pos(i,-.025),pos(i+1,-.025),y0,y0+privacy,'frost','#bccdd0',IDENTITY_UV);
      }
      if(opening>0&&i%opening===0) {
        const hh=Math.min(2.21,y1-y0-.3),ho=Math.min(3.11,y1-y0-.076);
        for(let a of [hh,ho])strip(pos(i),pos(i+1),y0+a-.018,y0+a+.018,depth+.026,'metal',col);
        for(let t of [i+.058,i+.942]){
          const q=pos(t);
          box(q[0],y0+(hh+ho)*.5,q[1],.028,ho-hh,depth+.028,'metal',col,yaw);
        }
        const handle=pos(i+.5,-depth*.6);
        box(handle[0],y0+hh-.024,handle[1],.15,.036,.053,'metal',CHARCOAL,yaw);
      }
      if(blind>0&&random()<blind){
        const drop=pick([.8,1.3,1.8,2.8,3.61]),v=-depth*.5-.108;
        const p0=pos(i+.009,v),p1=pos(i+.991,v);
        sheet(p0,p1,y1-drop,y1-.056,'cloth','#e7e4dc',IDENTITY_UV,[.82,.82,.94,.94]);
        strip(p0,p1,y1-drop-.011,y1-drop+.02,.025,'aluminium','#afa89b');
        bar(to3(p0,y1-.042),to3(p1,y1-.042),.052,'metal','#c4c0bc',10);
      }
    }
  }
  function wallDoor(a,b,y0,y1,center,width,opts={}){
    const {h=2.47,key='oak',col=MAPLE,w=.138,open=true,sign='',sub='',flank=1,shade='#685e55'}=opts;
    const u=unit(a,b),n=left(u),p=offset(a,u,center-width*.5),q=offset(a,u,center+width*.5),yaw=rot(a,b);
    if(center-width*.5>.01)wall(a,p,y0,y1,w,key,col,true,{trim:true});
    if(len(a,b)-center-width*.5>.01)wall(q,b,y0,y1,w,key,col,true,{trim:true});
    wall(p,q,y0+h,y1,w,key,col,false);
    for(const r of [p,q])box(r[0],y0+h*.5,r[1],.068,h,w+.046,'metal',shade,yaw);
    strip(p,q,y0+h-.051,y0+h+.021,w+.046,'metal',shade);
    if(!open){
      wall(p,q,y0,y0+h-.04,w-.026,'oak',tint(col,.864),true,{gain:[.86,.86,1,1]});
      const m=offset(q,u,-.156),r=offset(m,n,w*.5+.023);
      box(r[0],y0+1.025,r[1],.082,.251,.025,'metal',STEEL,yaw);
      const s=offset(r,n,.055);
      box(s[0],y0+1.038,s[1],.188,.034,.054,'metal',STEEL,yaw);
    }
    if(sign){
      const r=offset(mix2(p,q,.5),n,w*.5+.018);
      textAt(sign,r[0],y0+h+.222,r[1],Math.max(width*.86,1.05),.258,yaw,'#ffffff',{bg:'#857363',sub,px:51});
    }
  }
  function frostedRoom(a,b,y,h,position,width,sign,opts={}){
    const {label='',frost=.97,sub='',s=1.12,def=IRON}=opts;
    glassDoor(a,b,y,h,position,width,label,{spacing:s,steelCol:def,col:'#789ca6',height:2.65,kick:.052,rows:1,thick:.034});
    const u=unit(a,b),n=left(u),yaw=rot(a,b);
    const l=offset(a,u,position-width*.5),r=offset(a,u,position+width*.5);
    for(const [p,q] of [[a,l],[r,b]]) {
      if(len(p,q)<.12)continue;
      sheet(offset(p,n,.011),offset(q,n,.011),y+.016,y+frost,'frost','#cfe0e0',[[0,.11],[1,.11],[1,.65],[0,.65]]);
      strip(p,q,y+frost-.036,y+frost,.028,'metal','#c2c8c8');
      sheet(p,q,y+2.593,y+2.921,'inside','#e6dbcb');
    }
    if(sign){
      const c=offset(mix2(l,r,.5),n,.065);
      box(c[0],y+2.783,c[1],Math.max(1.04,width*.96),.252,.093,'inside','#98734d',yaw);
      const p=offset(c,n,.048);
      textAt(sign,p[0],y+2.783,p[1],Math.max(.95,width*.92),.214,yaw,'#ffffff',{sub,px:50});
    }
  }
  function guard(a,b,y0,y1,h=1.05,key='metal',col=SEALED,opt={}){
    const {step=.121,topW=.053,postSpacing=1.39,solid=true,wood=false}=opt;
    const n=Math.max(1,Math.round(len(a,b)/postSpacing)),v=left(unit(a,b)),yaw=rot(a,b);
    const ny=topW*.57;
    beam(to3(a,y0+h),to3(b,y1+h),.046,topW,key,col);
    beam(to3(a,y0+.092),to3(b,y1+.092),.041,.041,key,col);
    for(let i=0;i<=n;i++){
      const p=mix2(a,b,i/n),y=lerp(y0,y1,i/n);
      box(p[0],y+(h-.038)*.5,p[1],.048,h+.025,.055,key,col,yaw);
      if(i===n)continue;
      const k=Math.round(len(a,b)/n/step);
      for(let j=1;j<k;j++){
        const t=(i+j/k)/n,r=mix2(a,b,t),yy=lerp(y0,y1,t);
        box(r[0],yy+(h+.086)*.5,r[1],.018,h-.073,.024,key,col,yaw);
      }
    }
    if(solid){
      for(const sign of [-1,1]){
        const A=offset(a,v,ny*sign),B=offset(b,v,ny*sign);
        cquad(to3(A,y0-.07),to3(A,y0+h),to3(B,y1+h),to3(B,y1-.07));
      }
      cquad(to3(offset(a,v,-ny),y0+h),to3(offset(a,v,ny),y0+h),to3(offset(b,v,ny),y1+h),to3(offset(b,v,-ny),y1+h),true);
    }
  }

  // Coordinates of the south elevations, intermediate cores and balcony pairs.
  // The façade grid is measured from the published standard floor plates.
  const typology={
    7:{x0:-26.798,x1:26.125,z0:-6.979,z1:6.896,a:-1.481,b:1.529,count:8,first:2},
    8:{x0:-22.573,x1:22.363,z0:-6.856,z1:6.849,a:-1.632,b:1.571,count:7,first:2},
    9:{x0:-23.776,x1:23.514,z0:-8.228,z1:8.235,a:-1.416,b:1.766,count:7,first:2},
    10:{x0:-24.7,x1:24.7,z0:-7.19,z1:7.19,a:-1.451,b:1.451,count:8,first:2,variants:[7,17]},
    11:{x0:-29.17,x1:29.17,z0:-7.78,z1:7.78,a:-1.748,b:1.748,count:8,first:3},
    12:{x0:-29.19,x1:29.19,z0:-7.81,z1:7.81,a:-1.746,b:1.746,count:8,first:3},
    13:{x0:-24.88,x1:21.862,z0:-9.262,z1:7.43,n0:-17.71,n1:13.897,e:27.351,count:7,first:2},
    14:{x0:-21.44,x1:18.91,z0:-8.543,z1:7.63,n0:-13.962,n1:10.317,e:22.153,count:6,first:2},
    15:{x0:-24.609,x1:23.026,z0:-7.45,z1:7.619,n0:-17.206,n1:14.421,e:26.209,count:7,first:2},
    16:{x0:-19.746,x1:18.932,z0:-7.273,z1:7.427,n0:-13.187,n1:10.025,e:21.541,count:6,first:2},
    17:{x0:-25.713,x1:22.815,z0:-7.542,z1:7.498,a:-6.891,b:-2.365,n0:-21.31,n1:21.432,e:28.512,count:7,first:2}
  };
  const samples={10:new Set([2]),11:new Set([3,17]),12:new Set([3]),13:new Set([2]),17:new Set([2])};
  const isSample=(i,level)=>!!samples[i]?.has(level);
  function wings(i){
    const t=typology[i];
    if(i<=12)return [[t.x0,t.a,4],[t.b,t.x1,4]];
    if(i===17)return [[t.x0,t.a,3],[t.b,t.x1,4]];
    return [[t.x0,t.x1,t.count]];
  }
  const dressing=['#aebcba','#515e70','#aba698','#eee8d9','#6d7e83','#ab6962','#d4b98e','#7995ac'];
  function dryingRail(f,x,y,z,sign,width){
    // Tubular clothes rail, steel hangers, long shirts and towels.
    const {p,pt,b}=f;
    const v=z-.269*sign;
    const rail=y+2.29;
    b(x,rail,v,width-.29,.025,.025,'metal','#d5d6d4');
    for(const d of [-1,1])b(x+d*(width*.5-.195),rail+.21,v,.018,.443,.018,'metal','#a3a6a5');
    const count=1+(random()*4|0);
    for(let j=0;j<count;j++){
      const q=x+width*(rand(-.268,.261));
      const u=rand(.295,.47),d=rand(.057,.14),L=rand(.371,.857);
      const t=rail-.164,w=rand(.06,.278);
      const offset=j*.026;
      const m=pt(q,rail,v+offset);
      for(const side of [-1,1])beam(m,pt(q+side*u*.35,t,v+offset+side*d),.009,.009,'metal','#d2d1c8');
      const col=pick(dressing);
      quad('cloth',col,pt(q-u*.52,t-L,v+offset-d),pt(q+u*.52,t-L,v+offset+d+w*.19),pt(q+u*.405,t,v+offset+d),pt(q-u*.405,t,v+offset-d),IDENTITY_UV,[.78,.91,1,.97]);
      if(random()<.62)for(const side of [-1,1]){
        const x=q+side*u*.394;
        const f0=pt(x,t,v+offset+side*d),f1=pt(x+side*u*.31,t-.14,v+offset+side*d),f2=pt(x+side*u*.157,t-.232,v+offset+side*(d+.053)),f3=pt(x-side*.033,t-.15,v+offset+side*d);
        quad('cloth',col,f0,f1,f2,f3,IDENTITY_UV,[1,1,.83,.86]);
      }
    }
  }
  function railWindow(tower,sign,x0,x1,z,level,y,h,sample,style=11){
    const {i,p,b}=tower,dx=x1-x0,full=style===10;
    const panelWidth=full?.066:dx*(i===13?.336:.317),center=(x0+x1)*.5;
    const exposed=level<7||sample;
    const c=full?'#414d55':style===11?creamGold:chalk;
    const outer=z+.064*sign,inside=z-.871*sign;
    const railZone=full?'punchedRail':'louverRail';
    const solidMetal=full?'#93a4ae':i>=13?'#829497':'#738488';
    const b0=full?.17:.093,b1=full?.134:.062;
    const dx0=full?dx*.477:dx*.321;
    const midY=y+(h-y)*.5;
    const divider=full?.158:.181;
    b(x0,midY,inside+.382*sign,divider,h-y,.99,'pearl',endTile);
    if(!full){
      if(i>=13)b(x0,midY+.043,z-.383*sign,divider+.027,h-y-.396,.804,'pearl','#a16a66');
      b(center,midY-.027,z-.17*sign,panelWidth-.01,h-y-.297,.86,'pearl',c);
      b(center,y-.102,z-.202*sign,panelWidth-.067,.283,.57,'metal','#4f5250');
      b(center,midY-.032,z-.625*sign,panelWidth+.08,h-y-.358,.41,'pearl',style===11?'#b67544':'#a37371');
      if(exposed)blockZone(i,'trim',()=>{
        for(const j of [-1,1]){
          b(center+j*(panelWidth*.5-.05),midY-.015,z+.262*sign,.018,h-y-.333,.013,'pearl',tint(c,.76));
          b(center+j*(panelWidth*.5-.027),midY-.029,z-.41*sign,.031,h-y-.365,.074,'metal',brightGrey);
        }
        for(let j=0;j<4;j++)b(center,y-.187+.056*j,z+.041*sign,panelWidth-.103,.016,.047,'metal','#777877');
      });
    } else {
      b(center,midY,z-.42*sign,.145,h-y,.871,'pearl','#c5c5be');
      b(center,y+.652,outer,dx-.103,1.015,.191,'metal','#364149');
    }
    for(const side of [-1,1]){
      const l=side===-1?x0+b0:center+panelWidth*.5+b1;
      const r=side===-1?center-panelWidth*.5-b1:x1-b0;
      const x=(l+r)*.5,W=r-l;
      const floorWidth=full?dx*.49:dx*.479;
      const top=y+1.108;
      const low=y+.081;
      const air=full?outer+sign*.104:outer;
      const lounge=sign<0&&i===11&&l> -8.809&&r< -1.427 ||
        sign>0&&i>=13&&i<=16&&(x<plans[i].south[0][0]||x>plans[i].south[0][1]);
      if(!sample&&!lounge){
        const tintNo=random()<.262;
        const col=tintNo?pick(['#9e9284','#bcb4ac','#c5b796','#a59881']):pick(glassPalette);
        const mx=side===-1?x0+dx*.254:x1-dx*.254;
        const a=full?l:side===-1?l:center,b0p=full?r:side===-1?center:r;
        sheet(p(a,inside),p(b0p,inside),y+.009,h-.152,tintNo?'evening':random()>.48?'deepWindow':'curtainWindow',col,IDENTITY_UV,[.82,.79,.663,.68]);
        if(exposed)blockZone(i,'trim',()=>{
          for(const f of [0,.50,1])b(lerp(a,b0p,f),midY,inside+.027*sign,.044,h-y-.228,.06,'metal',chrome);
          b(mx,y+2.14,inside+.027*sign,floorWidth,.039,.058,'metal',chrome);
          if(random()<.217)dryingRail(tower,x,y,z,sign,W);
          else if(random()<.29){
            const k=side<0?l+.26:r-.261;
            b(k,y+.252,z-.426*sign,.281,.288,.286,'stone',pick(['#8e603d','#92897c','#bcb9ae']));
            for(let m=0;m<7;m++)arcLeaf([p(k,z-.426*sign)[0],y+.386,p(k,z-.426*sign)[1]],m*2.399,.061,.141,.216,rand(.094,.32),pick(['#50834c','#6e9340','#47753c']));
          }
        });
      }else{
        // Sample room fronts are fitted to the actual clear width here. Their
        // service alcoves are flush with the equipment screen on the balcony.
        const ll=side===-1?x0+.112:center+.075;
        const rr=side===-1?center-.075:x1-.112;
        if(inside>0&&i===11&&level===3&&x0<-.3&&x0> -10&&side===-1){
          const a=p(ll,inside),q=p(rr,inside);
          glassDoor(a,q,y,h-.203,(rr-ll)*.309,Math.min(1.084,(rr-ll)*.56),null,{height:2.104,spacing:.84,steelCol:chrome,thick:.051});
        }else facade(p(ll,inside),p(rr,inside),y,h-.193,{bars:[.938,2.134],bays:3,sill:.097,stile:.05,pane:'glass',blind:lounge?0:.14});
        b(center,midY,z-.721*sign,.135,h-y,.469,'clad','#b3b4ab',true);
        cwall(p(l,air),p(r,air),y,top,.066);
      }
      if(!full){
        sheet(p(l,air),p(r,air),low,top,railZone,solidMetal,IDENTITY_UV);
        b(x,top,air,W+.12,.042,.047,'metal','#687677');
        if(exposed)blockZone(i,'trim',()=>{
          for(const d of [-.494,.017,.495])b(x+W*d,y+.565,air,.032,1.065,.048,'metal',brightGrey);
          b(x,y+.072,air,W+.037,.035,.039,'metal','#747b7a');
        });
      }
    }
    if(full){
      sheet(p(x0+.036,outer+.109*sign),p(x1-.022,outer+.109*sign),y+.032,y+1.141,railZone,'#8d989d',IDENTITY_UV);
      for(const d of [x0+.053,center,x1-.053])b(d,y+.655,outer+.118*sign,.048,1.087,.069,'metal','#7d858b');
      b(center,y+1.148,outer+.138*sign,dx,.063,.069,'metal','#7b858a');
    }
  }
  function elevation(f,side,x0,x1,z,count){
    const {i,b,p,levels,c}=f,T0=typology[i];
    const width=x1-x0,spacing=width/count,mid=(x0+x1)/2;
    const style=i===10?10:i<=12?11:13;
    const y0=floorY(i,T0.first),top=floorY(i,levels+1);
    const panelColor=style===10?'#74828b':chalk;
    b(mid,y0-.089,z-side*.446,width+.054,.195,1.36,'pearl',panelColor);
    for(let level=T0.first;level<=levels;level++){
      const y=floorY(i,level),h=floorY(i,level+1),sample=isSample(i,level);
      b(mid,h-.092,z-side*.532,width+.039,.184,1.265,'pearl',panelColor);
      if(sample){
        const p0=p(x0,z-side*1.06),p1=p(x1,z-side*1.06),p2=p(x1,z+side*.041),p3=p(x0,z+side*.041);
        flat([p0,p1,p2,p3],y+.004,'floor','#b7b6b2',[],true);
      }
      for(let j=0;j<count;j++){
        const a=x0+j*spacing,z1=a+spacing;
        const sky=i===10&&side===1&&j===(mid<0?count-1:0);
        const hole=sky&&(level===(mid<0?15:9)||level===(mid<0?16:10));
        if(hole){
          skyAlcove(f,a,z1,z,y,h,level===(mid<0?15:9),side);
        }else railWindow(f,side,a,z1,z,level,y,h,sample,style);
      }
    }
    b(x1,(top+y0)*.5,z-.456*side,.144,top-y0,1.083,'pearl',chalk);
  }
  function skyAlcove(f,x0,x1,z,y,h,bottom,side){
    const {b,p}=f,w=x1-x0,c=(x1+x0)/2;
    b(c,(y+h)/2,z-3.47*side,w,h-y,.097,'pearl','#ad7852');
    if(bottom){
      b(c,y-.084,z-side*1.846,w,.162,3.48,'inside',MARBLE);
      b(c,y+.537,z-side*.021,w,1.07,.052,'glass','#95abb3');
      b(c,y+1.07,z-side*.021,w,.065,.078,'metal','#919a97');
    }else{
      b(c,h-.098,z-side*1.846,w,.17,3.481,'inside','#ae8a63');
    }
    b(x0,(h+y)/2,z-side*1.794,.175,h-y,3.617,'pearl',MARBLE);
    b(x1,(h+y)/2,z-side*1.794,.175,h-y,3.617,'pearl','#b57a49');
  }

  // Phase II residential hot water. The controls follow the facilities office
  // description and diagrams of 17 July 2023. The loads, collector area,
  // thermal capacities and operating conditions are estimates for a typical
  // occupied block. Temperatures are Celsius, water flow is litres / second.
  function residenceHeat(){
    const s={hot:53,branch:46,source:44,plate:60,reserve:1,draw:0,heat:false,circulate:false,fill:false,returning:false,cold:22,solar:0};
    let lastHour;
    function tick(dt,night){
      const hour=climate?.hour??15.4;
      const day=climate?.day??273;
      const rain=climate?.rain||0,cloud=climate?.cloud||0;
      const temp=22.64+6.1*Math.cos((day-211)*TAU/365)+2.7*Math.cos((hour-14)*TAU/24)-2.37*rain;
      const cold=s.cold=16.47+.246*temp;
      const sun=climate?.sun;
      const altitude=sun?clamp((sun.position.y-sun.target.position.y)/329):clamp(Math.sin((hour-6)*PI/12));
      s.solar=altitude*(1-clamp(cloud*.749+rain*.68))*(1-night);
      const delta=lastHour==null?10:(hour-lastHour+36)%24-12;
      lastHour=hour;
      if(Math.abs(delta)>.15){
        s.hot=53.33+1.34*Math.sin((hour-8)*TAU/24);
        s.source=36.1+13.93*s.solar;
        s.branch=45.63+1.85*s.solar;
        s.plate=temp+45.9*s.solar;
        s.reserve=.98;
        s.circulate=s.heat=s.fill=s.returning=false;
      }
      const seconds=Math.max(.000001,dt,delta>0&&delta<.15?delta*3600:0);
      const quantity=s.draw;
      s.draw=0;
      const peak=(center,w)=>Math.exp(-((hour-center)**2)/(w*w));
      const demand=.053+.259*peak(7.8,1.52)+.169*peak(13.1,1.79)+.739*peak(22.04,1.69)+quantity/seconds;
      const n=Math.max(1,Math.ceil(seconds/3)),step=seconds/n;
      for(let j=0;j<n;j++){
        if(s.circulate?s.plate-s.source<=2:s.plate-s.source>=7)s.circulate=!s.circulate;
        if(s.heat?s.hot>=55:s.hot<=52)s.heat=!s.heat;
        if(s.returning?s.branch>=48:s.branch<=45)s.returning=!s.returning;
        if(s.fill&&(s.reserve>.988||s.source<45))s.fill=false;
        if(!s.fill&&s.reserve<.94&&s.source>=45)s.fill=true;
        const sourceFlow=s.fill?1.122:0,inlet=sourceFlow+(s.reserve<.932&&!s.fill?demand:0);
        const collector=s.circulate?3.394*(s.plate-s.source):0;
        const returnLoop=s.returning?2.056*(s.hot-s.branch):0;
        const through=demand*(s.hot-s.branch);
        const available=Math.max(4500,s.reserve*7800);
        // Sensible heat balances use the specific heat of water, 4.186 kJ/kg K.
        s.plate+=step*((s.solar*134.7-.961*(s.plate-temp))/4.186-collector)/292;
        s.source+=step*(collector+sourceFlow*(cold-s.source)-.012*(s.source-temp))/5070;
        s.hot+=step*((s.heat?98.4/4.186:0)-returnLoop-.028*(s.hot-temp)+sourceFlow*(s.source-s.hot)+(inlet-sourceFlow)*(cold-s.hot))/available;
        s.branch+=step*(through+returnLoop-.221*(s.branch-temp))/131;
        s.reserve=clamp(s.reserve+step*(inlet-demand)/7800);
      }
    }
    return {tick,s};
  }
  const dormHeat=residenceHeat();
  const thermalPanelMap=(()=>{
    const c=canvas(384,512);if(!c)return null;
    const g=c.createLinearGradient(0,0,167,512);
    g.addColorStop(0,'#aebfc5');g.addColorStop(.14,'#d5dce7');g.addColorStop(.76,'#a9bbcc');g.addColorStop(1,'#93aab9');
    paintRect(c,g,0,0,384,512);
    for(let j=0;j<24;j++){
      paintRect(c,'#53687542',2+j*16,0,3,512);
      paintRect(c,'#eaf6fc3e',j*16+6,0,1.4,512);
    }
    for(const x of [0,380])paintRect(c,'#e9eced',x,0,4,512);
    for(const y of [0,506])paintRect(c,'#8a999e',0,y,384,5);
    for(const x of [8,376])for(const y of [11,496])dot(c,'#647985',x,y,1.166);
    noise(c,11,68183);
    return map(c);
  })();
  const thermalPanel=standard('collector',{map:thermalPanelMap,roughness:.212,metalness:.428},.047,.049);
  const rotorTexture=(()=>{
    const c=canvas(256,256);if(!c)return null;
    paintRect(c,'#20272a',0,0,256,256);
    c.save();c.translate(128,128);
    for(let j=0;j<6;j++){
      c.rotate(TAU/6);c.beginPath();c.moveTo(15,-5);
      c.bezierCurveTo(40,-15,67,-29,111,-33);
      c.bezierCurveTo(117,-27,122,0,107,21);
      c.bezierCurveTo(74,24,35,9,14,6);
      c.fillStyle=j%2?'#798383':'#697778';c.fill();
    }
    c.restore();dot(c,'#727d7d',128,128,26);dot(c,'#8a9798',128,128,16);
    for(let r=6;r<127;r+=7){c.beginPath();c.arc(128,128,r,0,TAU);c.strokeStyle='#adb6b6';c.lineWidth=1.4;c.stroke();}
    const tex=map(c);tex.center.set(.5,.5);return tex;
  })();
  standard('exhaustFan',{map:rotorTexture,roughness:.643,metalness:.264},.066,.101);
  const radiatorTexture=(()=>{
    const c=canvas(384,256);if(!c)return null;
    paintRect(c,'#4a5658',0,0,384,256);
    for(let i=0;i<95;i++)paintRect(c,'#7a8584',2+i*4,0,1.63,256);
    for(let i=0;i<12;i++)paintRect(c,'#b8bfbe',0,9+i*22,384,1.69);
    for(let i=0;i<=5;i++)paintRect(c,'#a9b7b7',i*76,0,2.93,256);
    return map(c);
  })();
  standard('coil',{map:radiatorTexture,roughness:.446,metalness:.276},.054,.086);
  let rotorSpeed=0;
  function updatePlant(dt,night){
    dormHeat.tick(dt,night);
    rotorSpeed=lerp(rotorSpeed,dormHeat.s.heat?19.7:0,1-Math.exp(-dt*2.437));
    if(rotorTexture)rotorTexture.rotation=(rotorTexture.rotation+dt*rotorSpeed)%TAU;
    thermalPanel.roughness=.213-(climate?.wet||0)*.108;
  }
  function collectorBank(q,x,z,y,w,d,tilt=.151){
    const {b,p,pt}=q;
    const count=Math.max(2,Math.round(w/1.148));
    const high=y+.682,step=w/count,a=x-w*.5,e=x+w*.5;
    const cs=Math.cos(tilt),sn=Math.sin(tilt);
    const cell=(u,v,h)=>pt(x+u,high-v*sn+h*cs,z+v*cs+h*sn);
    const frame='#b3bcbf',steel='#8c989a';
    b(x,high-.092,z-.011,w+.032,.104,d+.066,'metal',steel,false,0,tilt);
    for(let j=0;j<count;j++){
      const u=a+step*(j+.5);
      b(u,high,z,step-.032,.085,d,'collector',j%3===0?'#4c5f6e':'#516572',false,0,tilt);
    }
    for(const sign of [-1,1]){
      const e=d*.497*sign;
      beam(cell(-w*.503,e,.015),cell(w*.503,e,.015),.123,.053,'aluminium',frame);
      bar(cell(-w*.514,e,-.109),cell(w*.514,e,-.109),.047,'metal','#9ea9ab',8);
    }
    for(let j=0;j<=count;j++){
      const u=step*j-w*.5;
      beam(cell(u,-d*.504,.031),cell(u,d*.504,.031),.032,.036,'aluminium',frame);
      if(j!==0&&j!==count&&j%2)continue;
      for(const dir of [-1,1]){
        const root=cell(u,dir*d*.35,-.088);
        beam([root[0],y+.097,root[2]],root,.062,.042,'metal',steel);
        b(x+u,y+.064,z+dir*d*.345,.269,.131,.232,'stone','#a0a198');
      }
    }
    const A=cell(w*.5+.035,d*.497,-.099),B=cell(w*.5+.035,-d*.497,-.099);
    bar(A,B,.031,'metal','#8899a1',7);
    const v=p(x,z);
    shadow(v[0],y+.008,v[1],w*1.213,d*1.353,q.yaw,.845);
  }
  function airUnit(q,x,y,z,scale=1){
    const {b,s,pt}=q;
    const w=1.524*scale,d=2.229*scale;
    b(x,y+.108,z,w+.134,.217,d+.141,'stone','#979b99');
    for(let a of [-1,1]){
      b(x+a*w*.343,y+.238,z,.097,.086,d+.014,'metal','#606f71');
    }
    b(x,y+.819,z,w,1.124,d,'aluminium','#acb8b5');
    b(x,y+1.397,z,w+.055,.068,d+.043,'metal','#c3c7c2');
    for(const dir of [-1,1]){
      b(x,y+.859,z+dir*d*.501,w*.869,.869,.031,'coil','#d9e2df');
      b(x+dir*w*.5,y+.858,z,.029,.86,d*.905,'coil','#cdd5d6');
      const v=z+dir*d*.247;
      s('cyl16',x,y+1.464,v,.484*scale,.091,.484*scale,'metal','#667477');
      s('cyl16',x,y+1.517,v,.429*scale,.027,.429*scale,'exhaustFan','#d2d6d4');
      for(let j=0;j<3;j++)b(x,y+1.536,v,.033,.027,.887*scale,'metal','#95a3a0',false,j*PI/3);
      bar(pt(x+dir*w*.308,y+.429,z-d*.517),pt(x+dir*w*.308,y+.429,z-d*.715),.036,'metal','#99a4a4',7);
    }
    b(x+w*.287,y+.806,z+d*.523,.214,.299,.067,'metal','#ced5d4');
    b(x+w*.287,y+.819,z+d*.541,.106,.125,.043,'metal','#435054');
  }
  function hotTank(q,x,y,z,w,rowCount=3){
    const {b,s,p,pt}=q;
    const W=.697*w,D=.697*rowCount,H=1.826;
    const shell='#b5bfc1',steel='#909b9d',trim='#cfceca';
    b(x,y+.138,z,W+.123,.267,D+.112,'stone','#989792');
    b(x,y+H*.5+.265,z,W,H,D,'aluminium',steel);
    for(let j=0;j<w;j++){
      const u=x-W*.5+(j+.5)*.697;
      for(let k=0;k<rowCount;k++){
        const v=z-D*.5+(k+.5)*.697;
        b(u,y+H+.282,v,.683,.057,.683,'aluminium',trim);
        s('cyl12',u,y+H+.323,v,.252,.053,.252,'aluminium',shell);
      }
      for(let k=0;k<3;k++){
        const h=y+H*(k+.5)/3+.265;
        b(u,h,z+D*.5,.684,H/3-.014,.038,'aluminium',shell);
        s('cyl10',u,h,z+D*.5+.038,.243,.049,.243,'aluminium',trim,0,PI*.5);
      }
    }
    for(const dir of [-1,1]){
      for(let k=0;k<=rowCount;k++){
        b(x+dir*(W*.5+.016),y+H*.5+.266,z-D*.5+.697*k,.056,H,.036,'metal',trim);
      }
      for(let j=0;j<3;j++)b(x+dir*(W*.5+.008),y+H*j/3+.268,z,.039,.037,D+.061,'metal','#bbc2bf');
      const u=x+dir*(W*.5-.343);
      bar(pt(u,y+.381,z-D*.5),pt(u,y+.381,z-D*.5-.252),.072,'metal',steel,10);
      bar(pt(u,y+.381,z-D*.5-.252),pt(u,y+.238,z-D*.5-.252),.071,'metal',steel,9);
    }
    s('cyl14',x-W*.5+.328,y+2.192,z-D*.5+.328,.292,.107,.292,'metal','#828f8f');
    s('cyl14',x-W*.5+.328,y+2.256,z-D*.5+.328,.302,.043,.302,'aluminium',trim);
    const P=p(x,z);shadow(P[0],y,P[1],W*1.589,D*1.486,q.yaw,.731);
  }
  function heatPlant(q,x,y,z){
    const {b,pt,s}=q;
    hotTank(q,x-4.493,y,z,3);
    hotTank(q,x-1.375,y,z,5);
    for(let k=0;k<3;k++)airUnit(q,x+1.581+k*1.702,y,z);
    for(let sign of [-1,1]){
      const u=x+.593,v=z+sign*1.467;
      bar(pt(x-5.29,y+.25,v),pt(x+5.518,y+.25,v),.062,'metal','#a8b5b6',9);
      for(let k=0;k<8;k++){
        const a=x-5.012+1.392*k;
        b(a,y+.106,v,.102,.215,.239,'metal','#626c69');
        s('cyl8',a,y+.252,v,.079,.075,.079,'aluminium','#bfc5c3',0,0,PI/2);
      }
      b(u,y+.393,z+sign*.799,.321,.412,.522,'metal','#338989');
      s('cyl10',u,y+.551,z+sign*.722,.165,.277,.165,'metal','#327776');
      s('cyl12',u,y+.717,z+sign*.722,.183,.039,.183,'aluminium','#a4a69d');
      for(let k=0;k<3;k++)s('cyl8',u,y+.771+.038*k,z+sign*.722,.121,.019,.121,'metal','#8b989a');
      bar(pt(u,y+.727,z+sign*.722),pt(u,y+.951,z+sign*.722),.074,'aluminium','#a7b1b4');
      bar(pt(u,y+.951,z+sign*.722),pt(u,y+.951,v),.066,'metal','#96a3a8');
      bar(pt(u,y+.951,v),pt(u,y+.245,v),.059,'metal','#98a4a8');
    }
  }

  function roofTools(f,a,b,z0,z1,y,west=false){
    const {i,p,b:box,pt,r}=f;
    const center=(a+b)/2;
    const half=(b-a)/2;
    const block=(i<=12||i===17)&&b-a>18;
    const sill=.723;
    const ring=r(a,z0,b,z1);
    slab(ring,y,.189,'floor','#a6a8a5','stone','#b7b0a4',[],true);
    polySegments(ring,(p,q)=>{
      wall(p,q,y-.11,y+sill,.163,'clad',chalk);
      strip(p,q,y+sill,y+sill+.055,.219,'metal','#d8d9d5');
      strip(p,q,y+.064,y+.181,.227,'stone','#989b96');
    },true);
    const well=(x,z,w,d,isStair=false)=>{
      const top=y+(isStair?2.694:3.402);
      const ext=r(x-w/2,z-d/2,x+w/2,z+d/2);
      rim(ext,y,top,'clad',tint(chalk,.817));
      flat(ext,top,'stone','#a5a396');
      box(x,top-.047,z,w+.132,.095,d+.149,'metal','#9b9f9e');
      for(const s of [-1,1]){
        const q=x+s*w*.231;
        box(q,y+1.59,z+d*.5+.024,w*.243,.919,.063,'metal','#474f52');
        sheet(p(q-w*.117,z+d*.5+.061),p(q+w*.117,z+d*.5+.061),y+1.133,y+2.047,'louverRail','#8c8c83',IDENTITY_UV);
      }
      box(x+1.113,top+.159,z+.36,.919,.39,1.319,'metal','#878d8b');
      box(x+1.113,top+.387,z+.36,1.006,.081,1.391,'metal','#b0b4ad');
    };
    // Split solar collector banks leave a central service walk for pipework.
    const arrays=(lo,hi,v,depth,rows=2)=>{
      const count=Math.round((hi-lo)/5.419);
      const span=(hi-lo)/count;
      for(let r=0;r<rows;r++)for(let k=0;k<count;k++){
        const z=v+r*(depth+.327),x=lo+span*(k+.5);
        collectorBank(f,x,z,y,span-.288,depth,.143);
      }
      for(const u of [lo,hi]){
        bar(pt(u,y+.233,v-depth*.5),pt(u,y+.233,v+depth*1.645),.043,'aluminium','#acb5b5',7);
        bar(pt(u,y+.233,v-depth*.5),pt(u,y+.21,z0+.731),.043,'metal','#8b9495',8);
      }
    };
    if(i===10){
      well(center,z0+2.834,5.831,3.781);
      arrays(a+.719,b-.719,z1-5.762,3.021);
      hotTank(f,a+2.262,y,z0+2.863,3);
      hotTank(f,a+5.454,y,z0+2.863,5);
      for(let k=0;k<3;k++)airUnit(f,b-2.453-k*1.912,y,z0+2.876);
      for(const z of [z0+1.313,z0+4.316])bar(pt(a+.746,y+.244,z),pt(b-.811,y+.244,z),.064,'metal','#a6b1b1',7);
    } else if(i<=12){
      well(west?b-3.19:a+3.19,z0+3.385,5.112,4.511);
      well(west?a+3.812:b-3.812,z0+3.32,5.56,4.131,true);
      heatPlant(f,center,y,z0+3.215);
      arrays(a+.708,b-.708,z1-5.561,2.967);
    }else{
      well(a+4.527,z0+3.339,5.946,4.749);
      well(b-4.331,z0+3.634,5.217,4.918,true);
      if(i===17)well(-5.347,z0+3.712,4.857,4.959);
      arrays(a+1.166,b-1.051,z1-4.682,2.146);
      const offset=i===17?7.434:center;
      heatPlant(f,offset,y,z0+3.612);
      for(let j=1;j<=Math.floor((b-a-24)/5.112);j++){
        for(const dir of [-1,1]){
          const x=offset+dir*(4.973+j*1.949);
          if(x<a+8.717||x>b-8.329||i===17&&Math.abs(x+5.329)<4.961)continue;
          airUnit(f,x,y,z0+3.609);
        }
      }
    }
    for(const v of [.384,.687])box(center,y+.421,z0+v,b-a-.363,.123,.086,'metal','#b4b4b1');
    box(center,y+.32,z0+6.449,b-a-.638,.387,.622,'metal','#898f8e');
    for(const k of [-1,1]){
      const x=center+k*(half-.41);
      box(x,y+.813,z1-.376,.053,1.656,.054,'metal','#849092');
      box(x,y+.318,(z0+z1)/2,.091,.077,z1-z0-.547,'metal','#848e8e');
    }
  }
  function sideCap(f,x,z0,z1,y0,y1,dir,edge=false){
    const {i,p,b,t}=f, D=z1-z0,zmid=(z0+z1)/2;
    const window=i<=10?.699:1.017;
    const cuts=i===10?[.11,.143,.448,.553,.857,.89]:i<=12?[.414]:i===13&&dir<0?[.36,.77]:[.148,.571];
    const bay=level=>floorY(i,level);
    const origin=typology[i].first;
    const front=x+dir*.19;
    const wallA=p(x,z0),wallB=p(x,z1);
    wall(wallA,wallB,y0-.113,y1,.303,'clad',edge?chalk:endTile,true,{gain:[.89,.89,1,1]});
    for(let k=origin;k<=f.levels;k++){
      const y=bay(k),h=bay(k+1);
      b(x+dir*.16,y+.008,zmid,.043,.033,D,'pearl','#bababb');
      if(i>=13&&k%2===0&&dir===1){
        b(x+dir*.46,y+.069,z1-1.427,1.237,.255,3.215,'pearl',chalk);
        b(x+dir*.96,y+.65,z1-1.427,.051,1.212,3.12,'louverRail','#434948');
        b(x+dir*.96,y+1.257,z1-1.427,.075,.069,3.19,'metal',brightGrey);
      }
    }
    if(i===13&&dir<0){
      // West exit landing, living wall and alternating horizontal slot windows.
      const xw=x-.194;
      const off=(z0+z1)/2-.297;
      b(xw,(y0+y1)*.5,z0+3.847,.119,y1-y0,7.493,'vision','#687979');
      for(let level=origin;level<=f.levels;level++){
        const y=bay(level);
        const q=y+.47;
        b(xw-.096,q,z0+3.847,.19,.391,7.466,'clad',chalk);
        b(xw-.086,y+1.46,z0+3.847,.062,1.582,7.416,'louverRail','#4b6053');
        if(level%2===0)b(xw-.027,y+1.546,z1-3.276,.108,.938,6.171,'vision','#5a6062');
        for(let j=0;j<25;j++) {
          const z=z0+.262+7.096*random(),low=rand(.16,1.056);
          const k=pick(['#8a9948','#4d7130','#657e32','#70854c','#497536']);
          const a=to3(p(xw-.222,z-.281),q+.101),b0=to3(p(xw-.222,z+.281),q+.102);
          const c=to3(p(xw-.249,z+.124),q-low),d=to3(p(xw-.248,z-.112),q-low-.2);
          quad('leaf',k,a,b0,c,d);
        }
      }
    }else for(const s of cuts){
      const z=z0+D*s,w=i===10?.294:window;
      b(front,(y0+y1)*.5,z,.06,y1-y0,w,'vision',i===10?'#4b606e':'#465968');
      for(let k=origin;k<=f.levels;k++){
        const y=bay(k);
        b(front+dir*.027,y+.374,z,.084,.756,w+.022,'pearl',endTile);
        b(front+dir*.036,y+1.74,z,.037,.032,w+.041,'metal',chrome);
      }
    }
    b(front+dir*.076,y1-.32,zmid,.175,.716,D+.067,'pearl',chalk);
    if(i===17&&dir<0&&z0>0)return;
    const px=front+.066*dir,h=y0+(i>=13?3.011:1.669),z=zmid+(i<=12?-1.54:3.37);
    b(px,h,z,.093,1.606,1.442,'pearl','#e6843d');
    t(String(i),px+dir*.054,h+.142,z,1.208,1.129,'#fff7e9',dir*PI*.5,{px:82,weight:740});
    t('学生宿舍',px+dir*.058,h-.514,z,1.004,.239,'#fff8ea',dir*PI*.5,{px:32,weight:450});
  }

  function lobbyCore(f,y0,y1){
    const {i,p,r,b,pt}=f,{a,x0,x1,b:end,z0,z1,first}=typology[i];
    const w=end-a,c=(a+end)/2;
    const slate=i===10?'#ad764d':'#e3ddd0';
    // The central seam in 10 is open right through the front and back
    // elevations. In 11, 12 and 17 only the south terrace is open.
    for(const x of [a,end]){
      b(x,(y0+y1)/2,(1.047+z1)/2,.207,y1-y0,z1-1.047,'pearl',slate,true);
      b(x,(y0+y1)/2,z1-.441,.294,y1-y0,1.157,'pearl',chalk);
      if(i===10){
        b(x,(y0+y1)/2,(z0-1.047)/2,.193,y1-y0,-1.047-z0,'pearl',slate,true);
        b(x,(y0+y1)/2,z0+.911,.297,y1-y0,2.008,'pearl',chalk);
      }
    }
    for(let k=first;k<=f.levels;k++){
      const y=floorY(i,k),h=floorY(i,k+1);
      const open=i===10&&k===first;
      const south=i===10&&!open?1.065:open?7.206:z1-.625;
      const north=i===10?-1.065:.976;
      b(c,y-.107,(south+north)*.5,w-.148,.204,south-north+.086,'inside','#bdb7af');
      for(const v of i===10?(open?[north]:[north,south]):[south]){
        b(c,y+.499,v,w-.141,1.048,.076,'glass','#889895');
        b(c,y+1.095,v,w-.172,.063,.064,'metal','#909891');
        for(const d of [-1,0,1])b(c+d*w*.419,y+.567,v,.046,1.141,.061,'metal',brightGrey);
        b(c,y+.043,v,w-.13,.229,.192,'pearl',i===10?'#787a78':chalk);
        cwall(p(a,v),p(end,v),y,y+1.109,.117);
      }
      if(i===10)b(c,h-.329,.1,.43,.039,.904,'light','#ffead1');
    }
    if(i!==10&&i!==17){
      for(const x of [a-.042,end+.042])b(x,(y0+y1)/2,z0+.369,.36,y1-y0,.781,'pearl',chalk);
      b(c,(y0+y1)/2,z0+.354,w,y1-y0,.201,'clad',chalk);
      b(c,(y0+y1)/2,z0+.236,.317,y1-y0,.116,'vision','#505c60');
    }
    b(c,y1-.133,0,w-.015,.21,z1-z0-.66,'clad',chalk);
  }
  function capWing(f,z0,z1,lo,hi){
    const {i,p,c,b,pt}=f,T=typology[i];
    const a=T.x0,d=T.x1,e=T.e,o=T.n0,t=T.n1;
    const rearLine=(u,v,dir)=>{
      const x=(u+v)/2;
      b(x,(lo+hi)*.5,z0+.163,v-u,hi-lo,.326,'clad',chalk);
      if((i===14||i===15||i===16)&&dir<0){
        glassTowerEnd(f,T.n0-2.979,T.n0-.18,z0-.004,lo-.051,hi-.041,3);
        return;
      }
      if(i===13&&dir<0){
        glassTowerEnd(f,-21.038,-17.772,z0-.004,lo-.009,hi-.089,3);
        return;
      }
      const joint=dir>0?v-.318:u+.318;
      for(let k=T.first;k<=f.levels;k++){
        const y=floorY(i,k),high=floorY(i,k+1);
        for(const s of [.215,.451,.739]){
          const q=lerp(u,v,s);
          b(q,y+1.704,z0-.018,(v-u)*.18,1.39,.086,'vision','#435966');
          b(q,y+1.576,z0-.059,(v-u)*.183,.043,.043,'metal',chrome);
          b(q,y+1.716,z0-.064,.043,1.361,.043,'metal','#a5aead');
        }
        b(joint,y+1.417,z0-.06,.151,high-y-.197,.093,'metal',chrome);
      }
      b(joint,(lo+hi)/2,z0-.192,.06,hi-lo,.061,'metal','#606669');
    };
    const eStart=i===17?-4.341:z0,below=i===17?3.677:-.779;
    rearLine(a,o,-1);rearLine(t,e,1);
    const wing=(x,y,u,v)=>{
      const r=f.r(x,y,u,v);
      for(let j=0;j<4;j++)if(j!==(x<0?1:3)){
        const a=r[j],b0=r[(j+1)%4];
        wall(a,b0,lo,hi,.128,'clad',chalk,true);
      }
      flat(r,hi,'stone','#adadac');flat(r,lo,'stone','#b7b4ac',[],false,true);
      for(let k=T.first;k<=f.levels;k++){
        const z=floorY(i,k);
        b((x+u)/2,z+.76,v+.031,(u-x)*.784,.819,.085,'vision','#3e515c');
        b((x+u)/2,z+.76,v+.095,(u-x)*.807,.891,.068,'louverRail','#8a8f90');
        b(u+.041,z+1.077,(y+v)/2,.079,.991,(v-y)*.361,'vision','#3f515e');
      }
    };
    wing(d,eStart,e,below);
    if(i===17)wing(-29.317,-3.798,a,1.193);
  }
  function tower(f){
    const {i,g,levels,b,p,w,pt}=f,T=typology[i],{x0,x1,z0,z1,a,b:gap,first}=T;
    const lo=floorY(i,first),hi=floorY(i,levels+1);
    const hiFace=hi+.694;
    for(const [l,r,count] of wings(i)){
      elevation(f,1,l,r,z1,count);
      if(i<=12)elevation(f,-1,l,r,z0,count);
      if(i!==10){
        b((l+r)*.5,hi+.658,z1-.546,r-l+.227,1.099,1.189,'clad',chalk);
        b((l+r)*.5,hi+.535,z0+.546,r-l+.227,1.046,1.146,'clad',chalk);
      }
      if(i<=12)blockZone(i,'roof',()=>roofTools(f,l,r,z0,z1,hi,l<0));
    }
    if(i>=13){
      elevation(f,-1,T.n0,T.n1,z0,i===17?6:i===13||i===15?5:4);
      capWing(f,z0,z1,lo,hi);
      blockZone(i,'roof',()=>roofTools(f,x0,x1,z0,z1,hi));
    }
    if(a!==undefined)lobbyCore(f,lo,hi);
    if(i===17){
      sideCap(f,x0,z0,-3.798,lo,hi,-1);
      sideCap(f,x0,1.193,z1,lo,hi,-1);
    }else sideCap(f,x0,z0,z1,lo,hi,-1);
    sideCap(f,x1,i<13?z0:i===17?3.677:-.779,z1,lo,hi,1);
    if(i===17)wall(p(x1,z0),p(x1,-4.339),lo,hi,.171,'clad',chalk,true);
    if(i===10){
      for(const s of [-1,1]){
        const u0=s<0?x0:gap,u1=s<0?a:x1,mid=(u0+u1)/2;
        b(mid,hi-.351,z1-.373,u1-u0,.739,.942,'metal','#474f55');
        b(mid,hi+.182,z1-.312,u1-u0,.146,1.171,'pearl',chalk);
        b(mid,lo-.276,z1-.266,u1-u0,.627,.923,'pearl','#e0ded3');
      }
    }else if(i===11||i===12){
      for(const s of [-1,1]){
        const l=s<0?x0:gap,r=s<0?a:x1;
        b((l+r)/2,hi-.419,z1-.173,r-l,.73,.688,'metal','#545959');
        b((l+r)/2,hi+.151,z1-.316,r-l+.19,.267,1.339,'pearl',chalk);
        for(let k=0;k<18;k++)b(lerp(l+.49,r-.49,k/17),hi-.351,z1+.237,.062,.895,.283,'metal','#a4a59f');
      }
    }
  }
  function silhouette(f){
    const {i,g,b,p,r,levels}=f,T=typology[i];
    const y0=floorY(i,T.first),top=floorY(i,levels+1);
    const n=i===10?10:i<=12?11:13;
    for(const [x0,x1,count] of wings(i)){
      const y=top-y0,v=f.levels-T.first+1;
      const aa=r(x0,T.z0,x1,T.z1);
      const mid=.5*(x0+x1);
      for(const z of [T.z1,T.z0]){
        const xz=z===T.z1?1:-1;
        const mapA=p(x0,z),mapB=p(x1,z);
        sheet(mapA,mapB,y0,top,'distant'+n,'#ffffff',[[0,0],[count,0],[count,v],[0,v]],[.846,.846,1,1]);
        b(mid,top+.042,z-.387*xz,x1-x0+.241,.777,.895,'stone',chalk);
      }
      flat(aa,top+.092,'stone','#a4a6a5');
      for(const x of [x0,x1]){
        const z=(T.z0+T.z1)*.5;
        b(x,y0+y*.5,z,.35,y,T.z1-T.z0+.062,'stone',endTile);
        if(Math.abs(x)>8)b(x+(x<0?-.192:.192),y0+y*.5,z,.048,y,(i===10?.429:.838),'stone','#5c686e');
      }
      b(mid,top+.551,T.z0+3.055,4.921,2.47,4.637,'stone','#cbc9bd');
      b(mid,top+.383,T.z1-3.674,x1-x0-1.826,.566,5.184,'stone','#4d5761');
    }
    if(T.a!==undefined){
      const x=(T.a+T.b)*.5,w=T.b-T.a;
      b(x,.5*(y0+top),0,w,top-y0,13.158,'stone',i===10?'#755335':'#787570');
      for(let k=T.first;k<=levels;k++)b(x,floorY(i,k)+.451,T.z1-.108,w,.655,.399,'stone','#a4aaab');
    }
    b((T.x0+T.x1)*.5,(g+y0)*.5,(T.z0+T.z1)*.5,T.x1-T.x0,y0-g+.082,T.z1-T.z0-.235,'stone','#726f69');
    b((T.x0+T.x1)*.5,y0-.459,(T.z0+T.z1)*.5,T.x1-T.x0+.17,.898,T.z1-T.z0+.064,'stone','#d0cec6');
  }

  const deck9=Y(48.531),deck10=floorY(10,2),deck18=floorY(18,2),deck11=floorY(11,2),deck12=floorY(12,2);
  const blackSteel='#49535a',lightSteel='#c5c7c1',bridgeWhite='#e1dcd2',bridgeDark='#565d61',warmAsh='#966040';
  function bridge(a,b,yA,yB,w,{rails=3,shelter=false,piers=[],color=bridgeDark,blades=0,high=3.228}={}){
    const L=len(a,b),u=unit(a,b),v=left(u),yaw=rot(a,b);
    const point=(t,q=0)=>offset(mix2(a,b,t),v,q);
    const h=t=>lerp(yA,yB,t);
    walkBand(a,b,yA,yB,w,{depth:.383,rails:0,key:'floor',col:'#c9c5bb',edgeKey:'metal',edgeCol:color});
    for(const side of [-1,1]){
      const d=side*(w*.5-.096),p=point(0,d),q=point(1,d);
      beam(to3(p,yA-.307),to3(q,yB-.307),.687,.206,'metal',color);
      beam(to3(p,yA+.053),to3(q,yB+.053),.036,.198,'metal',tint(color,1.214));
      if(rails&(side===1?2:1))guard(p,q,yA,yB,1.181,'metal','#555d61',{step:.126,postSpacing:1.53});
      if(!blades)continue;
      const n=Math.max(2,Math.round(len(a,b)/(currentBlock===11?.574:.52)));
      for(let j=0;j<=n;j++){
        const t=j/n,u=point(t,d);
        if(!(blades&(side===1?2:1)))continue;
        if(currentBlock===11&&Math.abs(u[0]-a[0])<5&&Math.abs(u[1]-a[1])>0){
          const [x,z]=blocks[11].uv(u);
          if((x< -13.8||x>32.25)&&z>18.518&&z<22.685)continue;
        }
        const g=gradeAt(...u,h(t)-4.88)-.058;
        box(u[0],(h(t)-.239+g)*.5,u[1],.104,h(t)-.239-g,.319,'parquet',tint(currentBlock===11?'#74482d':warmAsh,rand(.783,1.083)),yaw,true);
      }
    }
    if(shelter){
      const n=Math.max(1,Math.round(L/4.06)),full=shelter===2;
      const width=full?w+.043:w-.686;
      const yC=yA+high,yD=yB+high;
      walkBand(a,b,yC,yD,width,{depth:full?.215:.14,rails:0,key:'metal',col:full?'#cbc9bd':'#99a3a5',edgeKey:'aluminium',edgeCol:full?chalk:'#919998',check:false});
      for(let j=0;j<=n;j++){
        const t=j/n,hh=h(t),width2=width/2-.139;
        for(const side of [-1,1]){
          const p=point(t,side*width2);
          box(p[0],hh+high*.5,p[1],.091,high,.095,'metal',full?chalk:brightGrey,yaw,true);
          box(p[0],hh+.051,p[1],.177,.108,.181,'metal','#717875',yaw);
        }
        beam(to3(point(t,-width2),hh+high-.229),to3(point(t,width2),hh+high-.229),.269,.139,'metal',full?chalk:'#788184');
        if(j<n){
          const c=point((j+.5)/n);
          box(c[0],h((j+.5)/n)+high-.205,c[1],1.074,.043,.162,'light','#fff0cd',yaw);
        }
      }
    }
    for(const [s,wide=0] of piers){
      const t=s/L,hh=h(t);
      for(const side of [-1,1]){
        const q=point(t,side*(w/2-.339)),low=terrain(q,hh-4.725)-.374;
        box(q[0],(low+hh-.325)*.5,q[1],wide?.44:.204,hh-.325-low,wide?.44:.214,'metal',wide?bridgeWhite:color,yaw,true);
        box(q[0],low+.429,q[1],wide?.512:.35,.248,wide?.515:.35,'stone','#858a8b',yaw);
      }
      beam(to3(point(t,-w*.48),hh-.457),to3(point(t,w*.48),hh-.457),.438,.316,'metal',color);
    }
    if(L>8)for(let j=1;j<Math.ceil(L/2.96);j++){
      const t=j/Math.ceil(L/2.96);
      beam(to3(point(t,-w*.493),h(t)-.408),to3(point(t,w*.493),h(t)-.408),.153,.106,'metal',tint(color,1.13));
      const k=point(t);
      if(currentBlock===18&&Math.abs(L-22.555)<.451){
        box(k[0],h(t)-.487,k[1],.526,.053,.108,'metal','#54575b',yaw);
        box(k[0],h(t)-.518,k[1],.398,.007,.071,'pearl','#b2afa1',yaw);
      }else box(k[0],h(t)-.479,k[1],.759,.041,.121,'light','#e7eadc',yaw);
    }
  }
  function cornerSlab(f,x,z,y,w=3.54,d=w,opts={}){
    const {cover=false,color=bridgeDark}=opts;
    const ring=f.r(x-w/2,z-d/2,x+w/2,z+d/2);
    slab(ring,y,.419,'floor','#ccc9bd','aluminium',color,[],true,'metal',color);
    if(cover)slab(ring,y+3.229,.194,'metal','#aaa99e','metal','#929897',[],false);
  }
  function transit(f){
    const {p,i,b,r,t}=f;
    if(i===9){
      // Matched to the main campus path across Hanyong at x=72.15 in its frame.
      cornerSlab(f,-24.157,-10.062,deck9+.009,2.96,3.843,{cover:true,color:bridgeWhite});
      guard(p(-25.552,-11.896),p(-22.677,-11.896),deck9,deck9,1.19);
      guard(p(-25.552,-10.305),p(-25.552,-11.896),deck9,deck9,1.19);
      const edge=blocks[18].p(-37.195,-3.687);
      bridge(p(-22.697,-10.064),edge,deck9,deck18,3.543,{shelter:1,color:bridgeWhite,piers:[[2.189,1],[8.56,1],[14.848,1],[21.296,1],[27.559,1],[33.741,1],[39.93,1]]});
    }else if(i===18){
      // A continuous covered gallery along the upper storey of the dining hall.
      const ledge=r(-37.222,-10.021,-33.424,-1.873);
      slab(ledge,deck18,.418,'floor','#b4b2ac','aluminium',bridgeWhite);
      slab(ledge,deck18+3.222,.176,'metal','#b5b5aa','aluminium','#a7acac',[],false);
      for(const [x,z,u,v] of [[-37.145,-9.94,-33.45,-9.94],[-37.156,-5.49,-37.156,-9.94],[-37.08,-1.96,-33.5,-1.96],[-33.55,-6.52,-33.55,-1.96]]){
        guard(p(x,z),p(u,v),deck18,deck18,1.182);
      }
      for(const [x,z] of [[-36.97,-9.69],[-36.97,-1.965]]){
        const g=terrain(p(x,z),Y(43.21));
        b(x,(deck18+g)/2-.03,z,.316,deck18-g+.16,.316,'clad',chalk,true);
        b(x,deck18+1.594,z,.091,3.212,.096,'metal',brightGrey,true);
      }
      bridge(p(-8.887,-10.027),blocks[10].p(.106,7.191),deck18,deck10,3.483,{shelter:2,color:bridgeWhite,high:3.1});
      const spanEnd=blocks[11].p(-29.11,11.304);
      bridge(p(30.581,-8.292),spanEnd,deck18,deck11,3.481,{piers:[[1.602],[11.686],[17.917],[21.614]]});
      // The lower pair of continuous girders carries the ribbed underside.
      const A18=p(30.581,-8.292),B18=spanEnd,n18=left(unit(A18,B18));
      for(const [d,q]of [[-1.54,.398],[-.29,.173],[.421,.152],[1.54,.398]]){
        const a=offset(A18,n18,d),z=offset(B18,n18,d);
        beam(to3(a,deck18-.534),to3(z,deck11-.534),q,.294,'metal',Math.abs(d)>1?'#404a50':'#4a5157');
        beam(to3(a,deck18-.679),to3(z,deck11-.679),q+.043,.037,'metal','#323b3d');
      }
      // Broad public stairs rising beside the entrance and the parking ramp.
      const stair0=p(30.592,-11.823),stair1=p(18.927,-11.823);
      stairRun(stair0,stair1,terrain(stair0,Y(42.525))+.04,deck18,3.401,35,2,1.273,{col:'#d4cdbf',rails:3,edgeCol:'#bab2a6'});
      cornerSlab(f,17.147,-11.832,deck18,3.584,3.398,{color:bridgeWhite});
      guard(p(15.434,-13.471),p(18.933,-13.471),deck18,deck18,1.18);
      guard(p(15.439,-10.103),p(15.439,-13.461),deck18,deck18,1.18);
      // The canopy also screens the ramp and carries the lights.
      slab(r(15.423,-22.578,30.716,-9.901),Y(52.421),.254,'metal','#b7b7aa','pearl',chalk,[],false);
      for(let j=0;j<16;j++)b(15.579+j*.995,Y(52.051),-16.11,.116,.153,12.242,'metal','#a5a69c');
      for(let j=0;j<3;j++){
        const z=[-10.142,-14.482,-21.972][j];
        b(23.161,Y(51.914),z,15.145,.458,.228,'clad','#988f7b');
        for(let k=0;k<2;k++)b(18.491+k*7.572,Y(51.676),z,1.071,.032,.169,'pearl','#d0cfc4');
      }
      for(const x of [18.87,23.72]){
        b(x,Y(51.833),-16.13,.19,.354,11.87,'metal','#77746a');
      }
      for(const x of [15.651,23.491,28.482]){
        for(const z of [-10.025,-22.151]){
          const low=terrain(p(x,z),Y(42.5));
          b(x,(low+Y(52.047))*.5-.041,z,.281,Y(52.047)-low+.21,.283,'metal',bridgeWhite,true);
        }
      }
      // Match the rendered slope at the east door.
      const street=terrain(p(32.916,-8.013),Y(42.23))+.029;
      stairRun(p(32.916,-8.013),p(31.194,-8.013),street,floorY(18),3.913,Math.ceil((floorY(18)-street)/.171),1,.1,{rails:0,col:'#c3b6a6'});
      // A flat sill separates the ramp collider from the inner floor slab.
      // Its run keeps the visitor capsule clear of the leading slab edge.
      walkBand(p(31.195,-8.013),p(30.649,-8.013),floorY(18),floorY(18),3.913,{depth:.241,key:'stone',rails:0,col:'#b5ab9d'});
    }else if(i===11){
      // Campus bridge and the elevated, open courtyard around the plane trees.
      bridge(p(-29.153,11.304),p(29.436,11.304),deck11,deck11,3.622,{rails:0,piers:[[.241],[6.354],[12.462],[18.591],[24.792],[36.538],[42.429],[48.471],[54.639]]});
      for(const [a,z,b] of [[-29.113,9.595,-3.781],[3.773,9.595,29.429],[-29.131,13.021,-14.622],[-10.972,13.021,7.487],[13.817,13.021,29.472]]){
        guard(p(a,z),p(b,z),deck11,deck11,1.206);
      }
      cornerSlab(f,0,8.289,deck11+.011,7.572,2.53);
      for(const x of [-3.709,3.709])guard(p(x,7.427),p(x,9.581),deck11,deck11,1.187);
      bridge(p(-12.814,13.084),p(-12.814,29.123),deck11,deck11,3.641,{blades:2,piers:[[4.119],[10.442]]});
      const corner=p(-12.814,30.902);
      cornerSlab(f,-12.814,30.902,deck11,3.648,3.61);
      for(const q of [[-14.553,29.09,-14.553,32.619],[-14.553,32.619,-10.967,32.619]])guard(p(q[0],q[1]),p(q[2],q[3]),deck11,deck11,1.205);
      bridge(p(-11.011,30.902),p(29.459,30.902),deck11,deck11,3.613,{blades:2,piers:[[2.163],[8.729],[15.434],[21.941],[28.467],[34.894]]});
      cornerSlab(f,31.233,30.902,deck11,3.604,3.61);
      cornerSlab(f,31.233,11.304,deck11,3.604,3.642);
      for(const q of [[29.432,32.643,32.964,32.643],[32.961,32.662,32.961,29.081],[32.961,9.54,32.961,13.121]])guard(p(q[0],q[1]),p(q[2],q[3]),deck11,deck11,1.201);
      bridge(p(31.237,29.142),p(31.237,13.084),deck11,deck11,3.613,{blades:1,piers:[[1.412],[7.814],[14.281]]});
      // The return leg runs over the east stage and leads up toward Tower 12.
      bridge(p(31.237,9.519),p(31.237,-5.846),deck11,deck11,3.613,{piers:[[3.338],[10.384]]});
      cornerSlab(f,31.237,-7.624,deck11,3.617,3.617);
      for(const q of [[29.524,-5.847,29.524,-9.346],[29.524,-9.346,33.058,-9.346]])guard(p(q[0],q[1]),p(q[2],q[3]),deck11,deck11,1.204);
      const end=blocks[12].p(1.912,31.546);
      const start=p(33.012,-7.629);
      bridge(start,end,deck11,deck12,3.609,{piers:[[2.776],[9.142],[15.423],[21.747],[28.074]]});
      // Central stair to the entrance plaza.
      cornerSlab(f,10.681,15.064,deck11,6.314,3.955);
      guard(p(7.588,13.019),p(7.588,16.977),deck11,deck11,1.194);
      guard(p(13.736,13.019),p(13.736,16.977),deck11,deck11,1.194);
      guard(p(7.57,16.977),p(8.433,16.977),deck11,deck11,1.184);
      guard(p(12.941,16.977),p(13.753,16.977),deck11,deck11,1.184);
      stairRun(p(10.696,27.697),p(10.696,17.013),Y(43.305),deck11,4.495,24,2,1.306,{rails:3,col:'#bab5aa'});
    }else if(i===12){
      cornerSlab(f,3.698,31.543,deck12,3.617,3.617);
      guard(p(1.895,33.268),p(5.401,33.268),deck12,deck12,1.192);
      guard(p(5.406,33.272),p(5.406,29.693),deck12,deck12,1.19);
      bridge(p(3.694,29.751),p(3.694,7.725),deck12,deck12,3.612,{piers:[[3.941],[9.972],[15.962],[21.743]]});
    }
  }

  function landingLift(label,f,x,z,w,d,levels,names=null,turn=0,interior=0x9e998c){
    const q=world(f.pt(x,0,z));
    lifts.push({x:q[0],z:q[2],yaw:f.yaw+turn,width:w,depth:d,levels:levels.map(y=>y+ground),label,floorNames:names,interior});
  }
  function cassette(f,x,y,z,a=0){
    f.b(x,y-.02,z,.944,.056,.949,'inside','#e5e7e1',false,a);
    f.b(x,y-.051,z,.822,.006,.821,'metal','#8a8c87',false,a);
    f.b(x,y-.061,z,.737,.02,.732,'inside','#f2f3eb',false,a);
    for(let i=0;i<8;i++)f.b(x,y-.072,z-.247+.067*i,.58,.005,.011,'metal','#a8adab',false,a);
  }
  function troffer(f,x,y,z,width=1.24,d=.184,turn=0){
    f.b(x,y-.012,z,width+.051,.037,d+.048,'metal','#979e9c',false,turn);
    f.b(x,y-.033,z,width,.018,d,'light','#fff7e7',false,turn);
  }
  function downlightGrid(f,x,z,w,d,y,n,m,options={}){
    const {square=false,warm=.149,pitch=1.164,rim=false}=options;
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const a=x+(i+.5)*w/n,b=z+(j+.5)*d/m;
      if(square)troffer(f,a,y,b,pitch,warm);
      else if(rim)spot(...f.pt(a,y,b),warm);
      else f.b(a,y-.026,b,warm,.036,warm,'light','#fff5de');
    }
  }
  function tradeCurtain(a,b,y,h,options={}){
    const {x=null,w=2.82,label=null,signHeight=0,endLite=false,red=false,solid=true,fin=0,key='glass',spacing=1.168}=options;
    const L=len(a,b),n=left(unit(a,b)),yaw=rot(a,b);
    const m=x??L*.5;
    const q=(u,v=0)=>offset(offset(a,unit(a,b),u),n,v);
    const hh=Math.min(y+2.832,h-.132);
    const panels=x===null?[[0,L]]:[[0,m-w/2],[m+w/2,L]];
    for(const [u,v]of panels){
      if(v-u<.091)continue;
      facade(q(u),q(v),y,h,{bars:[.953,2.826,3.384],bays:Math.max(1,Math.round((v-u)/spacing)),pane:key,sill:.104,stile:.057,depth:.117,opening:endLite?4:0,col:'#485153',glaze:'#809ea6',fin,solid});
      if(red){
        const c=q((u+v)/2,.07);
        sheet(q(u,.069),q(v,.069),y+.729,y+1.175,'flag','#ba342a');
        for(let j=0;j<Math.round((v-u)/2.847);j++){
          const p=q(lerp(u,v,(j+.5)/Math.round((v-u)/2.847)),.072);
          textAt('SUSTech',p[0],y+.991,p[1],.89,.185,yaw,'#fff4d7',{px:28,weight:580});
        }
      }
    }
    if(x!==null){
      const l=q(m-w/2),r=q(m+w/2);
      glassPartition(l,r,hh,h,{rows:1,spacing:1.56,steelCol:'#444e54',thick:.051,kick:.077,solid:true});
      if(label)hingePair(l,r,y,hh-y,label);
      else {
        for(const [u,v] of [[m-w*.5,m-w*.94],[m+w*.5,m+w*.94]]){
          sheet(q(u,.082),q(v,.082),y+.032,hh,'glass','#8facb6');
          const a=q(u,.087);box(a[0],(y+hh)*.5,a[1],.055,hh-y,.065,'metal',chrome,yaw);
        }
      }
      for(const s of [-1,1]) {
        const pt=q(m+s*w*.503);box(pt[0],(y+hh)*.5,pt[1],.073,hh-y,.198,'metal','#475155',yaw);
      }
      exitSign(q(m,-.109),hh+.213,yaw+PI,.488);
    }
  }
  function pairedStair(f,x,z0,z1,y0,y1,width=1.578,{mode=1,steps=14,landing=1.481,rails=3,style='floor',col='#bcbbb6',end=true}={}){
    // z0 is the front of both runs. The landing projects beyond z1.
    const {p,r,b}=f,u=width*.5+.078,s=Math.sign(z1-z0),y=(y0+y1)/2,z2=z1+s*landing;
    const opts={treads:steps,depth:.205,rails,key:style,col,edgeCol:'#d2d1cb'};
    const x0=x+mode*u,x1=x-mode*u;
    walkBand(p(x0,z0),p(x0,z1),y0,y,width,opts);
    walkBand(p(x1,z1),p(x1,z0),y,y1,width,opts);
    const l=x-width-.076,rgt=x+width+.076;
    slab(r(l,z1,rgt,z2),y,.219,style,col,'inside',chalk);
    guard(p(l,z1),p(l,z2),y,y,1.105);
    guard(p(rgt,z1),p(rgt,z2),y,y,1.105);
    guard(p(l,z2),p(rgt,z2),y,y,1.105);
    b(x0,y0+.018,z0-s*.21,width,.015,.056,'metal','#917752');
    b(x1,y1+.027,z0-s*.216,width,.014,.052,'metal','#917752');
    const u0=Math.min(x,x0+u*mode),u1=Math.max(x,x0+u*mode);
    if(end)guard(p(u0,z0-s*.035),p(u1,z0-s*.035),y1,y1,1.103);
  }
  function trayLift(f,x,z,y0,y1,w=2.472,d=2.823){
    const {p,b}=f;
    b(x,(y0+y1)*.5,z,w,y1-y0,d,'inside','#c9c7bb',true);
    b(x,y0+1.133,z+.5*d+.055,1.44,2.211,.112,'metal','#889196');
    b(x,y0+1.133,z+.5*d+.114,.027,2.215,.01,'metal','#343f47');
  }

  const canteenPoly=[[-33.54,-10.05],[30.651,-10.05],[30.651,2.32],[16.265,2.32],[16.265,15.879],[-8.511,15.879],[-8.511,2.572],[-33.54,2.572]];
  const cafeFloor='#b1aea4',cafeFrame='#455057',cafeTile='#dad4c8';
  function canteenWing(f){
    const {i,p,r,b,t,post}=f;
    const y0=floorY(i),top=deck9-.439;
    for(const side of [-1,1]){
      const l=side<0?-23.442:2.068,h=side<0?-1.214:23.423;
      const c=(l+h)/2;
      const southL=side<0?8.028:8.217,southR=side<0?8.107:8.349,u=side<0?h:l;
      const poly=[p(l,-8.198),p(h,-8.198),p(h,southR),p(l,southL)];
      slab(poly,y0,.225,'tiles',cafeFloor,'stone',chalk);
      flat(poly,top,'ceiling',chalk,[],false,true);
      rim(poly,top,deck9-.139,'clad',cafeTile);
      // The paired dining rooms flank the north-south open slot.
      f.w(l,-8.134,h,-8.134,y0-.127,top,.179,'clad',cafeTile);
      const ext=side<0?l:h;
      f.w(ext,-8.134,ext,-3.313,y0-.148,top,.165,'clad',cafeTile);
      tradeCurtain(p(ext,-3.314),p(ext,southL),y0,top,{endLite:true,key:'courtGlass'});
      f.w(u,-8.134,u,.634,y0-.134,top,.184,'clad',cafeTile);
      tradeCurtain(p(u,.627),p(u,side<0?southR:southL),y0,top,{x:5.679,w:2.23,red:true});
      const xmid=side<0?-11.901:12.52;
      tradeCurtain(p(l,southL),p(h,southR),y0,top,{x:xmid-l,w:2.79,red:false,label:'第二学生餐厅 · 九栋'+(side<0?'西':'东')+'门'});
      for(let j=0;j<5;j++){
        const x=lerp(l+.761,h-.761,(j+.5)/5);
        b(x,y0+2.677,-8.267,2.468,.824,.096,'vision','#5b7278');
        b(x,y0+2.677,-8.345,2.475,.858,.027,'louverRail','#acb9b8');
      }
      downlightGrid(f,l,-7.714,h-l,15.372,top,7,5,{square:true,pitch:1.27,warm:.214});
      for(const x of [l+5.656,h-5.562])cassette(f,x,top,2.143);
      for(const x of [l+.163,xmid-1.788,xmid+1.766,h-.183])post(x,7.981,y0,top,.29,.322);
    }
  }
  function hallPodium(f){
    const {p,r,poly,b,t,c,pt,post}=f;
    const outline=poly(canteenPoly),y0=floorY(18),y1=deck18,y2=Y(52.67);
    const stairvoid=r(-32.91,-6.546,-28.455,.561);
    const lift=r(-27.71,-4.857,-25.26,-2.121);
    slab(outline,y0,.973,'tiles',cafeFloor,'stone','#989894');
    slab(outline,y1,.417,'tiles',cafeFloor,'ceiling',chalk,[stairvoid,lift]);
    slab(outline,y2,.443,'floor','#b0aea7','ceiling',chalk);
    const T=y2-.448;
    for(const [k,y,h] of [[0,y0,y1-.425],[1,y1,T]]){
      const z=2.516;
      const panes=(a,b,options)=>tradeCurtain(p(...a),p(...b),y,h,{key:'courtGlass',endLite:true,red:!k,...options});
      const facadeTop=(a,b)=>{
        strip(p(...a),p(...b),h-.129,h+.437,.35,'clad',cafeTile);
        strip(p(...a),p(...b),h-.173,h-.134,.426,'metal',lightSteel);
      };
      if(k){
        // The bridge runs through this glazed gallery at level two.
        panes([-33.477,2.473],[-33.477,-10.04],{x:10.646,w:3.318});
        panes([-33.497,-10.017],[-10.67,-10.017]);
        panes([-10.673,-10.017],[-7.122,-10.017],{x:1.772,w:3.411});
        panes([-7.121,-10.017],[15.3,-10.017]);
        panes([15.304,-10.017],[30.621,-10.017],{x:1.89,w:3.309});
        panes([30.613,-10.036],[30.613,2.318],{x:1.775,w:3.276});
        for(const [l,u]of [[-33.49,-10.724],[-7.079,15.258],[18.979,30.642]]){
          guard(p(l,-10.183),p(u,-10.183),y,y,1.19,'metal',brightGrey,{solid:false});
        }
        for(let j=0;j<47;j++){
          const q=lerp(-32.92,30.144,j/46);
          b(q,y+.015,-8.35,.028,.009,2.731,'metal','#989894');
        }
        for(const v of [-9.741,-6.729])b(-1.481,y+.014,v,63.62,.012,.104,'metal','#838b88');
        for(let j=0;j<22;j++)b(-32.574+j*2.902,y+3.782,-8.372,1.057,.038,.173,'light','#f3f3df');
        for(let j=0;j<27;j++) {
          const v=2.179-j*.457;
          b(30.861,h-1.206,v,.439,2.036,.068,'metal','#555f62');
          b(31.084,h-1.205,v,.033,2.044,.095,'aluminium','#768087');
        }
        b(31.145,h-.298,-3.838,.442,.811,12.484,'clad',chalk);
        t('第二学生餐厅',31.377,h-.266,-1.883,5.665,.777,'#374152',PI/2,{px:112,weight:760,depth:.063});
        t('No.2 Cafeteria',31.377,h-.351,-6.827,3.866,.518,'#374152',PI/2,{px:72,weight:740,depth:.051});
      }else{
        f.w(-33.451,2.465,-33.451,-10.022,y-.453,h,.2,'clad',MARBLE);
        f.w(-33.452,-10.015,30.548,-10.015,y-.556,h,.235,'clad',MARBLE);
        panes([30.615,-10.027],[30.615,2.318],{x:2.058,w:2.986,label:'第二学生餐厅 · 十栋一楼东门'});
        for(let j=0;j<12;j++){
          const x=-31.836+4.034*j;
          b(x,y+2.972,-10.155,2.626,1.079,.137,'vision','#394f54');
          b(x,y+2.972,-10.244,2.624,1.087,.064,'louverRail','#93a39f');
        }
      }
      panes([16.274,2.314],[30.616,2.314]);
      panes([16.264,15.882],[16.264,2.323],{fin:k?.31:0,spacing:.933});
      panes([-8.524,15.87],[16.268,15.87],{fin:k?.299:0,spacing:.989});
      panes([-8.524,2.555],[-8.524,15.872],{fin:k?.322:0,spacing:.959});
      panes([-33.479,2.494],[-8.515,2.494],{spacing:1.411});
      for(let j=0;j<8;j++)facadeTop(canteenPoly[j],canteenPoly[(j+1)%8]);
      for(const [x,v] of [[-33.286,2.284],[-33.283,-9.776],[30.377,-9.786],[30.377,-6.034],[30.377,2.109],[16.043,2.105],[16.044,15.652],[-8.317,15.652],[-8.31,2.265]]){
        post(x,v,y,h,.457,.465);
      }
      for(const v of [7.261,11.527]){
        for(const x of [-8.314,16.062])post(x,v,y,h,.449,.44);
      }
      for(const x of [-3.875,1.531,7.123,12.079])post(x,15.652,y,h,.471,.455);
      downlightGrid(f,-27.41,-6.217,57.282,8.47,h,18,3,{square:true,pitch:1.066,warm:.171});
      downlightGrid(f,-8.334,2.523,24.412,12.648,h,8,5,{square:false,rim:true});
      for(const x of [-5.302,.804,7.222,13.361])for(const v of [6.78,12.204])cassette(f,x,h,v);
      for(const x of [-22.197,-14.342,16.129,25.368])cassette(f,x,h,-2.141);
      spot(...pt(-30.431,h,1.129),.193);
      for(const v of [-5.231,1.339])b(-1.092,h-.161,v,63.856,.266,.239,'inside','#ebe8df');
    }
    for(const [a,b] of [[[-8.5,15.873],[16.26,15.873]],[[16.26,15.87],[16.26,2.33]],[[-8.5,2.5],[-8.5,15.87]]]){
      wall(p(...a),p(...b),y2-.071,y2+.741,.234,'clad',chalk,true);
      strip(p(...a),p(...b),y2+.741,y2+.815,.289,'metal','#bdbdb9');
    }
    pairedStair(f,-30.681,.523,-4.948,y0,y1,2.114,{steps:16,landing:1.512});
    for(const x of [-32.922,-28.463])guard(p(x,-6.507),p(x,.507),y1,y1,1.164);
    guard(p(-32.946,-6.527),p(-28.433,-6.527),y1,y1,1.143);
    landingLift('第二学生餐厅',f,-26.488,-3.486,2.46,2.74,[y0,y1]);
    t('二层餐厅',-30.498,y1+.306,-6.421,2.161,.431,'#f1eeda',0,{bg:'#6a5448',sub:'DINING HALL',px:56});
    for(const x of [-27.942,-25.074]){
      b(x,(y0+y2)/2,-3.476,.367,y2-y0,2.762,'clad',cafeTile,true);
    }
    for(const [a,b]of [[[-33.424,2.52],[-8.54,2.52]],[[-33.424,-9.933],[30.645,-9.933]],[[30.645,-9.933],[30.645,2.26]],[[30.645,2.26],[16.217,2.26]],[[-33.424,-9.933],[-33.424,2.52]]]){
      wall(p(...a),p(...b),y2-.093,y2+.691,.242,'clad',chalk,true);
    }
    for(let i=0;i<10;i++){
      const x=-31.16+i*5.178;
      b(x,y2+.497,-3.997,2.38,.948,3.345,'metal','#8a9697');
      for(const d of [-1,1])cylinder(...pt(x,y2+1.014,-3.997+d*.766),.686,.153,'metal','#414949',false,11);
    }
  }


  // Additional canopy occlusion on the east-facing entry glass and on
  // the short tunnel just behind the retaining wall. Keep the passage
  // under the deck legible; direct lights still illuminate it after dark.
  function porticoLighting() {
    for(const key of ['paving','clad','pearl','drivePavers','courtGlass','glass','stone','metal','aluminium','vision','floor','garageP','leafWall','wood','plaster']) {
      const m=mat[key]; if(!m)continue;
      const old=m.onBeforeCompile,previous=m.customProgramCacheKey();
      m.onBeforeCompile=function(s,r) {
        old.call(this,s,r);
        if(!s.fragmentShader.includes('varying vec3 vLifeProbe;'))return;
        const mark='#include <opaque_fragment>';
        s.fragmentShader=s.fragmentShader.replace(mark,`
   // Both bays are deep: the forward face is visible under a high canopy
   // and the lower lane extends under another concrete slab. Daylight
   // admitted at the open edge decays separately for each of these bays.
   if(vLifeProbe.x> -187.12&&vLifeProbe.x< -111.38&&vLifeProbe.z> -547.68&&vLifeProbe.z< -517.9&&vLifeProbe.y<53.066&&vLifeProbe.y>38.78){
    vec2 dx686=vLifeProbe.xz+vec2(155.93,516.63);
    vec2 fp686=mat2(.981402,.191963,-.191963,.981402)*dx686;
    float x686=fp686.x,z686=fp686.y,y686=vLifeProbe.y;
    float foot686=smoothstep(14.81,16.07,x686)*(1.-smoothstep(30.413,34.125,x686))*
       smoothstep(-22.986,-21.999,z686)*(1.-smoothstep(-10.011,-9.613,z686));
    float sky686=smoothstep(16.19,34.07,x686);
    float cover686=foot686*(1.-smoothstep(51.483,52.641,y686));
    float shadow686=cover686*(.666-.224*sky686);
    float bore686=(1.-smoothstep(16.989,21.112,x686))*smoothstep(-21.38,-20.589,z686)*
       (1.-smoothstep(-15.618,-14.756,z686))*(1.-smoothstep(43.084,43.419,y686));
    float aperture686=smoothstep(11.387,18.795,x686);
    float wt686=smoothstep(38.859,39.341,y686)*(1.-smoothstep(43.121,43.443,y686));
    float tunnel686=bore686*wt686*(.962-.032*aperture686)*smoothstep(4.884,10.733,x686);
    float c686=smoothstep(29.344,30.32,x686)*(1.-smoothstep(30.843,33.164,x686))*
       smoothstep(-10.213,-9.924,z686)*(1.-smoothstep(1.894,2.632,z686))*
       (1.-smoothstep(47.837,48.401,y686));
    float awning686=smoothstep(30.894,32.663,x686)*(1.-smoothstep(43.137,47.304,x686))*
       (1.-smoothstep(1.368,2.441,abs(z686+8.282+.07558*(x686-30.581))))*
       smoothstep(43.768,46.386,y686)*(1.-smoothstep(47.838,48.226,y686));
    
    float eye686=smoothstep(29.204,30.534,x686)*(1.-smoothstep(30.802,33.116,x686))*
        (1.-smoothstep(1.22,1.885,abs(z686+8.129)))*smoothstep(42.306,43.206,y686)*(1.-smoothstep(47.65,48.196,y686));
    float far686=(1.-smoothstep(10.18,18.99,x686))*smoothstep(-21.487,-20.857,z686)*
        (1.-smoothstep(-15.372,-14.942,z686))*(1.-smoothstep(43.008,43.432,y686));
    vec2 view686=cameraPosition.xz+vec2(155.93,516.63);
    float fromRoad=smoothstep(14.46,28.69,dot(view686,vec2(.981402,-.191963)));
    float broad686=max(max(shadow686,tunnel686),max(.825*c686,.475*awning686));
    broad686=max(broad686,.859*eye686);
    float day686=(1.-.81*lifeNight)*1.18;
    outgoingLight*=mix(1.,.065,far686*fromRoad*(1.-lifeNight));
    outgoingLight*=mix(vec3(1.),vec3(.048,.055,.065),min(.986,broad686*day686));
    #ifndef USE_TRANSMISSION
    if(c686>.01&&diffuseColor.a<.84){
      vec2 delta686=cameraPosition.xz+vec2(155.93,516.63);
      float front686=smoothstep(30.61,30.92,dot(delta686,vec2(.981402,-.191963)));
      float mix686=clamp(day686*c686*front686,.0,1.);
      float edge686=1.-max(.0,dot(normal,normalize(vViewPosition)));
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.317,.371,.426)+vec3(.004,.007,.008)*(.43+edge686),mix686);
      diffuseColor.a=mix(diffuseColor.a,.813-.115*edge686,mix686);
    }
    #endif
   }
`+mark);
      };
      m.customProgramCacheKey=()=>previous+'-portico';
    }
  }
  // East portico of the Second Student Canteen. At the 2022 panorama the
  // entrance arrows cross the dark brick forecourt directly under the bridge.
  // Keep the running lane, its centre dashes, elevation and original collider.
  function diningApron(f) {
    const {p,b,pt}=f,oldSeed=seed;
    const g=(x,z)=>terrain(p(x,z),Y(42.255));
    // Sample the same vertices the walkable surface uses. The curb-side
    // platform has a different crossfall from the ramp lip and the road.
    const triangles=[];
    if (land?.verts&&land?.indices) {
      const P=land.verts,I=land.indices;
      for(let j=0;j<I.length;j+=3){
        const idx=I[j]*3;
        if(P[idx]< -138||P[idx]>-99||P[idx+2]< -556||P[idx+2]>-507)continue;
        const points=[];
        for(let k=0;k<3;k++){
          const a=I[j+k]*3;
          const [x,z]=f.uv(worldCoord(P[a],P[a+2]));
          points.push([x,z,Y(P[a+1])]);
        }
        if(points.every(p=>p[0]<29.2)||points.every(p=>p[0]>47.901)||
           points.every(p=>p[1]< -22.914)||points.every(p=>p[1]>-4.013))continue;
        const [[x0,z0,y0],[x1,z1,y1],[x2,z2,y2]]=points;
        const det=(z1-z2)*(x0-x2)+(x2-x1)*(z0-z2);
        if(Math.abs(det)<1e-8)continue;
        triangles.push([Math.min(x0,x1,x2),Math.max(x0,x1,x2),Math.min(z0,z1,z2),Math.max(z0,z1,z2),x2,z2,(z1-z2)/det,(x2-x1)/det,(z2-z0)/det,(x0-x2)/det,y2,y0-y2,y1-y2]);
      }
    }
    function grade(x,z) {
      for(const q of triangles){
        if(x<q[0]||x>q[1]||z<q[2]||z>q[3])continue;
        const dx=x-q[4],dz=z-q[5],u=q[6]*dx+q[7]*dz,v=q[8]*dx+q[9]*dz;
        if(u>=-.0001&&v>=-.0001&&u+v<=1.0001)return q[10]+q[11]*u+q[12]*v;
      }
      return g(x,z);
    }
    const surface=(x,z,h=0)=>pt(x,grade(x,z)+h,z);
    function sheet(x,z,w,d,off,key,col,r=1) {
      const W=Math.max(1,Math.ceil(Math.abs(w)/.53)),H=Math.max(1,Math.ceil(Math.abs(d)/.53));
      for(let i=0;i<W;i++)for(let j=0;j<H;j++){
        const u=x+w*i/W,v=z+d*j/H,X=u+w/W,Z=v+d/H;
        const uv=[[u,v],[u,Z],[X,Z],[X,v]];
        quad(key,col,...uv.map(([a,c])=>surface(a,c,off)),uv.map(([a,c])=>[r*a,r*c]));
      }
    }
    const c=canvas(512,512);
    if(c){
      paintRect(c,'#777a78',0,0,512,512);
      for(let j=0;j<16;j++)for(let i=-(j&1);i<8;i++){
        const a=(i+(j&1)*.5)*64,d=j*32,w=Math.floor(rand(182,206));
        paintRect(c,'rgb('+w+','+(w+1)+','+(w+3)+')',a+.37,d+.41,63.26,31.18);
        line(c,'#e1e0dd77',a+1,d+.85,a+63,d+.85,.781);
      }
      noise(c,43);
    }
    const texp=map(c,1.971,1.971);
    standard('drivePavers',{map:texp,bumpMap:texp,bumpScale:.0024,roughness:.89,metalness:.005},.044,.061);
    // Paving follows the two surfaces of the vehicle crossing. Raised edges
    // are kept outside the clear lane. Paint stays below 60 mm above grade.
    sheet(30.48,-14.219,12.744,8.641,.022,'drivePavers','#8b8b86',.778);
    sheet(30.06,-21.066,13.102,6.847,.021,'drivePavers','#666867');
    sheet(30.06,-21.06,3.469,6.839,.031,'drivePavers','#879299',1.19);
    for(let z of [-14.17,-9.811,-6.352])sheet(30.603,z,12.59,.381,.032,'drivePavers','#535551');
    for(let x of [37.709,39.124]){
      sheet(x-.369,-13.481,.818,.682,.038,'stone','#363839');
      sheet(x-.338,-13.444,.755,.616,.044,'drivePavers','#a3a4a4',1.372);
      for(let j of [-.249,.255])sheet(x+j,-13.401,.081,.028,.048,'metal','#424340');
    }
    // A filled turn arrow, with a lightly worn head and a long centre stem.
    const cream='#dedfd9',yellow='#e8b446';
    for(const z of [-14.432,-20.678])sheet(30.018,z,13.131,.139,.043,'drivePavers',yellow);
    const arrow=(tip,z,dir,L)=>{
      const x0=dir>0?tip:tip-L;
      sheet(dir>0?tip+.72:x0,z-.088,L-.726,.176,.049,'drivePavers',cream);
      const shape=[[0,0],[1.082,.406],[.779,.016],[1.082,-.406]];
      const uv=shape.map(([x,v])=>[tip+x*dir,z+v]);
      if(dir<0)uv.reverse();
      quad('drivePavers',cream,...uv.map(([x,v])=>surface(x,v,.049)),uv);
    };
    arrow(32.013,-16.259,1,1.604);
    arrow(37.678,-16.415,1,3.505);
    arrow(40.475,-19.129,-1,3.515);
    for(let j=0;j<8;j++)sheet(41.176,-20.47+j*.789,1.726,.328,.049,'drivePavers','#dedbd3');
    // Low stone bed returns at the foot of the parking sign.
    b(30.231,Y(42.69),-21.664,.47,.618,1.639,'clad','#a99e87',true);
    b(30.231,Y(42.984),-21.664,.501,.067,1.672,'stone','#bbb8ab');
    for(let j=0;j<4;j++)tree(p(30.224,-21.079-j*.372),.486+rand(-.027,.056),5,1.113,Y(42.964),false);
    // The hedge along the east glazing is beyond both door swings. Its two
    // restrained trunks and braces leave room to board at the covered stop.
    hedgeLine(p(31.19,-5.974),p(31.19,1.894),.712,1.118,{stone:'#9a9683',col:'#b2be85'});
    for(const [x,z,h,w] of [[31.234,-4.419,8.707,1.215],[31.147,-1.176,7.548,1.113],[31.218,1.284,8.915,1.08]]){
      const y=g(x,z);
      tree(p(x,z),h,2,w,y+.224,true);
      for(let j=0;j<3;j++){
        const a=j*2.094+.14;
        beam(pt(x+.448*Math.sin(a),y+.23,z+.846*Math.cos(a)),pt(x+.079*Math.sin(a),y+2.661,z+.098*Math.cos(a)),.064,.062,'metal','#b9af98');
      }
      cylinder(...pt(x,y+2.559,z),.123,.129,'metal','#655742',false,13);
    }
    seed=oldSeed;
  }

  // Pressed aluminium signs share a single enamel chart. Individual traffic
  // symbols and Chinese lettering are drawn at local scale for close viewing.
  function garageSigns(f){
    const {b,pt}=f,c=canvas(1024,1024);
    if(c){
      paintRect(c,'#efefea',0,0,1024,1024);
      function word(text,x,y,w,h,col='#172d48',weight=600) {
        c.fillStyle=col;c.font=weight+' '+h+'px '+cjk;
        c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y,w);
      }
      const rect=(x,y,w,h,bg)=>paintRect(c,bg,x,y,w,h);
      const ring=(x,y,r,color='#b8302d')=>{
        c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='#f4f3ec';c.fill();
        c.strokeStyle=color;c.lineWidth=r*.136;c.stroke();
      };
      rect(0,0,341,341,'#1958a1');word('P',169,185,289,313,'#fffdf6',700);
      ring(510,171,146);word('15',510,178,231,151,'#262827',570);
      ring(851,171,146);
      c.fillStyle='#373637';c.beginPath();c.moveTo(737,150);c.lineTo(823,150);c.lineTo(909,99);c.lineTo(909,219);c.lineTo(823,180);c.lineTo(737,180);c.closePath();c.fill();
      for(let j=0;j<3;j++)line(c,'#373637',918,174,955,120+j*43,11);
      line(c,'#b63229',751,72,951,266,21);
      rect(2,344,247,331,'#f7f7ee');
      c.lineWidth=9;c.strokeStyle='#2c3d46';c.strokeRect(8,350,235,320);
      word('入口',126,429,208,77);word('↙ P',124,568,216,97,'#232827');
      rect(0,693,1024,112,'#243d65');word('地下停车场    车辆慢行',512,751,968,77,'#f8f8ec');
      for(const [j,txt]of ['15','2.2','!',''].entries()){
        const x=146+j*244;
        ring(x,916,72);word(txt,x,916,115,72,'#303338');
        if(j===3) {
          c.fillStyle='#393a38';c.beginPath();c.moveTo(x-44,904);c.lineTo(x-15,904);c.lineTo(x+22,881);c.lineTo(x+22,942);c.lineTo(x-15,921);c.lineTo(x-44,921);c.closePath();c.fill();
          line(c,'#aa3233',x-45,875,x+48,954,9);
        }
      }
    }
    const tex=map(c);
    standard('garageP',{map:tex,roughness:.356,metalness:.122},.063,.115);
    const face=(x,h,z,w,d,x1,z1,x2,z2)=>{
      const uv=[[x1,1024-z2],[x2,1024-z2],[x2,1024-z1],[x1,1024-z1]].map(pair=>pair.map(v=>v/1024));
      quad('garageP','#fcfcf8',pt(x,Y(h-d/2),z+w/2),pt(x,Y(h-d/2),z-w/2),pt(x,Y(h+d/2),z-w/2),pt(x,Y(h+d/2),z+w/2),uv);
    };
    const xx=30.338,cz=-20.786;
    for(const [z,y] of [[cz,45.49]]){
      b(xx-.117,Y((42.782+y)/2),z,.059,y-42.782,.052,'metal','#5f666d');
      b(xx-.121,Y(42.77),z,.182,.084,.226,'metal','#6f726e');
      b(xx-.125,Y(44.687),z+.448,.064,.075,1.669,'metal','#525b60');
      b(xx-.094,Y(44.385),z+.933,.065,.694,.062,'metal','#616969');
    }
    b(xx-.017,Y(45.253),cz,.065,.868,.944,'metal','#d8d9d7',true);
    face(xx+.022,45.253,cz,.936,.857,1,1,338,339);
    b(xx-.017,Y(44.691),cz+.963,.078,.824,.658,'metal','#dddeda',true);
    face(xx+.03,44.691,cz+.963,.646,.814,1,344,249,674);
    for(let j=0;j<2;j++){
      const y=44.489-j*.697;
      for(let k=0;k<44;k++){
        const P=n=>{const t=n*TAU/44;return [.32*Math.cos(t),.32*Math.sin(t)]};
        const [u0,v0]=P(k),[u1,v1]=P(k+1);
        const hit=(u,v)=>pt(xx+.017,Y(y+v),cz-u);
        const uv=(u,v)=>[(510+j*341+u*485)/1024,1.-(171-v*485)/1024];
        quad('garageP','#f9f8f3',hit(.0,.0),hit(u0,v0),hit(u1,v1),hit(.0,.0),[uv(.0,.0),uv(u0,v0),uv(u1,v1),uv(.0,.0)]);
        quad('metal','#999f9e',hit(u0,v0),hit(u1,v1),pt(xx-.047,Y(y+v1),cz-u1),pt(xx-.047,Y(y+v0),cz-u0));
      }
    }
    b(17.165,Y(43.527),-17.696,.079,.931,4.447,'metal','#5b6061');
    face(17.216,43.527,-17.696,4.417,.917,2,694,1022,1012);
  }

  function parkingEntrance(f){
    const {p,pt,r,b,t,w,post}=f;
    const y=r=>Y(39.618+2.85*clamp((r-8)/22));
    const yTop=Y(43.486);
    const a=-24.997,d=29.951,z0=-20.926,z1=-15.086;
    // Clad return walls enclose the cut down to the vehicle entrance.
    for(const [min,max]of [[-22.63,-20.92],[-15.089,-13.535]]){
      const top=min< -20?yTop+.023:Y(42.469);
      const ring=f.r(a,min,d,max);
      slab(ring,top,4.12,'clad',MARBLE,'stone','#837d72',[],true,'clad','#d3c7b1');
    }
    const rib=zz=>p(30.511,zz);
    const edge=f.r(15.871,-13.562,30.534,-10.094);
    b(17.352,Y(45.179),-11.706,3.073,5.599,3.505,'clad',MARBLE,true);
    for(const zz of [-10.149,-13.5]){
      const low=Y(42.362);
      const sides=[[30.598,Y(42.571)],[25.448,Y(45.375)],[24.101,Y(45.375)],[18.923,deck18]];
      for(let k=1;k<sides.length;k++){
        const [u,y0]=sides[k-1],[v,y1]=sides[k],A=p(u,zz),B=p(v,zz);
        quad('clad',MARBLE,to3(A,low-.046),to3(B,low-.046),to3(B,y1-.155),to3(A,y0-.155),[[0,0],[u-v,0],[u-v,y1-low],[0,y0-low]]);
        cwall(A,B,low-.13,Math.min(y0,y1)-.128,.153);
      }
    }
    for(const [l,h]of [[a,8],[8,d]]){
      const lo=y(l),hi=y(h);
      walkBand(p(l,(z0+z1)*.5),p(h,(z0+z1)*.5),lo,hi,z1-z0,{depth:.154,rails:0,col:'#727c7e',key:'stone'});
      for(const z of [z0,z1]) {
        const A=p(l,z),B=p(h,z);
        const u=z>-16&&l===8?Y(42.523):yTop+.132;
        const up0=to3(A,yTop+.132),up1=to3(B,u);
        quad('clad','#c6bda8',to3(A,lo-.327),to3(B,hi-.327),up1,up0,[[0,0],[h-l,0],[h-l,4],[0,4]],[.52,.52,.81,.81]);
        cwall(A,B,lo-.223,u+.015,.236);
        beam(to3(A,yTop+.157),to3(B,u+.025),.29,.131,'clad','#c7bfae');
        beam(to3(A,lo+.191),to3(B,hi+.191),.295,.376,'pearl','#948d7d');
        for(let u=l+.448;u<h-.193;u+=.893){
          b(u,y(u)+.191,z,.347,.321,.39,'metal','#716f69',false,0,0,l===8?.129:0);
          if((Math.round((u-l)/.893)%3)===0)b(u,y(u)+.675,z,.188,.066,.083,'pearl','#a87e4d');
        }
      }
    }
    for(let j=0;j<46;j++){
      const u=8.313+j*.47;
      b(u,y(u)+.012,-18,.048,.019,5.271,'metal','#777b78',false,0,0,.129);
    }
    for(let j=0;j<15;j++){
      const u=-22.79+j*3.469;
      b(u,y(u)+.024,-18.013,1.523,.018,.11,'pearl','#dfd6ac',false,0,0,u>8?.129:0);
    }
    const lo=y(a);
    b(a,(lo+yTop)/2,-18.003,.321,yTop-lo,5.963,'clad','#3c3a33',true);
    b(a+.237,lo+1.684,-18,.096,2.773,5.346,'metal','#373c3a');
    b(a+.296,lo+1.684,-18,.065,2.67,5.201,'louverRail','#494a44');
    slab(r(a-.36,z0-.384,11.279,z1+.357),yTop+.089,.406,'paving','#d1d2cb','stone','#676a6a');
    for(let k=0;k<9;k++){
      const u=-22.313+k*3.887;
      b(u,yTop-.496,-18.011,.342,.312,5.966,'clad','#b2a898');
      b(u,yTop-.674,-18.05,1.289,.049,.135,'light','#f4f0db');
      if(k%2===0)b(u,yTop-.202,-18.022,.213,.098,5.622,'metal','#555c5e');
    }
    for(let k=0;k<3;k++)b(-7.448,yTop-.487,-15.726-k*.295,33.233,.133,.143,'metal',k===0?'#aa3929':'#737c7b');
    for(const z of [-15.99,-20.11]){
      b(11.377,yTop-.209,z,.313,.497,1.537,'metal','#253244');
      t(z===-15.99?'↓ 入口':'出口 ↑',11.549,yTop-.207,z,1.256,.335,'#f8f9ec',PI/2,{px:53});
    }
    b(11.38,yTop-.214,-18.04,.331,.488,2.425,'metal','#2d3b53');
    t('地下车库',11.555,yTop-.195,-18.04,2.074,.409,'#f8f8f0',PI/2,{sub:'PARKING',px:64});
    b(11.349,yTop-.724,-18.033,.082,.111,5.277,'metal','#d7b73c');
    for(const z of [-15.633,-20.551])b(11.334,yTop-.553,z,.04,.389,.061,'metal','#5a5f62');
    for(let k=0;k<8;k++)b(11.349,yTop-.721,-20.441+.671*k,.087,.119,.319,'metal','#303330');
    for(const [x,w] of [[-25.764,.89],[-8.787,.87],[10.588,.917]])b(x,yTop+.018,-18.011,w,.046,5.59,'stone','#8d837c');
    garageSigns(f);
    diningApron(f);
    porticoLighting();
    // The paired doors are separate moving objects. Reuse the neighbouring
    // curtain wall's planar reflection when both leaves are near the frame.
    const leaf=mat.courtGlass.clone();
    leaf.name='Life · east entry glass';
    leaf.vertexColors=false;leaf.side=T.FrontSide;leaf.transparent=true;
    leaf.color.set('#617073');leaf.opacity=.433;
    leaf.onBeforeCompile=mat.courtGlass.onBeforeCompile;
    leaf.customProgramCacheKey=()=>mat.courtGlass.customProgramCacheKey()+'-entry';
    const rail=doorMats.aluminium.clone();
    rail.color.set('#5f6a68');rail.roughness=.38;
    materials.add(leaf);materials.add(rail);
    for(const d of doors){
      if(d.label!=='第二学生餐厅 · 十栋一楼东门')continue;
      for(const part of d.pivot.children) {
        if(part.material===doorMats.glass)part.material=leaf;
        if(part.material===doorMats.aluminium)part.material=rail;
      }
    }

    // Tapered centre dashes, nonslip bars, and low markers continue into the dim section.
    for(let i=0;i<9;i++){
      let u=16.688+i*1.494;
      for(let z of [-15.664,-20.361])
         b(u,y(u)+.031,z,1.51,.016,.098,'pearl','#ecb429',false,0,0,.129)
    }
    for(let j=0;j<2;j++){
      const s=1-j*2,x=25.09,z=-18.006+s*1.289;
      b(x+s*.585,y(x+s*.585)+.039,z,2.755,.021,.109,'pearl','#efeee3',false,0,0,.129);
      for(let t of [-1,1]){
       const r=x-.527*s;
       b(r,y(r)+.039,z+t*.217,.996,.019,.093,'pearl','#efeee3',false,-s*t*.463,0,.113)
      }
    }

    // A two-link barrier stays below the fire mains in this low bay. The
    // outer link is counter-rotated by the same angle as the driven arm.
    const armPivot=new T.Group(),center=f.pt(5.427,lo+.941,-15.714);
    armPivot.position.set(...center);armPivot.rotation.y=f.yaw;
    getZone('plinth18').add(armPivot);
    const elbow=new T.Group(),tip=new T.Group();
    armPivot.add(elbow);elbow.add(tip);
    const proximal=1.786,distal=4.576-proximal;
    tip.position.z=-proximal;
    function movingRail(pivot,L,n,phase){
      const count=n+6,mesh=new T.InstancedMesh(protoGeo('box'),mat.metal,count);
      const add=(j,x,y,z,w,h,d,col)=>{
        matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);
        mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,color(col));
      };
      for(let j=0;j<n;j++)
        add(j,0,0,-L*(j+.5)/n,.077,.113,L/n+.0002,(j+phase)%2?'#e4e2ce':'#b53626');
      for(let j=0;j<2;j++){
        add(n+j,0,(j-.5)*.116,-L/2,.081,.009,L,'#acafa4');
        add(n+2+j,0,0,-L*j,.089,.137,.079,'#454744');
        add(n+4+j,0,0,-L*j,.115,.094,.054,'#afb3aa');
      }
      mesh.receiveShadow=mesh.castShadow=true;pivot.add(mesh);
      const link={pivot,offset:[0,0,-L*.5],size:[.093,.139,L],active:false,parkWhenClosed:true};
      kinematics.push(link);
      return link;
    }
    const drive=movingRail(elbow,proximal,5,0),blade=movingRail(tip,distal,8,1);
    b(5.426,lo+.649,-15.716,.493,1.296,.449,'metal','#d3a142',true);
    b(5.426,lo+1.201,-15.716,.509,.171,.461,'metal','#41484a');
    b(5.426,lo+.085,-15.716,.533,.17,.472,'metal','#333834');
    b(5.426,lo+1.304,-15.716,.523,.038,.473,'metal','#ad9f7b');
    b(5.681,lo+.652,-15.716,.024,.836,.336,'metal','#be8a32');
    b(5.695,lo+.984,-15.716,.012,.082,.214,'metal','#302d26');
    b(5.696,lo+1.199,-15.716,.034,.072,.299,'metal','#222926');
    for(let j=0;j<6;j++)b(5.694,lo+.327+.04*j,-15.711,.014,.015,.221,'metal','#554c39');
    bar(pt(5.427,lo+.941,-15.718),pt(5.427,lo+.941,-15.995),.097,'metal','#434844',18);
    for(let sign of [-1,1]){
      const z=-18+sign*2.727;
      b(5.419,lo+.567,z,.151,.167,.122,'metal','#393833');
      b(5.419,lo+.566,z-sign*.062,.077,.042,.015,'metal','#8a3a2d');
    }
    const indicator=new T.InstancedMesh(protoGeo('box'),mat.light,1);
    matrix.makeScale(.017,.037,.215);matrix.setPosition(.284,.258,0);
    indicator.setMatrixAt(0,matrix);armPivot.add(indicator);
    function signal(raised){
      indicator.setColorAt(0,color(raised?'#559754':'#9a352a'));
      indicator.instanceColor.needsUpdate=true;
    }
    signal(false);
    let open=false,amt=0,operator=null;
    const obstructed=()=>{
      const p=operator?.feet;
      if(!p||p.y>41.133||p.y<38.057)return false;
      const [x,z]=f.uv(worldCoord(p.x,p.z));
      return x>4.965&&x<5.889&&z< -15.772&&z> -20.674;
    };
    const toggle=person=>{
      operator=person;
      if(open&&obstructed())return '请先离开道闸下方，再落杆';
      open=!open;
      signal(open&&amt>.83);
      return open?'道闸抬起':'道闸落下';
    };
    const control=world(pt(5.731,lo+1.143,-15.904));
    interact.push({pos:control,label:()=>open?'落下车库道闸':'抬起车库道闸',action:toggle});
    animations.push(dt=>{
      if(!open&&amt>0&&obstructed())open=true;
      const next=clamp(amt+(open?1:-1)*dt*.523);
      if(next===amt)return;
      if((amt>.83)!==(next>.83))signal(next>.83);
      amt=next;
      elbow.rotation.x=1.551*amt*amt*(3-2*amt);
      tip.rotation.x=-elbow.rotation.x;
      drive.active=blade.active=true;
    });
  }

  // A return tray can have come from any nearby cafeteria. Coordinates
  // are at the supporting surface, not the floor below the counter.
  const dropStations=diningWorld.trayReturns??=[];
  function collect(pos,yaw){
    const pad={pos,yaw,c:Math.cos(yaw),s:Math.sin(yaw)};
    dropStations.push(pad);return pad;
  }
  function quickReturn(o,station){
    // A disabled rigid body can leave its last shape in Rapier's query
    // pipeline until the next sweep. Park the unused body clear of the
    // rack and explicitly re-enable its shape immediately before service.
    let installed=false;
    const zero={x:0,y:0,z:0};
    function ensureRecovery(){
      if(installed||!o.body||!o.col||!o.reset)return;
      const reset=o.reset;
      installed=true;
      o.reset=()=>{
        const active=o.enabled!==false;
        if(active)o.col.setEnabled(true);
        reset();
        if(active)return;
        o.col.setEnabled(false);
        o.body.setTranslation({x:o.pos[0],y:o.pos[1]-6.1,z:o.pos[2]},false);
        o.body.setLinvel(zero,false);o.body.setAngvel(zero,false);
      };
      if(o.enabled===false)o.reset();
    }
    const here=V();
    function padAt(eye,dir){
      let best=null,score=.917;
      for(const pad of dropStations){
        const [x,y,z]=pad.pos;
        if(Math.abs(x-eye.x)>1.38||Math.abs(z-eye.z)>1.38||y>eye.y-.286||y<eye.y-1.136)continue;
        const dx=eye.x-x,dz=eye.z-z;
        const side=dx*pad.c-dz*pad.s,out=dx*pad.s+dz*pad.c;
        if(out<.18||out>1.238||Math.abs(side)>.64)continue;
        here.set(x,y+.053,z).sub(eye);
        const f=here.normalize().dot(dir);
        if(f>score){score=f;best=pad}
      }
      return best;
    }
    o.supportTarget=(eye,dir)=>padAt(eye,dir)?.pos;
    let recent=null,timeout=0,dwell=0,feedback=null;
    o.reshelve=(p,eye,dir,tell)=>{
      const pad=padAt(eye,dir);if(!pad)return;
      const [x,y,z]=pad.pos,d=Math.hypot(x-eye.x,z-eye.z);
      if(!tell)return d>.926?'走近餐具回收台':'归还餐盘';
      if(d>.926||p.speed>.79||p.pitch>-.191){
        tell('走近回收台，停稳后对准台面放下。');return true;
      }
      feedback=tell;recent=pad;timeout=2.77;dwell=0;
      return false;
    };
    animations.push(dt=>{
      if(!installed)ensureRecovery();
      if(!recent)return;
      if((timeout-=dt)<0||o.enabled===false){recent=null;return}
      const b=o.body;
      if(!b?.isEnabled()){dwell=0;return}
      const [x,y,z]=recent.pos,w=o.mesh.position,dx=w.x-x,dz=w.z-z;
      const lateral=dx*recent.c-dz*recent.s,out=dx*recent.s+dz*recent.c;
      if(Math.abs(lateral)>.242||Math.abs(out)>.136||Math.abs(w.y-y-.0525)>.023){dwell=0;return}
      const v=b.linvel();
      if(v.x*v.x+v.y*v.y+v.z*v.z>.012){dwell=0;return}
      if((dwell+=dt)<.87)return;
      recent=null;station.resetTake();feedback?.('餐盘已回收，窗口可以重新取餐。');
    });
    return station;
  }

  // Two rods and two palms, all in the coordinate system of the serving tray.
  // Contact shadows soften as a hand or a chopstick moves up towards the eye.
  const mealContact=new Float32Array(4*8);
  mealContact[3]=-8;
  function contactLighting(shader){
    shader.uniforms.mealContact={value:mealContact};
    shader.fragmentShader=`
      uniform vec4 mealContact[8];
      float occludedBy(vec3 a,vec3 b,vec3 p,float radius){
        vec2 tilt=vec2(.133,.074);
        vec2 delta=b.xz-a.xz+(b.y-a.y)*tilt;
        vec2 rel=p.xz-a.xz-(a.y-p.y)*tilt;
        float along=clamp(dot(rel,delta)/max(dot(delta,delta),.000002),0.,1.);
        vec2 diff=rel-delta*along;
        float h=mix(a.y,b.y,along)-p.y;
        float w=radius+max(h-radius,.0)*.314;
        float intensity=radius/w*smoothstep(-.7*radius,0.,h);
        return intensity*exp2(-1.32*dot(diff,diff)/(w*w));
      }
      float tableLight(vec4 item,vec3 here){
        if(item.x==9.||abs(item.w-mealContact[0].w)>.2)return 1.;
        float stick0=occludedBy(mealContact[0].xyz,mealContact[1].xyz,here,.0043);
        float stick1=occludedBy(mealContact[2].xyz,mealContact[3].xyz,here,.0043);
        float palmL=occludedBy(mealContact[4].xyz,mealContact[5].xyz,here,.049);
        float palmR=occludedBy(mealContact[6].xyz,mealContact[7].xyz,here,.049);
        return (1.-.449*stick0)*(1.-.449*stick1)*(1.-.46*palmL)*(1.-.46*palmR);
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight*=tableLight(ingredient,pastry);
      #include <opaque_fragment>
    `);
  }
  function contacts(g,all,menu){
    const tray=all[0],patch=[];
    const slot=g.userData.sauceSlot;
    const {culinary:flavour,color:rgb,position:P}=g.attributes;
    // Remove the precomputed occlusion only under the resting sticks. The
    // edge, plate, bowl, rice, garnishes and sauces retain their own bake.
    if(!menu.light)for(let i=tray.offset;i<tray.offset+tray.count;i++){
      const x=P.getX(i)-.0173,y=P.getY(i),z=P.getZ(i)-.1172;
      if(y<-.038||Math.abs(x)>.152||Math.abs(z)>.026)continue;
      const old=flavour.getZ(i);
      if(old>=.974)continue;
      const lift=clamp((.026-Math.abs(z))/.012)*clamp((.148-Math.abs(x))/.021);
      patch.push([i,rgb.getX(i),rgb.getY(i),rgb.getZ(i),old,lerp(old,Math.max(old,.924),lift)]);
    }
    function toggle(open){
      menu.light?.(menu.shadowLayers-1,open);
      for(const [i,r,g,b,prev,next]of patch){
        const key=open?next:prev,ratio=key/prev;
        flavour.setZ(i,key);
        rgb.setXYZ(i,r*ratio,g*ratio*(.975+.025*key)/(.975+.025*prev),b*ratio*(.949+.051*key)/(.949+.051*prev));
      }
      if(patch.length)for(const attr of [rgb,flavour]){
        attr.clearUpdateRanges();attr.addUpdateRange(tray.offset*attr.itemSize,tray.count*attr.itemSize);attr.needsUpdate=true;
      }
      if(!open&&mealContact[3]===slot)mealContact[3]=-8;
    }
    const point=V(),dir=V(),inverse=new T.Quaternion();
    const record=(i,v)=>v.toArray(mealContact,4*i);
    function cast(item,hands){
      const m=item.mesh;
      inverse.copy(m.quaternion).invert();
      mealContact[3]=slot;
      for(let j=0;j<2;j++){
        const rod=item.meal.sticks[j];
        point.copy(rod.userData.center).applyQuaternion(rod.quaternion).add(rod.position);
        dir.set(.1085,0,0).applyQuaternion(rod.quaternion);
        record(j*2,point.sub(dir));record(j*2+1,point.addScaledVector(dir,2));
        const palm=hands[j];
        dir.crossVectors(palm.x,palm.y).applyQuaternion(inverse);
        point.copy(palm.position).sub(m.position).applyQuaternion(inverse);
        record(4+j*2,point.addScaledVector(dir,.016));record(5+j*2,point.addScaledVector(dir,.105));
      }
    }
    return {toggle,cast};
  }

  // The top of the table is shared by two pairs of diners. Check the full
  // tray and shift towards the aisle when a cup or a tissue box is in the way.
  function roomForMeal(p,s,o){
    if(!s?.dining||!o?.meal||s.occupied)return null;
    const u=Math.sin(s.a),v=Math.cos(s.a),h=s.posture?.deskY??s.y+.2885;
    const depth=s.dining;
    function gap(x,z){
      if(!p.world?.floor)return 0;
      const hit=p.world.floor(x,h+.283,z,.342);
      if(!hit)return -1;
      return hit.p.y-h;
    }
    for(const side of [0,-.059,.059,-.101,.101]){
      const x=s.x+v*side+u*depth,z=s.z+u*side-v*depth;
      let busy=false;
      for(const a of diningWorld.toys||toys){
        if(a===o||a.enabled===false||!a.mesh?.visible)continue;
        const pt=a.mesh.position,dx=pt.x-x,dz=pt.z-z;
        if(pt.y<h-.027||pt.y>h+.249||Math.abs(dx)+Math.abs(dz)>1.048)continue;
        const m=a.size||[],rx=dx*v+dz*u,rz=-dx*u+dz*v;
        const r=a.cylinder?.[1]??(m[0]?Math.max(m[0],m[2])*.5:a.radius||.111);
        if(Math.abs(rx)<r+.211&&Math.abs(rz)<(a.meal?.152:r)+.152){busy=true;break}
      }
      if(busy)continue;
      let top=h,count=0;
      for(const a of [-.199,0,.199])for(const b of [-.138,0,.138]){
        const dy=gap(x+v*a+u*b,z+u*a-v*b);
        if(dy<-.025||dy>.019){busy=true;continue}
        top=Math.max(top,h+dy);count++;
      }
      if(busy||count<8)continue;
      return {pos:V(x,top+.0534,z),side,depth,top};
    }
  }
  function haveLunch(p,item,camera,tell,place){
    const s=p.seat,m=item.mesh,meal=item.meal;
    const near=V(-Math.sin(s.a),0,Math.cos(s.a)),right=V(Math.cos(s.a),0,Math.sin(s.a));
    const Y=V(0,1,0),X=V(1,0,0),Z=V(0,0,1);
    const Q=()=>new T.Quaternion();
    const qSeat=Q().setFromAxisAngle(Y,-s.a);
    const ease=t=>{t=clamp(t);return t*t*t*(t*(t*6-15)+10)};
    const delta=a=>Math.atan2(Math.sin(a),Math.cos(a));
    const interval=(t,start,end)=>ease((t-start)/(end-start));
    const origin=camera.position.clone(),face=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ');
    const oldZoom=p.zoom,startPos=m.position.clone(),startQ=m.quaternion.clone();
    const chair=place.pos,tilt=-1.019;
    const exitPitch=-.265,exitEye=V(p.feet.x,p.feet.y+p.eye,p.feet.z);
    const leaveQ=Q(),leavePos=V();
    const plateOf=point=>point.clone().applyQuaternion(m.quaternion).add(m.position);
    const localOf=point=>point.clone().sub(m.position).applyQuaternion(Q().copy(m.quaternion).invert());
    const yawPose=(x,y,z)=>Q().setFromEuler(new T.Euler(x,y,z,'YZX'));
    const idleAngle=yawPose(-.345,-1.043,.415),restAngle=yawPose(-.278,-.739,.349);
    const arc=(a,b,s,up=0)=>{let pt=a.clone().lerp(b,s);pt.y+=4*up*s*(1-s);return pt};
    const dotCenter=V(.0173,-.0317,.1172);
    const cradle=V(0,.087,.114),ready=V(.132,.134,.075);
    const fingers=servingGrip.pose;
    let age=0,elapsed=0,stage='arrive',current,chosen=null,closing=false;
    let rising=0;
    const moving=()=>stage==='arrive'||stage==='leave';
    const settle=()=>stage==='arrive'?age:stage==='leave'?Math.max(0,2.26-age):2.26;
    p.yaw=s.a-.063;p.pitch=tilt;p.zoom=1.186;
    meal.arrange(true);
    function adjustView(eye,v,dt){
      const a=elapsed+dt;
      rising=stage==='leave'?interval(age+dt,1.741,2.26):0;
      if(a<.59||rising>0){
        const shift=(1-rising)*ease(a/.507),lower=(1-rising)*ease((a-.077)/.478);
        const from=rising?exitEye:origin;
        eye.position.lerpVectors(from,v,shift);
        eye.position.y=from.y+(v.y-from.y)*lower;
        const turn=ease(a/.55);
        eye.rotation.set(lerp(lerp(face.x,p.pitch,turn),exitPitch,rising),face.y-delta(p.yaw+face.y)*turn,p.roll,'YXZ');
      }
    }
    function exit(){
      p.zoom=oldZoom;p.pitch=exitPitch;p.pageHands=null;
      meal.arrange(false);if(item.shadow)item.shadow.visible=false;
    }
    function set(a){stage=a;age=0}
    function close(){
      closing=true;if(stage==='ready')set('leave');
      return '放下筷子，端起餐盘。';
    }
    function nearest(){
      if(!meal.left)return null;
      const pos=localOf(camera.position),dir=p.lookDirection().clone().applyQuaternion(Q().copy(m.quaternion).invert());
      const direct=meal.hit(pos,dir);if(direct)return direct;
      const d=dir.y<-.071?(pos.y-.016)/-dir.y:0;
      const x=pos.x+d*dir.x,z=pos.z+d*dir.z;
      let target=null,best=Infinity;
      for(const k of meal.portions){
        if(k.eaten)continue;
        const score=(x-k.x)**2+(z-k.z)**2-.012*k.high;
        if(score<best){target=k;best=score}
      }
      return target;
    }
    function act(){
      if(stage!=='ready')return;
      const k=nearest();if(!k)return close();
      current=k;set('bite');
      return '夹起'+k.label;
    }
    function hint(){
      if(stage==='arrive')return '入座 · 拿起筷子';
      if(stage==='leave'||closing)return '收筷起身';
      if(stage==='bite')return '品尝'+meal.name;
      chosen=nearest();
      return chosen?'夹起'+chosen.label+' · 看向盘里选菜，G 起身':'用餐完毕 · 端盘起身';
    }
    function reach(side,pos,q,shape,next,blend){
      const wrist=plateOf(pos),joint=V(s.x,s.y+.575,s.z).addScaledVector(right,side*.18).addScaledVector(near,-.052);
      const shoulder=diningWorld.visitor?.shoulders?.[side===1?1:0];
      if(diningWorld.visitor?.visible&&shoulder&&shoulder.distanceToSquared(joint)<.0625)joint.copy(shoulder);
      if(moving()&&settle()<.65){
        const from=V(.181*side,-.168,.012).applyQuaternion(m.quaternion).add(camera.position);
        joint.lerp(from,1-interval(settle(),.28,.646));
      }
      const prep=side>0?(stage==='bite'?1-interval(age,.806,1.227)+interval(age,1.484,1.927):interval(settle(),1.207,1.647)):0;
      const bend=V((.83+.247*prep)*side,-.824+.416*prep,.497-.243*prep).applyQuaternion(qSeat);
      const rot=Q().multiplyQuaternions(m.quaternion,q);
      return {side,x:X.clone().applyQuaternion(rot),y:Y.clone().applyQuaternion(rot),position:wrist,S:joint,bend,
        shape,next,blend,grip:false};
    }
    function rail(side,t){
      const tx=interval(t,.351,.554),lean=interval(t,.543,.715);
      const a=side<0?servingGrip.pinch0:fingers[0],b=side<0?'pinch0':'sticks0';
      const base=V(side*(.27032+.112*tx),-.072225,.1149);
      const q=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(V(.54802394,0,-side*.83646265),V(0,-1,0),V(-side*.83646265,0,-.54802394)));
      const dest=V(...a.p).add(dotCenter);
      const k=interval(t,.704,1.114);
      const pos=arc(base,dest,k,.145);
      pos.y+=.098*lean*(1-k);
      const turn=interval(t,.657,1.06);
      q.slerp(Q().fromArray(a.q),turn);
      let c=interval(t,.491,.689);
      return t<.704?reach(side,pos,q,'rim','open',c):reach(side,pos,q,'open',b,interval(t,.796,1.113));
    }
    function setPair(center,q,width,tail){
      const pitch=Math.asin((tail-width)/.434);
      for(let j=0;j<2;j++){
        const rod=meal.sticks[j],s=j===0?-1:1;
        rod.quaternion.copy(q).multiply(Q().setFromAxisAngle(Y,-s*pitch));
        rod.position.set(0,0,s*(width+tail)*.25).applyQuaternion(q).add(center);
        rod.position.sub(rod.userData.center.clone().applyQuaternion(rod.quaternion));
      }
    }
    const leftRest=V(-.248,-.0095,.127);
    const leftAngle=Q().setFromAxisAngle(Y,PI);
    function exchange(t){
      const lift=interval(t,1.112,1.521),rotate=interval(t,1.254,1.565),open=interval(t,1.331,1.596);
      const switchOver=interval(t,1.802,2.26);
      const center=arc(arc(dotCenter,cradle,lift,.014),ready,switchOver,.032);
      const rot=Q().slerp(restAngle,rotate).slerp(idleAngle,switchOver);
      const a=fingers[0],b=fingers[1];
      setPair(center,rot,lerp(a.width,b.width,open),lerp(a.tail,b.tail,open));
      if(t<1.112)return [rail(-1,t),rail(1,t)];
      const present=(key,to,blend)=>V(...key.p).lerp(V(...to.p),blend).applyQuaternion(rot).add(center);
      const l=servingGrip.pinch0,l2=servingGrip.pinch1;
      const withdraw=interval(t,1.793,2.257);
      const Lq=rot.clone().multiply(Q().fromArray(l.q)).slerp(leftAngle,withdraw);
      const leftPos=arc(present(l,l2,open),leftRest,withdraw,.115);
      leftPos.x-=.06*Math.sin(Math.PI*withdraw);
      let left=t<1.802?reach(-1,leftPos,Lq,'pinch0','pinch1',open):
        reach(-1,leftPos,Lq,'pinch1','edge',withdraw);
      const depart=interval(t,1.111,1.36),turn=interval(t,1.287,1.538),thread=interval(t,1.542,1.778);
      const slip=1-Math.min(1,thread/.75),f=clamp((1-thread)*4);
      const out=V(.168*slip,.005239*slip,0).applyQuaternion(rot);
      const Rq=Q().fromArray(a.q).slerp(Q().fromArray(b.q),turn).premultiply(rot);
      const target=present(b,b,1).add(out);
      const Rpos=arc(present(a,a,0),target,turn,.047);
      Rpos.x+=.127*depart*(1-turn);
      Rpos.y+=.035*depart*(1-turn);
      let hand;
      if(t<1.287)hand=reach(1,Rpos,Rq,a.key,'open',depart);
      else if(t<1.542)hand=reach(1,Rpos,Rq,'open','thread',turn);
      else if(f>.357)hand=reach(1,Rpos,Rq,'midTwist','thread',(f-.357)/.643);
      else hand=reach(1,Rpos,Rq,b.key,'midTwist',f/.357);
      return [left,hand];
    }

    function eat(){
      const t=age;
      const down=interval(t,0,.551),dip=interval(t,.551,.721);
      const raise=interval(t,.737,1.321),recover=interval(t,1.456,1.996);
      const width=Math.min(current.gap+.011,.04318);
      const size=lerp(lerp(lerp(.0057,width,interval(t,.017,.406)),current.gap,dip),.0057,interval(t,1.334,1.734));
      let k=1;while(k<4&&size>fingers[k+1].width)k++;
      const a=fingers[k],b=fingers[k+1],f=clamp((size-a.width)/(b.width-a.width));
      const tail=lerp(a.tail,b.tail,f);
      const qTaste=yawPose(-.294,-.918,.536),toward=yawPose(-.551,-.401,.283);
      const twist=idleAngle.clone().slerp(qTaste,down).slerp(toward,raise).slerp(idleAngle,recover);
      const target=V(current.x,current.y,current.z);
      const first=ready.clone().sub(V(.10834,0,0).applyQuaternion(idleAngle));
      const mouth=localOf(camera.position);mouth.add(V(.002,-.104,.011));
      const pt=arc(arc(arc(first,target,down,.047),mouth,raise,.025),first,recover,.017);
      pt.z-=.052*Math.sin(Math.PI*raise)*(1-recover);
      const half=Math.sqrt(.1085**2-((tail-size)*.25)**2);
      const center=V(half,0,0).applyQuaternion(twist).add(pt);
      setPair(center,twist,size,tail);
      const pick=V(...a.p).lerp(V(...b.p),f).applyQuaternion(twist).add(center);
      const handQ=Q().fromArray(a.q).slerp(Q().fromArray(b.q),f).premultiply(twist);
      if(t>=.721&&t<1.403){
        meal.pickPiece(current);
        const food=meal.moving;
        const wet=interval(t,.75,.931),amount=1-interval(t,1.31,1.421);
        food.scale.set(1-wet*(current.kind==='noodles'?.752:current.grain?.397:.052),
          1-wet*(current.grain?.314:.068),1-wet*(current.kind==='noodles'?.788:current.grain?.417:.114));
        food.scale.multiplyScalar(amount);
        food.quaternion.copy(twist).multiply(qTaste.clone().invert()).slerp(Q(),.801);
        food.position.copy(pt).sub(target.clone().multiply(food.scale).applyQuaternion(food.quaternion));
      }else if(t>=1.403)meal.lower(true);
      return [reach(-1,leftRest,leftAngle,'edge','edge',0),reach(1,pick,handQ,a.key,b.key,f)];
    }
    function move(dt){
      age+=dt;elapsed+=dt;
      const t=settle(),w=interval(t,.014,.589),angled=interval(t,.032,.571);
      const returning=stage==='leave';
      if(returning){
        const k=-exitPitch/.961;
        leavePos.set(0,-.352-.155*k,-.42+.108*k).applyAxisAngle(Y,-p.yaw).add(exitEye);
        leaveQ.setFromEuler(new T.Euler(exitPitch*.022,-p.yaw,0,'YXZ'));
      }
      m.visible=true;
      m.quaternion.copy(returning?leaveQ:startQ).slerp(qSeat,angled);
      m.position.copy(arc(returning?leavePos:startPos,chair,w,.057));
      const clearing=interval(t,.12,.432)*(1-interval(t,.551,.726));
      m.rotateX(-.078*clearing);m.position.y+=.054*clearing;
      if(item.shadow){
        item.shadow.visible=t>.37;
        item.shadow.position.set(chair.x,place.top+.0012,chair.z);
        item.shadow.rotation.y=-s.a;
        item.shadow.material.opacity=.181*interval(t,.37,.513)+.422*interval(t,.544,.729);
      }
      p.pageHands=stage==='bite'?eat():exchange(t);meal.cast(item,p.pageHands);
      if(stage==='arrive'&&age>=2.26||stage==='bite'&&age>=1.996){
        current=null;set('ready');if(closing)set('leave');
      }else if(stage==='leave'&&age>=2.26)return true;
      return false;
    }
    move(0);tell('对准菜品按 E 夹菜 · G 收筷起身');
    return {act,close,exit,hint,adjustView,move,onTable:true,dining:true,get seatingIn(){return elapsed<.387||rising>.036},
      get stage(){return stage},get bite(){return current},get time(){return age},get target(){return chosen}};
  }

  // Cast sections of a serving tray and a leaf-shaped glazed dish.
  // All local measurements are metres except the dish template.
  function platterRings(name,n,rows,sample){
    const p=[],ix=[],gain=[],uv=[];
    for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++){
      const [x,y,z,t]=sample(i,rows[j]);
      p.push(x,y,z);gain.push(t,t,t);uv.push(i/n,j/(rows.length-1));
      if(j>0){
        const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n;
        ix.push(a,a+n,b,b,a+n,b+n);
      }
    }
    const g=new T.BufferGeometry();
    for(const [k,a,d] of [['position',p,3],['color',gain,3],['uv',uv,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,d));
    g.setIndex(ix);g.computeVertexNormals();template(name,g);
  }
  const trayRows=[
    [.0001,-.0525,.8],[.966,-.0525,.774],[.981,-.0522,.83],[.987,-.0512,.95],[.992,-.048,1],
    [.997,-.0338,1],[1,-.032,1.09],[1,-.0292,1.18],[.996,-.0275,1.15],
    [.982,-.0271,1.12],[.9745,-.0279,1.06],[.969,-.0291,.92],[.96,-.0345,.69],
    [.949,-.0352,.78],[.938,-.0355,.77]
  ];
  for(let i=20;i>=0;i--)trayRows.push([.924*(i+.033)/20.033,-.0355,1]);
  platterRings('mealWell',104,trayRows,(i,[k,y,t])=>{
    // Begin above the right end of each long edge. The sections all share
    // a tangent so the straight rail and the corner are continuous.
    const a=.2105*k,b=.1515*k,r=.0181*k;
    const row=i%26,corner=(i-row)/26;
    const axis=q=>[q===0||q===3?1:-1,q<2?1:-1];
    const [u,v]=axis(corner),[m,n]=axis((corner+1)%4);
    const theta=(corner+Math.min(1,row/7))*PI*.5;
    const d=Math.max(0,row-7)/19;
    return [(a-r)*lerp(u,m,d)+r*Math.cos(theta),y,(b-r)*lerp(v,n,d)+r*Math.sin(theta),t];
  });
  const leafRows=[[0,-.5,.77],[.52,-.5,.793],[.565,-.493,.805],[.62,-.403,.84],[.716,-.317,.852],[.82,-.146,.906],[.929,.144,.99],
    [.99,.356,1],[1,.434,1.06],[.999,.478,1.14],[.986,.5,1.16],[.974,.483,1.12],[.949,.402,1.07],
    [.895,.205,1.01],[.749,-.083,.946],[.684,-.15,.894],[.636,-.176,.829]];
  for(let j=11;j>=0;j--)leafRows.push([.605*(j+.012)/11,-.181,.895]);
  platterRings('plantain',52,leafRows,(i,[r,y,t])=>{
    const a=i*TAU/52,s=Math.sin(a),c=Math.cos(a),k=.071*c*r+.08*Math.cos(a*2+.27)*r;
    const fold=(.12*Math.sin(3*a+.28)+.197*Math.pow(Math.abs(c),8))*r**6;
    return [c*r*(.966+k),y+fold,s*r*(.921+.076*s-.061*c*c),t];
  });
  // A thin spun bowl has a rolled lip and a smaller foot. Extra rings on
  // horizontal surfaces receive the baked occlusion below the condiments.
  function tastingBowl(name,foot){
    vessel(name,[[.001,-.5],[foot,-.5],[foot+.032,-.499],[foot+.042,-.477],[foot+.05,-.431],
      [.628,-.384],[.734,-.277],[.836,-.124],[.936,.097],[.991,.334],[1,.46],[.991,.499],
      [.974,.503],[.956,.491],[.95,.357],[.892,.108],[.815,-.11],[.727,-.25],[.627,-.335],[.517,-.394],[.285,-.424],[0,-.431]],40);
  }
  tastingBowl('gingerCup',.389);tastingBowl('chilliCup',.344);
  const lengths=[0,.074,.161,.259,.346,.424,.537,.64,.766,.85,.936,.976,1];
  platterRings('cooledSauce',36,lengths.reverse(),(i,r)=>{
    const a=i*TAU/36;
    return [Math.cos(a)*r,Math.sin(i*5.524+r*40)*.131+Math.pow(r,12)*.429,Math.sin(a)*r,1-.084*r];
  });
  const isMealTag={
    mealWell:1,dinnerChina:2,noodleBowl:2,gingerCup:2,chilliCup:2,leafBowl:2,plantain:2,
    skin:3,grain:5,riceCap:5,pakChoi:6,bananaPepper:6,petal:8,fern:8,
    cooledSauce:7,fold:5,roll:4,stick:9,onionRing:6,roast:3
  };
  const gloss=[.415,.432,.25,.172,.356,.431,.276,.142,.493,.48];
  const foodPacket=data?.['life-plating.bin'];
  const platingView=foodPacket?.buffer?new DataView(foodPacket.buffer,foodPacket.byteOffset,foodPacket.byteLength):null;
  let platingPtr=0;
  function dishOcclusion(g){
    const p=g.attributes.position,c=g.attributes.color;
    if(data?.captureDishes)data.captureDishes(g);
    if(!platingView||platingPtr+4+p.count>platingView.byteLength)return;
    const n=platingView.getUint32(platingPtr,true);
    if(n!==p.count){platingPtr=platingView.byteLength;return;}
    platingPtr+=4;
    for(let j=0;j<p.count;j++){
      const light=.224+.776*platingView.getUint8(platingPtr++)/255;
      g.attributes.culinary.array[j*4+2]=light;
      c.array[j*3]*=light;c.array[j*3+1]*=light*(.975+.025*light);
      c.array[j*3+2]*=light*(.949+.051*light);
    }
  }
  // Each visibility sample belongs to its first removable obstruction. Store
  // the largest light changes sparsely, in the original plate vertex order.
  // The first section of the packet remains usable by older dining scenes.
  function readShading(raw){
    if(!raw?.buffer||raw.length<12)return;
    const v=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
    const at=raw.length-12;
    if(v.getUint32(at,true)!==0x3253594c)return;
    let off=v.getUint32(at+4,true),tiles=v.getUint32(at+8,true);
    const rows=new Map();
    for(let j=0;j<tiles;j++){
      const code=v.getInt32(off,true),n=v.getUint32(off+4,true),pieces=v.getUint32(off+8,true);
      const base=v.getUint32(off+12,true),size=v.getUint32(off+16,true);
      rows.set(code,{n,pieces,base,offset:off+20});off+=20+size;
    }
    return {raw,v,rows};
  }
  const plateChanges=readShading(foodPacket||diningWorld.data?.['life-plating.bin']);
  function installChanges(item,code){
    const g=item.mesh.geometry,row=plateChanges?.rows.get(code);
    if(!row||row.n!==g.attributes.position.count)return;
    const {raw,v}=plateChanges,{n,base,pieces,offset}=row;
    const {culinary:ao,color:c}=g.attributes;
    if(base)for(let i=0;i<n;i++){
      const t=.224+.776*raw[offset+i]/255;
      ao.setZ(i,t);
      c.setXYZ(i,c.getX(i)*t,c.getY(i)*t*(.975+.025*t),c.getZ(i)*t*(.949+.051*t));
    }
    let delta=null;
    const slices=[],enabled=new Uint8Array(pieces);
    let ptr=offset+base;
    for(let j=0;j<pieces;j++){
      const end=ptr+4+v.getUint32(ptr,true);
      slices.push([ptr+4,end]);ptr=end;
    }
    item.meal.shadowLayers=pieces;
    item.meal.light=(j,open)=>{
      if(j>=pieces||!!enabled[j]===open)return;
      const [begin,end]=slices[j];
      const step=open?1:-1;
      if(!delta)delta=new Int16Array(n);
      let k=0;
      for(let l=begin;l<end;){
        let shift=0,b;
        do{b=raw[l++];k+=(b&127)<<shift;shift+=7}while(b>=128);
        const a=ao.getZ(k),m=raw[l++];
        // Add increments as integers so that opening, resetting or returning
        // a meal never accumulates a drift in the amount of shadow.
        if(!delta[k])delta[k]=1+Math.round((a-.224)*255/.776);
        delta[k]+=step*m;
        const b0=.224+.776*clamp((delta[k]-1)/255),ratio=b0/a;
        ao.setZ(k,b0);
        c.setXYZ(k,c.getX(k)*ratio,c.getY(k)*ratio*(.975+.025*b0)/(.975+.025*a),c.getZ(k)*ratio*(.949+.051*b0)/(.949+.051*a));
      }
      enabled[j]=open?1:0;
      if(end>begin){ao.needsUpdate=true;c.needsUpdate=true}
    };
  }

  // Millimetre-scale hand–stick alignment, fitted offline in the wrist frame.
  const servingGrip={"pinch0":{"q":[0.2993485,0.8350015,-0.0314248,0.4606251],"p":[-0.11161,0.101597,0.070827]},"pinch1":{"q":[0.2993485,0.8350015,-0.0314248,0.4606251],"p":[-0.11158,0.101332,0.070668]},"pose":[{"q":[-0.2993485,0.8350015,-0.0314248,-0.4606251],"p":[0.098617,0.101914,0.071205],"key":"sticks0","width":0.01002,"tail":0.01002},{"q":[-0.0588093,-0.4128831,-0.2001815,0.8865644],"p":[0.11064,0.031031,-0.083718],"key":"sticks1","width":0.0057,"tail":0.0291},{"q":[-0.0561972,-0.4243944,-0.2009305,0.8811119],"p":[0.112745,0.031031,-0.082385],"key":"sticks2","width":0.014495,"tail":0.0266},{"q":[-0.0532173,-0.4373883,-0.2017402,0.8747344],"p":[0.115322,0.031031,-0.080794],"key":"sticks3","width":0.024462,"tail":0.023722},{"q":[-0.0502155,-0.4503303,-0.2025082,0.8681425],"p":[0.118103,0.031031,-0.079093],"key":"sticks4","width":0.034374,"tail":0.020746},{"q":[-0.0474865,-0.4619689,-0.2031655,0.8620056],"p":[0.120784,0.031031,-0.077441],"key":"sticks5","width":0.043226,"tail":0.017932}]};

  function template(name,g) {
    if(!g.attributes.color)g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
    protos.set(name,g);return g;
  }
  function vessel(name,path,sides=16){
    template(name,new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),sides));
  }
  vessel('bowl',[[0,-.5],[.54,-.5],[.54,-.438],[.7,-.349],[.919,.012],[1,.489],[.955,.502],[.883,.007],[.71,-.222],[.519,-.331],[0,-.332]],22);
  vessel('plate',[[0,-.5],[.59,-.491],[.654,-.301],[.976,.209],[1,.421],[.995,.484],[.947,.457],[.68,-.151],[0,-.167]],19);
  vessel('tumbler',[[0,-.5],[.801,-.5],[.928,.227],[.98,.449],[1,.473],[.98,.499],[0,.5]],18);
  vessel('bottle',[[0,-.5],[.812,-.498],[.977,-.454],[1,-.312],[.994,.21],[.9,.297],[.409,.381],[.41,.5],[0,.5]],14);
  const heldSurface=standard('portable',{roughness:.364,metalness:.126},.171,.312);
  const smallShape=new T.IcosahedronGeometry(1,0);template('morsel',smallShape);
  function packFood(draw,matKey,sideDish=false){
    const segments=sideDish?[]:null;
    const flavourSlot=sideDish?sauceControl.count++:-1;
    const po=[],co=[],no=[],ii=[],uv=[],finish=[];
    const q=new T.Quaternion(),m=new T.Matrix4(),normalMat=new T.Matrix3();
    const v=new T.Vector3(),n=new T.Vector3();
    function shape(proto,x,y,z,w,h,d,c,angle=0,pitch=0,roll=0,flavour=null){
      const start=ii.length;
      const tag=flavour??isMealTag[proto]??0;
      const g=protoGeo(proto),a=g.attributes,count=a.position.count,b=po.length/3,k=color(c);
      q.setFromEuler(E.set(pitch,angle,roll,'YXZ'));m.compose(P.set(x,y,z),q,S.set(w,h,d));normalMat.getNormalMatrix(m);
      for(let j=0;j<count;j++){
        v.fromBufferAttribute(a.position,j).applyMatrix4(m);n.fromBufferAttribute(a.normal,j).applyNormalMatrix(normalMat);
        po.push(v.x,v.y,v.z);no.push(n.x,n.y,n.z);if(matKey==='meal'){uv.push(v.x+.353*v.y,v.z+.427*v.y);finish.push(tag,gloss[tag],1,flavourSlot);}
        else uv.push(a.uv.getX(j),a.uv.getY(j));
        co.push(k.r*a.color.getX(j),k.g*a.color.getY(j),k.b*a.color.getZ(j));
      }
      if(g.index)for(const x of g.index.array)ii.push(b+x);
      else for(let j=0;j<count;j++)ii.push(b+j);
      if(segments)segments.push({proto,x,y,z,w,h,d,start,end:ii.length,offset:b,count,tag});
    }
    draw(shape,(...a)=>shape('box',...a));
    const g=new T.BufferGeometry();g.setIndex(ii);
    for(const [name,data,d] of [['position',po,3],['normal',no,3],['color',co,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(data,d));
    if(matKey==='meal'){
      g.userData.sauceSlot=flavourSlot;
      if(segments)g.userData.ingredients=segments;

      g.setAttribute('culinary',new T.Float32BufferAttribute(finish,4));
      dishOcclusion(g);
    }
    g.computeBoundingSphere();return g;
  }
  function looseObject({name,label='拿起'+name,center,yaw=0,size,mass=.4,friction=.57,radius=.132,cylinder=null,draw,matKey='portable',bounce=.069}){
    const g=packFood(draw,matKey,matKey==='meal');
    const mesh=new T.Mesh(g,mat[matKey]),pos=world(center);
    mesh.position.fromArray(pos);mesh.rotation.y=yaw+yaw0;mesh.name=name;mesh.receiveShadow=true;mesh.castShadow=true;loose.add(mesh);
    const item={name,label,mesh,pos,yaw:yaw+yaw0,size,mass,friction,bounce,radius,drag:.148};
    if(cylinder)item.cylinder=cylinder;
    toys.push(item);return item;
  }
  // All components of a serving move as one rigid body. A small amount of
  // colour occlusion is painted into the tray beneath each piece of china.
  const riceCap=template('riceCap',new T.SphereGeometry(1,18,8,0,TAU,0,PI*.57));
  for(let j=0;j<riceCap.attributes.position.count;j++){
    const g=.726+.253*riceCap.attributes.position.getY(j);
    riceCap.attributes.color.setXYZ(j,g,g,g);
  }
  vessel('dinnerChina',[[0,-.5],[.59,-.491],[.654,-.301],[.976,.209],[1,.421],[.995,.484],[.947,.457],[.68,-.151],[0,-.167]],36);
  vessel('noodleBowl',[[0,-.5],[.504,-.5],[.523,-.416],[.722,-.327],[.951,.131],[1,.45],[1,.487],[.993,.5],[.95,.484],[.85,.077],[.661,-.29],[.514,-.364],[0,-.366]],36);
  function noodleLunch(add,white=false){
    add('noodleBowl',-.046,.004,-.01,.113,.081,.112,'#ebe5db');
    add('cyl36',-.046,.026,-.01,.098,.009,.097,white?'#c59c63':'#9d4c22');
    for(let j=0;j<3;j++){
      const name='tangle'+j;
      if(!protos.has(name)){
        const curve=path2(19,t=>{
          const a=TAU*(t*1.31+.3*j),radius=.51+.197*Math.cos(3*a+j*.65)+.117*Math.cos(6*a);
          return V(radius*Math.cos(a),Math.sin(a*3.14),radius*Math.sin(a));
        });
        template(name,new T.TubeGeometry(new T.CatmullRomCurve3(curve),42,.017,5,false));
      }
      for(let i=0;i<4;i++)add(name,-.049,.031+j*.0025,-.008,.102,.0047,.091,white?'#fff4d9':pick(['#edd392','#f3cc88','#e6c789']),rand(-2,2));
    }
    for(let j=0;j<5;j++){
      const a=.67*j,r=.039;
      add('roast',-.049+Math.cos(a)*r,.037,-.01+Math.sin(a)*r,.022,.007,.013,pick(['#9d633e','#874825','#bc7e4b']),-a);
    }
    for(let j=0;j<13;j++){
      const a=rand(-3,-.02),r=rand(.049,.082);
      add('pakChoi',-.049+Math.cos(a)*r,.035,-.01+Math.sin(a)*r,.023,.011,.01,'#dfebce',a);
    }
    for(let j=0;j<46;j++){
      const a=rand(0,6.28),r=rand(.014,.093);
      add('morsel',-.049+Math.cos(a)*r,.038,-.01+Math.sin(a)*r,.0043,.0017,.0027,j%4?'#79a334':'#efb274',a);
    }
  }
  function mealTray(f,x,y,z,choice=0){
    const name=['海南鸡饭','卤肉饭','番茄鸡蛋饭','时蔬饭','牛肉面','铁板牛肉饭','手工水饺','腊味煲仔饭','肠粉','鲜汤米粉','家常茄子饭','西式套餐','石锅拌饭','烧烤拼盘','鸡柳薯条套餐'][choice];
    const restore=seed;
    const variant=129935+choice*986+Math.round(421*x+473*z);seed=variant;
    const result=looseObject({matKey:'meal',name:'餐盘',label:'端起'+name,center:f.pt(x,y+.061,z),yaw:f.yaw,size:[.421,.105,.303],mass:.842,radius:.211,draw:(add,b)=>{
      add('mealWell',0,0,0,1,1,1,'#492f28');
      plateMeal(add,choice);
      sideDishes(add,choice);
    }});
    seed=restore;movingSoup(result,choice);
    setServing(result,choice,name);result.meal.seed=variant;installChanges(result,variant);
    return result;
  }
  function looseShadows(){
    const material=new T.MeshBasicMaterial({color:0xffffff,map:shadowMat.map,transparent:true,opacity:.53,depthWrite:false});
    const groundQuad=new T.PlaneGeometry(1,1);groundQuad.rotateX(-PI/2);
    for(const item of toys){
      const shadow=new T.Mesh(groundQuad,material.clone());
      const [w,h,d]=item.size;
      shadow.scale.set(w*1.814,1,d*1.856);
      shadow.position.fromArray(item.pos);
      shadow.position.y-=h*.5;
      shadow.visible=item.enabled!==false;
      shadow.rotation.y=item.yaw;
      shadow.renderOrder=1;loose.add(shadow);
      item.shadow=shadow;
      animations.push(()=>{
        const m=item.mesh;
        if(!shadow.visible||!m.visible)return;
        const q=m.quaternion;
        if(item.cylinder){
          const ax=2*(q.x*q.y-q.w*q.z),az=2*(q.y*q.z+q.x*q.w);
          shadow.rotation.y=Math.atan2(-az,ax);
          shadow.scale.x=(w+(h-w)*Math.min(1,Math.hypot(ax,az)))*1.78;
        }else shadow.rotation.y=Math.atan2(2*(q.w*q.y+q.z*q.x),1-2*(q.y*q.y+q.x*q.x));
      });
    }
    material.dispose();
  }
  function drinkCup(f,x,y,z,c='#7caaaf',kind='水杯'){
    return looseObject({name:kind,center:f.pt(x,y+.099,z),yaw:f.yaw,size:[.094,.181,.094],cylinder:[.181,.047],mass:.313,radius:.089,draw:(add,b)=>{
      add('tumbler',0,-.008,0,.045,.164,.045,c);
      add('cyl18',0,.064,0,.047,.015,.047,'#eed9bb');
      add('cyl18',0,.076,0,.044,.016,.044,'#e8e7e0');
      add('cyl18',0,.086,0,.038,.01,.038,'#f8f8ec');
      b(0,.092,-.029,.014,.002,.006,'#352b24');
      add('tumbler',0,-.014,0,.043,.058,.043,'#be8b57');
    }});
  }
  function paperParcel(f,x,y,z,col='#b38859',width=.309,deep=.229,h=.202,turn=0){
    return looseObject({name:'纸箱',label:'搬起纸箱',center:f.pt(x,y+h*.5+.009,z),yaw:f.yaw+turn,size:[width,h,deep],mass:1.21,radius:.161,bounce:.156,draw:(add,b)=>{
      b(0,0,0,width,h,deep,col);
      b(0,0,0,.056,h+.002,deep+.003,tint(col,.799));
      for(const s of [-1,1])b(s*width*.275,h*.5+.001,0,width*.44,.002,.0028,tint(col,.652));
      b(.047,.5*h+.002,.032,.112,.003,.073,'#f0efe9');
      for(let i=0;i<15;i++)b(.006+i*.0032,h*.5+.004,.032,rand(.001,.0028),.001,.053,'#3a3a3a');
      for(let i=0;i<3;i++)b(.074,h*.5+.004,.057-i*.017,.042,.001,.004,'#4e5357');
    }});
  }

  // The booklet shows the grain of the light breast meat at each cut, a
  // thin yellow skin draping over one edge, cucumber and a small blossom.
  function freshSlices(){
    culinaryForm('grain',6,4,(x,y,z)=>[x-.132*y*y,y*(1+.19*x)+.18*x*x,z-.139*x*x]);
    culinaryForm('fern',9,4,(x,y,z)=>[x,y*.074+.398*x*x-.307*z*z,z*(.68+.391*x)]);
    culinaryForm('petal',13,5,(x,y,z)=>[x,y*.407+.412*x*x+.261*Math.cos(4*z+5*x),z*(1+.392*x)]);
    for(let j=0;j<5;j++){
      const shell='goldCoat'+j,cut='poultry'+j;
      isMealTag[shell]=3;isMealTag[cut]=4;
      function chunk(x,y,z,skin){
        const a=signedPow(x,.56),b=signedPow(z,.381),c=signedPow(y,.408);
        const wave=.059*Math.sin(a*7.38+j)+.039*Math.cos(b*9.43+j*.764)+.053*Math.sin(b*6.148+a*2.109*j);
        const surface=1-.418*a*a+.188*b*Math.sin(.701*j)+.172*Math.cos(a*2.247+j*.79)+wave;
        const lip=Math.max(0,Math.abs(a)-.677)*2.847;
        const X=a*(.925+.119*b*Math.cos(j*2.163)+.063*Math.sin(b*6.626+j))+(skin?-.02:.0);
        const Z=b*(.944+.091*Math.cos(a*4.819+j)+.045*Math.cos(8.14*a-j))+.106*Math.sin(a*2.434+.626*j);
        const Y=skin?surface+.143+.286*c-.219*lip*lip:surface*(.5+c*.5)-.689*(.5-c*.5)-.029+.088*b*a;
        return [X*(skin?1.044:1),Y,Z*(skin?1.057:.964),skin?'#fffaef':c<-.493?'#d3b29f':'#fff6ef'];
      }
      culinaryForm(cut,19,11,(x,y,z)=>chunk(x,y,z,false));
      culinaryForm(shell,23,12,(x,y,z)=>chunk(x,y,z,true));
    }
    vessel('stick',[[0,-.5],[.489,-.5],[.604,-.498],[.877,.189],[.992,.303],[1,.486],[.988,.497],[.851,.5],[0,.5]],12);
  }
  function sideDishes(add,choice){
    const chicken=choice===0,bx=.127,bz=-.056;
    const height=chicken?.063:.084,base=height*.5-.0353,top=base+.167*height;
    add('gingerCup',bx,base,bz,.057,height,.057,'#f7f6f2');
    add('cooledSauce',bx,top,bz,.051,.0021,.051,chicken?'#bdba72':'#c99342');
    if(chicken){
      for(let i=0;i<149;i++){
        const a=TAU*i*.6180368,r=.042*Math.sqrt((i+.463)/149);
        const x=bx+r*Math.cos(a)+rand(-.001,.001),z=bz+.963*r*Math.sin(a);
        const h=top+.0012+.0075*(1-(r/.042)**2)+rand(-.001,.0023);
        const green=i%6===2||i%13===0;
        add(green?'onionRing':'morsel',x,h,z,rand(.0021,.0052),rand(.0012,.0034),rand(.0014,.0037),
          green?pick(['#426721','#769731','#355a22','#5e7429']):pick(['#b5b568','#e1d79a','#dce1a3','#c3cd83','#e8d993']),
          a,rand(-.918,.913),rand(-.864,.811),green?6:7);
      }
    }else{
      for(let i=0;i<44;i++){
        const a=rand(0,TAU),r=rand(.009,.044);
        add('morsel',bx+r*Math.cos(a),top+.0011,bz+r*Math.sin(a),.0058,.0014,.0034,
          pick(['#ead69c','#778a25','#ebcd88','#e3ad62']),rand(-1,1));
      }
    }
    const sx=.13,sz=.058;
    add('chilliCup',sx,-.0151,sz,.048,.0398,.046,'#f9f8f2');
    add('cooledSauce',sx,-.0108,sz,.0421,.0031,.0403,'#c8320b');
    for(let j=0;j<82;j++){
      const a=rand(0,TAU),r=.0384*Math.sqrt((j+.513)/82);
      add('morsel',sx+r*Math.cos(a),-.0107+rand(.0001,.0014),sz+r*Math.sin(a),.0024,.00091,.00148,
        pick(['#c43407','#dd330d','#d14103','#a72304','#c13703','#ec4812','#cb3011','#dd8f41']),a,.19,.053,7);
    }
    for(const s of [-1,1]){
      const p=.1172+s*.00501;
      add('stick',.0173,-.0317,p,.0038,.217,.0038,'#d3b07a',0,0,-PI*.5);
      for(let j=0;j<4;j++)add('cyl12',.0894+j*.0066,-.0317,p,.00389,.00107,.00389,'#8f572d',0,0,PI*.5,9);
    }
  }
  function poachedChicken(add){
    add('plantain',-.068,-.014,-.011,.114,.042,.113,'#badb2d',.095);
    // Bed of greens below the chopped thigh.
    for(let i=0;i<16;i++){
      const a=i/16*TAU;
      add('pakChoi',-.031+.016*Math.cos(a),-.0066+rand(-.002,.003),-.016+.046*Math.sin(a),.033,.006,.014,
        tint('#c1d9a1',rand(.701,1.058)),a*.351,rand(-.31,.31),rand(-.17,.164));
    }
    steamedRice(add,-.109,-.021,.042,.058,.036,'#f1e7d0',true);
    // Independent thickness and rake at each cut. The first and last pieces
    // are smaller; the ends of the row tuck inside the raised ceramic rim.
    const slices=[
      [-.036,.0035,-.069,.031,.014,.0167,-.216,-.242,.133],
      [-.025,.006,-.052,.036,.0162,.0147,.127,-.391,-.081],
      [-.021,.0077,-.032,.0363,.0196,.0155,.09,-.274,.108],
      [-.023,.0086,-.011,.0422,.0182,.0161,.026,-.304,-.077],
      [-.024,.0058,.012,.039,.0174,.0135,-.057,-.336,.133],
      [-.026,.0066,.032,.0315,.0163,.0141,.114,-.371,.16],
      [-.032,.0033,.051,.0311,.014,.0111,.333,-.397,.179],
    ];
    for(let i=0;i<slices.length;i++){
      const [x,y,z,w,h,d,a,p,r]=slices[i],k=i%5;
      add('poultry'+k,x,y,z,w,h,d,pick(['#f4d8c2','#eed0b6','#e0c0a6','#ecc9b8']),a,p,r);
      add('goldCoat'+k,x,y,z,w,h,d,tint('#ecc553',rand(.841,1.112)),a,p,r);
    }
    vegetableServings(add,-.098,.0005,.052,.768);
    for(let i=0;i<3;i++){
      const x=.009+.011*Math.sin(i*1.147),z=-.051+i*.0213;
      add('cyl16',x,.0002,z,.0155,.006,.0155,'#466821',-.217,.433,.108,6);
      add('cyl16',x,.0029,z+.0015,.0143,.0026,.0143,'#c8df87',-.217,.433,.108,6);
    }
    const x=-.002,z=.045;
    for(let j=0;j<5;j++){
      const a=TAU*j/5-.433;
      add('fern',x+.008*Math.cos(a),.015,z+.009*Math.sin(a),.021,.0058,.0069,'#4d702c',-a,.109,.20);
    }
    const flower=(u,h,v,count,scale,ink)=>{
      for(let j=0;j<count;j++){
        const a=TAU*j/count+.143,t=.0083*scale;
        add('petal',u+t*Math.cos(a),h,v+t*Math.sin(a),.0106*scale,.0051*scale,.0076*scale,tint(ink,rand(.719,1.256)),-a,.104,.389);
      }
      add('crumb',u,h+.00077,v,.00337,.00317,.00331,'#f7cc58');
    };
    flower(x,.018,z,6,1,'#a363c7');flower(x+.009,.0178,z-.021,10,.58,'#960a67');
  }

  // Keep the broth and both garnishes attached to their own free surface.
  // In the dish frame the apparent gravity is g minus tray acceleration.
  // A damped first sloshing mode follows its horizontal component.
  const sauceField=new Float32Array(4*24),sauceControl={count:0};
  function movingSoup(item,choice){
    const slot=item.mesh.geometry.userData.sauceSlot,first=4*slot;
    const a=V(),prev=V(),speed=V(),vel=V(),filtered=V(),q=new T.Quaternion();
    let initialized=false,sx=0,sz=0,vx=0,vz=0,t=0;
    const r=.05,depth=choice===0?.036:.05;
    const omega=Math.sqrt(9.81*1.841/r*Math.tanh(1.841*depth/r));
    item.resetFluid=()=>{
      initialized=false;sx=sz=vx=vz=t=0;sauceField.fill(0,first,first+4);
    };
    item.meniscus=()=>({x:sx,z:sz,vx,vz,rise:r*Math.hypot(sx,sz)});
    animations.push(dt=>{
      const m=item.mesh;
      if(!m.visible){initialized=false;return;}
      if(dt<=1.e-6)return;
      const pos=m.position;
      if(!initialized||dt>.21||prev.distanceToSquared(pos)>.172){
        speed.set(0,0,0);filtered.set(0,0,0);prev.copy(pos);sx=sz=vx=vz=0;initialized=true;
      }
      vel.subVectors(pos,prev).multiplyScalar(1/dt);
      a.subVectors(speed,vel).multiplyScalar(1/dt);
      prev.copy(pos);speed.copy(vel);
      filtered.lerp(a,1-Math.exp(-dt*56));
      a.copy(filtered);a.y-=9.81;
      a.applyQuaternion(q.copy(m.quaternion).invert());
      const factor=Math.min(.947/Math.max(.53,-a.y),.217/Math.max(1.e-6,Math.hypot(a.x,a.z)));
      const n=Math.ceil(234*dt),h=dt/n;
      for(let i=0;i<n;i++){
        vx+=(omega*omega*(a.x*factor-sx)-omega*.896*vx)*h;
        vz+=(omega*omega*(a.z*factor-sz)-omega*.896*vz)*h;
        sx+=vx*h;sz+=vz*h;
        const limit=Math.hypot(sx,sz);
        if(limit>.298){sx*=.298/limit;sz*=.298/limit;}
      }
      sauceField[first]=sx;sauceField[first+1]=sz;
      sauceField[first+2]=Math.min(.0024,.000294*Math.hypot(vx,vz));
      sauceField[first+3]=t=(t+dt*omega)%TAU;
    });
  }

  // The four counters have strip lights above the pass and a regular row
  // of two panels per kitchen bay. Keep those positions in metres, shared
  // with the tray and the continuous sheet of brushed steel below it.
  const diningFrames=new Float32Array(16),diningBounds=new Float32Array(16),diningPlates=new Float32Array(128);
  for(let i=0;i<32;i++)diningPlates[i*4+2]=-18;
  function servingFrame(f,k,x0,x1,z,y,width){
    const [X,Y,Z]=world(f.pt(.5*(x0+x1),y,z));
    diningFrames.set([X,Z,Math.cos(f.yaw),Math.sin(f.yaw)],4*k);
    diningBounds.set([Y,(x1-x0)*.5,width,k<2?3.842:3.481],4*k);
  }
  function diningPlate(f,k,index,x,y,z,item){
    const [cx,cy,cz]=world(f.pt(x,y,z)),d=4*(k*8+index);
    const c=Math.cos(f.yaw),s=Math.sin(f.yaw);
    animations.push(()=>{
      const m=item.mesh,b=m.position,q=m.quaternion;
      const u=b.x-cx,v=b.z-cz,px=c*u-s*v,pz=s*u+c*v,py=b.y-cy;
      if(!m.visible||Math.abs(px)>.897||Math.abs(pz)>.985||py<.882||py>1.433){
        diningPlates[d+2]=-18;return;
      }
      diningPlates[d]=px;diningPlates[d+1]=pz;diningPlates[d+2]=py;
      diningPlates[d+3]=Math.atan2(2*(q.w*q.y+q.x*q.z),1-2*(q.y*q.y+q.z*q.z))-f.yaw;
    });
  }
  const passMaterial=standard('traySteel',{map:millFinish,roughnessMap:millFinish,roughness:.361,metalness:.635},.141,.202);
  function diningSurface(shader,meal){
    if(meal)shader.uniforms.lifeCondiments={value:sauceField};
    shader.uniforms.lifeCounterMatrix={value:diningFrames};
    shader.uniforms.lifeKitchenSize={value:diningBounds};
    shader.uniforms.lifePlateInfo={value:diningPlates};
    const localPos='varying vec3 vServicePosition;\n'+(meal?'varying vec4 ingredient;varying vec3 pastry;\n':'');
    shader.vertexShader=(meal?'attribute vec4 culinary;uniform vec4 lifeCondiments[24];\n':'')+localPos+shader.vertexShader.replace('#include <worldpos_vertex>',`
      #include <worldpos_vertex>
      vec4 mealP=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mealP=instanceMatrix*mealP;
      #endif
      ${meal?'ingredient=culinary;pastry=position;':''}
      vServicePosition=(modelMatrix*mealP).xyz;
    `);
    if(meal)shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      vec3 shift=vec3(0.);
      if(culinary.w>=0. && position.x>.066 && position.z<.108 && (culinary.x<.5||culinary.x==6.||culinary.x==7.)){
        bool broth=position.z<.001;
        vec2 point=position.xz-(broth?vec2(.127,-.056):vec2(.13,.058));
        vec4 angle=lifeCondiments[int(culinary.w+.1)];
        float phase=angle.w+length(point)*178.;
        float damp=broth?1.:.392;
        shift.y=damp*(dot(angle.xy,point)+angle.z*sin(phase));
        if(culinary.x==7.&&length(point)>(broth?.048:.04)){
          float slope=broth?8.46:13.22;
          shift.xz=point*clamp(slope*shift.y,-.135,.047);
        }
        vec2 gradient=angle.xy+angle.z*178.*cos(phase)*point/max(.002,length(point));
        objectNormal.xz-=objectNormal.y*gradient*damp;
      }
    `).replace('#include <begin_vertex>','#include <begin_vertex>\n transformed+=shift;');
    shader.fragmentShader=localPos+`
      uniform vec4 lifeCounterMatrix[4];
      uniform vec4 lifeKitchenSize[4];
      ${meal?'':'uniform vec4 lifePlateInfo[32];'}
      float placeSquared(float x){return x*x;}
      float areaLamp(vec2 distanceToEdge,vec2 halfWidth,vec2 blur){
        vec2 d=max(vec2(0.),abs(distanceToEdge)-halfWidth)/blur;
        float coverage=min(1.,halfWidth.y/blur.y*1.52);
        return exp2(-dot(d,d)*1.46)*coverage;
      }
    `+shader.fragmentShader;
    if(meal){
      shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
        float roughnessFactor=ingredient.y;
        #ifdef USE_ROUGHNESSMAP
          roughnessFactor+=.268*(texture2D(roughnessMap,vRoughnessMapUv).g-.939);
        #endif
        roughnessFactor=clamp(roughnessFactor,.079,.669);
      `).replace('#include <map_fragment>',`
        float surface=floor(ingredient.x+.5);
        #ifdef USE_MAP
          vec3 baseTone=texture2D(map,vMapUv).rgb;
          float glint=baseTone.g;
        #else
          vec3 baseTone=vec3(.926);
          float glint=.94;
        #endif
        if(surface==1.){
          // Moulded non-slip ridges stop short of the eased edge.
          vec2 freq=pastry.xz*vec2(416.,416.);
          vec2 groove=.5+.5*cos(freq*6.2831853);
          float mill=groove.x*groove.y*(1.-smoothstep(.29,1.1,length(fwidth(freq))));
          float stripe=(1.-smoothstep(.178,.201,abs(pastry.x)))*(1.-smoothstep(.128,.142,abs(pastry.z)));
          diffuseColor.rgb*=mix(.902,1.276,mill*stripe);
        }else if(surface==2.){
          diffuseColor.rgb*=.991;
        }else if(surface==3.){
          diffuseColor.rgb*=mix(vec3(.78,.733,.679),vec3(1.1,1.07,1.),smoothstep(.662,.979,glint));
        }else if(surface==4.){
          float fibre=pastry.y*2230.+pastry.z*618.+sin(pastry.x*292.);
          diffuseColor.rgb*=.952+.043*sin(fibre+17.*glint)*(1.-smoothstep(1.37,4.8,fwidth(fibre)));
        }else if(surface==7.){
          diffuseColor.rgb*=mix(.643,1.118,smoothstep(.583,1.,glint));
        }else if(surface==9.)diffuseColor.rgb*=.968+.091*sin(pastry.z*11561.+sin(pastry.x*76.)*1.73);
        else diffuseColor.rgb*=mix(vec3(.956),baseTone,.527);
      `);
    }
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      {
        vec3 P=vServicePosition;
        vec3 n=inverseTransformDirection(normal,viewMatrix),d=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        vec3 ray=reflect(-d,n);
        float rough=roughnessFactor;
        float fromN=clamp(dot(n,d),.0,1.);
        float edge=pow(1.-fromN,4.1);
        float dist=length(vViewPosition);
        ${meal?`
          float scatter=surface==3.? .24:surface==4.?.37:surface==5.?.22:surface==6.?.16:0.;
          outgoingLight+=diffuseColor.rgb*scatter*(.246+.631*max(.0,-n.y)+.378*edge)*vec3(1.24,.98,.74);
          if(surface==1.||surface==2.)outgoingLight*=.861+.139*smoothstep(-.031,-.013,pastry.y);
        `:''}
        ${meal?`
          float microAO=ingredient.z;
          if(surface==5.)outgoingLight*=1.19-.19*microAO;
          if(surface==1.){
            float cutlery=ingredient.w<0.||abs(ingredient.w-mealContact[0].w)<.2?0.:1.-smoothstep(.005,.016,abs(pastry.z-.1172));
            float bed=1.-smoothstep(.043,.123,length(pastry.xz-vec2(-.061,-.012)));
            float oil=1.-smoothstep(.023,.061,length(pastry.xz-vec2(.127,-.052)));
            float red=1.-smoothstep(.022,.048,length(pastry.xz-vec2(.13,.058)));
            outgoingLight*=1.-.46*max(max(bed,oil),max(red,cutlery*(1.-smoothstep(.105,.116,abs(pastry.x-.017)))));
          }
          outgoingLight*=(surface==5.?.844:.458)+(surface==5.?.156:.542)*microAO;
        `:''}
        if(dist<12.7){
          for(int j=0;j<4;j++){
            vec4 line=lifeCounterMatrix[j],size=lifeKitchenSize[j];
            mat2 invTurn=mat2(line.z,line.w,-line.w,line.z);
            vec2 base=invTurn*(P.xz-line.xy);
            float h=P.y-size.x;
            if(h<.21||h>2.07||abs(base.x)>size.y+.98||base.y < -size.w-.44||base.y>2.18)continue;
            vec2 spec=invTurn*ray.xz/max(ray.y,.109);
            float visible=smoothstep(-.04,.27,ray.y)*(1.-smoothstep(7.,12.7,dist));
            float station=floor((base.x+size.y)/size.z);
            float center=(station+1.)*size.z-size.y-1.246;
            vec2 lamp=base+spec*(1.911-h);
            vec2 light=base+spec*(2.948-h);
            float panel=(light.x+size.y)/size.z;
            float k=fract(panel)-.297;
            float u=(abs(k)<abs(k-.46)?k:k-.46)*size.z;
            float spread=rough*rough;
            vec2 blur=vec2(.052,.016)+vec2(1.7,1.72)*spread;
            float panelEdge=(1.-smoothstep(size.y-.04,size.y+.468,abs(light.x)));
            float band=areaLamp(vec2(lamp.x,lamp.y-.17),vec2(size.y,.046),blur);
            float second=areaLamp(vec2(lamp.x,lamp.y+.297),vec2(size.y,.054),blur*1.16);
            float upper=panelEdge*areaLamp(vec2(u,light.y+1.821),vec2(.603,.301),blur*2.13);
            vec3 ceiling=(band+.846*second)*vec3(1.13,.995,.813)+upper*vec3(.81,.924,1.);
            ${meal?`
              float polished=(1.-smoothstep(.188,.49,rough))*.188+.048;
              float film=surface==1.?.297:surface==2.?.662:surface==7.?1.23:1.;
              outgoingLight+=ceiling*visible*(polished+.478*edge)*film*ingredient.z;
            `:`
              vec4 tray=lifePlateInfo[j*8+clamp(int(station),0,7)];
              float trayH=tray.z-h;
              float occlusion=0.;
              if(trayH>.024&&trayH<.50){
                float ca=cos(tray.w),sa=sin(tray.w);
                mat2 turn=mat2(ca,sa,-sa,ca);
                vec2 orig=turn*(base-vec2(center+tray.x,tray.y));
                vec2 hit=orig+turn*spec*max(.004,trayH-.047);
                vec2 sizeT=vec2(.202,.143);
                float am=1.-smoothstep(.094,.421,trayH);
                float shadow=areaLamp(orig,sizeT,vec2(.041+max(.0,trayH-.061)*.294));
                float rebound=areaLamp(hit,sizeT,vec2(.023+trayH*.146));
                float rolled=areaLamp(hit,sizeT+vec2(.003),vec2(.014+trayH*.24));
                occlusion=clamp(am*(.59*shadow+.478*rolled),0.,.964);
                outgoingLight=mix(outgoingLight,vec3(.061,.042,.038),am*rebound*.73);
                outgoingLight*=1.-.47*shadow*am;
              }
              vec2 wall=base+spec*(1.628-h);
              float trim=exp2(-placeSquared((wall.y+.039)*3.486));
              float hood=1.-smoothstep(.27,.84,abs(wall.y+.047));
              outgoingLight*=1.-visible*.24*hood;
              outgoingLight+=visible*(1.-occlusion)*(ceiling*(.468+.438*edge)+trim*vec3(.107,.129,.126));
            `}
            break;
          }
        }
      }
      #include <opaque_fragment>
    `);
    if(meal){contactLighting(shader);followMeal(shader)}
  }

  // Shape the same ingredient differently on each side: the folds at the seam
  // of the dough, a thin chicken skin and the oily edge of a pork slice have
  // distinct silhouettes at tray distance. Colours are mixed in linear light.
  function culinaryForm(name,columns,rows,morph){
    const g=new T.SphereGeometry(1,columns,rows),p=g.attributes.position,values=new Float32Array(3*p.count);
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=morph(x,y,z);
      p.setXYZ(i,r[0],r[1],r[2]);
      const k=(.778+.215*y)*(1+.043*Math.sin(x*9.11+y*8.45+z*6.839));
      const c=r[3]?color(r[3]):color('#ffffff');
      values[i*3]=c.r*k;values[i*3+1]=c.g*k;values[i*3+2]=c.b*k;
    }
    g.setAttribute('color',new T.BufferAttribute(values,3));g.computeVertexNormals();template(name,g);
  }
  const signedPow=(x,e=.54)=>Math.sign(x)*Math.pow(Math.abs(x),e);
  culinaryForm('roast',9,6,(x,y,z)=>{
    const fat=.067*Math.sin(x*3+z*5),k=1+fat+.062*y*z;
    return [k*signedPow(x),k*signedPow(y,.68)+.181*x*z,k*signedPow(z)];
  });
  culinaryForm('skin',14,8,(x,y,z)=>{
    const X=signedPow(x,.58),Z=signedPow(z,.38);
    return [X,.714*signedPow(y,.45)+.382-X*X*.537+.088*x*Z,Z*(1+.039*Math.sin(8*x))];
  });
  culinaryForm('pakChoi',11,6,(x,y,z)=>{
    const m=1+.23*x+.214*Math.cos(9*x+3*z),blade=x>.123;
    return [x,y*.168+.226*Math.sin(x*5)-.449*z*z+.537*x*x,z*m,
      blade?'#5d8d28':x>-.443?'#aace67':'#e6e5a5'];
  });
  culinaryForm('fold',19,9,(x,y,z)=>{
    const j=signedPow(x,.807),ridge=Math.max(0,1-Math.abs(z)*4.5)*Math.max(0,y);
    const pleat=1+.129*Math.cos(26*x+2*z)*ridge;
    return [j,signedPow(y,.82)*pleat+.4*j*j+.446*ridge-.021,
      z*(1-.278*y)-.517*j*j+ridge*.202*Math.sin(x*25)];
  });
  culinaryForm('roll',12,6,(x,y,z)=>{
    const u=signedPow(x,.189);
    return [u,y+.329*u*u+.228*Math.cos(5*u+z),z*(1+.035*Math.sin(19*u))-.093*u];
  });
  culinaryForm('bananaPepper',9,5,(x,y,z)=>[x,y-.211*x+.196*Math.sin(x*7),z*(1-.157*x)-.649*x*x]);
  culinaryForm('friedEgg',17,5,(x,y,z)=>{
    const f=1+.088*Math.cos(11*x+13*z)+.039*Math.sin(23*x*z);
    return [x*f,y+.28*Math.sin(x*8+z*3),z*f,Math.abs(y)<.1?'#ca9057':'#fff6d8'];
  });
  culinaryForm('cracker',9,6,(x,y,z)=>[signedPow(x,.435),y+.163*Math.sin(z*8+x*8),signedPow(z,.43)]);
  culinaryForm('crumb',7,4,(x,y,z)=>[x*(1+.171*z),y+.074*Math.sin(6*x),z*(1-.132*x)]);
  vessel('leafBowl',[[0,-.5],[.639,-.5],[.667,-.443],[.805,-.178],[.971,.239],[.997,.442],[1,.5],[.977,.493],[.938,.241],[.759,-.158],[.629,-.313],[0,-.313]],26);
  vessel('potRim',[[1,-.5],[1,.5],[.956,.5],[.956,-.5],[1,-.5]],36);
  vessel('onionRing',[[1,-.5],[1,.5],[.78,.5],[.787,-.5],[1,-.5]],8);
  vessel('wideFoil',[[0,-.5],[.752,-.493],[.796,-.436],[.938,.24],[.967,.338],[.994,.367],[.99,.461],[.969,.459],[.945,.374],[.912,.334],[.72,-.36],[0,-.365]],25);
  function scatterHerbs(add,x,y,z,r=.031,n=22){
    for(let j=0;j<n;j++){
      const a=rand(0,TAU),s=Math.sqrt(rand(0,1))*r;
      const v=z+.88*s*Math.sin(a),u=x+s*Math.cos(a),h=y+(.8-s/r)*.004+rand(-.0005,.001);
      add(j%3?'morsel':'onionRing',u,h,v,.003,.003,.0028,
        pick(['#3c7d35','#275023','#447922','#9cbe40','#89ab41','#416e27']),a,rand(-1.18,1.18),rand(-1.1,1.1));
    }
  }
  function steamedRice(add,x,z,r=.05,d=.069,top=.031,col='#f2e7d6',fresh=false){
    add('riceCap',x,-.004,z,r,top+.004,d,col);
    const count=fresh?963:171;
    for(let i=0;i<count;i++){
      const phi=i*2.399963+rand(-.087,.087),a=(i+rand(.161,.91))/count,rad=Math.sqrt(1-a*a)*rand(.981,1.008);
      let dx=rad*Math.cos(phi),dz=rad*Math.sin(phi);
      add(fresh?'grain':'morsel',x+dx*r,-.00391+a*(top+.004)+rand(-.00078,.00072),z+dz*d,rand(.00235,.00372),.00116,.00133,
       tint(col,rand(.784,1.164)),rand(-1.6,1.6),dz*.63,-dx*.79,5);
    }
  }
  function vegetableServings(add,x,y,z,ratio=1){
    for(let k=0;k<7;k++){
      const a=-.353+k*.131;
      add('pakChoi',x+rand(-.01,.011),y+k*.0018,z+(k-3)*.005,.043*ratio,.0052,.01*ratio,
        tint('#d1e9b8',rand(.605,1.134)),a,rand(-.74,.72),rand(-.118,.117));
      add('morsel',x+rand(-.014,.018),y+.014,z+rand(-.012,.015),.003,.002,.0017,'#faf2c4');
    }
  }
  freshSlices();
  function hainanLunch(add){poachedChicken(add)}
  function braisedBowl(add,rice=true){
    add('leafBowl',-.048,.001,-.011,.109,.076,.104,'#eeeeea');
    add('cyl24',-.048,.016,-.011,.094,.0078,.09,'#9d5c34');
    if(rice)steamedRice(add,-.084,-.015,.057,.073,.035);
    for(let k=0;k<31;k++){
      const a=k*2.39996,d=Math.sqrt((k+.5)/31);
      const u=-.035+Math.cos(a)*.065*d,v=-.017+Math.sin(a)*.064*d;
      const y=.027+.014*(1-d),turn=rand(-.585,.5);
      add('roast',u,y,v,.014,.0085,.0124,pick(['#803a16','#894219','#a45820','#8a3a12','#66371e']),turn,.162);
      if(k%4!==0)add('roast',u-.002,y+.006,v+.002,.0095,.0041,.0098,
        pick(['#cb8637','#d88d46','#ac581b']),turn,.161);
    }
    add('crumb',.014,.029,-.056,.023,.021,.031,'#b27639',.259);
    vegetableServings(add,-.103,.032,-.025,.784);
    scatterHerbs(add,-.031,.052,-.009,.023,18);
    add('morsel',-.047,.051,-.015,.006,.0024,.0038,'#ef4e26',.557);
  }

  function dumplingPlate(add){
    add('dinnerChina',-.048,-.015,-.009,.112,.047,.112,'#faf8ee');
    add('crumb',-.047,-.011,-.012,.088,.005,.086,'#e6dabc');
    for(let j=0;j<12;j++){
      const a=j*2.3999,r=Math.sqrt((j+.5)/12)*.077,h=.004+(j<5?.013:-.001);
      const x=-.048+r*Math.cos(a),z=-.011+r*Math.sin(a),k=rand(-.38,.38);
      add('fold',x,h,z,.029,.0143,.016,tint('#f4deae',rand(.827,1.065)),PI*.5-a+k,rand(-.53,.56),rand(-.145,.227));
    }
    scatterHerbs(add,-.068,.031,-.023,.032,12);
  }
  function cheungFun(add){
    add('dinnerChina',-.048,-.015,-.009,.112,.047,.112,'#f1f2e7');
    add('cyl36',-.048,-.003,-.011,.082,.003,.078,'#7e3512');
    for(let j=0;j<5;j++){
      const z=-.069+.029*j,w=.089-Math.abs(j-2)*.011;
      for(let side of [-1,1]){
        const x=-.047+side*w*.531,turn=.054*j-.157;
        add('roll',x,.013,z,w*.503,.016,.0151,tint('#f6ecce',rand(.917,1.083)),turn,.032,rand(-.065,.074));
        add('crumb',x,.0273,z,w*.367,.004,.0074,'#ddac6a',turn);
        if(j%2===0)add('roast',x-.009,.026,z,.0081,.005,.0067,'#bd7b48',turn);
      }
    }
    scatterHerbs(add,-.038,.031,-.025,.038,23);
  }
  function clayRice(add,bibimbap=false){
    const x=-.048,z=-.011,c=bibimbap?'#362f2a':'#ac5c2f';
    add('leafBowl',x,.002,z,.104,.077,.104,c);
    add('potRim',x,.038,z,.105,.008,.105,bibimbap?'#282329':'#d19b60');
    add('cyl36',x,.019,z,.085,.015,.084,'#dcc491');
    for(let j=0;j<41;j++){
      const a=TAU*(j+.54)/41,r=rand(.037,.076),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
      const col=bibimbap?['#b35323','#e68932','#cfad77','#6a8024','#9a4b28']:['#a83011','#ba5f33','#7b2611','#bf7736','#682a0c'];
      if(bibimbap){
        add('bananaPepper',u,.028+.0042*Math.sin(4*a),v,.021,.0054,.0042,col[Math.floor(5*j/41)],-a);
      }else if(j%4===0){
        add('cyl12',u,.032,v,.0109,.009,.012,col[j%5],-a,.201,-.271);
        add('crumb',u,.038,v,.005,.003,.005,'#eee1b8');
      }else add('roast',u,.028,v,.012,.008,.011,col[j%5],a,.399);
    }
    add('friedEgg',x,.036,z,.048,.0042,.049,'#ffedbf');
    add('crumb',x-.007,.043,z,.021,.011,.0215,'#ee9b11');
    vegetableServings(add,x-.02,.025,z-.06,.73);
    scatterHerbs(add,x-.023,.045,z+.029,.023,14);
  }
  function grillPlate(add){
    add('dinnerChina',-.043,-.015,-.009,.112,.047,.112,'#f2f2ec');
    for(let j=0;j<5;j++){
      let z=-.07+j*.028,x=-.035,theta=rand(-.045,.057);
      add('cyl8',x,.012,z,.0019,.238,.0019,'#cfac78',theta,0,PI*.5);
      for(let k=0;k<6;k++){
        let u=x-.069+.021*k,v=z-(u-x)*Math.sin(theta);
        const col=k===2&&j%2===0?'#9b9826':k===4&&j%2===1?'#c93116':k%2?'#71300d':'#ae5619';
        add('roast',u,.013,v,.011,.011,.0126,tint(col,rand(.7,1.213)),theta,rand(-.371,.27),.058);
        add('crumb',u+.002,.023,v-.002,.003,.0008,.0017,'#4e270f',theta+.67);
        add('crumb',u-.002,.024,v+.001,.002,.0009,.0014,'#ffe8b5',theta-.732);
      }
    }
    scatterHerbs(add,-.069,.025,-.011,.052,12);
  }
  function crispChicken(add){
    if(!protos.has('tender0')){
      for(let j=0;j<3;j++){
        const key='tender'+j;
        culinaryForm(key,26,16,(x,y,z)=>{
          const crisp=Math.sin(x*35+y*39-z*24+j*2.1)*Math.sin(52*z+12*x-31*y);
          const coarse=.091*Math.sin(9*z+5*x+j*.67)+.086*Math.cos(10*z-4.71*y);
          const fry=1+coarse+.113*crisp;
          return [signedPow(x,.61)*fry+.184*Math.sin(z*3.21+j*.41),
            signedPow(y,.64)*fry+.14*z*z,signedPow(z,.66)*(.991+.023*crisp),
            crisp>.39?'#fff1ad':crisp<-.366?'#b86022':'#f2b65e'];
        });
        isMealTag[key]=3;
      }
      culinaryForm('tomatoDrop',23,9,(x,y,z)=>[x,y+.143*Math.cos(z*5),z*(.947+.29*x)]);
    }
    for(let j=0;j<3;j++){
      const x=-.056+j*.035,z=-.022-(j===1?.011:0),yaw=-.066+j*.061;
      add('tender'+j,x,.011,z,.0151,.0121,j===1?.052:.048,'#ffdeba',yaw,.013,-.03+j*.071);
      for(let i=0;i<63;i++){
        const v=rand(-.042,.042),u=rand(-.013,.013),h=Math.max(.03,1-(u/.016)**2-(v/.055)**2);
        add('morsel',x+u+v*yaw,.013+.0101*Math.sqrt(h),z+v,rand(.0013,.003),rand(.0013,.0029),rand(.0011,.0032),
          pick(['#c47724','#e59436','#ffe096','#f1be5c']),rand(-2.67,2.67),rand(-1,1),rand(-1,1),3);
      }
    }
    add('chilliCup',-.033,.0037,.061,.031,.024,.029,'#faf4ee');
    add('tomatoDrop',-.033,.0098,.061,.0257,.00346,.0238,'#c02b16',.035,0,0,3);
    for(let j=0;j<5;j++)add('tomatoDrop',-.048+j*.006,.0128,.058,.0041,.0021,.014,'#db3114',-.214,0,0,3);
  }
  function ricePlate(add,choice){
    const rice=choice!==11&&choice!==14;
    add('dinnerChina',-.046,-.014,-.012,.117,.048,.117,'#f3efe6');
    if(rice)steamedRice(add,-.091,-.023,.051,.063,.029);
    const tone=choice===10?'#652218':choice===11?'#673319':choice===5?'#834221':choice===2?'#b52d11':'#667927';
    if(choice!==14)add('crumb',-.005,-.007,-.021,.049,.0072,.072,tint(tone,.614));
    if(choice===11||choice===14){
      for(let j=0;j<27;j++){
        let x=rand(-.126,-.087),z=rand(-.051,.021);
        add('cracker',x,.002+j*.00069,z,.005,.0043,.036,tint('#e8ab53',rand(.742,1.125)),rand(-.549,.33),rand(-.353,.4));
      }
      if(choice===14){crispChicken(add);return}
      add('roast',-.011,.009,-.022,.043,.015,.064,'#703116',.332);
      for(let j=0;j<7;j++)add('crumb',-.012+.0028*(j-3),.023,-.02+(j-3)*.013,.029,.003,.0013,'#3a1c0e',-.078);
      add('crumb',.006,.029,.012,.019,.004,.014,'#8a5530');
    }else{
      for(let j=0;j<30;j++){
        const a=j*2.4,d=Math.sqrt((j+.5)/30),u=-.01+.042*d*Math.sin(a),v=-.021+.057*d*Math.cos(a),h=.005+.017*(1-d);
        let base=choice===2&&j%3!==1?'#ffbc36':choice===5&&j%6===0?'#579227':choice===3?pick(['#26632e','#ddce88','#94b635','#d78027']):tone;
        if(choice===10){
          add('bananaPepper',u,h,v,.026,.008,.007,tint('#8d4417',rand(.64,1.384)),a);
          add('bananaPepper',u,h+.0045,v,.024,.0036,.004,'#c8852d',a);
        }else if(choice===3&&j%4===0){
          add('pakChoi',u,h,v,.023,.009,.018,'#cbdb9e',a);
        }else add(j%3===0?'crumb':'roast',u,h,v,.014,.009,.012,tint(base,rand(.663,1.23)),a,rand(-.41,.3),rand(-.53,.65));
      }
      scatterHerbs(add,-.021,.027,-.019,.029,14);
    }
    vegetableServings(add,-.078,.003,.058,.958);
  }
  function plateMeal(add,choice){
    switch(choice){
      case 0:hainanLunch(add);break;
      case 1:braisedBowl(add);break;
      case 4:case 9:noodleLunch(add,choice===9);break;
      case 6:dumplingPlate(add);break;
      case 7:case 12:clayRice(add,choice===12);break;
      case 8:cheungFun(add);break;
      case 13:grillPlate(add);break;
      default:ricePlate(add,choice);
    }
  }


  function foodSurface(){
    const c=canvas(256,256);if(!c)return;
    const old=seed;seed=11037;
    paintRect(c,'#f7f6ed',0,0,256,256);
    for(let i=0;i<3105;i++)dot(c,pick(['#fffdf7','#f4f4e9','#d4d5c6','#e3e0d6']),rand(-2,259),rand(-2,259),rand(.64,1.615));
    noise(c,19,59447);seed=old;
    return map(c,.135,.135);
  }
  const foodGrain=foodSurface();
  standard('meal',{map:foodGrain,bumpMap:foodGrain,bumpScale:.00038,roughnessMap:foodGrain,roughness:.37,metalness:.021},.168,.283);

  // A meal stays on one Rapier body. While eating, use exact subsets of
  // its indexed surface for the two sticks and the selected mouthful.
  function setServing(item,choice,name){
    const mesh=item.mesh,g=mesh.geometry,all=g.userData.ingredients;
    delete g.userData.ingredients;
    const tableware=all.filter(a=>a.proto==='stick');
    if(tableware.length!==2)return;
    const menu=item.meal={choice,name,left:null,ready:false,foodEnd:tableware[0].start};
    const frame=all.slice(1,all.findIndex(a=>a.proto==='gingerCup'));
    let source,portions,sticks,moving,current=null,shade;
    menu.samples=servingSamples(frame,choice);
    menu.freshIndices=()=>source||g.index.array;
    function split(){
      const dish=new Set(['plantain','dinnerChina','leafBowl','noodleBowl','potRim','wideFoil','cyl8','tomatoDrop','chilliCup']);
      const pieces=[],bits=[],rice=frame.find(a=>a.proto==='riceCap');
      const main=(a)=>({x:a.x,y:a.y,z:a.z,kind:a.proto,entries:[a],eaten:false});
      const wedge=[];
      if(rice){
        for(let j=0;j<6;j++){
          let phi=(j+.5)*TAU/6;
          wedge.push({x:rice.x+.612*rice.w*Math.cos(phi),y:rice.y+.482*rice.h,z:rice.z+.612*rice.d*Math.sin(phi),
            kind:'rice',entries:[],eaten:false,sector:j});
        }
        const byAngle=(x,z)=>Math.floor(((Math.atan2((z-rice.z)/rice.d,(x-rice.x)/rice.w)+TAU)%TAU)*6/TAU);
        const xyz=g.attributes.position;
        for(let i=rice.start;i<rice.end;i+=3){
          let x=0,z=0;
          for(let k=0;k<3;k++){
            const j=source[i+k];x+=xyz.getX(j);z+=xyz.getZ(j);
          }
          wedge[byAngle(x/3,z/3)].entries.push({start:i,end:i+3});
        }
        for(const a of frame)if(a.tag===5&&(a.proto==='grain'||a.proto==='morsel'))wedge[byAngle(a.x,a.z)].entries.push(a);
      }
      const anchors=/^(cyl16|tender|poultry|fold|roll|roast|bananaPepper|cracker|pakChoi|friedEgg|tangle)/;
      const stacks=(a,b)=>((a.x-b.x)**2+(a.z-b.z)**2+((a.y-b.y)*.58)**2);
      for(const a of frame){
        // The cucumber and flowers on the chicken plate are separate
        // garnishes. Keep petals on the fern bed when lifting a slice.
        if(choice===0&&['fern','petal','crumb'].includes(a.proto))continue;
        if(dish.has(a.proto)||a===rice||rice&&a.tag===5&&(a.proto==='grain'||a.proto==='morsel'))continue;
        if((a.proto==='cyl24'||a.proto==='cyl36'||a.proto==='crumb')&&a.w>.042)continue;
        if(!anchors.test(a.proto)){bits.push(a);continue}
        if(a.proto.startsWith('tangle')){
          const candidates=pieces.filter(v=>v.kind==='noodles'&&v.entries.length<3);
          if(candidates.length)candidates[0].entries.push(a);
          else {
            const p=main(a),i=pieces.filter(v=>v.kind==='noodles').length;
            p.kind='noodles';p.x+=.036*(i%2-.5);p.z+=.047*(Math.floor(i/2)-.5);pieces.push(p);
          }
          continue;
        }
        const bare=/^(tender|poultry|fold|roll|friedEgg)/.test(a.proto);
        const near=bare?null:pieces.find(p=>p.kind===a.proto&&stacks(p,a)<(a.proto==='pakChoi'?.027:a.proto==='cyl16'?.009:.022)**2);
        if(near)near.entries.push(a);else pieces.push(main(a));
      }
      for(const a of bits){
        let best,pick=Infinity;
        for(const p of pieces){
          const d=stacks(a,p);
          if(a.proto.startsWith('goldCoat')&&!p.kind.startsWith('poultry'))continue;
          if(d<pick){best=p;pick=d}
        }
        if(best)best.entries.push(a);
      }
      pieces.push(...wedge);
      const pos=g.attributes.position;
      for(const p of pieces){
        const bounds=p.bounds=new T.Box3(),point=V();
        let low=2,high=-2;
        for(const a of p.entries){
          for(let i=a.start;i<a.end;i++){
            bounds.expandByPoint(point.fromBufferAttribute(pos,source[i]));
            const y=point.y;
            if(y<low)low=y;
            if(y>high)high=y;
          }
        }
        p.low=low;p.high=high;p.y=low+.594*(high-low);
        let k=p.entries[0];
        const breadth=p.kind==='rice'?.022:p.kind==='noodles'?.014:p.kind==='fold'?.028:p.kind.startsWith('poultry')?k.d*1.743:Math.min(k.d||.012,k.w||.016)*1.79;
        p.gap=clamp(breadth+.0042,.0087,.0383);
        p.grain=p.kind==='rice';
        p.label=p.kind==='cyl16'?'黄瓜片':p.grain?'米饭':p.kind==='noodles'?'面条':p.kind==='pakChoi'?'青菜':p.kind.startsWith('poultry')?'鸡肉':p.kind==='fold'?'水饺':p.kind==='roll'?'肠粉':p.kind==='friedEgg'?'煎蛋':p.kind.startsWith('tender')?'鸡柳':p.kind==='cracker'?'薯条':p.kind==='bananaPepper'?'茄子':
          p.kind==='roast'?(['鸡肉','卤肉','番茄鸡蛋','杂蔬','牛肉','牛肉','水饺','腊肉','肉馅','肉片','茄子','牛排','肉末','烤肉'][choice]||'配菜'):'配菜';
      }
      return pieces;
    }
    // The cursor follows visible triangle intersections. Some individual
    // grains share an angular sector. The broad phase discards other sectors
    // before testing the fine meshes for rice, skin, crumbs and garnish.
    const r=new T.Ray(),a=V(),b=V(),c=V(),pt=V(),keep=V(Infinity,0,0),aim=V();
    let lastCount=-1,seen=null;
    function hit(origin,dir){
      if(menu.left===lastCount&&keep.distanceToSquared(origin)<.00008**2&&aim.distanceToSquared(dir)<.00012**2)return seen;
      lastCount=menu.left;keep.copy(origin);aim.copy(dir);r.set(origin,dir);seen=null;
      let nearest=Infinity;
      const v=g.attributes.position;
      for(const part of portions){
        if(part.eaten||!r.intersectsBox(part.bounds))continue;
        for(const e of part.entries)for(let i=e.start;i<e.end;i+=3){
          a.fromBufferAttribute(v,source[i]);b.fromBufferAttribute(v,source[i+1]);c.fromBufferAttribute(v,source[i+2]);
          if(r.intersectTriangle(a,b,c,false,pt)){
            const d=pt.distanceToSquared(origin);
            if(d<nearest){seen=part;nearest=d}
          }
        }
      }
      return seen;
    }
    function part(name){
      const b=new T.BufferGeometry();
      for(const [key,data]of Object.entries(g.attributes))b.setAttribute(key,data);
      const m=new T.Mesh(b,mesh.material);m.name=name;m.frustumCulled=false;m.visible=false;
      m.castShadow=true;m.receiveShadow=true;mesh.add(m);return m;
    }
    function show(entries,on){
      const dst=g.index;
      for(const {start,end}of entries){
        if(on)dst.array.set(source.subarray(start,end),start);
        else dst.array.fill(0,start,end);
      }
      dst.needsUpdate=true;
    }
    function setup(){
      if(menu.ready)return;
      source=g.index.array.slice();portions=split();
      if(menu.shadowLayers!==portions.length+1)menu.light=null;
      for(const [j,p]of portions.entries())p.id=j;
      shade=contacts(g,all,menu);menu.cast=shade.cast;
      sticks=tableware.map((a,i)=>{
        const m=part(i?'筷子 · 上筷':'筷子 · 下筷');
        m.geometry.setIndex(new T.BufferAttribute(source.slice(a.start,tableware[i+1]?.start),1));
        m.userData.center=V(a.x,a.y,a.z);return m;
      });
      moving=part('夹起的食物');
      menu.ready=true;menu.portions=portions;menu.left=portions.length;
      menu.sticks=sticks;menu.moving=moving;
      const capacity=Math.max(...portions.map(p=>p.entries.reduce((s,k)=>s+k.end-k.start,0)));
      moving.geometry.setIndex(new T.BufferAttribute(new source.constructor(capacity),1));
    }
    function pickPiece(portion){
      if(current||!portion||portion.eaten)return;
      const idx=moving.geometry.index;
      let k=0;
      for(const {start,end}of portion.entries){idx.array.set(source.subarray(start,end),k);k+=end-start}
      moving.geometry.setDrawRange(0,k);idx.needsUpdate=true;
      moving.position.set(0,0,0);moving.scale.setScalar(1);moving.quaternion.identity();moving.visible=true;
      show(portion.entries,false);menu.light?.(portion.id,true);current=portion;
    }
    function lower(eat=false){
      if(!current)return;
      moving.visible=false;
      if(eat){
        current.eaten=true;menu.left--;
        if(!menu.left)item.label='拿起用过的餐盘';
      }else {show(current.entries,true);menu.light?.(current.id,false)}
      current=null;
    }
    function arrange(open){
      setup();shade.toggle(open);
      g.setDrawRange(0,open?tableware[0].start:source.length);
      for(const m of sticks)m.visible=open;
      if(!open)lower();
    }
    function refill(){
      if(!menu.ready)return;
      arrange(false);
      g.index.array.set(source);g.index.needsUpdate=true;
      for(const p of portions){p.eaten=false;menu.light?.(p.id,false)}
      menu.left=portions.length;item.label='端起'+name;
    }
    Object.assign(menu,{arrange,pickPiece,lower,refill,setup,hit});
  }

  // Stainless pans nest in the steam table. The centre is depressed,
  // leaving a narrow rolled lip visible above each portion.
  const gastroRows=[
    [.001,.003,.284],[.764,.003,.384],[.793,.004,.453],[.822,.008,.622],
    [.877,.016,.826],[.919,.031,.978],[.926,.064,.863],[.941,.088,.874],
    [.955,.101,.946],[.981,.102,1],[.99,.097,1.013],[.996,.096,.955],[1,.103,.958],
    [.997,.108,1.063],[.991,.112,1.12],[.965,.112,1.15],[.949,.111,1],
    [.934,.105,.883],[.921,.098,.771],[.912,.089,.689],[.897,.069,.63],
    [.863,.051,.539],[.824,.034,.459],[.767,.027,.438],[.001,.027,.417]];
  platterRings('steamPan',44,gastroRows,(i,[k,y,t])=>{
    const x=.31*k,z=.218*k,r=.039*k;
    const row=i%11,edge=(i-row)/11,theta=(edge+row/10)*PI*.5;
    const sx=edge===0||edge===3?1:-1,sz=edge<2?1:-1;
    return [(x-r)*sx+r*Math.cos(theta),y,(z-r)*sz+r*Math.sin(theta),t];
  });
  platterRings('braisingStock',32,[[1,0,.621],[.984,.003,.86],[.96,.0007,.941],[.575,.0003,.96],[.01,0,.871]],(i,[k,y,t])=>{
    const x=.282*k,z=.198*k,r=.034*k;
    const row=i%8,edge=(i-row)/8,theta=(edge+row/7)*PI*.5;
    const sx=edge===0||edge===3?1:-1,sz=edge<2?1:-1;
    return [(x-r)*sx+r*Math.cos(theta),y,(z-r)*sz+r*Math.sin(theta),t];
  });

  // Heated pans and foil takeaway dishes visible from the queue. One indexed
  // mesh per preparation is reused at all the windows where it is served.
  const panRecipes=[
    [0,3,2,1], [4,4,1,5], [3,1,7,2], [5,0,4,8],
    [8,7,1,0], [3,7,8,0], [2,0,1,7], [1,2,8,3],
    [1,7,8,1], [5,5,1,4], [8,2,7,3], [3,8,3,1], [6,6,1,7], [4,8,5,1], [4,5,0,4], [4,3,2,1],
    [0,7,3,1], [3,8,4,2], [2,1,7,0], [0,2,1,7], [3,7,0,2], [4,5,4,1], [8,3,0,2], [4,1,3,8],
  ];
  const panColours=['#88511a','#537a21','#9f2109','#511f0a','#b5a876','#87491a','#aa803e','#481a09','#87420e'];
  function hotRecipe(tone){
    const id='hotDish'+tone;
    if(protos.has(id))return id;
    const old=seed;seed=2304091+tone*264;
    const g=packFood((add,b)=>{
      if(tone===4||tone===5){
        for(let j=0;j<4;j++)for(let k=0;k<6;k++){
          const u=(k-2.5)*.083+rand(-.006,.006),v=(j-1.5)*.075+rand(-.009,.009),h=rand(.018,.039);
          const turn=rand(-.47,.43);
          add(tone===4?'fold':'roll',u,h,v,tone===4?.039:.046,.019,.023,
            tint(tone===4?'#f3e2ba':'#f3d7b0',rand(.724,1.129)),turn,rand(-.294,.357),rand(-.324,.267));
          if(tone===5)add('crumb',u,h+.019,v,.023,.0037,.008,'#bd7741',turn);
        }
        scatterHerbs(add,-.032,.061,.014,.071,36);
        return;
      }
      if(tone===6){
        for(let k=0;k<3;k++)for(let j=0;j<10;j++){
          const v=(j-4.5)*.028,u=(k-1)*.151+.013*Math.sin(j*.81),h=.035+.016*Math.sin(j*.329);
          let turn=rand(-.078,.107);
          add('skin',u,h,v,.069,.031,.0176,tint('#e6b788',rand(.864,1.119)),turn,.223,.174);
          add('skin',u,h+.0239,v+.002,.069,.011,.017,tint('#ebc350',rand(.864,1.113)),turn,.246,.174);
        }
        scatterHerbs(add,.15,.084,.066,.043,17);return;
      }
      if(tone===1){
        for(let k=0;k<109;k++){
          const angle=rand(-.698,.83)+(k%2?PI:0);
          const x=rand(-.217,.217),z=rand(-.149,.151),h=.01+k*.000429;
          add('pakChoi',x,h,z,rand(.047,.065),.019,rand(.016,.034),tint('#d6edc2',rand(.672,1.233)),angle,
            rand(-.413,.571),rand(-.483,.268));
          add('morsel',x+.012,h+.006,z,.005,.003,.004,'#ead795');
        }
        return;
      }
      if(tone===8){
        for(let j=0;j<76;j++){
          const a=rand(-.662,.853),u=rand(-.191,.187),v=rand(-.114,.113),h=.008+j*.00068;
          add('bananaPepper',u,h,v,.069,.0076,.0089,
            tint(pick(['#e7a954','#ddb365','#cf8739','#b78b37','#c98e51']),rand(.68,1.133)),a,.127,rand(-.23,.157));
          if(j%6===1)add('bananaPepper',u,h+.003,v+.005,.041,.0051,.0063,
            j%4===1?'#5f7619':'#ae180d',a);
        }
        return;
      }
      for(let j=0;j<58;j++){
        const k=j%9,row=Math.floor(j/9),u=(k-4)*.052+rand(-.014,.018),v=(row%6-2.5)*.046+rand(-.012,.014);
        const h=.016+rand(-.004,.008)+.027*(1-Math.abs(u)*2.27-Math.abs(v)*2);
        const turn=rand(-.71,.58),roll=rand(-.54,.57);
        const mix=tone===2?(j%5<2?'#c72a0a':j%3===1?'#fde99f':'#efb036'):
                  tone===3?pick(['#5d2009','#8c3a09','#ab551d','#762606']):
                  tone===7?pick(['#5e2c11','#8a4724','#a65016','#5c2119']):
                  pick(['#ba741d','#8a3b13','#bb7f37','#d9882f']);
        add(tone===7?'bananaPepper':j%4?'roast':'crumb',u,h,v,.036,.019,.026,tint(mix,rand(.617,1.227)),turn,roll,.397);
        if((tone===7||tone===3)&&j%3!==2)
          add('crumb',u,h+.014,v,.023,.0085,.016,tone===3?'#c57337':'#cc8741',turn,roll,.257);
        if(j%4===0)add('bananaPepper',u+.005,h+.013,v,.028,.009,.012,
          j%3!==2?'#7e9d14':'#b92d08',turn,roll,.666);
      }
      scatterHerbs(add,.012,.061,.012,.072,35);
      if(tone===3)for(let j=0;j<6;j++)add('crumb',(j-2.5)*.068,.057,-.082,.028,.024,.036,'#a96a30',-.363,.22);
    },'meal');
    template(id,g);seed=old;return id;
  }
  function preparedPan(f,x,y,z,tone,k){
    const {b,s}=f;
    s('steamPan',x,y,z,1,1,1,'traySteel','#aebabe');
    s('braisingStock',x,y+.078,z,1,1,1,'metal',tint(panColours[tone],.614));
    inZone('details'+f.i,()=>{
      s(hotRecipe(tone),x,y+.075,z,1,1,1,'meal','#ffffff',k%2===0?0:PI);
      if(k%3!==1){
        const u=x+(k%2?.19:-.183),turn=k%2?-.196:.22,h=y+.143;
        s('plate',u,h,z-.051,.055,.021,.063,'metal','#bbb8ad',turn,-.129);
        const p=(d,r)=>f.pt(u+Math.sin(turn)*d,h+r,z-.05+Math.cos(turn)*d);
        bar(p(-.037,.009),p(-.213,.108),.0062,'aluminium','#bac1be',8);
        bar(p(-.134,.063),p(-.226,.119),.0117,'inside','#44392d',9);
      }
    });
    if((k+tone)%4===0)vapors.push(f.pt(x,y+.136,z));
  }
  function foilCarton(f,u,y,v,levels=2,turn=0){
    const {b,s}=f;
    for(let j=0;j<levels;j++){
      const h=y+.031+j*.065,x=u+.004*j,z=v-.003*j;
      s('wideFoil',x,h,z,.087,.061,.086,'metal','#d2d6d4');
      s('cyl24',x,h+.029,z,.086,.01,.087,'aluminium','#deded7');
      s('cyl24',x,h+.036,z,.071,.004,.071,'metal','#b2b9c4');
      s('cyl24',x,h+.039,z,.069,.002,.069,'aluminium','#dfe3de');
      if(j===levels-1){
        s('onionRing',x,h+.041,z,.044,.002,.044,'metal','#c1c8c4');
        b(x,h+.043,z,.062,.001,.016,'paper','#f2efdc',false,turn);
        for(let i=0;i<24;i++){
          let a=TAU*i/24,c=Math.sin(a),d=Math.cos(a);
          b(x+c*.078,h,z+d*.078,.0044,.047,.0044,'metal','#989b96',false,a,-.237);
        }
      }
    }
  }

  // Preserve the existing campus seating lottery while the lunch tables
  // switch to a small ensemble with their own arrival, meal and chat times.
  function registerDiners(){
    const seats=seating.filter(a=>a.dining);
    const hours=[
      [[7.42,8.36],[11.27,12.57],[17.42,18.61]],
      [[11.19,12.39],[17.16,18.42]],
      [[11.92,12.94],[17.82,18.96]],
      [[7.76,8.84],[12.23,13.27],[18.19,19.32]],
      [[11.66,12.68],[17.55,18.44],[20.26,21.13]]
    ];
    const programme=diningWorld.programmes??={};
    hours.forEach((period,index)=>programme['second-meal'+index]=period);
    for(const s of seats)if(!s.separateAudience){
      s.lottery={...s,retired:true};
      s.separateAudience=true;
    }
    const party=[0,7,3,1,9,5,4,6,2,0,3,1,4];
    const options=[2,5,1,6,3,9,10,0,8,12,11,4,7,13];
    const tint=[0x4b4559,0xfde4cd,0xd3d5ce,0x454849,0x57838f,0xa4422e,0xd9deda,0x708a72,0xaab0bc,0xd5975f,0xc5dfca,0xccb7b7];
    function prepare(table,slot,period,recipe,friend){
      let seq=table*4+slot,s=seats[seq];
      if(!s||s.hasDish||!s.posture?.deskY||s.theatre)return;
      if(s.tissue){slot^=1;seq=table*4+slot;s=seats[seq]}
      const {x,y,z,a}=s,key=141870+seq,scope='second-meal'+period;
      s.theatre=scope;
      s.hallCrowd=()=>{
        const roll=mealRng(17839*key),choice=list=>list[Math.floor(roll()*list.length)];
        const actor={x,y,z,yaw:PI-a,key,id:-1,seed:roll(),active:roll(),activity:'sit',audience:scope,place:s,
          type:choice(party),top:choice(tint),scale:.922+.052*roll(),width:1,reading:false,standing:false,
          neutralYaw:(friend?.134:.061)*(roll()-.5),neutralPitch:.328+.124*roll(),palmReach:.357};
        diner(actor,recipe,mat.meal);
        return actor;
      };
    }
    // Index inside the hall, side around a four-seat table, service shift.
    const sets=[
     [[1,1,2],[3,0,0,1],[7,3,3,1],[9,1,1],[12,0,4],[14,2,2],[16,3,0],[20,0,1,1],
      [22,1,2,1],[27,1,2],[30,2,3],[31,0,4,1],[34,1,0],[39,0,1,1],[43,1,3],[46,0,4],[48,1,1,1],[51,2,0]],
     [[54,2,0],[57,0,4,1],[61,1,1,1],[64,1,2],[69,1,2],[72,1,0],[75,2,3,1],[78,2,0],[80,1,3],
      [84,2,4,1],[89,1,2],[91,2,1],[94,1,0,1],[97,1,2],[101,0,1],[103,0,4,1],[106,0,0,1],[113,3,2],[117,0,1]],
     [[119,0,2],[122,1,3,1],[126,0,4],[128,3,0],[132,1,1],[134,1,0],[136,2,4,1],[139,1,2],[142,2,0,1],
      [147,3,2],[152,2,1],[155,1,2,1],[158,0,4],[161,1,0],[163,2,4,1],[166,0,3],[172,1,1],[179,0,0],[183,0,4,1]]
    ];
    for(const group of sets)for(const [key,face,period,couple] of group){
      prepare(key,face,period,options[(key*31+1)%options.length],!!couple);
      if(couple)prepare(key,face^2,period,options[(key*3+7)%options.length],true);
    }
  }

  const woodBrown='#753d2a',diningFrame='#603122',upholstery='#e1d5b9',brushed='#afb6b5';
  const wishbone=(function(){
    const path=new T.CatmullRomCurve3([[-.19,.426,-.184],[-.206,.521,-.153],[-.233,.659,-.05],[-.2,.744,.125],[-.119,.784,.219],[0,.788,.238],[.119,.784,.219],[.2,.744,.125],[.233,.659,-.05],[.206,.521,-.153],[.19,.426,-.184]].map(v=>new T.Vector3(...v)));
    template('bent',new T.TubeGeometry(path,15,.019,6,false));
    return true;
  })();
  let mealSeats=0;
  function diningPlace(f,x,y,z,turn,wood,style='chair'){
    const {p,yaw}=f,k=p(x,z),r=yaw+turn;
    const q=(i,j)=>local(...k,r,i,j);
    if(style==='chair'){
      stamp('seat','inside',upholstery,k[0],y+.419,k[1],.421,.079,.421,r);
      stamp('bent','inside',wood,k[0],y,k[1],1,1,1,r);
      for(const i of [-.186,.186])for(const j of [-.186,.186]){
        const a=q(i,j),h=j>0?.726:.452;
        box(a[0],y+h*.5,a[1],.028,h,.028,'inside',wood,r,false,j>0?.009:.024);
      }
      const c=q(0,.223);
      box(c[0],y+.589,c[1],.087,.334,.024,'inside',wood,r,false,.104);
      box(k[0],y+.364,k[1],.417,.054,.411,'inside',wood,r);
      collider(k[0],y+.364,k[1],.422,.728,.427,r);
      shadow(k[0],y,k[1],.848,.926,r,.627);
    }
    seatMarker(k[0],y+.46,k[1],r,'坐在餐厅'+(style==='chair'?'圈椅上':'卡座上'),y);
    const loc=seating.at(-1);
    loc.dining=style==='sofa'?0.408:0.373;
    loc.dineHere=haveLunch;loc.roomForMeal=roomForMeal;
    mealSeats++;
  }
  function lunchTable(f,x,y,z,{sofa=false,cloth='#d97644',special=0,details=false}={}){
    const {i,s,p,b,c,pt,yaw}=f,chairCol=pick([woodBrown,'#6a392c','#62372b','#6f4535']),width=1.316,depth=.747;
    const top=tint('#693b2b',rand(.824,1.245));
    b(x,y+.723,z,width,.051,depth,'mahogany',top);
    postures.rectangle(...p(x,z),yaw,width,depth,y+.66,y+.7485);
    b(x,y+.68,z,width-.051,.04,depth-.042,'inside',chairCol);
    for(const dir of [-1,1]){
      b(x+.319*dir,y+.334,z,.072,.622,.072,'metal',brushed);
      b(x+.319*dir,y+.671,z,.331,.028,.243,'metal',brushed);
    }
    b(x,y+.027,z,.921,.027,.488,'metal',brushed);
    c(x,y+.372,z,width,.751,depth);
    shadow(...pt(x,y,z),width*1.443,1.675,yaw,.869);
    for(const d of [-1,1]){
      const turn=d>0?0:PI;
      if(sofa){
        const v=z+d*.688;
        b(x,y+.211,v,1.373,.309,.541,'inside','#744934');
        s('seat',x,y+.424,v,1.447,.178,.618,'cloth',cloth,turn);
        s('back',x,y+.772,v+.259*d,1.441,.193,.661,'cloth',tint(cloth,1.047),turn,-1.378);
        for(const j of [-1,1])b(x+j*.713,y+.441,v,.094,.314,.562,'inside',cloth);
        c(x,y+.448,v,1.457,.883,.668);
        shadow(...pt(x,y,v),1.91,1.107,yaw);
      }
      for(const r of [-1,1])diningPlace(f,x+r*.32,y,z+d*(sofa?.612:.577),turn,chairCol,sofa?'sofa':'chair');
    }
    if(special)for(const seat of seating.slice(-4))seat.hasDish=true;
    if(details||random()<.19){
      seating.at(-3).tissue=seating.at(-1).tissue=true;
      const u=x+.486,v=z+.022;
      b(u,y+.795,v,.127,.093,.098,'paper','#e1d8c9');
      b(u,y+.843,v,.072,.008,.021,'inside','#817168');
      b(u,y+.862,v,.063,.035,.018,'paper','#fffdf5',false,.079,.1);
      if(random()<.381){
        cylinder(...pt(u-.141,y+.769,v+.021),.057,.04,'metal','#939c9a',false,8);
        cylinder(...pt(u-.141,y+.796,v+.021),.051,.028,'inside','#9d3127',false,8);
      }
    }
    if(special===1)mealTray(f,x-.162,y+.752,z,0);
    if(special===2)drinkCup(f,x-.348,y+.752,z-.134,'#507677','饮料杯');
    if(special===3)mealTray(f,x+.053,y+.752,z-.033,2);
  }
  function canteenTables(f){
    const {p,pt,b,i}=f;
    if(i===9){
      const y=floorY(9);
      const xs=[-21.888,-19.622,-17.364,-15.111,-9.181,-6.979,-4.813,-2.681,3.706,5.893,8.077,10.153,15.301,17.717,20.214];
      for(const [j,x]of xs.entries())for(const [k,z]of [.191,2.386,4.543].entries()){
        lunchTable(f,x,y,z,{special:(j===3||j===13)&&k===1?1:j===8&&k===0?2:0});
      }
      for(const [j,x]of [-21.047,-17.257,-7.519,-4.131,4.911,9.121,16.172,20.481].entries()){
        lunchTable(f,x,y,6.735,{sofa:true,cloth:j%2?'#b9aa8e':'#cc7247'});
      }
      for(const x of [-22.901,-18.899,-15.301,-5.889,-2.275,3.636,6.989,14.973,18.317,22.365]){
        planter(...pt(x,y,6.721),.231,14);
      }
    }else{
      for(let k=0;k<2;k++){
        const y=floorY(18,k+1);
        const xs=[-6.729,-4.314,-1.948,.382,5.761,8.379,10.807,13.242];
        for(const [j,x]of xs.entries())for(const [r,z]of [1.102,3.208,5.297,7.476,9.605,11.686].entries()){
          lunchTable(f,x,y,z,{special:r===2&&j===(k===0?3:4)?k?3:1:r===3&&j===6?2:0});
        }
        for(const [j,x]of [-5.732,-.677,6.111,11.384].entries()){
          lunchTable(f,x,y,14.242,{sofa:true,cloth:j===1||j===3?'#d2713e':'#afa384'});
        }
        for(const x of [-7.636,-3.683,-2.834,1.927,4.549,8.455,9.325,13.899,15.056]){
          planter(...pt(x,y,13.751),.217,13);
        }
        for(const [j,x]of [18.615,20.886,24.716,27.012].entries())for(const [r,z]of [-4.911,-2.719,-.547].entries()){
          lunchTable(f,x,y,z,{special:r===1&&j===2?k?2:1:0});
        }
        for(const x of [-21.776,-18.108])lunchTable(f,x,y,1.38);
      }
    }
  }

  // Meal choices follow the foods named for 9 and 10 in the student manual.
  // Numbering and staff assignments are arranged for a walkable demonstration.
  const foodOrders=[
    [2,6,4,-1], [10,7,5,-1], [3,8,-1,1,0,9,-1,-1], [11,-1,12,2,5,-1,13,-1],
  ];
  const cookLooks=[[5,1,2],[4,1,5],[1,5,0,1,2,5],[5,1,5,4,1,0,5]];
  function slideTray(f,x,z,y,cook,dish,kind,bay){
    const stop=.433,origin=-.465,leave=-.132;
    const local=offset=>f.pt(x,y+.982,z+offset),position=offset=>world(local(offset));
    const tray=mealTray(f,x,y+.921,z+stop,dish);
    const lane={center:world(f.pt(x,y+.9135,z+.044)),size:[.533,.029,1.365],yaw:f.yaw,friction:.161,restitution:.002};
    colliders.push(lane);
    f.b(x,y+.9135,z+.044,.533,.029,1.365,'traySteel','#bcc1c3');
    for(const side of [-1,1]){
      f.b(x+side*.264,y+.931,z+.043,.01,.012,1.362,'metal','#ccd1d4');
      f.b(x+side*.236,y+.9289,z+.069,.0017,.0016,1.321,'metal','#80858a');
    }
    f.b(x,y+.942,z+.715,.511,.033,.019,'metal','#a1a9a8',true);
    // After a short push the tray moves by inertia under friction. The
    // lip and the surface are colliders, so a dropped tray can land here too.
    // Fingertip offsets measured on the five cook body types. The wrist lives
    // above and behind the rim once the fingers curl around it.
    const [handY,reach]=({0:[1.013,.195],1:[1.016,.179],2:[1.019,.193],4:[1.019,.193],5:[1.007,.188]})[cook.type];
    const push=.322,grab=.665,speed=(leave-origin)*2/push;
    let time=-1,pose=null,released=false;
    const smooth=t=>{const s=clamp(t);return s*s*(3-2*s)};
    cook.serveAt=()=>pose;
    tray.enabled=false;tray.mesh.visible=false;
    const waiting=position(origin),initialFacing=tray.mesh.quaternion.clone();
    const vec=p=>({x:p[0],y:p[1],z:p[2]});
    animations.push((dt,elapsed,camera)=>{
      if(time<0){
        if(tray.enabled===false){
          const p=camera.position;
          const show=(p.x-cook.x)**2+(p.z-cook.z)**2<14.8**2&&Math.abs(p.y-cook.y)<3.91;
          tray.mesh.visible=show;
          if(show)tray.mesh.position.fromArray(waiting);
          if(tray.shadow){
            tray.shadow.visible=show;
            if(show){tray.shadow.position.set(waiting[0],y+ground+.9315,waiting[2]);tray.shadow.material.opacity=.603}
          }
        }
        return;
      }
      time+=dt;
      const phase=clamp((time-grab)/push),slide=phase*phase;
      const fade=smooth((time-grab-push)/.406);
      const t=lerp(origin,leave,slide);
      const palm=(side)=>world(f.pt(x+side*(.119+.02*fade),y+handY+.091*fade,z+t-reach-.157*fade));
      const weight=smooth((time-.02)/.372)*(1-smooth((time-grab-push-.036)/.493));
      pose={left:palm(1),right:palm(-1),weight};
      if(!released){
        const at=position(t);
        if(time>0){
          tray.mesh.visible=true;
          tray.mesh.position.fromArray(at);
          if(tray.shadow){tray.shadow.visible=true;tray.shadow.position.set(at[0],y+ground+.9315,at[2]);tray.shadow.material.opacity=.603}
        }
        if(phase>=1){
          released=true;tray.enabled=true;tray.mesh.visible=true;tray.reset?.();
          if(tray.body){
            tray.body.setTranslation(vec(at),true);
            tray.last.fromArray(at);
            tray.body.setLinvel({x:speed*Math.sin(f.yaw),y:0,z:speed*Math.cos(f.yaw)},true);
          }else tray.mesh.position.fromArray(position(stop));
        }
      }
      if(time>grab+push+.55){pose=null;time=-1}
    });
    diningPlate(f,kind,bay,x,y,z,tray);
    return quickReturn(tray,{
      when:()=>time<0&&tray.enabled===false,
      resetTake:()=>{
        time=-1;pose=null;released=false;tray.enabled=false;tray.meal?.refill?.();tray.resetFluid?.();tray.reset?.();
        tray.mesh.visible=false;tray.mesh.position.fromArray(waiting);tray.mesh.quaternion.copy(initialFacing);
        if(tray.shadow)tray.shadow.visible=false;
      },
      action:()=>{
        if(tray.enabled)return '请在台面拿取餐盘';
        if(time>=0)return '师傅正在递餐';
        time=0;return '师傅正在递餐，托盘滑到面前就能端走。';
      }
    });
  }

  // The covered serving counter, cleaned stainless steel preparation tables,
  // white wall tiles and recessed strip lights follow the dining booklet photos.
  function kitchenShell(f,left,right,z,y,back){
    const {b}=f,width=right-left,center=(right+left)*.5,depth=z-back;
    b(center,y+3.063,z-depth*.5,width,.119,depth-.133,'ceiling','#f0f3ee');
    for(let x=left+.598;x<right-.05;x+=.6)b(x,y+3,z-depth*.5,.012,.011,depth-.114,'metal','#d4d5ce');
    for(let v=z-.597;v>back+.029;v-=.6)b(center,y+2.999,v,width,.011,.014,'metal','#d1d3cc');
    b(center,y+1.579,back+.086,width-.12,2.913,.049,'clad','#f3f5f3');
    for(let x=left+.605;x<right-.096;x+=.602)b(x,y+1.59,back+.113,.0064,2.83,.002,'inside','#c4c9c7');
    for(let h=.332;h<=2.912;h+=.304)b(center,y+h,back+.113,width-.133,.006,.004,'inside','#bcc1bb');
    b(center,y+.486,back+.595,width-.168,.831,.818,'metal','#9fa4a1');
    b(center,y+.887,back+.599,width-.168,.073,.88,'aluminium','#d9ded8');
    b(center,y+.939,back+.179,width-.168,.211,.079,'metal','#d3d7d4');
    b(center,y+.953,back+.223,width-.169,.023,.014,'metal','#aaaeaa');
    b(center,y+.148,back+.994,width-.277,.126,.024,'metal','#787e7c');
    b(center,y+2.684,back+.632,width-.17,.48,1.008,'metal','#d4d9d6');
    b(center,y+2.433,back+.634,width-.17,.03,1.055,'aluminium','#acb4b1');
    b(center,y+2.676,back+1.149,width-.194,.019,.014,'metal','#adb4b2');
    b(center,y+1.98,z-.258,width-.053,.114,.423,'metal','#d7d6cc');
    b(center,y+1.911,z-.297,width-.237,.014,.108,'light','#fff1d7');
    b(center,y+.422,z+.499,width-.046,.569,.042,'oak','#865338');
    b(center,y+.727,z+.52,width-.061,.047,.051,'metal','#c3b99c');
    b(center,y+.758,z+.512,width-.076,.019,.024,'cove','#ffdd94');
    for(let x=left+.108;x<right-.065;x+=.122)b(x,y+.446,z+.525,.011,.515,.007,'inside','#593419');
  }
  function kitchenBay(f,u,W,y,z,back,kind,j){
    const {b,t,s,p,pt}=f,c=u+.5*W,n=kind*8+j;
    for(let k=0;k<2;k++){
      const x=u+W*(.297+k*.46);
      b(x,y+2.978,z-1.821,1.287,.051,.687,'metal','#c3c8c2');
      b(x,y+2.948,z-1.821,1.206,.016,.601,'light','#f5f6ed');
      b(x,y+2.933,z-1.821,1.197,.004,.013,'metal','#dddeda');
      if(k===1)b(x,y+2.239,z-.148,1.044,.411,.019,'inside','#ebe5d7');
    }
    b(c,y+1.519,back+.157,2.12,.811,.092,'metal','#afb8b3');
    b(c,y+1.534,back+.226,2.067,.732,.048,'louverRail','#b5bfbe');
    b(c,y+2.382,back+.959,1.507,.026,.111,'light','#fffcf5');
    for(const dir of [-1,1]){
      const x=c+dir*.526;
      b(x,y+.556,back+1.019,.994,.582,.016,'metal','#acb3ae');
      b(x,y+.744,back+1.043,.338,.041,.039,'metal','#606869');
      b(x,y+.73,back+1.057,.342,.022,.052,'aluminium','#c3cac2');
      b(x,y+.964,back+.61,.824,.095,.711,'metal','#616b6c');
      b(x,y+1.054,back+.607,.719,.094,.651,'metal','#414846');
      b(x,y+1.088,back+.603,.687,.046,.63,'metal','#5e625f');
      for(let k=0;k<3;k++){
        s('cyl12',x-.189+k*.183,y+.948,back+.978,.031,.038,.031,'inside','#222527',0,PI*.5);
        b(x-.189+k*.183,y+.965,back+1.002,.009,.022,.005,'paper','#e3e2d9');
      }
      if((n+(dir>0?1:0))%3!==0){
        let h=dir>0?.352:.193,r=dir>0?.246:.26;
        s('cyl24',x,y+1.112+h*.5,back+.609,r,h,r,'aluminium','#c8d0cc');
        s('cyl24',x,y+1.112+h,back+.609,r+.011,.028,r+.011,'metal','#9fa7a6');
        s('plate',x,y+1.13+h,back+.609,r,.048,r,'aluminium','#d5dbd8',0,PI);
        s('cyl12',x,y+1.168+h,back+.609,.039,.053,.039,'inside','#363e3d');
        for(let a of [-1,1])b(x+a*(r+.048),y+1.079+h,back+.609,.109,.04,.092,'inside','#232728');
      }
    }
    const doorX=u+W-.934;
    if(n%4===0){
      const fridgeColor=n%3?'#d9dfdc':'#c4ceca';
      b(doorX,y+1.121,back+.626,1.216,2.146,.983,'metal','#a0a9a6');
      for(const ix of [-1,1]){
        const x=doorX+ix*.293;
        b(x,y+1.032,back+1.152,.569,1.761,.077,'aluminium',fridgeColor);
        b(x,y+1.001,back+1.19,.512,1.605,.012,'metal','#aeb8b4');
        b(x,y+1.001,back+1.198,.494,1.584,.009,'metal',fridgeColor);
        b(x-ix*.193,y+1.125,back+1.248,.024,.459,.029,'metal','#54605d');
        for(let side of [-1,1])b(x-ix*.193,y+1.125+side*.216,back+1.218,.028,.029,.06,'metal','#747c79');
      }
      b(doorX,y+2.044,back+1.125,1.111,.194,.017,'louverRail','#b6c2bc');
      b(doorX+.41,y+2.046,back+1.138,.252,.16,.021,'inside','#3c4240');
      b(doorX+.373,y+2.071,back+1.15,.092,.037,.008,'screen','#cf3e1c');
      for(let x of [.467,.504])b(doorX+x,y+2.071,back+1.151,.023,.029,.008,'flame',x<.48?'#4bad4e':'#df4b2b');
      t('冷 藏',doorX-.202,y+1.576,back+1.211,.233,.102,'#ffffff',0,{ink:'#416559',bg:'#edf4e5',px:33});
    }else if(n%4===1){
      for(let k=0;k<3;k++){
        const h=y+1.076+k*.293;
        b(doorX,h,back+.696,1.085,.044,.556,'metal','#afb9b5');
        for(const d of [-1,1])b(doorX+.51*d,h,back+.833,.037,.302,.036,'metal','#afb5b0');
        for(let m=-2;m<=2;m++)s('cyl12',doorX+.197*m,h+.119,back+.785,.081,.196,.081,'metal','#d0d3ce');
      }
      b(doorX,y+2.097,back+.236,1.078,.444,.092,'paper','#f1f0ed');
      t('保 持 清 洁',doorX,y+2.133,back+.288,.831,.186,'#236a72',0,{sub:'KEEP CLEAN',px:39});
    }else if(n%4===2){
      for(let k=0;k<2;k++){
        const h=y+1.188+.487*k;
        b(doorX,h,back+.654,1.111,.492,.866,'aluminium','#aeb6b3');
        b(doorX,h,back+1.091,1.017,.417,.019,'inside','#252c2b');
        b(doorX-.075,h,back+1.105,.758,.321,.012,'vision','#7c8d8a');
        b(doorX+.437,h+.091,back+1.109,.127,.104,.015,'screen','#283936');
        t(k?'185':'160',doorX+.437,h+.093,back+1.12,.091,.052,'#e5fa8f',0,{px:22});
        for(let a of [-1,1])s('cyl16',doorX+.437,h-.073+a*.047,back+1.129,.034,.055,.034,'metal','#c4c9be',0,PI/2);
        b(doorX-.082,h+.174,back+1.147,.627,.034,.04,'metal','#858e8d');
        for(let d of [-1,1])b(doorX-.082+.287*d,h+.174,back+1.122,.026,.034,.064,'metal','#afb3ae');
      }
    }else{
      const x=doorX-.181;
      b(x,y+1.477,back+.577,.73,1.042,.61,'metal','#a6afae');
      b(x,y+1.471,back+.89,.641,.891,.021,'inside','#30383a');
      for(let k=0;k<6;k++){
        b(x,y+1.099+.132*k,back+.924,.617,.036,.064,'metal','#c7cece');
        b(x,y+1.142+.132*k,back+.943,.581,.023,.023,'aluminium','#bcc3c3');
      }
      t('保温柜',x,y+1.925,back+.901,.342,.094,'#f8fcf5',0,{bg:'#427563',px:36});
      s('cyl24',x+.589,y+1.146,back+.604,.189,.434,.189,'inside','#ece8da');
      s('cyl24',x+.589,y+1.378,back+.604,.197,.044,.197,'metal','#828b8a');
      b(x+.589,y+1.412,back+.603,.182,.042,.067,'inside','#35383a');
      b(x+.589,y+1.064,back+.789,.109,.082,.023,'inside','#434445');
      b(x+.589,y+1.084,back+.802,.031,.017,.014,'flame','#eb4417');
    }
    inZone('details'+f.i,()=>{
      const rack=u+.674;
      for(let k=0;k<4;k++){
        const x=rack+(k-1.5)*.188,v=back+.794;
        s('bottle',x,y+1.097,v,.067,.357,.064,'inside',['#7f351a','#da9940','#f4e3dd','#46311d'][(k+n)%4]);
        s('cyl12',x,y+1.109,v,.069,.116,.069,'paper','#efe8bc');
        s('cyl12',x,y+1.267,v,.034,.063,.034,'inside',k%2?'#c22b1a':'#265942');
        b(x,y+1.121,v+.071,.097,.044,.003,'paper',k%2?'#ad4b20':'#386d63');
      }
      for(let k=0;k<3;k++){
        const v=back+.433+k*.022;
        b(rack,y+1.172,v,.683,.503,.024,'inside',['#a46831','#50705c','#eee4c2'][k],false,0,.183+k*.071);
      }
      b(u+.19,y+2.586,back+1.153,.014,.293,.009,'metal','#899490');
      // A small line diagram and a date card clipped beside each hatch.
      const clip=u+.112;
      b(clip,y+1.626,z+.1,.177,.244,.013,'paper','#eeeee1');
      b(clip,y+1.752,z+.103,.185,.027,.021,'inside','#a7402c');
      t('已消毒',clip,y+1.648,z+.108,.153,.061,'#9e452e',0,{px:26});
      for(let k=0;k<4;k++)b(clip,y+1.586-k*.018,z+.11,.127-.01*(k%2),.003,.002,'paper','#939790');
    });
  }

  const riceGroups=[
    [['大众菜','热炒任选'],['手工水饺','鲜肉 · 素馅'],['风味面食','汤面 · 拌面'],['广式蒸点','烧麦 · 包点']],
    [['家常菜','热菜盖饭'],['广式煲仔饭','腊味 · 时蔬'],['特色小炒','盖浇饭'],['手工肠粉','鲜虾 · 鸡蛋']],
    [['素食','时令蔬菜'],['手工肠粉','早餐供应'],['大众菜','家常热菜'],['潮汕卤水','卤肉饭'],['海南鸡饭','鸡肉套餐'],['风味汤粉','鲜汤米粉'],['蒸点','粗粮 · 包点'],['夜宵','粥 · 粉 · 面']],
    [['西式套餐','饭 · 意面'],['风味面食','面食 · 米粉'],['石锅拌饭','牛肉 · 时蔬'],['大众菜','家常小炒'],['铁板烧','扒类套餐'],['云吞面','广式汤面'],['烧烤','夜宵'],['汤品','例汤 · 炖盅']]
  ];
  const vapors=[];
  function orderDevice(f,x,y,v,j,label,station){
    const {i,p,pt,b,t}=f;
    b(x,y+.106,v,.145,.219,.119,'metal','#26313a');
    b(x,y+.285,v,.299,.219,.118,'inside','#232d34',false,0,-.113);
    b(x,y+.055,v,.253,.059,.233,'metal','#42505a');
    b(x,y+.286,v+.068,.247,.162,.032,'screen','#203644');
    t('取餐',x,y+.313,v+.086,.142,.065,'#fff8d6',0,{px:24});
    t(String(j+1).padStart(2,'0'),x,y+.232,v+.087,.113,.062,'#ffc46c',0,{px:24,weight:800});
    if(!station)return;
    const spot=world(pt(x,y+.304,v+.15));
    interact.push({pos:spot,reach:2.63,label:'在'+label+'窗口取餐',...station});
  }
  function servingLine(f,xA,xB,z,y,h,kind){
    const {i,p,r,b,w,t,pt}=f,L=xB-xA,c=(xA+xB)/2;
    const windows=riceGroups[kind],count=windows.length,W=L/count;
    const inside=kind<2?3.842:3.481,front='#b97746',back=z-inside;
    const counterY=y+.898,serveZ=z+.266;
    servingFrame(f,kind,xA,xB,z,y,W);
    w(xA,back,xB,back,y,h,.13,'tiles','#e6e9e3');
    for(const x of [xA,xB])w(x,back,x,z,y,h,.145,'tiles','#ddd8cb');
    // Stainless plate return, hot wells and the angled splash guard.
    b(c,y+.385,z-.038,L,.77,1.056,'clad','#ad9b83',true);
    b(c,y+.115,z+.522,L,.226,.057,'metal','#8e9393');
    b(c,counterY-.071,z+.046,L+.034,.137,1.387,'traySteel','#aab1ae',true);
    b(c,counterY+.012,serveZ+.312,L+.041,.028,.324,'traySteel','#a9acb0');
    b(c,y+2.453,z,L+.163,.918,.477,'parquet','#ba8352');
    b(c,y+1.964,z,L+.161,.098,.52,'metal','#535755');
    b(c,y+2.964,z,L+.184,.121,.564,'aluminium','#aaaeaa');
    b(c,(h+y+2.956)/2,z-.208,L+.123,h-y-2.957,.36,'clad',cafeTile);
    b(c,y+1.909,z+.17,L-.027,.043,.092,'light','#fff1d7');
    kitchenShell(f,xA,xB,z,y,back);
    for(let j=0;j<count;j++){
      const u=xA+j*W,x=u+W/2;
      const order=foodOrders[kind][j],track=u+W-1.246;
      const cook=order>=0&&staffAt(f,track,z-1.029,y,'cook',cookLooks[kind][j],.929);
      const station=cook&&slideTray(f,track,z,y,cook,order,kind,j);
      const gap=1.036,end=track-gap/2,start=u+.049;
      for(const [l,r]of [[start,end],[track+gap/2,u+W-.047]]){
        b((l+r)/2,y+1.591,z,r-l,.642,.023,'glass','#b1cecc',false,0,-.128);
        b((l+r)/2,y+1.279,z+.046,r-l,.022,.028,'metal',brushed);
      }
      const col=kind===3?'#755646':kind===2?'#935e49':'#7a5034';
      b(u,y+1.637,z,.089,2.609,.339,'metal','#98a4a4');
      b(u,y+.529,z+.522,.061,.531,.048,'metal','#965c41');
      b(x,y+2.467,z+.247,W-.262,.76,.071,'inside',col);
      t(String(j+1).padStart(2,'0'),u+.623,y+2.474,z+.287,.563,.497,'#ffe6c3',0,{px:55,weight:550});
      t(windows[j][0],x+.297,y+2.473,z+.289,Math.min(W-1.447,2.616),.617,'#fff6e6',0,{sub:windows[j][1],px:74,weight:620});
      kitchenBay(f,u,W,y,z,back,kind,j);
      const index=j+[0,4,8,16][kind],recipe=panRecipes[index];
      for(let k=0;k<4;k++){
        const a=x+(k-1.5)*.65-.485;
        if(k===0&&(index%3===0||index===5||index===12)){
          b(a,y+.931,z-.026,.619,.025,.461,'inside','#553629');
          inZone('details'+f.i,()=>{
            for(let h=-1;h<=1;h++)for(let d of [-1,1])foilCarton(f,a+h*.19,y+.945,z-.02+d*.101,1+((index+h+d)%2===0?1:0),.073*h);
          });
        }else preparedPan(f,a,counterY,z-.062,recipe[k],index+k);
      }
      orderDevice(f,u+W-.637,counterY+.026,serveZ+.207,j,windows[j][0],station);
      for(let p0=0;p0<5;p0++){
        const x0=u+.323;
        f.s('plate',x0,counterY+.026+p0*.014,z+.421,.126,.047,.124,'inside','#eee5d6');
      }
      const a=u+.401;
      b(a,y+.087,z+.575,.363,.173,.104,'metal','#838682');
    }
    b(xB,y+1.632,z,.089,2.614,.352,'metal','#8d9798');
    b(c,y+.023,z+1.789,L,.019,.049,'metal','#bb8444');
  }
  function washCounter(f,x,z,y,turn=0,w=2.597){
    const base=frame(f.p(x,z),f.yaw+turn),{b,t,p,pt}=base;
    b(0,y+.463,0,w,.921,.811,'clad','#c8c9b9',true);
    b(0,y+.927,0,w+.068,.074,.847,'metal',brushed);
    b(0,y+1.419,-.326,w,.965,.103,'tiles','#d3d7d5');
    for(const q of [-.23*w,.23*w]){
      b(q,y+.966,.034,.661,.037,.511,'metal','#6e8287');
      b(q,y+.988,.034,.587,.011,.434,'inside','#a6b8bd');
      const home=pt(q,y+1.234,-.196);
      bar(pt(q,y+.976,-.196),home,.018,'metal',brushed,9);
      beam(home,pt(q,y+1.232,.024),.038,.043,'metal',brushed);
      b(q,y+1.212,.024,.04,.059,.04,'metal',brushed);
      b(q+.083,y+1.139,-.196,.179,.028,.03,'metal','#9ca6ae');
      b(q+.149,y+1.156,-.195,.023,.033,.035,'flag','#688f95');
      const water=new T.Mesh(protoGeo('cyl8'),mat.glass);
      water.position.set(...pt(q,y+1.086,.025));water.scale.set(.008,.189,.008);
      water.visible=false;getZone('furniture'+f.i).add(water);
      let seconds=0;
      interact.push({pos:world(pt(q,y+1.133,.026)),reach:1.8,label:()=>seconds?'关水':'打开水龙头',
        action:()=>{seconds=seconds?0:8.3;return seconds?'水龙头已打开':'水龙头已关上';}});
      animations.push(dt=>{
        seconds=Math.max(0,seconds-dt);
        water.visible=seconds>0;
        if(seconds)water.scale.x=.011+Math.sin(seconds*34)*.002;
      });
    }
    t('节约用水',0,y+1.637,-.261,1.119,.297,'#f7fffa',0,{bg:'#507977',sub:'SAVE WATER',px:48});
  }
  function trayReturn(f,x,y,z,turn=0){
    const {b,t,pt,c}=frame(f.p(x,z),f.yaw+turn);
    for(const offset of [-.717,0])collect(world(pt(offset,y+.962,.037)),f.yaw+turn);
    c(0,y+.919,0,2.418,.086,.829);
    c(0,y+1.309,-.343,2.362,.76,.108);
    c(.694,y+1.049,.084,.457,.159,.328);
    b(0,y+.44,0,2.374,.879,.794,'metal','#899493',true);
    b(0,y+.91,0,2.418,.081,.829,'metal','#afbcb9');
    b(0,y+1.309,-.343,2.362,.76,.108,'metal','#68746f');
    t('餐具回收',0,y+1.478,-.278,1.041,.31,'#f1efe9',0,{sub:'TRAY RETURN',px:47});
    for(const x of [-.717,0,.717]){
      b(x,y+.949,.037,.52,.026,.353,'inside','#373e3e');
      b(x,y+.428,.403,.668,.601,.022,'metal','#a0aba8');
      b(x,y+.636,.421,.36,.024,.049,'metal','#444e51');
    }
    for(let j=0;j<6;j++)b(.694,y+.984+.026*j,.084,.457,.029,.328,'inside','#684132');
  }
  function foodCourt(f){
    if(f.i===9){
      const y=floorY(9);
      for(const [x0,x1,kind]of [[-23.02,-2.109,0],[2.772,22.974,1]]){
        servingLine(f,x0,x1,-3.819,y,deck9-.439,kind);
      }
      trayReturn(f,-22.925,y,-1.803,PI/2);
      trayReturn(f,22.512,y,-1.594,-PI/2);
    }else {
      for(const k of [0,1]){
        const y=floorY(18,k+1),high=(k===0?deck18-.426:Y(52.211));
        servingLine(f,-23.546,15.556,-2.548,y,high,k+2);
        trayReturn(f,29.881,y,-1.934,-PI/2);
        washCounter(f,29.899,-4.615,y,-PI/2,2.232);
        washCounter(f,-15.737,1.922,y,PI,2.234);
        for(let j=0;j<3;j++){
          const u=17.442+j*.831;
          f.b(u,y+.941,-6.402,.756,1.842,.563,'inside','#8c4942',true);
          f.b(u,y+1.121,-6.105,.683,1.075,.05,'vision','#789c9b');
          f.b(u,y+1.791,-6.115,.617,.181,.061,'screen','#ffecce');
          f.b(u,y+.321,-6.105,.488,.228,.044,'metal','#343939');
          for(let n=0;n<4;n++)f.b(u,y+.722+.241*n,-6.073,.615,.046,.044,'metal','#d5d9cc');
          f.t(['饮品','果汁','牛奶'][j],u,y+1.784,-6.069,.431,.142,'#705143',0,{px:26});
        }
      }
    }
  }

  // One camera-facing batch for the hot wells. A rising column widens and
  // breaks up with height, with independent phase and drift at each pan.
  function steam(){
    if(!vapors.length)return;
    const origins=[],hashes=[],squares=[],indices=[];
    const old=seed;
    for(const origin of vapors)for(let k=0;k<3;k++){
      const v=origins.length/3;
      const seed=rand(0,49);
      for(const corner of [[-1,0],[1,0],[1,1],[-1,1]]){
        origins.push(...origin);hashes.push(seed);squares.push(...corner);
      }
      indices.push(v,v+1,v+2,v+2,v+3,v);
    }
    seed=old;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(origins,3));
    g.setAttribute('offset',new T.Float32BufferAttribute(squares,2));
    g.setAttribute('phase',new T.Float32BufferAttribute(hashes,1));g.setIndex(indices);
    const m=new T.ShaderMaterial({
      uniforms:{time:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
      vertexShader:`
        attribute vec2 offset;
        attribute float phase;
        varying vec2 st;
        varying float q;
        varying float fade;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          q=phase;
          fade=1.-smoothstep(7.,21.,length(p.xyz));
          p.x+=.106*cos(phase*87.1)+offset.x*.131;
          p.y+=offset.y*(.33+.046*sin(phase));
          st=offset;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        uniform float time;
        varying float fade;
        varying vec2 st;
        varying float q;
        void main(){
          float v=st.y;
          float t=time*(.7+.18*cos(q))+q;
          float swirl=sin(t*4.3-v*7.1)+sin(v*17.-t*6.4+q)*.32;
          float x=(st.x-.225*swirl*v)/(.27+v*.41);
          float k=.54+.31*sin(12.*v-8.*t+q)+.163*sin(22.*v-12.*t);
          float a=exp(-x*x*2.14)*smoothstep(.024,.147,v)*(1.-smoothstep(.18,.96,v));
          gl_FragColor=vec4(.92,1.,1.,max(k,0.)*a*.145*fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    m.forceSinglePass=true;materials.add(m);
    const cloud=new T.Mesh(g,m);
    getZone('fumes').add(cloud);
    animations.push((dt,t,camera)=>{cloud.visible=camera.position.y<58&&camera.position.x< -93&&camera.position.x> -258&&camera.position.z< -467&&camera.position.z> -565;m.uniforms.time.value=t;});
  }

  // The chairs use a small filleted-ring mesh instead of a cube. All identical
  // frames and cushions share geometry and draw calls.
  function seatGeo(back=false) {
    const positions=[],indices=[],uv=[],colors=[];
    const ring=[[-.38,-.50],[.38,-.5],[.5,-.38],[.5,.38],[.38,.5],[-.38,.5],[-.5,.38],[-.5,-.38]];
    for (const [y,k,f] of [[-.5,.87,.67],[-.22,1,.86],[.26,1,.96],[.5,.90,1]]){
      for (const [x,z] of ring) {
        const dx=x*k*(back?.98+.04*z:1),dz=z*k;
        positions.push(dx,y+(back?.11*(1-x*x*4):.01*(x*x+z*z)),dz);
        uv.push(x+.5,z+.5);colors.push(f,f,f);
      }
    }
    for(let r=0;r<3;r++)for(let i=0;i<8;i++) {
      const a=8*r+i,b=8*r+(i+1)%8;
      indices.push(a,a+8,b+8,a,b+8,b);
    }
    for(let i=1;i<7;i++)indices.push(0,i,i+1,24,25+i,24+i);
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3)); g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();return g;
  }
  function seatMarker(x,y,z,yaw,label,floor,manual) {
    const p=world([x,y,z]); seating.push({x:p[0],y:p[1],z:p[2],a:-yaw-yaw0,label,scope:getZone(zone)});
    return postures.mark(seating.at(-1),x,z,yaw,floor,manual);
  }
  function chair(x,y,z,yaw=0,options={}) {
    const {cushion='#81868a',frame='#cca779',type='desk',label='坐在阅览椅上',mark=true,solid=true}=options;
    const lounge=type==='lounge',stool=type==='stool',slim=type==='lecture',side=type==='pc';
    const p=(dx,dz)=>local(x,z,yaw,dx,dz);
    const width=lounge?.738:stool?.56:slim?.412:.451,deep=lounge?.642:stool?.57:.449;
    const height=stool?.412:lounge?.439:.456;
    if(stool) {
      stamp('ball','inside',cushion,x,y+.267,z,.291,.207,.291,yaw);
      for(let a of [0,2.09,4.18])box(x+Math.cos(a)*.172,y+.063,z+Math.sin(a)*.172,.023,.126,.032,'metal','#72736e',a);
    } else {
      stamp('seat','inside',cushion,x,y+height-.057,z,width,.105,deep,yaw,.011);
      const b=p(0,deep*.459);
      stamp('back','inside',cushion,b[0],y+height+(lounge?.158:.164),b[1],width*.962,lounge?.156:.08,lounge?.464:slim?.31:.409,yaw,-PI/2+(lounge?.26:.111));
      if(lounge) {
        for(const dir of [-1,1]){
          const t=p(dir*width*.47,.008);
          stamp('seat','inside',cushion,t[0],y+.472,t[1],.118,.269,.624,yaw,.145,dir*-.49);
        }
        cylinder(x,y+.195,z,.031,.3,'metal','#787472',false,8);
        for(let a=0;a<4;a++) {
          const b=p(.299*Math.cos(a*PI*.5+.78),.299*Math.sin(a*PI*.5+.78));
          beam([x,y+.067,z],[b[0],y+.014,b[1]],.023,.037,'metal','#8a8780');
        }
      } else if(slim) {
        for(const dir of [-1,1]) {
          const t=p(.166*dir,0);box(t[0],y+.214,t[1],.044,.43,.058,'metal','#5b5752',yaw);
        }
      } else {
        const key=side?'metal':'inside';
        box(x,y+.386,z,width*.91,.051,deep*.91,key,frame,yaw);
        for(const dx of [-.195,.195]) {
          const a=p(dx,-.186),b=p(dx,.182);
          box(a[0],y+.19,a[1],.033,.389,.036,key,frame,yaw);
          box(b[0],y+.312,b[1],.031,.635,.041,key,frame,yaw,-.045);
          if(side){
            const p0=p(dx,-.027);
            box(p0[0],y+.609,p0[1],.032,.025,.387,key,frame,yaw);
          }
        }
      }
    }
    shadow(x,y,z,width*1.79,deep*1.95,yaw);
    if(mark)seatMarker(x,y+height,z,yaw,label,y);
    if(solid)collider(x,y+.344,z,width*.985,.686,deep*1.08,yaw);
  }
  function table(x,y,z,yaw,w,d=1.31,{color:coat='#f2f2ef',wood=false,ports=true,screen=false,solid=true,leg='#e9e9e3'}={}) {
    postures.rectangle(x,z,yaw,w,d,y+.636,y+.7565);
    const p=(u,v)=>local(x,z,yaw,u,v);
    box(x,y+.725,z,w,.063,d,wood?'oak':'inside',coat,yaw);
    box(x,y+.66,z,w-.069,.048,d-.08,'metal',leg,yaw);
    for(const dir of [-1,1])for(const side of [-1,1]){
      const q=p(dir*(w/2-.072),side*(d/2-.066));
      box(q[0],y+.329,q[1],.066,.662,.066,'metal',leg,yaw);
      box(q[0],y+.011,q[1],.068,.02,.069,'metal','#5a5b58',yaw);
    }
    if(ports) {
      const n=Math.max(1,Math.floor(w/1.5));
      for(let k=0;k<n;k++){
        const q=p(((k+.5)/n-.5)*w,d*.116);
        box(q[0],y+.758,q[1],.225,.007,.108,'metal','#666968',yaw);
        const r=p(((k+.5)/n-.5)*w-.025,d*.116);
        box(r[0],y+.763,r[1],.157,.006,.10,'metal','#c2c2be',yaw);
      }
    }
    if(screen){
      box(x,y+.927,z,w-.045,.34,.03,'inside','#dee0de',yaw);
      for(const a of [-1,1]){
        const q=p(a*(w*.5-.058),0);box(q[0],y+.942,q[1],.032,.39,.058,'metal','#a2a9ab',yaw);
      }
    }
    if(solid)collider(x,y+.378,z,w,.756,d,yaw);
    shadow(x,y,z,w*1.31,d*1.61,yaw,.85);
  }

  function arcLeaf(center,baseYaw,strength,width,length,lean,col) {
    const [x,y,z]=center,q=(u,v,t)=>to3(local(x,z,baseYaw,u*width,v*length),y+t);
    const a=q(-.5,.02,.01),b=q(.5,.02,0),c=q(.442,1,lean),d=q(-.442,1,lean+strength);
    quad('leaf',col,a,b,c,d,IDENTITY_UV,[.62,.62,.97,1]);
  }
  function planter(x,y,z,r=.326,n=21) {
    cylinder(x,y+.205,z,r,.405,'inside','#d2d1c7',true,14);
    cylinder(x,y+.423,z,r*1.06,.049,'metal','#cecfc4',false,14);
    cylinder(x,y+.452,z,r*.969,.027,'stone','#544438',false,14);
    shadow(x,y,z,r*4.6,r*4.6);
    for(let i=0;i<n;i++){
      const a=i*2.399,scale=rand(.57,1.25);
      arcLeaf([x,y+.471,z],a,.06,r*.79,r*scale*1.78,rand(.20,.84),pick(['#598535','#527a31','#759934','#426e20']));
    }
  }

  // Raised forecourt at the west end of the college street. The steps rise on
  // two sides and run into a long dark seat wall beneath the louvered gallery.
  function lightAt(f,x,y,z,c=0xffdda1,intensity=15,radius=5.8,baked=true){
    const [u,h,v]=world(f.pt(x,y,z)),item={x:u,y:h,z:v,c,intensity,radius,baked};
    lights.push(item);return item;
  }
  function seatWall(f,x0,z0,x1,z1,y,{key='clad',col='#bdb7ae',timber='#885137',height=.437,w=.511,mark=true,turn=0,grow=0}={}){
    const a=f.p(x0,z0),b=f.p(x1,z1),D=len(a,b),u=unit(a,b),v=left(u),yaw=rot(a,b);
    const h=y+height;
    wall(a,b,y,h-.04,w-.063,key,col,true);
    strip(a,b,h-.085,h-.049,w-.032,'metal','#5b5f5f');
    const runs=Math.ceil(D/1.892),seats=Math.max(1,Math.floor(D/.756));
    for(let j=0;j<runs;j++)for(let k=0;k<4;k++){
      const c=offset(mix2(a,b,(j+.5)/runs),v,w*((k+.5)/4-.5));
      box(c[0],h-.021,c[1],D/runs-.008,.042,w*.25-.007,'parquet',tint(timber,rand(.85,1.09)),yaw);
    }
    if(mark)for(let k=0;k<seats;k++){
      const p=mix2(a,b,(k+.5)/seats);seatMarker(p[0],h,p[1],yaw+turn,'坐在长椅上',y,false);
    }
    if(grow)for(let j=0;j<Math.max(1,D/.784);j++){
      const q=offset(mix2(a,b,(j+.37)/Math.ceil(D/.784)),v,grow);
      tree(q,rand(.627,.95),5,rand(.91,1.26),y+.058,false);
    }
  }
  function planterBox(f,x,z,y,w,d,options={}){
    const {h=.432,fill=1,green=4,tall=0,stone='#a2988f',trunk=2,spacing=.785}=options;
    const {p,b,r}=f;
    b(x,y+h*.5-.034,z,w-.072,h-.043,d-.072,'stone',tint(stone,.857),true);
    const ring=r(x-w/2,z-d/2,x+w/2,z+d/2);
    slab(ring,y+h,.086,'clad',stone,'stone',tint(stone,.78),[],false);
    flat(r(x-w/2+.106,z-d/2+.106,x+w/2-.106,z+d/2-.106),y+h+.006,'stone','#5b4b38');
    const scale=Math.min(1,d,w),nx=Math.max(1,Math.round((w-.11)/spacing)),nz=Math.max(1,Math.round((d-.11)/spacing));
    if(fill)for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      const q=p(x+w*((i+rand(.335,.665))/nx-.5),z+d*((j+rand(.335,.665))/nz-.5));
      tree(q,scale*rand(.55,.98)*fill,5,scale*rand(.71,1.195)*fill,y+h,false);
      for(let k=0;k<green;k++)arcLeaf([q[0],y+h+.03,q[1]],k*2.39+rand(-.32,.32),.116,.187,.358,rand(.19,.577)*fill,pick(['#5a843d','#537635','#749344','#477441']));
    }
    if(tall){
      const n=Math.max(1,Math.round(Math.max(w,d)/4.807));
      for(let i=0;i<n;i++){
        const t=(i+.5)/n-.5;
        const q=p(x+(w>d?w*t:0),z+(w>d?0:d*t));
        tree(q,rand(.922,1.092)*tall,trunk,rand(.78,.999),y+h);
      }
    }
  }
  function collegeDiscs(f,y,view){
    // Freestanding circular signs on the forecourt. The symbols here are
    // typeset abbreviations. No photographed graphics are distributed.
    const colors=['#a12c41','#0a9594','#1c6370','#834988','#e8af1a','#cb603d','#275894'];
    const names=['致仁','树仁','致诚','树德','致新','树礼','创业'];
    const angle=view+f.yaw;
    for(let j=0;j<7;j++){
      const [X,Z,rise]=[[-25.18,33.45,.144],[-24.111,33.658,.49],[-23.08,33.699,.843],[-22.42,33.366,1.003],[-21.022,33.288,1.011],[-20.34,33.989,.837],[-19.189,34.43,.64]][j];
      const m=f.p(X,Z),dir=[Math.sin(angle),Math.cos(angle)];
      const g=y+rise,k=colors[j];
      const p=offset(m,dir,.054),r=offset(m,dir,.056);
      box(m[0],g+.092,m[1],.647,.18,.422,'metal',k,angle,true);
      stamp('cyl28','pearl',k,m[0],g+.499,m[1],.45,.103,.45,angle,PI*.5);
      collider(m[0],g+.495,m[1],.875,.947,.113,angle);
      textAt(names[j].slice(-1),...to3(p,g+.55),.417,.39,angle,'#fff9e5',{weight:660,px:76});
      textAt(names[j]+'书院',...to3(r,g+.318),.617,.164,angle,'#fff8e9',{weight:610,px:42});
    }
  }
  function colonnadeCourt(f){
    const {p,b,pt,r,t,w,c,snow}=f,y=Y(43.305),g=Y(42.25);
    const x0=-22.45,x1=33.329,z0=13.358,z1=33.105;
    const ring=r(x0,z0,x1,z1);
    slab(ring,y,y-g+.296,'paving','#cec8ba','stone','#b5aba2',[],true,'clad','#988f84');
    // West flank ramp and paved approach beside the arcade.
    stairRun(p((x0+x1)/2,35.972),p((x0+x1)/2,z1-.013),g+.028,y,x1-x0,6,1,.086,{rails:0,col:'#d5cfc2'});
    stairRun(p(x0-2.925,31.566),p(x0+.018,31.566),g+.024,y,3.063,6,1,.102,{rails:0,col:'#c9c6bb'});
    // The west and south flights share a mitred corner, down to the last riser.
    const corner=(i,j)=>p(x0-i*2.925,z1+j*2.867);
    const cornerH=u=>lerp(y,g+.026,u);
    for(let j=0;j<6;j++){
      const u=j/6,v=(j+1)/6,h=cornerH(u),low=cornerH(v);
      const q0=corner(u,0),q1=corner(v,0),q2=corner(v,v),q3=corner(0,v),q4=corner(0,u),q5=corner(u,u);
      const path=j?[q0,q1,q2,q3,q4,q5]:[q0,q1,q2,q3];
      flat(path,h,'floor','#c8c1b4');
      for(const [a,d] of [[q1,q2],[q2,q3]]){
        sheet(a,d,low,h,'clad','#b4a99a');
        strip(a,d,h-.014,h+.002,.032,'metal','#b7b0a2');
      }
      cquad(to3(q0,h),to3(q1,low),to3(q2,low),to3(q5,h),true);
      cquad(to3(q5,h),to3(q2,low),to3(q3,low),to3(q4,h),true);
    }
    // A curb-wide flagstone strip continues the campus path under the public stair.
    flat(r(-27.366,35.984,-11.084,38.333),g+.017,'paving','#c7c1b5');
    stairRun(p(-.286,10.077),p(-.286,13.374),g+.024,y,7.962,6,1,.116,{rails:0,col:'#bdb9b2'});
    // Long accessible return under the western section of bridge.
    walkBand(p(-23.727,13.465),p(-23.727,28.239),Y(42.141),y,2.312,{rails:3,depth:.187,col:'#c6c5bb'});
    slab(r(-24.927,28.218,-22.437,30.092),y,.248,'paving','#c6c4bb');
    guard(p(-24.854,28.222),p(-24.854,30.021),y,y,1.019);
    guard(p(-24.854,30.021),p(-22.427,30.021),y,y,1.019);
    for(const a of [-22.181,-18.016,-10.739,7.589,13.771,29.222,33.139]){
      b(a,y+.004,(z0+z1)*.5,.117,.008,z1-z0,'stone','#88857f');
      b(a,g+.018,37.118,.125,.013,2.249,'stone','#797a78');
    }
    for(const z of [14.01,18.667,22.362,28.911,32.865])b((x0+x1)/2,y+.005,z,x1-x0,.009,.115,'stone','#908e87');
    for(const x of [-20.825,-10.908,7.849,30.364])for(const j of [0,1])b(x-.091+j*.182,g+.017,36.581,.066,.016,1.143,'metal','#606266');
    // Timber screen backed by a long recessed planter and black granite coping.
    for(const [a,d]of [[-22.393,-4.361],[4.06,33.29]]){
      guard(p(a,13.474),p(d,13.474),y,y,1.081);
      planterBox(f,(a+d)*.5,14.136,y,d-a-.037,1.093,{h:.316,green:2,fill:.727,stone:'#99948b'});
    }
    for(const [X,Z,U,V]of [[-13.774,14.578,-13.774,18.612],[-13.774,22.537,-13.774,28.386],[32.245,14.796,32.245,18.619],[32.245,22.567,32.245,28.631],[-10.929,32.017,29.495,32.017]]){
      const a=p(X,Z),d=p(U,V);
      wall(a,d,y,y+.199,.975,'clad','#41464b',true);
      strip(a,d,y+.191,y+.245,1.017,'stone','#414746');
    }
    for(const a of [-8.544,15.619,24.525]){
      planterBox(f,a,22.922,y,3.293,7.165,{fill:.767,green:3,tall:a<0?6.634:5.287,stone:'#979285'});
      for(const s of [-1,1])seatWall(f,a+2.049*s,19.295,a+2.049*s,26.496,y,{turn:s>0?0:PI});
    }
    for(const [x,z,w,d]of [[-17.533,15.424,5.364,1.239],[-17.433,28.747,4.604,1.128],[1.384,27.168,7.83,2.232]])planterBox(f,x,z,y,w,d,{h:.314,fill:.819,tall:4.98,stone:'#a5a399'});
    seatWall(f,-2.737,25.729,5.365,25.729,y);
    seatWall(f,-2.737,28.639,5.365,28.639,y,{turn:PI});
    // Entrance photograph shows a steel-framed, translucent canopy on the west arm.
    const leftX=-21.996,rightX=-14.535,zA=15.893,zB=29.085,top=Y(47.561);
    for(const x of [leftX,rightX]){
      for(const z of [zA,zB,22.599]){
        b(x,(y+top)*.5,z,.176,top-y,.176,'metal','#606967',true);
        b(x,y+.117,z,.267,.235,.267,'metal','#445255');
      }
      b(x,top-.142,(zA+zB)*.5,.153,.263,zB-zA+.393,'metal','#545b60');
    }
    for(let j=0;j<11;j++)b((leftX+rightX)*.5,top-.082,lerp(zA,zB,j/10),rightX-leftX+.158,.153,.078,'metal','#737d82');
    for(let j=0;j<6;j++)b(lerp(leftX,rightX,j/5),top-.051,(zA+zB)*.5,.067,.106,zB-zA+.25,'metal','#868b8f');
    flat(r(leftX-.034,zA-.075,rightX+.034,zB+.075),top+.02,'bluepane','#92a6b2');
    // Campus wordmark, college flags and a directional pole at the southwest steps.
    b(-21.335,y+.123,32.153,2.285,.242,.762,'pearl','#b84429',true);
    t('SUSTech',-21.337,y+.427,32.536,2.042,.536,'#f1c377',0,{weight:750,px:119,depth:.126});
    t('南方科技大学',-21.337,y+.121,32.544,1.119,.185,'#fff3de',0,{px:49});
    collegeDiscs(f,g+.024,-.984);
    for(const x of [-8.979,5.486,20.494])lightAt(f,x,deck11-.597,30.928,0xffddb6,21,7.84,false);
    lightAt(f,10.664,deck11+.342,18.464,0xffd6b7,14.885,6.071,false);
    snow('二期书院 · 水平连廊',-6.119,deck11,11.027,13.941,deck11+.911,16.259);
  }

  // The amphitheatre has three straight seating banks meeting on a 45 degree
  // mitre. Offsetting the three edges separately holds each row at constant
  // depth, including the two outward-facing corner aisles.
  function openForum(f){
    const {p,b,pt,r,poly,w,s,t}=f;
    const cz=14.411,bottom=Y(43.305),X=47.528,span=4.558;
    const n=7,D=1.168,rise=.367,y=bottom+.487,final=bottom+n*rise;
    const q=(u,v)=>p(u,cz+v);
    const plan=poly([[33.301,4.277],[44.509,4.277],[46.739,1.702],[52.368,1.702],[57.449,7.428],[57.449,21.162],[52.368,26.986],[37.014,26.986],[33.301,22.119]]);
    slab(plan,bottom,1.683,'paving','#d6d1c7','stone','#9c968b',[],true,'clad','#999790');
    stairRun(p(41.189,30.369),p(41.189,26.944),Y(42.282),bottom,8.183,6,1,.194,{rails:0,col:'#d6cfc1'});
    stairRun(p(37.404,1.833),p(37.404,4.333),Y(42.869),bottom,4.033,3,1,.202,{rails:0,col:'#cbc5b8'});
    // A plain masonry shell and an elevated hardwood stage. The red marquee
    // in the handover photograph was temporary event staging.
    const p0=34.797,p1=41.269;
    slab(r(p0,cz-6.596,p1,cz+6.596),y,.598,'parquet','#b28161','stone','#918778',[],true,'clad','#a99d87');
    for(let k=0;k<4;k++)b(lerp(p0,p1,(k+.5)/4),y+.004,cz,.018,.008,13.165,'metal','#967156');
    for(const sign of [-1,1]){
      const mid=38.673,zA=cz+6.594*sign,zB=zA+1.543*sign;
      stairRun(p(mid,zB),p(mid,zA-sign*.017),bottom,y,4.748,3,1,.19,{rails:0,col:'#cdbfb3'});
      guard(p(p0+.018,zA),p(36.295,zA),y,y,1.128);
      const a=cz+sign*9.194;
      planterBox(f,35.821,a,bottom,2.494,1.129,{h:.384,fill:.819,green:4,tall:4.51});
      for(let j=0;j<3;j++){
        const x=35.685+j*.314,z=cz+sign*6.301;
        b(x,y+.665,z,.205,1.331,.209,'parquet',warmAsh);
      }
    }
    stairRun(p(42.848,cz),p(41.253,cz),bottom,y,12.991,3,1,.201,{rails:0,col:'#cfc5ba'});
    w(35.093,cz-6.537,35.093,cz+6.537,y,y+2.757,.293,'clad','#dfd8c6');
    b(35.26,y+1.54,cz,.088,2.417,12.707,'oak','#96654b');
    for(let i=0;i<76;i++)b(35.35,y+1.542,lerp(cz-6.288,cz+6.288,i/75),.097,2.413,.062,'parquet',tint('#c08055',rand(.887,1.084)));
    t('南 方 科 技 大 学',35.501,y+1.867,cz,5.335,.732,'#f8e4bc',PI*.5,{depth:.086,px:82});
    t('SOUTHERN UNIVERSITY OF SCIENCE AND TECHNOLOGY',35.514,y+1.216,cz,5.298,.217,'#fff6e9',PI*.5,{depth:.057,px:44});
    const podium=frame(p(39.02,cz+4.757),f.yaw+PI*.5);
    podium.b(0,y+.575,0,.594,1.15,.501,'oak','#7b5039',true);
    podium.b(0,y+.043,0,.721,.105,.576,'metal','#5b4e45');
    podium.b(0,y+1.137,0,.854,.094,.638,'oak','#935936',false,0,.069);
    podium.t('SUSTech',0,y+.778,.257,.492,.122,'#ffe2ad',0,{px:45});
    for(const d of [-1,1]){
      bar(podium.pt(d*.243,y+1.1,.123),podium.pt(d*.195,y+1.47,-.125),.011,'metal','#26272a');
      podium.s('ball',d*.195,y+1.47,-.125,.031,.03,.065,'inside','#292728');
    }
    const guns=[];
    for(const side of [-1,1]){
      const x=42.383,z=cz+side*7.81;
      const U=p(x,z);cylinder(U[0],bottom+2.769,U[1],.07,5.538,'metal','#525d67',true,9);
      b(x,bottom+.237,z,.21,.465,.211,'metal','#454f58');
      b(x,bottom+5.353,z,1.07,.071,.076,'metal','#474f53');
      const light=lightAt(f,39.583,bottom+3.933,cz+side*4.48,0xffcd90,36.47,10.06,false);
      guns.push(light);
      for(const j of [-1,1]){
        const a=PI*(side<0?-.199:-.799)+j*.207;
        const holder=frame(p(x+j*.362,z),f.yaw+a);
        holder.b(0,bottom+5.448,0,.399,.266,.252,'metal','#55626a',false,0,.546);
        holder.b(0,bottom+5.384,.119,.363,.215,.027,'light','#ffe0ac',false,0,.546);
      }
    }
    let lit=false;
    interact.push({pos:world(podium.pt(0,y+1.192,-.174)),reach:2.12,label:()=>lit?'关闭露天舞台照明':'打开露天舞台照明',action(){
      lit=!lit;
      for(const o of guns){o.live=lit;o.intensity=lit?82.54:36.47;o.c=lit?0xffecbf:0xffcd90;}
      return lit?'露天舞台已亮灯':'切换到步道照明';
    }});
    for(const sign of [-1,1]){
      const end=cz+sign*9.187;
      for(const x of [42.144,42.7])b(x,bottom+.455,end,.496,.908,.676,'metal','#434749',true);
      b(42.717,bottom+.945,end,.653,.084,.755,'metal','#23262a');
      for(let k=0;k<3;k++)b(42.741,bottom+1.144+k*.33,end,.539,.311,.592,'louverRail','#313739');
    }
    const root=.70710678118,slope=.41421356237;
    const face=(d,k,l=0)=>{
      const spanD=span+d*slope;
      if(!l)return q(X+d,k);
      const side=Math.sign(k),length=3.525+d*(root-slope);
      return q(X+d-length*root*l,side*(spanD+length*root*l));
    };
    const outer=(d,side)=>face(d,side,1);
    const corner=(d,side)=>face(d,side*(span+d*slope));
    const aisles=1.409,half=span-aisles;
    const member=(a,b,y,k)=>{
      const u=unit(a,b),v=left(u),size=len(a,b),n=Math.max(1,Math.round(size/1.775)),turn=rot(a,b);
      for(let j=0;j<n;j++)for(let s=0;s<5;s++){
        const c=offset(mix2(a,b,(j+.5)/n),v,-.039-.088*s);
        box(c[0],y+.02,c[1],size/n-.009,.052,.079,'parquet',tint('#92563b',rand(.868,1.167)),turn);
      }
      const cnt=Math.max(1,Math.floor(size/.658));
      for(let j=0;j<cnt;j++){
        const c=offset(mix2(a,b,(j+.5)/cnt),v,-.214);
        seatMarker(c[0],y+.045,c[1],turn+PI,'坐在露天剧场',y-rise,false);
      }
    };
    for(let j=0;j<n;j++){
      const d0=j*D,d1=d0+D,h=bottom+(j+1)*rise;
      const a=face(d0,-half),b=face(d0,half);
      slab([a,b,face(d1,half),face(d1,-half)],h,.387,'paving','#dcd7cd','stone','#938c83',[],true,'clad','#c6c1b8');
      member(a,b,h,j);
      for(const side of [-1,1]){
        const c=corner(d0,side),e=outer(d0,side),e1=outer(d1,side);
        const z=(half+aisles*.5)*side;
        walkBand(face(d0,z),face(d1,z),h-rise,h,aisles,{rails:0,treads:2,col:'#cec8c2',depth:.257});
        const ring=[face(d0,span*side),c,e,e1,corner(d1,side),face(d1,span*side)];
        if(!j)ring.shift();
        slab(ring,h,.385,'paving','#d5d0c8','stone','#868481',[],true,'clad','#c5bfb6');
        if(j>1)member(side<0?c:face(d0,span*side),side<0?face(d0,-span):c,h,j);
        member(side<0?e:c,side<0?c:e,h,j);
        sheet(e,e1,bottom-.669,h-.361,'clad','#9f9c92');
        cwall(e,e1,bottom-.457,h,.077);
      }
    }
    const back=n*D;
    const loop=[outer(back,-1),corner(back,-1),corner(back,1),outer(back,1)];
    for(const side of [-1,1]){
      const a=outer(back,side),d=outer(back+1.56,side),b=corner(back+1.56,side);
      slab([a,d,b,corner(back,side)],final,.393,'paving','#cfcccc','stone','#9b9184');
      guard(a,d,final,final);guard(d,b,final,final);
      wall(d,b,bottom-1.48,final-.393,.143,'clad','#aaa7a2');
      wall(a,d,bottom-1.487,final-.392,.148,'clad','#b2afa7');
    }
    const a=corner(back+1.56,-1),d=corner(back+1.56,1);
    slab([loop[1],loop[2],d,a],final,.394,'paving','#c8c7c1','stone','#8e8983');
    guard(a,d,final,final);wall(a,d,bottom-1.389,final-.392,.145,'clad','#aca59b');
    // The back aisle is a separate surface over the retaining walls.
    for(let k=0;k<7;k++){
      for(const side of [-1,1]){
        const point=outer(k*D,side),q=offset(point,[0,side],.768);
        tree(q,rand(.712,1.384),5,1.558,terrain(q),false);
      }
    }
    f.snow('二期书院 · 露天剧场',53.274,bottom+rise*5,cz+3.672,37.645,y+1.412,cz);
  }

  // Elevator centres, stair axes and opposite bedroom banks transcribed from
  // sheets 1–12. Coordinates are local to each surveyed building outline.
  // Bedroom numbering increases eastward on the north bank and returns west.
  const plans={
    7:{lift:[-12.642,-2.312,2.234,2.139],twin:[12.672,-2.312],
       stairs:[[-9.226,-4.786,1,3.021,1.207,1.157],[9.181,-4.816,-1,3.074,1.226,1.157]],
       north:[[-26.741,-14.127,4],[-7.723,-1.447,2],[1.529,7.716,2],[14.129,26.079,4]],
       south:[[-26.741,-1.464,8],[1.538,26.079,8]]},
    8:{lift:[-15.018,4.592,2.269,2.387,2],twin:[14.864,4.592],
       stairs:[[-15.018,-1.276,0,3.232,1.231,1.201],[14.864,-1.276,0,3.232,1.231,1.201]],
       north:[[-22.53,-16.574,2],[-13.516,-1.629,4],[1.599,13.332,4],[16.399,22.314,2]],
       south:[[-22.53,-16.574,2],[-13.516,-1.629,4],[1.599,13.332,4],[16.399,22.314,2]]},
    9:{lift:[-12.581,-2.908,2.209,2.283],twin:[12.927,-2.908],
       stairs:[[-9.292,-5.769,1,3.053,1.181,1.164],[9.606,-5.769,-1,3.053,1.18,1.164]],
       north:[[-23.715,-14.092,3],[-7.704,-1.44,2],[1.806,8.057,2],[14.402,23.486,3]],
       south:[[-23.715,-1.441,7],[1.803,23.486,7]]},
    10:{lift:[11.326,-2.483,2.278,2.371],extra:[[13.626,-2.483],[-13.539,-2.483]],
      stairs:[[-10.217,-5.188,1,3.194,1.224,1.117],[10.171,-5.188,-1,3.256,1.244,1.117]],
      north:[[-24.674,-14.838,3],[-8.192,-1.459,2],[1.459,8.168,2],[14.846,24.674,3]],
      south:[[-24.674,-1.451,7],[1.451,24.674,7]]},
    11:{lift:[1.712,-5.454,2.288,2.414],extra:[[-.581,-5.454],[4.002,-5.454]],
      stairs:[[-27.543,-1.175,0,3.991,1.415,1.246],[27.536,-1.175,0,3.991,1.415,1.246]],
      north:[[-18.901,-8.582,3],[5.174,15.453,3]],
      south:[[-29.123,-1.748,8],[1.748,29.123,8]]},
    12:{lift:[1.744,-5.462,2.296,2.385],extra:[[-.551,-5.462],[4.045,-5.462]],
      stairs:[[-26.034,-5.427,-1,3.288,1.317,1.242],[26.018,-5.427,1,3.282,1.296,1.242]],
      north:[[-21.288,-1.769,6],[5.215,21.275,5]],
      south:[[-29.155,-1.746,8],[1.746,29.155,8]]},
    13:{lift:[-20.217,-3.413,2.413,2.616],
      stairs:[[-22.555,-7.006,-1,3.075,1.26,1.229],[22.328,-3.221,-1,3.29,1.31,1.247]],
      north:[[-17.711,13.897,9]],south:[[-21.369,21.81,13]],offset:-.473},
    14:{lift:[-16.62,-2.877,2.161,2.43],
      stairs:[[-18.93,-6.464,-1,3.05,1.219,1.177],[17.325,-2.81,-1,2.937,1.28,1.184]],
      north:[[-13.962,10.317,7]],south:[[-14.119,16.021,9]],offset:-.097},
    15:{lift:[-19.677,-2.614,2.268,2.441],
      stairs:[[-21.897,-5.709,-1,3.107,1.224,1.17],[21.059,-2.782,-1,3.198,1.321,1.227]],
      north:[[-17.206,14.421,9]],south:[[-20.918,22.974,13]]},
    16:{lift:[-14.777,-2.536,2.193,2.427],
      stairs:[[-17.354,-5.582,-1,2.866,1.17,1.175],[16.717,-2.775,-1,2.973,1.237,1.183]],
      north:[[-13.187,10.025,7]],south:[[-16.343,18.873,11]]},
    17:{lift:[-5.706,-3.014,2.211,2.358,1],extra:[[-5.706,-5.233]],
      stairs:[[-23.432,-2.336,1,3.594,1.267,1.155],[26.566,-2.414,1,3.193,1.307,1.176]],
      north:[[-21.309,-6.898,5],[-2.337,21.431,7]],south:[[-24.024,-6.891,6],[-2.365,22.775,8]]}
  };
  const universityTeal='#1f7786',porcelain='#eee9d9',honey='#c5803b',oakLeaf='#c8874a';
  function gridSpec(f){
    const {i}=f,t=typology[i],spec=plans[i],z=spec.offset||0;
    const opening=([x,z,angle,run,landing,w])=>{
      const q=frame(f.p(x,z),f.yaw+angle*PI*.5);
      const half=w+.095,d=run+landing;
      return {q,half,d,run,landing,w,void:q.r(-half,-d-.011,half,.008)};
    };
    const stairs=spec.stairs.map(opening);
    const [u,v,W,D,A=0]=spec.lift,turn=A*PI*.5;
    const shaft=frame(f.p(u,v),f.yaw+turn);
    const yTop=floorY(i,f.levels+1);
    const voids=stairs.map(a=>a.void).concat([shaft.r(-W*.5+.024,-D*.5+.029,W*.5-.024,D*.5-.032)]);
    if(spec.twin){
      const q=frame(f.p(...spec.twin),f.yaw+turn);
      voids.push(q.r(-W*.5+.024,-D*.5+.029,W*.5-.024,D*.5-.032));
    }
    return {stairs,shaft,voids,u,v,W,D,turn,yTop,z,t};
  }
  function floorOutline(f,level){
    const {i,r,poly}=f,t=typology[i];
    const {x0,x1,z0,z1,e,a,b}=t;
    if(i<10)return splitPlate(f,level);
    if(i===10){
      const n=z0+.268,s=z1-.881,d=level===2?7.216:1.062;
      return poly([[x0,n],[a,n],[a,-1.059],[b,-1.059],[b,n],[x1,n],[x1,s],[b,s],[b,d],[a,d],[a,s],[x0,s]]);
    }
    if(i===17)return poly([[x0,z0+.37],[x1,z0+.37],[x1,-4.341],[e,-4.341],[e,3.677],[x1,3.677],[x1,z1-.746],[b,z1-.746],[b,z1-.521],[a,z1-.521],[a,z1-.746],[x0,z1-.746],[x0,1.193],[-29.317,1.193],[-29.317,-3.798],[x0,-3.798]]);
    if(i>=13)return poly([[x0,z0+.324],[e,z0+.324],[e,-.779],[x1,-.779],[x1,z1-.799],[x0,z1-.799]]);
    return poly([[x0,z0+.795],[x1,z0+.795],[x1,z1-.805],[b,z1-.805],[b,z1-.568],[a,z1-.568],[a,z1-.805],[x0,z1-.805]]);
  }
  function shaftSetup(f){
    const {i,p,r,t,b,w,levels}=f,{u,v,W,D,turn,yTop,stairs}=gridSpec(f);
    const first=i===9?2:i===13?0:1;
    const heights=seq(levels-first+1,(_,k)=>floorY(i,k+first));
    const t0=typology[i];
    const back=i<13?t0.z0+.561:t0.z0+.343;
    for(const [a,d]of i<=10?[[t0.x0,t0.a],[t0.b,t0.x1]]:[[t0.x0,t0.x1]]){
      cwall(p(a,back),p(d,back),floorY(i,t0.first),yTop,.081);
    }
    const names=heights.map((_,j)=>j+first===0?'B1':(j+first)+'F');
    const twin=plans[i].twin;
    landingLift(i+(twin?' 栋西电梯':' 栋电梯'),f,u,v,W,D,heights,names,turn,0xa9a093);
    if(twin)landingLift(i+' 栋东电梯',f,...twin,W,D,heights,names,turn,0x9e9a92);
    // Adjacent lifts have the visible metal landing pair on each floor.
    for(const [x,z]of plans[i].extra||[]){
      const q=frame(p(x,z),f.yaw+turn),y0=heights[0];
      q.b(0,(y0+yTop)/2,0,W,yTop-y0,D,'oak','#dfcfae',true);
      for(const y of heights){
        const edge=D*.5;
        q.b(0,y+1.168,edge+.029,1.297,2.335,.071,'metal','#617176');
        q.b(0,y+1.157,edge+.063,1.216,2.304,.035,'aluminium','#b7bfc3');
        q.b(0,y+1.157,edge+.084,.021,2.307,.008,'metal','#49565b');
        q.b(0,y+.03,edge+.074,1.274,.061,.161,'metal','#a67956');
        q.b(.898,y+1.254,edge+.016,.117,.274,.033,'metal','#71797a');
        for(const d of [-1,1])q.b(.898,y+1.254+d*.061,edge+.037,.041,.042,.012,'metal','#d5d7d5');
      }
    }
    for(const {q,d,half}of stairs){
      const y=heights[0],z=-d-.097;
      for(const x of [-half-.082,half+.082])q.w(x,z,x,.021,y,yTop,.149,'inside','#e8e5dd');
      q.w(-half-.152,z,half+.152,z,y,yTop,.145,'inside','#e6e6df');
      for(const y of heights){
        q.b(0,y+1.915,z+.087,half*1.291,1.059,.048,'vision','#86a4ad');
        for(const x of [-.64,0,.64])q.b(x*half,y+1.915,z+.118,.044,1.087,.064,'metal','#7e8b91');
        for(const a of [-1,1])q.b(0,y+1.915+a*.529,z+.113,half*1.308,.043,.071,'metal','#899399');
      }
    }
  }

  // Only the four washroom mirrors on demonstration floors need live
  // reflections. A view from the reflected eye is cropped at the mirror
  // edges and rendered from the current storey and its movable objects.
  let silverTarget=null;
  const washMirrorInfo=group.userData.washMirrors={count:0,passes:0,visible:0,draws:0};
  const mirrorCamera=new T.PerspectiveCamera();
  const silverScene=new T.Scene();
  silverScene.matrixWorldAutoUpdate=false;
  silverScene.background=new T.Color('#655e52');
  const fillMirror=new T.HemisphereLight('#def0ff','#ddbb97',1.018);
  fillMirror.updateMatrixWorld(true);
  const silverMat=new T.MeshBasicMaterial({color:'#dce2df',side:T.FrontSide,fog:false});
  materials.add(silverMat);
  function washMirror(f,x,z,y,h,W,D,side){
    const q=frame(f.p(x,z),f.yaw+side*PI*.5),{b,pt}=q;
    const w=D-.76,H=1.098;
    b(0,y+2.154,.032,w+.073,.048,.066,'aluminium','#9da7a5');
    b(0,y+1.012,.041,w+.063,.048,.079,'aluminium','#909da0');
    for(const dir of [-1,1]){
      b(dir*w*.5,y+1.584,.026,.033,1.116,.069,'aluminium','#bcc5c3');
      b(dir*(w*.5-.093),y+2.014,.064,.035,.055,.032,'metal','#808782');
      b(dir*(w*.5-.093),y+1.117,.064,.035,.055,.032,'metal','#848e8a');
    }
    const span=getZone(zone);
    const geo=new T.PlaneGeometry(w,H);
    const a=geo.attributes.uv;
    for(let j=0;j<a.count;j++)a.setX(j,1-a.getX(j));
    const face=new T.Mesh(geo,silverMat);
    face.name='盥洗台镜面';face.position.set(...pt(0,y+1.582,.034));
    face.rotation.y=q.yaw;span.add(face);
    const M=V(...world(face.position.toArray()));
    const n=V(Math.sin(q.yaw),0,Math.cos(q.yaw)),u=V(n.z,0,-n.x);
    const relative=V();
    let deck=null;
    face.visible=false;
    let viewer=null;
    washMirrorInfo.count++;
    animations.push((dt,t,camera)=>{
      relative.copy(camera.position).sub(M);
      const z=n.dot(relative),x=u.dot(relative);
      const visible=span.visible&&z>.126&&z<W-.13&&Math.abs(relative.y)<1.524&&Math.abs(x)<D*.5+.29;
      if(visible!==face.visible)washMirrorInfo.visible+=visible?1:-1;
      face.visible=visible;viewer=visible?camera:null;
    });
    face.onBeforeRender=(renderer,scene,camera)=>{
      if(camera!==viewer||!face.visible||scene===silverScene)return;
      relative.copy(camera.position).sub(M);
      const z=n.dot(relative),x=u.dot(relative),dy=relative.y;
      if(z<=.116)return;
      if(!silverTarget){
        silverTarget=new T.WebGLRenderTarget(1536,336,{type:T.HalfFloatType,depthBuffer:true,stencilBuffer:false});
        silverTarget.texture.name='二期 · 盥洗室倒影';
        silverMat.map=silverTarget.texture;silverMat.needsUpdate=true;
      }
      const c=mirrorCamera;
      c.position.copy(camera.position).addScaledVector(n,-2*z);
      c.rotation.y=q.yaw+PI;
      c.near=z+.021;c.far=z+Math.max(12,W*2);
      const scale=c.near/z;
      c.projectionMatrix.makePerspective((x-w*.5)*scale,(x+w*.5)*scale,(H*.5-dy)*scale,(-H*.5-dy)*scale,c.near,c.far);
      c.projectionMatrixInverse.copy(c.projectionMatrix).invert();c.updateMatrixWorld(true);
      silverScene.environment=scene.environment;
      silverScene.environmentIntensity=scene.environmentIntensity;
      silverScene.environmentRotation.copy(scene.environmentRotation);
      // Upper decks are batched separately from the furniture. Reuse the
      // active instances so the ceramic finish and baked light match exactly.
      deck ||= storeys.find(st=>st.i===f.i&&st.name.startsWith('upperDeck'));
      silverScene.children=[span,loose,climate?.ambient||fillMirror];
      if(deck)for(const node of deck.copies)if(node.visible)silverScene.children.push(node);
      const target=renderer.getRenderTarget(),layer=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel();
      const before=renderer.info.render.calls;
      const oldAuto=renderer.autoClear,oldReset=renderer.info.autoReset,shadows=renderer.shadowMap.enabled;
      face.visible=false;renderer.shadowMap.enabled=false;renderer.autoClear=true;renderer.info.autoReset=false;
      try{
        renderer.setRenderTarget(silverTarget);renderer.render(silverScene,c);
        washMirrorInfo.draws=Math.max(0,renderer.info.render.calls-(renderer.info.autoReset?0:before));washMirrorInfo.passes++;
      }finally{
        renderer.setRenderTarget(target,layer,mip);renderer.shadowMap.enabled=shadows;
        renderer.autoClear=oldAuto;renderer.info.autoReset=oldReset;face.visible=true;
      }
    };
  }

  // Each repeated floor is authored once. The floor and wall colliders stay
  // in the world at every level. A small set of render groups follows the
  // observer through the stairwells, preserving the adjacent landings.
  const storeys=[];
  function repeatStoreys(f,key,levels,fn,range=21,span=3.45,count=3){
    if(!levels.length)return;
    const k=levels[0],h=floorY(f.i,k),name=key+f.i+'_'+k;
    const p=collision.p,ix=collision.i;
    const startP=p.length,startI=ix.length,seat=seating.length;
    const last=currentBlock;currentBlock=f.i;
    inZone(name,()=>fn(k,h,floorY(f.i,k+1)));
    currentBlock=last;
    const endP=p.length,endI=ix.length,endSeat=seating.length;
    const heights=levels.map(k=>floorY(f.i,k));
    const scopes=endSeat>seat?heights.map(()=>({visible:false})):null;
    for(let k=seat;k<endSeat;k++)seating[k].scope=scopes[0];
    for(let j=1;j<heights.length;j++){
      const y=heights[j]-h,offset=(p.length-startP)/3;
      for(let k=startP;k<endP;k+=3)p.push(p[k],p[k+1]+y,p[k+2]);
      for(let k=startI;k<endI;k++)ix.push(ix[k]+offset);
      for(let k=seat;k<endSeat;k++){
        seating.push({...seating[k],y:seating[k].y+y,scope:scopes[j]});
        postures.repeat(seating[k],seating.at(-1),y);
      }
    }
    storeys.push({i:f.i,name,k,h,heights,scopes,range,span,count:Math.min(count,levels.length),copies:[]});
  }
  function bindStoreys(){
    for(const st of storeys){
      const node=zones[st.name];
      if(!node)continue;
      st.copies.push(node);
      for(let j=1;j<st.count;j++){
        const instance=node.clone();
        instance.name=node.name+' / '+j;
        instance.visible=false;
        group.add(instance);st.copies.push(instance);
      }
    }
  }
  function floorsAround(dist,y,interior){
    for(const st of storeys){
      let remaining=0;
      const {copies,i,heights,span,scopes}=st;
      if(scopes)for(const scope of scopes)scope.visible=false;
      if(dist[i]<st.range){
        for(let j=0;j<heights.length;j++){
          const h=heights[j];
          if(y<h-span||y>h+2.98+span)continue;
          if(interior===i&&(st.name.startsWith('corridor')||st.name.startsWith('showRoom'))&&(y<h-.28||y>h+3.23))continue;
          const node=copies[remaining++];
          if(!node)break;
          if(scopes)scopes[j].visible=true;
          node.position.y=h-st.h;node.visible=true;
          if(remaining>=copies.length)break;
        }
      }
      for(let k=remaining;k<copies.length;k++)copies[k].visible=false;
    }
  }
  const range=(a,b)=>a>b?[]:seq(b-a+1,(_,j)=>a+j);
  function buildingFlights(f){
    const {i,levels}=f,first=typology[i].first;
    const {stairs,voids}=gridSpec(f);
    const flights=(k,y,h)=>{
      for(const [j,{q,half,w,run,landing,d}]of stairs.entries()){
        const steps=Math.round((h-y)/.338);
        pairedStair(q,0,0,-run,y,h,w,{mode:j?-1:1,steps,landing,end:false,style:'floor',col:'#c7c4ba'});
        const mid=(h+y)/2;
        q.b(0,mid+2.299,-d+.051,1.143,.078,.102,'light','#ffe8c7');
        q.b(0,mid+2.338,-d+.044,1.236,.151,.082,'metal','#c8c9c6');
      }
    };
    for(let k=i===9?2:i===13?0:1;k<first;k++)repeatStoreys(f,'accessRun',[k],flights,37,5,1);
    repeatStoreys(f,'upperRun',range(first,levels-1),flights,15,3.33,4);
    // There is a guard at the final landing only. Intermediate floors link to
    // the next flight, so the same route works in both directions.
    const y=floorY(i,levels);
    for(const [j,{q,half}]of stairs.entries()){
      guard(q.p(0,.023),q.p(j?-half:half,.023),y,y,1.121);
    }
    const deck=(level,y,h)=>{
      const poly=floorOutline(f,level);
      const slots=i===10&&level===2?voids.concat([f.r(-23.355,-6.253,-19.895,4.165)]):voids;
      slab(poly,y,.166,'tiles','#eee6d3','inside','#e4e3d9',slots,true,'inside','#dfded6');
    };
    if(i<=10)repeatStoreys(f,'skyEntry',[first],deck,66,5.23,1);
    repeatStoreys(f,'upperDeck',range(i<=10?3:first,levels),deck,57,3.035,4);
    // Ground-floor ceilings remain in place even from a distance.
    const shape=floorOutline(f,first);
    const soffit=i===10?voids.concat([f.r(-23.355,-6.253,-19.895,4.165)]):voids;
    flat(shape,floorY(i,first)-.19,'inside','#e6e4da',soffit,false,true);
    if(i===10)flat(f.r(-23.436,-6.313,-19.803,4.514),floorY(10,3)-.193,'inside','#e4e4db',[],false,true);
    const top=floorOutline(f,levels);
    flat(top,floorY(i,levels+1)-.176,'inside','#f0ece2',[],true,true);
  }
  function roomList(i,spec=plans[i]){
    const rooms=[];
    let id=1;
    for(const [side,banks]of [[-1,spec.north],[1,[...spec.south].reverse()]]){
      for(const [a,b,n]of banks)for(let j=0;j<n;j++){
        const k=side<0?j:n-j-1,x0=lerp(a,b,k/n),x1=lerp(a,b,(k+1)/n);
        rooms.push({x0,x1,side,id:id++,x:(x0+x1)/2,w:x1-x0});
      }
    }
    return rooms;
  }
  const models={
    10:{2:[18]},
    11:{3:[16],17:[15]},
    12:{3:[20]},
    13:{2:[20]},
    17:{2:[21]}
  };
  const example=(i,k,id)=>!!models[i]?.[k]?.includes(id);
  const roomNumber=(k,n)=>''+(100*k+n);
  function unitSign(f,x,y,z,side,code){
    const angle=side>0?PI:0;
    f.b(x,y,z,.272,.116,.022,'pearl',universityTeal);
    f.t(code,x,y,z-side*.014,.243,.095,'#fffefa',angle,{px:31,weight:500});
  }
  function numberRooms(f,rooms,first=typology[f.i].first,last=f.levels){
    const {i,b,t}=f,grid=plans[i],z=grid.offset||0;
    const n=rooms.length;
    for(let k=first;k<=last;k++){
      const y=floorY(i,k);
      for(const room of rooms){
        if(i===10&&k===2&&room.x< -17.941)continue;
        const dx=example(i,k,room.id)?.748:0;
        unitSign(f,room.x+dx,y+1.761,z+room.side*(dx?.911:.879),room.side,roomNumber(k,room.id));
      }
      const {stairs}=gridSpec(f);
      for(let j=0;j<stairs.length;j++){
        const {q,d,half}=stairs[j];
        const s=j?-1:1,position=-s*(half-.009);
        if(k>typology[i].first||k>1){
          q.b(position,y+.136,-.827,.036,.417,.372,'pearl',universityTeal);
          q.t((k-1)+'–'+k,position+s*.021,y+.136,-.827,.311,.207,'#fbf6e9',s*PI*.5,{px:43});
        }
      }
      const a=grid.south[0][0],d=grid.south[0][1],p=lerp(a,d,.991);
      b(p-.209,y+1.591,z+.911,.451,.268,.018,'pearl',universityTeal);
      t(roomNumber(k,n-grid.south[0][2]+1)+'–'+roomNumber(k,n)+'   →',p-.209,y+1.638,z+.899,.391,.084,'#fcf7ed',PI,{px:28});
      t(k+'F',p-.209,y+1.54,z+.898,.112,.067,'#fdf9e9',PI,{px:24});
    }
  }
  function movingLeaf(f,x,z,y,w,h,side,label){
    const direction=side>0?-1:1;
    const pivot=new T.Group();
    const q=f.p(x-direction*w*.5,z);
    pivot.position.set(q[0],y,q[1]);
    const holder=new T.Group();holder.position.copy(pivot.position);pivot.position.set(0,0,0);
    holder.rotation.y=f.yaw;holder.add(pivot);getZone(zone).add(holder);
    const pieces=[],metal=[];
    const wood=(...a)=>pieces.push(a);
    wood(direction*w*.5,h*.5,0,w-.009,h-.013,.059,oakLeaf);
    wood(direction*.046,h*.5,-side*.025,.072,h-.061,.034,honey);
    for(const s of [-1,1]){
      const u=direction*(w-.112);
      metal.push([u,1.041,.045*s,.075,.242,.026,'#606869']);
      metal.push([u,1.037,.071*s,.032,.028,.051,'#424b4b']);
      metal.push([u-.067*direction,1.038,.093*s,.152,.027,.024,STEEL]);
    }
    for(const [list,key]of [[pieces,'oak'],[metal,'metal']]){
      const m=new T.InstancedMesh(protoGeo('box'),mat[key],list.length);
      list.forEach(([u,y,z,w,h,d,c],j)=>{
        matrix.makeScale(w,h,d);matrix.setPosition(u,y,z);
        m.setMatrixAt(j,matrix);m.setColorAt(j,color(c));
      });
      m.receiveShadow=true;m.castShadow=true;pivot.add(m);
    }
    pivot.name=label;
    doors.push({pivot,angle:-direction*side*PI*.488,size:[w,h,.068],offset:[direction*w*.5,h*.5,0],label});
  }
  function timberCeiling(f,x,z,w,d,y,axis=0,pitch=.143){
    const q=frame(f.p(x,z),f.yaw+axis*PI*.5);
    const n=Math.max(1,Math.round(w/pitch));
    const strips=['#dac294','#d8bd94','#d8b48c','#e2c6a0'];
    q.b(0,y+.064,0,w,.043,d,'inside','#4f4d46');
    for(let j=0;j<n;j++)q.b(((j+.5)/n-.5)*w,y,0,w/n*.529,.103,d,'oak',strips[(j*31)%4]);
  }
  function roomBanks(f,k,y,h,rooms,spec=plans[f.i],section=typology[f.i]){
    const {i,b,t,p,w}=f,z=spec.offset||0;
    const thick=.138,door=1.143,dh=2.185;
    for(const side of [-1,1]){
      const z0=z+side*.993,n=-side,angle=side<0?0:PI;
      const parts=side>0?spec.south:spec.north;
      for(const [u0,d]of parts){
        const a=i===10&&k===2?Math.max(-17.918,u0):u0;
        const open=rooms.filter(r=>r.side===side&&r.x>a&&r.x<d&&example(i,k,r.id)).sort((a,b)=>a.x-b.x);
        const edges=[a,...open.flatMap(r=>[r.x-door*.5,r.x+door*.5]),d];
        for(let j=0;j<edges.length-1;j+=2)w(edges[j],z0,edges[j+1],z0,y,h-.151,thick,'inside','#f4f3ed',true,{trim:true});
        for(const room of open){
          w(room.x-door*.5,z0,room.x+door*.5,z0,y+dh,h-.151,thick,'inside','#edece7');
          movingLeaf(f,room.x,z0,y,door-.043,dh-.051,side,'四人样板间');
          for(const x of [room.x0,room.x1])w(x,z0,x,typology[i].z1-.831,y,h-.153,.128,'inside','#f4f0e6');
        }
        w(a,z0,a,side>0?section.z1-.855:section.z0+.857,y,h-.151,.129,'inside','#f1f0e9');
        w(d,z0,d,side>0?section.z1-.855:section.z0+.857,y,h-.151,.129,'inside','#f1f0e9');
      }
      for(const room of rooms)if(room.side===side){
        if(i===10&&k===2&&room.x< -17.941)continue;
        const x=room.x,open=example(i,k,room.id);
        if(!open){
          b(x,y+dh*.5,z0+n*.087,door-.058,dh-.05,.048,'oak',oakLeaf);
          const u=x+side*.408;
          b(u,y+1.036,z0+n*.126,.081,.214,.026,'metal','#62696a');
          b(u-.046*side,y+1.05,z0+n*.177,.166,.031,.047,'aluminium','#c5c9c1');
          b(u,y+1.036,z0+n*.141,.051,.072,.017,'metal','#263737');
          b(x,y+.052,z0+n*.116,door-.081,.074,.009,'metal','#967347');
        }
        for(const s of [-1,1])b(x+s*.549,y+dh*.5,z0+n*.039,.062,dh,.206,'oak','#ad6527');
        b(x,y+dh,z0+n*.039,door+.025,.071,.207,'oak','#b97137');
        if(room.id%5===1){
          const u=room.x+1.046;
          b(u,y+.381,z0+n*.092,.299,.14,.04,'metal','#616966');
          t('安全出口',u,y+.381,z0+n*.114,.263,.108,'#f8fff5',angle,{bg:'#1b8f61',px:28});
        }
        if(room.id%8===1){
          const u=room.x-.914;
          b(u,y+1.363,z0+n*.126,.141,.149,.107,'pearl','#ab3931');
          b(u,y+1.359,z0+n*.188,.108,.047,.019,'pearl','#edece7');
          t('消防警铃',u,y+1.571,z0+n*.089,.308,.109,'#fffff7',angle,{bg:universityTeal,px:33});
        }
      }
    }
  }

  // Porcelain basins, mixers and a freely falling stream in the shared
  // washrooms. The short branch cools between uses and warms as water flows.
  vessel('porcelain',[[.11,0],[.79,0],[.829,.019],[.904,.157],[.973,.686],[1,.934],[.988,.998],[.953,1.02],[.904,.95],[.852,.59],[.8,.397],[.698,.259],[.483,.169],[.171,.122],[.084,.133],[.071,.18]],26);
  standard('porcelain',{metalness:.015,roughness:.248},.171,.293);
  standard('tapMetal',{roughness:.166,metalness:.724},.091,.171);
  const faucetMaterial=new T.MeshPhysicalMaterial({name:'Life · jet',color:0xb1dbea,roughness:.099,
    metalness:.166,clearcoat:.676,ior:1.331,opacity:.685,transparent:true,depthWrite:false,side:T.DoubleSide});
  faucetMaterial.forceSinglePass=true;materials.add(faucetMaterial);
  const taps=[];
  group.userData.mixerTaps=taps;group.userData.heat=dormHeat.s;
  const spoutHeight=1.184,outletV=-.022,drainHeight=.918,rate=.096,gravity=9.80665;
  const exitSpeed=1.127,impactSec=(Math.sqrt(exitSpeed**2+2*gravity*(spoutHeight-drainHeight))-exitSpeed)/gravity;
  const jetGeometry=(()=>{
    const geo=new T.BufferGeometry(),p=[],u=[],ix=[],gain=[];
    const spokes=9,N=19;
    for(let j=0;j<=N;j++){
      const t=j/N*impactSec,velocity=exitSpeed+gravity*t;
      const radius=Math.sqrt(rate*.001/(PI*velocity));
      const h=exitSpeed*t+.5*gravity*t*t;
      const z=t*.136;
      for(let k=0;k<spokes;k++){
        const phi=k*TAU/spokes;
        p.push(Math.sin(phi)*radius,-h,Math.cos(phi)*radius+z);
        u.push(k/spokes,j/N);gain.push(.8,.93,1);
        if(j===N)continue;
        const a=j*spokes+k,b=j*spokes+(k+1)%spokes;
        ix.push(a,b,a+spokes,b,b+spokes,a+spokes);
      }
    }
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(u,2));
    geo.setAttribute('color',new T.Float32BufferAttribute(gain,3));
    geo.setIndex(ix);geo.computeVertexNormals();
    protos.set('stream',geo);return geo;
  })();
  function activeMix(q,y,index){
    const {b,t,pt,p,s}=q,scope=getZone(zone);
    const lever=new T.Group();lever.position.set(...pt(0,y+1.237,-.232));lever.rotation.order='YXZ';lever.rotation.y=q.yaw;
    const handle=new T.Mesh(protoGeo('box'),mat.tapMetal);
    handle.position.set(0,.004,.047);handle.scale.set(.044,.022,.136);
    lever.add(handle);scope.add(lever);
    const state={mode:0,temperature:dormHeat.s.cold,quantity:0,duration:0,hotShare:0};
    taps.push(state);
    const target=world(pt(.006,y+1.209,-.147));
    let water,flow,foam,phase=0,theta=0;
    const setup=()=>{
      if(flow)return;
      water=new T.Group();
      water.position.set(...pt(0,y+spoutHeight,outletV));water.rotation.y=q.yaw;scope.add(water);
      flow=new T.Mesh(jetGeometry.clone(),faucetMaterial);water.add(flow);
      foam=new T.InstancedMesh(protoGeo('ball'),faucetMaterial,29);
      foam.frustumCulled=false;water.add(foam);
      water.visible=false;
    };
    const display=()=>Math.round(state.temperature)+' °C';
    interact.push({pos:target,reach:1.644,
      label:()=>state.mode===0?'打开温水':state.mode===1?'调到冷水 · 当前 '+display():'关水 · 当前 '+display(),
      action:()=>{
        state.mode=(state.mode+1)%3;
        if(state.mode){
          setup();
          if(!water.visible){phase=0;state.duration=0;state.quantity=0;}
          water.visible=true;
        }
        return state.mode===0?'已关水':state.mode===1?'温水 · 再按一次调到冷水':'已调到冷水';
      }});
    animations.push((dt,t)=>{
      const H=dormHeat.s;
      if(!state.mode&&!(water?.visible)){
        state.temperature=lerp(state.temperature,H.cold,1-Math.exp(-dt/93));
        return;
      }
      if(state.mode&&state.duration>18.6)state.mode=0;
      const desired=state.mode===1?-.752:state.mode===2?.682:0;
      theta=lerp(theta,desired,1-Math.exp(-dt*11.43));
      lever.rotation.y=q.yaw+theta;lever.rotation.x=-Math.abs(theta)*.273;
      if(!state.mode&&Math.abs(theta)<.008){water.visible=false;lever.rotation.y=q.yaw;lever.rotation.x=0;return;}
      const mix=clamp(.57-theta*.764)*.736;
      state.hotShare=mix;
      if(state.mode){
        state.duration+=dt;
        state.quantity+=dt*rate;
        H.draw+=dt*rate*mix;
        state.temperature=lerp(state.temperature,lerp(H.cold,H.branch,mix),1-Math.exp(-dt/.861));
        phase=Math.min(phase+dt,impactSec);
      }else phase=Math.max(0,phase-dt);
      const rings=Math.round(phase/impactSec*19);
      flow.geometry.setDrawRange(state.mode?0:(19-rings)*54,rings*54);
      flow.scale.x=1+.043*Math.sin(t*119+index);
      foam.visible=rings>=18;
      if(foam.visible&&scope.visible){
        for(let k=0;k<29;k++){
          const angle=2.39996*k+t*3.16,speed=.253+.226*(k%5)/5;
          const v0=.147+.287*((k*17)%29)/28;
          const life=2*v0/gravity;
          const age=(t/life+k*.621)%1*life;
          const z=speed*age,r=.002+.0011*(k%4);
          matrix.makeScale(r,r*1.273,r);
          matrix.setPosition(Math.sin(angle)*z,-(spoutHeight-drainHeight)+v0*age-gravity*age*age*.5,
            .136*impactSec+Math.cos(angle)*z);
          foam.setMatrixAt(k,matrix);
        }
        foam.instanceMatrix.needsUpdate=true;
      }
    });
  }
  function handBasin(f,x,y,z,dir,j,count){
    const q=frame(f.p(x,z),f.yaw+dir*PI*.5),{p,pt,b,s,t}=q;
    const live=f.i===11&&(Math.abs(y-floorY(11,3))<.05||Math.abs(y-floorY(11,17))<.05);
    const white='#ecece8',metal='#bcc6c6';
    s('porcelain',0,y+.885,.03,.316,.125,.232,'porcelain',white);
    s('cyl12',0,y+.904,.027,.034,.013,.034,'tapMetal','#4f646b');
    s('cyl12',0,y+.913,.027,.027,.008,.027,'tapMetal',metal);
    s('cyl14',0,y+.899,-.232,.049,.019,.049,'tapMetal',metal);
    s('cyl14',0,y+1.059,-.232,.035,.313,.035,'tapMetal','#c8d2d4');
    s('cyl14',0,y+1.223,-.232,.037,.034,.037,'tapMetal',metal);
    b(0,y+1.206,-.123,.036,.031,.206,'tapMetal',metal);
    s('cyl12',0,y+1.195,outletV,.021,.038,.021,'tapMetal','#a6b2b5');
    s('cyl10',0,y+1.178,outletV,.017,.011,.017,'inside','#5e6262');
    for(const i of [-1,1])b(.021*i,y+1.195,-.202,.012,.014,.016,'pearl',i<0?'#b33827':'#2a77a1');
    if(live)activeMix(q,y,j);
    else b(0,y+1.248,-.178,.048,.019,.154,'tapMetal',metal);
    b(0,y+1.028,-.315,.971,.027,.041,'metal','#a2a29c');
    if(j%3===0){
      b(.337,y+1.345,-.282,.193,.331,.113,'porcelain','#dcdfda');
      b(.337,y+1.356,-.221,.137,.061,.021,'pearl','#94b6b0');
      b(.338,y+1.211,-.227,.156,.042,.043,'metal','#a8ada9');
      t('洗手液',.336,y+1.432,-.218,.113,.045,'#4b6a6b',0,{px:19});
    }
    if(j%3===1){
      s('cyl10',-.332,y+.978,.052,.053,.176,.053,'pearl','#799e9b');
      s('cyl10',-.332,y+1.084,.054,.022,.052,.022,'metal','#c7c0ad');
      b(-.332,y+1.112,.081,.023,.023,.082,'inside','#e1e3dd');
    }
    if(live&&j===count-1){
      t('冷',.051,y+.948,-.293,.033,.048,'#247397',0,{px:22});
      t('温',-.051,y+.948,-.293,.033,.048,'#b64531',0,{px:22});
    }
    shadow(...pt(0,y+.883,.041),.803,.575,q.yaw,.635);
  }

  function skyLounge(f,x,z,y,width=6.815,d=5.831,reverse=false){
    const q=frame(f.p(x,z),f.yaw+(reverse?PI:0));
    const {p,b,t,s,pt,w}=q;
    const a=-width/2,l=width/2,back=-d*.5;
    const blue='#137987',red='#b32d3c',ash='#787973';
    const small=width<5;
    const label='在书院会客区休息';
    function blockStool(u,v,w,d,col,front=1){
      b(u,y+.065,v,w-.082,.106,d-.079,'metal','#adafad');
      s('seat',u,y+.262,v,w,.347,d,'cloth',col);
      q.c(u,y+.211,v,w-.022,.428,d-.014);
      shadow(...pt(u,y,v),w*1.55,d*1.66,q.yaw);
      const n=Math.max(1,Math.round(w/.802));
      for(let k=0;k<n;k++)seatMarker(...pt(u+((k+.5)/n-.5)*w,y+.429,v),q.yaw+(front?PI:0),label,y);
    }
    if(small){
      blockStool(0,back+.875,width-.496,.682,blue);
      blockStool(a+.769,back+2.591,.974,.533,red,0);
      const p0=pt(.325,y+.385,back+1.8);
      cylinder(...p0,.423,.06,'oak','#c69c6a',false,12);
      postures.round(...q.p(.325,back+1.8),.423,y+.355,y+.415);
      cylinder(...pt(.325,y+.186,back+1.8),.065,.371,'metal','#49535a',true,8);
      return;
    }
    blockStool(a+.984,back+1.033,1.513,.784,blue);
    blockStool(a+2.634,back+1.033,1.508,.784,'#208894');
    blockStool(a+.873,back+2.938,1.312,.519,red,0);
    blockStool(a+2.547,back+2.938,1.179,.516,'#ad2a46',0);
    table(...pt(a+1.789,y,back+1.983),q.yaw,1.254,.625,{wood:true,ports:false,color:'#c49c66'});
    const cx=l-1.608,cz=back+2.013;
    for(const [sx,sz,angle,cushion]of [[-.919,-.611,PI+.648,'#404142'],[.994,-.286,PI-.937,'#dcdcd0']]){
      chair(...pt(cx+sx,y,cz+sz),q.yaw+angle,{type:'lounge',cushion,label});
    }
    const point=pt(cx,y+.179,cz);
    s('ball',cx,y+.212,cz,.22,.238,.22,'inside','#1e2845');
    cylinder(...pt(cx,y+.447,cz),.336,.042,'inside','#1f284a',false,18);
    postures.round(...q.p(cx,cz),.336,y+.426,y+.468);
    q.c(cx,y+.222,cz,.486,.446,.516);
    s('seat',cx-.291,y+.267,cz+.913,.573,.41,.497,'cloth','#262f48');
    q.c(cx-.291,y+.222,cz+.913,.535,.445,.48);
    seatMarker(...pt(cx-.291,y+.472,cz+.913),q.yaw,label,y);
    planter(...pt(cx-.111,y,back+.525),.269,13);
    const zf=d*.5-.891;
    b(a+.236,y+.611,zf,.363,1.22,1.548,'oak','#ad7755',true);
    for(let j=0;j<3;j++){
      b(a+.433,y+.291+j*.368,zf,.033,.314,1.452,'oak','#794a35');
      if(j===2)continue;
      for(let k=0;k<14;k++)b(a+.482,y+.269+j*.368,zf-.592+k*.083,.117,.286,.065,'paper',pick(dressing));
    }
    t('共享空间',a+.579,y+1.453,zf,.691,.192,'#fff7de',PI*.5,{bg:universityTeal,px:38});
  }
  function collectiveWash(f,x0,x1,z0,z1,y,h,side=1){
    const {b,w,p,t}=f,m=(x0+x1)*.5,W=x1-x0,D=z1-z0;
    // Public basins are visible through the open vestibule. The individual
    // stalls have shut doors and overhead panel gaps.
    const opening=side>0?1.594:W-1.594;
    wallDoor(p(x0,z1),p(x1,z1),y,h-.15,opening,1.465,{h:2.148,key:'inside',col:chalk,w:.139,shade:'#a2a193'});
    t('公共盥洗室',x0+opening,y+2.367,z1+.084,.737,.18,'#ffffff',0,{bg:universityTeal,px:34});
    w(x0,z1,x0,z0,y,h-.152,.144,'inside',chalk);
    w(x1,z1,x1,z0,y,h-.152,.145,'inside',chalk);
    w(x0,z0,x1,z0,y,h-.154,.153,'tiles','#e2e2dc');
    const tx=side>0?x0+.448:x1-.448;
    const count=Math.max(2,Math.floor((D-.72)/.943));
    b(tx,y+.424,(z0+z1)/2,.709,.827,D-.555,'inside','#adbdbe',true);
    b(tx,y+.856,(z0+z1)/2,.745,.066,D-.486,'tiles','#f0eee7');
    b(tx-side*.334,y+1.582,(z0+z1)/2,.048,1.124,D-.693,'vision','#9eafb5');
    if(f.i===11&&(Math.abs(y-floorY(11,3))<.05||Math.abs(y-floorY(11,17))<.05)){
      washMirror(f,tx-side*.334,(z0+z1)/2,y,h,W,D,side);
    }
    for(let i=0;i<count;i++){
      const v=z0+.416+(i+.5)*(D-.819)/count;
      handBasin(f,tx,y,v,side,i,count);
    }
    const wallX=side>0?x1-1.226:x0+1.226;
    for(let j=0;j<count;j++){
      const dz=(D-.274)/count,v=z0+.124+(j+.5)*dz;
      b(wallX,y+1.108,v,.05,1.943,dz-.043,'pearl','#cdd7d1',true);
      b(wallX-side*.043,y+.986,v+dz*.351,.054,.065,.099,'metal','#6d787a');
      b(wallX,y+2.106,v,.081,.052,dz,'metal','#878f8f');
    }
    b(m,y+h-y-.223,(z0+z1)*.5,.181,.046,D-.864,'light','#effbf9');
  }
  function corridorFurniture(f,k,y,h){
    const {i,r,p,pt,b,w,t}=f;
    const {x0,x1,z0,z1,a,b:end}=typology[i],z=plans[i].offset||0;
    const l=i===17?-28.879:x0+.158,rr=i===17?28.348:x1-.158;
    const ceiling=h-.257;
    // Pale ceramic pavers with inset grey keys beneath the slatted ceiling.
    for(let j=0;j<(rr-l)/1.47;j++){
      const x=l+.76+j*1.47;
      if(x>=rr-.147||i===10&&(Math.abs(x)<1.822||k===2&&x< -18.21))continue;
      for(const a of j%2?[0]:[-.567,.567])b(x,y+.003,z+a,.531,.006,.157,'stone','#8e908a');
    }
    for(const [a,d]of i===10?[[l,-1.436],[1.435,rr]]:[[l,rr]])timberCeiling(f,(a+d)/2,z,d-a,1.929,ceiling,0,.153);
    const lightsN=Math.round((rr-l)/3.326);
    for(let j=0;j<lightsN;j++){
      const x=lerp(l,rr,(j+.5)/lightsN);
      if(i!==10||Math.abs(x)>1.58)troffer(f,x,ceiling-.055,z,1.343,.068,PI*.5);
      if(j%3===1){
        b(x+.619,ceiling-.056,z,.183,.019,.183,'metal','#545d61');
        b(x+.616,ceiling-.079,z,.127,.027,.129,'inside','#999d99');
      }
    }
    for(const dir of [-1,1]){
      const x=dir<0?l+.045:rr-.043;
      const d=Math.abs(x);
      if(i===17&&dir>0)continue;
      b(x,(y+ceiling)/2,z,.075,ceiling-y,1.973,'inside','#d7dcd3');
      b(x-dir*.048,y+1.461,z,.047,1.937,1.651,'vision','#97adad');
      for(const q of [-.851,.014,.851])b(x-dir*.082,y+1.463,z+q,.083,2.013,.051,'metal','#65797d');
      for(const q of [.491,1.815,2.429])b(x-dir*.079,y+q,z,.067,.053,1.726,'metal','#757f83');
      for(let j=0;j<7;j++)b(x-dir*.097,y+.604+.137*j,z,.061,.023,1.727,'metal','#596564');
    }
    if(i===11||i===12){
      const qx=i===11?-1.754:-1.794;
      const x0=i===11?-8.575:-1.726;
      const c=(x0+5.184)/2;
      for(const x of [qx-.09,5.211]){
        b(x,y+1.469,-1.267,.247,2.766,.419,'clad',chalk);
        b(x,y+.067,-1.267,.261,.133,.438,'stone','#766b61');
      }
      if(i===11){
        timberCeiling(f,-5.11,-3.943,6.762,5.837,h-.257);
        for(let a=0;a<3;a++)troffer(f,-5.181,h-.316,-6.178+a*2.17,3.78,.088,0);
        skyLounge(f,-5.169,-3.913,y);
        collectiveWash(f,-25.881,-19.003,-6.73,-1.024,y,h,-1);
        collectiveWash(f,15.608,23.616,-6.731,-1.035,y,h,1);
        w(23.679,-1.019,25.973,-1.019,y,h-.142,.154,'inside',chalk);
        t('设备间',24.765,y+1.711,-.933,.47,.162,'#fff9ed',0,{bg:universityTeal,px:28});
        planter(...pt(4.431,y,-1.982),.313,14);
      }
      for(const a of [0,1,2])for(const d of [0,1])b(-.54+a*2.322,h-.219,-1.521-1.942*d,.14,.068,.14,'light','#fff9e8');
      for(const x of [-1.319,1.325,3.964])for(const v of [-1.783,-3.255])b(x,y+.005,v,.523,.009,.498,'stone','#9a9c96');
    }
    if(i===10){
      w(-12.272,-1.131,-10.204,-1.131,y,h-.148,.13,'inside','#e5e2d9');
      w(-12.272,-3.903,-10.215,-3.903,y,h-.148,.127,'inside','#eae8dd');
      w(-10.205,-1.106,-10.205,-3.901,y,h-.148,.126,'inside','#e4e0da');
      for(const x of [-11.959,-10.953])b(x,y+1.155,-1.047,.749,2.176,.051,'aluminium','#b0baba');
      for(const x of [-9.296,9.268])exitSign(p(x,-1.826),h-.393,f.yaw);
    }else if(i!==17&&i>=13){
      const b0=plans[i].south[0],left=b0[0]-x0,right=x1-b0[1];
      const loungeX=(x0+b0[0])*.5;
      if(left>=2.67){
        skyLounge(f,loungeX,z+3.85,y,left-.218,4.846,true);
        b(loungeX,h-.202,z+3.836,left-.663,.058,.127,'light','#ffe7cd');
      }
      if(right>1.64){
        planter(...pt(x1-.631,y,z+4.978),.276,11);
        seatWall(f,x1-.594,z+1.572,x1-.594,z+3.885,y,{turn:PI});
      }
      const rightWall=plans[i].north.at(-1)[1],east=i===13?19.515:i===14?15.189:i===16?14.97:18.875;
      if(east-rightWall>3.4)collectiveWash(f,rightWall+.093,east,z0+.41,z-.991,y,h,1);
      else w(rightWall+.024,z-.994,east,z-.994,y,h-.132,.142,'inside',chalk);
      const [x,v,W,D]=plans[i].lift;
      b(x,y+1.23,v-D*.524,W+.244,2.478,.086,'inside','#dedbd2');
      troffer(f,x,h-.225,v+D*.5+.491,1.11,.22);
    }
    if(a!==undefined&&i!==10){
      const cx=(a+end)*.5;
      seatWall(f,a+.532,2.348,a+.532,4.851,y,{turn:0});
      planter(...pt(end-.579,y,z1-1.498),.229,10);
      troffer(f,cx,h-.203,3.689,.748,.173);
      t('休闲平台',a+.128,y+1.585,2.173,.491,.136,'#f4f2e9',PI*.5,{bg:universityTeal,px:31});
    }
  }
  function stackOfRooms(f){
    const {i,levels}=f,t=typology[i],rooms=roomList(i);
    const regular=range(t.first,levels).filter(k=>!isSample(i,k));
    const ordinary=(k,y,h)=>{roomBanks(f,k,y,h,rooms);corridorFurniture(f,k,y,h);};
    repeatStoreys(f,'corridor',regular,ordinary,14.72,1.925,3);
    for(const k of samples[i]||[])repeatStoreys(f,'showRoom',[k],(k,y,h)=>{
      ordinary(k,y,h);
      for(const room of rooms){
        if(example(i,k,room.id))sampleSuite(f,room,y,h,k);
        else if(room.side>0&&!(i===10&&k===2&&room.x< -17.941)){
          const z=t.z1-.925;
          f.b(room.x,y+.885,z-2.071,room.w-.141,1.779,.162,'inside','#d3c8b7');
          f.b(room.x,y+1.981,z-2.076,room.w-.17,.361,.141,'inside','#efe8dd');
          f.b(room.x0,(y+h)/2,(z+1.113)/2,.117,h-y,z-1.094,'inside','#e3e2dc');
        }
      }
    },42,3.206,1);
    blockZone(i,'numbers',()=>numberRooms(f,rooms));
  }

  // Cupboard and retractable shade in the two Block 11 sample suites.
  // The paired leaves rotate on separate hinges at the outsides of the case.
  function cupboard(f,side,rackX,y,foot,furnished){
    const {b,p}=f,white='#e9e8e4',steel='#b6b9bc',d=.551,start=rackX-side*.309;
    const shelf=(h,deep=.572)=>b(rackX-side*.009,y+h,foot,deep,.022,d-.036,'inside',white,true);
    b(rackX+side*.292,y+.914,foot,.019,1.806,d+.018,'inside','#c1c4c2',true);
    for(const z of [foot-d*.5,foot+d*.5])b(rackX,y+.913,z,.598,1.795,.018,'aluminium',white,true);
    shelf(.061);shelf(1.796);shelf(.519);shelf(.856);shelf(1.401);
    b(rackX,y+.314,foot,.019,.399,d,'inside','#bbbfbf');
    for(const h of [.028,1.763])b(start,y+h,foot,.022,.057,d,'metal','#929b9d');
    const hook=rackX-side*.033;
    bar(...[-1,1].map(j=>f.pt(hook,y+1.68,foot+j*.267)),.013,'metal','#858e92',10);
    if(furnished){
      for(const [h,stain] of [[.129,'#65818c'],[.221,'#bec8c1'],[.307,'#eadcc6'],[.386,'#7d8b99']]){
        f.s('seat',rackX-side*.077,y+h,foot,.342,.088,.427,'cloth',stain);
        b(rackX-side*.24,y+h-.008,foot,.023,.026,.363,'cloth',tint(stain,.795));
      }
      b(rackX-side*.056,y+.653,foot,.392,.239,.457,'cloth','#b0aca1');
      b(rackX-side*.254,y+.693,foot,.016,.042,.182,'inside','#5d6a6d');
      b(rackX-side*.254,y+.608,foot,.016,.039,.104,'paper','#faf0d4');
      for(let i=0;i<5;i++){
        const h=.315-.017*i;
        b(rackX-side*.079,y+.87+h*.5,foot-.192+i*.053,.282,h,.044,'inside',i%2?'#5a7f9f':'#e6ded1');
        b(rackX-side*.219,y+1.098,foot-.192+i*.053,.012,.009,.044,'inside','#c8c6b5');
      }
    }
    for(const s of [-1,1]){
      const hinge=new T.Group(),pivot=new T.Group();
      hinge.position.set(...f.pt(start,y+.923,foot+s*.289));
      hinge.rotation.y=f.yaw;hinge.add(pivot);getZone(zone).add(hinge);
      const near=-side;
      instancePieces('box','aluminium',[
        [0,0,-s*.144,.021,1.628,.283,'#a8aeb2'],
        [near*.012,.057,-s*.241,.024,.016,.017,white],
        [near*.012,.184,-s*.241,.024,.016,.017,white],
        [near*.029,.12,-s*.241,.014,.145,.018,'#f2f3f2'],
        [near*.012,-.022,-s*.247,.019,.039,.031,'#485458'],
        [near*.022,-.019,-s*.247,.007,.022,.006,'#181e21'],
        ...seq(3,(_,j)=>[near*.011,-.727+j*.019,-s*.143,.004,.007,.12,'#606567']),
        ...seq(3,(_,j)=>[-near*.019,-.71+j*.719,-s*.015,.027,.096,.029,steel])
      ],pivot);
      pivot.name='衣柜门';
      doors.push({pivot,angle:side*s*PI*.519,size:[.027,1.629,.286],offset:[0,0,-s*.144],label:'衣柜'});
    }
    const [a,bLeaf]=doors.slice(-2);a.mate=bLeaf;bLeaf.mate=a;
  }
  function blind(f,x,y,z,width,ceiling){
    const {b,pt}=f;
    const h=ceiling-1.002;
    b(x,h+.074,z,width+.101,.084,.083,'metal','#c9cac5');
    const edge=x+width*.5+.03;
    for(const side of [-1,1])bar(pt(edge+side*.014,h+.063,z-.013),pt(edge+side*.014,y+1.229,z-.013),.0026,'metal','#8d8376',5);
    b(edge,y+1.231,z-.013,.033,.061,.014,'inside','#f7f4ea');
    const blind=new T.Group();getZone(zone).add(blind);
    blind.position.set(...pt(x,h,z));blind.rotation.y=f.yaw;
    const sheet=new T.Mesh(protoGeo('box'),mat.cloth),barMesh=new T.Mesh(protoGeo('box'),mat.metal);
    blind.add(sheet,barMesh);
    let length=.293,lower=false;
    function place(){
      sheet.scale.set(width,length,.016);sheet.position.y=-length*.5;
      barMesh.scale.set(width+.043,.022,.035);barMesh.position.y=-length;
    }
    place();
    interact.push({pos:world(pt(edge,y+1.264,z-.047)),reach:1.842,label:()=>lower?'卷起遮光帘':'放下遮光帘',
      action(){lower=!lower;return lower?'遮光帘正在落下':'遮光帘正在卷起';}});
    animations.push(dt=>{
      const target=lower?h-y-.11:.293;
      if(Math.abs(length-target)<.0001)return;
      length+=clamp(target-length,-.81*dt,.81*dt);place();
    });
  }
  function deskAccessories(f,side,deskZ,y,front,end){
    const {b,s,p,t,pt}=f;
    const q=frame(p(side*(front-.043),deskZ),f.yaw-side*PI*.5);
    const base=y+.768;
    for(const ux of [-.154,.154]){
      q.b(ux,y+1.093,.014,.085,.087,.014,'inside','#f1eee4');
      for(const i of [-1,1]){
        q.b(ux+i*.009,y+1.112,.022,.003,.011,.003,'metal','#202930');
        q.b(ux+i*.012,y+1.073,.022,.004,.013,.003,'metal','#202930',false,0,0,i*.582);
      }
      q.b(ux,y+1.089,.022,.003,.011,.003,'metal','#202930');
    }
    q.b(0,y+1.497,.135,.479,.019,.062,'aluminium','#919895');
    q.b(0,y+1.486,.135,.455,.008,.049,'light','#f9edd8');
    q.b(.263,y+1.499,.131,.059,.022,.053,'metal','#386460');
    if(end<0){
      const u=side<0?.352:-.327;
      const colour=side<0?'#486274':'#a39071';
      cylinder(...q.pt(u,base+.053,.124),.039,.105,'metal',colour,false,18);
      cylinder(...q.pt(u,base+.106,.124),.035,.005,'inside','#43382e',false,16);
      for(let j=0;j<6;j++){
        const a=.71*j+1.4,top=base+.164+.016*Math.sin(a*2.6);
        const pt0=t=>q.pt(u+Math.cos(a)*(.021+.019*t),lerp(base+.095,top,t),.124+Math.sin(a)*(.021+.017*t));
        bar(pt0(0),pt0(1),.0041,'inside',['#e3ba64','#e9e2d5','#2d5359','#355376','#c76c49','#d7d5cb'][j],6);
        bar(pt0(.86),pt0(.95),.0043,'metal','#c9c7bc',6);
      }
      q.b(-u*.507,y+1.326,.012,.183,.129,.006,'paper','#f7f5e7');
      q.b(-u*.507,y+1.403,.015,.066,.029,.004,'paper','#e5dd94');
      q.t('本周安排',-u*.507,y+1.364,.016,.105,.022,'#414441',0,{px:26});
      for(let j=0;j<5;j++){
        q.b(-u*.507-.063,y+1.339-j*.014,.016,.015,.009,.003,'paper',j%2?'#d89f58':'#31767c');
        q.b(-u*.507+.016,y+1.339-j*.014,.016,.107-.009*j,.003,.003,'paper','#7a7974');
      }
    } else{
      for(let j=0;j<5;j++)for(let i=0;i<13;i++){
        q.b(-.138+i*.023,base+.018,.188+j*.018,.019,.003,.014,'metal',j===4&&i>4&&i<8?'#6d7781':'#424850');
      }
      q.b(.003,base+.016,.338,.123,.002,.079,'metal','#777d83');
    }
  }

  function portableBook(f,x,y,z,turn=0,coat='#43647c',name='线装笔记本'){
    return looseObject({name,center:f.pt(x,y+.018,z),yaw:f.yaw+turn,size:[.158,.029,.216],mass:.298,radius:.126,draw:(add,b)=>{
      b(0,0,0,.151,.025,.208,'#ebe2cf');
      for(const dy of [-.0137,.0137])b(0,dy,0,.158,.0024,.216,coat);
      b(-.077,0,0,.006,.029,.215,tint(coat,.72));
      b(.056,0,0,.006,.032,.217,tint(coat,.53));
      b(-.016,.0159,-.047,.068,.001,.035,'#eaddc8');
      for(let j=0;j<3;j++)b(-.016,.0167,-.054+.006*j,.057,.0005,.001,'#97816c');
      b(-.029,-.003,.109,.008,.013,.013,'#ab432c');
    }});
  }
  function instancePieces(proto,key,pieces,holder){
    const m=new T.InstancedMesh(protoGeo(proto),mat[key],pieces.length);
    pieces.forEach(([u,y,z,w,h,d,c,yaw=0,pitch=0,roll=0],j)=>{
      matrix.compose(P.set(u,y,z),Q.setFromEuler(E.set(pitch,yaw,roll,'YXZ')),S.set(w,h,d));
      m.setMatrixAt(j,matrix);m.setColorAt(j,color(c));
    });
    m.receiveShadow=true;holder.add(m);
    return m;
  }
  function smallDrawer(f,x,y,z,angle){
    const rack=new T.Group(),drawer=new T.Group();
    rack.position.set(...f.pt(x,y,z));rack.rotation.y=f.yaw+angle;rack.add(drawer);
    getZone(zone).add(rack);
    instancePieces('box','inside',[
      [0,-.125,0,.412,.017,.359,'#d1d4cf'],
      [-.2,0,0,.018,.25,.357,'#eeeeea'],[.2,0,0,.018,.25,.357,'#e8ebe8'],
      [0,0,-.17,.397,.25,.018,'#d6d8d5'],[0,.004,.177,.418,.256,.021,'#939a9d'],
      [0,-.051,.191,.145,.022,.013,'#616868'],[0,-.043,.2,.161,.011,.022,'#f0f1ec'],
      [-.061,-.103,-.021,.201,.022,.232,'#68797c',.127],
      [-.061,-.084,-.021,.193,.014,.222,'#e5e2d2',.127],
      [-.061,-.075,-.021,.201,.006,.232,'#657e7f',.127],
      [.103,-.097,.057,.021,.02,.174,'#2e343c',-.251]
    ],drawer);
    const guide={pivot:drawer,size:[.424,.271,.379],offset:[0,.005,.004],active:false};kinematics.push(guide);
    let open=false;
    interact.push({pos:world(f.pt(x,y+.151,z)),reach:1.647,label:()=>open?'推回床梯抽屉':'拉开床梯抽屉',action(){
      open=!open;return open?'抽屉已拉开':'抽屉已关好';
    }});
    animations.push(dt=>{
      const target=open?.301:0;
      if(Math.abs(drawer.position.z-target)<.00005)return;
      drawer.position.z=lerp(drawer.position.z,target,1-Math.exp(-dt*8.015));guide.active=true;
    });
  }
  function suiteFan(f,x,y,z,switchP){
    const {b,p,pt}=f;
    const hub=pt(x,y-.229,z);
    cylinder(...pt(x,y-.077,z),.082,.154,'inside','#faf8ef',false,14);
    cylinder(...pt(x,y-.173,z),.127,.105,'inside','#e7e3da',false,16);
    cylinder(...pt(x,y-.299,z),.082,.049,'inside','#eeeade',false,16);
    const cage=(r,dy,n=25)=>theArc(p(x,z),r,0,TAU,n).map(v=>to3(v,y+dy));
    const major=cage(.254,-.253),top=cage(.238,-.193),inside=cage(.093,-.309);
    for(const arc of [major,top,inside])for(let j=0;j<25;j++)bar(arc[j],arc[j+1],.0028,'metal','#e4e4dc',4);
    for(let j=0;j<25;j++)bar(major[j],inside[j],.0017,'metal','#eee9e1',4);
    const fan=new T.Group();
    fan.position.set(...hub);getZone(zone).add(fan);
    instancePieces('seat','inside',seq(3,(_,j)=>{
      const a=TAU*j/3;
      return [.135*Math.sin(a),0,.135*Math.cos(a),.085,.009,.191,'#c5c9c0',a,.032,.207];
    }),fan);
    let on=false,rpm=0;
    interact.push({pos:world(switchP),reach:1.593,label:()=>on?'关闭寝室电扇':'打开寝室电扇',action(){
      on=!on;return on?'电扇启动':'电扇正在减速';
    }});
    animations.push(dt=>{
      rpm=lerp(rpm,on?16.04:0,1-Math.exp(-dt*(on?1.843:.97)));
      if(rpm>.001)fan.rotation.y=(fan.rotation.y+rpm*dt)%TAU;
    });
  }
  function loftPair(f,side,y,half,zA,zB,stain,advanced=false,live=false){
    const {p,b,s,t,pt}=f;
    const white='#e8eae7',rail='#efefeb',grey='#a7acae',ink='#535658';
    const bed=.875,front=half-.089,back=front-bed;
    const cx=side*(front-bed*.5),mid=(zA+zB)/2;
    const stairWidth=.449,deep=(zB-zA-stairWidth)*.5,upper=y+1.872;
    const board='#dcc5a2',legs='#bdc2c3';
    for(const end of [-1,1]){
      const l=end<0?zA:mid+stairWidth*.5,r=end<0?mid-stairWidth*.5:zB;
      const z=(l+r)*.5,outerZ=end<0?l:r;
      const nearZ=end<0?r:l;
      f.c(cx,upper+.015,z,bed,.113,deep);
      for(const a of [l+.026,r-.026]){
        for(const x of [side*(back+.021),side*(front-.021)]){
          b(x,y+1.115,a,.043,2.23,.043,'aluminium',white);
          b(x,y+.023,a,.045,.046,.045,'metal',legs);
          b(x,y+2.223,a,.048,.025,.045,'metal','#a6aaa6');
        }
        b(cx,upper-.028,a,bed,.062,.052,'metal',white);
      }
      for(const x of [side*(back+.023),cx,side*(front-.021)])b(x,upper-.041,z,.042,.081,deep,'aluminium',white);
      // A wire platform with outside safety rail and perforated end plate.
      for(let j=0;j<8;j++)b(side*(back+.102+j*(bed-.204)/7),upper-.003,z,.012,.01,deep,'metal',rail);
      for(let j=0;j<16;j++)b(cx,upper+.002,l+.038+j*(deep-.076)/15,bed-.036,.008,.013,'metal',rail);
      const railPt=(Z,h)=>pt(side*(back+.019),upper+h,Z);
      for(let j=0;j<6;j++){
        const offset=lerp(l+.071,r-.071,j/5);
        bar(railPt(offset,.013),railPt(offset,j===0||j===5?.297:.342),.011,'metal',rail,8);
      }
      bar(railPt(l+.115,.344),railPt(r-.115,.344),.014,'metal',rail,10);
      for(const sign of [-1,1]){
        const anchor=sign<0?l+.115:r-.115;
        const hook=t=>railPt(anchor+sign*.044*Math.cos(t*PI/2),.3+.044*Math.sin(t*PI/2));
        for(let j=0;j<4;j++)bar(hook(j/4),hook((j+1)/4),.014,'metal',rail,8);
      }
      b(cx,upper+.164,outerZ-end*.037,bed-.059,.323,.027,'punchedRail',white);
      if(advanced&&end<0){
        // The vacant handover suite shows the frame, the second model room
        // shows the use of the upper shelf and bed.
        s('seat',cx,upper+.059,z,bed-.074,.119,deep-.11,'cloth','#d2d5d2');
        s('seat',cx,upper+.145,l+.315,.529,.141,.358,'cloth','#efece6');
        s('seat',cx,upper+.147,z+.359,bed-.103,.083,deep*.42,'cloth',stain);
      }
      const cabinet=.617,foot=end<0?l+cabinet*.5:r-cabinet*.5;
      const rackX=side*(front-.307);
      if(live&&end>0)cupboard(f,side,rackX,y,foot,advanced);
      else{
      b(rackX,y+.909,foot,.604,1.797,cabinet-.034,'aluminium',white,true);
      for(const dir of [-1,1]){
        const z=foot+dir*.144;
        b(rackX-side*.313,y+.925,z,.024,1.672,.284,'aluminium',grey);
        b(rackX-side*.332,y+1.054,foot+.039*dir,.034,.159,.017,'metal','#dfe1db');
        for(let j=0;j<3;j++)b(rackX-side*.329,y+.158+.019*j,z,.009,.007,.123,'metal','#757e82');
      }
      b(rackX-side*.328,y+.908,foot,.015,.041,.035,'metal',ink);
      }
      const deskZ=(nearZ+outerZ)*.5-end*cabinet*.5;
      const w=deep-cabinet-.046;
      const edgeZ=nearZ+end*.132;
      b(rackX,y+.746,deskZ,.691,.043,w,'oak',board,true);
      postures.rectangle(...f.p(rackX,deskZ),f.yaw,.691,w,y+.7245,y+.7675);
      b(rackX,y+.734,edgeZ,.973,.031,.217,'oak',board,true);
      b(rackX,y+.361,edgeZ,.852,.697,.219,'inside',white,true);
      b(rackX-side*.429,y+.364,edgeZ,.023,.621,.198,'aluminium',grey);
      for(const d of [.184,.444,.582])b(rackX-side*.444,y+d,edgeZ,.026,.027,.093,'metal','#e5e7e1');
      b(side*(front-.022),y+1.246,deskZ,.043,.937,w,'inside','#e7e7e2');
      b(side*(front-.134),y+1.533,deskZ,.273,.024,w,'inside',white);
      b(side*(front-.133),y+1.185,edgeZ,.267,.885,.026,'inside',white);
      b(side*(front-.139),y+1.222,edgeZ-end*.127,.261,.016,.229,'inside',white);
      for(const d of [-1,1])b(side*(front-.039),y+1.093,deskZ+.154*d,.013,.082,.084,'inside','#fafaf6');
      const angle=side<0?PI*.5:-PI*.5;
      const chairZ=deskZ+end*.107;
      chair(...pt(side*(front-.836),y,chairZ),f.yaw+angle,{label:'坐在书桌前',type:'desk',cushion:'#2463bd',frame:'#8b9299'});
      for(const j of [-1,1]){
        b(side*(front-.836),y+.033,chairZ+j*.185,.451,.032,.05,'metal',ink);
        b(side*(front-.836),y+.053,chairZ+j*.185,.368,.021,.047,'aluminium',legs);
      }
      if(advanced){
        deskAccessories(f,side,deskZ,y,front,end);
        const titles=['数','理','艺','文','史','图'];
        for(let j=0;j<6;j++){
          const h=rand(.173,.258),Z=deskZ+end*.239+.043*j;
          const edge=side*(front-.247),cover=pick(dressing);
          b(side*(front-.146),y+1.546+h*.5,Z,.19,h,.037,'paper',cover);
          b(side*(front-.146),y+1.546+h*.988,Z,.161,.004,.029,'paper','#dfd4c1');
          for(const k of [.022,.036])b(edge,y+1.546+k,Z,.011,.006,.038,'paper','#d5bb80');
          t(titles[j],edge-side*.004,y+1.546+h*.645,Z,.027,.031,'#f7f1e8',-side*PI*.5,{px:24});
        }
        if(side<0&&end<0){
          portableBook(f,side*(front-.412),y+.769,deskZ-.068,.136,'#355b72','笔记本');
          drinkCup(f,side*(front-.228),y+.771,deskZ+.28,'#458a7e','水杯');
        }else if(end>0){
          b(rackX,y+.774,deskZ,.329,.013,.436,'aluminium','#8d9394');
          b(rackX+side*.161,y+.914,deskZ,.018,.273,.437,'metal','#3a4652',false,0,0,-side*.165);
          b(rackX+side*.147,y+.916,deskZ,.014,.227,.417,'screen','#637f90',false,0,0,-side*.165);
          b(rackX+side*.039,y+.783,deskZ,.101,.003,.311,'metal',ink);
        }
      }
    }
    // The two beds share a set of four grey storage steps.
    for(let j=0;j<4;j++){
      const stairH=(j+1)*.391,depth=.251;
      const x=side*(front-.887+j*.24);
      const frontX=x-side*.139;
      if(j===0&&advanced&&side===1){
        smallDrawer(f,x+side*.053,y+.16,mid,-side*PI*.5);
        b(x,y+.343,mid,.252,.061,stairWidth-.017,'inside',white);
      }else{
        b(x,y+stairH*.5,mid,depth,stairH,stairWidth-.02,'inside',white,true);
        b(frontX,y+stairH-.193,mid,.015,.307,stairWidth-.057,'aluminium','#a3a7ac');
        b(frontX-side*.015,y+stairH-.284,mid,.021,.025,.161,'metal','#e9ebea');
      }
      b(x,y+stairH+.009,mid,.273,.027,stairWidth-.024,'parquet','#c99b6a');
    }
  }
  function sampleSuite(f,room,y,h,k){
    const {i,p,b,t,pt}=f,x=room.x,half=room.w*.5,end=typology[i].z1-.891;
    const q=frame(p(x,0),f.yaw),z0=(plans[i].offset||0)+.993;
    const zA=z0+.598,zB=end-.696;
    const furnished=i===11&&k===3;
    const orange='#b75e26';
    for(const s of [-1,1])loftPair(q,s,y,half,zA,zB,'#728c98',furnished,i===11);
    q.b(0,h-.531,end,room.w-.137,.712,.069,'inside',orange);
    q.b(.151,h-.426,end-.168,1.026,.347,.245,'inside','#eeeae0');
    q.b(.152,h-.556,end-.193,.92,.018,.224,'metal','#747974');
    q.b(.152,h-.498,end-.297,.928,.014,.006,'metal','#aaa493');
    q.b(-.78,h-.542,end-.102,.832,.069,.079,'inside','#f1eee5');
    q.b(-1.21,h-.543,end-.091,.113,.105,.131,'metal','#c3c6bf');
    if(i===11)blind(q,0,y,end-.093,room.w*.699,h);else{
    q.b(0,h-.916,end-.069,room.w*.714,.055,.071,'metal',chrome);
    q.b(0,h-1.106,end-.07,room.w*.69,.359,.023,'cloth','#dddcd4');
    q.b(0,h-1.288,end-.079,room.w*.697,.027,.041,'metal','#a6a9a7');
    }
    for(let j=0;j<8;j++)q.b(.151,h-.601+.006*j,end-.288,.889,.003,.033,'metal','#a4a7a4',false,0,.087);
    q.b(.476,h-.451,end-.294,.147,.018,.006,'metal','#c5c6c6');
    q.b(.526,h-.451,end-.305,.013,.01,.007,'light','#8dc8bd');
    q.s('cyl16',-.599,h-.201,z0+2.106,.068,.042,.068,'inside','#e4e2df');
    q.s('cyl16',-.599,h-.221,z0+2.106,.032,.012,.032,'metal','#b49d81');
    q.b(0,h-.23,z0+1.347,.235,.091,1.569,'inside','#dfdfda');
    q.b(0,h-.289,z0+1.347,.181,.051,1.514,'light','#fff9ed');
    for(const side of [-1,1]){
      q.b(side*.885,y+1.239,z0+.091,.103,.108,.031,'inside','#f9f8f2');
      q.b(side*.885,y+1.232,z0+.112,.075,.071,.018,'pearl','#c5c9c6');
    }
    suiteFan(q,.036,h-.169,end-1.438,q.pt(-.885,y+1.239,z0+.116));
    if(i===11&&k===17)f.snow('11 栋 · 四人样板间',x,y,z0+1.099,x-.066,y+1.31,end+.05);
    if(i===11&&k===3)f.snow('11 栋 · 楼层客厅',-2.538,y,-1.941,-6.382,y+1.204,-5.766);
  }

  // Public activity halls. The folding furniture and offset stage lights are
  // based on the school's photographs of 101 and 102 (2021–26).
  function activityScreen(key,name,topics){
    if(mat[key])return null;
    const W=1152,H=540,c=canvas(W,H),im=map(c);
    standard(key,{map:im,roughness:.57},.95,1.38);
    let page=0;
    function draw(){
      if(!c)return;
      const choices=[['#0b344e','#0b6f89','#34a692'],['#851834','#b22739','#e85e40'],['#432963','#3a558d','#439ed0']];
      const tone=choices[(page+(name.startsWith('102')?1:0))%3];
      const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,tone[0]);g.addColorStop(.644,tone[1]);g.addColorStop(1,tone[2]);
      c.save();c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let j=0;j<46;j++){
        const t=j/45;c.strokeStyle='rgba(255,242,203,'+(.12+t*.28)+')';c.lineWidth=j%11===0?2.23:.72;
        c.beginPath();
        for(let i=0;i<203;i++){
          const u=i/202,x=W*u;
          const y=(.754+.118*t+.146*Math.sin(u*4.85+t*.84)+.053*Math.cos(5.4*u-t*3.39))*H;
          if(i===0)c.moveTo(x,y);else c.lineTo(x,y);
        }
        c.stroke();
      }
      function label(s,x,y,size,color='#fff7e1',weight=540,align='center'){
        c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
        c.font=weight+' '+size+'px '+cjk;c.fillText(s,x,y,W*.86);
      }
      label('南方科技大学',58,57,29,'#fef5d5',650,'left');
      label('SUSTech',247,61,23,'#fae5af',650,'left');
      label(name,W-52,61,24,'#f8f9ec',500,'right');
      line(c,'#fce6ce76',53,99,W-56,99,1.4);
      if(!page){
        label(topics[page].split('').join(' '),W*.5,230,69,'#fffbea',680);
        label('S U S T e c h    ·    C O L L E G E    L I F E',W*.5,324,23,'#e5edee',510);
        for(const s of [-1,1])line(c,'#fff6dd99',W*.5+236*s,324,W*.5+317*s,324,2);
      }else if(page===1){
        label(topics[page],W*.5,212,59,'#fff6e8',670);
        label('致仁    树仁    致诚    树德    致新    树礼    创业',W*.5,315,27,'#fff8d3',520);
      }else{
        label(topics[page],74,185,52,'#f8f3db',690,'left');
        label('科研 · 创新 · 实践',78,277,36,'#ffefcb',480,'left');
        for(let j=0;j<18;j++){
          const phase=j/17;c.strokeStyle='rgba(248,249,222,.66)';c.lineWidth=1.66;
          c.beginPath();
          for(let k=0;k<162;k++){
            const u=k/161,x=573+395*u+phase*66,y=288-97*Math.sin(4.8*u+phase*1.806)-74*phase-112*u*u;
            if(!k)c.moveTo(x,y);else c.lineTo(x,y);
          }
          c.stroke();
        }
      }
      c.restore();if(im)im.needsUpdate=true;
    }
    draw();
    return {label:()=>'切换投影 · '+topics[(page+1)%3],action:()=>{page=(page+1)%3;draw();return topics[page];}};
  }
  function workChair(f,x,z,y,turn=0,seat='#cf8448',label='坐在活动室'){
    const q=frame(f.p(x,z),f.yaw+turn),{b,s,p,pt}=q;
    const steel='#c3c9c7',dark='#3d4747';
    s('seat',0,y+.395,.012,.489,.067,.478,'inside',dark);
    s('seat',0,y+.449,.006,.466,.076,.438,'cloth','#50534e');
    s('back',0,y+.701,.239,.479,.071,.422,'inside',dark,0,-1.459);
    for(const sgn of [-1,1]){
      s('back',0,y+.709,.241+sgn*.032,.429,.026,.342,'cloth',seat,0,-1.458);
      for(const t of [-1,1]){
        b(sgn*.209,y+.224,t*.186,.029,.454,.031,'metal',steel,false,0,-t*.329);
        b(sgn*.209,y+.037,t*.254,.038,.068,.055,'metal',dark);
      }
      b(sgn*.214,y+.475,.197,.028,.314,.044,'metal',dark,false,0,-.197);
    }
    q.c(0,y+.359,0,.471,.711,.461);
    shadow(...pt(0,y,0),.757,.756,q.yaw);
    seatMarker(...pt(0,y+.483,.004),q.yaw,label,y);
  }
  function speakingDesk(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,pt,t,s}=q;
    const base='#653d2a';
    b(0,y+.061,0,.771,.126,.573,'oak',base,true);
    b(0,y+.59,0,.637,1.046,.448,'parquet','#834830',true);
    b(0,y+1.136,0,.913,.126,.694,'oak',base);
    b(0,y+1.203,.299,.902,.083,.072,'oak','#985536');
    b(0,y+1.201,-.126,.596,.019,.312,'metal','#272e33');
    for(const d of [-1,1]){
      b(d*.321,y+.579,.192,.052,1.069,.113,'oak',base);
      bar(pt(d*.248,y+1.217,.181),pt(d*.241,y+1.375,.124),.009,'metal','#242a2d');
      bar(pt(d*.241,y+1.375,.124),pt(d*.163,y+1.477,-.147),.009,'metal','#26292d');
      s('ball',d*.163,y+1.477,-.147,.023,.022,.064,'cloth','#202124',0,.387);
    }
    t('SUSTech',0,y+.776,.231,.468,.109,'#f1d486',0,{px:34});
    return world(pt(0,y+1.201,-.241));
  }
  function theatreBlind(f,x,z0,z1,y,h,ctrl){
    const w=z1-z0,half=w*.5;
    const N=Math.ceil(w/.114),r=7,n=N+1;
    const verts=[],cols=[],uv=[],index=[];
    for(let j=0;j<=r;j++)for(let i=0;i<n;i++){
      const u=i/N,v=j/r,a=-.091*Math.cos(i*PI*.736);
      const k=j*n+i,L=half*u;
      verts.push(a*(1-v*.632)+.039*Math.sin(v*4.395)*Math.sin(u*21.54),v*(h-y)+.022*Math.sin(i*PI*.654)*(1-v),L);
      uv.push(L,v*(h-y));
      const color=0.69+.22*Math.cos(i*PI*.736);
      cols.push(color*.742,color*.043,color*.051);
      if(i<N&&j<r)index.push(k,k+1,k+1+n,k,k+1+n,k+n);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    geo.setIndex(index);geo.computeVertexNormals();
    const panels=[];
    for(const [s,z]of [[1,z0],[-1,z1]]){
      const mesh=new T.Mesh(geo,mat.velvet);mesh.receiveShadow=true;
      mesh.position.set(...f.pt(x,y,z));mesh.rotation.y=f.yaw;
      mesh.scale.z=s*ctrl.amount;getZone(zone).add(mesh);
      panels.push([mesh,s]);
    }
    animations.push(dt=>{
      for(const [m,s]of panels)m.scale.z=s*ctrl.amount;
    });
  }
  function eventTable(f,x,z,y,turn=0,count=2,reverse=false,wood=false,label='坐在活动室'){
    const q=frame(f.p(x,z),f.yaw+turn),{p,pt,b}=q;
    const w=count*.767,d=.657;
    postures.rectangle(...q.p(0,0),q.yaw,w,d,y+.656,y+.768);
    b(0,y+.742,0,w,.052,d,wood?'oak':'inside',wood?'#d29961':'#f0ece1',true);
    b(0,y+.686,0,w-.094,.06,d-.124,'metal','#b5b6af');
    for(const a of [-1,1]){
      b((w*.5-.123)*a,y+.371,0,.058,.698,.106,'metal','#c1c5c1',false,0,.101);
      b((w*.5-.123)*a,y+.068,0,.073,.068,d-.072,'metal','#afafad');
      for(const t of [-1,1])b((w*.5-.123)*a,y+.033,t*.243,.074,.063,.079,'metal','#424849');
    }
    if(!reverse)b(0,y+.446,-.281,w-.186,.366,.024,'inside','#d7d7ce');
    for(let k=0;k<count;k++){
      const u=((k+.5)/count-.5)*w;
      workChair(q,u,.648,y,0,'#cf864c',label);
      if(reverse)workChair(q,u,-.657,y,PI,'#c87e41',label);
      if(random()>.594){
        b(u+.121,y+.771,.073,.184,.011,.234,'paper',pick(['#f0f0e5','#debc91','#a7bbc4']),false,.114);
        b(u+.139,y+.779,.081,.012,.006,.176,'metal','#606e72',false,.306);
      }
      if(random()>.686){
        q.s('bottle',u-.215,y+.865,-.105,.034,.191,.034,'bluepane','#98babb');
        b(u-.215,y+.918,-.105,.051,.045,.054,'pearl','#378668');
        b(u-.215,y+.965,-.105,.031,.024,.033,'pearl','#4e9a6f');
      }
    }
    shadow(...pt(0,y,0),w*1.193,d*1.403,q.yaw);
  }
  function activityHall(f,side,a,b0,number,options={}){
    const {width=13.918,center=.015,base=floorY(f.i,1),top=floorY(f.i,2)-.221,title='书院活动室',mode=0}=options;
    const L=b0-a,x=(a+b0)/2,Z=-L/2;
    const q=frame(f.p(x,center),f.yaw-side*PI*.5),{p,r,b,t,pt,w}=q;
    const u=width*.5,small=width<11,y=base,h=top;
    const label=number+' 活动室';
    const moniker=f.i+'_'+number;
    const screen='activity'+moniker;
    const slides=activityScreen(screen,label,[mode===0?'学生议事会':title,'书院迎新夜','从灵感到实验']);
    flat(r(-u,Z,u,-Z),y+.009,'parquet','#b07e59');
    const stageH=small?.172:.316,stageW=small?width*.334:4.639,lip=Z+2.577;
    const stageY=y+stageH;
    slab(r(-stageW,Z+.041,stageW,lip),stageY,stageH,'parquet','#d8a476','inside','#b29574',[],true,'oak','#ba8056');
    stairRun(p(0,lip+.706),p(0,lip-.023),y,stageY,stageW*2,small?1:2,1,.01,{rails:0,col:'#ceb090',key:'parquet'});
    w(-stageW,Z+.019,stageW,Z+.019,y,h,.153,'oak','#d9b17b');
    for(const s of [-1,1]){
      const d=(u-stageW)*.5;
      const ax=s*(stageW+d);
      wallDoor(p(ax-d,Z),p(ax+d,Z),y,h,d,Math.min(1.54,d*1.51),{key:'oak',col:'#cfab73',open:s===side,h:2.439});
      exitSign(p(ax,Z+.103),y+2.671,q.yaw);
      if(s!==side)t('福',ax,y+1.893,Z+.126,.385,.407,'#fcd285',0,{bg:'#a8241f',px:60});
      b(s*(stageW-.197),h-.591,Z+.271,.438,.885,.411,'metal','#323640',false,0,.181);
      b(s*(stageW-.197),h-.569,Z+.478,.384,.815,.071,'louverRail','#575f64',false,0,.181);
      b(s*(u-.222),h-.638,Z+4.679,.32,.642,.358,'inside','#3a4146',false,s*.45,.176);
    }
    const height=Math.min(h-stageY-.819,3.323),sw=Math.min(stageW*1.576,height*2.151);
    const bottom=stageY+.178;
    b(0,bottom+height*.5,Z+.145,sw+.142,height+.161,.167,'metal','#232932');
    sheet(p(-sw*.5,Z+.233),p(sw*.5,Z+.233),bottom,bottom+height,screen,'#ffffff',IDENTITY_UV);
    b(0,h-.391,Z+.441,sw+1.687,.355,.215,'metal','#2f3537');
    t('南方科技大学    ·    '+label,0,h-.392,Z+.558,sw+.823,.255,'#ee774d',0,{px:46});
    const lectern=speakingDesk(q,-stageW+.664,Z+1.43,stageY);
    if(slides)interact.push({pos:lectern,reach:2.19,...slides});
    const ctrl={amount:.207,target:.207};
    for(const side of [-1,1]){
      const x=(u-.125)*side;
      theatreBlind(q,x,Z+.181,-Z-.181,y+.156,h-.137,ctrl);
      b(x,h-.186,0,.151,.12,L-.196,'metal','#60534e');
    }
    animations.push(dt=>{
      if(Math.abs(ctrl.target-ctrl.amount)>.0005)ctrl.amount=lerp(ctrl.amount,ctrl.target,1-Math.exp(-dt*1.296));
    });
    const switchPos=pt(-1.978,y+1.357,-Z-.137);
    b(-1.978,y+1.357,-Z-.121,.137,.128,.043,'pearl','#f4efe8');
    t('窗帘',-1.98,y+1.501,-Z-.146,.214,.074,'#fff7e7',PI,{bg:'#7a6351',px:29});
    interact.push({pos:world(switchPos),reach:1.86,label:()=>ctrl.target<.55?'合上'+number+'窗帘':'打开'+number+'窗帘',action(){
      ctrl.target=ctrl.target<.55?1.004:.207;return ctrl.target<.55?'窗帘正在打开':'窗帘正在合拢';
    }});
    // A timber rear wall contains the main folding pair into the foyer.
    wallDoor(p(-u,-Z),p(u,-Z),y,h,u,2.912,{key:'oak',col:'#d9b384',open:true,h:2.607});
    hingePair(p(-1.439,-Z),p(1.439,-Z),y,2.529,number+' 活动室');
    t(label,0,y+2.914,-Z+.096,2.297,.37,'#fff8e7',0,{bg:'#825c38',px:62,sub:'ACTIVITY ROOM'});
    exitSign(p(0,-Z-.11),y+2.817,q.yaw+PI);
    // The open stair landings behind either room have their own outside doors.
    timberCeiling(q,0,0,L-.147,width-.267,h-.103,1,.164);
    const rows=Math.max(3,Math.round(L/3.722));
    for(let i=0;i<rows;i++){
      const z=Z+(i+.5)*L/rows;
      for(const j of [-1,0,1])troffer(q,j*(u*.593),h-.17,z,1.89,.168);
      for(const j of [-1,1]){
        b(j*u*.322,h-.178,z,.504,.062,.227,'metal','#42443f');
        for(const s of [-1,1])b(j*u*.322+s*.119,h-.215,z,.14,.034,.14,'light','#ffeace');
      }
    }
    b(0,h-.389,Z+3.762,width-.871,.047,.084,'metal','#25292e');
    for(let j=0;j<8;j++){
      const x=lerp(-u+.819,u-.819,j/7);
      b(x,h-.488,Z+3.762,.029,.224,.039,'metal','#2f3035');
      b(x,h-.642,Z+3.788,.237,.217,.352,'metal','#272c30',false,0,-.366);
      b(x,h-.696,Z+3.62,.201,.166,.021,'light','#fff2ce',false,0,-.366);
    }
    for(const x of [-u*.591,u*.591]){
      b(x,h-.429,Z+8.742,.067,.488,.062,'metal','#68747b');
      b(x,h-.692,Z+8.742,.461,.176,.362,'metal','#333940');
      b(x+.116,h-.689,Z+8.553,.078,.083,.038,'vision','#90abc2');
    }
    if(mode===0){
      // U-shaped arrangement seen on 28 May 2026.
      for(const v of [-1,1]){
        for(let j=0;j<6;j++)eventTable(q,v*3.739,-4.297+j*1.577,y,v*PI*.5,2,true,false,'参加书院议事会');
      }
      for(const x of [-2.342,-.779,.779,2.342])eventTable(q,x,5.663,y,0,2,false,false,'参加书院议事会');
      for(const x of [-1.563,0,1.563])eventTable(q,x,-5.63,y,PI,2,false,false,'参加书院议事会');
    }else{
      for(let j=0;j<3;j++)for(const x of [-u*.532,0,u*.532]){
        const z=-3.89+j*3.691;
        eventTable(q,x,z-.34,y,0,2,false,true);
        eventTable(q,x,z+.34,y,PI,2,false,true);
      }
    }
    if(f.i===11&&mode===0){
      f.snow('11 栋 · 101 活动室',-8.827,y,2.918,-23.081,y+1.811,.276);
    }
  }

  const bikeBays=[];
  function parkBikes(f,x,z,n,turn=0,step=.826){
    const q=frame(f.p(x,z),f.yaw+turn);
    const width=n*step+.21;
    for(let j=0;j<n;j++){
      const p=q.p((j-(n-1)*.5)*step,rand(-.11,.15)),y=terrain(p,f.g);
      bikeBays.push({x:p[0]+baseX,z:p[1]+baseZ,a:q.yaw+rand(-.133,.133),t:(random()*7)|0,y:ground+y+.018});
    }
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*width,p=q.p(u,-.667),h=terrain(p,f.g);
      if(!(j%2)){
        for(const d of [-1,1])q.b(u,h+.268,-.673+.209*d,.039,.536,.041,'metal','#939a9b');
        q.b(u,h+.541,-.673,.039,.036,.437,'metal','#a5acaa');
      }
      q.b(u,h+.027,.051,.037,.011,1.946,'pearl','#e5e2d2');
    }
  }
  function infoPanel(f,x,z,y,turn,main,lines){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t}=q;
    b(0,y+1.519,0,1.281,1.696,.098,'metal','#4c595c',true);
    b(0,y+1.523,.058,1.177,1.603,.021,'inside','#e4e2d6');
    b(0,y+2.141,.074,1.181,.375,.019,'pearl',universityTeal);
    t(main,0,y+2.145,.088,.991,.193,'#fff5e2',0,{px:43});
    for(let j=0;j<lines.length;j++){
      const h=y+1.846-1.114*(j+.5)/lines.length;
      t(lines[j],0,h,.074,1.068,.172,'#344448',0,{px:38,weight:520});
      if(j+1<lines.length)b(0,h-.109,.079,1.053,.005,.006,'metal','#9fa4a0');
    }
  }
  function officePrinter(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,pt}=q;
    const body='#dddeda',side='#303b3e';
    b(0,y+.431,0,.683,.809,.76,'inside',body,true);
    for(let j=0;j<3;j++){
      const h=y+.177+j*.236;
      b(0,h,.386,.613,.224,.031,'metal','#8e9593');
      b(0,h,.406,.596,.212,.018,'inside','#e8e9e3');
      b(0,h+.049,.421,.184,.031,.013,'metal','#7e8584');
    }
    b(0,y+.847,.117,.716,.031,.691,'metal',side,true);
    b(0,y+.969,-.238,.701,.219,.315,'inside',side,true);
    b(-.285,y+.969,.059,.124,.248,.611,'inside',body,true);
    b(0,y+1.181,0,.746,.191,.733,'inside',body,true);
    b(0,y+1.311,0,.709,.053,.714,'metal',side);
    b(.138,y+1.381,-.047,.425,.123,.562,'inside','#ced2d1');
    b(-.153,y+1.422,.342,.389,.259,.09,'metal',side,false,0,-.253);
    b(-.153,y+1.437,.394,.33,.208,.019,'screen','#275f8d',false,0,-.253);
    t('自助打印',-.153,y+1.465,.439,.288,.071,'#ffffff',0,{px:25});
    b(.107,y+1.194,.377,.036,.044,.016,'light','#65da72');
    const copies=looseObject({name:'打印资料',center:pt(.014,y+.881,.248),size:[.211,.022,.296],mass:.113,radius:.168,yaw:q.yaw,draw:(add,b)=>{
      b(0,0,0,.21,.021,.293,'#f7f8f5');
      b(0,.011,-.099,.151,.001,.019,'#36576a');
      for(let j=0;j<11;j++)b(-.011,.0115,-.06+j*.013,.129+Math.sin(j)*.014,.0009,.0027,'#7f8a8b');
    }});copies.enabled=false;copies.mesh.visible=false;
    interact.push({pos:world(pt(-.112,y+1.317,.403)),label:'打印一份资料',reach:1.878,when:()=>!copies.enabled,action(){
      copies.enabled=true;copies.mesh.visible=true;copies.reset?.();return '打印完成，资料在出纸口';
    }});
  }
  function cardTerminal(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,pt}=q;
    b(0,y+.818,0,.565,1.603,.335,'metal','#778a98',true);
    b(0,y+.471,.189,.56,.852,.083,'pearl','#d1d6d6');
    b(0,y+.067,0,.669,.137,.496,'metal','#44515d');
    b(0,y+1.449,.181,.612,.615,.142,'metal','#3d5063');
    b(0,y+1.366,.261,.519,.303,.026,'screen','#285a78');
    t('校园一卡通',0,y+1.636,.259,.522,.092,'#fffaf0',0,{px:32});
    t('自助圈存',0,y+1.407,.28,.411,.086,'#ffffff',0,{px:31});
    t('CAMPUS CARD',0,y+1.321,.28,.336,.043,'#dbe7f0',0,{px:19});
    b(0,y+1.044,.273,.605,.117,.272,'metal','#ccd0cb');
    b(-.11,y+1.108,.284,.244,.024,.213,'metal','#253e4c');
    for(let j=0;j<12;j++)b(.07+(j%3)*.046,y+1.112,.197+Math.floor(j/3)*.049,.035,.015,.037,'metal','#637681');
    const hint=new T.Group();getZone(zone).add(hint);hint.position.set(...pt(-.111,y+1.131,.289));hint.rotation.y=q.yaw;
    instancePieces('box','pearl',[[0,0,0,.097,.008,.072,'#f5c981'],[0,.005,.017,.095,.003,.009,'#369dc6']],hint);
    hint.visible=false;
    let read=0;
    interact.push({pos:world(pt(0,y+1.218,.304)),label:'演示校园卡读卡',reach:1.627,
      action(){read=3.2;hint.visible=true;return '读卡灯亮起';}});
    animations.push(dt=>{if(read>0){read-=dt;hint.visible=read>0;}});
  }
  function laundry(f,x0,x1,z0,z1,y,h,side=1){
    const {b,t,p,w,pt}=f,c=(x0+x1)/2,W=x1-x0;
    const front=side>0?z1:z0,back=side>0?z0:z1,turn=side>0?0:PI;
    const q=frame(f.p(c,back),f.yaw+turn);
    w(x0,z0,x0,z1,y,h,.143,'inside',chalk);
    w(x1,z0,x1,z1,y,h,.143,'inside',chalk);
    frostedRoom(p(x0,front),p(x1,front),y,h,W/2,2.047,'洗衣房',{frost:.791,sub:'LAUNDRY'});
    flat(f.r(x0,z0,x1,z1),y+.009,'tiles','#becfce');
    const n=Math.max(3,Math.floor((W-.713)/.894));
    const drying=side===1;
    for(let j=0;j<n;j++){
      const u=(j-(n-1)/2)*.883;
      washer(q,u,y,.611,j,0,j===n-2);
      if(j>n*.48&&drying)washer(q,u,y+1.148,.615,j,1,j===n-2);
    }
    const d=Math.abs(z1-z0);
    q.b(0,y+.074,.613,n*.883+.183,.143,1.073,'clad','#aeaca4');
    q.b(0,y+1.995,.113,n*.883+.109,.065,.086,'metal','#afb4af');
    for(const dx of [-1,1]){
      q.b(dx*(W*.5-.641),y+.953,d-1.369,1.017,.051,2.068,'inside',chalk,true);
      for(const u of [-.386,.386])q.b(dx*(W*.5-.641)+u,y+.477,d-1.375,.055,.936,1.891,'metal','#a9b3b0');
    }
    const x=-(W*.5-1.001),z=d-1.276;
    for(let j=0;j<6;j++)q.s('seat',x,y+.997+j*.056,z,.388,.069,.517,'cloth',pick(dressing),.047*j);
    const q0=q.pt(.011,y,d*.53);
    shadow(...q0,W,d-.193,q.yaw,.21);
    downlightGrid(f,x0,z0,W,d,h,3,2,{square:true,pitch:1.073,warm:.219});
  }
  function washer(f,x,y,z,n,top,active){
    const {b,s,t,pt}=f,center=top?.518:.612;
    const body=top?'#d1d8d8':'#f0f1ea';
    b(x,y+center,z,.795,1.045,.835,'inside',body,true);
    b(x,y+center+.408,z+.429,.774,.194,.035,'metal','#53616a');
    b(x+.215,y+center+.412,z+.451,.238,.119,.016,'screen','#41667b');
    t(String(n+1).padStart(2,'0'),x-.214,y+center+.403,z+.452,.142,.089,'#f7f7ef',0,{px:24});
    const c=y+center-.046;
    s('cyl20',x,c,z+.431,.322,.086,.322,'aluminium','#53595f',0,PI*.5);
    s('cyl20',x,c,z+.482,.29,.039,.29,'metal','#a7b1b5',0,PI*.5);
    s('cyl20',x,c,z+.505,.256,.01,.256,'vision','#2c3a43',0,PI*.5);
    s('cyl20',x,c,z+.555,.252,.012,.252,'bluepane','#627783',0,PI*.5);
    b(x+.267,c,z+.539,.071,.204,.054,'metal','#677077');
    for(const side of [-1,1])b(x+side*.297,y+center-.517,z+.293,.065,.056,.07,'metal','#494e50');
    if(active){
      const holder=new T.Group(),drum=new T.Group();holder.rotation.y=f.yaw;holder.position.set(...pt(x,c,z+.534));getZone(zone).add(holder);holder.add(drum);
      const pieces=seq(11,(t,k)=>[.128*Math.sin(t*TAU),.122*Math.cos(t*TAU),.007*Math.sin(k),.11,.136,.029,pick(dressing),.114,.014,k*.7]);
      instancePieces('seat','cloth',pieces,drum);
      let mode=0,speed=0,dt0=0;
      const what=top?'烘干机':'洗衣机';
      interact.push({pos:world(pt(x,c+.256,z+.576)),reach:1.721,label:()=>mode?'停止'+what:'启动'+what,action(){
        mode=mode?0:1;dt0=0;return what+(mode?'已启动':'已停止');
      }});
      animations.push((dt,time)=>{
        if(!mode&&speed<.007)return;
        dt0+=dt;if(dt0>34)mode=0;
        speed=lerp(speed,mode?(top?4.4:8.7):0,1-Math.exp(-dt*1.477));
        drum.rotation.z=(drum.rotation.z+dt*speed)%TAU;
      });
    }
  }
  function welcomeDesk(f,x,z,y,turn,caption){
    const q=frame(f.p(x,z),f.yaw+turn),{p,pt,b,t}=q;
    if(['学生服务台','书院服务台','公寓服务','书院服务'].includes(caption)){
      staffAt(q,.947,-1.072,y,'guide',caption.endsWith('台')?1:5,.99,-.132);
    }
    b(0,y+.472,0,2.875,.896,.912,'parquet','#c88c52',true);
    b(0,y+.067,0,2.912,.115,.936,'metal','#a8aaa1');
    b(0,y+.953,0,3.082,.074,1.029,'clad','#e5e0d3',true);
    postures.rectangle(...q.p(0,0),q.yaw,3.082,1.029,y+.916,y+.99);
    b(.926,y+1.118,.336,.91,.319,.231,'oak','#c69158',true);
    b(.926,y+1.309,.358,1.038,.073,.427,'inside','#f2f0e8',true);
    t(caption,0,y+.582,.467,2.469,.323,'#fff9e9',0,{px:43,depth:.019});
    for(const a of [-.782,.243]){
      b(a,y+1.027,-.147,.289,.051,.218,'metal','#30383c');
      b(a,y+1.172,-.147,.068,.281,.054,'metal','#434747');
      b(a,y+1.333,-.139,.552,.326,.075,'metal','#293234');
      b(a,y+1.333,-.182,.52,.289,.016,'screen','#33698c');
      b(a,y+1.126,.129,.34,.244,.021,'paper','#f0e7d1',false,0,-.035);
      t('服务台',a,y+1.164,.151,.266,.087,'#963814',0,{px:24});
      workChair(q,a,-1.207,y,PI,'#326b6a','坐在服务台后');
    }
    b(-1.271,y+1.072,.186,.093,.151,.085,'pearl','#e7e9e4');
    b(-1.269,y+1.171,.189,.064,.059,.037,'inside','#a9b4ae');
  }
  function workshop(f,a,d,z0,z1,y,h,{direction=1,caption='共享学习室',n=2,m=2}={}){
    const X=(a+d)/2,Z=(z0+z1)/2,W=d-a,D=z1-z0;
    const q=frame(f.p(X,Z),f.yaw+(direction<0?PI:0));
    const {p,pt,b,t}=q;
    flat(f.r(a,z0,d,z1),y+.004,'floor','#d5cec0');
    for(let i=0;i<n;i++){
      const w=Math.min(2.676,W/n-1.086);
      const u=W*((i+.5)/n-.5);
      for(let j=0;j<m;j++){
        const v=D*(.904*(j+.5)/m-.466),n=Math.max(1,Math.floor(w/.84));
        table(...pt(u,y,v),q.yaw,w,1.215,{wood:true,screen:false,color:'#e5bb81',leg:'#ddddda'});
        for(let k=0;k<n;k++)for(const s of [-1,1]){
          const x=u+w*((k+.5)/n-.5);
          chair(...pt(x,y,v+s*.934),q.yaw+(s<0?PI:0),{type:'pc',cushion:pick(['#267677','#875b45','#788586']),frame:'#b0b4b4',label:'在自习桌学习'});
          if(random()<.24){
            b(x,y+.772,v+s*.321,.339,.027,.22,'aluminium','#858c8e');
            b(x,y+.87,v+s*.203,.341,.207,.024,'metal','#3d494e',false,0,-s*.132);
            b(x,y+.873,v+s*.216,.318,.183,.011,'screen','#3b5a80',false,0,-s*.132);
          }else if(random()<.331){
            b(x,y+.768,v+s*.331,.193,.023,.243,'paper',pick(dressing),false,.081);
          }
        }
      }
    }
    downlightGrid(f,a,z0,W,D,h,Math.max(2,n*2),Math.max(2,m),{square:true,pitch:1.059,warm:.134});
  }

  // The three high-rise residences. Clear dimensions of the two long halls
  // on the ground floor of 11 give approximately 266 and 278 square metres.
  function approach(f,x,z,y,w,side=1,L=1.182){
    const a=f.p(x,z+L*side),d=f.p(x,z-.042*side),h=terrain(a,y-.087);
    walkBand(a,d,h+.023,y+.009,w,{depth:.075,rails:0,key:'paving',col:'#c7c2b9'});
  }
  function boardNumber(f,x,z,y,turn){
    const q=frame(f.p(x,z),f.yaw+turn);
    q.b(0,y,0,.814,1.201,.088,'pearl','#b85d2e');
    q.t(String(f.i),0,y+.151,.054,.711,.634,'#fff7dc',0,{px:84,weight:550});
    q.t('学生宿舍',0,y-.291,.054,.691,.18,'#f4ecdf',0,{px:36});
    q.t('RESIDENCE',0,y-.463,.054,.574,.084,'#fff9e7',0,{px:28});
  }
  function whiteFrame(f,a,d,z,y,h,sign,n,{span=.973,extra=.268,low=.184,col=chalk,open=false}={}){
    const c=(a+d)/2,W=d-a;
    if(!open)facade(f.p(a,z),f.p(d,z),y,h,{bars:[.896,h-y-.87],sill:low,bays:n,depth:.153,col:'#36484f',stile:.083,pane:'courtGlass',glaze:'#829dad',opening:4,blind:0});
    for(let j=0;j<=n;j++){
      const x=lerp(a,d,j/n);
      f.b(x,(y+h)/2,z+sign*extra*.49,j>0&&j<n?.15:.227,h-y,extra+.191,'clad',col,open);
    }
    f.b(c,y+.051,z+sign*extra*.5,W+.289,.103,extra+.282,'clad',col);
  }
  function serviceSpine(f){
    const {b,t,p,w,r,post,i}=f;
    const l=typology[i].x0+.067,d=typology[i].x1-.067,z=-7.174,Z=7.119;
    const y=floorY(i),mid=floorY(i,2),roof=floorY(i,3);
    const {voids}=gridSpec(f);
    const x0=i===11?-6.995:-8.327,x1=i===11?6.151:8.27;
    slab(r(l-.059,z-.291,d+.061,Z+.271),y,.483,'lobby','#e6ddce','stone','#a9a598');
    slab(r(l-.157,z-.342,d+.161,Z+.339),mid,.297,'tiles','#dbd5c4','ceiling','#dfdfd9',voids,true,'clad','#e2dfd5');
    const slabAbove=r(l-.185,z-.439,d+.162,Z+.51);
    rim(slabAbove,roof-.475,roof-.079,'clad','#e7e3d7');
    flat(slabAbove,roof-.475,'inside',chalk,voids,false,true);
    for(const a of [l,d]){
      w(a,z,a,Z,y-.14,roof-.175,.267,'clad',endTile);
      const dir=a>0?1:-1;
      for(const v of [-3.193,-2.419,-1.611,-1.004]){
        b(a+dir*.142,(y+roof)/2,v,.097,roof-y-.396,.251,'vision','#415c66');
        for(const k of [y+1.216,y+3.848,mid+.783,mid+2.177])b(a+dir*.185,k,v,.052,.046,.27,'metal','#b9b8b3');
      }
    }
    // Windows are inset from the precast frame and the slab edge.
    for(const sign of [-1,1]){
      const v=sign>0?Z:z,outer=v+sign*.344;
      b(.011,mid-.328,outer,d-l+.237,.56,.448,'clad','#e1ded2');
      b(0,roof-.438,outer,d-l+.31,.347,.487,'clad',chalk);
      for(const [a,e]of [[l,-26.053],[26.118,d]]){
        if(sign>0){
          tradeCurtain(p(a,v),p(e,v),y,mid-.312,{x:(e-a)/2,w:2.153});
          approach(f,(a+e)/2,v,y,e-a-.074);
        }else{
          w(a,v,e,v,y-.097,mid-.313,.239,'clad',chalk);
          for(const x of [a+.589,e-.634]){
            b(x,y+2.326,v-.152,.423,3.13,.13,'vision','#596770');
            b(x,y+2.937,v-.231,.426,.073,.058,'metal','#555e61');
          }
        }
        w(a,v,e,v,mid-.327,roof-.193,.245,'clad',chalk);
        for(const x of [a+.469,e-.571])b(x,mid+1.591,v+sign*.166,.268,2.118,.143,'vision','#89989d');
      }
      for(const [a,e]of [[-26.053,x0],[x1,26.118]]){
        whiteFrame(f,a,e,v,y,mid-.315,sign,Math.round((e-a)/1.543),{extra:.364,open:i===12&&sign===1});
        whiteFrame(f,a,e,v,mid,roof-.374,sign,Math.round((e-a)/1.57),{extra:.225,low:.419});
      }
      if(i===11){
        const entry=sign>0?.028:-4.253;
        tradeCurtain(p(x0,v),p(x1,v),y,mid-.325,{x:entry-x0,w:sign>0?3.056:2.712,label:sign>0?'11 栋大堂南门':'11 栋大堂北门'});
        approach(f,entry,v,y,sign>0?5.18:4.758,sign);
        tradeCurtain(p(x0,v),p(x1,v),mid,roof-.325,{x:entry-x0,w:sign>0?3.109:2.755});
      }else{
        const entry=-4.617;
        whiteFrame(f,x0,entry-2.111,v,y,mid-.321,sign,2,{extra:.389});
        whiteFrame(f,entry+2.109,x1,v,y,mid-.321,sign,7,{extra:.408,open:sign>0});
        approach(f,entry,v,y,4.226,sign,1.352);
        tradeCurtain(p(x0,v),p(x1,v),mid,roof-.325,{x:(sign>0?3.677:-4.492)-x0,w:sign>0?3.012:2.619});
      }
      for(const x of [x0,x1,-26.073,26.112]){
        post(x,v+sign*.071,y-.138,mid-.103,.364,.537,chkStone);
        post(x,v+sign*.063,mid,roof-.302,.264,.435,chkStone);
      }
      const step=sign>0?(i===11?0:3.694):-4.427;
      const width=i===11?5.89:4.71;
      b(step,mid-.851,v+sign*.331,width,.577,.307,'clad','#d8d2c4');
      t('学生宿舍  '+i+'  栋',step,mid-.858,v+sign*.504,width-.387,.397,'#384e55',sign>0?0:PI,{sub:'STUDENT RESIDENCE  '+i,px:80,weight:650,depth:.032});
    }
    // North terraces have a clear glass return over the sheltered entrance.
    const ax=i===11?-9.316:-11.942,bx=i===11?.737:.562;
    const porch=r(ax,-9.446,bx,z-.166);
    slab(porch,mid+.014,.413,'floor','#c1bcb1','inside',chalk,[],true,'clad',chkStone);
    for(const [u,v,x,V]of [[ax,-7.122,ax,-9.368],[ax,-9.368,bx,-9.368],[bx,-9.368,bx,-7.115]])
      balustrade(p(u,v),p(x,V),mid+.014,mid+.014,1.119,{pitch:1.206,glass:'#91afba',rail:'#78868c'});
    for(const x of [ax+.447,bx-.471]){
      b(x,mid-.544,-8.376,.211,.327,2.291,'clad','#d4d5cc');
      post(x,-7.423,y,mid-.424,.304,.533);
    }
    for(const h of [mid-.329,roof-.497]){
      downlightGrid(f,x0,z,x1-x0,Z-z,h,5,5,{warm:.173});
      for(const [x,v]of [[-4.993,-3.587],[1.932,3.614],[-17.326,.003],[15.923,.03]])cassette(f,x,h,v);
      for(const v of [-1.151,1.146])for(const x of [x0,x1])b(x,h-.015,v,.312,.04,.311,'inside','#eceae1');
    }
    if(i===11){
      parkBikes(f,-15.632,-9.14,8,0,.864);
      infoPanel(f,5.991,-2.766,y,-PI*.5,'11 栋',['3–17 F   学生公寓','2 F   书院办公室','2 F   学习区 · 洗衣房','1 F   101 · 102 活动室']);
      planterBox(f,9.871,8.419,y-.081,5.824,1.081,{fill:.686,h:.284});
      planterBox(f,-15.738,8.47,y-.081,6.137,1.071,{fill:.763,h:.266});
      f.snow('11 栋 · 书院门厅',-.221,y,5.614,1.16,y+1.481,-3.778);
    }else{
      parkBikes(f,19.37,-8.985,5,0,.937);
      planterBox(f,6.815,-8.491,y-.079,8.241,.962,{fill:.534,h:.201,green:4,stone:'#7a8585'});
      infoPanel(f,-.156,1.62,y,PI,'12 栋',['3–18 F   学生公寓','2 F   交流学习区','1 F   架空层']);
    }
    for(const g of [y,mid]){
      for(const x of [-27.598,27.628]){
        for(const v of [.589,4.831])troffer(f,x,g===y?mid-.327:roof-.504,v,.893,.145);
        exitSign(p(x,-.776),g+2.281,f.yaw);
      }
    }
  }
  const chkStone='#ede9dd';
  function studentOffice(f){
    const {i,p,r,w,b,t,pt}=f,y=floorY(i,2),h=floorY(i,3)-.491;
    const z0=-7.033,z1=7.004,x0=-26.002,divider=-7.147;
    w(x0,z0,x0,-1.108,y,h,.177,'inside',chalk);
    w(x0,1.126,x0,z1,y,h,.172,'inside',chalk);
    const office=(a,d,west,doorway)=>{
      const near=west?-1.106:1.113,far=west?z0:z1,span=d-a;
      const start=west?p(a,near):p(d,near),end=west?p(d,near):p(a,near);
      if(doorway){
        frostedRoom(start,end,y,h,span*.5,1.863,'书院办公室',{frost:1.215,sub:'COLLEGE OFFICE'});
      }else{
        facade(start,end,y,h,{bars:[.93,2.093],bays:4,sill:.109,pane:'courtGlass',privacy:1.419});
        t('书院办公室',(a+d)/2,y+2.103,near+(west?.074:-.074),1.084,.204,'#fffdf1',west?0:PI,{bg:universityTeal,px:42});
      }
      w(d,near,d,far,y,h,.167,'inside',chalk);
      for(const u of [a+.615,d-.963]){
        const v=lerp(near,far,.83);
        b(u,y+1.047,v,1.088,2.061,.421,'oak','#b38b67',true);
        for(let j=0;j<3;j++)b(u-.342+j*.332,y+1.087,v+(west?.221:-.221),.321,1.882,.027,'inside','#cccfc7');
      }
      for(let j=0;j<2;j++){
        const x=a+span*(.277+.464*j),v=lerp(near,far,.466);
        table(...pt(x,y,v),f.yaw,1.846,.848,{wood:true,leg:'#a49b8d',color:'#d3b37b'});
        workChair(f,x,v+(west?-.898:.897),y,west?PI:0,'#406a72','坐在办公室内');
        b(x,y+1.077,v,.61,.349,.043,'metal','#353b3f',true);
        b(x,y+.861,v,.059,.207,.053,'metal','#777a78');
        b(x,y+1.073,v+(west?-.026:.026),.576,.316,.013,'screen','#547889');
      }
      downlightGrid(f,a,Math.min(near,far),span,Math.abs(near-far),h,2,2,{square:true,pitch:1.147,warm:.224});
    };
    const width=(divider-x0)/3;
    for(let n=0;n<3;n++)office(x0+n*width,x0+(n+1)*width,true,n===2);
    office(x0+2*width,divider,false,false);
    frostedRoom(p(x0+2*width,1.116),p(x0,1.116),y,h,2.361,2.092,'209 会议室',{frost:1.219,sub:'MEETING ROOM'});
    w(x0+2*width,1.12,x0+2*width,z1,y,h,.166,'inside',chalk);
    const x=x0+width;
    flat(r(x0,1.146,x0+2*width,z1),y+.006,'carpet','#8e908b');
    table(...pt(x,y,4.084),f.yaw,7.942,1.554,{color:'#c6a379',wood:true,leg:'#725b45'});
    for(let j=0;j<9;j++)for(const d of [-1,1])workChair(f,x+(j-4)*.868,4.084+d*1.183,y,d>0?0:PI,'#405866','坐在 209 会议室');
    b(x0+.189,y+1.523,4.074,.14,1.538,2.874,'metal','#252f34');
    b(x0+.269,y+1.522,4.074,.039,1.423,2.739,'screen','#33506b');
    t('209 会议室',x0+.293,y+1.486,4.076,1.833,.364,'#e4f2ff',PI*.5,{sub:'SUSTech',px:55});
    downlightGrid(f,x0,1.168,width*2,5.827,h,4,2,{square:true,pitch:1.389,warm:.149});
    for(let j=0;j<7;j++)troffer(f,x0+1.339+j*2.616,h,.059,1.153,.142);
  }
  function tower11Life(f){
    const {p,pt,w,b,t,post}=f,y=floorY(11,1),mid=deck11,h=floorY(11,3)-.485;
    activityHall(f,-1,-26.103,-6.995,'101',{width:13.918,mode:0});
    activityHall(f,1,6.151,26.095,'102',{width:13.941,mode:1,title:'书院联欢'});
    welcomeDesk(f,3.771,4.381,y,-PI*.5,'书院服务台');
    planter(...pt(4.834,y,1.829),.329,19);
    planter(...pt(-6.165,y,-6.298),.381,23);
    studentOffice(f);
    laundry(f,17.211,26.055,-6.981,-1.347,mid,h);
    frostedRoom(p(26.035,1.359),p(7.341,1.359),mid,h,9.349,2.484,'学习区',{sub:'STUDY AREA'});
    w(7.347,1.355,7.346,7.011,mid,h,.145,'inside',chalk);
    w(26.035,1.355,26.036,7.011,mid,h,.144,'inside',chalk);
    workshop(f,7.45,25.91,1.434,7.012,mid,h,{direction:-1,n:4,m:1});
    skyLounge(f,11.623,-4.226,mid,8.312,5.439);
    timberCeiling(f,11.691,-4.219,8.191,5.61,h-.111,.01);
    for(let j=0;j<3;j++)troffer(f,11.635,h-.171,-6.272+j*1.923,2.916,.09);
    for(let j=0;j<7;j++)troffer(f,6.577+j*3.027,h,.016,1.414,.136);
    officePrinter(f,-6.338,2.277,mid,PI*.5);
    cardTerminal(f,-6.61,3.887,mid,PI*.5);
    planter(...pt(-6.55,mid,5.967),.286,15);
    infoPanel(f,5.641,5.032,mid,-PI*.5,'2F',['←  209 会议室','←  书院办公室','→  学习区','→  洗衣房']);
    lightAt(f,.136,mid-.887,1.434,0xffe1b7,12.121,7.155);
  }
  function tower12Life(f){
    const {i,p,pt,b,w,post,t}=f,y=floorY(i),mid=deck12,h=floorY(i,3)-.496;
    // This storey is a through arcade. Services remain exposed over the bays.
    for(let side of [-1,1]){
      const secret=side<0?-19.813:19.813;
      for(const z of [-3.433,3.434]){
        for(let j=0;j<3;j++){
          const x=side*(7.011+7.177*j);
          if(!(j===2&&z<0))post(x,z,y,mid-.312,.696,.686,chkStone);
        }
      }
      for(let k=0;k<3;k++){
        const v=(-2.463-k*.275)*side;
        const a=6.023*side,d=28.373*side;
        const h0=mid-.824-k*.103;
        bar(pt(a,h0,v),pt(d,h0,v),k===0?.096:.068,'metal',k===1?'#a03a2d':'#81888a',7);
        for(let s=0;s<6;s++){
          const x=side*(6.677+s*3.731);
          b(x,h0+.207,v,.028,.561,.028,'metal','#58616a');
          b(x,h0-.114,v,.082,.044,.321,'metal','#6c7271');
        }
      }
      for(let j=0;j<4;j++){
        const x=side*(8.085+4.713*j);
        b(x,mid-.517,.007,.326,.423,13.962,'inside',chalk);
        b(x,mid-.807,.139,.228,.11,.336,'metal','#374047');
        b(x,mid-.871,.139,.187,.035,.293,'light','#ffe7c4');
      }
      for(let j=0;j<4;j++){
        const x=side*(9.178+j*4.633),z=side<0?4.896:-4.476;
        if(side>0&&j===3)continue;
        eventTable(f,x,z,y,side<0?PI:0,2,false,false,'在架空层休息');
      }
      const x=side*(side<0?13.933:12.873);
      seatWall(f,x-3.826,-.491,x+3.83,-.491,y,{turn:side<0?0:PI});
      for(let j=0;j<3;j++)troffer(f,x+(j-1)*3.078,mid-.377,side*4.977,1.349,.151);
    }
    welcomeDesk(f,4.412,4.549,y,-PI*.5,'学生服务台');
    for(const x of [-26.854,26.566])planter(...pt(x,y,5.885),.42,15);
    laundry(f,-20.53,-11.179,-6.91,-1.203,mid,h);
    frostedRoom(p(-8.113,1.313),p(-25.704,1.313),mid,h,8.077,2.52,'交流学习室',{sub:'STUDENT LOUNGE'});
    for(const X of [-25.711,-8.112])w(X,1.312,X,6.951,mid,h,.159,'inside',chalk);
    workshop(f,-25.689,-8.196,1.424,6.953,mid,h,{direction:-1,n:4,m:1});
    skyLounge(f,10.837,-4.061,mid,8.475,5.633);
    for(const x of [10.318,17.517,24.18]){
      const q=frame(p(x,4.17),f.yaw+PI);
      skyLounge(f,x,4.01,mid,5.486,4.893,true);
    }
    for(const x of [-22,-15,-7,8,15,22])for(const v of [.117,4.441])troffer(f,x,h,v,1.764,.188);
    for(let j=0;j<3;j++){
      const x=15.927+j*1.625;
      b(x,mid+1.193,-6.533,1.592,2.383,.88,'oak','#966b44',true);
      for(let l=0;l<4;l++)b(x,mid+.457+l*.492,-6.071,1.556,.038,.34,'inside','#ddd9cd');
    }
  }

  function supplyDuct(f,path,z,width,depth){
    // A folded sheet-metal duct. The turn is divided into mitred panels. The
    // perimeter seams are separate, slightly darker raised metal straps.
    const {pt}=f;
    const span=(j,k)=>{
      const u=unit(path[Math.max(0,j-1)],path[Math.min(j+1,path.length-1)]);
      const v=left(u),q=offset(path[j],v,k*width*.5);
      return q;
    };
    const panel=j=>{
      const a=span(j,-1),b=span(j,1);
      return [pt(...a,z-depth*.5),pt(...b,z-depth*.5),pt(...b,z+depth*.5),pt(...a,z+depth*.5)];
    };
    for(let j=0;j<path.length;j++){
      const a=panel(j);
      for(let k=0;k<4;k++)beam(a[k],a[(k+1)%4],.027,.031,'metal','#677778');
      if(!j)continue;
      const b=panel(j-1);
      for(let k=0;k<4;k++){
        const m=(k+1)%4;
        quad('aluminium',tint('#a5b7b7',j%2?.936:1.036),b[k],b[m],a[m],a[k],IDENTITY_UV,[.883,.953,1,.976]);
      }
      if(len(path[j],path[j-1])>.819){
        beam(a[0],b[1],.013,.018,'metal','#b7c5c1');
        beam(a[1],b[0],.013,.018,'metal','#b7c5c1');
      }
    }
  }
  function pipeConnection(f,x,z,y,count=3){
    const {p,b,s,pt}=f;
    for(let j=0;j<count;j++){
      const a=x+j*.649,h=y+.836;
      const q=p(a,z);
      cylinder(q[0],y+.414,q[1],.073,.826,'metal','#aa322e',true,9);
      cylinder(q[0],h,q[1],.097,.225,'pearl','#b3322d',false,10);
      cylinder(q[0],h+.126,q[1],.041,.071,'metal','#8e4038',false,8);
      for(const k of [-1,1]){
        b(a+k*.102,h-.079,z,.121,.113,.112,'metal','#b6342e');
        b(a+k*.17,h-.081,z,.034,.143,.142,'metal','#852a23');
      }
      s('cyl10',a,h-.031,z-.117,.072,.197,.072,'metal','#b0332d',0,PI*.5);
      s('cyl10',a,h-.031,z-.214,.077,.029,.077,'metal','#d39160',0,PI*.5);
      cylinder(q[0],y+.039,q[1],.114,.079,'metal','#813026',false,10);
    }
  }
  function pinkBranches(f,x,z,g){
    const {pt}=f,root=pt(x,g,z);
    const bark='#756259';
    bar(root,pt(x-.164,g+2.152,z+.147),.116,'oak',bark,8);
    f.c(x-.071,g+1.102,z+.068,.268,2.212,.273);
    for(let j=0;j<8;j++){
      const a=j*2.399,reach=rand(1.254,2.472);
      const u=reach*Math.cos(a),v=reach*Math.sin(a);
      const h=g+rand(2.69,4.238);
      const elbow=pt(x+u*.412,h-.425,z+v*.423);
      const A=pt(x-.121,g+1.789+rand(-.15,.23),z+.12);
      bar(A,elbow,.049,'oak',bark,6);
      for(let k=0;k<5;k++){
        const end=pt(x+u+rand(-.729,.734),h+rand(-.109,.491),z+v+rand(-.711,.73));
        const tip=V(...end).sub(V(...elbow)).multiplyScalar(.352).add(V(...elbow)).add(V(0,.194,0)).toArray();
        bar(elbow,tip,.024,'oak',bark,5);
        bar(tip,end,.014,'oak','#745e55',5);
        for(let s=0;s<9;s++){
          const v=mix3(tip,end,(s+.5)/9);
          const size=rand(.108,.213),col=pick(['#d18b97','#e6b9bb','#e3acb5','#cc8497','#ffc7cc','#df9caa']);
          stamp('morsel','inside',col,v[0]+rand(-.18,.17),v[1]-rand(-.063,.151),v[2]+rand(-.169,.138),size,size*.775,size*1.064,a,.832*k,rand(-2.7,1));
        }
      }
    }
    for(let j=0;j<52;j++){
      const u=x+rand(-2.151,2.188),v=z+rand(-2.097,2.018);
      const k=terrain(f.p(u,v),g);
      f.b(u,k+.008,v,.035,.003,.019,'inside',pick(['#f6b1b8','#d6a3a9','#c9768d']),false,rand(-3.1,3.1));
    }
  }
  function towerTen(f){
    const {p,b,t,r,w,pt,post}=f,y=floorY(10,1),h=deck10;
    const z0=-7.128,z1=7.071,x0=-24.651,x1=24.651;
    const panel='#e3dbc7',top=h-.236;
    const ring=r(x0-.117,z0-.173,x1+.116,z1+.132);
    flat(r(-1.5,-7.2,1.5,7.2),h-.197,'inside','#e4e4dd',[],false,true);
    slab(ring,y,.478,'lobby','#c0b9ab','inside',panel);
    w(x0,z0,x0,z1,y-.472,h-.123,.256,'clad',panel);
    w(x1,z0,x1,z1,y-.472,h-.123,.256,'clad',panel);
    for(const x of [x0,x1]){
      for(let j=0;j<4;j++){
        const v=1.846+j*.981;
        b(x+Math.sign(x)*.166,y+2.315,v,.127,3.993,.597,'vision','#476069');
        b(x+Math.sign(x)*.222,y+2.101,v,.047,.073,.628,'metal','#6c7d83');
      }
    }
    // The western undercroft contains the exposed stair next to the court.
    for(const [a,d,z]of [[x0,-23.51,z0],[-19.749,-19.197,z0],[-15.061,-3.889,z0],[.664,17.489,z0],[20.876,x1,z0]]){
      w(a,z,d,z,y-.297,h-.148,.361,'clad',panel);
    }
    b(.045,h-.418,z0-.038,49.564,.811,.504,'clad',panel);
    for(const [a,d]of [[-24.619,-11.537],[-7.484,19.129],[22.713,24.661]]){
      w(a,z1,d,z1,Y(39.284),h-.115,.293,'clad',panel);
    }
    w(-11.531,z1,-7.487,z1,Y(39.282),y,.343,'clad',panel);
    tradeCurtain(p(-11.536,z1),p(-7.485,z1),y,top,{x:2.016,w:2.827});
    for(const x of [-23.45,-19.79])w(x,z0,x,4.405,y-.096,top,.191,'clad',chkStone);
    stairRun(p(-21.625,-6.251),p(-21.625,4.171),y,deck10,3.422,28,2,1.207,{rails:3,col:'#c8bca8'});
    approach(f,-21.651,z0,y,3.548,-1,1.773);
    for(const [a,d,u,label]of [[-19.175,-15.047,-17.112,'10 栋北门'],[-3.885,.663,-1.612,''],[17.484,20.883,19.177,'']]){
      const v=z0+(a< -12?1.791:.074);
      if(v>z0+.3)for(const x of [a,d])w(x,z0,x,v,y,top,.188,'clad',panel);
      tradeCurtain(p(a,v),p(d,v),y,top,{x:u-a,w:Math.min(2.76,d-a-.62),label});
      approach(f,(a+d)/2,z0,y,d-a-.046,-1);
      b((a+d)/2,top-.419,z0-.619,d-a+.282,.153,1.355,'metal','#9e9d8f');
    }
    // The southern garage roof is also a short pedestrian connection.
    const p0=blocks[18].p(-18.412,-21.222),p1=blocks[18].p(-18.412,-13.466);
    walkBand(p(-9.517,6.904),p0,y+.017,Y(43.514),3.798,{rails:0,depth:.085,col:'#c8c3ba'});
    walkBand(p0,p1,Y(43.514),Y(43.516),3.79,{rails:0,depth:.136,col:'#bcb8ad'});
    // No pedestrian exit over the open ramp at the east end.
    w(19.136,z1,22.715,z1,y-.366,top,.234,'clad',panel);
    for(const x of [-13.211,-10.208,-8.513,-6.781,2.875,4.236,5.708,7.194,11.982,13.439,15.108,21.723,23.12]){
      const vent=x>1&&x<11;
      b(x,y+1.979,z0-.207,.782,3.868,.098,'vision',vent?'#414c4f':'#47636d');
      if(vent)b(x,y+1.761,z0-.261,.763,3.273,.039,'louverRail','#5b6668');
      b(x,y+3.232,z0-.255,.796,.076,.033,'metal','#69777b');
      b(x,y+1.158,z0-.259,.814,.061,.033,'metal','#69777b');
    }
    for(const x of [-21.926,-15.095,-3.579,5.267,16.763]){
      for(let j=0;j<3;j++){
        b(x+j*.921,y+2.692,z1+.193,.684,2.632,.133,'vision','#4a5b64');
        b(x+j*.921,y+2.832,z1+.261,.723,.069,.069,'metal','#768480');
      }
    }
    const spans=[[3.271,y+4.979],[3.271,y+4.346],[3.341,y+3.881],[3.56,y+3.563],[3.846,y+3.353],[4.138,y+3.279],[5.487,y+3.279],[6.759,y+3.279],[8.163,y+3.279],[9.195,y+3.279]];
    supplyDuct(f,spans,z0-.819,1.019,1.059);
    b(9.204,y+3.278,z0-.548,.638,1.039,.815,'aluminium','#a4b4b5');
    b(9.258,y+1.137,z0-.566,.768,1.486,.763,'aluminium','#b4c0bc',true);
    b(9.253,y+1.938,z0-.509,.761,.492,.709,'aluminium','#b6c0bd',false,0,-.527);
    pipeConnection(f,4.321,z0-.766,y-.085);
    pipeConnection(f,-8.036,z0-.796,y-.077,2);
    for(const x of [11.106,11.883]){
      b(x,y+.397,z0-.517,.066,.795,.074,'metal','#cc9545');
      b(x,y+.786,z0-.119,.065,.065,.83,'metal','#d9933f');
    }
    b(11.515,y+.778,z0-.53,.868,.067,.066,'metal','#cd873d');
    // Tall fins shade the equipment storey at the central circulation joint.
    for(const sign of [-1,1])for(let j=0;j<8;j++){
      const x=sign*(1.642+j*.377);
      b(x,h+1.266,-7.131,.116,2.656,.481,'metal','#727d7f');
    }
    t('10   学生宿舍',-17.051,h-.423,z0-.308,3.182,.438,'#39474b',PI,{sub:'STUDENT RESIDENCE',px:65});
    for(const X of [-23.419,-19.842])guard(p(X,-6.388),p(X,4.233),h,h,1.117);
    guard(p(-23.412,-6.359),p(-19.836,-6.359),h,h,1.132);
    // Office screening, parcel shelves and the lobby beside the lift core.
    wallDoor(p(-17.089,1.886),p(-2.249,1.886),y,top,7.223,2.614,{key:'inside',col:'#d9d3c5',sign:'学生服务',sub:'SERVICE DESK'});
    w(-17.097,1.885,-17.096,z1,y,top,.139,'inside',chkStone);
    w(-2.247,1.881,-2.246,z1,y,top,.142,'inside',chkStone);
    welcomeDesk(f,-14.187,4.44,y,PI*.5,'公寓服务');
    cardTerminal(f,-3.144,4.259,y,-PI*.5);
    for(const x of [-16.659,-12.917,-6.189]){
      b(x,y+.477,6.581,1.828,.95,.639,'oak','#ac875e',true);
      for(let k=0;k<3;k++)b(x-.589+k*.589,y+.466,6.23,.538,.875,.076,'inside','#d3d3c7');
    }
    planter(...pt(-6.774,y,2.727),.331,17);
    skyLounge(f,14.049,4.271,y,7.662,5.139,true);
    for(const x of [1.266,6.249,18.967])post(x,2.974,y,h-.231,.612,.496);
    infoPanel(f,7.603,-3.767,y,PI*.5,'10 栋',['3–25 F   学生公寓','2 F   天街 · 餐厅','1 F   服务台']);
    downlightGrid(f,-18.942,-.41,42.577,6.738,h-.209,12,3,{square:true,pitch:1.154,warm:.178});
    for(const x of [-16.464,-1.425,18.981])for(const z of [-6.961,-4.433,-2.801])troffer(f,x,h-.363,z,1.371,.166);
    parkBikes(f,-11.372,-9.524,4,0,.861);
    lightAt(f,-1.873,h-.71,-5.162,0xffddbf,19.781,7.05);
    lightAt(f,-16.917,h-.72,-6.237,0xffddb4,16.186,7.46);
    blockZone(10,'trim',()=>{for(const [x,z]of [[-5.548,-10.594],[15.162,-10.35]])pinkBranches(f,x,z,terrain(p(x,z),y-.025));});
  }

  // Block 13 stands between two grades. The south shop and the mailroom
  // face the lower road and the college faces the high courtyard to the north.
  const limestone='#e8dcc7', bronzeBlack='#3c4141';
  function shudeMark(f,x,z,y,turn=0,s=1,back=true){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,pt}=q;
    if(back)b(0,y,0,3.905*s,1.237*s,.088,'pearl','#eee9de');
    const v=back?.059:.028;
    const tone='#a22a56';
    const emblem=decal('shude.flower',228,238,(ctx,w,h)=>{
      ctx.strokeStyle='#ffffff';ctx.lineWidth=15.7;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(89,229);ctx.quadraticCurveTo(85,137,99,77);
      ctx.bezierCurveTo(119,13,80,-6,78,35);ctx.bezierCurveTo(73,75,139,115,187,108);
      ctx.bezierCurveTo(256,98,210,44,171,59);ctx.bezierCurveTo(136,72,111,108,99,136);
      ctx.bezierCurveTo(72,199,29,162,63,137);ctx.bezierCurveTo(109,103,83,56,43,54);
      ctx.bezierCurveTo(7,51,-1,88,41,107);ctx.bezierCurveTo(61,115,134,141,141,170);
      ctx.bezierCurveTo(145,192,126,218,102,205);ctx.stroke();
    });
    atlasPlane(...pt(-1.266*s,y,v),1.212*s,1.161*s,q.yaw,emblem,tone);
    const col='#3c3540';
    t('S H U D E',.504*s,y+.327*s,v,1.971*s,.246*s,col,0,{weight:820,px:35,depth:.009});
    t('C O L L E G E',.502*s,y+.02*s,v,2.386*s,.263*s,col,0,{weight:820,px:35,depth:.009});
    t('树 德 书 院',.502*s,y-.335*s,v,2.316*s,.316*s,col,0,{weight:700,px:49,depth:.017});
  }
  function tankRack(f,x,z,y,n){
    const {b,s,pt}=f;
    for(let j=0;j<n;j++){
      const left=x+j*1.392;
      b(left,y+.619,z,1.294,1.165,2.44,'metal','#858d8e',true);
      b(left,y+.595,z+1.237,1.198,1.063,.047,'metal','#bfc4bd');
      for(let k=0;k<4;k++)b(left,y+.591+.191*k,z+1.273,1.074,.044,.034,'metal','#838c8a');
      const h=y+1.957;
      s('cyl18',left,h,z,.572,2.487,.572,'aluminium','#bab9ab',0,PI*.5);
      for(const side of [-1,1]){
        s('cyl18',left,h,z+side*1.233,.593,.045,.593,'metal','#909a92',0,PI*.5);
        s('cyl18',left,h,z+side*1.273,.548,.05,.548,'aluminium','#dad9cb',0,PI*.5);
        b(left+.564*side,y+1.019,z+1.268,.052,2.031,.062,'metal','#a7a8a0');
      }
      bar(pt(left,y+2.521,z-.157),pt(left,y+2.929,z-.157),.057,'metal','#b8b6a9');
      b(left,y+2.929,z-.157,1.402,.12,.119,'metal','#a7acaa');
      f.c(left,y+1.941,z,1.293,1.541,2.514);
    }
  }
  function glassTowerEnd(f,a,d,z,low,high,n=3){
    const {p,b}=f;
    b((a+d)/2,(low+high)*.5,z-.037,d-a,high-low,.082,'vision','#486273');
    for(let j=0;j<=n;j++)b(lerp(a,d,j/n),(low+high)*.5,z-.102,.076,high-low,.115,'metal','#38444c');
    const k=Math.ceil((high-low)/1.861);
    for(let j=0;j<=k;j++)b((a+d)*.5,lerp(low,high,j/k),z-.103,d-a,.073,.113,'metal','#38444c');
    for(let j=0;j<k;j+=2)b((a+d)*.5,lerp(low,high,(j+.467)/k),z-.087,d-a-.11,(high-low)/k*.74,.019,'vision','#384750');
  }
  function hillCourtyard(f){
    const y=floorY(13),u=floorY(13,0),{b,r,p,t,pt,post}=f;
    const x0=-25.518,x1=11.472,z0=-21.613,z1=-9.154;
    slab(r(x0,z0,x1,z1),y,.274,'paving','#c6c3b8','clad',limestone,[],true,'clad',limestone);
    for(let j=0;j<3;j++)b(-7.023,y+.008,z0+.28+j*.542,36.843,.018,.132,'stone','#817e71');
    for(let j=0;j<8;j++)b(-22.761+j*4.224,y+.009,-15.077,.071,.019,9.451,'stone','#a19d94');
    approach(f,-8.294,z0,y,34.163,-1,1.736);
    // Occupied ground below the solid terrace. The west curb follows the
    // existing landscape rise so the upper walk never floats over the path.
    for(const x of [x0+.074,x1-.069])f.w(x,z0,x,z1,u-.196,y-.11,.142,'clad','#c3bcb0');
    f.w(-25.517,z0,11.463,z0,u-.197,y-.173,.152,'clad','#bfb6a6');
    for(const x of [x0+.097,x1-.114])guard(p(x,z1),p(x,x<0?-17.058:-15.284),y,y,1.094);
    const end=Y(40.313);
    stairRun(p(16.872,-17.604),p(x1,-17.604),end,y,4.598,12,2,.968,{rails:3,col:'#b8b3a6'});
    slab(r(16.872,-19.92,21.011,-15.291),end,.462,'paving','#c1beb7','stone','#c6c0b7');
    approach(f,18.978,-19.921,end,4.109,-1,2.386);
    guard(p(16.88,-15.374),p(20.995,-15.374),end,end,1.099);
    guard(p(20.945,-15.374),p(20.945,-19.852),end,end,1.096);
    for(const x of [17.019,20.856])post(x,-15.44,u,end-.224,.297,.274,'#b5b1a4');
    for(const [a,d,v]of [[-23.144,-20.011,-18.94],[6.831,10.371,-13.289]]){
      planterBox(f,(a+d)/2,v,y,d-a,.864,{h:.477,fill:1,green:5,spacing:.52});
      seatWall(f,a,v-.669,d,v-.669,y,{turn:0});
    }
    for(const [x,z]of [[-22.642,-15.667],[7.533,-16.622]])tree(p(x,z),6.73,1,.93,y);
  }
  function lower13(f){
    const {i,b,p,r,w,t,post}=f,y=floorY(i,0),h=floorY(i),top=h-.218;
    const {voids}=gridSpec(f);
    const x0=-24.906,x1=27.387,z0=-9.154,z1=9.184;
    slab(r(x0,z0,x1,z1),y,.33,'lobby','#e1dccf','stone','#bbb7af',[],true,'clad',limestone);
    slab(r(x0,z0,x1,z1),h,.218,'tiles','#e9e5d9','ceiling','#e5e4db',voids,true,'clad',limestone);
    w(x0,z0,x1,z0,y-.218,h-.128,.234,'clad',limestone);
    w(x0,z0,x0,z1,y-.251,h-.111,.233,'clad',limestone);
    w(x1,z0,x1,-.221,y-.26,h-.069,.258,'clad',limestone);
    whiteFrame(f,22.412,27.383,-.249,y,top,1,4);
    w(22.414,-.225,22.414,1.153,y,top,.173,'inside',limestone);
    // Mail counter and a separate through lobby to the stairs and lift.
    const l=-16.997,m=-12.753;
    for(const x of [x0+.293,l+.091,m-.116])post(x,8.824,y,top,.513,.731,limestone);
    w(l,1.412,l,8.783,y,top,.19,'clad',limestone);
    w(x0,1.462,l,1.462,y,top,.189,'inside','#d8d3c8');
    tradeCurtain(p(x0+.478,8.318),p(l-.092,8.318),y,top,{x:3.419,w:2.492,label:'收发室玻璃门',key:'courtGlass'});
    b(-21.055,y+3.282,8.793,7.316,.576,.132,'inside','#e3dfd6');
    t('学生宿舍 13 栋收发室',-21.048,y+3.265,8.879,4.849,.464,'#354c56',0,{sub:'CAMPUS MAILROOM',weight:640,px:57,depth:.016});
    t('B1   电梯   ↑',-14.868,y+3.257,8.712,1.986,.375,'#ffedc5',0,{bg:'#a52d2e',px:34});
    for(const x of [-20.974,-14.922])approach(f,x,z1,y,3.532);
    infoPanel(f,-24.697,-1.073,y,PI*.5,'13 栋',['2–8 F   学生公寓','1 F   树德书院','B1   收发室 · 超市']);
    w(m,z0,m,8.712,y,top,.285,'clad',limestone);
    w(11.018,z0,11.018,8.914,y,top,.234,'clad',limestone);
    const xs=[m+.094,-7.998,-3.238,1.535,6.269,10.913];
    for(let j=0;j<5;j++){
      const a=xs[j]+.357,d=xs[j+1]-.357;
      const label=j===2?'校园超市正门':j===4?'校园超市东门':null;
      tradeCurtain(p(a,7.803),p(d,7.803),y,top,{x:label?(d-a)*.5:null,w:2.712,label});
      if(label)approach(f,(a+d)*.5,z1,y,3.352);
    }
    for(let j=0;j<xs.length;j++){
      const x=xs[j];
      post(x,8.441,y,top,.746,1.236,limestone);
      b(x,y+.164,8.473,.799,.315,1.242,'stone','#a2988e');
    }
    // The 2021/22 panorama records a former tenant. Keep the dark fascia,
    // bronze lettering rails and recessed bays, labelling the current service.
    b(-.871,y+3.487,9.376,24.898,1.136,.492,'metal','#453f39');
    b(-.871,y+4.014,9.361,24.967,.074,.661,'aluminium','#554e47');
    b(-.871,y+2.921,9.435,24.911,.045,.493,'metal','#312f2f');
    for(const dir of [-1,1]){
      b(-.87+dir*9.671,y+3.377,9.631,4.871,.029,.026,'metal','#b49162');
      t(dir<0?'南 方 科 技 大 学':'二 期 生 活 区',-.846+dir*5.79,y+3.359,9.667,2.673,.297,'#fff2e3',0,{px:42,depth:.029});
    }
    t('优阅汇  校园超市',-.857,y+3.562,9.731,5.553,.671,'#fffdf2',0,{px:78,weight:820,depth:.062});
    for(const x of [-11.113,-8.983,-6.818,-4.208,-1.652,.129,2.828,4.859,7.077,9.235])b(x,y+2.876,9.361,.24,.039,.213,'light','#fff8df');
    // East end recessed turquoise entrance, windows and deep fins.
    tradeCurtain(p(11.419,8.149),p(17.891,8.149),y,top,{x:3.491,w:2.632,label:'东侧门'});
    approach(f,14.895,z1,y,3.712);
    b(14.883,y+3.271,8.744,4.337,.427,.957,'pearl','#278290');
    for(const s of [-1,1])b(14.882+2.011*s,y+1.548,8.749,.334,3.107,.902,'pearl','#198294',true);
    for(const [a,d]of [[11.196,12.438],[17.228,18.35],[18.975,26.921]])whiteFrame(f,a,d,8.389,y,top,1,Math.max(1,Math.floor((d-a)/1.245)),{extra:.764});
    facade(p(x1,8.662),p(x1,-.172),y,top,{fin:.213,bays:7});
    for(const x of [11.343,18.693,27.007])post(x,8.767,y,top,.73,.844,limestone);
    w(18.682,1.221,18.682,8.625,y,top,.143,'inside',limestone);
    wallDoor(p(18.689,1.24),p(x1,1.24),y,top,3.154,2.498,{key:'inside',col:'#e3e0d5',sign:'休息区',sub:'LOUNGE'});
    skyLounge(f,22.733,5.039,y,6.361,5.283,true);
    downlightGrid(f,11.991,1.588,14.706,6.137,top,6,2,{square:true,pitch:1.17,warm:.194});
    for(const x of [13.304,17.977,21.345,-15.027,-19.364,-23.547])for(const z of [-.136,-4.978])troffer(f,x,top,z,1.147,.193);
    for(const x of [14.875,-14.88])for(const z of [2.14,5.637,8.087])troffer(f,x,top,z,.542,.543);
    for(const x of [14.139,-16.611])lightAt(f,x,top-.38,.056,0xffe2bc,18.58,6.367);
    for(const [x,n]of [[-10.108,6],[-4.942,4],[3.884,5],[12.198,3]])parkBikes(f,x,10.96,n,.096,.873);
    parkBikes(f,10.372,12.288,5,-.094,.816);
    parkBikes(f,-8.707,12.213,6,.107,.85);
    parkBikes(f,-24.198,11.271,4,-.069,.876);
    f.snow('13 栋 · 校园超市',-.834,y-.09,15.219,-1.177,y+2.701,3.991);
  }

  // A free-standing display with an operable presentation, and the overhead
  // oak slats used in the flexible classrooms of the east-side colleges.
  function workshopScreen(f,x,z,y,turn,name,topics,width=1.977,stand=true){
    const key='stand'+f.i+Math.round(x*100),media=activityScreen(key,name,topics);
    const q=frame(f.p(x,z),f.yaw+turn),{b,pt,p}=q;
    const h=y+(stand?1.677:1.881),d=width*540/1152;
    b(0,h,0,width+.079,d+.077,.104,'metal','#313339',true);
    sheet(p(-width*.5,.055),p(width*.5,.055),h-d*.5,h+d*.5,key,'#ffffff',IDENTITY_UV);
    b(0,h-.5*d-.018,.054,.062,.011,.018,'light','#41c277');
    if(stand){
      for(const s of [-1,1]){
        const u=s*width*.328;
        b(u,y+.568,-.044,.061,1.106,.058,'metal','#384044');
        b(u,y+.086,-.057,.079,.065,.741,'metal','#4c5053');
        b(u,y+.818,-.012,.078,.832,.075,'aluminium','#afb1a9');
        for(const t of [-1,1])b(u,y+.036,t*.291-.057,.078,.065,.078,'metal','#363d3f');
      }
      b(0,y+.719,-.037,width*.698,.056,.347,'inside','#343b3e');
      q.c(0,y+.563,0,.746*width,1.145,.333);
      b(-width*.217,y+.765,.034,.134,.041,.049,'metal','#171b1b');
    }
    interact.push({pos:world(pt(.054,h,.13)),...media,reach:2.895});
  }
  function slatCanopy(f,x0,z0,x1,z1,h,warm=false){
    const {b,r}=f,D=z1-z0,W=x1-x0,N=Math.ceil(W/.166);
    flat(r(x0,z0,x1,z1),h-.007,'inside','#4d4740',[],false,true);
    for(let j=0;j<N;j++){
      const x=lerp(x0,x1,(j+.5)/N);
      b(x,h-.061,(z0+z1)*.5,.041,.107,D,'parquet',tint(warm?'#c98645':'#cb9b6c',rand(.831,1.117)));
    }
    for(let j=0;j<Math.round(D/1.673);j++)b((x0+x1)*.5,h-.027,lerp(z0,z1,(j+.5)/Math.round(D/1.673)),W,.026,.043,'metal','#54565a');
    for(let k=0;k<Math.ceil(W/2.401);k++)for(let j=0;j<Math.ceil(D/2.176);j++){
      const x=lerp(x0,x1,(k+.47)/Math.ceil(W/2.401)),z=lerp(z0,z1,(j+.517)/Math.ceil(D/2.176));
      if(!((j+k)%3))troffer(f,x,h-.123,z,1.214,.143);
      else{
        b(x,h-.116,z,.296,.055,.252,'metal','#333635');
        for(const s of [-1,1])f.s('cyl12',x+.064*s,h-.152,z,.051,.024,.051,'light','#fff7dc');
      }
    }
  }
  function dayBench(f,x,z,y,length,turn=0,col='#e59648'){
    const q=frame(f.p(x,z),f.yaw+turn),{pt,b,s}=q;
    b(0,y+.198,0,length,.393,.671,'oak','#c98e53',true);
    b(0,y+.053,0,length+.003,.098,.681,'metal','#797064');
    const n=Math.floor(length/.679);
    for(let k=0;k<n;k++){
      const u=length*((k+.5)/n-.5);
      s('seat',u,y+.442,.004,length/n-.026,.105,.656,'velvet',k%4===2?'#edb965':col);
      if(k%3===0)s('back',u,y+.677,.265,length/n-.041,.105,.426,'cloth',col,0,-1.459);
      seatMarker(...pt(u,y+.505,.024),q.yaw,'坐在软垫长凳上',y,false);
    }
  }
  function artVase(f,x,z,y,s=1,palette=0,portable=false){
    const {pt}=f;
    const flowers=[['#e0878e','#efdfca','#feadba'],['#6289d0','#b5d3e3','#e8e9ee'],['#efad35','#f57b35','#e7e3bc'],['#c486dc','#e6bab7','#d97560']][palette%4];
    const pieces=[];
    const add=(proto,u,h,v,w,a,d,col,turn=0,pitch=0,roll=0)=>pieces.push([proto,u*s,h*s,v*s,w*s,a*s,d*s,col,turn,pitch,roll]);
    add('tumbler',0,.073,0,.068,.148,.068,pick(['#a8b2a3','#ebe1d2','#e0bf9b','#e4d3b2']));
    for(let j=0;j<8;j++){
      const a=j*2.4,r=rand(.047,.111),h=rand(.108,.262),k=palette===1?.039:.035;
      const u=Math.sin(a)*r,v=Math.cos(a)*r,c=pick(flowers);
      add('box',u*.535,.127+h*.5,v*.535,.005,Math.hypot(h,r),.006,'#4d662f',a,Math.atan2(r,h));
      add('morsel',u*.83,.133+h*.416,v*.83,.024,.058,.009,'#687d39',a,.887);
      for(let l=0;l<4;l++){
        const angle=l*PI*.5+a;
        add('morsel',u+.016*Math.sin(angle),.128+h,v+.016*Math.cos(angle),k*.751,k*.923,k*.551,tint(c,.86+.12*l),angle,.774);
      }
      add('morsel',u,.148+h,v,.019,.023,.019,'#e9b349');
    }
    if(!portable){
      for(const [kind,u,h,v,w,a,d,c,t,m,r]of pieces)f.s(kind,x+u,y+h,z+v,w,a,d,'inside',c,t,m,r);
      return;
    }
    looseObject({name:'花艺作品',label:'捧起花瓶',center:pt(x,y+.207*s+.004,z),yaw:f.yaw,size:[.191*s,.413*s,.194*s],mass:.334,radius:.156,draw:add=>{
      for(const [kind,u,h,v,w,a,d,c,t,m,r]of pieces)add(kind,u,h-.207*s,v,w,a,d,c,t,m,r);
    }});
  }
  function glassShowcase(f,x,z,y,turn,W,title){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,p}=q;
    const n=Math.ceil(W/.913);
    b(0,y+1.191,-.267,W,2.376,.046,'inside','#75766c');
    q.c(0,y+1.181,0,W,2.39,.549);
    for(let j=0;j<=n;j++){
      const u=W*(j/n-.5);
      b(u,y+1.201,.014,.041,2.401,.534,'metal','#b0b9af');
      if(j===n)break;
      for(let k=0;k<5;k++){
        const xx=u+W/n*.5,h=y+.109+k*.438;
        b(xx,h,.014,W/n-.029,.034,.517,'inside','#dde0d8');
        if(k<2||Math.sin(j*k)<-.42){
          const count=4+Math.round(random()*6);
          for(let m=0;m<count;m++){
            const X=u+.103+m*.052,H=rand(.203,.381);
            b(X,h+H*.5+.02,-.054,.05,H,.288,'paper',pick(['#ddd9ce','#999aac','#688a9c','#c8a58c','#7a5b56']));
            b(X,h+.092,.094,.04,.021,.009,'paper','#f2ead5');
          }
        }else{
          const color=pick(['#ded3ae','#b5c0b3','#f0e4d4','#dbbd7d']);
          for(const s of [-1,1]){
            q.s('tumbler',xx+.166*s,h+.119,-.024,.092,.187,.092,'clad',color);
            q.s('bowl',xx+.166*s,h+.218,-.026,.13,.098,.13,'aluminium','#dcdbd0');
          }
        }
      }
      b(u+.059,y+1.229,.302,.038,.208,.038,'aluminium','#b6bdb7');
    }
    sheet(p(-W*.5,.284),p(W*.5,.284),y+.092,y+2.352,'frost','#a6cac1');
    b(0,y+2.387,.014,W+.038,.064,.572,'metal','#b9c1ba');
    if(title)t(title,0,y+2.606,.131,W*.618,.236,'#813c26',0,{px:43});
  }
  function shudeClassroom(f){
    const {p,r,b,t,pt}=f,y=floorY(13),h=floorY(13,2)-.232;
    const a=-13.396,d=10.647,z0=1.446,z1=9.033;
    flat(r(a,z0,d,z1),y+.011,'parquet','#b9885f');
    slatCanopy(f,a,z0,d,z1,h);
    for(const x of [a+.042,d-.042])for(let j=0;j<5;j++){
      b(x,y+1.79,z0+.748+j*1.521,.086,3.538,1.51,'acoustic','#e0d8cf');
    }
    // The western room is set up for the published spring floral workshop.
    workshopScreen(f,-12.394,5.353,y,PI*.5,'树德书院 · 灵境',['花艺沙龙','书院迎新会','创作分享']);
    speakingDesk(f,-11.961,7.568,y,PI*.5);
    t('明德求是    日新自强',-13.231,y+.491,5.359,4.583,.322,'#bf783f',PI*.5,{sub:'VIRTUE    TRUTH    ADVANCE',px:43});
    glassShowcase(f,-5.064,1.831,y,0,6.889,'');
    for(let j=0;j<3;j++){
      for(let r=0;r<2;r++){
        const x=-8.583+j*3.247,z=r?7.434:3.899;
        eventTable(f,x,z,y,PI*.5,3,true,false,'参加花艺沙龙');
        artVase(f,x,z+.284,y+.768,.94,(j+r*2)%4,j===0&&r===0);
      }
    }
    for(const x of [-11.119,-10.682,-10.181])artVase(f,x,2.217,y,1.472,Math.abs(x*3|0));
    // Open oak divider and circular display at the lounge end.
    const v=.487;
    for(let j=0;j<5;j++)b(v,y+1.835,1.628+j*1.154,.074,3.69,.075,'oak','#885433');
    for(const z of [2.684,4.534])b(v,y+.616,z,.346,1.224,2.204,'parquet','#be8a54',true);
    for(let j=0;j<3;j++)b(v,y+1.232+j*1.014,3.955,.156,.05,4.806,'oak','#99582e');
    for(const s of [-1,1])f.s('cyl24',v+s*.109,y+1.811,4.12,1.323,.078,1.323,'pearl','#917650',0,0,PI*.5);
    f.s('cyl24',v+.164,y+1.811,4.12,1.203,.051,1.203,'pearl','#62574a',0,0,PI*.5);
    t('树 德',v+.199,y+1.832,4.148,1.243,.533,'#efe1c1',PI*.5,{sub:'SHUDE COLLEGE',px:63});
    dayBench(f,5.646,1.979,y,4.69,PI,'#dd8547');
    dayBench(f,10.179,5.634,y,4.573,PI*.5,'#eaa159');
    for(let j=0;j<2;j++){
      const x=3.531+j*3.454;
      eventTable(f,x,4.557,y,0,3,true,true,'坐在交流区');
      eventTable(f,x,7.313,y,0,3,true,true,'坐在交流区');
    }
    artVase(f,6.987,4.577,y+.769,1.206,2,true);
    for(const x of [-10.282,-5.233,-1.567,3.727,7.925])lightAt(f,x,h-.338,5.049,0xffe2bc,18.723,6.98);
    f.snow('树德书院 · 灵境活动室',-9.946,y,7.972,-7.577,y+1.197,3.794);
  }

  function upper13(f){
    const {b,p,r,w,t,post}=f,y=floorY(13),h=floorY(13,2),top=h-.203;
    const x0=-24.906,x1=27.386,z0=-9.154,z1=9.178;
    // Roof of the projection over the shops. The rest is the raised 2F
    // slab which has two stair cutouts and the moving elevator.
    const lip=f.poly([[x0,6.594],[21.829,6.594],[21.829,-.798],[27.381,-.798],[27.381,9.353],[x0,9.353]]);
    slab(lip,h,.197,'stone','#bdb9ad','inside','#e2ded3',[],true,'clad',limestone);
    b(1.153,h+.289,9.274,52.665,.856,.275,'clad',limestone,true);
    b(-1.537,h+.891,9.239,24.874,.923,.296,'clad',limestone);
    for(const x of [-13.846,10.795]){
      b(x,h+.604,8.159,.237,1.322,2.563,'clad',limestone,true);
      b(x,h+.484,9.342,.313,1.781,.132,'clad',limestone);
    }
    b(-1.55,h+1.384,9.282,25.036,.086,.429,'metal','#989991');
    shudeMark(f,-.928,9.532,h+.683,0,.901);
    w(x0,z0,x0,z1,y-.1,h+.276,.243,'clad',limestone);
    w(x1,z0,x1,-.22,y-.12,h+.284,.242,'clad',limestone);
    w(x0,z0,-17.197,z0,y-.08,h-.102,.224,'clad',limestone);
    glassTowerEnd(f,-21.038,-17.772,z0-.097,y+.187,h,3);
    pipeConnection(f,-23.814,z0-.523,y);
    // Northern entrance porch, a cream stone portal with vertical fins.
    const porchFront=-11.053;
    for(const [a,d]of [[-17.282,-13.113],[-7.182,-6.284],[-1.624,.911]]){
      w(a,porchFront,d,porchFront,y,h+.311,.379,'clad',limestone);
      b((a+d)*.5,h+.312,porchFront+.779,d-a,.076,1.937,'metal','#999b95');
    }
    for(const x of [-17.139,-13.196,-7.096,-6.302,-1.644,.719]){
      w(x,porchFront,x,z0,y,h+.232,.183,'clad',limestone);
    }
    for(const [a,d]of [[-17.03,-13.187],[-6.299,-1.691]]){
      for(let j=0;j<14;j++)b(lerp(a,d,(j+.5)/14),y+1.698,-10.926,.062,3.397,.391,'metal','#5f5853');
    }
    b(-8.188,h-.093,-10.036,18.317,.858,2.161,'clad',limestone);
    b(-8.196,h+.379,-10.036,18.453,.126,2.214,'metal','#8f9697');
    shudeMark(f,-15.233,porchFront-.21,y+2.135,PI,.796,false);
    tradeCurtain(p(-17.239,z0),p(.874,z0),y,top,{x:7.045,w:3.496,label:'树德书院北门',fin:.141});
    t('树 德 书 院',-10.184,y+3.046,z0-.249,2.779,.368,'#f6e6c8',PI,{px:51,depth:.022});
    for(const x of [-12.663,-7.526])for(let j=0;j<3;j++)b(x+(x<-10?1:-1)*.278*j,(y+h-.367)*.5,-9.812,.094,h-y-.373,1.039,'pearl','#856a57');
    whiteFrame(f,.94,15.791,z0,y,top,-1,13,{extra:.173});
    w(15.82,z0,x1,z0,y-.09,h-.084,.216,'clad',limestone);
    for(let j=0;j<5;j++)b(17.528+j*1.979,y+2.167,z0-.118,1.074,1.882,.091,'vision','#475c63');
    const a=-13.396,d=10.647;
    w(x0,z1,-21.688,z1,y,top,.192,'clad',limestone);
    whiteFrame(f,-21.675,-16.139,z1-.174,y,top,1,5,{extra:.325});
    w(-16.167,z1,a,z1,y,top,.201,'clad',limestone);
    facade(p(a,z1-.042),p(d,z1-.042),y,top,{bays:22,bars:[1.276,2.578],pane:'courtGlass',glaze:'#7798ab',sill:.071,stile:.062,depth:.167,opening:3,blind:.18});
    w(d,z1,17.704,z1,y,top,.241,'clad',limestone);
    for(let j=0;j<2;j++){
      b(d+1.203+5.155*j,h-.394,z1+.143,.553,.452,.049,'louverRail','#767970');
      b(d+1.203+5.155*j,h-.397,z1+.178,.595,.449,.061,'mesh','#4b504d');
    }
    b(22.513,h-.411,z1,9.656,.486,.272,'clad',limestone);
    w(x1,-.376,x1,1.184,y,h-.06,.274,'clad',limestone);
    for(const x of [17.894,23.268,27.192])post(x,8.978,y,top,.397,.493,limestone);
    flagRailing(p(18.07,9.019),p(27.032,9.019),y);
    flagRailing(p(27.202,1.239),p(27.202,9.007),y);
    // The terrace full of cylindrical plant is screened off from the lobby.
    w(17.793,1.145,17.793,9.119,y,top,.199,'clad',limestone);
    w(17.799,1.134,x1,1.134,y,top,.183,'inside',limestone);
    tankRack(f,18.716,6.593,y,6);
    for(const x of [a,d])w(x,1.431,x,z1,y,top,.177,'inside','#e5dfd2');
    const opts={key:'inside',col:'#e8e2d7',shade:'#784222',flank:-1};
    wallDoor(p(x0,1.451),p(a,1.451),y,top,7.015,2.271,{...opts,sign:'书院活动室',sub:'ACTIVITIES'});
    wallDoor(p(a,1.451),p(-2.476,1.451),y,top,3.351,1.746,{...opts,sign:'105   灵境',sub:'MULTIPURPOSE'});
    wallDoor(p(-2.476,1.451),p(d,1.451),y,top,4.073,1.911,{...opts,sign:'灵境活动室',sub:'WORKSHOP'});
    wallDoor(p(d,1.451),p(17.779,1.451),y,top,3.297,2.001,{...opts,sign:'阅览区',sub:'STUDY'});
    for(const x of [-10.042,1.546])b(x,y+1.413,1.339,1.682,2.073,.041,'glass','#879da2');
    w(.142,z0,.142,-2.068,y,top,.133,'inside','#eae3d7');
    w(15.712,z0,15.712,-2.066,y,top,.126,'inside','#eae3d7');
    for(const x of [.143,7.932])wallDoor(p(x,-2.084),p(x+7.773,-2.084),y,top,4.241,1.776,{...opts,sign:'书院事务',flank:1});
    w(7.917,z0,7.917,-2.136,y,top,.14,'inside','#eae3d7');
    t('13    学生宿舍',-20.24,y+2.583,-2.002,1.889,.367,'#2a4247',0,{px:44,sub:'STUDENT RESIDENCE'});
    infoPanel(f,-24.711,-1.874,y,PI*.5,'树德书院',['2–8 F   学生公寓','1 F   灵境活动室','B1   收发室 · 超市']);
    for(const x of [-21.375,-16.707,-12.865,-9.156,-5.081,.023,4.372,8.129,12.349,16.823,20.949])troffer(f,x,top,-.192,1.214,.168);
    downlightGrid(f,-17.656,-8.651,17.186,6.813,top,7,3,{rim:true,warm:.12});
    lightAt(f,-9.611,top-.321,-4.657,0xffdeb1,21.98,7.569);
  }
  function upper13Furniture(f){
    const y=floorY(13),h=floorY(13,2)-.218;
    welcomeDesk(f,-4.174,-5.891,y,-PI*.5,'书院服务');
    skyLounge(f,-15.11,-4.799,y,5.177,6.007);
    glassShowcase(f,-17.036,-4.472,y,PI*.5,5.916,'');
    workshop(f,-24.451,-13.897,1.761,8.966,y,h,{n:3,m:2});
    workshop(f,10.813,17.433,1.766,8.922,y,h,{n:2,m:2});
    for(const x of [.131,7.922])workshop(f,x+.189,x+7.591,-8.956,-2.335,y,h,{n:2,m:2});
    planter(...f.pt(-11.693,y,-8.527),.313,18);
    planter(...f.pt(-8.224,y,-8.479),.331,19);
    shudeClassroom(f);
  }

  function sortingRack(f,x,z,y,turn,length,n){
    const q=frame(f.p(x,z),f.yaw+turn),{b}=q;
    const blue='#365978',grey='#9da6a8',col='#6e7f89';
    q.c(0,y+1.036,0,length,2.073,.607);
    for(let j=0;j<=n;j++)for(const s of [-1,1])b(length*(j/n-.5),y+1.099,s*.284,.044,2.197,.053,'metal',blue);
    for(let k=0;k<5;k++){
      const h=y+.102+k*.425;
      b(0,h,0,length,.045,.577,'metal',grey);
      b(0,h,.294,length+.021,.053,.014,'metal',blue);
      for(let j=0;j<n;j++){
        const u0=length*(j/n-.5)+.049,u1=length*((j+1)/n-.5)-.047;
        let u=u0,items=0;
        while(u1-u>.208){
          const W=Math.min(u1-u,rand(.176,.371)),d=rand(.161,.439),H=rand(.114,.324);
          const a=u+W*.5,v=rand(.213,.269);
          if(random()>.121){
            const cloth=random()<.235,c=cloth?pick(['#c6cccb','#e9e4d9','#384144','#58807d']):pick(['#ad8355','#ab7852','#bf9467','#92724e']);
            b(a,h+.028+H*.5,v-d*.5,W,H,d,'paper',c);
            if(!cloth)b(a,h+.028+H*.5,v-d*.5,.039,H+.003,d+.004,'paper',tint(c,.684));
            const tag=Math.min(.119,W*.52);
            b(a-.019,h+H*.581+.029,v+.004,tag,.069,.005,'paper','#e9edea');
            if(!(items%3))b(a-.019,h+H*.581+.013,v+.009,tag*.761,.011,.006,'paper','#566566');
          }
          u+=W+rand(.009,.031);items++;
        }
        b(u0+.124,h,.312,.244,.042,.021,'paper','#efd69c');
        q.t(String.fromCharCode(65+j)+(k+1),u0+.119,h,.327,.123,.035,'#3f4650',0,{px:20});
      }
    }
    for(const z of [-.281,.282])b(0,y+2.183,z,length,.065,.046,'metal',col);
  }
  function cargoCart(f,x,z,y,turn=0,payload=true){
    const q=frame(f.p(x,z),f.yaw+turn),{b,s,pt}=q,metal='#9fa5a6';
    for(const u of [-.236,.236]){
      for(const v of [-.381,.381]){
        s('cyl12',u,y+.069,v,.068,.054,.068,'cloth','#374447',0,0,PI*.5);
        s('cyl12',u,y+.069,v,.036,.061,.036,'metal','#969c9e',0,0,PI*.5);
        b(u,y+.127,v,.038,.094,.061,'metal',metal);
      }
      bar(pt(u,y+.193,.446),pt(u,y+1.083,.508),.019,'metal',metal);
    }
    bar(pt(-.235,y+1.081,.509),pt(.235,y+1.081,.509),.019,'metal',metal);
    bar(pt(-.205,y+1.081,.509),pt(.205,y+1.081,.509),.023,'cloth','#354144');
    b(0,y+.175,0,.629,.071,.983,'pearl','#2b607f',true);
    b(0,y+.217,0,.594,.021,.957,'inside','#4d5c62');
    if(payload){
      b(.013,y+.419,.135,.457,.394,.501,'paper','#ae8759',true);
      b(.013,y+.421,.137,.062,.397,.506,'paper','#937143');
      b(.017,y+.333,-.255,.301,.212,.254,'paper','#d0b288',true);
      paperParcel(q,0,y+.622,.151,'#bd9268',.288,.301,.141,.054);
    }
  }
  function campusMail(f){
    const y=floorY(13,0),top=floorY(13,1)-.232,{b,t,p,pt}=f;
    sortingRack(f,-20.983,1.819,y,0,6.429,4);
    sortingRack(f,-24.393,4.881,y,PI*.5,4.218,3);
    sortingRack(f,-17.464,4.192,y,-PI*.5,3.628,3);
    const c=-21.176,v=5.119;
    staffAt(f,c-.168,v-.979,y,'guide',1,.927,.135);
    b(c,y+.423,v,4.481,.833,.721,'oak','#926e48',true);
    b(c,y+.881,v,4.602,.089,.854,'inside','#f1eee4',true);
    postures.rectangle(...f.p(c,v),f.yaw,4.602,.854,y+.8365,y+.9255);
    b(c,y+.438,v+.371,4.386,.638,.032,'pearl','#466b6a');
    t('收 发 室',c,y+.426,v+.397,1.856,.415,'#f4f4e5',0,{sub:'CAMPUS MAIL',px:44});
    for(let j=0;j<2;j++){
      const x=c+1.257-j*2.401;
      workChair(f,x,4.082,y,PI,'#397575','坐在收发台');
      b(x,y+.952,v-.182,.352,.044,.212,'metal','#393f43');
      b(x,y+1.062,v-.182,.066,.218,.043,'metal','#34383a');
      b(x,y+1.282,v-.15,.572,.368,.064,'metal','#2b3335');
      b(x,y+1.288,v-.186,.538,.327,.031,'screen','#456a79');
      b(x,y+.962,v+.229,.187,.061,.236,'metal','#455157');
      b(x,y+1.101,v+.222,.048,.217,.049,'metal','#303739');
      b(x,y+1.212,v+.231,.213,.151,.111,'metal','#485955');
      b(x,y+1.231,v+.293,.146,.068,.016,'pearl','#29393b');
      b(x,y+1.228,v+.305,.091,.009,.007,'flame','#ff2727');
      if(!j)t('自助取件',x,y+.657,v+.395,.493,.138,'#fcf4e3',0,{px:29});
      else t('自助寄件',x-.202,y+.491,v+.395,.493,.138,'#fcf4e3',0,{px:29});
    }
    for(const x of [-23.677,-18.562]){
      b(x,y+1.289,5.976,.375,2.579,.11,'metal','#aab0a8',true);
      b(x,y+1.365,5.979,.437,.674,.127,'inside','#e9ecdf');
      t('取件',x,y+1.433,6.057,.389,.173,'#933e23',0,{px:32});
      t('PICK UP',x,y+1.243,6.057,.352,.079,'#566060',0,{px:19});
    }
    const parcel=paperParcel(f,c+.293,y+.928,v+.172,'#c09661',.336,.293,.24,-.078);
    parcel.enabled=false;parcel.mesh.visible=false;parcel.name='校园包裹';parcel.mesh.name='校园包裹';
    parcel.label='搬起校园包裹 · G 放到左侧秤上';
    parcelScale(f,c-.525,v+.392,y,parcel);
    interact.push({pos:world(pt(c+.861,y+1.193,v+.328)),reach:2.017,label:'领取校园包裹',when:()=>!parcel.enabled,action(){
      parcel.enabled=true;parcel.mesh.visible=true;parcel.reset?.();return '包裹已放在收发台上';
    }});
    cargoCart(f,-18.081,7.098,y,-.18);
    for(let j=0;j<3;j++){
      const x=-23.889+.393*j;
      b(x,y+.176,7.468,.361,.353,.428,'paper','#c49767',true);
      b(x,y+.176,7.468,.069,.356,.429,'paper','#9f7a52');
    }
    downlightGrid(f,-24.776,1.64,7.472,6.568,top,3,3,{square:true,pitch:1.19,warm:.18});
    lightAt(f,-21.197,top-.323,5.618,0xffe3c7,19.25,5.726);
  }
  function shadeParasol(f,x,z,y,turn=0,shade='#9b3038'){
    const q=frame(f.p(x,z),f.yaw+turn),{p,pt,b,s}=q;
    const point=pt(0,y+3.095,0),h=y+2.517;
    for(let j=0;j<8;j++){
      const v0=j*PI/4,v1=(j+1)*PI/4;
      const r=2.014;
      const a=p(r*Math.cos(v0),r*Math.sin(v0)),d=p(r*Math.cos(v1),r*Math.sin(v1));
      tri('cloth',tint(shade,j%2?.848:1),to3(a,h),point,to3(d,h),[[0,0],[1.39,1.963],[2.678,0]]);
      sheet(a,d,h-.13,h,'velvet',shade);
      bar(pt(0,y+3.034,0),to3(a,h-.039),.014,'metal','#76524a');
      bar(pt(0,h-.471,0),to3(mix2(q.center,a,.46),h+.232),.013,'metal','#744737');
    }
    s('cyl12',0,y+1.569,0,.039,3.114,.039,'metal','#665043');
    s('ball',0,y+3.144,0,.068,.095,.068,'aluminium','#74493a');
    s('cyl16',0,y+.081,0,.233,.141,.233,'metal','#737572');
    s('cyl18',0,y+.767,0,.679,.071,.679,'parquet','#9d683e');
    postures.round(...q.p(0,0),.679,y+.7315,y+.8025);
    q.c(0,y+.401,0,1.201,.801,1.196);q.c(0,y+1.629,0,.086,3.136,.092);
    for(let j=0;j<4;j++){
      const a=j*PI*.5+.176;
      chair(...pt(Math.sin(a)*.966,y,Math.cos(a)*.966),q.yaw+a,{type:'pc',frame:'#996c54',cushion:'#b0754a',label:'坐在伞下'});
    }
    drinkCup(q,.301,y+.806,.169,'#83a29c','饮料杯');
  }
  function teaPatio(f){
    const {b,r,pt}=f,y=Y(38.366);
    slab(r(17.795,9.776,27.936,15.828),y,.394,'paving','#bbb8aa','clad','#b8b3a6');
    for(const x of [20.732,25.182])shadeParasol(f,x,12.411,y,x,x<23?'#96303c':'#b4393f');
    const planter=(u,z,W,D)=>{
      planterBox(f,u,z,y,W,D,{h:.832,green:5,spacing:.521,stone:'#824635'});
      const box=[W+.044,.033,D+.044];
      for(let j=0;j<5;j++)b(u,y+.094+j*.142,z,...box,'parquet','#803e2b');
      b(u,y+.836,z,W+.078,.067,D+.078,'oak','#925242');
    };
    for(const x of [18.262,27.464])planter(x,12.394,.732,4.798);
    for(const x of [19.066,22.852,26.553])planter(x,15.212,2.294,.756);
    parkBikes(f,30.132,12.181,6,-1.481,.796);
    approach(f,23.061,9.77,y,7.918,-1,.509);
  }

  // One atlas for the package fronts and side panels. The labels and motifs
  // are original drawings based on the product categories of the university's
  // retail notice. Prices are omitted because the current shelf list varies.
  const merchandise=[
    ['谷物早餐','原味麦片','坚果脆','红枣燕麦','黑芝麻糊','麦香片','豆浆粉','紫薯圈','谷物棒'],
    ['饼干糕点','牛乳饼干','苏打薄脆','巧克力','蛋卷','米香饼','山楂酥','椰子味','芝士棒'],
    ['果干坚果','蔓越莓','山核桃','南瓜子','腰果','杏仁','脆花生','芒果干','开心果'],
    ['休闲零食','番茄薯片','香辣味','海苔','玉米卷','米饼','鲜虾条','山药片','豌豆脆'],
    ['方便速食','番茄牛肉','豚骨面','鲜虾面','菌菇汤','小馄饨','葱油面','米粉','海带汤'],
    ['日用清洁','洗衣片','纯棉柔巾','除湿包','香皂','洗衣液','纸巾','洗洁精','洁净'],
    ['文具纸品','素描本','彩色铅笔','绘图纸','丙烯笔','便利贴','笔记本','订书钉','水彩笔'],
    ['乳品饮料','纯牛奶','茉莉茶','苹果汁','咖啡','乌龙茶','椰子水','橙汁','鲜奶']
  ];
  const wrapperColors=['#c04a26','#29808c','#4678a9','#d88517','#bb2850','#2e8462','#7c4f37','#c4a03c','#326438','#e2634e','#865999','#264461'];
  const wrapperColor=(i,j)=>wrapperColors[(5*i+j*7+(i+j)%3)%wrapperColors.length];
  let shelfReady=false;
  function packetAtlas(){
    if(shelfReady)return;
    const S=192,c=canvas(8*S,8*S),saved=seed;seed=3237907;
    if(c)for(let row=0;row<8;row++)for(let j=0;j<8;j++){
      const col=wrapperColor(row,j),alt=wrapperColors[(j+row*2+3)%wrapperColors.length],name=merchandise[row][j+1];
      c.save();c.translate(j*S,row*S);c.beginPath();c.rect(0,0,S,S);c.clip();
      paintRect(c,col,0,0,S,S);
      const style=(row*2+j)%4;
      const light=style===1||style===3,ink=light?col:'#fff5d3',paper='#f2e5bf';
      switch(style){
        case 0:dot(c,alt,74,169,102);dot(c,'#fdf0c5',74,162,88);break;
        case 1:paintRect(c,'#faf0d8',0,19,148,133);break;
        case 2:line(c,alt,0,187,118,82,134);dot(c,'#eed497',71,123,39);break;
        case 3:dot(c,paper,47,57,98);paintRect(c,col,109,9,27,167);break;
      }
      c.font='860 '+(style===3?29:32)+'px '+cjk;c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;
      c.fillText(name,style===3?54:74,41,style===3?103:134);
      c.font='650 8px Arial';c.fillText(['GRAINS','BISCUITS','NUTS','CRISP','NOODLES','HOME','STUDIO','FRESH'][row],style===3?54:74,65,89);
      if(row===6){
        for(let k=0;k<5;k++){
          line(c,wrapperColors[(j+k)%12],21+13*k,152,33+13*k,86,9);
          line(c,'#dfc5a0',31+13*k,88,34+13*k,79,6);
        }
      }else if(row===5){
        for(let k=0;k<7;k++)dot(c,'#ffffffda',rand(19,123),rand(95,155),rand(8,23));
        c.strokeStyle='#6ebfca';c.lineWidth=5.6;c.beginPath();c.arc(72,111,29,.45,5.88);c.stroke();
      }else if(row===7){
        c.fillStyle=j===0||j===7?'#faf7e9':j===1||j===4?'#9baa56':'#eba438';c.beginPath();c.ellipse(70,117,34,39,.53,0,TAU);c.fill();
        c.fillStyle='#67993c';c.beginPath();c.ellipse(88,80,21,9,-.451,0,TAU);c.fill();dot(c,'#fff2cd',55,102,8);
      }else{
        dot(c,'#90603891',68,130,41);dot(c,'#f2dcb4',72,126,43);dot(c,'#f9f3dc',72,126,38);
        for(let n=0;n<18;n++){
          const a=2.37*n,R=(n+1)*1.653,x=73+R*Math.sin(a),y=125+R*Math.cos(a);
          c.fillStyle=pick(row===2?['#ba653a','#5a3e2e','#f6d283','#c49840']:row===4?['#d97c21','#b4783b','#f0bc5a','#637239']:['#d69834','#da8534','#efbb63','#bd7627']);
          c.beginPath();c.ellipse(x,y,rand(5,10),rand(8,15),a,0,TAU);c.fill();
          c.strokeStyle='#82402265';c.lineWidth=1.52;c.stroke();
        }
      }
      paintRect(c,'#fbf6ed',149,19,40,147);
      for(let i=0;i<12;i++)line(c,'#7a776f',153,34+i*6.9,rand(175,186),34+i*6.9,1.32);
      for(let i=0;i<15;i++)line(c,'#333231',154+2*i,129,154+2*i,157,rand(.8,1.96));
      for(let i=0;i<4;i++)line(c,'#fff8d059',0,3+i*3,192,3+i*3,1.72);
      for(let i=0;i<3;i++)line(c,'#47392249',0,184+i*3,192,184+i*3,1.33);
      c.font='520 8px Arial';c.fillStyle=ink;c.fillText(row===7?'250 mL':row>=5?'':'120 g',123,173);
      c.restore();
    }
    seed=saved;
    standard('grocery',{map:map(c),roughness:.409},.35,.491);
    shelfReady=true;
  }
  function packetUV(row,j,face){
    const arr=face===0?[.009,.756,.014,.986]:face===1?[.769,.994,.014,.986]:[.099,.654,.925,.988];
    const a=(j+arr[0])/8,d=(j+arr[1])/8,m=1-(row+arr[3])/8,n=1-(row+arr[2])/8;
    return [[a,m],[d,m],[d,n],[a,n]];
  }
  function packageUnit(q,x,v,y,w,d,h,row,j,style=0){
    const {pt}=q;
    const fw=style===1?.494:.488,tw=style===1?.524:.488;
    const pt0=(side,s,t)=>pt(x+side*w*(t?tw:fw),y+h*t,v-d*(s===-1?(style===1&&t?.637:1):t&&style===1?.354:0));
    const a=pt0(-1,1,0),b=pt0(1,1,0),c=pt0(1,1,1),e=pt0(-1,1,1);
    const A=pt0(-1,-1,0),B=pt0(1,-1,0),C=pt0(1,-1,1),E=pt0(-1,-1,1);
    const col='#fffdf7',key='grocery';
    quad(key,col,a,b,c,e,packetUV(row,j,0),[.69,.72,1,.967]);
    quad(key,col,b,B,C,c,packetUV(row,j,1),[.71,.617,.814,.881]);
    quad(key,col,A,a,e,E,packetUV(row,j,1),[.57,.69,.86,.78]);
    quad(key,col,e,c,C,E,packetUV(row,j,2),[.9,.94,.73,.77]);
  }
  function grocerShelf(f,x,z,y,length,type,side=0,rows=5,fullHeight=1.673){
    const {p,b,pt}=f;
    const q=frame(p(x,z),f.yaw+PI*.5);
    const shade='#9b9f97',cap='#505c59',mold='#dbd9ce';
    const n=Math.max(1,Math.ceil(length/1.641)),depth=side?.503:.956,face=side?.426:.442;
    q.b(0,y+fullHeight*.464,0,length,fullHeight*.929,.073,'metal',cap);
    q.b(0,y+.068,side?.228*side:0,length,.136,depth+.039,'metal',cap);
    q.c(0,y+fullHeight*.5,side?.216*side:0,length,fullHeight,depth+.022);
    shadow(...pt(x,y,z),depth*1.409,length*1.127,f.yaw);
    for(let a=0;a<=n;a++){
      const u=length*(a/n-.5);
      q.b(u,y+fullHeight*.514,0,.044,fullHeight*1.017,.116,'metal',shade);
    }
    const full=side?[side]:[-1,1],gap=(fullHeight-.164)/rows;
    for(let k=0;k<rows;k++){
      const h=y+.154+k*gap;
      q.b(0,h,side?.223*side:0,length,.028,depth,'inside',mold);
      for(const dir of full){
        const q1=frame(q.center,q.yaw+(dir===1?0:PI));
        q1.b(0,h-.006,face+.044,length,.047,.011,'metal','#c5cdc8');
        q1.b(0,h-.001,face+.053,length-.036,.031,.009,'pearl',type===7?'#c9e8ef':'#e5b140');
        const ncol=Math.max(5,Math.round(length/(type===7?.119:type===6?.179:type===5?.173:.154)));
        const W=(length-.061)/ncol;
        const stack=type===7?0:type===2||type===3||type===4?1:0;
        for(let j=0;j<ncol;j++){
          const X=W*(j+.5-ncol/2),i=(Math.floor(j/4)+k+(dir<0?2:0))%8;
          if(j%4===0){
            q1.b(X+.066,h-.003,face+.061,.117,.034,.009,'paper','#f8f0dd');
            q1.b(X+.066,h-.009,face+.067,.064,.008,.007,'paper','#605d56');
          }
          if(random()<.084)continue;
          const w=W*rand(.844,.955),d=Math.min(.329,w*rand(1.148,1.794));
          const H=gap*(.795+.057*Math.sin(i*3.343+k)*2+rand(-.031,.042));
          packageUnit(q1,X,face-rand(.002,.042),h+.016,w,d,H,type,i,stack);
        }
      }
    }
    if(side)return;
    for(const s of [-1,1]){
      const q1=frame(q.p(s*length*.5,0),q.yaw+s*PI*.5);
      q1.b(0,y+fullHeight*.494,.019,depth+.03,fullHeight*.98,.038,'oak','#af7c4a');
      for(let k=0;k<rows;k++){
        const h=y+.164+k*gap;
        q1.b(0,h,.168,depth,.032,.322,'metal',mold);
        q1.b(0,h-.015,.327,depth,.037,.026,'pearl','#ce741e');
        for(let j=0;j<5;j++)packageUnit(q1,(j-2)*.179,.309,h+.017,.168,.18,gap*.824,type,(j+k)%8,type===2||type===3?1:0);
      }
      q1.c(0,y+fullHeight*.5,.164,depth,fullHeight,.316);
    }
    b(x,y+fullHeight-.021,z,.109,.038,length-.072,'metal',shade);
  }

  function fruitMesh(){
    if(protos.has('apple'))return;
    const g=new T.SphereGeometry(1,11,8),a=g.attributes.position,co=[];
    for(let j=0;j<a.count;j++){
      const x=a.getX(j),y=a.getY(j),z=a.getZ(j);
      const r=Math.sqrt(x*x+z*z),t=Math.atan2(x,z);
      const s=1+.09*y+.021*Math.sin(5*t)*r;
      const v=y*(1-.281*Math.exp(-8*r*r));
      a.setXYZ(j,x*s,v,z*s);
      const shade=.818+.164*y+.096*Math.max(0,Math.sin(3*t));
      co.push(shade*1.042,shade,shade*.932);
    }
    g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(co,3));
    template('apple',g);
  }
  function basketStack(f,x,z,y){
    const {b}=f,leaf='#396b60',rim='#315148';
    f.c(x,y+.324,z,.468,.641,.723);
    b(x,y+.123,z,.423,.219,.648,'mesh',leaf);
    b(x,y+.458,z,.385,.045,.661,'pearl',rim);
    for(let j=0;j<7;j++){
      const h=y+.174+j*.074;
      for(const s of [-1,1]){
        b(x+.218*s,h,z,.036,.034,.719,'pearl',leaf);
        b(x,h,z+.341*s,.429,.034,.039,'pearl',leaf);
      }
    }
    for(const s of [-1,1]){
      b(x+.204*s,y+.359,z,.021,.489,.667,'pearl',leaf);
      b(x,y+.354,z+.329*s,.409,.421,.019,'pearl',leaf);
      for(let k=0;k<12;k++)b(x+.2*s,y+.552,z-.303+.0561*k,.026,.132,.017,'pearl','#4b866e');
      for(let k=0;k<7;k++)b(x-.173+.0571*k,y+.555,z+.33*s,.019,.11,.024,'pearl','#508d73');
      b(x+.206*s,y+.656,z,.036,.037,.644,'metal','#868987');
      b(x,y+.661,z+.039*s,.439,.03,.029,'metal','#232f32');
    }
  }

  function produceCounter(f,x,z,y,width=3.149){
    fruitMesh();
    const {b,s,t}=f,col='#b77841';
    b(x,y+.384,z,width,.698,1.543,'parquet',col,true);
    b(x,y+.052,z,width+.04,.108,1.596,'metal','#554436');
    for(let k=0;k<=6;k++)b(x,y+.152+.09*k,z+.781,width-.032,.009,.019,'oak','#7c5233');
    const fruits=['#d89f2f','#8aaf42','#bb4422','#bfd063','#eb6330','#a12829','#8eb551','#deb751','#c95a38','#79a44e'];
    for(let a=0;a<5;a++)for(let i=0;i<2;i++){
      const c=x+width*((a+.5)/5-.5),v=z+(i-.5)*.736,h=y+.789+(1-i)*.202;
      b(c,h-.11,v,width/5-.015,i?.162:.413,.726,'oak',col);
      b(c,h+.031,v,width/5-.024,.116,.721,'pearl','#50493a');
      for(let s=0;s<2;s++){
        b(c,h+.103,v+(s-.5)*.701,width/5-.018,.126,.019,'oak','#ae7c45');
        b(c+width/5*(s-.5),h+.119,v,.018,.143,.708,'oak','#bc8c4d');
      }
      for(let k=0;k<42;k++){
        const x0=c+(k%6-2.5)*.107+rand(-.011,.011),r=v+(Math.floor(k/6)-3)*.094+rand(-.011,.011);
        const size=rand(.043,.056),q=h+.145+rand(0,.021)+.049*(1-Math.min(1,Math.hypot(x0-c,r-v)*2.829));
        s(a<3?'apple':'ball',x0,q,r,size,size*.98,size,'inside',tint(fruits[2*a+i],rand(.712,1.23)),random(),rand(-.35,.35),rand(-.3,.3));
        if(k%3===0&&a<3){
          b(x0+.003,q+.051,r,.005,.029,.004,'oak','#72563a',false,0,.13,.078);
          s('morsel',x0+.011,q+.056,r+.003,.012,.004,.02,'green','#4b6632',rand(-2,2));
        }
      }
      b(c,h+.127,v+.366,.223,.111,.018,'paper','#f5eccd');
      t(['香橙','青苹果','红苹果','雪梨','柑橘','红果','青柠','黄桃','油桃','脆梨'][2*a+i],c,h+.131,v+.379,.189,.064,'#4d4536',0,{px:22});
    }
    f.c(x,y+.899,z,width,.341,1.424);
  }
  function checkoutDesk(f,x,z,y,turn=0,flavour=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,pt}=q;
    staffAt(q,-.489,-.927,y,'clerk',flavour?1:5,1.006,flavour?.047:-.076);
    b(0,y+.477,0,2.938,.862,.87,'pearl','#376b65',true);
    b(0,y+.075,0,2.974,.151,.91,'metal','#3c4743');
    b(0,y+.892,0,3.039,.111,.923,'metal','#b2b1a4',true);
    postures.rectangle(...q.p(0,0),q.yaw,3.039,.923,y+.8365,y+.99);
    b(-.388,y+.964,0,1.999,.052,.806,'inside','#dde0d8',true);
    b(-.721,y+.997,0,1.113,.019,.571,'metal','#6b746f');
    t('收银',0,y+.502,.446,1.387,.392,'#f9eedb',0,{sub:'CHECKOUT',px:42});
    b(.913,y+.991,-.07,.277,.062,.236,'metal','#263134');
    b(.913,y+1.234,-.066,.084,.468,.064,'metal','#4d5455');
    b(.913,y+1.413,-.008,.596,.356,.083,'metal','#282e31',false,0,-.086);
    b(.913,y+1.417,.043,.534,.313,.024,'screen','#427a6f',false,0,-.086);
    t('欢迎光临',.913,y+1.447,.083,.426,.093,'#fff7df',0,{px:33});
    b(.223,y+1.099,.096,.179,.217,.158,'metal','#364346',false,0,-.187);
    b(.223,y+1.122,.193,.127,.118,.034,'metal','#1a2223',false,0,-.187);
    b(.223,y+1.133,.216,.104,.007,.008,'flame','#f44845');
    b(1.232,y+1.052,-.213,.241,.197,.289,'metal','#394347');
    b(1.236,y+1.147,-.208,.151,.034,.064,'paper','#f4ede1');
    workChair(q,.421,-.979,y,PI,'#428483','坐在收银台');
    const name=flavour?'饼干盒':'鲜奶盒',tint0=flavour?'#d7902f':'#317889';
    const item=looseObject({name,center:pt(-.725,y+1.105,.042),yaw:q.yaw+.147,size:[.124,.177,.081],mass:flavour?.18:.267,radius:.109,draw:(add,b)=>{
      b(0,0,0,.122,.175,.079,'#efe7d8');b(0,.037,0,.123,.069,.081,tint0);
      b(0,-.076,0,.123,.021,.081,tint0);
      for(let i=0;i<3;i++)b(-.013,.054-i*.016,.042,.077-i*.019,.004,.004,'#fff6db');
      for(let j=0;j<9;j++)b(-.04+.006*j,-.043,-.041,.003+.001*(j%2),.027,.004,'#313945');
      if(flavour)add('cyl16',-.014,-.034,.04,.024,.007,.024,'#cb8643',0,PI*.5);
      else add('cyl12',-.029,.088,0,.018,.019,.018,'#4f938d');
    }});
    item.enabled=false;item.mesh.visible=false;
    interact.push({pos:world(pt(.306,y+1.118,.269)),reach:1.898,label:'取一盒'+(flavour?'饼干':'牛奶'),when:()=>!item.enabled,action(){
      item.enabled=true;item.mesh.visible=true;item.reset?.();return name+'已放到台面上';
    }});
  }
  function coldCase(f,x,z,y,w,row=7,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,t,pt}=q;
    const h=2.287,edge='#4d565a',trim='#acb4b3';
    b(0,y+1.129,-.331,w,h,.093,'metal',edge);
    b(0,y+.148,0,w,.293,.947,'metal',trim);
    b(0,y+.149,.473,w-.171,.189,.029,'louverRail','#76878c');
    b(0,y+h-.073,.021,w,.277,.864,'metal',edge);
    b(0,y+h-.065,.467,w-.042,.243,.038,'screen','#2b635f');
    q.c(0,y+h*.5,0,w,2.411,.928);
    const caption=row===7?'冷藏饮料':row===0?'低温乳品':'冷冻食品';
    t(caption,0,y+h-.056,.493,1.668,.168,'#fff4d9',0,{px:32});
    const k=frame(f.p(x,z),q.yaw-PI*.5);
    grocerShelf(k,0,0,y+.167,w-.088,row,1,6,1.996);
    const n=Math.ceil(w/.927);
    for(let j=0;j<=n;j++){
      const u=w*(j/n-.5);
      b(u,y+1.157,.504,.039,1.896,.066,'metal',edge);
      if(j&&j<n)b(u+.055,y+1.231,.563,.023,.446,.041,'aluminium',trim);
      if(!(j%2))b(u,y+1.197,.368,.026,1.864,.024,'light','#e4fdff');
    }
    b(0,y+1.184,.492,w-.042,1.821,.022,'glass','#a3c0bd');
    b(0,y+2.032,.273,w-.062,.048,.06,'light','#f8f7f2');
    for(const s of [-1,1])b(s*(w/2+.007),y+1.203,.013,.059,2.399,.922,'metal',edge);
  }
  function market13(f){
    packetAtlas();
    const {p,r,b,t,w,pt}=f,y=floorY(13,0),h=floorY(13,1)-.227;
    const displayH=h-.295;
    const a=-12.596,d=10.882,z0=-8.994,z1=7.691;
    flat(r(a,z0,d,z1),y+.005,'tiles','#dcd9cb');
    flat(r(a,z0,d,z1),displayH,'ceiling','#d8d4c9',[],false,true);
    b(-.859,(displayH+h)/2,7.668,23.497,h-displayH,.234,'inside','#dfdccd');
    for(let i=0;i<8;i++){
      const x=-9.819+i*2.612+(i>3?.153:0);
      for(const z of [-4.422,.438])grocerShelf(f,x,z,y,3.102,i);
      for(const dx of [-.359,.359])b(x+dx,displayH-.232,2.173,.013,.462,.017,'metal','#56615c');
      b(x,displayH-.648,2.174,1.448,.411,.043,'pearl',i>4?'#3a756e':'#a65125');
      t('0'+(i+1)+'   '+merchandise[i][0],x,displayH-.648,2.204,1.209,.236,'#fff4dc',0,{px:40});
      t(merchandise[i][0],x,displayH-.648,2.148,1.136,.215,'#fff4dc',PI,{px:38});
    }
    for(let i=0;i<6;i++)coldCase(f,-10.544+3.842*i,-8.414,y,3.739,[7,7,0,0,4,4][i]);
    grocerShelf(f,-12.487,-.944,y,11.251,5,1,6,2.03);
    grocerShelf(f,10.748,-.664,y,11.802,0,-1,6,2.068);
    checkoutDesk(f,-4.397,5.543,y,0,0);
    checkoutDesk(f,2.701,5.539,y,0,1);
    bookOffer(f,5.994,3.89,y);
    produceCounter(f,-9.047,4.943,y,3.792);
    cargoCart(f,9.981,6.144,y,-.783,false);
    for(const x of [6.437,6.934])basketStack(f,x,5.918,y);
    for(const v of [-6.647,-3.187,.356,3.939,6.121]){
      for(let j=0;j<9;j++)troffer(f,-11.106+2.543*j,displayH,v,2.476,.126);
    }
    for(const x of [-8.442,-3.244,1.983,7.382]){
      for(const z of [-5.076,1.605])cassette(f,x,displayH,z);
      for(const v of [-5.629,-1.565,3.839])lightAt(f,x,displayH-.398,v,0xffebce,19.766,5.817);
    }
    lightAt(f,-.828,displayH-.337,6.131,0xffe6cd,13.86,4.86);
  }

  // A local role-play loop. Dropping the carton onto the platform is a real
  // rigid-body contact. The dispatch action is offered only while it is there.
  function parcelScale(f,x,z,y,parcel){
    const q=frame(f.p(x,z),f.yaw),{b,t,pt,s}=q,top=y+1.013;
    b(0,y+.953,0,.801,.067,.679,'metal','#516366',true);
    b(0,y+.999,.003,.763,.028,.629,'aluminium','#bcbfba',true);
    b(-.284,y+1.176,-.258,.039,.441,.048,'metal','#747b7c');
    b(-.289,y+1.415,-.242,.481,.233,.061,'metal','#2a3438',false,0,-.186);
    b(-.289,y+1.417,-.201,.447,.188,.021,'vision','#526061',false,0,-.186);
    const ready=new T.Group(),empty=new T.Group();
    for(const m of [ready,empty]){m.position.set(...pt(-.289,y+1.421,-.17));m.rotation.y=q.yaw;getZone(zone).add(m);}
    const screen=(o,text,col)=>{
      const c=canvas(240,88);if(!c)return;
      paintRect(c,'#1f2a2a',0,0,240,88);c.font='600 43px '+cjk;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(text,117,44,229);
      const tex=map(c),material=new T.MeshBasicMaterial({map:tex,toneMapped:false});
      materials.add(material);
      const panel=new T.Mesh(new T.PlaneGeometry(.428,.162),material);
      panel.rotation.x=-.187;o.add(panel);
    };
    screen(empty,'0.00 kg','#a9cfce');screen(ready,parcel.mass.toFixed(2)+' kg','#84fbb6');
    ready.visible=false;
    t('寄 件',-.061,y+.956,.346,.286,.058,'#fff0da',0,{bg:'#237569',px:24});
    b(-.642,y+1.084,-.116,.219,.231,.364,'inside','#d7dcd5');
    b(-.642,y+1.213,-.114,.224,.056,.347,'metal','#394a46');
    b(-.642,y+1.247,-.027,.166,.023,.066,'light','#91eab6');
    const ribbon=world(pt(-.641,y+1.243,.021));
    const onScale=()=>{
      if(!parcel.enabled||!parcel.body||!parcel.body.isEnabled())return false;
      const a=parcel.body.translation(),P=q.uv([a.x-baseX,a.z-baseZ]),h=a.y-ground-top;
      return Math.abs(P[0])<.395&&Math.abs(P[1])<.349&&h>.082&&h<.247&&Math.abs(parcel.body.linvel().y)<.134;
    };
    let was=false;
    const pickup=parcel.label,dispatch='模拟寄出校园包裹';
    const send=()=>{
      if(!onScale())return '把纸箱放到称重台上';
      parcel.enabled=false;parcel.mesh.visible=false;parcel.reset?.();
      return '校园包裹已寄出 · '+parcel.mass.toFixed(2)+' 千克';
    };
    animations.push(()=>{
      const v=onScale();if(v===was)return;
      was=v;ready.visible=v;empty.visible=!v;parcel.label=v?dispatch:pickup;
      // The object itself is the nearer target when the operator looks down.
      parcel.kick=v?((p,tell)=>tell?.(send())):undefined;
    });
    interact.push({pos:ribbon,reach:1.74,label:dispatch,when:onScale,action:send});
  }
  function bookOffer(f,x,z,y){
    const q=frame(f.p(x,z),f.yaw),{b,t,pt}=q;
    b(0,y+.431,0,1.482,.862,.847,'parquet','#bc8855',true);
    b(0,y+.071,0,1.497,.113,.857,'metal','#7c7061');
    b(0,y+.902,0,1.581,.081,.948,'inside','#efebe0',true);
    b(0,y+.535,.427,1.226,.337,.029,'pearl','#355e67');
    t('纸 品   ·   读 物',0,y+.549,.447,1.026,.226,'#f9f2dc',0,{px:39,sub:'STATIONERY'});
    for(let i=0;i<5;i++){
      const u=-.535+i*.119;
      b(u,y+1.071,-.224,.089,.253,.196,'paper',pick(['#95563a','#406b73','#d3b893','#374853','#b6ae82']));
      b(u,y+1.122,-.119,.064,.072,.007,'paper','#f0e0b9');
    }
    b(.441,y+1.049,-.196,.346,.211,.119,'metal','#313d42',false,0,-.186);
    b(.441,y+1.067,-.114,.309,.177,.031,'screen','#397b79',false,0,-.186);
    t('选择读物',.441,y+1.069,-.077,.27,.078,'#fff6de',0,{px:27});
    const book=portableBook(q,-.164,y+.949,.218,-.125,'#955236','校园读物');
    book.enabled=false;book.mesh.visible=false;book.label='拿起校园读物';
    interact.push({pos:world(pt(.446,y+1.103,-.043)),reach:2.026,label:'模拟购书 · 校园读物',when:()=>!book.enabled,action(){
      book.enabled=true;book.mesh.visible=true;book.reset?.();return '校园读物已放到台面上';
    }});
  }

  const eastColleges={
    14:{name:'致新书院',en:'ZHIXIN COLLEGE',ink:'#733027',orange:'#d96524',face:'#ac4230',motto:'慎 思 笃 行    推 陈 出 新',
      a:-2.329,d:15.917,hall:'105   活动室',z:-5.49,x:-6.793,store:-10.408},
    15:{name:'树仁书院',en:'SHUREN COLLEGE',ink:'#14536a',orange:'#8d3226',face:'#184d5d',motto:'居 高 怀 仁    止 于 至 善',
      a:-3.521,d:19.399,hall:'104   至善堂',z:-4.526,x:-9.699,store:-16.522},
    16:{name:'树礼书院',en:'SHULI COLLEGE',ink:'#9e6926',orange:'#d48d25',face:'#b37c27',motto:'修 身 博 识    慎 思 致 远',
      a:-1.761,d:15.074,hall:'103   活动室',z:-4.477,x:-5.687,store:-9.426}
  };
  function collegeSymbol(f,x,z,y,side,scale=.872){
    const {i}=f,L=eastColleges[i],q=frame(f.p(x,z),f.yaw+side*PI),{b,t,pt}=q;
    const uv=decal('crest'+i,188,197,(c,w,h)=>{
      c.fillStyle='#ffffff';c.strokeStyle='#ffffff';c.lineJoin='round';
      if(i===15){
        c.beginPath();c.moveTo(14,22);c.lineTo(93,8);c.lineTo(174,22);c.lineTo(163,137);c.lineTo(94,185);c.lineTo(25,137);c.closePath();c.fill();
        c.globalCompositeOperation='destination-out';
        c.lineWidth=8;line(c,'#fff',93,58,93,142,10);line(c,'#fff',52,39,137,39,7);
        c.beginPath();c.moveTo(44,123);c.quadraticCurveTo(89,73,96,112);c.quadraticCurveTo(127,71,145,126);c.stroke();
        for(const a of [0,PI*.5,PI,PI*1.5])dot(c,'#fff',93+26*Math.cos(a),78+22*Math.sin(a),7.3);
      }else if(i===16){
        c.lineWidth=10;
        c.beginPath();c.moveTo(12,32);c.lineTo(93,32);c.lineTo(171,32);c.lineTo(171,151);c.lineTo(99,171);c.lineTo(12,151);c.closePath();c.stroke();
        c.beginPath();c.moveTo(22,51);c.lineTo(82,51);c.lineTo(82,130);c.lineTo(22,76);c.closePath();c.fill();
        c.beginPath();c.moveTo(103,52);c.lineTo(159,52);c.lineTo(159,131);c.lineTo(103,146);c.closePath();c.fill();
        line(c,'#fff',28,102,72,141,8);
      }else{
        c.lineWidth=14;
        c.beginPath();c.arc(94,91,75,0,2*PI);c.stroke();
        c.beginPath();c.moveTo(53,47);c.lineTo(139,47);c.lineTo(51,134);c.lineTo(139,134);c.stroke();
        line(c,'#fff',57,86,131,86,10);
      }
    });
    atlasPlane(...pt(0,y+.469*scale,.069),1.034*scale,1.072*scale,q.yaw,uv,L.ink);
    t(L.name,0,y-.316*scale,.063,1.871*scale,.46*scale,'#393435',0,{px:68,depth:.018});
    t(L.en,0,y-.722*scale,.067,2.053*scale,.198*scale,'#382e2d',0,{px:42,depth:.018});
  }
  function entranceSign(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{t,b}=q;
    b(0,y+.041,0,3.258,.082,.372,'inside','#ecf0ec',true);
    t('SUSTech',.204,y+.913,.153,2.591,.831,'#fafcf9',0,{px:87,weight:860,depth:.149});
    t('2011−2021',.195,y+.354,.153,2.478,.612,'#199890',0,{px:66,weight:700,depth:.141});
    q.s('cyl12',-1.451,y+.883,.019,.353,.204,.353,'pearl','#ca5529',0,PI*.5);
    b(-1.449,y+.38,.029,.238,.677,.247,'pearl','#be3f22',false,0,0,.16);
    t('10',-1.452,y+.934,.133,.463,.346,'#f6ce80',0,{px:39,weight:740});
    q.c(.016,y+.642,0,3.108,1.264,.343);
  }
  function turnstile(f,x,z,y,turn=0,n=3,open=true){
    const q=frame(f.p(x,z),f.yaw+turn),{pt,s,b,t}=q;
    const step=1.052;
    for(let k=0;k<=n;k++){
      const u=step*(k-n*.5);
      b(u,y+.499,0,.176,.958,1.319,'aluminium','#acb2af',true);
      b(u,y+.085,0,.183,.145,1.35,'metal','#616965');
      b(u,y+.938,0,.181,.043,1.337,'light','#4262b9');
      b(u,y+.987,0,.184,.059,1.346,'metal','#464e51');
      for(const v of [-.355,.355]){
        b(u,y+1.027,v,.147,.031,.202,'pearl','#1c2729');
        b(u,y+1.047,v,.104,.014,.069,'flame','#6bdd94');
      }
      if(k<n){
        b(u,y+1.181,-.422,.048,.366,.047,'metal','#565e5e');
        b(u,y+1.358,-.428,.184,.261,.081,'metal','#2f393b',false,0,.084);
        b(u,y+1.358,-.474,.143,.217,.021,'screen','#438797',false,0,.073);
        b(u,y+1.371,-.494,.093,.029,.012,'light','#acdfbe');
        if(k===0&&!open){
          const obj=new T.Group();obj.position.set(...pt(u+.087,y+.518,0));obj.rotation.y=q.yaw;
          const pivot=new T.Group();obj.add(pivot);getZone(zone).add(obj);
          instancePieces('box','bluepane',[[.413,0,0,.827,.641,.021,'#90aec2']],pivot);
          instancePieces('box','metal',[[.411,.297,0,.816,.031,.031,'#9ea9ad'],[.019,0,0,.041,.657,.039,'#778384']],pivot);
          doors.push({pivot,size:[.827,.641,.037],offset:[.416,0,0],angle:-PI*.487,label:'大厅通行闸'});
        }else{
          b(u+.101,y+.511,-.187,.022,.636,.573,'bluepane','#88acba');
          b(u+step-.101,y+.511,.187,.022,.636,.573,'bluepane','#88acba');
        }
      }
    }
  }
  function collegePorch(f){
    const {i,b,r,p,w,t}=f,L=eastColleges[i],T=typology[i],x=L.x,Y0=floorY(i),h=floorY(i,2),y=Y0;
    const low=T.z0+.375,front=low-(i===15?2.666:3.184),deep=low-front;
    const side=i===15?5.481:2.706,l=x-side,d=x+side;
    const right=d+(i===15?.911:4.997);

    // Pale square tile, warm inner reveal, the exposed horizontal canopy.
    const a=l-2.945;
    slab(r(a,front-.347,right,low),y+.005,.322,'lobby','#e3d7c3','clad','#c6bfae');
    const apron=(l+d)*.5;
    const lift=terrain(p(apron,front-.282),y-.076);
    if(lift>y+.207){
      walkBand(p(apron,front-.189),p(apron,low+.117),lift+.033,y+.021,side*2-.181,{rails:0,depth:.091,key:'lobby',col:'#ded2be'});
    }else if(lift<y-.136)approach(f,apron,front-.339,y,side*2-.231,-1,1.462);
    for(const u of [l+.123,d-.122])b(u,(y+h)*.5,front+deep*.49,.241,h-y,deep+.095,'clad',limestone,true);
    w(a,front,l,front,y,h+.193,.342,'clad',limestone);
    w(a,front,a,low,y,h+.141,.215,'clad',limestone);
    w(right-.164,front,right-.164,low,y,h+.194,.302,'clad',limestone);
    b((a+right)/2,h-.124,front,right-a,.879,.628,'clad',limestone);
    b((a+right)/2,h+.338,front+deep*.441,right-a+.141,.083,deep+.654,'metal','#a6a79e');
    for(const u of [l+.265,d-.266])b(u,y+2.046,(low+front)*.5,.05,4.19,deep+.123,'pearl',L.orange);
    b(x,h-.6,front,2*side-.168,.144,.478,'pearl',L.orange);
    const slats=i===15?22:12;
    for(let j=0;j<slats;j++)b(lerp(l+.227,d-.227,(j+.5)/slats),h-.649,front+deep*.5,.136,.194,deep+.196,'pearl',i===14?'#af5020':'#f3ebd9');
    if(i===15){
      f.post(x,front+.046,y,h-.511,.658,.584,limestone);
      b(x,h-.672,front,right-d+1.62,.141,.842,'clad',limestone);
    }else{
      for(let j=0;j<18;j++){
        const u=lerp(d+.051,right-.194,(j+.5)/18);
        b(u,(y+h)*.5,front+.041,.141,h-y-.279,.497,'metal','#484b48',true);
      }
      if(i===14)entranceSign(f,(d+right)/2,front-.636,y,PI);
      b(x,y+3.598,low+.155,5.029,.911,.328,'pearl',L.face);
      b(x,y+3.933,low+.143,5.246,.151,.357,'metal',L.face);
      t(L.motto,x,y+3.608,low-.033,4.022,.282,'#f3e7d9',PI,{depth:.019,px:42});
      for(const s of [-1,1])b(x+s*2.516,y+1.879,low+.151,.429,3.757,.334,'pearl',L.face,true);
    }
    collegeSymbol(f,l-1.489,front-.197,y+2.371,1,.951);
    // Dark basalt inlay in the surrounding paving and the foyer.
    for(const s of [-1,1])b(x+s*(side-.323),y+.017,front+deep*.5,.07,.02,deep+.313,'stone','#787068');
    if(i!==15){
      turnstile(f,x+.077,low+1.942,y,0,3,false);

      for(let k=0;k<4;k++)b(x,y+.024,low+.632+.388*k,4.609,.021,.104,'stone',i===14?'#8a4b3a':'#8d8b79');
      dayBench(f,L.store+.601,low+3.703,y,3.612,-PI*.5,i===14?'#be5524':'#dea032');
    }
  }
  function northFacade(f){
    const {i,b,p,w}=f,T=typology[i],L=eastColleges[i],y=floorY(i),h=floorY(i,2)-.164;
    const z=T.z0+.374,a=T.x0,d=T.e;
    const left=L.x-(i===15?5.478:2.661),right=L.x+(i===15?5.413:2.652);
    w(a,z,T.n0,z,y-.378,h,.211,'clad',limestone);
    glassTowerEnd(f,T.n0-2.979,T.n0-.18,z-.112,y+.106,h+.232,3);
    if(T.n0<left-.07)facade(p(T.n0,z),p(left,z),y,h,{bays:3,fin:.144,bars:[1.113,2.831]});
    const end=T.n1+.449;
    if(end>right)whiteFrame(f,right,end,z-.071,y,h,-1,Math.max(4,Math.round((end-right)/1.257)),{extra:.245});
    w(end,z,d,z,y-.719,h,.214,'clad',limestone);
    for(let k=0;k<4;k++){
      const x=lerp(end,d,(k+.56)/4);
      b(x,y+2.199,z-.114,1.109,1.669,.066,'vision','#3c535b');
      b(x,y+2.189,z-.168,.061,1.713,.046,'metal','#384447');
    }
    b((a+d)/2,h-.067,z-.162,d-a+.161,.329,.562,'clad','#eee9de');
    collegePorch(f);
  }

  function lantern(f,x,z,h,turn=0){
    const {pt,s,b}=f;
    const scarlet='#bc2921',gold='#d8a44d';
    b(x,h-.131,z,.011,.264,.011,'metal',gold);
    s('ball',x,h-.428,z,.22,.179,.218,'flag',scarlet);
    for(const t of [-1,1])s('cyl16',x,h-.433+.164*t,z,.081,.032,.082,'metal',gold);
    b(x,h-.681,z,.019,.154,.015,'pearl','#cc4f2d');
    s('ball',x,h-.732,z,.042,.061,.041,'flag',gold);
    for(let j=0;j<8;j++){
      const a=PI*j/4;
      const p=pt(x+.217*Math.sin(a),h-.423,z+.217*Math.cos(a));
      bar(pt(x+.082*Math.sin(a),h-.583,z+.082*Math.cos(a)),p,.004,'pearl','#d89348');
      bar(p,pt(x+.077*Math.sin(a),h-.263,z+.077*Math.cos(a)),.004,'pearl','#e2a051');
    }
  }
  function collegeDirectory(f,x,z,y,turn=0){
    const L=eastColleges[f.i],q=frame(f.p(x,z),f.yaw+turn),{p,b,pt,t}=q;
    const w=4.147;
    const uv=decal('directory.'+f.i,768,389,(c,W,H)=>{
      paintRect(c,'#f2efe6',0,0,W,H);paintRect(c,L.face,0,0,W,61);
      paintRect(c,L.ink,0,H-63,W,63);
      c.font='750 28px '+cjk;c.fillStyle='#f0ebe0';c.fillText(L.name+'     ·     书院生活',33,42);
      c.font='650 20px Arial';c.fillText('SUSTech',629,38);
      c.font='600 34px Arial';c.fillText(L.en,281,H-22,452);
      c.fillStyle=L.ink;c.font='700 22px '+cjk;
      for(let i=0;i<3;i++){
        const x=24+249*i;
        c.fillText(['迎新季','学生发展','通识活动'][i],x,96);
        for(let j=0;j<3;j++){
          const u=x+(j%2)*111,v=112+(j>1?82:0);
          paintRect(c,[L.face,'#d5b27c','#5e7478','#789f94'][(i+j)%4],u,v,j===2?99:105,73);
          for(let k=0;k<7;k++){
            c.fillStyle=['#f0d1b5','#c29f82','#f1d8a8'][(k+j)%3];c.beginPath();
            c.arc(u+9+k*13,v+32+(k%2)*8,6.3,0,TAU);c.fill();
            paintRect(c,['#cf6653','#4e697c','#fff6ef','#5c7c6b'][(k+i+j)%4],u+3+k*13,v+38+(k%2)*8,12,19);
          }
        }
        paintRect(c,L.ink,x+113,199,101,3);
        for(let j=0;j<6;j++)paintRect(c,'#777675',x+114,209+j*9,87-j%3*13,2);
        for(let j=0;j<3;j++)paintRect(c,'#706f6f',x,283+j*9,201-j*26,2);
        c.fillStyle=L.ink;
      }
    });
    b(0,y+1.609,0,w+.119,2.178,.085,'aluminium','#818d8f',false);
    atlasPlane(...pt(0,y+1.618,.051),w,2.095,q.yaw,uv);
    b(0,y+2.749,.056,w+.058,.074,.193,'metal','#818a8b');
    b(0,y+2.704,.113,w-.037,.025,.029,'light','#fff6e2');
  }
  function collegePass(f){
    const {i,b,p,r,t,w,post}=f,T=typology[i],L=eastColleges[i],y=floorY(i),h=floorY(i,2)-.208;
    const {a,d,x,store}=L,z0=T.z0+.375,z1=T.z1-.598,west=T.x0,east=T.e;
    const shape=f.poly([[west,z0],[east,z0],[east,-.741],[T.x1,-.741],[T.x1,z1],[west,z1]]);
    slab(shape,y,.678,'lobby','#dfd5c1','clad','#b4aca2',[],true,'clad',limestone);
    northFacade(f);
    // End-wall glazing, greenery, joints and short services visible below
    // the solar collectors. Leave the turn into both stair landings open.
    w(west,z0,west,z1,y-.671,h,.209,'clad',limestone);
    w(east,z0,east,-.745,y-.69,h,.206,'clad',limestone);
    w(east,-.735,T.x1,-.735,y-.684,h,.226,'clad',limestone);
    w(T.x1,-.751,T.x1,z1,y-.753,h,.226,'clad',limestone);
    for(const u of [west,T.x1])for(let k=0;k<4;k++){
      const v=1.137+k*1.309,dir=u<0?-1:1;
      b(u+.116*dir,y+2.108,v,.068,2.416,.694,'vision','#395661');
      b(u+.158*dir,y+2.536,v,.041,.046,.751,'metal','#899190');
    }
    for(const u of [west-.119,east+.107]){
      const sign=u<0?-1:1;
      for(let k=0;k<2;k++){
        const v=z0+.416+k*.21;
        bar(f.pt(u,y-.364,v),f.pt(u,h,v),.059,'metal',i===15?'#b04232':'#d6d5cd');
        for(let j=0;j<3;j++)b(u,y+.707+1.419*j,v,.147,.055,.146,'metal','#999d96');
      }
    }
    const q=L.z,room=a-.081;
    // Frontages of the activity hall, the quieter rooms by the lift and
    // the full-height north passage to the eastern stair.
    const sideZ=1.058;
    wallDoor(p(a,q),p(a,z1),y,h,-q+1.388,2.481,{key:'acoustic',col:'#ebe4d5',shade:'#605c55'});
    const vp=2.997;
    t(L.hall,a-.118,y+2.889,1.402,2.631,.377,'#fffbef',-PI*.5,{bg:L.ink,sub:L.name,px:57});
    wallDoor(p(a,q),p(d,q),y,h,d-a-2.819,1.551,{key:i===14?'inside':'acoustic',col:i===14?'#da5927':'#e1ccab',shade:'#805a43'});
    w(d,q,d,z1,y,h,.179,'parquet','#c1874d');
    w(store,1.107,store,z1,y,h,.152,'inside','#e8dfce');
    wallDoor(p(west,1.107),p(store,1.107),y,h,(store-west)*.508,2.293,{key:'inside',col:'#e8e0d3',shade:L.ink});
    t(i===15?'书院值班室':i===14?'书院事务':'自助打印',lerp(west,store,.508),y+2.816,1.013,1.816,.329,'#f8f4e7',PI,{bg:L.ink,px:44});
    w(west,z1,west+.574,z1,y-.475,h,.259,'clad',limestone);
    whiteFrame(f,west+.571,store,z1,y,h,1,Math.max(3,Math.round((store-west-.57)/1.327)),{extra:.146,low:.33});
    if(i===15){
      for(const X of [store+.316,x-1.066,a-.381])post(X,z1-.125,y,h,.474,.611,limestone);
      const right=x-1.089,left=x-6.61;
      turnstile(f,left+2.521,z1-1.581,y,0,3,false);
      const roof=r(store-.437,z1-.086,a+.532,z1+2.673);
      const low=y+4.289;
      for(let j=0;j<23;j++)b(lerp(store-.279,a+.344,(j+.5)/23),low,z1+1.26,.139,.251,2.741,'pearl','#ece8d9');
      b((store+a)*.5,low+.074,z1+2.497,a-store+.922,.449,.409,'clad',limestone);
      b((store+a)*.5,h-.304,z1+.142,a-store+.629,.921,.333,'clad',limestone);
      t('树 仁 书 院',x+1.01,h-.641,z1+.367,2.477,.441,'#303c42',0,{sub:'SHUREN COLLEGE',px:63});
      b(x+1.117,y+4.169,z1+2.381,2.621,.089,.097,'metal','#959a96');
      const reach=3.682;
      approach(f,x+.363,z1,y,11.716,1,reach);
      for(const u of [x-.945,x-1.931,x-2.958]){
        for(const v of [-2.869,2.74])b(u,y+.986,v,.014,1.934,.025,'metal','#748288');
      }
      b(x-1.944,y+1.069,2.742,2.036,1.569,.039,'glass','#77a5af');
      b(x-1.949,y+1.846,2.742,2.041,.05,.057,'metal','#698d90');
      collegeDirectory(f,a-.161,4.616,y,-PI*.5);
      for(const u of [store+.481,store+2.089,store+3.455])post(u,2.457,y,h,.651,.557,limestone);
      for(let j=0;j<3;j++){
        b(a-.211,y+3.37+j*.18,-1.33,.077,.11,6.862,'oak','#846438');
        for(let k=0;k<17;k++){
          const X=a-.368+rand(-.137,.114),Z=-4.416+k*.388,d=rand(.141,.432);
          arcLeaf(f.pt(X,y+3.481+j*.159,Z),-PI*.5,.18,.18,d,-d*1.432,pick(['#536634','#738435','#60853d']));
        }
      }
      // Light strings across the covered thoroughfare.
      for(const v of [-3.767,1.281,4.239]){
        let last;
        for(let j=0;j<=23;j++){
          const q=j/23,U=lerp(store+.291,a-.137,q),h0=h-.121-.391*Math.sin(PI*q),p=f.pt(U,h0,v);
          if(last)bar(last,p,.005,'metal','#777d77',5);
          last=p;
          if(j%2)b(U,h0-.097,v,.121,.169,.009,'flag',j%4===1?'#a4cecb':'#dfc393',false,.424*Math.sin(j),.186);
        }
      }
    }else{
      facade(p(store,z1),p(a,z1),y,h,{bays:6,fin:.094,privacy:.422});
      b(x,y+1.139,z1-.309,4.36,1.107,.157,'pearl',L.face,true);
      t(L.en,x,y+1.167,z1-.403,3.917,.474,'#f9f3e6',PI,{depth:.019,px:50});
      const right=L.a-.136;
      if(i===14){
        b(right,y+2.092,-2.842,.138,4.168,4.078,'pearl',L.face,true);
        t('Z H I   X I N',right-.103,y+2.399,-2.848,3.477,.888,'#ec995c',-PI*.5,{px:64,weight:820,depth:.033});
        collegeDirectory(f,store+.142,3.924,y,PI*.5);
      }
      if(i===16){
        for(const v of [-5.93,4.585])for(const u of [x-1.604,x+1.592])lantern(f,u,v,h-.124);
        collegeDirectory(f,store+.143,3.893,y,PI*.5);
      }
      f.post(x+1.997,4.956,y,h,.577,.621,limestone);
      planter(...f.pt(x-2.113,y,5.485),.386,14);
      planter(...f.pt(x+2.192,y,5.844),.338,16);
    }
    // Hall window bay and stair-side store.
    facade(p(a,z1),p(d,z1),y,h,{bays:Math.ceil((d-a)/1.415),bars:[1.079,3.155],opening:4,blind:.227});
    w(d,z1,T.x1,z1,y-.591,h,.263,'clad',limestone);
    b((d+T.x1)*.5,y+2.231,z1+.139,T.x1-d-.381,1.671,.076,'louverRail','#868782');
    b((west+T.x1)*.5,h-.059,z1+.141,T.x1-west+.113,.391,.637,'clad',limestone);
    for(const x of [a-.087,d+.119])post(x,z1+.018,y,h,.376,.488,limestone);
    infoPanel(f,west+.136,-1.991,y,PI*.5,L.name,[f.i+' 栋   学生公寓','1 F   '+L.hall,'2–'+f.levels+' F   公寓']);
    slatCanopy(f,store,z0+.122,a,z1-.106,h,i===14);
    for(let j=0;j<6;j++)troffer(f,lerp(a,d,(j+.468)/6),h,(q+z0)/2,1.062,.156);
    for(const x of [west+1.517,store-2.164,d+1.333])troffer(f,x,h,-.347,.986,.409);
    for(const z of [-4.383,.133,4.269])lightAt(f,x,h-.465,z,0xffdfbf,19.03,6.684);
  }

  function spectacleRig(q,x,v,y,w,n=7){
    const {b,s}=q;
    b(x,y-.296,v,w,.059,.068,'metal','#363b3a');
    for(const t of [-.39,.144,.414])b(x+w*t,y-.141,v,.027,.274,.023,'metal','#4b5354');
    for(let j=0;j<n;j++){
      const u=x+w*((j+.5)/n-.5),a=y-.618;
      b(u,y-.384,v,.021,.142,.027,'metal','#222b2d');
      b(u,y-.459,v,.274,.034,.047,'metal','#333939');
      for(const d of [-1,1])b(u+.129*d,y-.548,v,.024,.195,.027,'metal','#373f3e');
      s('cyl12',u,a,v,.116,.256,.116,'metal','#2b3234',0,PI*.5-.683);
      s('cyl12',u,a-.115,v-.094,.104,.049,.104,'metal','#465254',0,PI*.5-.683);
      s('cyl12',u,a-.141,v-.118,.095,.021,.095,'light','#fff0ce',0,PI*.5-.683);
    }
  }
  function whiteSeminarChair(f,x,z,y,turn=0,label='入座树礼书院活动室'){
    const q=frame(f.p(x,z),f.yaw+turn),{s,b,pt}=q;
    s('seat',0,y+.449,0,.449,.049,.452,'pearl','#f6f2e8');
    s('back',0,y+.653,.217,.444,.046,.386,'pearl','#f5f2eb',0,-1.423);
    for(const i of [-1,1]){
      b(i*.197,y+.026,0,.022,.019,.442,'aluminium','#b3b6b0');
      b(i*.197,y+.208,-.204,.022,.462,.022,'metal','#b9bbb7');
      b(i*.197,y+.211,.204,.023,.416,.023,'metal','#a1aaa6');
    }
    q.c(0,y+.323,.022,.441,.666,.436);
    shadow(...pt(0,y,.017),.732,.672,q.yaw,.631);
    seatMarker(...pt(0,y+.479,.005),q.yaw,label,y);
  }
  function squareChair(f,x,z,y,turn=0,col='#f0eddf'){
    const q=frame(f.p(x,z),f.yaw+turn),{s,b,pt}=q;
    s('seat',0,y+.425,.021,.516,.104,.491,'cloth',col);
    s('back',0,y+.715,.273,.495,.081,.497,'cloth',col,0,-1.477);
    for(let j=0;j<5;j++){
      b(0,y+.557+j*.078,.297+j*.008,.424,.009,.011,'cloth','#b7b4ae');
      b(0,y+.551+j*.078,.206+j*.008,.428,.009,.014,'cloth','#dfddd4');
    }
    b(0,y+.254,.006,.071,.291,.069,'aluminium','#adafa8');
    for(const i of [-1,1]){
      b(.238*i,y+.527,.06,.041,.221,.037,'metal','#bdc2bf');
      b(.237*i,y+.648,.052,.058,.042,.254,'inside','#ede7dd');
    }
    for(let j=0;j<5;j++){
      const a=j*2*PI/5;
      b(.136*Math.sin(a),y+.091,.136*Math.cos(a),.047,.047,.281,'metal','#aab0ae',false,a);
      s('cyl8',.254*Math.sin(a),y+.043,.254*Math.cos(a),.039,.042,.041,'metal','#333c3f',a,0,PI*.5);
    }
    q.c(0,y+.361,.027,.493,.712,.477);
    seatMarker(...pt(0,y+.477,0),q.yaw,'在至善堂入座',y);
    shadow(...pt(0,y,0),.816,.766,q.yaw,.653);
  }
  function roundTalk(f,x,z,y,r,n=5,kind=14){
    const q=frame(f.p(x,z),f.yaw),{b,s,pt}=q;
    s('cyl20',0,y+.747,0,r,.053,r,'parquet',kind===14?'#e3af6a':'#ebd2a9');
    postures.round(...q.p(0,0),r,y+.7205,y+.7735);
    s('cyl10',0,y+.381,0,.061,.711,.061,'metal','#8b9597');
    s('cyl14',0,y+.026,0,r*.494,.052,r*.494,'metal','#8b9697');
    // Keep the footwell open between the steel pedestal and the tabletop.
    const disk=(radius,n,h0,h1)=>physicsBlock(seq(n,t=>q.p(radius*Math.sin(TAU*t),radius*Math.cos(TAU*t))),y+h0,y+h1);
    disk(r,20,.7205,.7735);
    disk(r*.494,14,0,.052);
    disk(.061,10,.04,.726);
    for(let j=0;j<n;j++){
      const t=TAU*(j+.02)/n;
      const dx=Math.sin(t),dz=Math.cos(t);
      const d=r+.267;
      if(kind===14)workChair(q,dx*d,dz*d,y,t,'#c06c33','坐在交流圆桌旁');
      else whiteSeminarChair(q,dx*d,dz*d,y,t,'在至善堂圆桌入座');
      s('cyl10',dx*r*.658,y+.822,dz*r*.658,.044,.093,.044,'paper','#f7eddb');
      b(dx*r*.474,y+.853,dz*r*.474,.182,.127,.043,'paper','#eee1cc',false,t);
      b(dx*(r*.474+.024),y+.854,dz*(r*.474+.024),.156,.026,.009,'paper','#8d5542',false,t);
    }
    shadow(...pt(0,y,0),r*2.421,r*2.421,q.yaw);
  }
  function hallScreen(f,q,x,z,y,h,width,opts){
    const {i}=f,L=eastColleges[i],{b,p,t,pt}=q;
    const H=width*540/1152,base=y+.291;
    b(x,base+H*.5,z,width+.173,H+.156,.179,'metal','#262e32');
    const key='presentation'+i;
    const slides=activityScreen(key,L.name+' · '+L.hall,opts);
    sheet(p(x-width*.5,z+.094),p(x+width*.5,z+.094),base,base+H,key,'#fffcf3',IDENTITY_UV);
    b(x,base-.072,z+.046,width+.291,.042,.248,'metal','#34383c');
    for(const s of [-1,1]){
      const u=x+s*(width*.5+.769);
      b(u,h-.727,z+.115,.482,1.076,.387,'inside','#2a3033');
      b(u,h-.747,z+.309,.435,.931,.053,'louverRail','#151d20');
      b(u,h-.398,z+.344,.042,.032,.011,'flame','#f7e5b1');
      b(u,h-.209,z+.109,.057,.494,.063,'metal','#333b3d');
    }
    const pos=speakingDesk(q,x-width*.5-.255,z+1.307,y);
    interact.push({pos,reach:2.283,...slides});
    return slides;
  }
  function hallFitout(f){
    const {i}=f,T=typology[i],L=eastColleges[i],{a,d,z}=L;
    const y=floorY(i),h=floorY(i,2)-.225,away=T.z1-.683;
    const u=(away-z)*.5,len=d-a,v=len*.5;
    const q=frame(f.p((a+d)/2,(z+away)/2),f.yaw-PI*.5),{b,s,p,r,t,pt}=q;
    const x0=-u+.114,x1=u-.117,stage=i===14?.277:0;
    const wallColor=i===14?'#b95e2c':i===15?'#b48c5c':'#d19e69';
    flat(r(x0,-v+.11,x1,v-.086),y+.009,i===16?'parquet':'lobby',i===16?'#936043':i===14?'#d3d0bf':'#bcb5ae');
    for(let j=0;j<15;j++)b(lerp(x0,x1,(j+.5)/15),y+(h-y)*.501,-v+.133,(x1-x0)/15-.012,h-y-.121,.074,'parquet',tint(wallColor,j%3===1?.933:1));
    const sw=Math.min(6.779,(x1-x0)*.593),sy=y+stage;
    if(i===14){
      slab(r(-4.333,-v+.168,4.333,-v+2.473),sy,stage,'velvet','#9c2923','cloth','#892622',[],true,'velvet','#a22e2a');
      stairRun(p(0,-v+3.134),p(0,-v+2.404),y,sy,8.671,2,1,.1,{rails:0,col:'#ae372c',key:'velvet'});
      for(const x of [-4.65,4.65])b(x,y+1.737,-v+.293,.873,3.427,.194,'velvet','#b3241e');
      b(0,h-.427,-v+2.407,10.312,.658,.258,'metal','#282930');
      t('致 新 书 院    ·    慎 思 笃 行    推 陈 出 新',0,h-.436,-v+2.552,8.104,.291,'#ee8462',0,{px:42});
    }
    hallScreen(f,q,0,-v+.278,sy,h,sw,i===14?['中秋游园会','致新诗词大会','学科介绍会']:i===15?['写作工坊','文章诊所','专业介绍会']:['书院导师座谈会','树礼书院开放日','学科交流会']);
    spectacleRig(q,0,-v+2.024,h,8.359,8);
    spectacleRig(q,0,-v+6.57,h,8.682,6);
    const auditorium={q,y,h,x0,x1,u,v};
    if(i===14)zhixinHall(f,auditorium);
    if(i===15)shurenHall(f,auditorium);
    if(i===16)shuliHall(f,auditorium);
    const xs=[-u*.571,0,u*.571];
    for(const x of xs)for(const z of [-v*.579,.254,v*.626])lightAt(q,x,h-.526,z,0xffe8cb,20.17,6.683);
    // Access from the service corridor behind the presentation area.
    b(x0+.029,y+1.393,-v+1.539,.129,2.788,.737,'acoustic',wallColor);
    t('安全出口',x0+.119,y+2.802,-v+2.838,.719,.224,'#ffffff',PI*.5,{bg:'#24794a',sub:'EXIT',px:35});
  }
  function imageWall(f,x,z,y,turn,width,rows=3,n=7){
    const q=frame(f.p(x,z),f.yaw+turn),{p,b,pt}=q;
    const a=width*.5;
    const uv=decal('snapshots.'+rows+'_'+n,656,313,(c,w,h)=>{
      paintRect(c,'#f2efdf',0,0,w,h);
      const sky=['#6a9bbd','#a9cbd5','#6fb8d2','#cfdeb9'];
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
        c.save();c.translate(w*i/n+5,j*h/rows+6);
        const W=w/n-10,H=h/rows-14;c.beginPath();c.rect(0,0,W,H);c.clip();
        paintRect(c,pick(sky),0,0,W,H);
        for(let k=0;k<3;k++){
          const u=rand(-.3,.64)*W,v=rand(-.2,.5)*H,w0=rand(.49,.86)*W;
          paintRect(c,pick(['#e0c39b','#e2e1d2','#ebd9bd']),u,v,w0,H);
          for(let a=0;a<4;a++)for(let b=0;b<6;b++)paintRect(c,'#525955',u+a*w0*.25+1,v+b*H/8+2,w0*.161,H/11);
        }
        for(let k=0;k<4;k++)dot(c,pick(['#597544','#638752','#4f8048']),rand(0,W),H*.581,rand(.067,.226)*W);
        paintRect(c,'#b7ac8b',0,H*.717,W,H*.381);
        for(let k=0;k<11;k++){
          const u=rand(0,W),v=rand(.621,.778)*H;
          dot(c,'#3e342d',u,v,W*.037);
          paintRect(c,pick(['#fff7dc','#a74442','#434859','#397594']),u-.038*W,v+.032*W,.077*W,H*.133);
        }
        c.restore();
      }
    });
    b(0,y+1.694,0,width+.122,2.027,.079,'metal','#9d9f99');
    atlasPlane(...pt(0,y+1.697,.044),width,1.926,q.yaw,uv);
    b(0,y+2.805,.019,width+.116,.047,.114,'metal','#c3c0b3');
  }

  // Upright bottle vendor. The selected bottle drops under gravity into
  // the clear front tray. A user can take it from the tray as a normal prop.
  const drinkPack=[
    ['#7da198','#196744','#e5bf65'],['#d18f40','#522911','#e4c178'],
    ['#c7cece','#24619c','#e4e1d7'],['#914a3a','#c33620','#e3e2d7'],
    ['#cc8b26','#a34523','#86a32e'],['#c6dbd7','#c9e3eb','#0a7193']
  ];
  function vendingBox(f,x,z,y,turn=0,blue=false,plain=false){
    const q=frame(f.p(x,z),f.yaw+turn),{b,s,pt,t}=q;
    const body=blue?'#286480':'#8b302b',charcoal='#252f32',stainless='#959e9e';
    b(0,y+1.055,-.113,1.267,2.063,.663,'pearl',body,true);
    b(0,y+.093,0,1.19,.141,.808,'metal',charcoal,true);
    b(-.176,y+1.194,.241,.859,1.322,.093,'metal','#303b40');
    for(let i=0;i<=5;i++){
      const h=y+.554+i*.259;
      b(-.164,h,.323,.857,.018,.190,'metal',stainless);
      b(-.164,h-.015,.409,.859,.038,.021,'pearl','#454c4e');
      if(i===5)break;
      for(let j=0;j<8;j++){
        const u=-.528+j*.1025,a=(i*3+Math.floor(j/2)+(blue?1:0))%drinkPack.length,
          [water,wrap,cap]=drinkPack[a],height=i===1?.162:.201;
        b(u,h-.015,.422,.061,.024,.007,'paper','#e8dba4');
        if(!plain||!(i+j===5)){
          s('bottle',u,h+height*.5+.012,.344,.037,height,.037,'pearl',water);
          s('cyl10',u,h+height*.471+.012,.344,.038,.078,.038,'pearl',wrap);
          s('cyl10',u,h+height+.008,.344,.018,.023,.018,'pearl',cap);
          b(u,h+height*.48+.012,.384,.032,.027,.005,'paper','#f3ebd1',false,0,0,.198);
        }
      }
    }
    b(-.16,y+1.211,.443,.887,1.365,.014,'bluepane','#737e80');
    q.c(-.159,y+1.304,.347,.919,1.567,.250);
    for(const u of [-.621,.297]){
      b(u,y+1.174,.356,.047,1.497,.227,'pearl',body);
      b(u+(u<0?.037:-.037),y+1.197,.424,.019,1.365,.019,'light','#b9dfdc');
    }
    b(0,y+1.995,.344,1.286,.182,.226,'pearl',body);
    t(blue?'自助饮品':'冷 藏 饮 料',-.125,y+1.991,.464,.705,.119,'#f6f2e5',0,{px:28});
    b(.477,y+1.064,.342,.311,1.702,.227,'metal',charcoal,true);
    b(.474,y+1.442,.463,.275,.472,.058,'inside','#161f21');
    b(.474,y+1.442,.496,.247,.437,.014,'screen',blue?'#206485':'#9b2a18');
    t('选择饮料',.474,y+1.553,.507,.235,.065,'#fdf3e7',0,{px:24});
    s('cyl12',.472,y+1.388,.508,.084,.017,.084,'pearl','#f1ecdd',0,PI/2);
    b(.472,y+1.386,.522,.057,.057,.012,'pearl',body,false,0,0,.785);
    for(let k=0;k<9;k++)b(.411+(k%3)*.062,y+1.119-.052*Math.floor(k/3),.462,.049,.041,.014,'metal',stainless);
    b(.474,y+.913,.472,.098,.044,.073,'light','#6abfac');
    b(.476,y+.687,.484,.148,.187,.046,'aluminium','#a6a5a1');
    b(.476,y+.706,.506,.101,.118,.016,'pearl','#354043');
    b(-.162,y+.294,.246,.847,.346,.041,'inside','#1e262b',true);
    b(-.164,y+.186,.472,.861,.081,.501,'metal','#495355');
    // A smooth solid tray prevents a dropping round bottle striking the
    // diagonal triangle seam halfway across the pan at the point of contact.
    const carrier=new T.Group();
    carrier.position.set(...pt(-.164,y+.186,.472));carrier.rotation.y=q.yaw;
    getZone(zone).add(carrier);
    kinematics.push({pivot:carrier,size:[.861,.081,.501],offset:[0,0,0],active:false});
    for(const u of [-.578,.254])b(u,y+.319,.462,.035,.269,.496,'metal','#414c4e',true);
    b(-.161,y+.231,.706,.871,.097,.039,'metal','#778280',true);
    t('取 物 口',-.164,y+.229,.729,.293,.056,'#ebece4',0,{px:23});
    const item=looseObject({
      name:'瓶装饮料',center:pt(-.154,y+.423,.556),yaw:q.yaw,size:[.079,.208,.079],mass:.429,radius:.097,cylinder:[.209,.04],
      draw:(add,b)=>{
        const [water,wrap,cap]=drinkPack[blue?2:1];
        add('bottle',0,0,0,.038,.198,.038,water);
        add('cyl16',0,-.012,0,.039,.078,.039,wrap);
        add('cyl16',0,.094,0,.017,.021,.017,cap);
        b(0,-.007,.039,.032,.021,.004,'#f9efd2',0,0,.139);
        for(const side of [-1,1])add('cyl16',0,-.012+side*.033,0,.0396,.005,.0396,'#eadba5');
      }});
    // A bottle rolls side-on down the return chute. Picking it up turns it
    // upright in the visitor's hand. The rigid shape remains a cylinder.
    item.quat=new T.Quaternion().setFromEuler(new T.Euler(0,q.yaw,PI*.5,'YXZ'));
    item.mesh.quaternion.copy(item.quat);
    item.enabled=false;item.mesh.visible=false;
    interact.push({pos:world(pt(.474,y+1.413,.489)),reach:1.918,label:'选择一瓶饮料',when:()=>!item.enabled,action(){
      item.enabled=true;item.mesh.visible=true;item.reset?.();return '饮料已落入取物口';
    }});
  }

  function zhixinHall(f,{q,y,h,x0,x1,u,v}){
    const {b,t,pt,s}=q,W=x1-x0;
    for(let j=0;j<15;j++){
      const z=lerp(-v,v,(j+.5)/15);
      b(0,h-.039,z,W,.059,2*v/15-.023,'acoustic','#dedaca');
      for(const dir of [-1,1])b(dir*W*.259,h-.09,z,.043,.069,2*v/15,'aluminium','#c3c4bd');
      if(j%2===1)for(let k=0;k<4;k++){
        const x=lerp(x0,x1,(k+.5)/4);
        if(k===0||k===3)troffer(q,x,h-.104,z,.276,1.092);
        else b(x,h-.132,z,.096,.051,.098,'light','#fff4df');
      }
    }
    const wallZ=v-4.766;
    for(let k=0;k<4;k++)for(let j=0;j<2;j++){
      const X=(j-.5)*1.732,V=-2.277+k*2.126;
      s('seat',X,h-.19,V,1.663,.106,2.033,'acoustic','#e56827');
    }
    const trim='#322f2c';
    b(0,h-.188,wallZ,W,.183,.125,'metal',trim);
    for(const s of [-1,1]){
      const a=1.913*s;
      b(a,h-.582,wallZ,.084,.692,.081,'metal',trim);
      b(s*4.251,h-.583,wallZ,.075,.712,.084,'metal',trim);
      b(s*4.919,(h+y)/2,wallZ,.062,h-y,.079,'metal',trim);
      b(s*5.023,(h+y)*.5,wallZ-.269,.074,h-y,.711,'glass','#7b929a',false,.183*s);
    }
    b(0,h-.974,wallZ,W,.091,.091,'metal',trim);
    b(0,h-.597,wallZ,W-.034,.727,.018,'glass','#83aba9');
    for(let j=0;j<5;j++)lantern(q,-3.688+j*1.834,wallZ-.171,h-.87);
    for(let j=0;j<4;j++)for(const dir of [-1,1]){
      const V=-v+3.994+j*1.875;
      eventTable(q,dir*2.401,V,y,0,4,false,false,'参加致新书院活动');
    }
    for(let j=0;j<3;j++){
      const z=-v+6.222+j*4.103;
      imageWall(q,x0+.037,z,y,PI*.5,3.717,4,6);
    }
    // Preserve room for chair backs and easels behind the workshop tables.
    for(const x of [-3.819,3.826])for(const z of [v-3.902,v-1.619])roundTalk(q,x,z,y,.717,5,14);
    // A portable canvas and paint bench in the rear workshop.
    artStand(q,-2.062,v-1.864,y,.763,0);
    artStand(q,1.889,v-1.803,y,-.485,1);
    f.snow('致新书院 · 105 活动室',eastColleges[14].a+1.352,y,1.404,13.862,y+1.949,.836);
  }

  function artStand(f,x,v,y,turn,k){
    const q=frame(f.p(x,v),f.yaw+turn),{b,pt}=q;
    const timber='#bb8447';
    for(const s of [-1,1])beam(pt(s*.388,y+.047,.224),pt(s*.154,y+1.714,-.043),.054,.042,'oak',timber);
    beam(pt(.014,y+.057,-.546),pt(0,y+1.517,.001),.042,.057,'oak',timber);
    b(0,y+.918,.009,.041,1.856,.041,'oak',timber);
    b(0,y+.683,.177,.912,.058,.297,'oak',timber);
    b(0,y+1.182,.151,.791,.937,.046,'cloth','#eee8de');
    const uv=decal('canvas'+k,208,257,(c,w,h)=>{
      paintRect(c,k?'#a6c3cc':'#d5b48f',0,0,w,h);
      dot(c,k?'#efe99e':'#fdebd9',151,61,24);
      for(let j=0;j<16;j++){
        const y=77+j*13;
        line(c,k?'#d2e7df66':'#dd916e66',0,y,w,y-4,8);
      }
      for(let j=0;j<3;j++){
        c.fillStyle=['#798c78','#49776a','#27594b'][j];c.beginPath();c.moveTo(0,h);
        for(let t=0;t<18;t++)c.lineTo(t*13,131+22*j+Math.cos(t*.672+j)*38);
        c.lineTo(w,h);c.fill();
      }
      for(let j=0;j<8;j++){
        const x=22+j*23,y=109+52*Math.cos(j*.741+.541);
        line(c,'#634730',x,225,x-9,y,5);
        for(let k=0;k<33;k++)dot(c,pick(['#4e7536','#728d35','#a6a137','#bd6a32']),x+rand(-21,14),y+rand(-12,26),rand(5,11));
      }
    });
    atlasPlane(...pt(0,y+1.184,.177),.757,.903,q.yaw,uv);
    q.c(0,y+.841,0,.745,1.671,.624);
    for(let j=0;j<4;j++){
      q.s('cyl10',-.312+j*.108,y+.767,.251,.036,.11,.036,'pearl',pick(['#e1c346','#467b8a','#eb592f','#56784f']));
      q.s('cyl10',-.312+j*.108,y+.835,.251,.039,.028,.039,'metal','#ece9df');
    }
  }
  function shurenHall(f,{q,y,h,x0,x1,u,v}){
    const {b,s,pt,p}=q,W=x1-x0,D=2*v;
    flat(q.r(x0,-v,x1,v),h-.037,'inside','#403e39',[],false,true);
    for(let k=0;k<=6;k++)b(lerp(x0,x1,k/6),h-.207,.026,.113,.357,D,'oak','#896543');
    for(let k=0;k<9;k++)b(0,h-.232,lerp(-v,v,(k+.5)/9),W,.317,.103,'oak','#a58462');
    for(let k=0;k<9;k++)for(let j=0;j<6;j++){
      const X=lerp(x0,x1,(j+.5)/6),V=lerp(-v,v,(k+.5)/9);
      if(k<6){
        b(X,h-.171,V,1.131,.089,.494,'metal','#97988d');
        b(X,h-.216,V,1.073,.037,.444,'light','#fff6d7');
      }else{
        if(!protos.has('halo'))template('halo',new T.TorusGeometry(1,.071,5,22));
        s('halo',X,h-.529,V,.517,.517,.517,'light','#fff9df',0,PI*.5);
        s('halo',X+.13,h-.542,V+.081,.323,.323,.323,'light','#fff9df',0,PI*.5);
        for(const dir of [-1,1])b(X+dir*.412,h-.262,V,.008,.527,.008,'metal','#bac0bc');
      }
    }
    const division=v-6.476;
    b(0,h-.283,division,W,.146,.099,'metal','#3f4648');
    b(0,h-.767,division,W,.791,.033,'glass','#a7b9bc');
    b(0,h-1.213,division,W,.103,.092,'metal','#545956');
    for(let k=0;k<=9;k++)b(lerp(x0,x1,k/9),h-.746,division,.074,.913,.073,'metal','#3d4145');
    for(const dir of [-1,1]){
      const m=dir*3.618;
      b(m,y+1.671,division,4.099,3.342,.138,'inside','#eeeae3',true);
      b(dir*1.586,y+1.483,division-.07,.078,.594,.088,'metal','#343839');
      b(dir*1.589,y+1.483,division+.07,.076,.592,.087,'metal','#343839');
      for(let j=0;j<4;j++)b(m+(j-1.5)*1.028,y+1.672,division,.022,3.341,.151,'metal','#bdc1b9');
      imageWall(q,m,division-.087,y,PI,3.695,2,3);
      imageWall(q,m,division+.086,y,0,3.745,2,3);
    }
    for(let k=0;k<6;k++){
      const z=-v+3.282+k*1.856;
      for(const d of [-1,1]){
        const x=d*2.734;
        b(x,y+.739,z,3.632,.073,.817,'inside','#eeeae0',true);
        postures.rectangle(...q.p(x,z),q.yaw,3.632,.817,y+.7025,y+.7755);
        for(const sign of [-1,1]){
          b(x+sign*1.617,y+.363,z,.102,.678,.649,'metal','#b8beb9');
          b(x+sign*1.617,y+.054,z,.149,.076,.681,'metal','#929894');
        }
        for(let j=0;j<4;j++){
          const u=x+(j-1.5)*.893,v2=z+.698;
          squareChair(q,u,v2,y,0,k===0?'#edece6':'#d2d7ce');
          if((k+j)%2){
            b(u,y+.778,z+.052,.231,.014,.283,'paper','#fcf9ed',false,.041*j);
            b(u+.152,y+.792,z+.058,.018,.014,.139,'metal','#293945');
          }
        }
      }
    }
    const projector=pt(0,h-.772,-v+4.891);
    b(0,h-.433,-v+4.891,.064,.664,.078,'metal','#959c98');
    b(0,h-.763,-v+4.891,.552,.223,.407,'pearl','#edece6');
    s('cyl12',.145,h-.768,-v+4.661,.069,.109,.069,'slot','#d9f7ff',0,PI*.5);
    for(const x of [-3.374,3.217])for(const z of [v-4.828,v-1.872])roundTalk(q,x,z,y,.844,6,15);
    portableBook(q,3.089,y+.775,v-1.63,.249,'#456874','习作选集');
  }
  function shuliHall(f,{q,y,h,x0,x1,u,v}){
    const {b,pt,p,s}=q;
    slatCanopy(q,x0,-v+.02,x1,v-.067,h);
    for(let j=0;j<3;j++){
      const phase=j*1.723;
      let p0;
      for(let k=0;k<47;k++){
        const u=k/46,v0=-v+1.211+u*(2*v-1.846),x=3.376*Math.sin(phase+5.066*u),height=h-.282-.071*Math.cos(phase+5.184*u);
        const a=pt(x,height,v0);
        if(p0)bar(p0,a,.009,'aluminium','#c4c7ba');
        p0=a;
        if(k%4===3)s('ball',x,height-.015,v0,.033,.033,.035,'light','#ffedcf');
      }
    }
    const shift=v-3.379;
    for(let k=0;k<6;k++){
      for(let j=0;j<9;j++){
        const u=(j-4)*.929+(j===4?0:j<4?-.376:.376);
        if(j===4)continue;
        whiteSeminarChair(q,u,-v+3.361+k*1.231,y,rand(-.044,.038));
      }
    }
    for(const x of [-2.933,2.933]){
      b(x,y+.743,v-3.787,2.696,.061,.833,'inside','#eae7da',true);
      postures.rectangle(...q.p(x,v-3.787),q.yaw,2.696,.833,y+.7125,y+.7735);
      for(const d of [-1,1])b(x+1.119*d,y+.357,v-3.787,.061,.719,.644,'metal','#b9bcb5');
      for(let k=0;k<3;k++)whiteSeminarChair(q,x+(k-1)*.837,v-3.081,y,.038*k);
    }
    dayBench(q,3.379,v-.551,y,3.783,0,'#777f66');
    dayBench(q,-3.564,v-.551,y,3.763,0,'#81815e');
    const ctrl={amount:.148,target:.148};
    theatreBlind(q,x1-.133,-v+.189,v-.227,y+.093,h-.157,ctrl);
    b(x1-.111,h-.143,0,.138,.09,2*v-.376,'metal','#a4a597');
    const at=pt(1.803,y+1.261,v-.039);
    b(1.803,y+1.261,v-.066,.171,.193,.084,'inside','#eae9e4');
    interact.push({pos:world(at),reach:1.972,label:()=>ctrl.target<.5?'合上树礼活动室窗帘':'打开树礼活动室窗帘',action(){
      ctrl.target=ctrl.target<.5?1.008:.148;return ctrl.target>.5?'窗帘正在合拢':'窗帘正在打开';
    }});
    animations.push(dt=>{ctrl.amount=lerp(ctrl.amount,ctrl.target,1-Math.exp(-dt*1.326));});
    f.snow('树礼书院 · 103 活动室',.144,y,1.781,14.848,y+1.643,1.313);
  }
  function collegeRooms(f){
    const {i,p,b,pt}=f,T=typology[i],L=eastColleges[i],y=floorY(i),h=floorY(i,2)-.219;
    const west=T.x0,a=west+.432,d=L.store-.337,z1=T.z1-1.048;
    if(i===16){
      officePrinter(f,a+.314,2.375,y,PI*.5);
      officePrinter(f,a+.314,4.094,y,PI*.5);
      skyLounge(f,(a+d)/2+.924,4.01,y,6.271,4.433,true);
      downlightGrid(f,a,1.334,d-a,z1-1.391,h,4,2,{square:true,pitch:1.082});
    }else{
      welcomeDesk(f,(a+d)*.5,z1-2.129,y,PI,L.name);
      for(const x of [a+.388,d-.383]){
        b(x,y+1.034,4.298,.771,2.036,3.622,'oak','#aa7f59',true);
        for(let j=0;j<3;j++)b(x+(x<west+2?.394:-.394),y+1.093,3.117+j*1.114,.036,1.781,1.081,'inside','#ddd6c6');
      }
      downlightGrid(f,a,1.334,d-a,z1-1.391,h,3,2,{square:true,pitch:1.371});
    }
    hallFitout(f);
  }

  // 17 has a split stair core, shifting to the outside of the bedroom grid.
  // The ground floor leaves a covered public cross-route in front of the lifts.
  function slattedVent(f,a,d,z,y,h,side,bar=.114){
    const q=frame(f.p((a+d)*.5,z),f.yaw+(side===1?0:PI)),{b}=q;
    const W=d-a,H=h-y,c=(h+y)/2;
    b(0,c,0,W,H,.126,'metal','#292f31',true);
    const n=Math.max(2,Math.round(W/bar));
    for(let k=0;k<=n;k++)b((k/n-.5)*W,c,.091,.038,H-.018,.101,'metal',k%2?'#465052':'#3f4546',false,.177);
    for(const s of [-1,1]){
      b(s*W*.5,c,.068,.047,H+.023,.119,'metal','#464e50');
      b(0,c+s*(H*.5-.024),.068,W+.073,.047,.128,'metal','#52565a');
    }
    if(W>3.521)for(let j=1;j<W/2.736;j++)b(W*(j/Math.ceil(W/2.736)-.5),c,.134,.067,H,.122,'metal','#484b4d');
  }
  function tower17Floor(f){
    const {i,p,r,pt,b,post,t,w}=f;
    const y=floorY(i),h=floorY(i,2)-.174,delta=h-y;
    const footprint=floorOutline(f,1);
    slab(footprint,y,.322,'tiles','#c4bcae','stone','#918b82');
    rim(footprint,h-.19,h+.116,'clad','#dfdfd7');
    for(const x of [-25.33,-19.25,-13.119,-7.214,-2.433,4.172,10.017,16.282,22.452]){
      post(x,6.154,y,h,.627,.584,limestone);
      if(x!==-19.25)post(x,-6.675,y,h,.628,.614,limestone);
      if(x!==-7.214&&x!==-2.433)b(x,h-.189,-.07,.383,.424,12.526,'clad','#e2ded3');
    }
    for(const z of [-5.729,1.427,5.794]){
      b(-1.358,h-.079,z,47.796,.357,.335,'clad',limestone);
      for(let j=0;j<8;j++){
        const x=-22.451+j*6.035;
        if(z<0&&(x<-6||x>9))continue;
        troffer(f,x,h-.311,z,1.294,.174);
      }
    }
    // North-facing service rooms and public laundry.
    const v=-6.784;
    w(-20.621,v,-7.329,v,y,h,.244,'clad',limestone);
    w(-20.621,v,-20.621,-1.281,y,h,.177,'inside',chalk);
    w(-7.329,v,-7.329,-1.281,y,h,.178,'inside',chalk);
    whiteFrame(f,-20.656,-7.286,-1.186,y,h,1,9,{extra:.083,low:.866});
    for(const x of [-17.881,-14.211,-10.562]){
      slattedVent(f,x-1.461,x+1.462,v-.104,y+1.448,h-.774,-1,.159);
      b(x,y+1.411,v-.197,3.083,.094,.294,'stone','#b4aea3');
    }
    for(let j=0;j<4;j++){
      const u=-19.145+3.432*j;
      b(u,y+.983,-4.483,2.117,1.966,2.226,'metal','#b2b4b3');
      b(u,y+1.115,-3.354,2.026,1.543,.048,'inside','#d2d2cc');
      b(u,y+1.297,-3.313,.834,.328,.041,'metal','#607477');
      for(const x of [-.215,0,.215])b(u+x,y+1.291,-3.285,.152,.14,.032,'metal','#cfccbc');
      b(u,y+2.971,-4.836,.94,1.976,1.069,'aluminium','#a8b0b0');
    }
    w(-7.272,v,-4.39,v,y,h,.224,'clad',limestone);
    w(4.129,v,21.458,v,y,h,.219,'clad',limestone);
    w(4.129,v,4.129,-1.416,y,h,.224,'inside',chalk);
    for(const x of [6.145,9.583,13.697,17.934]){
      b(x,y+2.35,v-.122,2.808,1.832,.061,'vision','#56737b');
      for(const a of [-1,0,1])b(x+1.396*a,y+2.366,v-.175,.063,1.90,.064,'metal','#4a5254');
      b(x,y+2.659,v-.183,2.828,.079,.056,'metal','#4c5555');
    }
    slattedVent(f,4.15,9.608,-1.41,y,h,1);
    laundry(f,9.589,21.455,-6.602,-1.415,y,h,1);
    // Deep vertical ventilation screens are visible behind the southern columns.
    for(const [a,d,l,v,front] of [[-24.929,-19.334,2.261,5.871,'wall'],[4.418,16.124,2.168,5.793,'slats'],[16.124,22.171,2.168,5.793,'wall']]){
      w(a,l,d,l,y,h,.198,'clad',limestone);
      for(const u of [a,d])w(u,l,u,v,y,h,.227,'clad',limestone);
      if(front==='slats')slattedVent(f,a,d,v,y,h,1);
      else w(a,v,d,v,y,h,.201,'clad',limestone);
    }
    for(const [x,z]of [[-23.885,6.061],[18.118,6.031]]){
      for(const s of [0,1]){
        const p0=pt(x+s*.244,y,z);
        cylinder(p0[0],(y+h)*.5,p0[2],.073,delta,'aluminium','#a3aaa5',true,10);
      }
      for(let j=0;j<4;j++){
        b(x+.115,y+.244+1.352*j,z,.512,.046,.227,'metal','#757f7b');
        b(x+.115,y+.224+1.352*j,z+.116,.502,.083,.023,'metal','#717877');
      }
    }
    pipeConnection(f,19.074,6.229,y,3);
    pipeConnection(frame(p(-8.97,-7.112),f.yaw+PI),0,0,y,1);
    for(const x of [-24.011,-22.871,24.277,27.946]){
      post(x,x<0?.835:3.132,y,h,.582,.573,limestone);
    }
    b(-26.272,h-.173,1.124,5.972,.473,.224,'clad',limestone);
    b(25.617,h-.137,3.558,5.757,.493,.228,'clad',limestone);
    b(28.361,h-.242,-.279,.302,.624,7.916,'clad',limestone);
    boardNumber(f,-2.429,6.493,y+2.225,0);
    boardNumber(f,-2.429,-7.016,y+2.229,PI);
    // Masked slab joints, perimeter drains and floor guides.
    for(const v of [-.739,.948])b(-.203,y+.006,v,47.995,.011,.057,'stone','#807a70');
    for(const x of [-2.016,3.611])for(const z of [-3.898,3.745])b(x,y+.008,z,.122,.014,5.461,'stone','#8a867f');
    for(const x of [-11.447,9.573])b(x,y+.012,6.421,19.055,.022,.091,'metal','#797b78');
    approach(f,.801,6.742,y,5.554,1,2.877);
    approach(f,.835,-7.173,y,5.595,-1,1.717);
    approach(f,-14.919,6.744,y,4.725,1,1.665);
    const u=frame(p(28.502,1.407),f.yaw+PI/2);approach(u,0,0,y,3.931,1,1.261);
    f.snow('17 栋 · 架空层',1.162,y,5.578,-6.032,y+1.485,1.757);
  }
  function tower17Social(f){
    const y=floorY(17),h=floorY(17,2)-.229,{b,t,s,pt,p,c}=f;
    skyLounge(f,-15.561,4.18,y,6.981,4.552);
    vendingBox(f,-7.148,3.974,y,0,true);
    vendingBox(f,-8.495,3.974,y,0,false,true);
    b(-7.82,y+1.116,3.294,2.896,2.235,.331,'clad','#9b9c95',true);
    for(const x of [-13.122,-7.19,-2.444])shadow(...pt(x,y,5.812),.932,1.179,f.yaw,.61);
    infoPanel(f,3.79,-3.411,y,-PI/2,'学生宿舍 17 栋',['一层  公共休息区','一层  洗衣房','二层至十四层','学生宿舍']);
    seatWall(f,-11.449,2.348,-6.923,2.348,y);
    dayBench(f,8.159,1.782,y,5.506,0,'#277d74');
    b(-.146,h-.673,4.396,3.099,.478,.21,'oak','#816444');
    for(const x of [-1.128,.838])b(x,h-.334,4.396,.022,.657,.022,'metal','#626963');
    t('电梯厅    ←    17 栋',-.136,h-.663,4.508,2.617,.298,'#f9f3db',0,{px:44});
    for(const x of [-15.01,-3.462,7.383])lightAt(f,x,h-.445,1.983,0xffefd2,13.7,6.2);
    lightAt(f,15.662,h-.547,-3.94,0xf4feff,21.34,7.621);
    for(const x of [-17.261,-11.375,16.215]){
      const u=x===16.215?3.541:3.213;
      b(x,h-.169,u,.205,.177,2.871,'aluminium','#acafae');
      b(x,h-.295,u,1.574,.108,.314,'light','#feedd9');
    }
  }

  // The little cut-block court is laid over the exact triangles reused by the
  // walk controller. Clip each paving run before interpolation, including
  // its drains and border stones, to preserve the sloping terrain under it.
  const stones=[];
  function pavingMaterial(){
    const n=896,c=canvas(n,n),old=seed;seed=9902597;
    if(c){
      paintRect(c,'#534e48',0,0,n,n);
      const nrow=32,H=n/nrow;
      for(let j=0;j<nrow;j++){
        const y=j*H;
        for(let i=-1;i<16;i++){
          const x=(2*i+(j%2))*H;
          const l=177+Math.floor(-25*random()+19*random());
          const warm=rand(-7,10);
          const r=l+warm,g=l-2,b=l-4-warm;
          paintRect(c,'rgb('+r+','+g+','+b+')',x+.672,y+.663,2*H-1.271,H-1.252);
          const s=rand(.74,1.4);
          for(let k=0;k<18;k++){
            const a=rand(x+2,x+2*H-2),v=rand(y+2,y+H-2);
            dot(c,k%2?'#2f312f21':'#eae1cf34',a,v,rand(.28,s));
          }
          line(c,'#f5e9c682',x+1,y+1,x+2*H-1,y+1,.83);
          line(c,'#eee7c44d',x+1,y+1,x+1,y+H-1,.84);
          line(c,'#3236327d',x+1,y+H-1,x+2*H-1,y+H-1,1);
          line(c,'#58544852',x+2*H-1,y+1,x+2*H-1,y+H-1,.85);
        }
      }
      noise(c,37,139167);
    }
    const granite=map(c,3.488,3.488);
    seed=old;
    for(const [key,tex,roughness,factor]of [['setts',granite,.84,-1.4],['ribbon',pavers,.728,-3.21]]){
      const m=standard(key,{map:tex,bumpMap:tex,bumpScale:.007,roughness,polygonOffset:true,polygonOffsetFactor:factor,polygonOffsetUnits:factor,side:T.FrontSide},.051,.11);
      animations.push(()=>{const wet=climate?.wet||0;m.roughness=roughness*(1-.827*wet);m.color.setScalar((key==='setts'?.693:.813)*(1-.347*wet));});
    }
    if(!land?.verts||!land.indices)return;
    const v=land.verts,ii=land.indices,occlusion=land.terrain?.geometry?.attributes?.color?.array;
    for(let k=0;k<ii.length;k+=3){
      const t=ii[k]*3;
      if(v[t]<-335||v[t]>181||v[t+2]<-709||v[t+2]>-419||v[t]<-143&&(v[t+2]<-574||v[t+2]>-425))continue;
      const pts=[];
      for(let j=0;j<3;j++){
        const a=ii[k+j]*3;
        pts.push([v[a]-baseX,v[a+1]-ground,v[a+2]-baseZ,occlusion?clamp(occlusion[a],.42,1.024):.923]);
      }
      const [a,b,c]=pts;
      stones.push([Math.min(a[0],b[0],c[0]),Math.min(a[2],b[2],c[2]),Math.max(a[0],b[0],c[0]),Math.max(a[2],b[2],c[2]),pts]);
    }
  }
  function clipCourse(points,axis,t,sign){
    const out=[];
    let a=points[points.length-1],u=sign*(a[axis]-t);
    for(const b of points){
      const v=sign*(b[axis]-t);
      if((u<0)!==(v<0)){
        const p=mix3(a,b,u/(u-v));p[axis]=t;out.push(p);
      }
      if(v>=0)out.push(b);
      u=v;a=b;
    }
    return out;
  }
  function courtRect(f,x,z,u,v,key='setts',col='#e5ddcf',gap=.018){
    const corners=f.r(x,z,u,v);
    if(!stones.length){
      const n=Math.ceil((u-x)/1.12),m=Math.ceil((v-z)/1.14);
      const pp=(j,k)=>f.p(lerp(x,u,j/n),lerp(z,v,k/m));
      for(let j=0;j<n;j++)for(let k=0;k<m;k++){
        const A=[pp(j,k),pp(j,k+1),pp(j+1,k+1),pp(j+1,k)];
        quad(key,col,...A.map(p=>to3(p,terrain(p)+gap)),A.map(f.uv));
      }
      return;
    }
    const xx=corners.map(p=>p[0]),zz=corners.map(p=>p[1]);
    const xmin=Math.min(...xx),zmin=Math.min(...zz),xmax=Math.max(...xx),zmax=Math.max(...zz);
    const yf=f.yaw,ox=f.center[0],oz=f.center[1],c=Math.cos(yf),s=Math.sin(yf);
    for(const [l,t,r,d,points]of stones){
      if(l>xmax||r<xmin||t>zmax||d<zmin)continue;
      let poly=points.map(([a,h,b,k])=>[(a-ox)*c-(b-oz)*s,h,(a-ox)*s+(b-oz)*c,k]);
      poly=clipCourse(poly,0,x,1);if(poly.length<3)continue;
      poly=clipCourse(poly,0,u,-1);if(poly.length<3)continue;
      poly=clipCourse(poly,2,z,1);if(poly.length<3)continue;
      poly=clipCourse(poly,2,v,-1);if(poly.length<3)continue;
      for(let k=1;k+1<poly.length;k++){
        const pts=[poly[0],poly[k],poly[k+1]],A=pts.map(a=>f.pt(a[0],a[1]+gap,a[2]));
        const n=normal(...A);
        if(Math.abs(n[1])<.3)continue;
        if(n[1]<0){A.reverse();pts.reverse();}
        tri(key,col,...A,pts.map(([a,h,b])=>[a,-b]),pts.map(p=>p[3]));
      }
    }
  }
  function courtLine(a,b,width,col='#e5ddcf',opts={}){
    const key=opts.key||'setts',W=width*.5,f=frame(a,rot(a,b)),D=len(a,b);
    const z=opts.gap||.018,r=opts.border||.164;
    courtRect(f,0,-W,D,W,key,col,z);
    if(!opts.flat){
      const inset=opts.inset||Math.min(1.104,W*.331),start=opts.start||0,end=opts.end||D;
      for(const side of [-W+inset,W-inset]){
        courtRect(f,start,side-r*.5,end,side+r*.5,'ribbon',opts.line||'#a7a59c',z+.007);
      }
    }
    return f;
  }
  function deckStones(f){
    if(f.i===14||f.i===15||f.i===16){
      const i=f.i,u=eastColleges[i].x,s=i===15?5.412:2.662;
      const z=typology[i].z0+.375-(i===15?2.666:3.184);
      courtRect(f,u-s,z-.733,u+s,z+1.013,'lobby','#e3d7c3',.041);
    }
    if(f.i===13){
      const q=blocks[14];
      courtLine(f.p(18.995,-21.653),q.p(-20.53,-15.228),5.271,'#ebdec8',{line:'#c0beb3',gap:.019});
      courtLine(f.p(-25.151,-25.687),q.p(-21.097,-16.715),4.173,'#e7dbce',{line:'#aeada9',gap:.022});
    }
    if(f.i===14){
      const q=blocks[15];
      courtRect(f,-21.847,-18.147,19.076,-8.153);
      courtLine(f.p(-24.627,-15.24),f.p(21.228,-15.24),9.183,'#e2d9ca',{line:'#aeadad',gap:.024,inset:1.284});
      courtLine(f.p(19.165,-15.222),q.p(-9.006,15.214),7.31,'#e4dcca',{line:'#cfceca',gap:.021});
      for(const x of [-19.267,-.483,15.821])courtRect(f,x,-17.611,x+.164,-10.762,'ribbon','#c0c0bb',.032);
    }
    if(f.i===15){
      const q=blocks[16];
      courtLine(f.p(-9.473,18.632),f.p(-9.473,8.024),7.845,'#e3dcca',{gap:.017,flat:true});
      courtRect(f,-22.151,-18.522,19.067,-7.413,'ribbon','#d3cfbf');
      courtLine(f.p(-19.619,-14.583),f.p(20.67,-14.583),8.906,'#dcd6c9',{key:'ribbon',line:'#8a8781',gap:.026});
      const u=f.p(-9.311,-14.729),v=f.p(-9.311,-28.621),w=q.p(-34.817,-18.442);
      courtLine(u,v,9.337,'#dcd6cc',{key:'ribbon',line:'#888888',gap:.029});
      courtLine(v,w,10.294,'#ccc6b9',{key:'ribbon',line:'#8b8984',gap:.017});
      courtLine(f.p(18.558,-14.244),q.p(-23.004,-16.338),6.302,'#d3cdbf',{gap:.021});
      courtLine(u,q.p(-24.118,-13.343),3.366,'#ddd6c9',{key:'ribbon',line:'#908785',gap:.024,flat:true});
    }
    if(f.i===16){
      const q=blocks[17];
      courtRect(f,-35.193,-22.711,20.222,-9.217);
      courtLine(f.p(-36.81,-15.243),f.p(27.925,-15.243),8.812,'#dfd7c9',{line:'#dfdfdb',gap:.024,inset:1.995,border:.247});
      courtLine(f.p(21.725,-15.839),q.p(28.774,12.491),6.351,'#dfd8cd',{line:'#c2beb5',gap:.022});
      courtLine(f.p(11.343,-15.592),q.p(6.519,13.495),4.157,'#ddd7c7',{gap:.019,flat:true});
      courtLine(f.p(-27.862,-14.663),blocks[15].p(23.864,-15.136),4.011,'#d6cfbf',{key:'ribbon',gap:.022,flat:true});
      for(const x of [-33.191,-13.983,10.357])courtRect(f,x,-18.612,x+.071,-11.906,'ribbon','#948f87',.034);
    }
    if(f.i===17){
      courtRect(f,-25.684,6.674,29.717,17.016);
      courtLine(f.p(-24.784,12.875),f.p(32.464,12.875),8.157,'#d8cbbc',{gap:.022,line:'#b6b8b7',inset:1.542});
      courtLine(f.p(29.915,-19.131),f.p(29.915,15.675),5.22,'#dad6ca',{gap:.025,line:'#b1aca3',inset:.724});
      courtLine(f.p(-29.771,-15.438),f.p(30.371,-15.438),5.763,'#d8cdb9',{gap:.021,flat:true});
      courtRect(f,-2.651,-14.218,4.113,-7.143);
      courtRect(f,24.063,3.107,28.981,9.392);
      for(let j=0;j<11;j++){
        const x=-24.75+j*4.861;
        courtRect(f,x,-18.311,x+.173,-12.583,'ribbon','#e7e4d6',.028);
      }
      for(const x of [-17.284,-4.193,4.213,15.941])courtRect(f,x,6.738,x+.176,16.783,'ribbon','#b6afa2',.031);
    }
  }

  // Slender white steel posts and slightly sagging membrane, based on the
  // charging shelters facing Shuren and Shuli in the 2021 promenade survey.
  function chargingShelter(f,x,z,yaw,n,style=0){
    const q=frame(f.p(x,z),f.yaw+yaw),{b,p,pt,s,t}=q;
    const spacing=style===1?3.719:4.417,span=n*spacing,a=-span*.5,d=span*.5;
    const grade=u=>terrain(p(u,0),f.g);
    const white=style===2?'#278484':'#e3e4de',silver='#a4b3b6',charcoal='#384447',warm='#b84f24';
    const ha=grade(a),hd=grade(d),raise=u=>lerp(ha,hd,(u-a)/span);
    const Y0=(u,v)=>raise(u)+2.529+.081*v;
    const front=style===1?1.215:1.509,reset=style===1?-1.173:-1.413;
    courtRect(q,a-.319,reset-.234,d+.294,front+.319,'setts','#c2b7a4',.028);
    for(const v of [reset+.14,front-.149])courtRect(q,a-.249,v-.041,d+.249,v+.041,'ribbon','#f1efdf',.038);
    for(const x of [a-.11,d+.111])courtRect(q,x-.044,reset-.111,x+.044,front+.143,'ribbon','#f7f5eb',.038);
    const railV=reset+.216;
    for(let k=0;k<=n;k++){
      const x=a+spacing*k,y=terrain(p(x,railV),f.g)+.015;
      const h=Y0(x,railV),tip=h+(style===2?.067:1.212);
      b(x,y+.114,railV,.319,.228,.324,'clad','#bcb8ad',true);
      b(x,y+.233,railV,.231,.026,.246,'aluminium',silver);
      for(const j of [-1,1])for(const u of [-1,1])s('cyl6',x+j*.089,y+.252,railV+u*.089,.019,.037,.019,'aluminium',silver);
      b(x,(tip+y+.224)*.5,railV,.107,tip-y-.224,.146,'metal',white,true);
      for(const z of [reset,front])b(x,Y0(x,z)+.015,z,.062,.147,.062,'metal',silver);
      beam(pt(x,h-.146,railV),pt(x,Y0(x,front)-.049,front),.132,.099,'metal',white);
      beam(pt(x,h-.773,railV),pt(x,Y0(x,.066)-.133,.066),.089,.084,'metal',white);
      if(style!==2){
        for(const v of [.022,front-.042]){
          const top=pt(x,tip-.068,railV),toe=pt(x,Y0(x,v)+.019,v);
          bar(top,toe,.012,'aluminium',white,6);
          bar(mix3(top,toe,.079),mix3(top,toe,.144),.022,'metal',silver,7);
          b(x,tip-.077,railV+.076,.061,.137,.081,'metal',white);
        }
        for(const direction of [-1,1])if(k+(direction>0?1:0)>0&&k+(direction>0?1:0)<=n){
          const top=pt(x,tip-.047,railV),toe=pt(x+direction*spacing*.427,Y0(x+direction*spacing*.427,reset)+.1,reset);
          bar(top,toe,.009,'metal',white,6);
        }
      }
      if(k===n)continue;
      const d=x+spacing;
      const shape=(u,v)=>{
        const z=lerp(reset,front,v),r=lerp(x,d,u);
        const sag=.137*Math.sin(u*PI)*Math.sin(v*PI*.9);
        return pt(r,Y0(r,z)+.071-sag,z);
      };
      for(let j=0;j<6;j++)for(let l=0;l<5;l++){
        const u=j/6,t=l/5;
        const A=shape(u,t),B=shape(u,t+.2),C=shape(u+1/6,t+.2),D=shape(u+1/6,t);
        quad('cloth',style===3?'#348cb1':style===2?'#d2e6e3':'#edece7',A,B,C,D,[[u,t],[u,t+.2],[u+1/6,t+.2],[u+1/6,t]],[.824,.974,.945,.844]);
      }
      for(const v of [reset,front]){
        beam(pt(x,Y0(x,v)+.046,v),pt(d,Y0(d,v)+.046,v),.122,.092,'metal',white);
        beam(pt(x,Y0(x,v)+.11,v),pt(d,Y0(d,v)+.11,v),.015,.109,'aluminium','#9facaa');
      }
      const mid=(x+d)*.5;
      troffer(q,mid,Y0(mid,.181)-.164,.181,1.251,.091);
      if(k%2===1)lightAt(q,mid,Y0(mid,.131)-.311,.131,0xfff3e2,8.132,3.147,false);
      beam(pt(x,raise(x)+.877,railV),pt(d,raise(d)+.877,railV),.121,.081,'metal',white);
      const slots=style===1?4:5;
      for(let j=0;j<slots;j++){
        const u=x+spacing*(j+.5)/slots;
        const yy=grade(u);
        if(j%2===0&&style!==2){
          const h=raise(u)+.895,ed=railV+.113;
          b(u,h,ed,.322,.203,.157,'metal',charcoal);
          b(u,h+.011,ed+.081,.287,.172,.023,'pearl','#d3ddd6');
          for(const sign of [-1,1]){
            const a=u+sign*.079;
            s('cyl10',a,h,ed+.098,.043,.02,.043,'metal','#222a29',0,.5*PI);
            b(a,h+.067,ed+.093,.028,.015,.013,'light',j%3?'#7eb372':'#eba04c');
          }
        }
        if(j===slots-1&&k%2===0||j===0&&k%3===1)continue;
        const pp=p(u,rand(-.139,.117));
        bikeBays.push({x:pp[0]+baseX,z:pp[1]+baseZ,a:q.yaw+rand(-.097,.109),t:Math.floor(random()*7),y:ground+terrain(pp,yy)+.031});
      }
      for(let j=0;j<slots;j++){
        const u=x+spacing*(j+.5)/slots,v=railV+.701,level=terrain(p(u,v));
        const A=pt(u-.084,level+.072,v-.161),B=pt(u-.084,level+.458,v+.034);
        const C=pt(u+.084,level+.458,v+.034),D=pt(u+.084,level+.072,v-.161);
        for(const [a,b]of [[A,B],[B,C],[C,D]])bar(a,b,.016,'aluminium',silver,6);
      }
    }
    if(style!==2){
      const center=a+spacing*(style===1?.749:.693),h=Y0(center,front);
      b(center,h-.162,front+.028,1.714,.337,.069,'metal',charcoal);
      t('非机动车充电区',center,h-.157,front+.073,1.576,.213,'#f3f1de',0,{px:39});
      const x=d-.196,z=railV+.081,y=grade(x)+.057;
      b(x,y+1.287,z,.381,.533,.304,'metal','#dcdcd2');
      b(x,y+1.312,z+.156,.322,.294,.019,'pearl',warm);
      t('充电',x,y+1.327,z+.168,.258,.122,'#fff3df',0,{px:26});
      b(d+.361,y+.328,z,.493,.664,.292,'metal','#c23522',true);
      t('灭火器',d+.361,y+.353,z+.149,.422,.136,'#fff8d9',0,{px:26});
    }
  }
  function coveredWalk(a,b,width=2.627,height=2.86,single=false){
    const axis=unit(a,b),n=left(axis),W=width*.5,D=len(a,b),A=terrain(a),B=terrain(b);
    const z=rot(a,b),count=Math.ceil(D/3.957),r=width*.5;
    const h=(t,s)=>lerp(A,B,t)+height+.045*s;
    const p=(t,s)=>offset(mix2(a,b,t),n,s),P=(t,s,y=0)=>to3(p(t,s),h(t,s)+y);
    const col='#4e5c5f',head='#738081';
    for(let j=0;j<=count;j++){
      const t=j/count,u=(j+1)/count;
      for(const side of (single?[1]:[-1,1])){
        const x=side*(W-.163),q=p(t,x),y=terrain(q),base=y+.038,top=h(t,x)-.045;
        box(q[0],(base+top)*.5,q[1],.088,top-base,.113,'metal',col,z,true);
        box(q[0],base+.059,q[1],.193,.127,.217,'metal',head,z);
        if(single)beam(P(t,x,-.726),P(t,.067,-.113),.078,.076,'metal',col);
      }
      beam(P(t,-r,-.083),P(t,r,-.083),.121,.091,'metal',col);
      if(j===count)continue;
      for(const x of [-r,0,r])beam(P(t,x),P(u,x),x?.174:.108,x?.086:.046,'metal',col);
      quad('pearl','#818987',P(t,-r,.03),P(t,r,.03),P(u,r,.03),P(u,-r,.03),IDENTITY_UV,[.8,1,.9,.82]);
      const m=(u+t)*.5;
      beam(P(m,-r,-.05),P(m,r,-.05),.091,.068,'metal',head);
      if(j%2)beam(P(m-.157/count,-.111,-.065),P(m+.157/count,-.111,-.065),.041,.083,'light','#fff1da');
    }
  }

  function createHedge(){
    const n=768,c=canvas(n,n),saved=seed;seed=680686;
    if(c){
      paintRect(c,'#202b15',0,0,n,n);
      for(let k=0;k<4200;k++){
        const x=rand(0,n),y=rand(0,n),u=rand(12,35),ang=rand(0,TAU);
        const lum=rand(.491,1.168)*(.739+.35*k/4200);
        const q=Math.floor(lum*rand(85,147));
        const col='rgb('+Math.round(q*.726)+','+q+','+Math.round(q*.337)+')';
        for(const i of x<40?[0,n]:x>n-40?[0,-n]:[0])for(const j of y<40?[0,n]:y>n-40?[0,-n]:[0]){
          c.save();c.translate(x+i,y+j);c.rotate(ang);
          c.strokeStyle='#14211668';c.lineWidth=1.4;
          c.beginPath();c.moveTo(-u*.5,1);c.quadraticCurveTo(-.14*u,-.574*u,.5*u,-1);
          c.quadraticCurveTo(.141*u,.41*u,-u*.5,1);
          c.fillStyle=col;c.fill();c.stroke();
          line(c,'#ecfcc42e',-u*.43,.26,u*.293,-1.34,.99);c.restore();
        }
      }
      noise(c,23);
    }
    const hedge=map(c,1.444,1.444);
    standard('leafWall',{map:hedge,bumpMap:hedge,bumpScale:.031,roughness:.77},.104,.158);
    seed=saved;
  }
  function hedgeLine(a,b,h=1.673,width=.677,opt={}){
    const D=len(a,b),n=Math.max(1,Math.ceil(D/1.156)),axis=unit(a,b),v=left(axis),r=width*.5,t=rot(a,b);
    const p=(s,u=0)=>offset(mix2(a,b,s),v,u);
    const y0=k=>terrain(p(k/n),0)+.031;
    const edge=Array.from({length:n+1},(_,k)=>y0(k)+h+rand(-.022,.038));
    const pt=(k,u,y)=>to3(p(k/n,u),y),stone=opt.stone||'#9a9888';
    const surface=opt.col||'#e1e2cc';
    const ends=k=>[pt(k,-r,edge[k]),pt(k,r,edge[k])];
    for(let k=0;k<n;k++){
      const A=y0(k),B=y0(k+1),upper=edge[k],top=edge[k+1];
      const x=D*k/n,w=D*(k+1)/n;
      for(const sign of [-1,1]){
        const v=sign*r;
        const Q=[pt(k,v,A+.146),pt(k+1,v,B+.146),pt(k+1,v*.935,top),pt(k,v*.935,upper)];
        const tex=[[x,0],[w,0],[w,h],[x,h]],gain=[.442,.417,.93,.996];
        if(sign<0){Q.reverse();tex.reverse();gain.reverse();}
        quad('leafWall',surface,...Q,tex,gain);
      }
      const [q0,q1]=ends(k),[p0,p1]=ends(k+1);
      quad('leafWall',surface,q0,q1,p1,p0,[[x,0],[x,width],[w,width],[w,0]]);
      const start=pt(k,0,A+.07),end=pt(k+1,0,B+.07);
      beam(start,end,.194,width+.068,'stone',stone);
      const mid=mix3(start,end,.5),m=Math.min(upper,top)-Math.max(A,B);
      if(m>.14)collider(mid[0],mid[1]+m*.42,mid[2],D/n+.022,m*.959,width-.024,t);
      if(k===0||k===n-1){
        const first=k===0?0:n;
        const v=y0(first);
        sheet(p(first/n,-r),p(first/n,r),v+.142,edge[first],'leafWall',surface,null,[.393,.426,.972,.984]);
      }
      for(let j=0;j<18;j++){
        const u=random(),s=(k+u)/n,side=j%3===0?r:j%3===1?-r:rand(-r,r);
        const y=lerp(upper,top,u)-rand(.012,.136);
        const q=p(s,side),leaf=pick(['#49612b','#5c8737','#517c2a','#80a73b','#80a544']);
        for(let j=0;j<2;j++)arcLeaf([q[0],y,q[1]],rand(0,TAU),.032,.049,.098,rand(.048,.123),leaf);
      }
      if(opt.flowers)for(let j=0;j<10;j++){
        const s=(k+random())/n,side=rand(-.73,.73)*r,y=lerp(upper,top,s*n-k);
        const [x,z]=p(s,side);
        stamp('morsel','inside',pick(opt.flowers),x,y+.034,z,.051,.031,.058,random());
      }
    }
  }
  function bracedTree(f,x,z,h,w=1.553,shape=2,fixed=false){
    const {p,pt,b,s}=f,q=p(x,z);
    const y=terrain(q,f.g)+.027,edge=.387;
    if(!fixed)planterBox(f,x,z,y,w,w,{h:edge,fill:.4,green:4,tall:0,spacing:.52,stone:'#c5c4bc'});
    const root=fixed?y:y+edge;
    tree(q,h,shape,.877,root,false);
    const level=root+h*.341;
    for(let k=0;k<3;k++){
      const a=k*TAU/3+.36,r=w*.42,u=Math.sin(a),v=Math.cos(a);
      const low=pt(x+r*u,root+.024,z+r*v),top=pt(x+.112*u,level+.139,z+.112*v);
      bar(low,top,.027,'metal','#888e86',7);
      bar(low,mix3(low,top,.087),.043,'metal','#848580',6);
      bar(mix3(low,top,.877),mix3(low,top,.932),.045,'metal','#6b7773',6);
    }
    s('cyl10',x,level,z,.142,.092,.142,'metal','#626d66');
    f.c(x,root+.954,z,.254,1.993,.248);
  }
  function chargingMarker(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,s,pt,t}=q;
    b(0,y+1.468,0,.098,2.935,.098,'metal','#d4d8d4',true);
    b(0,y+.188,0,.149,.376,.149,'metal','#a9aeae');
    b(.291,y+2.485,0,.603,.772,.077,'aluminium','#afb4b4');
    b(.292,y+2.485,.043,.564,.728,.011,'pearl','#236494');
    t('P',.291,y+2.617,.053,.384,.416,'#fff9ed',0,{px:48});
    t('自行车',.291,y+2.295,.052,.486,.128,'#fff3df',0,{px:28});
    b(-.034,y+2.697,0,.033,.059,.156,'metal','#989f9c');
  }
  function shortLamp(f,x,z,height=3.242){
    const {b,p,pt,s}=f,y=terrain(p(x,z),f.g);
    const u=pt(x,y+height,z),v=pt(x,y,z);
    bar(v,u,.039,'metal','#555e5d',8);
    bar(v,mix3(v,u,.104),.086,'metal','#555e5d',8);
    f.c(x,y+height*.5,z,.096,height,.096);
    s('cyl16',x,y+height-.058,z,.134,.113,.134,'metal','#414749');
    s('cyl16',x,y+height+.024,z,.157,.06,.157,'light','#ffedc5');
    s('cyl16',x,y+height+.068,z,.247,.031,.247,'metal','#535958');
    s('cyl12',x,y+height+.109,z,.152,.057,.152,'metal','#636963');
    lightAt(f,x,y+height-.122,z,0xffedd6,8.461,5.463,false);
  }
  function sortBins(f,x,z,turn=0){
    const {b,s,pt,t,p,c}=frame(f.p(x,z),f.yaw+turn);
    for(const [k,col]of ['#b82f2b','#368661','#28629a','#495155'].entries()){
      const u=(k-1.5)*.597,y=terrain(p(u,0),f.g)+.032;
      b(u,y+.437,0,.512,.781,.501,'pearl',col,true);
      b(u,y+.815,.011,.538,.099,.501,'pearl',tint(col,.86));
      b(u,y+.878,.056,.523,.079,.419,'pearl',col,false,0,.106);
      b(u,y+.84,-.238,.429,.082,.073,'metal','#494c4a');
      for(const du of [-.203,.203])s('cyl8',u+du,y+.06,-.191,.061,.068,.061,'metal','#242c28',0,0,PI/2);
      b(u,y+.594,.254,.139,.123,.01,'paper','#f5efe0');
      b(u,y+.594,.261,.079,.077,.01,'pearl',col,false,0,0,.392);
      t(['有害垃圾','厨余垃圾','可回收物','其他垃圾'][k],u,y+.426,.254,.414,.081,'#f5f0ea',0,{px:22});
    }
  }

  function serviceTrike(f,x,z,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{b,p,t,s,c,pt}=q;
    const red='#ac3028',cream='#e8e8db',chassis='#343939',alloy='#aeb5b5',rubber='#283235';
    const h=terrain(p(0,0));
    for(const [x,z]of [[-.502,.751],[.502,.751],[0,-1.025]]){
      const y=terrain(p(x,z))+.267;
      s('cyl18',x,y,z,.247,.139,.247,'cloth',rubber,0,0,PI*.5);
      s('cyl18',x,y,z,.175,.148,.175,'aluminium',alloy,0,0,PI*.5);
      s('cyl10',x,y,z,.125,.159,.125,'metal',chassis,0,0,PI*.5);
      s('cyl10',x,y,z,.083,.168,.083,'metal',alloy,0,0,PI*.5);
      for(let k=0;k<6;k++){
        const theta=TAU*k/6;
        b(x,y+Math.sin(theta)*.118,z+Math.cos(theta)*.118,.164,.023,.101,'metal',alloy,false,0,-theta);
      }
    }
    b(0,h+.316,.417,.831,.251,1.794,'metal',chassis,true);
    b(0,h+.502,.624,1.168,.171,1.624,'metal',red,true);
    b(0,h+.858,.624,1.137,.681,1.573,'pearl',red,true);
    b(0,h+.933,.626,1.146,.307,1.585,'paper',cream);
    b(0,h+1.201,.625,1.177,.034,1.631,'metal','#9f2924');
    for(const side of [-1,1]){
      const u=.559*side;
      for(const v of [-.117,1.413])b(u,h+1.215,v,.037,1.341,.052,'metal',red);
      for(const v of [-.082,.625,1.361])b(u,h+.893,v,.066,.611,.081,'metal',red);
      b(u,h+1.677,.563,.047,.317,1.614,'cloth',red);
      b(u,h+.547,1.459,.107,.077,.069,'flame','#a62719');
      t('校 园 服 务',side*.57,h+.938,.641,1.219,.207,'#a4342c',side*PI*.5,{px:30});
      t('校园服务',side*.581,h+1.676,.619,.876,.191,'#fff7db',side*.5*PI,{px:30});
      bar(pt(side*.103,h+.251,-1.041),pt(side*.103,h+.861,-.868),.033,'metal',alloy,8);
    }
    t('校 园 服 务',0,h+.934,1.422,.879,.217,'#a42d21',0,{px:32});
    b(0,h+1.858,.11,1.222,.062,2.767,'pearl',red);
    b(0,h+1.897,.11,1.169,.021,2.692,'pearl','#d65449');
    b(0,h+.526,-.547,.729,.237,.737,'pearl',red,true);
    s('seat',0,h+.746,-.434,.721,.149,.447,'cloth',chassis);
    s('seat',0,h+.963,-.231,.687,.126,.379,'cloth',chassis,0,-1.447);
    b(0,h+.971,-.917,.421,.498,.205,'pearl',red,true,0,.239);
    for(const side of [-1,1]){
      bar(pt(side*.398,h+.835,-.993),pt(side*.472,h+1.853,-1.129),.026,'metal',red,7);
      bar(pt(.058*side,h+1.132,-.899),pt(.42*side,h+1.175,-.769),.034,'metal',chassis,7);
      b(.253*side,h+.979,-1.022,.173,.083,.071,'light','#f0bf62');
    }
    b(0,h+1.396,-1.071,.879,.802,.017,'bluepane','#88a2ab',false,0,-.121);
    b(0,h+.914,-1.106,.206,.141,.036,'light','#f4e4b1',false,0,-.167);
    c(0,h+.424,-1.011,.583,.613,.371);
  }
  function easternCourt(f){
    const {i,b,p,pt,t,s}=f;
    const hedge=(a,c,d,v,h=1.511,w=.729,opts={})=>hedgeLine(p(a,c),p(d,v),h,w,opts);
    const flowers=['#df5c31','#b5292f','#d34e2b','#f7a333'];
    if(i===14){
      hedge(-20.973,-11.428,-13.031,-11.428,1.591,.867);
      hedge(1.517,-11.495,18.744,-11.495,1.716,.924);
      hedge(-19.327,-18.451,-12.443,-18.451,.788,1.803);
      hedge(-8.112,-19.284,6.445,-19.284,.525,1.037,{flowers});
      hedge(-8.219,-18.011,6.496,-18.011,.382,.904);
      coveredWalk(p(1.474,-9.718),p(20.319,-9.718),2.426,2.692,true);
      coveredWalk(p(20.277,-9.661),blocks[15].p(-4.446,10.486),2.571,2.931,true);
      for(const [x,z] of [[-9.641,-18.113],[8.622,-18.871]])bracedTree(f,x,z,6.618,1.92,1);
      for(const x of [-19.202,.979,14.647])shortLamp(f,x,-12.122,2.947);
      pipeConnection(f,1.479,-11.766,terrain(p(1.479,-11.766)),1);
      sortBins(f,-18.823,-10.151,PI);
    }
    if(i===15){
      chargingShelter(f,7.826,-9.516,PI,4,1);
      const marker=p(-1.337,-10.413);
      chargingMarker(f,-1.337,-10.413,terrain(marker),PI);
      sortBins(f,-16.451,8.025,0);
      for(const k of [0,1]){
        b(-13.495+.312*k,floorY(i)+2.281,7.409,.089,4.788,.116,'pearl','#9e3526');
        b(-13.495+.312*k,floorY(i)+4.474,8.274,.09,.119,1.751,'pearl','#a73625');
      }
      shortLamp(f,-9.714,-11.367,2.883);
      for(const x of [-18.817,17.764])shortLamp(f,x,-16.774,3.372);
      hedge(-22.816,-9.813,-19.061,-9.813,1.012,.873);
      hedge(-23.027,-18.691,-15.884,-18.691,.611,.997);
      hedge(-3.384,-18.885,7.461,-18.885,.691,.981,{flowers});
      coveredWalk(p(-4.083,9.988),p(20.856,9.988),2.338,2.819,true);
      const q=blocks[16];
      coveredWalk(p(20.789,-15.172),q.p(-23.307,-15.994),2.364,2.874,true);
      // Flush timber wayfinding letters along the covered pedestrian bay.
      for(let j=0;j<6;j++){
        const x=-17.624-1.014*j,z=-11.181;
        const y=terrain(p(x,z));
        b(x,y+.227,z,.782,.436,.491,'pearl','#28535d',true);
        t('SHUREN'[j],x,y+.241,z-.25,.347,.341,'#c9d5ce',PI,{px:44,weight:780});
      }
    }
    if(i===16){
      chargingShelter(f,-16.551,-20.982,0,4);
      chargingShelter(f,8.983,-20.962,0,2);
      chargingMarker(f,-26.187,-20.093,terrain(p(-26.187,-20.093)),0);
      for(const [x,u] of [[-33.44,-26.361],[-6.817,3.553],[13.638,19.702]])hedge(x,-19.076,u,-19.076,1.443,.898);
      hedge(-20.147,-10.085,-11.985,-10.085,1.423,.936);
      hedge(2.461,-10.329,19.983,-10.329,1.757,1.021);
      coveredWalk(p(2.724,-8.498),p(21.746,-8.498),2.193,2.696,true);
      coveredWalk(p(21.731,-8.503),p(21.731,-15.416),2.313,2.771,true);
      for(const x of [-19.121,-2.616,15.664])shortLamp(f,x,-11.309,3.141);
      for(const [k,symbol]of [...'SHULI'].entries()){
        const u=16.283-k*2.583,z=-11.641,y=terrain(p(u,z))+.027;
        b(u,y+.299,z,.585,.591,.579,'pearl','#d89820',true);
        const side=k%2?1:-1;
        t(symbol,u,y+.283,z-.291,.396,.482,'#484338',PI,{px:55,weight:790});
        t(symbol,u+.294*side,y+.286,z,.377,.476,'#765727',side*PI/2,{px:55,weight:790});
        b(u,y+.591,z,.584,.022,.573,'inside','#edb239');
      }
      coveredWalk(p(20.322,-15.024),blocks[17].p(27.392,13.024),2.441,2.842,true);
    }
    if(i===17){
      for(const [x,z,h]of [[-22.453,9.648,7.661],[-13.138,9.969,7.118],[-4.113,9.722,7.457],[6.316,9.664,7.381],[14.721,9.516,7.556],[21.979,9.673,6.905]]){
        bracedTree(f,x,z,h,1.872,x<0?1:2);
      }
      for(const x of [-17.683,-7.552,8.883,17.442])bracedTree(f,x,15.468,8.015,1.753,0);
      hedge(-22.831,17.172,2.872,17.172,1.284,.816);
      hedge(10.082,17.493,21.078,17.493,1.384,.848);
      hedge(-23.991,-8.934,-4.174,-8.934,.457,1.562);
      hedge(5.013,-8.966,21.529,-8.966,.406,1.416);
      for(const x of [-19.166,-12.147,-6.317,7.437,14.424,20.135])bracedTree(f,x,-10.747,4.416,1.978,2,true);
      for(const x of [-16.437,-2.971,8.573,18.71])shortLamp(f,x,16.035);
      serviceTrike(f,12.414,15.375,PI*.539);
      courtRect(f,-38.675,-16.731,-25.073,-7.158,'setts','#d9d1c8',.022);
      chargingShelter(f,-32.161,-10.876,PI,2,2);
      chargingMarker(f,-26.998,-11.341,terrain(p(-26.998,-11.341)),PI);
      sortBins(f,-22.476,6.993,0);
      coveredWalk(p(30.243,9.981),p(30.243,-17.062),2.347,2.729,true);
      coveredWalk(p(30.111,13.127),p(24.527,13.127),2.415,2.739,true);
      for(const z of [-13.459,8.691])shortLamp(f,28.642,z,2.936);
    }
  }

  // Perforated garden screens on the exposed stair ends. The vertically
  // trained vines wrap galvanised cable. Balcony ends alternate every level.
  function gardenEnd(f){
    const {i}=f,t0=typology[i];
    const outside=i===17?t0.e+.147:t0.x0-.273;
    const center=i===17?-.471:-3.809;
    const turn=i===17?PI*.5:-PI*.5;
    const q=frame(f.p(outside,center),f.yaw+turn),{b,pt,s}=q;
    const W=i===17?5.381:6.217;
    const a=-W*.5,d=W*.5,low=floorY(i,2),top=floorY(i,f.levels+1);
    const shade='#657566',post='#d8ded6';
    b(0,(low+top)*.5,.06,W-.178,top-low,.133,'vision','#637a78');
    for(const x of [a,d])b(x,(low+top)*.5,.191,.176,top-low+.032,.589,'clad',chalk);
    for(let k=0;k<19;k++){
      const u=W*((k+.5)/19-.5);
      bar(pt(u,low-.137,.604),pt(u,top+.218,.604),k%3?.008:.019,'metal',shade,6);
    }
    for(let k=2;k<=f.levels;k++){
      const y=floorY(i,k),H=floorY(i,k+1)-y;
      b(0,y+.123,.277,W,.454,.722,'clad',chalk);
      b(0,y+1.027,.351,W-.093,1.234,.037,'louverRail',shade);
      b(0,y+1.648,.348,W-.105,.056,.064,'aluminium',post);
      for(const x of [a+.132,d-.132])b(x,y+1.421,.427,.058,H-.181,.071,'metal',post);
      for(let j=0;j<8;j++){
        const u=lerp(a+.331,d-.331,(j+.186)/7.516);
        const h=rand(.359,1.824),w=rand(.339,.93),v=.653+rand(-.101,.041);
        const col=tint(pick(['#46672d','#587347','#496c2f','#55742d','#405f30']),rand(.715,1.088));
        const top=y+rand(.424,1.741);
        quad('leaf',col,pt(u-w*.38,top-h,v),pt(u+w*.396,top-h-.264,v+.059),pt(u+w*.5,top,v),pt(u-w*.5,top,v-.034));
        for(let n=0;n<6;n++){
          const q1=pt(u+w*rand(-.465,.391),top-h*rand(.041,1.04),v+.084);
          const size=rand(.112,.333);
          arcLeaf(q1,q.yaw+rand(-2.184,1.875),rand(.012,.12),size*1.113,size,rand(-.279,.331),col);
        }
        if(random()<.551)bar(pt(u,y+.312,v),pt(u+rand(-.511,.475),y+H+.141,v),.012,'oak','#4f613a',5);
      }
    }
    b(0,top+.025,.315,W+.318,.177,.851,'clad',endTile);
    if(i===17)return;
    const lower=floorY(i),C=t0.z1-2.145;
    for(let k=2;k<=f.levels;k+=2){
      const y=floorY(i,k);
      f.b(t0.x0-.378,y+.533,C,.752,1.227,4.277,'clad',chalk);
      f.b(t0.x0-.494,y+1.433,C,.064,.576,4.199,'glass','#93a5a8');
      f.b(t0.x0-.524,y+1.712,C,.072,.041,4.189,'metal',post);
      f.b(t0.x0-.427,y+2.115,C,.102,.795,4.181,'vision','#728485');
      for(let j=0;j<4;j++)f.b(t0.x0-.588,y+1.762,C-1.571+j*1.032,.055,1.364,.053,'metal',brightGrey);
      f.b(t0.x0-.374,y+2.826,C,.833,.216,4.272,'clad',chalk);
      if(k===2)boardNumber(f,t0.x0-.806,C,y+.587,-PI/2);
    }
  }

  // The central recess is open to the weather. At 2F one side reaches the
  // arcade. Above it the narrow skywalk occupies the middle of the recess.
  function splitPlate(f,k){
    const {i,poly}=f,t=typology[i],{a,b}=t;
    if(i===7){
      const z=k===2?7.227:1.193;
      return poly([[-26.488,-7.013],[a,-6.296],[a,-1.177],[b,-1.177],[b,-6.349],[25.83,-8.516],[26.449,6.201],[b,6.944],[b,z],[a,z],[a,6.937],[-27.122,6.45]]);
    }
    if(i===8){
      const z=k===2?-6.815:-1.193;
      return poly([[-22.628,-6.733],[a,-6.733],[a,z],[b,z],[b,-6.721],[22.411,-6.721],[22.414,6.755],[b,6.755],[b,1.17],[a,1.17],[a,6.769],[-22.632,6.769]]);
    }
    return poly([[-23.667,-8.172],[a,-8.136],[a,-1.179],[b,-1.179],[b,-8.147],[23.889,-8.16],[23.249,8.403],[b,8.212],[b,1.176],[a,1.176],[a,8.136],[-23.801,7.956]]);
  }
  function westLanding(f){
    const {i,p,b,w,t,pt,levels}=f,{a,b:end,x0,x1,z0,z1}=typology[i];
    const floor=floorY(i,2),roof=floorY(i,levels+1),mid=(a+end)/2;
    const fore=i===7?1:i===8?-1:0;
    const width=end-a;
    const paint=i===8?'#cf965e':'#c98e56',back=i===7?-6.31:z0+.071,front=i===7?6.971:z1-.075;
    for(const x of [a,end]){
      w(x,back,x,-1.139,floor-.046,roof,.126,'clad',paint);
      w(x,1.129,x,front,floor-.052,roof,.132,'clad',paint);
      for(const z of [back+.048,front-.065])b(x,(roof+floor)*.5,z,.274,roof-floor,.381,'clad','#e9e7de');
    }
    // The opaque external end walls belong to the other component. Here we
    // add their collision faces, with a 2F west door and 4F–6F side bridge.
    for(const u of [x0,x1]){
      const y0=i===9&&u<0?floorY(i,3):floor;
      if(i===7&&u<0){
        for(const [v,z,y,h]of [[z0,z1,y0,floorY(i,4)],[z0,2.119,floorY(i,4),floorY(i,7)],[5.038,z1,floorY(i,4),floorY(i,7)],[z0,z1,floorY(i,7),roof]]){
          cwall(p(u,v),p(u,z),y,h,.155);
        }
      }else cwall(p(u,z0),p(u,z1),y0,roof,.15);
    }
    for(const [l,r]of [[x0,a],[end,x1]])cwall(p(l,z1-.361),p(r,z1-.361),floor,roof,.127);
    for(let k=2;k<=levels;k++){
      const y=floorY(i,k);
      for(const side of [-1,1]){
        const open=k===2&&side===fore;
        const z=open?side>0?7.224:-6.815:side*1.167;
        const u=side>0?end:a,v=side>0?a:end;
        const left=p(u,z),right=p(v,z);
        strip(left,right,y-.174,y+.025,.072,'clad','#c9beb0');
        if(open)continue;
        const rail=side*1.095;
        sheet(p(u,rail),p(v,rail),y+.084,y+1.058,'courtGlass','#8cabb4');
        for(let n=0;n<=4;n++)b(lerp(a,end,n*.25),y+.54,rail,.043,1.085,.061,'metal','#64696d');
        b(mid,y+1.107,rail,width,.061,.076,'aluminium','#b6bbb9');
        b(mid,y+.159,rail,width,.034,.048,'metal','#707d80');
        cwall(p(a,rail),p(end,rail),y,y+1.091,.078);
        b(mid,y-.173,side*.651,.764,.023,.118,'light','#fff7e9');
      }
      // These pieces stay visible in distant facade views, even when the
      // corresponding interior storey has gone out of view.
      b(mid,y-.083,0,width,.114,2.328,'inside','#d1c9b8');
    }
    if(fore){
      const z=fore*4.38;
      const high=floorY(i,3);
      b(mid,high-.058,fore*4.039,width,.247,5.832,'inside','#dfdccf');
      for(let k=0;k<6;k++)b(mid,high-.169,fore*(1.53+k*1.037),width,.064,.057,'metal','#909598');
      glassDoor(p(a,z),p(end,z),floor,floorY(i,3)-.179,width*.5,2.321,
        i+' 栋 · 二层连廊门',{height:2.236,rows:1,spacing:1.44});
      const turn=fore>0?0:PI;
      t('学生宿舍 '+i+' 栋',mid,floor+2.494,z+fore*.082,1.923,.331,'#fefcf1',turn,{bg:'#366a71',px:45});
      b(mid,floorY(i,3)-.202,fore*2.977,1.263,.079,.177,'light','#fff7df');
      b(mid,floorY(i,3)-.218,fore*5.583,1.265,.063,.145,'light','#fff2db');
      for(const x of [a+.085,end-.083])b(x,floor+.067,fore*3.935,.038,.135,5.541,'stone','#7e7f7d');
    }else{
      // The west door opens onto the short return of the Hanyong footbridge.
      const x=-23.754,z=-.086;
      glassDoor(p(x,z-1.475),p(x,z+1.475),floor,floorY(9,3)-.163,1.475,2.194,
        '9 栋 · 西连廊门',{height:2.279,rows:1,spacing:1.34});
      t('学生宿舍 9 栋',x-.069,floor+2.509,z,1.935,.337,'#fffcf3',-PI*.5,{bg:'#355f65',px:48});
      b(x-.009,floor+.018,z,.315,.038,2.553,'aluminium','#a9a6a3');
    }
    // Distant windows retain their glazing at every height. Switch them off
    // one storey at a time when the actual furnished rooms are in view.
    if(i===7)for(let k=2;k<=6;k++){
      const name='shade7_'+k,y=floorY(7,k);
      inZone(name,()=>{
        b(-4.54,y+1.576,-6.163,6.316,2.576,.073,'vision','#63818f');
        b(-23.774,y+1.576,6.032,6.504,2.576,.073,'vision','#667888');
      });
      let st;
      animations.push(()=>{
        st ||= storeys.find(s=>s.name==='corridor7_'+(k<4?2:4));
        zones[name].visible=!st?.copies.some(o=>o.visible&&Math.abs(o.position.y+st.h-y)<.01);
      });
    }
    // Two vertical cores, with an independent car in each half.
    for(const {q,half,d}of gridSpec(f).stairs){
      q.w(-half-.031,-d-.071,half+.032,-d-.071,i===9?floor:floorY(i),roof,.076,'inside','#dfdfd7',false);
    }
    // Roof slab collision and the short return of the court parapets.
    for(const [l,r]of [[x0,a],[end,x1]]){
      flat(f.r(l,z0,r,z1),roof,null,'#b9bab3',[],true);
    }
  }
  const lowSeven={
    north:[[-26.741,-14.127,4],[1.529,7.716,2],[14.129,26.079,4]],
    south:[[-20.453,-1.464,6],[1.538,26.079,8]]
  };
  function westernCorridor(f,k,y,h,low){
    const {i,p,r,b,s,w,t,pt}=f,{x0,x1,z0,z1,a,b:end}=typology[i];
    const ceiling=h-.211;
    const ends=[[x0+.15,a],[end,x1-.15]];
    for(const [l,r]of ends){
      b((l+r)/2,ceiling,0,r-l,.098,1.937,'inside','#eeeadd');
      for(const u of [-.805,.805]){
        b((l+r)/2,ceiling-.051,u,r-l,.025,.047,'metal','#b6b2ac');
        b((l+r)/2,y+.007,u,r-l,.013,.064,'stone','#9f9f99');
      }
      const count=Math.floor((r-l)/3.397);
      for(let j=0;j<count;j++){
        const x=lerp(l,r,(j+.5)/count);
        troffer(f,x,ceiling-.064,0,1.283,.122);
        if(j%2)b(x+.991,ceiling-.085,.039,.134,.074,.137,'paper','#fdf9f1');
        if(j%3===0){
          b(x-.876,ceiling-.075,-.519,.311,.055,.324,'metal','#898e8a');
          for(let u=0;u<5;u++)b(x-.985+u*.054,ceiling-.108,-.521,.021,.012,.279,'aluminium','#d4d4cf');
        }
        for(const dz of [-.381,.381])b(x,y+.003,dz,.462,.007,.221,'stone','#d4cab8');
      }
    }
    for(const [u,side]of [[x0+.171,-1],[x1-.173,1]]){
      if(i===9&&k===2&&side<0)continue;
      b(u,(y+ceiling)/2,0,.106,ceiling-y,1.943,'inside','#dddcd5',true);
      b(u-side*.083,y+1.49,0,.074,1.776,1.588,'vision','#89a5ae');
      for(let z of [-.805,.006,.805])b(u-side*.118,y+1.494,z,.062,1.866,.037,'aluminium','#6d777b');
      for(let n of [.536,1.157,1.81,2.417])b(u-side*.117,y+n,.004,.061,.052,1.627,'metal','#737875');
      for(let n=0;n<6;n++)b(u-side*.176,y+.639+n*.103,.005,.054,.019,1.635,'metal','#929898');
      for(const z of [-.94,.94])b(u-side*.214,y+.229,z,.456,.085,.045,'inside','#777873');
    }
    for(const [j,{q,half}]of gridSpec(f).stairs.entries()){
      const dir=j?-1:1;
      q.b(0,ceiling-.038,.721,1.013,.037,.127,'light','#fff3d5');
      q.b(0,y+2.231,.024,.697,.251,.087,'metal','#596c67');
      q.t('楼梯  '+(dir<0?'→':'←'),0,y+2.225,.073,.623,.206,'#fffff4',0,{bg:'#33816d',px:26});
      q.b(-dir*(half-.027),y+1.271,-.204,.029,.508,.232,'metal','#838b8a');
      q.b(-dir*(half-.048),y+1.279,-.206,.023,.427,.169,'paper','#e8dfc7');
    }
    if(low){
      // Open common room and the side passage shown on the low-floor plan.
      w(-7.337,-5.97,-9.179,-5.97,y,ceiling,.109,'inside','#e3e3de');
      for(const z of [-5.858,5.627]){
        const back=z<0;
        const x=back?-4.54:-23.774,width=back?5.709:5.682;
        const s=back?1:-1;
        // Full-depth opening with a rendered reveal, sill and glazing.
        const reach=back?.542:.816;
        const mid=z-s*reach*.5;
        b(x,y+.32,mid,width,.642,reach+.137,'inside','#e6e6da');
        b(x,y+2.55,mid,width,.384,reach+.133,'inside','#e6e6da');
        for(const dir of [-1,1]){
          b(x+dir*(width*.5-.078),y+1.494,mid,.202,1.762,reach+.126,'inside','#e9e8e2');
          b(x+dir*(width*.5-.182),y+1.535,z-s*.032,.042,1.718,.225,'aluminium','#656e71');
        }
        sheet(p(x-(width-.322)*.5,z+s*.066),p(x+(width-.322)*.5,z+s*.066),y+.662,y+2.386,'glass','#94adbc');
        f.c(x,y+1.388,z,width,2.792,.102);
        for(let j=0;j<=5;j++)b(x+((j/5)-.5)*(width-.224),y+1.545,z+s*.107,.046,1.771,.052,'metal','#68777e');
        for(const v of [.666,1.79,2.421])b(x,y+v,z+s*.119,width-.184,.041,.042,'metal','#778488');
        b(x,y+.639,z+s*.144,width-.112,.058,.264,'stone','#ccc5b3');
        for(let j=0;j<9;j++)b(x,y+2.386-j*.053,z+s*.198,width-.223,.036,.063,'paper','#e3e5e2',false,.0,-.673);
      }
      skyLounge(f,-4.589,-3.36,y,5.712,4.473);
      b(-4.534,ceiling-.053,-3.589,4.721,.042,.103,'light','#fff5e2');
      b(-4.613,y+2.51,-5.732,3.231,.172,.036,'inside','#e4dfd1');
      t('阅读角',-4.612,y+2.525,-5.699,1.046,.185,'#426160',0,{px:36});
      const study=k<4;
      b(-23.821,ceiling-.027,3.939,2.019,.056,.112,'light','#fff3da');
      if(study)skyLounge(f,-23.861,3.322,y,5.693,4.102,true);
      else{
        // A clear route runs behind a low desk to the south wing.
        b(-23.857,y+.379,5.397,3.456,.756,.518,'oak','#d3a36d',true);
        b(-23.867,y+.77,5.372,3.529,.05,.589,'oak','#deb581');
        postures.rectangle(...f.p(-23.867,5.372),f.yaw,3.529,.589,y+.745,y+.795);
        for(const x of [-24.974,-23.798,-22.625])workChair(f,x,4.762,y,PI,'#829392','在南翼窗台自习');
        for(const x of [-25.462,-24.36,-23.136,-22.176])b(x,y+.813,5.395,.027,.031,.272,'metal','#736655');
        t('南翼   ←',-23.419,ceiling-.207,5.836,1.025,.243,'#fffdf6',PI,{bg:'#397978',px:36});
      }
    }
  }
  function westRooms(f){
    const {i,levels}=f;
    function floorBatch(keys,low){
      const spec=low?lowSeven:plans[i],rooms=roomList(i,spec);
      repeatStoreys(f,'corridor',keys,(k,y,h)=>{
        roomBanks(f,k,y,h,rooms,spec);westernCorridor(f,k,y,h,low);
      },16.39,2.16,3);
      if(keys.length)blockZone(i,'numbers',()=>numberRooms(f,rooms,keys[0],keys.at(-1)));
    }
    if(i===7){
      floorBatch([2,3],true);floorBatch([4,5,6],true);floorBatch(range(7,18),false);
    }else{
      if(i===9)floorBatch([2],false);
      floorBatch(range(i===9?3:2,levels),false);
    }
  }

  // Above the library roof, the corridor turns 90 degrees. The block's own
  // stair and lift occupy the sixth bay. Local x points down the long wing.
  function southWing7(f){
    const q={...frame(worldCoord(-296.6744223,-494.3499171),-1.38634053),i:7};
    const {p,r,b,w,t,pt}=q;
    const x0=-9.451,x1=9.391,z0=-5.664,z1=5.674;
    const west=[[x0,2.445,5],[4.924,x1,2]];
    const spec={north:west,south:west};
    const rooms=roomList(7,spec);
    for(const a of rooms)a.id+=24;
    const floors=[4,5,6],heights=floors.map(j=>floorY(7,j)),base=heights[0],top=floorY(7,7);
    const x=3.691,run=2.815,d=1.09+run,width=.993,edge=1.109;
    const z=-1.172;
    const shaft=r(x-1.024,3.117,x+1.024,5.157);
    const opening=r(x-edge,z-d,x+edge,z+.009);
    const poly=r(x0,z0,x1,z1);
    landingLift('7 栋 · 南翼电梯',q,x,4.137,2.099,2.093,heights,['4F','5F','6F'],PI,0xa7a397);
    for(const s of [-1,1]){
      w(x+s*1.181,z-d-.066,x+s*1.181,z+.043,base,top,.127,'inside','#e6e5df');
      w(x0,s*.932,x0,s*5.676,base-.036,top,.148,'clad','#e2e0d8');
      w(x0,s*5.549,x1,s*5.549,base,top,.093,'inside','#efeee7');
    }
    w(x-edge-.118,z-d-.073,x+edge+.118,z-d-.073,base,top,.147,'inside','#e5e5e0');
    w(x1,z0,x1,z1,base,top,.151,'inside','#dfded5');
    guard(p(x,z+.02),p(x+edge,z+.02),heights.at(-1),heights.at(-1),1.113);
    for(const k of floors){
      const y=floorY(7,k),h=floorY(7,k+1);
      slab(poly,y,.159,'tiles','#e4dece','inside','#ecece8',k===4?[shaft]:[shaft,opening]);
      if(k<6)pairedStair(q,x,z,z-run,y,h,width,{steps:9,landing:1.09,end:false,style:'tiles',col:'#c8c5ba'});
      b(x,y+1.286,z-d+.021,1.606,1.834,.091,'vision','#859eac');
      b(x,y+1.43,z-d+.082,.034,1.941,.037,'aluminium','#afb2b7');
      b(x,y+1.418,z-d+.068,1.661,.045,.057,'metal','#6a7379');
      b(x,y+2.455,1.494,1.305,.061,.141,'light','#fff3de');
      // Three open return decks follow the end of the dorm and the slab
      // over Hanyong. The public route keeps the west-hand rail continuous.
      const a=f.p(-26.737,2.252),c=f.p(-26.809,4.709);
      const e=p(x0,-1.283),g=p(x0,1.148),v=f.p(-34.282,2.272);
      const polygon=[a,c,e,g,v];
      slab(polygon,y,.172,'floor','#dbd4c8','inside','#eae5d9');
      guard(v,a,y,y,1.147);guard(e,c,y,y,1.156);guard(g,v,y,y,1.149);
      const mid=f.p(-31.748,3.429);
      box(mid[0],h-.213,mid[1],1.511,.054,.168,'light','#fff5e5',f.yaw);
      f.b(-30.442,y+.013,3.521,6.231,.022,.049,'metal','#afae9f');
      f.t('←  南翼',-28.419,y+.729,2.345,.787,.177,'#ffffff',0,{bg:universityTeal,px:28});
      if(k===6){
        slab(polygon,h+.052,.234,'floor','#b6b9b4','inside','#e0e3df');
        for(const point of [a,v,e]){
          box(point[0],(h+base)*.5,point[1],.212,h-base,.211,'clad','#eeebe1',f.yaw,true);
        }
      }
    }
    flat(poly,top-.161,'inside','#eee9df',[],true,true);
    repeatStoreys(f,'southWing',floors,(k,y,h)=>{
      roomBanks(q,k,y,h,rooms,spec,{z0:-6.312,z1:6.311});
      for(const side of [-1,1]){
        b(0,y+.008,side*.779,18.711,.013,.071,'stone','#a29d98');
        b(0,h-.263,side*.81,18.713,.065,.152,'inside','#d1d1c8');
      }
      for(let j=0;j<6;j++)troffer(q,-7.824+j*3.115,h-.252,0,1.077,.115);
      b(x1-.095,y+1.414,0,.133,1.834,1.576,'vision','#96acb7');
      b(x1-.173,y+1.414,0,.058,1.884,.054,'metal','#909599');
      b(x1-.172,y+1.918,0,.047,.041,1.593,'metal','#86909b');
      b(x1-.212,y+.59,0,.077,.045,1.664,'aluminium','#a3acae');
      exitSign(p(x,-.603),h-.521,q.yaw,.522);
    },36,3.318,3);
    blockZone(7,'wingSigns',()=>{
      for(const k of floors){
        const y=floorY(7,k);
        for(const room of rooms)unitSign(q,room.x,y+1.761,room.side*.879,room.side,roomNumber(k,room.id));
        t(k+'F',x-.132,y+1.927,-4.915,.404,.298,'#fbf8f0',0,{bg:universityTeal,px:32});
      }
    });
  }

  function westernGround(f){
    const {i,p,r,b,w,post,t}=f;
    const y=floorY(i),deck=floorY(i,2),h=deck-.19;
    const left=i===7?-19.052:-22.59,right=i===7?26.221:22.45;
    const poly=i===7?f.poly([[left,-6.782],[-1.452,-6.32],[1.492,-6.356],[25.843,-8.437],[26.326,6.131],[1.514,6.943],[-1.443,6.972],[left,6.64]]):r(left,-6.743,right,6.776);
    slab(poly,y,.286,'lobby','#d5d1c7','stone','#9b9891');
    // Set-back ceiling panels continue under the unbuilt middle of the towers.
    slab(r(-1.642,i===7?-6.17:-6.776,1.65,i===7?7.082:6.804),h-.073,.13,'floor','#bbb8ad','inside','#f3efe3');
    if(i===7)sevenUndercroft(f,y,h);else eightUndercroft(f,y,h);
    for(const z of [-5.18,-2.39,.167,2.79,5.39])troffer(f,0,h-.216,z,.963,.216);
  }
  function westernResidences(){
    const restore=seed;
    seed=713265709;
    for(const i of [7,8,9]){
      for(const fn of [shaftSetup,buildingFlights,westLanding,westRooms])blockZone(i,'structure',fn);
      if(i<9)blockZone(i,'plinth',westernGround);
    }
    blockZone(7,'structure',southWing7);
    blockZone(8,'parcels',expressOffice);
    caneSpray();
    blockZone(9,'walk',easternApron);
    seed=restore;
  }

  // Window proportions follow the two street panoramas. Separate deep
  // jambs, reveal shadows, rain caps and grey base rails give the tall
  // narrow openings the same depth at pedestrian height as from the road.
  function serviceElevation(f,a,d,y,h,{side=1,step=1.584,slots=[],service=[],grey=false,tall=true}={}){
    const p0=f.p(...a),p1=f.p(...d),mid=mix2(p0,p1,.5),L=len(p0,p1);
    const q=frame(mid,rot(p0,p1)+(side<0?PI:0)),{p,b,t,w}=q;
    const N=Math.max(1,Math.round(L/step)),bay=L/N;
    const fill=grey?'#9b9e9c':'#ded9cc',key=grey?'inside':'clad',metal='#49565d',g=h-y,head=h-(grey?.821:.745);
    w(-L*.5,-.111,L*.5,-.111,y-.419,h-.008,.151,key,fill,true);
    b(0,y+.092,.014,L,.187,.214,'stone','#94938e');
    b(0,h-.336,.011,L,.733,.364,key,fill);
    if(grey){
      b(0,h-.456,.214,L,.799,.054,'louverRail','#999e9d');
      for(let v of [-.812,-.074])b(0,h+v,.262,L,.083,.131,'aluminium','#727a7b');
    }
    for(let j=0;j<N;j++){
      const x=(j+.5-N*.5)*bay;
      if(service.includes(j)){
        const W=bay*.75,H=2.356;
        b(x,y+H*.5,.035,W,H,.114,'metal','#717774');
        for(const s of [-1,1]){
          b(x+W*.244*s,y+H*.48,.117,W*.471,H-.079,.061,'inside','#ddd9c7');
          b(x+s*.05,y+.99,.163,.022,.213,.023,'metal','#4b575a');
        }
        b(x,y+H-.193,.158,.336,.211,.019,'pearl','#a9432d');
        t('设备间',x,y+H-.189,.174,.298,.11,'#fff5dc',0,{px:26});
        b(x,y+H+.213,.438,W+1.186,.109,1.123,'metal','#767a7a');
        b(x,y+H+.153,.419,W+.642,.022,.729,'inside','#c6c5c1');
        for(const v of [-.41,.41])b(x+v*W,y+H+.179,.275,.061,.073,.718,'metal','#8b908d');
      }else if(slots.includes(j)){
        const y0=tall?y+.202:y+2.403,W=bay*(tall?.578:.439),H=head-y0;
        b(x,(y0+head)/2,-.013,W,H,.062,'vision',pick(['#57717b','#4f656d','#415760','#5f7476']));
        b(x,(y0+head)/2,.026,W-.097,H-.089,.031,'courtGlass','#89a4ac');
        for(const side of [-1,1]){
          b(x+side*(W*.5+.072),(y0+head)/2,.028,.159,H+.073,.172,key,fill);
          b(x+side*(W*.5-.018),(y0+head)*.5,.074,.048,H,.083,'metal',metal);
        }
        for(const v of tall?[.012,.344,.809,.993]:[.019,.981])b(x,y0+v*H,.059,W,.061,.118,'metal',metal);
        b(x,y0-.016,.094,W+.16,.064,.186,'stone','#788587');
        if(tall&&j%4===1){
          for(let m=0;m<15;m++)b(x,y0+H*.381+m*.076,.057,W-.134,.035,.049,'aluminium','#7f9091',false,0,-.38);
        }
      }
    }
    return q;
  }
  function utilityPanel(f,x,z,y,turn=0,shade='#e1dcca'){
    const q=frame(f.p(x,z),f.yaw+turn),{t,b}=q;
    b(0,y+1.256,0,.967,1.911,.085,'metal','#545e5e');
    for(const s of [-1,1]){
      b(s*.228,y+1.249,.069,.443,1.866,.063,'inside',shade);
      for(const v of [.566,1.973])b(s*.411,y+v,.107,.041,.123,.034,'metal','#77736d');
      b(s*.027,y+1.368,.102,.032,.108,.029,'metal','#4d5351');
    }
    b(.197,y+1.779,.112,.298,.132,.012,'pearl','#ba3b23');
    t('消火栓',.197,y+1.781,.122,.237,.083,'#fff5ef',0,{px:23});
    for(const v of [1.266,1.394,1.529])b(-.122,y+v,.107,.057,.076,.011,'metal','#686a62');
  }
  function lampOnArm(f,x,z,y,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{pt,b,s}=q;
    const pole='#767d7a';
    b(0,y+.221,0,.217,.442,.213,'aluminium',pole,true);
    s('cyl10',0,y+1.918,0,.054,3.828,.054,'metal',pole);
    b(0,y+3.803,.351,.119,.091,.768,'aluminium',pole);
    bar(pt(0,y+3.527,0),pt(0,y+3.816,.574),.024,'aluminium',pole,7);
    s('cyl20',0,y+3.741,.619,.419,.103,.419,'metal','#5c6667');
    s('cyl20',0,y+3.685,.619,.321,.046,.321,'light','#f0ebd4');
    s('cyl20',0,y+3.82,.623,.172,.061,.172,'metal','#7a868a');
    lightAt(q,0,y+3.596,.601,0xfff1da,7.914,4.865,false);
  }
  function redStandpipes(f,x,z,y,turn,count){
    const {b,s,p,pt,t,c}=frame(f.p(x,z),f.yaw+turn);
    for(let k=0;k<count;k++){
      const u=(k-(count-1)*.5)*.457,v=terrain(p(u,0),y)+.022;
      c(u,v+.479,0,.128,.981,.127);
      s('cyl10',u,v+.459,0,.052,.907,.052,'metal','#aa3124');
      for(const a of [.049,.788,.893])s('cyl12',u,v+a,0,.081,.064,.081,'metal','#b7352a');
      bar(pt(u,v+.815,.014),pt(u,v+.752,.177),.061,'metal','#af2f27',10);
      bar(pt(u,v+.755,.168),pt(u,v+.747,.195),.074,'aluminium','#a69e91',10);
      s('cyl12',u,v+.995,0,.084,.036,.084,'metal','#9f2d24');
      b(u,v+.486,.054,.071,.256,.024,'pearl','#f0e9da');
      t(k%2?'水':'消',u,v+.517,.07,.061,.073,'#b03228',0,{px:19});
    }
  }
  function sevenUndercroft(f,y,h){
    const {b,t,p,r,w,pt,post}=f;
    const slots=serviceElevation;
    slots(f,[-19.084,-6.738],[-6.731,-6.493],y,h,{side:-1,step:1.449,slots:[0,1,5,6,7],service:[4]});
    slots(f,[6.807,-6.821],[25.91,-8.439],y,h,{side:-1,step:1.46,slots:[0,1,5,7,8],service:[3,10]});
    slots(f,[25.843,-8.491],[26.337,6.148],y,h,{side:-1,step:1.721,slots:[1,2,5,6],service:[4]});
    slots(f,[-19.121,6.706],[-6.695,6.916],y,h,{step:1.553,slots:[0,1,2,5,7],service:[4]});
    slots(f,[6.843,6.869],[26.278,6.144],y,h,{slots:[0,1,3,7,9,10,11],service:[4,8]});
    for(const sign of [-1,1]){
      const inner=sign<0?-6.737:6.82;
      const back=sign<0?-6.564:-6.809;
      const ext=sign<0?-19.029:25.96;
      w(inner,back,inner,-1.434,y-.08,h,.174,'clad','#e2dfd4');
      w(inner,1.265,inner,6.901,y-.08,h,.17,'clad','#e2dfd4');
      w(inner,1.221,ext,1.221,y,h,.158,'inside','#e3e0d5',true,{trim:true});
      w(sign*14.146,-.889,ext,-.889,y,h,.171,'inside','#ebe5d9');
      w(sign*14.141,-6.448,sign*14.141,-.9,y,h,.175,'inside','#e6e6de');
      w(ext,-1.034,ext,1.211,y,h,.111,'inside','#e5e1d8');
      w(sign*7.699,-5.952,sign*7.699,-1.319,y,h,.173,'inside','#d9d6cc');
      post(inner,-1.281,y,h,.472,.463);
      post(inner,1.203,y,h,.468,.418);
      for(const z of [-6.397,6.726])post(sign*1.61,z,y,h,.651,.747);
      for(const z of [-3.706,3.33]){
        post(sign*1.578,z,y,h,.53,.594);
        b(sign*4.182,h-.227,z,5.367,.446,.327,'clad','#ded9ce');
      }
      for(const z of [-6.247,6.555])b(sign*4.261,h-.376,z,5.473,.777,.414,'clad','#e3ded0');
      for(const x of [-4.062,-8.531,-12.11,-15.314])troffer(f,sign*x,h-.081,.163,1.336,.175);
      for(const z of [-4.661,4.324]){
        troffer(f,sign*4.074,h-.143,z,1.536,.182,PI*.5);
      }
      // The covered bays in the north panorama contain usable bicycles.
      for(const z of [-4.165,4.751]){
        const count=sign>0&&z>0?3:5;
        for(let j=0;j<count;j++){
          const x=sign*(2.441+j*.789);
          const [u,v]=p(x,z);
          bikeBays.push({x:u+baseX,z:v+baseZ,y:ground+y+.016,a:f.yaw+(z<0?PI:0)+rand(-.127,.127),t:Math.floor(rand(0,7))});
          b(x,y+.008,z,.054,.014,2.017,'pearl','#eee8d6');
        }
        b(sign*4.091,y+.011,z-Math.sign(z)*1.06,4.391,.016,.059,'pearl','#f3e3c9');
      }
      t('自行车停放区',sign*1.643,y+2.394,-6.792,.576,.244,'#fff4dd',PI,{bg:'#d38444',px:47});
      b(sign*1.632,y+2.063,-6.805,.427,.194,.022,'inside','#e4e6de');
      t('7 栋',sign*1.63,y+2.064,-6.824,.328,.111,'#395863',PI,{px:32});
      utilityPanel(f,sign*8.858,1.073,y,PI);
      t('学生宿舍 7 栋',sign*12.527,y+2.104,1.124,1.727,.314,'#355d63',PI,{sub:sign>0?'EAST LIFT':'WEST LIFT',px:52});
      for(let j=0;j<3;j++)b(sign*(7.952+j*.199),h-.103,.037,.066,.184,2.193,'metal','#b9c1bc');
    }
    b(0,h-.291,-6.335,14.046,.59,.498,'clad','#ded9d0');
    b(0,h-.282,6.605,14.131,.571,.485,'clad','#ddd9d0');
    infoPanel(f,-16.611,1.069,y,PI,'书院生活',['电梯与楼梯','二层通往步廊','请文明停放车辆']);
    sortBins(f,8.681,-7.928,PI);
    redStandpipes(f,21.541,-8.671,y,PI,3);
    const pl={pos:world(pt(-2.849,y+1.65,1.582)),target:world(pt(-13.538,y+1.568,-.315)),name:'7 栋 · 架空车廊'};
    spawns.push(pl);
  }

  // The 8th residence sits just south of Hanyong. Two open receiving bays
  // flank its centre passage. At the east end a one-storey return projects
  // beyond the stone tower and shelters six red standpipes.
  function eightUndercroft(f,y,h){
    const {b,s,t,p,w,post,r,pt}=f,fac=serviceElevation;
    const centre='#a1a3a1',fill='#e3e0d8',iron='#737b7d';
    const legs=[-22.491,-12.618,-5.323,-1.318,1.315,5.321,12.582,22.356];
    for(const [i,slots,service]of [[0,[0,1,3,4,5],[2]],[2,[0,1,2],[]],[4,[0,1,2],[]],[6,[1,2,3,5],[0]]]){
      fac(f,[legs[i],-6.731],[legs[i+1],-6.732],y,h,{slots,service,grey:true,side:-1,step:1.565});
    }
    for(const [l,v]of [[-22.533,-1.302],[1.256,22.382]]){
      fac(f,[l,6.712],[v,6.697],y,h,{slots:[0,1,4,7,8,10,11],service:[3],grey:true,tall:false});
    }
    fac(f,[-22.473,-6.741],[-22.477,6.703],y,h,{side:1,slots:[0,1,2,4,6,7],service:[5]});
    fac(f,[22.318,-6.728],[22.305,6.707],y,h,{side:-1,slots:[0,2,3,4,6,7],service:[5]});
    for(const side of [-1,1]){
      const outer=side<0?-22.427:22.318;
      const dx=side<0?-15.018:14.864;
      for(const z of [-6.723,6.687]){
        for(const x of [1.493,5.308,12.604,17.814])post(side*x,z,y-.161,h,.452,.433,side*x===outer?fill:centre);
      }
      // Protective returns behind the glazed strips, around the stair doors.
      w(side*5.251,-6.676,side*5.251,-.886,y,h,.198,'inside',centre);
      w(side*1.332,-6.619,side*1.332,-.907,y,h,.163,'inside','#dedad1');
      w(side*1.284,-.893,side*5.32,-.892,y,h,.173,'inside',fill);
      w(side*12.592,-6.688,side*12.592,-1.126,y,h,.188,'inside',centre);
      w(side*12.606,-1.131,dx-side*1.261,-1.133,y,h,.153,'inside',fill);
      w(dx+side*1.271,-1.146,outer,-1.146,y,h,.151,'inside',fill);
      w(dx+side*1.215,2.648,dx+side*1.221,6.698,y,h,.159,'inside',fill);
      w(dx-side*1.221,2.654,dx-side*1.221,6.698,y,h,.155,'inside',fill);
      for(const z of [-5.76,-2.272,1.664,5.43]){
        const x=side*7.142;
        b(x,h-.178,z,11.422,.361,.256,'inside','#dcd7ca');
      }
      for(const x of [6.895,10.529])for(const z of [-4.478,-1.11,2.563,4.282]){
        troffer(f,side*x,h-.119,z,1.354,.123,PI*.5);
      }
      for(const x of [2.625,14.87,19.584])troffer(f,side*x,h-.094,.619,1.158,.159);
      for(let x=6.158;x<12.687;x+=1.228){
        b(side*x,y+.006,-2.473,.081,.011,8.224,'stone','#777168');
        b(side*x,y+.004,3.68,.073,.008,3.221,'stone','#837868');
      }
      b(side*8.936,y+.012,-6.218,7.159,.024,.156,'stone','#88847c');
      b(side*11.332,h-.292,-6.731,22.511,.649,.353,'inside','#a1a3a1');
      b(side*8.913,h-.44,-6.941,7.319,.824,.106,'louverRail','#939999');
      b(side*8.917,h-.764,-6.976,7.361,.104,.113,'metal',iron);
      b(side*1.496,h-.077,-6.668,.351,.166,.586,'metal',iron);
      // Utility labels, gridded inlet, wall light and downpipe.
      const x=side*5.629;
      for(const sign of [-1,1]){
        const u=x+sign*.111;
        bar(pt(u,y+.017,-6.982),pt(u,h-.96,-6.982),.046,'aluminium','#8e908e',10);
        bar(pt(u,h-.96,-6.982),pt(u+.176*sign,h-.798,-6.982),.046,'aluminium','#898f90',10);
        for(const v of [.148,1.918,3.021])b(u,y+v,-6.97,.164,.037,.172,'metal','#747d7f');
      }
      b(side*5.511,y+2.414,-6.999,.547,.163,.031,'pearl','#f2f4df');
      t('学生宿舍 8 栋',side*5.514,y+2.417,-7.025,.473,.077,'#287579',PI,{px:23});
      t('自助取件',side*8.795,h-.598,-7.012,1.282,.312,'#f2f6f5',PI,{px:45,bg:'#176d80'});
      exitSign(p(side*8.985,-6.486),h-.582,0,.669);
      // The building's double-row blue parcel trolleys rest off the fairway.
      utilityPanel(f,side*12.456,-4.764,y,-side*PI*.5);
      utilityPanel(f,side*5.397,-2.584,y,side*PI*.5);
      b(side*5.241,h-.124,5.885,10.493,.13,.069,'metal','#b4846a');
      b(side*5.259,h-.122,-5.873,10.499,.129,.067,'metal','#ad775a');
    }
    w(-16.318,2.757,-22.421,2.754,y,h,.143,'inside',fill);
    w(16.218,2.757,22.31,2.754,y,h,.136,'inside',fill);
    // West storage and a clear 2.6 m public lane from north to south.
    b(-19.396,(y+h)*.5,-.954,5.963,h-y,.191,'clad','#ece8df');
    b(19.205,(y+h)*.5,2.684,6.025,h-y,.179,'inside','#e5e2d8');
    b(.055,h-.281,6.675,44.836,.618,.358,'inside','#9d9e9b');
    downlightGrid(f,-4.134,.569,8.264,5.221,h-.249,2,2,{square:true,warm:.124});
    for(const [x,z]of [[8.901,-1.181],[-8.821,-1.126],[.071,3.281]])lightAt(f,x,h-.343,z,0xf5ecd9,4.649,4.801);
    // Each of the two exterior glass bays has a real shelter and thin fins.
    for(const [a,d]of [[-22.387,-15.116],[14.325,21.876]]){
      const mid=(a+d)/2;
      b(mid,h-.747,-7.238,d-a,.082,1.28,'courtGlass','#b0ced2');
      for(const x of [a,mid,d]){
        b(x,h-.759,-7.282,.074,.098,1.331,'metal',iron);
        bar(pt(x,h-.155,-6.927),pt(x,h-.732,-7.769),.018,'metal',iron);
      }
    }
    // Short eastern bay with a canopy, glazing and a six-valve row.
    const floor=y+.171,roof=h-.413;
    slab(r(22.22,-6.937,25.349,3.913),floor,.773,'stone','#bfbcaf','stone','#acaaa0');
    slab(r(22.207,-6.969,25.524,4.127),roof,.462,'floor','#bbb9b0','inside','#dddbd2');
    for(const [x,z]of [[22.486,-6.712],[25.223,-6.73],[25.241,3.816]])post(x,z,floor,roof,.394,.424,'#e3dfd1');
    for(const [a,d]of [[[22.425,-6.748],[25.276,-6.748]],[[25.227,-6.736],[25.214,3.782]],[[25.219,3.764],[22.381,3.769]]]){
      const q=facade(p(...a),p(...d),floor,roof-.311,{bars:[1.247,2.69,3.01],glaze:'#53707d',sill:.203,bays:Math.max(2,Math.round(Math.hypot(a[0]-d[0],a[1]-d[1])/1.319))});
    }
    b(23.904,(floor+roof)*.5,1.435,2.996,roof-floor,.149,'inside','#707b7a',true);
    for(const x of [23.115,24.447])b(x,floor+.627,-2.978,.936,1.253,.673,'metal','#66777c');
    redStandpipes(f,23.793,-7.332,floor,PI,6);
    t('8 栋',25.207,y+2.057,-6.955,.331,.174,'#f1eeea',PI,{bg:'#32737f',px:35});
    const corner=frame(f.p(9.196,-8.861),f.yaw);
    for(const sign of [-1,1]){
      const x=sign*1.523;
      corner.post(x,0,y-.298,h,.348,.401,'#e5e1d7');
      if(sign<0)continue;
      corner.b(x,y+2.135,-.218,.342,2.049,.043,'pearl','#edeae0');
      for(const [j,char]of [...'学生宿舍8栋收发室'].entries()){
        corner.t(char,x,y+3.012-j*.217,-.244,.192,.194,'#287477',PI,{px:29});
      }
    }
    // Hedge in front of the narrow slit windows. Leave both pickup paths open.
    for(const [a,d]of [[-21.864,-13.617],[-4.817,-1.893],[1.736,4.649],[13.676,20.825]]){
      hedgeLine(p(a,-7.321),p(d,-7.321),.493,.625,{flowers:['#e5d16d','#f7ecc4'],col:'#c7ca94'});
    }
    for(const x of [-4.439,15.241]){
      const z=-8.933,yy=terrain(p(x,z),y);
      lampOnArm(f,x,z,yy,PI);
    }
    sortBins(f,-13.614,-8.226,PI);
    infoPanel(f,-18.883,2.576,y,PI,'自助取件',['按分区找到取件柜','核对柜门编号','取出包裹后请关门']);
    cargoCart(f,-20.862,1.828,y,-PI*.5);
    cargoCart(f,11.723,-1.699,y,PI*.5,false);
  }

  // 672 doors in the ground-level arcade. Seven public terminals each
  // address one labelled parcel. All parcel geometry, numbers and receipts
  // are generated for the model. No recipient data is used.
  const expressBanks=[
    [-10.387,6.191,PI,'A'],[-4.798,6.183,PI,'B'],
    [-3.298,-.413,0,'C'],[3.362,-.413,0,'D'],
    [4.819,6.183,PI,'E'],[10.377,6.192,PI,'F'],
    [19.131,2.307,PI,'G']
  ];
  const lockerH=[.117,.441,.703,.911,1.169,1.414,1.624,1.823,2.031];
  const lockerWidth=.339,lockerSpacer=.299;
  const lockerX=j=>(j<6?-1:1)*(lockerSpacer+(j<6?5.5-j:j-5.5)*lockerWidth);
  const cellCode=(j,k)=>String(12*(7-k)+j+1).padStart(2,'0');
  // A shared atlas keeps the displays and moving number plates legible.
  function lockerTag(parent,x,y,z,w,h){
    const geo=new T.PlaneGeometry(w,h);
    geo.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(12).fill(1),3));
    const sign=new T.Mesh(geo,labelMat);sign.position.set(x,y,z);parent.add(sign);
    return (title,bg,ink,px=26)=>{
      const uv=textUV(title,w/h,bg,700,px,ink);
      const A=geo.attributes.uv;
      [3,2,0,1].forEach((k,j)=>A.setXY(j,...uv[k]));A.needsUpdate=true;
    };
  }
  function cargoLeaf(q,c,y,dy,code,id){
    const monitor=new T.Group();
    monitor.position.set(...q.pt(0,y-lockerH[id%2?3:4]+1.221,.376));monitor.rotation.y=q.yaw;getZone(zone).add(monitor);
    const show=lockerTag(monitor,0,0,0,.36,.096);
    const status=()=>show(open?'关  闭':issued?'已取件 · 空柜':'开  柜',open?'#217564':issued?'#657d83':'#2376a5','#ffffff',33);
    const width=lockerWidth-.015,height=dy-.015;
    const holder=new T.Group(),pivot=new T.Group();
    holder.position.set(...q.pt(c-width*.5,y+dy*.5,.314));holder.rotation.y=q.yaw;
    holder.add(pivot);getZone(zone).add(holder);
    const pieces=[
      [width*.5,0,0,width,height,.027,'#f2eedd'],
      [width-.013,0,.014,.026,height,.011,'#a2b6c1'],
      [.018,0,.014,.023,height,.014,'#17608a'],
      [.171,.012,.015,.155,.071,.015,'#26607b'],
      [.174,.013,.024,.131,.053,.004,'#ebf1ed'],
      [.278,0,.025,.029,.054,.028,'#7c8d96'],
      [.059,.067,.021,.014,.014,.011,'#78ad77']
    ];
    const panel=new T.InstancedMesh(protoGeo('box'),mat.pearl,pieces.length);
    for(const [j,[x,y,z,w,h,d,c]]of pieces.entries()){
      matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);
      panel.setMatrixAt(j,matrix);panel.setColorAt(j,color(c));
    }
    panel.castShadow=panel.receiveShadow=true;pivot.add(panel);
    lockerTag(pivot,.173,.013,.027,.128,.052)(code,'#edf1e9','#17456b');
    pivot.name='快递柜 '+code;
    const motion={pivot,size:[width,height,.034],offset:[width*.5,0,0],active:false};
    kinematics.push(motion);
    const parcel=paperParcel(q,c,y+.013,.161,id%2?'#b6854b':'#bd965e',.248,.205,.139);
    parcel.name='快递盒 '+code;parcel.label='取出 '+code+' 包裹';
    parcel.enabled=parcel.mesh.visible=false;
    parcel.mesh.name=parcel.name;
    // A single rigid shelf supports the box well inside the door. Splitting
    // the collider into a left and right seam can trap a lightly loaded box.
    const carrier=new T.Group();carrier.position.set(...q.pt(c,y+.002,.008));carrier.rotation.y=q.yaw;
    getZone(zone).add(carrier);
    kinematics.push({pivot:carrier,size:[lockerWidth,.023,.559],offset:[0,0,0],active:false});
    let open=false,slide=0,issued=false,latched=true;
    status();
    const busy=()=>slide>.001&&slide<.999;
    const trigger=world(q.pt(0,y+.141,.373));
    const point=V(...parcel.pos);
    const create=()=>{
      parcel.enabled=true;parcel.mesh.visible=true;parcel.reset?.();issued=true;
    };
    const remove=()=>{
      parcel.enabled=false;parcel.mesh.visible=false;parcel.reset?.();issued=false;
    };
    function change(){
      open=!open;
      if(open&&!issued)create();
      status();
      const text=open?'已打开 '+code+' 号格口':'已关上 '+code+' 号格口';
      return text;
    }
    interact.push({
      pos:trigger,reach:1.794,
      label:()=>open?'关闭 '+code+' 柜门':!issued?'取件 · 打开 '+code+' 柜门':'打开 '+code+' 空柜门',
      when:()=>!busy(),action:change
    });
    animations.push(dt=>{
      if(!open&&latched||open&&slide>=1)return;
      latched=false;
      slide=clamp(slide+(open?1:-1)*dt*2.591);
      const s=slide*slide*(3-2*slide);
      pivot.rotation.y=-1.591*s;
      motion.active=true;
      if(!open&&slide<=0){
        if(issued&&parcel.mesh.position.distanceToSquared(point)<.014)remove();
        latched=true;status();
      }
    });
  }
  function expressBank(f,x,z,y,turn,letter,id){
    const q=frame(f.p(x,z),f.yaw+turn),{p,b,s,pt,c,t}=q;
    const W=lockerSpacer*2+lockerWidth*12+.07,depth=.611;
    const active=6,row=id%2?3:4,slot=lockerX(active),code=letter+cellCode(active,row);
    const blue=id%3?'#176793':'#146a8d',edge='#153b51',white='#dce3df',panel='#f1f2ed';
    b(0,y+.067,0,W,.134,depth,'metal','#414b51');
    b(0,y+2.087,-.029,W+.058,.162,depth+.142,'pearl',blue);
    b(0,y+2.171,-.021,W+.084,.028,depth+.177,'aluminium','#b8c3c0');
    t('自助快递柜   '+letter+' 区',-.911,y+2.077,.359,1.682,.123,'#fdfdf9',0,{px:33});
    t('请核对编号后取件',1.159,y+2.081,.359,1.252,.091,'#d8eaed',0,{px:25});
    b(0,y+2.011,.357,W-.205,.021,.046,'light','#daeff6');
    for(const side of [-1,1]){
      b(side*(W*.5-.019),y+1.104,0,.061,2.076,depth+.047,'pearl',blue);
      b(side*.314,y+1.077,0,.034,1.931,depth+.036,'metal','#174661');
      for(let j=0;j<6;j++)b(side*(.653+j*.336),y+1.069,.266,.038,1.981,.069,'metal','#677f91');
    }
    const boxY=lockerH[row],upper=lockerH[row+1],H=upper-boxY;
    const left=slot-lockerWidth*.5,right=slot+lockerWidth*.5;
    // The usable compartment has individual walls and an open front.
    b((left-W*.5)*.5,y+1.052,0,W*.5+left,2.108,depth-.054,'metal',edge,true);
    b((right+W*.5)*.5,y+1.052,0,W*.5-right,2.108,depth-.054,'metal',edge,true);
    b(slot,y+boxY*.5-.016,.001,lockerWidth,boxY-.032,.545,'metal',edge,true);
    b(slot,y+(upper+2.145)*.5,.001,lockerWidth,2.145-upper,.546,'metal',edge,true);
    b(slot,y+(boxY+upper)*.5,-.233,lockerWidth,H,.062,'metal','#5c737b',true);
    b(slot,y+boxY-.002,.014,lockerWidth,.018,.552,'aluminium','#becac5');
    for(const v of [left,right])b(v,y+(boxY+upper)*.5,.034,.009,H,.537,'metal','#baa890');
    for(let j=0;j<12;j++)for(let k=0;k<8;k++){
      if(j===active&&k===row)continue;
      const x=lockerX(j),h=lockerH[k+1]-lockerH[k],yr=y+lockerH[k]+h*.5;
      const co=tint(k<2?'#d7e2e5':panel,.943+random()*.067);
      b(x,yr,.292,lockerWidth-.009,h-.011,.051,'pearl',co);
      b(x-.144,yr,.321,.019,h-.027,.008,'pearl',k===0||k===1?'#5c8ea8':blue);
      b(x+.137,yr-.006,.326,.019,.037,.018,'aluminium','#7c898a');
      b(x+.096,yr+.021,.318,.014,.012,.007,'pearl','#54959a');
      t(cellCode(j,k),x-.068,yr+.014,.321,.078,.042,'#315975',0,{px:17,weight:700});
    }
    b(0,y+1.059,.233,.606,1.979,.165,'pearl',blue);
    b(0,y+1.393,.33,.491,.712,.041,'metal','#25394b');
    b(0,y+1.399,.357,.442,.665,.019,'screen','#ebf3ef');
    b(0,y+1.616,.369,.421,.19,.008,'screen','#2377a6');
    t('自助取件',0,y+1.617,.377,.317,.106,'#fdfdf7',0,{px:34});
    t(code,0,y+1.413,.374,.251,.133,'#155884',0,{px:39,weight:700});
    for(let j=0;j<4;j++)b(-.134+j*.089,y+1.105,.376,.057,.009,.003,'screen',j?'#bdcace':'#1c7298');
    t('选择格口',0,y+1.316,.376,.204,.041,'#406069',0,{px:22});
    b(0,y+.947,.349,.262,.055,.044,'metal','#142831');
    b(0,y+.943,.374,.246,.018,.021,'flame','#7ff1df');
    b(0,y+.771,.356,.223,.124,.055,'metal','#313b43');
    b(0,y+.781,.391,.192,.052,.015,'inside','#080f15');
    b(0,y+.524,.329,.367,.219,.039,'aluminium','#bcc5c3');
    for(let j=0;j<5;j++)b(0,y+.454+j*.033,.354,.267,.015,.014,'metal','#5d6e79');
    b(0,y+1.82,.337,.139,.065,.041,'metal','#23465a');
    s('cyl12',0,y+1.822,.362,.022,.041,.022,'vision','#283d4d',0,PI*.5);
    t(letter,0,y+1.963,.366,.228,.144,'#f6f8e8',0,{px:31,weight:680});
    shadow(...pt(0,y-.005,0),W*1.237,1.263,q.yaw,.746);
    cargoLeaf(q,slot,y+boxY,H,code,id);
  }
  function expressOffice(f){
    const y=floorY(8);
    expressBanks.forEach(([x,z,turn,letter],id)=>expressBank(f,x,z,y,turn,letter,id));
    group.userData.lockerCount=expressBanks.length*96;
    const {b,s,t,p,c}=f;
    // Sorting desk near the cast-concrete end wall, clear of the public lifts.
    b(-20.767,y+.894,.451,1.731,.064,.823,'oak','#caa873',true);
    for(const i of [-1,1])for(const j of [-1,1])b(-20.767+i*.749,y+.434,.45+j*.309,.046,.871,.046,'metal','#8d9694',true);
    for(const x of [-21.11,-20.203]){
      b(x,y+.959,.493,.291,.061,.304,'paper','#c7ad85');
      b(x,y+.991,.494,.127,.008,.159,'paper','#f6f1e6');
    }
    b(-20.651,y+1.026,.171,.243,.193,.236,'metal','#5b7074');
    b(-20.64,y+1.053,.061,.187,.082,.041,'metal','#263c44');
    for(const x of [-21.016,-20.574,-20.103]){
      b(x,y+.631,.138,.301,.423,.069,'pearl','#277391');
      b(x,y+.64,.104,.229,.21,.006,'paper','#e7e7da');
    }
    textAt('寄递服务',...f.pt(-20.158,y+2.143,-.827),1.482,.265,f.yaw,'#204f68',{px:49});
    // Lightweight painted lanes distinguish the two pickup queues.
    for(const [j,u]of [-9.119,8.936].entries()){
      for(const x of [u-1.223,u+1.214]){
        b(x,y+.014,1.174,.051,.012,4.261,'pearl','#e2b345');
      }
      b(u,y+.016,3.309,2.493,.013,.056,'pearl','#e3bc66');
      for(let k=0;k<7;k++)b(u-.982+k*.325,y+.015,3.218,.156,.013,.171,'pearl','#f0d067',false,-.627);
      for(let k=0;k<3;k++)b(u,y+.013,2.283-k*1.201,.711,.015,.117,'pearl','#e1c377');
    }
    f.snow('8 栋 · 自助快递柜',-9.143,y,-3.234,-7.392,y+1.281,5.36);
  }

  // A cluster of lanceolate leaves fans out from each real cane and node.
  // The skyward tips are displaced by the same wind bearing as the campus.
  function caneSpray(){
    const n=768,c=canvas(n,n),restore=seed;
    seed=69713094;
    if(c){
      const leaf=(x,y,angle,l,w,col)=>{
        c.save();c.translate(x,y);c.rotate(angle);
        const grad=c.createLinearGradient(0,0,l,.04*l);
        grad.addColorStop(0,'#567135');grad.addColorStop(.29,col);
        grad.addColorStop(.94,col);grad.addColorStop(1,'#bec569');
        c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(l*.27,-1.61*w,l*.82,-w,l,w*.85);
        c.bezierCurveTo(l*.59,w*.34,l*.28,1.24*w,0,0);c.closePath();c.fillStyle=grad;c.fill();
        c.strokeStyle='#33492652';c.lineWidth=.89;c.stroke();
        c.beginPath();c.moveTo(.02,0);c.quadraticCurveTo(l*.49,-w*.57,l*.98,w*.76);
        c.strokeStyle='#dae0aa75';c.lineWidth=.78;c.stroke();c.restore();
      };
      for(let k=0;k<4;k++){
        const s=n*.5;
        c.save();c.translate(s*(k&1),s*(k>>1));c.beginPath();c.rect(2,2,s-4,s-4);c.clip();
        const root=[s*.497,s-.92];
        line(c,'#638343',root[0],root[1],root[0]+.17,312,3.81);
        for(let j=0;j<5;j++){
          const u=rand(-.12,.12)+(j-2)*.377,l=rand(177,271)*(1-.089*Math.abs(j-2));
          const p=t=>[root[0]+Math.sin(u)*l*t,s-53-Math.cos(u)*l*t+42*t*t];
          c.beginPath();c.moveTo(...root);
          c.quadraticCurveTo(root[0]+4,s-111,...p(1));
          c.strokeStyle=pick(['#969849','#7c9242','#6b8944']);c.lineWidth=2.1;c.stroke();
          for(let a=1;a<10;a++){
            const r=p(.097*a+rand(-.021,.021)),v=(a%2?1:-1)*rand(.534,1.371)*(1-.55*(a/10));
            const size=rand(66,128)*(1-.0134*a);
            leaf(...r,u-PI/2+v,size,rand(7.54,12.41),pick(['#93ac4c','#9ca843','#9db457','#bcd072','#c1bd67','#88a856']));
          }
          leaf(...p(.96),u-PI/2+rand(-.31,.31),rand(81,113),8.66,'#b9c56a');
        }
        c.restore();
      }
    }
    const m=standard('bamboo',{map:map(c),roughness:.79,alphaTest:.44,alphaToCoverage:true,side:T.DoubleSide},.157,.082);
    const compile=m.onBeforeCompile,key=m.customProgramCacheKey();
    const breeze={value:new T.Vector3()};
    m.customProgramCacheKey=()=>key+'Cane';
    m.onBeforeCompile=s=>{
      compile(s);s.uniforms.caneWind=breeze;
      s.vertexShader='uniform vec3 caneWind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        float phase=dot(position.xz,vec2(.636,.405))*.75;
        float gain=smoothstep(0.,1.,fract(uv.y*2.0));
        float rustle=sin(phase+caneWind.z*2.4)*.018+sin(3.8*phase+caneWind.z*3.411)*.009;
        transformed.xz+=gain*caneWind.xy*(.061+rustle);
        transformed.y+=gain*rustle*length(caneWind.xy)*.39;
      `);
    };
    animations.push((dt,t)=>{
      const b=(climate?.bearing??234)*PI/180;
      const strength=Math.min(3.35,(climate?.airSpeed??2.39)*.158);
      breeze.value.set(-Math.sin(b)*strength,Math.cos(b)*strength,t%2898);
    });
    seed=restore;
  }
  function bambooHedge(f,l,r,z,opt={}){
    const {p,b,c,pt}=f;
    const count=Math.ceil((r-l)*8.3),W=r-l,reach=opt.reach||.378;
    const y=x=>terrain(p(x,z),f.g)+.035;
    const matMid='#83a765',matDark='#69835c',matSun='#9aab69';
    const v=opt.v??.475;
    const s=opt.side||1;
    const axis=rot(p(l,z),p(r,z));
    for(let j=0;j<count;j++){
      const t=(j+random()*.853+.057)/count,x=lerp(l,r,t),offset=rand(-.281,.376);
      const height=rand(2.711,3.795)*(opt.height||1),a0=z+offset,Y=y(x);
      const lean=rand(-.267,.344)*Math.min(1,Math.min(x-l,r-x)),side=rand(.06,.224)*s;
      const green=tint(pick(['#6e8041','#7f8545','#697e49','#8c9558','#657e41','#ac995a']),.647);
      const radius=rand(.011,.023),root=pt(x,Y+.125,a0),stem=pt(x+lean*.32,Y+height*.521,a0+side*.423),tip=pt(x+lean,Y+height,a0+side);
      const coord=t=>t<.521?mix3(root,stem,t/.521):mix3(stem,tip,(t-.521)/.479);
      bar(root,stem,radius,'inside',green,6);bar(stem,tip,radius*.714,'inside',green,5);
      for(let h=.127;h<.57;h+=.151)bar(coord(h),coord(h+.007),radius*1.287,'inside','#818351',5);
      const sun=(.5+s*offset)*.39+.71;
      const sprays=10+Math.floor(random()*5);
      for(let k=0;k<sprays;k++){
        const u=rand(.278,.993),base=coord(u),angle=k*2.399+random()*.49;
        const scale=rand(.769,1.177),radius=rand(.313,.406)*scale,height=rand(.324,.586)*scale;
        const side=radius*rand(.359,1.032);
        const bend=k%3?0:rand(-.279,.249);
        const appear=(w,h,d,g)=>to3(local(base[0],base[2],angle,radius*w,side*d),base[1]+height*h+g);
        const tile=(random()*4)|0,aa=.5*(tile&1),bb=.5*(tile>>1);
        const uv=[[aa+.002,bb+.002],[aa+.498,bb+.002],[aa+.498,bb+.498],[aa+.002,bb+.498]];
        const light=lerp(.659,1.113,u)*sun;
        quad('bamboo',tint(pick([matMid,matSun,matDark,'#a6b77c','#93b26f']),rand(.79,1.137)),
          appear(-1,0,0,-bend*.134),appear(1,0,0,-bend*.06),appear(1,1,1,bend),appear(-1,1,.731,-bend*.744),
          uv,[light*.61,light*.671,light,light*.945]);
      }
    }
    const N=Math.ceil(W/1.623);
    for(let k=0;k<N;k++){
      const x=lerp(l,r,k/N),u=lerp(l,r,(k+1)/N);
      const y0=y(x),y1=y(u);
      const g=z+v*s;
      bar(pt(x,y0+.271,g),pt(x,y0+1.142,g),.016,'inside','#827856',6);
      bar(pt(x,y0+1.058,g),pt(u,y1+1.058,g),.014,'inside','#8c8659',6);
      bar(pt(x,y0+.984,g+.017),pt(x,y0+1.061,g+.017),.021,'metal','#56584a',6);
      const ground=pt(x,y0+.168,z-.061*s),end=pt(u,y1+.168,z-.061*s);
      beam(ground,end,.308,.927,'stone','#444638');
      beam(pt(x,y0+.277,z-.061*s),pt(u,y1+.277,z-.061*s),.102,.867,'leafWall','#9ba06b');
      for(let k=0;k<31;k++){
        const a=lerp(x,u,random()),h=y(a)+.29;
        const cen=pt(a,h,z+rand(-.236,.225));
        for(let j=0;j<4;j++)arcLeaf(cen,j*1.521+random(),rand(.021,.096),rand(.048,.101),rand(.11,.241),rand(.156,.356),pick(['#5a7628','#445d21','#6f833c','#38612d']));
      }
      c((x+u)*.5,.997+(y1+y0)*.5,z,u-x+.034,2.126,.785);
      shadow(...pt((x+u)*.5,(y0+y1)*.5,z),2.92,2.509,axis,.67);
    }
    hedgeLine(p(l,z+v*.769*s),p(r,z+v*.769*s),.481,.669,{col:'#92aa83',stone:'#666459'});
    if(!opt.simple)hedgeLine(p(l+.048,z+v*1.831*s),p(r-.035,z+v*1.831*s),.297,.406,{col:'#f7ed9f',stone:'#938e7b'});
  }
  function collectionCabinet(f,x,z,turn=0){
    const q=frame(f.p(x,z),f.yaw+turn),{pt,p,b,t,s}=q;
    const y=terrain(p(0,0),f.g)+.034,blue='#1076af',white='#d9e2df';
    b(0,y+.509,0,1.018,.826,.867,'pearl',blue,true);
    b(0,y+.944,-.216,1.013,.693,.43,'pearl','#85979e',true);
    b(0,y+1.359,0,1.012,.063,.867,'pearl',white,true);
    b(0,y+.934,.124,.651,.064,.641,'pearl','#dfe1da',false,0,-.436);
    for(const a of [-1,1]){
      for(const k of [-1,1]){
        b(a*.459,y+.063,k*.384,.053,.137,.051,'metal','#a3a4a2');
        b(a*.486,y+.529,k*.427,.028,.812,.036,'metal','#2473a6');
      }
      b(a*.348,y+1.122,.219,.312,.444,.422,'pearl',white);
      b(a*.503,y+1.123,-.011,.026,.479,.865,'metal',blue);
      b(0,y+1.475,a*.215,1.111,.044,.499,'pearl',white,false,0,a*.276);
      b(a*.511,y+1.392,0,.028,.122,.782,'pearl',blue);
      for(let j=0;j<3;j++)b(a*.516,y+1.478-j*.047,0,.013,.059,.369+j*.219,'pearl',blue);
      b(a*.469,y+.388,.444,.029,.057,.024,'metal','#767e7b');
      const p=frame(q.p(a*.519,-.018),q.yaw+a*PI/2);
      p.t('旧衣回收箱',0,y+1.13,.004,.667,.092,'#e4ded8',0,{px:28});
      for(const u of [-.148,.148])for(let k=0;k<3;k++){
        p.b(u,y+.869-k*.272,.008,.226,.193,.009,'paper',k===2?'#8abba8':'#f1e8dd');
        p.b(u,y+.877-k*.272,.015,.119,.123,.012,'pearl',k===2?'#487661':'#5784a1');
      }
    }
    b(0,y+.694,.435,.88,.018,.01,'metal','#296e9b');
    b(0,y+.327,.435,.479,.126,.007,'paper','#abd4e0');
    t('旧衣回收箱',0,y+.788,.445,.782,.118,'#fff7ee',0,{bg:'#d3e7f0',px:38,ink:'#a6311e'});
    const shirt=decal('donate-shirt',152,126,(c,W,H)=>{
      c.fillStyle='#e4f0ef';c.beginPath();
      for(const [x,y]of [[4,36],[43,4],[59,4],[76,19],[93,4],[109,4],[148,36],[126,65],[113,51],[113,121],[39,121],[39,51],[26,65]])c.lineTo(x,y);
      c.closePath();c.fill();
    });
    atlasPlane(...pt(-.094,y+.456,.444),.158,.131,q.yaw,shirt);
    atlasPlane(...pt(.094,y+.456,.444),.158,.131,q.yaw,shirt);
    t('循环利用',0,y+.274,.448,.438,.068,'#edf3e5',0,{px:22});
    t('投放口',0,y+1.102,.017,.288,.093,'#fffcf7',0,{px:31});
    for(const x of [-.423,-.36])for(let j=0;j<4;j++)b(x,y+1.263-j*.069,.438,.031,.029,.008,'metal',blue);
    t('衣',.394,y+1.072,.438,.126,.164,'#f7eeea',0,{px:22,bg:'#d7d688',ink:blue});
    shadow(...pt(0,y,0),1.842,1.633,q.yaw,.713);
  }
  function easternApron(f){
    const {b,pt,p,t,c}=f;
    const y=floorY(9),top=deck9-.32;
    for(const [l,r]of [[-23.261,-14.004],[-9.848,-1.721],[2.468,10.435],[14.547,23.187]]){
      const z=r<0?8.721:8.963;
      bambooHedge(f,l,r,z,{simple:l>0&&r<11,height:1.041});
      for(const x of [l+.411,r-.411]){
        const g=terrain(p(x,z+.937),y);
        b(x,g+.31,z+.879,.404,.278,.031,'pearl','#e9e3d6');
        t('爱护花草',x,g+.33,z+.899,.351,.102,'#788034',0,{px:23});
        b(x,g+.22,z+.898,.379,.036,.012,'pearl','#c6a347');
      }
    }
    collectionCabinet(f,4.874,10.664);
    sortBins(f,7.462,10.475);
    for(const [j,x]of [2.858,3.467].entries()){
      const z=10.354,y=terrain(p(x,z),f.g)+.031;
      b(x,y+.163,z,.609,.339,.441,'pearl','#1c71a9',true);
      for(let k=0;k<3;k++)b(x,y+.051+.134*k,z,.626,.024,.463,'metal','#205683');
      t('回 收',x,y+.233,z+.239,.339,.094,'#fff1df',0,{px:24});
    }
    redStandpipes(f,21.023,11.987,terrain(p(21.023,11.987),y),0,1);
    lampOnArm(f,-17.489,11.907,terrain(p(-17.489,11.907),y),0);
    for(const [side,l,r] of [[-1,-23.442,-1.214],[1,2.068,23.423]]){
      const z=side===1?8.411:8.214;
      const cx=side<0?-11.901:12.52;
      const L=r-l;
      b((r+l)*.5,top-.26,z,L+.033,.68,.219,'metal','#555b5d');
      b((r+l)*.5,top-.624,z-.058,L+.041,.172,.241,'clad','#dedcca');
      for(const x of [l+.122,cx-1.605,cx+1.605,r-.118]){
        f.post(x,z,y,top-.671,.349,.271,'#d4d2c5');
      }
      const q=frame(p(cx,z),f.yaw);
      q.b(0,y+2.847,0,2.819,.089,.193,'metal','#707675');
      for(let j=0;j<4;j++){
        const u=(j-1.5)*.681;
        for(let k=0;k<3;k++){
          const w=.639-k*.139,h=.421-k*.146;
          for(const s of [-1,1]){
            q.b(u+w*.5*s,y+3.118,.036,.018,h,.022,'aluminium','#9a9b83');
            q.b(u,y+3.118+h*.5*s,.036,w,.023,.025,'aluminium','#9a9b83');
          }
        }
      }
      q.t('9 栋',-1.604,y+1.865,.161,.244,.104,'#f5eee3',0,{bg:'#27929e',px:23});
      q.t('第二学生餐厅',0,y+3.538,.108,1.329,.267,'#e9e5d9',0,{bg:'#575f5a',px:43});
      for(const x of [-1.385,1.385])q.b(x,y+1.871,.04,.034,3.715,.097,'metal','#485354');
    }
  }

  // The residence aprons use grey, interlocked Z-shaped pavers. The edge
  // of every strip follows the vertices used by the campus road underneath.
  function westernPavingTexture(){
    const n=768,s=n/24,c=canvas(n,n),restore=seed;
    seed=259301482;
    if(c){
      paintRect(c,'#393c3c',0,0,n,n);
      const loop=[[0,0],[2,0],[2,1],[3,1],[3,2],[1,2],[1,1],[0,1]];
      for(let j=0;j<12;j++)for(let k=0;k<12;k++){
        const x=(k*2+(j&1))*s,y=j*s*2;
        const accent=(j%4===0&&k%3===1||j%4===2&&k%3===0);
        const L=Math.round((accent?147:117)+rand(-12.7,9.7)),warm=Math.round(rand(-5,4));
        const col='rgb('+(L+warm)+','+(L+1)+','+(L+4-warm)+')';
        for(const dx of x>n-3*s?[x,x-n]:[x]){
          c.save();c.translate(dx,y);
          c.fillStyle=col;c.strokeStyle='#3d3d3f';c.lineWidth=1.04;
          c.beginPath();for(const [x,y]of loop)c.lineTo(x*s,y*s);c.closePath();
          c.fill();c.stroke();c.clip();
          for(let q=0;q<loop.length;q++){
            const [a,b]=loop[q],[d,e]=loop[(q+1)%loop.length];
            line(c,d>a||b>e?'#e8e5d043':'#21212454',a*s,b*s,d*s,e*s,2.27);
          }
          for(let q=0;q<65;q++)dot(c,q%3?'#36373733':'#d6dbcf42',rand(.1,3*s),rand(.1,2*s),rand(.33,1.36));
          if(random()<.151)dot(c,'#2a2b294e',rand(0,3*s),rand(0,2*s),rand(3.87,6.451));
          c.restore();
        }
      }
      noise(c,35,1799517);
    }
    const tile=map(c,2.962,2.962);
    const m=standard('interlock',{map:tile,bumpMap:tile,bumpScale:.0116,roughness:.813,
      polygonOffset:true,polygonOffsetFactor:-1.36,polygonOffsetUnits:-1.67,side:T.FrontSide},.06,.076);
    const paint=standard('walkPaint',{roughness:.771,polygonOffset:true,polygonOffsetFactor:-3.84,polygonOffsetUnits:-4.162,side:T.FrontSide},.066,.085);
    animations.push(()=>{
      const wet=climate?.wet||0;
      m.roughness=.813*(1-wet*.852);
      m.color.setScalar(1.104-wet*.371);
      paint.roughness=.771*(1-wet*.741);
    });
    seed=restore;
  }
  function stormGrate(f,x,z,turn=0,angle=false){
    const q=frame(f.p(x,z),f.yaw+turn);
    const rise=.038;
    const edge=(u,v,w,h,c)=>courtRect(q,u,v,w,h,'walkPaint',c,rise+(c==='#484c4b'?.002:0));
    courtRect(q,-.441,-.193,.441,.193,'walkPaint','#5e6161',rise-.007);
    edge(-.427,-.17,.427,.17,'#252b2a');
    for(let j=-6;j<=6;j++)edge(j*.066-.018,-.179,j*.066+.018,.179,'#484c4b');
    if(angle)edge(-.429,-.011,.429,.012,'#484c4b');
  }
  function treeFrame(f,x,z){
    const q=frame(f.p(x,z),f.yaw),h=.686;
    courtRect(q,-h,-h,h,h,'walkPaint','#473932',.041);
    for(const side of [-1,1]){
      const k=side*(h-.062);
      courtRect(q,k-.062,-h,k+.062,h,'walkPaint','#b0ada0',.059);
      courtRect(q,-h+.124,k-.062,h-.124,k+.062,'walkPaint','#aca99c',.059);
      for(let j=-4;j<=4;j++){
        const u=j*.112;
        const z0=Math.abs(j)>1?0:.196;
        const a=side<0?-.549:z0,b=side<0?-z0:.549;
        courtRect(q,u-.043,a,u+.043,b,'walkPaint','#505353',.052);
      }
    }
  }
  function westWalk(f){
    const {i,p}=f;
    const pave=(x,z,u,v,gap=.019,c='#eee9e2')=>courtRect(f,x,z,u,v,'interlock',c,gap);
    const band=(a,b,edge,depthN,depthS,x0=0,x1=1,drains=false)=>{
      const q=frame(p(...a),rot(p(...a),p(...b))),run=len(a,b);
      const u=x0*run-.019,v=x1*run+.029;
      for(const side of [-1,1]){
        const deep=side<0?depthN:depthS;
        if(deep<=0)continue;
        const l=side*edge,r=l+side*deep;
        courtRect(q,u,Math.min(l,r),v,Math.max(l,r),'interlock','#f2eee8',.023);
        courtRect(q,u,l-.077,v,l+.077,'ribbon','#deded5',.026);
        courtRect(q,u,l+side*.156-.044,v,l+side*.156+.044,'ribbon','#adada6',.028);
        if(drains)for(let x=u+2.319;x<v-1.128;x+=6.477)stormGrate(q,x,l+side*.471,0,true);
      }
      return q;
    };
    if(i===7){
      band([-56.28,-24.92],[3.72,-19.74],2.696,1.68,10.619,.382,1,true);
      band([3.72,-19.74],[130.89,-22.09],2.696,1.68,10.686,0,.279,true);
      pave(3.274,-16.977,4.174,-11.567,.017);
      pave(-25.733,-11.894,22.781,-6.118);
      pave(22.781,-10.52,27.604,-5.876);
      pave(-24.346,6.191,28.281,10.578);
      pave(-7.039,10.527,12.687,13.226);
      pave(-10.874,10.465,-6.903,19.431);
      for(const x of [-17.25,-9.28,-1.226,6.799,14.844,22.93]){
        courtRect(f,x-.059,-13.724,x+.059,-8.884,'ribbon','#b3b2a8',.029);
      }
      for(const [x,z]of [[34.8,-15.16],[26.65,-15.02],[18.5,-14.86],[10.35,-14.72],[1.67,-14.75],[-6.45,-15.45],[-14.57,-16.15],[-22.69,-16.85],[-30.81,-17.56]])treeFrame(f,x,z);
    }else if(i===8){
      const cross=band([-34.29,-16.46],[13.43,-16.04],2.295,4.857,7.445,0,1,true);
      band([13.43,-16.04],[142.14,-22.04],2.295,3.571,7.571,0,.217,true);
      band([-39.617,-22.272],[-34.29,-16.46],2.295,1.943,4.193,.018,1);
      // Three broad bars in the June 2021 picture, separating the two
      // wheelchair approaches beneath the covered pedestrian bridge.
      for(let j=0;j<3;j++)courtRect(cross,42.322,-1.519+j*1.251,44.97,-.944+j*1.251,'walkPaint','#e7e6d9',.023);
      pave(-25.721,-9.071,26.327,-6.321,.017);
      pave(-33.172,-10.897,-22.182,8.717);
      pave(-22.294,6.417,6.308,9.716);
      pave(22.181,4.027,26.093,6.854);
      pave(25.411,-6.738,26.874,4.376);
      for(const x of [-28.346,-17.413,-4.738,4.769,13.996,22.67])stormGrate(f,x,-8.001);
      treeFrame(f,-27.11,-3.83);treeFrame(f,-16.07,-20.76);treeFrame(f,29.13,-13.26);
      // Tactile footway and a shallow granite threshold at each opening.
      for(const x of [-8.916,-.017,8.967]){
        courtRect(f,x-1.308,-7.129,x+1.298,-6.669,'ribbon','#bab9af',.029);
        for(let j=-5;j<=5;j++)courtRect(f,x+j*.218-.092,-7.321,x+j*.218+.092,-7.156,'walkPaint','#b4a98c',.036);
      }
    }else{
      band([-55.8,15.38],[73.05,14.98],2.295,4.966,2.999,.216,.841,true);
      pave(-28.394,6.879,-23.112,11.446);
      pave(-26.836,-9.006,-23.107,7.689);
      pave(-23.226,-12.338,24.106,-8.022);
      pave(23.01,-9.513,29.342,8.488);
      pave(27.313,-5.912,38.012,10.117,.015);
      pave(28.311,8.837,57.846,13.056,.018);
      pave(-1.282,-9.691,2.087,8.571);
      treeFrame(f,26.17,10.25);
      for(const x of [-23.086,-15.416,-8.371,5.338,14.068,21.735])stormGrate(f,x,10.312);
    }
  }

  // Looking north from street panorama 697, the planted edges narrow
  // towards the passage under the cross-gallery, in the Hanyong axes.
  const hyFrame=()=>frame(worldCoord(-309.26375,-489.71425),.1844557954);
  function courtyard7(){
    const f=hyFrame(),{p,b,s,t,pt}=f;
    f.g=Y(40.327);
    const lot=(x,z,u,v,gap=.012)=>courtRect(f,x,z,u,v,'interlock','#ebe7dc',gap);
    lot(43.301,-8.094,71.711,3.061);
    lot(44.763,2.841,68.699,10.902);
    lot(48.318,10.632,63.371,22.675);
    lot(48.374,20.366,52.578,24.794);
    lot(56.498,21.71,69.459,24.521);
    lot(69.381,7.68,74.127,24.239);
    lot(37.019,-5.572,41.021,20.411);
    lot(18.798,16.687,41.074,21.208);
    lot(28.816,-1.961,38.761,1.586);
    lot(38.687,-5.871,44.663,-2.876);
    for(let j=0;j<5;j++){
      const z=2.844+j*4.101;
      courtRect(f,48.322,z-.139,63.365,z+.131,'ribbon','#abadab',.024);
    }
    for(const x of [48.391,63.311])courtRect(f,x-.129,10.603,x+.141,21.811,'ribbon','#bcbdb7',.027);
    const bed=(a,d,w=.696)=>hedgeLine(p(...a),p(...d),.552,w,{col:'#c3ce90',stone:'#c3c0b7'});
    for(const [a,d]of [
      [[47.798,9.922],[47.795,20.404]],[[41.836,20.497],[48.001,20.493]],
      [[41.784,18.634],[41.819,11.021]],[[63.942,11.114],[63.934,20.628]],
      [[64.097,20.652],[68.739,20.651]],[[68.718,20.633],[68.723,10.987]],
      [[33.278,16.177],[29.872,16.177]],[[35.961,5.724],[35.915,13.438]],
      [[29.956,13.893],[35.881,13.873]],[[31.174,4.172],[35.949,4.189]]
    ])bed(a,d);
    for(const [x,z,h,w]of [[44.349,18.622,7.682,2.051],[44.991,14.473,7.197,2.252],[66.155,13.604,6.518,2.266],[33.143,8.649,8.878,2.254],[34.252,12.639,7.327,1.972]]){
      bracedTree(f,x,z,h,w,2,true);
    }
    for(const [x,z]of [[46.657,10.756],[64.469,10.114],[66.23,16.933],[30.701,6.518]]){
      for(let k=0;k<3;k++){
        const a=.102+k*TAU/3,u=Math.sin(a),v=Math.cos(a),x0=x+.848*u,z0=z+.848*v;
        const ground=terrain(p(x0,z0),f.g),h=terrain(p(x,z),f.g)+2.361;
        bar(pt(x0,ground-.011,z0),pt(x+.097*u,h,z+.097*v),.043,'inside','#bfad88',7);
        bar(pt(x+.161*u,h-.145,z+.161*v),pt(x+.143*u,h-.106,z+.143*v),.053,'metal','#464e45',6);
      }
    }
    treeFrame(f,54.616,21.552);
    lampOnArm(f,47.736,18.548,terrain(p(47.736,18.548),f.g),PI*.5);
    for(const x of [49.674,62.151]){
      for(const z of [3.777,15.077])stormGrate(f,x,z,0,true);
    }
    // Short public walk under the east extent of the skybridge.
    for(let j=0;j<3;j++){
      const x=55.314+j*4.55;
      const p0=p(x,-3.753),h=terrain(p0);
      const k=Math.atan((terrain(p(x+1.166,-3.753))-h)/1.166);
      b(x,h+.418,-3.753,2.211,.119,.598,'oak','#906344',true,0,0,k);
      for(const z of [-3.87,-3.633])b(x,h+.478,z,2.221,.024,.218,'oak','#a7764d',false,0,0,k);
      for(const sign of [-1,1])b(x+sign*.864,h+Math.tan(k)*sign*.864+.171,-3.753,.151,.473,.474,'metal','#687571',true);
    }
    for(const u of [49.796,54.873])bed([u,-5.511],[u+4.696,-5.511]);
  }
  function southernShed(){
    const f=hyFrame(),{p,b,t}=f;
    f.g=Y(43.776);
    const q=frame(p(70.247,34.358),f.yaw+.0546747);
    q.g=Y(43.837);
    courtRect(q,-11.337,-3.117,11.701,3.188,'interlock','#dfdccb',.012);
    chargingShelter(q,0,0,PI,4,3);
    for(const [l,r]of [[-11.104,-1.994],[1.871,11.387]]){
      hedgeLine(q.p(l,-2.627),q.p(r,-2.627),1.968,.681,{col:'#c6d18d'});
    }
    hedgeLine(q.p(-10.83,2.299),q.p(-10.83,-2.312),1.883,.612);
    hedgeLine(q.p(11.053,2.712),q.p(11.063,-2.311),1.891,.611);
    const x=-1.937,z=-2.946;
    chargingMarker(q,x,z,terrain(q.p(x,z)),PI);
    const h=terrain(p(74.449,21.428));
    b(74.449,h+.383,21.428,.861,.754,.672,'metal','#db7225',true);
    b(74.449,h+.861,21.428,.922,.227,.695,'pearl','#e2a83d',false,0,-.287);
    t('回收',74.451,h+.546,21.782,.592,.214,'#f6ecd9',0,{px:26});
    b(74.449,h+.086,21.437,.919,.141,.694,'metal','#58565a');
    // Planted return at the short side of the ninth residence.
    hedgeLine(p(73.33,8.472),p(73.648,17.151),.405,.609);
    const lean=frame(p(74.437,18.634),f.yaw+1.614);
    lean.g=Y(43.505);
    bambooHedge(lean,.878,11.588,.529,{simple:true,height:.909});
  }

  function district(){
    for(const i of [9,18,11,12])blockZone(i,'walk',transit);
    blockZone(11,'walk',colonnadeCourt);
    blockZone(11,'forum',openForum);
    blockZone(9,'plinth',canteenWing);blockZone(18,'plinth',hallPodium);
    blockZone(18,'station',parkingEntrance);
    for(const i of [9,18])blockZone(i,'furniture',f=>{canteenTables(f);foodCourt(f);});
    group.userData.canteenSeats=mealSeats;
    for(let i=10;i<18;i++){
      const t=typology[i];
      blockZone(i,'structure',shaftSetup);
      blockZone(i,'structure',buildingFlights);
      blockZone(i,'structure',stackOfRooms);
      if(i===10){
        blockZone(i,'plinth',towerTen);
        continue;
      }
      if(i===11||i===12){
        blockZone(i,'plinth',serviceSpine);
        blockZone(i,'furniture',i===11?tower11Life:tower12Life);
        continue;
      }
      if(i===13){
        blockZone(i,'plinth',lower13);
        blockZone(i,'plinth',upper13);
        blockZone(i,'walk',hillCourtyard);
        blockZone(i,'furniture',upper13Furniture);
        blockZone(i,'furniture',campusMail);
        blockZone(i,'details',market13);
        blockZone(i,'plinth',teaPatio);
        continue;
      }
      if(i<=16){
        blockZone(i,'plinth',collegePass);
        blockZone(i,'furniture',collegeRooms);
        continue;
      }
      blockZone(i,'plinth',tower17Floor);
      blockZone(i,'furniture',tower17Social);
    }
    pavingMaterial();
    for(let i=13;i<=17;i++)blockZone(i,'walk',deckStones);
    createHedge();
    for(let i=14;i<=17;i++)blockZone(i,'walk',easternCourt);
    for(let i=14;i<=17;i++)blockZone(i,'structure',gardenEnd);
    westernPavingTexture();
    for(let i=7;i<=9;i++)blockZone(i,'walk',westWalk);
    blockZone(7,'walk',courtyard7);
    blockZone(8,'walk',southernShed);
    courtyards({blockZone,Y,deck18,hedgeLine,terrain,beam,cylinder,quad,collider,to3});
    stones.length=0;
    // The public lobbies and both serving halls remain searchable separately.
    blocks[18].snow('第二学生餐厅 · 一楼',3.278,floorY(18),12.118,2.708,floorY(18)+1.57,-4.909);
    blocks[18].snow('第二学生餐厅 · 二楼',-5.942,floorY(18,2),-.149,5.777,floorY(18,2)+1.354,5.867);
    spawn('第二学生餐厅 · 9 栋',[-209.127,gradeAt(-209.127,76.35,floorY(9))+1.65,76.35],[-208.272,floorY(9)+3.719,58.567]);
    blocks[10].snow('10 栋 · 门厅',-16.369,floorY(10),.367,1.774,floorY(10)+1.562,.313);
    blocks[12].snow('12 栋 · 架空柱廊',-17.918,floorY(12),.319,1.937,floorY(12)+1.913,.131);
    blocks[15].snow('树仁书院 · 104 活动室',4.459,floorY(15),1.326,9.383,floorY(15)+1.582,1.884);

  }

  function distantShell(){
    const layer=new T.Group();layer.name='二期学生生活区 · 远景';layer.position.copy(group.position);
    for(const key in zones)if(key.startsWith('horizon')){
      const proxy=zones[key].clone();proxy.visible=true;layer.add(proxy);
      zones[key].visible=false;
    }
    return layer;
  }
  const keys=[];
  function localVisibility(camera){
    const v=camera.position,x=v.x-baseX,z=v.z-baseZ,h=v.y-ground;
    if(!keys.length)for(const key in zones){
      const arr=key.match(/^([^0-9]+)(\d+)$/);if(!arr)continue;
      keys.push([zones[key],arr[1],+arr[2]]);
    }
    const dist={};
    let within=0,landing=false;
    // Typical residential corridors open onto a glazed end or a study bay.
    // Keep the next visible facade, and use the roof/railing representation
    // beyond it. Objects with their own occupied floor belong to floorsAround.

    for(const [i,t] of Object.entries(blocks)){
      const [u,w]=t.uv([x,z]);
      dist[i]=Math.hypot(Math.max(0,Math.abs(u)-t.width/2),Math.max(0,Math.abs(w)-t.depth/2));
      if(t.i>=7&&t.i<18&&Math.abs(u)<t.width*.5-.85&&Math.abs(w)<t.depth*.5-1.204&&
        h>floorY(t.i,typology[t.i].first)+.895&&h<floorY(t.i,t.levels+1)-.042){
        within=t.i;
        landing=plans[t.i].stairs.some(([x,z])=>Math.abs(x-u)<3.79&&Math.abs(z-w)<6.5);
      }
    }
    const panorama=camera.userData?.residentialView;
    const near=panorama?580:within?61:102;
    floorsAround(dist,h,within&&!landing?within:0);
    for(const [obj,key,i] of keys){
      const d=dist[i],dy=h-blocks[i].g;
      const above=within===i&&!landing;
      switch(key) {
        case 'horizon': obj.visible=d>=near;break;
        case 'structure': obj.visible=d<near;break;
        case 'numbers':obj.visible=d<9.203&&dy>1.164;break;
        case 'forum':obj.visible=panorama||d<131;break;
        case 'roof': obj.visible=d<near&&dy>blocks[i].high-21;break;
        case 'trim': obj.visible=d<42&&dy<35;break;
        case 'furniture':obj.visible=!above&&d<33&&dy<15;break;
        case 'details':obj.visible=!above&&d<16&&dy<15;break;
        case 'doors':obj.visible=(!above||i<=9)&&d<49&&dy<20;break;
        case 'wingSigns':obj.visible=d<32&&dy<24;break;
        case 'parcels':obj.visible=d<36&&dy<13;break;
        case 'walk':obj.visible=panorama||d<(within?81:138);break;
        case 'plinth':obj.visible=panorama||d<(i<=8?196:(i===9||i===18)?102:near);break;
        default:obj.visible=d<near;
      }
    }
  }

  function update(dt,elapsed,camera,nightFraction=0){
    const t=clamp(nightFraction);
    updatePlant(dt,t);
    for(const f of nights)f(t);
    if(!camera?.position)return;
    localVisibility(camera);
    for(const fn of animations)fn(dt,elapsed,camera,t);
  }
  const sheetPt=(b,u,v)=>{const [x,z]=blocks[b].p(u,v);return [baseX+x,baseZ+z]};
  const releaseCoats=glazing([mat.courtGlass,mat.glass],[
    [sheetPt(13,-13.4,9.136),sheetPt(13,10.65,9.136),42.21,46.29,67,.171,.513,.354,.797],
    [sheetPt(13,-12.65,7.802),sheetPt(13,10.92,7.802),38.33,42.26,58,.171,.7,.142,.197],
    [sheetPt(18,30.621,2.33),sheetPt(18,30.621,-10.023),43.01,52.62,40,.229,.59,.202,.895]
  ]);
  function dispose(){
    releaseCoats();
    silverTarget?.dispose();silverScene.children.length=0;
    const items=new Set([...materials,...textures,...protos.values()]);
    for(const g of [group,far,loose,...colliders.map(o=>o.mesh)])g?.traverse?.(o=>{
      if(o.geometry)items.add(o.geometry);
      if(o.material)for(const m of [].concat(o.material))items.add(m);
      if(o.isInstancedMesh)items.add(o);
    });
    items.forEach(o=>o?.dispose?.());
  }
  for(let i=10;i<18;i++){
    blockZone(i,'structure',tower);
    blockZone(i,'horizon',silhouette);
  }
  district();westernResidences();steam();looseShadows();
  postures.finish();
  finishBatches();
  bindStoreys();
  const far=distantShell();
  return {group,far,loose,toys,staff,probeRegions,lights,extraTrees,bikeBays,colliders,spawns,doors,lifts,kinematics,update,dispose,seating,interact};
}
