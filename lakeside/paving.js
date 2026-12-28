// Ground alignment comes from the projected street, the building plans and
// the perspective-corrected vertical campus photograph. Individual garden
// setbacks and offsets are estimates revised against the panorama sequence.
import * as T from 'three';
import {PI,TAU,at,yaw,shift,p3,distance,edgeLoop,seedRand} from '../center/kit.js';
import {texture,frame,surface} from '../gym/frame.js';
import {edgeW} from './promenade.js';
import {base} from './plans.js';
const p=.032;
export const lane=[
 [-108.88,-199.82],[-109.813,-207.67],[-111.737,-215.716],[-112.769,-228.063],[-113.492,-238.295],
 [-113.533,-251.133],[-113.444,-278.976],[-113.525,-294.779],[-123.348,-317.823],[-121.204,-332.471],
 [-118.083,-345.675],[-129.154,-361.857],[-115.004,-370.041],[-95.083,-378.844],[-79.588,-390.418],
 [-70.651,-395.819],[-63.18,-406.231],[-48.481,-409.144],[-40.47,-410.498],[-37.664,-410.667]
];
export const patches=[
 // Dormitory frontage and courts are part of one connected surface. The
 // western service road and the south bridge retain the campus ground.
 [...edgeW,[-70.568,-385.38],[-63.676,-387.819],[-57.523,-385.961],[-57.593,-398.841],[-27.438,-398.683],
 [-27.394,-401.966],[-31.126,-409.198],[-37.716,-413.351],[-46.198,-411.533],[-51.995,-413.427],
 [-53.118,-416.819],[-84.074,-414.132],[-90.421,-413.418],[-91.495,-409.953],[-88.157,-399.011],
 [-91.998,-394.431],[-92.606,-389.677],[-103.423,-383.006],[-111.816,-380.319],[-124.358,-378.409],
 [-141.471,-375.908],[-142.435,-366.697],[-140.016,-358.496],[-144.247,-349.473],[-154.12,-346.858],[-144.514,-341.326],[-130.333,-341.877],[-129.213,-330.349],
 [-133.962,-324.281],[-168.569,-330.084],[-168.949,-325.524],[-162.614,-324.484],[-153.754,-308.991],
 [-146.095,-307.796],[-141.865,-294.619],[-147.831,-288.704],[-117.983,-293.304],[-119.028,-268.479],
 [-151.757,-268.514],[-157.453,-264.467],[-157.018,-258.943],[-152.043,-256.898],[-151.882,-238.441],
 [-145.213,-234.732],[-142.223,-232.315],[-117.082,-235.039],[-117.936,-216.421],[-170.868,-209.729],
 [-175.411,-207.67],[-174.662,-203.726],[-113.032,-207.664],[-111.631,-198.717],[-106.374,-199.033],
 [-104.876,-205.552],[-103.685,-212.882]]
];
function bricks(c,w,h,normal=false){
 const random=seedRand(56571);
 const width=w/20,height=h/40;
 c.fillStyle=normal?'#8080ff':'#5a5651';c.fillRect(0,0,w,h);
 for(let j=0;j<40;j++)for(let i=-1;i<20;i++){
  const red=j%10<2||j===26||j===27;
  const x=width*(i+(j%2)/2),y=height*j,s=width-1.086,t=height-1.058;
  const a=x+.543,b=y+.519;
  if(normal){
   c.fillStyle='#7fb7f2';c.fillRect(a,b,s,t);
   c.fillStyle='#7f4bf2';c.fillRect(a,b+t-1.9,s,1.9);
   c.fillStyle='#4e80ed';c.fillRect(a,b,1.5,t);
   c.fillStyle='#ac83ec';c.fillRect(a+s-1.5,b,1.5,t);
   c.fillStyle='#8080ff';c.fillRect(a+1.69,b+1.66,s-3.381,t-3.384);
  }else{
   const u=red?[158,109,97]:[122,116,108],factor=.848+random()*.282;
   c.fillStyle='rgb('+u.map(b=>b*factor).join(',')+')';c.fillRect(a,b,s,t);
   c.fillStyle='rgba(255,226,200,.145)';c.fillRect(a,b,s,1.072);
   c.fillStyle='rgba(32,27,21,.141)';c.fillRect(a,b+t-.993,s,.993);
  }
 }
 const im=c.getImageData(0,0,w,h),d=im.data;
 for(let i=0;i<d.length;i+=4){
  const a=(random()-.5)*36;
  d[i]+=a;d[i+1]+=normal?(random()-.5)*36:a;
  if(!normal)d[i+2]+=a*.924;
 }
 c.putImageData(im,0,0);
}
function groove(c,w,h,kind){
 const r=seedRand(3534);
 c.fillStyle=kind===0?'#b88d47':'#8c877c';c.fillRect(0,0,w,h);
 const n=kind===0?12:6;
 for(let i=0;i<n;i++){
  const a=i*w/n,s=w/n-.94;
  c.fillStyle=kind===0?'#d5aa61':'#c1bcaf';c.fillRect(a+.78,.6,s,h-1.5);
  if(kind===0){
   for(let j=0;j<4;j++){
    const z=8+j*32;
    c.fillStyle='#a57937';c.fillRect(a+4,z,s-5,13);
    c.fillStyle='#e6b966';c.fillRect(a+5,z+.5,s-9,9.8);
    c.fillStyle='#ffdf90';c.fillRect(a+5,z+.8,s-9,2.34);
   }
  }else{
   for(let j=0;j<12;j++)for(let m=0;m<2;m++){
    c.fillStyle='#53504a';c.fillRect(a+8+j*13,31+m*39,5,30);c.fillStyle='#74736c';c.fillRect(a+8+j*13,31+m*39,5,5);
   }
  }
 }
 for(let i=0;i<7800;i++){c.fillStyle=r()<.5?'#211e171a':'#ffefcf1c';c.fillRect(w*r(),h*r(),.97,1.77);}
}
function addPaving(k){
 const make=(name,map,extra={})=>k.mm[name]=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.847,metalness:.019,...extra});
 make('paving',texture(1024,1024,(...args)=>bricks(...args,false)),{normalMap:texture(1024,1024,(...args)=>bricks(...args,true),false),normalScale:new T.Vector2(.647,.647)});
 make('tactile',texture(1024,128,(...args)=>groove(...args,0)),{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 make('grate',texture(1024,128,(...args)=>groove(...args,1)));
}
function band(k,a,b,c,w,y,mat='solid',run=3.6){
 const u=distance(a,b);if(u<.015)return;
 const coords=[at(a,b,0,-w*.5),at(a,b,0,w*.5),at(a,b,1,w*.5),at(a,b,1,-w*.5)];
 k.face(coords.map(p=>p3(p,y)),c,mat,[[0,0],[0,1],[u/run,1],[u/run,0]]);
}
function path(k,line,turn=n=>true){
 for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i];
  band(k,a,b,0xfff1d6,.309,p+.016,'tactile');
  if(i<line.length-1&&turn(i)){
   const ab=yaw(a,b),bc=yaw(b,line[i+1]);
   if(Math.abs(ab-bc)>.159)pad(k,b,(ab+bc)/2);
  }
 }
}
function pad(k,point,a){
 const q=frame(k,point,a);
 q.ctr(0,p+.018,0,.43,.011,.431,0xd5a960);
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)k.primitive('tube',q.p(i*.076,j*.076),p+.026,.035,.009,.035,0xeabe72,'solid');
}
function rim(k,a,b,w=.224){
 band(k,a,b,0xd9d3c3,w,p+.007,'paveEdge');
}
function grate(k,a,b){
 band(k,a,b,0xe0ddd0,.342,p+.01,'grate',4.233);
}
export function paving(k){
 k.zone='paving';
 addPaving(k);
 k.mm.paveEdge=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.898});
 for(const r of patches)k.slab(r,p,.109,0xe8e0d5,'paving',[],{edge:0x928d84,uv:.241,cast:false});
 // Perimeter storm drains, paving bands and the short path to the
 // lower terrace flank the tactile paving down the western lane.
 for(const [a,b] of [
  [[-173.076,-204.967],[-114.032,-209.254]], [[-153.769,-207.065],[-153.921,-211.283]],
  [[-144.057,-207.429],[-144.413,-212.193]],[[-136.162,-207.841],[-136.444,-211.153]],
  [[-115.87,-214.311],[-117.59,-235.036]],[[-118.574,-235.669],[-146.141,-233.474]],
  [[-110.307,-247.621],[-115.944,-247.722]],[[-116.029,-248.713],[-149.941,-257.271]],
  [[-149.817,-257.291],[-151.249,-238.589]],[[-113.876,-262.616],[-114.054,-267.172]],
  [[-113.905,-267.186],[-155.091,-267.17]],[[-116.229,-274.25],[-116.683,-291.756]],
  [[-112.651,-293.872],[-122.555,-317.416]],[[-143.362,-307.116],[-154.113,-308.954]],
  [[-126.791,-321.735],[-167.881,-328.728]],[[-126.695,-321.737],[-122.225,-343.126]],
  [[-122.298,-343.132],[-133.378,-357.763]],[[-133.378,-357.763],[-132.262,-366.099]],
  [[-132.261,-366.091],[-89.421,-383.537]],[[-131.417,-344.867],[-132.401,-348.585]],
  [[-121.185,-366.078],[-118.487,-373.099]],[[-127.642,-371.153],[-91.446,-385.294]],
  [[-93.771,-381.705],[-87.027,-384.386]],[[-89.387,-385.853],[-81.444,-389.337]],
  [[-80.195,-390.04],[-61.385,-391.998]],[[-82.712,-391.864],[-85.036,-410.276]],
  [[-71.613,-393.544],[-58.967,-407.352]],[[-65.918,-395.146],[-60.095,-395.676]],
  [[-82.79,-411.234],[-54.493,-414.379]],[[-70.332,-406.249],[-81.963,-404.921]],
  [[-54.311,-403.497],[-33.761,-403.362]]
 ])rim(k,a,b);
 for(const [a,b]of [
  [[-116.515,-214.343],[-108.922,-214.972]],
  [[-117.31,-225.971],[-109.112,-226.623]],
  [[-117.942,-235.142],[-109.491,-235.925]],
  [[-116.134,-240.391],[-116.132,-260.317]],
  [[-116.132,-260.316],[-154.855,-264.393]],
  [[-116.356,-275.117],[-109.691,-275.154]],
  [[-119.094,-289.421],[-122.352,-318.817]],
  [[-124.819,-318.454],[-155.924,-323.574]],
  [[-128.455,-321.573],[-116.374,-319.61]],
  [[-123.75,-337.859],[-114.989,-336.148]],
  [[-120.171,-349.373],[-98.937,-363.891]],
  [[-71.99,-394.006],[-78.929,-410.761]],
  [[-64.061,-405.024],[-52.608,-406.351]]
 ])grate(k,a,b);
 path(k,lane);
 const branches=[
 [[-112.509,-225.288],[-109.216,-225.337]],
 [[-113.494,-279.447],[-109.761,-279.451]],
 [[-113.494,-279.447],[-116.52,-279.411]],
 [[-121.38,-330.522],[-116.682,-330.421]],
 [[-94.965,-378.914],[-92.753,-374.587]],
 [[-72.654,-393.415],[-60.657,-390.757]],
 [[-62.957,-406.289],[-63.712,-414.687]],
 [[-79.588,-390.418],[-82.191,-413.272]]
 ];
 for(const [a,b]of branches){path(k,[a,b]);pad(k,a,yaw(a,b));}
 const b=lane.map(q=>[...q,p]);
 k.visits.push(['阅湖西街南北走通',b[0],b.slice(1,-2),p]);
 k.visits.push(['阅湖西街向南',b[b.length-3],b.slice(0,-3).reverse(),p]);
}
export const pavement=p;
